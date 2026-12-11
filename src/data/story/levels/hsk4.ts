import type { ArcSrc } from "../author";

/** HSK 4 · Managing a complete dining experience. */
export const HSK4: ArcSrc[] = [
  {
    id: "arc1",
    title: ["周五晚高峰与免费美甲", "Friday Night Rush & Free Manicure", "Giờ cao điểm tối thứ Sáu và làm móng miễn phí"],
    summary: ["Handle a long Friday queue and book the famous free lobby manicure or shoe shine.", "Xử lý hàng chờ dài tối thứ Sáu và đặt làm móng hoặc đánh giày miễn phí ở sảnh."],
    events: [
      {
        id: "e1",
        title: ["高峰排队", "Peak-hour queue", "Xếp hàng giờ cao điểm"],
        bg: "entrance_facade",
        npc: "greeter_xiaolin",
        hot: ["kiosk:取号机", "door:门口", "snack:小吃"],
        opts: [
          ["前面还有多少桌？大概要等多长时间？", "How many tables are ahead, and roughly how long will we wait?", "Phía trước còn bao nhiêu bàn? Đại khái phải đợi bao lâu?", true],
          ["如果我们先去逛逛，过号了怎么办？", "If we go for a walk first, what happens if we miss our number?", "Nếu chúng tôi đi dạo trước mà lỡ số thì sao?", true, ["Haidilao usually lets you rejoin a few numbers later if you miss your call. Asking first is smart.", "Haidilao thường cho xếp lại sau vài số nếu bạn lỡ lượt. Hỏi trước là khôn ngoan."]],
          ["能不能快一点？", "Can you make it any faster?", "Nhanh hơn được không?"],
        ],
        v: [
          { npc: ["周五晚上人特别多，现在要排一个小时左右。", "Friday nights are really busy. The wait is about an hour right now.", "Tối thứ Sáu đông lắm, giờ phải xếp khoảng một tiếng."], ok: ["前面还有十八桌，您可以用手机看叫号进度。", "There are eighteen tables ahead; you can follow the queue on your phone.", "Phía trước còn mười tám bàn, anh/chị có thể xem tiến độ gọi số trên điện thoại."] },
          { npc: ["不好意思，今天是周末，等位时间比较长。", "Sorry, it's the weekend, so the wait is fairly long.", "Xin lỗi, hôm nay cuối tuần nên thời gian chờ khá lâu."], ok: ["过号的话，告诉我们一声，可以往后顺延三桌。", "If you miss it, just tell us and we can push you back three tables.", "Nếu lỡ số, báo chúng tôi một tiếng, có thể lùi lại ba bàn."] },
          { npc: ["您好，今晚的等位已经排到B区了。", "Hello, tonight's queue has already reached section B.", "Xin chào, hàng chờ tối nay đã đến khu B rồi."], ok: ["别担心，扫这个码，快到的时候会提醒您。", "Don't worry, scan this code and it'll remind you when you're close.", "Đừng lo, quét mã này, sắp đến lượt sẽ có nhắc nhở."] },
        ],
      },
      {
        id: "e2",
        title: ["免费美甲", "Free manicure", "Làm móng miễn phí"],
        bg: "entrance_facade",
        npc: "greeter_xiaolin",
        hot: ["snack:美甲", "kiosk:擦鞋", "lantern:灯笼"],
        opts: [
          ["听说这里可以免费美甲，现在还能预约吗？", "I heard there's a free manicure here. Can I still book one now?", "Nghe nói ở đây làm móng miễn phí, giờ còn đặt được không?", true],
          ["我想擦一下鞋，可以吗？", "I'd like my shoes shined. Is that possible?", "Tôi muốn đánh giày, được không?", true],
          ["美甲要多长时间？会不会错过叫号？", "How long does a manicure take? Will I miss my number?", "Làm móng mất bao lâu? Có lỡ số không?"],
        ],
        v: [
          { npc: ["等位的时候，您可以做个美甲或者擦鞋，都是免费的。", "While you wait, you can get a manicure or a shoe shine. Both free.", "Trong lúc đợi, anh/chị có thể làm móng hoặc đánh giày, đều miễn phí."], ok: ["可以，我帮您登记，大概二十分钟。", "Sure, I'll sign you up. It takes about twenty minutes.", "Được, tôi đăng ký giúp, khoảng hai mươi phút."] },
          { npc: ["我们的美甲师今天有空位，您有兴趣吗？", "Our nail artist has a free slot today. Interested?", "Thợ làm móng hôm nay còn chỗ, anh/chị có hứng thú không?"], ok: ["放心，叫到号我们会来找您。", "Don't worry, we'll come and find you when your number's called.", "Yên tâm, đến số chúng tôi sẽ tới tìm anh/chị."] },
          { npc: ["等着无聊的话，那边有美甲和擦鞋服务。", "If you're bored waiting, there's a manicure and shoe-shine service over there.", "Đợi chán thì bên kia có dịch vụ làm móng và đánh giày."], ok: ["好的，前面还有一位，马上就到您。", "OK, there's one person ahead, you'll be up soon.", "Vâng, còn một người nữa, sắp đến lượt anh/chị."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["火候与口感", "Cooking Times & Texture Rules", "Thời gian nhúng và độ giòn"],
    summary: ["Learn the 15-second 七上八下 dipping for beef tripe and the 3-second rule for crispy tofu rolls.", "Học cách nhúng 七上八下 15 giây cho sách bò và quy tắc 3 giây cho cuốn đậu hũ giòn."],
    events: [
      {
        id: "e1",
        title: ["七上八下", "Seven up, eight down", "Bảy lên tám xuống"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["plate_l:捞派毛肚", "pot:清油麻辣锅", "item:筷子"],
        opts: [
          ["毛肚要涮多久？是不是七上八下？", "How long do I dip the tripe? Is it 'seven up, eight down'?", "Sách bò nhúng bao lâu? Có phải bảy lên tám xuống không?", true, ["七上八下: dip the tripe in and out about 15 seconds so it stays crunchy.", "七上八下: nhúng lên xuống khoảng 15 giây để sách bò giòn."]],
          ["煮久一点会不会更好吃？", "Will it taste better if I cook it longer?", "Nấu lâu hơn có ngon hơn không?"],
          ["你可以帮我涮一下吗？", "Could you dip it for me?", "Bạn nhúng giúp tôi được không?"],
        ],
        v: [
          { npc: ["您的捞派毛肚来了，知道怎么涮吗？", "Your Haidilao beef tripe is here. Do you know how to cook it?", "Sách bò Haidilao đến rồi, anh/chị biết nhúng thế nào không?"], ok: ["对！十五秒左右，脆脆的最好吃。", "Right! About fifteen seconds. Crunchy is the best.", "Đúng! Khoảng mười lăm giây, giòn giòn là ngon nhất."] },
          { npc: ["毛肚千万别煮太久，会变老的。", "Whatever you do, don't cook the tripe too long, it gets tough.", "Sách bò đừng nấu lâu quá, sẽ bị dai."], ok: ["没错，夹起来放下七八次就熟了。", "Exactly, lift it and drop it seven or eight times and it's done.", "Chính xác, gắp lên thả xuống bảy tám lần là chín."] },
          { npc: ["我们这儿吃毛肚有个口诀，您听说过吗？", "We have a little rhyme for eating tripe here. Heard of it?", "Ở đây ăn sách bò có câu thần chú, anh/chị nghe chưa?"], ok: ["您真内行！来，我数给您听。", "You really know your stuff! Here, I'll count for you.", "Anh/chị sành thật! Nào, tôi đếm cho anh/chị nghe."] },
        ],
      },
      {
        id: "e2",
        title: ["响铃卷三秒", "Three seconds for tofu rolls", "Cuốn đậu hũ ba giây"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["plate_r:响铃卷", "pot:清油麻辣锅", "plate_l:捞派毛肚"],
        opts: [
          ["响铃卷是不是放进去三秒就拿出来？", "Do the tofu rolls come out after just three seconds?", "Cuốn đậu hũ có phải cho vào ba giây là vớt ra không?", true],
          ["为什么叫响铃卷？", "Why is it called 'ringing bell roll'?", "Sao lại gọi là 响铃卷?"],
          ["我喜欢软一点的，可以煮久一点吗？", "I like them softer. Can I cook them longer?", "Tôi thích mềm hơn, nấu lâu hơn được không?"],
        ],
        v: [
          { npc: ["响铃卷很特别，吃法跟别的菜不一样。", "Tofu rolls are special; you eat them differently from other dishes.", "Cuốn đậu hũ đặc biệt lắm, cách ăn khác các món khác."], ok: ["对，三秒就好，咬起来还是脆的。", "Yes, three seconds is enough. They're still crispy when you bite.", "Đúng, ba giây là được, cắn vẫn còn giòn."] },
          { npc: ["这个响铃卷要快，不然就软了。", "You have to be quick with these, or they go soft.", "Cuốn này phải nhanh tay, không thì mềm mất."], ok: ["因为咬下去会咔嚓响，像铃铛一样！", "Because it crackles when you bite, like a little bell!", "Vì cắn vào kêu rôm rốp như tiếng chuông!"] },
          { npc: ["您试过响铃卷吗？很多人第一次都煮过头了。", "Have you tried tofu rolls? Lots of people overcook them the first time.", "Anh/chị thử cuốn đậu hũ chưa? Nhiều người lần đầu nấu quá tay."], ok: ["当然可以，吸满汤汁也很好吃。", "Of course, they're tasty soaked with broth too.", "Tất nhiên rồi, ngấm nước lẩu cũng ngon."] },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["功夫捞面", "Kung Fu Noodle Dance", "Múa mì kung fu"],
    summary: ["Order 捞派捞面, choose wide or thin noodles and react to the live noodle show.", "Gọi mì múa, chọn sợi bản to hay sợi nhỏ và phản ứng với màn biểu diễn."],
    events: [
      {
        id: "e1",
        title: ["宽面还是细面", "Wide or thin?", "Sợi to hay sợi nhỏ?"],
        bg: "noodle_stage",
        npc: "noodle_master_wang",
        hot: ["noodles:捞面", "pot:番茄锅", "sign:表演"],
        opts: [
          ["我要宽面，吃起来比较有嚼劲。", "Wide noodles for me, they're chewier.", "Tôi lấy sợi to, ăn dai hơn.", true],
          ["细面吧，容易入味。", "Thin ones, they soak up the flavour easily.", "Sợi nhỏ đi, dễ thấm vị.", true],
          ["有什么区别？", "What's the difference?", "Khác nhau thế nào?"],
        ],
        v: [
          { npc: ["您点的捞面，要宽面还是细面？", "Your noodles: wide or thin?", "Mì của anh/chị, sợi to hay sợi nhỏ?"], ok: ["好嘞！看我给您露一手！", "You got it! Watch me show you a trick or two!", "Được luôn! Xem tôi trổ tài nhé!"] },
          { npc: ["师傅来了！宽的细的，您挑一个。", "The master's here! Wide or thin, take your pick.", "Sư phụ đến rồi! Sợi to sợi nhỏ, chọn một nhé."], ok: ["好眼光！准备好，表演开始！", "Good eye! Get ready, the show begins!", "Có mắt chọn đấy! Chuẩn bị, biểu diễn bắt đầu!"] },
          { npc: ["面已经揉好了，您喜欢粗一点还是细一点？", "The dough's ready. Do you like it thicker or thinner?", "Bột nhào xong rồi, anh/chị thích to hay nhỏ?"], ok: ["没问题，往后站一点，小心面甩到您！", "No problem. Step back a little, careful the noodle doesn't hit you!", "Không vấn đề, lùi lại chút, cẩn thận mì quăng trúng!"] },
        ],
      },
      {
        id: "e2",
        title: ["看表演", "Watch the show", "Xem biểu diễn"],
        bg: "noodle_stage",
        npc: "noodle_master_wang",
        hot: ["noodles:捞面", "plate_l:捞派捞面", "lantern:灯笼"],
        opts: [
          ["哇，太厉害了！师傅，您练了多久？", "Wow, amazing! Master, how long did you practise?", "Oa, giỏi quá! Sư phụ luyện bao lâu rồi ạ?", true, ["Asking about practice is a warm compliment in Chinese culture.", "Hỏi về thời gian luyện tập là cách khen tinh tế trong văn hoá Trung Hoa."]],
          ["可以再来一次吗？我想拍个视频。", "Can you do it once more? I want to film it.", "Làm lại lần nữa được không? Tôi muốn quay video."],
          ["好漂亮！面不会断吗？", "So beautiful! Doesn't the noodle break?", "Đẹp quá! Mì không đứt à?"],
        ],
        v: [
          { npc: ["怎么样？这一招叫“金龙出海”！", "How's that? This move is called 'Golden Dragon Leaves the Sea'!", "Thế nào? Chiêu này gọi là 'Rồng vàng ra biển'!"], ok: ["哈哈，练了两年多，每天都要练！", "Haha, over two years, practising every day!", "Ha ha, luyện hơn hai năm, ngày nào cũng tập!"] },
          { npc: ["看好了！面要飞起来了！", "Watch closely! The noodle's about to fly!", "Nhìn kỹ nhé! Mì sắp bay rồi!"], ok: ["谢谢捧场！面拉得越长，祝您越长寿！", "Thanks for cheering! The longer the noodle, the longer your life!", "Cảm ơn đã cổ vũ! Mì càng dài, chúc anh/chị càng sống lâu!"] },
          { npc: ["好，表演结束，面给您放锅里了！", "And that's the show! Your noodles are in the pot!", "Xong màn biểu diễn, mì đã cho vào nồi rồi!"], ok: ["当然可以，再给您来一段！", "Of course, here's an encore!", "Tất nhiên, diễn thêm một đoạn nữa nhé!"] },
        ],
      },
    ],
  },
  {
    id: "arc4",
    title: ["少上了一道菜", "Missing Dish Recovery", "Thiếu một món"],
    summary: ["Politely point out a missing plate of pork collar and accept a complimentary fruit platter.", "Lịch sự báo thiếu đĩa thịt nạc vai và nhận đĩa trái cây xin lỗi."],
    events: [
      {
        id: "e1",
        title: ["猪梅花肉还没上", "The pork collar hasn't come", "Thịt nạc vai chưa lên"],
        mood: "surprised",
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["tablet:点餐平板", "plate_l:猪梅花肉", "pot:鸳鸯锅"],
        opts: [
          ["不好意思，我们点的猪梅花肉好像还没上。", "Sorry, it looks like the pork collar we ordered hasn't arrived yet.", "Xin lỗi, hình như món thịt nạc vai chúng tôi gọi chưa lên.", true, ["好像 (it seems) softens a complaint so nobody loses face.", "好像 (hình như) làm lời phàn nàn nhẹ nhàng, không ai mất mặt."]],
          ["我们的菜少了一个。", "We're missing a dish.", "Chúng tôi thiếu một món."],
          ["猪梅花肉怎么还没来？", "Why hasn't the pork collar come yet?", "Sao thịt nạc vai mãi chưa lên?"],
        ],
        v: [
          { npc: ["菜都上齐了吗？还需要什么？", "Is everything here? Do you need anything else?", "Món lên đủ chưa ạ? Anh/chị cần gì nữa không?"], ok: ["非常抱歉！我马上去催，五分钟内给您上。", "I'm so sorry! I'll chase it right away, it'll be here in five minutes.", "Thành thật xin lỗi! Tôi đi giục ngay, năm phút nữa sẽ lên."] },
          { npc: ["您好，菜的味道还可以吗？", "Hi, is everything tasting all right?", "Xin chào, món ăn vừa miệng không ạ?"], ok: ["是我们的疏忽，我查一下……确实漏了，马上补上。", "That's our oversight. Let me check… yes, it was missed. Coming right up.", "Là sơ suất của chúng tôi, để tôi kiểm tra… đúng là bị sót, sẽ bổ sung ngay."] },
          { npc: ["请问还有菜没上吗？", "Is there still a dish that hasn't come?", "Còn món nào chưa lên không ạ?"], ok: ["对不起让您久等了，我去厨房看看。", "Sorry to keep you waiting, I'll go check the kitchen.", "Xin lỗi để anh/chị đợi lâu, tôi xuống bếp xem."] },
        ],
      },
      {
        id: "e2",
        title: ["送果盘道歉", "An apology fruit platter", "Đĩa trái cây xin lỗi"],
        bg: "dining_booth",
        npc: "manager_zhou",
        hot: ["plate_r:果盘", "plate_l:猪梅花肉", "lantern:灯笼"],
        opts: [
          ["没关系，你们太客气了，谢谢！", "It's fine, you're too kind, thank you!", "Không sao, các bạn khách sáo quá, cảm ơn!", true, ["Accept the gift graciously; refusing could make the manager feel worse.", "Hãy nhận quà vui vẻ; từ chối có thể khiến quản lý thấy áy náy hơn."]],
          ["哇，有果盘！谢谢店长。", "Wow, a fruit platter! Thank you, manager.", "Oa, có đĩa trái cây! Cảm ơn quản lý."],
          ["不用送了，下次注意就好。", "No need for a gift, just be careful next time.", "Không cần tặng đâu, lần sau chú ý là được."],
        ],
        v: [
          { npc: ["刚才上菜慢了，真不好意思，这个果盘送给您。", "Sorry the dish was slow just now. This fruit platter is on us.", "Vừa rồi lên món chậm, thật ngại quá, đĩa trái cây này tặng anh/chị."], ok: ["应该的，祝您用餐愉快！", "It's the least we can do. Enjoy your meal!", "Đó là điều nên làm, chúc anh/chị ngon miệng!"] },
          { npc: ["我是今天的店长，刚才的事向您道歉。", "I'm today's manager. I apologise for what happened.", "Tôi là quản lý hôm nay, xin lỗi anh/chị về chuyện vừa rồi."], ok: ["谢谢您的理解，有问题随时叫我。", "Thank you for understanding. Call me anytime.", "Cảm ơn anh/chị đã thông cảm, có gì cứ gọi tôi."] },
          { npc: ["给您添麻烦了，送一份水果，一点心意。", "Sorry for the trouble. Here's some fruit, a small gesture.", "Đã làm phiền anh/chị, tặng một phần trái cây, chút lòng thành."], ok: ["您真大方，下次一定做得更好！", "You're very generous. We'll definitely do better next time!", "Anh/chị thật rộng lượng, lần sau nhất định làm tốt hơn!"] },
        ],
      },
    ],
  },
  {
    id: "arc5",
    title: ["团购套餐", "Group-Buy Vouchers", "Voucher mua chung"],
    summary: ["Redeem a Dianping / Meituan voucher and confirm the sauce fee.", "Dùng voucher Dianping / Meituan và xác nhận phí nước chấm."],
    events: [
      {
        id: "e1",
        title: ["用团购券", "Use a voucher", "Dùng voucher"],
        bg: "checkout_counter",
        npc: "server_xiaochen",
        hot: ["card:团购券", "scanner:扫码", "receipt:账单"],
        prop: { type: "bill_scanner", prompt: ["Scan the voucher code on your phone", "Quét mã voucher trên điện thoại"] },
        opts: [
          ["我在美团上买了团购套餐，可以用吗？", "I bought a group-buy set on Meituan. Can I use it?", "Tôi mua combo trên Meituan, dùng được không?", true],
          ["团购券和会员折扣能一起用吗？", "Can the voucher be combined with the member discount?", "Voucher dùng chung với giảm giá thành viên được không?"],
          ["这个券今天还能用吗？", "Is this voucher still valid today?", "Voucher này hôm nay còn dùng được không?"],
        ],
        v: [
          { npc: ["您好，结账吗？有没有优惠券？", "Hi, checking out? Do you have any coupons?", "Xin chào, thanh toán ạ? Có phiếu giảm giá không?"], ok: ["可以的，我扫一下码……好了，已经核销了。", "Yes, let me scan it… done, it's been redeemed.", "Được ạ, tôi quét mã… xong, đã sử dụng rồi."] },
          { npc: ["结账的话，大众点评和美团的券都能用。", "For payment, Dianping and Meituan vouchers both work.", "Thanh toán thì voucher Dianping và Meituan đều dùng được."], ok: ["好的，套餐里的菜都已经算进去了。", "OK, the set's dishes are all counted in.", "Vâng, các món trong combo đã được tính vào rồi."] },
          { npc: ["您有团购套餐的话，请出示一下券码。", "If you have a group-buy set, please show the code.", "Nếu có combo mua chung, vui lòng đưa mã voucher."], ok: ["没问题，不过团购和会员折扣不能同时用哦。", "No problem, though group-buy and member discounts can't be combined.", "Không vấn đề, nhưng voucher và giảm giá thành viên không dùng chung được nhé."] },
        ],
      },
      {
        id: "e2",
        title: ["小料费", "The sauce fee", "Phí nước chấm"],
        bg: "checkout_counter",
        npc: "server_xiaochen",
        hot: ["receipt:小料费", "scanner:扫码", "gift:小礼物"],
        opts: [
          ["账单上的小料费是每人十块吗？", "Is the sauce fee on the bill ten yuan per person?", "Phí nước chấm trên hoá đơn là mười tệ mỗi người phải không?", true],
          ["团购套餐包括小料吗？", "Does the group-buy set include the sauces?", "Combo có bao gồm nước chấm không?"],
          ["为什么多了二十块？", "Why are there twenty extra yuan?", "Sao lại thêm hai mươi tệ?"],
        ],
        v: [
          { npc: ["这是您的账单，请看一下。", "Here's your bill, please take a look.", "Đây là hoá đơn của anh/chị, mời xem qua."], ok: ["对，两位一共二十块，不在套餐里面。", "Yes, twenty for the two of you. It's not part of the set.", "Đúng, hai người tổng hai mươi tệ, không nằm trong combo."] },
          { npc: ["套餐已经扣掉了，还要另外付一点。", "The set's been deducted, there's just a little extra to pay.", "Combo đã trừ rồi, còn phải trả thêm một chút."], ok: ["是小料费，每位十元，水果小吃是免费的。", "That's the sauce fee, ten yuan each. Fruit and snacks are free.", "Đó là phí nước chấm, mỗi người mười tệ, trái cây và đồ ăn vặt miễn phí."] },
          { npc: ["请问还有别的问题吗？", "Any other questions?", "Anh/chị còn thắc mắc gì không ạ?"], ok: ["您说得对，套餐不含小料，我给您解释一下。", "You're right, the set doesn't include sauces. Let me explain.", "Anh/chị nói đúng, combo không gồm nước chấm, để tôi giải thích."] },
        ],
      },
    ],
  },
];
