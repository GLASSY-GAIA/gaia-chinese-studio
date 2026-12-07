import { z } from "zod";
import { lookupCoreTerms } from "@/lib/dictionary/core-server";

/** Batched bundled-dictionary lookup (zh-vi-core, or zh-en-yomitan with ?ws=en) (the browser's fast path before its shards are cached). */

const body = z.object({ keys: z.array(z.string().min(1).max(16)).max(5000) });

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  try {
    const en = new URL(req.url).searchParams.get("ws") === "en";
    return Response.json(await lookupCoreTerms(parsed.data.keys, en ? "zh-en-yomitan" : "zh-vi-core"));
  } catch (err) {
    console.error("[api/dict]", err);
    return Response.json({ error: "dictionary unavailable" }, { status: 503 });
  }
}
