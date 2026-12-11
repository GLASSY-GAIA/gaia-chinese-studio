/**
 * 《火锅大冒险：海底捞的一天》 Hot Pot Adventure: A Day at Haidilao.
 *
 * The STORY pane's data model. Every level, arc, playable event, hotspot, in-scene prop and
 * paraphrased dialogue turn is typed here; the campaign itself lives in src/data/story and the
 * state machine in src/lib/story/storyEngine.ts.
 *
 * Translations are keyed by workspace id ("vi", "en", "ja", …). The campaign is authored in
 * Vietnamese and English; the other workspaces are filled at runtime (src/lib/story/translate.ts)
 * and cached on the device.
 */

export type HskStage = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type NpcExpression =
  | "welcoming" // Warm standard Haidilao smile
  | "happy_delighted" // Big grin / waving hand on score >= 65
  | "explaining" // Pointing toward menu / pot / sauce bar
  | "surprised" // Wide eyes on unexpected mishap
  | "confused"; // Tilted head, furrowed brows, sweat-drop + '?' pixel bubble (score < 65)

export type NpcId = "greeter_xiaolin" | "server_xiaochen" | "noodle_master_wang" | "manager_zhou" | "local_friend_anu" | "cashier_xiaoyu";

export type BackgroundId = "entrance_facade" | "reception_desk" | "waiting_area" | "dining_booth" | "sauce_bar" | "noodle_stage" | "checkout_counter";

/** The nine explorable areas of the restaurant (🗺️ 探索海底捞). */
export type ZoneId = "entrance" | "reception" | "waiting" | "table" | "soup" | "menu" | "sauce" | "service" | "payment";

/** Branch perks that vary by restaurant; shown as an availability badge on events that use them. */
export type ServiceKey = "waiting_snacks" | "hair_ties" | "glasses_cloth" | "manicure" | "noodle_show" | "birthday" | "kids_area" | "sauce_bar" | "private_room";
export type ServiceStatus = "available" | "not_available" | "unverified";

/**
 * What the story remembers about the learner across events (scenario memory), kept in localStorage.
 * Later NPC lines adapt to it ("记得您不吃香菜").
 */
export interface ScenarioMemory {
  spiceTolerance: "none" | "mild" | "medium" | "hot" | null;
  selectedSoupBase: string | null;
  dislikedIngredients: string[];
  orderedDishes: string[];
  allergies: string[];
  budgetLimit: number | null;
  isBirthday: boolean;
  partySize: number | null;
}

/** A change to the memory made by a chosen reply or a prop. */
export interface MemoryPatch {
  spice?: ScenarioMemory["spiceTolerance"];
  soup?: string;
  dislike?: string;
  order?: string[];
  allergy?: string;
  budget?: number;
  birthday?: boolean;
  party?: number;
}

/** An NPC line used instead of the usual one when the memory matches, e.g. "dislike:香菜", "spice:mild", "soup:番茄锅", "order:毛肚", "allergy", "budget", "birthday". */
export interface RecallLine {
  when: string;
  line: StoryLine;
}

export type PropType = "ordering_tablet" | "sauce_bar" | "queue_kiosk" | "bill_scanner";

export type MenuCategory = "broths" | "meats" | "seafood" | "offal" | "veggies" | "staples" | "drinks";

export interface SceneHotspot {
  id: string;
  word: string; // e.g. "精品肥牛", "鸳鸯锅", "海底捞服务员"
  pinyin: string; // e.g. "jīngpǐn féiniú"
  glossByLang: Record<string, string>;
  hskLevel: HskStage;
  bounds: { x: number; y: number; w: number; h: number }; // Percentage coordinates on stage
  isNpc?: boolean;
}

export interface InteractivePropConfig {
  type: PropType;
  promptLabelByLang: Record<string, string>;
  requiredSelections?: number;
  presetCategory?: MenuCategory;
}

export interface PlayerChoiceOption {
  id: string;
  chineseTemplate: string; // Supports dynamic slots from interactive props, e.g. "我要一份{dish}，谢谢。"
  pinyinTemplate: string;
  translationsByLang: Record<string, string>;
  pragmaticNoteByLang?: Record<string, string>; // Cultural tip shown on HSK 1-4 or post-turn
  isOptimal: boolean;
}

/** A reply as shown in the choice dock: every turn has at least one right and one wrong reply. */
export interface StoryChoice extends PlayerChoiceOption {
  isCorrect: boolean;
  /** Borrowed from another scene by the choice validator (it does not fit this turn). */
  distractor?: boolean;
}

export interface StoryLine {
  chinese: string;
  pinyin: string;
  translationsByLang: Record<string, string>;
}

export interface DialogueVariant {
  variantId: string;
  npcLine: StoryLine;
  options: PlayerChoiceOption[];
  npcFollowUpSuccess: StoryLine;
  npcFollowUpConfused: StoryLine;
}

export interface StoryEvent {
  id: string;
  arcId: string;
  order: number;
  titleByLang: Record<string, string>;
  backgroundId: BackgroundId;
  npcId: NpcId;
  hotspots: SceneHotspot[];
  interactiveProp?: InteractivePropConfig;
  /** How the NPC looks when the event opens (mishaps start "surprised"). */
  introExpression?: NpcExpression;
  /** Which of the nine restaurant areas this scene is in. */
  zone?: ZoneId;
  /** A branch perk the scene depends on (shows an availability badge). */
  service?: ServiceKey;
  /** Memory written when the learner finishes with the reply at this index (0-based, authored order). */
  memoryByOption?: Record<number, MemoryPatch>;
  /** NPC opening lines that react to what the story remembers. */
  recall?: RecallLine[];
  /** HSK 7–9: an optional Sichuan-flavoured version of the NPC line for a listening challenge. */
  sichuan?: StoryLine;
  variants: DialogueVariant[]; // Minimum 3 paraphrased variants per event for replay novelty
}

export interface StoryArc {
  id: string;
  level: HskStage;
  order: number;
  titleByLang: Record<string, string>;
  summaryByLang: Record<string, string>;
  events: StoryEvent[]; // 2-3 playable events per arc
}

export interface StoryLevel {
  level: HskStage;
  competencyByLang: Record<string, string>;
  arcs: StoryArc[];
}

/** One Haidilao menu item on the ordering tablet (real dishes; prices in CNY). */
export interface MenuItem {
  id: string;
  category: MenuCategory;
  zh: string;
  pinyin: string;
  nameByLang: Record<string, string>;
  /** Full portion (整份) price in CNY. Half portion (半份) is offered when halfPrice is set. */
  price: number;
  halfPrice?: number;
  /** Prop drawing id in src/components/story/art/PropArt.tsx. */
  icon: string;
  hskLevel: HskStage;
  /** Spice level for soup bases, 0 (none) to 3 (very hot). */
  spice?: 0 | 1 | 2 | 3;
  /** How long it cooks in the pot, e.g. { zh: "七上八下·15秒", en: "15 s, dip 7 up 8 down" }. */
  cookTimeByLang?: Record<string, string>;
  /** Finer group shown in the menu explorer (Beef, Lamb, Pork, Seafood, Meatballs…). */
  groupByLang?: Record<string, string>;
}

/** One bowl on the DIY sauce bar (小料台). */
export interface SauceItem {
  id: string;
  zh: string;
  pinyin: string;
  nameByLang: Record<string, string>;
  icon: string;
  hskLevel: HskStage;
}

/** What a prop hands back to the dialogue: text for the {dish} / {sauce} slots. */
export interface PropSelection {
  /** Chinese slot text, e.g. "一份精品肥牛和半份猪梅花肉". */
  zh: string;
  /** Slot text per language, same order. */
  byLang: Record<string, string>;
  /** Picked ids (menu items or sauces), for the result summary. */
  ids: string[];
  /** CNY total for tablet orders. */
  total?: number;
}

/** States of one playable event (see storyReducer). */
export type StoryPhase =
  | "INTRO_NPC_SPEAKS"
  | "PROP_INTERACTION"
  | "PLAYER_CHOOSES_RESPONSE"
  | "PLAYER_SPEAKS"
  | "EVALUATE_SPEECH"
  | "EVENT_SUCCESS"
  | "EVENT_RETRY"
  | "EVENT_AUTO_ADVANCED";

export interface StoryEventState {
  eventId: string;
  variantIndex: number;
  /** The event has an in-scene prop (tablet / sauce bar) to use before answering. */
  hasProp: boolean;
  phase: StoryPhase;
  expression: NpcExpression;
  /** What the NPC is saying now. */
  npcSays: "line" | "success" | "confused" | "auto_advance" | "wrong";
  selectedOptionId: string | null;
  /** Replies picked that do not fit this turn (multiple-choice distractors). */
  wrongPicks: string[];
  propSelection: PropSelection | null;
  consecutiveFails: number;
  lastScore: number | null;
  attempts: number;
  /** Set when the event ends after 3 fails: the line goes to SPEAKING review as Needs Practice. */
  needsPractice: boolean;
  completed: boolean;
}

export type StoryAction =
  | { type: "START"; eventId: string; variantIndex: number; hasProp: boolean; expression?: NpcExpression }
  | { type: "NPC_DONE" }
  | { type: "PROP_CONFIRM"; selection: PropSelection }
  | { type: "CHOOSE"; optionId: string }
  /** A reply that does not fit the turn: the NPC looks thoughtful and the learner picks again. */
  | { type: "WRONG_CHOICE"; optionId: string }
  | { type: "BACK_TO_CHOICES" }
  | { type: "SPEAK_START" }
  | { type: "SCORED"; score: number }
  /** A take that could not be scored (noise, mic error): no fail is counted. */
  | { type: "UNSCORED" };

/** Saved in localStorage under gaia_zh_studio_story_progress. */
export interface StoryProgress {
  version: 1;
  /** Scene-content version (see STORY_CONTENT_VERSION); older saves drop stale Haidilao ids. */
  content?: number;
  /** Completed event ids → number of completions (drives paraphrase rotation). */
  eventCompletionCount: Record<string, number>;
  /** Best score per event. */
  bestScore: Record<string, number>;
  /** Events finished only by the 3-fail auto-advance. */
  needsPractice: Record<string, true>;
  unlockAll: boolean;
  /** Last event opened, to resume. */
  lastEventId: string | null;
  /** Restaurant areas the learner has explored (🗺️). */
  exploredZones?: string[];
  /** Scenario memory (see ScenarioMemory). */
  memory?: ScenarioMemory;
  /** Coins earned (one award per finished arc). */
  coins?: number;
  /** Arcs whose coins and ingredient card were awarded. */
  rewardedArcs?: string[];
  /** Unlocked achievement ids. */
  achievements?: string[];
}
