-- Enable RLS
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- ── BOOKINGS ──────────────────────────────────────────────────────────────────

-- Anyone can create a booking (public form)
CREATE POLICY "public_insert_bookings"
  ON public.bookings FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Authenticated admins have full access
CREATE POLICY "admin_all_bookings"
  ON public.bookings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ── ORDERS ────────────────────────────────────────────────────────────────────

-- Public read for tracking (email verification done at API layer)
CREATE POLICY "public_read_orders"
  ON public.orders FOR SELECT
  TO anon
  USING (true);

-- Authenticated admins have full access
CREATE POLICY "admin_all_orders"
  ON public.orders FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
