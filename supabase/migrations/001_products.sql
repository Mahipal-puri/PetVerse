-- Products schema — matches the existing mock data shape in client/src/data/products.ts
-- Run in Supabase Dashboard → SQL Editor (or via `supabase db push` if you use the CLI).

create table if not exists public.products (
  id          text primary key,
  name        text not null,
  category    text not null,
  brand       text,
  price       integer not null,        -- stored in paise/cents-as-int (₹1899 = 1899, app does its own formatting)
  image       text,
  description text,
  stock       integer not null default 0,
  rating      numeric(2,1),
  created_at  timestamptz not null default now()
);

-- Public read access (catalog is shoppable without auth);
-- mutations require the service-role key.
alter table public.products enable row level security;

drop policy if exists "Products are viewable by everyone" on public.products;
create policy "Products are viewable by everyone"
  on public.products for select
  using (true);

-- Optional: seed data so /shop has rows immediately after migration.
insert into public.products (id, name, category, brand, price, image, description, stock, rating) values
  ('pr1', 'Premium Dry Dog Food',   'Food',        'PawPlus',   1899, 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=600&q=80', 'High-protein chicken & rice formula for active adult dogs. 5 kg pack.', 48, 4.7),
  ('pr2', 'Salmon Cat Food',        'Food',        'Whiskerly', 1499, 'https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?w=600&q=80', 'Grain-free wet food rich in omega-3. Pack of 12 cans.',                30, 4.8),
  ('pr3', 'Squeaky Bone Toy',       'Toys',        'Chompers',   349, 'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=600&q=80', 'Durable rubber chew toy with built-in squeaker. Vet-recommended.',    120, 4.5)
on conflict (id) do nothing;
