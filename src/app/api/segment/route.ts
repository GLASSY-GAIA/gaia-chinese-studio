import { Jieba } from "@node-rs/jieba";
import { dict } from "@node-rs/jieba/dict";
import { z } from "zod";

/** Deterministic server-side segmentation with native jieba (no LLM). */

let jieba: Jieba | null = null;
const getJieba = () => (jieba ??= Jieba.withDict(dict));

const body = z.object({ texts: z.array(z.string().max(5000)).max(500) });

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  const j = getJieba();
  const words = parsed.data.texts.map((t) => j.cut(t, true));
  return Response.json({ words, segmenter: "node-rs-jieba" });
}
