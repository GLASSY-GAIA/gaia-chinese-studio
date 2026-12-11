-- Phase 4: Save Center & Speaking SRS.
--
-- 1. Multi-field search: saved_item_search gains the remaining separately-indexed fields
--    (compact toneless pinyin, Vietnamese without diacritics, Hán-Việt, notes) plus trigram
--    indexes, and search_saved_items(q) ranks the caller's own items (RLS applies: security invoker).
-- 2. srs_schedule (the normalized table) mirrors saved_items.srs_schedule (jsonb) via trigger, and
--    mastery_status follows the scheduler ("strong" = ≥3 consecutive successes, last three ≥ 80).

create schema if not exists extensions;
create extension if not exists pg_trgm with schema extensions;

alter table public.saved_item_search
  add column if not exists pinyin_compact text not null default '',
  add column if not exists vi_plain text not null default '',
  add column if not exists vi_dict text,          -- every dictionary sense of the item's words (null = not looked up yet)
  add column if not exists han_viet text not null default '',
  add column if not exists notes text not null default '';

create index if not exists saved_item_search_hanzi_trgm on public.saved_item_search using gin (hanzi extensions.gin_trgm_ops);
create index if not exists saved_item_search_vi_trgm on public.saved_item_search using gin (vi_text extensions.gin_trgm_ops);
create index if not exists saved_item_search_vi_plain_trgm on public.saved_item_search using gin (vi_plain extensions.gin_trgm_ops);
create index if not exists saved_item_search_pinyin_trgm on public.saved_item_search using gin (pinyin_compact extensions.gin_trgm_ops);
create index if not exists saved_item_search_hsk_idx on public.saved_item_search using gin (hsk_levels);

-- Ranked search over the caller's saved items. Field weights match src/lib/save/search.ts.
create or replace function public.search_saved_items(q text, max_results integer default 100)
returns table (saved_item_id uuid, score integer, field text)
language sql stable security invoker set search_path = public, extensions as $$
  with needle as (select lower(trim(q)) as t, regexp_replace(lower(trim(q)), '[^a-z]', '', 'g') as compact)
  select s.saved_item_id,
         greatest(
           case when s.tokens @> array[n.t] then 110 else 0 end,
           case when s.hanzi like '%' || n.t || '%' then 100 else 0 end,
           case when s.vi_text like '%' || n.t || '%' then 90 else 0 end,
           case when s.han_viet like '%' || n.t || '%' then 75 else 0 end,
           case when s.vi_dict like '%' || n.t || '%' then 70 else 0 end,
           case when length(n.compact) >= 2 and s.pinyin_compact like '%' || n.compact || '%' then 65 else 0 end,
           case when s.vi_plain like '%' || n.t || '%' then 55 else 0 end,
           case when exists (select 1 from unnest(s.tags) tg where tg like '%' || n.t || '%') then 50 else 0 end,
           case when lower(s.source_title) like '%' || n.t || '%' then 40 else 0 end,
           case when s.notes like '%' || n.t || '%' then 35 else 0 end
         ) as score,
         case
           when s.tokens @> array[n.t] or s.hanzi like '%' || n.t || '%' then 'hanzi'
           when s.vi_text like '%' || n.t || '%' or s.vi_plain like '%' || n.t || '%' or s.vi_dict like '%' || n.t || '%' then 'vi'
           when s.han_viet like '%' || n.t || '%' then 'hanViet'
           when length(n.compact) >= 2 and s.pinyin_compact like '%' || n.compact || '%' then 'pinyin'
           else 'other'
         end as field
  from public.saved_item_search s, needle n
  where s.user_id = auth.uid() and n.t <> ''
    and (s.tokens @> array[n.t] or s.hanzi like '%' || n.t || '%' or s.vi_text like '%' || n.t || '%'
      or s.han_viet like '%' || n.t || '%' or s.vi_dict like '%' || n.t || '%' or (length(n.compact) >= 2 and s.pinyin_compact like '%' || n.compact || '%')
      or s.vi_plain like '%' || n.t || '%' or exists (select 1 from unnest(s.tags) tg where tg like '%' || n.t || '%')
      or lower(s.source_title) like '%' || n.t || '%' or s.notes like '%' || n.t || '%')
  order by score desc
  limit greatest(1, least(max_results, 500));
$$;
grant execute on function public.search_saved_items(text, integer) to authenticated;

-- Mirror the jsonb schedule into the normalized srs_schedule table and keep mastery in step.
create or replace function public.sync_srs_schedule()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  j jsonb := new.srs_schedule;
  recent jsonb;
begin
  if j is null then
    return new;
  end if;
  insert into public.srs_schedule as t (
    saved_item_id, stability, difficulty, consecutive_successes, average_score, last_score, last_practiced_at, next_review_at
  ) values (
    new.id,
    coalesce((j->>'stability')::real, 1),
    coalesce((j->>'difficulty')::real, 0.5),
    coalesce((j->>'consecutiveSuccesses')::integer, 0),
    (j->>'averageScore')::real,
    (j->>'lastScore')::smallint,
    (j->>'lastPracticedAt')::timestamptz,
    coalesce((j->>'nextReviewAt')::timestamptz, now())
  )
  on conflict (saved_item_id) do update set
    stability = excluded.stability,
    difficulty = excluded.difficulty,
    consecutive_successes = excluded.consecutive_successes,
    average_score = excluded.average_score,
    last_score = excluded.last_score,
    last_practiced_at = excluded.last_practiced_at,
    next_review_at = excluded.next_review_at;

  recent := coalesce(j->'recentScores', '[]'::jsonb);
  new.mastery_status := case
    when coalesce((j->>'attempts')::integer, 0) = 0 then 'new'
    when coalesce((j->>'consecutiveSuccesses')::integer, 0) >= 3
      and jsonb_array_length(recent) >= 3
      and (select bool_and(v::numeric >= 80) from (select jsonb_array_elements_text(recent) v offset greatest(jsonb_array_length(recent) - 3, 0)) x)
      then 'strong'
    else 'needs_practice'
  end::public.mastery_status;
  return new;
end;
$$;

drop trigger if exists saved_items_sync_srs on public.saved_items;
create trigger saved_items_sync_srs before insert or update of srs_schedule on public.saved_items
  for each row execute function public.sync_srs_schedule();
