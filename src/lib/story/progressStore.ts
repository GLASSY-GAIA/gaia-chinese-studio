"use client";
import { create } from "zustand";
import { annotateRaw } from "@/lib/nlp/ensure";
import { sentencePinyin } from "@/lib/nlp/annotate";
import { useSaved } from "@/lib/state/saved";
import type { ContentSentence } from "@/lib/types/domain";
import type { StoryMeta } from "@/data/stories/types";
import type { HskStage, MemoryPatch, StoryLevel, StoryProgress } from "@/types/story";
import { applyRewards, type Earned } from "./rewards";
import { applyMemory, emptyMemory } from "./scenarioMemory";
import { emptyProgress, parseProgress, recordCompletion, STORY_PROGRESS_KEY } from "./storyEngine";

/** Story progress (completions, best scores, Needs Practice, QA unlock), kept in localStorage. */
interface StoryProgressState {
  progress: StoryProgress;
  hydrated: boolean;
  hydrate(): void;
  complete(eventId: string, score: number | null, needsPractice: boolean): void;
  setUnlockAll(on: boolean): void;
  setLast(eventId: string): void;
  reset(): void;
  /** Mark a restaurant area as explored (🗺️). */
  exploreZone(zone: string): void;
  /** Write to scenario memory. */
  remember(patch: MemoryPatch | undefined): void;
  /** Award arc coins/cards and achievements after a completion; returns what was just earned. */
  reward(story: Pick<StoryMeta, "cards" | "achievements">, levels: StoryLevel[]): Earned;
}

function persist(p: StoryProgress) {
  try {
    localStorage.setItem(STORY_PROGRESS_KEY, JSON.stringify(p));
  } catch {
    /* private mode: progress lives for the session */
  }
}

export const useStoryProgress = create<StoryProgressState>((set, get) => ({
  progress: emptyProgress(),
  hydrated: false,
  hydrate() {
    if (get().hydrated || typeof window === "undefined") return;
    set({ progress: parseProgress(localStorage.getItem(STORY_PROGRESS_KEY)), hydrated: true });
  },
  complete(eventId, score, needsPractice) {
    const progress = recordCompletion(get().progress, eventId, score, needsPractice);
    set({ progress });
    persist(progress);
  },
  setUnlockAll(on) {
    const progress = { ...get().progress, unlockAll: on };
    set({ progress });
    persist(progress);
  },
  setLast(eventId) {
    const progress = { ...get().progress, lastEventId: eventId };
    set({ progress });
    persist(progress);
  },
  reset() {
    const progress = { ...emptyProgress(), unlockAll: get().progress.unlockAll };
    set({ progress });
    persist(progress);
  },
  exploreZone(zone) {
    const p = get().progress;
    if (p.exploredZones?.includes(zone)) return;
    const progress = { ...p, exploredZones: [...(p.exploredZones ?? []), zone] };
    set({ progress });
    persist(progress);
  },
  remember(patch) {
    if (!patch) return;
    const p = get().progress;
    const progress = { ...p, memory: applyMemory(p.memory ?? emptyMemory(), patch) };
    set({ progress });
    persist(progress);
  },
  reward(story, levels) {
    const { progress, earned } = applyRewards(get().progress, story, levels);
    set({ progress });
    persist(progress);
    return earned;
  },
}));

/* ------------------------------------------------------------------ sentences & snippets */

/** Every story's saved lines share one content id (SAVED links it to /story). */
export const STORY_CONTENT_ID = "story-haidilao";
export const STORY_SOURCE = "Story · Haidilao";

/** The story being played: its source label and tag go on saved snippets ("Story · Meiyijia", #meiyijia). */
let active = { source: STORY_SOURCE, tag: "haidilao" };
export function setActiveStory(meta: { source: string; tag: string }) {
  active = { source: meta.source, tag: meta.tag };
}
export const storySource = () => active.source;

const sentenceCache = new Map<string, ContentSentence>();

/** A ContentSentence for a story line, so the speaking engine, the dictionary and SAVED all work on it. */
export function storySentence(key: string, chinese: string, translation: string | null): ContentSentence {
  const id = `story:${key}`;
  const cacheKey = `${id}|${chinese}|${translation ?? ""}`;
  const hit = sentenceCache.get(cacheKey);
  if (hit) return hit;
  const tokens = annotateRaw(chinese);
  const s: ContentSentence = {
    id,
    contentId: STORY_CONTENT_ID,
    seqIndex: 0,
    paragraphIndex: 0,
    rawText: chinese,
    startChar: 0,
    endChar: chinese.length,
    startMs: null,
    endMs: null,
    tokens,
    pinyinText: sentencePinyin(tokens),
    viTranslation: translation,
    viTranslationSource: translation ? "story" : undefined,
  };
  sentenceCache.set(cacheKey, s);
  return s;
}

/** Saved item id for a story line, if it is in SAVED. */
export function savedStoryItem(sentenceId: string): string | undefined {
  return useSaved.getState().bySentence[sentenceId];
}

/**
 * ♥ Save Snippet: the Chinese line, its pinyin, the workspace translation, an [HSK n] tag and the
 * "Story · Haidilao" source go into SAVED, which also feeds SPEAKING SRS review. Toggling again
 * removes it. needsPractice marks lines that went to review after three unclear takes.
 */
export async function toggleStorySnippet(s: ContentSentence, level: HskStage, opts: { needsPractice?: boolean; forceOn?: boolean; frame?: string | null } = {}): Promise<boolean> {
  const saved = useSaved.getState();
  if (!saved.loaded) await saved.load();
  const existing = savedStoryItem(s.id);
  if (existing && opts.forceOn) {
    if (opts.needsPractice) await useSaved.getState().update(existing, { masteryStatus: "needs_practice", tags: withTags(useSaved.getState().items.find((i) => i.id === existing)?.tags ?? [], level, true), ...(opts.frame ? { frameImageUrl: opts.frame } : {}) });
    return true;
  }
  const on = await useSaved.getState().toggleSentence(s, active.source);
  if (!on) return false;
  const id = savedStoryItem(s.id);
  if (id)
    await useSaved.getState().update(id, {
      tags: withTags([], level, Boolean(opts.needsPractice)),
      ...(opts.needsPractice ? { masteryStatus: "needs_practice" as const } : {}),
      ...(opts.frame ? { frameImageUrl: opts.frame } : {}),
    });
  return true;
}

function withTags(tags: string[], level: HskStage, needs: boolean): string[] {
  const out = new Set([...tags, `hsk${level}`, "story", active.tag]);
  if (needs) out.add("needs-practice");
  return [...out];
}
