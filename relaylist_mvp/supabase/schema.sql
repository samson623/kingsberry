-- === Supabase schema (paste into SQL editor) ===
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  created_at timestamptz default now()
);

do $$ begin
  create type public.item_condition as enum ('new','like_new','very_good','good','acceptable','for_parts');
exception when duplicate_object then null; end $$;

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  condition public.item_condition not null default 'good',
  category text,
  tags text[] default '{}',
  price_cents int not null,
  cost_basis_cents int default 0,
  sku text,
  media jsonb default '[]',
  attributes jsonb default '{}'::jsonb,
  status text not null default 'draft',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists items_owner_idx on public.items (owner_id);
create index if not exists items_status_idx on public.items (status);

create table if not exists public.channels (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  channel text not null,
  display_name text,
  config jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  unique (owner_id, channel)
);

create table if not exists public.channel_listings (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.items(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  channel text not null,
  external_id text,
  url text,
  status text not null default 'draft',
  fees_cents int default 0,
  last_sync_at timestamptz,
  last_error text,
  created_at timestamptz default now()
);
create index if not exists chlist_owner_idx on public.channel_listings (owner_id, channel);

create table if not exists public.comparables (
  id bigserial primary key,
  item_id uuid references public.items(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  channel text not null,
  kind text not null,
  title text,
  price_cents int,
  url text,
  attrs jsonb default '{}'::jsonb,
  captured_at timestamptz not null default now()
);
create index if not exists comps_idx on public.comparables (item_id, channel, kind, captured_at desc);

create table if not exists public.pricing_rules (
  owner_id uuid primary key references public.profiles(id) on delete cascade,
  rules jsonb not null,
  updated_at timestamptz default now()
);

do $$ begin
  create type public.import_kind as enum ('csv','google_sheets','ipdf');
exception when duplicate_object then null; end $$;

create table if not exists public.import_jobs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  kind public.import_kind not null,
  source text not null,
  status text not null default 'queued',
  summary jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.operations_log (
  id bigserial primary key,
  owner_id uuid references public.profiles(id) on delete cascade,
  subject text,
  action text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

-- RLS
alter table public.items enable row level security;
create policy if not exists items_owner on public.items for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

alter table public.channel_listings enable row level security;
create policy if not exists chlist_owner on public.channel_listings for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

alter table public.comparables enable row level security;
create policy if not exists comps_owner on public.comparables for all using (owner_id = auth.uid());

alter table public.pricing_rules enable row level security;
create policy if not exists pr_owner on public.pricing_rules for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

alter table public.import_jobs enable row level security;
create policy if not exists ij_owner on public.import_jobs for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

alter table public.operations_log enable row level security;
create policy if not exists ops_owner on public.operations_log for select using (owner_id = auth.uid());
