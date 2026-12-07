-- Core schema (masterplan Phase 1). NOT APPLIED — review before running.
-- Requires: Supabase Postgres with PostGIS.
create extension if not exists postgis;
create extension if not exists pgcrypto;

create type market as enum ('kenya', 'tanzania', 'zanzibar', 'uganda', 'rwanda');
create type verification_status as enum ('pending', 'checked', 'failed', 'expired', 'not_applicable');
create type booking_status as enum (
  'request', 'quoted', 'accepted', 'deposit_paid', 'confirmed', 'balance_paid',
  'in_trip', 'completed', 'cancelled_by_traveller', 'cancelled_by_provider', 'refunded', 'disputed'
);

-- Inbound leads (written by server actions with the service role only)
create table trip_requests (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  markets market[] not null,
  interests text[] not null default '{}',
  places text, journey text, month text, flexibility text,
  nights int check (nights between 2 and 60),
  adults int check (adults between 1 and 40),
  "childAges" text, style text, comfort text, "budgetPerPerson" text,
  occasion text, accessibility text, notes text,
  name text not null, email text not null, phone text,
  "contactPreference" text, consent text not null,
  submitted_at timestamptz not null default now(),
  status text not null default 'new'
);

create table provider_applications (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  "legalName" text not null, "tradingName" text, "entityType" text not null,
  "contactName" text not null, email text not null, phone text not null,
  markets market[] not null, categories text[] not null,
  "licenceNumbers" text, associations text, website text, about text not null,
  consent text not null,
  submitted_at timestamptz not null default now(),
  status text not null default 'new'
);

create table newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  consent text not null,
  submitted_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

-- Marketplace
create table providers (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  legal_name text not null,
  trading_name text,
  markets market[] not null,
  story text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table provider_checks (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references providers on delete cascade,
  check_type text not null,              -- registration, tourism_licence, insurance, vehicles, guides, safety, references
  status verification_status not null default 'pending',
  evidence_path text,                     -- private storage path
  checked_by uuid, checked_at timestamptz, expires_at date
);

create table listings (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references providers on delete cascade,
  kind text not null check (kind in ('trip', 'experience')),
  slug text unique not null,
  title text not null,
  summary text,
  location geography(point, 4326),
  booking_method text not null check (booking_method in ('instant', 'request', 'quote')),
  price_from_minor bigint, currency char(3) default 'USD',
  inclusions jsonb not null default '[]',
  published boolean not null default false
);
create index listings_location_idx on listings using gist (location);

create table bookings (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references listings,
  trip_request_id uuid references trip_requests,
  traveller_id uuid,                       -- auth.users
  status booking_status not null default 'request',
  total_minor bigint, currency char(3) default 'USD',
  created_at timestamptz not null default now()
);

create table facts (
  id text primary key,
  market text not null,
  topic text not null,
  statement text not null,
  status text not null check (status in ('official', 'reported')),
  source_url text not null,
  last_checked date not null,
  freshness_days int not null
);

-- Row-level security: deny by default
alter table trip_requests enable row level security;
alter table provider_applications enable row level security;
alter table newsletter_signups enable row level security;
alter table providers enable row level security;
alter table provider_checks enable row level security;
alter table listings enable row level security;
alter table bookings enable row level security;
alter table facts enable row level security;

-- Public can read published providers/listings and facts only
create policy "public reads published providers" on providers for select using (published);
create policy "public reads published listings" on listings for select using (published);
create policy "public reads facts" on facts for select using (true);
-- Travellers read their own bookings
create policy "traveller reads own bookings" on bookings for select using (auth.uid() = traveller_id);
-- Leads, checks: service role only (no policies => no anon/authenticated access)
