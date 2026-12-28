-- NOT YET APPLIED to the live project. Run migrations/0002_preorder_pricing.sql first, then this.
-- Turns the Heavyweight Hoodie into the BLCK ORIGIN Hoodie and opens it for paid pre-order at £50.
-- Running this makes the hoodie purchasable straight away. Check the stock numbers in `variants` first.

begin;

update products
set slug = 'blck-origin-hoodie',
    name = 'BLCK ORIGIN Hoodie',
    colour = 'Washed Charcoal Grey',
    description = 'The first piece from the Founders Collection. An oversized hoodie with dropped shoulders, a double-layer hood, and ribbed cuffs and hem, finished in washed charcoal grey.',
    fit = 'Oversized, with dropped shoulders and a relaxed structure. Take your usual size, or size down for a closer fit.',
    price_pence = 5000,
    full_price_pence = 7000,
    preorder = true,
    dispatch_estimate = 'early February 2027',
    gsm = 425,
    -- The brand will supply the fabric description later.
    fabric = '',
    status = 'live'
where slug = 'heavyweight-hoodie-charcoal';

update drops
set name = 'Drop 001: Founders Collection',
    description = 'One piece to start: the BLCK ORIGIN Hoodie in washed charcoal grey.'
where slug = 'drop-001';

commit;
