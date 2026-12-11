import { EDITION } from "@/config/appEdition";
import { z } from "zod";
import { editionCoreId } from "@/lib/dictionary/edition-core";
import { lookupCoreTerms, type CoreId } from "@/lib/dictionary/core-server";
import { isWorkspace } from "@/lib/workspace/workspace";

/** Batched bundled-dictionary lookup (zh-vi-core, or zh-{en,ja,ko,fr,th,id,ms,de,it,ru,ar,es,pt,hi}-yomitan with ?ws=) (the browser's fast path before its shards are cached). */

const body = z.object({ keys: z.array(z.string().min(1).max(16)).max(5000) });

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  try {
    const ws = new URL(req.url).searchParams.get("ws");
    const id: CoreId = EDITION.target !== "zh" ? (editionCoreId(isWorkspace(ws) ? ws : null) as CoreId) : isWorkspace(ws) && ws !== "vi" ? `zh-${ws}-yomitan` : "zh-vi-core";
    return Response.json(await lookupCoreTerms(parsed.data.keys, id));
  } catch (err) {
    console.error("[api/dict]", err);
    return Response.json({ error: "dictionary unavailable" }, { status: 503 });
  }
}
