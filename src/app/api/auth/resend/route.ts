import { authContext, fail, issueCode, noStore, readBody, validEmail } from "@/lib/auth/server";

/** POST /api/auth/resend {email, purpose: "register" | "reset"} — a new code after the 60 s cooldown. */
export async function POST(req: Request) {
  const ctx = await authContext();
  if (!ctx.ok) return ctx.res;
  const body = await readBody(req);
  const bad = validEmail(body.email);
  if (bad) return bad;
  const purpose = body.purpose === "reset" ? "reset" : "register";
  const user = await ctx.store.getUser(body.email);
  if (!user) return fail("not_registered", 404);
  if (purpose === "register" && user.verified) return fail("already_registered", 409);
  const code = await issueCode(ctx.env, ctx.store, body.email, purpose);
  return code.ok ? Response.json(code.sent, { headers: noStore }) : code.res;
}
