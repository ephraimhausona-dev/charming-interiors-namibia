-- Seed: 5 demo orders for Craft-Trace portal
-- Use these credentials to test: order_ref + client_email

INSERT INTO public.orders (
  order_ref, client_name, client_email, furniture_name,
  material, finish, current_stage,
  design_review_at, material_sourcing_at, crafting_at,
  quality_check_at, estimated_delivery
) VALUES
  (
    'CIN-ALPHA01', 'Amara Nangolo', 'amara@example.com',
    'Oslo Sectional Sofa', 'Cream Boucle', 'Ash Wood Frame',
    'crafting',
    NOW() - INTERVAL '14 days',
    NOW() - INTERVAL '10 days',
    NOW() - INTERVAL '5 days',
    NULL,
    (NOW() + INTERVAL '21 days')::date
  ),
  (
    'CIN-BETA02', 'Festus Haihambo', 'festus@example.com',
    'Bergen Lounge Chair', 'Charcoal Linen', 'Walnut Legs',
    'material_sourcing',
    NOW() - INTERVAL '7 days',
    NOW() - INTERVAL '2 days',
    NULL, NULL,
    (NOW() + INTERVAL '35 days')::date
  ),
  (
    'CIN-GAMMA03', 'Ndeshi Iiyambo', 'ndeshi@example.com',
    'Fjord Coffee Table', NULL, 'White Oak + Black Steel',
    'quality_check',
    NOW() - INTERVAL '21 days',
    NOW() - INTERVAL '17 days',
    NOW() - INTERVAL '12 days',
    NOW() - INTERVAL '2 days',
    (NOW() + INTERVAL '7 days')::date
  ),
  (
    'CIN-DELTA04', 'Werner Mostert', 'werner@example.com',
    'Lund Bookshelf', NULL, 'Natural Pine',
    'design_review',
    NOW() - INTERVAL '1 day',
    NULL, NULL, NULL,
    (NOW() + INTERVAL '45 days')::date
  ),
  (
    'CIN-EPSILON05', 'Justina Shipanga', 'justina@example.com',
    'Nordic Platform Bed', 'Terracotta Velvet', 'Blackened Oak',
    'delivery',
    NOW() - INTERVAL '30 days',
    NOW() - INTERVAL '25 days',
    NOW() - INTERVAL '18 days',
    NOW() - INTERVAL '5 days',
    (NOW() + INTERVAL '3 days')::date
  );
