-- Shared learning data across all workspaces.
-- Content, saved items (with their SRS schedule), stats, weekly gardens and sync records are now
-- shared by every workspace and stored with workspace_id 'shared'; user_settings stays per
-- workspace. Rows written by earlier per-workspace versions are left as they are: the app reads
-- them, merges them in, and from then on writes the 'shared' copy. Nothing is deleted.
--
-- Translations are kept per language next to the old single-language columns.

alter table public.content_sentences add column if not exists translations_by_lang jsonb;
alter table public.content_sentences add column if not exists translation_sources_by_lang jsonb;
alter table public.content_sentences add column if not exists gloss_lang text;
alter table public.saved_items       add column if not exists translations_by_lang jsonb;
alter table public.saved_items       add column if not exists user_edited_langs jsonb;

-- Accept 'shared' (alongside every workspace id) in every workspace_id check.
do $$
declare
  r record;
begin
  for r in
    select c.conrelid::regclass as tbl, c.conname
    from pg_constraint c
    join pg_namespace n on n.oid = c.connamespace
    where n.nspname = 'public'
      and c.contype = 'c'
      and pg_get_constraintdef(c.oid) ilike '%workspace_id%'
  loop
    execute format('alter table %s drop constraint %I', r.tbl, r.conname);
    execute format(
      'alter table %s add constraint %I check (workspace_id in (''shared'', ''vi'', ''en'', ''ja'', ''ko'', ''fr'', ''th'', ''id'', ''ms'', ''de'', ''it'', ''ru''))',
      r.tbl, r.conname
    );
  end loop;
end $$;

-- Old rows that already carry a translation get it under their workspace's language.
update public.content_sentences s
   set translations_by_lang = jsonb_build_object(c.workspace_id, s.vi_translation),
       translation_sources_by_lang = jsonb_build_object(c.workspace_id, coalesce(s.vi_translation_source, 'unknown'))
  from public.content_items c
 where c.id = s.content_id
   and s.translations_by_lang is null
   and s.vi_translation is not null
   and coalesce(s.vi_translation_source, '') <> 'mock';

update public.saved_items
   set translations_by_lang = jsonb_build_object(workspace_id, vi_translation)
 where translations_by_lang is null
   and vi_translation is not null;
