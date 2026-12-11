# Gaia Studio QA test matrix

One matrix covers all nine apps: Chinese (zh), Japanese (ja), Korean (ko), English (en), Spanish (es), Cantonese (yue), Vietnamese (vi), German (de) and Italian (it).
The same suite files ship in every repo, so each case runs against each app's own edition config. Cases that only make sense for some editions are skipped in the others, and the skip is part of the case, not a gap.

How each case is run:

| Code | Meaning |
|---|---|
| V | Vitest, `npm run test:qa` (`tests/qa/*.test.ts`) |
| E | Playwright E2E against `next build && next start`, `npm run e2e:qa` (`e2e/qa-workspaces.spec.ts`) |
| KL | Known limit. Checked and reported, not faked green |
| M | Manual. Needs a live service this sandbox cannot reach |

Workspaces exercised in E2E for every app: English (#1), the native monolingual workspace (#2), Vietnamese, Arabic (RTL), and the last workspace in the switcher (cross-language).

## TC-UX: UI/UX and cross-app parity (35)

| ID | Check | Apps | Run |
|---|---|---|---|
| TC-UX-01 | Stylesheet squares every element; only `<button>` may opt back into rounding | all | V |
| TC-UX-02 | No non-button JSX element carries a `rounded-*` utility | all | V |
| TC-UX-03 | Ink borders are 1.5px solid; floating cards cast a hard `3px 3px 0` shadow | all | V |
| TC-UX-04 | No blurred or glassmorphism shadows in components | all | V |
| TC-UX-05 | Each of the brand tokens (`--brand-tint-bg`, `--brand-soft`, `--brand-mid`, `--brand-strong`, ink, on-strong) resolves to a concrete colour | all | V |
| TC-UX-06 | The four brand bands are distinct (tint ≠ soft ≠ mid ≠ strong) | all | V |
| TC-UX-07 | No stray pink, red or purple hex literals in UI chrome outside the app's own palette | all | V |
| TC-UX-08 | READ, VIDEO, SAVED, LIBRARY and SPEAKING map to one pixel icon each, shared by nav and panes | all | V |
| TC-UX-09 | Every pane header shows its section icon | all | V |
| TC-UX-10 | The SPEAKING pane keeps its header and icon while the queue is empty | all | V |
| TC-UX-11 | No "Load sample story" or "Try sample video" buttons anywhere | all | V |
| TC-UX-12 | Pixel icons and sprites render with crisp edges | all | V |
| TC-UX-13 | CJK: 80×80 stroke-order box drawn from medians at one pen width, with Animate, ↻ and Practice modes | zh ja yue | V |
| TC-UX-14 | Latin: dictionary shows WORD FORMS instead of a stroke-order box | en es vi de it | V |
| TC-UX-15 | Floating soundtrack player hides the YouTube iframe off screen and collapses to a ♪ i/N pill | all | V |
| TC-UX-16 | Every built-in soundtrack is named "Title · Subtitle (N tracks)", N = its chapter count | all | V |
| TC-UX-17 | Gaia Garden has 20 plants and 20 animals | all | V |
| TC-UX-18 | Garden sprites scale 52 → 72 → 96 → 128 px across the four stages | all | V |
| TC-UX-19 | Rendered: every non-button element on /text has a computed border-radius of 0 | all × 5 ws | E |
| TC-UX-20 | Rendered: same on /video | all × 5 ws | E |
| TC-UX-21 | Rendered: same on /save | all × 5 ws | E |
| TC-UX-22 | Rendered: same on /library | all × 5 ws | E |
| TC-UX-23 | Rendered: same on /practice | all × 5 ws | E |
| TC-UX-24 | Rendered: pane-title icon SVG equals the nav icon SVG on every route | all × 5 ws | E |
| TC-UX-25 | Rendered: computed `--brand-strong` matches the edition palette | all × 5 ws | E |
| TC-UX-26 | Rendered: no sample-content text on any route | all × 5 ws | E |
| TC-UX-27 | Rendered: zero console errors and page errors on every route (third-party hosts filtered) | all × 5 ws | E |
| TC-UX-28 | Rendered: `html[data-edition]` matches the repo's edition | all × 5 ws | E |
| TC-UX-29 | Rendered: active workspace row background equals `--brand-soft` | all × 5 ws | E |
| TC-UX-30 | SPEAKING "Try again" score tier uses brand tokens, not a hard-coded pink | all | V (TC-UX-07) |
| TC-UX-31 | Parity: the same UX suite passes unchanged in all nine repos | all | V |
| TC-UX-32 | Parity: the same E2E spec passes unchanged in all nine repos | all | E |
| TC-UX-33 | Parity: subtitle sanitizer is byte-identical across the nine repos | all | V (TC-FN-20..25 in each) |
| TC-UX-34 | Parity: merged-save hearts exist in every app (TC-FN-29/30) | all | V |
| TC-UX-35 | Visual review of mascot art and palette mood per edition | all | M |

## TC-WS: workspaces, localization, RTL (20)

| ID | Check | Apps | Run |
|---|---|---|---|
| TC-WS-01 | English is workspace #1 | all | V, E |
| TC-WS-02 | Native monolingual workspace sits directly below English (#2) | all but en | V, E |
| TC-WS-03 | Switcher offers no duplicate workspaces | all | V |
| TC-WS-04 | Every workspace has a switcher label in its own language and a flag | all | V |
| TC-WS-05 | Search finds a workspace by ISO code (`ar`) | all | V, E |
| TC-WS-06 | Search finds by native name (accent-insensitive, `العربية`, `tiếng việt`) and English name | all | V, E |
| TC-WS-07 | Empty query lists every workspace in order; nonsense finds nothing | all | V |
| TC-WS-08 | Active workspace row is marked selected and tinted | all | V, E |
| TC-WS-09 | Only Arabic is right-to-left | all | V, E |
| TC-WS-10 | RTL keeps target-language text, ruby and canvases left-to-right | all | V, E |
| TC-WS-11 | Learning data is shared by every workspace; settings stay per workspace | all | V |
| TC-WS-12 | Sentences and saved items keep one translation per workspace language | all | V |
| TC-WS-13 | Every workspace has a UI catalog (no English UI leaking). Known gaps: it nl/cs, yue ku | all | V, KL |
| TC-WS-14 | Tatoeba examples come in the workspace language: bundled pairs, else live search plus MT | all with Tatoeba | V |
| TC-WS-15 | Japanese: English Tatoeba stand-ins are machine-translated into the workspace language | ja | V |
| TC-WS-16 | Dictionary lookups prefer the workspace language | all | V |
| TC-WS-17 | Edition config, switcher and server agree on the workspace list | all | V |
| TC-WS-18 | Rendered: `html[lang]` and `dir` follow the active workspace on every route | all × 5 ws | E |
| TC-WS-19 | Monolingual #2 dictionary has definitions in the target language. Thin for ja/ko | all | KL |
| TC-WS-20 | Live translation quality in each workspace language | all | M |

## TC-FN: NLP, video, audio, auth (55)

| ID | Check | Apps | Run |
|---|---|---|---|
| TC-FN-01 | Kangxi radicals and CJK Radicals Supplement look-alikes are repaired | zh | V |
| TC-FN-02 | Traditional → Simplified | zh | V |
| TC-FN-03 | Segmentation with tone-marked pinyin ruby | zh | V |
| TC-FN-04 | HSK levels | zh | V |
| TC-FN-05 | Every kanji gets hiragana furigana | ja | V |
| TC-FN-06 | Simplified → Shinjitai (绮丽 → 綺麗) | ja | V |
| TC-FN-07 | De-inflection (食べました → 食べる …) | ja | V |
| TC-FN-08 | JLPT N5–N1 scale | ja | V |
| TC-FN-09 | Particle and conjugation stemming (먹었어요 → 먹다 …) | ko | V |
| TC-FN-10 | Hangul word segmentation | ko | V |
| TC-FN-11 | Revised Romanization ruby | ko | V |
| TC-FN-12 | Jamo decomposition | ko | V |
| TC-FN-13 | TOPIK 1–6 scale | ko | V |
| TC-FN-14 | Tone-numbered Jyutping ruby | yue | V |
| TC-FN-15 | Traditional characters preserved (Simplified on request) | yue | V |
| TC-FN-16 | [口語] / [書面語] register badges | yue | V |
| TC-FN-17 | Lemmatization (went → go, mice → mouse …) | en | V |
| TC-FN-18 | US/UK IPA and CEFR A1–C2 | en | V |
| TC-FN-19 | Enclitic and conjugation lemmatization | es | V |
| TC-FN-20 | Inline kana readings in brackets are stripped | all | V |
| TC-FN-21 | SDH and sound captions are removed (ため息, [music], (sighs) …) | all | V |
| TC-FN-22 | A sound caption in front of speech leaves the speech | all | V |
| TC-FN-23 | Orphan split-line brackets are removed | all | V |
| TC-FN-24 | Ordinary bracketed words are kept | all | V |
| TC-FN-25 | cleanSubtitleCues drops emptied cues and keeps timing | all | V |
| TC-FN-26 | One unified new-video card takes links and local files | all | V |
| TC-FN-27 | Subtitle uploads accept SRT, VTT and ASS | all | V |
| TC-FN-28 | Caption cascade tries the IOS and ANDROID players | all | V |
| TC-FN-29 | Shift+Click merges consecutive lines into one saveable unit | all | V |
| TC-FN-30 | Saving a merged range fills the heart on every merged row, and only those | all | V |
| TC-FN-31 | Saved snippets show a timestamp-matched frame | all | V |
| TC-FN-32 | Denoised take: speech kept, noise floor measured, trimmed with pre/post roll | all | V |
| TC-FN-33 | Silent or noise-only take is flagged, never NaN | all | V |
| TC-FN-34 | Quiet mic is still scored when speech is well above its own floor | all | V |
| TC-FN-35 | Noise floor comes from the quietest frames (adaptive) | all | V |
| TC-FN-36 | Recognition and recorded audio are separate tracks | all | V |
| TC-FN-37 | Shortcut letters are G (speak) and R (repeat) | all | V |
| TC-FN-38 | Single-key shortcuts never fire while typing | all | V |
| TC-FN-39 | R toggles repeat; 100 presses stay stable | all | V |
| TC-FN-40 | G toggles speak on the active sentence, not from a text box | all | V |
| TC-FN-41 | Ctrl/⌘/Alt + letter is left to the browser | all | V |
| TC-FN-42 | G is wired on READ, VIDEO, SAVED and SPEAKING | all | V |
| TC-FN-43 | Word audio: memory → IndexedDB → device voice, disk deadline under 20 ms | all | V |
| TC-FN-44 | Vietnamese voices are the clean neural set (no NamMinh) and personas match | all | V |
| TC-FN-45a | No Google OAuth button or route | it | V |
| TC-FN-45b | Only Gmail addresses accepted | it | V |
| TC-FN-45c | Code valid 10:00; Resend waits 60 s | it | V |
| TC-FN-45d | Six code boxes: typing advances, paste fills all six | it | V |
| TC-FN-45e | Create account goes to the code step with countdown and cooling-down Resend | it | V |
| TC-FN-45f | Guest progress stays on device and is pushed on sign-in | it | V |
| TC-FN-45g | Google sign-in apps unchanged until the Gmail OTP migration is approved | 8 others | V, KL |
| TC-FN-46 | Vietnamese compounds and reduplicatives are one word | vi | V |
| TC-FN-47 | Bắc / Nam IPA dialects | vi | V |
| TC-FN-48 | German Komposita splitter (incl. plural heads: Handschuhe, Geburtstage) | de | V |
| TC-FN-49 | Separable verbs | de | V |
| TC-FN-50 | Lemmatization (ging → gehen …) | de | V |
| TC-FN-51 | Principal parts with the right auxiliary | de | V |
| TC-FN-52 | Elision and articulated prepositions stripped (dell'università) | it | V |
| TC-FN-53 | Conjugation lemmatization (dimmelo → dire …) | it | V |
| TC-FN-54 | Articulated prepositions decompose (della = di + la) | it | V |
| TC-FN-55 | IPA with tonic stress | it | V |

## TC-PF: Cloudflare and latency (20)

| ID | Check | Apps | Run |
|---|---|---|---|
| TC-PF-01 | wrangler serves static assets before the Worker (`run_worker_first: false`) | all | V |
| TC-PF-02 | No server or Worker file calls `fs.readFileSync` | all | V |
| TC-PF-03 | No server file statically imports a dictionary or data JSON | all | V |
| TC-PF-04 | Public files reach server code through the ASSETS binding | all | V |
| TC-PF-05 | Big data lives under `public/` as edge-served shards under 25 MB each | all | V |
| TC-PF-06 | Worker bundle can't pull in heavy native deps on the server path | all | V |
| TC-PF-07 | Sentence translation runs in parallel batches (concurrency 4) | all | V |
| TC-PF-08 | Dictionary shard lookup p95 under 20 ms once cached | all | V |
| TC-PF-09 | OpenNext is the Worker entry and Node compat is on | all | V |
| TC-PF-10 | No route exports the `instant` segment config, which the Cloudflare build (no Cache Components) rejects | all | V |
| TC-PF-11 | Tab switch p95 under 100 ms (click → new pane painted, n = 20) | all | E |
| TC-PF-12 | `next build` succeeds with the QA files in place | all | E (pre-step) |
| TC-PF-13 | `tsc --noEmit` is clean | all | V (pre-step) |
| TC-PF-14 | Word audio memory hit under 20 ms | all | V (TC-FN-43, structural) |
| TC-PF-15 | Word audio disk hit under 30 ms | all | V (TC-FN-43, structural) |
| TC-PF-16 | Translation: first sentences under 1.5 s | all | M (translate host blocked in sandbox) |
| TC-PF-17 | Translation: full text under 5 s | all | M (same) |
| TC-PF-18 | Worker bundle under 3 MB compressed | all | KL (needs `wrangler deploy --dry-run` with a Cloudflare token) |
| TC-PF-19 | Cloudflare build check passes on the PR | all | KL (zh/ja fail on the old worker link in the dashboard) |
| TC-PF-20 | Edge cache hit on dictionary shards in production | all | M |
