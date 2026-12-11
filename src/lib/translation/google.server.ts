import "server-only";
import { MIRROR_TIMEOUT_MS, translateBatchViaMirrors, translateViaMirrors, type Fetcher, type Tl } from "./google-shared";

/**
 * Zero-config fallback translator, called from the server (no browser CORS, nothing exposed to the
 * client): Google Translate through three keyless mirrors (see ./google-shared). Used whenever
 * Claude is not configured, times out or errors, so sentence translations always arrive.
 */
const HEADERS = {
  "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  "accept-language": "vi-VN,vi;q=0.9,en;q=0.8",
  accept: "application/json, text/html;q=0.9, */*;q=0.8",
};

const serverFetch: Fetcher = (url, signal) => fetch(url, { signal: signal ?? AbortSignal.timeout(MIRROR_TIMEOUT_MS), headers: HEADERS, cache: "no-store" });

export async function googleTranslateOne(text: string, tl: Tl = "vi"): Promise<string> {
  const out = await translateViaMirrors(text, serverFetch, undefined, tl);
  if (!out) throw new Error("google unavailable");
  return out;
}

/** Translates many sentences (batched, line-verified, per-sentence retry). Failed lines come back as null. */
export async function googleTranslateMany(texts: string[], tl: Tl = "vi", paragraphs?: number[]): Promise<Array<string | null>> {
  const out = await translateBatchViaMirrors(texts, serverFetch, undefined, tl, paragraphs);
  if (texts.length && out.every((x) => x === null)) console.warn("[translate] all Google mirrors failed");
  return out;
}
