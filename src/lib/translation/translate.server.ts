import "server-only";
import { MONO_WS } from "@/lib/workspace/workspace";
import { normalizeVi } from "@/lib/dictionary/gloss";
import { MockLLMProvider } from "@/lib/providers/llm/mock";
import type { TranslateRequest, TranslateResponse } from "@/lib/providers/llm/types";
import { getLLMProvider } from "@/lib/providers/registry.server";
import { NO_PARAPHRASE } from "../nlp/text";
import { translateParagraphs } from "../translate/paragraphTranslator";
import { googleTranslateMany } from "./google.server";

/** A block Claude has not answered by then goes to Google, so the page never waits long. */
const LLM_TIMEOUT_MS = 10_000;

/** Status-only error text (never echoes keys or request bodies). */
export function describeError(err: unknown): string {
  const e = err as { status?: number; name?: string; message?: string; error?: { error?: { type?: string; message?: string } } };
  const type = e?.error?.error?.type;
  const msg = e?.error?.error?.message ?? (e?.name === "TimeoutError" ? e.message : undefined);
  return [e?.status, e?.name, type, msg?.slice(0, 160)].filter(Boolean).join(" · ") || "unknown error";
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => {
      const e = new Error(`timed out after ${ms} ms`);
      e.name = "TimeoutError";
      reject(e);
    }, ms);
    p.then(
      (v) => (clearTimeout(t), resolve(v)),
      (e) => (clearTimeout(t), reject(e)),
    );
  });
}

/**
 * Sentence translation with an automatic fallback chain:
 *   1. Claude (natural, context-aware Vietnamese) when ANTHROPIC_API_KEY is set: paragraph mode,
 *      numbered blocks of 5–10 sentences translated as one passage (lib/translate/paragraphTranslator)
 *   2. Google Translate (server-side gtx endpoint) when Claude is missing, times out or errors,
 *      and for any line Claude left empty
 *   3. the word-gloss mock (the client keeps those sentences "untranslated" and says why)
 * `reason` tells the UI why Claude did not do the work ("no_api_key" | "llm_error").
 */
export async function translateSentences(req: TranslateRequest): Promise<TranslateResponse> {
  const p = getLLMProvider();
  const tl = req.targetLang ?? "vi";
  // Vietnamese look-alike letters only need fixing in Vietnamese output.
  const tidy = (s: string) => (tl === "vi" ? normalizeVi(s) : s);
  let reason: string | undefined;
  let detail: string | undefined;
  const got = new Map<string, string>();

  // zh (monolingual immersion): never machine-translate Chinese into Chinese. Claude writes a short
  // plain-Chinese paraphrase for hard sentences only; everything else is marked "nothing to add".
  if (tl === MONO_WS) {
    if (p.id === "mock") return { translations: req.items.map((i) => ({ id: i.id, vi: NO_PARAPHRASE })), provider: "none", reason: "no_api_key" };
    try {
      const out = await withTimeout(p.translate({ items: req.items, context: req.context, targetLang: MONO_WS }), LLM_TIMEOUT_MS * 2);
      const by = new Map(out.translations.map((t) => [t.id, t.vi?.trim() ?? ""]));
      return {
        translations: req.items.map((i) => {
          const v = by.get(i.id) ?? "";
          return { id: i.id, vi: v && v !== i.text.trim() ? v : NO_PARAPHRASE };
        }),
        provider: out.provider,
      };
    } catch (err) {
      console.error("[translate] zh paraphrase failed", err);
      return { translations: [], provider: "mock", reason: "llm_error", detail: describeError(err) };
    }
  }

  if (p.id === "mock") reason = "no_api_key";
  else {
    try {
      if (p.translateBlock && req.items.length > 1) {
        // Paragraph mode: whole numbered blocks, so lines read as one passage; [n] markers keep alignment.
        let failures = 0;
        const block = p.translateBlock.bind(p);
        const lines = await translateParagraphs(
          req.items.map((i) => ({ text: i.text, paragraph: i.paragraph })),
          async (b, count) => {
            if (failures >= 2) return null; // the LLM is down: leave the rest to Google
            try {
              return await withTimeout(block({ block: b, count, targetLang: tl, context: req.context }), LLM_TIMEOUT_MS);
            } catch (err) {
              if (++failures === 1) {
                console.error("[translate] claude block failed", err);
                detail = describeError(err);
              }
              return null;
            }
          },
        );
        req.items.forEach((i, k) => lines[k]?.trim() && got.set(i.id, tidy(lines[k]!.trim())));
        if (got.size === req.items.length) return { translations: req.items.map((i) => ({ id: i.id, vi: got.get(i.id)! })), provider: p.id };
        if (failures) reason = "llm_error";
      } else {
        const out = await withTimeout(p.translate({ items: req.items, context: req.context, targetLang: tl }), LLM_TIMEOUT_MS);
        for (const t of out.translations) if (t.vi?.trim()) got.set(t.id, tidy(t.vi.trim()));
        if (got.size === req.items.length) return { translations: req.items.map((i) => ({ id: i.id, vi: got.get(i.id)! })), provider: out.provider };
      }
    } catch (err) {
      console.error("[translate] claude failed, falling back to Google", err);
      reason = "llm_error";
      detail = describeError(err);
    }
  }

  const fromClaude = got.size;
  const missing = req.items.filter((i) => !got.has(i.id));
  const google = await googleTranslateMany(missing.map((i) => i.text), tl, missing.map((i) => i.paragraph ?? 0));
  missing.forEach((i, k) => {
    const vi = google[k];
    if (vi) got.set(i.id, tidy(vi));
  });

  if (got.size === 0) {
    const mock = await new MockLLMProvider().translate(req);
    return { ...mock, reason: reason ?? "llm_error", detail: detail ?? "google translate unavailable" };
  }
  const usedGoogle = got.size > fromClaude;
  return {
    translations: req.items.filter((i) => got.has(i.id)).map((i) => ({ id: i.id, vi: got.get(i.id)! })),
    provider: !usedGoogle ? p.id : fromClaude ? "claude+google" : "google",
    reason,
    detail,
  };
}
