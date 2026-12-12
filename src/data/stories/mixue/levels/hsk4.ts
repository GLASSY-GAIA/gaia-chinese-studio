import type { ArcSrc } from "@/data/story/author";
import { MIXUE_NPCS as N, MX } from "../catalog";

/** HSK 4 · 成为会点单的老顾客 Promotions, product details and problem-solving. */
export const MX_HSK4: ArcSrc[] = [
  {
    id: "arc1",
    title: ["研究优惠活动", "Understanding Promotions", "Tìm hiểu khuyến mãi"],
    summary: ["A promo poster catches your friend's eye. Read the terms, compare a combo with single items, and find out why one offer doesn't apply.", "Bạn của bạn thấy áp phích khuyến mãi. Đọc điều kiện, so sánh combo với mua lẻ và tìm hiểu vì sao một ưu đãi không áp dụng."],
    events: [
      {
        id: "e1",
        title: ["看到优惠活动", "Spot a promotion", "Thấy chương trình khuyến mãi"],
        bg: "mx_outside",
        npc: N.friend,
        hot: MX("mx_outside", "poster", "lightbox", "snow_king", "sign"),
        opts: [
          ["真的吗？我们先看看活动规则。", "Really? Let's read the rules first.", "Thật à? Mình xem điều kiện trước đã.", true, ["活动规则 (the offer's rules): always worth a look before you get excited.", "活动规则 (điều kiện khuyến mãi): nên xem trước khi mừng."]],
          ["打折的是哪些饮料？", "Which drinks are discounted?", "Những đồ uống nào được giảm giá?"],
          ["划算的话我们就买。", "If it's a good deal, let's buy.", "Nếu hời thì mình mua."],
        ],
        wrong: [
          ["打折的衣服在哪儿？", "Where are the discounted clothes?", "Quần áo giảm giá ở đâu?"],
          ["这个活动是明年的运动会。", "This event is next year's sports day.", "Hoạt động này là hội thao năm sau."],
          ["我不认识这些字，回家吧。", "I can't read these characters, let's go home.", "Tôi không đọc được mấy chữ này, về nhà thôi."],
        ],
        v: [
          { npc: ["我们又来蜜雪了！快看海报！甜筒第二支半价，还有柠檬水加甜筒套餐！", "Back at Mixue again! Look at the poster! Second cone half price, and a lemonade-plus-cone combo!", "Mình lại đến Mixue rồi! Nhìn áp phích kìa! Kem cây thứ hai nửa giá, còn có combo nước chanh với kem!"], ok: ["对，下面有小字，写着活动时间。", "Right, there's small print at the bottom with the times.", "Đúng, phía dưới có chữ nhỏ ghi thời gian khuyến mãi."] },
          {
            npc: ["今天有特价！我们要不要多买一点？", "There's a special price today! Should we buy a bit more?", "Hôm nay có giá đặc biệt! Mình có nên mua nhiều hơn không?"],
            ok: ["你说得对，别为了优惠乱买。", "You're right, don't buy stuff just for a deal.", "Bạn nói đúng, đừng vì ưu đãi mà mua bừa."],
            say: [
              ["先看清楚规则再说。", "Let's read the rules properly first.", "Xem kỹ điều kiện trước đã.", "direct"],
              ["哪些产品有特价？", "Which products are on special?", "Những sản phẩm nào có giá đặc biệt?", "direct"],
              ["真的划算我们再买。", "We'll buy if it really is a deal.", "Thật sự hời thì mình mới mua.", "direct"],
            ],
          },
          {
            npc: ["雪王旁边那张海报写着\"优惠\"，好像很划算。", "That poster next to the Snow King says 'offer'. Looks like a good deal.", "Áp phích cạnh Vua Tuyết ghi 'ưu đãi', có vẻ hời lắm."],
            ok: ["嗯，我们进去问问店员。", "Mm, let's go in and ask the staff.", "Ừ, mình vào hỏi nhân viên."],
            say: [
              ["我们看看具体规则吧。", "Let's see the exact rules.", "Mình xem điều kiện cụ thể đi.", "colloquial"],
              ["什么饮料能打折？", "Which drinks get the discount?", "Đồ uống nào được giảm?", "direct"],
              ["如果真的便宜，就买两杯。", "If it really is cheaper, we'll get two.", "Nếu thật sự rẻ thì mua hai ly.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["了解活动规则", "Learn the rules", "Tìm hiểu điều kiện"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "promo", "menu", "price"),
        prop: { type: "mixue_order", prompt: ["Open the promotions and expand the terms (指定产品 / 活动期间 / 数量限制).", "Mở mục khuyến mãi và xem điều kiện (指定产品 / 活动期间 / 数量限制)."], mixue: { step: "product", product: "cone", promos: ["cone_half", "combo"] } },
        opts: [
          ["请问这个活动是所有饮料都可以吗？", "Does this offer cover all drinks?", "Xin hỏi khuyến mãi này áp dụng cho mọi đồ uống à?", true, ["所有…都 = all … : the key question for any promotion.", "所有…都 = tất cả …: câu hỏi then chốt cho mọi khuyến mãi."]],
          ["活动到几点结束？", "What time does the offer end?", "Khuyến mãi đến mấy giờ kết thúc?"],
          ["每个人可以买几支？", "How many can each person buy?", "Mỗi người mua được mấy cây?"],
        ],
        wrong: [
          ["请问厕所在哪儿？", "Where's the toilet?", "Xin hỏi nhà vệ sinh ở đâu?"],
          ["活动规则是你写的吗？", "Did you write the rules?", "Điều kiện là bạn viết à?"],
          ["我想退这张火车票。", "I'd like to refund this train ticket.", "Tôi muốn trả vé tàu này."],
        ],
        v: [
          { npc: ["你好，对活动有什么问题吗？", "Hi, any questions about the offer?", "Chào bạn, có thắc mắc gì về khuyến mãi không?"], ok: ["半价只是指定产品，就是甜筒，下午两点到六点，每单最多两支。", "Half price is for the named item only, cones, 2 to 6 pm, two per order max.", "Nửa giá chỉ áp dụng cho sản phẩm chỉ định, là kem ốc quế, từ 2 đến 6 giờ chiều, mỗi đơn tối đa hai cây."] },
          {
            npc: ["现在有两个活动，你想用哪个？", "There are two offers now. Which do you want?", "Hiện có hai khuyến mãi, bạn muốn dùng cái nào?"],
            ok: ["套餐每单限一套，不能和半价一起用。", "The combo is one per order and can't be combined with the half-price deal.", "Combo mỗi đơn một suất, không dùng chung với nửa giá."],
            say: [
              ["果茶也能参加吗？", "Does fruit tea count too?", "Trà trái cây cũng được tham gia à?", "direct"],
              ["这个活动什么时候结束？", "When does this offer end?", "Khuyến mãi này khi nào kết thúc?", "direct"],
              ["有数量限制吗？", "Is there a quantity limit?", "Có giới hạn số lượng không?", "direct"],
            ],
          },
          {
            npc: ["海报上的活动今天都有效。", "Everything on the poster is valid today.", "Khuyến mãi trên áp phích hôm nay đều có hiệu lực."],
            ok: ["只限甜筒，下午才有，最多两支。", "Cones only, afternoons only, max two.", "Chỉ kem ốc quế, chỉ buổi chiều, tối đa hai cây."],
            say: [
              ["是指定产品才有吗？", "Is it only for certain products?", "Chỉ sản phẩm chỉ định mới có à?", "direct"],
              ["活动期间是哪几天？", "Which days does it run?", "Thời gian khuyến mãi là những ngày nào?", "direct"],
              ["一次最多能买几个？", "What's the most I can buy at once?", "Một lần mua tối đa được mấy cái?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["比较不同选择", "Compare the options", "So sánh các lựa chọn"],
        bg: "mx_counter",
        npc: N.friend,
        hot: MX("mx_counter", "promo", "price", "cone"),
        prop: { type: "mixue_order", prompt: ["Put a lemonade and a cone in the order, then compare the combo with buying them separately.", "Cho một nước chanh và một kem vào đơn, rồi so combo với mua lẻ."], mixue: { step: "cart", items: 2, product: "lemonade", promos: ["combo", "cone_half"] } },
        opts: [
          ["单买六块，套餐五块，买套餐更划算。", "Separately it's six, the combo's five: the combo is better value.", "Mua lẻ sáu tệ, combo năm tệ, mua combo hời hơn.", true, ["A比B更划算 = A is better value than B.", "A比B更划算 = A hời hơn B."]],
          ["只便宜一块，差不多吧。", "It's only one kuai cheaper, about the same.", "Chỉ rẻ hơn một tệ, cũng như nhau."],
          ["你不要甜筒的话，套餐就不划算了。", "If you don't want the cone, the combo isn't worth it.", "Nếu bạn không ăn kem thì combo không hời."],
        ],
        wrong: [
          ["套餐比电影票便宜多了。", "The combo is way cheaper than a film ticket.", "Combo rẻ hơn vé xem phim nhiều."],
          ["我们买十套吧，越多越好。", "Let's buy ten combos, the more the better.", "Mình mua mười combo đi, càng nhiều càng tốt."],
          ["划算是什么意思？我不知道。", "What does 划算 mean? I don't know.", "划算 nghĩa là gì? Tôi không biết."],
        ],
        v: [
          { npc: ["柠檬水加甜筒，单买和买套餐，哪个更划算？", "Lemonade plus a cone: separately or the combo, which is better value?", "Nước chanh với kem: mua lẻ hay mua combo, cái nào hời hơn?"], ok: ["对，算一下就清楚了。", "Right, do the sums and it's obvious.", "Đúng, tính ra là rõ ngay."] },
          {
            npc: ["我只想喝柠檬水，但是套餐看起来很便宜。", "I only want lemonade, but the combo looks cheap.", "Tôi chỉ muốn uống nước chanh, nhưng combo trông rẻ quá."],
            ok: ["有道理，不需要的就别买。", "Makes sense: don't buy what you don't need.", "Có lý, không cần thì đừng mua."],
            say: [
              ["你只要柠檬水，就买单杯，四块。", "If you only want lemonade, get one cup, four kuai.", "Bạn chỉ cần nước chanh thì mua lẻ, bốn tệ.", "detailed"],
              ["只差一块钱，看你想不想吃甜筒。", "It's a kuai's difference; depends if you want a cone.", "Chỉ chênh một tệ, tùy bạn có muốn ăn kem không.", "detailed"],
              ["不吃甜筒的话，套餐不划算。", "Without the cone, the combo's not worth it.", "Không ăn kem thì combo không hời.", "direct"],
            ],
          },
          {
            npc: ["两个人，买套餐还是分开买？", "Two of us: combo or separately?", "Hai người, mua combo hay mua riêng?"],
            ok: ["行，听你的。", "Fine, your call.", "Được, nghe bạn."],
            say: [
              ["套餐五块，分开六块，选套餐。", "Combo five, separate six: the combo.", "Combo năm tệ, mua riêng sáu tệ, chọn combo.", "direct"],
              ["差一块，都可以。", "One kuai apart, either's fine.", "Chênh một tệ, sao cũng được.", "colloquial"],
              ["我们都要甜筒吗？不要就别买套餐。", "Do we both want cones? If not, skip the combo.", "Cả hai đều ăn kem à? Không thì đừng mua combo.", "detailed"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["优惠不能使用", "The offer doesn't apply", "Ưu đãi không dùng được"],
        bg: "mx_counter",
        npc: N.staff,
        mood: "surprised",
        hot: MX("mx_counter", "promo", "register", "receipt"),
        prop: { type: "mixue_order", prompt: ["Try the 新品尝鲜券 coupon on a milk tea and read why it's refused.", "Thử phiếu 新品尝鲜券 cho trà sữa và đọc lý do bị từ chối."], mixue: { step: "cart", items: 1, product: "pearl", promos: ["new_coupon", "spend20"] } },
        opts: [
          ["为什么这个优惠用不了？", "Why can't I use this offer?", "Sao ưu đãi này không dùng được?", true, ["为什么…用不了 asks for the reason without sounding angry.", "为什么…用不了 hỏi lý do mà không có vẻ bực."]],
          ["哦，原来奶茶不是指定产品。", "Oh, so milk tea isn't an eligible item.", "À, hóa ra trà sữa không phải sản phẩm chỉ định."],
          ["那有没有别的优惠可以用？", "Then is there another offer I can use?", "Vậy có ưu đãi nào khác dùng được không?"],
        ],
        wrong: [
          ["那我不付钱了。", "Then I won't pay.", "Vậy tôi không trả tiền nữa."],
          ["你们的优惠是假的！", "Your offers are fake!", "Khuyến mãi của các bạn là giả!"],
          ["优惠券可以当车票吗？", "Can the coupon be used as a bus ticket?", "Phiếu giảm giá dùng làm vé xe được không?"],
        ],
        v: [
          { npc: ["不好意思，这张券用不了。", "Sorry, this coupon can't be used.", "Xin lỗi, phiếu này không dùng được."], ok: ["这张券只能买新品桃桃冰沙，奶茶不在活动里。", "It's only for the new peach slush; milk tea isn't in the offer.", "Phiếu này chỉ dùng cho món mới đá xay đào, trà sữa không nằm trong khuyến mãi."] },
          {
            npc: ["系统显示优惠不适用。", "The system says the offer doesn't apply.", "Hệ thống báo ưu đãi không áp dụng."],
            ok: ["满二十减三也不行，你这单只有七块。", "Spend 20 save 3 doesn't work either: your order's only seven.", "Đủ 20 giảm 3 cũng không được, đơn này chỉ có bảy tệ."],
            say: [
              ["是哪里不符合条件？", "Which condition isn't met?", "Không đáp ứng điều kiện nào?", "direct"],
              ["哦，奶茶不能用这张券啊。", "Oh, milk tea can't use this coupon.", "À, trà sữa không dùng được phiếu này à.", "colloquial"],
              ["那还有其他优惠吗？", "Any other offers then?", "Vậy còn ưu đãi nào khác không?", "direct"],
            ],
          },
          {
            npc: ["这个优惠对你点的不适用，抱歉。", "This offer doesn't apply to what you ordered, sorry.", "Ưu đãi này không áp dụng cho món bạn gọi, xin lỗi."],
            ok: ["你可以换新品，或者原价买奶茶。", "You can switch to the new item, or buy the milk tea at full price.", "Bạn có thể đổi sang món mới, hoặc mua trà sữa giá gốc."],
            say: [
              ["能告诉我为什么吗？", "Could you tell me why?", "Bạn nói giúp tôi lý do được không?", "polite"],
              ["明白，奶茶不在指定产品里。", "Got it, milk tea isn't on the eligible list.", "Hiểu rồi, trà sữa không thuộc sản phẩm chỉ định.", "direct"],
              ["那我能用哪个优惠？", "So which offer can I use?", "Vậy tôi dùng được ưu đãi nào?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e5",
        title: ["确认最终价格", "Confirm the final price", "Xác nhận giá cuối"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "register", "qr", "receipt"),
        prop: { type: "mixue_order", prompt: ["Choose the offer that really applies, check the amount to pay, then pay (simulated).", "Chọn ưu đãi thực sự áp dụng, kiểm tra số tiền phải trả, rồi thanh toán (mô phỏng)."], mixue: { step: "paid", items: 2, product: "lemonade", promos: ["combo", "cone_half"] } },
        remember: { mixue: { ordered: ["lemonade", "cone"], order: true } },
        opts: [
          ["用了套餐，最后是五块，对吗？", "With the combo it comes to five, right?", "Dùng combo thì cuối cùng là năm tệ, đúng không?", true, ["最后 (in the end) + amount: confirm before you scan.", "最后 (cuối cùng) + số tiền: xác nhận trước khi quét mã."]],
          ["我选套餐，因为比单买便宜一块。", "I'll take the combo; it's a kuai cheaper than separately.", "Tôi chọn combo vì rẻ hơn mua lẻ một tệ."],
          ["麻烦再确认一下要付多少钱。", "Could you confirm again how much I pay?", "Phiền xác nhận lại giúp số tiền phải trả."],
        ],
        wrong: [
          ["我要付五百块。", "I'll pay five hundred kuai.", "Tôi trả năm trăm tệ."],
          ["价格无所谓，我不看了。", "The price doesn't matter, I won't look.", "Giá không quan trọng, tôi không xem."],
          ["我想用信用卡买房子。", "I'd like to buy a flat with a credit card.", "Tôi muốn mua nhà bằng thẻ tín dụng."],
        ],
        v: [
          { npc: ["好，用套餐的话，一共是多少你清楚吗？", "OK, with the combo, do you know the total?", "Được, dùng combo thì tổng bao nhiêu bạn rõ chưa?"], ok: ["没错，五块，请扫码。", "That's right, five kuai, please scan.", "Đúng, năm tệ, mời quét mã."] },
          {
            npc: ["最后付款金额在这儿，你确认一下。", "The final amount is here, please confirm.", "Số tiền cuối ở đây, bạn xác nhận nhé."],
            ok: ["对，五块，付好了就等叫号。", "Yes, five kuai. Once paid, wait for your number.", "Đúng, năm tệ. Trả xong thì chờ gọi số."],
            say: [
              ["五块，没错吧？", "Five kuai, right?", "Năm tệ, không sai chứ?", "colloquial"],
              ["套餐便宜一块，我就选它。", "The combo saves a kuai, so I'll take it.", "Combo rẻ hơn một tệ nên tôi chọn nó.", "direct"],
              ["请再确认一下金额。", "Please confirm the amount again.", "Vui lòng xác nhận lại số tiền.", "polite"],
            ],
          },
          {
            npc: ["套餐已经用上了。", "The combo's been applied.", "Đã áp dụng combo rồi."],
            ok: ["对，实付五块。", "Yes, five kuai to pay.", "Đúng, thực trả năm tệ."],
            say: [
              ["那我实际要付五块吗？", "So I actually pay five?", "Vậy thực tế tôi trả năm tệ à?", "direct"],
              ["好，套餐最划算。", "Good, the combo is the best deal.", "Tốt, combo là hời nhất.", "direct"],
              ["麻烦给我看一下总价。", "Could you show me the total?", "Phiền cho tôi xem tổng tiền.", "polite"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["冰淇淋和饮料出了问题", "Solving an Order Problem", "Giải quyết sự cố đơn hàng"],
    summary: ["You get a sundae instead of a cone and a drink with the wrong ice. Explain, show your receipt, and agree on a fix.", "Bạn nhận kem ly thay vì kem ốc quế và một ly nước sai mức đá. Giải thích, đưa hoá đơn và thống nhất cách xử lý."],
    events: [
      {
        id: "e1",
        title: ["冰淇淋拿错了", "Wrong ice cream", "Nhận nhầm kem"],
        bg: "mx_pickup",
        npc: N.staff,
        mood: "surprised",
        hot: MX("mx_pickup", "cone@圣代", "screen", "label"),
        recall: [{ when: "mixue:issue", npc: ["你好，这是你的圣代……你先看看杯贴，上次好像也拿错过？", "Hi, here's your sundae… check the label first. Didn't you get a wrong one last time too?", "Chào bạn, đây là kem ly của bạn… bạn xem nhãn trước đã, lần trước hình như cũng nhầm à?"] }],
        opts: [
          ["不好意思，我点的是甜筒，不是圣代。", "Sorry, I ordered a cone, not a sundae.", "Xin lỗi, tôi gọi kem ốc quế chứ không phải kem ly.", true, ["A，不是B: the clearest way to point out a mix-up.", "A，不是B: cách rõ nhất để chỉ ra sự nhầm lẫn."]],
          ["这个好像不是我点的。", "I don't think this is what I ordered.", "Cái này hình như không phải tôi gọi."],
          ["您看一下，我的小票上是甜筒。", "Have a look: my receipt says cone.", "Anh/chị xem giúp, hoá đơn của tôi ghi kem ốc quế."],
        ],
        wrong: [
          ["圣代也行，你再给我十个。", "A sundae's fine, give me ten more.", "Kem ly cũng được, cho tôi thêm mười cái."],
          ["你是不是故意的？", "Did you do this on purpose?", "Bạn cố tình à?"],
          ["我不吃饭，我在减肥。", "I'm not eating, I'm on a diet.", "Tôi không ăn, tôi đang giảm cân."],
        ],
        v: [
          { npc: ["九十二号，你的圣代好了！", "Number 92, your sundae is ready!", "Số chín mươi hai, kem ly của bạn xong rồi!"], ok: ["啊？我看看……对不起，是我们弄错了。", "Huh? Let me look… sorry, our mistake.", "Hả? Để tôi xem… xin lỗi, bên tôi nhầm."] },
          {
            npc: ["给你，圣代，拿好。", "Here, a sundae.", "Đây, kem ly, cầm nhé."],
            ok: ["哎呀，真不好意思，我马上给你换。", "Oh, really sorry, I'll swap it right away.", "Ôi, thật xin lỗi, tôi đổi ngay."],
            say: [
              ["等一下，我要的是甜筒。", "Hang on, I wanted a cone.", "Khoan, tôi gọi kem ốc quế.", "direct"],
              ["这个不是我点的吧？", "This isn't what I ordered, is it?", "Cái này không phải tôi gọi đâu nhỉ?", "colloquial"],
              ["我的小票写的是甜筒。", "My receipt says cone.", "Hoá đơn của tôi ghi kem ốc quế.", "direct"],
            ],
          },
          {
            npc: ["九十二号的冰淇淋。", "Number 92's ice cream.", "Kem của số chín mươi hai."],
            ok: ["你说得对，我查一下订单。", "You're right, I'll check the order.", "Bạn nói đúng, tôi kiểm tra đơn."],
            say: [
              ["不好意思，应该是甜筒。", "Sorry, it should be a cone.", "Xin lỗi, đáng lẽ là kem ốc quế.", "polite"],
              ["我没有点圣代。", "I didn't order a sundae.", "Tôi không gọi kem ly.", "direct"],
              ["您看小票，是甜筒。", "See the receipt, it's a cone.", "Anh/chị xem hoá đơn, là kem ốc quế.", "polite"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["说明自己的订单", "Explain your order", "Giải thích đơn hàng"],
        bg: "mx_pickup",
        npc: N.staff,
        hot: MX("mx_pickup", "label", "screen", "bag"),
        opts: [
          ["我原本点的是一支甜筒和一杯少冰柠檬水，这是小票。", "I originally ordered a cone and a less-ice lemonade. Here's the receipt.", "Ban đầu tôi gọi một kem ốc quế và một nước chanh ít đá, đây là hoá đơn.", true, ["原本 (originally) + 实际上 (actually) frame a mix-up clearly.", "原本 (ban đầu) + 实际上 (thực tế) trình bày sự nhầm lẫn rõ ràng."]],
          ["订单上写着甜筒，可是实际上给了圣代。", "The order says cone, but I actually got a sundae.", "Đơn ghi kem ốc quế, nhưng thực tế lại đưa kem ly."],
          ["可能是号码弄错了，我是九十二号。", "Maybe the numbers got mixed up. I'm 92.", "Có thể nhầm số, tôi là số chín mươi hai."],
        ],
        wrong: [
          ["我不记得我点了什么，随便吧。", "I don't remember what I ordered, whatever.", "Tôi không nhớ đã gọi gì, sao cũng được."],
          ["订单是什么？我没有订单。", "What's an order? I don't have one.", "Đơn hàng là gì? Tôi không có đơn."],
          ["实际上我是老板。", "Actually I'm the boss.", "Thực ra tôi là ông chủ."],
        ],
        v: [
          { npc: ["你原来点的是什么？能给我看看订单吗？", "What did you order originally? Can I see the order?", "Ban đầu bạn gọi gì? Cho tôi xem đơn được không?"], ok: ["看到了，确实是甜筒，是我们弄错了。", "I see it: it was a cone. Our mistake.", "Thấy rồi, đúng là kem ốc quế, bên tôi nhầm."] },
          {
            npc: ["系统里九十二号是圣代啊……", "In the system number 92 is a sundae…", "Trong hệ thống số chín mươi hai là kem ly mà…"],
            ok: ["哦，我看到了，九十二号是甜筒，九十三号才是圣代。", "Oh, I see: 92 is the cone, 93 is the sundae.", "À, tôi thấy rồi, số chín mươi hai là kem ốc quế, chín mươi ba mới là kem ly."],
            say: [
              ["您看小票，原本是甜筒加柠檬水。", "See the receipt: it was a cone and a lemonade.", "Anh/chị xem hoá đơn, ban đầu là kem và nước chanh.", "formal"],
              ["订单是甜筒，实际上拿到圣代。", "The order's a cone; I actually got a sundae.", "Đơn là kem ốc quế, thực tế nhận kem ly.", "direct"],
              ["会不会是九十三号的？", "Could it be number 93's?", "Có khi nào là của số chín mươi ba?", "direct"],
            ],
          },
          {
            npc: ["麻烦说一下你的订单内容。", "Could you tell me what was in your order?", "Phiền bạn nói nội dung đơn của bạn."],
            ok: ["明白了，谢谢你说得这么清楚。", "Got it, thanks for being so clear.", "Hiểu rồi, cảm ơn bạn nói rõ thế."],
            say: [
              ["一支甜筒，一杯少冰柠檬水。", "One cone, one less-ice lemonade.", "Một kem ốc quế, một nước chanh ít đá.", "direct"],
              ["原本是甜筒，结果给了圣代。", "It was a cone, but I got a sundae.", "Ban đầu là kem ốc quế, kết quả đưa kem ly.", "direct"],
              ["我的号是九十二，可能弄混了。", "My number's 92, maybe it got mixed up.", "Số của tôi là chín mươi hai, có lẽ lẫn rồi.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["饮料不符合要求", "The drink isn't right", "Đồ uống không đúng yêu cầu"],
        bg: "mx_pickup",
        npc: N.maker,
        mood: "surprised",
        hot: MX("mx_pickup", "lemonade", "label", "straws"),
        opts: [
          ["不好意思，我要的是少冰，这杯冰好像很多。", "Sorry, I asked for less ice; this one seems to have a lot.", "Xin lỗi, tôi gọi ít đá, ly này hình như nhiều đá lắm.", true, ["好像 (seems) keeps it polite: you describe, you don't accuse.", "好像 (hình như) giữ lịch sự: bạn mô tả chứ không buộc tội."]],
          ["杯贴上写的是正常冰，不是少冰。", "The label says normal ice, not less ice.", "Nhãn ghi đá bình thường, không phải ít đá."],
          ["这杯有点太甜了，我点的是少糖。", "This is a bit too sweet; I ordered less sugar.", "Ly này hơi ngọt quá, tôi gọi ít đường."],
        ],
        wrong: [
          ["冰太多了，你们赔我一百块。", "Too much ice, pay me a hundred kuai.", "Nhiều đá quá, đền tôi một trăm tệ."],
          ["这杯很好，我很满意。", "This one's great, I'm very happy.", "Ly này rất tốt, tôi rất hài lòng."],
          ["你会说英语吗？我听不懂。", "Do you speak English? I don't understand.", "Bạn nói tiếng Anh được không? Tôi không hiểu."],
        ],
        v: [
          { npc: ["你的柠檬水，有什么问题吗？", "Your lemonade. Is something wrong?", "Nước chanh của bạn, có vấn đề gì à?"], ok: ["我看看杯贴……确实打成正常冰了，抱歉。", "Let me check the label… it was keyed in as normal ice. Sorry.", "Để tôi xem nhãn… đúng là nhập thành đá bình thường, xin lỗi."] },
          {
            npc: ["柠檬水好了，还有别的问题吗？", "Lemonade's ready. Anything else wrong?", "Nước chanh xong rồi, còn vấn đề gì nữa không?"],
            ok: ["是我做的时候没注意，不好意思。", "I didn't notice when I made it, sorry.", "Lúc làm tôi không để ý, xin lỗi."],
            say: [
              ["我点的是少冰，这杯冰太多了。", "I ordered less ice, this has too much.", "Tôi gọi ít đá, ly này nhiều đá quá.", "direct"],
              ["杯贴写错了，应该是少冰。", "The label's wrong, it should be less ice.", "Nhãn ghi sai, đáng lẽ là ít đá.", "direct"],
              ["喝起来很甜，不像少糖。", "It tastes very sweet, not like less sugar.", "Uống thấy ngọt lắm, không giống ít đường.", "direct"],
            ],
          },
          {
            npc: ["这杯是按你的要求做的吗？", "Was this made the way you asked?", "Ly này làm đúng yêu cầu của bạn chưa?"],
            ok: ["你说得对，我重新看一下。", "You're right, let me take another look.", "Bạn nói đúng, để tôi xem lại."],
            say: [
              ["不太对，我要少冰。", "Not quite, I wanted less ice.", "Chưa đúng lắm, tôi muốn ít đá.", "direct"],
              ["杯贴上是正常冰，我点的是少冰。", "The label says normal ice; I ordered less.", "Nhãn là đá bình thường, tôi gọi ít đá.", "direct"],
              ["有点甜，我要的是少糖。", "A bit sweet, I wanted less sugar.", "Hơi ngọt, tôi muốn ít đường.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["询问怎么处理", "Ask how to fix it", "Hỏi cách xử lý"],
        bg: "mx_pickup",
        npc: N.staff,
        hot: MX("mx_pickup", "lemonade", "cone", "screen"),
        opts: [
          ["请问可以重新做一杯吗？", "Could you remake it, please?", "Xin hỏi làm lại một ly được không?", true, ["重新做 = make again. 可以…吗 asks without demanding.", "重新做 = làm lại. 可以…吗 hỏi mà không đòi hỏi."]],
          ["甜筒能换一下吗？", "Could the cone be swapped?", "Đổi kem giúp được không?"],
          ["如果不方便重做，有别的办法吗？", "If remaking it is a hassle, is there another way?", "Nếu làm lại không tiện thì có cách khác không?"],
        ],
        wrong: [
          ["算了，我去投诉你们。", "Forget it, I'm filing a complaint.", "Thôi, tôi đi khiếu nại các bạn."],
          ["你们把店关了吧。", "Just close the shop.", "Các bạn đóng cửa tiệm đi."],
          ["我可以自己进去做吗？", "Can I go in and make it myself?", "Tôi vào tự làm được không?"],
        ],
        v: [
          { npc: ["真不好意思，你看怎么处理比较好？", "Really sorry. How would you like us to fix it?", "Thật xin lỗi, bạn thấy xử lý thế nào thì tốt?"], ok: ["可以，柠檬水重做一杯少冰的，甜筒马上换。", "Sure, I'll remake the lemonade with less ice and swap the cone now.", "Được, làm lại ly nước chanh ít đá, kem đổi ngay."] },
          {
            npc: ["我们可以给你换，也可以退钱。", "We can swap it or refund you.", "Bên mình có thể đổi hoặc hoàn tiền."],
            ok: ["好，大概三分钟。", "OK, about three minutes.", "Được, khoảng ba phút."],
            say: [
              ["麻烦重新做一杯吧。", "Please just remake it.", "Phiền làm lại một ly nhé.", "polite"],
              ["甜筒帮我换一下就行。", "Just swap the cone for me.", "Đổi giúp tôi cây kem là được.", "direct"],
              ["你们觉得怎么方便就怎么做。", "Whatever's easiest for you.", "Các bạn thấy cách nào tiện thì làm.", "warm"],
            ],
          },
          {
            npc: ["这是我们的错，你想怎么办？", "It's our mistake. What would you like?", "Lỗi của bên mình, bạn muốn thế nào?"],
            ok: ["没问题，我们马上处理。", "No problem, we'll deal with it now.", "Không vấn đề, bên mình xử lý ngay."],
            say: [
              ["能不能重做一杯少冰的？", "Could you remake one with less ice?", "Làm lại một ly ít đá được không?", "polite"],
              ["圣代换成甜筒就好。", "Just change the sundae to a cone.", "Đổi kem ly thành kem ốc quế là được.", "direct"],
              ["有别的办法也可以，我不着急。", "Another way is fine too, I'm not in a rush.", "Có cách khác cũng được, tôi không vội.", "warm"],
            ],
          },
        ],
      },
      {
        id: "e5",
        title: ["完成问题处理", "All sorted", "Xử lý xong"],
        bg: "mx_pickup",
        npc: N.staff,
        hot: MX("mx_pickup", "cone", "lemonade", "label", "bag"),
        remember: { mixue: { pastOrderIssue: "饮料做错" } },
        opts: [
          ["没问题了，谢谢你们这么快处理！", "All good now. Thanks for sorting it so quickly!", "Ổn rồi, cảm ơn các bạn xử lý nhanh thế!", true, ["Thank them for the fix: it leaves things on a good note.", "Cảm ơn vì đã xử lý: kết thúc vui vẻ."]],
          ["对了，这次是少冰。谢谢！", "Right, less ice this time. Thanks!", "Đúng rồi, lần này ít đá. Cảm ơn!"],
          ["没关系，谁都会忙中出错。", "No worries, anyone slips up when busy.", "Không sao, bận thì ai cũng có lúc nhầm."],
        ],
        wrong: [
          ["我还是不满意，再做十杯。", "I'm still not happy, make ten more.", "Tôi vẫn chưa hài lòng, làm thêm mười ly."],
          ["你们下次别这样了，我生气了。", "Don't do that again, I'm angry.", "Lần sau đừng như vậy nữa, tôi giận rồi."],
          ["这杯是谁的？我不要了。", "Whose is this? I don't want it.", "Ly này của ai? Tôi không lấy nữa."],
        ],
        v: [
          { npc: ["这是重新做的少冰柠檬水和甜筒，你再看看。", "Here's the remade less-ice lemonade and the cone. Have a look.", "Đây là nước chanh ít đá làm lại và kem ốc quế, bạn xem lại nhé."], ok: ["不客气，欢迎下次再来！", "You're welcome, come again!", "Không có gì, lần sau lại đến nhé!"] },
          {
            npc: ["都换好了，这次应该没问题了。", "All swapped. Should be fine this time.", "Đổi xong hết rồi, lần này chắc không sao."],
            ok: ["谢谢理解，慢走！", "Thanks for understanding, take care!", "Cảm ơn đã thông cảm, đi cẩn thận!"],
            say: [
              ["好了，谢谢你们！", "All good, thank you!", "Ổn rồi, cảm ơn các bạn!", "polite"],
              ["这次对了，少冰的。", "Right this time, less ice.", "Lần này đúng rồi, ít đá.", "direct"],
              ["没事，你们辛苦了。", "No worries, you work hard.", "Không sao, các bạn vất vả rồi.", "warm"],
            ],
          },
          {
            npc: ["再次抱歉！这次你看对不对？", "Sorry again! Is it right this time?", "Một lần nữa xin lỗi! Lần này bạn xem đúng chưa?"],
            ok: ["那就好，祝你今天开心！", "Good, have a nice day!", "Vậy thì tốt, chúc bạn một ngày vui!"],
            say: [
              ["对了，非常感谢！", "It's right, thanks so much!", "Đúng rồi, cảm ơn nhiều!", "polite"],
              ["没问题了，少冰刚好。", "All fine, less ice is just right.", "Ổn rồi, ít đá vừa đúng.", "direct"],
              ["别在意，忙的时候很正常。", "Don't worry, it happens when it's busy.", "Đừng bận tâm, lúc bận là bình thường.", "warm"],
            ],
          },
        ],
      },
    ],
  },
];
