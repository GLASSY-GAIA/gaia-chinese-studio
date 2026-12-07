import { z } from "zod";

/**
 * Deterministic server-side segmentation with native jieba (no LLM).
 * Native addons can't load on Cloudflare Workers: there this answers 503 and the browser's
 * FallbackSegmenter switches to jieba-wasm for the rest of the session (same dictionary, same cuts).
 */

type Jieba = import("@node-rs/jieba").Jieba;
let jiebaP: Promise<Jieba> | null = null;
const getJieba = () =>
  (jiebaP ??= (async () => {
    const [{ Jieba }, { dict }] = await Promise.all([import("@node-rs/jieba"), import("@node-rs/jieba/dict")]);
    return Jieba.withDict(dict);
  })());

const body = z.object({ texts: z.array(z.string().max(5000)).max(500) });

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  let j: Jieba;
  try {
    j = await getJieba();
  } catch (err) {
    console.warn("[api/segment] native jieba unavailable, client will use jieba-wasm", err instanceof Error ? err.message : err);
    return Response.json({ error: "segmenter_unavailable" }, { status: 503 });
  }
  const words = parsed.data.texts.map((t) => j.cut(t, true));
  return Response.json({ words, segmenter: "node-rs-jieba" });
}
