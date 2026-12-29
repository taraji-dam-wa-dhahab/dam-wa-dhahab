-- DAM WA DHAHAB 4.6–4.8 | Community + Match Center + Member Experience
-- Additive migration. Apply after reviewing the existing 4.4 migration.
create table if not exists public.dw_community_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null check (char_length(display_name) between 2 and 40),
 bio text not null default '' check (char_length(bio)<=240),
 avatar_url text not null default '',
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.dw_posts (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 body text not null check(char_length(body) between 1 and 1200),
 status text not null default 'pending' check(status in ('pending','published','hidden')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.dw_comments (
 id uuid primary key default gen_random_uuid(), post_id uuid not null references public.dw_posts(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 body text not null check(char_length(body) between 1 and 500),
 status text not null default 'pending' check(status in ('pending','published','hidden')),
 created_at timestamptz not null default now()
);
create table if not exists public.dw_post_reactions (
 post_id uuid not null references public.dw_posts(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 reaction text not null default '❤️' check(reaction in ('❤️','💛','🔥','👏')),
 created_at timestamptz not null default now(), primary key(post_id,user_id)
);
create table if not exists public.dw_live_matches (
 id uuid primary key default gen_random_uuid(), home_name text not null default 'الترجي الرياضي التونسي', away_name text not null,
 competition text not null default '', kickoff_at timestamptz, status text not null default 'scheduled' check(status in ('scheduled','live','finished','postponed')),
 home_score integer not null default 0 check(home_score>=0), away_score integer not null default 0 check(away_score>=0),
 venue text not null default '', note text not null default '', is_featured boolean not null default false,
 updated_at timestamptz not null default now()
);
create table if not exists public.dw_live_events (
 id uuid primary key default gen_random_uuid(), match_id uuid not null references public.dw_live_matches(id) on delete cascade,
 minute text not null default '', event_type text not null default 'info', description text not null,
 created_at timestamptz not null default now()
);
create table if not exists public.dw_predictions (
 id uuid primary key default gen_random_uuid(), match_id uuid not null references public.dw_live_matches(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 home_score integer not null check(home_score between 0 and 20), away_score integer not null check(away_score between 0 and 20),
 created_at timestamptz not null default now(), unique(match_id,user_id)
);
create table if not exists public.dw_member_badges (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 badge_code text not null, badge_name text not null, description text not null default '', awarded_at timestamptz not null default now(),
 unique(user_id,badge_code)
);
create index if not exists dw_posts_feed_idx on public.dw_posts(status,created_at desc);
create index if not exists dw_comments_post_idx on public.dw_comments(post_id,status,created_at);
create index if not exists dw_live_matches_featured_idx on public.dw_live_matches(is_featured, kickoff_at desc);
create index if not exists dw_live_events_match_idx on public.dw_live_events(match_id,created_at desc);

alter table public.dw_community_profiles enable row level security;
alter table public.dw_posts enable row level security;
alter table public.dw_comments enable row level security;
alter table public.dw_post_reactions enable row level security;
alter table public.dw_live_matches enable row level security;
alter table public.dw_live_events enable row level security;
alter table public.dw_predictions enable row level security;
alter table public.dw_member_badges enable row level security;

-- Profiles: public display; each member edits only their own profile.
drop policy if exists dw_profiles_public_read on public.dw_community_profiles;
create policy dw_profiles_public_read on public.dw_community_profiles for select to anon,authenticated using(true);
drop policy if exists dw_profiles_insert_own on public.dw_community_profiles;
create policy dw_profiles_insert_own on public.dw_community_profiles for insert to authenticated with check(user_id=auth.uid());
drop policy if exists dw_profiles_update_own on public.dw_community_profiles;
create policy dw_profiles_update_own on public.dw_community_profiles for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());

-- User-generated content is submitted as pending; only an admin publishes it.
drop policy if exists dw_posts_public_read on public.dw_posts;
create policy dw_posts_public_read on public.dw_posts for select to anon,authenticated using(status='published' or user_id=auth.uid() or public.dw_is_admin());
drop policy if exists dw_posts_insert_own on public.dw_posts;
create policy dw_posts_insert_own on public.dw_posts for insert to authenticated with check(user_id=auth.uid() and status='pending');
drop policy if exists dw_posts_update_own_pending on public.dw_posts;
create policy dw_posts_update_own_pending on public.dw_posts for update to authenticated using(user_id=auth.uid() and status='pending') with check(user_id=auth.uid() and status='pending');
drop policy if exists dw_posts_admin_manage on public.dw_posts;
create policy dw_posts_admin_manage on public.dw_posts for all to authenticated using(public.dw_is_admin()) with check(public.dw_is_admin());

drop policy if exists dw_comments_public_read on public.dw_comments;
create policy dw_comments_public_read on public.dw_comments for select to anon,authenticated using(status='published' or user_id=auth.uid() or public.dw_is_admin());
drop policy if exists dw_comments_insert_own on public.dw_comments;
create policy dw_comments_insert_own on public.dw_comments for insert to authenticated with check(user_id=auth.uid() and status='pending');
drop policy if exists dw_comments_admin_manage on public.dw_comments;
create policy dw_comments_admin_manage on public.dw_comments for all to authenticated using(public.dw_is_admin()) with check(public.dw_is_admin());

drop policy if exists dw_reactions_public_read on public.dw_post_reactions;
create policy dw_reactions_public_read on public.dw_post_reactions for select to anon,authenticated using(true);
drop policy if exists dw_reactions_own_insert on public.dw_post_reactions;
create policy dw_reactions_own_insert on public.dw_post_reactions for insert to authenticated with check(user_id=auth.uid());
drop policy if exists dw_reactions_own_delete on public.dw_post_reactions;
create policy dw_reactions_own_delete on public.dw_post_reactions for delete to authenticated using(user_id=auth.uid());

drop policy if exists dw_live_matches_public_read on public.dw_live_matches;
create policy dw_live_matches_public_read on public.dw_live_matches for select to anon,authenticated using(true);
drop policy if exists dw_live_matches_admin_manage on public.dw_live_matches;
create policy dw_live_matches_admin_manage on public.dw_live_matches for all to authenticated using(public.dw_is_admin()) with check(public.dw_is_admin());
drop policy if exists dw_live_events_public_read on public.dw_live_events;
create policy dw_live_events_public_read on public.dw_live_events for select to anon,authenticated using(true);
drop policy if exists dw_live_events_admin_manage on public.dw_live_events;
create policy dw_live_events_admin_manage on public.dw_live_events for all to authenticated using(public.dw_is_admin()) with check(public.dw_is_admin());

drop policy if exists dw_predictions_own_read on public.dw_predictions;
create policy dw_predictions_own_read on public.dw_predictions for select to authenticated using(user_id=auth.uid() or public.dw_is_admin());
drop policy if exists dw_predictions_own_insert on public.dw_predictions;
create policy dw_predictions_own_insert on public.dw_predictions for insert to authenticated with check(user_id=auth.uid());
drop policy if exists dw_predictions_own_update on public.dw_predictions;
create policy dw_predictions_own_update on public.dw_predictions for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists dw_predictions_admin_read on public.dw_predictions;
create policy dw_predictions_admin_read on public.dw_predictions for all to authenticated using(public.dw_is_admin()) with check(public.dw_is_admin());

drop policy if exists dw_badges_public_read on public.dw_member_badges;
create policy dw_badges_public_read on public.dw_member_badges for select to anon,authenticated using(true);
drop policy if exists dw_badges_admin_manage on public.dw_member_badges;
create policy dw_badges_admin_manage on public.dw_member_badges for all to authenticated using(public.dw_is_admin()) with check(public.dw_is_admin());

grant select on public.dw_community_profiles,public.dw_posts,public.dw_comments,public.dw_post_reactions,public.dw_live_matches,public.dw_live_events,public.dw_member_badges to anon,authenticated;
grant insert,update on public.dw_community_profiles to authenticated;
grant insert,update,delete on public.dw_posts to authenticated;
grant insert on public.dw_comments to authenticated;
grant insert,delete on public.dw_post_reactions to authenticated;
grant select,insert,update on public.dw_predictions to authenticated;
grant all on public.dw_live_matches,public.dw_live_events,public.dw_member_badges to authenticated;
create unique index if not exists dw_post_reactions_post_user_uidx on public.dw_post_reactions(post_id,user_id);
