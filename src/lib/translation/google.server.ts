import "server-only";

/**
 * Zero-config fallback translator: Google Translate's public "gtx" endpoint, called from the server
 * (no browser CORS, nothing exposed to the client). Used whenever Claude is not configured, times out
 * or errors, so sentence translations always arrive.
 */
const ENDPOINT = "https://translate.googleapis.com/translate_a/single";
const TIMEOUT_MS = 8000;

export async function googleTranslateOne(text: string, from = "zh-CN", to = "vi"): Promise<string> {
  const url = `${ENDPOINT}?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: { "user-agent": "Mozilla/5.0" }, cache: "no-store" });
  if (!res.ok) throw new Error(`google ${res.status}`);
  const data = (await res.json()) as unknown;
  // Shape: [[["dịch", "原文", …], …], …]
  const segs = Array.isArray(data) && Array.isArray(data[0]) ? (data[0] as unknown[]) : [];
  const out = segs.map((s) => (Array.isArray(s) && typeof s[0] === "string" ? s[0] : "")).join("");
  if (!out.trim()) throw new Error("google empty");
  return out.trim();
}

/** Translates many sentences with a small concurrency cap. Failed lines come back as null. */
export async function googleTranslateMany(texts: string[], concurrency = 5): Promise<Array<string | null>> {
  const out: Array<string | null> = texts.map(() => null);
  let next = 0;
  const worker = async () => {
    while (next < texts.length) {
      const i = next++;
      try {
        out[i] = await googleTranslateOne(texts[i]);
      } catch (err) {
        if (i === 0 || out.every((x) => x === null)) console.warn("[translate] google failed", err instanceof Error ? err.message : err);
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, texts.length) }, worker));
  return out;
}
