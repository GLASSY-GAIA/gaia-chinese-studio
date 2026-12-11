-- Three more workspaces: 🇨🇳 zh (Chinese – Chinese), 🇩🇰 da, 🇵🇭 tl (18 in all, plus the 'shared' rows).
-- Widen every workspace_id check so rows from the new workspaces (user_settings is per workspace) are accepted.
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
      'alter table %s add constraint %I check (workspace_id in (''shared'', ''vi'', ''en'', ''ja'', ''ko'', ''fr'', ''th'', ''id'', ''ms'', ''de'', ''it'', ''ru'', ''ar'', ''es'', ''pt'', ''hi'', ''zh'', ''da'', ''tl''))',
      r.tbl, r.conname
    );
  end loop;
end $$;
