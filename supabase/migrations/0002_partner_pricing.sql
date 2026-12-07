-- Partner registration with packages, prices and commission. NOT APPLIED — review before running.

alter table provider_applications
  add column if not exists country text,
  add column if not exists "yearsOperating" int,
  add column if not exists languages text,
  add column if not exists packages jsonb not null default '[]',
  add column if not exists "payoutMethod" text,
  add column if not exists "commissionAccepted" text,
  -- Rate the partner accepted at the time of applying (owner-confirmed 12% on 2026-12-07).
  add column if not exists "commissionPercent" numeric(5,2) not null default 12;

-- Platform-wide default, changeable without touching history.
create table if not exists commission_rates (
  id serial primary key,
  percent numeric(5,2) not null check (percent >= 0 and percent <= 100),
  effective_from date not null,
  note text
);
insert into commission_rates (percent, effective_from, note)
values (12, '2026-12-07', 'Owner-confirmed default: % of partner stated price, excl. government pass-through fees');

alter table providers add column if not exists commission_percent numeric(5,2) not null default 12;

-- Live packages and their stated prices.
create table if not exists packages (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references providers on delete cascade,
  title text not null,
  type text not null,
  markets market[] not null,
  duration_days int not null default 0,
  currency char(3) not null default 'USD',
  price_basis text not null check (price_basis in ('per-person', 'per-group', 'per-vehicle', 'per-night')),
  stated_price_minor bigint not null check (stated_price_minor > 0),
  government_fees_minor bigint not null default 0 check (government_fees_minor >= 0),
  season text,
  min_guests int not null default 1,
  max_guests int not null default 6,
  inclusions text,
  exclusions text,
  status text not null default 'draft' check (status in ('draft', 'in_review', 'live', 'paused')),
  updated_at timestamptz not null default now()
);
alter table packages enable row level security;
create policy "public reads live packages" on packages for select using (status = 'live');

-- Commission is computed and frozen per booking so later rate changes never apply retroactively.
alter table bookings
  add column if not exists stated_price_minor bigint,
  add column if not exists government_fees_minor bigint default 0,
  add column if not exists commission_percent numeric(5,2),
  add column if not exists commission_minor bigint generated always as (round(stated_price_minor * commission_percent / 100)) stored,
  add column if not exists payout_minor bigint generated always as (stated_price_minor - round(stated_price_minor * commission_percent / 100) + coalesce(government_fees_minor, 0)) stored;
