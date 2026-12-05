revoke select on table public.feature_requests from anon, authenticated;
grant select (id, title, description, category, status, vote_count, created_at) on table public.feature_requests to anon, authenticated;
revoke select on table public.feature_request_votes from authenticated;
grant select (request_id) on table public.feature_request_votes to authenticated;
