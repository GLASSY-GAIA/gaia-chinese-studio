import { EDITION } from "@/config/appEdition";
import { MONO_WS } from "@/lib/workspace/workspace";
import { TARGET_RE, endsUnspaced, startsUnspaced } from "@/lib/lang/script";
import type { SubtitleCue } from "./subtitles";

/*
 * YouTube helpers shared by the VIDEO studio (client) and /api/youtube/captions (server):
 * URL parsing, caption-track labels and selection, and the json3 caption format → cues.
 * Nothing here touches the network.
 */

const ID = /^[A-Za-z0-9_-]{11}$/;

/** Video id from a watch / youtu.be / shorts / embed / live / music link, or a bare 11-char id. */
export function parseYouTubeUrl(input: string): string | null {
  const s = input.trim();
  if (ID.test(s)) return s;
  let u: URL;
  try {
    u = new URL(/^[a-z]+:\/\//i.test(s) ? s : `https://${s}`);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www|m|music)\./, "");
  let id: string | null = null;
  if (host === "youtu.be") id = u.pathname.split("/")[1] ?? null;
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (u.pathname === "/watch") id = u.searchParams.get("v");
    else {
      const m = u.pathname.match(/^\/(?:shorts|embed|live|v)\/([^/?#]+)/);
      id = m?.[1] ?? null;
    }
  }
  return id && ID.test(id) ? id : null;
}

export const youTubeThumbnail = (id: string, size: "hq" | "mq" = "hq") => `https://i.ytimg.com/vi/${id}/${size}default.jpg`;
export const youTubeWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export interface CaptionTrack {
  /** BCP-47-ish code from YouTube (zh-Hans, zh-TW, vi, …). */
  lang: string;
  /** YouTube's own name for the track. */
  name: string;
  /** "asr" = auto-generated speech recognition. */
  kind: "manual" | "asr";
  /** Label for the picker, in the workspace language. */
  label: string;
  /** Chinese tracks: which script the lines are in (auto = auto-generated, usually Simplified). */
  script?: "simplified" | "traditional" | "auto";
  /** YouTube's vssId (".zh-Hans", "a.zh"…), when known. */
  vssId?: string;
}

export interface CaptionsInfo {
  videoId: string;
  title: string;
  author: string | null;
  durationMs: number | null;
  thumbnail: string;
  tracks: CaptionTrack[];
  /** Chinese tracks, best first (Simplified, manual before auto). */
  chinese: CaptionTrack[];
  /** Best Vietnamese track, if any. */
  vietnamese: CaptionTrack | null;
  english: CaptionTrack | null;
  /** The track used as ready-made translations in the requesting workspace (a track in its language; none → GAIA translates). */
  translationTrack: CaptionTrack | null;
  /** True when the video can be embedded (playableInEmbed). */
  embeddable: boolean;
}

const CHINESE_ORDER = ["zh-hans", "zh-cn", "zh-sg", "zh", "zh-hant", "zh-tw", "zh-hk", "yue"];

export const isChineseLang = (lang: string) => /^(zh|cmn|yue)([-_]|$)/i.test(lang);

const CHINESE_NAME = /中文|汉语|漢語|華語|华语|普通话|普通話|國語|国语|简体|簡體|繁體|繁体|chinese|mandarin|tiếng trung|中国語|중국어|chinois/i;

/** A Chinese track by language code, vssId (.zh / a.zh / .cmn) or display name (中文, 繁體, Chinese…). */
export function isChineseTrack(t: { lang: string; vssId?: string; name?: string }): boolean {
  if (isChineseLang(t.lang)) return true;
  if (t.vssId && /(^|\.)(a\.)?(zh|cmn)([-_.]|$)/i.test(t.vssId)) return true;
  return Boolean(t.name && CHINESE_NAME.test(t.name));
}

const TRAD = /^(zh|cmn|yue)[-_](hant|tw|hk|mo)\b|hant/i;
/** simplified | traditional | auto (auto-generated captions, which YouTube writes in Simplified). */
export function chineseScript(t: { lang: string; kind: "manual" | "asr"; name?: string }): "simplified" | "traditional" | "auto" {
  if (t.kind === "asr") return "auto";
  if (TRAD.test(t.lang) || (t.name && /繁|traditional|phồn thể|繁体字|번체|traditionnel|ตัวเต็ม|tradisional|traditionell|tradizionale|традицион/i.test(t.name))) return "traditional";
  return "simplified";
}

const TRACK_LABELS = {
  vi: { hans: "Tiếng Trung giản thể", hant: "Tiếng Trung phồn thể", hk: "Tiếng Trung phồn thể (Hồng Kông)", yue: "Tiếng Quảng Đông", zh: "Tiếng Trung", vi: "Tiếng Việt", en: "Tiếng Anh", asr: "tự động" },
  en: { hans: "Chinese (Simplified)", hant: "Chinese (Traditional)", hk: "Chinese (Traditional, Hong Kong)", yue: "Cantonese", zh: "Chinese", vi: "Vietnamese", en: "English", asr: "auto-generated" },
  ja: { hans: "中国語（簡体字）", hant: "中国語（繁体字）", hk: "中国語（繁体字・香港）", yue: "広東語", zh: "中国語", vi: "ベトナム語", en: "英語", ja: "日本語", asr: "自動生成" },
  ko: { hans: "중국어(간체)", hant: "중국어(번체)", hk: "중국어(번체, 홍콩)", yue: "광둥어", zh: "중국어", vi: "베트남어", en: "영어", ko: "한국어", asr: "자동 생성" },
  fr: { hans: "chinois (simplifié)", hant: "chinois (traditionnel)", hk: "chinois (traditionnel, Hong Kong)", yue: "cantonais", zh: "chinois", vi: "vietnamien", en: "anglais", fr: "français", asr: "généré automatiquement" },
  th: { hans: "จีน (ตัวย่อ)", hant: "จีน (ตัวเต็ม)", hk: "จีน (ตัวเต็ม ฮ่องกง)", yue: "กวางตุ้ง", zh: "จีน", vi: "เวียดนาม", en: "อังกฤษ", th: "ไทย", asr: "สร้างอัตโนมัติ" },
  id: { hans: "Mandarin (Sederhana)", hant: "Mandarin (Tradisional)", hk: "Mandarin (Tradisional, Hong Kong)", yue: "Kanton", zh: "Mandarin", vi: "Vietnam", en: "Inggris", id: "Indonesia", asr: "dibuat otomatis" },
  ms: { hans: "Cina (Ringkas)", hant: "Cina (Tradisional)", hk: "Cina (Tradisional, Hong Kong)", yue: "Kantonis", zh: "Cina", vi: "Vietnam", en: "Inggeris", ms: "Melayu", asr: "dijana automatik" },
  de: { hans: "Chinesisch (vereinfacht)", hant: "Chinesisch (traditionell)", hk: "Chinesisch (traditionell, Hongkong)", yue: "Kantonesisch", zh: "Chinesisch", vi: "Vietnamesisch", en: "Englisch", de: "Deutsch", asr: "automatisch erstellt" },
  it: { hans: "cinese (semplificato)", hant: "cinese (tradizionale)", hk: "cinese (tradizionale, Hong Kong)", yue: "cantonese", zh: "cinese", vi: "vietnamita", en: "inglese", it: "italiano", asr: "generati automaticamente" },
  ru: { hans: "китайский (упрощённый)", hant: "китайский (традиционный)", hk: "китайский (традиционный, Гонконг)", yue: "кантонский", zh: "китайский", vi: "вьетнамский", en: "английский", ru: "русский", asr: "автоматически" },
  ar: { hans: "الصينية (المبسطة)", hant: "الصينية (التقليدية)", hk: "الصينية (التقليدية، هونغ كونغ)", yue: "الكانتونية", zh: "الصينية", vi: "الفيتنامية", en: "الإنجليزية", ar: "العربية", asr: "مُنشأة تلقائيًا" },
  es: { hans: "chino (simplificado)", hant: "chino (tradicional)", hk: "chino (tradicional, Hong Kong)", yue: "cantonés", zh: "chino", vi: "vietnamita", en: "inglés", es: "español", asr: "generados automáticamente" },
  pt: { hans: "chinês (simplificado)", hant: "chinês (tradicional)", hk: "chinês (tradicional, Hong Kong)", yue: "cantonês", zh: "chinês", vi: "vietnamita", en: "inglês", pt: "português", asr: "gerada automaticamente" },
  hi: { hans: "चीनी (सरलीकृत)", hant: "चीनी (पारंपरिक)", hk: "चीनी (पारंपरिक, हांगकांग)", yue: "कैंटोनीज़", zh: "चीनी", vi: "वियतनामी", en: "अंग्रेज़ी", hi: "हिन्दी", asr: "स्वतः बनाए गए" },
  zh: { hans: "中文（简体）", hant: "中文（繁体）", hk: "中文（繁体，香港）", yue: "粤语", zh: "中文", vi: "越南语", en: "英语", asr: "自动生成" },
  da: { hans: "kinesisk (forenklet)", hant: "kinesisk (traditionelt)", hk: "kinesisk (traditionelt, Hongkong)", yue: "kantonesisk", zh: "kinesisk", vi: "vietnamesisk", en: "engelsk", da: "dansk", asr: "automatisk genereret" },
  tl: { hans: "Tsino (Pinasimple)", hant: "Tsino (Tradisyonal)", hk: "Tsino (Tradisyonal, Hong Kong)", yue: "Cantonese", zh: "Tsino", vi: "Vietnamese", en: "Ingles", tl: "Tagalog", asr: "awtomatikong ginawa" },
} as const;

type Ws = keyof typeof TRACK_LABELS;

export function trackLabelVi(t: Pick<CaptionTrack, "lang" | "kind" | "name">, ws: Ws = "vi"): string {
  const l = t.lang.toLowerCase();
  const n: { [k: string]: string } = TRACK_LABELS[ws];
  const base =
    l === "zh-hans" || l === "zh-cn" || l === "zh-sg"
      ? n.hans
      : l === "zh-hant" || l === "zh-tw"
        ? n.hant
        : l === "zh-hk"
          ? n.hk
          : l === "yue" || l.startsWith("yue")
            ? n.yue
            : l === "zh" || l.startsWith("zh")
              ? n.zh
              : l.startsWith("vi")
                ? n.vi
                : l.startsWith("en") && ws !== "vi"
                  ? n.en
                  : n[l.slice(0, 2)] && l.startsWith(ws)
                    ? n[l.slice(0, 2)]
                    : t.name || t.lang;
  return t.kind === "asr" ? `${base} (${n.asr})` : base;
}

const TO_SIMPLIFIED = { vi: "tự động chuyển sang Giản thể", en: "auto-converted to Simplified", ja: "簡体字に自動変換", ko: "간체로 자동 변환", fr: "converti automatiquement en simplifié", th: "แปลงเป็นตัวย่ออัตโนมัติ", id: "otomatis diubah ke Sederhana", ms: "ditukar automatik ke Ringkas", de: "automatisch in vereinfachte Zeichen umgewandelt", it: "convertito automaticamente in semplificato", ru: "автоматически переведено в упрощённые", ar: "حُوِّلت تلقائيًا إلى المبسطة", es: "convertido automáticamente a simplificado", pt: "convertido automaticamente para simplificado", hi: "स्वतः सरलीकृत में बदला गया", zh: "已自动转换为简体", da: "automatisk konverteret til forenklet", tl: "awtomatikong ginawang pinasimple" } as const;
/** "Traditional Chinese (zh-Hant) · auto-converted to Simplified". */
export function traditionalLabel(base: string, lang: string, ws: Ws = "vi"): string {
  return `${base} (${lang}) · ${TO_SIMPLIFIED[ws]}`;
}

/** A track in this app's target language (Chinese; or Japanese / Korean in those apps). */
export function isTargetTrack(t: { lang: string; vssId?: string; name?: string }): boolean {
  if (EDITION.target === "zh") return isChineseTrack(t);
  const re = new RegExp(`^${EDITION.target}([-_]|$)`, "i");
  return re.test(t.lang) || Boolean(t.vssId && new RegExp(`(^|\\.)(a\\.)?${EDITION.target}([-_.]|$)`, "i").test(t.vssId));
}

/** Chinese tracks, best first: creator Simplified, creator Traditional, then auto-generated; Cantonese last in each group. */
export function sortChinese(tracks: CaptionTrack[]): CaptionTrack[] {
  // Japanese / Korean apps: the target-language tracks, creator captions before auto-generated.
  if (EDITION.target !== "zh") return tracks.filter(isTargetTrack).sort((a, b) => (a.kind === "asr" ? 1 : 0) - (b.kind === "asr" ? 1 : 0));
  const rank = (t: CaptionTrack) => {
    const i = CHINESE_ORDER.indexOf(t.lang.toLowerCase());
    const script = chineseScript(t);
    return (t.kind === "asr" ? 200 : script === "traditional" ? 100 : 0) + (/^yue/i.test(t.lang) ? 60 : 0) + (i < 0 ? 50 : i);
  };
  return tracks.filter(isChineseTrack).sort((a, b) => rank(a) - rank(b));
}

type RawTrack = { baseUrl?: string; languageCode?: string; vssId?: string; name?: { simpleText?: string; runs?: Array<{ text?: string }> }; kind?: string };
export interface PlayerResponse {
  playabilityStatus?: { status?: string; reason?: string; playableInEmbed?: boolean };
  videoDetails?: { videoId?: string; title?: string; author?: string; lengthSeconds?: string; shortDescription?: string };
  captions?: { playerCaptionsTracklistRenderer?: { captionTracks?: RawTrack[] } };
  /** Seek-bar preview sprite sheets (see lib/video/frames.ts). */
  storyboards?: { playerStoryboardSpecRenderer?: { spec?: string } };
}

/** Caption tracks (with their signed base URLs) from an innertube / ytInitialPlayerResponse object. */
export function tracksFromPlayer(p: PlayerResponse, ws: Ws = "vi"): Array<CaptionTrack & { baseUrl: string }> {
  const raw = p.captions?.playerCaptionsTracklistRenderer?.captionTracks ?? [];
  return raw.flatMap((r) => {
    if (!r.baseUrl || !r.languageCode) return [];
    const name = r.name?.simpleText ?? r.name?.runs?.map((x) => x.text ?? "").join("") ?? r.languageCode;
    const kind = r.kind === "asr" || /^a\./.test(r.vssId ?? "") ? ("asr" as const) : ("manual" as const);
    const t = { lang: r.languageCode, name, kind, vssId: r.vssId };
    if (!isChineseTrack(t)) return [{ ...t, label: trackLabelVi(t, ws), baseUrl: r.baseUrl }];
    const script = chineseScript(t);
    // A Chinese track YouTube labels oddly (lang "und", name "中文"): label it as Chinese.
    const label = isChineseLang(t.lang) ? trackLabelVi(t, ws) : trackLabelVi({ ...t, lang: script === "traditional" ? "zh-Hant" : "zh" }, ws);
    return [{ ...t, script, label: script === "traditional" ? traditionalLabel(label, t.lang, ws) : label, baseUrl: r.baseUrl }];
  });
}

export function captionsInfo(videoId: string, p: PlayerResponse, fallbackTitle?: string, ws: Ws = "vi"): CaptionsInfo {
  const tracks = tracksFromPlayer(p, ws).map(({ baseUrl: _u, ...t }) => (void _u, t));
  const byLang = (code: string) => tracks.filter((t) => t.lang.toLowerCase().startsWith(code)).sort((a, b) => (a.kind === "asr" ? 1 : 0) - (b.kind === "asr" ? 1 : 0));
  const vi = byLang("vi");
  const en = byLang("en");
  // Indonesian also appears under the legacy code "in"; Malay tracks fall back to Indonesian ones.
  // Tagalog captions often use "fil"; the Chinese–Chinese workspace needs no translation track (native subtitles only).
  const own = ws === MONO_WS ? [] : ws === "id" ? [...byLang("id"), ...byLang("in"), ...byLang("ms")] : ws === "ms" ? [...byLang("ms"), ...byLang("id")] : ws === "tl" ? [...byLang("tl"), ...byLang("fil")] : byLang(ws);
  const secs = Number(p.videoDetails?.lengthSeconds);
  return {
    videoId,
    title: p.videoDetails?.title || fallbackTitle || (ws === "vi" ? "Video YouTube" : ws === "ja" ? "YouTube動画" : ws === "ko" ? "YouTube 영상" : ws === "fr" ? "Vidéo YouTube" : ws === "th" ? "วิดีโอ YouTube" : ws === "id" || ws === "ms" ? "Video YouTube" : ws === "de" ? "YouTube-Video" : ws === "it" ? "Video YouTube" : ws === "ru" ? "Видео YouTube" : ws === "zh" ? "YouTube 视频" : ws === "da" ? "YouTube-video" : ws === "tl" ? "Bidyo sa YouTube" : "YouTube video"),
    author: p.videoDetails?.author ?? null,
    durationMs: Number.isFinite(secs) && secs > 0 ? secs * 1000 : null,
    thumbnail: youTubeThumbnail(videoId),
    tracks,
    chinese: sortChinese(tracks),
    vietnamese: vi[0] ?? null,
    english: en[0] ?? null,
    translationTrack: own[0] ?? null,
    embeddable: p.playabilityStatus?.playableInEmbed !== false,
  };
}

/** Pull `ytInitialPlayerResponse` out of a watch page. */
export function playerFromWatchHtml(html: string): PlayerResponse | null {
  const at = html.indexOf("ytInitialPlayerResponse");
  if (at < 0) return null;
  const start = html.indexOf("{", at);
  if (start < 0) return null;
  // Walk braces (strings aware) to the end of the object literal.
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = start; i < html.length; i++) {
    const c = html[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "{") depth++;
    else if (c === "}" && --depth === 0) {
      try {
        return JSON.parse(html.slice(start, i + 1)) as PlayerResponse;
      } catch {
        return null;
      }
    }
  }
  return null;
}

interface Json3 {
  events?: Array<{ tStartMs?: number; dDurationMs?: number; aAppend?: number; segs?: Array<{ utf8?: string }> }>;
}

/** YouTube's json3 caption format → cues (auto-caption window appends merged, blank events dropped). */
export function parseJson3(json: Json3): SubtitleCue[] {
  const cues: SubtitleCue[] = [];
  for (const e of json.events ?? []) {
    if (!e.segs || e.tStartMs == null) continue;
    const text = e.segs
      .map((s) => s.utf8 ?? "")
      .join("")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .reduce((acc, l) => (!acc ? l : endsUnspaced(acc) || startsUnspaced(l) ? acc + l : `${acc} ${l}`), "");
    if (!text) continue;
    const startMs = e.tStartMs;
    const endMs = startMs + (e.dDurationMs ?? 2000);
    const prev = cues[cues.length - 1];
    if (e.aAppend && prev) {
      prev.text += text;
      prev.endMs = Math.max(prev.endMs, endMs);
      continue;
    }
    // Rolling auto-captions overlap; clip the previous cue at this one's start.
    if (prev && prev.endMs > startMs) prev.endMs = Math.max(prev.startMs + 200, startMs);
    cues.push({ startMs, endMs, text });
  }
  return cues;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'" };
export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

/** YouTube's classic timedtext XML: `<text start="1.2" dur="2.5">…</text>` (entities may be double-encoded). */
export function parseTimedTextXml(xml: string): SubtitleCue[] {
  const cues: SubtitleCue[] = [];
  for (const m of xml.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const start = Number(/start="([\d.]+)"/.exec(m[1])?.[1]);
    const dur = Number(/dur="([\d.]+)"/.exec(m[1])?.[1] ?? "2");
    const text = decodeEntities(decodeEntities(m[2]))
      .replace(/<[^>]+>/g, "")
      .replace(/\s*\n\s*/g, " ")
      .trim();
    if (!text || !Number.isFinite(start)) continue;
    cues.push({ startMs: Math.round(start * 1000), endMs: Math.round((start + (Number.isFinite(dur) ? dur : 2)) * 1000), text });
  }
  return cues;
}

/** YouTube's srv3 XML: `<p t="startMs" d="durMs">text<s>…</s></p>` (word spans joined). */
export function parseSrv3(xml: string): SubtitleCue[] {
  const cues: SubtitleCue[] = [];
  for (const m of xml.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/g)) {
    const t = Number(/\bt="(\d+)"/.exec(m[1])?.[1]);
    const d = Number(/\bd="(\d+)"/.exec(m[1])?.[1] ?? "2000");
    if (!Number.isFinite(t)) continue;
    const text = decodeEntities(decodeEntities(m[2].replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "")))
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .reduce((acc, l) => (!acc ? l : endsUnspaced(acc) || startsUnspaced(l) ? acc + l : `${acc} ${l}`), "");
    if (!text) continue;
    const prev = cues[cues.length - 1];
    if (prev && prev.endMs > t) prev.endMs = Math.max(prev.startMs + 200, t);
    cues.push({ startMs: t, endMs: t + (Number.isFinite(d) ? d : 2000), text });
  }
  return cues;
}

/** `<transcript_list>`/`<track lang_code="zh-Hans" kind="asr" name="…">` from the legacy timedtext list endpoint. */
export function parseTimedTextList(xml: string): Array<{ lang: string; kind: "manual" | "asr"; name: string }> {
  const out: Array<{ lang: string; kind: "manual" | "asr"; name: string }> = [];
  for (const m of xml.matchAll(/<track\b([^>]*)\/?>/g)) {
    const lang = /lang_code="([^"]+)"/.exec(m[1])?.[1];
    if (!lang) continue;
    out.push({ lang, kind: /kind="asr"/.test(m[1]) ? "asr" : "manual", name: decodeEntities(/\bname="([^"]*)"/.exec(m[1])?.[1] ?? "") });
  }
  return out;
}

const SENTENCE_END = /[。！？!?…；;」』”.)]$/;
const han = (s: string) => [...s].filter((c) => TARGET_RE.test(c)).length;

/**
 * Join caption fragments into natural lines: a cue that doesn't end a sentence is merged with the
 * next one when they are close in time (< 450 ms apart) and the result stays short (≤ 28 Han
 * characters, ≤ 9 s). Lines that already end with 。！？ are left alone.
 */
/**
 * Source line breaks kept exactly: entities decoded, text trimmed, blank cues dropped — nothing joined.
 * Every caption pipeline uses this, so a video's lines match its SRT / CC one-to-one.
 */
export function tidyCues(cues: SubtitleCue[]): SubtitleCue[] {
  const out: SubtitleCue[] = [];
  for (const c of cues) {
    const text = decodeEntities(c.text).trim();
    if (text) out.push({ ...c, text });
  }
  return out;
}

/** Opt-in only (no caption pipeline calls it): lines must match the source captions one-to-one. */
export function mergeFragments(cues: SubtitleCue[]): SubtitleCue[] {
  const out: SubtitleCue[] = [];
  for (const c of cues) {
    const text = decodeEntities(c.text).trim();
    if (!text) continue;
    const prev = out[out.length - 1];
    if (
      prev &&
      !SENTENCE_END.test(prev.text) &&
      c.startMs - prev.endMs < 450 &&
      han(prev.text) + han(text) <= 28 &&
      c.endMs - prev.startMs <= 9000
    ) {
      const cjk = endsUnspaced(prev.text) || startsUnspaced(text) || /[，、]$/.test(prev.text);
      prev.text = cjk ? prev.text + text : `${prev.text} ${text}`;
      prev.endMs = Math.max(prev.endMs, c.endMs);
      continue;
    }
    out.push({ ...c, text });
  }
  return out;
}
