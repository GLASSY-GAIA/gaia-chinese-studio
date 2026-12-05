\set ON_ERROR_STOP on
grant select, insert, update, delete on all tables in schema public to authenticated;
insert into auth.users (id, email) values ('11111111-1111-1111-1111-111111111111','a@x.vn'), ('22222222-2222-2222-2222-222222222222','b@x.vn');
set role authenticated;
select set_config('request.jwt.claim.sub','11111111-1111-1111-1111-111111111111', false);
insert into public.content_items (id,user_id,type,title,raw_text) values ('aaaaaaaa-0000-0000-0000-000000000001','11111111-1111-1111-1111-111111111111','text','A text','我喜欢安静。');
insert into public.content_sentences (content_id,seq_index,raw_text,start_char,end_char,pinyin_text) values ('aaaaaaaa-0000-0000-0000-000000000001',0,'我喜欢安静。',0,6,'wǒ xǐhuan ānjìng');
select pinyin_toneless from public.content_sentences;
select set_config('request.jwt.claim.sub','22222222-2222-2222-2222-222222222222', false);
select 'B sees content rows: ' || count(*) from public.content_items;
select 'B sees sentence rows: ' || count(*) from public.content_sentences;
do $$ begin
  begin
    insert into public.content_sentences (content_id,seq_index,raw_text,start_char,end_char) values ('aaaaaaaa-0000-0000-0000-000000000001',1,'x',0,1);
    raise exception 'RLS FAILED: B inserted into A''s content';
  exception when insufficient_privilege then raise notice 'OK: B blocked from A''s content';
  end;
  begin
    insert into public.user_xp_events (user_id,source_type,xp_amount) values ('22222222-2222-2222-2222-222222222222','adjustment',9999);
    raise exception 'RLS FAILED: client wrote XP';
  exception when insufficient_privilege then raise notice 'OK: client cannot write XP ledger';
  end;
end $$;
select 'B settings rows: ' || count(*) from public.user_settings;
reset role;
