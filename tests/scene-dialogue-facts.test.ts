import { describe, expect, it } from "vitest";
import { STORIES } from "@/data/stories";
import type { DialogueTurn, DialogueVariant, StoryEvent } from "@/types/story";
import { renderStage, stageTexts } from "./story-stage-render";

/*
 * What the NPCs say must match what the background shows. For every event of every story, the
 * stage is rendered and its text read back (signs, screens, plates, price boards), then each fact
 * the dialogue states is looked up in it:
 *   - licence plates (川A·D2815), order / pickup numbers (A057, 028), clock times (23:40), exit letters (C出口),
 *   - prices of things on a board ("担担面 ··· 12" vs "担担面十二块").
 * A kind of fact is only checked when the scene shows that kind of fact at all (a line may mention a
 * plate in a scene with no car), and a price is fine when the board's price is said in the same sentence
 * ("宽窄巷子三十块，奎星楼街才十二块").
 */

const DIGIT: Record<string, number> = { 零: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
function cnNumber(t: string): number {
  let total = 0;
  let cur = 0;
  for (const ch of t) {
    if (ch in DIGIT) cur = DIGIT[ch];
    else {
      total += (cur || 1) * (ch === "十" ? 10 : ch === "百" ? 100 : 1000);
      cur = 0;
    }
  }
  return total + cur;
}
/** "十二块" → "12块", "八块五" → "8.5块": prices written in Chinese numerals, as digits. */
export const priceDigits = (s: string) => s.replace(/([零一二两三四五六七八九十百千]+)(块|元)([一二三四五六七八九](?![斤个份碗杯盒瓶块串]))?/g, (_, n: string, u: string, j?: string) => `${cnNumber(n)}${j ? `.${DIGIT[j]}` : ""}${u}`);

/**
 * A unit price: a number with 元 / 块钱 / ¥, or 块 followed by a unit ("六块一斤"). A bare 块 can be
 * the measure word (一块豆腐) and a total (一共三块钱) is not a board price, so neither counts.
 */
const PRICE = /(?<!(?:一共|总共|共|才一共)\s*)(?:(?:[¥￥]\s*(\d+(?:\.\d+)?))|(\d+(?:\.\d+)?)\s*(?:元|块钱|块(?=一[斤个份碗杯盒瓶块串两])))/g;

const FACTS: Array<[kind: string, re: RegExp]> = [
  ["licence plate", /[京沪粤川浙苏鲁津渝鄂湘][A-Z]·?[A-Z0-9]{5}/g],
  ["order number", /(?<![A-Za-z0-9])[A-Z]\d{3}(?!\d)/g],
  ["pickup number", /(?<![0-9.:])0\d{2}(?![0-9])/g],
  ["clock time", /\d{1,2}[:：]\d{2}/g],
  ["exit letter", /[A-H](?=\s*(?:号)?出口)|(?<=出口\s*)[A-H]/g],
];

function linesOf(e: StoryEvent): string[] {
  const out: string[] = [];
  const add = (v: DialogueVariant | DialogueTurn) => out.push(v.npcLine.chinese, v.npcFollowUpSuccess.chinese, v.npcFollowUpConfused.chinese, ...v.options.map((o) => o.chineseTemplate));
  for (const v of e.variants) {
    add(v);
    v.turns?.forEach(add);
  }
  e.followUps?.forEach((t) => t.forEach(add));
  return out.map(priceDigits);
}

/** "担担面 ··· 12", "豆浆 2", "青菜 ¥4/斤" on the stage: item → the prices shown for it. */
function boardPrices(texts: string[]): Map<string, Set<string>> {
  const out = new Map<string, Set<string>>();
  for (const t of texts)
    for (const m of t.matchAll(/(\p{Script=Han}{2,5})\s*(?:[·…]+\s*)?[¥￥]?\s*(\d+(?:\.\d+)?)/gu)) {
      if (!out.has(m[1])) out.set(m[1], new Set());
      out.get(m[1])!.add(m[2]);
    }
  return out;
}

export function factMismatches(e: StoryEvent, texts: string[]): string[] {
  const art = texts.join(" | ");
  const lines = linesOf(e);
  const said = lines.join(" ");
  const out: string[] = [];
  for (const [kind, re] of FACTS) {
    const shown = new Set((art.match(re) ?? []).map((x) => x.replace("：", ":")));
    if (!shown.size) continue;
    for (const f of new Set((said.match(re) ?? []).map((x) => x.replace("：", ":")))) if (!shown.has(f)) out.push(`${kind} ${f} is said, but the scene shows ${[...shown].join(", ")}`);
  }
  const boards = boardPrices(texts);
  for (const line of lines)
    for (const sentence of line.split(/[。！？!?]/))
      for (const [item, prices] of boards) {
        const at = sentence.indexOf(item);
        if (at < 0) continue;
        const after = sentence.slice(at + item.length).split(/[，、；,;]/)[0];
        const first = [...after.matchAll(PRICE)][0];
        // the price has to follow the item closely ("菜心六块一斤"), not a different thing later on
        if (!first || (first.index ?? 99) > 6) continue;
        const sentencePrices = [...sentence.matchAll(PRICE)].map((m) => m[1] ?? m[2]);
        if (!sentencePrices.some((p) => prices.has(p))) out.push(`"${sentence}" prices ${item} at ${first[1] ?? first[2]}, but the board says ${[...prices].join(" / ")}`);
      }
  return out;
}

describe("NPC dialogue matches what the background shows", () => {
  it("reads numerals in prices", () => {
    expect(priceDigits("担担面十二块，八块五一斤")).toBe("担担面12块，8.5块一斤");
    expect(priceDigits("我要一块豆腐")).toBe("我要1块豆腐");
    expect("我要1块豆腐".match(PRICE)).toBeNull();
    expect("一共3块钱".match(PRICE)).toBeNull();
    expect("菜心6块一斤".match(PRICE)).toEqual(["6块"]);
  });

  for (const story of STORIES)
    it(`${story.id}: plates, numbers, times and prices in the dialogue are the ones on screen`, () => {
      const problems: string[] = [];
      let checked = 0;
      for (const level of story.levels())
        for (const arc of level.arcs)
          for (const e of arc.events) {
            const texts = stageTexts(renderStage(story.stage, e));
            checked++;
            for (const p of factMismatches(e, texts)) problems.push(`${e.id} (${e.backgroundId}): ${p}`);
          }
      expect(checked).toBeGreaterThan(0);
      expect(problems).toEqual([]);
    });
});
