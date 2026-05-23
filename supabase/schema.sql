create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  source text not null,
  url text not null,
  summary text not null,
  hero_image text,
  category text not null,
  country_code text not null default 'GLOBAL',
  country_name text not null default 'International',
  scope text not null default 'International' check (scope in ('Local', 'International')),
  sentiment text not null check (sentiment in ('Positive', 'Negative', 'Neutral', 'Divided')),
  trending_score numeric not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists reactions (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references articles(id) on delete cascade,
  source_platform text not null,
  reaction_summary text not null,
  sentiment text not null check (sentiment in ('Positive', 'Negative', 'Neutral', 'Divided')),
  created_at timestamptz not null default now()
);

create table if not exists trends (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  momentum text not null check (
    momentum in ('Weak Signal', 'Rising Fast', 'Mainstream', 'Peak Discussion', 'Cooling Down')
  ),
  sentiment text not null check (sentiment in ('Positive', 'Negative', 'Neutral', 'Divided')),
  discussion_volume integer not null default 0
);

create table if not exists saved_stories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  article_id uuid not null references articles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, article_id)
);

create table if not exists narrative_tracking (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  previous_narrative text not null,
  current_narrative text not null,
  created_at timestamptz not null default now()
);
