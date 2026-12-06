"use client";
import { create } from "zustand";
import { getRepository, newId } from "../storage/repository";
import { DEFAULT_POST_ROLL_MS, DEFAULT_PRE_ROLL_MS } from "../video/clip";
import { scheduleAfterScore, type SrsOutcome } from "../srs/speaking";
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
  /**
   * Commit a speaking score to the item's SRS schedule. `base` is the schedule before this
   * study visit, so "Thử lại" replaces the visit's score instead of stacking attempts.
   */
  recordPractice(id: string, score: number, base?: SrsSchedule | null): Promise<SrsOutcome | null>;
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
    const existing = get().bySentence[s.id];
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
      sentenceId: s.id,
      headword: null,
      rawText: s.rawText,
      pinyin: s.pinyinText,
      viTranslation: s.viTranslation,
      clipStartMs: timed ? s.startMs : null,
      clipEndMs: timed ? s.endMs : null,
      thumbnailUrl: snap?.thumbnail ?? null,
      tags: [],
      notes: "",
      masteryStatus: "new",
      sourceTitle,
      ...(timed
        ? { preRollMs: clipPreRollMs ?? DEFAULT_PRE_ROLL_MS, postRollMs: clipPostRollMs ?? DEFAULT_POST_ROLL_MS, context: snap?.context ?? null }
        : {}),
      createdAt: new Date().toISOString(),
    };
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
  async update(id, patch) {
    const prev = get().items;
    const cur = prev.find((i) => i.id === id);
    if (!cur) return;
    const next = { ...cur, ...patch };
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
    const { schedule, outcome } = scheduleAfterScore(base === undefined ? cur.srs : base, score);
    await get().update(id, { srs: schedule });
    return outcome;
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
