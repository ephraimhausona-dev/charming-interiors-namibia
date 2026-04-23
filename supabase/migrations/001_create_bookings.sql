CREATE EXTENSION IF NOT EXISTS "moddatetime";

CREATE TABLE public.bookings (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT now(),

  client_name            TEXT NOT NULL,
  client_email           TEXT NOT NULL,
  client_phone           TEXT,

  service_type           TEXT NOT NULL CHECK (service_type IN (
    'interior_design_consultation',
    'furniture_selection',
    'space_planning',
    '3d_visualization_review',
    'ar_walkthrough_session'
  )),
  booking_date           DATE NOT NULL,
  time_slot              TEXT NOT NULL,
  notes                  TEXT,

  status                 TEXT NOT NULL DEFAULT 'pending' CHECK (status IN (
    'pending', 'confirmed', 'cancelled', 'completed'
  )),
  confirmed_by           UUID REFERENCES auth.users(id),
  confirmation_sent_at   TIMESTAMPTZ
);

CREATE TRIGGER set_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION moddatetime(updated_at);
