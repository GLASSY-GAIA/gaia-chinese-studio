"use client";
import { withPinyin } from "../nlp/ensure";
import { create } from "zustand";
import { getRepository, newId } from "../storage/repository";
import { DEFAULT_POST_ROLL_MS, DEFAULT_PRE_ROLL_MS } from "../video/clip";
import { dictSensesFor } from "../save/dict-senses";
import { buildSearchDoc } from "../save/search";
import { complexityOf, masteryFor, scheduleAfterScore, type SrsOutcome } from "../srs/speaking";
import type { ContentSentence, SavedItem, SrsSchedule, Token } from "../types/domain";
import { useSettings } from "./settings";
import { useVideo } from "./video";

/**
 * Saved items with optimistic toggling: UI flips instantly, persistence
 * happens in the background and is rolled back on failure.
 */

interface SavedState {
  items: SavedItem[];
  bySentence: Record<string, string>; // sentenceId -> savedItemId
  byHeadword: Record<string, string>;
  loaded: boolean;
  load(): Promise<void>;
  toggleSentence(s: ContentSentence, sourceTitle: string | null): Promise<boolean>;
  toggleVocab(t: Token, s: ContentSentence, sourceTitle: string | null): Promise<boolean>;
  remove(id: string): Promise<void>;
  update(id: string, patch: Partial<SavedItem>): Promise<void>;
  /** Items already stored elsewhere (background translation): replace them in memory only. */
  absorb(updated: SavedItem[]): void;
  /**
   * Commit a speaking score to the item's SRS schedule. `base` is the schedule before this
   * study visit, so "Thử lại" replaces the visit's score instead of stacking attempts.
   */
  recordPractice(id: string, score: number, base?: SrsSchedule | null): Promise<SrsOutcome | null>;
  /** Store search documents for items saved before Phase 4, once their sentences are loaded. */
  indexMissing(sentences: Record<string, ContentSentence>): Promise<void>;
}

/** Tags / notes / title edits keep the stored search document in step. */
function withFreshSearch(item: SavedItem): SavedItem {
  if (!item.search) return item;
  return { ...item, search: { ...item.search, tags: item.tags.map((t) => t.toLowerCase()), notes: item.notes.toLowerCase(), sourceTitle: item.sourceTitle ?? "" } };
}

const index = (items: SavedItem[]) => ({
  // A subtitle line saved from VIDEO is a video_snippet; it counts as "this sentence is saved".
  bySentence: Object.fromEntries(
    items.filter((i) => (i.itemType === "sentence" || i.itemType === "video_snippet") && i.sentenceId).map((i) => [i.sentenceId!, i.id]),
  ),
  byHeadword: Object.fromEntries(items.filter((i) => i.itemType === "vocab" && i.headword).map((i) => [i.headword!, i.id])),
});

export const useSaved = create<SavedState>((set, get) => ({
  items: [],
  bySentence: {},
  byHeadword: {},
  loaded: false,
  async load() {
    if (get().loaded) return;
    const items = await getRepository().listSaved();
    set({ items, ...index(items), loaded: true });
  },
  async toggleSentence(s, sourceTitle) {
    // A merged range has no row of its own: it is found by its clip range and stored without a sentence id.
    const merged = Boolean(s.mergedLineIds?.length);
    const existing = savedFor(get(), s)?.id;
    if (existing) {
      await get().remove(existing);
      return false;
    }
    // Timed lines (VIDEO subtitles) are saved as non-destructive clips: a range, never a file.
    const timed = s.startMs != null && s.endMs != null;
    const snap = timed ? useVideo.getState().snippetFor(s) : null;
    const { clipPreRollMs, clipPostRollMs } = useSettings.getState().settings;
    const item: SavedItem = {
      id: newId(),
      userId: null,
      itemType: timed ? "video_snippet" : "sentence",
      contentId: s.contentId,
      // Merged ĐỌC passages keep their stable merged id (no clip range to find them by).
      sentenceId: merged && timed ? null : s.id,
      headword: null,
      rawText: s.rawText,
      // Every saved line keeps its pinyin, even a cue that reached the screen before annotation.
      pinyin: withPinyin(s).pinyinText,
      viTranslation: s.viTranslation,
      // An edited subtitle translation (line or merged chunk) goes into SAVED as the learner wrote it.
      ...(s.isUserEdited && s.viTranslation ? { isUserEdited: true } : {}),
      // A merged clip remembers every line it covers, so each of those rows shows a filled heart.
      ...(merged && timed ? { cueIds: [...s.mergedLineIds!] } : {}),
      clipStartMs: timed ? s.startMs : null,
      clipEndMs: timed ? s.endMs : null,
      thumbnailUrl: snap?.thumbnail ?? null,
      tags: [],
      notes: "",
      masteryStatus: "new",
      sourceTitle,
      ...(timed
        ? {
            preRollMs: clipPreRollMs ?? DEFAULT_PRE_ROLL_MS,
            postRollMs: clipPostRollMs ?? DEFAULT_POST_ROLL_MS,
            context: snap?.context ?? null,
            ...youTubeSource(s.contentId),
          }
        : {}),
      createdAt: new Date().toISOString(),
    };
    item.search = buildSearchDoc(item, s);
    const prev = get().items;
    const items = [item, ...prev];
    set({ items, ...index(items) });
    try {
      await getRepository().putSaved(item);
    } catch (err) {
      console.error("[saved] rollback", err);
      set({ items: prev, ...index(prev) });
      return false;
    }
    if (timed && !item.thumbnailUrl && s.startMs != null)
      void useVideo
        .getState()
        .thumbnailAt(s.startMs + 200)
        .then((thumb) => {
          if (thumb) void get().update(item.id, { thumbnailUrl: thumb });
        });
    // The scene at the middle of the clip becomes the snippet's card image right away.
    if (timed)
      void import("../video/snippetFrame")
        .then(({ captureFrameOnSave }) => captureFrameOnSave(item, (id, frameImageUrl) => void get().update(id, { frameImageUrl })))
        .catch(() => undefined);
    return true;
  },
  async toggleVocab(t, s, sourceTitle) {
    const existing = get().byHeadword[t.text];
    if (existing) {
      await get().remove(existing);
      return false;
    }
    const item: SavedItem = {
      id: newId(),
      userId: null,
      itemType: "vocab",
      contentId: s.contentId,
      sentenceId: s.id,
      headword: t.text,
      rawText: s.rawText,
      pinyin: t.pinyin.join(" "),
      viTranslation: t.viGloss ?? null,
      clipStartMs: null,
      clipEndMs: null,
      thumbnailUrl: null,
      tags: t.hsk ? [`hsk${t.hsk}`] : [],
      notes: "",
      masteryStatus: "new",
      sourceTitle,
      createdAt: new Date().toISOString(),
    };
    item.search = buildSearchDoc(item, s);
    const prev = get().items;
    const items = [item, ...prev];
    set({ items, ...index(items) });
    try {
      await getRepository().putSaved(item);
    } catch {
      set({ items: prev, ...index(prev) });
      return false;
    }
    return true;
  },
  absorb(updated) {
    if (!updated.length) return;
    const byId = new Map(updated.map((u) => [u.id, u]));
    const items = get().items.map((i) => byId.get(i.id) ?? i);
    set({ items, ...index(items) });
  },
  async update(id, patch) {
    const prev = get().items;
    const cur = prev.find((i) => i.id === id);
    if (!cur) return;
    const next = "tags" in patch || "notes" in patch || "sourceTitle" in patch ? withFreshSearch({ ...cur, ...patch }) : { ...cur, ...patch };
    const items = prev.map((i) => (i.id === id ? next : i));
    set({ items, ...index(items) });
    try {
      await getRepository().putSaved(next);
    } catch {
      set({ items: prev, ...index(prev) });
    }
  },
  async recordPractice(id, score, base) {
    const cur = get().items.find((i) => i.id === id);
    if (!cur) return null;
    const text = cur.itemType === "vocab" ? (cur.headword ?? "") : cur.rawText;
    const { schedule, outcome } = scheduleAfterScore(base === undefined ? cur.srs : base, score, new Date(), { complexity: complexityOf(text) });
    await get().update(id, { srs: schedule, masteryStatus: masteryFor(schedule) });
    return outcome;
  },
  async indexMissing(sentences) {
    if (indexing) return;
    indexing = true;
    try {
      await indexMissingNow(sentences);
    } finally {
      indexing = false;
    }
  },
  async remove(id) {
    const prev = get().items;
    const items = prev.filter((i) => i.id !== id);
    set({ items, ...index(items) });
    try {
      await getRepository().deleteSaved(id);
    } catch {
      set({ items: prev, ...index(prev) });
    }
  },
}));

let indexing = false;
async function indexMissingNow(sentences: Record<string, ContentSentence>) {
  const get = useSaved.getState;
  const set = useSaved.setState;
  const missing = get().items.filter((i) => (!i.search || i.search.viDict === undefined) && i.sentenceId && sentences[i.sentenceId]);
  if (!missing.length) return;
  const docs = new Map<string, NonNullable<SavedItem["search"]>>();
  for (const i of missing) {
    const doc = i.search ?? buildSearchDoc(i, sentences[i.sentenceId!]);
    docs.set(i.id, { ...doc, viDict: await dictSensesFor(doc.tokens).catch(() => "") });
  }
  const items = get().items.map((i) => (docs.has(i.id) ? { ...i, search: docs.get(i.id) } : i));
  set({ items, ...index(items) });
  const repo = getRepository();
  await Promise.all(items.filter((i) => docs.has(i.id)).map((i) => repo.putSaved(i).catch(() => undefined)));
}

/** The saved item for a sentence — a line by its id, a merged VIDEO range by its clip range. */
export function savedFor(st: Pick<SavedState, "items" | "bySentence">, s: ContentSentence): SavedItem | undefined {
  if (s.mergedLineIds?.length && s.startMs != null && s.endMs != null)
    return st.items.find((i) => i.itemType === "video_snippet" && !i.sentenceId && i.contentId === s.contentId && i.clipStartMs === s.startMs && i.clipEndMs === s.endMs);
  const id = st.bySentence[s.id];
  return id ? st.items.find((i) => i.id === id) : undefined;
}

/**
 * Subtitle lines covered by a clip saved from merged lines (Shift+Click), as lineId -> savedItemId.
 * A clip lists its lines in `cueIds`; one saved before that field existed is matched by time:
 * every line of the same video whose [startMs, endMs] lies inside the clip's [clipStartMs, clipEndMs].
 */
export function mergedCoverage(items: SavedItem[], contentId: string | null | undefined, lines: ContentSentence[]): Record<string, string> {
  const out: Record<string, string> = {};
  if (!contentId) return out;
  const clips = items.filter((i) => i.itemType === "video_snippet" && !i.sentenceId && i.contentId === contentId);
  if (!clips.length) return out;
  const known = new Set(lines.map((l) => l.id));
  for (const clip of clips) {
    if (clip.cueIds?.length) {
      for (const id of clip.cueIds) if (known.has(id)) out[id] ??= clip.id;
      continue;
    }
    if (clip.clipStartMs == null || clip.clipEndMs == null) continue;
    for (const l of lines)
      if (l.startMs != null && l.endMs != null && l.startMs >= clip.clipStartMs && l.endMs <= clip.clipEndMs) out[l.id] ??= clip.id;
  }
  return out;
}

/** sourceType/youtubeVideoId of the video being watched, for a clip saved from it. */
function youTubeSource(contentId: string): Pick<SavedItem, "sourceType" | "youtubeVideoId" | "bilibiliBvid" | "bilibiliCid" | "bilibiliPage"> {
  const c = useVideo.getState().content;
  if (c?.id === contentId && c.sourceType === "bilibili" && c.bilibiliBvid)
    return { sourceType: "bilibili", bilibiliBvid: c.bilibiliBvid, bilibiliCid: c.bilibiliCid ?? null, bilibiliPage: c.bilibiliPage ?? 1 };
  return c?.id === contentId && c.sourceType === "youtube" && c.youtubeVideoId ? { sourceType: "youtube", youtubeVideoId: c.youtubeVideoId } : { sourceType: "upload" };
}
