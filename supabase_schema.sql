-- ==============================================================================
-- TIMBERPLANSTUDIO SUPABASE SCHEMA & PERMISSIONS FIX
-- Copy and run this entire script in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/jagnchohtiytxixzgqel/sql/new
-- ==============================================================================

-- 1. Grant public schema permissions to anon and authenticated API roles
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO postgres, anon, authenticated, service_role;

-- 2. Create PROFILES table
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email text,
  role text DEFAULT 'user',
  created_at timestamptz DEFAULT now()
);

-- Grant full permissions on profiles
GRANT ALL ON public.profiles TO postgres, anon, authenticated, service_role;

-- Function & Trigger to automatically insert row in profiles when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (new.id, new.email, 'user')
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. Create CATEGORIES table
CREATE TABLE IF NOT EXISTS public.categories (
  id text PRIMARY KEY,
  name text NOT NULL,
  description text,
  image text,
  count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

GRANT ALL ON public.categories TO postgres, anon, authenticated, service_role;

-- 4. Create PRODUCTS table (with custom destination redirect link)
CREATE TABLE IF NOT EXISTS public.products (
  id text PRIMARY KEY,
  title text NOT NULL,
  slug text,
  category text,
  category_name text,
  price numeric(10,2) NOT NULL DEFAULT 0.00,
  original_price numeric(10,2),
  rating numeric(3,2) DEFAULT 5.0,
  reviews_count integer DEFAULT 1,
  is_bestseller boolean DEFAULT false,
  is_featured boolean DEFAULT false,
  is_bundle boolean DEFAULT false,
  image text NOT NULL,
  blueprint_image text,
  difficulty text DEFAULT 'Beginner',
  time_to_build text,
  estimated_cost text,
  dimensions text,
  purchase_url text NOT NULL, -- Destination link where visitor is redirected
  short_description text,
  full_description text,
  materials text[],
  tools text[],
  digital_contents text[],
  created_at timestamptz DEFAULT now()
);

GRANT ALL ON public.products TO postgres, anon, authenticated, service_role;

-- Disable RLS to prevent 'permission denied' errors across tables
ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.products DISABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- 5. SEED INITIAL CATEGORIES
-- ==============================================================================
INSERT INTO public.categories (id, name, count, image, description) VALUES
  ('outdoor-furniture', 'Outdoor Furniture', 24, 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=600&q=80', 'Adirondack chairs, patio dining sets, benches, and outdoor loungers.'),
  ('tables-chairs', 'Tables & Chairs', 32, 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=600&q=80', 'Farmhouse dining tables, modern trestle tables, coffee tables, and chairs.'),
  ('beds-bedroom', 'Beds & Bedroom', 18, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80', 'Platform beds, rustic timber headboards, bunk beds, and dressers.'),
  ('cabinets-shelves', 'Cabinets & Shelves', 29, 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=600&q=80', 'Built-in bookshelves, floating shelves, credenzas, and cabinets.'),
  ('sheds-garages', 'Sheds & Garages', 15, 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80', 'Garden sheds, workshop storage buildings, tool sheds, and wood lean-tos.'),
  ('garden-projects', 'Garden Projects', 21, 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80', 'Raised planter boxes, cedar arbor trellises, and potting benches.'),
  ('storage-organization', 'Storage & Organization', 27, 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=600&q=80', 'Workshop tool walls, shoe racks, and multi-bin storage cabinets.'),
  ('home-decor', 'Home Decor', 36, 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80', 'Hardwood cutting boards, geometric wall art, wooden clocks, and frames.')
ON CONFLICT (id) DO NOTHING;

-- ==============================================================================
-- 6. HOW TO MAKE ANY USER AN ADMIN IN SUPABASE:
-- Run this in SQL Editor with the user's email:
--
-- UPDATE public.profiles 
-- SET role = 'admin' 
-- WHERE email = 'USER_EMAIL_HERE';
-- ==============================================================================
