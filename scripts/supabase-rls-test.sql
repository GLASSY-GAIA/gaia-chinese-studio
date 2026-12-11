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

-- Phase 4: saved-item search is per user, and the SRS jsonb drives srs_schedule + mastery.
set role authenticated;
select set_config('request.jwt.claim.sub','11111111-1111-1111-1111-111111111111', false);
insert into public.saved_items (id,user_id,item_type,content_id,raw_text,pinyin,vi_translation)
  values ('bbbbbbbb-0000-0000-0000-000000000001','11111111-1111-1111-1111-111111111111','sentence','aaaaaaaa-0000-0000-0000-000000000001','我喜欢安静。','wǒ xǐhuan ānjìng','Tôi thích yên tĩnh.');
insert into public.saved_item_search (saved_item_id,user_id,hanzi,pinyin_compact,vi_text,vi_plain,tokens)
  values ('bbbbbbbb-0000-0000-0000-000000000001','11111111-1111-1111-1111-111111111111','我喜欢安静。','woxihuananjing','tôi thích yên tĩnh.','toi thich yen tinh.','{我,喜欢,安静}');
update public.saved_items set srs_schedule = '{"attempts":3,"consecutiveSuccesses":3,"recentScores":[82,88,91],"stability":1.6,"difficulty":0.2,"averageScore":87,"lastScore":91,"nextReviewAt":"2026-12-20T00:00:00Z"}'
  where id = 'bbbbbbbb-0000-0000-0000-000000000001';
do $$ declare n int; m text; d timestamptz; begin
  select count(*) into n from public.search_saved_items('yên tĩnh');
  if n <> 1 then raise exception 'search FAILED (vi): %', n; end if;
  select count(*) into n from public.search_saved_items('anjing');
  if n <> 1 then raise exception 'search FAILED (pinyin): %', n; end if;
  select count(*) into n from public.search_saved_items('安静');
  if n <> 1 then raise exception 'search FAILED (hanzi): %', n; end if;
  select mastery_status::text into m from public.saved_items where id = 'bbbbbbbb-0000-0000-0000-000000000001';
  if m <> 'strong' then raise exception 'mastery FAILED: %', m; end if;
  raise notice 'OK: search by Vietnamese / pinyin / hanzi, SRS -> strong';
end $$;
select set_config('request.jwt.claim.sub','22222222-2222-2222-2222-222222222222', false);
do $$ declare n int; begin
  select count(*) into n from public.search_saved_items('yên tĩnh');
  if n <> 0 then raise exception 'RLS FAILED: B searched A''s saved items'; end if;
  raise notice 'OK: B cannot search A''s saved items';
end $$;
reset role;
do $$ declare d timestamptz; begin
  select next_review_at into d from public.srs_schedule where saved_item_id = 'bbbbbbbb-0000-0000-0000-000000000001';
  if d is distinct from '2026-12-20T00:00:00Z'::timestamptz then raise exception 'srs mirror FAILED: %', d; end if;
  raise notice 'OK: srs_schedule mirrors saved_items.srs_schedule';
end $$;

-- Phase 5: garden XP can't exceed what the ledger earned; projects are private.
set role authenticated;
select set_config('request.jwt.claim.sub','11111111-1111-1111-1111-111111111111', false);
insert into public.garden_projects (id,user_id,catalog_id,entity_type,current_xp,is_active)
  values ('cccccccc-0000-0000-0000-000000000001','11111111-1111-1111-1111-111111111111','sakura','animal',9999,true);
insert into public.garden_projects (id,user_id,catalog_id,entity_type,current_xp,is_active)
  values ('cccccccc-0000-0000-0000-000000000002','11111111-1111-1111-1111-111111111111','mochi_cat','tree',500,false);
do $$ declare a public.garden_projects; b public.garden_projects; begin
  select * into a from public.garden_projects where id = 'cccccccc-0000-0000-0000-000000000001';
  select * into b from public.garden_projects where id = 'cccccccc-0000-0000-0000-000000000002';
  if a.current_xp <> 13 or a.entity_type <> 'tree' or a.current_stage <> 0 then raise exception 'garden guard FAILED (A): %', a; end if;
  if b.current_xp <> 0 or b.entity_type <> 'animal' then raise exception 'garden guard FAILED (B): %', b; end if;
  raise notice 'OK: garden XP clamped to the ledger (13), entity type from catalog';
end $$;
select set_config('request.jwt.claim.sub','22222222-2222-2222-2222-222222222222', false);
do $$ declare n int; begin
  select count(*) into n from public.garden_projects;
  if n <> 0 then raise exception 'RLS FAILED: B sees A''s garden'; end if;
  raise notice 'OK: B cannot see A''s garden';
end $$;
reset role;
