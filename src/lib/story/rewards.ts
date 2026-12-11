import type { StoryMeta } from "@/data/stories/types";
import type { StoryLevel, StoryProgress } from "@/types/story";
import { isArcDone } from "./storyEngine";

/*
 * Progression on top of the per-event XP: coins and an ingredient card for each finished arc, and
 * the seven achievements. Pure: give it the progress after a completion, get the new progress plus
 * what was just earned (for the end-of-scene strip).
 */

export const coinsForArc = (level: number) => 20 + level * 10;

export interface Earned {
  coins: number;
  card: string | null;
  achievements: string[];
}

const done = (p: StoryProgress, id: string) => (p.eventCompletionCount[id] ?? 0) > 0;

/** Which achievements the progress satisfies (ids from HAIDILAO_ACHIEVEMENTS). */
export function achievementsFor(p: StoryProgress, levels: StoryLevel[]): string[] {
  const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
  const arcs = levels.flatMap((l) => l.arcs);
  const arcDone = (id: string) => arcs.some((a) => a.id === id && a.events.every((e) => done(p, e.id)));
  const mem = p.memory;
  const out: string[] = [];
  if (arcs.some((a) => a.events.length && a.events.every((e) => done(p, e.id)))) out.push("first_hotpot");
  if (events.filter((e) => e.interactiveProp?.type === "ordering_tablet" && done(p, e.id)).length >= 3) out.push("order_pro");
  if (mem && (mem.spiceTolerance === "hot" || ["麻辣锅", "牛油锅"].includes(mem.selectedSoupBase ?? ""))) out.push("spice_lover");
  if (events.filter((e) => e.zone === "sauce" && done(p, e.id)).length >= 3) out.push("sauce_master");
  if (arcDone("hsk5-arc1") || arcDone("hsk6-arc1")) out.push("party_host");
  if (Object.values(p.bestScore).filter((s) => s >= 85).length >= 10) out.push("communicator");
  if (events.length && events.every((e) => done(p, e.id))) out.push("hotpot_master");
  return out;
}

/** Award coins + card for any newly finished arc, and any newly met achievements. */
export function applyRewards(p: StoryProgress, story: Pick<StoryMeta, "cards" | "achievements">, levels: StoryLevel[]): { progress: StoryProgress; earned: Earned } {
  const rewarded = new Set(p.rewardedArcs ?? []);
  let coins = 0;
  let card: string | null = null;
  for (const level of levels)
    for (const arc of level.arcs)
      if (!rewarded.has(arc.id) && arc.events.length && arc.events.every((e) => done(p, e.id))) {
        rewarded.add(arc.id);
        coins += coinsForArc(level.level);
        card = story.cards?.[arc.id] ? arc.id : card;
      }
  const had = new Set(p.achievements ?? []);
  const known = new Set((story.achievements ?? []).map((a) => a.id));
  const fresh = achievementsFor(p, levels).filter((a) => known.has(a) && !had.has(a));
  return {
    progress: { ...p, coins: (p.coins ?? 0) + coins, rewardedArcs: [...rewarded], achievements: [...had, ...fresh] },
    earned: { coins, card, achievements: fresh },
  };
}

/** Coins, badges and the trophy of a story with arc-based rewards (美宜佳), shown on the hub. Pure. */
export function storyRewards(story: StoryMeta, progress: StoryProgress) {
  const r = story.rewards;
  if (!r) return null;
  const arcs = story.levels().flatMap((l) => l.arcs);
  const done = new Set(arcs.filter((a) => isArcDone(progress, a)).map((a) => a.id));
  return {
    coins: done.size * r.coinsPerArc,
    maxCoins: arcs.length * r.coinsPerArc,
    badges: r.badges.map((b) => ({ ...b, earned: b.arcs.every((id) => done.has(id)) })),
    trophy: { ...r.trophy, earned: arcs.length > 0 && done.size === arcs.length },
  };
}
