import type { StoryEvent, StoryLevel, StoryProgress } from "@/types/story";

/*
 * Six independent skill meters for a story dashboard (瑞幸咖啡):
 *   听 Listening · 说 Speaking · 读 Reading · 词 Vocabulary · 礼 Pragmatics · 解 Problem-solving
 * Each finished scene feeds the skills it actually trains (an app scene trains reading, a wrong-order
 * scene trains problem-solving…), weighted by the learner's best speaking score there. A meter is
 * the share of that skill's total weight in the story the learner has earned, 0–100. Pure function.
 */

export type Skill = "listening" | "speaking" | "reading" | "vocabulary" | "pragmatics" | "problem";

export const SKILL_LABEL: Record<Skill, { zh: string; en: string; vi: string }> = {
  listening: { zh: "听", en: "Listening", vi: "Nghe" },
  speaking: { zh: "说", en: "Speaking", vi: "Nói" },
  reading: { zh: "读", en: "Reading", vi: "Đọc" },
  vocabulary: { zh: "词", en: "Vocabulary", vi: "Từ vựng" },
  pragmatics: { zh: "礼", en: "Pragmatics", vi: "Ngữ dụng" },
  problem: { zh: "解", en: "Problem-solving", vi: "Giải quyết vấn đề" },
};

export const SKILLS = Object.keys(SKILL_LABEL) as Skill[];

const PROBLEM = /不对|问题|错|分歧|变动|限制|不能|预算|核对|检查|解决|陷阱|隐藏|太久|改变/;

/** The skills one scene trains, with weights. */
export function skillsOf(e: StoryEvent, level: number): Partial<Record<Skill, number>> {
  const out: Partial<Record<Skill, number>> = { listening: 1, speaking: 1, vocabulary: Math.min(1, e.hotspots.length / 3) };
  if (e.interactiveProp?.type === "luckin_order" || e.interactiveProp?.type === "mixue_order") out.reading = 1;
  if (level >= 3 || e.variants.some((v) => v.options.some((o) => o.pragmaticNoteByLang))) out.pragmatics = level >= 3 ? 1 : 0.5;
  if (PROBLEM.test(e.titleByLang.zh ?? "") || e.introExpression === "surprised") out.problem = 1;
  if (e.recall?.length) out.pragmatics = (out.pragmatics ?? 0) + 0.5;
  return out;
}

export function skillMeters(levels: StoryLevel[], progress: Pick<StoryProgress, "eventCompletionCount" | "bestScore">): Record<Skill, number> {
  const total = Object.fromEntries(SKILLS.map((s) => [s, 0])) as Record<Skill, number>;
  const got = Object.fromEntries(SKILLS.map((s) => [s, 0])) as Record<Skill, number>;
  for (const l of levels)
    for (const a of l.arcs)
      for (const e of a.events) {
        const w = skillsOf(e, l.level);
        const done = (progress.eventCompletionCount[e.id] ?? 0) > 0;
        const q = done ? Math.max(0.5, Math.min(1, (progress.bestScore[e.id] ?? 70) / 100)) : 0;
        for (const [s, v] of Object.entries(w) as Array<[Skill, number]>) {
          total[s] += v;
          got[s] += v * q;
        }
      }
  return Object.fromEntries(SKILLS.map((s) => [s, total[s] ? Math.round((got[s] / total[s]) * 100) : 0])) as Record<Skill, number>;
}
