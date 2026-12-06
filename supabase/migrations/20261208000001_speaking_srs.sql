-- Speaking SRS: each saved sentence / video line carries its own review schedule.
--
-- srs_schedule (jsonb): { attempts, lastScore, averageScore, stability, difficulty,
--   consecutiveSuccesses, lastPracticedAt, nextReviewAt }. next_review_at mirrors
--   srs_schedule.nextReviewAt so the "due" queue can be indexed. Null = never practised (due now).

alter table public.saved_items
  add column if not exists srs_schedule jsonb,
  add column if not exists next_review_at timestamptz;

create index if not exists saved_items_due_idx
  on public.saved_items (user_id, next_review_at)
  where item_type in ('sentence', 'video_snippet');
