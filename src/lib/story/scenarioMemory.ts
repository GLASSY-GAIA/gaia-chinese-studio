import { GLOSSARY } from "@/data/story/glossary";
import type { MemoryPatch, ScenarioMemory, StoryEvent, StoryLine } from "@/types/story";

/*
 * Scenario memory: what the story remembers about the learner (spice, broth, dislikes, dishes,
 * allergies, budget, birthday, party size). Replies write to it; later NPC lines read from it
 * ("记得您不吃香菜"). Pure functions; the store keeps it in localStorage with the progress.
 */

export const emptyMemory = (): ScenarioMemory => ({
  spiceTolerance: null,
  selectedSoupBase: null,
  dislikedIngredients: [],
  orderedDishes: [],
  allergies: [],
  budgetLimit: null,
  isBirthday: false,
  partySize: null,
});

const add = (list: string[], items: string[]) => [...list, ...items.filter((x) => !list.includes(x))];

export function applyMemory(mem: ScenarioMemory, patch: MemoryPatch | undefined): ScenarioMemory {
  if (!patch) return mem;
  return {
    spiceTolerance: patch.spice !== undefined ? patch.spice : mem.spiceTolerance,
    selectedSoupBase: patch.soup ?? mem.selectedSoupBase,
    dislikedIngredients: patch.dislike ? add(mem.dislikedIngredients, [patch.dislike]) : mem.dislikedIngredients,
    orderedDishes: patch.order ? add(mem.orderedDishes, patch.order).slice(-24) : mem.orderedDishes,
    allergies: patch.allergy ? add(mem.allergies, [patch.allergy]) : mem.allergies,
    budgetLimit: patch.budget ?? mem.budgetLimit,
    isBirthday: patch.birthday ?? mem.isBirthday,
    partySize: patch.party ?? mem.partySize,
  };
}

/** Read a stored memory defensively (older saves have none). */
export function parseMemory(raw: unknown): ScenarioMemory {
  const base = emptyMemory();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Partial<ScenarioMemory>;
  const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  return {
    spiceTolerance: r.spiceTolerance === "none" || r.spiceTolerance === "mild" || r.spiceTolerance === "medium" || r.spiceTolerance === "hot" ? r.spiceTolerance : null,
    selectedSoupBase: typeof r.selectedSoupBase === "string" ? r.selectedSoupBase : null,
    dislikedIngredients: strs(r.dislikedIngredients),
    orderedDishes: strs(r.orderedDishes),
    allergies: strs(r.allergies),
    budgetLimit: typeof r.budgetLimit === "number" ? r.budgetLimit : null,
    isBirthday: r.isBirthday === true,
    partySize: typeof r.partySize === "number" ? r.partySize : null,
  };
}

/** Does the memory satisfy a recall condition: "dislike:香菜", "spice:mild", "soup:番茄锅", "order:毛肚", "allergy", "budget", "birthday", "party". */
export function memoryMatches(mem: ScenarioMemory, when: string): boolean {
  const [key, value] = when.split(":");
  switch (key) {
    case "dislike":
      return mem.dislikedIngredients.includes(value);
    case "spice":
      return mem.spiceTolerance === value;
    case "soup":
      return mem.selectedSoupBase === value;
    case "order":
      return mem.orderedDishes.some((d) => d.includes(value));
    case "allergy":
      return value ? mem.allergies.includes(value) : mem.allergies.length > 0;
    case "budget":
      return mem.budgetLimit != null;
    case "birthday":
      return mem.isBirthday;
    case "party":
      return mem.partySize != null;
    default:
      return false;
  }
}

const ZH_NUM = ["零", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

function fill(text: string, mem: ScenarioMemory, lang: "zh" | "en" | "vi"): string {
  const gloss = (zh: string | null) => {
    if (!zh) return "";
    if (lang === "zh") return zh;
    const g = GLOSSARY[zh];
    return g ? (lang === "en" ? g[0] : g[1]) : zh;
  };
  const party = mem.partySize ?? 2;
  return text
    .replace(/\{party\}/g, lang === "zh" ? (ZH_NUM[party] ?? String(party)) : String(party))
    .replace(/\{allergy\}/g, gloss(mem.allergies[mem.allergies.length - 1] ?? null))
    .replace(/\{soup\}/g, gloss(mem.selectedSoupBase));
}

/** Fill {party} / {allergy} / {soup} in a line from memory, in every language. */
export function fillLine(line: StoryLine, mem: ScenarioMemory): StoryLine {
  if (!/\{(party|allergy|soup)\}/.test(line.chinese + Object.values(line.translationsByLang).join(""))) return line;
  const tr: Record<string, string> = {};
  for (const [k, v] of Object.entries(line.translationsByLang)) tr[k] = fill(v, mem, k === "vi" ? "vi" : "en");
  return { chinese: fill(line.chinese, mem, "zh"), pinyin: line.pinyin, translationsByLang: tr };
}

/** The NPC's opening line when the memory matches one of the event's recall lines, else null. */
export function recallLineFor(event: StoryEvent, mem: ScenarioMemory): StoryLine | null {
  const hit = event.recall?.find((r) => memoryMatches(mem, r.when));
  return hit ? fillLine(hit.line, mem) : null;
}

/** Index (0-based, authored order) of a reply from its option id: "…-v1-o3" → 2. */
export const optionIndex = (optionId: string) => {
  const m = optionId.match(/-o(\d+)$/);
  return m ? Number(m[1]) - 1 : -1;
};
