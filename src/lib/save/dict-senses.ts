"use client";
import { senseLines } from "../dictionary/gloss";
import { getCoreDictionary, getDictionaryStore } from "../dictionary";

const MAX_PER_WORD = 240;

/**
 * Every dictionary sense of each word (bundled zh-vi-core + imported Yomitan dictionaries),
 * lower-cased and joined, for the search index. The word layer shows ONE gloss per token
 * ("yên lặng"), but a search for any of its other senses ("yên tĩnh") must still find it.
 */
export async function dictSensesFor(words: string[]): Promise<string> {
  const keys = [...new Set(words.filter(Boolean))];
  if (!keys.length) return "";
  const [user, core] = await Promise.all([
    getDictionaryStore().getTerms(keys).catch(() => new Map()),
    getCoreDictionary().getTerms(keys).catch(() => new Map()),
  ]);
  const out: string[] = [];
  for (const w of keys) {
    const lines = [...(user.get(w) ?? []), ...(core.get(w) ?? [])].flatMap((e) => senseLines(e));
    let acc = "";
    for (const l of new Set(lines.map((x) => x.toLowerCase()))) {
      if (acc.length + l.length > MAX_PER_WORD) break;
      acc += (acc ? " | " : "") + l;
    }
    if (acc) out.push(acc);
  }
  return out.join(" | ");
}
