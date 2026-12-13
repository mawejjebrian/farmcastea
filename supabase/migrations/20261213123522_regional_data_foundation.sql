-- Regional agriculture data foundation.
-- This migration is already recorded as applied in the linked Supabase project.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_language text not null default 'en',
  role text not null default 'farmer' check (role in ('farmer','extension_officer','country_admin','regional_admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.countries (
  code text primary key check (code ~ '^[A-Z]{2,3}$'),
  name text not null unique,
  enabled boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_areas (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references public.countries(code),
  parent_id uuid references public.admin_areas(id),
  level text not null check (level in ('region','district','county','sub_county','ward','community')),
  name text not null,
  source_name text,
  source_version text,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.farms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  country_code text not null references public.countries(code),
  admin_area_id uuid references public.admin_areas(id),
  farm_name text,
  latitude double precision check (latitude between -90 and 90),
  longitude double precision check (longitude between -180 and 180),
  area_hectares numeric check (area_hectares is null or area_hectares >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.farm_crops (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  crop_name text not null,
  variety text,
  planting_date date,
  season_label text,
  created_at timestamptz not null default now()
);

create table if not exists public.field_observations (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  crop_name text,
  observation_type text not null,
  severity text not null check (severity in ('low','moderate','high','unknown')),
  description text not null check (char_length(description) between 1 and 4000),
  observed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.weather_snapshots (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references public.countries(code),
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  provider text not null default 'open-meteo',
  observed_at timestamptz not null,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.advisories (
  id uuid primary key default gen_random_uuid(),
  country_code text not null references public.countries(code),
  admin_area_id uuid references public.admin_areas(id),
  crop_name text,
  language_code text not null default 'en',
  title text not null,
  body text not null,
  source_name text,
  source_url text,
  status text not null default 'draft' check (status in ('draft','reviewed','published','withdrawn')),
  valid_from timestamptz,
  valid_until timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.countries enable row level security;
alter table public.admin_areas enable row level security;
alter table public.farms enable row level security;
alter table public.farm_crops enable row level security;
alter table public.field_observations enable row level security;
alter table public.weather_snapshots enable row level security;
alter table public.advisories enable row level security;

insert into public.countries (code, name, enabled) values
('BI','Burundi',false),('CD','Democratic Republic of the Congo',false),
('DJ','Djibouti',false),('ER','Eritrea',false),('ET','Ethiopia',false),
('KE','Kenya',false),('RW','Rwanda',false),('SO','Somalia',false),
('SS','South Sudan',false),('SD','Sudan',false),('TZ','Tanzania',false),
('UG','Uganda',true)
on conflict (code) do update set name = excluded.name, enabled = excluded.enabled;
