import { L } from "@/i18n/messages";
/** What the active plant / companion says when clicked: personal, based on where the learner is. Pure. */
export interface CompanionContext {
  name: string;
  type: "tree" | "animal";
  /** 0 = seed / egg. */
  stage: number;
  /** XP left to the next stage (0 at the last stage). */
  toNext: number;
  streak: number;
  dueCards: number;
  /** Speaking minutes still needed for today's goal (0 = met). */
  goalLeftMin: number;
  learner: string;
}

export function companionLines(c: CompanionContext): string[] {
  const out: string[] = [];
  const hi = c.learner ? L(`${c.learner} ơi`, `Hey ${c.learner}`) : L("Bạn ơi", "Hey there");
  if (c.dueCards > 0) out.push(L(`${hi}, có ${c.dueCards} thẻ đến hạn ở LUYỆN NÓI. Ôn cùng mình nhé!`, `${hi}, ${c.dueCards} cards are due in SPEAKING. Let's review together!`));
  if (c.toNext > 0) {
    if (c.type === "animal" && c.stage === 0) out.push(L(`Còn ${c.toNext} XP nữa là mình nở rồi! 🥚`, `Just ${c.toNext} more XP and I'll hatch! 🥚`));
    else out.push(L(`Còn ${c.toNext} XP nữa là ${c.type === "tree" ? "mình lớn thêm" : "mình tiến hóa"} đó!`, `Just ${c.toNext} more XP and I'll ${c.type === "tree" ? "grow" : "evolve"}!`));
  } else out.push(L("Mình đã rực rỡ nhất rồi! Cảm ơn bạn ♥", "I'm at my most radiant! Thank you ♥"));
  if (c.streak >= 2) out.push(L(`Chuỗi ${c.streak} ngày liên tiếp! 你真棒！`, `${c.streak}-day streak! 你真棒！`));
  else if (c.streak === 1) out.push(L("Hôm nay bạn đã luyện rồi, mai gặp lại nhé!", "You've practised today. See you tomorrow!"));
  if (c.goalLeftMin > 0) out.push(L(`Hôm nay còn ${c.goalLeftMin} phút luyện nói nữa là đạt mục tiêu!`, `${c.goalLeftMin} more minutes of speaking to hit today's goal!`));
  else out.push(L("Mục tiêu hôm nay xong rồi! 加油！", "Today's goal is done! 加油！"));
  out.push(L(`${hi}! 我很开心！ Vui quá!`, `${hi}! 我很开心！ So happy!`));
  return out;
}
