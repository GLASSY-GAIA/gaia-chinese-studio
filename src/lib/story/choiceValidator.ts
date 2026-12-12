import type { DialogueVariant, PlayerChoiceOption, StoryChoice, StoryEvent, StoryLevel } from "@/types/story";

/*
 * Multiple-choice integrity. Every turn the learner sees must have
 *   • at least 2 replies,
 *   • at least 1 reply that fits (isCorrect),
 *   • at least 1 reply that does not fit (a distractor),
 *   • no two replies with the same Chinese text.
 * The authored replies of a turn all fit (they differ in register, which the pragmatic notes
 * explain), so each turn gets one distractor: a reply from another chapter of the same HSK band
 * (same difficulty, wrong situation). validateStory() checks a whole story at startup and in the
 * tests; ensureValidChoices() is the runtime guard if authored data ever breaks the rule.
 */

export const MIN_CHOICES = 2;

/** Off-topic replies used only when no other scene can lend one. */
const CANONICAL_DISTRACTORS: Array<Pick<PlayerChoiceOption, "chineseTemplate" | "pinyinTemplate" | "translationsByLang">> = [
  { chineseTemplate: "请问，洗手间在哪儿？", pinyinTemplate: "Qǐngwèn, xǐshǒujiān zài nǎr?", translationsByLang: { en: "Excuse me, where is the restroom?", vi: "Xin hỏi, nhà vệ sinh ở đâu?" } },
  { chineseTemplate: "明天会下雨吗？", pinyinTemplate: "Míngtiān huì xiàyǔ ma?", translationsByLang: { en: "Will it rain tomorrow?", vi: "Ngày mai có mưa không?" } },
  { chineseTemplate: "我在找地铁站。", pinyinTemplate: "Wǒ zài zhǎo dìtiězhàn.", translationsByLang: { en: "I'm looking for the subway station.", vi: "Tôi đang tìm ga tàu điện ngầm." } },
];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Deterministic Fisher–Yates keyed by a string. */
export function shuffleStable<T>(items: T[], key: string): T[] {
  const out = [...items];
  let h = hash(key);
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const norm = (s: string) => s.replace(/[\s，。！？、,.!?…“”"'：:；;（）()]/g, "");

/** A reply from another chapter of the same band that does not fit this turn. */
export function distractorFor(event: StoryEvent, variant: DialogueVariant, levels: StoryLevel[]): StoryChoice {
  const own = new Set(variant.options.map((o) => norm(o.chineseTemplate)));
  const level = levels.find((l) => l.arcs.some((a) => a.id === event.arcId));
  const pool: PlayerChoiceOption[] = [];
  const collect = (arcs: StoryLevel["arcs"]) => {
    for (const arc of arcs) {
      if (arc.id === event.arcId) continue;
      for (const e of arc.events)
        for (const v of e.variants)
          for (const o of v.options) if (o.isCorrect !== false && !o.chineseTemplate.includes("{") && !own.has(norm(o.chineseTemplate)) && o.chineseTemplate.length >= 3) pool.push(o);
    }
  };
  if (level) collect(level.arcs);
  if (!pool.length) for (const l of levels) collect(l.arcs);
  const seed = hash(`${event.id}:${variant.variantId}`);
  const id = `${variant.variantId}-x`;
  if (pool.length) {
    const src = pool[seed % pool.length];
    return { id, chineseTemplate: src.chineseTemplate, pinyinTemplate: src.pinyinTemplate, translationsByLang: src.translationsByLang, isOptimal: false, isCorrect: false, distractor: true };
  }
  const c = CANONICAL_DISTRACTORS[seed % CANONICAL_DISTRACTORS.length];
  return { id, ...c, isOptimal: false, isCorrect: false, distractor: true };
}

export interface ChoiceIssue {
  turn: string;
  problem: "too_few" | "no_correct" | "no_wrong" | "duplicate";
}

/** The rule check for one turn. */
export function choiceIssues(turn: string, choices: StoryChoice[]): ChoiceIssue[] {
  const out: ChoiceIssue[] = [];
  if (choices.length < MIN_CHOICES) out.push({ turn, problem: "too_few" });
  if (!choices.some((c) => c.isCorrect)) out.push({ turn, problem: "no_correct" });
  if (!choices.some((c) => !c.isCorrect)) out.push({ turn, problem: "no_wrong" });
  const seen = new Set<string>();
  for (const c of choices) {
    const k = norm(c.chineseTemplate);
    if (seen.has(k)) out.push({ turn, problem: "duplicate" });
    seen.add(k);
  }
  return out;
}

/** Runtime guard: repairs a turn that breaks the rule (dedupe, ensure a right and a wrong reply). */
export function ensureValidChoices(choices: StoryChoice[], event: StoryEvent, variant: DialogueVariant, levels: StoryLevel[]): StoryChoice[] {
  const seen = new Set<string>();
  let out = choices.filter((c) => {
    const k = norm(c.chineseTemplate);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  if (!out.some((c) => c.isCorrect) && out.length) {
    const best = out.find((c) => c.isOptimal && !c.distractor) ?? out.find((c) => !c.distractor) ?? out[0];
    out = out.map((c) => (c === best ? { ...c, isCorrect: true, distractor: false } : c));
  }
  if (!out.some((c) => !c.isCorrect) || out.length < MIN_CHOICES) {
    let d = distractorFor(event, variant, levels);
    if (seen.has(norm(d.chineseTemplate))) {
      const c = CANONICAL_DISTRACTORS.find((x) => !seen.has(norm(x.chineseTemplate)))!;
      d = { ...d, ...c };
    }
    out = [...out, d];
  }
  return out;
}

const cache = new Map<string, StoryChoice[]>();

/** The replies shown for one turn: the authored ones (all fit) plus one distractor, in a stable shuffled slot. */
export function choicesFor(event: StoryEvent, variant: DialogueVariant, levels: StoryLevel[]): StoryChoice[] {
  const key = `${event.id}:${variant.variantId}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const authored: StoryChoice[] = variant.options.map((o) => ({ ...o, isCorrect: o.isCorrect ?? true }));
  const fits = authored.filter((c) => c.isCorrect);
  const wrong = authored.filter((c) => !c.isCorrect);
  // Every reply goes in a stable pseudo-random slot (A/B/C/D), so neither the optimal reply nor the
  // distractor can be found by position; the order is fixed per scene variant so it never jumps.
  const d = wrong.length ? wrong : [distractorFor(event, variant, levels)];
  const list = shuffleStable([...fits, ...d], key);
  const out = choiceIssues(key, list).length ? ensureValidChoices(list, event, variant, levels) : list;
  cache.set(key, out);
  return out;
}

/** Startup check across a whole story; returns every turn that breaks the rule (before the runtime guard). */
export function validateStory(levels: StoryLevel[]): ChoiceIssue[] {
  const issues: ChoiceIssue[] = [];
  for (const l of levels)
    for (const a of l.arcs)
      for (const e of a.events)
        for (const v of [...e.variants, ...e.variants.flatMap((x) => x.turns ?? [])]) {
          const authored: StoryChoice[] = v.options.map((o) => ({ ...o, isCorrect: o.isCorrect ?? true }));
          const list = authored.some((c) => !c.isCorrect) ? authored : [...authored, distractorFor(e, v, levels)];
          issues.push(...choiceIssues(`${e.id}:${v.variantId}`, list));
        }
  return issues;
}
