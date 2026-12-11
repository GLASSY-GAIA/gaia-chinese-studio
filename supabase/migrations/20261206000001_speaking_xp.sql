-- Phase 2: speaking attempts + XP ledger, written atomically by the server.
--
-- The app server runs the shared TypeScript rules engine (src/lib/xp/rules.ts: score bands, daily
-- cap, diminishing returns, milestones) and then calls this function with the service-role key.
-- Clients cannot execute it, and RLS keeps user_xp_events / user_stats read-only for them.

create index if not exists speaking_attempts_sentence_idx
  on public.speaking_attempts (user_id, sentence_id, created_at desc);
create index if not exists user_xp_events_day_idx
  on public.user_xp_events (user_id, source_type, created_at desc);

create or replace function public.record_speaking_attempt(
  p_user_id uuid,
  p_sentence_id uuid,
  p_scores jsonb,
  p_words jsonb,
  p_duration_ms integer,
  p_provider text,
  p_events jsonb,
  p_counted boolean,
  p_day date,
  p_streak integer,
  p_speaking_seconds integer
) returns public.user_stats
language plpgsql security definer set search_path = '' as $$
declare
  v_attempt uuid;
  v_gain integer;
  v_secs integer := greatest(0, coalesce(p_speaking_seconds, 0));
  v_stats public.user_stats;
begin
  -- One writer per learner at a time, so two quick takes can't both claim the same milestone.
  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text, 0));

  insert into public.speaking_attempts (
    user_id, sentence_id, overall_score, pronunciation_score, tone_score, fluency_score,
    completeness_score, word_results_json, duration_ms, provider)
  values (
    p_user_id,
    (select s.id from public.content_sentences s where s.id = p_sentence_id),
    (p_scores ->> 'overall')::smallint,
    (p_scores ->> 'pronunciation')::smallint,
    (p_scores ->> 'tone')::smallint,
    (p_scores ->> 'fluency')::smallint,
    (p_scores ->> 'completeness')::smallint,
    coalesce(p_words, '[]'::jsonb),
    greatest(0, coalesce(p_duration_ms, 0)),
    coalesce(p_provider, 'mock'))
  returning id into v_attempt;

  -- XP is never deducted: non-positive amounts are dropped, not stored.
  insert into public.user_xp_events (user_id, source_type, reference_id, xp_amount)
  select p_user_id, e ->> 'source', v_attempt, (e ->> 'xp')::integer
  from jsonb_array_elements(coalesce(p_events, '[]'::jsonb)) e
  where (e ->> 'xp')::integer > 0;

  select coalesce(sum((e ->> 'xp')::integer), 0) into v_gain
  from jsonb_array_elements(coalesce(p_events, '[]'::jsonb)) e
  where (e ->> 'xp')::integer > 0;

  insert into public.user_stats (user_id) values (p_user_id) on conflict (user_id) do nothing;

  update public.user_stats st set
    lifetime_xp = st.lifetime_xp + v_gain,
    daily_xp = (case when st.daily_xp_date = p_day then st.daily_xp else 0 end) + v_gain,
    daily_xp_date = p_day,
    daily_speaking_seconds = (case when st.last_active_date = p_day then st.daily_speaking_seconds else 0 end) + v_secs,
    total_speaking_seconds = st.total_speaking_seconds + v_secs,
    current_streak = case when p_counted then greatest(1, p_streak) else st.current_streak end,
    longest_streak = case when p_counted then greatest(st.longest_streak, p_streak) else st.longest_streak end,
    last_active_date = case when p_counted then p_day else st.last_active_date end
  where st.user_id = p_user_id
  returning st.* into v_stats;

  return v_stats;
end $$;

revoke all on function public.record_speaking_attempt(uuid, uuid, jsonb, jsonb, integer, text, jsonb, boolean, date, integer, integer) from public;
revoke all on function public.record_speaking_attempt(uuid, uuid, jsonb, jsonb, integer, text, jsonb, boolean, date, integer, integer) from anon, authenticated;
grant execute on function public.record_speaking_attempt(uuid, uuid, jsonb, jsonb, integer, text, jsonb, boolean, date, integer, integer) to service_role;
