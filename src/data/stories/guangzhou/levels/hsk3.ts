import type { ArcSrc } from "@/data/story/author";
import { G, MEAT, SEA, TOFU, VEG } from "../zones";

/** HSK 3 · 自己买菜 Shopping independently: a dinner's worth of ingredients, then fish and seafood. */
export const GZM_HSK3: ArcSrc[] = [
  {
    id: "arc1",
    title: ["买一顿晚饭的食材", "Buying Ingredients for Dinner", "Mua đồ cho bữa tối"],
    summary: ["Greens, half a jin of pork cut for stir-frying, tofu, ginger and spring onion: everything for tonight's dinner.", "Rau, nửa cân thịt heo thái để xào, đậu phụ, gừng và hành: đủ cho bữa tối nay."],
    events: [
      {
        id: "e1",
        title: ["选择今天的青菜", "Choose today's greens", "Chọn rau hôm nay"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("choy_sum", "bitter_melon", "water_spinach"),
        mem: { 2: { dislike: "苦瓜" } },
        opts: [
          ["今天什么菜比较新鲜？", "Which vegetables are freshest today?", "Hôm nay rau nào tươi hơn?", true, ["Let the vendor recommend: they know what arrived this morning.", "Để người bán gợi ý: họ biết sáng nay hàng gì mới về."]],
          ["今天有什么好菜？", "What's good today?", "Hôm nay có rau gì ngon?"],
          ["我不太喜欢苦瓜，还有什么新鲜的？", "I'm not keen on bitter melon. What else is fresh?", "Tôi không thích mướp đắng lắm, còn gì tươi không?", false, ["不太喜欢 (not too keen on) is a soft way to say you dislike something.", "不太喜欢 (không thích lắm) là cách nói nhẹ nhàng khi không thích."]],
        ],
        replies: {
          0: ["菜心和空心菜都是早上刚到的。", "The choy sum and water spinach both came in this morning.", "Cải ngồng và rau muống đều mới về sáng nay."],
          1: ["今天的菜心最好，很嫩。", "Today's choy sum is the best, very tender.", "Cải ngồng hôm nay ngon nhất, non lắm."],
          2: ["不吃苦瓜啊？那看看菜心，早上刚到的。", "No bitter melon? Then try the choy sum, just in this morning.", "Không ăn mướp đắng à? Vậy xem cải ngồng, sáng nay mới về."],
        },
        wrong: [
          ["今天天气比较新鲜。", "The weather is rather fresh today.", "Thời tiết hôm nay khá tươi."],
          ["我昨天没睡觉。", "I didn't sleep yesterday.", "Hôm qua tôi không ngủ."],
          ["菜太新鲜了，我不要。", "The veg is too fresh, I don't want it.", "Rau tươi quá, tôi không lấy."],
        ],
        v: [
          { npc: ["又来买菜啦？晚上做饭啊？", "Shopping again? Cooking tonight?", "Lại đi chợ à? Tối nay nấu cơm à?"], ok: ["菜心和空心菜都是早上刚到的。", "Choy sum and water spinach both came in this morning.", "Cải ngồng và rau muống đều sáng nay mới về."] },
          { npc: ["想买点什么菜？", "What veg are you after?", "Muốn mua rau gì?"], ok: ["今天的菜心最好，很嫩。", "Today's choy sum is the best, very tender.", "Cải ngồng hôm nay ngon nhất, non lắm."] },
          { npc: ["你好！今天菜不错哦。", "Hi! The veg is good today.", "Chào bạn! Rau hôm nay ngon nhé."], ok: ["你看这个，绿绿的，很新鲜。", "Look at this, nice and green, very fresh.", "Nhìn này, xanh mướt, tươi lắm."] },
        ],
      },
      {
        id: "e2",
        title: ["买猪肉", "Buy pork", "Mua thịt heo"],
        bg: "gzm_scale",
        npc: MEAT,
        hot: G("pan@lean_pork", "scale", "unit_price"),
        prop: { type: "jin_scale", prompt: ["Half a jin of pork: set the scale to 半斤 and watch the price.", "Nửa cân thịt heo: chỉnh cân về 半斤 và xem giá."], item: "lean_pork", target: 5 },
        remember: { buy: ["lean_pork"] },
        opts: [
          ["我要半斤猪肉。", "Half a jin of pork, please.", "Cho tôi nửa cân thịt heo.", true],
          ["来{qty}瘦肉。", "{qty} of lean pork.", "Cho {qty} thịt nạc."],
          ["半斤瘦肉多少钱？", "How much is half a jin of lean pork?", "Nửa cân thịt nạc bao nhiêu tiền?"],
        ],
        wrong: [
          ["我要半斤牛奶。", "Half a jin of milk, please.", "Cho tôi nửa cân sữa."],
          ["猪肉在跑步。", "The pork is running.", "Thịt heo đang chạy bộ."],
          ["我不吃肉，给我两斤猪肉。", "I don't eat meat, give me two jin of pork.", "Tôi không ăn thịt, cho tôi hai cân thịt heo."],
        ],
        v: [
          { npc: ["要什么肉？", "What meat?", "Lấy thịt gì?"], ok: ["瘦肉十八块一斤，半斤九块。", "Lean pork is eighteen a jin, half a jin is nine.", "Thịt nạc mười tám tệ một cân, nửa cân chín tệ."] },
          { npc: ["今天的猪肉很好，要多少？", "The pork's great today. How much?", "Thịt heo hôm nay ngon, lấy bao nhiêu?"], ok: ["好，半斤，我称给你看。", "Right, half a jin, I'll weigh it in front of you.", "Được, nửa cân, tôi cân cho xem."] },
          { npc: ["买肉啊？", "Buying meat?", "Mua thịt à?"], ok: ["没问题，刚好半斤。", "No problem, exactly half a jin.", "Không vấn đề, vừa đúng nửa cân."] },
        ],
      },
      {
        id: "e3",
        title: ["询问肉的部位", "Ask about the cut", "Hỏi về phần thịt"],
        bg: "gzm_meat",
        npc: MEAT,
        hot: G("lean_pork", "pork_belly", "prep"),
        opts: [
          ["哪个部位比较嫩？帮我切成小块。", "Which cut is more tender? Please cut it into small pieces.", "Phần nào mềm hơn? Thái giúp tôi thành miếng nhỏ.", true, ["帮我 + verb asks for a service: 帮我切 = cut it for me.", "帮我 + động từ để nhờ làm dịch vụ: 帮我切 = thái giúp tôi."]],
          ["这个适合炒菜吗？", "Is this good for stir-frying?", "Cái này hợp để xào không?"],
          ["我要炒菜用，帮我切片，谢谢。", "It's for a stir-fry. Slice it for me, thanks.", "Tôi dùng để xào, thái lát giúp tôi, cảm ơn."],
        ],
        wrong: [
          ["帮我切一下我的手机。", "Cut my phone for me.", "Cắt giúp điện thoại của tôi."],
          ["我不用刀，你也不用。", "I don't use knives, nor do you.", "Tôi không dùng dao, bạn cũng không."],
          ["这个部位在北京。", "This cut is in Beijing.", "Phần thịt này ở Bắc Kinh."],
        ],
        v: [
          { npc: ["要炒还是煮？", "Stir-fry or boil?", "Để xào hay luộc?"], ok: ["炒的话瘦肉最嫩，我给你切小块。", "For stir-frying, lean pork is most tender. I'll cut it small.", "Xào thì thịt nạc mềm nhất, tôi thái miếng nhỏ cho."] },
          { npc: ["这块肉你打算怎么做？", "How are you cooking this piece?", "Miếng thịt này định nấu thế nào?"], ok: ["这块适合炒菜，切片还是切块？", "This one's good for stir-fries. Slices or chunks?", "Miếng này hợp xào, thái lát hay cắt miếng?"] },
          { npc: ["要不要帮你切？", "Want me to cut it?", "Có cần thái giúp không?"], ok: ["好，切成小块，炒的时候容易熟。", "OK, small pieces cook quickly.", "Được, cắt miếng nhỏ, xào nhanh chín."] },
        ],
      },
      {
        id: "e4",
        title: ["买豆腐和配料", "Tofu and seasonings", "Mua đậu phụ và gia vị"],
        bg: "gzm_tofu",
        npc: TOFU,
        hot: G("tofu", "gift1@ginger", "gift2@scallion"),
        remember: { buy: ["tofu", "ginger", "scallion"] },
        opts: [
          ["我要一块豆腐，再来一点姜和葱。", "A block of tofu, and a bit of ginger and spring onion.", "Cho một miếng đậu phụ, thêm ít gừng và hành.", true, ["再来一点 + thing = and a bit of … too.", "再来一点 + món = thêm một ít…"]],
          ["姜和葱可以送一点吗？", "Could you throw in a little ginger and spring onion?", "Cho xin ít gừng hành được không?", false, ["送 = give for free. Small stalls often add a few spring onions for free.", "送 = tặng. Sạp nhỏ hay cho thêm vài cọng hành."]],
          ["豆腐一块，姜一小块，葱一把。", "One block of tofu, a small piece of ginger, a bunch of spring onions.", "Một miếng đậu phụ, một miếng gừng nhỏ, một bó hành."],
        ],
        wrong: [
          ["我要一块姜，再来一点电脑。", "A piece of ginger and a bit of computer.", "Cho một miếng gừng, thêm ít máy tính."],
          ["葱是我的朋友。", "Spring onion is my friend.", "Hành là bạn tôi."],
          ["豆腐太硬了，我要石头。", "The tofu is too hard, I want stones.", "Đậu phụ cứng quá, tôi muốn đá."],
        ],
        v: [
          { npc: ["还要什么？", "What else?", "Còn lấy gì?"], ok: ["好，葱送你一点。", "OK, have some spring onions on me.", "Được, tặng bạn ít hành."] },
          { npc: ["豆腐做什么菜？", "What are you making with the tofu?", "Đậu phụ nấu món gì?"], ok: ["配点姜葱，很香。", "With a bit of ginger and spring onion it smells great.", "Thêm ít gừng hành, thơm lắm."] },
          { npc: ["今天豆腐很嫩。", "The tofu's very soft today.", "Đậu hôm nay non lắm."], ok: ["没问题，都给你装好。", "No problem, I'll bag it all.", "Không vấn đề, tôi bỏ túi hết cho."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["买鱼和海鲜", "Buying Fish and Seafood", "Mua cá và hải sản"],
    summary: ["Find the seafood stalls, choose a fresh fish with few bones for steaming, and ask the seller to clean it.", "Tìm khu hải sản, chọn con cá tươi ít xương để hấp, và nhờ người bán làm sạch."],
    events: [
      {
        id: "e1",
        title: ["找到海鲜摊", "Find the seafood stall", "Tìm sạp hải sản"],
        bg: "gzm_seafood",
        npc: SEA,
        hot: G("bass", "crucian", "tank"),
        prop: { type: "store_explore", prompt: ["Walk to the seafood stalls (mind the wet floor!) and find 鲈鱼 or 鲫鱼.", "Đi đến khu hải sản (cẩn thận sàn ướt!) và tìm 鲈鱼 hoặc 鲫鱼."], zone: "gzm_entrance", targets: ["bass", "crucian"] },
        opts: [
          ["今天有什么鱼？", "What fish do you have today?", "Hôm nay có cá gì?", true, ["今天有什么 + noun? = what … do you have today?", "今天有什么 + danh từ? = hôm nay có … gì?"]],
          ["老板，有鲈鱼吗？", "Boss, any sea bass?", "Anh chủ, có cá vược không?", false, ["老板 (boss) is how everyone addresses a stallholder.", "老板 (ông chủ) là cách mọi người gọi chủ sạp."]],
          ["这些鱼都是活的吗？", "Are these fish all alive?", "Mấy con cá này đều sống à?"],
        ],
        wrong: [
          ["今天有什么电影？", "What films are on today?", "Hôm nay có phim gì?"],
          ["鱼会飞吗？", "Can fish fly?", "Cá biết bay không?"],
          ["我想买一张票。", "I'd like to buy a ticket.", "Tôi muốn mua một vé."],
        ],
        v: [
          { npc: ["小心地滑啊！要什么鱼？", "Mind the wet floor! What fish?", "Cẩn thận sàn trơn nhé! Lấy cá gì?"], ok: ["鲈鱼、鲫鱼都有，都是活的。", "Sea bass and crucian carp, all alive.", "Có cá vược, cá diếc, đều còn sống."] },
          { npc: ["来看鱼啊？", "Come to look at the fish?", "Lại xem cá à?"], ok: ["今天的鲈鱼很生猛。", "The sea bass is very lively today.", "Cá vược hôm nay khỏe lắm."] },
          { npc: ["你好，买鱼还是买虾？", "Hi, fish or shrimp?", "Chào bạn, mua cá hay tôm?"], ok: ["都在缸里，你看看。", "They're all in the tanks, take a look.", "Đều ở trong bể, xem đi."] },
        ],
      },
      {
        id: "e2",
        title: ["选择一条鱼", "Choose a fish", "Chọn một con cá"],
        bg: "gzm_seafood",
        npc: SEA,
        hot: G("bass", "crucian", "grouper"),
        mem: { 1: { bones: "few" } },
        opts: [
          ["哪种鱼比较新鲜？", "Which fish is fresher?", "Loại cá nào tươi hơn?", true],
          ["哪个刺比较少？", "Which has fewer bones?", "Con nào ít xương hơn?", false, ["刺 = small fish bones. Cantonese cooks steer learners to 鲈鱼 for fewer bones.", "刺 = xương dăm. Người Quảng hay khuyên chọn cá vược vì ít xương."]],
          ["这条看起来不错，新鲜吗？", "This one looks good. Is it fresh?", "Con này trông được đấy, tươi không?"],
        ],
        replies: {
          0: ["这几条都是活的，这条最生猛。", "These are all live; this one's the liveliest.", "Mấy con này đều sống, con này khoẻ nhất."],
          1: ["怕刺的话就买鲈鱼，刺少，肉也嫩。", "If you mind bones, get the sea bass: few bones, tender meat.", "Sợ xương thì mua cá vược, ít xương, thịt mềm."],
          2: ["新鲜！你看它游得多快。", "Fresh! Look how fast it swims.", "Tươi! Bạn xem nó bơi nhanh chưa."],
        },
        wrong: [
          ["哪个手机比较新？", "Which phone is newer?", "Điện thoại nào mới hơn?"],
          ["鱼的刺很好吃。", "Fish bones are delicious.", "Xương cá ngon lắm."],
          ["我要一条裤子。", "I'd like a pair of trousers.", "Tôi muốn một cái quần."],
        ],
        v: [
          { npc: ["你要哪一条？", "Which one do you want?", "Bạn lấy con nào?"], ok: ["鲈鱼刺少，肉也嫩。", "Sea bass has few bones and tender flesh.", "Cá vược ít xương, thịt lại mềm."] },
          { npc: ["这几条都很好。", "These few are all good.", "Mấy con này đều tốt."], ok: ["这条最生猛，你看它游得多快。", "This one's the liveliest, look how fast it swims.", "Con này khỏe nhất, xem nó bơi nhanh chưa."] },
          { npc: ["鲫鱼便宜，鲈鱼好吃。", "Crucian carp is cheap, sea bass is tasty.", "Cá diếc rẻ, cá vược ngon."], ok: ["怕刺的话就买鲈鱼。", "If you mind bones, get sea bass.", "Sợ xương thì mua cá vược."] },
        ],
      },
      {
        id: "e3",
        title: ["询问怎么做", "Ask how to cook it", "Hỏi cách nấu"],
        bg: "gzm_seafood",
        npc: SEA,
        hot: G("bass", "gift1@ginger", "gift2@scallion"),
        recall: [{ when: "bones:few", npc: ["知道你怕刺，这条鲈鱼刺少。", "I know you don't like bones; this sea bass has few.", "Biết bạn sợ xương, con cá vược này ít xương."] }],
        opts: [
          ["这个适合清蒸吗？", "Is this good for steaming?", "Con này hợp để hấp không?", true, ["清蒸 (plain steaming) is the Cantonese way to show off a fresh fish.", "清蒸 (hấp) là cách người Quảng tôn vị cá tươi."]],
          ["这条鱼怎么做比较好吃？", "What's the tastiest way to cook this fish?", "Con cá này nấu thế nào ngon?"],
          ["清蒸要放什么？", "What goes in for steaming?", "Hấp thì cho gì vào?"],
        ],
        wrong: [
          ["这个适合穿吗？", "Is this good to wear?", "Cái này mặc được không?"],
          ["鱼不用做，直接睡觉。", "No need to cook fish, just sleep.", "Cá không cần nấu, đi ngủ luôn."],
          ["清蒸是一个城市吗？", "Is qingzheng a city?", "Thanh chưng là một thành phố à?"],
        ],
        v: [
          { npc: ["你打算怎么做？", "How are you going to cook it?", "Bạn định nấu thế nào?"], ok: ["鲈鱼最适合清蒸，放点姜葱就好。", "Sea bass is perfect steamed, just add ginger and spring onion.", "Cá vược hợp nhất là hấp, cho ít gừng hành là được."] },
          { npc: ["这条鱼很新鲜。", "This fish is very fresh.", "Con cá này rất tươi."], ok: ["新鲜的鱼就要清蒸，八分钟。", "Fresh fish should be steamed: eight minutes.", "Cá tươi thì phải hấp, tám phút."] },
          { npc: ["回家红烧还是清蒸？", "Braise it or steam it at home?", "Về nhà kho hay hấp?"], ok: ["清蒸最好吃，蒸好淋点酱油。", "Steamed is best; pour a little soy sauce on after.", "Hấp là ngon nhất, hấp xong rưới chút xì dầu."] },
        ],
      },
      {
        id: "e4",
        title: ["处理鱼", "Get the fish cleaned", "Nhờ làm cá"],
        bg: "gzm_seafood",
        npc: SEA,
        hot: G("scale_off", "gut", "rinse"),
        remember: { buy: ["bass"] },
        opts: [
          ["帮我处理一下。鱼鳞和内脏可以去掉吗？", "Could you prepare it? Can you remove the scales and guts?", "Làm giúp tôi nhé. Bỏ vảy và ruột được không?", true, ["处理一下 = deal with / prepare it. Stalls clean fish for free.", "处理一下 = xử lý giúp. Sạp làm cá miễn phí."]],
          ["麻烦帮我去鳞、去内脏。", "Please scale and gut it for me.", "Phiền đánh vảy, bỏ ruột giúp tôi."],
          ["可以帮我洗干净吗？", "Could you clean it for me?", "Rửa sạch giúp tôi được không?"],
        ],
        wrong: [
          ["帮我处理一下我的作业。", "Deal with my homework for me.", "Xử lý giúp bài tập của tôi."],
          ["鱼鳞很漂亮，都给我留着。", "The scales are pretty, keep them all for me.", "Vảy cá đẹp lắm, để lại hết cho tôi."],
          ["我自己会游泳。", "I can swim by myself.", "Tôi tự bơi được."],
        ],
        v: [
          { npc: ["要不要帮你处理？", "Want me to prepare it?", "Có cần làm giúp không?"], ok: ["好，去鳞去内脏，洗干净给你。", "OK, scaled, gutted and rinsed for you.", "Được, đánh vảy, bỏ ruột, rửa sạch cho bạn."] },
          { npc: ["二十二块一斤，这条一斤二两。", "Twenty-two a jin; this one's a jin and two liang.", "Hai mươi hai tệ một cân, con này một cân hai lạng."], ok: ["没问题，两分钟就好。", "No problem, two minutes.", "Không vấn đề, hai phút là xong."] },
          { npc: ["鱼要现杀吗？", "Shall I prepare it now?", "Làm cá ngay bây giờ nhé?"], ok: ["好的，等我一下。", "Sure, wait a moment.", "Được, đợi tôi một chút."] },
        ],
      },
    ],
  },
];
