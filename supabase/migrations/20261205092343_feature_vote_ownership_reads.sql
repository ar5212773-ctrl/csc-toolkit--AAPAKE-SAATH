grant select on table public.feature_request_votes to authenticated;
drop policy if exists "Users can read their own feature votes" on public.feature_request_votes;
create policy "Users can read their own feature votes"
on public.feature_request_votes for select to authenticated
using ((select auth.uid()) = user_id);
