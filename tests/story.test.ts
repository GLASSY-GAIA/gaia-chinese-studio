import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SECTION_ICON } from "@/components/icons/SectionPixelIcons";
import { billFor, billTotal, orderSelection, sauceSelection } from "@/components/story/InteractiveProps";
import { GLOSSARY } from "@/data/story/glossary";
import { findEvent, haidilaoCampaign } from "@/data/story/haidilaoCampaign";
import { MENU, SAUCES } from "@/data/story/menu";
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
/** 海底捞火锅冒险: arcs and events per HSK level (19 arcs, 106 events). */
const ARC_TABLE: Record<number, number> = { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2, 8: 2, 9: 3 };
const EVENT_TABLE: Record<number, number> = { 1: 6, 2: 8, 3: 8, 4: 10, 5: 12, 6: 12, 7: 12, 8: 14, 9: 24 };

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

  it("passes on more than 55/100: 56 moves on, 55 asks again", () => {
    expect(PASS_SCORE).toBe(56);
    expect(take(toSpeaking(), 56).phase).toBe("EVENT_SUCCESS");
    expect(take(toSpeaking(), 55).phase).toBe("EVENT_RETRY");
  });

  it("lets the learner continue without speaking once a reply is picked", () => {
    // Not before a reply is chosen.
    const choosing = storyReducer(initialEventState("e", 0, false), { type: "NPC_DONE" });
    expect(storyReducer(choosing, { type: "SKIP_SPEAKING" })).toBe(choosing);
    const s = storyReducer(toSpeaking(), { type: "SKIP_SPEAKING" });
    expect(s.phase).toBe("EVENT_SUCCESS");
    expect(s.completed).toBe(true);
    expect(s.skippedSpeaking).toBe(true);
    expect(s.needsPractice).toBe(false);
    // Also from a retry, and never while a take is being scored.
    const retry = take(toSpeaking(), 30);
    expect(storyReducer(retry, { type: "SKIP_SPEAKING" }).completed).toBe(true);
    const scoring = storyReducer(toSpeaking(), { type: "SPEAK_START" });
    expect(storyReducer(scoring, { type: "SKIP_SPEAKING" })).toBe(scoring);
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
  it("has HSK 1–9 with 19 arcs and 106 events, as the spec lays out", () => {
    expect(levels.map((l) => l.level)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    for (const lv of levels) {
      expect(lv.arcs.length).toBe(ARC_TABLE[lv.level]);
      expect(lv.arcs.reduce((n, a) => n + a.events.length, 0)).toBe(EVENT_TABLE[lv.level]);
    }
    expect(levels.reduce((n, l) => n + l.arcs.length, 0)).toBe(19);
    expect(levels.reduce((n, l) => n + l.arcs.reduce((m, a) => m + a.events.length, 0), 0)).toBe(106);
  });

  it("each event is in one of the nine areas, with exactly one speaking NPC", () => {
    const zones = new Set(STORIES[0].zones!.map((z) => z.id));
    expect(zones.size).toBe(9);
    for (const lv of levels)
      for (const arc of lv.arcs)
        for (const e of arc.events) {
          expect(zones.has(e.zone!)).toBe(true);
          expect(e.hotspots.filter((h) => h.isNpc)).toHaveLength(1);
        }
  });

  it("the main storyline only uses services the branch supports", () => {
    const services = STORIES[0].branch!.services;
    for (const lv of levels) for (const arc of lv.arcs) for (const e of arc.events) if (e.service) expect(services[e.service]).toBe("available");
    expect(STORIES[0].branch!.verificationDate).toBeNull();
  });

  it("HSK 7–9 carry Sichuan-style listening lines", () => {
    const high = levels.filter((l) => l.level >= 7).flatMap((l) => l.arcs.flatMap((a) => a.events));
    expect(high.filter((e) => e.sichuan).length).toBeGreaterThanOrEqual(5);
  });

  it("every event has 1+ variants, 2+ replies, valid scene and NPC, and hotspots with gloss", () => {
    const backgrounds = new Set(["entrance_facade", "reception_desk", "waiting_area", "dining_booth", "sauce_bar", "noodle_stage", "checkout_counter"]);
    // The five staff roles: receptionist, waiter, sauce-station attendant, floor supervisor, cashier.
    const npcs = new Set(["greeter_xiaolin", "server_xiaochen", "noodle_master_wang", "manager_zhou", "cashier_xiaoyu"]);
    const ids = new Set<string>();
    for (const lv of levels)
      for (const arc of lv.arcs)
        for (const e of arc.events) {
          expect(ids.has(e.id)).toBe(false);
          ids.add(e.id);
          expect(backgrounds.has(e.backgroundId)).toBe(true);
          expect(npcs.has(e.npcId)).toBe(true);
          expect(e.variants.length).toBeGreaterThanOrEqual(1);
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
    expect(ids.size).toBe(106);
  });

  it("variants actually paraphrase (different wording)", () => {
    for (const lv of levels)
      for (const arc of lv.arcs)
        for (const e of arc.events) expect(new Set(e.variants.map((v) => v.npcLine.chinese)).size).toBe(e.variants.length);
  });

  it("uses real Haidilao menu items and all four props", () => {
    const zh = MENU.map((m) => m.zh);
    for (const dish of ["麻辣锅", "番茄锅", "菌汤锅", "清汤锅", "牛油锅", "三鲜锅", "四宫格锅", "鸳鸯锅", "肥牛", "虾滑", "毛肚", "酸梅汤"]) expect(zh).toContain(dish);
    expect(MENU.find((m) => m.zh === "毛肚")?.cookTimeByLang?.zh).toContain("15");
    expect(SAUCES.map((x) => x.zh)).toEqual(["香油", "蒜泥", "香菜", "葱花", "芝麻酱", "生抽", "蚝油", "小米辣", "花生碎", "醋", "辣椒面"]);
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
    for (const l of [6, 7, 8, 9]) expect(at(l)).toMatchObject({ mode: "immersion", pinyin: false, optionTranslations: false, npcRate: 1 });
    // NPC pace: slow 0.85× at HSK 1, a clear 0.92× for HSK 2–3, natural 1.0× from HSK 4.
    expect(at(1).npcRate).toBe(0.85);
    for (const l of [2, 3]) expect(at(l).npcRate).toBe(0.92);
    for (const l of [4, 5]) expect(at(l).npcRate).toBe(1);
  });
});

describe("interactive props feed the reply", () => {
  it("tablet picks are injected into {dish} replies", () => {
    const sel = orderSelection([
      { id: "fatty_beef", half: false },
      { id: "pork_belly", half: true },
    ]);
    expect(sel.zh).toContain("一份肥牛");
    expect(sel.zh).toContain("半份");
    expect(sel.total).toBeGreaterThan(0);
    const e = levels.flatMap((l) => l.arcs.flatMap((a) => a.events)).find((x) => x.interactiveProp?.type === "ordering_tablet")!;
    const opt = e.variants[0].options.find((o) => o.chineseTemplate.includes("{dish}"))!;
    expect(opt).toBeTruthy();
    expect(optionChinese(opt, sel)).toContain("肥牛");
    expect(optionChinese(opt, sel)).not.toContain("{dish}");
  });

  it("sauce picks join with 和 and the bills add up", () => {
    const sel = sauceSelection(["sesame", "garlic", "cilantro"]);
    expect(sel.zh).toMatch(/芝麻酱.*蒜泥.*香菜/);
    // 番茄锅 15 + 肥牛 72 + 白菜 8 + 土豆片 12 + 酸梅汤 9×2 + 小料费 10×2 (prices from the Vietnamese menu).
    expect(billTotal(billFor("hsk4-arc1-e5"))).toBe(145);
    // HSK 6: the tripe line appears twice (the learner has to spot it).
    expect(billFor("hsk6-arc2-e1").filter((l) => l.duplicate)).toHaveLength(1);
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

/* ------------------------------------------------------------------ upgrade: registry, choices, layout, voices */

import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { choiceIssues, choicesFor, ensureValidChoices, validateStory } from "@/lib/story/choiceValidator";
import { placeTooltip } from "@/components/story/ScenePropTooltip";
import { genderOf, pickDeviceVoice, rankVoices, splitClauses } from "@/lib/story/ttsEngine";
import { parseStoryAudio } from "@/lib/story/audioSettings";
import { wrongLineFor } from "@/lib/story/storyEngine";
import type { StoryChoice } from "@/types/story";

describe("story registry", () => {
  it("lists Haidilao and finds events across stories", () => {
    expect(STORIES.map((s) => s.id)).toContain("haidilao-adventure");
    expect(STORIES[0].titleByLang).toMatchObject({ zh: "海底捞火锅冒险", en: "A Hotpot Adventure at Haidilao" });
    expect(storyById("nope").id).toBe(STORIES[0].id);
    const hit = findStoryEvent("hsk2-arc2-e1");
    expect(hit?.story.id).toBe("haidilao-adventure");
    expect(hit?.arc.events.length).toBeGreaterThanOrEqual(2);
  });

  it("event ids are unique across every story", () => {
    const ids = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.id))));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("multiple-choice integrity", () => {
  it("every turn of every story has ≥2 replies, ≥1 right, ≥1 wrong, no duplicates", () => {
    for (const s of STORIES) expect(validateStory(s.levels())).toEqual([]);
    for (const s of STORIES) {
      const lv = s.levels();
      for (const l of lv)
        for (const a of l.arcs)
          for (const e of a.events)
            for (const v of e.variants) {
              const c = choicesFor(e, v, lv);
              expect(choiceIssues(e.id, c)).toEqual([]);
              expect(c.filter((x) => x.isCorrect).length).toBeGreaterThanOrEqual(1);
              expect(c.filter((x) => !x.isCorrect).length).toBeGreaterThanOrEqual(1);
            }
    }
  });

  it("distractors come from another chapter, not this turn", () => {
    const e = levels[1].arcs[0].events[0];
    const c = choicesFor(e, e.variants[0], levels);
    const wrong = c.find((x) => !x.isCorrect)!;
    expect(wrong.distractor).toBe(true);
    expect(e.variants[0].options.map((o) => o.chineseTemplate)).not.toContain(wrong.chineseTemplate);
    expect(wrong.chineseTemplate).not.toContain("{");
  });

  it("the runtime guard repairs a broken turn", () => {
    const e = levels[0].arcs[0].events[0];
    const v = e.variants[0];
    const same = { ...v.options[0], isCorrect: true } as StoryChoice;
    const broken: StoryChoice[] = [same, { ...same, id: "dup" }];
    const fixed = ensureValidChoices(broken, e, v, levels);
    expect(choiceIssues("x", fixed)).toEqual([]);
    const allWrong = v.options.map((o) => ({ ...o, isCorrect: false }));
    expect(choiceIssues("y", ensureValidChoices(allWrong, e, v, levels))).toEqual([]);
  });

  it("a wrong pick makes the NPC thoughtful and keeps the learner choosing", () => {
    let s = initialEventState("e", 0, false);
    s = storyReducer(s, { type: "NPC_DONE" });
    s = storyReducer(s, { type: "WRONG_CHOICE", optionId: "x" });
    expect(s.phase).toBe("PLAYER_CHOOSES_RESPONSE");
    expect(s.expression).toBe("confused");
    expect(s.npcSays).toBe("wrong");
    expect(s.wrongPicks).toEqual(["x"]);
    expect(s.consecutiveFails).toBe(0);
    expect(wrongLineFor(s).chinese.length).toBeGreaterThan(0);
    s = storyReducer(s, { type: "CHOOSE", optionId: "o1" });
    expect(s.phase).toBe("PLAYER_SPEAKS");
  });
});

describe("prop tooltips stay inside the stage", () => {
  const stage = { w: 800, h: 450 };
  it("clamps at the left and right edges", () => {
    const left = placeTooltip(stage, { x: 4, y: 200, w: 40, h: 40 }, { w: 260, h: 48 });
    expect(left.left).toBe(12);
    const right = placeTooltip(stage, { x: 770, y: 200, w: 30, h: 40 }, { w: 260, h: 48 });
    expect(right.left).toBe(800 - 260 - 12);
  });
  it("flips below a prop near the top and never leaves the stage", () => {
    const p = placeTooltip(stage, { x: 300, y: 5, w: 80, h: 40 }, { w: 200, h: 60 });
    expect(p.placement).toBe("below");
    expect(p.top).toBeGreaterThanOrEqual(12);
    const q = placeTooltip(stage, { x: 300, y: 300, w: 80, h: 140 }, { w: 200, h: 60 });
    expect(q.top + 60).toBeLessThanOrEqual(450 - 12);
  });
});

describe("NPC voices", () => {
  it("splits long lines at clause punctuation and keeps short ones whole", () => {
    expect(splitClauses("你好！")).toEqual(["你好！"]);
    const parts = splitClauses("欢迎光临海底捞！请问几位？今天人比较多，需要先取号排队。");
    expect(parts.length).toBeGreaterThanOrEqual(3);
    expect(parts.join("")).toBe("欢迎光临海底捞！请问几位？今天人比较多，需要先取号排队。");
  });

  const V = (name: string, lang = "zh-CN") => ({ name, lang, localService: true, voiceURI: name, default: false }) as SpeechSynthesisVoice;
  it("ranks natural voices and never gives a woman a man's voice (or vice versa)", () => {
    const voices = [V("Microsoft Yunxi Online (Natural) - Chinese (Mainland)"), V("Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)"), V("Google 普通话（中国大陆）"), V("Microsoft Kangkang - Chinese")];
    expect(genderOf(voices[0])).toBe("male");
    expect(genderOf(voices[1])).toBe("female");
    expect(rankVoices(voices, "female")[0].name).toMatch(/Xiaoxiao/);
    expect(rankVoices(voices, "female").some((v) => genderOf(v) === "male")).toBe(false);
    expect(rankVoices(voices, "male")[0].name).toMatch(/Yunxi/);
    expect(rankVoices(voices, "male").some((v) => genderOf(v) === "female")).toBe(false);
  });

  it("with a single zh voice, pitch keeps men and women apart", () => {
    const one = [V("Chinese voice")];
    const f = pickDeviceVoice(one, { gender: "female", pitchOffset: 0, rateOffset: 0, persona: "xiaoxiao" });
    const m = pickDeviceVoice(one, { gender: "male", pitchOffset: 0, rateOffset: 0, persona: "yunxi" });
    expect(f.pitch).toBeCloseTo(1.16);
    expect(m.pitch).toBeCloseTo(0.82);
  });

  it("every NPC has a gendered voice signature", async () => {
    const { NPC_WORD } = await import("@/data/story/scenes");
    for (const n of Object.values(NPC_WORD)) expect(["female", "male"]).toContain(n.gender);
    expect(NPC_WORD.noodle_master_wang.gender).toBe("male");
    expect(NPC_WORD.greeter_xiaolin.gender).toBe("female");
  });
});

describe("story audio settings", () => {
  it("parses saved settings and survives junk", () => {
    expect(parseStoryAudio(null).voiceOn).toBe(true);
    expect(parseStoryAudio("{bad").sfxVolume).toBeGreaterThan(0);
    expect(parseStoryAudio(JSON.stringify({ ambienceOn: false, sfxVolume: 0.2 }))).toMatchObject({ ambienceOn: false, sfxVolume: 0.2 });
  });
});

describe("every spot in a scene is a word", () => {
  it("maps walls, floors and furniture to words in every scene", async () => {
    const { surfaceAt } = await import("@/data/story/surfaces");
    const bgs = ["entrance_facade", "dining_booth", "sauce_bar", "noodle_stage", "checkout_counter"] as const;
    for (const bg of bgs)
      for (let x = 1; x < 100; x += 7)
        for (let y = 1; y < 100; y += 7) {
          const h = surfaceAt(bg, x, y);
          expect(h.word.length).toBeGreaterThan(0);
          expect(h.pinyin.length).toBeGreaterThan(0);
          expect(h.glossByLang.en && h.glossByLang.vi).toBeTruthy();
        }
    expect(surfaceAt("dining_booth", 90, 95).word).toBe("地板");
    expect(surfaceAt("dining_booth", 90, 20).word).toBe("墙");
    expect(surfaceAt("sauce_bar", 50, 5).word).toBe("天花板");
  });
});
