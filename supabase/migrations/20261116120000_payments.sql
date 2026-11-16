-- Verified payments (Flutterwave). Written only by trusted server code with the
-- service role; no direct browser access.
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'flutterwave',
  tx_ref text not null unique,
  transaction_id text,
  product text not null,
  amount numeric(12, 2) not null,
  currency text not null,
  status text not null,
  customer_email text,
  customer_name text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists payments_customer_email_idx on public.payments (customer_email);
create index if not exists payments_product_idx on public.payments (product);

alter table public.payments enable row level security;

-- No policies: anon and authenticated users can neither read nor write.
revoke all on table public.payments from anon, authenticated;
