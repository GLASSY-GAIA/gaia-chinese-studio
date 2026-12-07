/** NHIỆM VỤ HÔM NAY: three daily quests, reset each local day. Pure. */

export type QuestId = "warmup" | "goal" | "collect";
export const QUEST_XP: Record<QuestId, number> = { warmup: 15, goal: 20, collect: 15 };

export interface QuestDay {
  /** Distinct sentences practised today. */
  sentences: number;
  speakingSeconds: number;
  goalSeconds: number;
  /** Snippets / words saved today. */
  savedToday: number;
  /** Best overall score of a take today. */
  bestToday: number;
}

export interface Quest {
  id: QuestId;
  title: string;
  desc: string;
  xp: number;
  have: number;
  need: number;
  /** Progress label, e.g. "3/5 câu". */
  label: string;
  done: boolean;
}

export function questsFor(d: QuestDay): Quest[] {
  const goalMin = Math.max(1, Math.round(d.goalSeconds / 60));
  const spokenMin = Math.floor(d.speakingSeconds / 60);
  const collectDone = d.savedToday >= 2 || d.bestToday >= 85;
  return [
    { id: "warmup", title: "Khởi động giọng nói", desc: "Luyện nói 5 câu hôm nay", xp: QUEST_XP.warmup, have: Math.min(5, d.sentences), need: 5, label: `${Math.min(5, d.sentences)}/5 câu`, done: d.sentences >= 5 },
    {
      id: "goal",
      title: "Chinh phục mục tiêu",
      desc: "Đạt mục tiêu luyện nói trong ngày",
      xp: QUEST_XP.goal,
      have: Math.min(d.goalSeconds, d.speakingSeconds),
      need: Math.max(1, d.goalSeconds),
      label: `${Math.min(goalMin, spokenMin)}/${goalMin} phút`,
      done: d.goalSeconds > 0 && d.speakingSeconds >= d.goalSeconds,
    },
    {
      id: "collect",
      title: "Tích lũy & Ghi nhớ",
      desc: "Lưu 2 câu/từ mới hoặc đạt điểm ≥ 85",
      xp: QUEST_XP.collect,
      have: collectDone ? 2 : Math.min(2, d.savedToday),
      need: 2,
      label: collectDone ? "Xong!" : `${d.savedToday}/2 đã lưu · cao nhất ${d.bestToday}đ`,
      done: collectDone,
    },
  ];
}

/** Combo of consecutive takes scored ≥ 80, and the bonus a hit pays (×2 → +2, ×3 and up → +4). */
export function nextCombo(prev: number, score: number, counted: boolean): { combo: number; bonus: number } {
  if (!counted || score < 80) return { combo: 0, bonus: 0 };
  const combo = prev + 1;
  return { combo, bonus: combo >= 3 ? 4 : combo === 2 ? 2 : 0 };
}
