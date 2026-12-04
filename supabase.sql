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
