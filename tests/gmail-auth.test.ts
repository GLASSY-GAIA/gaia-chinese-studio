import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { generateOtp, hashPassword, signSession, verifyPassword, verifySession } from "@/lib/auth/edgeCrypto";
import { isGmail, normalizeEmail } from "@/lib/auth/gmail";
import { d1Store, PROGRESS_CHUNK, type D1Like } from "@/lib/auth/store.server";
import { applyTombstones, decodeSnapshot, encodeSnapshot } from "@/lib/sync/progressSync";

// Route handlers call connection() so Next never prerenders them; outside a request it throws.
vi.mock("next/server", async (orig) => ({ ...(await orig<typeof import("next/server")>()), connection: async () => {} }));

describe("Gmail rules", () => {
  it("normalises and only accepts @gmail.com / @googlemail.com", () => {
    expect(normalizeEmail("  Susan.Nguyen@GMAIL.com ")).toBe("susan.nguyen@gmail.com");
    expect(isGmail(" Susan@Gmail.com")).toBe(true);
    expect(isGmail("lan@googlemail.com")).toBe(true);
    for (const bad of ["lan@yahoo.com", "lan@outlook.com", "lan@gmail.co", "@gmail.com", "lan@gmail.com.evil.io", "lan gmail.com"]) expect(isGmail(bad)).toBe(false);
  });
});

describe("edge crypto", () => {
  it("PBKDF2-SHA256 hashes in the stored format and verifies", async () => {
    const h = await hashPassword("correct horse");
    expect(h).toMatch(/^pbkdf2_sha256\$80000\$[0-9a-f]{32}\$[0-9a-f]{64}$/);
    expect(await verifyPassword("correct horse", h)).toBe(true);
    expect(await verifyPassword("wrong horse", h)).toBe(false);
    expect(await verifyPassword("x", "garbage")).toBe(false);
  });
  it("makes 6-digit codes between 100000 and 999999", () => {
    for (let i = 0; i < 2000; i++) {
      const n = Number(generateOtp());
      expect(n).toBeGreaterThanOrEqual(100000);
      expect(n).toBeLessThanOrEqual(999999);
    }
  });
  it("signs sessions with HMAC and rejects tampering or expiry", async () => {
    const t = await signSession({ uid: "u1", email: "a@gmail.com" }, "s".repeat(32), 60, 1_000_000);
    expect(await verifySession(t, "s".repeat(32), 1_000_000)).toMatchObject({ uid: "u1", email: "a@gmail.com" });
    expect(await verifySession(t, "x".repeat(32), 1_000_000)).toBeNull();
    expect(await verifySession(t.replace(/^./, "A"), "s".repeat(32), 1_000_000)).toBeNull();
    expect(await verifySession(t, "s".repeat(32), 1_000_000 + 61_000)).toBeNull();
  });
});

/* ---------- the routes, end to end on the in-memory store ---------- */

const ROUTES = {
  "register-start": () => import("../src/app/api/auth/register-start/route"),
  "register-verify": () => import("../src/app/api/auth/register-verify/route"),
  login: () => import("../src/app/api/auth/login/route"),
  resend: () => import("../src/app/api/auth/resend/route"),
  "reset-start": () => import("../src/app/api/auth/reset-start/route"),
  "reset-verify": () => import("../src/app/api/auth/reset-verify/route"),
};
const post = async (path: keyof typeof ROUTES, body: unknown, cookie?: string) => {
  const mod = await ROUTES[path]();
  const res = await mod.POST(new Request(`https://gaia.test/api/auth/${path}`, { method: "POST", headers: { "content-type": "application/json", ...(cookie ? { cookie } : {}) }, body: JSON.stringify(body) }));
  return { res, data: (await res.json()) as Record<string, unknown> };
};

describe("Gmail + password flow", () => {
  let codes: string[] = [];
  beforeEach(() => {
    codes = [];
    (globalThis as { __gaiaAuthMemory?: unknown }).__gaiaAuthMemory = undefined;
    vi.spyOn(console, "log").mockImplementation((msg: string) => {
      const m = /code for \S+: (\d{6})/.exec(String(msg));
      if (m) codes.push(m[1]);
    });
  });
  afterEach(() => vi.restoreAllMocks());

  it("rejects non-Gmail addresses and short passwords", async () => {
    expect((await post("register-start", { email: "lan@yahoo.com", password: "12345678" })).data.error).toBe("invalid_email");
    expect((await post("register-start", { email: "lan@outlook.com", password: "12345678" })).data.error).toBe("invalid_email");
    expect((await post("register-start", { email: "lan@gmail.com", password: "1234567" })).data.error).toBe("weak_password");
  });

  it("registers with a code, then signs in; unverified sign-in resumes verification", async () => {
    const start = await post("register-start", { email: " Lan@Gmail.com ", password: "hunter2hunter2" });
    expect(start.data).toMatchObject({ status: "code_sent", email: "lan@gmail.com", purpose: "register" });
    expect(Number(start.data.expiresAt) - Date.now()).toBeGreaterThan(9 * 60_000);
    expect(codes).toHaveLength(1);

    // Unverified: sign-in goes to the Verify step (same code, still in its cooldown).
    const early = await post("login", { email: "lan@gmail.com", password: "hunter2hunter2" });
    expect(early.data.status).toBe("verify_required");

    const ok = await post("register-verify", { email: "lan@gmail.com", code: codes[0] });
    expect(ok.data).toMatchObject({ status: "signed_in", user: { email: "lan@gmail.com" } });
    const cookie = ok.res.headers.get("set-cookie")!;
    expect(cookie).toMatch(/^gaia_session=[^;]+; HttpOnly; Secure; SameSite=Lax; Path=\/; Max-Age=2592000$/);

    expect((await post("register-start", { email: "lan@gmail.com", password: "another-pass" })).data.error).toBe("already_registered");
    expect((await post("login", { email: "lan@gmail.com", password: "wrong-pass" })).data.error).toBe("invalid_credentials");
    expect((await post("login", { email: "lan@gmail.com", password: "hunter2hunter2" })).data.status).toBe("signed_in");

    const { GET } = await import("../src/app/api/auth/me/route");
    const me = (await (await GET(new Request("https://gaia.test/api/auth/me", { headers: { cookie: cookie.split(";")[0] } }))).json()) as { user: { email: string } };
    expect(me.user.email).toBe("lan@gmail.com");
  });

  it("locks a code after 5 wrong attempts", async () => {
    await post("register-start", { email: "mai@gmail.com", password: "password123" });
    const wrong = codes[0] === "123456" ? "654321" : "123456";
    for (let i = 4; i >= 1; i--) expect((await post("register-verify", { email: "mai@gmail.com", code: wrong })).data).toMatchObject({ error: "wrong_code", attemptsLeft: i });
    expect((await post("register-verify", { email: "mai@gmail.com", code: wrong })).data.error).toBe("locked");
    // Even the right code is refused now: a new one must be requested.
    expect((await post("register-verify", { email: "mai@gmail.com", code: codes[0] })).data.error).toBe("no_code");
    expect((await post("resend", { email: "mai@gmail.com", purpose: "register" })).data.status).toBe("code_sent");
    expect((await post("resend", { email: "mai@gmail.com", purpose: "register" })).data.error).toBe("cooldown");
    expect((await post("register-verify", { email: "mai@gmail.com", code: codes[1] })).data.status).toBe("signed_in");
  });

  it("resets a forgotten password with a code", async () => {
    await post("register-start", { email: "hoa@gmail.com", password: "first-pass-1" });
    await post("register-verify", { email: "hoa@gmail.com", code: codes[0] });
    expect((await post("reset-start", { email: "nobody@gmail.com" })).data.error).toBe("not_registered");
    expect((await post("reset-start", { email: "hoa@gmail.com" })).data).toMatchObject({ status: "code_sent", purpose: "reset" });
    expect((await post("reset-verify", { email: "hoa@gmail.com", code: codes[1], password: "short" })).data.error).toBe("weak_password");
    expect((await post("reset-verify", { email: "hoa@gmail.com", code: codes[1], password: "second-pass-2" })).data.status).toBe("signed_in");
    expect((await post("login", { email: "hoa@gmail.com", password: "first-pass-1" })).data.error).toBe("invalid_credentials");
    expect((await post("login", { email: "hoa@gmail.com", password: "second-pass-2" })).data.status).toBe("signed_in");
  });

  it("stores and returns the progress snapshot for the signed-in account only", async () => {
    await post("register-start", { email: "an@gmail.com", password: "password123" });
    const ok = await post("register-verify", { email: "an@gmail.com", code: codes[0] });
    const cookie = ok.res.headers.get("set-cookie")!.split(";")[0];
    const { GET, PUT } = await import("../src/app/api/progress/route");
    expect((await GET(new Request("https://gaia.test/api/progress"))).status).toBe(401);
    const body = await encodeSnapshot({ stats: { xp: 120 } as never, tombstones: { content: [], saved: ["s1"] } });
    expect((await PUT(new Request("https://gaia.test/api/progress", { method: "PUT", headers: { cookie }, body }))).status).toBe(200);
    const got = (await (await GET(new Request("https://gaia.test/api/progress", { headers: { cookie } }))).json()) as { payload: unknown };
    expect(await decodeSnapshot(got.payload)).toMatchObject({ stats: { xp: 120 }, tombstones: { saved: ["s1"] } });
  });
});

describe("progress snapshots", () => {
  it("drops records deleted on either side before merging", () => {
    const snap = { content: [{ id: "c1" }, { id: "c2" }], sentences: [{ contentId: "c1" }, { contentId: "c2" }], saved: [{ id: "s1" }, { id: "s2" }] } as never;
    const out = applyTombstones(snap, { content: ["c1"], saved: ["s2"] });
    expect(out.content?.map((c) => c.id)).toEqual(["c2"]);
    expect(out.sentences?.map((s) => s.contentId)).toEqual(["c2"]);
    expect(out.saved?.map((s) => s.id)).toEqual(["s1"]);
  });

  it("D1: splits large snapshots over several rows and reads them back whole", async () => {
    const rows = new Map<string, { payload_json: string; updated_at: number }>();
    const stmt = (sql: string, args: unknown[] = []) => ({
      bind: (...v: unknown[]) => stmt(sql, v),
      first: async () => (sql.startsWith("SELECT payload_json") ? (rows.get(args[0] as string) ?? null) : null),
      all: async () => ({ results: [...rows].filter(([k]) => k > (args[0] as string) && k < (args[1] as string)).map(([user_id, r]) => ({ user_id, payload_json: r.payload_json })) }),
      run: async () => {
        if (sql.startsWith("DELETE FROM user_progress")) for (const k of [...rows.keys()]) if (k > (args[0] as string) && k < (args[1] as string)) rows.delete(k);
        if (sql.startsWith("INSERT OR REPLACE INTO user_progress")) rows.set(args[0] as string, { payload_json: args[1] as string, updated_at: args[2] as number });
        return {};
      },
    });
    const db = { prepare: (sql: string) => stmt(sql), batch: async (s: Array<{ run(): Promise<unknown> }>) => Promise.all(s.map((x) => x.run())) } as unknown as D1Like;
    const store = d1Store(db);
    const big = `{"x":"${"a".repeat(PROGRESS_CHUNK * 2 + 10)}"}`;
    await store.putProgress("user-1", big, 5);
    expect(rows.size).toBe(4);
    expect((await store.getProgress("user-1"))?.payload_json).toBe(big);
    await store.putProgress("user-1", "{}", 6);
    expect(rows.size).toBe(1);
    expect((await store.getProgress("user-1"))?.payload_json).toBe("{}");
  });
});
