"use client";
import { L } from "@/i18n/messages";
import { create } from "zustand";
import { buildBackup, mergeBackupIntoDevice, type Backup } from "../backup";
import { getRepository } from "../storage/repository";
import { onChange, quietly, readLedger, updateLedger } from "./hooks";
import { reloadStores } from "./reload";

/**
 * Local-first cloud sync for Gmail accounts (Cloudflare D1 `user_progress`). The browser stays the
 * source of truth. A sync cycle:
 *   1. downloads the account's snapshot (GET /api/progress),
 *   2. merges it into this device with the backup rules (union by id, newest edit wins, XP /
 *      streak / counters keep the larger value) and applies deletions from either side,
 *   3. uploads the merged result (PUT /api/progress), gzip-compressed when the browser can.
 * Signing in runs one cycle right away, which is how guest progress joins the account. After that,
 * local changes sync 5 s after the last edit, on reconnect, and when the tab regains focus.
 */

export type SyncStatus = "off" | "idle" | "syncing" | "error";

interface SyncState {
  status: SyncStatus;
  lastSyncedAt: string | null;
  error: string | null;
  set(p: Partial<Omit<SyncState, "set">>): void;
}

export const useSync = create<SyncState>((set) => ({
  status: "off",
  lastSyncedAt: null,
  error: null,
  set: (p) => set(p),
}));

export interface Tombstones {
  content: string[];
  saved: string[];
}

export type ProgressSnapshot = Partial<Backup> & { tombstones?: Tombstones };

/** Wire format: `{v:1, gz:<base64 gzip JSON>}` or `{v:1, data:<snapshot>}`. */
type Envelope = { v: 1; gz: string } | { v: 1; data: ProgressSnapshot };

const MAX_TOMBSTONES = 5000;

function toB64(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
function fromB64(s: string): Uint8Array<ArrayBuffer> {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

const canGzip = () => typeof CompressionStream !== "undefined" && typeof DecompressionStream !== "undefined";

export async function encodeSnapshot(data: ProgressSnapshot): Promise<string> {
  const json = JSON.stringify(data);
  if (!canGzip()) return JSON.stringify({ v: 1, data } satisfies Envelope);
  const gz = new Uint8Array(await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
  return JSON.stringify({ v: 1, gz: toB64(gz) } satisfies Envelope);
}

export async function decodeSnapshot(env: unknown): Promise<ProgressSnapshot | null> {
  if (!env || typeof env !== "object") return null;
  const e = env as Partial<{ gz: string; data: ProgressSnapshot }>;
  if (e.data && typeof e.data === "object") return e.data;
  if (typeof e.gz === "string") {
    const text = await new Response(new Blob([fromB64(e.gz)]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
    return JSON.parse(text) as ProgressSnapshot;
  }
  return null;
}

const union = (a: string[] = [], b: string[] = []) => [...new Set([...a, ...b])].slice(-MAX_TOMBSTONES);

/** Pure: drop records deleted on either side from the cloud copy before merging it in. */
export function applyTombstones(cloud: ProgressSnapshot, dead: Tombstones): ProgressSnapshot {
  const c = new Set(dead.content);
  const s = new Set(dead.saved);
  return {
    ...cloud,
    content: cloud.content?.filter((x) => !c.has(x.id)),
    sentences: cloud.sentences?.filter((x) => !c.has(x.contentId)),
    saved: cloud.saved?.filter((x) => !s.has(x.id)),
  };
}

class ProgressSync {
  private timer: ReturnType<typeof setTimeout> | null = null;
  private running: Promise<void> | null = null;
  private again = false;
  private lastPull = 0;
  private offChange: (() => void) | null = null;

  constructor(readonly userId: string) {}

  start() {
    this.offChange = onChange(() => this.schedule());
    window.addEventListener("online", this.onOnline);
    window.addEventListener("focus", this.onFocus);
    void this.syncNow();
  }

  stop() {
    this.offChange?.();
    window.removeEventListener("online", this.onOnline);
    window.removeEventListener("focus", this.onFocus);
    if (this.timer) clearTimeout(this.timer);
    useSync.getState().set({ status: "off", error: null });
  }

  private onOnline = () => this.schedule(0);
  private onFocus = () => {
    if (Date.now() - this.lastPull > 60_000) void this.syncNow();
  };

  schedule(ms = 5000) {
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.syncNow(), ms);
  }

  syncNow(): Promise<void> {
    if (this.running) {
      this.again = true;
      return this.running;
    }
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      useSync.getState().set({ status: "error", error: L("Đang ngoại tuyến. Sẽ tự đồng bộ khi có mạng.", "Offline. Will sync automatically when you're back online.") });
      return Promise.resolve();
    }
    useSync.getState().set({ status: "syncing", error: null });
    this.running = (async () => {
      try {
        await this.cycle();
        const at = new Date().toISOString();
        updateLedger((l) => {
          l.lastSyncedAt = at;
          l.userId = this.userId;
          l.dirty = { content: [], sentences: [], saved: [], blobs: [] };
        });
        useSync.getState().set({ status: "idle", lastSyncedAt: at, error: null });
      } catch (err) {
        console.warn("[sync]", err);
        useSync.getState().set({ status: "error", error: err instanceof SyncError ? err.message : L("Lỗi đồng bộ, bấm để thử lại.", "Sync error. Click to retry.") });
      } finally {
        this.running = null;
        if (this.again) {
          this.again = false;
          this.schedule(0);
        }
      }
    })();
    return this.running;
  }

  private async cycle() {
    const res = await fetch("/api/progress", { cache: "no-store", credentials: "same-origin" });
    if (res.status === 401) throw new SyncError(L("Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.", "Your session has expired. Please sign in again."));
    if (!res.ok) throw new SyncError(L("Máy chủ đồng bộ chưa sẵn sàng. Dữ liệu vẫn được lưu trên máy này.", "The sync server isn't ready. Your data is still saved on this device."));
    this.lastPull = Date.now();
    const { payload } = (await res.json()) as { payload: unknown };
    const cloud = await decodeSnapshot(payload).catch(() => null);

    const ledger = readLedger();
    const dead: Tombstones = { content: union(ledger.tombstones.content, cloud?.tombstones?.content), saved: union(ledger.tombstones.saved, cloud?.tombstones?.saved) };

    if (cloud) {
      await quietly(async () => {
        // Deleted on another device: delete here too.
        const repo = getRepository();
        const local = await buildBackup();
        const goneSaved = new Set(cloud.tombstones?.saved ?? []);
        const goneContent = new Set(cloud.tombstones?.content ?? []);
        for (const s of local.saved) if (goneSaved.has(s.id)) await repo.deleteSaved(s.id);
        for (const c of local.content) if (goneContent.has(c.id)) await repo.deleteContent(c.id);
        await mergeBackupIntoDevice(applyTombstones(cloud, dead));
      });
      await reloadStores();
    }

    const snapshot: ProgressSnapshot = { ...(await buildBackup()), tombstones: dead };
    const put = await fetch("/api/progress", { method: "PUT", headers: { "content-type": "application/json" }, credentials: "same-origin", body: await encodeSnapshot(snapshot) });
    if (put.status === 413) throw new SyncError(L("Dữ liệu quá lớn để đồng bộ. Hãy dùng sao lưu JSON.", "Your data is too large to sync. Use a JSON backup instead."));
    if (!put.ok) throw new Error(`PUT /api/progress ${put.status}`);
    updateLedger((l) => {
      l.tombstones = dead;
    });
  }
}

class SyncError extends Error {}

let engine: ProgressSync | null = null;

export function startProgressSync(userId: string) {
  if (engine?.userId === userId) return;
  engine?.stop();
  engine = new ProgressSync(userId);
  engine.start();
}

export function stopProgressSync() {
  engine?.stop();
  engine = null;
}

export const syncNow = () => engine?.syncNow();
