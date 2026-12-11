# GAIA STUDIO 🌱

*"Your Content. Your Language. Your Little World."*

A Mandarin immersion, reading, listening and speaking workspace for Vietnamese native speakers.
Bring your own Chinese text and GAIA STUDIO turns it into an interactive book-podcast studio with a
Yomitan-powered dictionary, pinyin / Hán-Việt / Vietnamese layers, sentence TTS and a cozy ambient studio.

**Status: Phases 1–5 complete** (Reading Studio, Speaking engine & XP, Video Immersion Studio, Save Center & Speaking SRS,
Library / Analytics / Gaia World).

## Three apps, one codebase

| Repo | App | Edition | Palette (soft / mid / strong) | Storage prefix |
|---|---|---|---|---|
| `gaia-chinese-studio` | Gaia Chinese Studio | `zh` | #FFC193 / #FF8383 / #FF3737 | `gaia_studio_*` (kept from before the split, so live data stays) |
| `gaia-japanese-studio` | Gaia Japanese Studio | `ja` | #FFBEFB / #DC95FF / #8C56D4 | `gaia_ja_studio_*` |
| `gaia-korean-studio` | Gaia Korean Studio | `ko` | #F5D5DD / #D77992 / #B85A74 | `gaia_ko_studio_*` |

Each repo sets one line in `src/config/appEdition.ts` (`REPO_EDITION`); everything else (names, colours via the
`--accent-soft / --accent-mid / --accent-strong / --accent-contrast-text` CSS variables, workspaces, voices, OCR,
Tatoeba language, level badges, reading aid, speaking tips) comes from `src/config/editions.ts`.
`NEXT_PUBLIC_GAIA_EDITION=ja npm run dev` previews another edition locally (it needs that edition's `public/` data).

- **Japanese**: segmentation + de-inflection (食べました → 食べる, 走っている → 走る), furigana over kanji only,
  optional romaji, JLPT N5–N1 badges, `jpn` OCR, KanjiVG stroke order for kanji and kana, Tatoeba `jpn`,
  ja-JP Nanami / Keita voices, tips for mora, pitch accent and its drop, long vowels, っ and ら行.
  Data: `node scripts/build-ja-data.mjs` → `public/dictionaries/ja-en-core`, `public/data/levels.json`,
  `public/data/ja-readings.json`, `public/strokes/ja/`.
- **Korean**: eojeol segmentation with particles / endings stripped (먹었어요 → 먹다, 아름다운 → 아름답다),
  Revised Romanization row (off by default), TOPIK 1–6 badges, Hanja badges, `kor` OCR, hangul-writer stroke order
  with 초성·중성·종성 blocks, Tatoeba `kor`, ko-KR SunHi / InJoon voices, tips for plain / tense / aspirated
  consonants, 어/오, 으/우 and 연음법칙.
  Data: `node scripts/build-ko-data.mjs` → `public/dictionaries/ko-en-core`, `public/data/levels.json`,
  `public/data/ko-forms.json`.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Everything runs end-to-end with **no API keys**: deterministic mock providers stand in for TTS, the LLM and
speech assessment, and data lives in the browser (IndexedDB). Copy `.env.example` to `.env.local` to enable:

| Variable | Effect |
|---|---|
| `AUTH_SECRET`, `RESEND_API_KEY`, `AUTH_FROM_EMAIL` | **✉ Sign in with Gmail**: Gmail + password accounts, the Gmail verified with a 6-digit code emailed through [Resend](https://resend.com), progress synced to Cloudflare D1 (`DB` binding; `AUTH_KV` works as a fallback). Locally all three can stay empty: accounts live in memory and the code is printed in the `npm run dev` terminal. `AUTH_SECRET` signs the session cookie (32+ random characters). `AUTH_FROM_EMAIL` must be an address on a domain verified in Resend (the default `onboarding@resend.dev` only delivers to the Resend account's own address). |
| `ANTHROPIC_API_KEY` | Claude for natural Vietnamese translation, reading tie-breaks, grammar notes |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side XP ledger for signed-in learners (`/api/assess` records attempts + XP; clients can't write XP). Without it, XP is kept in the browser. |
| `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION` | One Azure AI Speech resource turns on two things: **real pronunciation scoring** (zh-CN pronunciation assessment + our pitch-based tone detector) and Azure neural zh-CN voices with emotional styles. Without them, scores come from the offline estimator (marked "ước lượng" on the result card) and TTS uses the free Edge voices. |
| `SUPADATA_API_KEY` | YouTube walls data-centre servers (Cloudflare Workers, Vercel): the player answers "confirm you're not a bot" and caption files come back empty without a browser token. With a free [Supadata](https://supadata.ai) key the VIDEO tab reads the video's own captions through Supadata instead (native captions only, 1 credit per track; the free plan has 100 credits a month). Without it, such videos show a notice and you can load an .SRT/.VTT file. |
| `AZURE_SPEECH_STT_ENDPOINT` | Optional: full speech-to-text URL for a custom-domain Azure resource. |
| `ASSESSMENT_PROVIDER=mock` | Optional: keep the offline estimator even when Azure is configured. |

The **zh-vi-core** dictionary ships in the repo (`public/dictionaries/zh-vi-core/`), so lookups work on every
clone and deploy with zero imports. Extra Yomitan `.zip` dictionaries can still be added in **Library → Từ điển**
and ordered above or below zh-vi-core.

## zh-vi-core dictionary

Compiled deterministically (no LLM) by `scripts/build-core-dictionary.mjs`:

```bash
node scripts/build-core-dictionary.mjs --src <folder with LacViet.zip, HanViet Final.zip, VietPhrase_pinyin.zip, NewCEDICT.zip, Names.zip>
```

| Field | Source |
|---|---|
| Vietnamese senses, per-reading groups (都 dōu / dū) | Lạc Việt (split on its `✚` groups), VietPhrase, Thiều Chửu |
| Tone-marked pinyin | CC-CEDICT spacing, else pinyin-pro syllabification |
| Traditional form / Trad→Simp lookups | drkameleon HSK forms, OpenCC (opencc-js) |
| HSK 2.0 + 3.0 level, part of speech | drkameleon/complete-hsk-vocabulary (MIT); jieba dictionary POS for other words |
| Frequency rank | jieba dictionary frequencies |
| Example phrases (zh · pinyin · vi) | mined from VietPhrase's longer human-translated entries |
| English fallback | CC-CEDICT (CC BY-SA 4.0) |

Output: `manifest.json` + 64 shards (`shard_XX.json`, term → shard by `codePointAt(0) % 64`, ≤1 MB each) +
`t2s-chars.json`. The browser `CoreDictionary` (`src/lib/dictionary/core.ts`) fetches a shard on demand, caches it
in IndexedDB keyed by the manifest version, and keeps it in memory; `DictionaryLookup` merges it with imported
dictionaries. Lookup stages: exact token → Traditional→Simplified → longer phrases / per-character breakdown.

**Licensing:** Lạc Việt is a commercial dictionary and VietPhrase/Names are community tables of unclear licence.
They are bundled because this repository is private and for personal study; review before making it public.

## Ambient studio

`src/lib/audio/ambient/layers.ts` synthesizes everything with Web Audio (no audio files): four **original**
procedural tracks (Ghibli-*inspired* felt piano in F Lydian 3/4, music box in D, Rainy Lofi Rhodes, Kyoto
Courtyard Lofi with koto-like plucks — no film melodies are quoted) and six SFX layers that can all play at once,
each on its own GainNode. Opening the mic fades the ambient stage to 0 in 200 ms and restores it in 400 ms.

## Design system

1990s/2000s stationery + print dictionary + pixel desktop: flat cream/blush/rose/sage/lavender surfaces,
1.5px `#37343A` ink borders, `#9C8B93` hairlines, hard offset shadows (`3px 3px 0 #37343A` popups,
`2px 2px 0 #DDD0D6` cards), 26px window title bars, stamped `[HSK 2]` tags with tabular mono numerals.
**Only `<button>`s may be rounded**; `tests/corners.test.ts` fails the build if any other element uses `rounded-*`,
blurred shadows or backdrop blur.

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
- **Real scorer (Azure, `src/lib/providers/assessment/azure.ts`):** the take (16 kHz mono WAV, ≤30 s) goes to Azure's
  zh-CN pronunciation assessment (REST, `HundredMark`, phoneme granularity, miscue on). Azure's words are re-aligned
  to our own jieba tokens character by character, so underlines stay on the learner's words; omitted words turn grey.
  Azure gives one accuracy per syllable but never says *which* tone was produced, so `src/lib/speech/pitch.ts` tracks
  F0 (YIN), normalises it to the speaker's own range and classifies each syllable's contour (level / rising / dipping /
  falling). A pitch verdict only overrides when Azure also scored the syllable below 85, so a good take is never
  marked down on a pitch guess. That is what lets the coach say "bạn đọc thanh 4 thay vì thanh 2". If Azure fails for
  a take, that take is scored offline and labelled `mock-fallback`.
- **Offline estimator (mock)** really listens: it decodes the WAV and runs an energy VAD, so silence → every word "not
  heard", stopping halfway → the tail is grey, hesitations lower fluency. Errors follow what is hard for
  Vietnamese speakers (zh/ch/sh/r, ü, 3rd tone, sandhi) and are deterministic per take.
- **XP rules** (`src/lib/xp/rules.ts`, shared by client and server): practiced +5 · 60–79 +2 · 80–89 +5 ·
  90–100 +8 · new personal best +5 · every 10 different sentences/day +10 · daily speaking goal +20 · 7-day
  streak +30. XP is never deducted. Anti-farming: a take must be ≥50% complete and ≥0.8 s; the same sentence
  pays full XP 3× a day, half 2× more, then nothing; attempt XP is capped at 300/day.
- **Server ledger:** `supabase/migrations/20261206000001_speaking_xp.sql` adds `record_speaking_attempt`
  (security definer, `service_role` only) which writes the attempt, events and stats in one transaction.

## Video Immersion Studio (Phase 3)

- **Ingestion** (`src/lib/video/subtitles.ts`, `src/lib/pipeline/ingest-video.ts`): MP4/WebM/MOV + a Chinese SRT/VTT/ASS track
  (markup, VTT cue settings, ASS override tags/drawings/comments stripped; karaoke duplicates merged). Every line runs through the
  same pipeline as TEXT and keeps `start_ms/end_ms`. An optional Vietnamese track is aligned by time overlap; uncovered lines
  are translated by `ILLMProvider`.
- **Media** is stored once: IndexedDB locally, the private `media` bucket (`<uid>/<content_id>/…`) when signed in.
- **Player** (`src/lib/state/video.ts`): the `<video>` element is the clock, followed per animation frame. Interactive subtitle
  overlay (中 / pinyin / Việt layers toggle independently), synchronized transcript (click to seek, auto-follow), loop line,
  A–B repeat, 0.5–1.0× speed, auto-pause after every line, and the 🎙 shadowing button on the current line.
- **Clips are ranges, not files.** Saving a line (♡ or `S`) creates a `video_snippet` saved item with `clip_start_ms/clip_end_ms`,
  pre/post-roll (default 1.5 s / 2 s, adjustable), prev/current/next context and a small frame thumbnail. `⬇ Tải clip .mp4`
  encodes just that window with FFmpeg (ffmpeg.wasm, self-hosted under `/ffmpeg/` by the postinstall script; the source is read
  in place via WORKERFS) and falls back to a real-time WebM recording if FFmpeg can't start.
- Sample: `public/samples/video/` (original scene; rebuild with `npx -y tsx scripts/build-sample-video.ts`). Its soundtrack is the
  offline "hummed prosody" mock voice, not real speech.

## Library, Analytics & Gaia World (Phase 5)

- **LIBRARY → Nội dung:** progress + resume link per item, folders, archive (hidden from TEXT/VIDEO recents), delete, JSON export /
  local wipe. **Auto Collections** (`src/lib/analytics/collections.ts`, derived, never copied): low-score sentences (avg < 70),
  unpracticed for 14+ days, saved vocab by HSK level, most clipped videos. Each opens Luyện nói as `/practice?collection=<id>`.
- **LIBRARY → Thống kê** (`src/lib/analytics/stats.ts`): lifetime vs today XP; *activity* (minutes, streaks, sessions = takes
  < 30 min apart, active days) kept apart from *performance* (average, 7-day trend, best, mastered, score-by-day chart with
  hover + table view). **Tone Weakness Analyzer** (`tones.ts`) aggregates every graded syllable: accuracy per spoken tone,
  confusion pairs (2→4…), sandhi hit rate, recurring tone/initial/final issues using the same Vietnamese tips as the per-take
  coach. **Vocabulary Intelligence** (`vocab.ts`): words met most in your own content × weakest speaking/recall score, plus
  frequent words never spoken, with one-click save.
- **LIBRARY → Gaia World** (`src/lib/garden/`): one active tree or companion; garden XP is *derived* from lifetime speaking XP
  (active = lifetime − XP frozen in other projects, capped at 1000), so the UI never writes XP. Milestones 100/300/600/1000.
  All sprites are original, generated from code (procedural trees, hand-drawn companion grids, auto ink outline). Stage-ups
  play a pixel-confetti burst + Web Audio chime (muteable per category: garden / XP chimes / UI) and show a small card anywhere
  in the app. Supabase: `garden_projects_guard` clamps XP to the server ledger and derives stage/type from the catalog.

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

`M` speaking practice (mic on/off; ambient auto-ducks) · `Space` play/pause · `S` save/unsave sentence · `R` repeat sentence ·
`←/→` previous/next sentence · `Esc` close popover. On VIDEO the same keys drive the video and its current subtitle line,
plus `L` loop line and `A` set A / set B / clear.

## Deploy to Cloudflare Workers

The app runs on Cloudflare Workers through the [OpenNext adapter](https://opennext.js.org/cloudflare)
(`open-next.config.ts`, `wrangler.jsonc`). Nothing needs to be created in Cloudflare beforehand: no R2 bucket,
no KV, no database. Vercel / `next start` deploys keep working unchanged.

**Option A: connect the GitHub repo (recommended, deploys on every push)**

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → pick
   `gaia-chinese-studio` (or `gaia-japanese-studio` / `gaia-korean-studio`; authorize the Cloudflare GitHub app
   the first time, and give it access to the private repos).
2. Project name: the repo's Worker name, which must match `name` in `wrangler.jsonc`
   (`gaia-chinese-studio`, `gaia-japanese-studio` or `gaia-korean-studio`).
3. Build settings: **Build command** `npx opennextjs-cloudflare build`, **Deploy command**
   `npx opennextjs-cloudflare deploy`. Choose the branch to deploy as the production branch.
4. Variables (Settings → Variables and Secrets), all optional, same meaning as in Quick start:
   - Runtime **secrets**: `AUTH_SECRET`, `RESEND_API_KEY`, `ANTHROPIC_API_KEY`, `AZURE_SPEECH_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`.
   - Runtime **text**: `AUTH_FROM_EMAIL` (e.g. `Gaia Studio <hello@your-domain.com>`).
   - Accounts database: `wrangler.jsonc` declares the D1 binding `DB` without an id, so the first deploy
     creates the database and later deploys reuse it; the app creates its tables on first use.
   - Runtime **text**: `AZURE_SPEECH_REGION` (e.g. `southeastasia`), optional `AZURE_SPEECH_STT_ENDPOINT`.
5. Save and deploy. The app is served at `https://<worker-name>.<your-subdomain>.workers.dev`
   (a custom domain can be added under Settings → Domains & Routes).

**Option B: from your computer**

```bash
npx wrangler login                 # opens the browser once
npm run deploy                     # build + upload
npx wrangler secret put ANTHROPIC_API_KEY   # repeat for each secret above
```

`npm run preview` runs the Workers build locally (workerd) on http://localhost:8787; put local secrets in
`.dev.vars` (same format as `.env.local`, git-ignored).

**What differs on Workers**

| | |
|---|---|
| Cache Components | OpenNext doesn't support them yet, so `npm run build:cloudflare` builds with `cacheComponents` / `partialPrefetching` off (`next.config.ts`). All pages are still prerendered. |
| Word segmentation | Native `@node-rs/jieba` can't load on Workers: `/api/segment` answers 503 once and the browser switches to `jieba-wasm` (same cuts). |
| Dictionary / garden images | Server code reads `public/` through `src/lib/server/public-file.ts`: disk on Node, the `ASSETS` binding on Workers. |
| Edge voices | `msedge-tts` needs Node sockets; on Workers the same voices are reached over a fetch-upgraded WebSocket (`src/lib/providers/tts/edge-workers.ts`). Azure keys give the most reliable voices. |
| Clip export | `ffmpeg-core.wasm` (31 MiB) is over the 25 MiB static-file limit; it's left out (`public/.assetsignore`) and the browser loads the same file from jsDelivr. |
| Plan limits | Worker bundle ≈ 2.1 MiB gzipped (fits the free plan's 3 MiB). The free plan allows 10 ms CPU per request; if logs show "exceeded CPU time limit", Workers Paid ($5/month) raises it. |

## Scripts

| | |
|---|---|
| `npm test` | Unit + integration tests. Set `GAIA_DICT_DIR` to a folder with the Yomitan zips to run the real-dictionary suite. |
| `npm run typecheck` / `npm run lint` | |
| `npm run db:verify` | Applies all migrations to a local Postgres with Supabase stubs and runs RLS isolation checks (`PGHOST/PGPORT/PGUSER`). |
| `npm run preview` / `npm run deploy` | Build for Cloudflare Workers, then run locally / deploy (see above). |
| `npm run e2e:smoke` | Headless Chrome smoke test against a running server (needs `playwright-core`). |

## Data credits

- HSK levels: [drkameleon/complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT), compacted to `public/data/hsk.json`.
- zh-vi-core: Lạc Việt, Thiều Chửu Hán-Việt, VietPhrase, Names (the owner's own files), CC-CEDICT (CC BY-SA 4.0),
  OpenCC (Apache-2.0), jieba dictionary (MIT). See "zh-vi-core dictionary" above.

- Japanese: [JMdict](https://www.edrdg.org/jmdict/j_jmdict.html) (EDRDG, CC BY-SA 4.0) via
  `@johnmorrisdotca/jisho`; [KanjiVG](https://kanjivg.tagaini.net/) stroke data (Ulrich Apel, CC BY-SA 3.0);
  JLPT lists by Jonathan Waller ([tanos.co.uk](http://www.tanos.co.uk/jlpt/), CC BY).
- Korean: [KRDict / 한국어기초사전](https://krdict.korean.go.kr/) (National Institute of Korean Language,
  CC BY-SA 2.0 KR) via the dongsa dictionary build; [Kengdic](https://github.com/garfieldnate/kengdic) (MPL 2.0);
  TOPIK vocabulary lists; `es-hangul` (MIT) for romanization; `hangul-writer` (MIT) for stroke order.

## Roadmap

- ~~**Phase 2**~~ — done: mic capture → `ISpeechAssessmentProvider`, word-level colour visualizers, tone feedback, XP ledger.
- ~~**Phase 3**~~ — done: video + SRT/VTT/ASS, synchronized transcript, A–B repeat, auto-pause, timestamp clipping (FFmpeg on demand).
- ~~**Phase 4**~~ — done: multi-field search, Collection mode, speaking SRS scheduler, Anki export.
- ~~**Phase 5**~~ — done: Auto Collections, folders/archive, STAT, Tone Weakness Analyzer, vocabulary intelligence, Gaia World.


## Gaia browser extension (YouTube / Bilibili subtitles)

YouTube and Bilibili wall data-centre servers, so the server can't always read a video's caption
tracks. `extension/` is a small Chrome/Edge (MV3) and Firefox extension that reads them through the
learner's own browser, the way asbplayer does. The VIDEO tab detects it (window.postMessage
handshake), runs the same caption handlers in the page with every request relayed through the
extension, and only falls back to the server (and Supadata, if `SUPADATA_API_KEY` is set) when it
finds nothing. The extension only fetches an allow-list of public subtitle endpoints and sends
cookies only to caption files and Bilibili's subtitle list.

Install: open `/extension` on the site (download `gaia-extension.zip`, then Load unpacked).
After editing `extension/`, run `node scripts/pack-extension.mjs` to rebuild the zip.
