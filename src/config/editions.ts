/**
 * The three Gaia Studio editions. Everything that differs between the Chinese, Japanese and Korean
 * apps is described here; src/config/appEdition.ts picks one. Kept free of app imports so any
 * module (server, client, build scripts) can read it.
 */

export type EditionId = "zh" | "ja" | "ko";
type Ws = "vi" | "en" | "ja" | "ko" | "fr" | "th" | "id" | "ms" | "de" | "it" | "ru" | "ar" | "es" | "pt" | "hi" | "zh" | "da" | "tl";

export interface Palette {
  /** Soft tint: active sentence row, soft badges, quest fills, spoken-word highlight. */
  soft: string;
  /** Middle accent: card header strips, progress fills, secondary badges. */
  mid: string;
  /** Strong accent: the edition's boldest colour. */
  strong: string;
  /** Filled primary buttons and active pills. */
  primary: string;
  primaryHover: string;
  /** Text on `primary`. */
  onPrimary: string;
  /** Active sidebar tab and its text. */
  nav: string;
  onNav: string;
  /** Accent text on the cream/paper surfaces (contrast-safe against #FFFDF9). */
  deep: string;
  /** Hard shadow tint of cards (`--color-shadow-soft`). */
  shadow: string;
  /**
   * Secondary tint (`bg-lavender`): the music bar, header chips, level pills, info strips. The same
   * as `soft`, so every chip in an app shares one family: orange (zh), lilac (ja), rose (ko).
   */
  alt: string;
  /** Its deeper partner (`*-lavender-deep`): range markers, small accents on paper. */
  altDeep: string;
}

export interface Edition {
  id: EditionId;
  /** "Gaia Chinese Studio" */
  appName: string;
  /** "Gaia Chinese" (PWA short name) */
  shortName: string;
  /** Repository / package / Worker name. */
  slug: string;
  /** Prefix of every localStorage key and IndexedDB name. */
  storageNs: string;
  /** The language being learned. */
  target: "zh" | "ja" | "ko";
  /** BCP 47 locale of the target language (TTS, speech assessment, Intl). */
  locale: "zh-CN" | "ja-JP" | "ko-KR";
  /** lang attribute of target-language text. */
  htmlLang: "zh-Hans" | "ja" | "ko";
  /** Tatoeba ISO 639-3 code. */
  tatoeba: "cmn" | "jpn" | "kor";
  /** tesseract.js traineddata. */
  ocr: string;
  /** Proficiency scale; levels are stored as 1…count, easiest first. */
  level: { name: "HSK" | "JLPT" | "TOPIK"; count: number };
  /** Name of the reading aid drawn above the words. */
  ruby: { en: string; vi: string };
  /** Default neural voices (warm female, clear male). */
  voices: { female: string; male: string };
  /**
   * Workspace order in the switcher. Only workspaces with a bundled dictionary of their own are
   * offered (public/dictionaries); the monolingual one, when there is one, comes second.
   */
  workspaces: Ws[];
  /** Switcher labels, written in each workspace's language. */
  workspaceNames: Record<Ws, string>;
  palette: Palette;
  /** Mascot / favicon accents. */
  mascot: { light: string; dark: string };
  description: string;
}

const ORDER_TAIL: Ws[] = ["fr", "th", "id", "ms", "de", "it", "ru", "ar", "es", "pt", "hi", "da", "tl"];

export const EDITIONS: Record<EditionId, Edition> = {
  zh: {
    id: "zh",
    appName: "Gaia Chinese Studio",
    shortName: "Gaia Chinese",
    slug: "gaia-chinese-studio",
    // The live Chinese app keeps the storage names it has always used, so nobody's saved data is orphaned.
    storageNs: "gaia_studio",
    target: "zh",
    locale: "zh-CN",
    htmlLang: "zh-Hans",
    tatoeba: "cmn",
    ocr: "chi_sim",
    level: { name: "HSK", count: 7 },
    ruby: { en: "Pinyin", vi: "Pinyin" },
    voices: { female: "zh-CN-XiaoxiaoNeural", male: "zh-CN-YunxiNeural" },
    workspaces: ["en", "zh", "vi", "ja", "ko", ...ORDER_TAIL],
    workspaceNames: {
      en: "Chinese – English", vi: "Hoa – Việt", ja: "中国語 – 日本語", ko: "중국어 – 한국어", fr: "Chinois – Français", th: "จีน – ไทย",
      id: "Mandarin – Indonesia", ms: "Cina – Melayu", de: "Chinesisch – Deutsch", it: "Cinese – Italiano", ru: "Китайский – Русский",
      ar: "الصينية – العربية", es: "Chino – Español", pt: "Chinês – Português", hi: "चीनी – हिन्दी", zh: "中文 – 中文", da: "Kinesisk – Dansk", tl: "Tsino – Tagalog",
    },
    palette: {
      soft: "#FFC193",
      mid: "#FF8383",
      strong: "#FF3737",
      primary: "#FF3737",
      primaryHover: "#E02626",
      onPrimary: "#FFFDF9",
      nav: "#FF8383",
      onNav: "#37343A",
      deep: "#C92A2A",
      shadow: "#E8CDBE",
      alt: "#FFC193",
      altDeep: "#F08A4B",
    },
    mascot: { light: "#FFC193", dark: "#FF3737" },
    description: "Learn Chinese in context: read, watch, look up words and practise speaking.",
  },
  ja: {
    id: "ja",
    appName: "Gaia Japanese Studio",
    shortName: "Gaia Japanese",
    slug: "gaia-japanese-studio",
    storageNs: "gaia_ja_studio",
    target: "ja",
    locale: "ja-JP",
    htmlLang: "ja",
    tatoeba: "jpn",
    ocr: "jpn",
    level: { name: "JLPT", count: 5 },
    ruby: { en: "Furigana", vi: "Furigana" },
    voices: { female: "ja-JP-NanamiNeural", male: "ja-JP-KeitaNeural" },
    // Jitendex (en) and Wiktionary (vi, ko, zh with Cantonese, fr, de, it); no ja–ja dictionary yet.
    workspaces: ["en", "vi", "ko", "zh", "fr", "de", "it"],
    workspaceNames: {
      en: "Japanese – English", ja: "日本語 – 日本語", vi: "Nhật – Việt", ko: "일본어 – 한국어", zh: "日语 – 中文", fr: "Japonais – Français",
      th: "ญี่ปุ่น – ไทย", id: "Jepang – Indonesia", ms: "Jepun – Melayu", de: "Japanisch – Deutsch", it: "Giapponese – Italiano", ru: "Японский – Русский",
      ar: "اليابانية – العربية", es: "Japonés – Español", pt: "Japonês – Português", hi: "जापानी – हिन्दी", da: "Japansk – Dansk", tl: "Hapones – Tagalog",
    },
    palette: {
      // Lilac and violet: the Japanese app stays in one purple family (no pink tints).
      soft: "#E4D0FF",
      mid: "#C7A3F5",
      strong: "#8C56D4",
      primary: "#8C56D4",
      primaryHover: "#7442BA",
      onPrimary: "#FFFDF9",
      nav: "#8C56D4",
      onNav: "#FFFDF9",
      deep: "#7442BA",
      shadow: "#DCCDE6",
      alt: "#E4D0FF",
      altDeep: "#A98BE0",
    },
    mascot: { light: "#E4D0FF", dark: "#8C56D4" },
    description: "Learn Japanese in context: read with furigana, watch, look up words and practise speaking.",
  },
  ko: {
    id: "ko",
    appName: "Gaia Korean Studio",
    shortName: "Gaia Korean",
    slug: "gaia-korean-studio",
    storageNs: "gaia_ko_studio",
    target: "ko",
    locale: "ko-KR",
    htmlLang: "ko",
    tatoeba: "kor",
    ocr: "kor",
    level: { name: "TOPIK", count: 6 },
    ruby: { en: "Romanization", vi: "Phiên âm La-tinh" },
    voices: { female: "ko-KR-SunHiNeural", male: "ko-KR-InJoonNeural" },
    // KRDICT learner dictionaries (en, ar, es, fr, id); no ko–ko dictionary yet.
    workspaces: ["en", "ar", "es", "fr", "id"],
    workspaceNames: {
      en: "Korean – English", ko: "한국어 – 한국어", vi: "Hàn – Việt", ja: "韓国語 – 日本語", zh: "韩语 – 中文", fr: "Coréen – Français",
      th: "เกาหลี – ไทย", id: "Korea – Indonesia", ms: "Korea – Melayu", de: "Koreanisch – Deutsch", it: "Coreano – Italiano", ru: "Корейский – Русский",
      ar: "الكورية – العربية", es: "Coreano – Español", pt: "Coreano – Português", hi: "कोरियाई – हिन्दी", da: "Koreansk – Dansk", tl: "Koreano – Tagalog",
    },
    palette: {
      soft: "#F5D5DD",
      mid: "#D77992",
      strong: "#B85A74",
      primary: "#D77992",
      primaryHover: "#B85A74",
      onPrimary: "#FFF9F1",
      nav: "#D77992",
      onNav: "#FFF9F1",
      deep: "#B85A74",
      shadow: "#DDD0D6",
      alt: "#F5D5DD",
      altDeep: "#D77992",
    },
    mascot: { light: "#F5D5DD", dark: "#B85A74" },
    description: "Learn Korean in context: read with romanization, watch, look up words and practise speaking.",
  },
};

/** "JLPT N3", "TOPIK 4", "HSK 2" from a stored level (1 = easiest). */
export function levelLabel(ed: Edition, level: number): string {
  if (ed.level.name === "JLPT") return `JLPT N${Math.max(1, Math.min(5, 6 - level))}`;
  if (ed.level.name === "HSK" && level >= 7) return "HSK 7–9";
  return `${ed.level.name} ${level}`;
}

/** Short badge text: "N3", "T4", "HSK2". */
export function levelShort(ed: Edition, level: number): string {
  if (ed.level.name === "JLPT") return `N${Math.max(1, Math.min(5, 6 - level))}`;
  if (ed.level.name === "TOPIK") return `TOPIK ${level}`;
  return level >= 7 ? "HSK 7–9" : `HSK ${level}`;
}

/** CSS custom properties of a palette (set on <html>). */
export function paletteVars(p: Palette): Record<string, string> {
  return {
    "--accent-soft": p.soft,
    "--accent-mid": p.mid,
    "--accent-strong": p.strong,
    "--accent-primary": p.primary,
    "--accent-primary-hover": p.primaryHover,
    "--accent-contrast-text": p.onPrimary,
    "--accent-nav": p.nav,
    "--accent-on-nav": p.onNav,
    "--accent-deep": p.deep,
    "--accent-shadow": p.shadow,
    "--accent-alt": p.alt,
    "--accent-alt-deep": p.altDeep,
  };
}
