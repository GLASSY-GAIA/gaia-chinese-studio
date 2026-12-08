import type { GardenProject } from "../garden/engine";
import type { WeekRecord } from "../garden/weekly";
import { mergeGarden } from "../sync/merge";
import type { ContentItem, ContentSentence, SavedItem, SpeakingAttempt, TranslationsByLang, UserStats, XpEventRecord } from "../types/domain";
import { scoped, WORKSPACES, type WorkspaceId } from "../workspace/workspace";

/*
 * One-time move from per-workspace storage to the shared store (gaia_studio_shared_*).
 *
 * Before: every workspace had its own database (gaia_studio_db in vi, gaia_studio_${ws}_db
 * elsewhere) and its own localStorage keys. After: one database and one set of keys for content,
 * folders, saved items, SRS, attempts, stats and weekly gardens; translations are kept per language
 * (translationsByLang), so nothing a workspace wrote is lost.
 *
 * Merging is pure (mergeWorkspaceDumps) and idempotent: the same sources always give the same
 * records with the same ids, so an interrupted run simply runs again. Old data is never deleted.
 *
 *   content   same id → one item; same text (and same video) in two workspaces → one item, the
 *             duplicate's sentences fold into the kept item's by position, saved items re-pointed
 *   sentences translationsByLang[ws] ← viTranslation of the workspace it came from
 *   saved     same id, or same text + source + clip start → one item; translations, tags, notes
 *             and the most-practised SRS schedule kept
 *   attempts / XP events / TTS audio: union; stats and weekly gardens: summed across workspaces
 */

export interface WorkspaceDump {
  ws: WorkspaceId;
  content: ContentItem[];
  sentences: ContentSentence[];
  saved: SavedItem[];
  attempts: SpeakingAttempt[];
  xp: XpEventRecord[];
  tts: Array<{ hash: string }>;
  media: Array<{ contentId: string }>;
  kv: Array<{ key: string; value: unknown }>;
}

export interface SharedData {
  content: ContentItem[];
  sentences: ContentSentence[];
  saved: SavedItem[];
  attempts: SpeakingAttempt[];
  xp: XpEventRecord[];
  tts: Array<{ hash: string }>;
  media: Array<{ contentId: string }>;
  kv: Array<{ key: string; value: unknown }>;
}

export const normText = (s: string) => s.replace(/[\s　]+/g, "").normalize("NFKC");
const contentKey = (c: ContentItem) => `${c.type}|${c.youtubeVideoId || c.bilibiliBvid || ""}|${normText(c.rawText ?? "")}`;
const savedDedupeKey = (s: SavedItem) =>
  s.itemType === "vocab" && s.headword ? `vocab|${s.headword}` : `${s.itemType}|${normText(s.rawText)}|${s.youtubeVideoId || s.bilibiliBvid || ""}|${s.clipStartMs ?? ""}`;

const newer = (a?: string, b?: string) => (a ?? "") >= (b ?? "");

function addTranslation(map: TranslationsByLang, src: Partial<Record<WorkspaceId, string>>, ws: WorkspaceId, text: string | null | undefined, source?: string) {
  const t = text?.trim();
  if (!t || source === "mock") return;
  // The learner's own wording beats any machine result for the same language.
  if (map[ws] && src[ws] === "user" && source !== "user") return;
  map[ws] = t;
  src[ws] = source ?? "unknown";
}

/** A record from workspace ws in the shared shape (translations keyed by language). */
export function sentenceFrom(s: ContentSentence, ws: WorkspaceId): ContentSentence {
  if (s.translationsByLang) return s;
  const map: TranslationsByLang = {};
  const src: Partial<Record<WorkspaceId, string>> = {};
  addTranslation(map, src, ws, s.viTranslation, s.viTranslationSource);
  return { ...s, translationsByLang: map, ...(Object.keys(src).length ? { translationSourcesByLang: src } : {}), glossLang: s.glossLang ?? ws };
}

export function savedFrom(s: SavedItem, ws: WorkspaceId): SavedItem {
  if (s.translationsByLang) return s;
  const t = s.viTranslation?.trim();
  return { ...s, translationsByLang: t ? { [ws]: t } : {} };
}

function mergeSentence(a: ContentSentence, b: ContentSentence): ContentSentence {
  const map = { ...(a.translationsByLang ?? {}) };
  const src = { ...(a.translationSourcesByLang ?? {}) };
  for (const [ws, text] of Object.entries(b.translationsByLang ?? {}) as Array<[WorkspaceId, string]>) {
    if (!map[ws] || (b.translationSourcesByLang?.[ws] === "user" && src[ws] !== "user")) {
      map[ws] = text;
      const s = b.translationSourcesByLang?.[ws];
      if (s) src[ws] = s;
    }
  }
  return { ...a, translationsByLang: map, ...(Object.keys(src).length ? { translationSourcesByLang: src } : {}) };
}

function mergeSavedItems(a: SavedItem, b: SavedItem): SavedItem {
  const map = { ...(b.translationsByLang ?? {}), ...(a.translationsByLang ?? {}) };
  for (const ws of b.userEditedLangs ?? []) if (b.translationsByLang?.[ws]) map[ws] = b.translationsByLang[ws];
  const edited = [...new Set([...(a.userEditedLangs ?? []), ...(b.userEditedLangs ?? [])])];
  const srs = (a.srs?.attempts ?? 0) >= (b.srs?.attempts ?? 0) ? (a.srs ?? b.srs) : b.srs;
  const rank = { new: 0, needs_practice: 1, strong: 2 } as const;
  const notes = [a.notes, b.notes].map((n) => n?.trim()).filter(Boolean);
  return {
    ...(newer(a.updatedAt ?? a.createdAt, b.updatedAt ?? b.createdAt) ? a : b),
    id: a.id,
    contentId: a.contentId ?? b.contentId,
    sentenceId: a.sentenceId ?? b.sentenceId,
    translationsByLang: map,
    ...(edited.length ? { userEditedLangs: edited } : {}),
    tags: [...new Set([...(a.tags ?? []), ...(b.tags ?? [])])],
    notes: [...new Set(notes)].join("\n"),
    masteryStatus: rank[a.masteryStatus] >= rank[b.masteryStatus] ? a.masteryStatus : b.masteryStatus,
    srs: srs ?? null,
    thumbnailUrl: a.thumbnailUrl ?? b.thumbnailUrl,
    createdAt: a.createdAt <= b.createdAt ? a.createdAt : b.createdAt,
  };
}

/** Stats of several workspaces: totals add up, streaks take the best. */
export function sumStats(list: UserStats[]): UserStats | null {
  if (!list.length) return null;
  const last = list.reduce((m, s) => ((s.lastActiveDate ?? "") > (m ?? "") ? s.lastActiveDate : m), null as string | null);
  const today = list.filter((s) => s.lastActiveDate === last);
  return {
    ...list[0],
    lifetimeXp: list.reduce((n, s) => n + (s.lifetimeXp || 0), 0),
    dailyXp: today.reduce((n, s) => n + (s.dailyXp || 0), 0),
    dailySpeakingSeconds: today.reduce((n, s) => n + (s.dailySpeakingSeconds || 0), 0),
    currentStreak: Math.max(...today.map((s) => s.currentStreak || 0), 0),
    longestStreak: Math.max(...list.map((s) => s.longestStreak || 0)),
    lastActiveDate: last,
    currentHsk: list.reduce((m, s) => (String(s.currentHsk) > String(m) ? s.currentHsk : m), list[0].currentHsk),
  };
}

/** Weekly archives of several workspaces: a day's seconds and XP add up. */
export function sumWeeks(list: Array<Record<string, WeekRecord>>): Record<string, WeekRecord> {
  const out: Record<string, WeekRecord> = {};
  for (const weeks of list)
    for (const [k, w] of Object.entries(weeks ?? {})) {
      const o = out[k];
      if (!o) {
        out[k] = { ...w, days: { ...w.days } };
        continue;
      }
      for (const [d, v] of Object.entries(w.days ?? {})) {
        const ov = o.days[d];
        o.days[d] = ov ? { seconds: ov.seconds + v.seconds, xp: ov.xp + v.xp } : v;
      }
      o.sentences += w.sentences;
      o.bestStreak = Math.max(o.bestStreak, w.bestStreak);
      if (w.updatedAt > o.updatedAt) {
        o.garden = w.garden;
        o.updatedAt = w.updatedAt;
      }
      if (w.scene && (!o.scene || w.scene.updatedAt > o.scene.updatedAt)) o.scene = w.scene;
    }
  return out;
}

/** kv keys that carry a workspace's language: settings and the sentence translation cache. */
export function sharedKvKey(key: string, ws: WorkspaceId): string {
  if (key === "settings") return scoped("settings", ws);
  if (ws !== "vi" && /^tr:[0-9a-f]{16}$/.test(key)) return `tr:${ws}:${key.slice(3)}`;
  return key;
}

export function mergeWorkspaceDumps(dumps: WorkspaceDump[]): SharedData {
  const content = new Map<string, ContentItem>();
  const byKey = new Map<string, string>();
  const contentRemap = new Map<string, string>();
  const sentences = new Map<string, ContentSentence>();
  const sentenceRemap = new Map<string, string>();
  const saved = new Map<string, SavedItem>();
  const savedByKey = new Map<string, string>();
  const attempts = new Map<string, SpeakingAttempt>();
  const xp = new Map<string, XpEventRecord>();
  const tts = new Map<string, { hash: string }>();
  const media = new Map<string, { contentId: string }>();
  const kv = new Map<string, unknown>();
  const stats: UserStats[] = [];
  const gardens: GardenProject[][] = [];

  for (const d of dumps) {
    // Content: same id merges; same text (same video) in another workspace is the same lesson.
    const bySeq = new Map<string, ContentSentence[]>();
    for (const s of d.sentences) bySeq.set(s.contentId, [...(bySeq.get(s.contentId) ?? []), s]);
    for (const c of d.content) {
      const prev = content.get(c.id);
      if (prev) {
        if (!newer(prev.updatedAt, c.updatedAt)) content.set(c.id, { ...c, progressCursor: Math.max(prev.progressCursor ?? 0, c.progressCursor ?? 0) });
        continue;
      }
      const k = contentKey(c);
      const keep = (c.rawText ?? "").trim() ? byKey.get(k) : undefined;
      if (keep) {
        contentRemap.set(c.id, keep);
        // Fold the duplicate's sentences into the kept item's, line by line.
        const kept = [...sentences.values()].filter((s) => s.contentId === keep);
        const at = new Map(kept.map((s) => [s.seqIndex, s]));
        for (const s of bySeq.get(c.id) ?? []) {
          const t = at.get(s.seqIndex);
          if (t && normText(t.rawText) === normText(s.rawText)) {
            sentenceRemap.set(s.id, t.id);
            sentences.set(t.id, mergeSentence(t, sentenceFrom(s, d.ws)));
          }
        }
        const k2 = content.get(keep)!;
        content.set(keep, { ...k2, progressCursor: Math.max(k2.progressCursor ?? 0, c.progressCursor ?? 0) });
        continue;
      }
      content.set(c.id, c);
      if ((c.rawText ?? "").trim()) byKey.set(k, c.id);
    }
    for (const s0 of d.sentences) {
      if (sentenceRemap.has(s0.id) || contentRemap.has(s0.contentId)) continue;
      const s = sentenceFrom(s0, d.ws);
      const prev = sentences.get(s.id);
      sentences.set(s.id, prev ? mergeSentence(prev, s) : s);
    }

    for (const s0 of d.saved) {
      const s1 = savedFrom(s0, d.ws);
      const s: SavedItem = {
        ...s1,
        contentId: s1.contentId ? (contentRemap.get(s1.contentId) ?? s1.contentId) : s1.contentId,
        sentenceId: s1.sentenceId ? (sentenceRemap.get(s1.sentenceId) ?? s1.sentenceId) : s1.sentenceId,
      };
      const k = savedDedupeKey(s);
      const id = saved.has(s.id) ? s.id : savedByKey.get(k);
      if (id) saved.set(id, mergeSavedItems(saved.get(id)!, s));
      else {
        saved.set(s.id, s);
        savedByKey.set(k, s.id);
      }
    }

    for (const a of d.attempts) if (!attempts.has(a.id)) attempts.set(a.id, a.contentId ? { ...a, contentId: contentRemap.get(a.contentId) ?? a.contentId } : a);
    for (const e of d.xp) if (!xp.has(e.id)) xp.set(e.id, e);
    for (const t of d.tts) if (!tts.has(t.hash)) tts.set(t.hash, t);
    for (const m of d.media) {
      const id = contentRemap.get(m.contentId) ?? m.contentId;
      if (!media.has(id)) media.set(id, { ...m, contentId: id });
    }
    for (const { key, value } of d.kv) {
      if (key === "stats") stats.push(value as UserStats);
      else if (key === "garden") gardens.push((value as GardenProject[]) ?? []);
      else if (key.startsWith("migrated")) continue;
      else {
        const k = sharedKvKey(key, d.ws);
        if (!kv.has(k)) kv.set(k, value);
      }
    }
  }

  const s = sumStats(stats);
  if (s) kv.set("stats", s);
  if (gardens.length) kv.set("garden", gardens.reduce((acc, g) => mergeGarden(acc, g), [] as GardenProject[]));
  return {
    content: [...content.values()],
    sentences: [...sentences.values()],
    saved: [...saved.values()],
    attempts: [...attempts.values()],
    xp: [...xp.values()],
    tts: [...tts.values()],
    media: [...media.values()],
    kv: [...kv.entries()].map(([key, value]) => ({ key, value })),
  };
}

// ---------------------------------------------------------------- localStorage

/** Shared localStorage key ← the per-workspace key it replaces (vi kept the plain name). */
export const SHARED_LS_SOURCES: Array<{ key: string; legacy: string; kind: "weeks" | "folders" | "list" | "first" }> = [
  { key: "gaia_studio_shared_weekly_gardens", legacy: "gaia_studio_weekly_gardens", kind: "weeks" },
  { key: "gaia_studio_shared_folders", legacy: "gaia_studio_folders", kind: "folders" },
  { key: "gaia_studio_shared_celebrated", legacy: "gaia_studio_celebrated", kind: "list" },
  { key: "gaia_studio_shared_goal_celebrated", legacy: "gaia_studio_goal_celebrated", kind: "first" },
  { key: "gaia_studio_shared_garden_bg", legacy: "gaia_studio_garden_bg", kind: "first" },
];

const parse = (v: string | null): unknown => {
  try {
    return v == null ? null : JSON.parse(v);
  } catch {
    return v;
  }
};

/** Merge every workspace's localStorage value into the shared key (once; an existing shared value is kept). */
export function migrateSharedLocalStorage(store: Pick<Storage, "getItem" | "setItem"> | undefined = typeof localStorage === "undefined" ? undefined : localStorage): number {
  if (!store) return 0;
  let moved = 0;
  try {
    for (const { key, legacy, kind } of SHARED_LS_SOURCES) {
      if (store.getItem(key) !== null) continue;
      const raw = WORKSPACES.map((ws) => store.getItem(scoped(legacy, ws))).filter((v): v is string => v !== null);
      if (!raw.length) continue;
      const vals = raw.map(parse);
      let out: unknown;
      if (kind === "weeks") out = sumWeeks(vals as Array<Record<string, WeekRecord>>);
      else if (kind === "folders") {
        const byId = new Map<string, { id: string }>();
        for (const list of vals) for (const f of Array.isArray(list) ? (list as Array<{ id: string }>) : []) if (!byId.has(f.id)) byId.set(f.id, f);
        out = [...byId.values()];
      } else if (kind === "list") out = [...new Set(vals.flatMap((v) => (Array.isArray(v) ? v : [])))];
      else {
        // vi first (WORKSPACES order puts en first; prefer the original workspace's choice).
        const vi = store.getItem(legacy);
        store.setItem(key, vi ?? raw[0]);
        moved++;
        continue;
      }
      store.setItem(key, JSON.stringify(out));
      moved++;
    }
  } catch {
    /* private mode */
  }
  return moved;
}
