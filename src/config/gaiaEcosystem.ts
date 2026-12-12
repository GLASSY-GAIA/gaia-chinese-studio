import { name as PACKAGE_NAME } from "../../package.json";

/**
 * The Gaia Studio language ecosystem: one registry, identical in all ten repositories.
 * The sidebar brand card opens <EcosystemSwitcherModal />, which lists these apps.
 *
 * URLs default to each studio's production Worker and can be overridden at build time with
 * NEXT_PUBLIC_GAIA_<LANGUAGE>_URL (each variable is referenced literally so Next.js inlines it).
 */

export type GaiaStudioId =
  | "gaia-chinese-studio"
  | "gaia-cantonese-studio"
  | "gaia-japanese-studio"
  | "gaia-korean-studio"
  | "gaia-english-studio"
  | "gaia-spanish-studio"
  | "gaia-french-studio"
  | "gaia-german-studio"
  | "gaia-italian-studio"
  | "gaia-vietnamese-studio";

export interface GaiaStudioApp {
  id: GaiaStudioId;
  /** e.g. "Gaia Chinese Studio" */
  name: string;
  /** e.g. "Mandarin Chinese" */
  targetLanguage: string;
  /** Vietnamese name of the language, e.g. "Tiếng Trung" */
  viLabel: string;
  /** e.g. "中文 · 普通话" */
  nativeLabel: string;
  /** e.g. "ZH" */
  isoBadge: string;
  /** Configurable via NEXT_PUBLIC_GAIA_*_URL */
  url: string;
  /** 4 signature theme swatches, light to dark */
  palette: [string, string, string, string];
  /** Pixel-cat badge background */
  catBg: string;
  /** Pixel-cat inner ear / cheek / nose accent */
  catAccent: string;
  /** Search aliases across English, native script and Vietnamese */
  keywords: string[];
}

const workerUrl = (id: GaiaStudioId) => `https://${id}.glassygaia.workers.dev`;

export const GAIA_ECOSYSTEM_APPS: readonly GaiaStudioApp[] = [
  {
    id: "gaia-chinese-studio",
    name: "Gaia Chinese Studio",
    targetLanguage: "Mandarin Chinese",
    viLabel: "Tiếng Trung",
    nativeLabel: "中文 · 普通话",
    isoBadge: "ZH",
    url: process.env.NEXT_PUBLIC_GAIA_CHINESE_URL || workerUrl("gaia-chinese-studio"),
    palette: ["#FFF0EB", "#FFC193", "#FF8383", "#FF3737"],
    catBg: "#FFC193",
    catAccent: "#FF3737",
    keywords: ["chinese", "mandarin", "zh", "cn", "中文", "普通话", "汉语", "trung", "tiếng trung", "trung quốc", "hoa", "tiếng hoa"],
  },
  {
    id: "gaia-cantonese-studio",
    name: "Gaia Cantonese Studio",
    targetLanguage: "Cantonese",
    viLabel: "Tiếng Quảng Đông",
    nativeLabel: "粵語 · 廣東話",
    isoBadge: "YUE",
    url: process.env.NEXT_PUBLIC_GAIA_CANTONESE_URL || workerUrl("gaia-cantonese-studio"),
    palette: ["#FB9394", "#F8C2A5", "#EAF4CB", "#BEEED2"],
    catBg: "#BEEED2",
    catAccent: "#FB9394",
    keywords: ["cantonese", "yue", "hong kong", "粵語", "粤语", "廣東話", "广东话", "quảng đông", "tiếng quảng đông", "hồng kông"],
  },
  {
    id: "gaia-japanese-studio",
    name: "Gaia Japanese Studio",
    targetLanguage: "Japanese",
    viLabel: "Tiếng Nhật",
    nativeLabel: "日本語 · Japanese",
    isoBadge: "JA",
    url: process.env.NEXT_PUBLIC_GAIA_JAPANESE_URL || workerUrl("gaia-japanese-studio"),
    palette: ["#F7EDFF", "#FFBEFB", "#DC95FF", "#8C56D4"],
    catBg: "#DC95FF",
    catAccent: "#8C56D4",
    keywords: ["japanese", "ja", "jp", "日本語", "にほんご", "nihongo", "nhật", "tiếng nhật", "nhật bản"],
  },
  {
    id: "gaia-korean-studio",
    name: "Gaia Korean Studio",
    targetLanguage: "Korean",
    viLabel: "Tiếng Hàn",
    nativeLabel: "한국어 · Korean",
    isoBadge: "KO",
    url: process.env.NEXT_PUBLIC_GAIA_KOREAN_URL || workerUrl("gaia-korean-studio"),
    palette: ["#FDF2F5", "#F5D5DD", "#E89EB2", "#D77992"],
    catBg: "#F5D5DD",
    catAccent: "#D77992",
    keywords: ["korean", "ko", "kr", "한국어", "한글", "hangul", "hàn", "tiếng hàn", "hàn quốc"],
  },
  {
    id: "gaia-english-studio",
    name: "Gaia English Studio",
    targetLanguage: "English",
    viLabel: "Tiếng Anh",
    nativeLabel: "English",
    isoBadge: "EN",
    url: process.env.NEXT_PUBLIC_GAIA_ENGLISH_URL || workerUrl("gaia-english-studio"),
    palette: ["#F5F2EE", "#D1AEB1", "#393B57", "#1A1E42"],
    catBg: "#D1AEB1",
    catAccent: "#393B57",
    keywords: ["english", "en", "anh", "tiếng anh", "英语", "英語", "영어"],
  },
  {
    id: "gaia-spanish-studio",
    name: "Gaia Spanish Studio",
    targetLanguage: "Spanish",
    viLabel: "Tiếng Tây Ban Nha",
    nativeLabel: "Español · Spanish",
    isoBadge: "ES",
    url: process.env.NEXT_PUBLIC_GAIA_SPANISH_URL || workerUrl("gaia-spanish-studio"),
    palette: ["#FCE7CE", "#E67373", "#C94A4A", "#8B3A3A"],
    catBg: "#FCE7CE",
    catAccent: "#C94A4A",
    keywords: ["spanish", "es", "español", "espanol", "castellano", "tây ban nha", "tiếng tây ban nha"],
  },
  {
    id: "gaia-french-studio",
    name: "Gaia French Studio",
    targetLanguage: "French",
    viLabel: "Tiếng Pháp",
    nativeLabel: "Français · French",
    isoBadge: "FR",
    url: process.env.NEXT_PUBLIC_GAIA_FRENCH_URL || workerUrl("gaia-french-studio"),
    palette: ["#FCF8EB", "#C5B4D7", "#6565AC", "#071056"],
    catBg: "#C5B4D7",
    catAccent: "#6565AC",
    keywords: ["french", "fr", "français", "francais", "pháp", "tiếng pháp"],
  },
  {
    id: "gaia-german-studio",
    name: "Gaia German Studio",
    targetLanguage: "German",
    viLabel: "Tiếng Đức",
    nativeLabel: "Deutsch · German",
    isoBadge: "DE",
    url: process.env.NEXT_PUBLIC_GAIA_GERMAN_URL || workerUrl("gaia-german-studio"),
    palette: ["#F6E2A5", "#EA9E0D", "#BC5D07", "#4A2502"],
    catBg: "#F6E2A5",
    catAccent: "#BC5D07",
    keywords: ["german", "de", "deutsch", "đức", "tiếng đức"],
  },
  {
    id: "gaia-italian-studio",
    name: "Gaia Italian Studio",
    targetLanguage: "Italian",
    viLabel: "Tiếng Ý",
    nativeLabel: "Italiano · Italian",
    isoBadge: "IT",
    url: process.env.NEXT_PUBLIC_GAIA_ITALIAN_URL || workerUrl("gaia-italian-studio"),
    palette: ["#F5F5C8", "#C5CC5E", "#4E9DC1", "#2C4888"],
    catBg: "#C5CC5E",
    catAccent: "#2C4888",
    keywords: ["italian", "it", "italiano", "ý", "tiếng ý", "italia"],
  },
  {
    id: "gaia-vietnamese-studio",
    name: "Gaia Vietnamese Studio",
    targetLanguage: "Vietnamese",
    viLabel: "Tiếng Việt",
    nativeLabel: "Tiếng Việt · Vietnamese",
    isoBadge: "VI",
    url: process.env.NEXT_PUBLIC_GAIA_VIETNAMESE_URL || workerUrl("gaia-vietnamese-studio"),
    palette: ["#F7F09C", "#FA90CE", "#FB54B6", "#AA29F6"],
    catBg: "#FA90CE",
    catAccent: "#AA29F6",
    keywords: ["vietnamese", "vi", "vn", "tiếng việt", "việt", "viet", "越南语", "베트남어"],
  },
];

const isStudioId = (v: unknown): v is GaiaStudioId => GAIA_ECOSYSTEM_APPS.some((a) => a.id === v);

/** The studio this build is: NEXT_PUBLIC_STUDIO_ID, else package.json "name". */
export const CURRENT_STUDIO_ID: GaiaStudioId | null = isStudioId(process.env.NEXT_PUBLIC_STUDIO_ID)
  ? process.env.NEXT_PUBLIC_STUDIO_ID
  : isStudioId(PACKAGE_NAME)
    ? PACKAGE_NAME
    : null;

/** Lower-case, accent-free text for forgiving search ("tieng viet" finds "Tiếng Việt"). */
export function foldSearch(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

/** Studios matching a query by English name, native script, Vietnamese name, or ISO code. */
export function filterStudios(query: string, apps: readonly GaiaStudioApp[] = GAIA_ECOSYSTEM_APPS): GaiaStudioApp[] {
  const q = foldSearch(query);
  if (!q) return [...apps];
  return apps.filter((a) =>
    [a.name, a.targetLanguage, a.viLabel, a.nativeLabel, a.isoBadge, ...a.keywords].some((k) => foldSearch(k).includes(q)),
  );
}
