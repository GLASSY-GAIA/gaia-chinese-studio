import { hashPassword } from "@/lib/auth/edgeCrypto";
import { passwordProblem } from "@/lib/auth/gmail";
import { authContext, fail, issueCode, noStore, readBody, str, validEmail } from "@/lib/auth/server";

/**
 * POST /api/auth/register-start {email, password} — step 1 of "Create Account": keeps the pending
 * account (verified = 0, PBKDF2 hash) and emails a 6-digit code to the Gmail address.
 */
export async function POST(req: Request) {
  const ctx = await authContext();
  if (!ctx.ok) return ctx.res;
  const body = await readBody(req);
  const bad = validEmail(body.email);
  if (bad) return bad;
  const password = str(body.password);
  if (passwordProblem(password)) return fail("weak_password");

  const existing = await ctx.store.getUser(body.email);
  if (existing?.verified) return fail("already_registered", 409);
  const now = Date.now();
  await ctx.store.putUser({ id: existing?.id ?? crypto.randomUUID(), email: body.email, password_hash: await hashPassword(password), verified: 0, created_at: existing?.created_at ?? now, updated_at: now });

  const code = await issueCode(ctx.env, ctx.store, body.email, "register", { reuseIfCoolingDown: true });
  return code.ok ? Response.json(code.sent, { headers: noStore }) : code.res;
}
