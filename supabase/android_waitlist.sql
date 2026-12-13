-- Android waitlist for the landing page. Run once in the Pawmia Supabase project (SQL editor).
create table if not exists public.android_waitlist (
  id bigint generated always as identity primary key,
  email text not null unique check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email) <= 254),
  lang text not null default 'uk' check (lang in ('uk', 'en')),
  created_at timestamptz not null default now()
);

alter table public.android_waitlist enable row level security;

-- Visitors (anon key) can only add an email; nobody can read the list from the browser.
create policy "anon can join android waitlist"
  on public.android_waitlist
  for insert
  to anon
  with check (true);
