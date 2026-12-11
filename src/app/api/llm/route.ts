import { z } from "zod";
import { describeError, translateSentences } from "@/lib/translation/translate.server";
import { getLLMProvider, llmConfig, withLLMFallback } from "@/lib/providers/registry.server";

const tokenHint = z.object({ text: z.string(), pinyin: z.string(), gloss: z.string().optional() });

const body = z.discriminatedUnion("op", [
  z.object({
    op: z.literal("translate"),
    context: z.string().max(500).optional(),
    targetLang: z.enum(["vi", "en", "ja", "ko", "fr", "th", "id", "ms", "de", "it", "ru", "ar", "es", "pt", "hi", "zh", "da", "tl"]).optional(),
    items: z.array(z.object({ id: z.string(), text: z.string().max(2000), paragraph: z.number().int().min(0).optional(), tokens: z.array(tokenHint) })).max(40),
  }),
  z.object({
    op: z.literal("disambiguate"),
    items: z
      .array(
        z.object({
          id: z.string(),
          sentence: z.string().max(2000),
          token: z.string(),
          contextualReading: z.string(),
          candidates: z.array(z.object({ reading: z.string(), gloss: z.string() })),
        }),
      )
      .max(100),
  }),
  z.object({ op: z.literal("grammar"), sentence: z.string().max(2000), tokens: z.array(tokenHint), targetLang: z.enum(["vi", "en", "ja", "ko", "fr", "th", "id", "ms", "de", "it", "ru", "ar", "es", "pt", "hi", "zh", "da", "tl"]).optional() }),
]);

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  const b = parsed.data;
  try {
    switch (b.op) {
      case "translate":
        return Response.json(await translateSentences({ items: b.items, context: b.context, targetLang: b.targetLang }));
      case "disambiguate":
        return Response.json(await withLLMFallback((p) => p.disambiguate({ items: b.items })));
      case "grammar":
        return Response.json(await withLLMFallback((p) => p.explainGrammar({ sentence: b.sentence, tokens: b.tokens, targetLang: b.targetLang })));
    }
  } catch (err) {
    console.error("[api/llm]", err);
    return Response.json({ error: "llm failed" }, { status: 502 });
  }
}

/**
 * Diagnostics: GET /api/llm tells which translator the server would use (no secrets).
 * GET /api/llm?probe=1 translates one short sentence for real, so a missing/invalid key, no credit
 * or a disabled model shows up as a readable error instead of silent "untranslated" sentences.
 */
export async function GET(req: Request) {
  const cfg = llmConfig();
  if (!new URL(req.url).searchParams.has("probe")) return Response.json(cfg);
  const p = getLLMProvider();
  if (p.id === "mock") {
    // No Claude: report whether the zero-config Google fallback answers from this server.
    const t0 = Date.now();
    const g = await translateSentences({ items: [{ id: "0", text: "今天天气很好。", tokens: [] }] });
    return Response.json({ ...cfg, probe: { ok: false, reason: "no_api_key", fallback: { provider: g.provider, ok: g.provider === "google", vi: g.provider === "google" ? g.translations[0]?.vi : null, ms: Date.now() - t0 } } });
  }
  const t0 = Date.now();
  try {
    const out = await p.translate({ items: [{ id: "0", text: "今天天气很好。", tokens: [] }] });
    return Response.json({ ...cfg, probe: { ok: true, ms: Date.now() - t0, vi: out.translations[0]?.vi ?? null } });
  } catch (err) {
    return Response.json({ ...cfg, probe: { ok: false, reason: "llm_error", detail: describeError(err), ms: Date.now() - t0 } });
  }
}
