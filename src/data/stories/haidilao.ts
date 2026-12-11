import { CAMPAIGN_TITLE, haidilaoCampaign } from "@/data/story/haidilaoCampaign";
import { HAIDILAO_ACHIEVEMENTS, HAIDILAO_BRANCH, HAIDILAO_CARDS, HAIDILAO_ZONES } from "./haidilao/world";
import type { StoryMeta } from "./types";

/** 海底捞火锅冒险: one Chengdu Haidilao branch on a busy weekend evening, HSK 1–9. */
export const HAIDILAO_STORY: StoryMeta = {
  id: "haidilao-adventure",
  titleByLang: { ...CAMPAIGN_TITLE },
  taglineByLang: {
    en: "A busy Friday night at a Chengdu branch: queue, explore nine areas, order, mix your sauce and pay.",
    vi: "Tối thứ Sáu đông khách ở một chi nhánh Thành Đô: xếp hàng, khám phá chín khu, gọi món, pha nước chấm và thanh toán.",
  },
  icon: "hotpot",
  levels: haidilaoCampaign,
  zones: HAIDILAO_ZONES,
  branch: HAIDILAO_BRANCH,
  achievements: HAIDILAO_ACHIEVEMENTS,
  cards: HAIDILAO_CARDS,
};
