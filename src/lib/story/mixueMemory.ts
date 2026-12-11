import type { MemoryPatch, MixueProfile } from "@/types/story";

/*
 * 蜜雪冰城 scenario memory: the learner's ice cream & drink profile. Replies and the 🍦 counter
 * simulator write it; later NPC lines read it ("mixue:sweet:少糖" → the coworker suggests a less-sweet
 * drink, "mixue:nomilk" → staff skip milk-heavy drinks, "mixue:issue" → you're reminded to check
 * cup labels at pickup). Pure functions; kept in localStorage with the rest of the story progress.
 */

export function emptyMixue(): MixueProfile {
  return {
    favoriteCategory: null,
    favoriteIceCreamFlavor: null,
    preferredDrinkCategory: null,
    sweetnessPreference: null,
    icePreference: null,
    preferredToppings: [],
    typicalBudget: null,
    favoriteBranch: null,
    frequentlyOrdered: [],
    pastOrderIssue: null,
    dislikesMilkTea: false,
    orders: 0,
  };
}

const add = (list: string[], items: string[]) => [...list, ...items.filter((x) => !list.includes(x))];

export function applyMixue(m: MixueProfile, p: NonNullable<MemoryPatch["mixue"]>): MixueProfile {
  return {
    favoriteCategory: p.favoriteCategory ?? m.favoriteCategory,
    favoriteIceCreamFlavor: p.favoriteIceCreamFlavor ?? m.favoriteIceCreamFlavor,
    preferredDrinkCategory: p.preferredDrinkCategory ?? m.preferredDrinkCategory,
    sweetnessPreference: p.sweetnessPreference ?? m.sweetnessPreference,
    icePreference: p.icePreference ?? m.icePreference,
    preferredToppings: p.toppings ? add(m.preferredToppings, p.toppings).slice(-6) : m.preferredToppings,
    typicalBudget: p.typicalBudget ?? m.typicalBudget,
    favoriteBranch: p.favoriteBranch ?? m.favoriteBranch,
    // Latest last, repeats allowed (it's a frequency list), capped.
    frequentlyOrdered: p.ordered ? [...m.frequentlyOrdered, ...p.ordered].slice(-40) : m.frequentlyOrdered,
    pastOrderIssue: p.pastOrderIssue ?? m.pastOrderIssue,
    dislikesMilkTea: p.dislikesMilkTea ?? m.dislikesMilkTea,
    orders: m.orders + (p.order ? 1 : 0),
  };
}

function oneOf<T extends string>(v: unknown, list: readonly T[]): T | null {
  return typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : null;
}

export function parseMixue(raw: unknown): MixueProfile {
  const base = emptyMixue();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Partial<Record<keyof MixueProfile, unknown>>;
  const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  return {
    favoriteCategory: oneOf(r.favoriteCategory, ["icecream", "fruittea", "milktea", "lemonade"] as const),
    favoriteIceCreamFlavor: typeof r.favoriteIceCreamFlavor === "string" ? r.favoriteIceCreamFlavor : null,
    preferredDrinkCategory: oneOf(r.preferredDrinkCategory, ["lemonade", "fruittea", "milktea"] as const),
    sweetnessPreference: oneOf(r.sweetnessPreference, ["少糖", "正常糖", "不加糖"] as const),
    icePreference: oneOf(r.icePreference, ["冰的", "少冰", "去冰", "常温"] as const),
    preferredToppings: strs(r.preferredToppings),
    typicalBudget: typeof r.typicalBudget === "number" ? r.typicalBudget : null,
    favoriteBranch: typeof r.favoriteBranch === "string" ? r.favoriteBranch : null,
    frequentlyOrdered: strs(r.frequentlyOrdered),
    pastOrderIssue: typeof r.pastOrderIssue === "string" ? r.pastOrderIssue : null,
    dislikesMilkTea: r.dislikesMilkTea === true,
    orders: typeof r.orders === "number" ? r.orders : 0,
  };
}

/**
 * Recall keys: "mixue:cat:icecream", "mixue:drink:fruittea", "mixue:sweet:少糖", "mixue:ice:少冰",
 * "mixue:nomilk", "mixue:issue", "mixue:budget", "mixue:regular" (5+ paid simulator orders).
 */
export function mixueMatches(m: MixueProfile, key: string, value: string | undefined): boolean {
  switch (key) {
    case "cat":
      return m.favoriteCategory === value;
    case "drink":
      return m.preferredDrinkCategory === value;
    case "sweet":
      return m.sweetnessPreference === value;
    case "ice":
      return m.icePreference === value;
    case "nomilk":
      return m.dislikesMilkTea;
    case "issue":
      return Boolean(m.pastOrderIssue);
    case "budget":
      return m.typicalBudget != null;
    case "regular":
      return m.orders >= 5;
    default:
      return false;
  }
}

/** The recall keys a patch makes true ("mixue:sweet:少糖", "mixue:issue"…), for the story auditor. */
export function mixueWriterKeys(p: MemoryPatch["mixue"]): string[] {
  if (!p) return [];
  const out: string[] = [];
  if (p.favoriteCategory) out.push(`mixue:cat:${p.favoriteCategory}`);
  if (p.preferredDrinkCategory) out.push(`mixue:drink:${p.preferredDrinkCategory}`);
  if (p.sweetnessPreference) out.push(`mixue:sweet:${p.sweetnessPreference}`);
  if (p.icePreference) out.push(`mixue:ice:${p.icePreference}`);
  if (p.dislikesMilkTea) out.push("mixue:nomilk");
  if (p.pastOrderIssue) out.push("mixue:issue");
  if (p.typicalBudget != null) out.push("mixue:budget");
  return out;
}
