/**
 * Dictionary domain types (Yomitan-compatible, normalized for Chinese).
 */

/** How a dictionary participates in segmentation and lookups. */
export type DictionaryRole =
  /** Word-level lexicon (CEDICT, Lạc Việt): used for segmentation refinement + readings. */
  | "lexicon"
  /** Phrase tables (VietPhrase, names): surfaced as alternative interpretations only. */
  | "phrase"
  /** Single-character dictionaries (Hán-Việt): supplies Sino-Vietnamese readings. */
  | "character";

/** Language of the glosses. */
export type GlossLanguage = "vi" | "en" | "ja" | "ko" | "fr" | "th" | "id" | "ms" | "de" | "it" | "ru" | "ar" | "es" | "pt" | "hi" | "zh" | "da" | "tl" | "other";

export interface DictionaryInfo {
  /** Stable id: `${title}::${revision}`. */
  id: string;
  title: string;
  revision: string;
  format: number;
  author?: string;
  description?: string;
  attribution?: string;
  sourceLanguage?: string;
  targetLanguage?: string;
  role: DictionaryRole;
  glossLanguage: GlossLanguage;
  /** Bundled English CC-CEDICT standing in for a missing native entry: ranks below native dictionaries by default. */
  fallbackEnglish?: boolean;
  /** Lower number = higher priority. */
  priority: number;
  enabled: boolean;
  termCount: number;
  metaCount: number;
  tagCount: number;
  importedAt: string;
  /** Ships with the app (zh-vi-core); can be disabled/reordered but not deleted. */
  builtin?: boolean;
}

export interface DictionaryTag {
  dictId: string;
  name: string;
  category: string;
  order: number;
  notes: string;
  score: number;
}

/** Normalized term row as stored in IndexedDB. */
export interface TermRecord {
  dictId: string;
  term: string;
  /** Reading exactly as in the dictionary (may be space-separated, may hold several readings). */
  reading: string;
  /** Normalized, lower-case, toneless, space-free reading for search ("nihao"). */
  readingKey: string;
  definitionTags: string[];
  rules: string[];
  score: number;
  /** Flattened plain-text definitions (structured content is rendered to text). */
  glossary: string[];
  sequence: number;
  termTags: string[];
}

export type TermMetaMode = "freq" | "pitch" | "ipa";

export interface TermMetaRecord {
  dictId: string;
  term: string;
  mode: TermMetaMode;
  /** Frequency rank/value when mode === "freq"; display string optional. */
  frequency?: number;
  displayValue?: string;
  reading?: string;
  raw: unknown;
}

/** A lookup hit returned to the UI. */
export interface DictionaryMatch {
  term: string;
  /** Offsets relative to the scanned sentence. */
  start: number;
  end: number;
  entries: Array<TermRecord & { dictTitle: string; priority: number; role: DictionaryRole; glossLanguage: GlossLanguage }>;
  frequency?: number;
}

export interface LookupResult {
  /** The match that corresponds to the segmentation token (primary interpretation). */
  primary: DictionaryMatch | null;
  /** Other overlapping interpretations: longer phrases and shorter sub-words starting at the same position. */
  alternatives: DictionaryMatch[];
  /** Per-character entries (Hán-Việt + character lexicon), for compound breakdown. */
  characters: DictionaryMatch[];
  /** zh-vi-core metadata for the primary term (HSK, POS, frequency, traditional form, examples). */
  meta?: import("./core").CoreTermMeta;
  /** Set when the token only matched after Traditional → Simplified normalisation. */
  normalizedFrom?: string;
  elapsedMs: number;
}
