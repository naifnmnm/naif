-- ============================================================================
-- 1. Extensions
-- ============================================================================
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 2. Tables
-- ============================================================================

-- 2.1 profiles (linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('owner', 'user')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2.2 store_settings (single row id = 1)
CREATE TABLE IF NOT EXISTS public.store_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  store_name text NOT NULL DEFAULT 'متجري',
  store_description text DEFAULT 'متجر إلكتروني لعرض المنتجات المختارة والطلب المباشر عبر واتساب.',
  logo_url text,
  whatsapp_number text NOT NULL DEFAULT '966500000000',
  currency text NOT NULL DEFAULT 'ر.س',
  hero_title text DEFAULT 'اكتشف تشكيلتنا المختارة بعناية',
  hero_subtitle text DEFAULT 'تصفح أحدث المنتجات عالية الجودة واطلب مباشرة عبر واتساب بكل سهولة.',
  hero_image_url text,
  working_hours text DEFAULT 'السبت - الخميس: 9:00 صباحاً - 10:00 مساءً',
  social_links jsonb NOT NULL DEFAULT '{"instagram": "", "x": "", "tiktok": "", "snapchat": ""}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2.3 categories
CREATE TABLE IF NOT EXISTS public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  image_url text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2.4 products
CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  sku text,
  description text,
  price numeric(10, 2) NOT NULL CHECK (price >= 0),
  compare_at_price numeric(10, 2) CHECK (compare_at_price IS NULL OR compare_at_price >= 0),
  options jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_available boolean NOT NULL DEFAULT true,
  is_active boolean NOT NULL DEFAULT true,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2.5 product_images
CREATE TABLE IF NOT EXISTS public.product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  is_primary boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0
);

-- 2.6 whatsapp_orders
CREATE TABLE IF NOT EXISTS public.whatsapp_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  product_price numeric(10, 2) NOT NULL,
  selected_option text,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'completed', 'cancelled')),
  owner_notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============================================================================
-- 3. Indexes
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_categories_active_sort ON public.categories (is_active, sort_order);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products (category_id);
CREATE INDEX IF NOT EXISTS idx_products_active_featured ON public.products (is_active, is_featured, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON public.product_images (product_id, is_primary DESC, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_whatsapp_orders_created ON public.whatsapp_orders (created_at DESC);

-- ============================================================================
-- 4. Helper Functions & Triggers
-- ============================================================================

-- Check if current authenticated user is owner
CREATE OR REPLACE FUNCTION public.is_owner()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'owner'
  );
$$;

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_store_settings_updated_at ON public.store_settings;
CREATE TRIGGER trg_store_settings_updated_at
  BEFORE UPDATE ON public.store_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_products_updated_at ON public.products;
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Auto-create profile row on auth.users signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (NEW.id, NEW.email, 'user')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- 5. Row Level Security (RLS)
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.whatsapp_orders ENABLE ROW LEVEL SECURITY;

-- 5.1 profiles policies
DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_owner());

DROP POLICY IF EXISTS "Owner full access on profiles" ON public.profiles;
CREATE POLICY "Owner full access on profiles"
  ON public.profiles FOR ALL
  USING (public.is_owner())
  WITH CHECK (public.is_owner());

-- 5.2 store_settings policies
DROP POLICY IF EXISTS "Public read store settings" ON public.store_settings;
CREATE POLICY "Public read store settings"
  ON public.store_settings FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Owner manage store settings" ON public.store_settings;
CREATE POLICY "Owner manage store settings"
  ON public.store_settings FOR ALL
  USING (public.is_owner())
  WITH CHECK (public.is_owner());

-- 5.3 categories policies
DROP POLICY IF EXISTS "Public read active categories" ON public.categories;
CREATE POLICY "Public read active categories"
  ON public.categories FOR SELECT
  USING (is_active = true OR public.is_owner());

DROP POLICY IF EXISTS "Owner manage categories" ON public.categories;
CREATE POLICY "Owner manage categories"
  ON public.categories FOR ALL
  USING (public.is_owner())
  WITH CHECK (public.is_owner());

-- 5.4 products policies
DROP POLICY IF EXISTS "Public read active products" ON public.products;
CREATE POLICY "Public read active products"
  ON public.products FOR SELECT
  USING (is_active = true OR public.is_owner());

DROP POLICY IF EXISTS "Owner manage products" ON public.products;
CREATE POLICY "Owner manage products"
  ON public.products FOR ALL
  USING (public.is_owner())
  WITH CHECK (public.is_owner());

-- 5.5 product_images policies
DROP POLICY IF EXISTS "Public read images of active products" ON public.product_images;
CREATE POLICY "Public read images of active products"
  ON public.product_images FOR SELECT
  USING (
    public.is_owner() OR EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = product_id AND p.is_active = true
    )
  );

DROP POLICY IF EXISTS "Owner manage product images" ON public.product_images;
CREATE POLICY "Owner manage product images"
  ON public.product_images FOR ALL
  USING (public.is_owner())
  WITH CHECK (public.is_owner());

-- 5.6 whatsapp_orders policies
DROP POLICY IF EXISTS "Public insert whatsapp orders" ON public.whatsapp_orders;
CREATE POLICY "Public insert whatsapp orders"
  ON public.whatsapp_orders FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Owner manage whatsapp orders" ON public.whatsapp_orders;
CREATE POLICY "Owner manage whatsapp orders"
  ON public.whatsapp_orders FOR SELECT
  USING (public.is_owner());

DROP POLICY IF EXISTS "Owner update whatsapp orders" ON public.whatsapp_orders;
CREATE POLICY "Owner update whatsapp orders"
  ON public.whatsapp_orders FOR UPDATE
  USING (public.is_owner())
  WITH CHECK (public.is_owner());

DROP POLICY IF EXISTS "Owner delete whatsapp orders" ON public.whatsapp_orders;
CREATE POLICY "Owner delete whatsapp orders"
  ON public.whatsapp_orders FOR DELETE
  USING (public.is_owner());

-- ============================================================================
-- 6. Storage Bucket & Policies (store-media)
-- ============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('store-media', 'store-media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read store-media" ON storage.objects;
CREATE POLICY "Public read store-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'store-media');

DROP POLICY IF EXISTS "Owner upload store-media" ON storage.objects;
CREATE POLICY "Owner upload store-media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'store-media' AND public.is_owner());

DROP POLICY IF EXISTS "Owner update store-media" ON storage.objects;
CREATE POLICY "Owner update store-media"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'store-media' AND public.is_owner());

DROP POLICY IF EXISTS "Owner delete store-media" ON storage.objects;
CREATE POLICY "Owner delete store-media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'store-media' AND public.is_owner());

-- ============================================================================
-- 7. Seed Initial Store Settings
-- ============================================================================
INSERT INTO public.store_settings (id, store_name, whatsapp_number, currency)
VALUES (1, 'متجر النخبة', '966500000000', 'ر.س')
ON CONFLICT (id) DO NOTHING;
