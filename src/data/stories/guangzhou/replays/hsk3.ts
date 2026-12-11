import type { ReplaySrc } from "@/data/story/author";

/** HSK 3 replay paraphrases (广州菜市场). Index 2 of arc1-e1 still says "no bitter melon"; index 1 of arc2-e2 still asks for few bones. */
export const GZM_R3: ReplaySrc = {
  "arc1-e1": [
    { say: [["哪种菜今天最新鲜？", "Which veg is freshest today?", "Rau nào hôm nay tươi nhất?", "direct"], ["有什么好菜推荐吗？", "Any good veg to recommend?", "Có rau ngon nào gợi ý không?", "polite"], ["苦瓜我不吃，别的有什么新鲜的？", "I don't eat bitter melon; what else is fresh?", "Mướp đắng tôi không ăn, còn gì tươi?", "colloquial"]] },
    { say: [["今天哪个菜最好？", "Which veg is best today?", "Hôm nay rau nào ngon nhất?", "direct"], ["有什么值得买的？", "Anything worth buying?", "Có gì đáng mua không?", "colloquial"], ["除了苦瓜，还有什么新鲜的？", "Apart from bitter melon, what's fresh?", "Ngoài mướp đắng, còn gì tươi?", "polite"]] },
  ],
  "arc1-e2": [
    { say: [["来半斤，要瘦一点的。", "Half a jin, leaner please.", "Nửa cân, nạc một chút.", "colloquial"], ["我要{qty}猪肉。", "I want {qty} of pork.", "Tôi lấy {qty} thịt heo.", "direct"], ["请问，瘦肉多少钱一斤？", "Excuse me, how much is lean pork per jin?", "Xin hỏi, thịt nạc bao nhiêu một cân?", "polite"]] },
    { say: [["半斤瘦肉，谢谢。", "Half a jin of lean pork, thanks.", "Nửa cân thịt nạc, cảm ơn.", "polite"], ["给我称{qty}。", "Weigh me {qty}.", "Cân cho tôi {qty}.", "colloquial"], ["瘦肉半斤要多少钱？", "How much for half a jin of lean?", "Nửa cân nạc bao nhiêu tiền?", "direct"]] },
  ],
  "arc1-e3": [
    { say: [["我想炒菜，哪块嫩？切小块吧。", "I'm stir-frying; which is tender? Cut it small.", "Tôi định xào, miếng nào mềm? Cắt nhỏ nhé.", "detailed"], ["这块拿来炒行吗？", "Can I stir-fry this piece?", "Miếng này xào được không?", "colloquial"], ["炒菜用，麻烦帮我切片。", "It's for stir-frying, please slice it.", "Để xào, phiền thái lát giúp.", "polite"]] },
    { say: [["要，切小块，炒菜用。", "Yes, small pieces for stir-frying.", "Có, cắt miếng nhỏ, để xào.", "direct"], ["炒的话这块合适吗？", "Is this piece right for stir-frying?", "Xào thì miếng này hợp không?", "colloquial"], ["好的，帮我切成片，谢谢。", "OK, slice it for me, thanks.", "Vâng, thái lát giúp tôi, cảm ơn.", "polite"]] },
  ],
  "arc1-e4": [
    { say: [["一块豆腐，再要点姜葱。", "A block of tofu, plus some ginger and scallion.", "Một miếng đậu, thêm ít gừng hành.", "direct"], ["葱姜能送点吗？", "Can you throw in some scallion and ginger?", "Tặng ít hành gừng được không?", "colloquial"], ["豆腐一块、姜一点、葱一把，谢谢。", "One tofu, a bit of ginger, a bunch of scallions, thanks.", "Một miếng đậu, chút gừng, một nắm hành, cảm ơn.", "detailed"]] },
    { say: [["来块豆腐，配点姜葱。", "A block of tofu with some ginger and scallion.", "Một miếng đậu, kèm ít gừng hành.", "colloquial"], ["姜和葱送一点好吗？", "Could you add some ginger and scallion free?", "Tặng ít gừng hành được không?", "polite"], ["一块豆腐，一小块姜，一把葱。", "One tofu, a small piece of ginger, a bunch of scallions.", "Một miếng đậu, một mẩu gừng, một nắm hành.", "direct"]] },
  ],
  "arc2-e1": [
    { say: [["有什么鱼？", "What fish do you have?", "Có cá gì?", "direct"], ["老板，鲈鱼有吗？", "Boss, got sea bass?", "Ông chủ, có cá vược không?", "colloquial"], ["请问，这些鱼是活的吗？", "Excuse me, are these fish alive?", "Xin hỏi, cá này còn sống không?", "polite"]] },
    { say: [["买鱼，今天有什么？", "Fish. What's in today?", "Mua cá, hôm nay có gì?", "direct"], ["有没有鲈鱼？", "Any sea bass?", "Có cá vược không?", "colloquial"], ["鱼都是活的吧？", "The fish are all live, right?", "Cá đều sống nhỉ?", "polite"]] },
  ],
  "arc2-e2": [
    { say: [["哪条最新鲜？", "Which one is freshest?", "Con nào tươi nhất?", "direct"], ["我怕刺，哪种刺少？", "I don't like bones; which has fewer?", "Tôi sợ xương, loại nào ít xương?", "colloquial"], ["这条不错，新鲜吧？", "This one looks good, fresh?", "Con này được đấy, tươi chứ?", "polite"]] },
    { say: [["哪种更新鲜？", "Which kind is fresher?", "Loại nào tươi hơn?", "direct"], ["刺少的是哪种？", "Which kind has fewer bones?", "Loại nào ít xương?", "polite"], ["这条怎么样？新鲜吗？", "How about this one? Fresh?", "Con này thế nào? Tươi không?", "colloquial"]] },
  ],
  "arc2-e3": [
    { say: [["清蒸好吃吗？", "Is it good steamed?", "Hấp có ngon không?", "direct"], ["这鱼怎么做最好？", "What's the best way to cook it?", "Cá này làm sao ngon nhất?", "colloquial"], ["清蒸的话要放什么？", "What goes in if I steam it?", "Hấp thì cho gì vào?", "polite"]] },
    { say: [["我想清蒸，可以吗？", "I'd like to steam it, OK?", "Tôi muốn hấp, được không?", "direct"], ["红烧还是清蒸好？", "Braised or steamed, which is better?", "Kho hay hấp ngon hơn?", "colloquial"], ["蒸的时候放什么调料？", "What seasoning goes in when steaming?", "Lúc hấp cho gia vị gì?", "detailed"]] },
  ],
  "arc2-e4": [
    { say: [["帮我去鳞去内脏吧。", "Scale and gut it for me.", "Đánh vảy, bỏ ruột giúp tôi nhé.", "direct"], ["麻烦处理干净，谢谢。", "Please clean it, thanks.", "Phiền làm sạch giúp, cảm ơn.", "polite"], ["能帮我洗一下吗？", "Can you rinse it for me?", "Rửa giúp tôi được không?", "colloquial"]] },
    { say: [["要，现杀，处理一下。", "Yes, kill it now and clean it.", "Có, làm ngay, sơ chế giúp.", "colloquial"], ["鳞和内脏帮我去掉。", "Take off the scales and guts.", "Bỏ vảy và ruột giúp tôi.", "direct"], ["麻烦帮我洗干净。", "Please wash it clean.", "Phiền rửa sạch giúp.", "polite"]] },
  ],
};
