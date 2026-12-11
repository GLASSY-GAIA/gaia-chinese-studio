import { z } from "zod";
import { translateSentences } from "@/lib/translation/translate.server";

/**
 * POST /api/translate { sentences: string[], contextTitle?: string, targetLang?: "vi" | "en" | "ja" | "ko" | "fr" | "th" | "id" | "ms" | "de" | "it" | "ru" | "ar" | "es" | "pt" | "hi" | "zh" | "da" | "tl" }
 *   → { translations: (string | null)[], engine, reason? }
 * Claude when configured, otherwise (or on error / timeout) Google Translate. Batches of up to 40.
 */
const body = z.object({
  sentences: z.array(z.string().max(2000)).min(1).max(40),
  contextTitle: z.string().max(500).optional(),
  /** vi (default) or en: the workspace language. */
  targetLang: z.enum(["vi", "en", "ja", "ko", "fr", "th", "id", "ms", "de", "it", "ru", "ar", "es", "pt", "hi", "zh", "da", "tl"]).optional(),
});

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  const { sentences, contextTitle, targetLang } = parsed.data;
  const res = await translateSentences({ context: contextTitle, targetLang, items: sentences.map((text, i) => ({ id: String(i), text, tokens: [] })) });
  const real = res.provider !== "mock";
  const byId = new Map(res.translations.map((t) => [t.id, t.vi]));
  return Response.json({
    translations: sentences.map((_, i) => (real ? (byId.get(String(i)) ?? null) : null)),
    engine: res.provider,
    ...(res.reason ? { reason: res.reason } : {}),
  });
}
