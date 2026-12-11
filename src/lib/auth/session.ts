"use client";
import { L } from "@/i18n/messages";
import { create } from "zustand";
import { MIN_PASSWORD, type AuthErrorCode, type CodeSent, type OtpPurpose, type SessionUser } from "./gmail";

/*
 * Accounts, guest-first. Everything works signed out (local-first IndexedDB / localStorage).
 * "✉ Sign in with Gmail" opens the Gmail + password modal: Create Account (Gmail verified with a
 * 6-digit emailed code), Sign In, and Forgot password (code + new password). The session is an
 * HttpOnly cookie the browser never reads: GET /api/auth/me says who is signed in. Signed in,
 * progress syncs to the account (lib/sync/progressSync.ts). No Google OAuth anywhere.
 */

export interface AccountInfo {
  id: string;
  email: string;
  /** The part before @, for compact labels. */
  name: string;
}

export const accountOf = (u: SessionUser | null | undefined): AccountInfo | null => (u ? { id: u.id, email: u.email, name: u.email.split("@")[0] } : null);

/** Which screen of the modal is showing. */
export type AuthView = "signin" | "signup" | "verify" | "forgot" | "reset";

interface AuthState {
  ready: boolean;
  /** False when the server has no account storage / AUTH_SECRET configured yet. */
  available: boolean;
  user: AccountInfo | null;
  dialogOpen: boolean;
  view: AuthView;
  /** The pending code (Verify / Reset screens): address, purpose and timers. */
  pending: CodeSent | null;
  init(): void;
  openDialog(open: boolean, view?: AuthView): void;
  setView(view: AuthView): void;
  setPending(p: CodeSent | null): void;
  /** Called after a route answered `signed_in`. */
  signedIn(u: SessionUser): void;
  signOut(): Promise<void>;
}

let started = false;

export const useAuth = create<AuthState>((set) => ({
  ready: false,
  available: true,
  user: null,
  dialogOpen: false,
  view: "signin",
  pending: null,
  init() {
    if (started) return;
    started = true;
    void fetch("/api/auth/me", { cache: "no-store", credentials: "same-origin" })
      .then((r) => (r.ok ? (r.json() as Promise<{ user: SessionUser | null; available: boolean }>) : null))
      .catch(() => null)
      .then((me) => set({ ready: true, user: accountOf(me?.user), available: me?.available ?? true }));
  },
  openDialog(open, view) {
    set((s) => ({ dialogOpen: open, view: open ? (view ?? (s.pending ? s.view : "signin")) : s.view }));
  },
  setView(view) {
    set({ view });
  },
  setPending(pending) {
    set({ pending });
  },
  signedIn(u) {
    set({ user: accountOf(u), dialogOpen: false, pending: null, view: "signin" });
  },
  async signOut() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }).catch(() => null);
    set({ user: null });
  },
}));

/* ---------- API calls ---------- */

export type AuthResult =
  | { status: "signed_in"; user: SessionUser }
  | (Omit<CodeSent, "status"> & { status: "code_sent" | "verify_required" })
  | { status: "error"; error: AuthErrorCode; attemptsLeft?: number; resendAvailableAt?: number };

export async function authPost(path: "register-start" | "register-verify" | "login" | "resend" | "reset-start" | "reset-verify", body: Record<string, string>): Promise<AuthResult> {
  try {
    const res = await fetch(`/api/auth/${path}`, { method: "POST", headers: { "content-type": "application/json" }, credentials: "same-origin", body: JSON.stringify(body) });
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (res.ok && typeof data.status === "string") return data as AuthResult;
    return { status: "error", error: (data.error as AuthErrorCode) ?? "bad_request", attemptsLeft: data.attemptsLeft as number | undefined, resendAvailableAt: data.resendAvailableAt as number | undefined };
  } catch {
    return { status: "error", error: "bad_request" };
  }
}

export const resendCode = (email: string, purpose: OtpPurpose) => authPost("resend", { email, purpose });

/** Localised copy for an error code. */
export function authMessage(code: AuthErrorCode, attemptsLeft?: number): string {
  switch (code) {
    case "invalid_email":
      return L("Vui lòng nhập địa chỉ @gmail.com hợp lệ.", "Please enter a valid @gmail.com address.");
    case "weak_password":
      return L(`Mật khẩu cần ít nhất ${MIN_PASSWORD} ký tự.`, `Password must be at least ${MIN_PASSWORD} characters.`);
    case "already_registered":
      return L("Gmail này đã được đăng ký. Vui lòng đăng nhập.", "This Gmail is already registered. Please sign in instead.");
    case "not_registered":
      return L("Chưa có tài khoản nào với Gmail này.", "There's no account with this Gmail yet.");
    case "invalid_credentials":
      return L("Gmail hoặc mật khẩu không đúng.", "Incorrect Gmail or password.");
    case "wrong_code":
      return attemptsLeft != null ? L(`Mã không đúng. Còn ${attemptsLeft} lần thử.`, `Incorrect code. ${attemptsLeft} attempts left.`) : L("Mã không đúng.", "Incorrect code.");
    case "locked":
      return L("Sai mã quá 5 lần. Hãy bấm Gửi lại mã để nhận mã mới.", "Too many wrong attempts. Click Resend Code to get a new code.");
    case "expired":
    case "no_code":
      return L("Mã đã hết hạn. Hãy bấm Gửi lại mã.", "This code has expired. Click Resend Code.");
    case "cooldown":
      return L("Vui lòng đợi một chút trước khi gửi lại mã.", "Please wait a moment before resending the code.");
    case "email_failed":
      return L("Chưa gửi được email xác minh. Thử lại sau ít phút.", "Couldn't send the verification email. Try again in a few minutes.");
    case "config":
      return L("Trang chưa được cấu hình đăng nhập Gmail.", "Gmail sign-in isn't set up on this site yet.");
    default:
      return L("Có lỗi xảy ra. Thử lại nhé.", "Something went wrong. Please try again.");
  }
}
