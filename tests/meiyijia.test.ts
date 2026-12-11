import { describe, expect, it } from "vitest";
import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { INVENTORY, MEIYIJIA_ID, MEIYIJIA_REWARDS, meiyijiaCampaign, meiyijiaNpcRate, ZONES } from "@/data/stories/meiyijiaStory";
import { MEIYIJIA_SLOTS } from "@/data/stories/meiyijia/zones";
import { HOTSPOT_SLOTS, NPC_BOUNDS, NPC_WORD } from "@/data/story/scenes";
import { surfaceAt } from "@/data/story/surfaces";
import { zoneHotspots, servicesFor } from "@/components/story/MeiyijiaStage";
import { parseStoryAudio } from "@/lib/story/audioSettings";
import { choicesFor, validateStory } from "@/lib/story/choiceValidator";
import { feedbackFor } from "@/lib/story/feedbackEngine";
import { storyRewards } from "@/lib/story/rewards";
import { STORY_BEDS, STORY_SFX_FILES } from "@/lib/story/soundscapeEngine";
import { existsSync, readFileSync } from "node:fs";
import { emptyProgress, recordCompletion } from "@/lib/story/storyEngine";
import type { MeiyijiaZoneId } from "@/types/story";

const levels = meiyijiaCampaign();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
const story = storyById(MEIYIJIA_ID);

describe("美宜佳 story", () => {
  it("is registered next to Haidilao with HSK 1–6 only", () => {
    expect(STORIES.map((s) => s.id).slice(0, 2)).toEqual(["haidilao-adventure", MEIYIJIA_ID]);
    expect(levels.map((l) => l.level)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(story.stage).toBe("meiyijia");
    expect(story.soundscape).toBe("meiyijia");
  });

  it("has 13 arcs and 64 events", () => {
    expect(levels.map((l) => l.arcs.length)).toEqual([2, 2, 2, 2, 2, 3]);
    expect(levels.map((l) => l.arcs.reduce((n, a) => n + a.events.length, 0))).toEqual([6, 8, 8, 10, 12, 20]);
    expect(events).toHaveLength(64);
  });

  it("uses unique, prefixed event ids that resolve to this story", () => {
    const all = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.id))));
    expect(new Set(all).size).toBe(all.length);
    for (const e of events) {
      expect(e.id.startsWith("myj-")).toBe(true);
      expect(findStoryEvent(e.id)?.story.id).toBe(MEIYIJIA_ID);
    }
  });

  it("gives every turn at least one right and one authored wrong reply", () => {
    expect(validateStory(levels)).toEqual([]);
    for (const e of events)
      e.variants.forEach((v) => {
        const cs = choicesFor(e, v, levels);
        expect(cs.some((c) => c.isCorrect)).toBe(true);
        expect(cs.some((c) => !c.isCorrect)).toBe(true);
        expect(v.options.some((o) => o.isCorrect === false)).toBe(true);
      });
  });

  it("does not always put the wrong reply last", () => {
    const lastWrong = events.map((e) => choicesFor(e, e.variants[0], levels)).map((cs) => !cs[cs.length - 1].isCorrect);
    expect(lastWrong.some((x) => !x)).toBe(true);
  });

  it("has one speaking NPC, the shop assistant, with a female and a male voice", () => {
    expect(new Set(events.map((e) => e.npcId))).toEqual(new Set(["myj_clerk_f"]));
    expect(NPC_WORD.myj_clerk_f.word).toBe("店员");
    expect(NPC_WORD.myj_clerk_m.word).toBe("店员");
    expect(parseStoryAudio(JSON.stringify({ clerkVoice: "male" })).clerkVoice).toBe("male");
    expect(parseStoryAudio(JSON.stringify({ clerkVoice: "x" })).clerkVoice).toBe("female");
    expect(parseStoryAudio(null).clerkVoice).toBe("female");
  });

  it("speaks slower at HSK 1–2 and faster at HSK 5–6", () => {
    expect(meiyijiaNpcRate(1)).toBeLessThan(1);
    expect(meiyijiaNpcRate(3)).toBe(1);
    expect(meiyijiaNpcRate(6)).toBeGreaterThan(1);
  });

  it("places every hotspot on a real slot, clear of the shop assistant in dialogue", () => {
    for (const e of events) {
      expect(ZONES.map((z) => z.id)).toContain(e.backgroundId);
      for (const h of e.hotspots) {
        if (h.isNpc) continue;
        expect(h.bounds.x + h.bounds.w, `${e.id} ${h.word}`).toBeLessThanOrEqual(NPC_BOUNDS.x + 2);
        expect(h.bounds.y + h.bounds.h).toBeLessThanOrEqual(100);
      }
    }
    for (const z of ZONES) expect(HOTSPOT_SLOTS[z.id]).toBe(MEIYIJIA_SLOTS[z.id]);
  });

  it("covers the 8 zones with products for the store walk", () => {
    expect(ZONES).toHaveLength(8);
    for (const z of ZONES) {
      const hs = zoneHotspots(z.id);
      expect(hs.length, z.id).toBeGreaterThan(2);
      for (const h of hs) expect(h.bounds.x + h.bounds.w).toBeLessThanOrEqual(100);
    }
  });

  it("uses store_explore props whose targets exist", () => {
    const explore = events.filter((e) => e.interactiveProp?.type === "store_explore");
    expect(explore.length).toBeGreaterThanOrEqual(5);
    for (const e of explore) {
      const p = e.interactiveProp!;
      expect(ZONES.map((z) => z.id)).toContain(p.startZone);
      for (const t of p.targets ?? []) expect(INVENTORY.some((i) => i.id === t), t).toBe(true);
    }
  });

  it("keeps the branch inventory schema and never claims verified prices", () => {
    for (const i of INVENTORY) {
      for (const k of ["storeName", "city", "branch", "productName", "category", "size", "price", "promotion", "availability", "source", "verificationDate"] as const) expect(i).toHaveProperty(k);
      expect(i.source).toBe("illustrative");
      expect(i.verificationDate).toBeNull();
      expect(i.storeName).toBe("美宜佳");
    }
  });

  it("stages service statuses, including one not available", () => {
    const statuses = new Set(events.flatMap((e) => Object.values(e.services ?? {})));
    expect(statuses.has("available") && statuses.has("not_available")).toBe(true);
    expect(servicesFor("myj_parcel").map(([s]) => s)).toEqual(expect.arrayContaining(["parcel_pickup", "mobile_topup", "utility_payment"]));
  });

  it("makes every spot of every zone clickable", () => {
    for (const z of ZONES)
      for (const [x, y] of [[2, 2], [50, 50], [97, 97], [30, 90]]) {
        const h = surfaceAt(z.id as MeiyijiaZoneId, x, y);
        expect(h.word.length, `${z.id} ${x},${y}`).toBeGreaterThan(0);
      }
  });

  it("scores four feedback dimensions", () => {
    const e = events[0];
    const best = feedbackFor({ level: 1, wrongPicks: 0, replays: 0, score: 92, needsPractice: false, chosen: { isOptimal: true }, optimal: null, wordsSeen: ["水", "可乐"], event: e });
    expect(best.dims.map((d) => d.dim)).toEqual(["listening", "speaking", "vocabulary", "pragmatics"]);
    expect(best.overall).toBe(3);
    const weak = feedbackFor({ level: 4, wrongPicks: 2, replays: 4, score: null, needsPractice: true, chosen: { isOptimal: false }, optimal: null, wordsSeen: [], event: e });
    expect(weak.dims.every((d) => d.stars <= 2)).toBe(true);
    expect(weak.overall).toBe(1);
  });

  it("awards coins per arc, five badges and the trophy", () => {
    expect(MEIYIJIA_REWARDS.badges.map((b) => b.zh)).toEqual(["便利店探索者", "精明买家", "优惠达人", "独立顾客", "社区生活通"]);
    const arcIds = new Set(levels.flatMap((l) => l.arcs.map((a) => a.id)));
    for (const b of MEIYIJIA_REWARDS.badges) for (const a of b.arcs) expect(arcIds.has(a), a).toBe(true);
    let p = emptyProgress();
    expect(storyRewards(story, p)!.coins).toBe(0);
    for (const e of levels[0].arcs[0].events) p = recordCompletion(p, e.id, 90, false);
    let r = storyRewards(story, p)!;
    expect(r.coins).toBe(50);
    expect(r.badges.find((b) => b.id === "explorer")!.earned).toBe(false);
    for (const e of events) p = recordCompletion(p, e.id, 90, false);
    r = storyRewards(story, p)!;
    expect(r.coins).toBe(13 * 50);
    expect(r.badges.every((b) => b.earned)).toBe(true);
    expect(r.trophy.earned).toBe(true);
    expect(r.trophy.zh).toBe("美宜佳生活达人");
  });

  it("plays recorded sounds that ship with the app and are credited", () => {
    const files = [...Object.values(STORY_SFX_FILES), ...Object.values(STORY_BEDS).flatMap((b) => [b.music, ...b.ambience.map((a) => a.file)])];
    for (const f of new Set(files)) {
      // Story files are relative to /audio/story; a story with its own set (the market) uses absolute paths.
      const path = f.startsWith("/") ? `public${f}` : `public/audio/story/${f}`;
      const credits = readFileSync(path.replace(/[^/]+$/, "CREDITS.md"), "utf8");
      expect(existsSync(path), f).toBe(true);
      expect(credits, f).toContain(f.split("/").pop()!);
    }
    expect(STORY_SFX_FILES.scan).toBe("scan.mp3");
    expect(STORY_SFX_FILES.door_chime).toBe("door.mp3");
  });
});
