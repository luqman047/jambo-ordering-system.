
-- Supabase SQL starter schema for Jambo Ordering
create table if not exists public.customer_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text not null,
  delivery_address text not null,
  created_at timestamptz default now()
);
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('Soda','Maji','Mikate','Biskuti','Pipi','Ice cream','Maziwa','Asali','Jambo Zoo')),
  unit text not null default 'Carton',
  price numeric(12,2) not null default 0,
  active boolean not null default true,
  image_url text,
  created_at timestamptz default now()
);
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  customer_id uuid references auth.users(id),
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  notes text,
  status text not null default 'New',
  admin_message text,
  total numeric(12,2),
  created_at timestamptz default now()
);
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  product_name text not null,
  category text not null,
  quantity integer not null check(quantity > 0),
  unit text not null,
  unit_price numeric(12,2),
  line_total numeric(12,2)
);
create table if not exists public.zoo_bookings (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete cascade,
  visit_date date not null,
  ticket_quantity integer not null check(ticket_quantity > 0)
);
create table if not exists public.company_settings (
  id integer primary key default 1,
  support_phone text,
  whatsapp_number text,
  emergency_message text,
  updated_at timestamptz default now()
);
alter table public.customer_profiles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.zoo_bookings enable row level security;
alter table public.company_settings enable row level security;
-- NOTE: Policies are intentionally not opened broadly here. Configure customer ownership
-- and admin role policies before production. Never put the Supabase service_role key in frontend code.
