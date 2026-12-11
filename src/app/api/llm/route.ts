import { z } from "zod";
import { normalizeVi } from "@/lib/dictionary/gloss";
import { withLLMFallback } from "@/lib/providers/registry.server";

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
        const out = await withLLMFallback((p) => p.translate({ items: b.items, context: b.context }));
        // Precomposed (NFC) Vietnamese renders tone marks in the right place in every font.
        return Response.json({ ...out, translations: out.translations.map((t) => ({ ...t, vi: normalizeVi(t.vi) })) });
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
