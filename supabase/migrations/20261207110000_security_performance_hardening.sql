-- Security/performance hardening for CSC Toolkit.
-- Keep user data isolated while allowing only the owner role to read feedback.

drop policy if exists "Users manage their own saved AI messages" on public.ai_saved_messages;
create policy "Users manage their own saved AI messages"
  on public.ai_saved_messages for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can submit own feedback" on public.feedback_messages;
create policy "Users can submit own feedback"
  on public.feedback_messages for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Owners can read feedback messages" on public.feedback_messages;
create policy "Owners can read feedback messages"
  on public.feedback_messages for select to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'owner');

drop policy if exists "Users can read own subscription" on public.subscriptions;
create policy "Users can read own subscription"
  on public.subscriptions for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can read own activity consent" on public.user_activity_consents;
create policy "Users can read own activity consent"
  on public.user_activity_consents for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Only owners can read CSC workspace metrics" on public.csc_workspace_metrics;
create policy "Only owners can read CSC workspace metrics"
  on public.csc_workspace_metrics for select to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'owner');

-- Remove the exact duplicate index; keep the DESC composite index used by quota checks.
drop index if exists public.ai_usage_events_user_created_idx;

-- Cover user_id foreign keys for efficient account cleanup and user-scoped queries.
create index if not exists feature_request_votes_user_id_idx
  on public.feature_request_votes (user_id);
create index if not exists feature_requests_user_id_idx
  on public.feature_requests (user_id);
create index if not exists site_activity_events_user_id_idx
  on public.site_activity_events (user_id);

-- Keep trial creation server-controlled and pin the SECURITY DEFINER search path.
create or replace function public.get_or_create_trial_start(
  p_started_at timestamptz default null
)
returns timestamptz
language plpgsql
security definer
set search_path = ''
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
