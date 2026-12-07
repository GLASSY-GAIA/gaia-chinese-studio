-- GAIA STUDIO cloud sync (guest-first, local-first).
--
-- The browser is the source of truth while the learner works; signed-in learners mirror every
-- change here through CloudSyncEngine (src/lib/sync/CloudSyncEngine.ts) and merge on sign-in.
-- Every table is owner-only: RLS `user_id = auth.uid()`.
--
-- 1. updated_at keeps a timestamp the client sends (last-writer-wins needs the DEVICE's edit
--    time, not the upload time); writes that don't set it still get now().
-- 2. saved_items: source columns so a clip / sentence can be rebuilt on another device.
-- 3. user_settings: the whole universal settings record as json + its edit time.
-- 4. weekly_gardens: per-day minutes / XP for the weekly diorama.
-- 5. user_stats: the learner's own device ledger now writes its aggregate row.
-- 6. user_sync_records: small per-user records with no table of their own (stats snapshot,
--    speaking attempts, XP events, garden projects, garden background prefs).

-- 1 -------------------------------------------------------------------------
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  if tg_op = 'UPDATE' and new.updated_at is distinct from old.updated_at then
    return new;
  end if;
  new.updated_at := now();
  return new;
end $$;

-- 2 -------------------------------------------------------------------------
alter table public.saved_items
  add column if not exists source_type text not null default 'upload' check (source_type in ('upload', 'youtube', 'text')),
  add column if not exists youtube_video_id text,
  add column if not exists source_title text,
  add column if not exists tokens_json jsonb;

-- content_items.progress_cursor already exists (core schema).

-- 3 -------------------------------------------------------------------------
alter table public.user_settings
  add column if not exists settings_json jsonb,
  add column if not exists settings_updated_at timestamptz;

-- 4 -------------------------------------------------------------------------
alter table public.weekly_gardens
  add column if not exists days jsonb not null default '{}'::jsonb;

-- 5 -------------------------------------------------------------------------
drop policy if exists user_stats_owner_insert on public.user_stats;
create policy user_stats_owner_insert on public.user_stats for insert to authenticated
  with check (user_id = (select auth.uid()));
drop policy if exists user_stats_owner_update on public.user_stats;
create policy user_stats_owner_update on public.user_stats for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- 6 -------------------------------------------------------------------------
create table if not exists public.user_sync_records (
  user_id uuid not null references public.users (id) on delete cascade,
  kind text not null check (kind in ('stats', 'attempt', 'xp_event', 'garden', 'garden_prefs')),
  id text not null,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);
alter table public.user_sync_records enable row level security;
drop policy if exists user_sync_records_all on public.user_sync_records;
create policy user_sync_records_all on public.user_sync_records for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
drop trigger if exists user_sync_records_updated_at on public.user_sync_records;
create trigger user_sync_records_updated_at before update on public.user_sync_records
  for each row execute function public.set_updated_at();

drop trigger if exists weekly_gardens_updated_at on public.weekly_gardens;
create trigger weekly_gardens_updated_at before update on public.weekly_gardens
  for each row execute function public.set_updated_at();
