import "server-only";
import { EDITION } from "@/config/appEdition";
import type { OtpPurpose } from "./gmail";

/**
 * Sends the 6-digit code with Resend (`POST https://api.resend.com/emails`): one fetch, no SMTP
 * client. Without RESEND_API_KEY outside production the code is printed to the terminal instead,
 * so the whole sign-up flow can be tested locally right away.
 */

export interface EmailEnv {
  RESEND_API_KEY?: string;
  AUTH_FROM_EMAIL?: string;
}

export const DEFAULT_FROM = "Gaia Studio <onboarding@resend.dev>";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function verificationEmail(code: string, purpose: OtpPurpose, appName = EDITION.appName) {
  const what = purpose === "reset" ? "reset your password" : "verify your Gmail and finish creating your account";
  const subject = `Your verification code: ${code}`;
  const text = `Your ${appName} verification code is ${code}\n\nUse it to ${what}. It expires in 10 minutes.\nIf you didn't ask for this, you can ignore this email.`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;background:#fffdf9;padding:24px;color:#37343a">
  <div style="max-width:420px;margin:0 auto;border:1.5px solid #37343a;box-shadow:3px 3px 0 #37343a;background:#ffffff">
    <div style="border-bottom:1.5px solid #37343a;background:#f3eaeb;padding:8px 12px;font-weight:bold;letter-spacing:.5px">✉ ${esc(appName)}</div>
    <div style="padding:18px 16px">
      <p style="margin:0 0 12px">Use this code to ${what}:</p>
      <p style="margin:0 0 12px;font-size:30px;font-weight:bold;letter-spacing:8px;font-family:'Courier New',monospace">${code}</p>
      <p style="margin:0;font-size:13px;color:#6b6670">It expires in 10 minutes. If you didn't ask for this, you can ignore this email.</p>
    </div>
  </div>
</div>`;
  return { subject, text, html };
}

export type SendResult = { ok: true; delivered: "resend" | "console" } | { ok: false; reason: "config" | "provider" };

export async function sendVerificationEmail(env: EmailEnv, to: string, code: string, purpose: OtpPurpose, production: boolean): Promise<SendResult> {
  const key = env.RESEND_API_KEY?.trim();
  if (!key) {
    if (production) {
      console.error("[auth] RESEND_API_KEY is not set: verification emails cannot be sent.");
      return { ok: false, reason: "config" };
    }
    console.log(`\n[auth] ✉ ${purpose} code for ${to}: ${code}  (RESEND_API_KEY not set: printed here instead of emailed)\n`);
    return { ok: true, delivered: "console" };
  }
  const { subject, text, html } = verificationEmail(code, purpose);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.AUTH_FROM_EMAIL?.trim() || DEFAULT_FROM, to: [to], subject, text, html }),
    });
    if (res.ok) return { ok: true, delivered: "resend" };
    console.error(`[auth] Resend answered ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
  } catch (err) {
    console.error("[auth] Resend request failed:", err);
  }
  return { ok: false, reason: "provider" };
}
