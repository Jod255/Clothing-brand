-- Applied 2026-10-31 to the live project: Drop 001 becomes a single hoodie.
-- The other sample products are archived (hidden), not deleted. To bring one back,
-- set its status to 'coming_soon' or 'live'.

update products
set status = 'archived', featured = false, drop_id = null
where slug <> 'heavyweight-hoodie-charcoal';

update drops
set description = 'One piece to start: the Heavyweight Hoodie in charcoal. Undecorated, built to be worn often.'
where slug = 'drop-001';
