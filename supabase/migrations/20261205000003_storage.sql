-- Private Storage buckets. Objects live under "<user_id>/…" and only the owner can touch them.
insert into storage.buckets (id, name, public)
values
  ('media', 'media', false),          -- uploaded videos + subtitle files (never duplicated for clips)
  ('tts', 'tts', false),              -- generated sentence audio (tts_assets.audio_url)
  ('recordings', 'recordings', false),-- speaking attempt audio (Phase 2)
  ('dictionaries', 'dictionaries', false)
on conflict (id) do nothing;

create policy storage_own_select on storage.objects for select to authenticated
  using (bucket_id in ('media','tts','recordings','dictionaries')
         and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy storage_own_insert on storage.objects for insert to authenticated
  with check (bucket_id in ('media','tts','recordings','dictionaries')
         and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy storage_own_update on storage.objects for update to authenticated
  using (bucket_id in ('media','tts','recordings','dictionaries')
         and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy storage_own_delete on storage.objects for delete to authenticated
  using (bucket_id in ('media','tts','recordings','dictionaries')
         and (storage.foldername(name))[1] = (select auth.uid())::text);
