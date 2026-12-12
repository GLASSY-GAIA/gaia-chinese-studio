import type { ArcSrc } from "@/data/story/author";
import { G, MEAT, VEG } from "../zones";

/** HSK 5 · 精明买菜与生活经验 Smart shopping and local experience: a budget, then becoming a regular. */
export const GZM_HSK5: ArcSrc[] = [
  {
    id: "arc1",
    title: ["精打细算买食材", "Shopping on a Budget", "Đi chợ tiết kiệm"],
    summary: ["Set a 100-yuan budget, compare meats, buy the right amount for two, swap for better value and keep the total in check.", "Đặt ngân sách 100 tệ, so sánh các loại thịt, mua vừa đủ cho hai người, đổi sang món đáng tiền hơn và giữ tổng tiền trong hạn."],
    events: [
      {
        id: "e1",
        title: ["制定购物预算", "Set a budget", "Đặt ngân sách"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("napa", "water_spinach", "potato"),
        remember: { budget: 100 },
        opts: [
          ["我今天的预算有限，哪些菜现在比较便宜？", "My budget's limited today. Which vegetables are cheaper right now?", "Hôm nay ngân sách tôi có hạn, rau nào bây giờ rẻ hơn?", true, ["预算有限 = on a tight budget. Saying it up front gets you honest suggestions.", "预算有限 = ngân sách có hạn. Nói trước thì người bán gợi ý thật lòng hơn."]],
          ["一百块以内，能买一顿饭的菜吗？", "Can I get a meal's worth of food for under a hundred?", "Dưới một trăm tệ có mua đủ đồ cho một bữa không?"],
          ["我想省点钱，有什么实惠的推荐吗？", "I'd like to save a bit. Anything good value you'd recommend?", "Tôi muốn tiết kiệm chút, có gì đáng tiền gợi ý không?"],
        ],
        wrong: [
          ["钱不是问题，把最贵的都给我。", "Money's no object, give me all the most expensive.", "Tiền không thành vấn đề, đưa tôi hết đồ đắt nhất."],
          ["我的预算是明天下午。", "My budget is tomorrow afternoon.", "Ngân sách của tôi là chiều mai."],
          ["便宜的菜一般都不能吃吧。", "Cheap veg usually isn't edible, right?", "Rau rẻ thường không ăn được nhỉ."],
        ],
        v: [
          { npc: ["你常来，今天买点什么？", "You're a familiar face. What are you after today?", "Bạn hay ghé, hôm nay mua gì?"], ok: ["白菜和土豆最便宜，空心菜也划算。", "Cabbage and potatoes are cheapest; water spinach is good value too.", "Cải thảo và khoai tây rẻ nhất, rau muống cũng đáng tiền."] },
          { npc: ["一个人做饭还是一家人？", "Cooking for one or the family?", "Nấu cho một người hay cả nhà?"], ok: ["放心，一百块买菜够用了。", "Don't worry, a hundred is plenty for groceries.", "Yên tâm, một trăm tệ đi chợ là đủ."] },
          { npc: ["最近菜价有点涨。", "Veg prices have gone up a bit lately.", "Dạo này giá rau hơi tăng."], ok: ["当季的菜便宜，我给你挑几样。", "In-season veg is cheap. Let me pick a few for you.", "Rau đúng mùa rẻ, để tôi chọn vài thứ cho bạn."] },
        ],
      },
      {
        id: "e2",
        title: ["比较不同肉类", "Compare meats", "So sánh các loại thịt"],
        bg: "gzm_meat",
        npc: MEAT,
        hot: G("pork", "chicken", "beef"),
        opts: [
          ["这个和那个差别主要在哪里？", "What's the main difference between this and that?", "Cái này với cái kia khác nhau chủ yếu ở đâu?", true, ["差别主要在哪里 asks for the key difference, not a lecture.", "差别主要在哪里 hỏi điểm khác chính, không phải nghe giảng."]],
          ["猪肉、鸡肉和牛肉，哪个最划算？", "Pork, chicken or beef: which is the best value?", "Thịt heo, thịt gà và thịt bò, cái nào đáng tiền nhất?"],
          ["牛肉为什么比猪肉贵这么多？", "Why is beef so much more expensive than pork?", "Sao thịt bò đắt hơn thịt heo nhiều thế?"],
        ],
        wrong: [
          ["牛和猪哪个跑得快？", "Which runs faster, a cow or a pig?", "Bò với heo con nào chạy nhanh hơn?"],
          ["差别不重要，都给我两斤。", "The difference doesn't matter, two jin of each.", "Khác biệt không quan trọng, mỗi loại hai cân."],
          ["肉都一样，没有差别吧？", "Meat's all the same, no difference, right?", "Thịt nào cũng như nhau, không khác gì nhỉ?"],
        ],
        v: [
          { npc: ["今天想吃什么肉？", "What meat do you fancy today?", "Hôm nay muốn ăn thịt gì?"], ok: ["猪肉十六，鸡肉二十二，牛肉贵，四十五。看你怎么做。", "Pork sixteen, chicken twenty-two, beef's dear at forty-five. Depends how you cook it.", "Heo mười sáu, gà hai mươi hai, bò đắt, bốn mươi lăm. Tuỳ bạn nấu gì."] },
          { npc: ["三样都新鲜，你看。", "All three are fresh, have a look.", "Cả ba đều tươi, xem đi."], ok: ["猪肉最划算，鸡肉最清淡，牛肉最香。", "Pork's best value, chicken's lightest, beef's the most flavourful.", "Heo đáng tiền nhất, gà thanh nhất, bò thơm nhất."] },
          { npc: ["比较一下再买，对的。", "Compare first, then buy. Smart.", "So sánh rồi mới mua, đúng rồi."], ok: ["差别主要是价钱和口感。", "The difference is mainly price and texture.", "Khác nhau chủ yếu ở giá và độ mềm."] },
        ],
      },
      {
        id: "e3",
        title: ["选择合适分量", "Buy the right amount", "Mua vừa đủ"],
        bg: "gzm_scale",
        npc: MEAT,
        hot: G("pan@beef", "scale", "jin_chart"),
        prop: { type: "jin_scale", prompt: ["Two people: half a jin of beef is enough. Set the scale to 半斤 and check the total stays low.", "Hai người: nửa cân thịt bò là đủ. Chỉnh cân về 半斤 và xem tổng tiền vẫn thấp."], item: "beef", target: 5 },
        mem: { 0: { party: 2 }, 1: { party: 2 } },
        remember: { buy: ["beef"] },
        opts: [
          ["我们人不多，不用买太多。", "There aren't many of us; no need to buy much.", "Nhà tôi ít người, không cần mua nhiều.", true, ["不用 + verb = no need to. A natural way to keep quantities small.", "不用 + động từ = không cần. Cách tự nhiên để mua ít."]],
          ["就两个人吃，{qty}够吗？", "Just two of us eating; is {qty} enough?", "Chỉ hai người ăn, {qty} đủ không?"],
          ["少来一点就行，半斤吧。", "Just a little, half a jin.", "Lấy ít thôi, nửa cân."],
        ],
        replies: {
          0: ["两个人的话，半斤牛肉炒菜心刚好。", "For two, half a jin of beef stir-fried with choy sum is just right.", "Hai người thì nửa cân bò xào cải ngồng là vừa."],
          1: ["两个人，半斤够了，炒一碟刚好。", "For two, half a jin is enough for one plate.", "Hai người, nửa cân là đủ, xào một đĩa vừa."],
          2: ["好，半斤，二十二块五，够吃就好。", "OK, half a jin, twenty-two fifty. Enough is enough.", "Được, nửa cân, hai mươi hai tệ rưỡi, đủ ăn là được."],
        },
        wrong: [
          ["我们人不多，来五斤吧。", "There aren't many of us, five jin then.", "Nhà tôi ít người, lấy năm cân."],
          ["分量是什么颜色？", "What colour is the quantity?", "Số lượng màu gì?"],
          ["我们家有二十个人，买一两就够。", "There are twenty of us, one liang is enough.", "Nhà tôi hai mươi người, mua một lạng là đủ."],
        ],
        v: [
          { npc: ["几个人吃？", "How many people?", "Mấy người ăn?"], ok: ["两个人的话，半斤牛肉炒菜心刚好。", "For two, half a jin of beef stir-fried with choy sum is just right.", "Hai người thì nửa cân bò xào cải ngồng là vừa."] },
          { npc: ["牛肉要多少？", "How much beef?", "Lấy bao nhiêu thịt bò?"], ok: ["好，半斤，二十二块五。", "OK, half a jin, twenty-two fifty.", "Được, nửa cân, hai mươi hai tệ rưỡi."] },
          { npc: ["买多了吃不完，对吧？", "Buy too much and you can't finish it, right?", "Mua nhiều ăn không hết, đúng không?"], ok: ["对，够吃就好，不浪费。", "Right, enough to eat, no waste.", "Đúng, đủ ăn là được, không lãng phí."] },
        ],
      },
      {
        id: "e4",
        title: ["选择替代食材", "Find a cheaper swap", "Tìm món thay thế rẻ hơn"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("water_spinach", "lettuce", "bamboo"),
        recall: [{ when: "dislike:苦瓜", npc: ["你不吃苦瓜我知道，要便宜的话，看看这些吧。", "I know you don't eat bitter melon. If you want cheap, look at these.", "Tôi biết bạn không ăn mướp đắng, muốn rẻ thì xem mấy cái này."] }],
        opts: [
          ["有没有性价比高一点的选择？", "Any better-value options?", "Có lựa chọn nào đáng tiền hơn không?", true, ["性价比 = value for money: a very common shopping word.", "性价比 = đáng đồng tiền: từ rất hay dùng khi mua sắm."]],
          ["有没有价格更合适的替代品？", "Is there a substitute at a better price?", "Có món thay thế giá hợp lý hơn không?"],
          ["春笋有点贵，换成什么比较好？", "The bamboo shoots are a bit pricey. What would be a good swap?", "Măng xuân hơi đắt, đổi sang gì thì tốt?"],
        ],
        wrong: [
          ["有没有性价比低一点的？越贵越好。", "Anything worse value? The pricier the better.", "Có gì kém đáng tiền hơn không? Càng đắt càng tốt."],
          ["替代品就是假的菜吗？", "Is a substitute fake veg?", "Đồ thay thế là rau giả à?"],
          ["我不要换，我要换个城市。", "I don't want to swap, I want to swap cities.", "Tôi không đổi, tôi muốn đổi thành phố."],
        ],
        v: [
          { npc: ["春笋今天十二块一斤。", "Bamboo shoots are twelve a jin today.", "Măng xuân hôm nay mười hai tệ một cân."], ok: ["空心菜才五块，炒起来一样香。", "Water spinach is only five, just as tasty stir-fried.", "Rau muống chỉ năm tệ, xào cũng thơm như vậy."] },
          { npc: ["想买贵的还是便宜的？", "Fancy something pricey or cheap?", "Muốn mua đắt hay rẻ?"], ok: ["生菜性价比高，焯一下淋蚝油就行。", "Lettuce is great value: blanch it and drizzle oyster sauce.", "Xà lách đáng tiền, chần qua rưới dầu hào là xong."] },
          { npc: ["有点贵是不是？", "A bit pricey, isn't it?", "Hơi đắt phải không?"], ok: ["那换空心菜吧，又便宜又好吃。", "Then swap to water spinach, cheap and tasty.", "Vậy đổi sang rau muống đi, vừa rẻ vừa ngon."] },
        ],
      },
      {
        id: "e5",
        title: ["控制总金额", "Keep the total down", "Kiểm soát tổng tiền"],
        bg: "gzm_pay",
        npc: VEG,
        hot: G("wechat_pay", "cash", "speaker"),
        recall: [{ when: "budget", npc: ["你说预算{budget}块，我们现在算一下。", "You said your budget is {budget} yuan. Let's add it up now.", "Bạn nói ngân sách {budget} tệ, giờ mình tính thử."] }],
        opts: [
          ["尽量控制在一百块以内。", "Try to keep it under a hundred.", "Cố gắng giữ dưới một trăm tệ.", true, ["尽量 = as far as possible. 以内 = within.", "尽量 = cố hết mức. 以内 = trong phạm vi."]],
          ["现在一共多少了？超过一百的话我少买一样。", "What's the total now? If it's over a hundred I'll drop one item.", "Giờ tổng bao nhiêu rồi? Quá một trăm thì tôi bớt một món."],
          ["帮我算一下，别超过预算。", "Add it up for me; don't go over budget.", "Tính giúp tôi, đừng vượt ngân sách."],
        ],
        wrong: [
          ["尽量花到一千块。", "Try to spend a thousand.", "Cố tiêu đến một nghìn tệ."],
          ["预算以内就是免费吗？", "Within budget means free?", "Trong ngân sách là miễn phí à?"],
          ["别算了，我不想知道多少钱。", "Don't add it up, I don't want to know.", "Đừng tính, tôi không muốn biết bao nhiêu tiền."],
        ],
        v: [
          { npc: ["还要加什么吗？", "Adding anything else?", "Còn thêm gì nữa không?"], ok: ["我算算……八十六块，没超。", "Let me see… eighty-six, under budget.", "Để tôi tính… tám mươi sáu tệ, không vượt."] },
          { npc: ["你这些加起来不少啊。", "That adds up to quite a bit.", "Mấy thứ này cộng lại cũng nhiều đấy."], ok: ["放心，九十二，一百以内。", "Don't worry, ninety-two, under a hundred.", "Yên tâm, chín mươi hai, dưới một trăm."] },
          { npc: ["要不要再来点水果？", "Some fruit as well?", "Thêm ít trái cây không?"], ok: ["好，那水果下次吧，今天刚好。", "OK, fruit next time; today's just right.", "Được, trái cây để lần sau, hôm nay vừa đủ."] },
        ],
      },
      {
        id: "e6",
        title: ["完成采购", "Finish and pay", "Hoàn tất và trả tiền"],
        bg: "gzm_pay",
        npc: VEG,
        hot: G("wechat_pay", "alipay", "eco_bag"),
        opts: [
          ["一共八十六，我扫微信，谢谢！", "Eighty-six altogether. I'll scan with WeChat, thanks!", "Tổng tám mươi sáu, tôi quét WeChat, cảm ơn!", true],
          ["可以用支付宝吗？", "Can I use Alipay?", "Dùng Alipay được không?"],
          ["我用环保袋，不用塑料袋了。", "I've got a reusable bag, no plastic needed.", "Tôi dùng túi vải, không cần túi ni lông."],
        ],
        replies: {
          1: ["可以，扫这个码就行。收到了，慢走啊。", "Sure, scan this code. Got it, take care.", "Được, quét mã này là được. Nhận rồi, đi cẩn thận nhé."],
          2: ["好习惯！肉和菜我给你分开装。", "Good habit! I'll bag the meat and veg separately.", "Thói quen tốt! Thịt và rau tôi để riêng cho bạn."],
        },
        wrong: [
          ["我扫一下你的脸。", "I'll scan your face.", "Tôi quét mặt bạn nhé."],
          ["付款是明年的事。", "Paying is next year's business.", "Trả tiền là chuyện năm sau."],
          ["我只用信用卡，不能扫码就算了。", "I only use credit cards; if you can't, forget it.", "Tôi chỉ dùng thẻ tín dụng, không quẹt được thì thôi."],
        ],
        v: [
          { npc: ["一共八十六，怎么付？", "Eighty-six altogether. How are you paying?", "Tổng tám mươi sáu, trả thế nào?"], ok: ["收到了！慢走啊。", "Got it! Take care.", "Nhận rồi! Đi cẩn thận nhé."] },
          { npc: ["扫这个码就行。", "Just scan this code.", "Quét mã này là được."], ok: ["好，八十六元到账。", "There we go, eighty-six received.", "Được, đã nhận tám mươi sáu tệ."] },
          { npc: ["要袋子吗？", "Need a bag?", "Cần túi không?"], ok: ["好习惯！肉和菜我给你分开装。", "Good habit! I'll pack the meat and veg separately.", "Thói quen tốt! Thịt với rau tôi để riêng cho."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["跟熟悉的摊主买菜", "Becoming a Regular Customer", "Thành khách quen"],
    summary: ["The vegetable seller recognises you. Chat about what's good, learn how to cook something new, ask for a regular's price and say goodbye warmly.", "Cô bán rau nhận ra bạn. Trò chuyện về rau ngon, học cách nấu món mới, xin giá khách quen và chào tạm biệt thân tình."],
    events: [
      {
        id: "e1",
        title: ["摊主认出你", "The vendor knows you", "Người bán nhận ra bạn"],
        bg: "gzm_veg",
        npc: VEG,
        mood: "welcoming",
        hot: G("choy_sum", "lotus_root", "corn"),
        recall: [
          { when: "goal", npc: ["哎，又来啦！上次的{goal}煲得怎么样？", "Hey, you're back! How did the {goal} turn out?", "Ơ, lại đến à! Lần trước nồi {goal} nấu thế nào?"] },
          { when: "regular", npc: ["又来啦！今天还是老样子？", "Back again! The usual today?", "Lại đến à! Hôm nay vẫn như cũ chứ?"] },
        ],
        opts: [
          ["是啊，又来了！最近怎么样？", "Yep, back again! How've you been?", "Vâng, lại đến rồi! Dạo này thế nào?", true, ["Small talk with a vendor you know builds the 熟客 (regular) relationship.", "Trò chuyện với người bán quen giúp xây dựng quan hệ 熟客 (khách quen)."]],
          ["你还记得我啊！", "You remember me!", "Bạn vẫn nhớ tôi à!"],
          ["对，上次的菜很好吃，所以又来了。", "Yes, the veg last time was great, so I came back.", "Đúng, rau lần trước ngon nên tôi lại đến."],
        ],
        wrong: [
          ["我第一次来，你认错人了吧，我们很熟。", "It's my first time; you've got the wrong person, we know each other well.", "Lần đầu tôi đến, bạn nhận nhầm người rồi, mình quen nhau lắm."],
          ["我不认识这个菜市场。", "I don't know this market.", "Tôi không biết chợ này."],
          ["你是谁？我要报警。", "Who are you? I'm calling the police.", "Bạn là ai? Tôi gọi công an."],
        ],
        v: [
          { npc: ["哎，又是你啊！", "Oh, it's you again!", "Ơ, lại là bạn à!"], ok: ["还行还行，今天菜不错。", "Not bad, not bad. Good veg today.", "Cũng được, hôm nay rau ngon."] },
          { npc: ["靓女/靓仔，好久没见！", "Haven't seen you for ages!", "Lâu quá không gặp!"], ok: ["记得记得，你上次买了菜心。", "Of course, you bought choy sum last time.", "Nhớ chứ, lần trước bạn mua cải ngồng."] },
          { npc: ["早啊！今天这么早？", "Morning! Early today?", "Chào buổi sáng! Hôm nay sớm thế?"], ok: ["早点来菜新鲜嘛。", "Come early and the veg is fresher.", "Đến sớm rau tươi hơn mà."] },
        ],
      },
      {
        id: "e2",
        title: ["聊聊今天的菜", "Chat about today's veg", "Nói chuyện về rau hôm nay"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("lotus_root", "winter_melon", "bamboo"),
        recall: [{ when: "goal", npc: ["你喜欢煲汤，今天的莲藕特别粉，煲汤一流。", "You like making soup: today's lotus root is extra floury, perfect for soup.", "Bạn thích nấu canh, củ sen hôm nay bở lắm, hầm canh tuyệt."] }],
        opts: [
          ["今天有什么好菜？最近什么菜比较多人买？", "What's good today? What have people been buying lately?", "Hôm nay có rau gì ngon? Dạo này rau gì nhiều người mua?", true],
          ["这个季节什么菜最好吃？", "What veg is tastiest this season?", "Mùa này rau gì ngon nhất?"],
          ["大家最近都爱买什么？", "What's everyone into buying lately?", "Dạo này mọi người thích mua gì?"],
        ],
        wrong: [
          ["最近什么电影比较多人看？", "Which film are lots of people watching lately?", "Dạo này phim gì nhiều người xem?"],
          ["我只买不聊天。", "I buy, I don't chat.", "Tôi chỉ mua không nói chuyện."],
          ["好菜都在超市，你这儿没有吧。", "The good veg is all at the supermarket, not here.", "Rau ngon đều ở siêu thị, chỗ bạn làm gì có."],
        ],
        v: [
          { npc: ["今天看看什么？", "What are you looking at today?", "Hôm nay xem gì?"], ok: ["莲藕刚上市，大家都买来煲汤。", "Lotus root just came into season; everyone's buying it for soup.", "Củ sen vừa vào mùa, ai cũng mua về hầm canh."] },
          { npc: ["最近天气热，菜好卖。", "It's been hot; veg is selling well.", "Dạo này trời nóng, rau bán chạy."], ok: ["冬瓜卖得最多，清热嘛。", "Winter melon sells most; it's cooling.", "Bí đao bán chạy nhất, giải nhiệt mà."] },
          { npc: ["你来得正好。", "Good timing.", "Bạn đến đúng lúc."], ok: ["春笋今天刚到，很嫩。", "The bamboo shoots just arrived, very tender.", "Măng xuân hôm nay vừa về, non lắm."] },
        ],
      },
      {
        id: "e3",
        title: ["询问做法", "Ask how to cook it", "Hỏi cách nấu"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("lotus_root", "g11@ginger", "g12@garlic"),
        opts: [
          ["这个一般怎么做？", "How is this usually cooked?", "Cái này thường nấu thế nào?", true, ["一般 = usually. Vendors love to share a recipe.", "一般 = thường. Người bán rất thích chia sẻ cách nấu."]],
          ["莲藕可以炒吗，还是只能煲汤？", "Can lotus root be stir-fried, or only used in soup?", "Củ sen xào được không, hay chỉ hầm canh?"],
          ["我没做过这个，你教教我吧。", "I've never cooked this. Teach me?", "Tôi chưa nấu món này bao giờ, chỉ tôi với."],
        ],
        wrong: [
          ["这个一般怎么开车？", "How do you usually drive this?", "Cái này thường lái thế nào?"],
          ["做法不重要，我生吃。", "Method doesn't matter, I'll eat it raw.", "Cách nấu không quan trọng, tôi ăn sống."],
          ["你会做饭吗？我不信。", "Can you even cook? I don't believe it.", "Bạn biết nấu ăn à? Tôi không tin."],
        ],
        v: [
          { npc: ["莲藕没做过？", "Never cooked lotus root?", "Chưa nấu củ sen bao giờ à?"], ok: ["切片清炒，放点蒜，脆脆的；煲汤就切块。", "Slice and stir-fry with garlic, nice and crisp; for soup, cut chunks.", "Thái lát xào tỏi, giòn giòn; hầm canh thì cắt khúc."] },
          { npc: ["这个很好做的。", "This is easy to cook.", "Cái này dễ nấu lắm."], ok: ["加点姜，大火快炒，两分钟就好。", "Add some ginger, high heat, two minutes.", "Thêm chút gừng, lửa to xào nhanh, hai phút là xong."] },
          { npc: ["想学新菜啊？", "Learning a new dish?", "Muốn học món mới à?"], ok: ["简单！我跟你说……", "Simple! Let me tell you…", "Đơn giản! Để tôi nói…"] },
        ],
      },
      {
        id: "e4",
        title: ["选择适合的食材", "Choose for a light dish", "Chọn đồ cho món thanh đạm"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("choy_sum", "lettuce", "tomato"),
        mem: { 0: { spice: "mild" }, 1: { spice: "mild" } },
        opts: [
          ["我想做一道清淡一点的菜。", "I want to make something a bit lighter.", "Tôi muốn nấu một món thanh đạm hơn.", true, ["清淡 = light, not oily or spicy: the Cantonese ideal.", "清淡 = thanh đạm, không dầu không cay: lý tưởng của ẩm thực Quảng Đông."]],
          ["家里人不太能吃辣，有什么清淡的推荐？", "My family can't handle spice. Any light suggestions?", "Người nhà không ăn cay được, có món thanh đạm nào gợi ý không?"],
          ["有没有适合白灼的菜？", "Any veg good for blanching?", "Có rau nào hợp để chần không?"],
        ],
        replies: {
          0: ["清淡的话，白灼菜心最好，淋点蚝油就行。", "For something light, blanched choy sum is best, just add oyster sauce.", "Muốn thanh đạm thì cải ngồng luộc là nhất, rưới chút dầu hào."],
          1: ["不吃辣就做白灼菜心或者西红柿炒蛋，老人小孩都爱吃。", "No chilli? Blanched choy sum or tomato and egg; young and old love them.", "Không ăn cay thì cải ngồng luộc hoặc cà chua xào trứng, già trẻ đều thích."],
          2: ["白灼的话，菜心和生菜都行，焯一下就好。", "For blanching, choy sum or lettuce both work, just a quick dip.", "Luộc thì cải ngồng hay xà lách đều được, trụng qua là xong."],
        },
        wrong: [
          ["我想做一道最辣最油的清淡菜。", "I want the spiciest, oiliest light dish.", "Tôi muốn món thanh đạm cay nhất, nhiều dầu nhất."],
          ["清淡是什么动物？", "What animal is qingdan?", "Thanh đạm là con gì?"],
          ["菜都很重，我拿不动。", "The veg is all heavy, I can't carry it.", "Rau nặng quá, tôi không xách nổi."],
        ],
        v: [
          { npc: ["今天想吃什么口味？", "What flavour are you after today?", "Hôm nay muốn ăn vị gì?"], ok: ["白灼菜心最清淡，淋点蚝油就行。", "Blanched choy sum is the lightest; just drizzle a little oyster sauce.", "Cải ngồng chần thanh nhất, rưới chút dầu hào là được."] },
          { npc: ["广州人就爱吃清淡的。", "Guangzhou people love light food.", "Người Quảng Châu thích ăn thanh đạm."], ok: ["西红柿炒蛋也清淡，小孩爱吃。", "Tomato and egg is light too; kids love it.", "Cà chua xào trứng cũng thanh, trẻ con thích lắm."] },
          { npc: ["清淡的好，对身体好。", "Light is good, good for you.", "Thanh đạm tốt, tốt cho sức khoẻ."], ok: ["生菜也行，焯一下就好。", "Lettuce works too, just blanch it.", "Xà lách cũng được, chần qua là xong."] },
        ],
      },
      {
        id: "e5",
        title: ["讨论价格", "Talk about the price", "Bàn về giá"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("choy_sum", "lotus_root", "corn"),
        opts: [
          ["如果多买一点，价格能不能优惠一些？", "If I buy a bit more, could you do a better price?", "Nếu mua nhiều hơn chút, giá có bớt được không?", true, ["Tie the discount to buying more: that is how regulars bargain politely.", "Gắn việc bớt giá với mua nhiều hơn: cách khách quen mặc cả lịch sự."]],
          ["我常来，能便宜一点吗？", "I come here often. Could you make it a bit cheaper?", "Tôi hay đến, rẻ hơn chút được không?"],
          ["零头就不要了吧？", "Drop the odd change?", "Bỏ số lẻ nhé?"],
        ],
        wrong: [
          ["不便宜我就天天来骂你。", "If it's not cheaper I'll come and shout at you every day.", "Không rẻ thì ngày nào tôi cũng đến mắng bạn."],
          ["优惠一些？那我付双倍。", "A discount? Then I'll pay double.", "Bớt giá à? Vậy tôi trả gấp đôi."],
          ["价格是你的名字吗？", "Is the price your name?", "Giá là tên của bạn à?"],
        ],
        v: [
          { npc: ["一共二十八块五。", "Twenty-eight fifty altogether.", "Tổng hai mươi tám tệ rưỡi."], ok: ["老顾客嘛，算你二十八，葱送你。", "You're a regular. Call it twenty-eight, spring onions free.", "Khách quen mà, tính hai mươi tám, tặng hành."] },
          { npc: ["多买点吧，今天莲藕好。", "Buy a bit more, the lotus root's good today.", "Mua thêm đi, củ sen hôm nay ngon."], ok: ["行，多买一斤，便宜两块。", "Fine, one more jin and it's two kuai off.", "Được, mua thêm một cân, bớt hai tệ."] },
          { npc: ["零头？哈哈，好吧。", "The change? Ha, all right.", "Số lẻ à? Ha ha, được thôi."], ok: ["就算二十五，下次再来啊！", "Call it twenty-five. Come again!", "Tính hai mươi lăm thôi, lần sau lại đến nhé!"] },
        ],
      },
      {
        id: "e6",
        title: ["建立熟客关系", "Become a regular", "Trở thành khách quen"],
        bg: "gzm_veg",
        npc: VEG,
        mood: "happy_delighted",
        hot: G("choy_sum", "c1@eco_bag", "corn"),
        opts: [
          ["下次我再过来买。还是你比较懂这些食材。", "I'll come back next time. You really know your ingredients.", "Lần sau tôi lại đến mua. Vẫn là bạn hiểu rau củ nhất.", true, ["A compliment plus 下次再来 is the warmest way to close.", "Một lời khen cộng 下次再来 là cách chào tạm biệt ấm áp nhất."]],
          ["谢谢你！下次给我留点好菜。", "Thanks! Save me some good veg next time.", "Cảm ơn bạn! Lần sau để dành cho tôi ít rau ngon."],
          ["你说的做法我回去试试，下次告诉你。", "I'll try the recipe and tell you next time.", "Tôi về thử cách nấu bạn chỉ, lần sau kể bạn nghe."],
        ],
        wrong: [
          ["我以后不来了，再见。", "I won't come back, bye.", "Sau này tôi không đến nữa, tạm biệt."],
          ["你一点也不懂菜。", "You know nothing about vegetables.", "Bạn chẳng hiểu gì về rau cả."],
          ["下次我去超市买。", "Next time I'll go to the supermarket.", "Lần sau tôi đi siêu thị mua."],
        ],
        v: [
          { npc: ["拿好啊，慢走。", "Got everything? Take care.", "Cầm cẩn thận, đi chậm nhé."], ok: ["好嘞！下次来我给你留最新鲜的。", "Right you are! Next time I'll save you the freshest.", "Được! Lần sau đến tôi để dành cái tươi nhất cho."] },
          { npc: ["今天买得开心吗？", "Happy with your shopping?", "Hôm nay mua có vui không?"], ok: ["哈哈，你也越来越会买菜了。", "Ha, you're getting good at this.", "Ha ha, bạn đi chợ ngày càng giỏi rồi."] },
          { npc: ["下次什么时候来？", "When are you back?", "Khi nào lại đến?"], ok: ["随时来，街坊嘛！", "Come any time, we're neighbours!", "Đến lúc nào cũng được, hàng xóm mà!"] },
        ],
      },
    ],
  },
];
