import { EDITION } from "@/config/appEdition";
import type { SubtitleCue } from "./subtitles";
import { mergeFragments, tidyCues } from "./youtube";

/*
 * Bilibili helpers shared by the VIDEO studio (client) and /api/video/captions (server):
 * BV/av ids, the view + player API shapes → info and subtitle tracks, the subtitle JSON format →
 * cues, the embed URL, and WBI request signing (with a small MD5, since Workers' WebCrypto has
 * none). Nothing here touches the network.
 */

const BV = /^BV1[0-9A-Za-z]{9}$/;

export type BilibiliRef = { bvid: string | null; aid: number | null; page: number };

/** BV… / av… id (+ ?p=N page) from a bilibili.com link or a bare id. b23.tv short links need a server redirect: see isB23. */
export function parseBilibiliUrl(input: string): BilibiliRef | null {
  const s = input.trim();
  const bare = s.match(/^(BV1[0-9A-Za-z]{9})$/) ?? null;
  if (bare) return { bvid: bare[1], aid: null, page: 1 };
  const av = s.match(/^av(\d{1,12})$/i);
  if (av) return { bvid: null, aid: Number(av[1]), page: 1 };
  let u: URL;
  try {
    u = new URL(/^[a-z]+:\/\//i.test(s) ? s : `https://${s}`);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www|m)\./, "");
  if (host !== "bilibili.com" && host !== "player.bilibili.com") return null;
  const p = Math.max(1, Math.floor(Number(u.searchParams.get("p") ?? u.searchParams.get("page") ?? 1)) || 1);
  if (host === "player.bilibili.com") {
    const bvid = u.searchParams.get("bvid");
    const aid = Number(u.searchParams.get("aid"));
    if (bvid && BV.test(bvid)) return { bvid, aid: null, page: p };
    return Number.isFinite(aid) && aid > 0 ? { bvid: null, aid, page: p } : null;
  }
  const m = u.pathname.match(/\/video\/(BV1[0-9A-Za-z]{9}|av\d{1,12})/i);
  if (!m) return null;
  return /^av/i.test(m[1]) ? { bvid: null, aid: Number(m[1].slice(2)), page: p } : { bvid: m[1], aid: null, page: p };
}

/** b23.tv / bili2233.cn short link (resolved by the server through its redirect). */
export function isB23(input: string): boolean {
  try {
    const s = input.trim();
    const u = new URL(/^[a-z]+:\/\//i.test(s) ? s : `https://${s}`);
    return /^(b23\.tv|bili2233\.cn|bili22\.cn|bili33\.cn|bili23\.cn)$/.test(u.hostname.replace(/^www\./, "")) && u.pathname.length > 1;
  } catch {
    return false;
  }
}

export type VideoLink = { kind: "youtube"; id: string } | ({ kind: "bilibili" } & BilibiliRef) | { kind: "b23"; url: string };

/** One parser for the VIDEO link box: YouTube, bilibili.com (BV/av, ?p=) or a b23.tv short link. */
export function parseVideoLink(input: string, parseYouTube: (s: string) => string | null): VideoLink | null {
  const s = input.trim();
  if (!s) return null;
  const b = parseBilibiliUrl(s);
  if (b) return { kind: "bilibili", ...b };
  if (isB23(s)) return { kind: "b23", url: /^[a-z]+:\/\//i.test(s) ? s : `https://${s}` };
  const y = parseYouTube(s);
  return y ? { kind: "youtube", id: y } : null;
}

/** Protocol-relative / http Bilibili asset URL → https. */
export const httpsUrl = (u: string) => (u.startsWith("//") ? `https:${u}` : u.replace(/^http:\/\//, "https://"));

/** Only Bilibili's own hosts are ever fetched by the server (subtitle files, redirects). */
export function isBilibiliHost(u: string): boolean {
  try {
    const h = new URL(httpsUrl(u)).hostname;
    return /(^|\.)(hdslb\.com|bilibili\.com|biliapi\.net|bilivideo\.com)$/.test(h);
  } catch {
    return false;
  }
}

export interface BilibiliPage {
  cid: number;
  page: number;
  part: string;
  duration: number;
}
export interface BilibiliView {
  code: number;
  message?: string;
  data?: {
    bvid: string;
    aid: number;
    title: string;
    pic: string;
    duration: number;
    cid: number;
    owner?: { name?: string };
    pages?: BilibiliPage[];
    rights?: { no_reprint?: number };
    subtitle?: { list?: RawBiliSubtitle[] };
  };
}
export interface RawBiliSubtitle {
  id?: number | string;
  id_str?: string;
  lan: string;
  lan_doc?: string;
  subtitle_url?: string;
  ai_type?: number;
  ai_status?: number;
  type?: number;
}
export interface BilibiliPlayer {
  code: number;
  message?: string;
  data?: { subtitle?: { subtitles?: RawBiliSubtitle[] }; need_login_subtitle?: boolean };
}

export interface BilibiliTrack {
  /** Bilibili's code: zh-CN, zh-Hans, ai-zh, en-US, ai-en, ja, ko, vi, fr … */
  lan: string;
  /** Normalized language: zh, en, ja, ko, vi, fr … */
  lang: string;
  kind: "manual" | "asr";
  label: string;
  /** Absolute https URL of the subtitle JSON (empty when Bilibili hides it without a login). */
  url: string;
}

/** ai-zh → zh, zh-CN/zh-Hans/zh-Hant → zh, en-US → en … */
export function normLan(lan: string): string {
  const l = lan.toLowerCase().replace(/^ai-/, "");
  return l.startsWith("zh") || l === "cmn" ? "zh" : l.split("-")[0];
}

const LANG_NAMES: Record<string, Record<string, string>> = {
  vi: { zh: "Tiếng Trung", en: "Tiếng Anh", vi: "Tiếng Việt", ja: "Tiếng Nhật", ko: "Tiếng Hàn", fr: "Tiếng Pháp", asr: "AI", cc: "phụ đề của tác giả" },
  en: { zh: "Chinese", en: "English", vi: "Vietnamese", ja: "Japanese", ko: "Korean", fr: "French", asr: "AI", cc: "creator CC" },
  ja: { zh: "中国語", en: "英語", vi: "ベトナム語", ja: "日本語", ko: "韓国語", fr: "フランス語", asr: "AI", cc: "投稿者の字幕" },
  ko: { zh: "중국어", en: "영어", vi: "베트남어", ja: "일본어", ko: "한국어", fr: "프랑스어", asr: "AI", cc: "업로더 자막" },
  fr: { zh: "chinois", en: "anglais", vi: "vietnamien", ja: "japonais", ko: "coréen", fr: "français", asr: "IA", cc: "sous-titres du créateur" },
  th: { zh: "จีน", en: "อังกฤษ", vi: "เวียดนาม", ja: "ญี่ปุ่น", ko: "เกาหลี", fr: "ฝรั่งเศส", th: "ไทย", id: "อินโดนีเซีย", ms: "มลายู", asr: "AI", cc: "คำบรรยายของผู้สร้าง" },
  id: { zh: "Mandarin", en: "Inggris", vi: "Vietnam", ja: "Jepang", ko: "Korea", fr: "Prancis", th: "Thai", id: "Indonesia", ms: "Melayu", asr: "AI", cc: "subtitel kreator" },
  ms: { zh: "Cina", en: "Inggeris", vi: "Vietnam", ja: "Jepun", ko: "Korea", fr: "Perancis", th: "Thai", id: "Indonesia", ms: "Melayu", asr: "AI", cc: "sari kata pencipta" },
  de: { zh: "Chinesisch", en: "Englisch", vi: "Vietnamesisch", ja: "Japanisch", ko: "Koreanisch", fr: "Französisch", de: "Deutsch", it: "Italienisch", ru: "Russisch", asr: "KI", cc: "Untertitel des Erstellers" },
  it: { zh: "cinese", en: "inglese", vi: "vietnamita", ja: "giapponese", ko: "coreano", fr: "francese", de: "tedesco", it: "italiano", ru: "russo", asr: "IA", cc: "sottotitoli dell'autore" },
  ru: { zh: "китайский", en: "английский", vi: "вьетнамский", ja: "японский", ko: "корейский", fr: "французский", de: "немецкий", it: "итальянский", ru: "русский", asr: "ИИ", cc: "субтитры автора" },
  ar: { zh: "الصينية", en: "الإنجليزية", vi: "الفيتنامية", ja: "اليابانية", ko: "الكورية", fr: "الفرنسية", de: "الألمانية", it: "الإيطالية", ru: "الروسية", ar: "العربية", es: "الإسبانية", pt: "البرتغالية", hi: "الهندية", asr: "ذكاء اصطناعي", cc: "ترجمة صانع المحتوى" },
  es: { zh: "chino", en: "inglés", vi: "vietnamita", ja: "japonés", ko: "coreano", fr: "francés", de: "alemán", it: "italiano", ru: "ruso", ar: "árabe", es: "español", pt: "portugués", hi: "hindi", asr: "IA", cc: "subtítulos del autor" },
  pt: { zh: "chinês", en: "inglês", vi: "vietnamita", ja: "japonês", ko: "coreano", fr: "francês", de: "alemão", it: "italiano", ru: "russo", ar: "árabe", es: "espanhol", pt: "português", hi: "híndi", asr: "IA", cc: "legendas do criador" },
  hi: { zh: "चीनी", en: "अंग्रेज़ी", vi: "वियतनामी", ja: "जापानी", ko: "कोरियाई", fr: "फ़्रेंच", de: "जर्मन", it: "इतालवी", ru: "रूसी", ar: "अरबी", es: "स्पेनिश", pt: "पुर्तगाली", hi: "हिन्दी", asr: "AI", cc: "निर्माता के सबटाइटल" },
  zh: { zh: "中文", en: "英语", vi: "越南语", ja: "日语", ko: "韩语", fr: "法语", de: "德语", it: "意大利语", ru: "俄语", ar: "阿拉伯语", es: "西班牙语", pt: "葡萄牙语", hi: "印地语", da: "丹麦语", tl: "他加禄语", asr: "AI", cc: "UP主字幕" },
  da: { zh: "kinesisk", en: "engelsk", vi: "vietnamesisk", ja: "japansk", ko: "koreansk", fr: "fransk", de: "tysk", it: "italiensk", ru: "russisk", es: "spansk", pt: "portugisisk", da: "dansk", asr: "AI", cc: "skaberens undertekster" },
  tl: { zh: "Tsino", en: "Ingles", vi: "Vietnamese", ja: "Hapon", ko: "Koreano", fr: "Pranses", de: "Aleman", es: "Espanyol", tl: "Tagalog", asr: "AI", cc: "subtitle ng creator" },
};

export function bilibiliTrackLabel(lan: string, kind: "manual" | "asr", ws: string, lanDoc?: string): string {
  const n = LANG_NAMES[ws] ?? LANG_NAMES.en;
  const lang = normLan(lan);
  const base = n[lang] ?? lanDoc ?? lan;
  const trad = /hant|tw|hk/i.test(lan)
    ? ws === "vi"
      ? " phồn thể → tự động chuyển sang Giản thể"
      : ws === "ja"
        ? "（繁体字 → 簡体字に自動変換）"
        : ws === "ko"
          ? "(번체 → 간체로 자동 변환)"
          : ws === "fr"
            ? " (traditionnel → converti en simplifié)"
            : ws === "th"
              ? " (ตัวเต็ม → แปลงเป็นตัวย่ออัตโนมัติ)"
              : ws === "id"
                ? " (Tradisional → otomatis diubah ke Sederhana)"
                : ws === "ms"
                  ? " (Tradisional → ditukar automatik ke Ringkas)"
                  : ws === "de"
                    ? " (traditionell → automatisch in vereinfachte Zeichen umgewandelt)"
                    : ws === "it"
                      ? " (tradizionale → convertito automaticamente in semplificato)"
                      : ws === "ru"
                        ? " (традиционные → автоматически в упрощённые)"
                        : ws === "zh"
                          ? "（繁体 → 已自动转换为简体）"
                          : ws === "da"
                            ? " (traditionelt → automatisk konverteret til forenklet)"
                            : ws === "tl"
                              ? " (Tradisyonal → awtomatikong ginawang pinasimple)"
                              : " (Traditional → auto-converted to Simplified)"
    : "";
  return `${base}${trad} · ${kind === "asr" ? n.asr : n.cc}`;
}

/** Raw subtitle entries (view or player API) → tracks, de-duplicated by code; AI tracks marked "asr". */
export function bilibiliTracks(raw: RawBiliSubtitle[] | undefined, ws: string): BilibiliTrack[] {
  const seen = new Set<string>();
  const out: BilibiliTrack[] = [];
  for (const r of raw ?? []) {
    if (!r?.lan || seen.has(r.lan)) continue;
    seen.add(r.lan);
    const kind = r.lan.startsWith("ai-") || r.type === 1 || (r.ai_type ?? 0) > 0 ? "asr" : "manual";
    out.push({ lan: r.lan, lang: normLan(r.lan), kind, label: bilibiliTrackLabel(r.lan, kind, ws, r.lan_doc), url: r.subtitle_url ? httpsUrl(r.subtitle_url) : "" });
  }
  return out;
}

/** Chinese tracks, best first: creator CC (Simplified before Traditional) before AI. */
export function sortBilibiliChinese(tracks: BilibiliTrack[]): BilibiliTrack[] {
  const rank = (t: BilibiliTrack) => (t.kind === "asr" ? 10 : 0) + (/hant|tw|hk/i.test(t.lan) ? 1 : 0);
  return tracks.filter((t) => t.lang === EDITION.target).sort((a, b) => rank(a) - rank(b));
}

/** Tracks in the workspace language, creator CC first. */
export function bilibiliOwnTracks(tracks: BilibiliTrack[], ws: string): BilibiliTrack[] {
  return tracks.filter((t) => t.lang === ws).sort((a, b) => (a.kind === "asr" ? 1 : 0) - (b.kind === "asr" ? 1 : 0));
}

interface BiliSubtitleJson {
  body?: Array<{ from?: number; to?: number; content?: string }>;
}
/** Bilibili subtitle JSON `{ body: [{ from, to, content }] }` (seconds) → ms cues, one cue per source line (merging is opt-in). */
export function parseBilibiliSubtitle(json: BiliSubtitleJson, merge = false): SubtitleCue[] {
  const cues: SubtitleCue[] = [];
  for (const b of json.body ?? []) {
    const text = (b.content ?? "").replace(/\s*\n\s*/g, " ").trim();
    if (!text || typeof b.from !== "number") continue;
    const startMs = Math.round(b.from * 1000);
    const endMs = Math.max(startMs + 200, Math.round((typeof b.to === "number" ? b.to : b.from + 2) * 1000));
    cues.push({ startMs, endMs, text });
  }
  cues.sort((a, b) => a.startMs - b.startMs);
  return merge ? mergeFragments(cues) : tidyCues(cues);
}

export interface BilibiliInfo {
  source: "bilibili";
  bvid: string;
  aid: number;
  cid: number;
  page: number;
  /** Video title (with the part name for multi-part videos). */
  title: string;
  author: string | null;
  durationMs: number | null;
  thumbnail: string;
  pages: number;
  tracks: BilibiliTrack[];
  chinese: BilibiliTrack[];
  /** Tracks in the workspace language (creator CC first). */
  own: BilibiliTrack[];
  /** True when Bilibili listed subtitles but hid their files (AI subtitles usually need a login). */
  needLogin: boolean;
}

/** View API (+ optional player API subtitles) → info for page `page`. */
export function bilibiliInfo(view: NonNullable<BilibiliView["data"]>, page: number, playerSubs: RawBiliSubtitle[] | null, ws: string): BilibiliInfo {
  const pages = view.pages ?? [];
  const pg = pages.find((p) => p.page === page) ?? pages[0] ?? { cid: view.cid, page: 1, part: "", duration: view.duration };
  const raw = playerSubs?.length ? playerSubs : (view.subtitle?.list ?? []);
  const tracks = bilibiliTracks(raw, ws);
  const title = pages.length > 1 && pg.part && pg.part !== view.title ? `${view.title} · P${pg.page} ${pg.part}` : view.title;
  return {
    source: "bilibili",
    bvid: view.bvid,
    aid: view.aid,
    cid: pg.cid,
    page: pg.page,
    title,
    author: view.owner?.name ?? null,
    durationMs: (pg.duration || view.duration) > 0 ? (pg.duration || view.duration) * 1000 : null,
    thumbnail: httpsUrl(view.pic || ""),
    pages: Math.max(1, pages.length),
    tracks,
    chinese: sortBilibiliChinese(tracks),
    own: bilibiliOwnTracks(tracks, ws),
    needLogin: raw.length > 0 && tracks.every((t) => !t.url),
  };
}

/** Bilibili's official embed player. `t` (seconds) starts playback there; danmaku off. */
export function bilibiliEmbedUrl(r: { bvid: string; cid?: number | null; page?: number | null }, opts: { t?: number; autoplay?: boolean } = {}): string {
  const q = new URLSearchParams({ bvid: r.bvid, page: String(r.page ?? 1), high_quality: "1", danmaku: "0", autoplay: opts.autoplay ? "1" : "0" });
  if (r.cid) q.set("cid", String(r.cid));
  if (opts.t && opts.t > 0) q.set("t", String(Math.floor(opts.t)));
  return `https://player.bilibili.com/player.html?${q.toString()}`;
}
export const bilibiliWatchUrl = (bvid: string, page = 1) => `https://www.bilibili.com/video/${bvid}${page > 1 ? `?p=${page}` : ""}`;

/** Stored in ContentItem.mediaUrl for cloud rows ("bilibili:BV…:cid:page|cover"), so no schema change is needed. */
export function encodeBilibiliMedia(r: { bvid: string; cid: number | null; page: number | null; cover?: string | null }): string {
  return `bilibili:${r.bvid}:${r.cid ?? 0}:${r.page ?? 1}${r.cover ? `|${r.cover}` : ""}`;
}
export function decodeBilibiliMedia(s: string | null | undefined): { bvid: string; cid: number | null; page: number; cover: string | null } | null {
  const m = s?.match(/^bilibili:(BV1[0-9A-Za-z]{9}):(\d+):(\d+)(?:\|(.+))?$/);
  return m ? { bvid: m[1], cid: Number(m[2]) || null, page: Number(m[3]) || 1, cover: m[4] ?? null } : null;
}

/* ---------- WBI signing (x/player/wbi/v2) ---------- */

const MIXIN = [46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13, 37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11, 36, 20, 34, 44, 52];

/** img_key + sub_key (file names from nav → wbi_img) → the 32-char mixin key. */
export function wbiMixinKey(imgKey: string, subKey: string): string {
  const raw = imgKey + subKey;
  return MIXIN.map((i) => raw[i] ?? "")
    .join("")
    .slice(0, 32);
}
export const wbiKeyFromUrl = (u: string) => u.slice(u.lastIndexOf("/") + 1).split(".")[0];

/** Signed query string: params + wts, sorted, "!'()*" stripped from values, w_rid = md5(query + mixinKey). */
export function wbiSign(params: Record<string, string | number>, mixinKey: string, now = Date.now()): string {
  const all: Record<string, string> = { ...Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)])), wts: String(Math.round(now / 1000)) };
  const query = Object.keys(all)
    .sort()
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(all[k].replace(/[!'()*]/g, ""))}`)
    .join("&");
  return `${query}&w_rid=${md5(query + mixinKey)}`;
}

/** MD5 (RFC 1321) of a UTF-8 string, lowercase hex. */
export function md5(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const n = (((bytes.length + 8) >> 6) + 1) * 16;
  const w = new Array<number>(n).fill(0);
  for (let i = 0; i < bytes.length; i++) w[i >> 2] |= bytes[i] << ((i % 4) * 8);
  w[bytes.length >> 2] |= 0x80 << ((bytes.length % 4) * 8);
  w[n - 2] = (bytes.length * 8) >>> 0;
  w[n - 1] = Math.floor((bytes.length * 8) / 0x100000000);
  const S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0);
  let a0 = 0x67452301,
    b0 = 0xefcdab89,
    c0 = 0x98badcfe,
    d0 = 0x10325476;
  for (let o = 0; o < n; o += 16) {
    let a = a0,
      b = b0,
      c = c0,
      d = d0;
    for (let i = 0; i < 64; i++) {
      let f: number, g: number;
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) % 16;
      }
      const s = S[(i >> 4) * 4 + (i % 4)];
      const t = (a + f + K[i] + w[o + g]) | 0;
      a = d;
      d = c;
      c = b;
      b = (b + ((t << s) | (t >>> (32 - s)))) | 0;
    }
    a0 = (a0 + a) | 0;
    b0 = (b0 + b) | 0;
    c0 = (c0 + c) | 0;
    d0 = (d0 + d) | 0;
  }
  return [a0, b0, c0, d0].map((x) => Array.from({ length: 4 }, (_, i) => ((x >>> (i * 8)) & 0xff).toString(16).padStart(2, "0")).join("")).join("");
}
