"use client";
import { L } from "@/i18n/messages";
import type { SupabaseClient } from "@supabase/supabase-js";
import { create } from "zustand";
import type { GardenProject } from "../garden/engine";
import { loadWeeks, replaceWeeks, type WeekRecord } from "../garden/weekly";
import { kv, KV_STATS, userDb } from "../storage/localdb";
import { LS } from "../storage/migrate";
import { KV_GARDEN } from "../storage/repository";
import { fromContentRow, fromSavedRow, fromSentenceRow, toContentRow, toSavedRow, toSearchRow, toSentenceRow } from "../storage/supabase-repository";
import { settingsUpdatedAt, useSettings } from "../state/settings";
import { DEFAULT_STATS, type ContentItem, type SavedItem, type SpeakingAttempt, type UserSettings, type UserStats, type XpEventRecord } from "../types/domain";
import { dayKey } from "../xp/rules";
import { onChange, readLedger, updateLedger, type BlobKind } from "./hooks";
import { mergeContent, mergeGarden, mergeSaved, mergeStats, mergeWeeks, unionById } from "./merge";
import { reloadStores } from "./reload";
import { activeWorkspace, isWorkspace, WORKSPACE_LABEL, type WorkspaceId } from "../workspace/workspace";
import { normText, savedFrom, sentenceFrom, sumStats, sumWeeks } from "../storage/sharedMigration";

/**
 * Local-first cloud sync. The browser (IndexedDB + localStorage) stays the source of truth for
 * everything the learner does, signed in or not. While signed in, every local write is queued and
 * pushed to Supabase after a 600 ms pause (retrying when the connection comes back), and signing
 * in runs `reconcileGuestAndCloudData`, which merges guest work into the account without losing
 * anything on either side.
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

type Row = Record<string, unknown>;
const BATCH = 400;

function check<T>(res: { data: T; error: { message: string } | null }): T {
  if (res.error) throw new Error(res.error.message);
  return res.data;
}

/*
 * Workspace scoping. Once the database has workspace_id columns (migration 20261218000001), every
 * row of a scoped table carries the active workspace and every read filters on it, so the five
 * workspaces (vi, en, ja, ko, fr) sync independently. Without the columns the vi workspace syncs
 * exactly as before and the others stay on this device.
 */
const SCOPED = new Set(["content_items", "saved_items", "weekly_gardens", "user_sync_records", "user_stats", "user_settings"]);
/*
 * Shared data (migration 20261222000001): learning data belongs to every workspace and is stored
 * with workspace_id 'shared'; only user_settings stays per workspace. Rows the older per-workspace
 * versions wrote are still read and merged in (translations land under their workspace's language).
 */
const SHARED_TABLES = new Set(["content_items", "saved_items", "weekly_gardens", "user_sync_records", "user_stats"]);
const scope: { ws: WorkspaceId; columns: boolean; shared: boolean } = { ws: activeWorkspace(), columns: false, shared: false };
const isShared = (table: string) => scope.columns && scope.shared && SHARED_TABLES.has(table);
/** Conflict keys gain workspace_id when the columns exist. */
export const scopeConflictKey = (onConflict: string | undefined, columns: boolean) =>
  onConflict && columns && !onConflict.includes("workspace_id") ? onConflict.replace(/^user_id/, "user_id,workspace_id") : onConflict;
const conflictKey = (onConflict: string | undefined) => scopeConflictKey(onConflict, scope.columns);
const scopeRow = (table: string, r: Row): Row => (scope.columns && SCOPED.has(table) ? { ...r, workspace_id: isShared(table) ? "shared" : scope.ws } : r);

/** Does the database know about workspaces? (One cheap probe per session.) */
let probe: Promise<boolean> | null = null;
export function detectWorkspaceColumns(sb: SupabaseClient): Promise<boolean> {
  probe ??= (async () => {
    const res = await sb.from("weekly_gardens").select("workspace_id").limit(1);
    scope.columns = !res.error;
    if (scope.columns) scope.shared = !(await sb.from("content_sentences").select("translations_by_lang").limit(1)).error;
    return scope.columns;
  })().catch(() => (probe = null, false));
  return probe;
}

async function upsertAll(sb: SupabaseClient, table: string, input: Row[], onConflictIn?: string) {
  const rows = input.map((r) => scopeRow(table, r));
  const onConflict = conflictKey(onConflictIn);
  for (let i = 0; i < rows.length; i += BATCH) {
    const chunk = rows.slice(i, i + BATCH);
    const res = await sb.from(table).upsert(chunk, onConflict ? { onConflict } : undefined);
    if (!res.error) continue;
    // A column the database does not have yet (migration not applied): drop it and retry, so the
    // rest of the row still syncs. PostgREST: "Could not find the 'scene' column of 'x' in the schema cache".
    const missing = /Could not find the '([a-z_]+)' column/.exec(res.error.message)?.[1];
    if (missing && chunk.some((r) => missing in r)) {
      await upsertAll(sb, table, chunk.map(({ [missing]: _drop, ...rest }) => (void _drop, rest)), onConflict);
      continue;
    }
    // One bad row must not block the rest: retry the chunk row by row and skip what the server refuses.
    if (chunk.length === 1) {
      console.warn(`[sync] ${table} row skipped:`, res.error.message);
      continue;
    }
    for (const r of chunk) await upsertAll(sb, table, [r], onConflict);
  }
}

async function selectAll(sb: SupabaseClient, table: string, columns = "*", within?: { column: string; values: string[] }): Promise<Row[]> {
  const out: Row[] = [];
  for (let from = 0; ; from += 1000) {
    const all = sb.from(table).select(columns);
    // Shared tables: every workspace's rows (the old per-workspace ones are merged in).
    const base = scope.columns && SCOPED.has(table) && !isShared(table) ? all.eq("workspace_id", scope.ws) : all;
    const q = within ? base.in(within.column, within.values) : base;
    const rows = check(await q.range(from, from + 999)) as unknown as Row[];
    out.push(...rows);
    if (rows.length < 1000) return out;
  }
}

const readJson = <T,>(key: string): T | null => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
};

const toWeekRow = (w: WeekRecord, userId: string): Row => {
  const seconds = Object.values(w.days).reduce((s, d) => s + d.seconds, 0);
  const xp = Object.values(w.days).reduce((s, d) => s + d.xp, 0);
  return { user_id: userId, week_key: w.week, speaking_minutes: Math.floor(seconds / 60), sentences: w.sentences, xp, best_streak: w.bestStreak, garden: w.garden, days: w.days, ...(w.scene ? { scene: w.scene } : {}), updated_at: w.updatedAt };
};
const fromWeekRow = (r: Row): WeekRecord => ({
  week: r.week_key as string,
  days: (r.days as WeekRecord["days"]) ?? {},
  sentences: Number(r.sentences ?? 0),
  bestStreak: Number(r.best_streak ?? 0),
  garden: (r.garden as WeekRecord["garden"]) ?? [],
  ...(r.scene ? { scene: r.scene as WeekRecord["scene"] } : {}),
  updatedAt: r.updated_at as string,
});

const toStatsRow = (s: UserStats, userId: string, totalSeconds: number): Row => ({
  user_id: userId,
  lifetime_xp: Math.max(0, Math.round(s.lifetimeXp)),
  daily_xp: Math.max(0, Math.round(s.dailyXp)),
  daily_xp_date: s.lastActiveDate ?? dayKey(),
  daily_speaking_seconds: Math.max(0, Math.round(s.dailySpeakingSeconds)),
  total_speaking_seconds: Math.max(0, Math.round(totalSeconds)),
  current_streak: s.currentStreak,
  longest_streak: s.longestStreak,
  last_active_date: s.lastActiveDate,
  current_hsk: s.currentHsk,
});

/** The workspace an old per-workspace row was written in (null for shared rows). */
const rowWorkspace = (r: Row): WorkspaceId | null => (isWorkspace(r.workspace_id) ? r.workspace_id : null);
const sharedContentKey = (c: ContentItem) => `${c.type}|${c.youtubeVideoId || c.bilibiliBvid || ""}|${normText(c.rawText ?? "")}`;
/** Cloud rows from several workspaces holding the same lesson: keep one (the newest). */
function dedupeContent(list: ContentItem[]): ContentItem[] {
  const byKey = new Map<string, ContentItem>();
  const out: ContentItem[] = [];
  for (const c of [...list].sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""))) {
    if (!c.rawText?.trim()) {
      out.push(c);
      continue;
    }
    const k = sharedContentKey(c);
    if (byKey.has(k)) continue;
    byKey.set(k, c);
    out.push(c);
  }
  return out;
}

const record = (userId: string, kind: string, id: string, payload: unknown, updatedAt?: string): Row => ({ user_id: userId, kind, id, payload, ...(updatedAt ? { updated_at: updatedAt } : {}) });

export class CloudSyncEngine {
  private timer: ReturnType<typeof setTimeout> | null = null;
  private running: Promise<void> | null = null;
  private again = false;
  private offChange: (() => void) | null = null;
  private lastPull = 0;
  /** Content ids known to exist in the cloud (saved items may only reference those). */
  private cloudContent = new Set<string>();

  constructor(
    private readonly sb: SupabaseClient,
    readonly userId: string,
  ) {}

  start() {
    this.offChange = onChange(() => this.schedule());
    window.addEventListener("online", this.onOnline);
    window.addEventListener("focus", this.onFocus);
    void this.reconcileGuestAndCloudData();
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
    // Pick up changes from the learner's other devices, at most once a minute.
    if (Date.now() - this.lastPull > 60_000) void this.reconcileGuestAndCloudData();
  };

  /** Debounced push of everything marked dirty. */
  schedule(ms = 600) {
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.run(() => this.flush()), ms);
  }

  /** L("Đồng bộ ngay", "Sync now"): full pull + merge + push. */
  syncNow() {
    return this.reconcileGuestAndCloudData();
  }

  private async run(job: () => Promise<void>) {
    if (this.running) {
      this.again = true;
      return this.running;
    }
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      useSync.getState().set({ status: "error", error: L("Đang ngoại tuyến. Sẽ tự đồng bộ khi có mạng.", "Offline. Will sync automatically when you're back online.") });
      return;
    }
    useSync.getState().set({ status: "syncing", error: null });
    this.running = (async () => {
      try {
        // en/ja/ko/fr only sync once the database can keep them apart from vi.
        if (!(await detectWorkspaceColumns(this.sb)) && scope.ws !== "vi") {
          useSync.getState().set({ status: "error", error: `Cloud sync for the ${WORKSPACE_LABEL[scope.ws].name} workspace needs the latest database update (migration 20261218000001_workspaces.sql). Everything is saved on this device.` });
          return;
        }
        await job();
        const at = new Date().toISOString();
        updateLedger((l) => {
          l.lastSyncedAt = at;
          l.userId = this.userId;
        });
        useSync.getState().set({ status: "idle", lastSyncedAt: at, error: null });
      } catch (err) {
        console.warn("[sync] failed", err);
        useSync.getState().set({ status: "error", error: err instanceof Error ? err.message : L("Lỗi đồng bộ", "Sync error") });
      } finally {
        this.running = null;
      }
    })();
    await this.running;
    if (this.again) {
      this.again = false;
      this.schedule(0);
    }
  }

  // ---------------------------------------------------------------------------
  // Reconcile (sign-in, focus, L("Đồng bộ ngay", "Sync now"))
  // ---------------------------------------------------------------------------

  reconcileGuestAndCloudData(userId = this.userId): Promise<void> {
    if (userId !== this.userId) return Promise.resolve();
    this.lastPull = Date.now();
    return this.run(() => this.reconcile());
  }

  private async reconcile() {
    const { sb, userId } = this;
    const db = await userDb();
    const ledger = readLedger();

    // Deletions made on this device win over the cloud copy.
    if (ledger.tombstones.saved.length) check(await sb.from("saved_items").delete().in("id", ledger.tombstones.saved));
    if (ledger.tombstones.content.length) check(await sb.from("content_items").delete().in("id", ledger.tombstones.content));
    updateLedger((l) => {
      l.tombstones = { content: [], saved: [] };
    });

    const [contentRows, savedRows, weekRows, settingsRow, recordRows] = await Promise.all([
      selectAll(sb, "content_items"),
      selectAll(sb, "saved_items", "*, saved_item_search(*)"),
      selectAll(sb, "weekly_gardens"),
      (scope.columns ? sb.from("user_settings").select("settings_json, settings_updated_at").eq("user_id", userId).eq("workspace_id", scope.ws) : sb.from("user_settings").select("settings_json, settings_updated_at").eq("user_id", userId)).maybeSingle(),
      selectAll(sb, "user_sync_records"),
    ]);

    // --- content + sentences -------------------------------------------------
    const rowWs = new Map(contentRows.map((r) => [r.id as string, rowWorkspace(r)]));
    const localContent = await db.getAll("content_items");
    // A lesson another workspace uploaded under its own id (same text, same video) is the same lesson.
    const localKeys = new Set(localContent.map(sharedContentKey));
    const localIds = new Set(localContent.map((c) => c.id));
    const cloudContent = contentRows.map(fromContentRow).filter((c) => localIds.has(c.id) || !localKeys.has(sharedContentKey(c)) || !c.rawText?.trim());
    this.cloudContent = new Set(contentRows.map((r) => r.id as string));
    const content = mergeContent(localContent, dedupeContent(cloudContent));
    if (content.pull.length) {
      const sentenceRows: Row[] = [];
      const ids = content.pull.map((c) => c.id);
      for (let i = 0; i < ids.length; i += 50) {
        sentenceRows.push(...(await selectAll(sb, "content_sentences", "*", { column: "content_id", values: ids.slice(i, i + 50) })));
      }
      const tx = db.transaction(["content_items", "content_sentences"], "readwrite");
      for (const c of content.pull) void tx.objectStore("content_items").put({ ...c, userId: null });
      for (const r of sentenceRows) {
        const ws = rowWs.get(r.content_id as string);
        const sentence = fromSentenceRow(r);
        void tx.objectStore("content_sentences").put(ws ? sentenceFrom(sentence, ws) : sentence);
      }
      await tx.done;
    }
    await this.pushContent(content.push.map((c) => c.id), content.push.map((c) => c.id));

    // --- saved items (dedupe by text + source + clip start) ---------------------
    const merged = mergeSaved(
      await db.getAll("saved_items"),
      savedRows.map((r) => {
        const ws = rowWorkspace(r);
        const item = fromSavedRow(r);
        return ws ? savedFrom(item, ws) : item;
      }),
    );
    {
      const tx = db.transaction("saved_items", "readwrite");
      for (const id of merged.dropLocal) void tx.store.delete(id);
      for (const s of merged.items) void tx.store.put({ ...s, userId: null });
      await tx.done;
    }
    await this.pushSaved(merged.push);

    // --- garden, stats, attempts, XP events, background prefs -----------------
    // Shared records win; before the first shared push, every workspace's records are combined.
    const recs = (kind: string) => {
      const all = recordRows.filter((r) => r.kind === kind);
      const sharedRows = all.filter((r) => r.workspace_id === "shared");
      return sharedRows.length ? [...sharedRows, ...all.filter((r) => r.workspace_id !== "shared" && !sharedRows.some((x) => x.id === r.id))] : all;
    };
    const cloudGarden = recs("garden").reduce((acc, r) => mergeGarden(acc, (r.payload as GardenProject[] | undefined) ?? []), [] as GardenProject[]);
    const garden = mergeGarden((await kv.get<GardenProject[]>(KV_GARDEN)) ?? [], cloudGarden);
    await kv.set(KV_GARDEN, garden);

    const attempts = unionById(await db.getAll("speaking_attempts"), recs("attempt").map((r) => r.payload as SpeakingAttempt));
    const events = unionById(await db.getAll("xp_events"), recs("xp_event").map((r) => r.payload as XpEventRecord));
    {
      const tx = db.transaction(["speaking_attempts", "xp_events"], "readwrite");
      for (const a of attempts.onlyB) void tx.objectStore("speaking_attempts").put(a);
      for (const e of events.onlyB) void tx.objectStore("xp_events").put(e);
      await tx.done;
    }
    const localStats = { ...DEFAULT_STATS, ...((await kv.get<UserStats>(KV_STATS)) ?? {}) };
    const statRows = recs("stats");
    const sharedStats = statRows.find((r) => r.workspace_id === "shared");
    const cloudStats = sharedStats ? (sharedStats.payload as UserStats) : sumStats(statRows.map((r) => r.payload as UserStats));
    const stats = mergeStats(localStats, cloudStats, events.all.reduce((s, e) => s + e.xp, 0));
    await kv.set(KV_STATS, stats);

    const cloudPrefs = recs("garden_prefs")[0];
    const prefsAt = ledger.stamps.prefs ?? "";
    let pushPrefs: boolean = Boolean(readJson(LS.gardenBg)) && !cloudPrefs;
    if (cloudPrefs && (cloudPrefs.updated_at as string) > prefsAt) localStorage.setItem(LS.gardenBg, JSON.stringify(cloudPrefs.payload));
    else if (cloudPrefs && prefsAt > (cloudPrefs.updated_at as string)) pushPrefs = true;

    // Content folders: one record, the newer edit wins (like the background prefs).
    const cloudFolders = recs("content_folders")[0];
    const foldersAt = ledger.stamps.folders ?? "";
    let pushFolders: boolean = Boolean(readJson(LS.folders)) && !cloudFolders;
    if (cloudFolders && (cloudFolders.updated_at as string) > foldersAt) localStorage.setItem(LS.folders, JSON.stringify(cloudFolders.payload));
    else if (cloudFolders && foldersAt > (cloudFolders.updated_at as string)) pushFolders = true;

    // --- weekly gardens --------------------------------------------------------
    const sharedWeeks = weekRows.filter((r) => r.workspace_id === "shared");
    const cloudWeeks = sharedWeeks.length
      ? Object.fromEntries(sharedWeeks.map((r) => [r.week_key as string, fromWeekRow(r)]))
      : sumWeeks([...new Set(weekRows.map((r) => r.workspace_id as string))].map((ws) => Object.fromEntries(weekRows.filter((r) => r.workspace_id === ws).map((r) => [r.week_key as string, fromWeekRow(r)]))));
    const weeks = mergeWeeks(loadWeeks(), cloudWeeks);
    replaceWeeks(weeks);

    // --- settings (newer edit wins) ---------------------------------------------
    const cs = (settingsRow.data as Row | null) ?? null;
    const localAt = settingsUpdatedAt() ?? "";
    const cloudAt = (cs?.settings_updated_at as string | null) ?? "";
    let pushSettings = !cs?.settings_json;
    if (cs?.settings_json && cloudAt > localAt) useSettings.getState().replaceFromCloud(cs.settings_json as Partial<UserSettings>, cloudAt);
    else if (localAt > cloudAt) pushSettings = true;

    // --- push the merged state ---------------------------------------------------
    const totalSeconds = attempts.all.reduce((s, a) => s + (a.durationMs ?? 0), 0) / 1000;
    const rows: Row[] = [
      record(userId, "garden", "main", garden),
      record(userId, "stats", "main", stats),
      ...attempts.onlyA.map((a) => record(userId, "attempt", a.id, a, a.createdAt)),
      ...events.onlyA.map((e) => record(userId, "xp_event", e.id, e, e.createdAt)),
    ];
    if (pushPrefs) rows.push(record(userId, "garden_prefs", "main", readJson(LS.gardenBg), prefsAt || new Date().toISOString()));
    if (pushFolders) rows.push(record(userId, "content_folders", "main", readJson(LS.folders) ?? [], foldersAt || new Date().toISOString()));
    await upsertAll(sb, "user_sync_records", rows, "user_id,kind,id");
    await upsertAll(sb, "user_stats", [toStatsRow(stats, userId, totalSeconds)], "user_id");
    await upsertAll(sb, "weekly_gardens", Object.values(weeks).map((w) => toWeekRow(w, userId)), "user_id,week_key");
    if (pushSettings) await this.pushSettings();

    updateLedger((l) => {
      l.dirty = { content: [], sentences: [], saved: [], blobs: [] };
    });
    await reloadStores();
  }

  // ---------------------------------------------------------------------------
  // Incremental push (600 ms after each local change)
  // ---------------------------------------------------------------------------

  private async flush() {
    const l = readLedger();
    // Clear first: changes made while this push runs are queued again, never lost.
    updateLedger((x) => {
      x.dirty = { content: [], sentences: [], saved: [], blobs: [] };
      x.tombstones = { content: [], saved: [] };
    });
    try {
      const { sb } = this;
      if (l.tombstones.saved.length) check(await sb.from("saved_items").delete().in("id", l.tombstones.saved));
      if (l.tombstones.content.length) {
        check(await sb.from("content_items").delete().in("id", l.tombstones.content));
        for (const id of l.tombstones.content) this.cloudContent.delete(id);
      }
      await this.pushContent(l.dirty.content, l.dirty.sentences);
      if (l.dirty.saved.length) {
        const db = await userDb();
        const items = (await Promise.all(l.dirty.saved.map((id) => db.get("saved_items", id)))).filter((x): x is SavedItem => Boolean(x));
        await this.pushSaved(items);
      }
      await this.pushBlobs(l.dirty.blobs);
    } catch (err) {
      // Put everything back so the next attempt (online / next change / Đồng bộ ngay) retries it.
      updateLedger((x) => {
        for (const k of ["content", "sentences", "saved"] as const) x.dirty[k] = [...new Set([...x.dirty[k], ...l.dirty[k]])];
        x.dirty.blobs = [...new Set([...x.dirty.blobs, ...l.dirty.blobs])];
        x.tombstones.saved = [...new Set([...x.tombstones.saved, ...l.tombstones.saved])];
        x.tombstones.content = [...new Set([...x.tombstones.content, ...l.tombstones.content])];
      });
      throw err;
    }
  }

  private async pushContent(contentIds: string[], sentenceContentIds: string[]) {
    if (!contentIds.length && !sentenceContentIds.length) return;
    const db = await userDb();
    const ids = [...new Set([...contentIds, ...sentenceContentIds])];
    const items = (await Promise.all(ids.map((id) => db.get("content_items", id)))).filter((x): x is ContentItem => Boolean(x));
    await upsertAll(this.sb, "content_items", items.map((c) => toContentRow(c, this.userId)));
    for (const c of items) this.cloudContent.add(c.id);
    const withSentences = items.filter((c) => sentenceContentIds.includes(c.id));
    for (const c of withSentences) {
      const sentences = await db.getAllFromIndex("content_sentences", "byContentSeq", IDBKeyRange.bound([c.id, 0], [c.id, Number.MAX_SAFE_INTEGER]));
      await upsertAll(this.sb, "content_sentences", sentences.map(toSentenceRow));
    }
  }

  private async pushSaved(items: SavedItem[]) {
    if (!items.length) return;
    // A saved line whose source text isn't in the cloud keeps its own copy of everything it needs.
    const rows = items.map((s) => {
      const known = s.contentId != null && this.cloudContent.has(s.contentId);
      return toSavedRow({ ...s, contentId: known ? s.contentId : null, sentenceId: known ? s.sentenceId : null }, this.userId);
    });
    await upsertAll(this.sb, "saved_items", rows);
    const search = items.map((s) => toSearchRow(s, this.userId)).filter((r): r is Row => Boolean(r));
    await upsertAll(this.sb, "saved_item_search", search);
  }

  private async pushSettings() {
    const at = settingsUpdatedAt() ?? new Date().toISOString();
    await upsertAll(this.sb, "user_settings", [{ user_id: this.userId, settings_json: useSettings.getState().settings, settings_updated_at: at }], "user_id");
  }

  private async pushBlobs(blobs: BlobKind[]) {
    if (!blobs.length) return;
    const { sb, userId } = this;
    const rows: Row[] = [];
    if (blobs.includes("garden")) rows.push(record(userId, "garden", "main", (await kv.get<GardenProject[]>(KV_GARDEN)) ?? []));
    if (blobs.includes("prefs")) rows.push(record(userId, "garden_prefs", "main", readJson(LS.gardenBg), readLedger().stamps.prefs));
    if (blobs.includes("folders")) rows.push(record(userId, "content_folders", "main", readJson(LS.folders) ?? [], readLedger().stamps.folders));
    if (blobs.includes("stats") || blobs.includes("attempts")) {
      const db = await userDb();
      const stats = { ...DEFAULT_STATS, ...((await kv.get<UserStats>(KV_STATS)) ?? {}) };
      rows.push(record(userId, "stats", "main", stats));
      // Attempts / XP events are append-only: send the recent ones (the upsert is idempotent).
      const since = new Date(Date.now() - 2 * 86_400_000).toISOString();
      const attempts = (await db.getAll("speaking_attempts")).filter((a) => a.createdAt >= since);
      const events = (await db.getAll("xp_events")).filter((e) => e.createdAt >= since);
      rows.push(...attempts.map((a) => record(userId, "attempt", a.id, a, a.createdAt)), ...events.map((e) => record(userId, "xp_event", e.id, e, e.createdAt)));
      const all = await db.getAll("speaking_attempts");
      await upsertAll(sb, "user_stats", [toStatsRow(stats, userId, all.reduce((s, a) => s + (a.durationMs ?? 0), 0) / 1000)], "user_id");
    }
    if (rows.length) await upsertAll(sb, "user_sync_records", rows, "user_id,kind,id");
    if (blobs.includes("weeks")) await upsertAll(sb, "weekly_gardens", Object.values(loadWeeks()).map((w) => toWeekRow(w, userId)), "user_id,week_key");
    if (blobs.includes("settings")) await this.pushSettings();
  }
}
