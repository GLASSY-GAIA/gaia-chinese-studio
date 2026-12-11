import type { ReplaySrc } from "@/data/story/author";

/** HSK 1 replay paraphrases (瑞幸). arc1-e3 and arc2-e2 keep the memory order of their replies. */
export const LK_R1: ReplaySrc = {
  "arc1-e1": [
    { say: [["好啊，去瑞幸！", "Sure, let's go to Luckin!", "Được, đi Luckin!", "colloquial"], ["我想喝，走吧！", "I want one, let's go!", "Mình muốn uống, đi thôi!", "direct"], ["好的，喝一杯吧。", "OK, let's have one.", "Được, uống một ly nhé.", "polite"]] },
    { say: [["喝！那是瑞幸。", "Yes! That's Luckin.", "Uống! Kia là Luckin.", "direct"], ["早上好！我们去吧。", "Morning! Let's go.", "Chào buổi sáng! Mình đi nhé.", "polite"], ["喝啊，走！", "Sure, let's go!", "Uống chứ, đi!", "colloquial"]] },
  ],
  "arc1-e2": [
    { say: [["你好，我先看看。", "Hi, let me look first.", "Chào bạn, tôi xem trước.", "direct"], ["有没有茶？", "Do you have tea?", "Có trà không?", "colloquial"], ["请问，这个是咖啡吗？", "Excuse me, is this coffee?", "Xin hỏi, cái này là cà phê à?", "polite"]] },
    { say: [["我看看菜单，谢谢。", "I'll look at the menu, thanks.", "Tôi xem thực đơn, cảm ơn.", "polite"], ["茶有吗？", "Got tea?", "Có trà không?", "colloquial"], ["这个是咖啡吗？", "Is this coffee?", "Cái này là cà phê à?", "direct"]] },
  ],
  "arc1-e3": [
    { say: [["我要拿铁。", "I'll have a latte.", "Mình lấy latte.", "direct"], ["我要那杯。", "I'll have that one.", "Mình lấy ly kia.", "colloquial"], ["我喝茶，谢谢。", "I'll have tea, thanks.", "Mình uống trà, cảm ơn.", "polite"]] },
    { say: [["拿铁，这个。", "Latte, this one.", "Latte, cái này.", "direct"], ["那杯吧。", "That one, then.", "Ly kia đi.", "colloquial"], ["我喝茶吧。", "I'll have tea.", "Mình uống trà nhé.", "polite"]] },
  ],
  "arc2-e1": [
    { say: [["您好，我要{drink}。", "Hello, I'd like {drink}.", "Chào anh/chị, cho tôi {drink}.", "polite"], ["拿铁，一杯。", "Latte, one cup.", "Latte, một ly.", "direct"], ["这个，来一杯。", "This one, one cup.", "Cái này, cho một ly.", "colloquial"]] },
    { say: [["我想喝{drink}。", "I'd like {drink}.", "Tôi muốn uống {drink}.", "direct"], ["要一杯拿铁。", "One latte, please.", "Lấy một ly latte.", "polite"], ["一杯这个吧。", "One of these.", "Một ly cái này nhé.", "colloquial"]] },
  ],
  "arc2-e2": [
    { say: [["要，冰的。", "Yes, iced.", "Có, đá.", "direct"], ["我要热的。", "I want it hot.", "Tôi muốn nóng.", "colloquial"], ["不要冰，热的，谢谢。", "No ice, hot, thanks.", "Không đá, nóng, cảm ơn.", "polite"]] },
    { say: [["冰的，谢谢。", "Iced, thanks.", "Đá, cảm ơn.", "polite"], ["热的吧。", "Hot, I think.", "Nóng đi.", "colloquial"], ["我不要冰的。", "I don't want iced.", "Tôi không lấy đá.", "direct"]] },
  ],
  "arc2-e3": [
    { say: [["谢谢你！", "Thank you!", "Cảm ơn bạn!", "polite"], ["好的，谢谢！", "OK, thanks!", "Vâng, cảm ơn!", "direct"], ["谢啦，再见！", "Thanks, bye!", "Cảm ơn nha, tạm biệt!", "colloquial"]] },
    { say: [["好，谢谢！", "OK, thanks!", "Được, cảm ơn!", "direct"], ["谢谢，我小心。", "Thanks, I'll be careful.", "Cảm ơn, tôi sẽ cẩn thận.", "polite"], ["谢谢，拜拜！", "Thanks, bye-bye!", "Cảm ơn, bye bye!", "colloquial"]] },
  ],
};
