revoke insert on table public.feature_requests from authenticated;
grant insert (user_id, title, description, category) on table public.feature_requests to authenticated;
revoke insert on table public.feature_request_votes from authenticated;
grant insert (request_id, user_id) on table public.feature_request_votes to authenticated;
