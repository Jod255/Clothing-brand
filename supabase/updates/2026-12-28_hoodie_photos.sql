-- NOT YET APPLIED to the live project. Run after 2026-12-27_founders_preorder.sql.
-- Adds the front and back photos, which are served from public/products/ in this repo.

update products
set images = array['/products/blck-origin-hoodie-front.webp', '/products/blck-origin-hoodie-back.webp']
where slug = 'blck-origin-hoodie';
