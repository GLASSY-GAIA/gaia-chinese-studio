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
    b("flame3", "Ngọn lửa 3 ngày", "Luyện nói 3 ngày liên tiếp", i.longestStreak, 3),
    b("streak7", "Chuỗi 7 ngày bất bại", "Giữ chuỗi 7 ngày liên tiếp", i.longestStreak, 7),
    b("speak100", "100 câu luyện nói", "Hoàn thành 100 lượt luyện nói", i.takes, 100),
    b("gold95", "Phát âm vàng 95+", "Đạt 95 điểm trở lên một lần", i.bestScore, 95),
    b("clips20", "Nhà sưu tầm 20 clip", "Lưu 20 clip video", i.videoClips, 20),
    b("bloom", "Khu vườn nở hoa", "Nuôi một cây tới giai đoạn rực rỡ", i.plantStage, 4),
    b("hatch", "Trứng đầu tiên nở", "Ấp nở quả trứng đầu tiên", i.animalStage, 1),
    b("hskMaster", "Bậc thầy HSK", "30 câu/từ đã lưu đạt mức Vững", i.strongItems, 30),
  ];
}
