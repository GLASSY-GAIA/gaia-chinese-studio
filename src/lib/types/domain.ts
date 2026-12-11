import { EDITION } from "@/config/appEdition";
/**
 * Core domain types for GAIA STUDIO.
 *
 * Invariant: raw user text is never mutated. Every derived layer
 * (tokens, pinyin, translations, dictionary matches) references the
 * original text through UTF-16 character offsets [start, end).
 */

import type { WorkspaceId } from "../workspace/workspace";

export type ContentType = "text" | "video";

/**
 * Translations per workspace language. Content is shared by every workspace; each one reads its own
 * language from here (projected into viTranslation by the repository) and fills it in lazily.
 */
export type TranslationsByLang = Partial<Record<WorkspaceId, string>>;

export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7; // 7 = HSK 3.0 bands 7–9

export type PinyinMode = "always" | "hover" | "hidden";
export type TranslationMode = "full" | "sentence" | "word" | "hidden";

/** Curated Mandarin voice personas (see lib/providers/tts/voices.ts). */
export type VoicePersonality = "xiaoxiao" | "xiaoyi" | "xiaomeng" | "xiaorui" | "yunxi" | "yunjian" | "yunyang" | "yunxia";
/** Persona ids from earlier rosters; mapped on load. */
export type LegacyVoicePersonality =
  | "warm_female"
  | "calm_male"
  | "cheerful_narrator"
  | "storyteller"
  | "f_storyteller"
  | "f_gentle"
  | "f_refined"
  | "f_bright"
  | "m_narrator"
  | "m_calm"
  | "m_casual";
export type Emotion = "neutral" | "happy" | "curious" | "sad" | "excited" | "soothing";
export type ReadingStyle = "audiobook" | "podcast" | "conversational" | "news";

/** Synthesized, original ambient music (no film melodies, no audio files). The built-in default. */
export type SynthTrackId =
  | "ghibli_piano"
  | "ghibli_musicbox"
  | "teahouse_rhodes"
  | "kyoto_lofi"
  | "rainy_lofi"
  | "kyoto_rain"
  | "lakeside_dusk"
  | "morning_meadow"
  | "fireplace_vinyl"
  | "starlight_kalimba"
  | "wind_chimes"
  | "quiet_library";
/** Built-in YouTube soundtracks (lib/audio/bgm-catalog): Ghibli piano + six reading soundtracks. */
export const BUILTIN_MUSIC_IDS = ["ghibli_yt", "yt_moon", "yt_daydream", "yt_quietnight", "yt_musicbox", "yt_paris", "yt_guitar"] as const;
export type BuiltinMusicId = (typeof BUILTIN_MUSIC_IDS)[number];
/** Background music: a built-in soundtrack, the learner's YouTube link (`yt:<id>`) or audio file (`mp3:<id>`). */
export type MusicTrackId = BuiltinMusicId | `yt:${string}` | `mp3:${string}`;
/** Every built-in soundscape id (settings validation; the engine lives in lib/audio/ambientEngine). */
export const SYNTH_TRACK_IDS: readonly SynthTrackId[] = [
  "ghibli_piano",
  "ghibli_musicbox",
  "teahouse_rhodes",
  "kyoto_lofi",
  "rainy_lofi",
  "kyoto_rain",
  "lakeside_dusk",
  "morning_meadow",
  "fireplace_vinyl",
  "starlight_kalimba",
  "wind_chimes",
  "quiet_library",
];
/** Sound-effect layers; any number can play at once, each with its own volume. */
export type BuiltinSfxId = "rain" | "fireplace" | "cafe" | "pour" | "garden" | "forest" | "crickets" | "ocean" | "pages";
/** A sound effect the learner uploaded ("+ Thêm hiệu ứng"): `u:<id>`, file kept in IndexedDB. */
export type CustomSfxId = `u:${string}`;
export type SfxTrackId = BuiltinSfxId | CustomSfxId;

export interface AmbientMix {
  music: MusicTrackId | null;
  /** The chapter last chosen in the current YouTube soundtrack. */
  ytTrack?: number;
  musicVolume: number; // 0–100
  sfx: Record<BuiltinSfxId, { on: boolean; volume: number }> & Partial<Record<CustomSfxId, { on: boolean; volume: number }>>;
  /** Learner-uploaded effects, in the order they were added. */
  custom: Array<{ id: CustomSfxId; name: string }>;
}

/** A deterministic segmentation token with offsets into the sentence's raw text. */
export interface Token {
  /** Surface form, always equal to raw.slice(start, end) of the owning sentence. */
  text: string;
  /** Offset relative to the sentence start (UTF-16 code units). */
  start: number;
  end: number;
  /** True when the token contains at least one Han character. */
  isHan: boolean;
  /**
   * The reading aid. Chinese: tone-marked pinyin per syllable, e.g. ["nǐ", "hǎo"]. Japanese: one
   * entry, the hiragana reading of the word as written (furigana go over its kanji). Korean: one
   * entry, the Revised Romanization. Empty for punctuation, spaces and Latin.
   */
  pinyin: string[];
  /** Sino-Vietnamese (Hán-Việt) reading per character, e.g. ["nhĩ", "hảo"]. */
  hanViet?: string[];
  /** Short Vietnamese gloss chosen for this token in context (word-level layer). */
  viGloss?: string;
  /** Dictionary id that supplied the chosen reading/gloss. */
  dictSource?: string;
  /** Proficiency level if known: HSK 1–7 (Chinese), JLPT N5–N1 stored as 1–5 (Japanese), TOPIK 1–6 (Korean). */
  hsk?: HskLevel;
  /** Japanese / Korean: the dictionary form a conjugated word comes from (食べました → 食べる, 먹었어요 → 먹다). */
  lemma?: string;
  /** How the reading was chosen; useful for debugging the pipeline. */
  readingSource?: "dictionary" | "contextual" | "llm" | "none";
}

export interface ContentItem {
  id: string;
  userId: string | null;
  type: ContentType;
  title: string;
  rawText: string;
  mediaUrl: string | null;
  durationMs: number | null;
  hskEstimate: number | null;
  /** Index of the sentence the learner last listened/read. */
  progressCursor: number;
  sentenceCount: number;
  /** Ingestion status for chunked async processing. */
  status: "processing" | "ready" | "error";
  /** VIDEO only: where the Chinese / Vietnamese subtitle lines came from. */
  subtitleFormat?: "srt" | "vtt" | "ass" | null;
  viTrack?: "file" | "llm" | null;
  mediaMime?: string | null;
  /** VIDEO only: an uploaded file (default), a YouTube link (IFrame player) or a Bilibili link (embed player). */
  sourceType?: "upload" | "youtube" | "bilibili";
  youtubeVideoId?: string | null;
  bilibiliBvid?: string | null;
  bilibiliCid?: number | null;
  bilibiliPage?: number | null;
  /** TEXT: the pasted Traditional-script original when it was converted to Simplified (繁 → 简). */
  originalText?: string | null;
  /** Link videos: the cover image (Bilibili; YouTube covers are derived from the id). */
  coverUrl?: string | null;
  processedSentences: number;
  /** LIBRARY: legacy folder NAME (migrated to folderId on first load of THƯ VIỆN). */
  folder?: string | null;
  /** LIBRARY: the ContentFolder it belongs to (null = Chưa phân loại). */
  folderId?: string | null;
  /** LIBRARY: archived items are hidden from TEXT / VIDEO recents but kept with their progress. */
  archivedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ContentSentence {
  id: string;
  contentId: string;
  seqIndex: number;
  paragraphIndex: number;
  rawText: string;
  /** Offsets in the ContentItem.rawText. */
  startChar: number;
  endChar: number;
  startMs: number | null;
  endMs: number | null;
  tokens: Token[];
  pinyinText: string;
  viTranslation: string | null;
  /** Which provider produced the translation (mock, anthropic, …). */
  viTranslationSource?: string;
  /**
   * Stored shape (shared across workspaces): every language's translation and its source. The
   * repository projects the active workspace's entry into viTranslation / viTranslationSource.
   */
  translationsByLang?: TranslationsByLang;
  translationSourcesByLang?: Partial<Record<WorkspaceId, string>>;
  /** True when the learner wrote the active language's translation (never overwritten). */
  isUserEdited?: boolean;
  /** Language of the token glosses (tokens[].viGloss); glosses in another language are hidden. */
  glossLang?: WorkspaceId;
  /** In memory only: the workspace whose translation viTranslation holds (set when read). */
  viewLang?: WorkspaceId;
  /** Set only on an in-memory merge of consecutive VIDEO lines (see lib/video/merge.ts). */
  mergedLineIds?: string[];
}

export type SavedItemType = "vocab" | "sentence" | "video_snippet";
export type MasteryStatus = "new" | "needs_practice" | "strong";

export interface SavedItem {
  id: string;
  userId: string | null;
  itemType: SavedItemType;
  contentId: string | null;
  sentenceId: string | null;
  headword: string | null;
  rawText: string;
  pinyin: string;
  viTranslation: string | null;
  /** Every language's translation (shared across workspaces); viTranslation is the active one. */
  translationsByLang?: TranslationsByLang;
  /** True when the learner edited the active language's translation before saving. */
  isUserEdited?: boolean;
  /** Stored: the languages whose translation the learner wrote. */
  userEditedLangs?: WorkspaceId[];
  /** In memory only: the workspace whose translation viTranslation holds (set when read). */
  viewLang?: WorkspaceId;
  clipStartMs: number | null;
  clipEndMs: number | null;
  thumbnailUrl: string | null;
  /** video_snippet: the scene at the middle of the clip (JPEG data URL), shown on its card. */
  frameImageUrl?: string | null;
  tags: string[];
  notes: string;
  masteryStatus: MasteryStatus;
  /** Source back-link (title for display). */
  sourceTitle: string | null;
  /** video_snippet: lead-in/out around the subtitle line (the playable window is derived, never cut). */
  preRollMs?: number;
  postRollMs?: number;
  /** video_snippet: where the clip plays from (a YouTube clip plays start→end in the IFrame player). */
  sourceType?: "upload" | "youtube" | "bilibili";
  youtubeVideoId?: string | null;
  bilibiliBvid?: string | null;
  bilibiliCid?: number | null;
  bilibiliPage?: number | null;
  /** video_snippet saved from merged subtitle lines (Shift+Click): the id of every line the clip covers. */
  cueIds?: string[] | null;
  /** video_snippet: previous / current / next subtitle lines at save time. */
  context?: SnippetContext | null;
  /** Speaking SRS state. Absent until the first practice. */
  srs?: SrsSchedule | null;
  /** Multi-field search document (Phase 4), derived from the item + its source sentence. */
  search?: SavedSearchDoc | null;
  createdAt: string;
  /** Last local edit (cloud sync: newer copy wins). */
  updatedAt?: string;
}

/** Speaking spaced-repetition record for one saved snippet (see lib/srs/speaking.ts). */
export interface SrsSchedule {
  attempts: number;
  lastScore: number | null;
  averageScore: number | null;
  stability: number;
  /** 0 (easy) – 1 (hard): moving average of missed points. */
  difficulty: number;
  consecutiveSuccesses: number;
  lastPracticedAt: string | null;
  /** ISO time the card is due again; null = never practised (due now). */
  nextReviewAt: string | null;
  /** Last few review scores, oldest first (trend + "≥3 consistent high scores" for Strong). */
  recentScores?: number[];
}

/** Separately indexed search fields of a saved item (mirrors public.saved_item_search). */
export interface SavedSearchDoc {
  hanzi: string;
  pinyinMarked: string;
  /** "an jing" */
  pinyinToneless: string;
  /** "anjing" */
  pinyinCompact: string;
  /** Natural translation + per-word glosses, lower-case, with diacritics. */
  viText: string;
  /** viText without Vietnamese diacritics ("yen tinh"). */
  viPlain: string;
  /** Every dictionary sense of the item's words (undefined = not looked up yet). */
  viDict?: string;
  /** Hán-Việt readings ("an tĩnh"). */
  hanViet: string;
  tokens: string[];
  sourceTitle: string;
  hskLevels: number[];
  tags: string[];
  notes: string;
}

export interface SnippetContext {
  prev: string | null;
  current: string;
  next: string | null;
}

export interface AmbientPreset {
  id: string;
  name: string;
  music: MusicTrackId | null;
  musicVolume: number; // 0–100
  sfx: SfxTrackId | null;
  sfxVolume: number; // 0–100
}

export const DEFAULT_AMBIENT: AmbientMix = {
  music: "ghibli_yt",
  musicVolume: 35,
  sfx: {
    rain: { on: false, volume: 55 },
    fireplace: { on: false, volume: 50 },
    cafe: { on: false, volume: 45 },
    pour: { on: false, volume: 45 },
    garden: { on: false, volume: 50 },
    forest: { on: false, volume: 50 },
    crickets: { on: false, volume: 45 },
    ocean: { on: false, volume: 45 },
    pages: { on: false, volume: 40 },
  },
  custom: [],
};

export interface VoiceConfig {
  personality: VoicePersonality;
  speed: number; // 0.6–1.4
  /** Pitch shift in percent, −20…+20 (0 = the voice's natural pitch). */
  pitch?: number;
  emotion: Emotion;
  style: ReadingStyle;
}

/** Composite speaking score weights (normalised at use; defaults 40/30/20/10). */
export interface ScoreWeights {
  pronunciation: number;
  tone: number;
  fluency: number;
  completeness: number;
}

export interface UserSettings {
  uiLanguage: "vi" | "en";
  voice: VoiceConfig;
  /** "provider" uses ITTSProvider audio; "device" uses the browser's Web Speech voices. */
  ttsEngine: "provider" | "device";
  sentencePauseMs: number;
  pinyinMode: PinyinMode;
  /** Japanese app: a Hepburn romaji row above the furigana (off by default). */
  showRomaji?: boolean;
  translationMode: TranslationMode;
  showHanViet: boolean;
  readingFontSize: number; // px
  readingLineHeight: number;
  /** Gap (px) between the pinyin line and the Hán characters below it. */
  pinyinGapPx: number;
  /** Gap (px) between a Chinese line and its Vietnamese translation. */
  translationGapPx: number;
  readingLetterSpacing: number; // em
  ambientPresets: AmbientPreset[];
  /** Last ambient mix (restored on load; playback still needs a click). */
  ambient: AmbientMix;
  /** Duck level for ambient channels while recording (0 = full fade-out). */
  ambientDuckLevel: number;
  sfxMute: { ui: boolean; chimes: boolean; garden: boolean };
  dailySpeakingGoalMin: number;
  /** Schema revision of stored settings (2 = daily goal default moved from 20 to 2 minutes). */
  settingsRev?: number;
  assessmentWeights: ScoreWeights;
  /** Stop recording automatically after ~1.2 s of silence following speech. */
  autoStopOnSilence: boolean;
  /** VIDEO: lead-in/out added to saved subtitle clips. */
  clipPreRollMs: number;
  clipPostRollMs: number;
  /** VIDEO: pause after every subtitle line (shadowing mode). */
  videoAutoPause: boolean;
  /** VIDEO: playback rate, 0.5–1.0. */
  videoRate: number;
  /** VIDEO: which subtitle layers are drawn over the picture. */
  videoLayers: { zh: boolean; pinyin: boolean; vi: boolean };
  /** HỒ SƠ HỌC TẬP: nickname and personal motto ("" = not set). */
  profileName?: string;
  profileMotto?: string;
}

/** One graded take. Append-only, like the Supabase table. */
export interface SpeakingAttempt {
  id: string;
  /** Sentence id (stable per sentence); the diminishing-returns and personal-best key. */
  sentenceKey: string;
  contentId: string | null;
  dayKey: string;
  overallScore: number;
  pronunciationScore: number;
  toneScore: number;
  fluencyScore: number;
  completenessScore: number;
  words: unknown[];
  durationMs: number;
  provider: string;
  createdAt: string;
}

export interface XpEventRecord {
  id: string;
  source: string;
  xp: number;
  referenceId: string | null;
  dayKey: string;
  createdAt: string;
}

export interface UserStats {
  /** Lifetime totals; dailyXp/dailySpeakingSeconds belong to `lastActiveDate` (local day). */
  lifetimeXp: number;
  dailyXp: number;
  dailySpeakingSeconds: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  currentHsk: HskLevel;
}

export const DEFAULT_SETTINGS: UserSettings = {
  uiLanguage: "vi",
  voice: { personality: "xiaoxiao", speed: 1, pitch: 0, emotion: "neutral", style: "audiobook" },
  ttsEngine: "provider",
  sentencePauseMs: 0,
  // Korean learners read Hangul directly: Revised Romanization starts hidden.
  pinyinMode: EDITION.target === "ko" ? "hidden" : "hover",
  showRomaji: false,
  translationMode: "sentence",
  showHanViet: false,
  readingFontSize: 18,
  readingLineHeight: 1.55,
  pinyinGapPx: 1,
  translationGapPx: 4,
  readingLetterSpacing: 0.02,
  ambientPresets: [],
  ambient: DEFAULT_AMBIENT,
  ambientDuckLevel: 0,
  sfxMute: { ui: false, chimes: false, garden: false },
  dailySpeakingGoalMin: 5,
  settingsRev: 5,
  assessmentWeights: { pronunciation: 40, tone: 30, fluency: 20, completeness: 10 },
  autoStopOnSilence: true,
  clipPreRollMs: 1500,
  clipPostRollMs: 2000,
  videoAutoPause: false,
  videoRate: 1,
  videoLayers: { zh: true, pinyin: true, vi: true },
};

export const DEFAULT_STATS: UserStats = {
  lifetimeXp: 0,
  dailyXp: 0,
  dailySpeakingSeconds: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  currentHsk: 3,
};
