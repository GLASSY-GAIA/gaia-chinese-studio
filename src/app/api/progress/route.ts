import { connection } from "next/server";
import { authContext, fail, noStore, sessionUser } from "@/lib/auth/server";

/**
 * GET / PUT /api/progress — the signed-in learner's progress snapshot (user_progress). The browser
 * merges (local-first, nothing lost) and uploads the result; the Worker only stores the text, so it
 * never spends CPU parsing it.
 */
const MAX_BYTES = 20 * 1024 * 1024;

export async function GET(req: Request) {
  await connection();
  const ctx = await authContext();
  if (!ctx.ok) return ctx.res;
  const user = await sessionUser(req, ctx.secret);
  if (!user) return fail("unauthorized", 401);
  const row = await ctx.store.getProgress(user.id);
  return new Response(row ? `{"updatedAt":${row.updated_at},"payload":${row.payload_json}}` : `{"updatedAt":null,"payload":null}`, { headers: { ...noStore, "content-type": "application/json" } });
}

export async function PUT(req: Request) {
  const ctx = await authContext();
  if (!ctx.ok) return ctx.res;
  const user = await sessionUser(req, ctx.secret);
  if (!user) return fail("unauthorized", 401);
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) return fail("too_large", 413);
  const text = await req.text();
  if (text.length > MAX_BYTES) return fail("too_large", 413);
  // A JSON object, checked cheaply (the browser built it with JSON.stringify).
  if (!text.startsWith("{") || !text.endsWith("}")) return fail("bad_request");
  const updatedAt = Date.now();
  await ctx.store.putProgress(user.id, text, updatedAt);
  return Response.json({ updatedAt }, { headers: noStore });
}
