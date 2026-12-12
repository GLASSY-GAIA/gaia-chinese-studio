import type { ArcSrc } from "@/data/story/author";
import { CLERK, H } from "../zones";

/** HSK 3 · 熟悉便利店生活 Becoming a regular: first surprises (broken microwave, wrong flavour, receipts). */
export const MYJ_HSK3: ArcSrc[] = [
  {
    id: "arc1",
    title: ["买一份简单的午餐", "Buying a Quick Lunch", "Mua một bữa trưa đơn giản"],
    summary: ["A busy weekday lunch break: find something filling, ask about the taste, get it heated, and adapt when the microwave breaks.", "Giờ nghỉ trưa ngày thường bận rộn: tìm món no bụng, hỏi vị, nhờ hâm nóng, và xoay xở khi lò vi sóng hỏng."],
    events: [
      {
        id: "e1",
        title: ["挑选午餐", "Pick a lunch", "Chọn bữa trưa"],
        bg: "myj_instant",
        npc: CLERK,
        rush: true,
        hot: H("bento", "rice_ball", "sandwich"),
        prop: { type: "store_explore", prompt: ["Lunch rush! Look at the instant food and the chilled meals before you ask.", "Giờ cao điểm trưa! Xem đồ ăn liền và cơm hộp ướp lạnh trước khi hỏi."], zone: "myj_instant", targets: ["bento", "rice_ball", "sandwich"] },
        opts: [
          ["有没有适合当午餐的东西？", "Is there anything that would do for lunch?", "Có món gì hợp làm bữa trưa không?", true, ["有没有…? is a softer, more natural 'do you have…?' than 有…吗.", "有没有…? là cách hỏi 'có… không?' tự nhiên và mềm hơn 有…吗."]],
          ["我只有十分钟，有什么快的午饭吗？", "I only have ten minutes. Anything quick for lunch?", "Tôi chỉ có mười phút, có món trưa nào nhanh không?"],
          ["我想买点吃的当午饭，你推荐什么？", "I want something to eat for lunch. What do you recommend?", "Tôi muốn mua gì đó ăn trưa, bạn gợi ý món gì?"],
        ],
        wrong: [
          ["我在找去火车站的路。", "I'm looking for the way to the train station.", "Tôi đang tìm đường ra ga tàu."],
          ["我想办一张银行卡。", "I'd like to open a bank card.", "Tôi muốn làm một thẻ ngân hàng."],
          ["这本书多少钱？", "How much is this book?", "Quyển sách này bao nhiêu tiền?"],
        ],
        v: [
          { npc: ["你又来啦！中午人多，你要点什么？", "You again! It's busy at lunchtime. What can I get you?", "Bạn lại đến rồi! Buổi trưa đông người, bạn cần gì?"], ok: ["便当和饭团都可以，便当比较饱。", "Bento or a rice ball both work; the bento is more filling.", "Cơm hộp hay cơm nắm đều được, cơm hộp no hơn."] },
          { npc: ["你好，要买午饭吗？", "Hi, buying lunch?", "Chào bạn, mua bữa trưa à?"], ok: ["那边有便当、三明治，还有饭团。", "There are bentos, sandwiches and rice balls over there.", "Đằng kia có cơm hộp, bánh sandwich, cả cơm nắm nữa."] },
          { npc: ["吃的东西都在这边。", "The food is all over here.", "Đồ ăn đều ở bên này."], ok: ["推荐这个便当，热一下就能吃。", "I'd recommend this bento. Heat it up and it's ready.", "Gợi ý cơm hộp này, hâm nóng là ăn được."] },
        ],
      },
      {
        id: "e2",
        title: ["问清楚口味", "Ask about the taste", "Hỏi rõ hương vị"],
        bg: "myj_instant",
        npc: CLERK,
        rush: true,
        hot: H("bento", "sandwich", "rice_ball"),
        opts: [
          ["这个吃起来怎么样？", "How does this one taste?", "Món này ăn thấy thế nào?", true, ["Verb + 起来 = 'when you (do it)': 吃起来, 看起来, 听起来.", "Động từ + 起来 = 'khi (làm)': 吃起来 (ăn thấy), 看起来 (trông có vẻ)."]],
          ["这个辣不辣？", "Is this one spicy?", "Món này có cay không?"],
          ["这个便当是什么口味的？", "What flavour is this bento?", "Cơm hộp này vị gì?"],
        ],
        wrong: [
          ["我昨天去爬山了。", "I went hiking yesterday.", "Hôm qua tôi đi leo núi."],
          ["这个手机能用吗？", "Does this phone work?", "Điện thoại này dùng được không?"],
          ["我要两张地铁票。", "Two subway tickets, please.", "Cho tôi hai vé tàu điện ngầm."],
        ],
        v: [
          { npc: ["这个是黑椒鸡肉饭，卖得不错。", "This is black-pepper chicken rice. It sells well.", "Đây là cơm gà tiêu đen, bán khá chạy."], ok: ["有一点黑椒味，不太辣，很下饭。", "A bit of black pepper, not very spicy, great with rice.", "Có chút vị tiêu đen, không cay lắm, rất đưa cơm."] },
          { npc: ["这款便当是新出的。", "This bento is new.", "Loại cơm hộp này mới ra."], ok: ["是咖喱鸡的，微辣，很多上班族喜欢。", "It's curry chicken, mildly spicy. Lots of office workers like it.", "Là gà cà ri, hơi cay, nhiều dân văn phòng thích."] },
          { npc: ["饭团和便当，你想要哪种？", "Rice ball or bento, which do you want?", "Cơm nắm hay cơm hộp, bạn muốn loại nào?"], ok: ["便当是鸡肉饭，不辣；饭团是金枪鱼的。", "The bento is chicken rice, not spicy; the rice ball is tuna.", "Cơm hộp là cơm gà, không cay; cơm nắm là cá ngừ."] },
        ],
      },
      {
        id: "e3",
        title: ["食品需要加热", "Heat it up", "Cần hâm nóng"],
        bg: "myj_instant",
        npc: CLERK,
        rush: true,
        hot: H("microwave", "bento", "hotwater"),
        services: { food_heating: "available" },
        opts: [
          ["可以帮我加热一下吗？", "Could you heat this up for me?", "Bạn hâm nóng giúp tôi một chút được không?", true, ["Verb + 一下 makes a request lighter: 加热一下, 看一下.", "Động từ + 一下 làm lời nhờ nhẹ nhàng hơn: 加热一下, 看一下."]],
          ["这个需要热一下吗？", "Does this need heating?", "Món này có cần hâm không?"],
          ["麻烦你帮我热一下，谢谢。", "Would you mind heating it for me? Thanks.", "Phiền bạn hâm giúp tôi, cảm ơn."],
        ],
        wrong: [
          ["我想把它寄到上海。", "I'd like to post it to Shanghai.", "Tôi muốn gửi nó đi Thượng Hải."],
          ["能帮我修一下电脑吗？", "Can you fix my computer?", "Sửa giúp tôi cái máy tính được không?"],
          ["我今天不上班。", "I'm not working today.", "Hôm nay tôi không đi làm."],
        ],
        v: [
          { npc: ["便当是冷的，要不要热一下？", "The bento's cold. Want it heated?", "Cơm hộp lạnh đấy, có muốn hâm không?"], ok: ["好，热一分半钟就可以了。", "OK, a minute and a half will do it.", "Được, hâm một phút rưỡi là xong."] },
          { npc: ["这个直接吃会有点凉。", "It'll be a bit cold if you eat it straight away.", "Ăn luôn thì hơi lạnh đấy."], ok: ["没问题，我帮你放进微波炉。", "No problem, I'll pop it in the microwave.", "Không sao, để tôi cho vào lò vi sóng."] },
          { npc: ["你现在就吃吗？", "Are you eating it now?", "Bạn ăn ngay bây giờ à?"], ok: ["那我帮你热，稍等一下。", "Then I'll heat it for you, just a moment.", "Vậy tôi hâm cho bạn, đợi chút nhé."] },
        ],
      },
      {
        id: "e4",
        title: ["加热出了问题", "The microwave breaks", "Hâm nóng gặp sự cố"],
        bg: "myj_instant",
        npc: CLERK,
        rush: true,
        mood: "surprised",
        hot: H("microwave", "rice_ball", "sandwich"),
        services: { food_heating: "not_available" },
        opts: [
          ["微波炉现在能用吗？", "Does the microwave work right now?", "Lò vi sóng bây giờ dùng được không?", true],
          ["那我换一个吧。", "Then I'll swap it for something else.", "Vậy tôi đổi món khác vậy.", false, ["吧 at the end makes a decision sound easy-going, not demanding.", "吧 ở cuối câu làm quyết định nghe thoải mái, không gay gắt."]],
          ["没关系，那我换一个不用热的。", "No worries, I'll switch to one that doesn't need heating.", "Không sao, vậy tôi đổi món không cần hâm."],
        ],
        wrong: [
          ["好的，我要两个微波炉。", "OK, I'll take two microwaves.", "Được, tôi lấy hai cái lò vi sóng."],
          ["请你帮我开一下门。", "Please open the door for me.", "Bạn mở cửa giúp tôi nhé."],
          ["我喜欢热天。", "I like hot weather.", "Tôi thích trời nóng."],
        ],
        v: [
          { npc: ["哎呀，微波炉好像出了点问题……", "Oh no, the microwave seems to have a problem…", "Ôi, lò vi sóng hình như có vấn đề…"], ok: ["现在用不了。饭团和三明治不用热，你看看。", "It's out for now. Rice balls and sandwiches don't need heating, have a look.", "Bây giờ không dùng được. Cơm nắm và sandwich không cần hâm, bạn xem thử."] },
          { npc: ["不好意思，微波炉刚才响了一下就停了。", "Sorry, the microwave just beeped and stopped.", "Xin lỗi, lò vi sóng vừa kêu một tiếng rồi tắt luôn."], ok: ["暂时不能用。换个三明治吧，不用加热。", "It's out of action for now. How about a sandwich? No heating needed.", "Tạm thời không dùng được. Đổi sang sandwich nhé, không cần hâm."] },
          { npc: ["糟糕，微波炉没反应了。", "Ugh, the microwave isn't responding.", "Chết rồi, lò vi sóng không phản ứng gì cả."], ok: ["今天可能修不好，饭团不用热，也很方便。", "It might not get fixed today. A rice ball needs no heating and is easy.", "Hôm nay chắc không sửa kịp, cơm nắm không cần hâm, cũng tiện lắm."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["买错东西了", "I Bought the Wrong Product", "Tôi mua nhầm rồi"],
    summary: ["You grabbed the spicy noodles by mistake. Explain, show the unopened cup and receipt, and follow the exchange policy.", "Bạn lấy nhầm mì cay. Giải thích, đưa hộp mì chưa mở và hoá đơn, rồi làm theo quy định đổi hàng."],
    events: [
      {
        id: "e1",
        title: ["发现买错了", "Notice the mistake", "Phát hiện mua nhầm"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@noodles_spicy", "receipt", "pos"),
        opts: [
          ["不好意思，我买错了。", "Sorry, I bought the wrong thing.", "Xin lỗi, tôi mua nhầm rồi.", true, ["Verb + 错 = do something wrongly: 买错, 拿错, 听错.", "Động từ + 错 = làm nhầm: 买错 (mua nhầm), 拿错 (lấy nhầm), 听错 (nghe nhầm)."]],
          ["对不起，我拿错口味了。", "Sorry, I took the wrong flavour.", "Xin lỗi, tôi lấy nhầm vị."],
          ["你好，我刚才买错东西了。", "Hi, I just bought the wrong item.", "Chào bạn, lúc nãy tôi mua nhầm đồ."],
        ],
        wrong: [
          ["我买对了，谢谢！", "I bought the right one, thanks!", "Tôi mua đúng rồi, cảm ơn!"],
          ["我想买一张地图。", "I'd like to buy a map.", "Tôi muốn mua một tấm bản đồ."],
          ["我已经吃饱了。", "I'm already full.", "Tôi ăn no rồi."],
        ],
        v: [
          { npc: ["你好，又回来了？还需要什么吗？", "Hi, back again? Need something else?", "Chào bạn, quay lại à? Cần gì thêm không?"], ok: ["买错了？没关系，你说说看。", "Wrong item? No problem, tell me about it.", "Mua nhầm à? Không sao, bạn kể xem."] },
          { npc: ["怎么了？有什么问题吗？", "What's up? Is there a problem?", "Sao vậy? Có vấn đề gì à?"], ok: ["别着急，慢慢说。", "Don't worry, take your time.", "Đừng vội, cứ từ từ nói."] },
          { npc: ["欢迎光临！咦，你刚才来过吧？", "Welcome! Oh, you were just here, weren't you?", "Chào mừng! Ơ, lúc nãy bạn vừa đến phải không?"], ok: ["哦，买错了啊，我看看。", "Oh, the wrong one? Let me see.", "À, mua nhầm à, để tôi xem."] },
        ],
      },
      {
        id: "e2",
        title: ["说明情况", "Explain what happened", "Giải thích tình huống"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@noodles_spicy", "receipt", "scanner"),
        opts: [
          ["我本来想买红烧的。", "I originally meant to buy the braised one.", "Lúc đầu tôi định mua loại bò hầm.", true, ["本来 = originally / meant to: it explains a plan that went wrong.", "本来 = lúc đầu/vốn định: giải thích dự định bị lệch."]],
          ["这个还没有打开，我有小票。", "It hasn't been opened, and I have the receipt.", "Cái này chưa mở, tôi có hoá đơn."],
          ["我想要不辣的，可是拿了辣的。", "I wanted a non-spicy one but grabbed the spicy one.", "Tôi muốn loại không cay nhưng lại lấy loại cay."],
        ],
        replies: {
          0: ["明白了，你要的是红烧牛肉面。", "Got it, you wanted the braised-beef noodles.", "Hiểu rồi, bạn muốn mì bò hầm."],
          1: ["好，没打开，有小票，那就好办。", "OK, unopened, with a receipt. That makes it easy.", "Được, chưa mở, có hoá đơn, vậy dễ rồi."],
          2: ["哦，拿成香辣的了。红烧的不辣，可以换。", "Oh, you grabbed the spicy one. The braised one isn't spicy, you can swap.", "À, lấy nhầm vị cay rồi. Vị bò hầm không cay, đổi được."],
        },
        wrong: [
          ["我已经吃了一半。", "I've already eaten half.", "Tôi ăn mất một nửa rồi."],
          ["我没有买东西。", "I didn't buy anything.", "Tôi không mua gì cả."],
          ["我想买一个更贵的手机。", "I want to buy a pricier phone.", "Tôi muốn mua cái điện thoại đắt hơn."],
        ],
        v: [
          { npc: ["你买的是哪个？", "Which one did you buy?", "Bạn mua cái nào?"], ok: ["明白了，你要的是红烧牛肉面。", "Got it, you wanted the braised-beef noodles.", "Hiểu rồi, bạn muốn mì bò hầm."] },
          { npc: ["是口味不对吗？", "Is it the wrong flavour?", "Là sai vị à?"], ok: ["好，没打开，有小票，那就好办。", "OK, unopened, with a receipt. That makes it easy.", "Được, chưa mở, có hoá đơn, vậy dễ rồi."] },
          { npc: ["能给我看看吗？", "Can I take a look?", "Cho tôi xem được không?"], ok: ["嗯，包装是好的，小票也有。", "Mm, the packaging is fine, and you have the receipt.", "Ừm, bao bì còn nguyên, hoá đơn cũng có."] },
        ],
      },
      {
        id: "e3",
        title: ["询问能不能换", "Ask to exchange it", "Hỏi có đổi được không"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@noodles", "receipt", "pos"),
        opts: [
          ["可以换一下吗？", "Could I exchange it?", "Có thể đổi được không?", true],
          ["我能换成红烧牛肉面吗？", "Can I swap it for the braised-beef noodles?", "Tôi đổi sang mì bò hầm được không?", false, ["换成 + new thing = swap it for …", "换成 + món mới = đổi thành …"]],
          ["请问，这个能不能换？", "Excuse me, can this be exchanged?", "Xin hỏi, cái này đổi được không?"],
        ],
        wrong: [
          ["我能多拿一桶免费的吗？", "Can I take an extra cup for free?", "Tôi lấy thêm một hộp miễn phí được không?"],
          ["我能用一下你的手机吗？", "Can I use your phone?", "Tôi mượn điện thoại của bạn được không?"],
          ["可以帮我叫出租车吗？", "Can you call me a taxi?", "Gọi giúp tôi một chiếc taxi được không?"],
        ],
        v: [
          { npc: ["那你想怎么办呢？", "So what would you like to do?", "Vậy bạn muốn xử lý thế nào?"], ok: ["可以换，价格一样，不用补钱。", "You can exchange it. Same price, nothing to top up.", "Đổi được, cùng giá, không cần bù tiền."] },
          { npc: ["没打开的一般可以处理。", "Unopened items can usually be sorted out.", "Hàng chưa mở thường xử lý được."], ok: ["行，我帮你换一桶。", "Sure, I'll swap it for you.", "Được, tôi đổi cho bạn một hộp."] },
          { npc: ["你现在需要我帮你做什么？", "What would you like me to do for you?", "Giờ bạn cần tôi giúp gì?"], ok: ["没问题，换成红烧的。", "No problem, swapping it for the braised one.", "Không vấn đề, đổi sang loại bò hầm."] },
        ],
      },
      {
        id: "e4",
        title: ["处理换货", "Complete the exchange", "Xử lý đổi hàng"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("pos", "receipt", "goods@noodles"),
        opts: [
          ["应该怎么办？", "What should I do?", "Tôi nên làm thế nào?", true],
          ["需要我做什么？", "What do you need from me?", "Tôi cần làm gì?"],
          ["好的，那我在这儿等一下。", "OK, I'll wait here a moment.", "Được, vậy tôi đợi ở đây một chút."],
        ],
        wrong: [
          ["那小票我不要了，扔了吧。", "I don't need the receipt, just bin it.", "Hoá đơn tôi không cần nữa, vứt đi."],
          ["我要退两百块。", "I want a two-hundred-yuan refund.", "Tôi muốn được hoàn hai trăm tệ."],
          ["我先去吃饭，明年再说。", "I'll go eat first, let's sort it out next year.", "Tôi đi ăn trước, sang năm tính."],
        ],
        v: [
          { npc: ["换货要在系统里登记一下。", "An exchange has to be logged in the system.", "Đổi hàng phải ghi vào hệ thống."], ok: ["你把小票给我，我扫一下就好了。", "Give me the receipt and I'll just scan it.", "Bạn đưa tôi hoá đơn, tôi quét một cái là xong."] },
          { npc: ["按店里的规定，换货要看小票。", "Store rules say exchanges need the receipt.", "Theo quy định cửa hàng, đổi hàng phải xem hoá đơn."], ok: ["好了，换好了，这是新的小票。", "There, all exchanged. Here's the new receipt.", "Xong rồi, đổi xong, đây là hoá đơn mới."] },
          { npc: ["我得先问一下店长。", "I need to check with the manager first.", "Tôi phải hỏi cửa hàng trưởng trước."], ok: ["店长说可以，我现在给你换。", "The manager says it's fine. I'll swap it now.", "Cửa hàng trưởng nói được, giờ tôi đổi cho bạn."] },
        ],
      },
    ],
  },
];
