-- Karnataka Tourism Portal - Supabase Database Schema & RLS Policies
-- Run this entire script in Supabase Dashboard -> SQL Editor -> New Query

-- 1. Extensions
create extension if not exists "pgcrypto";

-- 2. Profiles table (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- 3. Secure User Roles table (never editable by regular users)
create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.user_roles enable row level security;

-- Helper function to check admin role securely inside RLS policies
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

-- Updated_at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Auto-create profile + default 'user' role when a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    coalesce(new.email, ''),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = case
          when public.profiles.full_name = '' then excluded.full_name
          else public.profiles.full_name
        end;

  insert into public.user_roles (user_id, role)
  values (new.id, 'user')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Profiles RLS
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- User Roles RLS (users can read their own role; only admins can manage roles)
drop policy if exists "Users can read own role" on public.user_roles;
create policy "Users can read own role"
  on public.user_roles for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Only admins can insert roles" on public.user_roles;
create policy "Only admins can insert roles"
  on public.user_roles for insert
  with check (public.is_admin());

drop policy if exists "Only admins can update roles" on public.user_roles;
create policy "Only admins can update roles"
  on public.user_roles for update
  using (public.is_admin())
  with check (public.is_admin());

-- 4. Districts & Destinations (CMS / Admin-managed public catalogue)
create table if not exists public.districts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  region text not null default 'Karnataka',
  tagline text not null default '',
  description text not null default '',
  image_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.districts enable row level security;

drop trigger if exists districts_updated_at on public.districts;
create trigger districts_updated_at
  before update on public.districts
  for each row execute function public.set_updated_at();

drop policy if exists "Public read districts" on public.districts;
create policy "Public read districts"
  on public.districts for select
  using (true);

drop policy if exists "Admins manage districts" on public.districts;
create policy "Admins manage districts"
  on public.districts for all
  using (public.is_admin())
  with check (public.is_admin());

create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  district_slug text not null,
  locality text not null default '',
  category text not null default 'Historical',
  short_description text not null default '',
  popularity text not null default 'popular' check (popularity in ('iconic', 'popular', 'regional', 'lesser-known')),
  is_hidden_gem boolean not null default false,
  image_url text not null default '',
  maps_query text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_destinations_district on public.destinations(district_slug);
alter table public.destinations enable row level security;

drop trigger if exists destinations_updated_at on public.destinations;
create trigger destinations_updated_at
  before update on public.destinations
  for each row execute function public.set_updated_at();

drop policy if exists "Public read destinations" on public.destinations;
create policy "Public read destinations"
  on public.destinations for select
  using (true);

drop policy if exists "Admins manage destinations" on public.destinations;
create policy "Admins manage destinations"
  on public.destinations for all
  using (public.is_admin())
  with check (public.is_admin());

-- 5. Saved Favourite Places
create table if not exists public.saved_places (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  attraction_id text not null,
  attraction_name text not null,
  district_slug text not null default '',
  image_url text not null default '',
  category text not null default '',
  created_at timestamptz not null default now(),
  unique(user_id, attraction_id)
);

create index if not exists idx_saved_places_user on public.saved_places(user_id);
alter table public.saved_places enable row level security;

drop policy if exists "Users read own saved places" on public.saved_places;
create policy "Users read own saved places"
  on public.saved_places for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own saved places" on public.saved_places;
create policy "Users insert own saved places"
  on public.saved_places for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own saved places" on public.saved_places;
create policy "Users delete own saved places"
  on public.saved_places for delete
  using (auth.uid() = user_id);

-- 6. Saved Trip Itineraries
create table if not exists public.saved_trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  start_location text not null,
  start_date date,
  end_date date,
  days integer not null default 3 check (days between 1 and 30),
  adults integer not null default 2,
  children integer not null default 0,
  seniors integer not null default 0,
  budget_tier text not null default 'Moderate',
  estimated_total integer not null default 0,
  transport text not null default 'Personal car',
  accommodation text not null default 'No preference',
  selected_districts jsonb not null default '[]'::jsonb,
  itinerary_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_saved_trips_user on public.saved_trips(user_id);
alter table public.saved_trips enable row level security;

drop trigger if exists saved_trips_updated_at on public.saved_trips;
create trigger saved_trips_updated_at
  before update on public.saved_trips
  for each row execute function public.set_updated_at();

drop policy if exists "Users read own saved trips" on public.saved_trips;
create policy "Users read own saved trips"
  on public.saved_trips for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own saved trips" on public.saved_trips;
create policy "Users insert own saved trips"
  on public.saved_trips for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own saved trips" on public.saved_trips;
create policy "Users update own saved trips"
  on public.saved_trips for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own saved trips" on public.saved_trips;
create policy "Users delete own saved trips"
  on public.saved_trips for delete
  using (auth.uid() = user_id);

-- 7. Local Businesses (Pending -> Approved / Rejected workflow)
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  business_name text not null,
  business_type text not null,
  owner_name text not null,
  contact_number text not null,
  email text not null,
  district_slug text not null,
  full_address text not null,
  description text not null,
  photo_urls text[] not null default '{}',
  price_range text not null default '',
  services_offered text not null default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_businesses_status on public.businesses(status);
create index if not exists idx_businesses_district on public.businesses(district_slug);
create index if not exists idx_businesses_owner on public.businesses(owner_id);
alter table public.businesses enable row level security;

drop trigger if exists businesses_updated_at on public.businesses;
create trigger businesses_updated_at
  before update on public.businesses
  for each row execute function public.set_updated_at();

drop policy if exists "Public view approved businesses, owners view own, admins view all" on public.businesses;
create policy "Public view approved businesses, owners view own, admins view all"
  on public.businesses for select
  using (
    status = 'approved'
    or auth.uid() = owner_id
    or public.is_admin()
  );

drop policy if exists "Authenticated users submit pending businesses" on public.businesses;
create policy "Authenticated users submit pending businesses"
  on public.businesses for insert
  with check (
    auth.uid() = owner_id
    and status = 'pending'
  );

drop policy if exists "Owners update own pending businesses without approving" on public.businesses;
create policy "Owners update own pending businesses without approving"
  on public.businesses for update
  using (auth.uid() = owner_id and status = 'pending')
  with check (auth.uid() = owner_id and status = 'pending');

drop policy if exists "Admins manage all businesses" on public.businesses;
create policy "Admins manage all businesses"
  on public.businesses for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Owners or admins delete businesses" on public.businesses;
create policy "Owners or admins delete businesses"
  on public.businesses for delete
  using (auth.uid() = owner_id or public.is_admin());
