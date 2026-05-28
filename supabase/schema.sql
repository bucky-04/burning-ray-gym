create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  fitness_goal text,
  preferred_timing text,
  source text,
  message text,
  inquiry_type text default 'contact'
);

create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  fitness_goal text,
  preferred_timing text,
  source text,
  message text,
  inquiry_type text default 'booking'
);

alter table public.contact_submissions enable row level security;
alter table public.booking_requests enable row level security;

create policy "Service role can manage contact submissions"
on public.contact_submissions
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');

create policy "Service role can manage booking requests"
on public.booking_requests
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');
