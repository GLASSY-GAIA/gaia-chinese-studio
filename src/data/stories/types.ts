import type { BackgroundId, HskStage, ServiceKey, ServiceStatus, StoryEvent, StoryLevel } from "@/types/story";
import type { SoundProfile } from "@/lib/story/soundscapeEngine";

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
  icon: "hotpot" | "store" | "market" | "cafe" | "icecream" | "career" | "home" | "metro" | "noodles" | "livestream" | "factory";
  /** Source label on saved snippets ("Story · Haidilao") and the tag added to them. */
  source: string;
  tag: string;
  /** Context for runtime translation of lines into other workspaces. */
  translationContext: string;
  /** NPC speech rate per level (defaults to the engine's npcRateFor). */
  npcRate?(level: HskStage): number;
  /** Whether pinyin shows by default at a level (defaults to the engine's scaffolding). */
  pinyinFor?(level: HskStage): boolean;
  /** Translations (译) start ON at every level, in the active workspace language. */
  translationsOn?: boolean;
  /** Story-specific stage (store exploration, service badges); default is the plain scene. */
  stage?: "meiyijia" | "market" | "luckin" | "mixue" | "retail" | "pku" | "metro" | "sichuan" | "livestream" | "guangdong";
  /** Story-specific soundscape profile. */
  soundscape?: SoundProfile;
  /** Per-scene soundscape (e.g. HQ offices vs the shop floor); falls back to `soundscape`. */
  soundscapeFor?(event: StoryEvent): SoundProfile;
  rewards?: StoryRewards;
  /** Show the six skill meters (listening, speaking, reading, vocabulary, pragmatics, problem-solving) on the hub. */
  skillMeters?: boolean;
  /** The HSK bands → chapters → scenes (built lazily, then cached). */
  levels(): StoryLevel[];
  /** Explorable areas (🗺️ explore overlay). Events point at one with `zone`. */
  zones?: StoryZone[];
  /** Facts about the branch the story is set in (services drive the availability badges). */
  branch?: BranchData;
  /** Achievements shown on the hub. */
  achievements?: StoryAchievement[];
  /** One collectible card per arc (awarded with the arc's coins). */
  cards?: Record<string, StoryCard>;
}

type Names = { zh: string; en: string; vi: string };

/** One thing to look at in an area: a soup, a dish, a sauce, a service… */
export interface ZoneItem {
  zh: string;
  en: string;
  vi: string;
  /** Short tag shown beside it: a spice meter, a cook time, a price note. */
  tag?: string;
  /** Branch service this item stands for (shows its availability badge). */
  service?: ServiceKey;
}

export interface ZoneGroup {
  id: string;
  label: Names;
  items: ZoneItem[];
}

export interface StoryZone {
  id: string;
  /** Chinese name first, e.g. 锅底选择区. */
  name: Names;
  icon: string;
  bg: BackgroundId;
  blurb: { en: string; vi: string };
  groups: ZoneGroup[];
}

/**
 * Branch facts, in the shape the spec asks for. Anything not verified against the real branch is
 * marked as simulated (source) and verificationDate stays null: never shown as real.
 */
export interface BranchData {
  brand: string;
  city: string;
  branch: string;
  address: string;
  menu: string;
  soupBases: string[];
  ingredients: string[];
  portionSize: string[];
  price: string;
  promotions: Array<{ zh: string; en: string; vi: string }>;
  services: Record<ServiceKey, ServiceStatus>;
  source: string;
  verificationDate: string | null;
}

export interface StoryAchievement {
  id: string;
  icon: string;
  name: Names;
  rule: { en: string; vi: string };
}

export interface StoryCard {
  zh: string;
  en: string;
  vi: string;
  icon: string;
}
