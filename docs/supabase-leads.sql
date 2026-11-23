-- Lead storage for the LEKAVOX DIGITAL contact form (Supabase / PostgreSQL).
-- Run in Supabase → SQL Editor. The API route inserts with the service role key (server-side only).
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  full_name   text not null check (char_length(full_name) <= 100),
  company     text check (char_length(company) <= 120),
  email       text not null check (char_length(email) <= 160),
  country     text not null check (char_length(country) <= 80),
  phone       text check (char_length(phone) <= 30),
  service     text not null check (service in ('website','ecommerce','automation','ai','seo','other')),
  budget      text not null check (budget in ('lt-2500','2500-5000','5000-10000','10000-25000','gt-25000','unsure')),
  description text not null check (char_length(description) between 20 and 4000),
  locale      text not null default 'en' check (locale in ('en','it')),
  consent     boolean not null,
  ip_hash     text,
  user_agent  text,
  status      text not null default 'new'
);

-- Row Level Security on, with NO public policies: only the service role can read/write.
alter table public.leads enable row level security;

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Optional GDPR retention job (24 months), e.g. with pg_cron:
-- select cron.schedule('purge-old-leads', '0 3 * * *', $$delete from public.leads where created_at < now() - interval '24 months' and status = 'new'$$);
