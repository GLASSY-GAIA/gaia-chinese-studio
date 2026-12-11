"use client";
import { L, t } from "@/i18n/messages";
import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { isGmail, MIN_PASSWORD, normalizeEmail, passwordProblem, type CodeSent } from "@/lib/auth/gmail";
import { authMessage, authPost, resendCode, useAuth, type AuthResult, type AuthView } from "@/lib/auth/session";
import { downloadBackup, restoreBackup } from "@/lib/backup";
import { useSync } from "@/lib/sync/progressSync";
import { cx, RetroPopup, WindowCard } from "../ui/primitives";
import { syncNow } from "./CloudSync";

/**
 * Right end of the global top bar. Guests see "✉ Sign in with Gmail" (nothing is ever locked
 * behind it): it opens the Gmail account modal with Sign In / Create Account tabs, the Verify Your
 * Gmail step (6 code boxes, 10:00 expiry, 60 s resend cooldown, 5 tries) and Forgot password.
 * Signed in, it is a compact "✉ you@gmail.com ▾" pill with Sync Now and Sign Out.
 *
 * Retro stationery rules: sharp corners on every container, input, code box and popover
 * (rounded-none); rounded corners only on <button>; 1.5px solid borders; hard 3px 3px 0 shadows;
 * colours from the --brand-* tokens (falling back to the edition's --accent-* ones).
 */

const INK = "var(--ink-primary,#37343A)";
const btn = "press flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border-[1.5px] border-charcoal px-2 text-[12px] font-bold shadow-[2px_2px_0_var(--ink-primary,#37343A)] disabled:cursor-not-allowed disabled:opacity-55";
const primary = "bg-[var(--brand-strong,var(--accent-strong))] text-[var(--brand-on-strong,var(--accent-contrast-text))] hover:brightness-110";
const field = "h-9 w-full rounded-none border-[1.5px] border-charcoal bg-paper px-2 text-[13px] outline-none focus:bg-cream";
const label = "block text-[11.5px] font-bold text-charcoal/75";

const DOT = {
  idle: { icon: "✓", bg: "#C9DCC5", label: L("Đã lưu", "Saved") },
  syncing: { icon: "↻", bg: "var(--accent-alt)", label: L("Đang đồng bộ", "Syncing") },
  error: { icon: "!", bg: "#F6C9C4", label: L("Lỗi đồng bộ, bấm để thử lại", "Sync error, click to retry") },
  off: { icon: "↻", bg: "var(--accent-alt)", label: L("Đang đồng bộ", "Syncing") },
} as const;

const mmss = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** Re-renders every second while mounted (countdowns). */
function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

/** ⬇ / ⬆ JSON backup row (used in the dialog and the account menu). */
function BackupButtons({ compact }: { compact?: boolean }) {
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <div className="space-y-1.5">
      <div className={cx("flex gap-2", compact && "flex-col")}>
        <button type="button" disabled={busy} className={cx(btn, "flex-1 justify-center bg-sage hover:bg-cream")} onClick={() => void downloadBackup().then(() => setMsg(L("Đã tải file sao lưu.", "Backup file downloaded.")))}>
          ⬇ {compact ? L("Xuất dữ liệu (.json)", "Export data (.json)") : L("Xuất sao lưu JSON", "Export JSON backup")}
        </button>
        <button type="button" disabled={busy} className={cx(btn, "flex-1 justify-center bg-lavender hover:bg-cream")} onClick={() => file.current?.click()}>
          {L("⬆ Khôi phục JSON", "⬆ Restore JSON")}
        </button>
      </div>
      <input
        ref={file}
        type="file"
        accept="application/json,.json"
        className="hidden"
        aria-label={L("Chọn file sao lưu", "Choose backup file")}
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          setBusy(true);
          try {
            const r = await restoreBackup(await f.text());
            setMsg(L(`Đã khôi phục: ${r.content} bài, ${r.saved} mục đã lưu, ${r.attempts} lượt luyện nói (dữ liệu trên máy được giữ nguyên).`, `Restored: ${r.content} items, ${r.saved} saved entries, ${r.attempts} speaking attempts (existing data on this device was kept).`));
          } catch {
            setMsg(L("File này không phải bản sao lưu Gaia Studio.", "This file is not a Gaia Studio backup."));
          } finally {
            setBusy(false);
          }
        }}
      />
      {msg && (
        <p className="text-[11px] leading-snug text-charcoal/65" role="status">
          {msg}
        </p>
      )}
    </div>
  );
}

/* ---------- form pieces ---------- */

function GmailField({ value, onChange, autoFocus }: { value: string; onChange: (v: string) => void; autoFocus?: boolean }) {
  return (
    <label className="block space-y-1">
      <span className={label}>{L("Địa chỉ Gmail", "Gmail address")}</span>
      <input className={field} type="email" inputMode="email" autoComplete="email" placeholder="you@gmail.com" value={value} onChange={(e) => onChange(e.target.value)} maxLength={254} autoFocus={autoFocus} required />
    </label>
  );
}

function PasswordField({ value, onChange, text, autoComplete, autoFocus }: { value: string; onChange: (v: string) => void; text: string; autoComplete: string; autoFocus?: boolean }) {
  const [show, setShow] = useState(false);
  return (
    <label className="block space-y-1">
      <span className={label}>{text}</span>
      <span className="flex">
        <input className={cx(field, "min-w-0 flex-1 border-r-0")} type={show ? "text" : "password"} autoComplete={autoComplete} value={value} onChange={(e) => onChange(e.target.value)} maxLength={256} autoFocus={autoFocus} required />
        <button type="button" className="h-9 shrink-0 rounded-r-md border-[1.5px] border-charcoal bg-cream px-2 text-[11.5px] font-bold hover:bg-blush" onClick={() => setShow((v) => !v)} aria-pressed={show}>
          {show ? L("Ẩn", "Hide") : L("Hiện", "Show")}
        </button>
      </span>
    </label>
  );
}

function ErrorLine({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return (
    <p role="alert" className="rounded-none border-[1.5px] border-charcoal bg-[#F6C9C4] px-2 py-1.5 text-[12px] leading-snug">
      {msg}
    </p>
  );
}

/** Six sharp-cornered digit boxes: type, Backspace, arrows and pasting a whole code. */
export function OtpBoxes({ value, onChange, onComplete, disabled }: { value: string; onChange: (v: string) => void; onComplete: (code: string) => void; disabled?: boolean }) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  // `value` keeps one character per box ("_" = empty), so clearing a middle box leaves a hole.
  const digits = Array.from({ length: 6 }, (_, i) => (value[i] && value[i] !== "_" ? value[i] : ""));
  const focus = (i: number) => refs.current[Math.max(0, Math.min(5, i))]?.focus();
  const commit = (next: string[]) => {
    const code = next.map((x) => x || "_").join("").replace(/_+$/, "");
    onChange(code);
    if (/^\d{6}$/.test(code)) onComplete(code);
  };
  const onInput = (i: number, raw: string) => {
    let d = raw.replace(/\D/g, "");
    if (!d) return;
    // Typed over an existing digit without selecting it first: keep the new one.
    if (d.length === 2 && digits[i] && d.startsWith(digits[i])) d = d.slice(1);
    if (d.length > 1) {
      // Autofill / IME delivered several digits at once: spread them from this box on.
      const next = [...digits];
      for (let k = 0; k < d.length && i + k < 6; k++) next[i + k] = d[k];
      commit(next);
      focus(i + d.length);
      return;
    }
    const next = [...digits];
    next[i] = d;
    commit(next);
    if (i < 5) focus(i + 1);
  };
  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const next = [...digits];
      if (next[i]) next[i] = "";
      else if (i > 0) {
        next[i - 1] = "";
        focus(i - 1);
      }
      commit(next);
    } else if (e.key === "ArrowLeft") focus(i - 1);
    else if (e.key === "ArrowRight") focus(i + 1);
  };
  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const d = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!d) return;
    e.preventDefault();
    const next = Array.from({ length: 6 }, (_, k) => d[k] ?? "");
    commit(next);
    focus(d.length >= 6 ? 5 : d.length);
  };
  return (
    <div className="flex justify-center gap-2" role="group" aria-label={L("Mã xác minh 6 chữ số", "6-digit verification code")}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="h-11 w-10 rounded-none border-[1.5px] border-charcoal bg-paper text-center text-lg font-bold outline-none focus:bg-cream disabled:opacity-55"
          style={{ boxShadow: `2px 2px 0 ${INK}` }}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={6}
          value={d}
          disabled={disabled}
          aria-label={L(`Chữ số ${i + 1}`, `Digit ${i + 1}`)}
          onChange={(e) => onInput(i, e.target.value)}
          onKeyDown={(e) => onKey(i, e)}
          onPaste={onPaste}
          onFocus={(e) => e.target.select()}
          autoFocus={i === 0}
        />
      ))}
    </div>
  );
}

/* ---------- views ---------- */

type Busy = { busy: boolean; run: (fn: () => Promise<void>) => Promise<void> };
function useBusy(): Busy {
  const [busy, setBusy] = useState(false);
  return {
    busy,
    run: async (fn) => {
      if (busy) return;
      setBusy(true);
      try {
        await fn();
      } finally {
        setBusy(false);
      }
    },
  };
}

/** Handles any route answer: signed in, or on to the Verify / Reset step, or an error line. */
function useResult(setError: (m: string | null) => void) {
  const { signedIn, setPending, setView } = useAuth();
  return (r: AuthResult, next: AuthView = "verify") => {
    if (r.status === "signed_in") return signedIn(r.user);
    if (r.status === "error") return setError(authMessage(r.error, r.attemptsLeft));
    setError(null);
    setPending({ status: "code_sent", email: r.email, purpose: r.purpose, expiresAt: r.expiresAt, resendAvailableAt: r.resendAvailableAt });
    setView(next);
  };
}

function SignInView({ email, setEmail }: { email: string; setEmail: (v: string) => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { busy, run } = useBusy();
  const handle = useResult(setError);
  const setView = useAuth((s) => s.setView);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!isGmail(email)) return setError(authMessage("invalid_email"));
    if (!password) return setError(authMessage("invalid_credentials"));
    void run(async () => handle(await authPost("login", { email: normalizeEmail(email), password })));
  };
  return (
    <form className="space-y-3" onSubmit={submit} noValidate>
      <GmailField value={email} onChange={setEmail} autoFocus />
      <PasswordField value={password} onChange={setPassword} text={L("Mật khẩu", "Password")} autoComplete="current-password" />
      <ErrorLine msg={error} />
      <button type="submit" disabled={busy} className={cx(btn, primary, "h-9 w-full justify-center text-[13px]")}>
        {busy ? L("Đang đăng nhập…", "Signing in…") : L("Đăng nhập", "Sign In")}
      </button>
      <button type="button" className="mx-auto block rounded-md px-1 text-[12px] font-bold text-[var(--brand-deep-ink,var(--accent-strong))] underline underline-offset-2 hover:bg-cream" onClick={() => setView("forgot")}>
        {L("Quên mật khẩu?", "Forgot password?")}
      </button>
    </form>
  );
}

function SignUpView({ email, setEmail }: { email: string; setEmail: (v: string) => void }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { busy, run } = useBusy();
  const handle = useResult(setError);
  const setView = useAuth((s) => s.setView);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!isGmail(email)) return setError(authMessage("invalid_email"));
    if (passwordProblem(password)) return setError(authMessage("weak_password"));
    if (password !== confirm) return setError(L("Mật khẩu xác nhận không khớp.", "Passwords don't match."));
    void run(async () => handle(await authPost("register-start", { email: normalizeEmail(email), password })));
  };
  const registered = error === authMessage("already_registered");
  return (
    <form className="space-y-3" onSubmit={submit} noValidate>
      <GmailField value={email} onChange={setEmail} autoFocus />
      <PasswordField value={password} onChange={setPassword} text={L(`Mật khẩu (ít nhất ${MIN_PASSWORD} ký tự)`, `Password (at least ${MIN_PASSWORD} characters)`)} autoComplete="new-password" />
      <PasswordField value={confirm} onChange={setConfirm} text={L("Xác nhận mật khẩu", "Confirm Password")} autoComplete="new-password" />
      <ErrorLine msg={error} />
      {registered && (
        <button type="button" className={cx(btn, "w-full justify-center bg-paper hover:bg-cream")} onClick={() => setView("signin")}>
          {L("Đến Đăng nhập", "Go to Sign In")}
        </button>
      )}
      <button type="submit" disabled={busy} className={cx(btn, primary, "h-9 w-full justify-center text-[13px]")}>
        {busy ? L("Đang gửi mã…", "Sending code…") : L("Gửi mã xác minh", "Send Verification Code")}
      </button>
    </form>
  );
}

function ForgotView({ email, setEmail }: { email: string; setEmail: (v: string) => void }) {
  const [error, setError] = useState<string | null>(null);
  const { busy, run } = useBusy();
  const handle = useResult(setError);
  const setView = useAuth((s) => s.setView);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!isGmail(email)) return setError(authMessage("invalid_email"));
    void run(async () => handle(await authPost("reset-start", { email: normalizeEmail(email) }), "reset"));
  };
  return (
    <form className="space-y-3" onSubmit={submit} noValidate>
      <p className="text-[12.5px] leading-snug text-charcoal/75">{L("Nhập Gmail đã đăng ký. Chúng tôi sẽ gửi mã 6 chữ số để bạn đặt mật khẩu mới.", "Enter your registered Gmail. We'll send a 6-digit code so you can set a new password.")}</p>
      <GmailField value={email} onChange={setEmail} autoFocus />
      <ErrorLine msg={error} />
      <button type="submit" disabled={busy} className={cx(btn, primary, "h-9 w-full justify-center text-[13px]")}>
        {busy ? L("Đang gửi mã…", "Sending code…") : L("Gửi mã xác minh", "Send Verification Code")}
      </button>
      <button type="button" className="mx-auto block rounded-md px-1 text-[12px] font-bold underline underline-offset-2 hover:bg-cream" onClick={() => setView("signin")}>
        {L("← Quay lại Đăng nhập", "← Back to Sign In")}
      </button>
    </form>
  );
}

/** Verify Your Gmail (purpose register) and Reset Password (purpose reset, with the new password). */
function CodeView({ pending, onChangeEmail }: { pending: CodeSent; onChangeEmail: () => void }) {
  const reset = pending.purpose === "reset";
  const now = useNow();
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const { busy, run } = useBusy();
  const { signedIn, setPending } = useAuth();
  const left = pending.expiresAt - now;
  const cooldown = pending.resendAvailableAt - now;
  const expired = left <= 0;

  const verify = (c = code) => {
    if (locked || expired) return;
    if (!/^\d{6}$/.test(c)) return setError(L("Nhập đủ 6 chữ số.", "Enter all 6 digits."));
    if (reset) {
      if (passwordProblem(password)) return setError(authMessage("weak_password"));
      if (password !== confirm) return setError(L("Mật khẩu xác nhận không khớp.", "Passwords don't match."));
    }
    void run(async () => {
      const r = await authPost(reset ? "reset-verify" : "register-verify", { email: pending.email, code: c, ...(reset ? { password } : {}) });
      if (r.status === "signed_in") return signedIn(r.user);
      if (r.status === "error") {
        setNotice(null);
        setError(authMessage(r.error, r.attemptsLeft));
        if (r.error === "locked" || r.error === "expired" || r.error === "no_code") setLocked(true);
        setCode("");
      }
    });
  };

  const resend = () =>
    void run(async () => {
      const r = await resendCode(pending.email, pending.purpose);
      if (r.status === "code_sent") {
        setPending({ ...pending, expiresAt: r.expiresAt, resendAvailableAt: r.resendAvailableAt });
        setLocked(false);
        setError(null);
        setCode("");
        setNotice(L("Đã gửi mã mới.", "A new code is on its way."));
      } else if (r.status === "error") {
        if (r.resendAvailableAt) setPending({ ...pending, resendAvailableAt: r.resendAvailableAt });
        setError(authMessage(r.error));
      }
    });

  return (
    <form
      className="space-y-3"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        verify();
      }}
    >
      <div className="flex items-start justify-between gap-2 rounded-none border-[1.5px] border-charcoal bg-cream px-2 py-1.5">
        <p className="min-w-0 text-[12.5px] leading-snug">
          {L("Mã xác minh đã gửi tới", "Verification code sent to")} <b className="break-all">{pending.email}</b>
        </p>
        <button type="button" className="shrink-0 rounded-md px-1 text-[11.5px] font-bold underline underline-offset-2 hover:bg-paper" onClick={onChangeEmail}>
          {L("← Đổi Gmail", "← Change Gmail")}
        </button>
      </div>
      <OtpBoxes value={code} onChange={setCode} onComplete={(c) => !reset && verify(c)} disabled={busy || locked || expired} />
      <p className="text-center text-[12px] text-charcoal/70" aria-live="polite">
        {expired ? L("Mã đã hết hạn. Hãy gửi lại mã.", "The code has expired. Please resend it.") : <>{L("Mã hết hạn sau", "Code expires in")} <b className="font-mono">{mmss(left)}</b></>}
      </p>
      {reset && (
        <>
          <PasswordField value={password} onChange={setPassword} text={L(`Mật khẩu mới (ít nhất ${MIN_PASSWORD} ký tự)`, `New password (at least ${MIN_PASSWORD} characters)`)} autoComplete="new-password" />
          <PasswordField value={confirm} onChange={setConfirm} text={L("Xác nhận mật khẩu", "Confirm Password")} autoComplete="new-password" />
        </>
      )}
      <ErrorLine msg={error} />
      {notice && !error && (
        <p role="status" className="rounded-none border-[1.5px] border-charcoal bg-sage px-2 py-1.5 text-[12px]">
          {notice}
        </p>
      )}
      <button type="submit" disabled={busy || locked || expired || code.replace(/\D/g, "").length < 6} className={cx(btn, primary, "h-9 w-full justify-center text-[13px]")}>
        {reset ? L("Lưu mật khẩu mới", "Save New Password") : L("Xác minh & Tạo tài khoản", "Verify & Create Account")}
      </button>
      <button type="button" disabled={busy || cooldown > 0} className={cx(btn, "w-full justify-center bg-paper hover:bg-cream")} onClick={resend}>
        {cooldown > 0 ? L(`Gửi lại mã (${Math.ceil(cooldown / 1000)}s)`, `Resend Code (${Math.ceil(cooldown / 1000)}s)`) : L("Gửi lại mã", "Resend Code")}
      </button>
    </form>
  );
}

function Tabs({ view, setView }: { view: AuthView; setView: (v: AuthView) => void }) {
  const tab = (v: AuthView, text: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={view === v}
      onClick={() => setView(v)}
      className={cx("h-8 flex-1 rounded-t-md border-[1.5px] border-b-0 border-charcoal text-[12.5px] font-bold", view === v ? "bg-paper" : "bg-cream-deep text-charcoal/65 hover:bg-cream")}
    >
      {text}
    </button>
  );
  return (
    <div role="tablist" className="flex gap-1 border-b-[1.5px] border-charcoal">
      {tab("signin", L("Đăng nhập", "Sign In"))}
      {tab("signup", L("Tạo tài khoản", "Create Account"))}
    </div>
  );
}

/** The Gmail account modal (TÀI KHOẢN & ĐỒNG BỘ). */
export function AccountDialog() {
  const { dialogOpen, openDialog, view, setView, pending, setPending, available } = useAuth();
  const [email, setEmail] = useState("");
  useEffect(() => {
    if (!dialogOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && openDialog(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialogOpen, openDialog]);
  if (!dialogOpen) return null;

  const codeStep = (view === "verify" || view === "reset") && pending;
  const title: Record<AuthView, string> = {
    signin: L("✉ ĐĂNG NHẬP GMAIL", "✉ SIGN IN WITH GMAIL"),
    signup: L("✉ TẠO TÀI KHOẢN", "✉ CREATE ACCOUNT"),
    verify: L("✉ XÁC MINH GMAIL", "✉ VERIFY YOUR GMAIL"),
    forgot: L("✉ ĐẶT LẠI MẬT KHẨU", "✉ RESET PASSWORD"),
    reset: L("✉ ĐẶT LẠI MẬT KHẨU", "✉ RESET PASSWORD"),
  };
  let body: ReactNode;
  if (codeStep) {
    body = (
      <CodeView
        key={`${pending.email}-${pending.purpose}`}
        pending={pending}
        onChangeEmail={() => {
          setEmail(pending.email);
          setPending(null);
          setView(pending.purpose === "reset" ? "forgot" : "signup");
        }}
      />
    );
  } else if (view === "forgot" || view === "reset") body = <ForgotView email={email} setEmail={setEmail} />;
  else if (view === "signup" || view === "verify") body = <SignUpView email={email} setEmail={setEmail} />;
  else body = <SignInView email={email} setEmail={setEmail} />;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-charcoal/25 p-4 pt-[64px]" onMouseDown={(e) => e.target === e.currentTarget && openDialog(false)}>
      <div role="dialog" aria-modal="true" aria-label={title[view]} className="w-full max-w-[400px] rounded-none" style={{ boxShadow: `3px 3px 0 ${INK}` }}>
        <WindowCard title={title[view]} tone="lavender" onClose={() => openDialog(false)}>
          <div className="space-y-4 p-4 text-[12.5px]">
            {!available && <ErrorLine msg={authMessage("config")} />}
            {(view === "signin" || (view === "signup" && !codeStep)) && <Tabs view={view} setView={setView} />}
            {body}
            <p className="text-[11px] leading-snug text-charcoal/55">{L("Không cần tài khoản để học: mọi tính năng dùng được ngay ở chế độ khách. Đăng nhập để đồng bộ tiến độ giữa các máy; dữ liệu khách sẽ được gộp vào tài khoản.", "No account needed to learn: every feature works in guest mode. Sign in to sync progress across devices; your guest progress is merged into the account.")}</p>
            <details className="rounded-none border-[1.5px] border-charcoal bg-paper">
              <summary className="cursor-pointer select-none px-2 py-1.5 text-[12px] font-bold">{L("Sao lưu & chuyển máy", "Backup & move devices")}</summary>
              <div className="border-t-[1.5px] border-charcoal p-2">
                <BackupButtons />
              </div>
            </details>
          </div>
        </WindowCard>
      </div>
    </div>
  );
}

export function AccountButton() {
  const auth = useAuth();
  const { status, error: syncError, lastSyncedAt } = useSync();
  const [open, setOpen] = useState(false);
  const account = auth.user;

  if (!auth.ready) return null;

  if (!account) {
    return (
      <button
        type="button"
        onClick={() => auth.openDialog(true)}
        className={cx(btn, "bg-paper hover:bg-cream")}
        aria-label={`✉ ${t("top.signIn")}`}
        title={L("Đăng nhập để giữ dữ liệu khi đổi máy. Không bắt buộc: chế độ khách dùng được mọi tính năng.", "Sign in to keep your data when you change devices. Optional: guest mode has every feature.")}
      >
        <span aria-hidden>✉</span>
        <span className="hidden @min-[600px]:inline">{t("top.signIn")}</span>
      </button>
    );
  }

  const dot = DOT[status];
  const accountTrigger = (p: { "aria-expanded": boolean; "aria-haspopup": "dialog"; onClick: () => void }) => (
    <button type="button" className={cx(btn, "gap-1 bg-paper hover:bg-cream")} aria-label={L(`Tài khoản ${account.email}`, `Account ${account.email}`)} title={dot.label} {...p}>
      <span aria-hidden>✉</span>
      <span className="hidden max-w-[120px] truncate @min-[600px]:inline">{account.email}</span>
      <span aria-hidden className="text-[10px]">▾</span>
      <span
        className="grid h-4 w-4 place-items-center rounded-none border border-charcoal text-[10px] leading-none"
        style={{ background: dot.bg }}
        onClick={(e) => {
          if (status !== "error") return;
          e.stopPropagation();
          void syncNow();
        }}
      >
        {dot.icon}
      </span>
    </button>
  );

  return (
    <RetroPopup open={open} onOpenChange={setOpen} title={L("Tài khoản", "Account")} tone="cream" width={270} placement="topbar" trigger={accountTrigger}>
      <div className="space-y-2 p-3 text-[12px]">
        <p className="truncate font-bold">✉ {account.email}</p>
        <p className="text-charcoal/60">
          {status === "error"
            ? (syncError ?? L("Lỗi đồng bộ", "Sync error"))
            : lastSyncedAt
              ? `${L("✓ Đã lưu lên đám mây lúc", "✓ Saved to the cloud at")} ${new Date(lastSyncedAt).toLocaleTimeString(L("vi-VN", "en-GB"), { hour: "2-digit", minute: "2-digit" })}`
              : L("↻ Đang đồng bộ dữ liệu…", "↻ Syncing data…")}
        </p>
        <button type="button" className={cx(btn, primary, "w-full justify-center")} onClick={() => void syncNow()}>
          {L("↻ Đồng bộ ngay", "↻ Sync Now")}
        </button>
        <BackupButtons compact />
        <button
          type="button"
          className={cx(btn, "w-full justify-center bg-blush hover:bg-cream")}
          onClick={() => {
            setOpen(false);
            void auth.signOut();
          }}
        >
          {L("Đăng xuất", "Sign Out")}
        </button>
        <p className="text-[11px] leading-snug text-charcoal/50">{L("Đăng xuất vẫn giữ dữ liệu trên máy này để bạn học tiếp ở chế độ khách.", "Signing out keeps data on this device so you can keep learning as a guest.")}</p>
      </div>
    </RetroPopup>
  );
}
