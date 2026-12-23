create extension if not exists pgcrypto;
create type reservation_status as enum ('pending','confirmed','completed','cancelled','no_show');
create table public.menu_categories(id uuid primary key default gen_random_uuid(),name text not null unique,position int not null default 0);
create table public.menu_items(id uuid primary key default gen_random_uuid(),category_id uuid references public.menu_categories(id),name text not null,description text not null default '',price integer not null check(price>=0),dietary text[] not null default '{}',allergens text[] not null default '{}',image_url text,available boolean not null default true,featured boolean not null default false,created_at timestamptz not null default now());
create table public.reservations(id uuid primary key default gen_random_uuid(),reference text not null unique default ('MV-'||upper(substr(encode(gen_random_bytes(6),'hex'),1,8))),guest_name text not null,email text not null,phone text not null,party_size int not null check(party_size between 1 and 20),starts_at timestamptz not null,special_requests text not null default '',status reservation_status not null default 'pending',created_at timestamptz not null default now());
create index reservations_starts_at_idx on public.reservations(starts_at);
create table public.site_content(key text primary key,value jsonb not null,updated_at timestamptz not null default now());
create table public.audit_log(id uuid primary key default gen_random_uuid(),actor uuid,action text not null,entity text not null,entity_id text,details jsonb not null default '{}',created_at timestamptz not null default now());
alter table public.menu_categories enable row level security; alter table public.menu_items enable row level security; alter table public.reservations enable row level security; alter table public.site_content enable row level security; alter table public.audit_log enable row level security;
create policy "Public can read categories" on public.menu_categories for select using(true);
create policy "Public can read available items" on public.menu_items for select using(available=true);
create policy "Public can read public content" on public.site_content for select using(key in ('business','hours','announcements'));
-- Reservation writes must be performed through a server endpoint with rate limiting,
-- Zod validation, and a transaction/slot lock. No anonymous table insert policy is added.
-- Grant dashboard access only to authenticated staff via app_metadata role checks.
