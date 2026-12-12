import type {
  DialogueVariant,
  HskStage,
  NpcExpression,
  PlayerChoiceOption,
  PropSelection,
  StoryAction,
  StoryArc,
  StoryEvent,
  StoryEventState,
  StoryLevel,
  StoryProgress,
} from "@/types/story";
import { parseMemory } from "./scenarioMemory";

/*
 * The story engine: a deterministic finite state machine for one playable event, plus the
 * campaign rules around it (sequential unlocking, paraphrase rotation, scaffolding by HSK band).
 * Pure functions only, so every rule is unit-tested without a browser.
 *
 *   INTRO_NPC_SPEAKS ─NPC_DONE─▶ PROP_INTERACTION ─PROP_CONFIRM─▶ PLAYER_CHOOSES_RESPONSE
 *                          └──────────(no prop)──────────────────▶        │ CHOOSE
 *                                                                  PLAYER_SPEAKS ─SPEAK_START─▶ EVALUATE_SPEECH
 *   EVALUATE_SPEECH ─SCORED > 55─▶ EVENT_SUCCESS (happy_delighted, Next Event →)
 *                   ─SCORED ≤ 55─▶ EVENT_RETRY (confused, speak again)          fails 1–2
 *                   ─SCORED ≤ 55─▶ EVENT_AUTO_ADVANCED (polite smile, Needs Practice) fail 3
 */

/** A take passes when it scores more than 55/100 (scores are whole numbers, so 56+). */
export const PASS_SCORE = 56;
export const MAX_FAILS = 3;
export const STORY_PROGRESS_KEY = "gaia_zh_studio_story_progress";

export function initialEventState(eventId = "", variantIndex = 0, hasProp = false, expression?: NpcExpression): StoryEventState {
  return {
    eventId,
    variantIndex,
    hasProp,
    phase: "INTRO_NPC_SPEAKS",
    expression: expression ?? (hasProp ? "explaining" : "welcoming"),
    npcSays: "line",
    selectedOptionId: null,
    wrongPicks: [],
    propSelection: null,
    consecutiveFails: 0,
    lastScore: null,
    attempts: 0,
    needsPractice: false,
    completed: false,
  };
}

export function storyReducer(state: StoryEventState, action: StoryAction): StoryEventState {
  switch (action.type) {
    case "START": {
      return initialEventState(action.eventId, action.variantIndex, action.hasProp, action.expression);
    }
    case "NPC_DONE": {
      if (state.phase !== "INTRO_NPC_SPEAKS") return state;
      const prop = state.hasProp;
      return ({ ...state, phase: prop ? "PROP_INTERACTION" : "PLAYER_CHOOSES_RESPONSE", expression: prop ? "explaining" : state.expression });
    }
    case "PROP_CONFIRM": {
      if (state.phase !== "PROP_INTERACTION" && state.phase !== "PLAYER_CHOOSES_RESPONSE") return state;
      return ({ ...state, phase: "PLAYER_CHOOSES_RESPONSE", propSelection: action.selection, expression: "welcoming" });
    }
    case "CHOOSE": {
      if (state.phase !== "PLAYER_CHOOSES_RESPONSE" && state.phase !== "PLAYER_SPEAKS" && state.phase !== "EVENT_RETRY") return state;
      // Picking another line resets the retry count: the 3-strike rule is per sentence.
      const same = state.selectedOptionId === action.optionId;
      return ({
        ...state,
        phase: "PLAYER_SPEAKS",
        selectedOptionId: action.optionId,
        consecutiveFails: same ? state.consecutiveFails : 0,
        expression: state.phase === "EVENT_RETRY" ? "confused" : "welcoming",
      });
    }
    case "WRONG_CHOICE": {
      if (state.phase !== "PLAYER_CHOOSES_RESPONSE" && state.phase !== "PLAYER_SPEAKS" && state.phase !== "EVENT_RETRY") return state;
      return {
        ...state,
        phase: "PLAYER_CHOOSES_RESPONSE",
        selectedOptionId: null,
        expression: "confused",
        npcSays: "wrong",
        wrongPicks: state.wrongPicks.includes(action.optionId) ? state.wrongPicks : [...state.wrongPicks, action.optionId],
      };
    }
    case "BACK_TO_CHOICES": {
      if (state.phase !== "PLAYER_SPEAKS" && state.phase !== "EVENT_RETRY") return state;
      return ({ ...state, phase: "PLAYER_CHOOSES_RESPONSE", expression: "welcoming", npcSays: "line" });
    }
    case "SPEAK_START": {
      if ((state.phase !== "PLAYER_SPEAKS" && state.phase !== "EVENT_RETRY") || !state.selectedOptionId) return state;
      return ({ ...state, phase: "EVALUATE_SPEECH" });
    }
    case "UNSCORED": {
      if (state.phase !== "EVALUATE_SPEECH") return state;
      return ({ ...state, phase: state.consecutiveFails > 0 ? "EVENT_RETRY" : "PLAYER_SPEAKS" });
    }
    case "SKIP_SPEAKING": {
      // The fallback for learners who can't or don't want to use the mic: the reply was right, so the scene moves on.
      if ((state.phase !== "PLAYER_SPEAKS" && state.phase !== "EVENT_RETRY") || !state.selectedOptionId) return state;
      return ({ ...state, phase: "EVENT_SUCCESS", expression: "happy_delighted", npcSays: "success", skippedSpeaking: true, completed: true });
    }
    case "SCORED": {
      if (state.phase !== "EVALUATE_SPEECH") return state;
      const attempts = state.attempts + 1;
      if (action.score >= PASS_SCORE)
        return ({ ...state, phase: "EVENT_SUCCESS", expression: "happy_delighted", npcSays: "success", lastScore: action.score, attempts, consecutiveFails: 0, completed: true });
      const fails = state.consecutiveFails + 1;
      if (fails >= MAX_FAILS)
        return ({
          ...state,
          phase: "EVENT_AUTO_ADVANCED",
          expression: "welcoming",
          npcSays: "auto_advance",
          lastScore: action.score,
          attempts,
          consecutiveFails: fails,
          needsPractice: true,
          completed: true,
        });
      return ({ ...state, phase: "EVENT_RETRY", expression: "confused", npcSays: "confused", lastScore: action.score, attempts, consecutiveFails: fails });
    }
  }
}

/** The NPC's in-character line when the event moves on after three unclear takes. */
export const AUTO_ADVANCE_LINE = {
  chinese: "没关系，我大概明白您的意思了，我们继续吧！",
  en: "No problem, I think I get what you mean. Let's carry on!",
  vi: "Không sao đâu, tôi đại khái hiểu ý anh/chị rồi, mình tiếp tục nhé!",
};

/** What the NPC says, thinking it over, when a reply does not fit the turn. */
export const WRONG_CHOICE_LINES = [
  { chinese: "嗯……这个好像不太对，您再想想？", en: "Hmm… that doesn't quite fit. Want to think again?", vi: "Ừm… câu này có vẻ chưa hợp lắm, anh/chị nghĩ lại nhé?" },
  { chinese: "啊？您是说这个吗？好像不是这个意思吧。", en: "Huh? Is that what you mean? I don't think that's it.", vi: "Hả? Ý anh/chị là vậy à? Hình như không phải ý đó." },
  { chinese: "不好意思，我没太明白，您换个说法？", en: "Sorry, I don't quite follow. Could you put it another way?", vi: "Xin lỗi, tôi chưa hiểu lắm, anh/chị nói cách khác nhé?" },
];

export const wrongLineFor = (s: Pick<StoryEventState, "wrongPicks">) => WRONG_CHOICE_LINES[(Math.max(1, s.wrongPicks.length) - 1) % WRONG_CHOICE_LINES.length];

/* ------------------------------------------------------------------ campaign rules */

/** Paraphrase rotation: replay N picks variant N mod count, so wording changes every time. */
export function variantIndexFor(event: Pick<StoryEvent, "id" | "variants">, progress: Pick<StoryProgress, "eventCompletionCount">): number {
  const n = event.variants.length || 1;
  return (progress.eventCompletionCount[event.id] ?? 0) % n;
}

export function variantFor(event: StoryEvent, progress: Pick<StoryProgress, "eventCompletionCount">): DialogueVariant {
  return event.variants[variantIndexFor(event, progress)];
}

export const isEventDone = (p: Pick<StoryProgress, "eventCompletionCount">, id: string) => (p.eventCompletionCount[id] ?? 0) > 0;
export const isArcDone = (p: Pick<StoryProgress, "eventCompletionCount">, arc: StoryArc) => arc.events.every((e) => isEventDone(p, e.id));

export interface LevelStats {
  arcsDone: number;
  arcs: number;
  eventsDone: number;
  events: number;
  complete: boolean;
}

export function levelStats(level: StoryLevel, p: Pick<StoryProgress, "eventCompletionCount">): LevelStats {
  const events = level.arcs.flatMap((a) => a.events);
  const arcsDone = level.arcs.filter((a) => isArcDone(p, a)).length;
  const eventsDone = events.filter((e) => isEventDone(p, e.id)).length;
  return { arcsDone, arcs: level.arcs.length, eventsDone, events: events.length, complete: arcsDone === level.arcs.length && level.arcs.length > 0 };
}

/**
 * A story's first band is open from the start (HSK 1, or HSK 3 for a story that starts there);
 * every later band opens once every arc of the band before it is complete.
 */
export function isLevelUnlocked(levels: StoryLevel[], level: HskStage, p: Pick<StoryProgress, "eventCompletionCount" | "unlockAll">): boolean {
  const first = levels[0]?.level ?? 1;
  if (p.unlockAll || level <= first) return true;
  const i = levels.findIndex((l) => l.level === level);
  const prev = i > 0 ? levels[i - 1] : undefined;
  return prev ? levelStats(prev, p).complete : false;
}

/** Inside a level, arcs open in order too (the first unfinished arc is the next one to play). */
export function isArcUnlocked(level: StoryLevel, arcIndex: number, p: Pick<StoryProgress, "eventCompletionCount" | "unlockAll">): boolean {
  if (p.unlockAll || arcIndex === 0) return true;
  return isArcDone(p, level.arcs[arcIndex - 1]);
}

/** The first event not yet completed in a level (or its first event when all are done). */
export function nextEventIn(level: StoryLevel, p: Pick<StoryProgress, "eventCompletionCount">): StoryEvent | undefined {
  const all = level.arcs.flatMap((a) => a.events);
  return all.find((e) => !isEventDone(p, e.id)) ?? all[0];
}

/** The event after this one in campaign order (crossing arcs, then levels). */
export function eventAfter(levels: StoryLevel[], eventId: string): StoryEvent | undefined {
  const all = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
  const i = all.findIndex((e) => e.id === eventId);
  return i >= 0 ? all[i + 1] : undefined;
}

export type ScaffoldMode = "supported" | "guided" | "immersion";

export interface Scaffolding {
  mode: ScaffoldMode;
  /** Pinyin ruby on by default. */
  pinyin: boolean;
  /** Workspace translations of the options shown by default. */
  optionTranslations: boolean;
  /** Key vocabulary chips highlighted. */
  vocabChips: boolean;
  /** Pragmatic notes shown before the turn (HSK 1–4); later only after it. */
  notesBeforeTurn: boolean;
  /** NPC speech rate multiplier. */
  npcRate: number;
}

/** Learner-friendly NPC pace: a clear 0.92× for HSK 1–3, natural 1.0× from HSK 4. */
/** NPC speech rate by band: HSK 1 slow (0.85×), HSK 2–3 a little slow, HSK 4+ natural. */
export const npcRateFor = (level: HskStage) => (level <= 1 ? 0.85 : level <= 3 ? 0.92 : 1);
/** The one-tap 🐢 Slow replay. */
export const SLOW_RATE = 0.75;

export function scaffoldingFor(level: HskStage): Scaffolding {
  const npcRate = npcRateFor(level);
  if (level <= 2) return { mode: "supported", pinyin: true, optionTranslations: true, vocabChips: true, notesBeforeTurn: true, npcRate };
  if (level <= 5) return { mode: "guided", pinyin: true, optionTranslations: false, vocabChips: false, notesBeforeTurn: level <= 4, npcRate };
  return { mode: "immersion", pinyin: false, optionTranslations: false, vocabChips: false, notesBeforeTurn: false, npcRate };
}

/* ------------------------------------------------------------------ dynamic slots */

const SLOT_RE = /\{(\w+)\}/g;

export const hasSlots = (s: string) => /\{\w+\}/.test(s);

/** Fill {dish} / {sauce} / {total} slots. Unfilled slots fall back to a neutral word. */
export function fillTemplate(template: string, values: Record<string, string | undefined>, fallback: Record<string, string> = {}): string {
  return template.replace(SLOT_RE, (m, k: string) => values[k] ?? fallback[k] ?? m);
}

/** Slot values for one option from the prop selection, in Chinese and in a language. */
export function slotValues(sel: PropSelection | null, lang: string | null): Record<string, string | undefined> {
  if (!sel) return {};
  const text = lang ? (sel.byLang[lang] ?? sel.byLang.en) : sel.zh;
  const total = sel.total != null ? String(sel.total) : undefined;
  return { dish: text, sauce: text, items: text, qty: text, drink: text, total, ...(sel.pickup ? { pickup: sel.pickup } : {}) };
}

/** Chinese fallback words when an option with a slot is spoken before the prop was used. */
export const SLOT_FALLBACK_ZH: Record<string, string> = { dish: "一份肥牛", sauce: "芝麻酱和蒜泥", items: "这些", qty: "一斤", drink: "一杯拿铁", pickup: "A042", total: "两百" };
export const SLOT_FALLBACK: Record<string, Record<string, string>> = {
  en: { dish: "a plate of premium fatty beef", sauce: "sesame paste and garlic", items: "these", qty: "one jin", drink: "a latte", pickup: "A042", total: "200" },
  vi: { dish: "một phần bò béo thượng hạng", sauce: "sốt mè và tỏi băm", items: "mấy món này", qty: "một cân", drink: "một ly latte", pickup: "A042", total: "200" },
};

/** The option's spoken Chinese, with the prop's picks in place. */
export function optionChinese(o: PlayerChoiceOption, sel: PropSelection | null): string {
  return fillTemplate(o.chineseTemplate, slotValues(sel, null), SLOT_FALLBACK_ZH);
}

/* ------------------------------------------------------------------ progress */

/** Bumped when the Haidilao scenes are rewritten: progress on the old "hsk…" event ids is dropped. */
export const STORY_CONTENT_VERSION = 3;

export function emptyProgress(): StoryProgress {
  return { version: 1, content: STORY_CONTENT_VERSION, eventCompletionCount: {}, bestScore: {}, needsPractice: {}, unlockAll: false, lastEventId: null };
}

const strList = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

export function parseProgress(raw: string | null): StoryProgress {
  if (!raw) return emptyProgress();
  try {
    const v = JSON.parse(raw) as Partial<StoryProgress>;
    const stale = v.content !== STORY_CONTENT_VERSION;
    // Old Haidilao scenes reused the same "hsk1-arc1-e1" ids: forget them, keep other stories.
    const keep = <T,>(o: unknown): Record<string, T> =>
      o && typeof o === "object" ? Object.fromEntries(Object.entries(o as Record<string, T>).filter(([k]) => !stale || !/^hsk\d-/.test(k))) : {};
    return {
      version: 1,
      content: STORY_CONTENT_VERSION,
      eventCompletionCount: keep<number>(v.eventCompletionCount),
      bestScore: keep<number>(v.bestScore),
      needsPractice: keep<true>(v.needsPractice),
      unlockAll: Boolean(v.unlockAll),
      lastEventId: typeof v.lastEventId === "string" && !(stale && /^hsk\d-/.test(v.lastEventId)) ? v.lastEventId : null,
      exploredZones: stale ? [] : strList(v.exploredZones),
      memory: parseMemory(stale ? null : v.memory),
      coins: !stale && typeof v.coins === "number" ? v.coins : 0,
      rewardedArcs: stale ? [] : strList(v.rewardedArcs),
      achievements: stale ? [] : strList(v.achievements),
    };
  } catch {
    return emptyProgress();
  }
}

/** Record a finished event: count it (next replay rotates the variant), keep the best score. */
export function recordCompletion(p: StoryProgress, eventId: string, score: number | null, needsPractice: boolean): StoryProgress {
  const needs = { ...p.needsPractice };
  if (needsPractice) needs[eventId] = true;
  else delete needs[eventId];
  return {
    ...p,
    eventCompletionCount: { ...p.eventCompletionCount, [eventId]: (p.eventCompletionCount[eventId] ?? 0) + 1 },
    bestScore: score == null ? p.bestScore : { ...p.bestScore, [eventId]: Math.max(p.bestScore[eventId] ?? 0, score) },
    needsPractice: needs,
    lastEventId: eventId,
  };
}

/** Expression the NPC shows for a state (kept in one place for the renderer and tests). */
export function expressionFor(s: Pick<StoryEventState, "expression">): NpcExpression {
  return s.expression;
}
