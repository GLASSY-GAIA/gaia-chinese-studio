import type { ArcSrc } from "@/data/story/author";
import { LK, LUCKIN_NPCS as N } from "../catalog";

/** HSK 4 · 理解优惠与处理订单问题. Reading promotions and coupon terms; a wrong order, start to finish. */
export const LK_HSK4: ArcSrc[] = [
  {
    id: "arc1",
    title: ["研究瑞幸的优惠活动", "Understanding Luckin Promotions", "Tìm hiểu ưu đãi của Luckin"],
    summary: ["A coworker forwards a promotion. Work out list vs. deal price, which coupon fits your drink, and why one won't apply.", "Đồng nghiệp gửi một chương trình khuyến mãi. Tìm hiểu giá gốc và giá ưu đãi, phiếu nào hợp với món của bạn, và vì sao một phiếu không dùng được."],
    events: [
      {
        id: "e1",
        title: ["发现限时优惠", "A limited-time offer", "Ưu đãi có thời hạn"],
        bg: "lk_office",
        npc: N.coworker,
        hot: LK("lk_office", "phone@优惠券", "clock", "cup2@冰美式"),
        opts: [
          ["这个限时优惠是原价打几折？现价多少？", "What's the discount on the list price, and the price now?", "Ưu đãi có thời hạn này giảm bao nhiêu so với giá gốc? Giá hiện tại bao nhiêu?", true, ["打几折 = how much off. 8折 means you pay 80%. 原价 list price, 现价 current price.", "打几折 = giảm mấy phần. 8折 là trả 80%. 原价 giá gốc, 现价 giá hiện tại."]],
          ["活动到什么时候结束？", "When does the offer end?", "Chương trình kết thúc khi nào?"],
          ["这个折扣只能在App上用吗？", "Can the discount only be used in the app?", "Mức giảm này chỉ dùng trong app à?"],
        ],
        wrong: [
          ["我下个月要搬家。", "I'm moving next month.", "Tháng sau tôi chuyển nhà."],
          ["这本书是谁写的？", "Who wrote this book?", "Cuốn sách này ai viết?"],
          ["我感冒了，有点儿发烧。", "I've got a cold and a slight fever.", "Tôi bị cảm, hơi sốt."],
        ],
        v: [
          { npc: ["你看，瑞幸又有活动了，下午茶饮打八折！", "Look, Luckin has another offer: 20% off tea in the afternoon!", "Nhìn này, Luckin lại có khuyến mãi: trà chiều giảm 20%!"], ok: ["原价十九，现价十五块二，只在下午两点到五点。", "List price nineteen, now fifteen-twenty, only from two to five pm.", "Giá gốc 19, giờ 15,2, chỉ từ 2 đến 5 giờ chiều."] },
          { npc: ["群里有人发了个优惠，限时的。", "Someone posted a deal in the group chat, limited time.", "Có người gửi ưu đãi trong nhóm, có thời hạn."], ok: ["只能用一个星期，要快点用。", "It's only good for a week, use it soon.", "Chỉ dùng được một tuần, phải dùng nhanh."] },
          { npc: ["这个活动挺划算的，你要不要一起点？", "This deal is quite good value, want to order together?", "Ưu đãi này khá hời, bạn có muốn gọi chung không?"], ok: ["对，App上下单才有这个价格。", "Yes, you only get this price ordering in the app.", "Đúng, đặt trên app mới có giá này."] },
        ],
      },
      {
        id: "e2",
        title: ["优惠券怎么用", "How does this coupon work?", "Phiếu này dùng thế nào?"],
        bg: "lk_inside",
        npc: N.clerk,
        hot: LK("lk_inside", "qr@优惠券", "cup1@厚乳拿铁", "counter_pad"),
        prop: { type: "luckin_order", prompt: ["Put a drink in the cart, open the coupons and read 使用条件 / 有效期 / 指定商品 before choosing one.", "Cho một món vào giỏ, mở phiếu giảm giá và đọc 使用条件 / 有效期 / 指定商品 trước khi chọn."], luckin: { step: "cart", coupons: ["new99", "minus5", "member_thick"], drink: "thick_latte" } },
        opts: [
          ["这张券适用于厚乳拿铁吗？有什么限制？", "Does this coupon apply to the thick-milk latte? Any restrictions?", "Phiếu này áp dụng cho latte sữa béo không? Có giới hạn gì?", true, ["适用于 = applies to. 限制 = restriction. Ask both before you pay.", "适用于 = áp dụng cho. 限制 = giới hạn. Hỏi cả hai trước khi trả tiền."]],
          ["这张优惠券的有效期到什么时候？", "When does this coupon expire?", "Phiếu này hạn dùng đến khi nào?"],
          ["指定商品是哪些？我的饮料在里面吗？", "Which drinks are covered? Is mine one of them?", "Món được chỉ định là những món nào? Món của tôi có không?"],
        ],
        wrong: [
          ["我想办一张银行卡。", "I'd like to open a bank card.", "Tôi muốn làm một thẻ ngân hàng."],
          ["他昨天又迟到了。", "He was late again yesterday.", "Hôm qua anh ấy lại đến muộn."],
          ["你会弹钢琴吗？", "Can you play the piano?", "Bạn biết chơi piano không?"],
        ],
        v: [
          { npc: ["您有几张券，但不是每张都能用。", "You have a few coupons, but not every one can be used.", "Anh/chị có mấy phiếu, nhưng không phải phiếu nào cũng dùng được."], ok: ["九块九的不包括厚乳拿铁，会员价那张可以。", "The 9.9 one doesn't cover the thick-milk latte, the member-price one does.", "Phiếu 9,9 không áp dụng latte sữa béo, phiếu giá thành viên thì được."] },
          { npc: ["点开券就能看到使用条件。", "Tap the coupon to see the conditions.", "Bấm vào phiếu là thấy điều kiện sử dụng."], ok: ["对，写着'指定商品'，要看清楚。", "Right, it says 'selected drinks', read it carefully.", "Đúng, có ghi 'món chỉ định', phải xem kỹ."] },
          { npc: ["要用券吗？我帮您看一下。", "Want to use a coupon? Let me look.", "Có dùng phiếu không? Để tôi xem giúp."], ok: ["这张这个月有效，满三十才能减五块。", "This one's valid this month, five off only over thirty.", "Phiếu này có hiệu lực tháng này, đủ 30 mới giảm 5."] },
        ],
      },
      {
        id: "e3",
        title: ["比较不同套餐", "Compare the deals", "So sánh các gói"],
        bg: "lk_inside",
        npc: N.friend,
        hot: LK("lk_inside", "menu_screen", "cup1@生椰拿铁", "cup2@拿铁"),
        opts: [
          ["我算了一下，买两杯用满减更划算。", "I worked it out: two cups with the spend-and-save deal is better value.", "Tôi tính rồi, mua hai ly dùng ưu đãi giảm theo mức chi thì hời hơn.", true, ["划算 = good value. 算了一下 shows you actually compared.", "划算 = hời. 算了一下 cho thấy bạn đã so sánh thật."]],
          ["单买的话，用九块九的券最便宜。", "If you buy one, the 9.9 coupon is cheapest.", "Nếu mua lẻ, dùng phiếu 9,9 là rẻ nhất."],
          ["套餐看起来便宜，但是我们喝不了那么多。", "The combo looks cheap, but we can't drink that much.", "Combo trông rẻ, nhưng mình uống không hết nhiều thế."],
        ],
        replies: {
          0: ["你算得真清楚，就这么买。", "You've worked it out clearly; let's do that.", "Bạn tính rõ thật, mua vậy đi."],
          1: ["对，用券一杯不到十块，最便宜。", "Right, with the coupon it's under ten a cup, the cheapest.", "Đúng, dùng phiếu một ly chưa tới mười tệ, rẻ nhất."],
          2: ["有道理，喝不完就浪费了。", "Fair point; it's a waste if we can't finish them.", "Có lý, uống không hết thì phí."],
        },
        wrong: [
          ["我的护照过期了。", "My passport has expired.", "Hộ chiếu của tôi hết hạn rồi."],
          ["这条裤子有点儿长。", "These trousers are a bit long.", "Cái quần này hơi dài."],
          ["飞机晚点了两个小时。", "The flight is two hours late.", "Máy bay trễ hai tiếng."],
        ],
        mem: { 1: { coffee: { budgetPerDrink: 10 } } },
        v: [
          { npc: ["单买一杯和买两杯的套餐，哪个划算？", "One cup on its own or the two-cup combo, which is better value?", "Mua lẻ một ly hay combo hai ly, cái nào hời hơn?"], ok: ["你算得真清楚，就这么买。", "You've worked it out clearly, let's do that.", "Bạn tính kỹ thật, mua vậy đi."] },
          { npc: ["这个套餐写着'省十块'，真的省吗？", "The combo says 'save ten kuai'. Does it really?", "Combo ghi 'tiết kiệm 10 tệ', có thật không?"], ok: ["有道理，不能只看广告。", "Good point, you can't just trust the ad.", "Có lý, không thể chỉ nhìn quảng cáo."] },
          { npc: ["我只想喝一杯，你呢？", "I only want one cup, what about you?", "Mình chỉ muốn một ly, còn bạn?"], ok: ["那我们各买各的，用新人券。", "Then we'll each buy our own with the new-customer coupon.", "Vậy mỗi người tự mua, dùng phiếu khách mới."] },
        ],
      },
      {
        id: "e4",
        title: ["优惠不能使用", "The coupon won't apply", "Phiếu không dùng được"],
        bg: "lk_inside",
        npc: N.clerk,
        hot: LK("lk_inside", "qr@优惠券", "counter_pad@实付金额", "cup1@茉莉花茶"),
        prop: { type: "luckin_order", prompt: ["Try the afternoon-tea coupon on a jasmine tea and read why it doesn't apply.", "Thử phiếu trà chiều cho trà hoa nhài và đọc lý do vì sao không dùng được."], luckin: { step: "cart", coupons: ["tea_pm", "minus5"], drink: "jasmine_tea" } },
        opts: [
          ["为什么这张券用不了？是不是时间不对？", "Why won't this coupon work? Is it the wrong time?", "Sao phiếu này không dùng được? Có phải sai giờ không?", true, ["是不是… asks a polite yes/no guess: 'could it be that…?'", "是不是… là đoán lịch sự: 'có phải là… không?'"]],
          ["它说不在活动时间内，那下午再来吧。", "It says it's outside the offer hours, I'll come back this afternoon.", "Nó báo ngoài giờ ưu đãi, vậy chiều tôi quay lại."],
          ["那有没有别的优惠可以用？", "Is there another offer I can use instead?", "Vậy có ưu đãi nào khác dùng được không?"],
        ],
        wrong: [
          ["我想预订一张桌子。", "I'd like to book a table.", "Tôi muốn đặt một bàn."],
          ["他打篮球打得很好。", "He plays basketball very well.", "Anh ấy chơi bóng rổ rất giỏi."],
          ["请把空调打开。", "Please turn on the air conditioning.", "Làm ơn bật điều hoà."],
        ],
        v: [
          { npc: ["系统显示这张券现在不能用。", "The system says this coupon can't be used right now.", "Hệ thống báo phiếu này bây giờ không dùng được."], ok: ["对，下午两点以后才可以，现在才十点多。", "Right, only after two pm, and it's just past ten.", "Đúng, sau 2 giờ chiều mới được, giờ mới hơn 10 giờ."] },
          { npc: ["不好意思，这个优惠有限制。", "Sorry, this offer has restrictions.", "Xin lỗi, ưu đãi này có giới hạn."], ok: ["您可以先用满三十减五，买两杯就够了。", "You could use the ¥5-off-30 instead, two cups is enough.", "Anh/chị có thể dùng phiếu đủ 30 giảm 5, mua hai ly là đủ."] },
          { npc: ["券是灰色的，说明不符合条件。", "The coupon's greyed out, so it doesn't meet the conditions.", "Phiếu bị xám, nghĩa là không đủ điều kiện."], ok: ["点开就能看到原因。", "Tap it and you'll see why.", "Bấm vào là thấy lý do."] },
        ],
      },
      {
        id: "e5",
        title: ["最后确认订单", "Confirm the final amount", "Xác nhận đơn cuối cùng"],
        bg: "lk_inside",
        npc: N.clerk,
        hot: LK("lk_inside", "counter_pad@实付金额", "qr", "cup2@拿铁"),
        prop: { type: "luckin_order", prompt: ["Choose the best coupon that actually applies, check 实付金额 and pay.", "Chọn phiếu tốt nhất dùng được, kiểm tra 实付金额 rồi thanh toán."], luckin: { step: "paid", coupons: ["new99", "minus5", "tea_pm"] } },
        opts: [
          ["用这张最划算，实付金额是{total}块，对吧？", "This one's the best deal, so I pay {total} kuai, right?", "Dùng phiếu này hời nhất, số tiền thực trả là {total} tệ, đúng không?", true, ["实付金额 = what you actually pay after discounts. Confirm the number aloud.", "实付金额 = số tiền thực trả sau giảm giá. Xác nhận lại con số."]],
          ["我确认一下：原价、折扣和实付金额都没问题。", "Let me confirm: list price, discount and amount paid all look right.", "Để tôi xác nhận: giá gốc, giảm giá và tiền thực trả đều ổn."],
          ["好，就用这张，我付款了。", "OK, I'll use this one. I've paid.", "Được, dùng phiếu này, tôi trả tiền rồi."],
        ],
        wrong: [
          ["我想去游泳馆。", "I want to go to the swimming pool.", "Tôi muốn đi hồ bơi."],
          ["这个城市冬天很冷。", "This city is cold in winter.", "Thành phố này mùa đông rất lạnh."],
          ["你能帮我拍张照吗？", "Could you take a photo of me?", "Chụp giúp tôi một tấm được không?"],
        ],
        remember: { coffee: { order: true } },
        v: [
          { npc: ["您选好优惠了吗？", "Have you picked your offer?", "Anh/chị chọn ưu đãi chưa?"], ok: ["对，支付成功，请等取餐号。", "Yes, payment successful. Please wait for your pickup number.", "Đúng, thanh toán thành công, chờ số lấy đồ nhé."] },
          { npc: ["优惠以后，实付是这个数，您确认一下。", "After the discount, this is what you pay. Please confirm.", "Sau giảm giá, tiền thực trả là số này, anh/chị xác nhận nhé."], ok: ["好的，您的订单已经下好了。", "OK, your order is placed.", "Vâng, đơn của anh/chị đã đặt xong."] },
          { npc: ["现在付款吗？", "Paying now?", "Thanh toán bây giờ chứ?"], ok: ["谢谢，大概五分钟。", "Thanks, about five minutes.", "Cảm ơn, khoảng năm phút."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["咖啡不对，怎么办？", "Handling a Wrong Order", "Đồ uống sai, làm sao đây?"],
    summary: ["You ordered iced but got hot. Explain it, show the app order, ask for a remake, wait, and check the new cup.", "Bạn gọi đá nhưng nhận ly nóng. Giải thích, cho xem đơn trong app, xin làm lại, chờ và kiểm tra ly mới."],
    events: [
      {
        id: "e1",
        title: ["发现饮料不对", "This isn't what I ordered", "Đồ uống không đúng"],
        bg: "lk_pickup",
        npc: N.clerk,
        hot: LK("lk_pickup", "cup2@热拿铁", "label", "pickup_screen"),
        mood: "surprised",
        opts: [
          ["不好意思，我点的是冰的，但是拿到的是热的。", "Sorry, I ordered iced but got a hot one.", "Xin lỗi, tôi gọi đá nhưng nhận được ly nóng.", true, ["点的是… 但是拿到的是… puts what you ordered and what you got side by side.", "点的是… 但是拿到的是… đặt cái bạn gọi và cái bạn nhận cạnh nhau."]],
          ["这杯好像不是我的，我要的是冰拿铁。", "I don't think this is mine, I wanted an iced latte.", "Ly này hình như không phải của tôi, tôi gọi latte đá."],
          ["麻烦看一下，这杯是热的，我点的冰的。", "Could you check? This is hot, I ordered iced.", "Phiền xem giúp, ly này nóng, tôi gọi đá."],
        ],
        wrong: [
          ["我的签证快到期了。", "My visa is about to expire.", "Visa của tôi sắp hết hạn."],
          ["这儿的风景真美。", "The scenery here is beautiful.", "Phong cảnh ở đây đẹp thật."],
          ["我想报名参加比赛。", "I want to sign up for the competition.", "Tôi muốn đăng ký tham gia cuộc thi."],
        ],
        remember: { coffee: { pastOrderMistake: "冰的做成了热的" } },
        v: [
          { npc: ["您好，有什么问题吗？", "Hello, is there a problem?", "Chào anh/chị, có vấn đề gì ạ?"], ok: ["啊，真抱歉，我帮您查一下。", "Oh, I'm so sorry, let me check.", "Ôi, thật xin lỗi, để tôi kiểm tra."] },
          { npc: ["A零四二，是您的吧？", "A042, that's yours, right?", "A042 là của anh/chị phải không?"], ok: ["是吗？我看一下订单。", "Is it? Let me look at the order.", "Vậy ạ? Để tôi xem đơn."] },
          { npc: ["您的拿铁好了，请慢用。", "Your latte's ready, enjoy.", "Latte của anh/chị xong rồi, mời dùng."], ok: ["哎呀，可能是做错了，不好意思。", "Oh dear, we may have made it wrong. Sorry.", "Ôi, có thể làm nhầm rồi, xin lỗi."] },
        ],
      },
      {
        id: "e2",
        title: ["说明订单要求", "Show the order details", "Cho xem chi tiết đơn"],
        bg: "lk_pickup",
        npc: N.clerk,
        hot: LK("lk_pickup", "label", "pickup_screen@取餐号", "cup2@热拿铁"),
        opts: [
          ["您看，订单上写的是冰的，原本应该按照这个做。", "Look, the order says iced. It should have been made like this.", "Anh/chị xem, đơn ghi là đá, lẽ ra phải làm theo đúng thế này.", true, ["按照 = according to. 原本 = originally. Showing the screen keeps it factual, not personal.", "按照 = theo. 原本 = ban đầu. Cho xem màn hình giữ mọi thứ khách quan."]],
          ["实际上杯贴也写着热的，可能是弄错了。", "Actually the label says hot too, maybe it was entered wrong.", "Thực ra nhãn ly cũng ghi nóng, có thể đã nhập nhầm."],
          ["这是我App里的订单截图。", "Here's the order screenshot from my app.", "Đây là ảnh chụp đơn trong app của tôi."],
        ],
        wrong: [
          ["这个周末我想去海边。", "I want to go to the beach this weekend.", "Cuối tuần này tôi muốn đi biển."],
          ["他的中文水平提高了很多。", "His Chinese has improved a lot.", "Tiếng Trung của anh ấy tiến bộ nhiều."],
          ["请帮我叫一辆出租车。", "Please call me a taxi.", "Gọi giúp tôi một chiếc taxi."],
        ],
        v: [
          { npc: ["能给我看一下您的订单吗？", "Could I see your order?", "Cho tôi xem đơn của anh/chị được không?"], ok: ["确实是冰的，是我们弄错了。", "It's definitely iced, our mistake.", "Đúng là đá thật, chúng tôi làm nhầm."] },
          { npc: ["杯贴上写的是热的……", "The label says hot…", "Nhãn ly ghi là nóng…"], ok: ["您说得对，打印的时候选错了。", "You're right, the wrong option was picked when printing.", "Anh/chị nói đúng, lúc in đã chọn nhầm."] },
          { npc: ["您确定点的是冰的吗？", "Are you sure you ordered iced?", "Anh/chị chắc là gọi đá không?"], ok: ["好的，我看到了，非常抱歉。", "OK, I see it. I'm very sorry.", "Vâng, tôi thấy rồi, rất xin lỗi."] },
        ],
      },
      {
        id: "e3",
        title: ["询问解决办法", "Ask for a fix", "Hỏi cách giải quyết"],
        bg: "lk_pickup",
        npc: N.clerk,
        hot: LK("lk_pickup", "cup2@热拿铁", "cup1@冰美式", "straws"),
        opts: [
          ["请问能不能帮我重新做一杯冰的？", "Could you possibly remake it iced for me?", "Xin hỏi có thể làm lại giúp tôi một ly đá không?", true, ["能不能帮我… is a soft request: it leaves room for them to say how.", "能不能帮我… là lời nhờ mềm mỏng: để họ tự nói cách làm."]],
          ["加点冰可以吗？我有点赶时间。", "Could you just add ice? I'm a bit short on time.", "Thêm đá được không? Tôi hơi vội."],
          ["没关系，你们怎么处理比较方便？", "No problem, what's easiest for you?", "Không sao, các bạn xử lý thế nào tiện hơn?"],
        ],
        replies: {
          1: ["加冰会变淡，我们还是重新做一杯吧，很快的。", "Adding ice waters it down; let us remake it, it's quick.", "Thêm đá sẽ nhạt, để chúng tôi làm lại ly mới, nhanh thôi."],
        },
        wrong: [
          ["我想买一张电话卡。", "I'd like to buy a SIM card.", "Tôi muốn mua một sim điện thoại."],
          ["这个问题太难了。", "This question is too hard.", "Câu hỏi này khó quá."],
          ["明天开会吗？", "Is there a meeting tomorrow?", "Mai có họp không?"],
        ],
        v: [
          { npc: ["您希望怎么处理？", "How would you like us to fix it?", "Anh/chị muốn xử lý thế nào ạ?"], ok: ["当然可以，热的加冰会变淡，我们重新做。", "Of course. Adding ice to a hot one waters it down, so we'll remake it.", "Tất nhiên được, ly nóng thêm đá sẽ nhạt, chúng tôi làm lại."] },
          { npc: ["实在不好意思，我们可以重新做或者退款。", "We're really sorry, we can remake it or refund.", "Thật xin lỗi, chúng tôi có thể làm lại hoặc hoàn tiền."], ok: ["好的，马上安排。", "OK, arranging it now.", "Vâng, sắp xếp ngay."] },
          { npc: ["这杯您还要吗？", "Do you still want this one?", "Ly này anh/chị còn lấy không?"], ok: ["没问题，新的马上做。", "No problem, a new one's on the way.", "Không vấn đề, ly mới làm ngay."] },
        ],
      },
      {
        id: "e4",
        title: ["等待重新制作", "Waiting for the remake", "Chờ làm lại"],
        bg: "lk_inside",
        npc: N.barista,
        hot: LK("lk_inside", "machine", "grinder", "cup2@拿铁"),
        opts: [
          ["师傅，重新做大概要多长时间？", "How long will the remake take, roughly?", "Anh ơi, làm lại mất khoảng bao lâu?", true, ["师傅 is a friendly way to address a skilled worker. 大概 = roughly.", "师傅 là cách gọi thân thiện người làm nghề. 大概 = khoảng."]],
          ["不着急，你慢慢做。", "No rush, take your time.", "Không vội, anh cứ từ từ làm."],
          ["前面还有几杯？", "How many cups are ahead of mine?", "Phía trước còn mấy ly?"],
        ],
        wrong: [
          ["我把雨伞忘在地铁上了。", "I left my umbrella on the subway.", "Tôi để quên ô trên tàu điện."],
          ["这个房间很安静。", "This room is very quiet.", "Phòng này rất yên tĩnh."],
          ["你周末一般做什么？", "What do you usually do at weekends?", "Cuối tuần bạn thường làm gì?"],
        ],
        v: [
          { npc: ["您的那杯我在做了。", "I'm making yours now.", "Ly của anh/chị tôi đang làm rồi."], ok: ["三分钟左右，做好了我叫您。", "About three minutes, I'll call you when it's ready.", "Khoảng ba phút, xong tôi gọi."] },
          { npc: ["现在单子有点多。", "There are quite a few orders right now.", "Giờ đơn hơi nhiều."], ok: ["前面还有两杯，很快。", "Two more ahead, it'll be quick.", "Phía trước còn hai ly, nhanh thôi."] },
          { npc: ["冰拿铁对吧？正常糖？", "Iced latte, right? Regular sugar?", "Latte đá đúng không? Đường bình thường?"], ok: ["好，这次我特别注意。", "OK, I'll be extra careful this time.", "Được, lần này tôi đặc biệt chú ý."] },
        ],
      },
      {
        id: "e5",
        title: ["确认问题解决", "Check the new cup", "Kiểm tra ly mới"],
        bg: "lk_pickup",
        npc: N.clerk,
        hot: LK("lk_pickup", "cup2@拿铁", "label", "bags"),
        opts: [
          ["这次对了，是冰的。谢谢你们处理得这么快。", "It's right this time, iced. Thanks for sorting it so quickly.", "Lần này đúng rồi, là đá. Cảm ơn đã xử lý nhanh vậy.", true, ["Confirm it's fixed, then thank them for 处理 (handling it): it closes the issue warmly.", "Xác nhận đã ổn, rồi cảm ơn vì đã 处理 (xử lý): kết thúc vấn đề vui vẻ."]],
          ["没问题了，杯贴也改过来了。", "All good, the label's been corrected too.", "Ổn rồi, nhãn ly cũng sửa lại rồi."],
          ["好的，下次我会再检查一下杯贴。", "OK, next time I'll check the label again.", "Được, lần sau tôi sẽ kiểm tra nhãn ly lần nữa."],
        ],
        wrong: [
          ["我想买一台电脑。", "I'd like to buy a computer.", "Tôi muốn mua một chiếc máy tính."],
          ["他们下个月结婚。", "They're getting married next month.", "Tháng sau họ cưới."],
          ["请问，邮局在哪儿？", "Excuse me, where's the post office?", "Xin hỏi, bưu điện ở đâu?"],
        ],
        v: [
          { npc: ["这是新做的冰拿铁，您检查一下。", "Here's the new iced latte, please check it.", "Đây là latte đá mới làm, anh/chị kiểm tra nhé."], ok: ["谢谢您的耐心，祝您今天顺利！", "Thanks for your patience, have a good day!", "Cảm ơn sự kiên nhẫn, chúc một ngày suôn sẻ!"] },
          { npc: ["这次没问题了吧？", "No problems this time, right?", "Lần này không vấn đề gì nhé?"], ok: ["太好了，再次说声抱歉。", "Great, sorry again.", "Tốt quá, một lần nữa xin lỗi."] },
          { npc: ["不好意思，耽误您时间了。", "Sorry for taking up your time.", "Xin lỗi đã làm mất thời gian của anh/chị."], ok: ["欢迎下次再来！", "Hope to see you again!", "Hẹn gặp lại lần sau!"] },
        ],
      },
    ],
  },
];
