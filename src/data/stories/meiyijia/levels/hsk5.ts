import type { ArcSrc } from "@/data/story/author";
import { CLERK, H } from "../zones";

/** HSK 5 · 精明消费与生活服务 Smart shopping: membership rules and a friend's list on a budget. */
export const MYJ_HSK5: ArcSrc[] = [
  {
    id: "arc1",
    title: ["成为美宜佳会员", "Becoming a Meiyijia Member", "Trở thành thành viên Meiyijia"],
    summary: ["The assistant pitches membership at checkout. Ask about points, sign-up, coupon thresholds and stacking, then decide if it's worth it.", "Nhân viên mời làm thành viên khi thanh toán. Hỏi về điểm, cách đăng ký, điều kiện phiếu giảm giá và cộng dồn ưu đãi, rồi quyết định có đáng không."],
    events: [
      {
        id: "e1",
        title: ["店员推荐会员", "The membership pitch", "Nhân viên mời làm thành viên"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@member_card", "pos", "wechat_pay"),
        services: { membership: "available" },
        flavor: ["Clerks in Guangdong often add 啦 or 噢 at the end of a sentence and may call you 靓仔 / 靓女 (Cantonese 'handsome / pretty'). Just recognise it; answer in Mandarin.", "Nhân viên ở Quảng Đông hay thêm 啦, 噢 cuối câu và có thể gọi bạn là 靓仔 / 靓女 (tiếng Quảng: 'anh đẹp trai / em xinh'). Chỉ cần nghe hiểu, trả lời bằng tiếng Phổ thông."],
        opts: [
          ["会员是怎么回事？我想先了解一下。", "What's the membership about? I'd like to understand it first.", "Thành viên là thế nào? Tôi muốn tìm hiểu trước.", true, ["是怎么回事 = 'what's the deal with…', a natural way to ask for the whole picture.", "是怎么回事 = '… là sao', cách tự nhiên để hỏi toàn bộ câu chuyện."]],
          ["办会员要花钱吗？", "Does joining cost anything?", "Làm thành viên có mất tiền không?"],
          ["谢谢，我考虑一下，先结账吧。", "Thanks, I'll think about it. Let's check out first.", "Cảm ơn, tôi suy nghĩ đã, thanh toán trước nhé."],
        ],
        replies: { 2: ["好，不急。结账的时候我再简单说两句。", "Sure, no rush. I'll tell you a bit more while you pay.", "Vâng, không vội. Lúc thanh toán tôi nói thêm vài câu."] },
        wrong: [
          ["我不想付钱，可以送我吗？", "I don't want to pay. Can you give it to me free?", "Tôi không muốn trả tiền, tặng tôi được không?"],
          ["你推荐一部好看的电影吧。", "Recommend me a good film.", "Gợi ý cho tôi một bộ phim hay đi."],
          ["我已经是你们的老板了。", "I'm already your boss.", "Tôi đã là ông chủ của các bạn rồi."],
        ],
        v: [
          { npc: ["你天天来，扫码办个会员吧，今天办还送积分噢。", "You're here every day, so scan to join? Sign up today and you get bonus points.", "Ngày nào bạn cũng ghé, quét mã làm thành viên nhé, đăng ký hôm nay còn được tặng điểm đấy."], ok: ["免费的啦，用手机号注册就行。", "It's free, just register with your phone number.", "Miễn phí mà, đăng ký bằng số điện thoại là được."] },
          { npc: ["您经常来吧？办个会员挺划算的。", "You come here a lot, right? Membership is good value.", "Anh/chị hay đến nhỉ? Làm thành viên khá lợi đấy."], ok: ["很简单，一分钟就办好。", "It's easy, done in a minute.", "Đơn giản lắm, một phút là xong."] },
          { npc: ["要不要顺便办个会员？下次买东西便宜点。", "Want to join while you're here? Things are cheaper next time.", "Có muốn tiện thể làm thành viên không? Lần sau mua rẻ hơn."], ok: ["不花钱的，主要是积分和会员价。", "It costs nothing; it's mainly points and member prices.", "Không tốn tiền, chủ yếu là tích điểm và giá thành viên."] },
        ],
      },
      {
        id: "e2",
        title: ["了解会员权益", "Ask about the perks", "Tìm hiểu quyền lợi"],
        bg: "myj_promo",
        npc: CLERK,
        hot: H("member_card", "coupon_qr", "promo_poster"),
        services: { membership: "available" },
        opts: [
          ["办会员有什么好处？", "What are the benefits of joining?", "Làm thành viên có lợi gì?", true],
          ["消费可以累积积分吗？", "Do purchases earn points?", "Mua hàng có tích điểm không?", false, ["累积积分 = accumulate points; 兑换 = redeem / exchange them.", "累积积分 = tích luỹ điểm; 兑换 = đổi điểm."]],
          ["积分可以兑换什么？", "What can points be redeemed for?", "Điểm có thể đổi được gì?"],
        ],
        wrong: [
          ["会员能免费吃一年吗？", "Do members eat free for a year?", "Thành viên được ăn miễn phí một năm à?"],
          ["会员可以帮我交房租吗？", "Can membership pay my rent?", "Thành viên có trả tiền nhà giúp tôi không?"],
          ["我不需要知道任何好处。", "I don't need to know any of the benefits.", "Tôi không cần biết lợi ích gì cả."],
        ],
        v: [
          { npc: ["会员的好处挺多的。", "Membership has quite a few perks.", "Thành viên có khá nhiều lợi ích."], ok: ["消费一块钱积一分，积分可以换饮料、纸巾这些。", "One point per yuan spent; points get you drinks, tissues and so on.", "Mỗi tệ tích một điểm, điểm đổi được đồ uống, khăn giấy, v.v."] },
          { npc: ["很多老顾客都办了。", "Lots of regulars have joined.", "Nhiều khách quen đều làm rồi."], ok: ["有会员价，生日当天还有券。", "There are member prices, and a coupon on your birthday.", "Có giá thành viên, ngày sinh nhật còn có phiếu giảm giá."] },
          { npc: ["我给您简单介绍一下。", "Let me give you a quick rundown.", "Để tôi giới thiệu ngắn gọn cho anh/chị."], ok: ["每周有会员日，部分商品打折。", "There's a weekly member day with discounts on some items.", "Mỗi tuần có ngày thành viên, một số món được giảm giá."] },
        ],
      },
      {
        id: "e3",
        title: ["注册会员", "Sign up", "Đăng ký thành viên"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@phone", "wechat_pay", "pos"),
        opts: [
          ["需要绑定手机号吗？", "Do I need to link a phone number?", "Có cần liên kết số điện thoại không?", true, ["绑定 = bind / link an account (phone, bank card, WeChat).", "绑定 = liên kết tài khoản (số điện thoại, thẻ ngân hàng, WeChat)."]],
          ["需要下载App吗？还是小程序就行？", "Do I need to download the app, or is the mini-program enough?", "Có cần tải app không, hay dùng mini app là được?"],
          ["注册要填身份证号码吗？", "Do I have to fill in my ID number to register?", "Đăng ký có phải điền số chứng minh thư không?"],
        ],
        wrong: [
          ["我要注册三个账号。", "I want to register three accounts.", "Tôi muốn đăng ký ba tài khoản."],
          ["能帮我买一张机票吗？", "Can you buy me a plane ticket?", "Mua giúp tôi một vé máy bay được không?"],
          ["我的手机号随便写一个吧。", "Just put down any random number for me.", "Số điện thoại của tôi cứ ghi bừa một số."],
        ],
        v: [
          { npc: ["注册很快的。", "Signing up is quick.", "Đăng ký nhanh lắm."], ok: ["对，用手机号注册，收个验证码就好。", "Yes, register with your phone number and enter the code you get.", "Đúng, đăng ký bằng số điện thoại, nhận mã xác nhận là xong."] },
          { npc: ["您扫一下这个码。", "Scan this code.", "Anh/chị quét mã này nhé."], ok: ["小程序就可以，不用下载App。", "The mini-program is enough, no need to download the app.", "Dùng mini app là được, không cần tải app."] },
          { npc: ["注册需要一点个人信息。", "You'll need a little personal info to sign up.", "Đăng ký cần một ít thông tin cá nhân."], ok: ["只要手机号，不需要身份证。", "Just your phone number, no ID needed.", "Chỉ cần số điện thoại, không cần chứng minh thư."] },
        ],
      },
      {
        id: "e4",
        title: ["领取优惠券", "Claim the coupon", "Nhận phiếu giảm giá"],
        bg: "myj_promo",
        npc: CLERK,
        hot: H("coupon_qr", "promo_expiry", "promo_rules"),
        opts: [
          ["这个优惠券有使用门槛吗？", "Does this coupon have a minimum spend?", "Phiếu giảm giá này có điều kiện sử dụng không?", true, ["门槛 (threshold) = the minimum spend; 无门槛 = no minimum.", "门槛 (ngưỡng) = mức chi tối thiểu; 无门槛 = không điều kiện."]],
          ["新人券满多少能用？", "How much do I need to spend to use the new-member coupon?", "Phiếu thành viên mới mua đủ bao nhiêu thì dùng được?"],
          ["这张券的有效期到什么时候？", "Until when is this coupon valid?", "Phiếu này có hiệu lực đến khi nào?"],
        ],
        wrong: [
          ["我能把券卖给别人吗？", "Can I sell the coupon to someone else?", "Tôi bán phiếu cho người khác được không?"],
          ["我要十张一样的券。", "I want ten of the same coupon.", "Tôi muốn mười phiếu giống nhau."],
          ["优惠券可以存进银行吗？", "Can I deposit the coupon in the bank?", "Phiếu giảm giá gửi ngân hàng được không?"],
        ],
        v: [
          { npc: ["注册成功了，送您一张新人券。", "You're registered. Here's a new-member coupon.", "Đăng ký thành công rồi, tặng anh/chị một phiếu thành viên mới."], ok: ["满二十减五，七天内有效。", "Five off when you spend twenty, valid for seven days.", "Đủ hai mươi giảm năm, có hiệu lực trong bảy ngày."] },
          { npc: ["券已经放到您的账户里了。", "The coupon's already in your account.", "Phiếu đã vào tài khoản của anh/chị rồi."], ok: ["有门槛的，满二十才能用。", "There's a minimum: you need to spend twenty.", "Có điều kiện, đủ hai mươi mới dùng được."] },
          { npc: ["新会员有几张券可以领。", "New members can claim a few coupons.", "Thành viên mới có mấy phiếu để nhận."], ok: ["这张满十五能用，那张没有门槛。", "This one works from fifteen; that one has no minimum.", "Phiếu này đủ mười lăm dùng được, phiếu kia không có điều kiện."] },
        ],
      },
      {
        id: "e5",
        title: ["使用会员优惠", "Use member deals", "Dùng ưu đãi thành viên"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@member_card", "pos", "receipt"),
        opts: [
          ["会员优惠可以和其他活动叠加吗？", "Can member discounts stack with other promotions?", "Ưu đãi thành viên có cộng dồn với chương trình khác được không?", true, ["叠加 = stack (deals on top of each other). 不能叠加 is printed on many coupons.", "叠加 = cộng dồn (ưu đãi chồng lên nhau). Nhiều phiếu in 不能叠加 (không cộng dồn)."]],
          ["会员价和满减能一起用吗？", "Can member prices and spend-and-save be used together?", "Giá thành viên và mua đủ giảm có dùng cùng lúc được không?"],
          ["哪种优惠对我最划算？", "Which deal is best value for me?", "Ưu đãi nào lợi nhất cho tôi?"],
        ],
        wrong: [
          ["既然是会员，那就不用付钱了吧？", "Since I'm a member, I don't have to pay, right?", "Đã là thành viên thì khỏi trả tiền nhỉ?"],
          ["请把我的积分都送给你。", "Please give all my points to you.", "Tặng hết điểm của tôi cho bạn đi."],
          ["会员可以带宠物进来吗？", "Can members bring pets in?", "Thành viên được dắt thú cưng vào không?"],
        ],
        v: [
          { npc: ["您现在是会员了，结账可以用会员价。", "You're a member now, so you get member prices at checkout.", "Giờ anh/chị là thành viên rồi, thanh toán được giá thành viên."], ok: ["会员价可以和满减一起用，但是优惠券不行。", "Member prices stack with spend-and-save, but the coupon doesn't.", "Giá thành viên dùng chung với mua đủ giảm được, nhưng phiếu thì không."] },
          { npc: ["系统会自动选一种最划算的。", "The system automatically picks the best deal.", "Hệ thống tự chọn loại lợi nhất."], ok: ["放心，会帮您算最省钱的。", "Don't worry, it'll work out the cheapest for you.", "Yên tâm, sẽ tính cách tiết kiệm nhất cho anh/chị."] },
          { npc: ["今天正好是会员日。", "Today happens to be member day.", "Hôm nay đúng ngày thành viên."], ok: ["会员日折扣不能再用券，只能选一个。", "Member-day discounts can't be combined with coupons; pick one.", "Giảm giá ngày thành viên không dùng chung với phiếu, chỉ chọn một."] },
        ],
      },
      {
        id: "e6",
        title: ["评估是否值得", "Decide if it's worth it", "Đánh giá có đáng không"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@member_card", "receipt", "bag"),
        opts: [
          ["我每周来好几次，办会员对我来说挺值的。", "I come several times a week, so membership is worth it for me.", "Tôi đến mấy lần mỗi tuần, làm thành viên khá đáng với tôi.", true],
          ["我不常来，积分可能用不上，不过办了也没损失。", "I don't come often, so I may not use the points, but joining costs nothing.", "Tôi không hay đến, điểm có khi không dùng tới, nhưng làm cũng chẳng mất gì."],
          ["我先用一个月看看，不合适再说。", "I'll try it for a month and see.", "Tôi dùng thử một tháng xem, không hợp thì tính sau."],
        ],
        wrong: [
          ["会员太复杂了，你们应该关门。", "Membership is too complicated, you should shut down.", "Thành viên phức tạp quá, các bạn nên đóng cửa đi."],
          ["我想把会员卡送给我的狗。", "I want to give my membership card to my dog.", "Tôi muốn tặng thẻ thành viên cho con chó của tôi."],
          ["我只是来借厕所的。", "I only came to use the toilet.", "Tôi chỉ đến mượn nhà vệ sinh thôi."],
        ],
        v: [
          { npc: ["您觉得这个会员值不值？", "Do you think the membership is worth it?", "Anh/chị thấy làm thành viên có đáng không?"], ok: ["您说得对，按自己的习惯来就好。", "You're right, it depends on your own habits.", "Anh/chị nói đúng, cứ theo thói quen của mình là được."] },
          { npc: ["很多人办了以后都说方便。", "Lots of people say it's handy after joining.", "Nhiều người làm rồi đều nói tiện."], ok: ["是啊，常来的话很划算。", "Yeah, it's good value if you come often.", "Đúng vậy, hay đến thì rất lợi."] },
          { npc: ["办不办都没关系，看您需要。", "Whether you join or not is fine, it's up to you.", "Làm hay không cũng được, tuỳ anh/chị cần."], ok: ["好的，有问题随时问我。", "Sure, ask me anytime if you have questions.", "Được, có gì cứ hỏi tôi."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["帮朋友买东西", "Shopping for a Friend", "Mua đồ giúp bạn"],
    summary: ["A friend's WeChat list and a 50-yuan budget: find each item, handle an out-of-stock flavour, compare sizes, stay under budget and double-check.", "Danh sách WeChat của bạn và ngân sách 50 tệ: tìm từng món, xử lý vị hết hàng, so sánh kích cỡ, giữ trong ngân sách và kiểm tra lại."],
    events: [
      {
        id: "e1",
        title: ["看懂购物清单", "Read the shopping list", "Đọc hiểu danh sách mua sắm"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@phone", "bag", "wechat_pay"),
        opts: [
          ["我朋友让我帮他买这些东西。", "My friend asked me to buy these things for him.", "Bạn tôi nhờ tôi mua giúp mấy thứ này.", true, ["让 + person + verb = have someone do something.", "让 + người + động từ = nhờ/bảo ai làm gì."]],
          ["你好，我在帮朋友买东西，清单在手机上。", "Hi, I'm shopping for a friend; the list is on my phone.", "Chào bạn, tôi đang mua đồ giúp bạn, danh sách ở trên điện thoại."],
          ["能帮我看看这些东西你们店里都有吗？", "Could you check whether you have all of these?", "Xem giúp tôi cửa hàng có đủ mấy thứ này không?"],
        ],
        wrong: [
          ["我朋友说你欠他钱。", "My friend says you owe him money.", "Bạn tôi nói bạn nợ tiền anh ấy."],
          ["这些东西我一样都不需要。", "I don't need any of these.", "Mấy thứ này tôi chẳng cần món nào."],
          ["我没有手机，你帮我给朋友打个电话吧。", "I don't have a phone, call my friend for me.", "Tôi không có điện thoại, bạn gọi cho bạn tôi giúp nhé."],
        ],
        v: [
          { npc: ["您好，买点什么？", "Hi, what are you after?", "Chào anh/chị, mua gì ạ?"], ok: ["好，我看看清单。", "OK, let me see the list.", "Được, để tôi xem danh sách."] },
          { npc: ["要买的东西多吗？", "Got a lot to buy?", "Có nhiều đồ cần mua không?"], ok: ["五样东西，我们一样一样找。", "Five things. Let's find them one by one.", "Năm món, mình tìm từng món một."] },
          { npc: ["需要帮忙吗？看您一直在看手机。", "Need a hand? You've been looking at your phone a while.", "Cần giúp không? Thấy anh/chị cứ nhìn điện thoại mãi."], ok: ["没问题，清单给我看一下。", "No problem, show me the list.", "Không vấn đề, cho tôi xem danh sách."] },
        ],
      },
      {
        id: "e2",
        title: ["寻找指定商品", "Find a specific item", "Tìm món được chỉ định"],
        bg: "myj_drinks",
        npc: CLERK,
        hot: H("lemon_tea", "ice_tea", "water"),
        prop: { type: "store_explore", prompt: ["First item on the list: 柠檬茶 (lemon tea). Walk the zones and find it.", "Món đầu trong danh sách: 柠檬茶 (trà chanh). Đi các khu và tìm nó."], zone: "myj_storefront", targets: ["lemon_tea"] },
        opts: [
          ["请问，柠檬茶放在哪儿？我找了半天没找到。", "Excuse me, where's the lemon tea? I've looked for ages.", "Xin hỏi, trà chanh để ở đâu? Tôi tìm mãi không thấy.", true, ["Verb + 了半天 = did it for ages (with mild frustration).", "Động từ + 了半天 = làm mãi (hơi bực mình)."]],
          ["你们有柠檬茶吗？在哪个冷柜？", "Do you have lemon tea? Which fridge is it in?", "Có trà chanh không? Ở tủ lạnh nào?"],
          ["麻烦您帮我找一下柠檬茶。", "Could you help me find the lemon tea?", "Phiền anh/chị tìm giúp tôi trà chanh."],
        ],
        wrong: [
          ["我自己去仓库拿吧。", "I'll go grab it from the stockroom myself.", "Tôi tự vào kho lấy vậy."],
          ["我想退昨天的电影票。", "I want to refund yesterday's movie ticket.", "Tôi muốn trả vé xem phim hôm qua."],
          ["柠檬茶我朋友不喝，我也不找。", "My friend doesn't drink lemon tea, so I won't look.", "Bạn tôi không uống trà chanh, tôi cũng không tìm."],
        ],
        v: [
          { npc: ["找什么呢？我帮您找。", "What are you looking for? I'll help.", "Tìm gì vậy? Để tôi tìm giúp."], ok: ["柠檬茶在冷柜最下面一排，靠右。", "Lemon tea is on the bottom row of the fridge, on the right.", "Trà chanh ở hàng dưới cùng của tủ lạnh, phía bên phải."] },
          { npc: ["这边东西多，不好找吧？", "Lots of stuff here, hard to find, huh?", "Bên này nhiều đồ, khó tìm nhỉ?"], ok: ["在饮料冷柜最下面，那排黄色的就是。", "Bottom of the drinks fridge, that yellow row.", "Ở dưới cùng tủ đồ uống, hàng màu vàng đó."] },
          { npc: ["您要的东西在哪个区，我告诉您。", "Tell me what you need and I'll say which section.", "Anh/chị cần gì, tôi chỉ cho ở khu nào."], ok: ["饮料在冷柜，柠檬茶在最下面。", "Drinks are in the fridge; lemon tea is at the bottom.", "Đồ uống ở tủ lạnh, trà chanh ở dưới cùng."] },
        ],
      },
      {
        id: "e3",
        title: ["选择替代商品", "Choose a substitute", "Chọn món thay thế"],
        bg: "myj_snacks",
        npc: CLERK,
        mood: "surprised",
        hot: H("chips_spicy", "chips", "spicy_strip"),
        opts: [
          ["有没有类似的款式？", "Do you have anything similar?", "Có loại nào tương tự không?", true, ["类似 = similar; 款式 = style/model (of a product).", "类似 = tương tự; 款式 = kiểu, mẫu (sản phẩm)."]],
          ["麻辣味的没了，原味的也可以吗？", "No mala flavour left. Would the original do?", "Hết vị cay tê rồi, vị nguyên bản có được không?"],
          ["那有没有别的辣的零食？", "Then any other spicy snacks?", "Vậy có món ăn vặt cay nào khác không?"],
        ],
        wrong: [
          ["你们怎么什么都没有？真差劲！", "How come you have nothing? Pathetic!", "Sao cái gì cũng không có vậy? Tệ thật!"],
          ["那我要五十包原味的。", "Then I'll take fifty bags of original.", "Vậy tôi lấy năm mươi gói vị nguyên bản."],
          ["没关系，我朋友不吃饭。", "It's fine, my friend doesn't eat.", "Không sao, bạn tôi không ăn cơm."],
        ],
        v: [
          { npc: ["不好意思，麻辣味薯片卖完了。", "Sorry, the mala chips are sold out.", "Xin lỗi, khoai tây chiên vị cay tê bán hết rồi."], ok: ["原味的有，辣条也是辣的，可以问问您朋友。", "We have original, and spicy strips are spicy too. Maybe ask your friend.", "Có vị nguyên bản, que cay cũng cay, anh/chị hỏi bạn thử xem."] },
          { npc: ["这个口味最近断货了。", "That flavour has been out of stock lately.", "Vị này dạo gần đây hết hàng."], ok: ["这款香辣的口味很接近，您看看。", "This hot-and-spicy one is very close, take a look.", "Loại cay thơm này vị rất giống, anh/chị xem thử."] },
          { npc: ["麻辣的明天才到货啦。", "The mala ones won't arrive until tomorrow.", "Vị cay tê mai mới có hàng."], ok: ["可以先发个微信问您朋友要不要换。", "You could WeChat your friend first and ask about swapping.", "Anh/chị có thể nhắn WeChat hỏi bạn có muốn đổi không."] },
        ],
      },
      {
        id: "e4",
        title: ["确认商品规格", "Check the size", "Xác nhận quy cách"],
        bg: "myj_daily",
        npc: CLERK,
        hot: H("shampoo", "shampoo_small", "tissue"),
        opts: [
          ["这个和那个有什么区别？", "What's the difference between this and that?", "Cái này và cái kia khác nhau gì?", true],
          ["有没有小包装的？", "Is there a smaller pack?", "Có loại đóng gói nhỏ không?"],
          ["这两种洗发水，除了大小，还有什么不一样？", "Apart from size, how are these two shampoos different?", "Hai loại dầu gội này, ngoài kích cỡ còn khác gì không?", false, ["除了…还… = besides …, also …", "除了…还… = ngoài … ra còn …"]],
        ],
        wrong: [
          ["洗发水能喝吗？", "Can you drink shampoo?", "Dầu gội uống được không?"],
          ["我想买一台洗衣机。", "I'd like to buy a washing machine.", "Tôi muốn mua một cái máy giặt."],
          ["我不知道我朋友叫什么。", "I don't know my friend's name.", "Tôi không biết bạn tôi tên gì."],
        ],
        v: [
          { npc: ["洗发水有两种规格。", "The shampoo comes in two sizes.", "Dầu gội có hai quy cách."], ok: ["大瓶两百毫升，小瓶是旅行装，五十毫升。", "The big one is 200 ml; the small one is travel size, 50 ml.", "Chai lớn hai trăm mi-li-lít, chai nhỏ là loại du lịch, năm mươi mi-li-lít."] },
          { npc: ["您朋友要哪个牌子的？", "Which brand does your friend want?", "Bạn anh/chị muốn hãng nào?"], ok: ["同一个牌子，就是大小不一样。", "Same brand, just different sizes.", "Cùng một hãng, chỉ khác kích cỡ."] },
          { npc: ["这两种是一样的产品。", "These two are the same product.", "Hai loại này là cùng một sản phẩm."], ok: ["效果一样，小的适合出门带。", "Same effect; the small one is handy for trips.", "Công dụng như nhau, chai nhỏ tiện mang đi."] },
        ],
      },
      {
        id: "e5",
        title: ["预算不够了", "Over budget", "Vượt ngân sách"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@shampoo", "pos", "receipt"),
        opts: [
          ["有没有便宜一点的替代品？", "Is there a cheaper alternative?", "Có món thay thế rẻ hơn không?", true],
          ["我想控制在五十块以内。", "I want to keep it under fifty.", "Tôi muốn giữ trong vòng năm mươi tệ.", false, ["控制在…以内 = keep within …, the standard budget phrase.", "控制在…以内 = giữ trong vòng …, cụm từ chuẩn khi nói về ngân sách."]],
          ["把大瓶洗发水换成旅行装吧，这样应该够了。", "Swap the big shampoo for the travel size; that should do it.", "Đổi chai dầu gội lớn sang loại du lịch đi, như vậy chắc đủ."],
        ],
        wrong: [
          ["没关系，超出的钱你帮我付吧。", "No worries, you pay the extra for me.", "Không sao, phần vượt bạn trả giúp tôi nhé."],
          ["我朋友说钱不是问题，你多收点。", "My friend says money's no issue, charge more.", "Bạn tôi nói tiền không thành vấn đề, bạn cứ thu thêm."],
          ["那我把清单撕了吧。", "Then I'll just tear up the list.", "Vậy tôi xé danh sách luôn."],
        ],
        v: [
          { npc: ["一共五十九块五。", "That's fifty-nine fifty in total.", "Tổng cộng năm mươi chín tệ rưỡi."], ok: ["换成旅行装，一共四十三块五，没超。", "With the travel size it's forty-three fifty, under budget.", "Đổi sang loại du lịch, tổng bốn mươi ba tệ rưỡi, không vượt."] },
          { npc: ["超过五十了哦，要不要换一下？", "That's over fifty. Want to swap something?", "Vượt năm mươi rồi đấy, có muốn đổi không?"], ok: ["这样就在预算里了。", "That brings it within budget.", "Vậy là nằm trong ngân sách rồi."] },
          { npc: ["您朋友给的预算是多少？", "What budget did your friend give you?", "Bạn anh/chị cho ngân sách bao nhiêu?"], ok: ["那我们换个小一点的，就够了。", "Then let's swap to a smaller one, and it'll fit.", "Vậy mình đổi sang loại nhỏ hơn là đủ."] },
        ],
      },
      {
        id: "e6",
        title: ["最后核对清单", "Final check", "Kiểm tra lại danh sách"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("receipt", "bag", "goods@lemon_tea"),
        opts: [
          ["麻烦帮我核对一下。", "Would you mind checking it with me?", "Phiền bạn đối chiếu giúp tôi.", true, ["核对 = check one thing against another (list vs bag, receipt vs total).", "核对 = đối chiếu (danh sách với túi đồ, hoá đơn với tổng tiền)."]],
          ["我们一起对一下：柠檬茶两瓶、薯片、洗发水、纸巾、冰淇淋。", "Let's check together: two lemon teas, chips, shampoo, tissues, ice cream.", "Mình cùng đối chiếu: hai chai trà chanh, khoai tây chiên, dầu gội, khăn giấy, kem."],
          ["能给我一张小票吗？我要给朋友看。", "Can I have a receipt? I need to show my friend.", "Cho tôi một hoá đơn được không? Tôi cần cho bạn xem."],
        ],
        wrong: [
          ["不用核对了，少了就少了吧。", "No need to check; if something's missing, so be it.", "Khỏi đối chiếu, thiếu thì thôi."],
          ["我要把清单发给你们老板。", "I'm sending the list to your boss.", "Tôi sẽ gửi danh sách cho ông chủ các bạn."],
          ["冰淇淋帮我放到明天再吃。", "Keep the ice cream for me until tomorrow.", "Giữ kem giúp tôi đến mai ăn."],
        ],
        v: [
          { npc: ["东西都在这儿了。", "Everything's here.", "Đồ đều ở đây cả rồi."], ok: ["五样都齐了，小票给您。", "All five are here. Here's your receipt.", "Đủ cả năm món, hoá đơn của anh/chị đây."] },
          { npc: ["要不要再看一遍？", "Want to go over it again?", "Có muốn xem lại lần nữa không?"], ok: ["对，都没问题。", "Right, it's all fine.", "Đúng, đều ổn cả."] },
          { npc: ["冰淇淋我单独装一个袋子。", "I'll bag the ice cream separately.", "Kem tôi để riêng một túi."], ok: ["核对好了，一共四十三块五。", "All checked: forty-three fifty in total.", "Đối chiếu xong, tổng cộng bốn mươi ba tệ rưỡi."] },
        ],
      },
    ],
  },
];
