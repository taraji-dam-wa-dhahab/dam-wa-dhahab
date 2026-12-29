-- DAM WA DHAHAB 2026-12-29 | In-app notifications, community images, weekly ranking.
-- Additive only. Builds on the approved 4.4-4.8 schema. Free tier only.

-- 1) Community post images (private bucket; shown only to signed-in members
--    and only after the post is published).
alter table public.dw_posts add column if not exists image_path text;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('dw-community-images','dw-community-images',false,2097152,
        array['image/jpeg','image/png','image/webp'])
on conflict (id) do update
  set public=false, file_size_limit=2097152,
      allowed_mime_types=array['image/jpeg','image/png','image/webp'];

drop policy if exists dw_images_insert_own on storage.objects;
create policy dw_images_insert_own on storage.objects for insert to authenticated
  with check (bucket_id='dw-community-images'
    and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists dw_images_read_members on storage.objects;
create policy dw_images_read_members on storage.objects for select to authenticated
  using (bucket_id='dw-community-images' and (
    (storage.foldername(name))[1] = auth.uid()::text
    or public.dw_is_admin()
    or exists (select 1 from public.dw_posts p
               where p.image_path = storage.objects.name and p.status='published')
  ));

drop policy if exists dw_images_delete_own on storage.objects;
create policy dw_images_delete_own on storage.objects for delete to authenticated
  using (bucket_id='dw-community-images'
    and (storage.foldername(name))[1] = auth.uid()::text);

-- 2) In-app notifications.
create table if not exists public.dw_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  kind text not null check (kind in ('comment','reaction','post_published','comment_published')),
  title text not null,
  body text not null default '',
  post_id uuid references public.dw_posts(id) on delete cascade,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists dw_notifications_user_idx
  on public.dw_notifications(user_id, is_read, created_at desc);
alter table public.dw_notifications enable row level security;

drop policy if exists dw_notifications_read_own on public.dw_notifications;
create policy dw_notifications_read_own on public.dw_notifications
  for select to authenticated using (user_id = auth.uid());
drop policy if exists dw_notifications_update_own on public.dw_notifications;
create policy dw_notifications_update_own on public.dw_notifications
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, update on public.dw_notifications to authenticated;

create or replace function public.dw_notify()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_owner uuid; v_name text;
begin
  select display_name into v_name from public.dw_community_profiles
   where user_id = coalesce(new.user_id, new.user_id);
  if tg_table_name = 'dw_comments' and tg_op = 'INSERT' then
    select user_id into v_owner from public.dw_posts where id = new.post_id;
    if v_owner is not null and v_owner <> new.user_id then
      insert into public.dw_notifications(user_id, actor_id, kind, title, body, post_id)
      values (v_owner, new.user_id, 'comment', 'تعليق جديد على منشورك',
              coalesce(v_name,'مكشّخ') || ' علّق على منشورك، والتعليق في المراجعة.', new.post_id);
    end if;
  elsif tg_table_name = 'dw_post_reactions' and tg_op = 'INSERT' then
    select user_id into v_owner from public.dw_posts where id = new.post_id;
    if v_owner is not null and v_owner <> new.user_id then
      insert into public.dw_notifications(user_id, actor_id, kind, title, body, post_id)
      values (v_owner, new.user_id, 'reaction', 'تفاعل جديد',
              coalesce(v_name,'مكشّخ') || ' تفاعل مع منشورك.', new.post_id);
    end if;
  elsif tg_table_name = 'dw_posts' and tg_op = 'UPDATE'
        and old.status <> 'published' and new.status = 'published' then
    insert into public.dw_notifications(user_id, actor_id, kind, title, body, post_id)
    values (new.user_id, null, 'post_published', 'نُشر منشورك',
            'منشورك ظهر الآن في ساحة المكشّخين.', new.id);
  elsif tg_table_name = 'dw_comments' and tg_op = 'UPDATE'
        and old.status <> 'published' and new.status = 'published' then
    insert into public.dw_notifications(user_id, actor_id, kind, title, body, post_id)
    values (new.user_id, null, 'comment_published', 'نُشر تعليقك',
            'تعليقك ظهر الآن تحت المنشور.', new.post_id);
  end if;
  return new;
end $$;

drop trigger if exists dw_notify_comment on public.dw_comments;
create trigger dw_notify_comment after insert or update of status on public.dw_comments
  for each row execute function public.dw_notify();
drop trigger if exists dw_notify_reaction on public.dw_post_reactions;
create trigger dw_notify_reaction after insert on public.dw_post_reactions
  for each row execute function public.dw_notify();
drop trigger if exists dw_notify_post on public.dw_posts;
create trigger dw_notify_post after update of status on public.dw_posts
  for each row execute function public.dw_notify();

-- 3) Weekly ranking (last 7 days, published activity only).
--    Points: published post 10, published comment 5, reaction received 2, prediction 3.
create or replace function public.dw_weekly_ranking()
returns table (display_name text, points bigint, posts bigint, comments bigint,
               reactions bigint, predictions bigint)
language sql stable security definer set search_path = public as $$
  with since as (select now() - interval '7 days' as t),
  p as (select user_id, count(*) n from public.dw_posts, since
        where status='published' and created_at >= since.t group by user_id),
  c as (select user_id, count(*) n from public.dw_comments, since
        where status='published' and created_at >= since.t group by user_id),
  r as (select po.user_id, count(*) n from public.dw_post_reactions re
        join public.dw_posts po on po.id = re.post_id, since
        where re.created_at >= since.t group by po.user_id),
  pr as (select user_id, count(*) n from public.dw_predictions, since
         where created_at >= since.t group by user_id),
  ids as (select user_id from p union select user_id from c
          union select user_id from r union select user_id from pr)
  select coalesce(cp.display_name, 'مكشّخ'),
         coalesce(p.n,0)*10 + coalesce(c.n,0)*5 + coalesce(r.n,0)*2 + coalesce(pr.n,0)*3,
         coalesce(p.n,0), coalesce(c.n,0), coalesce(r.n,0), coalesce(pr.n,0)
  from ids
  left join public.dw_community_profiles cp on cp.user_id = ids.user_id
  left join p on p.user_id = ids.user_id
  left join c on c.user_id = ids.user_id
  left join r on r.user_id = ids.user_id
  left join pr on pr.user_id = ids.user_id
  order by 2 desc, 3 desc
  limit 20;
$$;
revoke all on function public.dw_weekly_ranking() from public;
grant execute on function public.dw_weekly_ranking() to anon, authenticated;
