-- 001_initial_businesses.sql
-- Tabelas iniciais para business pages, admins, convites, serviços e sincronização

create extension if not exists pgcrypto;

-- businesses: presença pública do estabelecimento
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete cascade,
  business_name text not null,
  slug text unique,
  avatar_url text,
  description text,
  settings jsonb default '{}'::jsonb,
  is_verified boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- business_admins: administradores do negócio
create table if not exists public.business_admins (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  profile_id uuid references auth.users(id),
  role text default 'admin', -- admin|manager|viewer
  created_at timestamptz default now()
);
create unique index if not exists idx_business_admins_unique on public.business_admins(business_id, profile_id);

-- admin_invitations: convites por email para admin
create table if not exists public.admin_invitations (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  invited_email text not null,
  invited_profile_id uuid references auth.users(id),
  token text not null,
  status text default 'pending', -- pending|accepted|rejected|expired
  expires_at timestamptz,
  created_at timestamptz default now(),
  accepted_at timestamptz
);

-- followers: quem segue o business
create table if not exists public.followers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  follower_profile_id uuid references auth.users(id),
  created_at timestamptz default now()
);
create unique index if not exists idx_followers_unique on public.followers(business_id, follower_profile_id);

-- posts: suporta posts por pessoa (author_profile_id) ou por business (business_id)
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id),
  author_profile_id uuid references auth.users(id),
  content text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

-- catalog_items: itens/serviços do negócio visíveis na loja
create table if not exists public.catalog_items (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  title text not null,
  description text,
  price_cents integer,
  visible boolean default true,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- business_ownership_history: histórico de mudança de dono
create table if not exists public.business_ownership_history (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  previous_owner uuid references auth.users(id),
  new_owner uuid references auth.users(id),
  changed_at timestamptz default now(),
  reason text,
  metadata jsonb default '{}'::jsonb
);

-- transfer_requests: solicitações de transferência de propriedade
create table if not exists public.transfer_requests (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  from_profile_id uuid references auth.users(id),
  to_profile_id uuid references auth.users(id),
  status text default 'pending', -- pending|accepted|rejected|cancelled|expired
  expires_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- services, plans and flags (resumo inicial)
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  title text not null,
  description text,
  default_price numeric,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  title text not null,
  description text,
  price_cents integer not null default 0,
  billing_interval text default 'monthly',
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.plan_services (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid references public.plans(id) on delete cascade,
  service_id uuid references public.services(id) on delete cascade,
  created_at timestamptz default now()
);
create unique index if not exists idx_plan_services_unique on public.plan_services(plan_id, service_id);

create table if not exists public.business_service_flags (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  service_id uuid references public.services(id),
  enabled boolean default true,
  config jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create unique index if not exists idx_business_service_flags_unique on public.business_service_flags(business_id, service_id);

-- push tokens and notifications
create table if not exists public.push_tokens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  token text not null,
  platform text not null,
  created_at timestamptz default now(),
  last_seen timestamptz default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  title text,
  body text,
  payload jsonb default '{}'::jsonb,
  sent boolean default false,
  created_at timestamptz default now(),
  sent_at timestamptz
);

-- sync_events: eventos para invalidar cache/trigger notifications
create table if not exists public.sync_events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id),
  event_type text,
  payload jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

-- Índices e otimizações básicos
create index if not exists idx_businesses_slug on public.businesses(slug);
create index if not exists idx_posts_business_id on public.posts(business_id);
create index if not exists idx_catalog_business_id on public.catalog_items(business_id);
