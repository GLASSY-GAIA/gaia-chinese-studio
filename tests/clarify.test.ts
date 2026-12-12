import { describe, expect, it } from "vitest";
import { STORIES } from "@/data/stories";
import { clarifySetting, forNpc } from "@/lib/story/clarify";
import type { NpcId, StoryEvent, StoryLine } from "@/types/story";

function events(): { story: string; e: StoryEvent }[] {
  const out: { story: string; e: StoryEvent }[] = [];
  for (const s of STORIES) for (const l of s.levels()) for (const c of l.arcs) for (const e of c.events) out.push({ story: s.id, e });
  return out;
}

function confusedLines(e: StoryEvent): string[] {
  const lines: string[] = [];
  for (const v of e.variants) {
    lines.push(v.npcFollowUpConfused.chinese);
    for (const t of v.turns ?? []) lines.push(t.npcFollowUpConfused.chinese);
  }
  return lines;
}

describe("low-score clarification fits the scene", () => {
  const all = events();

  it("covers every story", () => {
    expect(new Set(all.map((x) => x.story)).size).toBe(STORIES.length);
  });

  it("only restaurants and shops blame the noise in the shop (店里)", () => {
    const bad = all.filter(({ e }) => {
      const set = clarifySetting(e.backgroundId);
      return set !== "restaurant" && set !== "shop" && confusedLines(e).some((z) => z.includes("店里"));
    });
    expect(bad.map(({ e }) => e.id)).toEqual([]);
  });

  it("no station, car, street or call scene mentions the shop or the restaurant", () => {
    const bad = all.filter(({ e }) => {
      const set = clarifySetting(e.backgroundId);
      if (!["station", "car", "street", "rain", "airport", "call", "stage", "office"].includes(set)) return false;
      return confusedLines(e).some((z) => /店里|客人多|店/.test(z));
    });
    expect(bad.map(({ e }) => e.id)).toEqual([]);
  });

  it("metro phone calls talk about the signal", () => {
    const md = STORIES.find((s) => s.stage === "metro")!;
    const calls = md.levels().flatMap((l) => l.arcs.flatMap((c) => c.events)).filter((e) => e.npcId === "didi_support");
    expect(calls.length).toBeGreaterThan(0);
    for (const e of calls) expect(confusedLines(e).some((z) => /信号|断断续续/.test(z))).toBe(true);
  });

  it("friends and coworkers say 你, not 您", () => {
    const line: StoryLine = { chinese: "您可以再说一遍吗？", pinyin: "", translationsByLang: {} };
    expect(forNpc(line, "colleague_xiaoli" as NpcId).chinese).toBe("你可以再说一遍吗？");
    expect(forNpc(line, "metro_staff" as NpcId).chinese).toBe("您可以再说一遍吗？");
  });
});
