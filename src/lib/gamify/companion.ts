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
  const hi = c.learner ? `${c.learner} ơi` : "Bạn ơi";
  if (c.dueCards > 0) out.push(`${hi}, có ${c.dueCards} thẻ đến hạn ở LUYỆN NÓI. Ôn cùng mình nhé!`);
  if (c.toNext > 0) {
    if (c.type === "animal" && c.stage === 0) out.push(`Còn ${c.toNext} XP nữa là mình nở rồi! 🥚`);
    else out.push(`Còn ${c.toNext} XP nữa là ${c.type === "tree" ? "mình lớn thêm" : "mình tiến hóa"} đó!`);
  } else out.push("Mình đã rực rỡ nhất rồi! Cảm ơn bạn ♥");
  if (c.streak >= 2) out.push(`Chuỗi ${c.streak} ngày liên tiếp! 你真棒！`);
  else if (c.streak === 1) out.push("Hôm nay bạn đã luyện rồi, mai gặp lại nhé!");
  if (c.goalLeftMin > 0) out.push(`Hôm nay còn ${c.goalLeftMin} phút luyện nói nữa là đạt mục tiêu!`);
  else out.push("Mục tiêu hôm nay xong rồi! 加油！");
  out.push(`${hi}! 我很开心！ Vui quá!`);
  return out;
}
