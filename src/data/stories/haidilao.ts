import { CAMPAIGN_TITLE, haidilaoCampaign } from "@/data/story/haidilaoCampaign";
import type { StoryMeta } from "./types";

/** 《火锅大冒险：海底捞的一天》: one real Haidilao restaurant, HSK 1–9. */
export const HAIDILAO_STORY: StoryMeta = {
  id: "haidilao",
  titleByLang: { ...CAMPAIGN_TITLE },
  taglineByLang: {
    en: "Queue, order, dip and pay your way through a day at the famous hot pot chain.",
    vi: "Xếp hàng, gọi món, pha nước chấm và thanh toán trong một ngày ở chuỗi lẩu nổi tiếng.",
  },
  icon: "hotpot",
  levels: haidilaoCampaign,
};
