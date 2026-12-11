import type { StoryMeta } from "@/data/stories/types";
import type { StoryProgress } from "@/types/story";
import { isArcDone } from "./storyEngine";

/** Coins, badges and the trophy a learner has earned in one story (pure; shown on the hub). */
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
