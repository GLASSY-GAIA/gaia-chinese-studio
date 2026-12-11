import "server-only";
import { OTP_TTL_MS, type OtpPurpose } from "./gmail";

/*
 * Where accounts live. Cloudflare D1 (`env.DB`) first: the tables are created on first use, so a
 * fresh database needs no manual migration. `env.AUTH_KV` (Workers KV) when there is no D1
 * binding. In `next dev` / tests with neither, an in-memory store so the whole flow can be tried
 * locally (never used in production: the routes answer 503 "config" there instead).
 */

export interface UserRow {
  id: string;
  email: string;
  password_hash: string;
  verified: 0 | 1;
  created_at: number;
  updated_at: number;
}

export interface VerificationRow {
  email: string;
  purpose: OtpPurpose;
  otp_hash: string;
  otp_salt: string;
  expires_at: number;
  resend_available_at: number;
  attempts: number;
}

export interface ProgressRow {
  payload_json: string;
  updated_at: number;
}

export interface AuthStore {
  kind: "d1" | "kv" | "memory";
  getUser(email: string): Promise<UserRow | null>;
  /** Insert or update by email (the id of an existing row is kept). */
  putUser(u: UserRow): Promise<void>;
  getVerification(email: string): Promise<VerificationRow | null>;
  putVerification(v: VerificationRow): Promise<void>;
  deleteVerification(email: string): Promise<void>;
  getProgress(userId: string): Promise<ProgressRow | null>;
  putProgress(userId: string, payload: string, updatedAt: number): Promise<void>;
}

/* ---------- minimal binding types (no @cloudflare/workers-types needed) ---------- */

interface D1Result<T> {
  results?: T[];
}
interface D1Stmt {
  bind(...v: unknown[]): D1Stmt;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<D1Result<T>>;
  run(): Promise<unknown>;
}
export interface D1Like {
  prepare(sql: string): D1Stmt;
  batch(stmts: D1Stmt[]): Promise<unknown>;
}
export interface KVLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
}

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    verified INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS email_verifications (
    email TEXT PRIMARY KEY,
    purpose TEXT NOT NULL,
    otp_hash TEXT NOT NULL,
    otp_salt TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    resend_available_at INTEGER NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS user_progress (
    user_id TEXT PRIMARY KEY,
    payload_json TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
];

/** D1 caps a row at 2 MB: bigger progress snapshots are split over `<userId>#<n>` rows. */
export const PROGRESS_CHUNK = 500_000;

const migrated = new WeakMap<object, Promise<void>>();

export function d1Store(db: D1Like): AuthStore {
  const ready = () => {
    let p = migrated.get(db);
    if (!p) {
      p = db.batch(SCHEMA.map((s) => db.prepare(s))).then(() => undefined);
      p.catch(() => migrated.delete(db));
      migrated.set(db, p);
    }
    return p;
  };
  const q = async (sql: string, ...v: unknown[]) => {
    await ready();
    return db.prepare(sql).bind(...v);
  };
  return {
    kind: "d1",
    async getUser(email) {
      const r = await (await q("SELECT id, email, password_hash, verified, created_at, updated_at FROM users WHERE email = ?", email)).first<UserRow>();
      return r ? { ...r, verified: Number(r.verified) ? 1 : 0 } : null;
    },
    async putUser(u) {
      await (
        await q(
          "INSERT INTO users (id, email, password_hash, verified, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET password_hash = excluded.password_hash, verified = excluded.verified, updated_at = excluded.updated_at",
          u.id,
          u.email,
          u.password_hash,
          u.verified,
          u.created_at,
          u.updated_at,
        )
      ).run();
    },
    async getVerification(email) {
      return (await q("SELECT email, purpose, otp_hash, otp_salt, expires_at, resend_available_at, attempts FROM email_verifications WHERE email = ?", email)).first<VerificationRow>();
    },
    async putVerification(v) {
      await (
        await q(
          "INSERT OR REPLACE INTO email_verifications (email, purpose, otp_hash, otp_salt, expires_at, resend_available_at, attempts) VALUES (?, ?, ?, ?, ?, ?, ?)",
          v.email,
          v.purpose,
          v.otp_hash,
          v.otp_salt,
          v.expires_at,
          v.resend_available_at,
          v.attempts,
        )
      ).run();
    },
    async deleteVerification(email) {
      await (await q("DELETE FROM email_verifications WHERE email = ?", email)).run();
    },
    async getProgress(userId) {
      const head = await (await q("SELECT payload_json, updated_at FROM user_progress WHERE user_id = ?", userId)).first<ProgressRow>();
      if (!head) return null;
      const parts = /^\{"__chunks":(\d+)\}$/.exec(head.payload_json);
      if (!parts) return head;
      const rows = (await (await q("SELECT user_id, payload_json FROM user_progress WHERE user_id > ? AND user_id < ?", `${userId}#`, `${userId}$`)).all<{ user_id: string; payload_json: string }>()).results ?? [];
      const byIdx = new Map(rows.map((r) => [Number(r.user_id.slice(userId.length + 1)), r.payload_json]));
      let out = "";
      for (let i = 0; i < Number(parts[1]); i++) {
        const piece = byIdx.get(i);
        if (piece === undefined) return null;
        out += piece;
      }
      return { payload_json: out, updated_at: head.updated_at };
    },
    async putProgress(userId, payload, updatedAt) {
      await ready();
      const stmts: D1Stmt[] = [db.prepare("DELETE FROM user_progress WHERE user_id > ? AND user_id < ?").bind(`${userId}#`, `${userId}$`)];
      const upsert = "INSERT OR REPLACE INTO user_progress (user_id, payload_json, updated_at) VALUES (?, ?, ?)";
      if (payload.length <= PROGRESS_CHUNK) {
        stmts.push(db.prepare(upsert).bind(userId, payload, updatedAt));
      } else {
        const n = Math.ceil(payload.length / PROGRESS_CHUNK);
        for (let i = 0; i < n; i++) stmts.push(db.prepare(upsert).bind(`${userId}#${String(i).padStart(4, "0")}`, payload.slice(i * PROGRESS_CHUNK, (i + 1) * PROGRESS_CHUNK), updatedAt));
        stmts.push(db.prepare(upsert).bind(userId, `{"__chunks":${n}}`, updatedAt));
      }
      await db.batch(stmts); // one transaction: readers never see half a snapshot
    },
  };
}

const json = <T,>(s: string | null): T | null => {
  if (!s) return null;
  try {
    return JSON.parse(s) as T;
  } catch {
    return null;
  }
};

export function kvStore(kv: KVLike): AuthStore {
  return {
    kind: "kv",
    getUser: async (email) => json<UserRow>(await kv.get(`user:${email}`)),
    async putUser(u) {
      const prev = json<UserRow>(await kv.get(`user:${u.email}`));
      await kv.put(`user:${u.email}`, JSON.stringify(prev ? { ...u, id: prev.id, created_at: prev.created_at } : u));
    },
    getVerification: async (email) => json<VerificationRow>(await kv.get(`otp:${email}`)),
    // KV expires the code on its own a little after it stops being accepted.
    putVerification: (v) => kv.put(`otp:${v.email}`, JSON.stringify(v), { expirationTtl: Math.ceil(OTP_TTL_MS / 1000) + 600 }),
    deleteVerification: (email) => kv.delete(`otp:${email}`),
    getProgress: async (userId) => json<ProgressRow>(await kv.get(`progress:${userId}`)),
    putProgress: (userId, payload, updatedAt) => kv.put(`progress:${userId}`, JSON.stringify({ payload_json: payload, updated_at: updatedAt })),
  };
}

export function memoryStore(): AuthStore {
  const g = globalThis as { __gaiaAuthMemory?: { users: Map<string, UserRow>; otp: Map<string, VerificationRow>; progress: Map<string, ProgressRow> } };
  const m = (g.__gaiaAuthMemory ??= { users: new Map(), otp: new Map(), progress: new Map() });
  return {
    kind: "memory",
    getUser: async (email) => m.users.get(email) ?? null,
    async putUser(u) {
      const prev = m.users.get(u.email);
      m.users.set(u.email, prev ? { ...u, id: prev.id, created_at: prev.created_at } : u);
    },
    getVerification: async (email) => m.otp.get(email) ?? null,
    putVerification: async (v) => void m.otp.set(v.email, v),
    deleteVerification: async (email) => void m.otp.delete(email),
    getProgress: async (userId) => m.progress.get(userId) ?? null,
    putProgress: async (userId, payload, updatedAt) => void m.progress.set(userId, { payload_json: payload, updated_at: updatedAt }),
  };
}
