import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SECTION_ICON } from "@/components/icons/SectionPixelIcons";
import { billFor, billTotal, orderSelection, sauceSelection } from "@/components/story/InteractiveProps";
import { GLOSSARY } from "@/data/story/glossary";
import { findEvent, haidilaoCampaign } from "@/data/story/haidilaoCampaign";
import { MENU } from "@/data/story/menu";
import {
  AUTO_ADVANCE_LINE,
  emptyProgress,
  initialEventState,
  isArcUnlocked,
  isLevelUnlocked,
  levelStats,
  MAX_FAILS,
  optionChinese,
  parseProgress,
  PASS_SCORE,
  recordCompletion,
  scaffoldingFor,
  storyReducer,
  variantFor,
  variantIndexFor,
} from "@/lib/story/storyEngine";
import type { HskStage, StoryEventState, StoryProgress } from "@/types/story";

const ROOT = join(__dirname, "..");
const levels = haidilaoCampaign();
const ARC_TABLE: Record<number, number> = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 5, 6: 6, 7: 7, 8: 7, 9: 8 };

function toSpeaking(hasProp = false): StoryEventState {
  let s = initialEventState("e", 0, hasProp);
  s = storyReducer(s, { type: "NPC_DONE" });
  if (hasProp) s = storyReducer(s, { type: "PROP_CONFIRM", selection: { zh: "一份精品肥牛", byLang: { en: "a full portion of premium fatty beef" }, ids: ["fatty_beef"] } });
  s = storyReducer(s, { type: "CHOOSE", optionId: "o1" });
  return s;
}
const take = (s: StoryEventState, score: number) => storyReducer(storyReducer(s, { type: "SPEAK_START" }), { type: "SCORED", score });

describe("story engine: the event loop", () => {
  it("runs INTRO → PROP → CHOOSE → SPEAKS → EVALUATE in order", () => {
    let s = initialEventState("e", 0, true);
    expect(s.phase).toBe("INTRO_NPC_SPEAKS");
    s = storyReducer(s, { type: "NPC_DONE" });
    expect(s.phase).toBe("PROP_INTERACTION");
    // Speaking before choosing a line is ignored.
    expect(storyReducer(s, { type: "SPEAK_START" })).toBe(s);
    s = storyReducer(s, { type: "PROP_CONFIRM", selection: { zh: "x", byLang: {}, ids: [] } });
    expect(s.phase).toBe("PLAYER_CHOOSES_RESPONSE");
    s = storyReducer(s, { type: "CHOOSE", optionId: "o1" });
    expect(s.phase).toBe("PLAYER_SPEAKS");
    s = storyReducer(s, { type: "SPEAK_START" });
    expect(s.phase).toBe("EVALUATE_SPEECH");
  });

  it("skips the prop step when the event has none", () => {
    expect(storyReducer(initialEventState("e", 0, false), { type: "NPC_DONE" }).phase).toBe("PLAYER_CHOOSES_RESPONSE");
  });

  it(`a score of ${PASS_SCORE}+ succeeds with a delighted NPC`, () => {
    const s = take(toSpeaking(), PASS_SCORE);
    expect(s.phase).toBe("EVENT_SUCCESS");
    expect(s.expression).toBe("happy_delighted");
    expect(s.npcSays).toBe("success");
    expect(s.completed).toBe(true);
    expect(s.needsPractice).toBe(false);
  });

  it(`a score under ${PASS_SCORE} confuses the NPC and asks for a retry`, () => {
    const s = take(toSpeaking(), PASS_SCORE - 1);
    expect(s.phase).toBe("EVENT_RETRY");
    expect(s.expression).toBe("confused");
    expect(s.npcSays).toBe("confused");
    expect(s.consecutiveFails).toBe(1);
    expect(s.completed).toBe(false);
    // Retrying right away is allowed and can still pass.
    const ok = take(s, 90);
    expect(ok.phase).toBe("EVENT_SUCCESS");
  });

  it(`auto-advances after ${MAX_FAILS} fails and flags Needs Practice`, () => {
    let s = toSpeaking(true);
    for (let i = 0; i < MAX_FAILS - 1; i++) s = take(s, 30);
    expect(s.phase).toBe("EVENT_RETRY");
    s = take(s, 30);
    expect(s.phase).toBe("EVENT_AUTO_ADVANCED");
    expect(s.npcSays).toBe("auto_advance");
    expect(s.needsPractice).toBe(true);
    expect(s.completed).toBe(true);
    expect(AUTO_ADVANCE_LINE.chinese).toBe("没关系，我大概明白您的意思了，我们继续吧！");
  });

  it("noise or mic errors do not count as a fail", () => {
    let s = take(toSpeaking(), 20);
    s = storyReducer(storyReducer(s, { type: "SPEAK_START" }), { type: "UNSCORED" });
    expect(s.phase).toBe("EVENT_RETRY");
    expect(s.consecutiveFails).toBe(1);
  });

  it("choosing a different reply resets the fail count", () => {
    let s = take(take(toSpeaking(), 10), 10);
    expect(s.consecutiveFails).toBe(2);
    s = storyReducer(s, { type: "CHOOSE", optionId: "o2" });
    expect(s.consecutiveFails).toBe(0);
  });
});

describe("Haidilao campaign content", () => {
  it("has HSK 1–9 with the arc table and 2–3 events per arc", () => {
    expect(levels.map((l) => l.level)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    for (const lv of levels) {
      expect(lv.arcs.length).toBe(ARC_TABLE[lv.level]);
      for (const arc of lv.arcs) {
        expect(arc.events.length).toBeGreaterThanOrEqual(2);
        expect(arc.events.length).toBeLessThanOrEqual(3);
      }
    }
  });

  it("every event has 3+ variants, 2+ replies, valid scene and NPC, and hotspots with gloss", () => {
    const backgrounds = new Set(["entrance_facade", "dining_booth", "sauce_bar", "noodle_stage", "checkout_counter"]);
    const npcs = new Set(["greeter_xiaolin", "server_xiaochen", "noodle_master_wang", "manager_zhou", "local_friend_anu"]);
    const ids = new Set<string>();
    for (const lv of levels)
      for (const arc of lv.arcs)
        for (const e of arc.events) {
          expect(ids.has(e.id)).toBe(false);
          ids.add(e.id);
          expect(backgrounds.has(e.backgroundId)).toBe(true);
          expect(npcs.has(e.npcId)).toBe(true);
          expect(e.variants.length).toBeGreaterThanOrEqual(3);
          for (const v of e.variants) {
            expect(v.npcLine.chinese.length).toBeGreaterThan(0);
            expect(v.npcLine.pinyin.length).toBeGreaterThan(0);
            expect(v.npcFollowUpSuccess.chinese.length).toBeGreaterThan(0);
            expect(v.npcFollowUpConfused.chinese.length).toBeGreaterThan(0);
            expect(v.options.length).toBeGreaterThanOrEqual(2);
          }
          for (const h of e.hotspots) {
            expect(h.word.length).toBeGreaterThan(0);
            expect(h.pinyin.length).toBeGreaterThan(0);
            expect(h.glossByLang.en).toBeTruthy();
            expect(h.glossByLang.vi).toBeTruthy();
          }
        }
    expect(ids.size).toBeGreaterThanOrEqual(90);
  });

  it("variants actually paraphrase (different wording)", () => {
    for (const lv of levels)
      for (const arc of lv.arcs)
        for (const e of arc.events) expect(new Set(e.variants.map((v) => v.npcLine.chinese)).size).toBe(e.variants.length);
  });

  it("uses real Haidilao menu items and all four props", () => {
    const zh = MENU.map((m) => m.zh);
    for (const dish of ["番茄锅", "精品肥牛", "虾滑", "捞派毛肚", "酸梅汤"]) expect(zh.join()).toContain(dish);
    const props = new Set(levels.flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.interactiveProp?.type).filter(Boolean))));
    expect([...props].sort()).toEqual(["bill_scanner", "ordering_tablet", "queue_kiosk", "sauce_bar"]);
  });

  it("every glossary entry has English and Vietnamese gloss", () => {
    for (const [w, g] of Object.entries(GLOSSARY)) {
      expect(w.length).toBeGreaterThan(0);
      expect(g[0]).toBeTruthy();
      expect(g[1]).toBeTruthy();
    }
  });

  it("findEvent resolves its level and arc", () => {
    const first = levels[0].arcs[0].events[0];
    const hit = findEvent(first.id);
    expect(hit?.level.level).toBe(1);
    expect(hit?.event.id).toBe(first.id);
  });
});

describe("campaign rules", () => {
  const done = (p: StoryProgress, lv: number) => {
    for (const arc of levels[lv - 1].arcs) for (const e of arc.events) p = recordCompletion(p, e.id, 80, false);
    return p;
  };

  it("HSK N unlocks only after 100% of HSK N-1", () => {
    let p = emptyProgress();
    expect(isLevelUnlocked(levels, 1, p)).toBe(true);
    expect(isLevelUnlocked(levels, 2, p)).toBe(false);
    // All but the last event of HSK 1: still locked.
    const evs = levels[0].arcs.flatMap((a) => a.events);
    for (const e of evs.slice(0, -1)) p = recordCompletion(p, e.id, 80, false);
    expect(isLevelUnlocked(levels, 2, p)).toBe(false);
    p = recordCompletion(p, evs[evs.length - 1].id, 80, false);
    expect(levelStats(levels[0], p).complete).toBe(true);
    expect(isLevelUnlocked(levels, 2, p)).toBe(true);
    expect(isLevelUnlocked(levels, 3, p)).toBe(false);
    p = done(p, 2);
    expect(isLevelUnlocked(levels, 3, p)).toBe(true);
  });

  it("arcs unlock in order, and the QA toggle opens everything", () => {
    const p = emptyProgress();
    expect(isArcUnlocked(levels[0], 0, p)).toBe(true);
    expect(isArcUnlocked(levels[0], 1, p)).toBe(false);
    const qa = { ...p, unlockAll: true };
    for (const lv of levels) expect(isLevelUnlocked(levels, lv.level, qa)).toBe(true);
    expect(isArcUnlocked(levels[8], 7, qa)).toBe(true);
  });

  it("replays rotate the wording: variant = completions % variants", () => {
    const e = levels[0].arcs[0].events[0];
    let p = emptyProgress();
    const seen: string[] = [];
    for (let i = 0; i < e.variants.length + 1; i++) {
      expect(variantIndexFor(e, p)).toBe(i % e.variants.length);
      seen.push(variantFor(e, p).npcLine.chinese);
      p = recordCompletion(p, e.id, 70, false);
    }
    expect(seen[0]).not.toBe(seen[1]);
    expect(seen[e.variants.length]).toBe(seen[0]);
  });

  it("progress round-trips through storage and survives junk", () => {
    const p = recordCompletion({ ...emptyProgress(), unlockAll: true }, "hsk1-arc1-e1", 50, true);
    const back = parseProgress(JSON.stringify(p));
    expect(back.eventCompletionCount["hsk1-arc1-e1"]).toBe(1);
    expect(back.needsPractice["hsk1-arc1-e1"]).toBe(true);
    expect(back.unlockAll).toBe(true);
    expect(parseProgress("{not json").eventCompletionCount).toEqual({});
  });

  it("scaffolding bands: Supported 1–2, Guided 3–5, Immersion 6–9", () => {
    const at = (l: number) => scaffoldingFor(l as HskStage);
    expect(at(1)).toMatchObject({ mode: "supported", pinyin: true, optionTranslations: true, vocabChips: true });
    expect(at(2).mode).toBe("supported");
    for (const l of [3, 4, 5]) expect(at(l)).toMatchObject({ mode: "guided", pinyin: true });
    for (const l of [6, 7, 8, 9]) expect(at(l)).toMatchObject({ mode: "immersion", pinyin: false, optionTranslations: false, npcRate: 1.05 });
  });
});

describe("interactive props feed the reply", () => {
  it("tablet picks are injected into {dish} replies", () => {
    const sel = orderSelection([
      { id: "fatty_beef", half: false },
      { id: "pork_collar", half: true },
    ]);
    expect(sel.zh).toContain("一份精品肥牛");
    expect(sel.zh).toContain("半份");
    expect(sel.total).toBeGreaterThan(0);
    const e = levels.flatMap((l) => l.arcs.flatMap((a) => a.events)).find((x) => x.interactiveProp?.type === "ordering_tablet")!;
    const opt = e.variants[0].options.find((o) => o.chineseTemplate.includes("{dish}"))!;
    expect(opt).toBeTruthy();
    expect(optionChinese(opt, sel)).toContain("精品肥牛");
    expect(optionChinese(opt, sel)).not.toContain("{dish}");
  });

  it("sauce picks join with 和 and the bills add up", () => {
    const sel = sauceSelection(["sesame", "garlic", "cilantro"]);
    expect(sel.zh).toMatch(/芝麻酱.*蒜泥.*香菜/);
    expect(billTotal(billFor("hsk2-arc3-e2"))).toBe(188);
    expect(billTotal(billFor("hsk7-arc5-e1"))).toBe(532);
  });
});

describe("STORY pane wiring", () => {
  it("has its own hotpot section icon and a sidebar entry", () => {
    expect(SECTION_ICON.story).toBe("hotpot");
    const shell = readFileSync(join(ROOT, "src/components/shell/AppShell.tsx"), "utf8");
    expect(shell).toMatch(/href: "\/story"/);
    expect(shell).toMatch(/nav\.story/);
    const page = readFileSync(join(ROOT, "src/app/story/page.tsx"), "utf8");
    expect(page).toMatch(/StoryView/);
  });

  it("the QA unlock toggle lives in Voice & Reading", () => {
    expect(readFileSync(join(ROOT, "src/components/shell/GlobalSettings.tsx"), "utf8")).toMatch(/StoryQaToggle/);
  });
});
