create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null,
  status text not null default 'inactive',
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_subscription_id text,
  current_period_end timestamptz,
  current_period_start timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id)
);

alter table public.subscriptions
  add column if not exists razorpay_subscription_id text,
  add column if not exists current_period_start timestamptz;

create unique index if not exists subscriptions_razorpay_subscription_id_key
  on public.subscriptions (razorpay_subscription_id)
  where razorpay_subscription_id is not null;

alter table public.subscriptions enable row level security;
-- Edge Function uses service_role to verify subscription entitlements.
grant select on public.subscriptions to service_role;

drop policy if exists "Users can read own subscription" on public.subscriptions;
create policy "Users can read own subscription"
  on public.subscriptions for select
  using (auth.uid() = user_id);

create table if not exists public.user_activity_consents (
  user_id uuid primary key references auth.users(id) on delete cascade,
  share_account_email boolean not null default false,
  public_display boolean not null default false,
  consent_version text not null default 'v2',
  updated_at timestamptz not null default now()
);

alter table public.user_activity_consents enable row level security;

drop policy if exists "Users can read own activity consent" on public.user_activity_consents;
create policy "Users can read own activity consent"
  on public.user_activity_consents for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create own activity consent" on public.user_activity_consents;
drop policy if exists "Users can update own activity consent" on public.user_activity_consents;
revoke insert, update, delete on public.user_activity_consents from anon, authenticated;
grant select on public.user_activity_consents to authenticated;

create table if not exists public.site_activity_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null,
  tool_name text not null,
  public_visible boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists site_activity_events_created_at_idx
  on public.site_activity_events (created_at desc);

alter table public.site_activity_events enable row level security;

create table if not exists public.feedback_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null check (category in ('suggestion', 'problem', 'other')),
  message text not null check (char_length(message) between 5 and 1500),
  reply_email text,
  created_at timestamptz not null default now()
);

create index if not exists feedback_messages_user_created_at_idx
  on public.feedback_messages (user_id, created_at desc);

alter table public.feedback_messages enable row level security;

-- Authenticated users may submit feedback only for their own account.
drop policy if exists "Users can submit own feedback" on public.feedback_messages;
create policy "Users can submit own feedback"
  on public.feedback_messages for insert to authenticated
  with check (auth.uid() = user_id);
grant insert on public.feedback_messages to authenticated;

create or replace function public.save_user_activity_consent(
  p_user_id uuid,
  p_share_account_email boolean,
  p_public_display boolean,
  p_consent_version text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_activity_consents (
    user_id, share_account_email, public_display, consent_version, updated_at
  )
  values (
    p_user_id, p_share_account_email, p_public_display, p_consent_version, now()
  )
  on conflict (user_id) do update set
    share_account_email = excluded.share_account_email,
    public_display = excluded.public_display,
    consent_version = excluded.consent_version,
    updated_at = excluded.updated_at;

  if not p_share_account_email and not p_public_display then
    delete from public.site_activity_events
    where user_id = p_user_id;
  elsif not p_public_display then
    update public.site_activity_events
    set public_visible = false
    where user_id = p_user_id and public_visible = true;
  end if;
end;
$$;

revoke all on function public.save_user_activity_consent(uuid, boolean, boolean, text) from public, anon, authenticated;
grant execute on function public.save_user_activity_consent(uuid, boolean, boolean, text) to service_role;


-- Private AI message saves. Each authenticated user can access only their own rows.
create table if not exists public.ai_saved_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  prompt text not null check (char_length(prompt) between 1 and 2000),
  answer text not null check (char_length(answer) between 1 and 8000),
  language text not null default 'auto',
  created_at timestamptz not null default now()
);
create index if not exists ai_saved_messages_user_created_at_idx
  on public.ai_saved_messages (user_id, created_at desc);
alter table public.ai_saved_messages enable row level security;
drop policy if exists "Users manage their own saved AI messages" on public.ai_saved_messages;
create policy "Users manage their own saved AI messages"
  on public.ai_saved_messages for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, delete on public.ai_saved_messages to authenticated;

-- Only trusted owner accounts may read the feedback inbox.
drop policy if exists "Owners can read feedback messages" on public.feedback_messages;
create policy "Owners can read feedback messages"
  on public.feedback_messages for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');
grant select on public.feedback_messages to authenticated;


-- Server-managed 30-day trial period used by the AI assistant.
create table if not exists public.user_trial_periods (
  user_id uuid primary key references auth.users(id) on delete cascade,
  started_at timestamptz not null default now()
);
alter table public.user_trial_periods enable row level security;
revoke all on public.user_trial_periods from anon, authenticated;
grant select, insert, update, delete on public.user_trial_periods to service_role;

-- The browser asks for the trial start time after login. The database owns the
-- timestamp; client-provided values are deliberately ignored.
create or replace function public.get_or_create_trial_start(p_started_at timestamptz default null)
returns timestamptz
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_started_at timestamptz;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;
  insert into public.user_trial_periods (user_id, started_at)
  values (v_user_id, now())
  on conflict (user_id) do nothing;
  select started_at into v_started_at
  from public.user_trial_periods
  where user_id = v_user_id;
  return v_started_at;
end;
$$;
revoke all on function public.get_or_create_trial_start(timestamptz) from public, anon;
grant execute on function public.get_or_create_trial_start(timestamptz) to authenticated;

-- AI request accounting. Only the Edge Function service role can consume quota.
create table if not exists public.ai_usage_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists ai_usage_events_user_created_idx
  on public.ai_usage_events (user_id, created_at desc);
alter table public.ai_usage_events enable row level security;
revoke all on public.ai_usage_events from anon, authenticated;
grant select, insert, delete on public.ai_usage_events to service_role;

create or replace function public.consume_ai_usage(p_user_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_now timestamptz := now();
  v_minute_count integer;
  v_day_count integer;
begin
  if p_user_id is null then
    return false;
  end if;

  -- Serialize requests per user so simultaneous requests cannot bypass limits.
  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text, 0));

  select count(*) filter (where created_at >= v_now - interval '1 minute'),
         count(*) filter (where created_at >= date_trunc('day', v_now))
    into v_minute_count, v_day_count
  from public.ai_usage_events
  where user_id = p_user_id
    and created_at >= date_trunc('day', v_now);

  if v_minute_count >= 5 or v_day_count >= 30 then
    return false;
  end if;

  insert into public.ai_usage_events (user_id, created_at)
  values (p_user_id, v_now);
  return true;
end;
$$;
revoke all on function public.consume_ai_usage(uuid) from public, anon, authenticated;
grant execute on function public.consume_ai_usage(uuid) to service_role;


-- CSC Toolkit feature request and voting schema.
-- Apply with Supabase SQL Editor if the migration is not already present.
create table if not exists public.feature_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 5 and 100),
  description text not null check (char_length(description) between 10 and 1000),
  category text not null default 'other' check (category in ('pdf','photo','document','calculator','converter','other')),
  status text not null default 'planned' check (status in ('planned','in_progress','released','declined')),
  vote_count integer not null default 0 check (vote_count >= 0),
  created_at timestamptz not null default now()
);
create index if not exists feature_requests_created_at_idx on public.feature_requests(created_at desc);
create index if not exists feature_requests_vote_count_idx on public.feature_requests(vote_count desc, created_at desc);
alter table public.feature_requests enable row level security;
revoke all on table public.feature_requests from anon, authenticated;
revoke select on table public.feature_requests from anon, authenticated;
grant select (id, title, description, category, status, vote_count, created_at) on table public.feature_requests to anon, authenticated;
revoke insert on table public.feature_requests from authenticated;
grant insert (user_id, title, description, category) on table public.feature_requests to authenticated;
drop policy if exists "Feature requests are publicly readable" on public.feature_requests;
create policy "Feature requests are publicly readable" on public.feature_requests for select to anon, authenticated using (true);
drop policy if exists "Users submit their own feature requests" on public.feature_requests;
create policy "Users submit their own feature requests" on public.feature_requests for insert to authenticated with check ((select auth.uid()) = user_id);
create table if not exists public.feature_request_votes (
  request_id uuid not null references public.feature_requests(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (request_id, user_id)
);
alter table public.feature_request_votes enable row level security;
revoke all on table public.feature_request_votes from anon, authenticated;
grant delete on table public.feature_request_votes to authenticated;
revoke select on table public.feature_request_votes from authenticated;
grant select (request_id) on table public.feature_request_votes to authenticated;
revoke insert on table public.feature_request_votes from authenticated;
grant insert (request_id, user_id) on table public.feature_request_votes to authenticated;
drop policy if exists "Users can read their own feature votes" on public.feature_request_votes;
create policy "Users can read their own feature votes" on public.feature_request_votes for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users add their own feature votes" on public.feature_request_votes;
create policy "Users add their own feature votes" on public.feature_request_votes for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users remove their own feature votes" on public.feature_request_votes;
create policy "Users remove their own feature votes" on public.feature_request_votes for delete to authenticated using ((select auth.uid()) = user_id);
create or replace function public.vote_feature_request(p_request_id uuid)
returns integer language plpgsql security definer set search_path = '' as $$
declare v_user_id uuid := auth.uid(); v_count integer;
begin
  if v_user_id is null then raise exception 'Authentication required'; end if;
  insert into public.feature_request_votes(request_id,user_id) values(p_request_id,v_user_id) on conflict(request_id,user_id) do nothing;
  update public.feature_requests fr set vote_count=(select count(*)::integer from public.feature_request_votes v where v.request_id=fr.id) where fr.id=p_request_id returning fr.vote_count into v_count;
  if v_count is null then raise exception 'Feature request not found'; end if;
  return v_count;
end; $$;
revoke all on function public.vote_feature_request(uuid) from public, anon;
grant execute on function public.vote_feature_request(uuid) to authenticated;
create or replace function public.unvote_feature_request(p_request_id uuid)
returns integer language plpgsql security definer set search_path = '' as $$
declare v_user_id uuid := auth.uid(); v_count integer;
begin
  if v_user_id is null then raise exception 'Authentication required'; end if;
  delete from public.feature_request_votes where request_id=p_request_id and user_id=v_user_id;
  update public.feature_requests fr set vote_count=(select count(*)::integer from public.feature_request_votes v where v.request_id=fr.id) where fr.id=p_request_id returning fr.vote_count into v_count;
  if v_count is null then raise exception 'Feature request not found'; end if;
  return v_count;
end; $$;
revoke all on function public.unvote_feature_request(uuid) from public, anon;
grant execute on function public.unvote_feature_request(uuid) to authenticated;
