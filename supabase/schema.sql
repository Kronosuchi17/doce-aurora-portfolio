-- ==============================================================================
-- SCHEMA SUPABASE: ATELIÊ DOCE AURORA
-- Execute este script no SQL Editor do seu projeto Supabase para criar as tabelas
-- ==============================================================================

-- 1. Tabela de Perfis de Usuário (vinculada ao auth.users)
CREATE TABLE IF NOT EXISTS public.customer_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  avatar TEXT DEFAULT 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  tier TEXT DEFAULT 'Gourmet Club Silver',
  points INTEGER DEFAULT 100,
  completed_orders_count INTEGER DEFAULT 0,
  role TEXT DEFAULT 'customer', -- 'admin' ou 'customer'
  default_address JSONB DEFAULT '{"street":"","number":"","complement":"","neighborhood":"","city":"São Paulo","zipCode":""}'::jsonb,
  events JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabela de Pedidos e Encomendas (Orders)
CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  category TEXT NOT NULL,
  occasion_details TEXT DEFAULT '',
  size_id TEXT NOT NULL,
  shape TEXT DEFAULT 'redonda',
  dough_id TEXT NOT NULL,
  filling_ids JSONB DEFAULT '[]'::jsonb,
  frosting_id TEXT NOT NULL,
  palette_id TEXT NOT NULL,
  toppings JSONB DEFAULT '[]'::jsonb,
  topper_text TEXT DEFAULT '',
  custom_message_card TEXT DEFAULT '',
  dietary_notes TEXT DEFAULT '',
  reference_images JSONB DEFAULT '[]'::jsonb,
  delivery_type TEXT NOT NULL DEFAULT 'delivery',
  delivery_address JSONB,
  scheduled_date TEXT NOT NULL,
  scheduled_time_slot TEXT NOT NULL,
  subtotal NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  discount NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  delivery_fee NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  total NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  payment_method TEXT NOT NULL DEFAULT 'pix',
  payment_status TEXT NOT NULL DEFAULT 'pending',
  status TEXT NOT NULL DEFAULT 'confirmado',
  status_history JSONB DEFAULT '[]'::jsonb,
  confectioner_notes TEXT,
  confection_photo TEXT,
  delivery_eta_minutes INTEGER,
  courier_name TEXT,
  courier_phone TEXT,
  review JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabela de Favoritos do Catálogo
CREATE TABLE IF NOT EXISTS public.favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  catalog_item_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, catalog_item_id)
);

-- 4. Tabela de Avaliações e Depoimentos (Reviews)
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  order_id TEXT REFERENCES public.orders(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_avatar TEXT,
  rating_flavor INTEGER NOT NULL DEFAULT 5,
  rating_design INTEGER NOT NULL DEFAULT 5,
  rating_delivery INTEGER NOT NULL DEFAULT 5,
  comment TEXT NOT NULL,
  celebration_photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices de performance
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON public.favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_reviews_order_id ON public.reviews(order_id);

-- Ativação do Row Level Security (RLS)
ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Helper: checa se o usuário autenticado é Admin.
-- O papel vem SOMENTE da coluna role (nunca de lista de e-mails). SECURITY DEFINER com search_path fixo.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.customer_profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- ------------------------------------------------------------------------------
-- Travas (triggers): o cliente não pode se promover a admin, mudar pontos/nível,
-- nem alterar status/valor/pagamento do próprio pedido. Admin e SQL Editor
-- (auth.uid() nulo) passam livres. Para criar o primeiro admin, rode no SQL Editor:
--   UPDATE public.customer_profiles SET role = 'admin' WHERE email = 'admin@doceaurora.example';
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_profile_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL OR public.is_admin() THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.role := 'customer';
    NEW.tier := 'Gourmet Club Silver';
    NEW.points := 100;
    NEW.completed_orders_count := 0;
  ELSE
    NEW.role := OLD.role;
    NEW.tier := OLD.tier;
    NEW.points := OLD.points;
    NEW.completed_orders_count := OLD.completed_orders_count;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_profile_fields ON public.customer_profiles;
CREATE TRIGGER trg_protect_profile_fields
  BEFORE INSERT OR UPDATE ON public.customer_profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_fields();

CREATE OR REPLACE FUNCTION public.protect_order_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_review JSONB;
BEGIN
  IF auth.uid() IS NULL OR public.is_admin() THEN
    RETURN NEW;
  END IF;
  -- Cliente comum só pode alterar a avaliação (review) do próprio pedido.
  v_review := NEW.review;
  NEW := OLD;
  NEW.review := v_review;
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_order_fields ON public.orders;
CREATE TRIGGER trg_protect_order_fields
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.protect_order_fields();

-- ------------------------------------------------------------------------------
-- Políticas de acesso (RLS)
-- ------------------------------------------------------------------------------

-- Perfis: cada usuário vê/cria/edita só o próprio perfil; admin vê todos.
CREATE POLICY "Perfis: leitura pelo dono ou admin"
  ON public.customer_profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Perfis: criação pelo próprio usuário"
  ON public.customer_profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Perfis: edição pelo dono ou admin"
  ON public.customer_profiles FOR UPDATE
  USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (auth.uid() = id OR public.is_admin());

-- Pedidos: o cliente lê só os seus; admin lê todos. Visitante (sem login) NÃO lê nada.
CREATE POLICY "Pedidos: leitura pelo dono ou admin"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

-- Criação: logado cria o próprio pedido; visitante pode criar pedido sem dono (user_id nulo),
-- mas não consegue lê-lo de volta.
CREATE POLICY "Pedidos: criação"
  ON public.orders FOR INSERT
  WITH CHECK (
    auth.uid() = user_id
    OR public.is_admin()
    OR (auth.uid() IS NULL AND user_id IS NULL)
  );

CREATE POLICY "Pedidos: atualização pelo dono ou admin"
  ON public.orders FOR UPDATE
  USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- Favoritos: cada usuário gerencia só os seus.
CREATE POLICY "Favoritos: leitura pelo dono"
  ON public.favorites FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Favoritos: gerenciamento pelo dono"
  ON public.favorites FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Avaliações: leitura pública, criação apenas pelo próprio usuário autenticado.
CREATE POLICY "Avaliações: leitura pública"
  ON public.reviews FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Avaliações: criação por usuário autenticado"
  ON public.reviews FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
