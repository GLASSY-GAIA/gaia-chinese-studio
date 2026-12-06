-- Phase 5: Library, Analytics & Gaia World.
--
-- 1. LIBRARY: content_items.folder / archived_at already exist (core schema); index folders.
-- 2. Gaia World: garden_projects remembers which stage-up the learner has already celebrated, and a
--    guard trigger keeps garden XP honest. Garden XP is derived from the server-owned XP ledger:
--    a project can never hold more than lifetime_xp minus what the learner's other projects hold,
--    is capped at the last milestone (1000), and its stage / entity type come from the catalog.
--    Clients choose WHICH project grows; they cannot make anything grow faster.
-- 3. Analytics read speaking_attempts / user_xp_events / user_stats, which RLS already scopes to
--    the owner (read-only for XP and stats).

create index if not exists content_items_folder_idx on public.content_items (user_id, folder) where archived_at is null;

alter table public.garden_projects
  add column if not exists seen_stage smallint not null default 0 check (seen_stage between 0 and 4);

create index if not exists garden_projects_user_idx on public.garden_projects (user_id, started_at);

create or replace function public.garden_projects_guard()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_lifetime integer;
  v_others integer;
  v_cat public.garden_catalog;
  v_max integer;
  v_stage smallint := 0;
  t integer;
begin
  select * into v_cat from public.garden_catalog where id = new.catalog_id;
  if not found then
    raise exception 'unknown garden catalog id %', new.catalog_id;
  end if;
  new.entity_type := v_cat.entity_type;
  v_max := v_cat.stage_thresholds[array_upper(v_cat.stage_thresholds, 1)];

  select coalesce(lifetime_xp, 0) into v_lifetime from public.user_stats where user_id = new.user_id;
  select coalesce(sum(current_xp), 0) into v_others from public.garden_projects
    where user_id = new.user_id and id <> new.id;
  new.current_xp := greatest(0, least(new.current_xp, v_max, coalesce(v_lifetime, 0) - v_others));

  foreach t in array v_cat.stage_thresholds loop
    if new.current_xp >= t then v_stage := v_stage + 1; end if;
  end loop;
  new.current_stage := v_stage;
  new.seen_stage := least(new.seen_stage, v_stage);
  if new.current_xp < v_max then
    new.completed_at := null;
  elsif new.completed_at is null then
    new.completed_at := now();
  end if;
  if new.completed_at is not null then
    new.is_active := false;
  end if;
  return new;
end $$;

drop trigger if exists garden_projects_guard on public.garden_projects;
create trigger garden_projects_guard before insert or update on public.garden_projects
  for each row execute function public.garden_projects_guard();
