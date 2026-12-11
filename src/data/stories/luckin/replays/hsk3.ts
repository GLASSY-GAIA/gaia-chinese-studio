import type { ReplaySrc } from "@/data/story/author";

/** HSK 3 replay paraphrases (瑞幸). arc1-e1 and arc1-e4 keep the memory order of their replies. */
export const LK_R3: ReplaySrc = {
  "arc1-e1": [
    { say: [["对，不喝咖啡我上班没精神。", "Yes, without coffee I have no energy at work.", "Đúng, không uống cà phê là đi làm không có sức.", "direct"], ["今天喝茶吧，咖啡喝多了睡不好。", "Tea today; too much coffee and I sleep badly.", "Hôm nay uống trà, uống nhiều cà phê ngủ không ngon.", "colloquial"], ["我比较喜欢加牛奶的，像拿铁。", "I prefer it with milk, like a latte.", "Mình thích loại có sữa hơn, như latte.", "polite"]] },
    { say: [["喝咖啡，早上不喝不行。", "Coffee; I can't skip it in the morning.", "Cà phê, buổi sáng không uống không được.", "direct"], ["我想喝茶，晚上要早点睡。", "I'd like tea, I need to sleep early tonight.", "Mình muốn uống trà, tối cần ngủ sớm.", "colloquial"], ["我要有牛奶的，拿铁吧。", "Something milky, a latte.", "Mình lấy loại có sữa, latte nhé.", "polite"]] },
  ],
  "arc1-e2": [
    { say: [["哪个不太苦？", "Which isn't too bitter?", "Loại nào không đắng lắm?", "direct"], ["有浓一点的咖啡吗？", "Any stronger coffee?", "Có cà phê đậm hơn không?", "colloquial"], ["我想要甜一点的，你推荐哪个？", "I'd like something sweeter; which do you recommend?", "Tôi muốn loại ngọt chút, bạn gợi ý cái nào?", "polite"]] },
    { say: [["你推荐什么？不要太苦的。", "What do you recommend? Not too bitter.", "Bạn gợi ý gì? Đừng đắng quá.", "polite"], ["我喜欢浓的，有吗？", "I like it strong, got any?", "Tôi thích đậm, có không?", "colloquial"], ["有没有甜甜的、不苦的？", "Anything sweet and not bitter?", "Có loại ngọt ngọt, không đắng không?", "direct"]] },
  ],
  "arc1-e3": [
    { say: [["这个有牛奶吗？", "Does this have milk?", "Cái này có sữa không?", "direct"], ["茉莉花茶有咖啡因吗？", "Does the jasmine tea have caffeine?", "Trà hoa nhài có caffeine không?", "colloquial"], ["请问里面有什么？我晚上不想喝咖啡。", "What's in it? I don't want coffee in the evening.", "Xin hỏi bên trong có gì? Tối tôi không muốn uống cà phê.", "polite"]] },
    { say: [["我想问，这个加了牛奶吗？", "I'd like to ask: does this have milk?", "Cho hỏi, cái này có sữa không?", "polite"], ["喝了会睡不着吗？", "Will it keep me awake?", "Uống có mất ngủ không?", "colloquial"], ["成分写在哪里？", "Where are the ingredients listed?", "Thành phần ghi ở đâu?", "direct"]] },
  ],
  "arc1-e4": [
    { say: [["我要{drink}，我喝牛奶不舒服。", "I'll have {drink}; milk doesn't agree with me.", "Tôi lấy {drink}, tôi uống sữa không khoẻ.", "direct"], ["少冰吧，太冰牙疼。", "Less ice, too cold hurts my teeth.", "Ít đá nhé, lạnh quá đau răng.", "colloquial"], ["麻烦换燕麦奶，再少糖。", "Oat milk please, and less sugar.", "Phiền đổi sữa yến mạch, thêm ít đường.", "polite"]] },
    { say: [["想改，{drink}就好，我不能喝牛奶。", "I'd like a change: {drink}; I can't have milk.", "Muốn đổi, {drink} là được, tôi không uống được sữa.", "direct"], ["冰少一点可以吗？", "Could it have a bit less ice?", "Bớt đá chút được không?", "polite"], ["燕麦奶，少糖，谢谢。", "Oat milk, less sugar, thanks.", "Sữa yến mạch, ít đường, cảm ơn.", "colloquial"]] },
  ],
  "arc2-e1": [
    { say: [["要冰的热的？甜度呢？", "Iced or hot? Sweetness?", "Đá hay nóng? Độ ngọt?", "direct"], ["我帮你点，你喝什么？", "I'll order for you; what are you having?", "Mình gọi giúp, bạn uống gì?", "colloquial"], ["跟上次一样吗？", "Same as last time?", "Giống lần trước không?", "polite"]] },
    { say: [["没问题，冰的还是热的？", "No problem, iced or hot?", "Không vấn đề, đá hay nóng?", "direct"], ["你想喝什么，我来点。", "What do you want? I'll order.", "Bạn muốn uống gì, để mình gọi.", "colloquial"], ["还是老样子吗？", "The usual?", "Vẫn như cũ chứ?", "polite"]] },
  ],
  "arc2-e2": [
    { say: [["两杯：你的冰美式，我的{drink}。", "Two cups: your iced Americano, my {drink}.", "Hai ly: Americano đá của bạn, {drink} của mình.", "direct"], ["你的不加糖，没错吧？", "Yours has no sugar, right?", "Của bạn không đường, đúng chứ?", "colloquial"], ["我们再看一下：一冰一热。", "Let's check again: one iced, one hot.", "Mình xem lại: một đá một nóng.", "polite"]] },
    { say: [["你的冰美式，我的{drink}，一共两杯。", "Your iced Americano and my {drink}, two cups.", "Americano đá của bạn, {drink} của mình, tổng hai ly.", "detailed"], ["你那杯不要糖吧？", "Yours is no sugar, right?", "Ly của bạn không đường nhỉ?", "colloquial"], ["两杯，一杯冰的一杯热的。", "Two cups, one iced and one hot.", "Hai ly, một ly đá một ly nóng.", "direct"]] },
  ],
  "arc2-e3": [
    { say: [["这杯应该不加糖，可是很甜。", "This should be sugar-free, but it's very sweet.", "Ly này đáng lẽ không đường mà ngọt lắm.", "direct"], ["杯贴跟我点的不一样。", "The cup label doesn't match my order.", "Nhãn ly không giống món tôi gọi.", "colloquial"], ["能重新做一杯吗？这杯加糖了。", "Could you remake it? This one has sugar.", "Làm lại ly khác được không? Ly này có đường.", "polite"]] },
    { say: [["不好意思，我点的是不加糖的。", "Sorry, I ordered it without sugar.", "Xin lỗi, tôi gọi loại không đường.", "polite"], ["您看杯贴，和订单不一样。", "Look at the label, it's not the order.", "Anh/chị xem nhãn ly, khác với đơn.", "direct"], ["太甜了，能再做一杯吗？", "It's too sweet, could you make another?", "Ngọt quá, làm ly khác được không?", "colloquial"]] },
  ],
  "arc2-e4": [
    { say: [["好，重新做就行，谢谢。", "OK, a remake is fine, thanks.", "Vâng, làm lại là được, cảm ơn.", "polite"], ["没事，大家都忙。", "No worries, everyone's busy.", "Không sao, ai cũng bận.", "warm"], ["对了，这次没问题！", "That's right, no problem this time!", "Đúng rồi, lần này ổn!", "colloquial"]] },
    { say: [["可以，三分钟没问题。", "Sure, three minutes is fine.", "Được, ba phút không sao.", "direct"], ["没关系，忙的时候难免。", "That's OK, it happens when it's busy.", "Không sao, lúc bận khó tránh.", "warm"], ["这杯对了，太好了！", "This one's right, great!", "Ly này đúng rồi, tốt quá!", "colloquial"]] },
  ],
};
