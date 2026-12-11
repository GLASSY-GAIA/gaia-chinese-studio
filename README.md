# GLASSY-GAIA 🌱

*"Your Content. Your Language. Your Little World."*

A Mandarin immersion, reading, listening and speaking workspace for Vietnamese native speakers.
Bring your own Chinese text and GLASSY-GAIA turns it into an interactive book-podcast studio with a
Yomitan-powered dictionary, pinyin / Hán-Việt / Vietnamese layers, sentence TTS and a cozy ambient studio.

**Status: Phase 1 (Foundation & Reading Studio) and Phase 2 (Speaking engine & XP) complete.** Phases 3–5
(video studio, SRS, Gaia World) build on the contracts defined here.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Everything runs end-to-end with **no API keys**: deterministic mock providers stand in for TTS, the LLM and
speech assessment, and data lives in the browser (IndexedDB). Copy `.env.example` to `.env.local` to enable:

| Variable | Effect |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Email sign-in + cloud storage via Supabase (RLS-protected) |
| `ANTHROPIC_API_KEY` | Claude for natural Vietnamese translation, reading tie-breaks, grammar notes |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side XP ledger for signed-in learners (`/api/assess` records attempts + XP; clients can't write XP). Without it, XP is kept in the browser. |

Then open **Library → Từ điển** and drop in Yomitan `.zip` dictionaries (CC-CEDICT, Lạc Việt, Hán-Việt,
VietPhrase, Names… any format-3 Yomitan dictionary works).

## Architecture invariants

1. **Deterministic NLP, generative AI only at the edges.** Segmentation is Jieba (`@node-rs/jieba` on the server,
   `jieba-wasm` fallback in the browser). Lookups hit a local Yomitan cache in IndexedDB (~1–7 ms measured).
   The LLM is called only for: reading tie-breaks when dictionaries genuinely disagree, sentence translation,
   and grammar explanations.
2. **One sentence component.** `src/components/sentence/InteractiveChineseSentence.tsx` is used by TEXT, SAVE
   (and VIDEO in Phase 3) with `variant="book" | "card" | "subtitle"`.
3. **Speaking drives progression.** XP ledger and stats tables are read-only to clients (RLS); XP is never deducted.
4. **Non-destructive layers.** Raw text is stored once. Tokens carry `[start, end)` offsets into the raw sentence;
   pinyin, Hán-Việt, glosses and translations are separate layers. Video clips will be timestamp ranges.

## Lookup pipeline (`src/lib/pipeline/process.ts`)

```
raw text ─► normalizeForLookup (1:1 offsets) ─► splitSentences
        ─► Jieba cut ─► refineSegmentation (merge chengyu, split unknown words via lexicon dictionaries)
        ─► batched IndexedDB lookup (every token + every character, one transaction)
        ─► annotateTokens: dictionary reading → pinyin-pro context reading → ambiguous list
        ─► ILLMProvider.disambiguate (only ambiguous tokens) ─► ILLMProvider.translate
```

Dictionaries have a **role**: `lexicon` (segmentation + readings: CEDICT, Lạc Việt), `phrase` (alternatives only:
VietPhrase, Names) or `character` (Hán-Việt readings). Roles are auto-detected and editable; order = priority.

Long texts are ingested in chunks (first chunk = 4 sentences) so reading/listening starts immediately.

## Speaking pipeline (Phase 2)

```
🎙 MicCapture (Web Audio: getUserMedia → AudioWorklet → 16 kHz mono WAV, level meter, silence auto-stop)
   ambient studio ducks first; sentence TTS pauses
 ─► POST /api/assess  (multipart: audio + reference tokens + learner weights)
 ─► ISpeechAssessmentProvider.assess   raw word/syllable judgements, fluency, completeness
 ─► finalizeAssessment                 composite score (default 40/30/20/10, configurable), word colours,
                                       Vietnamese coaching (tones, initials, finals, sandhi)
 ─► XP ledger                          server (Supabase, service role) when signed in, else IndexedDB
 ─► SpeakingResultCard + word underlines in the sentence, "+XP" toast, HUD
```

- **Word colours:** correct (≥80) sage green · needs improvement (60–79) amber · mispronounced rose · not heard cool grey.
- **Tone sandhi** (`src/lib/speech/tones.ts`): 3-3 → 2-3 (runs too), 不 → bú before 4th, 一 → yí/yì, half-third.
  Expected tones are the *spoken* ones, so learners aren't marked wrong for doing sandhi correctly.
- **Mock assessor** really listens: it decodes the WAV and runs an energy VAD, so silence → every word "not
  heard", stopping halfway → the tail is grey, hesitations lower fluency. Errors follow what is hard for
  Vietnamese speakers (zh/ch/sh/r, ü, 3rd tone, sandhi) and are deterministic per take.
- **XP rules** (`src/lib/xp/rules.ts`, shared by client and server): practiced +5 · 60–79 +2 · 80–89 +5 ·
  90–100 +8 · new personal best +5 · every 10 different sentences/day +10 · daily speaking goal +20 · 7-day
  streak +30. XP is never deducted. Anti-farming: a take must be ≥50% complete and ≥0.8 s; the same sentence
  pays full XP 3× a day, half 2× more, then nothing; attempt XP is capped at 300/day.
- **Server ledger:** `supabase/migrations/20261206000001_speaking_xp.sql` adds `record_speaking_attempt`
  (security definer, `service_role` only) which writes the attempt, events and stats in one transaction.

## Typography

- **Be Vietnam Pro** (latin, latin-ext, vietnamese) for all UI, Vietnamese, pinyin and Hán-Việt text. It was
  designed for Vietnamese, so stacked marks (ễ ở ặ) and dot-below (ạ ộ) sit cleanly at every weight, and
  latin-ext covers pinyin tone marks (ǎ ǚ ǜ).
- **Noto Sans SC / Noto Serif SC** for Chinese only. Chinese runs carry `lang="zh-Hans"`; mixed user text
  (titles, the paste box) uses `font-mixed`, which puts the Vietnamese face first so Vietnamese never falls
  into the CJK font's Latin glyphs.
- **Tiny5** for pixel accents (logo, XP, HSK badge). It ships a Vietnamese subset, so pixel labels never fall
  back mid-word. Window titles and labels use the UI face in sentence case for readability.
- Vietnamese from LLM translations is NFC-normalised; `font-synthesis: none` prevents smeared faux-bold.

## Project layout

```
src/
  app/                    routes: /text /video /save /library, API: /api/segment /api/tts /api/llm /api/providers
  components/
    sentence/             InteractiveChineseSentence, DictionaryPopover
    speaking/             SpeakingResultCard, WordStatusRow, SpeakingSettings, XpToasts
    text/                 TextStudio, ReadingSettings, PlayerBar
    ambient/              AmbientStudio (dual-channel Web Audio)
    dictionary/           DictionaryManager (import / reorder / roles)
    shell/                AppShell, HUD, CloudSync
    pixel/                Pixel-art sprites (SVG, no image assets)
  lib/
    nlp/                  text, segmenter, refine, annotate, pinyin-utils, hsk
    dictionary/           yomitan/{schema,parser}, store (IndexedDB), lookup (LRU), gloss
    providers/            tts/ llm/ assessment/  — interfaces + mock adapters (+ Claude LLM adapter)
    audio/                engine (buses + ducking), mic (Web Audio capture), wav, features (VAD), ambient/layers
    speech/               tones (sandhi), phonetics, scoring, feedback (Vietnamese coaching), assess
    xp/                   rules (shared engine), local-ledger (IndexedDB), server-ledger (Supabase)
    pipeline/             process (stages), ingest (chunked async)
    state/                zustand stores: settings, progress, player, saved, ambient, recorder, speaking, popover
    storage/              localdb (IndexedDB), repository (Local + Supabase)
supabase/
  migrations/             core schema, RLS, storage buckets
  seed.sql                Gaia World catalog + achievements
tests/                    vitest (incl. real-dictionary integration tests)
```

## Keyboard shortcuts

`Space` play/pause · `S` save/unsave sentence · `R` repeat sentence · `M` mic on/off (ambient auto-ducks) ·
`←/→` previous/next sentence · `Esc` close popover

## Scripts

| | |
|---|---|
| `npm test` | Unit + integration tests. Set `GAIA_DICT_DIR` to a folder with the Yomitan zips to run the real-dictionary suite. |
| `npm run typecheck` / `npm run lint` | |
| `npm run db:verify` | Applies all migrations to a local Postgres with Supabase stubs and runs RLS isolation checks (`PGHOST/PGPORT/PGUSER`). |
| `npm run e2e:smoke` | Headless Chrome smoke test against a running server (needs `playwright-core`). |

## Data credits

- HSK levels: [drkameleon/complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT), compacted to `public/data/hsk.json`.
- Dictionaries are **not** bundled; users import their own Yomitan files.

## Roadmap

- ~~**Phase 2**~~ — done: mic capture → `ISpeechAssessmentProvider`, word-level colour visualizers, tone feedback, XP ledger.
- **Phase 3** — video + SRT/VTT/ASS, synchronized transcript, A–B repeat, auto-pause, timestamp clipping (FFmpeg on demand).
- **Phase 4** — multi-field search (`saved_item_search`), Collection mode, speaking SRS scheduler, Anki export.
- **Phase 5** — Auto Collections, Tone Weakness Analyzer, vocabulary intelligence, Gaia World.
