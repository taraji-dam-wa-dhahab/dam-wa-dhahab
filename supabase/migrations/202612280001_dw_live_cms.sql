-- DAM WA DHAHAB 4.4 — Live CMS foundation
-- Additive migration. Review existing database objects before production use.
create table if not exists public.dw_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'editor' check (role in ('owner','admin','editor')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create or replace function public.dw_is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.dw_admins a where a.user_id=auth.uid() and a.active=true); $$;
revoke all on function public.dw_is_admin() from public;
grant execute on function public.dw_is_admin() to authenticated;
create or replace function public.dw_is_owner()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.dw_admins a where a.user_id=auth.uid() and a.active=true and a.role='owner'); $$;
revoke all on function public.dw_is_owner() from public;
grant execute on function public.dw_is_owner() to authenticated;

create table if not exists public.dw_content_items (
 id text primary key, type text not null default 'news' check(type in ('news','announcement','sponsor')),
 status text not null default 'draft' check(status in ('draft','published')), title text not null,
 summary text not null default '', image text not null default '', body text not null default '', updated_at timestamptz not null default now()
);
create table if not exists public.dw_media_assets (
 id text primary key, type text not null default 'صورة', name text not null, url text not null, created_at timestamptz not null default now()
);
create table if not exists public.dw_club_settings (
 id text primary key default 'main' check(id='main'), name text not null default '1919 MEMBERS CLUB',
 member_limit integer not null default 1919 check(member_limit>0), message text not null default '', updated_at timestamptz not null default now()
);
create table if not exists public.dw_matchday (
 id text primary key default 'main' check(id='main'), payload jsonb not null default '{"version":1,"timezone":"Africa/Tunis","matches":[]}'::jsonb,
 updated_at timestamptz not null default now()
);

alter table public.dw_admins enable row level security;
alter table public.dw_content_items enable row level security;
alter table public.dw_media_assets enable row level security;
alter table public.dw_club_settings enable row level security;
alter table public.dw_matchday enable row level security;
drop policy if exists "dw admins read own row" on public.dw_admins;
create policy "dw admins read own row" on public.dw_admins for select to authenticated using(user_id=auth.uid());
drop policy if exists "dw admins manage admins" on public.dw_admins;
create policy "dw admins manage admins" on public.dw_admins for all to authenticated
using(public.dw_is_owner())
with check(public.dw_is_owner());
drop policy if exists "public read published content" on public.dw_content_items;
create policy "public read published content" on public.dw_content_items for select to anon,authenticated using(status='published' or public.dw_is_admin());
drop policy if exists "admins manage content" on public.dw_content_items;
create policy "admins manage content" on public.dw_content_items for all to authenticated using(public.dw_is_admin()) with check(public.dw_is_admin());
drop policy if exists "public read media" on public.dw_media_assets;
create policy "public read media" on public.dw_media_assets for select to anon,authenticated using(true);
drop policy if exists "admins manage media" on public.dw_media_assets;
create policy "admins manage media" on public.dw_media_assets for all to authenticated using(public.dw_is_admin()) with check(public.dw_is_admin());
drop policy if exists "public read club settings" on public.dw_club_settings;
create policy "public read club settings" on public.dw_club_settings for select to anon,authenticated using(true);
drop policy if exists "admins manage club settings" on public.dw_club_settings;
create policy "admins manage club settings" on public.dw_club_settings for all to authenticated using(public.dw_is_admin()) with check(public.dw_is_admin());
drop policy if exists "public read matchday" on public.dw_matchday;
create policy "public read matchday" on public.dw_matchday for select to anon,authenticated using(true);
drop policy if exists "admins manage matchday" on public.dw_matchday;
create policy "admins manage matchday" on public.dw_matchday for all to authenticated using(public.dw_is_admin()) with check(public.dw_is_admin());
insert into public.dw_club_settings(id) values('main') on conflict(id) do nothing;
insert into public.dw_matchday(id) values('main') on conflict(id) do nothing;
-- Permission fixes applied before execution: public read through RLS, no public write.
grant execute on function public.dw_is_admin() to anon,authenticated;
grant execute on function public.dw_is_owner() to anon,authenticated;
grant select on public.dw_content_items,public.dw_media_assets,public.dw_club_settings,public.dw_matchday to anon,authenticated;
grant insert,update,delete on public.dw_content_items,public.dw_media_assets,public.dw_club_settings,public.dw_matchday to authenticated;
grant select,insert,update,delete on public.dw_admins to authenticated;
