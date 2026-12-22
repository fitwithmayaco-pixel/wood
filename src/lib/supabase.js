import { createClient } from '@supabase/supabase-js';

const DEFAULT_SUPABASE_URL = 'https://jagnchohtiytxixzgqel.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_yqMuys5YCpx4kNr7boS2zA_xn-hHB7H';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL;
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  DEFAULT_SUPABASE_KEY;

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
const OWNER_ADMIN_EMAILS = [
  'abdulrafey12389@gmail.com'
];

function isAdminValue(val) {
  if (val === true) return true;
  if (typeof val === 'string') {
    return val.trim().toLowerCase() === 'admin';
  }
  return false;
}

export async function fetchUserRole(user) {
  if (!user) return 'user';

  const userEmail = (user.email || '').toLowerCase().trim();

  // 1. Check Owner Admin Email (Guarantees instant admin access even if table permissions are locked)
  if (OWNER_ADMIN_EMAILS.includes(userEmail)) {
    return 'admin';
  }

  // 2. Check raw metadata attached to the user JWT token in auth.users
  if (
    isAdminValue(user.user_metadata?.role) ||
    isAdminValue(user.app_metadata?.role) ||
    isAdminValue(user.user_metadata?.is_admin) ||
    isAdminValue(user.app_metadata?.is_admin)
  ) {
    return 'admin';
  }

  // 3. Check local storage admin list
  try {
    const localAdmins = JSON.parse(localStorage.getItem('timberplan_admins') || '[]');
    if (Array.isArray(localAdmins) && localAdmins.map(e => String(e).toLowerCase().trim()).includes(userEmail)) {
      return 'admin';
    }
  } catch (e) {
    // ignore
  }

  // 4. Query the Supabase profiles table (by id first, then by email as fallback)
  if (supabase) {
    try {
      if (user.id) {
        const { data: profileById, error: errId } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .maybeSingle();

        if (!errId && isAdminValue(profileById?.role)) {
          return 'admin';
        }
      }

      if (userEmail) {
        const { data: profileByEmail, error: errEmail } = await supabase
          .from('profiles')
          .select('role')
          .ilike('email', userEmail)
          .maybeSingle();

        if (!errEmail && isAdminValue(profileByEmail?.role)) {
          return 'admin';
        }
      }
    } catch (e) {
      // Table not created yet or permissions restricted - silently proceed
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
    const mockUser = { id: `user-${Date.now()}`, email };
    const role = await fetchUserRole(mockUser);
    const storedUser = { ...mockUser, role };
    localStorage.setItem('timberplan_current_user', JSON.stringify(storedUser));
    return { user: storedUser, role };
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
    const mockUser = { id: `user-${Date.now()}`, email };
    const role = await fetchUserRole(mockUser);
    const storedUser = { ...mockUser, role };
    localStorage.setItem('timberplan_current_user', JSON.stringify(storedUser));
    return { user: storedUser, role };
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

      // Fetch fresh user metadata from server so role updates take effect immediately on refresh
      let activeUser = session.user;
      try {
        const { data: { user: freshUser } } = await supabase.auth.getUser();
        if (freshUser) activeUser = freshUser;
      } catch (e) {
        // fallback to session.user
      }

      const role = await fetchUserRole(activeUser);
      return {
        user: activeUser,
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
        const role = await fetchUserRole(parsed);
        return { user: parsed, role };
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
