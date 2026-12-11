-- Streak milestone bonuses (day 1 / 3 / 5 / 14 / 30) are a new XP source.
alter table public.user_xp_events drop constraint if exists user_xp_events_source_type_check;
alter table public.user_xp_events add constraint user_xp_events_source_type_check check (source_type in (
  'sentence_practiced','score_60_79','score_80_89','score_90_100','personal_best',
  'ten_sentences','daily_goal','streak_7','streak_milestone','achievement','adjustment'));

-- Weekly garden archive (one row per learner per ISO week, e.g. 2026-W49).
create table if not exists public.weekly_gardens (
  user_id uuid not null references public.users (id) on delete cascade,
  week_key text not null check (week_key ~ '^\d{4}-W\d{2}$'),
  speaking_minutes integer not null default 0 check (speaking_minutes >= 0),
  sentences integer not null default 0 check (sentences >= 0),
  xp integer not null default 0 check (xp >= 0),
  best_streak integer not null default 0 check (best_streak >= 0),
  garden jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, week_key)
);
alter table public.weekly_gardens enable row level security;
create policy weekly_gardens_all on public.weekly_gardens for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
