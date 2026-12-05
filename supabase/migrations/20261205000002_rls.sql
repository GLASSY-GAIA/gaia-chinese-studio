-- Row-Level Security: every user-owned row is visible/writable only when
-- user_id = auth.uid(). Child tables check ownership through their parent.
-- `(select auth.uid())` is evaluated once per statement (Supabase perf guidance).

alter table public.users              enable row level security;
alter table public.user_settings      enable row level security;
alter table public.content_items      enable row level security;
alter table public.content_sentences  enable row level security;
alter table public.user_dictionaries  enable row level security;
alter table public.dictionary_entries enable row level security;
alter table public.saved_items        enable row level security;
alter table public.saved_item_search  enable row level security;
alter table public.speaking_attempts  enable row level security;
alter table public.srs_schedule       enable row level security;
alter table public.tts_assets         enable row level security;
alter table public.user_xp_events     enable row level security;
alter table public.user_stats         enable row level security;
alter table public.garden_catalog     enable row level security;
alter table public.garden_projects    enable row level security;
alter table public.achievements       enable row level security;
alter table public.user_achievements  enable row level security;

-- users: read/update own profile (insert happens in the auth trigger).
create policy users_select on public.users for select to authenticated using (id = (select auth.uid()));
create policy users_update on public.users for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Directly owned tables: full CRUD on own rows.
create policy user_settings_all on public.user_settings for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy content_items_all on public.content_items for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy user_dictionaries_all on public.user_dictionaries for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy saved_items_all on public.saved_items for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy saved_item_search_all on public.saved_item_search for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy garden_projects_all on public.garden_projects for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Speaking attempts are append-only for the learner (no edits to past scores).
create policy speaking_attempts_select on public.speaking_attempts for select to authenticated
  using (user_id = (select auth.uid()));
create policy speaking_attempts_insert on public.speaking_attempts for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy speaking_attempts_delete on public.speaking_attempts for delete to authenticated
  using (user_id = (select auth.uid()));

-- XP ledger, stats and achievements are read-only to clients; the server
-- (service role / security-definer functions) enforces caps and diminishing returns.
create policy user_xp_events_select on public.user_xp_events for select to authenticated
  using (user_id = (select auth.uid()));
create policy user_stats_select on public.user_stats for select to authenticated
  using (user_id = (select auth.uid()));
create policy user_achievements_select on public.user_achievements for select to authenticated
  using (user_id = (select auth.uid()));

-- Child tables: ownership via parent.
create policy content_sentences_all on public.content_sentences for all to authenticated
  using (exists (select 1 from public.content_items c where c.id = content_id and c.user_id = (select auth.uid())))
  with check (exists (select 1 from public.content_items c where c.id = content_id and c.user_id = (select auth.uid())));

create policy dictionary_entries_all on public.dictionary_entries for all to authenticated
  using (exists (select 1 from public.user_dictionaries d where d.id = dictionary_id and d.user_id = (select auth.uid())))
  with check (exists (select 1 from public.user_dictionaries d where d.id = dictionary_id and d.user_id = (select auth.uid())));

create policy srs_schedule_all on public.srs_schedule for all to authenticated
  using (exists (select 1 from public.saved_items s where s.id = saved_item_id and s.user_id = (select auth.uid())))
  with check (exists (select 1 from public.saved_items s where s.id = saved_item_id and s.user_id = (select auth.uid())));

create policy tts_assets_all on public.tts_assets for all to authenticated
  using (exists (
    select 1 from public.content_sentences s join public.content_items c on c.id = s.content_id
    where s.id = sentence_id and c.user_id = (select auth.uid())))
  with check (exists (
    select 1 from public.content_sentences s join public.content_items c on c.id = s.content_id
    where s.id = sentence_id and c.user_id = (select auth.uid())));

-- Public catalogs: readable by everyone signed in; writable only by service role.
create policy garden_catalog_read on public.garden_catalog for select to authenticated using (true);
create policy achievements_read on public.achievements for select to authenticated using (true);

-- Helpful indexes for the ownership sub-selects.
create index if not exists saved_items_id_user_idx on public.saved_items (id, user_id);
create index if not exists content_items_id_user_idx on public.content_items (id, user_id);
create index if not exists user_dictionaries_id_user_idx on public.user_dictionaries (id, user_id);
