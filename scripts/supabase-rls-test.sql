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
  begin
    perform public.record_speaking_attempt('22222222-2222-2222-2222-222222222222', null, '{"overall":90,"pronunciation":90,"tone":90,"fluency":90,"completeness":90}',
      '[]', 1000, 'mock', '[{"source":"adjustment","xp":9999}]', true, current_date, 1, 5);
    raise exception 'RLS FAILED: client executed record_speaking_attempt';
  exception when insufficient_privilege then raise notice 'OK: client cannot call the XP writer';
  end;
end $$;
select 'B settings rows: ' || count(*) from public.user_settings;
reset role;

-- Server path (service role): attempt + events + stats in one call; XP never goes negative.
set role service_role;
select public.record_speaking_attempt('11111111-1111-1111-1111-111111111111', null,
  '{"overall":92,"pronunciation":90,"tone":95,"fluency":88,"completeness":100}', '[]', 2400, 'mock',
  '[{"source":"sentence_practiced","xp":5},{"source":"score_90_100","xp":8},{"source":"adjustment","xp":-50}]',
  true, '2026-12-06', 1, 2);
select public.record_speaking_attempt('11111111-1111-1111-1111-111111111111', null,
  '{"overall":40,"pronunciation":40,"tone":40,"fluency":40,"completeness":30}', '[]', 500, 'mock', '[]',
  false, '2026-12-06', 1, 0);
reset role;
do $$ declare st public.user_stats; n int; begin
  select * into st from public.user_stats where user_id = '11111111-1111-1111-1111-111111111111';
  select count(*) into n from public.user_xp_events where user_id = '11111111-1111-1111-1111-111111111111';
  if st.lifetime_xp <> 13 or st.daily_xp <> 13 or n <> 2 then raise exception 'XP writer FAILED: lifetime %, daily %, events %', st.lifetime_xp, st.daily_xp, n; end if;
  if st.current_streak <> 1 or st.daily_speaking_seconds <> 2 or st.last_active_date <> '2026-12-06' then raise exception 'XP writer stats FAILED: %', st; end if;
  select count(*) into n from public.speaking_attempts where user_id = '11111111-1111-1111-1111-111111111111';
  if n <> 2 then raise exception 'XP writer FAILED: % attempts', n; end if;
  raise notice 'OK: server XP writer (13 XP, negative award dropped, uncounted take kept streak)';
end $$;
