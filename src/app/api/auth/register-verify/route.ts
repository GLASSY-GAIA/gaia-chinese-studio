import { authContext, checkCode, fail, readBody, signedIn, str, validEmail } from "@/lib/auth/server";

/**
 * POST /api/auth/register-verify {email, code} — step 2 of "Create Account": a correct code marks
 * the Gmail as verified and signs the learner in (HttpOnly session cookie).
 */
export async function POST(req: Request) {
  const ctx = await authContext();
  if (!ctx.ok) return ctx.res;
  const body = await readBody(req);
  const bad = validEmail(body.email);
  if (bad) return bad;
  const user = await ctx.store.getUser(body.email);
  if (!user) return fail("no_code");
  const check = await checkCode(ctx.store, body.email, "register", str(body.code).trim());
  if (!check.ok) return check.res;
  await ctx.store.putUser({ ...user, verified: 1, updated_at: Date.now() });
  return signedIn(req, ctx.secret, { id: user.id, email: user.email }, { firstSignIn: !user.verified });
}
