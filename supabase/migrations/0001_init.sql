-- SEIRI & SEITON store schema: catalogue, drops, sign-ups and orders.

create type product_status as enum ('coming_soon', 'live', 'archived');
create type product_category as enum ('hoodies', 't-shirts', 'long-sleeves', 'bottoms');
create type silhouette_kind as enum ('hoodie', 'zip-hoodie', 'tee', 'long-sleeve', 'jogger');

create table drops (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  starts_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  colour text not null,
  category product_category not null,
  description text not null default '',
  price_pence integer not null check (price_pence >= 0),
  gsm integer,
  fabric text not null default '',
  fit text not null default '',
  care text not null default '',
  -- Public image URLs (e.g. Supabase Storage). Empty = show the silhouette.
  images text[] not null default '{}',
  silhouette silhouette_kind not null,
  status product_status not null default 'coming_soon',
  drop_id uuid references drops (id) on delete set null,
  -- Set this when stock comes back to show a "Restocked" badge for 14 days.
  restocked_at timestamptz,
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index products_category_idx on products (category);
create index products_drop_idx on products (drop_id);

create table variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  size text not null,
  sku text unique,
  stock integer not null default 0 check (stock >= 0),
  sort_order integer not null default 0,
  unique (product_id, size)
);
create index variants_product_idx on variants (product_id);

create table subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text not null default 'popup',
  created_at timestamptz not null default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  email text not null,
  stripe_session_id text not null unique,
  amount_total integer not null,
  currency text not null,
  status text not null default 'paid',
  shipping_name text,
  shipping_address jsonb,
  created_at timestamptz not null default now()
);
create index orders_user_idx on orders (user_id);
create index orders_email_idx on orders (lower(email));

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders (id) on delete cascade,
  variant_id uuid references variants (id) on delete set null,
  product_name text not null,
  size text not null,
  quantity integer not null check (quantity > 0),
  unit_amount integer not null
);
create index order_items_order_idx on order_items (order_id);

-- Row-level security. The storefront reads the catalogue with the publishable key;
-- writes to subscribers and orders only happen server-side with the secret key, which bypasses RLS.
alter table drops enable row level security;
alter table products enable row level security;
alter table variants enable row level security;
alter table subscribers enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

create policy "Drops are public" on drops for select using (true);
create policy "Non-archived products are public" on products for select using (status <> 'archived');
create policy "Variants are public" on variants for select using (true);

-- Signed-in customers see orders placed with their account or their email address.
create policy "Customers read their own orders" on orders for select to authenticated
  using (user_id = auth.uid() or lower(email) = lower(auth.jwt() ->> 'email'));
create policy "Customers read their own order items" on order_items for select to authenticated
  using (exists (
    select 1 from orders o
    where o.id = order_id
      and (o.user_id = auth.uid() or lower(o.email) = lower(auth.jwt() ->> 'email'))
  ));

-- Records a paid Stripe Checkout session in one transaction: order, items and stock.
-- Returns false if the session was already recorded (Stripe can deliver a webhook more than once).
create function record_order(p_order jsonb, p_items jsonb)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid;
  v_item jsonb;
  v_variant_id uuid;
begin
  insert into orders (stripe_session_id, user_id, email, amount_total, currency, shipping_name, shipping_address)
  values (
    p_order ->> 'stripe_session_id',
    nullif(p_order ->> 'user_id', '')::uuid,
    p_order ->> 'email',
    (p_order ->> 'amount_total')::integer,
    p_order ->> 'currency',
    p_order ->> 'shipping_name',
    p_order -> 'shipping_address'
  )
  on conflict (stripe_session_id) do nothing
  returning id into v_order_id;

  if v_order_id is null then
    return false;
  end if;

  for v_item in select * from jsonb_array_elements(p_items) loop
    v_variant_id := nullif(v_item ->> 'variant_id', '')::uuid;

    insert into order_items (order_id, variant_id, product_name, size, quantity, unit_amount)
    values (
      v_order_id,
      v_variant_id,
      v_item ->> 'product_name',
      v_item ->> 'size',
      (v_item ->> 'quantity')::integer,
      (v_item ->> 'unit_amount')::integer
    );

    if v_variant_id is not null then
      update variants
      set stock = greatest(stock - (v_item ->> 'quantity')::integer, 0)
      where id = v_variant_id;
    end if;
  end loop;

  return true;
end;
$$;

revoke execute on function record_order(jsonb, jsonb) from public, anon, authenticated;
grant execute on function record_order(jsonb, jsonb) to service_role;
