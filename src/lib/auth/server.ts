import "server-only";
import { generateOtp, hashOtp, randomHex, safeEqual, SESSION_COOKIE, sessionCookie, signSession, verifySession, clearSessionCookie } from "./edgeCrypto";
import { isGmail, MAX_OTP_ATTEMPTS, normalizeEmail, OTP_TTL_MS, RESEND_COOLDOWN_MS, type AuthErrorCode, type CodeSent, type OtpPurpose, type SessionUser } from "./gmail";
import { sendVerificationEmail } from "./sendVerificationEmail";
import { d1Store, kvStore, memoryStore, type AuthStore, type D1Like, type KVLike } from "./store.server";

/** Worker bindings and secrets the auth routes use. */
export interface AuthEnv {
  DB?: D1Like;
  AUTH_KV?: KVLike;
  AUTH_SECRET?: string;
  RESEND_API_KEY?: string;
  AUTH_FROM_EMAIL?: string;
}

const isProd = () => process.env.NODE_ENV === "production";

/** Bindings from the Cloudflare context (OpenNext), secrets from there or process.env. */
export async function authEnv(): Promise<AuthEnv> {
  let cf: Record<string, unknown> = {};
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    cf = getCloudflareContext().env as unknown as Record<string, unknown>;
  } catch {
    /* next dev / next start / tests: no Cloudflare context */
  }
  const str = (k: string) => {
    const v = (typeof cf[k] === "string" ? (cf[k] as string) : (process.env as Record<string, string | undefined>)[k])?.trim();
    return v || undefined;
  };
  return {
    DB: (cf.DB as D1Like | undefined) ?? undefined,
    AUTH_KV: (cf.AUTH_KV as KVLike | undefined) ?? undefined,
    AUTH_SECRET: str("AUTH_SECRET"),
    RESEND_API_KEY: str("RESEND_API_KEY"),
    AUTH_FROM_EMAIL: str("AUTH_FROM_EMAIL"),
  };
}

export function storeFor(env: AuthEnv): AuthStore | null {
  if (env.DB) return d1Store(env.DB);
  if (env.AUTH_KV) return kvStore(env.AUTH_KV);
  return isProd() ? null : memoryStore();
}

const DEV_SECRET = "gaia-dev-only-secret-do-not-use-in-production";
export function secretFor(env: AuthEnv): string | null {
  if (env.AUTH_SECRET && env.AUTH_SECRET.length >= 16) return env.AUTH_SECRET;
  return isProd() ? null : DEV_SECRET;
}

/** Everything a route needs, or a 503 explaining which setting is missing. */
export async function authContext(): Promise<{ ok: true; env: AuthEnv; store: AuthStore; secret: string } | { ok: false; res: Response }> {
  const env = await authEnv();
  const store = storeFor(env);
  const secret = secretFor(env);
  if (!store || !secret) {
    console.error(`[auth] Missing ${!store ? "a D1 binding (DB) or KV binding (AUTH_KV)" : "the AUTH_SECRET secret (32+ random characters)"}.`);
    return { ok: false, res: fail("config", 503) };
  }
  return { ok: true, env, store, secret };
}

export const noStore = { "cache-control": "no-store" };

export function fail(error: AuthErrorCode, status = 400, extra: Record<string, unknown> = {}): Response {
  return Response.json({ error, ...extra }, { status, headers: noStore });
}

/** Parses a JSON body (max 16 KB) and normalises its `email`. */
export async function readBody(req: Request): Promise<Record<string, unknown> & { email: string }> {
  const text = await req.text().catch(() => "");
  let body: Record<string, unknown> = {};
  if (text.length <= 16_384) {
    try {
      const parsed = JSON.parse(text) as unknown;
      if (parsed && typeof parsed === "object") body = parsed as Record<string, unknown>;
    } catch {
      /* empty / invalid body */
    }
  }
  return { ...body, email: normalizeEmail(typeof body.email === "string" ? body.email : "") };
}

export const str = (v: unknown) => (typeof v === "string" ? v : "");

export function validEmail(email: string): Response | null {
  return isGmail(email) ? null : fail("invalid_email");
}

const isSecure = (req: Request) => new URL(req.url).protocol === "https:";

/** Signs the session and returns the user with its HttpOnly cookie. */
export async function signedIn(req: Request, secret: string, user: SessionUser, extra: Record<string, unknown> = {}): Promise<Response> {
  const token = await signSession({ uid: user.id, email: user.email }, secret);
  return Response.json({ status: "signed_in", user, ...extra }, { headers: { ...noStore, "set-cookie": sessionCookie(token, isSecure(req)) } });
}

export function signedOut(req: Request): Response {
  return Response.json({ status: "signed_out" }, { headers: { ...noStore, "set-cookie": clearSessionCookie(isSecure(req)) } });
}

export function readCookie(req: Request, name: string): string | null {
  const header = req.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return null;
}

export async function sessionUser(req: Request, secret: string): Promise<SessionUser | null> {
  const p = await verifySession(readCookie(req, SESSION_COOKIE), secret);
  return p ? { id: p.uid, email: p.email } : null;
}

/**
 * Creates (or, when `reuse` and the current code is still in its resend cooldown, keeps) a 6-digit
 * code for `email` and emails it. Returns the timers for the Verify screen.
 */
export async function issueCode(
  env: AuthEnv,
  store: AuthStore,
  email: string,
  purpose: OtpPurpose,
  opts: { reuseIfCoolingDown?: boolean; now?: number } = {},
): Promise<{ ok: true; sent: CodeSent } | { ok: false; res: Response }> {
  const now = opts.now ?? Date.now();
  const prev = await store.getVerification(email);
  if (prev && prev.purpose === purpose && prev.resend_available_at > now && prev.expires_at > now) {
    if (opts.reuseIfCoolingDown) return { ok: true, sent: { status: "code_sent", email, purpose, expiresAt: prev.expires_at, resendAvailableAt: prev.resend_available_at } };
    return { ok: false, res: fail("cooldown", 429, { resendAvailableAt: prev.resend_available_at }) };
  }
  const otp = generateOtp();
  const salt = randomHex(16);
  const row = { email, purpose, otp_hash: await hashOtp(otp, salt), otp_salt: salt, expires_at: now + OTP_TTL_MS, resend_available_at: now + RESEND_COOLDOWN_MS, attempts: 0 };
  await store.putVerification(row);
  const sent = await sendVerificationEmail(env, email, otp, purpose, isProd());
  if (!sent.ok) {
    await store.deleteVerification(email);
    return { ok: false, res: fail(sent.reason === "config" ? "config" : "email_failed", sent.reason === "config" ? 503 : 502) };
  }
  return { ok: true, sent: { status: "code_sent", email, purpose, expiresAt: row.expires_at, resendAvailableAt: row.resend_available_at } };
}

/** Checks a code; counts wrong tries and drops the code after the fifth. Consumes it on success. */
export async function checkCode(store: AuthStore, email: string, purpose: OtpPurpose, code: string, now = Date.now()): Promise<{ ok: true } | { ok: false; res: Response }> {
  const v = await store.getVerification(email);
  if (!v || v.purpose !== purpose) return { ok: false, res: fail("no_code") };
  if (v.expires_at <= now) {
    await store.deleteVerification(email);
    return { ok: false, res: fail("expired") };
  }
  if (!/^\d{6}$/.test(code)) return { ok: false, res: fail("wrong_code", 400, { attemptsLeft: Math.max(0, MAX_OTP_ATTEMPTS - v.attempts) }) };
  if (!safeEqual(await hashOtp(code, v.otp_salt), v.otp_hash)) {
    const attempts = v.attempts + 1;
    if (attempts >= MAX_OTP_ATTEMPTS) {
      await store.deleteVerification(email);
      return { ok: false, res: fail("locked", 429) };
    }
    await store.putVerification({ ...v, attempts });
    return { ok: false, res: fail("wrong_code", 400, { attemptsLeft: MAX_OTP_ATTEMPTS - attempts }) };
  }
  await store.deleteVerification(email);
  return { ok: true };
}
