-- Three more workspaces: 🇯🇵 ja, 🇰🇷 ko, 🇫🇷 fr (alongside 🇻🇳 vi and 🇬🇧 en).
-- 20261218000001_workspaces.sql limited workspace_id to ('vi', 'en'); widen every such check.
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
      'alter table %s add constraint %I check (workspace_id in (''vi'', ''en'', ''ja'', ''ko'', ''fr''))',
      r.tbl, r.conname
    );
  end loop;
end $$;
