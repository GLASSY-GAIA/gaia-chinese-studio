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
  aboutByLang: {
    en: "The world stays one real Haidilao restaurant; the language, the social stakes and your responsibilities grow with each level. Hover objects in the scene to see the word, click to open the dictionary.",
    vi: "Thế giới vẫn là một nhà hàng Haidilao thật; ngôn ngữ, tình huống xã hội và trách nhiệm của bạn tăng dần theo cấp. Di chuột lên đồ vật trong cảnh để xem từ, bấm để tra từ điển.",
  },
  icon: "hotpot",
  source: "Story · Haidilao",
  tag: "haidilao",
  translationContext: "Haidilao hot pot restaurant dialogue",
  soundscape: "hotpot",
  levels: haidilaoCampaign,
};
