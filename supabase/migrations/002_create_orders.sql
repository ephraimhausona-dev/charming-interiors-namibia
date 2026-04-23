CREATE TABLE public.orders (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT now(),

  order_ref              TEXT NOT NULL UNIQUE DEFAULT (
    'CIN-' || UPPER(SUBSTRING(REPLACE(gen_random_uuid()::text, '-', ''), 1, 8))
  ),

  client_name            TEXT NOT NULL,
  client_email           TEXT NOT NULL,
  client_phone           TEXT,

  furniture_name         TEXT NOT NULL,
  material               TEXT,
  finish                 TEXT,
  dimensions             JSONB,
  special_notes          TEXT,

  current_stage          TEXT NOT NULL DEFAULT 'design_review' CHECK (current_stage IN (
    'design_review', 'material_sourcing', 'crafting',
    'quality_check', 'delivery', 'completed'
  )),

  design_review_at       TIMESTAMPTZ,
  material_sourcing_at   TIMESTAMPTZ,
  crafting_at            TIMESTAMPTZ,
  quality_check_at       TIMESTAMPTZ,
  delivery_at            TIMESTAMPTZ,
  completed_at           TIMESTAMPTZ,

  stage_notes            JSONB NOT NULL DEFAULT '{}',
  estimated_delivery     DATE,
  assigned_admin         UUID REFERENCES auth.users(id)
);

CREATE TRIGGER set_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION moddatetime(updated_at);
