-- VIDEO rooms made from a YouTube link: played through the official IFrame player, never stored.
alter table public.content_items add column if not exists source_type text not null default 'upload';
alter table public.content_items drop constraint if exists content_items_source_type_check;
alter table public.content_items add constraint content_items_source_type_check check (source_type in ('upload', 'youtube'));
alter table public.content_items add column if not exists youtube_video_id text check (youtube_video_id is null or youtube_video_id ~ '^[A-Za-z0-9_-]{11}$');
