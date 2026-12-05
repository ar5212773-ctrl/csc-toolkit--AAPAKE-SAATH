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
