import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = 
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 
  import.meta.env.VITE_SUPABASE_ANON_KEY || 
  '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://your-project-id.supabase.co'
);

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true
      }
    })
  : null;

// ==========================================
// ROLE DETERMINATION HELPER
// ==========================================
// List of designated primary administrators (owner overrides)
const OWNER_ADMIN_EMAILS = [
  'abdulrafey12389@gmail.com'
];

export async function fetchUserRole(user) {
  if (!user) return 'user';

  const userEmail = (user.email || '').toLowerCase().trim();

  // 1. Check Owner Admin Email (Guarantees instant admin access even if Supabase table is locked)
  if (OWNER_ADMIN_EMAILS.includes(userEmail)) {
    return 'admin';
  }

  // 2. Check raw metadata attached to the user JWT token in auth.users
  if (user.user_metadata?.role === 'admin' || user.app_metadata?.role === 'admin') {
    return 'admin';
  }

  // 3. Check local storage admin list
  try {
    const localAdmins = JSON.parse(localStorage.getItem('timberplan_admins') || '[]');
    if (Array.isArray(localAdmins) && localAdmins.includes(userEmail)) {
      return 'admin';
    }
  } catch (e) {
    // ignore
  }

  // 4. Query the Supabase profiles table (catches permissions gracefully)
  if (supabase) {
    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .maybeSingle();

      if (!error && profile?.role === 'admin') {
        return 'admin';
      }
    } catch (e) {
      // Supabase table not created yet or RLS locked - silently proceed
    }
  }

  return 'user';
}

// ==========================================
// AUTHENTICATION HELPERS
// ==========================================

export async function loginUser(email, password) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    
    const role = await fetchUserRole(data.user);
    return {
      user: data.user,
      role
    };
  } else {
    // Offline / Mock fallback
    const mockUser = { id: `user-${Date.now()}`, email, role: 'user' };
    localStorage.setItem('timberplan_current_user', JSON.stringify(mockUser));
    return { user: mockUser, role: 'user' };
  }
}

export async function registerUser(email, password) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signUp({ 
      email, 
      password 
    });
    if (error) throw error;

    const role = await fetchUserRole(data.user);
    return {
      user: data.user,
      role
    };
  } else {
    const newUser = { id: `user-${Date.now()}`, email, role: 'user' };
    localStorage.setItem('timberplan_current_user', JSON.stringify(newUser));
    return { user: newUser, role: 'user' };
  }
}

export async function logoutUser() {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.warn(e);
    }
  }
  localStorage.removeItem('timberplan_current_user');
}

export async function getCurrentUserSession() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return null;

      const role = await fetchUserRole(session.user);
      return {
        user: session.user,
        role
      };
    } catch (err) {
      console.warn('Session check error', err);
      return null;
    }
  } else {
    const saved = localStorage.getItem('timberplan_current_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { user: parsed, role: parsed.role || 'user' };
      } catch (e) {
        return null;
      }
    }
    return null;
  }
}

// ==========================================
// DATABASE / PRODUCTS HELPERS
// ==========================================

export async function fetchRemoteProducts() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map(item => ({
          id: item.id,
          title: item.title,
          slug: item.slug,
          category: item.category,
          categoryName: item.category_name,
          price: parseFloat(item.price),
          originalPrice: item.original_price ? parseFloat(item.original_price) : null,
          rating: item.rating ? parseFloat(item.rating) : 5.0,
          reviewsCount: item.reviews_count || 1,
          isBestseller: Boolean(item.is_bestseller),
          isFeatured: Boolean(item.is_featured),
          isBundle: Boolean(item.is_bundle),
          image: item.image,
          blueprintImage: item.blueprint_image,
          difficulty: item.difficulty,
          timeToBuild: item.time_to_build,
          estimatedCost: item.estimated_cost,
          dimensions: item.dimensions,
          purchaseUrl: item.purchase_url,
          shortDescription: item.short_description,
          fullDescription: item.full_description,
          materials: item.materials || [],
          tools: item.tools || [],
          digitalContents: item.digital_contents || []
        }));
      }
    } catch (e) {
      console.warn('Could not fetch from remote Supabase products table', e);
    }
  }
  return null;
}

export async function saveRemoteProduct(product) {
  if (isSupabaseConfigured && supabase) {
    const payload = {
      id: product.id,
      title: product.title,
      slug: product.slug || product.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: product.category,
      category_name: product.categoryName,
      price: product.price,
      original_price: product.originalPrice,
      is_bestseller: product.isBestseller,
      is_featured: product.isFeatured,
      is_bundle: product.isBundle,
      image: product.image,
      blueprint_image: product.blueprintImage,
      difficulty: product.difficulty,
      time_to_build: product.timeToBuild,
      estimated_cost: product.estimatedCost,
      dimensions: product.dimensions,
      purchase_url: product.purchaseUrl || product.gumroadUrl,
      short_description: product.shortDescription,
      full_description: product.fullDescription,
      materials: product.materials,
      tools: product.tools,
      digital_contents: product.digitalContents
    };

    const { error } = await supabase
      .from('products')
      .upsert(payload, { onConflict: 'id' });

    if (error) throw error;
  }
}

export async function deleteRemoteProduct(productId) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', productId);

    if (error) throw error;
  }
}
