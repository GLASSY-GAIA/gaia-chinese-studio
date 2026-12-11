import type { ArcSrc } from "../author";

/** HSK 7 · Nuanced communication and cultural awareness. */
export const HSK7: ArcSrc[] = [
  {
    id: "arc1",
    title: ["火锅流派之争", "Regional Hotpot Philosophy", "Tranh luận trường phái lẩu"],
    summary: ["Debate Chongqing beef-tallow tradition against Haidilao's service-first Sichuan style.", "Tranh luận giữa truyền thống lẩu mỡ bò Trùng Khánh và phong cách Tứ Xuyên chú trọng phục vụ của Haidilao."],
    events: [
      {
        id: "e1",
        title: ["牛油还是清油", "Tallow or clear oil?", "Mỡ bò hay dầu trong?"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["pot:清油麻辣锅", "plate_l:捞派毛肚", "lantern:灯笼"],
        opts: [
          ["重庆牛油锅底香得霸道，可海底捞赢在服务，各有各的讲究吧。", "Chongqing tallow broth has an overpowering aroma, but Haidilao wins on service. Each has its own merits.", "Lẩu mỡ bò Trùng Khánh thơm nồng áp đảo, nhưng Haidilao thắng ở phục vụ, mỗi bên một cái hay.", true, ["各有各的讲究 keeps a debate friendly: you concede without giving in.", "各有各的讲究 giữ cuộc tranh luận thân thiện: nhượng bộ mà không chịu thua."]],
          ["我觉得清油更健康，吃完不腻。", "I think clear oil is healthier, it doesn't feel greasy after.", "Tôi thấy dầu trong tốt cho sức khoẻ hơn, ăn xong không ngấy."],
          ["说实话，我分不出来有什么区别。", "Honestly, I can't tell the difference.", "Nói thật, tôi không phân biệt được khác gì."],
        ],
        v: [
          { npc: ["我是重庆人，说句实话，海底捞的麻辣在我们那儿只能算入门级。", "I'm from Chongqing. Honestly, Haidilao's mala only counts as beginner level back home.", "Mình là người Trùng Khánh, nói thật, độ cay của Haidilao ở quê mình chỉ được coi là nhập môn."], ok: ["哈哈，你这话说得圆滑，两边都不得罪。", "Haha, smooth answer, you didn't offend either side.", "Ha ha, cậu nói khéo thật, chẳng mất lòng bên nào."] },
          { npc: ["你说火锅到底是吃味道，还是吃那个氛围？", "So is hot pot really about flavour, or about the atmosphere?", "Theo cậu ăn lẩu là ăn hương vị hay ăn không khí?"], ok: ["有道理，难怪北方人更爱海底捞。", "Fair point. No wonder northerners prefer Haidilao.", "Có lý, thảo nào người miền Bắc thích Haidilao hơn."] },
          { npc: ["老火锅讲究一锅老油，你敢不敢试试？", "Old-school hot pot is all about seasoned old oil. Dare to try?", "Lẩu cổ truyền chú trọng nồi dầu lâu năm, cậu dám thử không?"], ok: ["行，下次带你去解放碑吃正宗的。", "Deal. Next time I'll take you to Jiefangbei for the real thing.", "Được, lần sau dẫn cậu đi Giải Phóng Bi ăn chính gốc."] },
        ],
      },
      {
        id: "e2",
        title: ["服务至上", "Service above all", "Phục vụ là trên hết"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["item:热毛巾", "pot:鸳鸯锅", "drink:酸梅汤"],
        opts: [
          ["海底捞把服务做成了一种文化，这点别家很难复制。", "Haidilao turned service into a culture. That's hard for others to copy.", "Haidilao biến phục vụ thành một nét văn hoá, điều mà nơi khác khó sao chép.", true],
          ["有时候服务太多了，我反而不习惯。", "Sometimes there's so much service I actually feel awkward.", "Đôi khi phục vụ nhiều quá, tôi lại thấy không quen."],
          ["我只在乎好不好吃。", "I only care whether it tastes good.", "Tôi chỉ quan tâm ngon hay không."],
        ],
        v: [
          { npc: ["你注意到没有？我们一坐下来就有人送热毛巾。", "Did you notice? Someone brought hot towels the moment we sat down.", "Cậu để ý không? Vừa ngồi xuống đã có người mang khăn nóng."], ok: ["没错，他们的员工培训可是出了名的。", "Exactly, their staff training is famous.", "Đúng vậy, việc đào tạo nhân viên của họ nổi tiếng lắm."] },
          { npc: ["有人说海底捞卖的不是火锅，是服务。", "Some say Haidilao doesn't sell hot pot, it sells service.", "Có người nói Haidilao không bán lẩu, mà bán dịch vụ."], ok: ["你说到点子上了，所以它能开遍全世界。", "You've hit the nail on the head. That's why it's everywhere in the world.", "Cậu nói trúng trọng tâm rồi, nên nó mới mở khắp thế giới."] },
          { npc: ["换作是你，你更看重口味还是服务？", "If it were you, would you value flavour or service more?", "Nếu là cậu, cậu coi trọng hương vị hay phục vụ hơn?"], ok: ["哈哈，这也是一种态度，我尊重。", "Haha, that's a stance too. I respect it.", "Ha ha, đó cũng là một quan điểm, mình tôn trọng."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["对过度热情说不", "Setting Polite Boundaries", "Từ chối khéo sự nhiệt tình quá mức"],
    summary: ["Gently decline constant hovering so your table can talk privately.", "Nhẹ nhàng từ chối sự túc trực liên tục để bàn có thể nói chuyện riêng."],
    events: [
      {
        id: "e1",
        title: ["不用一直加汤", "No need to keep topping up", "Không cần thêm nước liên tục"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:番茄锅", "item:汤壶", "plate_l:精品肥牛"],
        opts: [
          ["你们太贴心了！不过我们想安静聊会儿，有需要我们按铃叫你，好吗？", "You're so attentive! But we'd like to chat quietly for a bit. We'll ring if we need you, OK?", "Các bạn chu đáo quá! Nhưng chúng tôi muốn nói chuyện yên tĩnh một lát, cần gì sẽ bấm chuông gọi nhé?", true, ["Praise first, then the request: the classic face-saving sandwich.", "Khen trước rồi mới nhờ: công thức giữ thể diện kinh điển."]],
          ["别过来了，我们在谈事情。", "Don't come over, we're discussing something.", "Đừng qua nữa, chúng tôi đang bàn chuyện."],
          ["汤够了，谢谢。", "There's enough broth, thanks.", "Nước đủ rồi, cảm ơn."],
        ],
        v: [
          { npc: ["我再给您加点汤，顺便把盘子收一下。", "Let me add a bit more broth and clear the plates while I'm at it.", "Tôi thêm chút nước lẩu, tiện thể dọn đĩa luôn."], ok: ["明白明白，您慢慢聊，有事随时按铃。", "Of course, take your time. Ring anytime.", "Hiểu rồi, anh/chị cứ thong thả, có gì cứ bấm chuông."] },
          { npc: ["需要我帮您涮毛肚吗？", "Would you like me to cook the tripe for you?", "Có cần tôi nhúng sách bò giúp không?"], ok: ["好的，那我先不打扰了。", "Sure, I won't disturb you then.", "Vâng, vậy tôi không làm phiền nữa."] },
          { npc: ["您的眼镜起雾了，我给您拿块眼镜布。", "Your glasses are fogged up. I'll get you a lens cloth.", "Kính anh/chị bị mờ hơi nước, tôi lấy khăn lau kính cho."], ok: ["收到，给您留点私人空间。", "Understood, I'll give you some privacy.", "Đã rõ, để anh/chị có không gian riêng."] },
        ],
      },
      {
        id: "e2",
        title: ["不伤和气", "Without hurting feelings", "Không làm mất lòng"],
        bg: "dining_booth",
        npc: "manager_zhou",
        hot: ["lantern:灯笼", "drink:豆浆", "pot:番茄锅"],
        opts: [
          ["您别误会，他服务得特别好，只是我们今天想多说说话。", "Please don't misunderstand, he's been excellent. We just want to talk more today.", "Xin đừng hiểu lầm, cậu ấy phục vụ rất tốt, chỉ là hôm nay chúng tôi muốn trò chuyện nhiều hơn.", true],
          ["没事没事，不是他的问题。", "It's fine, it's not his fault.", "Không sao, không phải lỗi của cậu ấy."],
          ["对，他来得太频繁了。", "Yes, he came over too often.", "Đúng, cậu ấy đến quá thường xuyên."],
        ],
        v: [
          { npc: ["听说刚才服务员打扰到您了？我来道个歉。", "I hear the server was disturbing you. I've come to apologise.", "Nghe nói nhân viên vừa làm phiền anh/chị? Tôi đến xin lỗi."], ok: ["那就好，我会跟他说，您这桌有需要再过来。", "Good. I'll tell him to come only when your table needs him.", "Vậy thì tốt, tôi sẽ dặn cậu ấy chỉ qua khi bàn anh/chị cần."] },
          { npc: ["我们的服务员有时候太热情，您别介意。", "Our servers can be a bit too enthusiastic sometimes, please don't mind.", "Nhân viên chúng tôi đôi khi nhiệt tình quá, anh/chị đừng để bụng."], ok: ["您真体贴，我替他谢谢您。", "That's very thoughtful of you. I'll thank you on his behalf.", "Anh/chị thật tế nhị, tôi thay cậu ấy cảm ơn."] },
          { npc: ["请问是我们哪里做得不够好吗？", "Is there something we're not doing well enough?", "Có phải chúng tôi có chỗ nào chưa tốt không ạ?"], ok: ["明白，热情也要有分寸，我们会改进。", "I see. Warmth needs a sense of measure too. We'll improve.", "Tôi hiểu, nhiệt tình cũng cần chừng mực, chúng tôi sẽ cải thiện."] },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["口感词汇", "Culinary Texture Vocabulary", "Từ vựng về kết cấu món ăn"],
    summary: ["Talk mouthfeel (脆嫩, 爽滑, 弹牙) over beef aorta, duck intestines and Japanese Wagyu.", "Nói về cảm giác khi ăn (giòn mềm, trơn mượt, dai) với cuống tim bò, ruột vịt và bò Wagyu."],
    events: [
      {
        id: "e1",
        title: ["黄喉和鸭肠", "Aorta and duck intestines", "Cuống tim bò và ruột vịt"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["plate_l:黄喉", "plate_r:鸭肠", "pot:清油麻辣锅"],
        opts: [
          ["黄喉脆嫩，越嚼越香；鸭肠烫十秒就卷起来，特别爽滑。", "The aorta is crisp and tender, more flavour the more you chew; duck intestines curl up after ten seconds and are wonderfully slippery.", "Cuống tim bò giòn mềm, càng nhai càng thơm; ruột vịt nhúng mười giây là cuộn lại, trơn mượt cực kỳ.", true],
          ["这两样我都不太敢吃，口感是什么样的？", "I'm a little scared of both. What's the texture like?", "Hai món này tôi hơi ngại, cảm giác ăn thế nào?"],
          ["鸭肠有点像橡皮筋。", "Duck intestines are a bit like rubber bands.", "Ruột vịt hơi giống dây chun."],
        ],
        v: [
          { npc: ["来，你点评一下这两样，用专业一点的词。", "Go on, review these two, and use some professional vocabulary.", "Nào, cậu nhận xét hai món này đi, dùng từ chuyên nghiệp chút."], ok: ["可以啊，你都能当美食博主了！", "Wow, you could be a food blogger!", "Giỏi đấy, cậu làm food blogger được rồi!"] },
          { npc: ["吃火锅不吃黄喉鸭肠，等于没来！", "Hot pot without aorta and duck intestines is like not coming at all!", "Ăn lẩu mà không ăn cuống tim với ruột vịt thì coi như chưa đến!"], ok: ["说得太到位了，你比我还懂行。", "Perfectly put. You know it better than I do.", "Nói chuẩn quá, cậu còn sành hơn mình."] },
          { npc: ["很多外国朋友不敢吃内脏，你呢？", "Lots of foreign friends won't eat offal. What about you?", "Nhiều bạn nước ngoài không dám ăn nội tạng, còn cậu?"], ok: ["哈哈，形容得很形象，不过吃起来比橡皮筋好多了。", "Haha, vivid description, but it tastes much better than rubber bands.", "Ha ha, tả sinh động thật, nhưng ăn ngon hơn dây chun nhiều."] },
        ],
      },
      {
        id: "e2",
        title: ["日本和牛", "Japanese Wagyu", "Bò Wagyu Nhật"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["plate_l:日本和牛", "pot:三鲜锅", "plate_r:精品肥牛"],
        opts: [
          ["和牛油花这么漂亮，是不是在清汤里涮几秒就好，免得把那股奶香盖住？", "The marbling is gorgeous. Should I just swish it in the clear broth for a few seconds so the milky richness isn't masked?", "Vân mỡ Wagyu đẹp thế này, có phải chỉ nhúng nồi nước trong vài giây để khỏi át mất vị béo sữa không?", true],
          ["和牛和肥牛，口感差在哪儿？", "What's the texture difference between Wagyu and fatty beef?", "Wagyu và bò béo khác nhau ở cảm giác ăn thế nào?"],
          ["这么贵，真的值吗？", "It's so expensive. Is it really worth it?", "Đắt thế, có đáng không?"],
        ],
        v: [
          { npc: ["这是今天的日本和牛，您看这油花，像大理石一样。", "Here's today's Japanese Wagyu. Look at the marbling, like marble.", "Đây là bò Wagyu Nhật hôm nay, anh/chị xem vân mỡ như đá cẩm thạch."], ok: ["您真会吃！三秒左右，入口即化。", "You really know how to eat! About three seconds, and it melts in your mouth.", "Anh/chị sành ăn thật! Khoảng ba giây, vào miệng là tan."] },
          { npc: ["和牛最好放在清汤里，您知道为什么吗？", "Wagyu is best in the clear broth. Do you know why?", "Wagyu tốt nhất nhúng nồi nước trong, anh/chị biết vì sao không?"], ok: ["对，和牛更细腻，肥牛更有嚼劲，各有千秋。", "Right, Wagyu is more delicate, fatty beef chewier. Each has its strengths.", "Đúng, Wagyu mịn hơn, bò béo dai hơn, mỗi loại một vẻ."] },
          { npc: ["这一盘可是今天的重头戏。", "This plate is today's main event.", "Đĩa này là màn chính hôm nay đấy."], ok: ["偶尔犒劳一下自己，值！", "Treating yourself once in a while? Worth it!", "Thỉnh thoảng tự thưởng cho mình, đáng lắm!"] },
        ],
      },
    ],
  },
  {
    id: "arc4",
    title: ["除夕前夜的座位", "Holiday Eve Seating Negotiation", "Thương lượng chỗ ngồi đêm giao thừa"],
    summary: ["Negotiate wait expectations and bar-counter seating during the Chinese New Year rush.", "Thương lượng thời gian chờ và chỗ ngồi quầy bar dịp cao điểm Tết."],
    events: [
      {
        id: "e1",
        title: ["春节人潮", "New Year crowds", "Dòng người dịp Tết"],
        bg: "entrance_facade",
        npc: "greeter_xiaolin",
        hot: ["lantern:灯笼", "kiosk:取号机", "door:门口"],
        opts: [
          ["我理解今天特殊，要是等不了那么久，吧台那边能不能先安排两个位子？", "I understand today is special. If we can't wait that long, could you seat two of us at the bar counter first?", "Tôi hiểu hôm nay đặc biệt, nếu không đợi được lâu thế, quầy bar có thể xếp trước hai chỗ không?", true],
          ["两个小时？我们能不能提前预约？", "Two hours? Could we have booked ahead?", "Hai tiếng? Có đặt trước được không?"],
          ["别的分店是不是人少一点？", "Are other branches less crowded?", "Chi nhánh khác có ít người hơn không?"],
        ],
        v: [
          { npc: ["过年这几天特别火爆，现在要等两个小时左右。", "These New Year days are crazy busy. The wait is about two hours now.", "Mấy ngày Tết cực kỳ đông, giờ phải đợi khoảng hai tiếng."], ok: ["您真通情达理，吧台刚好空出两个，我带您过去。", "You're very understanding. Two bar seats just freed up, I'll take you there.", "Anh/chị thật thấu tình đạt lý, quầy bar vừa trống hai chỗ, tôi dẫn qua."] },
          { npc: ["新年快乐！今晚预订已经满了，只能现场排队。", "Happy New Year! Bookings are full tonight, it's walk-in queue only.", "Chúc mừng năm mới! Tối nay đặt trước đã kín, chỉ có thể xếp hàng tại chỗ."], ok: ["过节期间预约一般要提前一周，下次可以早点订。", "Over the holidays you usually need to book a week ahead. Next time book early.", "Dịp lễ thường phải đặt trước một tuần, lần sau đặt sớm nhé."] },
          { npc: ["不好意思，团圆饭时间，包间和大桌都没了。", "Sorry, it's reunion-dinner time. Private rooms and big tables are all gone.", "Xin lỗi, đang giờ cơm đoàn viên, phòng riêng và bàn lớn đều hết."], ok: ["我帮您查了，隔壁商场那家店大概等半小时。", "I checked for you: the branch in the mall next door is about half an hour.", "Tôi đã kiểm tra giúp, chi nhánh ở trung tâm thương mại bên cạnh đợi khoảng nửa tiếng."] },
        ],
      },
      {
        id: "e2",
        title: ["吧台也不错", "The bar counter works", "Quầy bar cũng ổn"],
        bg: "dining_booth",
        npc: "greeter_xiaolin",
        hot: ["pot:番茄锅", "lantern:灯笼", "plate_l:饺子"],
        opts: [
          ["吧台挺好的，还能看你们忙前忙后，挺有年味儿的。", "The bar counter's great. We can watch you all bustling around, it really feels like New Year.", "Quầy bar hay lắm, còn được xem các bạn tất bật, đậm không khí Tết.", true, ["年味儿 = the festive New Year feeling. A warm word that lifts tired staff.", "年味儿 = không khí Tết. Một từ ấm áp làm nhân viên mệt mỏi vui lên."]],
          ["过年还上班，辛苦了！", "Working over New Year, thanks for your hard work!", "Tết vẫn đi làm, vất vả rồi!", true],
          ["座位有点小，不过没关系。", "The seats are a bit small, but it's fine.", "Chỗ hơi nhỏ, nhưng không sao."],
        ],
        v: [
          { npc: ["吧台位置小了点，委屈您了。", "The bar seats are a bit small, sorry to squeeze you.", "Chỗ quầy bar hơi nhỏ, làm anh/chị chịu thiệt rồi."], ok: ["谢谢理解！送您一盘饺子，过年要吃饺子。", "Thanks for understanding! Here's a plate of dumplings; you have to eat dumplings at New Year.", "Cảm ơn đã thông cảm! Tặng anh/chị đĩa sủi cảo, Tết phải ăn sủi cảo."] },
          { npc: ["您是第一次在中国过年吗？", "Is this your first New Year in China?", "Đây là lần đầu anh/chị đón Tết ở Trung Quốc à?"], ok: ["不辛苦！大家团圆，我们也开心。", "It's no trouble! Seeing everyone together makes us happy too.", "Không vất vả đâu! Mọi người đoàn viên, chúng tôi cũng vui."] },
          { npc: ["除夕快乐！祝您新的一年万事如意！", "Happy New Year's Eve! May everything go your way this year!", "Chúc mừng giao thừa! Chúc anh/chị năm mới vạn sự như ý!"], ok: ["新年快乐，吃好喝好！", "Happy New Year, eat and drink well!", "Năm mới vui vẻ, ăn ngon uống ngon nhé!"] },
        ],
      },
    ],
  },
  {
    id: "arc5",
    title: ["给对方留面子", "Face-Saving Billing Correction", "Sửa hoá đơn mà giữ thể diện"],
    summary: ["Resolve a duplicate charge between Japanese Wagyu and premium fatty beef tactfully.", "Khéo léo giải quyết việc tính trùng giữa bò Wagyu và bò béo thượng hạng."],
    events: [
      {
        id: "e1",
        title: ["账单有点问题", "Something's off on the bill", "Hoá đơn có chút vấn đề"],
        bg: "checkout_counter",
        npc: "server_xiaochen",
        hot: ["receipt:账单", "scanner:扫码", "card:日本和牛"],
        prop: { type: "bill_scanner", prompt: ["Scan the bill and spot the duplicate line", "Quét hoá đơn và tìm dòng bị tính trùng"] },
        opts: [
          ["可能是我看错了，这里和牛好像算了两次，我们其实只点了一份和牛，另一份是肥牛。", "I might be misreading, but the Wagyu seems to be charged twice. We only ordered one Wagyu; the other was fatty beef.", "Có thể tôi nhìn nhầm, hình như Wagyu bị tính hai lần, thực ra chúng tôi chỉ gọi một phần Wagyu, phần kia là bò béo.", true, ["可能是我看错了 takes the blame onto yourself, so the server never loses face.", "可能是我看错了 nhận phần lỗi về mình để nhân viên không mất mặt."]],
          ["你们算错了，多收了一百多块。", "You've charged us wrong, over a hundred yuan extra.", "Các bạn tính sai rồi, thu thừa hơn trăm tệ."],
          ["能把点菜记录给我看一下吗？", "Could I see the order history?", "Cho tôi xem lịch sử gọi món được không?"],
        ],
        v: [
          { npc: ["这是您的账单，总共是五百三十二元。", "Here's your bill, 532 yuan in total.", "Đây là hoá đơn, tổng cộng 532 tệ."], ok: ["您说得对，是系统录错了，我马上改，真不好意思。", "You're right, the system entered it wrong. I'll fix it right away, so sorry.", "Anh/chị nói đúng, hệ thống nhập nhầm, tôi sửa ngay, thật ngại quá."] },
          { npc: ["请您核对一下账单，没问题就可以扫码了。", "Please check the bill; if it's fine you can scan to pay.", "Mời anh/chị kiểm tra hoá đơn, không có vấn đề thì quét mã thanh toán."], ok: ["谢谢您这么客气地提醒，我这就给您重新打一张。", "Thank you for pointing it out so kindly. I'll print a new one right away.", "Cảm ơn anh/chị đã nhắc khéo, tôi in lại tờ mới ngay."] },
          { npc: ["今天的菜还满意吗？账单在这儿。", "Were you happy with the food today? Here's the bill.", "Món hôm nay vừa ý chứ ạ? Hoá đơn đây."], ok: ["当然可以，平板上都有记录，我们一起看看。", "Of course, it's all on the tablet. Let's look together.", "Tất nhiên được, trên máy có lưu hết, mình cùng xem nhé."] },
        ],
      },
      {
        id: "e2",
        title: ["大事化小", "Making it no big deal", "Chuyện lớn hoá nhỏ"],
        bg: "checkout_counter",
        npc: "manager_zhou",
        hot: ["receipt:账单", "gift:小礼物", "lantern:灯笼"],
        opts: [
          ["没事没事，改过来就好了，大家都忙，谁都有看错的时候。", "Not a problem, as long as it's fixed. Everyone's busy, anyone can slip up.", "Không sao đâu, sửa lại là được, ai cũng bận, ai chẳng có lúc nhầm.", true],
          ["下次注意一点就行。", "Just be more careful next time.", "Lần sau chú ý hơn là được."],
          ["这种错误不应该发生吧。", "This kind of mistake shouldn't happen.", "Lỗi kiểu này lẽ ra không nên xảy ra."],
        ],
        v: [
          { npc: ["我是店长，刚才账单的事，真的非常抱歉。", "I'm the manager. I'm truly sorry about the bill just now.", "Tôi là quản lý, chuyện hoá đơn vừa rồi, thật sự xin lỗi."], ok: ["您这么大度，我们更不好意思了，送您两张代金券。", "You're so gracious it makes us feel worse. Please take two vouchers.", "Anh/chị rộng lượng thế, chúng tôi càng ngại, xin tặng hai phiếu giảm giá."] },
          { npc: ["小陈是新来的，还在学习，请您多包涵。", "Xiao Chen is new and still learning, please bear with him.", "Tiểu Trần mới vào, vẫn đang học việc, mong anh/chị thông cảm."], ok: ["谢谢您给他台阶下，他会记住的。", "Thank you for letting him off the hook. He'll remember this.", "Cảm ơn anh/chị đã cho cậu ấy đường lui, cậu ấy sẽ nhớ."] },
          { npc: ["我们已经把多收的钱退回到您的账户了。", "We've refunded the overcharge to your account.", "Chúng tôi đã hoàn số tiền thu thừa vào tài khoản anh/chị."], ok: ["您说得对，我们会加强核对流程。", "You're right, we'll tighten our checking process.", "Anh/chị nói đúng, chúng tôi sẽ siết chặt quy trình kiểm tra."] },
        ],
      },
    ],
  },
  {
    id: "arc6",
    title: ["帮游客翻译", "Translating for Stranded Tourists", "Phiên dịch giúp du khách"],
    summary: ["Mediate when a neighbouring foreign table misunderstands the self-serve sauce and fruit bar rules.", "Làm cầu nối khi bàn khách nước ngoài bên cạnh hiểu lầm quy định quầy nước chấm và trái cây tự phục vụ."],
    events: [
      {
        id: "e1",
        title: ["小料台的误会", "A sauce bar mix-up", "Hiểu lầm ở quầy nước chấm"],
        bg: "sauce_bar",
        npc: "server_xiaochen",
        hot: ["sign:小料台", "fruit:水果", "sauce_l:芝麻酱"],
        opts: [
          ["我来帮忙翻译吧：他们以为小料是免费的，不知道每人要收小料费。", "Let me help translate: they thought the sauces were free and didn't know there's a per-person sauce fee.", "Để tôi giúp phiên dịch: họ tưởng nước chấm miễn phí, không biết mỗi người phải trả phí nước chấm.", true],
          ["他们说英语，我可以跟他们解释。", "They speak English, I can explain to them.", "Họ nói tiếng Anh, tôi có thể giải thích cho họ."],
          ["这不关我的事。", "It's none of my business.", "Không phải việc của tôi."],
        ],
        v: [
          { npc: ["不好意思，旁边那桌客人好像有点误会，我英语不太好……", "Sorry, the table next to you seems to have misunderstood something, and my English isn't great…", "Xin lỗi, bàn bên cạnh hình như hiểu lầm gì đó, tiếng Anh của tôi không tốt lắm…"], ok: ["太感谢您了！原来是这样，我还以为他们不满意。", "Thank you so much! So that's it, I thought they were unhappy.", "Cảm ơn anh/chị nhiều lắm! Hoá ra là vậy, tôi còn tưởng họ không hài lòng."] },
          { npc: ["那桌外国客人拿了很多水果，我不知道怎么跟他们说。", "That foreign table took lots of fruit and I don't know how to tell them.", "Bàn khách nước ngoài kia lấy nhiều trái cây quá, tôi không biết nói với họ thế nào."], ok: ["那就麻烦您了，您说话比我得体多了。", "Then I'll leave it to you. You put things much more tactfully than I do.", "Vậy phiền anh/chị, anh/chị nói khéo hơn tôi nhiều."] },
          { npc: ["您好，请问您会说英语吗？能不能帮个小忙？", "Hello, do you speak English? Could you do me a small favour?", "Xin chào, anh/chị biết tiếng Anh không? Giúp tôi một việc nhỏ được không?"], ok: ["好吧，那我去找个会英语的同事。", "OK, I'll go find a colleague who speaks English.", "Thôi được, tôi đi tìm đồng nghiệp biết tiếng Anh."] },
        ],
      },
      {
        id: "e2",
        title: ["两边都满意", "Everyone's happy", "Hai bên đều hài lòng"],
        bg: "sauce_bar",
        npc: "server_xiaochen",
        hot: ["fruit:水果", "bowl:小碗", "lantern:灯笼"],
        opts: [
          ["我跟他们说清楚了，水果可以随便吃，但别打包带走，他们说没问题。", "I've explained: the fruit is free to eat but not to take away. They say no problem.", "Tôi giải thích rõ rồi: trái cây ăn tự do nhưng đừng gói mang về, họ nói không vấn đề.", true],
          ["他们说谢谢你们的耐心。", "They say thank you for your patience.", "Họ nói cảm ơn sự kiên nhẫn của các bạn."],
          ["他们想问小料怎么调。", "They want to know how to mix the sauces.", "Họ muốn hỏi pha nước chấm thế nào."],
        ],
        v: [
          { npc: ["怎么样？他们明白了吗？", "So? Did they understand?", "Thế nào ạ? Họ hiểu chưa?"], ok: ["太好了！今天多亏了您，这杯酸梅汤我请您。", "Wonderful! It's all thanks to you today. This sour plum drink is on me.", "Tốt quá! Hôm nay may nhờ anh/chị, ly ô mai này tôi mời."] },
          { npc: ["您跟他们聊得真开心，他们说什么了？", "You seemed to have a great chat with them. What did they say?", "Anh/chị nói chuyện với họ vui ghê, họ nói gì vậy?"], ok: ["不客气不客气，能让大家都开心就好。", "Not at all, as long as everyone's happy.", "Không có gì, miễn mọi người đều vui là được."] },
          { npc: ["他们好像又有问题了，您能再帮一下吗？", "They seem to have another question. Could you help again?", "Hình như họ lại có thắc mắc, anh/chị giúp thêm được không?"], ok: ["那我来教他们几个经典配方，您帮忙翻译。", "Then I'll show them a few classic recipes and you translate.", "Vậy tôi chỉ họ vài công thức kinh điển, anh/chị dịch giúp nhé."] },
        ],
      },
    ],
  },
  {
    id: "arc7",
    title: ["道别与本地推荐", "Idiomatic Farewell & Local Tips", "Chia tay và gợi ý địa phương"],
    summary: ["Swap travel idioms and neighbourhood tips with the floor manager.", "Trao đổi thành ngữ du lịch và gợi ý khu phố với quản lý."],
    events: [
      {
        id: "e1",
        title: ["附近好去处", "Places nearby", "Chỗ hay gần đây"],
        bg: "checkout_counter",
        npc: "manager_zhou",
        hot: ["sign:海底捞", "gift:伴手礼", "lantern:灯笼"],
        opts: [
          ["读万卷书不如行万里路，您是本地人，附近有什么值得一逛的地方吗？", "Travelling ten thousand miles beats reading ten thousand books. You're local: anything nearby worth exploring?", "Đọc vạn quyển sách không bằng đi vạn dặm đường, anh/chị là người địa phương, gần đây có chỗ nào đáng ghé không?", true, ["Opening with a 成语 shows effort and wins instant goodwill.", "Mở đầu bằng thành ngữ cho thấy sự cố gắng và lấy được thiện cảm ngay."]],
          ["附近有什么好吃的小吃街吗？", "Is there a good snack street nearby?", "Gần đây có phố ăn vặt nào ngon không?"],
          ["晚上去哪儿看夜景最好？", "Where's the best night view?", "Buổi tối ngắm cảnh đêm ở đâu đẹp nhất?"],
        ],
        v: [
          { npc: ["您是来旅游的吧？玩得怎么样？", "You're here on holiday, right? Enjoying it?", "Anh/chị đi du lịch phải không? Chơi vui không?"], ok: ["说得好！往东走十分钟有条老街，晚上灯笼一挂，特别有味道。", "Well said! Ten minutes east there's an old street; at night with the lanterns up it's full of charm.", "Nói hay lắm! Đi về phía đông mười phút có con phố cổ, tối treo đèn lồng rất có hồn."] },
          { npc: ["您明天还在这儿吗？我给您推荐几个地方。", "Are you still here tomorrow? Let me recommend a few places.", "Mai anh/chị còn ở đây không? Tôi giới thiệu vài chỗ."], ok: ["后街的夜市不错，不过吃完火锅，您可得留点肚子。", "The night market on the back street is good, but after hot pot you'd better save some room.", "Chợ đêm phố sau khá ổn, nhưng ăn lẩu xong nhớ chừa bụng nhé."] },
          { npc: ["来这儿不去江边看看，可就白来了。", "If you don't see the riverside, you've wasted the trip.", "Đến đây mà không ra bờ sông thì coi như đi uổng."], ok: ["坐轮渡最好，九点灯光秀，保证不虚此行。", "Take the ferry. The light show at nine will make the trip worthwhile.", "Đi phà là đẹp nhất, chín giờ có màn trình diễn ánh sáng, đảm bảo không uổng chuyến."] },
        ],
      },
      {
        id: "e2",
        title: ["后会有期", "Until we meet again", "Hẹn ngày gặp lại"],
        bg: "entrance_facade",
        npc: "manager_zhou",
        hot: ["door:门口", "lantern:灯笼", "sign:海底捞"],
        opts: [
          ["今天真是宾至如归，后会有期！", "Today really felt like home. Until we meet again!", "Hôm nay thật như ở nhà, hẹn ngày gặp lại!", true],
          ["下次来一定还找您。", "Next time I'll be sure to look for you.", "Lần sau đến nhất định tìm anh/chị."],
          ["谢谢，再见。", "Thanks, bye.", "Cảm ơn, tạm biệt."],
        ],
        v: [
          { npc: ["慢走啊，欢迎下次再来！", "Take care, come again!", "Đi cẩn thận nhé, hẹn lần sau lại đến!"], ok: ["哈哈，您这中文比我还地道，一路顺风！", "Haha, your Chinese is more idiomatic than mine. Have a safe trip!", "Ha ha, tiếng Trung của anh/chị còn chuẩn hơn tôi, thượng lộ bình an!"] },
          { npc: ["外面下雨了，我给您拿把伞。", "It's raining outside. Let me get you an umbrella.", "Ngoài trời mưa rồi, tôi lấy ô cho anh/chị."], ok: ["好，我在这儿等您，伞记得下次还给我哦！", "Deal, I'll be here waiting. Remember to bring the umbrella back next time!", "Được, tôi đợi anh/chị ở đây, nhớ lần sau trả ô nhé!"] },
          { npc: ["今天招待不周，请多多包涵。", "Please forgive any shortcomings in our hospitality today.", "Hôm nay tiếp đãi chưa chu đáo, mong anh/chị bỏ qua."], ok: ["哪里哪里，期待您下次光临！", "Not at all, we look forward to your next visit!", "Đâu có đâu có, mong lần sau anh/chị lại ghé!"] },
        ],
      },
    ],
  },
];
