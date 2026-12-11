-- Contact form submissions from the website.
create table if not exists public.contacts (
  id          bigint generated always as identity primary key,
  name        text        not null check (char_length(name) between 1 and 120),
  email       text        not null check (char_length(email) between 3 and 254),
  company     text                 check (char_length(company) <= 160),
  message     text        not null check (char_length(message) between 1 and 5000),
  created_at  timestamptz not null default now()
);

-- Lock the table down: RLS on with no policies means the public
-- (anon / publishable) key can neither read nor write. The Vercel
-- function in api/contact.js uses the secret key, which bypasses RLS.
alter table public.contacts enable row level security;

create index if not exists contacts_created_at_idx on public.contacts (created_at desc);
