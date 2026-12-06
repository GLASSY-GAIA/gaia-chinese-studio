import { z } from "zod";
import { normalizeVi } from "@/lib/dictionary/gloss";
import { MockLLMProvider } from "@/lib/providers/llm/mock";
import { getLLMProvider, llmConfig, withLLMFallback } from "@/lib/providers/registry.server";

const tokenHint = z.object({ text: z.string(), pinyin: z.string(), gloss: z.string().optional() });

const body = z.discriminatedUnion("op", [
  z.object({
    op: z.literal("translate"),
    context: z.string().max(500).optional(),
    items: z.array(z.object({ id: z.string(), text: z.string().max(2000), tokens: z.array(tokenHint) })).max(40),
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
  z.object({ op: z.literal("grammar"), sentence: z.string().max(2000), tokens: z.array(tokenHint) }),
]);

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  const b = parsed.data;
  try {
    switch (b.op) {
      case "translate": {
        const p = getLLMProvider();
        if (p.id === "mock") return Response.json({ ...(await p.translate(b)), reason: "no_api_key" });
        try {
          const out = await p.translate({ items: b.items, context: b.context });
          // Precomposed (NFC) Vietnamese renders tone marks in the right place in every font.
          return Response.json({ ...out, translations: out.translations.map((t) => ({ ...t, vi: normalizeVi(t.vi) })) });
        } catch (err) {
          console.error("[api/llm] translate failed", err);
          return Response.json({ ...(await new MockLLMProvider().translate(b)), reason: "llm_error", detail: describeError(err) });
        }
      }
      case "disambiguate":
        return Response.json(await withLLMFallback((p) => p.disambiguate({ items: b.items })));
      case "grammar":
        return Response.json(await withLLMFallback((p) => p.explainGrammar({ sentence: b.sentence, tokens: b.tokens })));
    }
  } catch (err) {
    console.error("[api/llm]", err);
    return Response.json({ error: "llm failed" }, { status: 502 });
  }
}

/** Status-only error text (never echoes keys or request bodies). */
function describeError(err: unknown): string {
  const e = err as { status?: number; name?: string; error?: { error?: { type?: string; message?: string } } };
  const type = e?.error?.error?.type;
  const msg = e?.error?.error?.message;
  return [e?.status, e?.name, type, msg?.slice(0, 160)].filter(Boolean).join(" · ") || "unknown error";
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
  if (p.id === "mock") return Response.json({ ...cfg, probe: { ok: false, reason: "no_api_key" } });
  const t0 = Date.now();
  try {
    const out = await p.translate({ items: [{ id: "0", text: "今天天气很好。", tokens: [] }] });
    return Response.json({ ...cfg, probe: { ok: true, ms: Date.now() - t0, vi: out.translations[0]?.vi ?? null } });
  } catch (err) {
    return Response.json({ ...cfg, probe: { ok: false, reason: "llm_error", detail: describeError(err), ms: Date.now() - t0 } });
  }
}
