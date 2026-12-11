import { verifyPassword } from "@/lib/auth/edgeCrypto";
import { authContext, fail, issueCode, noStore, readBody, signedIn, str, validEmail } from "@/lib/auth/server";

/** Compared against when the address has no account, so both cases take the same time. */
const DUMMY_HASH = "pbkdf2_sha256$80000$00000000000000000000000000000000$0000000000000000000000000000000000000000000000000000000000000000";

/**
 * POST /api/auth/login {email, password} — signs a verified account in. An account whose Gmail was
 * never verified gets a fresh code and goes straight to the Verify step instead of being locked out.
 */
export async function POST(req: Request) {
  const ctx = await authContext();
  if (!ctx.ok) return ctx.res;
  const body = await readBody(req);
  const bad = validEmail(body.email);
  if (bad) return bad;
  const password = str(body.password);
  const user = await ctx.store.getUser(body.email);
  const ok = await verifyPassword(password, user?.password_hash ?? DUMMY_HASH);
  if (!user || !ok) return fail("invalid_credentials", 401);

  if (!user.verified) {
    const code = await issueCode(ctx.env, ctx.store, user.email, "register", { reuseIfCoolingDown: true });
    return code.ok ? Response.json({ ...code.sent, status: "verify_required" }, { headers: noStore }) : code.res;
  }
  return signedIn(req, ctx.secret, { id: user.id, email: user.email });
}
