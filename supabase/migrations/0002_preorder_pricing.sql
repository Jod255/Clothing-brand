-- Pre-orders and introductory pricing.

alter table products
  -- Sold before it ships. The product still needs status 'live' to be purchasable.
  add column preorder boolean not null default false,
  -- Shown to customers as written, e.g. 'early February 2027'. Null = "to be confirmed".
  add column dispatch_estimate text,
  -- The price the product will move to at full release. Null = no saving shown.
  add column full_price_pence integer check (full_price_pence > 0);
