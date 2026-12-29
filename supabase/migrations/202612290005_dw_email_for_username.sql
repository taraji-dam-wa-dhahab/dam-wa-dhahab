create or replace function public.dw_email_for_username(p_username text) returns text language sql stable security definer set search_path=public,auth as $$ select u.email from dw_community_profiles pr join auth.users u on u.id=pr.user_id where lower(trim(pr.display_name))=lower(trim(p_username)) limit 1 $$;
grant execute on function public.dw_email_for_username(text) to anon,authenticated;
