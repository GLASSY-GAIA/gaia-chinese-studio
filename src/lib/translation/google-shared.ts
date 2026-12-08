import { EDITION } from "@/config/appEdition";
import { translateParagraphs } from "../translate/paragraphTranslator";

/**
 * Keyless Google Translate cascade, shared by the server route and the browser fallback.
 *
 *   Mirror 1  translate.googleapis.com/translate_a/single?client=gtx   (JSON, segments in data[0][i][0])
 *   Mirror 2  clients5.google.com/translate_a/t?client=dict-chrome-ex   (JSON, several shapes)
 *   Mirror 3  translate.google.com/m                                    (HTML, <div class="result-container">)
 *
 * Sentences go as numbered paragraph blocks (one request per block) and are split back by their
 * [n] markers; misaligned lines are retried in smaller numbered pieces.
 */

export type Mirror = "gtx" | "clients5" | "mobile";
export type Fetcher = (url: string, signal?: AbortSignal) => Promise<{ ok: boolean; status: number; text(): Promise<string> }>;

/** Each mirror request gives up after this long. */
export const MIRROR_TIMEOUT_MS = 3500;
/** A mirror that has not answered by then gets company: the next one starts in parallel. */
export const HEDGE_MS = 1200;

/** Source language: the app's target language (Google: zh-CN, ja, ko). */
const SL = EDITION.target === "zh" ? "zh-CN" : EDITION.target;
/** Target language: the active workspace's language (vi, en, ja, ko, fr, th, id, ms, de, it or ru). */
export type Tl = "vi" | "en" | "ja" | "ko" | "fr" | "th" | "id" | "ms" | "de" | "it" | "ru" | "ar" | "es" | "pt" | "hi" | "zh" | "da" | "tl";

export function mirrorUrl(m: Mirror, text: string, tl: Tl = "vi", source?: string): string {
  const q = encodeURIComponent(text);
  const sl = source ?? SL;
  // Google names Simplified Chinese "zh-CN" and Tagalog/Filipino "tl".
  tl = (tl === "zh" ? "zh-CN" : tl) as Tl;
  if (m === "gtx") return `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${q}`;
  if (m === "clients5") return `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${sl}&tl=${tl}&q=${q}`;
  return `https://translate.google.com/m?sl=${sl}&tl=${tl}&q=${q}`;
}

export function decodeHtml(s: string): string {
  return s
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

/** gtx: [[["dịch", "原文", …], …], …] → all segments joined. */
export function parseGtx(body: string): string {
  const data = JSON.parse(body) as unknown;
  const segs = Array.isArray(data) && Array.isArray(data[0]) ? (data[0] as unknown[]) : [];
  return segs.map((s) => (Array.isArray(s) && typeof s[0] === "string" ? s[0] : "")).join("");
}

/** clients5 dict-chrome-ex: ["dịch"] | [["dịch","zh-CN"]] | {sentences:[{trans}]} | "dịch". */
export function parseClients5(body: string): string {
  const data = JSON.parse(body) as unknown;
  if (typeof data === "string") return data;
  if (data && typeof data === "object" && !Array.isArray(data)) {
    const sentences = (data as { sentences?: Array<{ trans?: string }> }).sentences ?? [];
    return sentences.map((s) => s.trans ?? "").join("");
  }
  if (Array.isArray(data)) {
    const first = data[0];
    if (typeof first === "string") return first;
    if (Array.isArray(first) && typeof first[0] === "string") return first[0];
  }
  return "";
}

/** translate.google.com/m: the text inside <div class="result-container">…</div>. */
export function parseMobile(body: string): string {
  const m = body.match(/<div[^>]*class="[^"]*result-container[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  return m ? decodeHtml(m[1]) : "";
}

const PARSE: Record<Mirror, (b: string) => string> = { gtx: parseGtx, clients5: parseClients5, mobile: parseMobile };

/**
 * One text through the mirrors, raced (Promise.any) with a stagger: the first mirror starts at
 * once, the next joins after HEDGE_MS or as soon as one fails, and every request is aborted after
 * MIRROR_TIMEOUT_MS. The first non-empty answer wins and the others are cancelled, so one slow or
 * rate-limited mirror never stalls a block, without tripling the traffic of a healthy one.
 */
export async function translateViaMirrors(
  text: string,
  fetcher: Fetcher,
  mirrors: Mirror[] = ["gtx", "clients5", "mobile"],
  tl: Tl = "vi",
  opts: { timeoutMs?: number; hedgeMs?: number; sl?: string } = {},
): Promise<string | null> {
  if (!mirrors.length) return null;
  const timeoutMs = opts.timeoutMs ?? MIRROR_TIMEOUT_MS;
  const hedgeMs = opts.hedgeMs ?? HEDGE_MS;
  const controllers: AbortController[] = [];
  const timers: Array<ReturnType<typeof setTimeout>> = [];
  let next = 0;
  let done = false;
  let launchNext: () => void = () => undefined;
  const attempt = async (m: Mirror): Promise<string> => {
    const ctl = new AbortController();
    controllers.push(ctl);
    timers.push(setTimeout(() => ctl.abort(), timeoutMs));
    try {
      const res = await fetcher(mirrorUrl(m, text, tl, opts.sl), ctl.signal);
      if (!res.ok) throw new Error(`${m} ${res.status}`);
      const out = PARSE[m](await res.text()).trim();
      if (!out) throw new Error(`${m} empty`);
      return out;
    } catch (err) {
      launchNext(); // a failure hands over at once instead of waiting for the stagger
      throw err;
    }
  };
  const all: Promise<string>[] = [];
  let settleWaiters: (() => void) | null = null;
  launchNext = () => {
    if (done || next >= mirrors.length) return;
    all.push(attempt(mirrors[next++]));
    settleWaiters?.();
    if (next < mirrors.length) timers.push(setTimeout(launchNext, hedgeMs));
  };
  launchNext();
  try {
    // Promise.any over a list that may still grow: wait for any success, or for every launched one to fail.
    return await new Promise<string | null>((resolve) => {
      let failed = 0;
      let watched = 0;
      const watch = () => {
        for (; watched < all.length; watched++)
          all[watched].then(resolve, () => {
            failed++;
            if (failed === mirrors.length) resolve(null);
          });
      };
      settleWaiters = watch;
      watch();
    });
  } finally {
    done = true;
    for (const t of timers) clearTimeout(t);
    for (const c of controllers) c.abort();
  }
}

export const BATCH_SIZE = 10;

/**
 * Many sentences, paragraph by paragraph (see lib/translate/paragraphTranslator): blocks of 5–10
 * sentences numbered `[1] …\n[2] …` go to Google as ONE multi-line request, the markers are parsed
 * back, and misaligned lines are retried in 2–3-sentence sub-blocks, then one by one. Each line maps
 * to its own translation or to null — never to a neighbour's.
 */
export async function translateBatchViaMirrors(texts: string[], fetcher: Fetcher, mirrors?: Mirror[], tl: Tl = "vi", paragraphs?: number[]): Promise<Array<string | null>> {
  return translateParagraphs(
    texts.map((text, i) => ({ text, paragraph: paragraphs?.[i] })),
    (block) => translateViaMirrors(block, fetcher, mirrors, tl),
  );
}
