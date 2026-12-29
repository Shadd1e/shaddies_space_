-- Course registrations. Server (service role) only.
create table if not exists public.course_registrations (
  id uuid primary key default gen_random_uuid(),
  course text not null,
  name text not null,
  email text not null,
  whatsapp text not null,
  level text not null,
  ip_hash text,
  payment_confirmed boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.course_registrations enable row level security;
revoke all on table public.course_registrations from anon, authenticated;
