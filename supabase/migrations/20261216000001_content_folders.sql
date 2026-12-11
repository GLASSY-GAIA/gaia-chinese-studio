-- THƯ VIỆN content folders.
-- 1. content_items.folder_id: the ContentFolder an item belongs to (null = Chưa phân loại).
-- 2. user_sync_records may hold the folder list (kind 'content_folders', id 'main').

alter table public.content_items add column if not exists folder_id text;

alter table public.user_sync_records drop constraint if exists user_sync_records_kind_check;
alter table public.user_sync_records
  add constraint user_sync_records_kind_check
  check (kind in ('stats', 'attempt', 'xp_event', 'garden', 'garden_prefs', 'content_folders'));
