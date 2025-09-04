-- =========================
-- Geojit Muhurat MVP Schema
-- =========================

create extension if not exists "uuid-ossp";
create extension if not exists pgcrypto;
create extension if not exists vector;

-- Clients
create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  external_id text unique,
  mobile text,
  email text,
  name text,
  city text,
  state text,
  age int,
  gender text,
  join_date date,
  r_score int,
  f_score int,
  m_score int,
  created_at timestamptz default now()
);

-- Risk assessments
create table if not exists risk_assessments (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade,
  risk_target text check (risk_target in ('C','M','A')),
  stability numeric,
  growth numeric,
  dividend numeric,
  source text,
  created_at timestamptz default now()
);

-- Research ideas (curated universe)
create table if not exists research_ideas (
  symbol text primary key,
  name text,
  sector text,
  market_cap_bucket text check (market_cap_bucket in ('Large','Mid','Small')),
  conviction numeric,       -- 0..1
  risk numeric,             -- 0..1
  liquidity_score numeric,  -- 0..1
  dividend_yield numeric,   -- %
  eligible boolean default true,
  max_weight numeric,       -- e.g., 0.35
  thesis_short text,
  thesis_embed vector(1536)
);

-- Portfolios
create table if not exists portfolios (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade,
  name text,
  budget numeric,
  expected_spend numeric,
  risk_target text,
  rationale_overall text,
  status text check (status in ('draft','queued','executed','cancelled')) default 'draft',
  created_at timestamptz default now()
);

create table if not exists portfolio_lines (
  id uuid primary key default gen_random_uuid(),
  portfolio_id uuid references portfolios(id) on delete cascade,
  symbol text references research_ideas(symbol),
  alloc_pct numeric,
  qty int,
  why_short text
);

-- Queued baskets (Smartfolios bridge stub)
create table if not exists queued_baskets (
  id uuid primary key default gen_random_uuid(),
  portfolio_id uuid references portfolios(id) on delete cascade,
  execute_at timestamptz,
  price_protection text,
  status text check (status in ('queued','sent','executed','failed')) default 'queued',
  created_at timestamptz default now()
);

-- Events (product analytics/audit)
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade,
  name text,
  payload jsonb,
  created_at timestamptz default now()
);
