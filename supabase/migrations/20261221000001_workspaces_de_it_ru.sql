-- Three more workspaces: 🇩🇪 de, 🇮🇹 it, 🇷🇺 ru (alongside vi, en, ja, ko, fr, th, id, ms).
-- Widen every workspace_id check so rows from the new workspaces are accepted and stay isolated.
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
      'alter table %s add constraint %I check (workspace_id in (''vi'', ''en'', ''ja'', ''ko'', ''fr'', ''th'', ''id'', ''ms'', ''de'', ''it'', ''ru''))',
      r.tbl, r.conname
    );
  end loop;
end $$;
