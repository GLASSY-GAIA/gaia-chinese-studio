import type { ArcSrc } from "@/data/story/author";
import { CLERK, H } from "../zones";

/** HSK 4 · 处理日常购物问题 Understanding real store situations: promo conditions and faulty goods. */
export const MYJ_HSK4: ArcSrc[] = [
  {
    id: "arc1",
    title: ["优惠活动没那么简单", "Understanding Promotion Conditions", "Khuyến mãi không đơn giản"],
    summary: ["Read the fine print: how the 满减 is calculated, what qualifies, bundles vs single items, coupon limits, then buy smart.", "Đọc kỹ điều kiện: 满减 tính thế nào, món nào được áp dụng, combo hay mua lẻ, giới hạn phiếu giảm giá, rồi mua cho khéo."],
    events: [
      {
        id: "e1",
        title: ["研究优惠活动", "Study the promotion", "Tìm hiểu khuyến mãi"],
        bg: "myj_promo",
        npc: CLERK,
        hot: H("promo_poster", "promo_rules", "coupon_qr"),
        prop: { type: "store_explore", prompt: ["Read the promotion display: the poster, the rules and the coupon QR code.", "Đọc khu khuyến mãi: áp phích, thể lệ và mã QR phiếu giảm giá."], zone: "myj_promo", targets: ["promo_rules", "promo_poster"] },
        opts: [
          ["这个优惠具体是怎么计算的？", "How exactly is this discount calculated?", "Ưu đãi này cụ thể được tính thế nào?", true, ["具体 (specifically) asks for the details, not just the headline.", "具体 (cụ thể) để hỏi chi tiết, không chỉ tiêu đề."]],
          ["满三十减五是怎么算的？", "How does 'spend 30, save 5' work?", "Mua đủ ba mươi giảm năm tính thế nào?", false, ["满 X 减 Y = spend at least X, get Y off the total.", "满 X 减 Y = mua từ X trở lên, giảm Y trên tổng."]],
          ["能给我解释一下这个活动吗？", "Could you explain this promotion to me?", "Bạn giải thích giúp tôi chương trình này được không?"],
        ],
        wrong: [
          ["这个优惠我不想知道。", "I don't want to know about this deal.", "Tôi không muốn biết ưu đãi này."],
          ["我想租一套房子。", "I'd like to rent a flat.", "Tôi muốn thuê một căn nhà."],
          ["你们的空调遥控器在哪儿？", "Where's your air-con remote?", "Điều khiển điều hoà của các bạn ở đâu?"],
        ],
        v: [
          { npc: ["你常来，跟你说一声：这周店里有满减活动。", "You're in here a lot, so a heads-up: there's a spend-and-save promotion this week.", "Bạn hay ghé, báo bạn một tiếng: tuần này cửa hàng có chương trình mua đủ giảm tiền."], ok: ["买够三十块，结账的时候直接减五块。", "Spend thirty and five comes off at checkout.", "Mua đủ ba mươi tệ, lúc thanh toán trừ thẳng năm tệ."] },
          { npc: ["这个活动不少人都问。", "Quite a few people ask about this one.", "Chương trình này khá nhiều người hỏi."], ok: ["就是总价满三十，减五块，在收银台自动算。", "If the total reaches thirty, five is taken off automatically at the till.", "Tức là tổng đủ ba mươi thì giảm năm tệ, quầy thu ngân tự tính."] },
          { npc: ["您对我们的活动感兴趣吗？", "Interested in our promotion?", "Anh/chị quan tâm đến chương trình của chúng tôi à?"], ok: ["满三十减五，部分商品还能再打折。", "Thirty minus five, and some items get an extra discount.", "Đủ ba mươi giảm năm, một số món còn được giảm thêm."] },
        ],
      },
      {
        id: "e2",
        title: ["了解使用条件", "Check the conditions", "Tìm hiểu điều kiện áp dụng"],
        bg: "myj_promo",
        npc: CLERK,
        hot: H("promo_rules", "promo_juice", "promo_tea"),
        opts: [
          ["是所有商品都参加活动吗？", "Do all products count for the promotion?", "Tất cả sản phẩm đều được áp dụng à?", true],
          ["哪些东西不参加？", "Which things are excluded?", "Những món nào không được áp dụng?"],
          ["饮料和零食都可以算进去吗？", "Do drinks and snacks both count?", "Đồ uống và đồ ăn vặt đều được tính vào à?"],
        ],
        wrong: [
          ["我能把这个活动带回家吗？", "Can I take this promotion home?", "Tôi mang chương trình này về nhà được không?"],
          ["我要寄一个包裹到北京。", "I want to send a parcel to Beijing.", "Tôi muốn gửi một bưu kiện đi Bắc Kinh."],
          ["条件我不管，反正我要优惠。", "I don't care about conditions, I just want the deal.", "Điều kiện tôi không quan tâm, dù sao tôi cũng muốn ưu đãi."],
        ],
        v: [
          { npc: ["不过这个活动有些条件。", "This promotion does have a few conditions, though.", "Nhưng chương trình này có vài điều kiện."], ok: ["烟酒和充值卡不参加，饮料、零食都可以。", "Tobacco, alcohol and top-up cards are excluded; drinks and snacks count.", "Thuốc lá, rượu và thẻ nạp không áp dụng, đồ uống và đồ ăn vặt thì được."] },
          { npc: ["有些商品是不算在里面的。", "Some products don't count.", "Có một số sản phẩm không được tính."], ok: ["带黄色标签的才参加，你看一下价签。", "Only items with a yellow tag qualify. Check the price label.", "Chỉ món có nhãn vàng mới được áp dụng, bạn xem thẻ giá nhé."] },
          { npc: ["活动规则写在海报下面。", "The rules are written under the poster.", "Thể lệ viết ở dưới áp phích."], ok: ["基本都参加，就是特价商品不能再满减。", "Almost everything counts, but special-price items can't get the spend-and-save too.", "Hầu hết đều áp dụng, chỉ hàng giá đặc biệt thì không được giảm thêm."] },
        ],
      },
      {
        id: "e3",
        title: ["比较购买方案", "Compare ways to buy", "So sánh cách mua"],
        bg: "myj_promo",
        npc: CLERK,
        hot: H("combo", "promo_juice", "promo_tea"),
        opts: [
          ["如果分开付款，还能享受优惠吗？", "If we pay separately, do we still get the discount?", "Nếu trả tiền riêng thì còn được ưu đãi không?", true, ["享受优惠 (enjoy a discount) is the standard phrase on Chinese promo signs.", "享受优惠 (được hưởng ưu đãi) là cụm từ quen thuộc trên biển khuyến mãi."]],
          ["买套餐和单买，哪个更划算？", "Is the bundle or buying separately better value?", "Mua combo hay mua lẻ, cái nào lợi hơn?", false, ["划算 = good value for money, a very common shopping word.", "划算 = đáng tiền, từ rất hay dùng khi mua sắm."]],
          ["我买两瓶果汁的话，一共多少钱？", "If I buy two juices, how much is it in total?", "Nếu tôi mua hai chai nước ép thì tổng bao nhiêu?"],
        ],
        wrong: [
          ["我能不能不付钱？", "Can I not pay?", "Tôi không trả tiền được không?"],
          ["请帮我把这些都扔了。", "Please throw all of these away for me.", "Vứt hết mấy thứ này giúp tôi."],
          ["你们这里卖电视吗？", "Do you sell TVs here?", "Ở đây có bán tivi không?"],
        ],
        v: [
          { npc: ["你跟朋友一起买的吗？", "Are you buying together with a friend?", "Bạn mua chung với bạn bè à?"], ok: ["分开付的话，每个人都要满三十才能减。", "If you pay separately, each of you has to reach thirty to get the discount.", "Trả riêng thì mỗi người đều phải đủ ba mươi mới được giảm."] },
          { npc: ["其实套餐也挺划算的。", "Actually the bundle is pretty good value too.", "Thật ra combo cũng khá lợi."], ok: ["套餐八块，单买要九块五，便宜一块五。", "The bundle is eight; separately it's nine fifty, so you save one fifty.", "Combo tám tệ, mua lẻ chín tệ rưỡi, rẻ hơn một tệ rưỡi."] },
          { npc: ["你打算怎么买？", "How are you planning to buy?", "Bạn định mua thế nào?"], ok: ["一起付最划算，总价容易满三十。", "Paying together is best; the total reaches thirty easily.", "Trả chung là lợi nhất, tổng dễ đủ ba mươi."] },
        ],
      },
      {
        id: "e4",
        title: ["发现优惠券限制", "Find the coupon limits", "Phát hiện giới hạn phiếu giảm giá"],
        bg: "myj_promo",
        npc: CLERK,
        hot: H("coupon_qr", "promo_expiry", "promo_rules"),
        opts: [
          ["满多少才能使用？", "How much do I have to spend before I can use it?", "Mua đủ bao nhiêu mới dùng được?", true, ["…才能… = only then can…: 满二十才能用.", "…才能… = phải… mới được: 满二十才能用 (đủ hai mươi mới dùng được)."]],
          ["这个优惠券什么时候过期？", "When does this coupon expire?", "Phiếu giảm giá này khi nào hết hạn?"],
          ["可以和其他优惠一起使用吗？", "Can it be used together with other deals?", "Có dùng chung với ưu đãi khác được không?"],
        ],
        wrong: [
          ["这个优惠券是你画的吗？", "Did you draw this coupon?", "Phiếu giảm giá này bạn vẽ à?"],
          ["我的生日是十月。", "My birthday is in October.", "Sinh nhật tôi vào tháng Mười."],
          ["我想把车停在门口。", "I want to park my car at the door.", "Tôi muốn đỗ xe trước cửa."],
        ],
        v: [
          { npc: ["扫这个码可以领一张优惠券。", "Scan this code to get a coupon.", "Quét mã này là nhận được một phiếu giảm giá."], ok: ["满二十能用，这个月底过期，不能和满减一起用。", "Usable from twenty, expires at the end of the month, not with the spend-and-save.", "Đủ hai mươi là dùng được, cuối tháng hết hạn, không dùng chung với mua đủ giảm tiền."] },
          { npc: ["优惠券是新顾客才有的。", "The coupon is only for new customers.", "Phiếu giảm giá chỉ dành cho khách mới."], ok: ["满二十减三，月底之前有效。", "Three off when you spend twenty, valid until the end of the month.", "Đủ hai mươi giảm ba, có hiệu lực đến cuối tháng."] },
          { npc: ["领了券，结账的时候给我看就行。", "Once you've claimed it, just show me at checkout.", "Nhận phiếu rồi, lúc thanh toán đưa tôi xem là được."], ok: ["注意，券和其他活动不能一起用。", "Note: the coupon can't be combined with other promotions.", "Lưu ý, phiếu không dùng chung với chương trình khác."] },
        ],
      },
      {
        id: "e5",
        title: ["决定怎么买", "Decide how to buy", "Quyết định cách mua"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@combo", "pos", "receipt"),
        opts: [
          ["那我先用满减，优惠券下次再用。", "I'll use the spend-and-save now and keep the coupon for next time.", "Vậy tôi dùng mua đủ giảm trước, phiếu giảm giá để lần sau.", true],
          ["我就买这个套餐，再加一瓶水。", "I'll get this bundle plus a bottle of water.", "Tôi mua combo này, thêm một chai nước."],
          ["算了，我只买需要的东西，不为了优惠多买。", "Never mind, I'll only buy what I need, not extra just for a deal.", "Thôi, tôi chỉ mua thứ cần, không mua thêm chỉ vì khuyến mãi.", false, ["算了 (never mind) closes an option calmly.", "算了 (thôi vậy) khép lại một lựa chọn một cách bình thản."]],
        ],
        wrong: [
          ["优惠我都不懂，你随便收吧。", "I don't understand any of the deals, charge whatever.", "Ưu đãi tôi chẳng hiểu gì, bạn thu bao nhiêu cũng được."],
          ["我能先拿走，明天再付钱吗？", "Can I take it now and pay tomorrow?", "Tôi lấy trước, mai trả tiền được không?"],
          ["我要用这张券三次。", "I want to use this coupon three times.", "Tôi muốn dùng phiếu này ba lần."],
        ],
        v: [
          { npc: ["想好怎么买了吗？", "Decided how you'll buy?", "Nghĩ xong cách mua chưa?"], ok: ["这样买挺聪明的，我帮你结账。", "That's a smart way to buy. Let me ring it up.", "Mua vậy khá thông minh, để tôi tính tiền."] },
          { npc: ["需要我帮你算一下吗？", "Want me to work it out for you?", "Cần tôi tính giúp không?"], ok: ["没问题，我按这个方法给你结。", "No problem, I'll check you out that way.", "Không vấn đề, tôi tính theo cách này cho bạn."] },
          { npc: ["要现在结账吗？", "Ready to pay now?", "Thanh toán bây giờ à?"], ok: ["好，这样能省几块钱。", "Great, that saves you a few kuai.", "Được, như vậy tiết kiệm được mấy tệ."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["商品有问题", "Dealing with a Product Problem", "Sản phẩm có vấn đề"],
    summary: ["The milk you just bought is past its date and the biscuit box is torn. Explain clearly, ask for a fix and confirm calmly.", "Hộp sữa vừa mua đã quá hạn và hộp bánh bị rách. Giải thích rõ ràng, nhờ xử lý và xác nhận một cách bình tĩnh."],
    events: [
      {
        id: "e1",
        title: ["发现商品异常", "Notice something wrong", "Phát hiện hàng có vấn đề"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@milk", "receipt", "bag"),
        opts: [
          ["我刚刚买的这个商品好像有问题。", "The item I just bought seems to have a problem.", "Món tôi vừa mua hình như có vấn đề.", true, ["好像 (seems) softens a complaint before you know who's at fault.", "好像 (hình như) làm lời phàn nàn nhẹ nhàng khi chưa rõ lỗi ở ai."]],
          ["不好意思，这瓶牛奶好像不太对。", "Sorry, this milk doesn't seem quite right.", "Xin lỗi, hộp sữa này hình như không ổn lắm."],
          ["你好，能帮我看一下这个吗？", "Hi, could you take a look at this for me?", "Chào bạn, xem giúp tôi cái này được không?"],
        ],
        wrong: [
          ["这个太好喝了，再来十瓶！", "This is delicious, ten more!", "Cái này ngon quá, cho thêm mười chai!"],
          ["我想问一下附近有没有银行。", "Is there a bank nearby?", "Cho hỏi gần đây có ngân hàng không?"],
          ["我把钥匙忘在家里了。", "I left my keys at home.", "Tôi để quên chìa khoá ở nhà."],
        ],
        v: [
          { npc: ["您好，有什么可以帮您的？", "Hello, how can I help you?", "Chào anh/chị, tôi có thể giúp gì?"], ok: ["什么问题？您给我看看。", "What's the problem? Let me see.", "Vấn đề gì vậy? Anh/chị cho tôi xem."] },
          { npc: ["怎么了？买的东西有什么不对吗？", "What's wrong? Something off with what you bought?", "Sao vậy? Đồ mua có gì không ổn à?"], ok: ["别急，我看一下。", "Don't worry, let me take a look.", "Đừng lo, để tôi xem."] },
          { npc: ["您刚才是在我们这儿买的吧？", "You bought it here just now, right?", "Lúc nãy anh/chị mua ở đây phải không?"], ok: ["对，我记得。哪里有问题？", "Yes, I remember. What's wrong with it?", "Đúng rồi, tôi nhớ. Có vấn đề ở đâu?"] },
        ],
      },
      {
        id: "e2",
        title: ["向店员说明", "Explain to the assistant", "Giải thích với nhân viên"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@milk", "receipt", "pos"),
        opts: [
          ["包装已经破了。", "The packaging is already torn.", "Bao bì đã bị rách rồi.", true],
          ["我发现它已经过期了。", "I found it's already past its date.", "Tôi phát hiện nó đã hết hạn.", false, ["过期 = expired. Look for 生产日期 (made on) and 保质期 (shelf life).", "过期 = hết hạn. Xem 生产日期 (ngày sản xuất) và 保质期 (hạn dùng)."]],
          ["您看，生产日期是上个月的，已经过了保质期。", "Look, it was made last month, it's past its shelf life.", "Anh/chị xem, ngày sản xuất là tháng trước, đã quá hạn dùng."],
        ],
        replies: {
          0: ["哎呀，盒子真的破了，真不好意思。", "Oh dear, the box really is torn. I'm so sorry.", "Ôi, hộp bị rách thật, thật ngại quá."],
          1: ["我看看日期……真的过期了，抱歉。", "Let me check the date… it really is expired. Sorry.", "Để tôi xem ngày… đúng là hết hạn thật, xin lỗi."],
          2: ["对，上个月的，过了保质期，是我们没检查好。", "Right, last month's, past its shelf life. We didn't check properly.", "Đúng, của tháng trước, quá hạn rồi, là chúng tôi kiểm tra chưa kỹ."],
        },
        wrong: [
          ["其实我就是不想要了。", "Actually I just don't want it any more.", "Thật ra tôi chỉ không muốn nữa thôi."],
          ["包装的颜色我不喜欢。", "I don't like the colour of the packaging.", "Tôi không thích màu bao bì."],
          ["我还没付钱呢。", "I haven't paid yet.", "Tôi còn chưa trả tiền mà."],
        ],
        v: [
          { npc: ["具体是什么问题呢？", "What exactly is the problem?", "Cụ thể là vấn đề gì?"], ok: ["确实，不好意思，是我们没检查好。", "You're right. Sorry, we didn't check it properly.", "Đúng thật, xin lỗi, là chúng tôi kiểm tra chưa kỹ."] },
          { npc: ["您能说一下情况吗？", "Could you tell me what happened?", "Anh/chị nói rõ tình hình được không?"], ok: ["我看看日期……真的过期了，抱歉。", "Let me check the date… it really is expired. Sorry.", "Để tôi xem ngày… đúng là hết hạn thật, xin lỗi."] },
          { npc: ["哪里不对？", "What's not right?", "Chỗ nào không ổn?"], ok: ["哎呀，盒子是破了，真不好意思。", "Oh dear, the box is torn. I'm so sorry.", "Ôi, hộp bị rách thật, thật ngại quá."] },
        ],
      },
      {
        id: "e3",
        title: ["询问处理办法", "Ask how to fix it", "Hỏi cách xử lý"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@milk", "receipt", "wechat_pay"),
        opts: [
          ["可以帮我处理一下吗？", "Could you sort this out for me?", "Bạn xử lý giúp tôi được không?", true],
          ["能不能换一个新的？", "Could I get a new one instead?", "Đổi cho tôi cái mới được không?"],
          ["如果没有新的，可以退款吗？", "If there isn't a new one, can I get a refund?", "Nếu không có cái mới thì hoàn tiền được không?"],
        ],
        wrong: [
          ["那你们要赔我一千块。", "Then you owe me a thousand yuan.", "Vậy các bạn phải đền tôi một nghìn tệ."],
          ["我能去仓库自己找吗？", "Can I go into the stockroom and look myself?", "Tôi tự vào kho tìm được không?"],
          ["你们老板是谁？我要投诉你。", "Who's your boss? I'm reporting you.", "Ông chủ các bạn là ai? Tôi muốn khiếu nại bạn."],
        ],
        v: [
          { npc: ["真的很抱歉。", "I'm really sorry.", "Thật sự rất xin lỗi."], ok: ["当然可以，我们马上处理。", "Of course, we'll handle it right away.", "Tất nhiên rồi, chúng tôi xử lý ngay."] },
          { npc: ["您想怎么解决？", "How would you like it resolved?", "Anh/chị muốn giải quyết thế nào?"], ok: ["可以换新的，也可以退款，您选。", "You can have a new one or a refund, your choice.", "Có thể đổi mới hoặc hoàn tiền, anh/chị chọn."] },
          { npc: ["这是我们的责任。", "This is our responsibility.", "Đây là trách nhiệm của chúng tôi."], ok: ["我给您拿一瓶新的，日期是这周的。", "I'll get you a fresh one, dated this week.", "Tôi lấy cho anh/chị hộp mới, sản xuất tuần này."] },
        ],
      },
      {
        id: "e4",
        title: ["店员提出解决方案", "Hear the solution", "Nghe phương án xử lý"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("receipt", "pos", "wechat_pay"),
        opts: [
          ["退款需要什么手续？", "What's the procedure for a refund?", "Hoàn tiền cần thủ tục gì?", true, ["手续 = formalities / paperwork, used for any official process.", "手续 = thủ tục, dùng cho mọi quy trình chính thức."]],
          ["换新的就可以，需要我签字吗？", "A new one is fine. Do I need to sign anything?", "Đổi cái mới là được, tôi có cần ký không?"],
          ["钱是退回原来的付款方式，对吗？", "The money goes back to the original payment method, right?", "Tiền được hoàn về phương thức thanh toán ban đầu, đúng không?"],
        ],
        replies: { 1: ["不用签字，我现在给您拿一瓶新的。", "No signature needed. I'll get you a fresh one now.", "Không cần ký, tôi lấy cho anh/chị hộp mới ngay."] },
        wrong: [
          ["我可以换成一条烟吗？", "Can I swap it for a carton of cigarettes?", "Tôi đổi sang một cây thuốc lá được không?"],
          ["退款能不能多退一点？", "Can the refund be a bit more?", "Hoàn tiền nhiều hơn một chút được không?"],
          ["那我不要小票了，直接给我现金吧。", "Forget the receipt, just give me cash.", "Thôi khỏi hoá đơn, đưa thẳng tiền mặt cho tôi."],
        ],
        v: [
          { npc: ["我们可以退款，也可以换货。", "We can refund or exchange.", "Chúng tôi có thể hoàn tiền hoặc đổi hàng."], ok: ["退款要小票，钱会原路退回您的微信。", "A refund needs the receipt; the money goes back to your WeChat.", "Hoàn tiền cần hoá đơn, tiền sẽ về lại WeChat của anh/chị."] },
          { npc: ["按规定，过期商品可以全额退。", "By the rules, expired goods get a full refund.", "Theo quy định, hàng hết hạn được hoàn toàn bộ."], ok: ["有小票就行，不用别的手续。", "The receipt is enough, no other paperwork.", "Có hoá đơn là được, không cần thủ tục khác."] },
          { npc: ["我需要在系统里登记一下。", "I need to log this in the system.", "Tôi cần ghi vào hệ thống."], ok: ["您把小票给我，扫一下就好。", "Give me the receipt; one scan and it's done.", "Anh/chị đưa tôi hoá đơn, quét một cái là xong."] },
        ],
      },
      {
        id: "e5",
        title: ["确认处理结果", "Confirm the outcome", "Xác nhận kết quả"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@milk", "receipt", "bag"),
        opts: [
          ["好的，那就换一瓶新的吧，谢谢您。", "OK, a fresh one then. Thank you.", "Vâng, vậy đổi hộp mới nhé, cảm ơn anh/chị.", true],
          ["还是退款吧，退回微信就行。", "I'll take the refund. Back to WeChat is fine.", "Thôi hoàn tiền đi, trả về WeChat là được."],
          ["没关系，处理得很快，谢谢。", "No problem, that was quick. Thanks.", "Không sao, xử lý nhanh lắm, cảm ơn."],
        ],
        replies: {
          0: ["好，这瓶是这周的，给您添麻烦了。", "OK, this one's from this week. Sorry for the trouble.", "Vâng, hộp này sản xuất tuần này, làm phiền anh/chị rồi."],
          1: ["好，已经退了，您查一下微信。", "OK, refunded. Please check your WeChat.", "Vâng, hoàn rồi, anh/chị kiểm tra WeChat nhé."],
        },
        wrong: [
          ["你们太差了，我再也不来了！", "You're terrible, I'm never coming back!", "Các bạn tệ quá, tôi không bao giờ quay lại!"],
          ["我还想再退一次。", "I'd like to get refunded again.", "Tôi muốn được hoàn tiền thêm lần nữa."],
          ["你明天能帮我做作业吗？", "Can you do my homework tomorrow?", "Mai bạn làm bài tập giúp tôi được không?"],
        ],
        v: [
          { npc: ["新的我拿来了，换还是退，您说。", "I've brought a new one. Exchange or refund, your call.", "Tôi mang hộp mới ra rồi, đổi hay hoàn tiền, anh/chị quyết."], ok: ["不客气，给您添麻烦了。", "You're welcome. Sorry for the trouble.", "Không có gì, làm phiền anh/chị rồi."] },
          { npc: ["退款也可以马上办，您看呢？", "I can do the refund right now too. What do you think?", "Hoàn tiền cũng làm ngay được, anh/chị thấy sao?"], ok: ["再次抱歉，欢迎下次再来。", "Sorry again. Hope to see you next time.", "Một lần nữa xin lỗi, hẹn gặp lại lần sau."] },
          { npc: ["这样处理您满意吗？", "Are you happy with how we handled it?", "Xử lý như vậy anh/chị hài lòng chứ?"], ok: ["谢谢理解，以后我们会多检查。", "Thanks for understanding. We'll check more carefully.", "Cảm ơn đã thông cảm, sau này chúng tôi sẽ kiểm tra kỹ hơn."] },
        ],
      },
    ],
  },
];
