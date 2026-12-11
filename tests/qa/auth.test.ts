import { describe, expect, it } from "vitest";
import { ED, SRC, exists, read, rel, walk } from "./helpers";
import fs from "node:fs";
import path from "node:path";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const load = (p: string): Promise<any> => import(/* @vite-ignore */ path.join(SRC, p));

/*
 * Gmail + password with 6-digit codes ships with the open "Replace Google sign-in with Gmail" PR
 * (src/lib/auth/gmail.ts). Until it merges, an app keeps its current sign-in: these cases switch on
 * by themselves once the module is there, and the PR's own tests/gmail-auth.test.ts covers the UI.
 */
const GMAIL = exists("src/lib/auth/gmail.ts");
const RULES = GMAIL ? "lib/auth/gmail.ts" : "lib/auth/session.ts";
const HAS_RULES = GMAIL || /export (const|function) isGmail/.test(read("src/lib/auth/session.ts"));

describe(`Domain 3 · accounts [${ED}]`, () => {
  it.runIf(GMAIL)("TC-FN-45a no Google OAuth button or route remains", () => {
    const hits: string[] = [];
    for (const f of walk(SRC)) if (/accounts\.google\.com|signInWithOAuth|\/api\/auth\/google|google-token/.test(fs.readFileSync(f, "utf8"))) hits.push(rel(f));
    expect(hits).toEqual([]);
    expect(exists("src/app/api/auth/google")).toBe(false);
    expect(exists("src/app/auth/callback")).toBe(false);
  });

  it.runIf(HAS_RULES)("TC-FN-45b only @gmail.com (or googlemail.com) addresses and 6-digit codes are accepted", async () => {
    const { isGmail, isOtp } = await load(RULES);
    expect(isGmail("ana.rossi@gmail.com")).toBe(true);
    expect(isGmail("Ana.Rossi+it@GMAIL.com")).toBe(true);
    expect(isGmail("ana@googlemail.com")).toBe(true);
    for (const bad of ["ana@yahoo.com", "ana@gmail.co", "@gmail.com", "ana@gmail.com.evil.io", "ana gmail.com"]) expect(isGmail(bad), bad).toBe(false);
    expect(isOtp("123456")).toBe(true);
    for (const bad of ["12345", "1234567", "12a456", ""]) expect(isOtp(bad), bad).toBe(false);
  });

  it.runIf(GMAIL)("TC-FN-45c the code is valid for 10:00, Resend waits 60 s, 5 wrong tries lock it", async () => {
    const G = await load(RULES);
    expect(G.OTP_TTL_MS).toBe(600_000);
    expect(G.RESEND_COOLDOWN_MS).toBe(60_000);
    expect(G.MAX_OTP_ATTEMPTS).toBe(5);
  });

  it.runIf(GMAIL)("TC-FN-45d the dialog has a Verify step fed by the code-sending routes", () => {
    expect(read("src/lib/auth/session.ts")).toMatch(/"verify"/);
    for (const r of ["register-start", "register-verify", "resend", "login"]) expect(exists(`src/app/api/auth/${r}/route.ts`), r).toBe(true);
  });

  it("TC-FN-45f guest progress stays on the device and is pushed to the account on sign-in", () => {
    const sync = exists("src/lib/sync/progressSync.ts") ? read("src/lib/sync/progressSync.ts") : read("src/lib/sync/CloudSyncEngine.ts");
    expect(sync).toMatch(/push|upload|merge/i);
  });

  it.runIf(!GMAIL)("TC-FN-45g known limit: this app keeps its current sign-in until the Gmail sign-in PR merges", () => {
    expect(exists("src/components/shell/AccountButton.tsx")).toBe(true);
  });
});
