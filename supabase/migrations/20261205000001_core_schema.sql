-- GLASSY-GAIA core schema
-- Non-destructive layers: raw text is stored once; tokens/pinyin/translations are
-- separate columns referencing character offsets. Video clips are timestamp ranges.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type public.content_type as enum ('text', 'video');
create type public.content_status as enum ('processing', 'ready', 'error');
create type public.saved_item_type as enum ('vocab', 'sentence', 'video_snippet');
create type public.mastery_status as enum ('new', 'needs_practice', 'strong');
create type public.garden_entity_type as enum ('tree', 'animal');
create type public.dictionary_role as enum ('lexicon', 'phrase', 'character');

-- ---------------------------------------------------------------------------
-- Generic updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- ---------------------------------------------------------------------------
-- Users & settings
-- ---------------------------------------------------------------------------
create table public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  native_language text not null default 'vi',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_settings (
  user_id uuid primary key references public.users (id) on delete cascade,
  ui_language text not null default 'vi' check (ui_language in ('vi', 'en')),
  hsk_target text not null default 'hsk3'
    check (hsk_target in ('hsk1','hsk2','hsk3','hsk4','hsk5','hsk6','hsk7','hsk3.0')),
  voice_personality text not null default 'warm_female'
    check (voice_personality in ('warm_female','calm_male','cheerful_narrator','storyteller')),
  voice_speed numeric(3,2) not null default 1.00 check (voice_speed between 0.6 and 1.5),
  voice_emotion text not null default 'neutral'
    check (voice_emotion in ('neutral','happy','curious','sad','excited','soothing')),
  reading_style text not null default 'audiobook'
    check (reading_style in ('audiobook','podcast','conversational','news')),
  tts_engine text not null default 'provider' check (tts_engine in ('provider','device')),
  sentence_pause_ms integer not null default 600 check (sentence_pause_ms between 0 and 5000),
  pinyin_mode text not null default 'hover' check (pinyin_mode in ('always','hover','hidden')),
  translation_mode text not null default 'sentence' check (translation_mode in ('full','sentence','word','hidden')),
  show_han_viet boolean not null default false,
  reading_font_size smallint not null default 22 check (reading_font_size between 14 and 40),
  reading_line_height numeric(3,2) not null default 1.90,
  ambient_presets jsonb not null default '[]'::jsonb,
  ambient_duck_level numeric(3,2) not null default 0 check (ambient_duck_level between 0 and 1),
  sfx_mute jsonb not null default '{"ui":false,"chimes":false,"garden":false}'::jsonb,
  daily_speaking_goal_min smallint not null default 20 check (daily_speaking_goal_min between 1 and 240),
  assessment_weights jsonb not null default '{"pronunciation":0.4,"tone":0.3,"fluency":0.2,"completeness":0.1}'::jsonb,
  updated_at timestamptz not null default now()
);

create trigger users_updated_at before update on public.users
  for each row execute function public.set_updated_at();
create trigger user_settings_updated_at before update on public.user_settings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Content
-- ---------------------------------------------------------------------------
create table public.content_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  type public.content_type not null,
  title text not null check (char_length(title) between 1 and 300),
  raw_text text,                       -- original pasted text, never mutated
  media_url text,                      -- Supabase Storage path for videos
  subtitle_url text,
  duration_ms integer check (duration_ms is null or duration_ms >= 0),
  hsk_estimate smallint check (hsk_estimate is null or hsk_estimate between 1 and 9),
  progress_cursor integer not null default 0 check (progress_cursor >= 0),
  sentence_count integer not null default 0,
  processed_sentences integer not null default 0,
  status public.content_status not null default 'processing',
  folder text,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index content_items_user_idx on public.content_items (user_id, updated_at desc);
create trigger content_items_updated_at before update on public.content_items
  for each row execute function public.set_updated_at();

create table public.content_sentences (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.content_items (id) on delete cascade,
  seq_index integer not null check (seq_index >= 0),
  paragraph_index integer not null default 0,
  raw_text text not null,
  start_char integer not null check (start_char >= 0),
  end_char integer not null,
  start_ms integer,
  end_ms integer,
  tokens_json jsonb not null default '[]'::jsonb,   -- [{text,start,end,pinyin[],hanViet[],viGloss,hsk}]
  pinyin_text text not null default '',
  pinyin_toneless text generated always as (
    lower(translate(pinyin_text,
      'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙ',
      'aaaaeeeeiiiioooouuuuvvvvaaaaeeeeiiiioooouuuu'))
  ) stored,
  vi_translation text,
  vi_translation_source text,
  created_at timestamptz not null default now(),
  constraint content_sentences_offsets check (end_char > start_char),
  constraint content_sentences_times check (start_ms is null or end_ms is null or end_ms >= start_ms),
  unique (content_id, seq_index)
);
create index content_sentences_content_idx on public.content_sentences (content_id, seq_index);

-- ---------------------------------------------------------------------------
-- Dictionaries (Yomitan). Primary cache is client-side IndexedDB; these
-- tables allow optional cloud sync of a user's dictionary set + priorities.
-- ---------------------------------------------------------------------------
create table public.user_dictionaries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  title text not null,
  revision text not null default '',
  format smallint not null default 3,
  role public.dictionary_role not null default 'lexicon',
  gloss_language text not null default 'vi',
  priority integer not null default 100,
  enabled boolean not null default true,
  term_count integer not null default 0,
  meta jsonb not null default '{}'::jsonb,     -- author, attribution, description…
  storage_path text,                           -- original ZIP in Storage (optional)
  imported_at timestamptz not null default now(),
  unique (user_id, title, revision)
);

create table public.dictionary_entries (
  id bigint generated always as identity primary key,
  dictionary_id uuid not null references public.user_dictionaries (id) on delete cascade,
  term text not null,
  reading text not null default '',
  reading_key text not null default '',        -- toneless, lower-case, no spaces
  definitions_json jsonb not null default '[]'::jsonb,
  definition_tags text[] not null default '{}',
  term_tags text[] not null default '{}',
  score integer not null default 0,
  sequence integer not null default 0,
  frequency integer
);
create index dictionary_entries_term_idx on public.dictionary_entries (term);
create index dictionary_entries_reading_idx on public.dictionary_entries (reading_key text_pattern_ops);
create index dictionary_entries_dict_idx on public.dictionary_entries (dictionary_id);

-- ---------------------------------------------------------------------------
-- Saved items + SRS
-- ---------------------------------------------------------------------------
create table public.saved_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  item_type public.saved_item_type not null,
  content_id uuid references public.content_items (id) on delete set null,
  sentence_id uuid references public.content_sentences (id) on delete set null,
  headword text,
  raw_text text not null,
  pinyin text not null default '',
  vi_translation text,
  clip_start_ms integer,
  clip_end_ms integer,
  pre_roll_ms integer not null default 1500,
  post_roll_ms integer not null default 2000,
  context_json jsonb not null default '{}'::jsonb,  -- prev/current/next subtitle, source title
  thumbnail_url text,
  tags text[] not null default '{}',
  notes text not null default '',
  mastery_status public.mastery_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint saved_items_clip check (
    item_type <> 'video_snippet' or (clip_start_ms is not null and clip_end_ms is not null and clip_end_ms > clip_start_ms)
  ),
  constraint saved_items_vocab check (item_type <> 'vocab' or headword is not null)
);
create index saved_items_user_idx on public.saved_items (user_id, created_at desc);
create unique index saved_items_unique_sentence on public.saved_items (user_id, sentence_id)
  where item_type = 'sentence' and sentence_id is not null;
create unique index saved_items_unique_vocab on public.saved_items (user_id, headword)
  where item_type = 'vocab';
create trigger saved_items_updated_at before update on public.saved_items
  for each row execute function public.set_updated_at();

-- Multi-field search index (Phase 4 search uses these columns).
create table public.saved_item_search (
  saved_item_id uuid primary key references public.saved_items (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  hanzi text not null default '',
  pinyin_marked text not null default '',
  pinyin_toneless text not null default '',
  vi_text text not null default '',
  tokens text[] not null default '{}',
  source_title text not null default '',
  hsk_levels smallint[] not null default '{}',
  tags text[] not null default '{}'
);
create index saved_item_search_user_idx on public.saved_item_search (user_id);
create index saved_item_search_tokens_idx on public.saved_item_search using gin (tokens);
create index saved_item_search_tags_idx on public.saved_item_search using gin (tags);

create table public.speaking_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  sentence_id uuid references public.content_sentences (id) on delete set null,
  saved_item_id uuid references public.saved_items (id) on delete set null,
  overall_score smallint not null check (overall_score between 0 and 100),
  pronunciation_score smallint not null check (pronunciation_score between 0 and 100),
  tone_score smallint not null check (tone_score between 0 and 100),
  fluency_score smallint not null check (fluency_score between 0 and 100),
  completeness_score smallint not null check (completeness_score between 0 and 100),
  word_results_json jsonb not null default '[]'::jsonb,
  duration_ms integer not null default 0,
  audio_url text,
  provider text not null default 'mock',
  created_at timestamptz not null default now()
);
create index speaking_attempts_user_idx on public.speaking_attempts (user_id, created_at desc);
create index speaking_attempts_saved_idx on public.speaking_attempts (saved_item_id, created_at desc);

create table public.srs_schedule (
  saved_item_id uuid primary key references public.saved_items (id) on delete cascade,
  stability real not null default 0,
  difficulty real not null default 5,
  consecutive_successes integer not null default 0,
  average_score real,
  last_score smallint,
  last_practiced_at timestamptz,
  next_review_at timestamptz not null default now()
);
create index srs_schedule_due_idx on public.srs_schedule (next_review_at);

-- ---------------------------------------------------------------------------
-- TTS cache
-- ---------------------------------------------------------------------------
create table public.tts_assets (
  id uuid primary key default gen_random_uuid(),
  sentence_id uuid not null references public.content_sentences (id) on delete cascade,
  voice_config_hash text not null,
  audio_url text not null,
  duration_ms integer,
  marks_json jsonb not null default '[]'::jsonb,
  provider text not null,
  created_at timestamptz not null default now(),
  unique (sentence_id, voice_config_hash)
);

-- ---------------------------------------------------------------------------
-- XP ledger & stats (written server-side only; see RLS migration)
-- ---------------------------------------------------------------------------
create table public.user_xp_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  source_type text not null check (source_type in (
    'sentence_practiced','score_60_79','score_80_89','score_90_100','personal_best',
    'ten_sentences','daily_goal','streak_7','achievement','adjustment')),
  reference_id uuid,
  xp_amount integer not null check (xp_amount >= 0),   -- XP is never deducted
  created_at timestamptz not null default now()
);
create index user_xp_events_user_idx on public.user_xp_events (user_id, created_at desc);

create table public.user_stats (
  user_id uuid primary key references public.users (id) on delete cascade,
  lifetime_xp integer not null default 0 check (lifetime_xp >= 0),
  daily_xp integer not null default 0 check (daily_xp >= 0),
  daily_xp_date date not null default current_date,
  daily_speaking_seconds integer not null default 0,
  total_speaking_seconds bigint not null default 0,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_active_date date,
  current_hsk smallint not null default 3,
  updated_at timestamptz not null default now()
);
create trigger user_stats_updated_at before update on public.user_stats
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Gaia World
-- ---------------------------------------------------------------------------
create table public.garden_catalog (
  id text primary key,                              -- 'sakura', 'mochi_cat', …
  entity_type public.garden_entity_type not null,
  name_vi text not null,
  name_en text not null,
  stage_thresholds integer[] not null default '{100,300,600,1000}',
  sprite_key text not null,
  sort_order smallint not null default 0
);

create table public.garden_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  catalog_id text not null references public.garden_catalog (id),
  entity_type public.garden_entity_type not null,
  nickname text,
  current_xp integer not null default 0 check (current_xp >= 0),
  current_stage smallint not null default 0 check (current_stage between 0 and 4),
  is_active boolean not null default true,
  started_at timestamptz not null default now(),
  completed_at timestamptz
);
-- One active project at a time.
create unique index garden_projects_one_active on public.garden_projects (user_id) where is_active;

create table public.achievements (
  id text primary key,
  name_vi text not null,
  name_en text not null,
  description_vi text not null,
  badge_sprite text not null,
  xp_reward integer not null default 0,
  criteria jsonb not null default '{}'::jsonb
);

create table public.user_achievements (
  user_id uuid not null references public.users (id) on delete cascade,
  achievement_id text not null references public.achievements (id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

-- ---------------------------------------------------------------------------
-- New-user bootstrap: profile, settings and stats rows.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.users (id, display_name)
    values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)));
  insert into public.user_settings (user_id) values (new.id);
  insert into public.user_stats (user_id) values (new.id);
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
