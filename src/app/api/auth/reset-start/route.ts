import { authContext, fail, issueCode, noStore, readBody, validEmail } from "@/lib/auth/server";

/** POST /api/auth/reset-start {email} — "Forgot password?": emails a 6-digit code to a registered Gmail. */
export async function POST(req: Request) {
  const ctx = await authContext();
  if (!ctx.ok) return ctx.res;
  const body = await readBody(req);
  const bad = validEmail(body.email);
  if (bad) return bad;
  if (!(await ctx.store.getUser(body.email))) return fail("not_registered", 404);
  const code = await issueCode(ctx.env, ctx.store, body.email, "reset", { reuseIfCoolingDown: true });
  return code.ok ? Response.json(code.sent, { headers: noStore }) : code.res;
}
