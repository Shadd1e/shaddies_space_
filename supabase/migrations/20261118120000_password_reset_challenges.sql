-- Password reset for the Automate-X app (STATES.md §3, REDESIGN_PLAN §0.4).
-- Additive only: reuses email_verification_challenges with a new `purpose`
-- column, so a sign-up code can never reset a password and vice versa.

alter table public.email_verification_challenges
  add column if not exists purpose text not null default 'register';

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'email_verification_challenges_purpose_check'
  ) then
    alter table public.email_verification_challenges
      add constraint email_verification_challenges_purpose_check
      check (purpose in ('register', 'reset'));
  end if;
end $$;

create index if not exists email_verification_email_purpose_created_idx
  on public.email_verification_challenges (email, purpose, created_at desc);

-- Issue a code for a purpose. Rate limits are shared across purposes
-- (3 per email and 10 per IP per hour), so reset can't be used to get round them.
create or replace function public.issue_email_challenge(
  p_email text,
  p_code_hash text,
  p_ip_hash text,
  p_expires_at timestamptz,
  p_purpose text
) returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_email_count integer;
  v_ip_count integer;
begin
  if p_purpose not in ('register', 'reset') then
    raise exception 'invalid purpose';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('email:' || p_email, 0));
  perform pg_advisory_xact_lock(hashtextextended('ip:' || p_ip_hash, 0));

  select count(*) into v_email_count
  from public.email_verification_challenges
  where email = p_email and created_at > now() - interval '1 hour';

  select count(*) into v_ip_count
  from public.email_verification_challenges
  where request_ip_hash = p_ip_hash and created_at > now() - interval '1 hour';

  if v_email_count >= 3 or v_ip_count >= 10 then
    return false;
  end if;

  -- A new code replaces any earlier live code for the same purpose.
  update public.email_verification_challenges
  set consumed_at = coalesce(consumed_at, now())
  where email = p_email and purpose = p_purpose and consumed_at is null;

  delete from public.email_verification_challenges
  where created_at < now() - interval '7 days';

  insert into public.email_verification_challenges (email, code_hash, request_ip_hash, expires_at, purpose)
  values (p_email, p_code_hash, p_ip_hash, p_expires_at, p_purpose);

  return true;
end;
$$;
revoke all on function public.issue_email_challenge(text, text, text, timestamptz, text) from public, anon, authenticated;
grant execute on function public.issue_email_challenge(text, text, text, timestamptz, text) to service_role;

-- Check a code for a purpose. Returns one of:
--   'ok'      code matched and is now used up
--   'wrong'   code didn't match (an attempt was counted)
--   'expired' no live code (expired, replaced or never sent)
--   'locked'  5 wrong attempts; a new code is needed
create or replace function public.consume_email_challenge(
  p_email text,
  p_code_hash text,
  p_purpose text
) returns text
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_row public.email_verification_challenges%rowtype;
begin
  select * into v_row
  from public.email_verification_challenges
  where email = p_email and purpose = p_purpose and consumed_at is null
  order by created_at desc
  limit 1
  for update;

  if not found or v_row.expires_at <= now() then
    return 'expired';
  end if;

  if v_row.attempts >= 5 then
    return 'locked';
  end if;

  if v_row.code_hash = p_code_hash then
    update public.email_verification_challenges set consumed_at = now() where id = v_row.id;
    return 'ok';
  end if;

  update public.email_verification_challenges
  set attempts = least(attempts + 1, 5)
  where id = v_row.id;

  if v_row.attempts + 1 >= 5 then
    return 'locked';
  end if;
  return 'wrong';
end;
$$;
revoke all on function public.consume_email_challenge(text, text, text) from public, anon, authenticated;
grant execute on function public.consume_email_challenge(text, text, text) to service_role;

-- The existing sign-up functions keep their signatures (live code calls them)
-- but now only ever touch 'register' codes.
create or replace function public.issue_email_verification_challenge(
  p_email text,
  p_code_hash text,
  p_ip_hash text,
  p_expires_at timestamptz
) returns boolean
language sql
security invoker
set search_path = ''
as $$
  select public.issue_email_challenge(p_email, p_code_hash, p_ip_hash, p_expires_at, 'register');
$$;
revoke all on function public.issue_email_verification_challenge(text, text, text, timestamptz) from public, anon, authenticated;
grant execute on function public.issue_email_verification_challenge(text, text, text, timestamptz) to service_role;

create or replace function public.consume_email_verification_challenge(
  p_email text,
  p_code_hash text
) returns boolean
language sql
security invoker
set search_path = ''
as $$
  select public.consume_email_challenge(p_email, p_code_hash, 'register') = 'ok';
$$;
revoke all on function public.consume_email_verification_challenge(text, text) from public, anon, authenticated;
grant execute on function public.consume_email_verification_challenge(text, text) to service_role;

-- Look up an account by email without paging through every user.
-- Server (service role) only; never exposed to the browser.
create or replace function public.auth_user_id_by_email(p_email text)
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select id from auth.users where lower(email) = lower(p_email) limit 1;
$$;
revoke all on function public.auth_user_id_by_email(text) from public, anon, authenticated;
grant execute on function public.auth_user_id_by_email(text) to service_role;
