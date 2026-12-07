import { L } from "@/i18n/messages";
/** HUY HIỆU THÀNH TÍCH: eight milestones, each with exact progress. Pure. */

export type BadgeId = "flame3" | "streak7" | "speak100" | "gold95" | "clips20" | "bloom" | "hatch" | "hskMaster";

export interface BadgeInput {
  longestStreak: number;
  /** Counted speaking takes, all time. */
  takes: number;
  bestScore: number;
  videoClips: number;
  /** Highest stage a plant has reached (0..4). */
  plantStage: number;
  /** Highest stage an animal has reached (0 = still an egg). */
  animalStage: number;
  /** Saved snippets / words at mastery "strong". */
  strongItems: number;
}

export interface Badge {
  id: BadgeId;
  name: string;
  desc: string;
  have: number;
  need: number;
  unlocked: boolean;
}

export function badgesFor(i: BadgeInput): Badge[] {
  const b = (id: BadgeId, name: string, desc: string, have: number, need: number): Badge => ({ id, name, desc, have: Math.min(have, need), need, unlocked: have >= need });
  return [
    b("flame3", L("Ngọn lửa 3 ngày", "3-Day Flame"), L("Luyện nói 3 ngày liên tiếp", "Practise speaking 3 days in a row"), i.longestStreak, 3),
    b("streak7", L("Chuỗi 7 ngày bất bại", "Unbroken 7-Day Streak"), L("Giữ chuỗi 7 ngày liên tiếp", "Keep a 7-day streak"), i.longestStreak, 7),
    b("speak100", L("100 câu luyện nói", "100 Spoken Sentences"), L("Hoàn thành 100 lượt luyện nói", "Complete 100 speaking attempts"), i.takes, 100),
    b("gold95", L("Phát âm vàng 95+", "Golden Voice 95+"), L("Đạt 95 điểm trở lên một lần", "Score 95 or higher once"), i.bestScore, 95),
    b("clips20", L("Nhà sưu tầm 20 clip", "Clip Collector 20"), L("Lưu 20 clip video", "Save 20 video clips"), i.videoClips, 20),
    b("bloom", L("Khu vườn nở hoa", "Garden in Bloom"), L("Nuôi một cây tới giai đoạn rực rỡ", "Grow a plant to Radiant Bloom"), i.plantStage, 4),
    b("hatch", L("Trứng đầu tiên nở", "First Hatch"), L("Ấp nở quả trứng đầu tiên", "Hatch your first egg"), i.animalStage, 1),
    b("hskMaster", L("Bậc thầy HSK", "HSK Master"), L("30 câu/từ đã lưu đạt mức Vững", "30 saved sentences/words reach Strong"), i.strongItems, 30),
  ];
}
