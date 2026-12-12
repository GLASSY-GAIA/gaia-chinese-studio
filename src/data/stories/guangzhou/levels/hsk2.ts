import type { ArcSrc } from "@/data/story/author";
import { FRUIT, G, TOFU, VEG } from "../zones";

/** HSK 2 · 学会买菜 Learning to buy ingredients: freshness, price per 斤, half a jin, tofu, seasonal fruit. */
export const GZM_HSK2: ArcSrc[] = [
  {
    id: "arc1",
    title: ["买菜做饭", "Buying Ingredients for Cooking", "Mua đồ nấu cơm"],
    summary: ["Pick fresh greens, ask the price per jin, buy half a jin, then get a block of tofu and check the total.", "Chọn rau tươi, hỏi giá mỗi cân, mua nửa cân, rồi mua một miếng đậu phụ và hỏi tổng tiền."],
    events: [
      {
        id: "e1",
        title: ["选择蔬菜", "Pick the vegetables", "Chọn rau"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("choy_sum", "lettuce", "tomato"),
        opts: [
          ["这个新鲜吗？", "Is this fresh?", "Cái này tươi không?", true, ["新鲜 (fresh) is the word you'll use most at a wet market.", "新鲜 (tươi) là từ bạn dùng nhiều nhất ở chợ."]],
          ["哪个比较新鲜？", "Which one is fresher?", "Cái nào tươi hơn?"],
          ["这些菜是今天的吗？", "Are these vegetables from today?", "Rau này là của hôm nay à?"],
        ],
        wrong: [
          ["这个很漂亮，我不买。", "This is pretty, I won't buy it.", "Cái này đẹp, tôi không mua."],
          ["我想喝咖啡。", "I want to drink coffee.", "Tôi muốn uống cà phê."],
          ["你家在哪儿？", "Where's your home?", "Nhà bạn ở đâu?"],
        ],
        v: [
          { npc: ["又来啦？看看，今天的菜都不错。", "Back again? Have a look, today's veg is all good.", "Lại đến à? Xem đi, rau hôm nay đều ngon."], ok: ["新鲜！早上刚到的。", "Fresh! Arrived this morning.", "Tươi! Sáng nay mới về."] },
          { npc: ["要什么菜？随便挑。", "What veg? Pick whatever you like.", "Lấy rau gì? Cứ chọn thoải mái."], ok: ["这个菜心最新鲜，你摸摸，很嫩。", "The choy sum is the freshest. Feel it, very tender.", "Cải ngồng tươi nhất, sờ thử xem, non lắm."] },
          { npc: ["你好，买点青菜吧？", "Hi, some greens?", "Chào bạn, mua ít rau nhé?"], ok: ["放心，都是今天的。", "Don't worry, it's all today's.", "Yên tâm, đều là của hôm nay."] },
        ],
      },
      {
        id: "e2",
        title: ["问价格", "Ask the price", "Hỏi giá"],
        bg: "gzm_scale",
        npc: VEG,
        hot: G("pan@choy_sum", "unit_price", "weight"),
        prop: { type: "jin_scale", prompt: ["Ask for half a jin: set the scale to 半斤 (250 g = 5 两).", "Mua nửa cân: chỉnh cân về 半斤 (250 g = 5 lạng)."], item: "choy_sum", target: 5 },
        remember: { buy: ["choy_sum"] },
        opts: [
          ["这个多少钱一斤？我要半斤。", "How much a jin? I'd like half a jin.", "Cái này bao nhiêu một cân? Tôi lấy nửa cân.", true, ["多少钱一斤 = how much per jin. 半斤 = half a jin (250 g).", "多少钱一斤 = bao nhiêu một cân. 半斤 = nửa cân (250 g)."]],
          ["菜心怎么卖？我要{qty}。", "How's the choy sum sold? I'll take {qty}.", "Cải ngồng bán thế nào? Tôi lấy {qty}."],
          ["我要半斤，多少钱？", "Half a jin, please. How much?", "Cho nửa cân, bao nhiêu tiền?"],
        ],
        wrong: [
          ["我要半个小时。", "I want half an hour.", "Tôi muốn nửa tiếng."],
          ["这个是你的吗？", "Is this yours?", "Cái này là của bạn à?"],
          ["我不会做饭，也不买菜。", "I can't cook and I don't buy food.", "Tôi không biết nấu và cũng không mua rau."],
        ],
        v: [
          { npc: ["菜心六块一斤。", "Choy sum is six a jin.", "Cải ngồng sáu tệ một cân."], ok: ["半斤，三块钱。", "Half a jin, three kuai.", "Nửa cân, ba tệ."] },
          { npc: ["要多少？我给你称。", "How much? I'll weigh it.", "Lấy bao nhiêu? Để tôi cân."], ok: ["好，半斤，三块。", "OK, half a jin, three kuai.", "Được, nửa cân, ba tệ."] },
          { npc: ["今天菜心便宜，六块一斤。", "Choy sum is cheap today, six a jin.", "Hôm nay cải ngồng rẻ, sáu tệ một cân."], ok: ["没问题，正好半斤。", "No problem, exactly half a jin.", "Không vấn đề, vừa đúng nửa cân."] },
        ],
      },
      {
        id: "e3",
        title: ["买豆腐", "Buy tofu", "Mua đậu phụ"],
        bg: "gzm_tofu",
        npc: TOFU,
        hot: G("tofu", "silken", "tofu_puff"),
        remember: { buy: ["tofu"] },
        opts: [
          ["我要一块豆腐。", "One block of tofu, please.", "Cho tôi một miếng đậu phụ.", true, ["块 is the measure word for a block: 一块豆腐.", "块 là lượng từ cho miếng: 一块豆腐."]],
          ["豆腐多少钱一块？", "How much is one block of tofu?", "Đậu phụ bao nhiêu một miếng?"],
          ["给我一块这个，谢谢。", "One of these, thanks.", "Cho tôi một miếng này, cảm ơn."],
        ],
        wrong: [
          ["我要一块钱。", "I want one kuai.", "Tôi muốn một tệ."],
          ["豆腐会说话吗？", "Can tofu talk?", "Đậu phụ biết nói không?"],
          ["我在等公共汽车。", "I'm waiting for the bus.", "Tôi đang chờ xe buýt."],
        ],
        v: [
          { npc: ["你好，豆腐刚做好的。", "Hi, the tofu's just made.", "Chào bạn, đậu phụ vừa làm xong."], ok: ["好，一块，一块五。", "OK, one block, one fifty.", "Được, một miếng, một tệ rưỡi."] },
          { npc: ["要老豆腐还是嫩豆腐？", "Firm or silken?", "Lấy đậu già hay đậu non?"], ok: ["好的，我给你装好。", "Sure, I'll bag it for you.", "Được, để tôi bỏ túi cho."] },
          { npc: ["买豆腐吗？今天很香。", "Tofu? It smells lovely today.", "Mua đậu phụ không? Hôm nay thơm lắm."], ok: ["一块，没问题。", "One block, no problem.", "Một miếng, không vấn đề."] },
        ],
      },
      {
        id: "e4",
        title: ["确认数量", "Confirm the amount", "Xác nhận số lượng"],
        bg: "gzm_tofu",
        npc: TOFU,
        hot: G("tofu", "fried_tofu", "soy_milk"),
        opts: [
          ["再来一点。一共多少钱？", "A little more, please. How much altogether?", "Thêm một chút nữa. Tổng cộng bao nhiêu?", true, ["再来一点 = a bit more. 一共 = in total.", "再来一点 = thêm chút nữa. 一共 = tổng cộng."]],
          ["再要一块，一共多少钱？", "One more block. How much in total?", "Thêm một miếng nữa, tổng cộng bao nhiêu?"],
          ["够了，一共多少钱？", "That's enough. How much altogether?", "Đủ rồi, tổng cộng bao nhiêu?"],
        ],
        replies: {
          0: ["好，再来一块。两块豆腐，一共三块钱。", "OK, one more. Two blocks of tofu, three kuai in total.", "Được, thêm một miếng. Hai miếng đậu, tổng ba tệ."],
          1: ["好，两块豆腐，一共三块，扫码吧。", "OK, two blocks of tofu, three kuai. Scan to pay.", "Được, hai miếng đậu, tổng ba tệ, quét mã nhé."],
          2: ["好，就一块，一块五。", "OK, just the one, one fifty.", "Được, chỉ một miếng, một tệ rưỡi."],
        },
        wrong: [
          ["我一共三个人。", "There are three of us altogether.", "Chúng tôi tổng cộng ba người."],
          ["再见，我不要了。", "Bye, I don't want it.", "Tạm biệt, tôi không lấy nữa."],
          ["你会唱歌吗？", "Can you sing?", "Bạn biết hát không?"],
        ],
        v: [
          { npc: ["还要别的吗？", "Anything else?", "Còn lấy gì nữa không?"], ok: ["两块豆腐，一共三块钱。", "Two blocks, three kuai altogether.", "Hai miếng đậu, tổng cộng ba tệ."] },
          { npc: ["一块够不够？", "Is one block enough?", "Một miếng đủ không?"], ok: ["好，一共三块，扫码吧。", "OK, three kuai in total. Scan the code.", "Được, tổng ba tệ, quét mã nhé."] },
          { npc: ["还需要豆浆吗？", "Need soy milk too?", "Cần thêm sữa đậu nành không?"], ok: ["好的，一共三块钱。", "OK, that's three kuai altogether.", "Được, tổng cộng ba tệ."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["买当季水果", "Buying Seasonal Fruit", "Mua trái cây theo mùa"],
    summary: ["Explore what's in season (当季), ask if it's sweet, compare prices and sizes, and let the seller pick for you.", "Khám phá trái cây đúng mùa (当季), hỏi có ngọt không, so giá và cỡ, rồi nhờ người bán chọn giúp."],
    events: [
      {
        id: "e1",
        title: ["认识当季水果", "Discover seasonal fruit", "Tìm hiểu trái cây đúng mùa"],
        bg: "gzm_fruit",
        npc: FRUIT,
        hot: G("lychee", "mango", "pomelo"),
        prop: { type: "store_explore", prompt: ["Look around the fruit stalls. Switch the season and find fruit tagged 当季 (in season).", "Xem khu trái cây. Đổi mùa và tìm quả có nhãn 当季 (đúng mùa)."], zone: "gzm_fruit" },
        opts: [
          ["现在什么水果是当季的？", "What fruit is in season now?", "Bây giờ trái cây nào đúng mùa?", true, ["当季 = in season. In Guangzhou people care a lot about eating 当季.", "当季 = đúng mùa. Người Quảng Châu rất chú trọng ăn đồ đúng mùa."]],
          ["这个是当季的吗？", "Is this in season?", "Cái này đúng mùa không?"],
          ["今天有什么好吃的水果？", "What tasty fruit do you have today?", "Hôm nay có trái cây gì ngon?"],
        ],
        wrong: [
          ["我想买一件衣服。", "I'd like to buy a piece of clothing.", "Tôi muốn mua một cái áo."],
          ["水果在天上。", "The fruit is in the sky.", "Trái cây ở trên trời."],
          ["我明天考试。", "I have an exam tomorrow.", "Mai tôi thi."],
        ],
        v: [
          { npc: ["这个季节的水果最好吃！", "Fruit in season is the tastiest!", "Trái cây mùa này ngon nhất!"], ok: ["你看，有当季牌子的就是。", "Look, the ones with a 当季 card.", "Nhìn xem, cái nào có biển 当季 là đúng mùa."] },
          { npc: ["来看看，都是当季的。", "Come and see, it's all in season.", "Lại xem đi, đều đúng mùa cả."], ok: ["当季的又甜又便宜。", "In-season fruit is sweet and cheap.", "Quả đúng mùa vừa ngọt vừa rẻ."] },
          { npc: ["要不要试吃一下？", "Want a taste?", "Ăn thử không?"], ok: ["对，这个最当季。", "Yes, this is the most in season.", "Đúng, cái này đang chính vụ."] },
        ],
      },
      {
        id: "e2",
        title: ["问甜不甜", "Ask if it's sweet", "Hỏi có ngọt không"],
        bg: "gzm_fruit",
        npc: FRUIT,
        hot: G("orange", "grape", "sample"),
        opts: [
          ["这个甜不甜？", "Is this sweet?", "Cái này ngọt không?", true, ["Verb-not-verb (甜不甜) is a natural yes/no question.", "Cấu trúc A不A (甜不甜) là câu hỏi có/không rất tự nhiên."]],
          ["酸不酸？", "Is it sour?", "Có chua không?"],
          ["可以尝一下吗？", "Can I have a taste?", "Tôi ăn thử được không?"],
        ],
        wrong: [
          ["甜不甜都不知道。", "No idea if it's sweet or not.", "Ngọt hay không cũng không biết."],
          ["我不想说话。", "I don't want to talk.", "Tôi không muốn nói chuyện."],
          ["这个是猫吗？", "Is this a cat?", "Đây là con mèo à?"],
        ],
        v: [
          { npc: ["橙子刚到，你看看。", "The oranges just came in, have a look.", "Cam vừa về, xem đi."], ok: ["很甜！不信你尝尝。", "Very sweet! Try one if you don't believe me.", "Ngọt lắm! Không tin thì ăn thử."] },
          { npc: ["这个葡萄很多人买。", "Lots of people buy these grapes.", "Nho này nhiều người mua lắm."], ok: ["甜的，一点也不酸。", "Sweet, not sour at all.", "Ngọt, không chua chút nào."] },
          { npc: ["要不要来一点？", "Fancy some?", "Lấy một ít không?"], ok: ["来，试吃一个。", "Here, try one.", "Nào, ăn thử một quả."] },
        ],
      },
      {
        id: "e3",
        title: ["比较价格", "Compare prices", "So sánh giá"],
        bg: "gzm_fruit",
        npc: FRUIT,
        hot: G("apple", "mango", "watermelon"),
        opts: [
          ["哪个比较便宜？", "Which one is cheaper?", "Cái nào rẻ hơn?", true, ["比较 + adjective = rather …, -er. 比较便宜 = cheaper.", "比较 + tính từ = khá…, …hơn. 比较便宜 = rẻ hơn."]],
          ["有没有小一点的？", "Do you have smaller ones?", "Có cái nào nhỏ hơn không?"],
          ["大的和小的，价格一样吗？", "Are the big and small ones the same price?", "Quả to và quả nhỏ giá như nhau không?"],
        ],
        wrong: [
          ["我比较高。", "I'm taller.", "Tôi cao hơn."],
          ["便宜的我不吃。", "I don't eat cheap things.", "Đồ rẻ tôi không ăn."],
          ["请问，厕所在哪儿？", "Excuse me, where's the toilet?", "Xin hỏi, nhà vệ sinh ở đâu?"],
        ],
        v: [
          { npc: ["苹果七块，芒果十块一斤。", "Apples are seven, mangoes ten a jin.", "Táo bảy tệ, xoài mười tệ một cân."], ok: ["苹果比较便宜，小的也甜。", "Apples are cheaper, and the small ones are sweet too.", "Táo rẻ hơn, quả nhỏ cũng ngọt."] },
          { npc: ["这些都很好，你看哪个？", "These are all good. Which do you fancy?", "Mấy cái này đều ngon, bạn chọn cái nào?"], ok: ["小的有，便宜两块。", "I've got smaller ones, two kuai cheaper.", "Có quả nhỏ, rẻ hơn hai tệ."] },
          { npc: ["大的贵一点，小的便宜。", "Big ones cost more, small ones less.", "Quả to đắt hơn, quả nhỏ rẻ hơn."], ok: ["对，小的比较便宜。", "Right, the small ones are cheaper.", "Đúng, quả nhỏ rẻ hơn."] },
        ],
      },
      {
        id: "e4",
        title: ["买水果", "Buy the fruit", "Mua trái cây"],
        bg: "gzm_fruit",
        npc: FRUIT,
        hot: G("orange", "apple", "banana"),
        remember: { buy: ["orange"] },
        opts: [
          ["可以帮我挑一下吗？", "Could you pick some for me?", "Chọn giúp tôi được không?", true, ["Stallholders are happy to choose for you: they know which are ripe.", "Người bán sẵn lòng chọn giúp: họ biết quả nào chín."]],
          ["我要一点这个。", "I'll have a bit of this.", "Tôi lấy một ít cái này."],
          ["帮我挑几个甜的，谢谢。", "Pick me a few sweet ones, thanks.", "Chọn giúp vài quả ngọt nhé, cảm ơn."],
        ],
        wrong: [
          ["你帮我做作业吧。", "Do my homework for me.", "Bạn làm bài tập giúp tôi đi."],
          ["我挑的都不好。", "Everything I pick is bad.", "Tôi chọn cái nào cũng dở."],
          ["这里冷不冷？", "Is it cold here?", "Ở đây lạnh không?"],
        ],
        v: [
          { npc: ["想好了吗？要哪个？", "Decided? Which one?", "Chọn xong chưa? Lấy cái nào?"], ok: ["好，我给你挑最甜的。", "OK, I'll pick you the sweetest.", "Được, tôi chọn quả ngọt nhất cho bạn."] },
          { npc: ["要多少？", "How many?", "Lấy bao nhiêu?"], ok: ["来，这几个都很好。", "Here, these few are all good.", "Nào, mấy quả này đều ngon."] },
          { npc: ["要不要我帮你挑？", "Shall I pick for you?", "Để tôi chọn giúp nhé?"], ok: ["放心，挑好的给你。", "Don't worry, I'll give you good ones.", "Yên tâm, chọn quả ngon cho bạn."] },
        ],
      },
    ],
  },
];
