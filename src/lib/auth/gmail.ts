/**
 * Gmail + password accounts: the rules the browser and the Worker share, so both reject the same
 * input with the same message. No Google OAuth anywhere: the address is only ever proven by the
 * 6-digit code we email to it.
 */

export const OTP_TTL_MS = 10 * 60 * 1000;
export const RESEND_COOLDOWN_MS = 60 * 1000;
export const MAX_OTP_ATTEMPTS = 5;
export const MIN_PASSWORD = 8;
export const MAX_PASSWORD = 256;

/** `email.trim().toLowerCase()`; everything else (dots, +tags) is kept as typed. */
export const normalizeEmail = (email: string) => email.trim().toLowerCase();

const LOCAL = /^[a-z0-9](?:[a-z0-9.+_-]{0,62})$/;

/** Only @gmail.com / @googlemail.com, checked after normalising. */
export function isGmail(email: string): boolean {
  const e = normalizeEmail(email);
  const at = e.lastIndexOf("@");
  if (at < 1 || e.length > 254) return false;
  const domain = e.slice(at + 1);
  return (domain === "gmail.com" || domain === "googlemail.com") && LOCAL.test(e.slice(0, at));
}

export const isOtp = (code: string) => /^\d{6}$/.test(code.trim());

export type PasswordProblem = "short" | "long" | null;
export const passwordProblem = (pw: string): PasswordProblem => (pw.length < MIN_PASSWORD ? "short" : pw.length > MAX_PASSWORD ? "long" : null);

export type OtpPurpose = "register" | "reset";

/** Error codes the auth routes return (the browser maps them to localised copy). */
export type AuthErrorCode =
  | "invalid_email"
  | "weak_password"
  | "already_registered"
  | "not_registered"
  | "unauthorized"
  | "too_large"
  | "invalid_credentials"
  | "no_code"
  | "wrong_code"
  | "expired"
  | "locked"
  | "cooldown"
  | "email_failed"
  | "storage"
  | "config"
  | "bad_request";

/** What every code-sending route returns so the Verify screen can show its timers. */
export interface CodeSent {
  status: "code_sent";
  email: string;
  purpose: OtpPurpose;
  /** Epoch ms. */
  expiresAt: number;
  resendAvailableAt: number;
}

export interface SessionUser {
  id: string;
  email: string;
}
