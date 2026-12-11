import type { ArcSrc } from "../author";

/** HSK 5 · Natural conversations and problem-solving. */
export const HSK5: ArcSrc[] = [
  {
    id: "arc1",
    title: ["严重过敏处理", "Severe Food Allergy Protocol", "Xử lý dị ứng thực phẩm nghiêm trọng"],
    summary: ["Explain a peanut and shellfish allergy so staff clean the utensils and check the mushroom broth.", "Giải thích dị ứng đậu phộng và hải sản có vỏ để nhân viên rửa dụng cụ và kiểm tra lẩu nấm."],
    events: [
      {
        id: "e1",
        title: ["说明过敏", "Explain the allergy", "Giải thích dị ứng"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:菌汤锅", "item:餐具", "tablet:点餐平板"],
        opts: [
          ["我对花生和贝类严重过敏，麻烦帮我确认一下锅底和小料里有没有。", "I'm severely allergic to peanuts and shellfish. Could you check whether the broth and sauces contain any?", "Tôi dị ứng nặng với đậu phộng và hải sản có vỏ, phiền kiểm tra giúp nước lẩu và nước chấm có không.", true, ["Say 严重过敏 (severe allergy) clearly: staff then follow a stricter protocol.", "Nói rõ 严重过敏 (dị ứng nặng) để nhân viên áp dụng quy trình nghiêm ngặt hơn."]],
          ["我不能吃花生，一点都不行。", "I can't eat peanuts, not even a little.", "Tôi không ăn được đậu phộng, một chút cũng không."],
          ["菌汤锅里有海鲜吗？", "Is there seafood in the mushroom broth?", "Lẩu nấm có hải sản không?"],
        ],
        v: [
          { npc: ["点餐前，请问有什么忌口或者过敏吗？", "Before you order, any dietary restrictions or allergies?", "Trước khi gọi món, anh/chị có kiêng gì hay dị ứng gì không?"], ok: ["明白了，我马上通知后厨，菌汤锅的配料我去核实。", "Understood. I'll tell the kitchen now and check the mushroom broth's ingredients.", "Hiểu rồi, tôi báo bếp ngay và đi kiểm tra nguyên liệu lẩu nấm."] },
          { npc: ["您好，菌汤锅是我们的新品，您要试试吗？", "Hi, the mushroom broth is new. Would you like to try it?", "Xin chào, lẩu nấm là món mới, anh/chị muốn thử không?"], ok: ["谢谢您告诉我，这个很重要，我去拿配料表给您看。", "Thank you for telling me, that's important. I'll bring you the ingredient list.", "Cảm ơn đã cho tôi biết, việc này rất quan trọng, tôi lấy bảng thành phần cho anh/chị xem."] },
          { npc: ["您的脸色不太好，是不是有什么不舒服？", "You don't look so well. Is something bothering you?", "Sắc mặt anh/chị không tốt lắm, có gì không khoẻ ạ?"], ok: ["好的，我们会特别注意，所有餐具都单独清洗。", "OK, we'll take extra care. All your utensils will be washed separately.", "Vâng, chúng tôi sẽ đặc biệt chú ý, mọi dụng cụ đều rửa riêng."] },
        ],
      },
      {
        id: "e2",
        title: ["换新餐具", "Fresh utensils", "Thay dụng cụ mới"],
        bg: "dining_booth",
        npc: "manager_zhou",
        hot: ["item:餐具", "pot:菌汤锅", "plate_l:冻豆腐"],
        opts: [
          ["谢谢你们这么细心，这样我就放心了。", "Thank you for being so careful, now I can relax.", "Cảm ơn các bạn chu đáo thế, vậy tôi yên tâm rồi.", true],
          ["小料台的东西我也不太敢吃，你们能帮我单独调一碗吗？", "I'm a bit wary of the sauce bar too. Could you mix me a separate bowl?", "Đồ ở quầy nước chấm tôi cũng không dám ăn lắm, các bạn pha riêng cho tôi một chén được không?", true],
          ["要是我吃了过敏，你们有药吗？", "If I do react, do you have medicine?", "Nếu tôi bị dị ứng thì các bạn có thuốc không?"],
        ],
        v: [
          { npc: ["我是店长，这是全新消毒过的餐具，锅底也确认过了，没有花生和贝类。", "I'm the manager. These utensils are new and sterilised, and the broth is confirmed free of peanuts and shellfish.", "Tôi là quản lý, đây là bộ dụng cụ mới tiệt trùng, nước lẩu cũng đã xác nhận không có đậu phộng và hải sản có vỏ."], ok: ["应该的，您吃得安心最重要。", "Of course. Your peace of mind matters most.", "Đó là điều nên làm, anh/chị ăn yên tâm là quan trọng nhất."] },
          { npc: ["后厨已经核实过了，菌汤锅里没有过敏原。", "The kitchen has checked: there are no allergens in the mushroom broth.", "Bếp đã kiểm tra, lẩu nấm không có chất gây dị ứng."], ok: ["没问题，我亲自给您调，用新的碗和勺子。", "No problem, I'll mix it myself with a new bowl and spoon.", "Không vấn đề, tôi tự tay pha cho anh/chị bằng chén và thìa mới."] },
          { npc: ["为了安全，我们把您这桌的东西都重新换了一遍。", "For safety, we've replaced everything at your table.", "Để an toàn, chúng tôi đã thay lại toàn bộ đồ trên bàn anh/chị."], ok: ["我们店里有急救箱，附近也有医院，您别担心。", "We have a first-aid kit, and there's a hospital nearby. Don't worry.", "Quán có hộp sơ cứu, gần đây cũng có bệnh viện, anh/chị đừng lo."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["红油溅到衣服", "Chili-Oil Spill Care", "Dầu ớt bắn lên áo"],
    summary: ["A splash of broth lands on a white shirt: staff bring a stain-remover pen, hot towel and a spare shirt.", "Nước lẩu bắn lên áo trắng: nhân viên mang bút tẩy vết bẩn, khăn nóng và áo thay."],
    events: [
      {
        id: "e1",
        title: ["衣服脏了", "A stained shirt", "Áo bị bẩn"],
        mood: "surprised",
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:清油麻辣锅", "item:去渍笔", "plate_l:精品肥牛"],
        opts: [
          ["哎呀，红油溅到我的白衬衫上了，有什么办法吗？", "Oh no, chili oil splashed onto my white shirt. Is there anything you can do?", "Ôi, dầu ớt bắn lên áo sơ mi trắng của tôi rồi, có cách nào không?", true],
          ["有去渍笔吗？", "Do you have a stain-remover pen?", "Có bút tẩy vết bẩn không?"],
          ["没事，回家再洗吧。", "It's fine, I'll wash it at home.", "Không sao, về nhà giặt."],
        ],
        v: [
          { npc: ["哎呀！您的衣服怎么了？", "Oh! What happened to your shirt?", "Ôi! Áo anh/chị sao vậy?"], ok: ["别着急，我马上拿去渍笔和热毛巾过来。", "Don't worry, I'll bring a stain-remover pen and a hot towel right away.", "Đừng lo, tôi mang bút tẩy và khăn nóng tới ngay."] },
          { npc: ["不好意思，刚才是不是汤溅出来了？", "Sorry, did some broth just splash out?", "Xin lỗi, vừa rồi có phải nước lẩu bắn ra không?"], ok: ["有的，趁油还没干，越快处理越好。", "We do. Better to treat it fast, before the oil dries.", "Có ạ, xử lý càng sớm càng tốt khi dầu chưa khô."] },
          { npc: ["我看到您衬衫上沾了点红油。", "I noticed a bit of chili oil on your shirt.", "Tôi thấy áo sơ mi anh/chị dính chút dầu ớt."], ok: ["白衣服沾了红油不好洗，我先帮您处理一下吧。", "Chili oil is hard to wash out of white, let me treat it for you first.", "Áo trắng dính dầu ớt khó giặt, để tôi xử lý giúp trước nhé."] },
        ],
      },
      {
        id: "e2",
        title: ["备用衬衫", "A spare shirt", "Áo sơ mi dự phòng"],
        bg: "dining_booth",
        npc: "manager_zhou",
        hot: ["item:热毛巾", "lantern:灯笼", "drink:豆浆"],
        opts: [
          ["太周到了！那我先换上，谢谢你们。", "That's so thoughtful! I'll change into it then, thank you.", "Chu đáo quá! Vậy tôi thay trước, cảm ơn các bạn.", true],
          ["不用麻烦了，擦一擦就行。", "Don't go to any trouble, a wipe will do.", "Không cần phiền đâu, lau qua là được."],
          ["这件衣服要还给你们吗？", "Do I need to return the shirt?", "Áo này có cần trả lại không?"],
        ],
        v: [
          { npc: ["我们准备了一件干净的T恤，您可以先换上，脏的帮您装起来。", "We've got a clean T-shirt you can change into; we'll bag the dirty one for you.", "Chúng tôi chuẩn bị áo thun sạch, anh/chị thay trước, áo bẩn để chúng tôi cho vào túi."], ok: ["不客气，热毛巾也在这儿，擦擦手。", "You're welcome. Here's a hot towel too, for your hands.", "Không có gì, khăn nóng đây, lau tay nhé."] },
          { npc: ["去渍笔效果不太好，要不您换件我们的衣服？", "The stain pen isn't doing much. Want to borrow one of our shirts?", "Bút tẩy không hiệu quả lắm, hay anh/chị thay áo của chúng tôi?"], ok: ["送给您了，就当留个纪念！", "It's yours to keep, a little souvenir!", "Tặng anh/chị luôn, coi như kỷ niệm!"] },
          { npc: ["真抱歉，是我们没提醒您戴围裙。", "So sorry, we didn't remind you to wear an apron.", "Thật xin lỗi, chúng tôi đã không nhắc anh/chị đeo tạp dề."], ok: ["您太客气了，有需要随时叫我。", "You're very kind. Call me whenever you need.", "Anh/chị khách sáo quá, cần gì cứ gọi tôi."] },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["AA制与电子发票", "Splitting the Bill & Fapiao", "Chia tiền và hoá đơn điện tử"],
    summary: ["Split the payment with friends and request an electronic company invoice.", "Chia tiền với bạn bè và xin hoá đơn điện tử cho công ty."],
    events: [
      {
        id: "e1",
        title: ["AA制", "Going Dutch", "Chia đều"],
        bg: "checkout_counter",
        npc: "local_friend_anu",
        hot: ["receipt:账单", "scanner:扫码", "card:手机"],
        prop: { type: "bill_scanner", prompt: ["Scan to load the bill, then split it", "Quét để xem hoá đơn rồi chia tiền"] },
        opts: [
          ["一共{total}块，我们三个人AA吧，每人转给你就行。", "It's {total} in total. Let's split it three ways, we'll each transfer you our share.", "Tổng cộng {total} tệ, ba người chia đều nhé, mỗi người chuyển cho bạn.", true, ["AA制 = each pays their share. Among young friends it's common and not rude.", "AA制 = ai trả phần nấy. Giới trẻ rất phổ biến, không bất lịch sự."]],
          ["我用微信转给你吧。", "I'll send it to you on WeChat.", "Tôi chuyển cho bạn qua WeChat nhé."],
          ["这次我请客吧！", "This one's on me!", "Lần này tôi mời!"],
        ],
        v: [
          { npc: ["账单出来了，我们怎么付？", "The bill's here. How are we paying?", "Hoá đơn có rồi, mình trả thế nào?"], ok: ["好，我先付，你们待会儿微信转我。", "OK, I'll pay first and you can WeChat me later.", "Được, mình trả trước, lát các bạn chuyển WeChat cho mình."] },
          { npc: ["今天吃得真过瘾！要不AA？", "That was so satisfying! Shall we split it?", "Hôm nay ăn đã thật! Hay chia đều nhé?"], ok: ["没问题，我用小程序发起群收款。", "No problem, I'll start a group payment in the mini-app.", "Không vấn đề, mình tạo thu tiền nhóm trên mini-app."] },
          { npc: ["服务员说可以分开付，也可以一个人付。", "The server says we can pay separately or one person can pay.", "Nhân viên nói có thể trả riêng hoặc một người trả."], ok: ["那就这么定了，一人一份，谁也不吃亏。", "Then it's settled: everyone pays their share, nobody loses out.", "Vậy quyết thế nhé, mỗi người một phần, không ai thiệt."] },
        ],
      },
      {
        id: "e2",
        title: ["开电子发票", "An e-invoice", "Xuất hoá đơn điện tử"],
        bg: "checkout_counter",
        npc: "server_xiaochen",
        hot: ["receipt:发票", "scanner:扫码", "gift:小礼物"],
        opts: [
          ["麻烦开一张电子发票，抬头写我们公司，税号我发给你。", "Could you issue an e-invoice to my company? I'll send you the tax number.", "Phiền xuất một hoá đơn điện tử, tên công ty chúng tôi, mã số thuế tôi gửi bạn.", true, ["发票 (fāpiào) is the official receipt for expense claims; 抬头 is the invoice title.", "发票 là hoá đơn chính thức để thanh toán chi phí; 抬头 là tên đơn vị trên hoá đơn."]],
          ["可以开发票吗？", "Can you give me an invoice?", "Xuất hoá đơn được không?"],
          ["发票能发到我邮箱吗？", "Can you email me the invoice?", "Gửi hoá đơn vào email tôi được không?"],
        ],
        v: [
          { npc: ["付好了，请问需要发票吗？", "All paid. Do you need an invoice?", "Thanh toán xong, anh/chị cần hoá đơn không?"], ok: ["好的，扫这个码填一下公司信息，发票会发到您手机上。", "Sure, scan this code and fill in the company details. The invoice goes to your phone.", "Vâng, quét mã này điền thông tin công ty, hoá đơn sẽ gửi về điện thoại."] },
          { npc: ["谢谢光临，还有什么可以帮您？", "Thanks for coming. Anything else I can help with?", "Cảm ơn đã ghé, tôi còn giúp gì được ạ?"], ok: ["可以，填好邮箱，几分钟就能收到。", "Yes, enter your email and it'll arrive in a few minutes.", "Được ạ, điền email, vài phút là nhận được."] },
          { npc: ["您是要个人发票还是公司发票？", "Personal invoice or company invoice?", "Anh/chị cần hoá đơn cá nhân hay công ty?"], ok: ["收到，公司名称和税号确认无误就可以开了。", "Got it. Once the company name and tax number are confirmed, we can issue it.", "Đã rõ, xác nhận đúng tên công ty và mã số thuế là xuất được."] },
        ],
      },
    ],
  },
  {
    id: "arc4",
    title: ["川剧变脸", "Sichuan Opera Face-Changing", "Biến diện Xuyên kịch"],
    summary: ["Ask about the face-changing show times and request a table with a better view.", "Hỏi giờ biểu diễn biến diện và xin bàn có tầm nhìn tốt hơn."],
    events: [
      {
        id: "e1",
        title: ["几点表演", "Show times", "Mấy giờ biểu diễn"],
        bg: "noodle_stage",
        npc: "manager_zhou",
        hot: ["sign:变脸", "lantern:灯笼", "noodles:面具"],
        opts: [
          ["请问今晚的变脸表演几点开始？", "What time does tonight's face-changing show start?", "Cho hỏi tối nay biểu diễn biến diện mấy giờ bắt đầu?", true],
          ["变脸是每天都有吗？", "Is there face-changing every day?", "Ngày nào cũng có biến diện à?"],
          ["表演的时候可以拍照吗？", "Can we take photos during the show?", "Lúc biểu diễn có được chụp ảnh không?"],
        ],
        v: [
          { npc: ["我们这家店晚上有川剧变脸，您知道吗？", "Did you know this branch has Sichuan opera face-changing in the evening?", "Chi nhánh này buổi tối có biểu diễn biến diện Xuyên kịch, anh/chị biết không?"], ok: ["八点整开始，大概十分钟，到时候会经过每张桌子。", "It starts at eight sharp and lasts about ten minutes, passing by every table.", "Bắt đầu đúng tám giờ, khoảng mười phút, sẽ đi qua từng bàn."] },
          { npc: ["今天周末，有特别的变脸表演哦。", "It's the weekend, so there's a special face-changing show.", "Hôm nay cuối tuần, có màn biến diện đặc biệt nhé."], ok: ["只有周五到周日有，您今天运气很好！", "Only Friday to Sunday. You're lucky today!", "Chỉ có từ thứ Sáu đến Chủ nhật, hôm nay anh/chị may mắn đấy!"] },
          { npc: ["您是来看变脸的吗？", "Are you here to see the face-changing?", "Anh/chị đến xem biến diện ạ?"], ok: ["当然可以拍，但请不要开闪光灯。", "Of course you can film, just please no flash.", "Tất nhiên được quay, nhưng vui lòng không bật đèn flash."] },
        ],
      },
      {
        id: "e2",
        title: ["换个好位置", "A better seat", "Đổi chỗ đẹp hơn"],
        bg: "noodle_stage",
        npc: "manager_zhou",
        hot: ["sign:表演", "plate_l:精品肥牛", "pot:鸳鸯锅"],
        opts: [
          ["如果方便的话，能不能给我们换一张离表演近一点的桌子？", "If it's convenient, could we move to a table closer to the show?", "Nếu tiện, có thể đổi cho chúng tôi bàn gần sân khấu hơn không?", true, ["如果方便的话 gives staff an easy way to say no. That makes a yes more likely!", "如果方便的话 cho nhân viên đường lui để từ chối, nên dễ được đồng ý hơn!"]],
          ["我们想坐前面一点。", "We'd like to sit closer to the front.", "Chúng tôi muốn ngồi gần phía trước."],
          ["这个位置看不到，怎么办？", "We can't see from here. What can we do?", "Chỗ này không nhìn thấy, làm sao bây giờ?"],
        ],
        v: [
          { npc: ["您这桌有点偏，看表演可能不太清楚。", "Your table is a bit off to the side, so the view might not be great.", "Bàn anh/chị hơi lệch, xem biểu diễn có thể không rõ lắm."], ok: ["正好前面有一桌刚走，我帮您把锅也一起搬过去。", "A table up front just left. I'll move your pot over too.", "Vừa hay bàn phía trước mới về, tôi chuyển cả nồi sang cho anh/chị."] },
          { npc: ["表演快开始了，您的位置还满意吗？", "The show's about to start. Are you happy with your seat?", "Sắp biểu diễn rồi, anh/chị hài lòng với chỗ ngồi không?"], ok: ["没问题，我去安排一下，两分钟就好。", "No problem, I'll arrange it. Two minutes.", "Không vấn đề, tôi đi sắp xếp, hai phút là xong."] },
          { npc: ["今晚前排的位子比较抢手。", "Front-row tables are in demand tonight.", "Tối nay bàn hàng đầu khá đắt khách."], ok: ["我理解，表演的时候我请演员多到您这边来。", "I understand. During the show I'll ask the performer to come by your side more.", "Tôi hiểu, lúc biểu diễn tôi sẽ nhờ diễn viên ghé bên anh/chị nhiều hơn."] },
        ],
      },
    ],
  },
  {
    id: "arc5",
    title: ["评价与伴手礼", "Tablet Feedback & Souvenir Snacks", "Đánh giá và quà mang về"],
    summary: ["Fill in the post-meal review on the tablet and receive Haidilao snack gifts.", "Đánh giá sau bữa ăn trên máy tính bảng và nhận quà đồ ăn vặt Haidilao."],
    events: [
      {
        id: "e1",
        title: ["写评价", "Leave a review", "Viết đánh giá"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["tablet:点餐平板", "plate_r:红糖糍粑", "drink:酸梅汤"],
        opts: [
          ["服务特别好，尤其是你，我给五星好评！", "The service was great, especially yours. I'm giving five stars!", "Phục vụ rất tốt, đặc biệt là bạn, tôi đánh giá năm sao!", true, ["Naming the person helps them: Haidilao staff are rated on reviews.", "Nêu tên nhân viên sẽ giúp họ: nhân viên Haidilao được xét theo đánh giá."]],
          ["菜很好吃，就是等位时间有点长。", "The food was delicious, just the wait was a bit long.", "Món ăn rất ngon, chỉ là đợi bàn hơi lâu."],
          ["评价要写多少字？", "How long should the review be?", "Đánh giá phải viết bao nhiêu chữ?"],
        ],
        v: [
          { npc: ["打扰一下，方便的话帮我们在平板上评价一下吗？", "Sorry to bother you, could you rate us on the tablet if it's convenient?", "Làm phiền một chút, nếu tiện anh/chị đánh giá giúp chúng tôi trên máy được không?"], ok: ["太谢谢了！您的意见对我们很重要。", "Thank you so much! Your feedback really matters to us.", "Cảm ơn nhiều lắm! Ý kiến của anh/chị rất quan trọng với chúng tôi."] },
          { npc: ["今天的用餐体验怎么样？有什么建议吗？", "How was your dining experience today? Any suggestions?", "Trải nghiệm hôm nay thế nào ạ? Có góp ý gì không?"], ok: ["谢谢您的建议，我们会转告店长。", "Thanks for the suggestion, we'll pass it on to the manager.", "Cảm ơn góp ý, chúng tôi sẽ chuyển lời tới quản lý."] },
          { npc: ["平板上有个小问卷，只要一分钟。", "There's a short survey on the tablet, it takes just a minute.", "Trên máy có bảng khảo sát nhỏ, chỉ mất một phút."], ok: ["随便写几句就行，打星最重要。", "A few words are enough. The stars matter most.", "Viết vài câu là được, quan trọng nhất là chấm sao."] },
        ],
      },
      {
        id: "e2",
        title: ["伴手礼", "A parting gift", "Quà chia tay"],
        bg: "checkout_counter",
        npc: "manager_zhou",
        hot: ["gift:伴手礼", "card:小吃", "sign:海底捞"],
        opts: [
          ["哇，还有礼物！你们想得真周到。", "Wow, a gift too! You've thought of everything.", "Oa, còn có quà nữa! Các bạn chu đáo thật.", true],
          ["这些零食在哪儿可以买到？", "Where can I buy these snacks?", "Mấy món ăn vặt này mua ở đâu?"],
          ["不用了，太客气了。", "No need, you're too kind.", "Không cần đâu, khách sáo quá."],
        ],
        v: [
          { npc: ["谢谢您今天的好评，这是一点小零食，带回去尝尝。", "Thanks for the great review today. Here are some snacks to take home.", "Cảm ơn đánh giá tốt hôm nay, đây là chút đồ ăn vặt mang về nếm thử."], ok: ["欢迎下次再来，我们等您！", "Come again, we'll be waiting for you!", "Hẹn lần sau lại đến, chúng tôi chờ anh/chị!"] },
          { npc: ["这是我们自己的火锅底料和小饼干，送给您。", "This is our own hot pot base and some biscuits, for you.", "Đây là cốt lẩu và bánh quy của chúng tôi, tặng anh/chị."], ok: ["超市和我们的网店都有，回家也能做火锅。", "They're in supermarkets and our online store, so you can make hot pot at home.", "Siêu thị và cửa hàng online của chúng tôi đều có, về nhà cũng nấu lẩu được."] },
          { npc: ["您第一次来，送您一份小礼物作纪念。", "Since it's your first visit, here's a small gift to remember us by.", "Lần đầu anh/chị đến, tặng một món quà nhỏ làm kỷ niệm."], ok: ["别客气，收下吧，一点心意！", "Don't be polite, take it, it's just a small token!", "Đừng khách sáo, nhận đi, chút lòng thành thôi!"] },
        ],
      },
    ],
  },
];
