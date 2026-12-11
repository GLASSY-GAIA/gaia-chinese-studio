-- Phase 3: Video Immersion Studio.
--
-- Videos live once in Storage (bucket `media`, path "<user_id>/<content_id>/<file>"); subtitle lines
-- are ordinary content_sentences rows with start_ms/end_ms. A saved clip (saved_items.item_type =
-- 'video_snippet') stores only clip_start_ms/clip_end_ms + pre/post-roll and the prev/current/next
-- subtitle context; physical .mp4 files are encoded on request and never stored.

alter table public.content_items
  add column if not exists subtitle_format text check (subtitle_format is null or subtitle_format in ('srt','vtt','ass')),
  add column if not exists vi_track text check (vi_track is null or vi_track in ('file','llm')),
  add column if not exists media_mime text;

-- Transcript seeks look up the line at a timestamp.
create index if not exists content_sentences_time_idx
  on public.content_sentences (content_id, start_ms) where start_ms is not null;

alter table public.saved_items
  drop constraint if exists saved_items_clip_range,
  add constraint saved_items_clip_range check (
    item_type <> 'video_snippet'
    or (clip_start_ms is not null and clip_end_ms is not null and clip_end_ms > clip_start_ms
        and pre_roll_ms between 0 and 10000 and post_roll_ms between 0 and 10000)
  );
