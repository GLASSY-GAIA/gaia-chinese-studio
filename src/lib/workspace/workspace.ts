/**
 * Workspaces. GAIA STUDIO has eighteen learning spaces, each explaining Chinese in
 * one language:
 *   vi  🇻🇳 Hoa – Việt            (the original workspace)
 *   en  🇬🇧 Chinese – English
 *   zh  🇨🇳 中文 – 中文            (monolingual immersion: no translation, plain-Chinese notes)
 *   ja  🇯🇵 中国語 – 日本語
 *   ko  🇰🇷 중국어 – 한국어
 *   fr  🇫🇷 Chinois – Français
 *   th  🇹🇭 จีน – ไทย
 *   id  🇮🇩 Mandarin – Indonesia
 *   ms  🇲🇾 Cina – Melayu
 *   de  🇩🇪 Chinesisch – Deutsch
 *   it  🇮🇹 Cinese – Italiano
 *   ru  🇷🇺 Китайский – Русский
 *   ar  🇸🇦 الصينية – العربية     (right-to-left)
 *   es  🇪🇸 Chino – Español
 *   pt  🇧🇷 Chinês – Português
 *   hi  🇮🇳 चीनी – हिन्दी
 *   da  🇩🇰 Kinesisk – Dansk
 *   tl  🇵🇭 Tsino – Tagalog
 *
 * Learning data (content, folders, saved items, SRS, attempts, stats, weekly gardens, garden
 * scenery, sync bookkeeping) is shared by every workspace under gaia_studio_shared_*; each sentence
 * and saved item keeps one translation per language (translationsByLang). Settings and imported
 * dictionaries stay per workspace: vi keeps the storage names it always had, the others live under
 * gaia_studio_${ws}_*. The per-workspace stores of earlier versions are merged into the shared ones
 * once (lib/storage/sharedMigration.ts) and left in place.
 *
 * The choice is stored in localStorage (gaia_studio_active_workspace) and mirrored in a cookie so
 * the server can render the right language. Switching reloads the page: the same content then shows
 * in the other language, and anything not yet translated into it is translated in the background.
 */
export type WorkspaceId = "vi" | "en" | "ja" | "ko" | "fr" | "th" | "id" | "ms" | "de" | "it" | "ru" | "ar" | "es" | "pt" | "hi" | "zh" | "da" | "tl";
export const WORKSPACES: WorkspaceId[] = ["en", "zh", "vi", "ja", "ko", "fr", "th", "id", "ms", "de", "it", "ru", "ar", "es", "pt", "hi", "da", "tl"];
export const WORKSPACE_KEY = "gaia_studio_active_workspace";
export const WORKSPACE_COOKIE = "gaia_ws";

export const WORKSPACE_LABEL: Record<WorkspaceId, { flag: string; name: string; short: string; lang: string }> = {
  en: { flag: "🇬🇧", name: "Chinese – English", short: "EN", lang: "en" },
  vi: { flag: "🇻🇳", name: "Hoa – Việt", short: "VI", lang: "vi" },
  ja: { flag: "🇯🇵", name: "中国語 – 日本語", short: "JA", lang: "ja" },
  ko: { flag: "🇰🇷", name: "중국어 – 한국어", short: "KO", lang: "ko" },
  fr: { flag: "🇫🇷", name: "Chinois – Français", short: "FR", lang: "fr" },
  th: { flag: "🇹🇭", name: "จีน – ไทย", short: "TH", lang: "th" },
  id: { flag: "🇮🇩", name: "Mandarin – Indonesia", short: "ID", lang: "id" },
  ms: { flag: "🇲🇾", name: "Cina – Melayu", short: "MS", lang: "ms" },
  de: { flag: "🇩🇪", name: "Chinesisch – Deutsch", short: "DE", lang: "de" },
  it: { flag: "🇮🇹", name: "Cinese – Italiano", short: "IT", lang: "it" },
  ru: { flag: "🇷🇺", name: "Китайский – Русский", short: "RU", lang: "ru" },
  ar: { flag: "🇸🇦", name: "الصينية – العربية", short: "AR", lang: "ar" },
  es: { flag: "🇪🇸", name: "Chino – Español", short: "ES", lang: "es" },
  pt: { flag: "🇧🇷", name: "Chinês – Português", short: "PT", lang: "pt" },
  hi: { flag: "🇮🇳", name: "चीनी – हिन्दी", short: "HI", lang: "hi" },
  zh: { flag: "🇨🇳", name: "中文 – 中文", short: "ZH", lang: "zh-Hans" },
  da: { flag: "🇩🇰", name: "Kinesisk – Dansk", short: "DA", lang: "da" },
  tl: { flag: "🇵🇭", name: "Tsino – Tagalog", short: "TL", lang: "tl" },
};

/** Right-to-left workspaces (translations, definitions and UI text; Chinese and pinyin stay left-to-right). */
export const isRtl = (ws: WorkspaceId) => ws === "ar";

/**
 * What the language search in the workspace menu matches: native name, English name and ISO code
 * (besides the label itself).
 */
export const WORKSPACE_ALIASES: Record<WorkspaceId, string[]> = {
  en: ["English", "Anh", "en"],
  vi: ["Tiếng Việt", "Vietnamese", "vi"],
  ja: ["日本語", "Japanese", "Nihongo", "ja"],
  ko: ["한국어", "Korean", "Hangugeo", "ko"],
  fr: ["Français", "French", "fr"],
  th: ["ไทย", "Thai", "th"],
  id: ["Bahasa Indonesia", "Indonesian", "id"],
  ms: ["Bahasa Melayu", "Malay", "ms"],
  de: ["Deutsch", "German", "de"],
  it: ["Italiano", "Italian", "it"],
  ru: ["Русский", "Russian", "ru"],
  ar: ["العربية", "Arabic", "Arabiya", "ar"],
  es: ["Español", "Spanish", "Castellano", "es"],
  pt: ["Português", "Portuguese", "Brasil", "pt"],
  hi: ["हिन्दी", "हिंदी", "Hindi", "hi"],
  zh: ["中文 – 中文", "Chinese – Chinese", "Monolingual Chinese", "汉语", "中文", "Zhongwen", "zh"],
  da: ["Kinesisk – Dansk", "Chinese – Danish", "Dansk", "Danish", "da"],
  tl: ["Tsino – Tagalog", "Chinese – Tagalog", "Filipino", "Tagalog", "tl", "fil"],
};

export const isWorkspace = (v: unknown): v is WorkspaceId => typeof v === "string" && (WORKSPACES as string[]).includes(v);

/** Parse a gaia_ws cookie value out of a Cookie header (or document.cookie). */
export function workspaceFromCookie(cookie: string | null | undefined): WorkspaceId | null {
  const m = cookie?.match(/(?:^|;\s*)gaia_ws=(vi|en|ja|ko|fr|th|id|ms|de|it|ru|ar|es|pt|hi|zh|da|tl)\b/);
  return m ? (m[1] as WorkspaceId) : null;
}

/** Storage names that only exist if the person used GAIA before workspaces (always Vietnamese). */
const LEGACY_VI_KEYS = [
  "gaia_studio_settings",
  "gaia_studio_folders",
  "gaia_studio_weekly_gardens",
  "gaia_studio_garden_bg",
  "gaia_studio_sync",
  "gaia_studio_celebrated",
  "gaia_studio_goal_celebrated",
];

/**
 * First visit: pick the workspace from the browser languages (vi/ja/ko/fr/th/id/ms/de/it/ru/ar/es/pt/hi/zh/da/tl,
 * anything else en). "in" is the legacy ISO code for Indonesian that some Android browsers still report;
 * "fil" (Filipino) maps to the Tagalog workspace, every zh-* variant to the Chinese one.
 */
export function detectWorkspace(languages: readonly string[] | undefined): WorkspaceId {
  for (const raw of languages ?? []) {
    let l = raw.toLowerCase().split(/[-_]/)[0];
    if (l === "in") l = "id";
    if (l === "fil") l = "tl";
    if (isWorkspace(l)) return l;
  }
  return "en";
}

/**
 * The active workspace in the browser: the saved choice, else the cookie, else (first visit) a
 * Vietnamese learner from before workspaces existed stays in vi, else the browser language.
 * The result is saved, so detection runs once. Server: vi.
 */
export function readWorkspace(): WorkspaceId {
  if (typeof window === "undefined") return "vi";
  let ls: Storage | null = null;
  try {
    ls = window.localStorage;
    const v = ls.getItem(WORKSPACE_KEY);
    if (isWorkspace(v)) return v;
  } catch {
    /* private mode */
  }
  const c = workspaceFromCookie(document.cookie);
  let ws: WorkspaceId;
  if (c) ws = c;
  else if (ls && LEGACY_VI_KEYS.some((k) => ls!.getItem(k) !== null)) ws = "vi";
  else ws = detectWorkspace(navigator.languages?.length ? navigator.languages : [navigator.language]);
  rememberWorkspace(ws);
  return ws;
}

/** Fixed for the life of the page: switching reloads. */
let active: WorkspaceId = readWorkspace();

/** The workspace this page runs in. During server rendering it is whatever the request's cookie said. */
export function activeWorkspace(): WorkspaceId {
  return active;
}

/** Server rendering: adopt the request's workspace (set by the root layout from the cookie). */
export function setRenderWorkspace(ws: WorkspaceId) {
  if (typeof window === "undefined") active = ws;
}

/** Test hook: pretend the page runs in ws. */
export function __setActiveWorkspaceForTest(ws: WorkspaceId) {
  active = ws;
}

/** Workspace-scoped storage name: unchanged in vi, gaia_studio_${ws}_* elsewhere. */
export function scoped(name: string, ws: WorkspaceId = active): string {
  if (ws === "vi") return name;
  return name.startsWith("gaia_studio_") ? `gaia_studio_${ws}_${name.slice("gaia_studio_".length)}` : `${ws}:${name}`;
}

/** Storage shared by every workspace: gaia_studio_x → gaia_studio_shared_x. */
export function shared(name: string): string {
  return name.startsWith("gaia_studio_") ? `gaia_studio_shared_${name.slice("gaia_studio_".length)}` : `shared:${name}`;
}

export function rememberWorkspace(ws: WorkspaceId) {
  try {
    localStorage.setItem(WORKSPACE_KEY, ws);
  } catch {
    /* private mode */
  }
  try {
    document.cookie = `${WORKSPACE_COOKIE}=${ws}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    /* no document */
  }
}

/** Switch workspaces: remember the choice, then reload so every store hydrates from its namespace. */
export function switchWorkspace(ws: WorkspaceId) {
  if (typeof window === "undefined" || ws === active) return;
  rememberWorkspace(ws);
  window.location.reload();
}
