import { beforeEach, describe, expect, test } from "vitest";
import { STORIES } from "@/data/stories";
import { choicesFor, choiceIssues } from "@/lib/story/choiceValidator";
import {
  EVENT_PLAYS_KEY,
  fittingTexts,
  npcReplyFor,
  playCountFor,
  recordPlay,
  replayBadgeText,
  replayVariant,
  variantIndexForPlay,
} from "@/lib/story/replayParaphraseEngine";

/** A minimal localStorage so the play counter runs under node. */
function stubStorage() {
  const store = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
    clear: () => store.clear(),
  };
  return store;
}

describe("replay paraphrase engine", () => {
  let store: Map<string, string>;
  beforeEach(() => {
    store = stubStorage();
  });

  test("counts plays per story and event under chinese_studio_event_plays", () => {
    expect(playCountFor("s", "e1")).toBe(0);
    expect(recordPlay("s", "e1")).toBe(1);
    expect(recordPlay("s", "e1")).toBe(2);
    recordPlay("s", "e2");
    expect(playCountFor("s", "e1")).toBe(2);
    expect(JSON.parse(store.get(EVENT_PLAYS_KEY)!)).toEqual({ s: { e1: 2, e2: 1 } });
  });

  test("falls back to the progress count when storage is behind", () => {
    expect(playCountFor("s", "e1", { eventCompletionCount: { e1: 4 } })).toBe(4);
  });

  test("variantIndex = playCount % variants", () => {
    expect([0, 1, 2, 3, 4, 5].map((n) => variantIndexForPlay(n, 3))).toEqual([0, 1, 2, 0, 1, 2]);
    expect(variantIndexForPlay(7, 0)).toBe(0);
  });

  test("badge text names the next replay", () => {
    expect(replayBadgeText(1).vi).toBe("🔄 Cách diễn đạt mới · Lần chơi #2");
    expect(replayBadgeText(1).en).toBe("🔄 New Phrasing · Replay #2");
  });

  for (const story of STORIES) {
    test(`${story.id}: three plays in a row never repeat a reply, and every reply is tagged`, () => {
      for (const level of story.levels())
        for (const arc of level.arcs)
          for (const event of arc.events) {
            const plays = [0, 1, 2].map((n) => replayVariant(event, n));
            expect(plays.map((p) => p.isReplay)).toEqual([false, true, true]);
            for (let i = 0; i < plays.length; i++) {
              const next = plays[(i + 1) % plays.length];
              const shared = fittingTexts(plays[i].variant).filter((t) => fittingTexts(next.variant).includes(t));
              expect(shared, `${event.id} play ${i + 1} → ${((i + 1) % plays.length) + 1}`).toEqual([]);
            }
            for (const { variant } of plays) {
              const choices = choicesFor(event, variant, story.levels());
              expect(choiceIssues(variant.variantId, choices), variant.variantId).toEqual([]);
              for (const o of variant.options) if (o.isCorrect !== false) expect(o.register, `${variant.variantId} ${o.chineseTemplate}`).toBeTruthy();
              for (const o of variant.options) expect(npcReplyFor(variant, o).chinese.length).toBeGreaterThan(0);
            }
          }
    });
  }
});
