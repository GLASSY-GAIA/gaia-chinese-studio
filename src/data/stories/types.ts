import type { HskStage, StoryLevel } from "@/types/story";

/** A milestone badge: earned when every listed arc is complete. */
export interface StoryBadge {
  id: string;
  zh: string;
  en: string;
  vi: string;
  emoji: string;
  /** Arc ids that must all be complete. */
  arcs: string[];
}

export interface StoryRewards {
  /** Story XP per finished event (awarded once per event). */
  xpPerEvent: number;
  /** Coins per completed arc (shown on the hub). */
  coinsPerArc: number;
  badges: StoryBadge[];
  /** Earned when every arc of the story is complete. */
  trophy: Omit<StoryBadge, "arcs">;
}

/**
 * One story in the STORY hub. A story is pure data: adding one (a Shanghai coffee shop, Beijing
 * airport, a night market…) means writing its levels and adding it to STORIES in ./index.ts.
 * Event ids must be unique across every story (prefix them with the story id).
 */
export interface StoryMeta {
  id: string;
  /** Title in Chinese plus authored translations (other workspaces translate at runtime). */
  titleByLang: { zh: string; en: string; vi: string } & Record<string, string>;
  /** Short tagline under the title. */
  taglineByLang: Record<string, string>;
  /** "How it works" text on the hub. */
  aboutByLang?: Record<string, string>;
  /** Icon id for the story switcher (see StoryIcon). */
  icon: "hotpot" | "store";
  /** Source label on saved snippets ("Story · Haidilao") and the tag added to them. */
  source: string;
  tag: string;
  /** Context for runtime translation of lines into other workspaces. */
  translationContext: string;
  /** NPC speech rate per level (defaults to the engine's npcRateFor). */
  npcRate?(level: HskStage): number;
  /** Story-specific stage (store exploration, service badges); default is the plain scene. */
  stage?: "meiyijia";
  /** Story-specific soundscape profile. */
  soundscape?: "hotpot" | "meiyijia";
  rewards?: StoryRewards;
  /** The HSK bands → chapters → scenes (built lazily, then cached). */
  levels(): StoryLevel[];
}
