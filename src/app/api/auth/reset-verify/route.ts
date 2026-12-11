import { hashPassword } from "@/lib/auth/edgeCrypto";
import { passwordProblem } from "@/lib/auth/gmail";
import { authContext, checkCode, fail, readBody, signedIn, str, validEmail } from "@/lib/auth/server";

/**
 * POST /api/auth/reset-verify {email, code, password} — a correct code saves the new password
 * (PBKDF2-SHA256), marks the Gmail verified (the code proved it) and signs the learner in.
 */
export async function POST(req: Request) {
  const ctx = await authContext();
  if (!ctx.ok) return ctx.res;
  const body = await readBody(req);
  const bad = validEmail(body.email);
  if (bad) return bad;
  const password = str(body.password);
  if (passwordProblem(password)) return fail("weak_password");
  const user = await ctx.store.getUser(body.email);
  if (!user) return fail("no_code");
  const check = await checkCode(ctx.store, body.email, "reset", str(body.code).trim());
  if (!check.ok) return check.res;
  await ctx.store.putUser({ ...user, password_hash: await hashPassword(password), verified: 1, updated_at: Date.now() });
  return signedIn(req, ctx.secret, { id: user.id, email: user.email });
}
