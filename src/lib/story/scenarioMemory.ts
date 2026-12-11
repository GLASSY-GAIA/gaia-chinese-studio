import { GLOSSARY } from "@/data/story/glossary";
import { applyMixue, emptyMixue, mixueMatches, parseMixue } from "./mixueMemory";
import type { CoffeeProfile, MemoryPatch, ScenarioMemory, StoryEvent, StoryLine } from "@/types/story";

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
  soupGoal: null,
  purchasedItems: [],
  bonePreference: null,
  candidate: {},
  coffee: emptyCoffee(),
  mixue: emptyMixue(),
});

/** 瑞幸咖啡: an empty coffee profile. */
export function emptyCoffee(): CoffeeProfile {
  return { favoriteCategory: null, preferredTemp: null, preferredSweetness: null, preferredMilk: null, coffeeStrength: null, budgetPerDrink: null, coworkerUsualDrink: null, pastOrderMistake: null, tried: [], orders: 0 };
}

function applyCoffee(c: CoffeeProfile, p: NonNullable<MemoryPatch["coffee"]>): CoffeeProfile {
  return {
    favoriteCategory: p.favoriteCategory ?? c.favoriteCategory,
    preferredTemp: p.preferredTemp ?? c.preferredTemp,
    preferredSweetness: p.preferredSweetness ?? c.preferredSweetness,
    preferredMilk: p.preferredMilk ?? c.preferredMilk,
    coffeeStrength: p.coffeeStrength ?? c.coffeeStrength,
    budgetPerDrink: p.budgetPerDrink ?? c.budgetPerDrink,
    coworkerUsualDrink: p.coworkerUsualDrink ?? c.coworkerUsualDrink,
    pastOrderMistake: p.pastOrderMistake ?? c.pastOrderMistake,
    tried: p.tried ? add(c.tried, p.tried).slice(-30) : c.tried,
    orders: c.orders + (p.order ? 1 : 0),
  };
}

function parseCoffee(raw: unknown): CoffeeProfile {
  const base = emptyCoffee();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Partial<CoffeeProfile>;
  const oneOf = <T extends string>(v: unknown, list: readonly T[]): T | null => (typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : null);
  return {
    favoriteCategory: oneOf(r.favoriteCategory, ["coffee", "latte", "tea", "milk"] as const),
    preferredTemp: oneOf(r.preferredTemp, ["冰", "热", "少冰", "去冰"] as const),
    preferredSweetness: oneOf(r.preferredSweetness, ["正常糖", "少糖", "无糖"] as const),
    preferredMilk: oneOf(r.preferredMilk, ["牛奶", "燕麦奶", "厚乳"] as const),
    coffeeStrength: oneOf(r.coffeeStrength, ["标准", "浓一点"] as const),
    budgetPerDrink: typeof r.budgetPerDrink === "number" ? r.budgetPerDrink : null,
    coworkerUsualDrink: typeof r.coworkerUsualDrink === "string" ? r.coworkerUsualDrink : null,
    pastOrderMistake: typeof r.pastOrderMistake === "string" ? r.pastOrderMistake : null,
    tried: Array.isArray(r.tried) ? r.tried.filter((x): x is string => typeof x === "string") : [],
    orders: typeof r.orders === "number" ? r.orders : 0,
  };
}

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
    soupGoal: patch.goal ?? mem.soupGoal ?? null,
    purchasedItems: patch.buy ? add(mem.purchasedItems ?? [], patch.buy).slice(-40) : (mem.purchasedItems ?? []),
    bonePreference: patch.bones ?? mem.bonePreference ?? null,
    candidate: patch.cand ? { ...(mem.candidate ?? {}), ...patch.cand } : (mem.candidate ?? {}),
    coffee: patch.coffee ? applyCoffee(mem.coffee ?? emptyCoffee(), patch.coffee) : (mem.coffee ?? emptyCoffee()),
    mixue: patch.mixue ? applyMixue(mem.mixue ?? emptyMixue(), patch.mixue) : (mem.mixue ?? emptyMixue()),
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
    soupGoal: typeof r.soupGoal === "string" ? r.soupGoal : null,
    purchasedItems: strs(r.purchasedItems),
    bonePreference: r.bonePreference === "few" || r.bonePreference === "any" ? r.bonePreference : null,
    candidate: r.candidate && typeof r.candidate === "object" ? Object.fromEntries(Object.entries(r.candidate).filter((e): e is [string, string] => typeof e[1] === "string")) : {},
    coffee: parseCoffee(r.coffee),
    mixue: parseMixue(r.mixue),
  };
}

/**
 * Does the memory satisfy a recall condition: "dislike:香菜", "spice:mild", "soup:番茄锅", "order:毛肚", "allergy",
 * "budget", "birthday", "party", "ordered" (any dish); 广州菜市场: "goal", "buy:ribs", "bones:few", "regular".
 */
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
    case "ordered":
      return mem.orderedDishes.length > 0;
    case "allergy":
      return value ? mem.allergies.includes(value) : mem.allergies.length > 0;
    case "budget":
      return mem.budgetLimit != null;
    case "birthday":
      return mem.isBirthday;
    case "party":
      return mem.partySize != null;
    // 广州菜市场
    case "goal":
      return Boolean(mem.soupGoal);
    case "buy":
      return (mem.purchasedItems ?? []).includes(value);
    case "bones":
      return mem.bonePreference === value;
    case "regular":
      return (mem.purchasedItems ?? []).length >= 4;
    // 求职冒险 candidate profile: "cand:strength=analytical" (a value) or "cand:salary" (any value).
    case "cand": {
      const [k, v] = (value ?? "").split("=");
      const got = mem.candidate?.[k];
      return v === undefined ? Boolean(got) : got === v;
    }
    // 瑞幸咖啡: "coffee:temp:冰", "coffee:sweet:少糖", "coffee:milk:燕麦奶", "coffee:cat:latte", "coffee:coworker", "coffee:mistake", "coffee:budget"
    case "coffee":
      return coffeeMatches(mem.coffee ?? emptyCoffee(), value, when.split(":")[2]);
    // 蜜雪冰城: "mixue:sweet:少糖", "mixue:nomilk", "mixue:issue"… (see mixueMemory.ts)
    case "mixue":
      return mixueMatches(mem.mixue ?? emptyMixue(), value, when.split(":")[2]);
    default:
      return false;
  }
}

function coffeeMatches(c: CoffeeProfile, key: string, value: string | undefined): boolean {
  switch (key) {
    case "temp":
      return c.preferredTemp === value || (value === "冰" && (c.preferredTemp === "少冰" || c.preferredTemp === "去冰"));
    case "sweet":
      return c.preferredSweetness === value;
    case "milk":
      return c.preferredMilk === value;
    case "cat":
      return c.favoriteCategory === value;
    case "coworker":
      return Boolean(c.coworkerUsualDrink);
    case "mistake":
      return Boolean(c.pastOrderMistake);
    case "budget":
      return c.budgetPerDrink != null;
    case "regular":
      return c.orders >= 5;
    default:
      return false;
  }
}

/** Soup goals the market story can remember, for translated recall lines. */
const GOAL_LABEL: Record<string, [string, string]> = {
  冬瓜玉米排骨汤: ["winter melon, corn and rib soup", "canh bí đao ngô sườn"],
  家常汤: ["an everyday home-style soup", "một nồi canh gia đình"],
  莲藕排骨汤: ["lotus root and rib soup", "canh củ sen hầm sườn"],
};

const ZH_NUM = ["零", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

function fill(text: string, mem: ScenarioMemory, lang: "zh" | "en" | "vi"): string {
  const gloss = (zh: string | null) => {
    if (!zh) return "";
    if (lang === "zh") return zh;
    const g = GLOSSARY[zh];
    return g ? (lang === "en" ? g[0] : g[1]) : zh;
  };
  const party = mem.partySize ?? 2;
  const goal = mem.soupGoal ?? "";
  return text
    .replace(/\{budget\}/g, String(mem.budgetLimit ?? 100))
    .replace(/\{drinkBudget\}/g, String(mem.coffee?.budgetPerDrink ?? 15))
    .replace(/\{goal\}/g, lang === "zh" ? goal : GOAL_LABEL[goal]?.[lang === "vi" ? 1 : 0] ?? goal)
    .replace(/\{party\}/g, lang === "zh" ? (ZH_NUM[party] ?? String(party)) : String(party))
    .replace(/\{allergy\}/g, gloss(mem.allergies[mem.allergies.length - 1] ?? null))
    .replace(/\{soup\}/g, gloss(mem.selectedSoupBase))
    .replace(/\{dishes\}/g, mem.orderedDishes.slice(-3).map(gloss).join(lang === "zh" ? "、" : ", "));
}

/** Fill {party} / {allergy} / {soup} in a line from memory, in every language. */
export function fillLine(line: StoryLine, mem: ScenarioMemory): StoryLine {
  if (!/\{(party|allergy|soup|budget|goal|dishes|drinkBudget)\}/.test(line.chinese + Object.values(line.translationsByLang).join(""))) return line;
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
