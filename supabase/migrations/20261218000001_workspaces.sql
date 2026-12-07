-- Workspaces: 🇻🇳 Hoa – Việt ('vi') and 🇬🇧 Chinese – English ('en') sync independently.
-- Every synced row gets a workspace_id; existing rows belong to 'vi'. Keys that were unique per
-- user become unique per user AND workspace. Safe to run once; re-running is a no-op.
-- Until this runs, the app keeps syncing the vi workspace as before and keeps the en workspace
-- on the device only.

alter table public.content_items     add column if not exists workspace_id text not null default 'vi' check (workspace_id in ('vi', 'en'));
alter table public.saved_items       add column if not exists workspace_id text not null default 'vi' check (workspace_id in ('vi', 'en'));
alter table public.weekly_gardens    add column if not exists workspace_id text not null default 'vi' check (workspace_id in ('vi', 'en'));
alter table public.user_sync_records add column if not exists workspace_id text not null default 'vi' check (workspace_id in ('vi', 'en'));
alter table public.user_stats        add column if not exists workspace_id text not null default 'vi' check (workspace_id in ('vi', 'en'));
alter table public.user_settings     add column if not exists workspace_id text not null default 'vi' check (workspace_id in ('vi', 'en'));
-- Tables that exist only in some deployments.
do $$ begin
  if to_regclass('public.content_folders') is not null then
    execute 'alter table public.content_folders add column if not exists workspace_id text not null default ''vi''';
  end if;
  if to_regclass('public.srs_schedule') is not null then
    execute 'alter table public.srs_schedule add column if not exists workspace_id text not null default ''vi''';
  end if;
  if to_regclass('public.speaking_attempts') is not null then
    execute 'alter table public.speaking_attempts add column if not exists workspace_id text not null default ''vi''';
  end if;
end $$;

-- Per-user keys → per-user-and-workspace keys.
alter table public.weekly_gardens drop constraint if exists weekly_gardens_pkey;
alter table public.weekly_gardens add primary key (user_id, workspace_id, week_key);

alter table public.user_sync_records drop constraint if exists user_sync_records_pkey;
alter table public.user_sync_records add primary key (user_id, workspace_id, kind, id);

alter table public.user_stats drop constraint if exists user_stats_pkey;
alter table public.user_stats add primary key (user_id, workspace_id);

alter table public.user_settings drop constraint if exists user_settings_pkey;
alter table public.user_settings add primary key (user_id, workspace_id);

drop index if exists public.saved_items_unique_sentence;
create unique index saved_items_unique_sentence on public.saved_items (user_id, workspace_id, sentence_id)
  where item_type = 'sentence' and sentence_id is not null;
drop index if exists public.saved_items_unique_vocab;
create unique index saved_items_unique_vocab on public.saved_items (user_id, workspace_id, headword)
  where item_type = 'vocab';

create index if not exists content_items_workspace_idx on public.content_items (user_id, workspace_id);
create index if not exists saved_items_workspace_idx on public.saved_items (user_id, workspace_id);
