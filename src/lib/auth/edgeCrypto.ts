/**
 * Edge-native auth crypto: Web Crypto only (no bcrypt / argon2 / node:crypto), so it runs the same
 * on Cloudflare Workers, in `next dev` and in tests, well inside the Worker CPU budget.
 *
 *  - Passwords: PBKDF2-SHA256, 80,000 iterations, 16-byte random salt, stored as
 *    `pbkdf2_sha256$80000$<saltHex>$<hashHex>` (Workers cap PBKDF2 at 100,000 iterations).
 *  - Codes: an unbiased 6-digit OTP (100000–999999), stored as SHA-256(otp + ":" + salt).
 *  - Sessions: `<base64url(payload)>.<base64url(HMAC-SHA-256)>` signed with AUTH_SECRET.
 */

export const PBKDF2_ITERATIONS = 80_000;
const HASH_BITS = 256;
const enc = new TextEncoder();

export const toHex = (buf: ArrayBuffer | Uint8Array) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
export function fromHex(hex: string): Uint8Array<ArrayBuffer> {
  if (!/^(?:[0-9a-f]{2})*$/i.test(hex)) throw new Error("bad hex");
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

export const randomHex = (bytes = 16) => toHex(crypto.getRandomValues(new Uint8Array(bytes)));

/** Compares two strings without an early exit (no timing hint about where they differ). */
export function safeEqual(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

async function pbkdf2(password: string, salt: Uint8Array<ArrayBuffer>, iterations: number): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, HASH_BITS);
  return toHex(bits);
}

export async function hashPassword(password: string, iterations = PBKDF2_ITERATIONS): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return `pbkdf2_sha256$${iterations}$${toHex(salt)}$${await pbkdf2(password, salt, iterations)}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [scheme, iter, saltHex, hashHex] = stored.split("$");
  const iterations = Number(iter);
  if (scheme !== "pbkdf2_sha256" || !Number.isInteger(iterations) || iterations < 1 || iterations > 100_000 || !saltHex || !hashHex) return false;
  try {
    return safeEqual(await pbkdf2(password, fromHex(saltHex), iterations), hashHex);
  } catch {
    return false;
  }
}

/** A uniformly random 6-digit code: rejection sampling, so no value is more likely than another. */
export function generateOtp(): string {
  const span = 900_000;
  const limit = Math.floor(0x1_0000_0000 / span) * span;
  const buf = new Uint32Array(1);
  for (;;) {
    crypto.getRandomValues(buf);
    if (buf[0] < limit) return String(100_000 + (buf[0] % span));
  }
}

export async function sha256Hex(text: string): Promise<string> {
  return toHex(await crypto.subtle.digest("SHA-256", enc.encode(text)));
}

export const hashOtp = (otp: string, salt: string) => sha256Hex(`${otp}:${salt}`);

/* ---------- HMAC-signed session cookie ---------- */

export const SESSION_COOKIE = "gaia_session";
export const SESSION_MAX_AGE = 2_592_000; // 30 days, in seconds

export interface SessionPayload {
  uid: string;
  email: string;
  /** Expiry, epoch seconds. */
  exp: number;
}

const b64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function fromB64url(s: string): Uint8Array<ArrayBuffer> {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

const hmacKey = (secret: string) => crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

export async function signSession(p: Omit<SessionPayload, "exp">, secret: string, maxAgeSec = SESSION_MAX_AGE, nowMs = Date.now()): Promise<string> {
  const body = b64url(enc.encode(JSON.stringify({ ...p, exp: Math.floor(nowMs / 1000) + maxAgeSec })));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(secret), enc.encode(body)));
  return `${body}.${b64url(sig)}`;
}

export async function verifySession(token: string | null | undefined, secret: string, nowMs = Date.now()): Promise<SessionPayload | null> {
  if (!token || token.length > 2048) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  try {
    // crypto.subtle.verify compares in constant time.
    if (!(await crypto.subtle.verify("HMAC", await hmacKey(secret), fromB64url(sig), enc.encode(body)))) return null;
    const p = JSON.parse(new TextDecoder().decode(fromB64url(body))) as Partial<SessionPayload>;
    if (typeof p.uid !== "string" || typeof p.email !== "string" || typeof p.exp !== "number") return null;
    return p.exp * 1000 > nowMs ? (p as SessionPayload) : null;
  } catch {
    return null;
  }
}

export function sessionCookie(token: string, secure: boolean, maxAge = SESSION_MAX_AGE): string {
  return `${SESSION_COOKIE}=${token}; HttpOnly;${secure ? " Secure;" : ""} SameSite=Lax; Path=/; Max-Age=${maxAge}`;
}

export const clearSessionCookie = (secure: boolean) => sessionCookie("", secure, 0);
