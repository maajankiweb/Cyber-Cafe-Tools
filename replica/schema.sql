-- Optional persistence schema for Cyber Cafe Tools (if server-side presets/analytics are enabled later)
create table if not exists tool_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  badge_text text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists tools (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references tool_categories(id) on delete cascade,
  slug text not null unique,
  title text not null,
  description text not null,
  badge text check (badge in ('NEW', 'POPULAR')),
  is_interactive boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_tools_category on tools (category_id, sort_order);

create table if not exists portal_shortcuts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text not null,
  description text not null,
  category_tab text not null,
  target_url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_portals_tab on portal_shortcuts (category_tab, sort_order);
