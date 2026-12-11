import type { DialogueVariant, RegisterKey, StoryChoice, StoryEvent, StoryLine, StoryProgress } from "@/types/story";

/*
 * Replay paraphrasing. Every scene (Cảnh) is authored with several variants; each variant has its
 * own NPC wording and its own paraphrase set of learner replies (same intent, other natural words:
 * 这个多少钱？ → 这个怎么卖？ → 老板，这个怎么算？). The first play serves variant 0; replay N serves
 * variant N mod count, so two plays in a row never show the same wording.
 *
 * Plays are counted per story and event in localStorage (chinese_studio_event_plays), next to the
 * progress store's completion count; the larger of the two wins, so older saves keep rotating.
 */

export const EVENT_PLAYS_KEY = "chinese_studio_event_plays";

type Plays = Record<string, Record<string, number>>;

function readPlays(): Plays {
  if (typeof localStorage === "undefined") return {};
  try {
    const raw = JSON.parse(localStorage.getItem(EVENT_PLAYS_KEY) ?? "{}");
    return raw && typeof raw === "object" ? (raw as Plays) : {};
  } catch {
    return {};
  }
}

/** Finished plays of one event (0 on the first play). */
export function playCountFor(storyId: string, eventId: string, progress?: Pick<StoryProgress, "eventCompletionCount">): number {
  const stored = readPlays()[storyId]?.[eventId] ?? 0;
  const done = progress?.eventCompletionCount[eventId] ?? 0;
  return Math.max(stored, done);
}

/** Count one finished play; returns the new count. */
export function recordPlay(storyId: string, eventId: string): number {
  const plays = readPlays();
  const n = (plays[storyId]?.[eventId] ?? 0) + 1;
  plays[storyId] = { ...plays[storyId], [eventId]: n };
  try {
    localStorage.setItem(EVENT_PLAYS_KEY, JSON.stringify(plays));
  } catch {
    /* storage full or blocked: rotation falls back to the progress count */
  }
  return n;
}

/** Which paraphrase set a play gets: 0 first, then rotating through every set. */
export const variantIndexForPlay = (playCount: number, variants: number) => (variants > 0 ? playCount % variants : 0);

export function replayVariant(event: StoryEvent, playCount: number): { index: number; variant: DialogueVariant; isReplay: boolean } {
  const index = variantIndexForPlay(playCount, event.variants.length);
  return { index, variant: event.variants[index], isReplay: playCount >= 1 };
}

/** The NPC's reply to a finished scene: tailored to the exact wording when one was authored. */
export function npcReplyFor(variant: DialogueVariant, choice: Pick<StoryChoice, "npcReplyOverride"> | null): StoryLine {
  return choice?.npcReplyOverride ?? variant.npcFollowUpSuccess;
}

/** Register / nuance tags, as the spec writes them: Vietnamese · English. */
export const REGISTER_LABELS: Record<RegisterKey, { vi: string; en: string; zh: string; tone: string }> = {
  direct: { vi: "Trực tiếp", en: "Direct", zh: "直接", tone: "bg-lavender/40" },
  polite: { vi: "Lịch sự", en: "Polite", zh: "礼貌", tone: "bg-blush-soft" },
  colloquial: { vi: "Khẩu ngữ", en: "Colloquial", zh: "口语", tone: "bg-amber/25" },
  detailed: { vi: "Chi tiết", en: "Detailed", zh: "具体", tone: "bg-sage/30" },
  formal: { vi: "Trang trọng", en: "Formal", zh: "正式", tone: "bg-lavender-deep/25" },
  warm: { vi: "Thân thiện", en: "Warm", zh: "亲切", tone: "bg-rose/25" },
};

export const registerLabel = (r: RegisterKey | undefined) => (r ? REGISTER_LABELS[r] : null);

/** The replay badge text: 🔄 Cách diễn đạt mới · Lần chơi #N / New Phrasing · Replay #N. */
export const replayBadgeText = (playCount: number) => ({
  vi: `🔄 Cách diễn đạt mới · Lần chơi #${playCount + 1}`,
  en: `🔄 New Phrasing · Replay #${playCount + 1}`,
});

/** Fitting replies of a variant, by normalised Chinese, to compare sets. */
const norm = (s: string) => s.replace(/[\s，。！？、,.!?…“”"'：:；;（）()]/g, "");
export const fittingTexts = (v: DialogueVariant) => v.options.filter((o) => o.isCorrect !== false).map((o) => norm(o.chineseTemplate));

/**
 * Paraphrase coverage of one event: how many variants, and whether consecutive plays (including
 * the wrap from the last set back to the first) share any fitting reply word for word.
 */
export function paraphraseCoverage(event: StoryEvent) {
  const sets = event.variants.map(fittingTexts);
  const repeats: Array<[number, number]> = [];
  for (let i = 0; i < sets.length && sets.length > 1; i++) {
    const j = (i + 1) % sets.length;
    if (sets[i].some((t) => sets[j].includes(t))) repeats.push([i, j]);
  }
  return { variants: sets.length, repeats };
}
