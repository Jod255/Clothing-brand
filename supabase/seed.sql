-- Starter catalogue: Drop 001 is a single hoodie. Mirrors src/lib/catalog/seed.ts.
-- Price, weight and specs are placeholders.

insert into drops (slug, name, description, starts_at) values
  ('drop-001', 'Drop 001 — First Form',
   'One piece to start: the Heavyweight Hoodie in charcoal. Undecorated, built to be worn often.',
   '2026-12-04 19:00:00+00');

insert into products (slug, name, colour, category, silhouette, price_pence, description,
                      gsm, fabric, fit, care, status, drop_id, featured, sort_order)
values (
  'heavyweight-hoodie-charcoal', 'Heavyweight Hoodie', 'Charcoal', 'hoodies', 'hoodie', 9000,
  'A plain hoodie made heavy. Double-layer hood, ribbed cuffs and hem, no branding on the front.',
  450,
  '100% cotton loopback fleece, brushed inside. Garment dyed.',
  'Boxy with a dropped shoulder. Take your usual size, or size down for a closer fit.',
  'Wash cold, inside out. Dry flat. Do not tumble dry.',
  'coming_soon',
  (select id from drops where slug = 'drop-001'),
  true,
  1
);

insert into variants (product_id, size, sku, stock, sort_order)
select p.id, sz.size, upper(p.slug) || '-' || sz.size, sz.stock, sz.sort_order
from products p
cross join (values ('S', 20, 1), ('M', 40, 2), ('L', 40, 3), ('XL', 25, 4), ('XXL', 12, 5))
  as sz(size, stock, sort_order)
where p.slug = 'heavyweight-hoodie-charcoal';
