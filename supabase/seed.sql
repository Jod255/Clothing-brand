-- Starter catalogue: Drop 001 is a single hoodie. Mirrors src/lib/catalog/seed.ts.
-- The fabric description is still to come.

insert into drops (slug, name, description, starts_at) values
  ('drop-001', 'Drop 001: Founders Collection',
   'One piece to start: the BLCK ORIGIN Hoodie in washed charcoal grey.',
   '2026-12-04 19:00:00+00');

insert into products (slug, name, colour, category, silhouette, price_pence, full_price_pence, preorder, dispatch_estimate, description,
                      gsm, fabric, fit, care, images, status, drop_id, featured, sort_order)
values (
  'blck-origin-hoodie', 'BLCK ORIGIN Hoodie', 'Washed Charcoal Grey', 'hoodies', 'hoodie', 5000, 7000, true, 'early February 2027',
  'The first piece from the Founders Collection. An oversized hoodie with dropped shoulders, a double-layer hood, and ribbed cuffs and hem, finished in washed charcoal grey.',
  425,
  '',
  'Oversized, with dropped shoulders and a relaxed structure. Take your usual size, or size down for a closer fit.',
  'Wash cold, inside out. Dry flat. Do not tumble dry.',
  array['/products/blck-origin-hoodie-front.webp', '/products/blck-origin-hoodie-back.webp'],
  'live',
  (select id from drops where slug = 'drop-001'),
  true,
  1
);

insert into variants (product_id, size, sku, stock, sort_order)
select p.id, sz.size, upper(p.slug) || '-' || sz.size, sz.stock, sz.sort_order
from products p
cross join (values ('S', 20, 1), ('M', 40, 2), ('L', 40, 3), ('XL', 25, 4), ('XXL', 12, 5))
  as sz(size, stock, sort_order)
where p.slug = 'blck-origin-hoodie';
