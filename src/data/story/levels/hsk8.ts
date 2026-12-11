import type { ArcSrc } from "../author";

/** HSK 8 · Advanced negotiation and interpersonal dynamics. */
export const HSK8: ArcSrc[] = [
  {
    id: "arc1",
    title: ["商务火锅礼仪", "Business-Casual Hotpot Etiquette", "Phép tắc ăn lẩu tiếp khách"],
    summary: ["Handle seating hierarchy, serving chopsticks and toasting etiquette at a client dinner.", "Xử lý thứ bậc chỗ ngồi, đũa chung và phép mời rượu trong bữa tiếp khách."],
    events: [
      {
        id: "e1",
        title: ["主宾座", "The seat of honour", "Ghế khách chính"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["pot:鸳鸯锅", "item:公筷", "lantern:灯笼"],
        opts: [
          ["王总，您是贵客，这个位置正对着门，您请上座。", "Mr Wang, you're our guest of honour. This seat faces the door, please take it.", "Giám đốc Vương, ngài là khách quý, chỗ này đối diện cửa, mời ngài ngồi ghế trên.", true, ["The seat facing the door is the 主宾座 (seat of honour). Offer it to the most senior guest.", "Chỗ nhìn ra cửa là 主宾座 (ghế khách chính). Hãy mời người có vị trí cao nhất."]],
          ["大家随便坐吧，不用客气。", "Sit anywhere, everyone, no need for formality.", "Mọi người ngồi tự nhiên, đừng khách sáo."],
          ["王总，您想坐哪儿？", "Mr Wang, where would you like to sit?", "Giám đốc Vương, ngài muốn ngồi đâu?"],
        ],
        v: [
          { npc: ["客户马上就到了，座位你安排一下？", "The client's arriving any moment. Can you sort out the seating?", "Khách hàng sắp đến rồi, cậu sắp xếp chỗ ngồi nhé?"], ok: ["漂亮，王总笑得合不拢嘴，开了个好头。", "Nicely done, Mr Wang is all smiles. Great start.", "Đẹp lắm, Giám đốc Vương cười tươi rói, khởi đầu tốt."] },
          { npc: ["这顿饭关系到下个季度的合作，细节很重要。", "This dinner matters for next quarter's partnership; details count.", "Bữa này liên quan đến hợp tác quý sau, chi tiết rất quan trọng."], ok: ["你这规矩懂得比我还多，看来功课没白做。", "You know the etiquette better than me. Your homework paid off.", "Cậu hiểu phép tắc còn hơn mình, xem ra chuẩn bị không uổng."] },
          { npc: ["王总到了，咱们怎么招呼？", "Mr Wang's here. How do we welcome him?", "Giám đốc Vương đến rồi, mình đón tiếp thế nào?"], ok: ["对，先请客户落座，咱们再坐。", "Right, the client sits first, then us.", "Đúng, mời khách ngồi trước, rồi mình mới ngồi."] },
        ],
      },
      {
        id: "e2",
        title: ["敬酒词", "The toast", "Lời mời rượu"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["drink:啤酒", "item:公筷", "pot:鸳鸯锅"],
        opts: [
          ["我敬王总一杯，感谢您一直以来的支持，祝我们合作愉快，我干了，您随意！", "A toast to you, Mr Wang, for your continued support. Here's to a great partnership. I'll drain mine; you drink as you like!", "Tôi xin mời Giám đốc Vương một ly, cảm ơn ngài luôn ủng hộ, chúc hợp tác vui vẻ, tôi cạn, ngài tuỳ ý!", true, ["我干了，您随意: you empty your glass, the senior guest needn't. Hold your glass lower than theirs.", "我干了，您随意: mình cạn, khách cấp trên tuỳ ý. Giữ ly thấp hơn ly của họ."]],
          ["来，大家一起干杯！", "Come on, cheers everyone!", "Nào, mọi người cùng cạn ly!"],
          ["我不太会喝酒，以茶代酒可以吗？", "I'm not much of a drinker. May I toast with tea instead?", "Tôi không giỏi uống rượu, lấy trà thay rượu được không?", true],
        ],
        v: [
          { npc: ["该你敬酒了，记得杯子要比王总的低一点。", "Your turn to toast. Remember to keep your glass lower than Mr Wang's.", "Đến lượt cậu mời rượu, nhớ giữ ly thấp hơn ly Giám đốc Vương."], ok: ["王总说你这年轻人会来事儿，合作有戏！", "Mr Wang says you're a young person who knows how things work. The deal's looking good!", "Giám đốc Vương khen cậu là người trẻ biết cách cư xử, hợp tác có hy vọng rồi!"] },
          { npc: ["王总刚敬了大家一杯，你得回敬一下。", "Mr Wang just toasted everyone. You need to toast him back.", "Giám đốc Vương vừa mời mọi người, cậu phải mời lại."], ok: ["说得好，又得体又真诚。", "Well said, both proper and sincere.", "Nói hay lắm, vừa chuẩn mực vừa chân thành."] },
          { npc: ["你开车来的吧？那就以茶代酒。", "You drove here, right? Then toast with tea.", "Cậu lái xe đến phải không? Vậy lấy trà thay rượu."], ok: ["没问题，心意到了就行，王总也说了不勉强。", "No problem, the thought is what counts. Mr Wang says there's no pressure.", "Không vấn đề, tấm lòng là được, Giám đốc Vương cũng nói không ép."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["低调的生日", "Toning Down a Public Birthday Spectacle", "Sinh nhật kín đáo"],
    summary: ["Tactfully ask staff to keep a birthday greeting low-key for a socially anxious friend.", "Khéo léo nhờ nhân viên làm lời chúc sinh nhật thật kín đáo cho người bạn ngại đám đông."],
    events: [
      {
        id: "e1",
        title: ["别唱太大声", "Not too loud", "Đừng hát to quá"],
        bg: "checkout_counter",
        npc: "manager_zhou",
        hot: ["gift:生日蛋糕", "sign:灯牌", "lantern:灯笼"],
        opts: [
          ["我朋友有点社恐，你们的心意我们领了，能不能就送个长寿面，不唱歌、不举灯牌？", "My friend is a bit socially anxious. We appreciate the gesture, but could you just bring longevity noodles, no singing or light-up sign?", "Bạn tôi hơi sợ đám đông, tấm lòng các bạn chúng tôi xin nhận, có thể chỉ tặng mì trường thọ, không hát, không giơ bảng đèn được không?", true, ["社恐 (social phobia) is casual slang. Thanking first (心意我们领了) keeps the staff's pride intact.", "社恐 là tiếng lóng. Cảm ơn trước (心意我们领了) để nhân viên không bị mất hứng."]],
          ["生日歌就算了吧。", "Let's skip the birthday song.", "Thôi bỏ bài hát sinh nhật đi."],
          ["可以小声一点唱吗？", "Could you sing a bit more quietly?", "Hát nhỏ hơn một chút được không?"],
        ],
        v: [
          { npc: ["听说今天有寿星？我们准备好全套庆生了！", "I hear there's a birthday today? We've got the full celebration ready!", "Nghe nói hôm nay có người sinh nhật? Chúng tôi đã chuẩn bị trọn bộ mừng sinh nhật rồi!"], ok: ["懂了，我们安安静静地送过去，一句话不多说。", "Understood. We'll bring it quietly, without a word.", "Hiểu rồi, chúng tôi lặng lẽ mang qua, không nói thêm câu nào."] },
          { npc: ["生日服务您需要哪个版本？豪华版有十几个人一起唱。", "Which birthday package would you like? The deluxe has a dozen people singing.", "Anh/chị cần gói sinh nhật nào? Bản cao cấp có mười mấy người cùng hát."], ok: ["明白，低调版也是我们的服务之一。", "Got it. The low-key version is part of our service too.", "Hiểu rồi, bản kín đáo cũng là dịch vụ của chúng tôi."] },
          { npc: ["服务员都在排练生日歌呢，热闹得很。", "The servers are rehearsing the birthday song, it's quite a show.", "Các nhân viên đang tập bài sinh nhật, náo nhiệt lắm."], ok: ["可以，我让大家轻声唱，灯也不开了。", "Sure, I'll have everyone sing softly and leave the lights off.", "Được, tôi bảo mọi người hát nhẹ thôi, không bật đèn nữa."] },
        ],
      },
      {
        id: "e2",
        title: ["恰到好处", "Just right", "Vừa vặn"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["plate_r:长寿面", "pot:番茄锅", "item:小卡片"],
        opts: [
          ["你看，就我们几个人，安安静静地过，挺好的，生日快乐！", "See, just the few of us, nice and quiet. Happy birthday!", "Thấy chưa, chỉ mấy đứa mình, yên tĩnh thế này hay lắm, sinh nhật vui vẻ!", true],
          ["他们没有唱歌，你放心吧。", "They didn't sing, you can relax.", "Họ không hát đâu, cậu yên tâm."],
          ["其实唱一下也挺好玩的。", "Actually a song would've been kind of fun.", "Thật ra hát một chút cũng vui mà."],
        ],
        v: [
          { npc: ["哇，长寿面上还有一张小卡片……是你安排的？", "Wow, there's a little card on the longevity noodles… did you arrange this?", "Oa, trên bát mì trường thọ còn có tấm thiệp nhỏ… cậu sắp xếp à?"], ok: ["谢谢你这么懂我，这是我过得最舒服的一次生日。", "Thanks for getting me so well. This is the most comfortable birthday I've ever had.", "Cảm ơn cậu hiểu mình thế, đây là sinh nhật dễ chịu nhất của mình."] },
          { npc: ["我还以为他们会举着灯牌冲过来，吓死我了。", "I thought they'd charge over with a light-up sign. I was terrified.", "Mình còn tưởng họ sẽ giơ bảng đèn lao tới, sợ chết khiếp."], ok: ["你真细心，我都不知道怎么谢你。", "You're so thoughtful. I don't know how to thank you.", "Cậu thật tinh tế, mình không biết cảm ơn sao cho đủ."] },
          { npc: ["服务员刚才悄悄跟我说了句生日快乐，好温柔。", "The server just quietly wished me happy birthday, so sweet.", "Nhân viên vừa khẽ chúc mình sinh nhật vui vẻ, dịu dàng ghê."], ok: ["哈哈，下次吧，等我做好心理准备。", "Haha, maybe next time, once I'm mentally prepared.", "Ha ha, để lần sau, đợi mình chuẩn bị tinh thần đã."] },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["招牌菜卖完了", "Signature Stockout Negotiation", "Món đặc trưng hết hàng"],
    summary: ["Negotiate an equivalent substitute and a comped dish with the manager when fresh tripe sells out.", "Thương lượng món thay thế tương đương và món tặng với quản lý khi sách bò tươi hết."],
    events: [
      {
        id: "e1",
        title: ["毛肚没了", "No more tripe", "Hết sách bò"],
        mood: "surprised",
        bg: "dining_booth",
        npc: "manager_zhou",
        hot: ["tablet:点餐平板", "plate_l:捞派毛肚", "plate_r:鸭肠"],
        opts: [
          ["理解理解，不过我们就是冲着毛肚来的，能不能换成同价位、口感接近的，比如黄喉或者鸭肠？", "I understand, but tripe is what we came for. Could we swap to something at the same price with a similar bite, like aorta or duck intestines?", "Tôi hiểu, nhưng chúng tôi đến vì sách bò, có thể đổi sang món cùng giá, cảm giác ăn tương tự như cuống tim hay ruột vịt không?", true],
          ["那太可惜了，你们有什么推荐？", "That's a shame. What do you recommend?", "Tiếc quá, các bạn gợi ý món gì?"],
          ["没毛肚还吃什么火锅！", "What's hot pot without tripe!", "Không có sách bò thì ăn lẩu gì nữa!"],
        ],
        v: [
          { npc: ["实在抱歉，今天的鲜毛肚刚刚卖完了。", "I'm truly sorry, today's fresh tripe has just sold out.", "Thật sự xin lỗi, sách bò tươi hôm nay vừa bán hết."], ok: ["没问题，黄喉按毛肚的价格给您算，再送一份鸭肠尝尝。", "No problem. I'll charge the aorta at the tripe price and give you duck intestines to try, on us.", "Không vấn đề, cuống tim tính theo giá sách bò, tặng thêm một phần ruột vịt để nếm thử."] },
          { npc: ["今天毛肚供应出了点问题，给您添麻烦了。", "There was a tripe supply issue today, sorry for the inconvenience.", "Hôm nay nguồn sách bò gặp chút vấn đề, làm phiền anh/chị rồi."], ok: ["您这个提议很合理，我做主给您换。", "That's a very fair suggestion. I'll authorise the swap.", "Đề nghị này rất hợp lý, tôi quyết định đổi cho anh/chị."] },
          { npc: ["您点的毛肚……我得跟您说声对不起。", "About the tripe you ordered… I owe you an apology.", "Món sách bò anh/chị gọi… tôi phải nói lời xin lỗi."], ok: ["我明白您的心情，这样，我给您换一个，再送一个，您看行吗？", "I understand how you feel. How about I swap one dish and add another on the house?", "Tôi hiểu tâm trạng anh/chị, thế này nhé, tôi đổi cho một món và tặng thêm một món, được không?"] },
        ],
      },
      {
        id: "e2",
        title: ["谈妥了", "A deal", "Thoả thuận xong"],
        bg: "dining_booth",
        npc: "manager_zhou",
        hot: ["plate_l:黄喉", "plate_r:鸭肠", "pot:清油麻辣锅"],
        opts: [
          ["这样安排挺有诚意的，那就麻烦你们了，下次来希望能吃上毛肚。", "That's a sincere offer. We'll go with it, and hope to have tripe next time.", "Sắp xếp vậy rất có thành ý, phiền các bạn nhé, lần sau mong được ăn sách bò.", true],
          ["那能再打个折吗？", "Then could we get a discount as well?", "Vậy có thể giảm giá thêm không?"],
          ["好吧，就这样。", "Fine, that'll do.", "Thôi được, vậy đi."],
        ],
        v: [
          { npc: ["您看这样处理，您还满意吗？", "Are you satisfied with this arrangement?", "Xử lý thế này anh/chị có hài lòng không?"], ok: ["一定！下次您提前在小程序上预订，我们给您留着。", "Definitely! Next time book ahead in the mini-app and we'll save some for you.", "Nhất định! Lần sau đặt trước trên mini-app, chúng tôi giữ phần cho anh/chị."] },
          { npc: ["黄喉和鸭肠马上上，鸭肠是我们送的。", "The aorta and duck intestines are coming. The duck intestines are on us.", "Cuống tim và ruột vịt lên ngay, ruột vịt là quà tặng."], ok: ["谢谢您体谅，这是我的名片，有事直接找我。", "Thanks for understanding. Here's my card, contact me directly anytime.", "Cảm ơn anh/chị thông cảm, đây là danh thiếp của tôi, có việc cứ tìm tôi."] },
          { npc: ["还有什么我能为您做的吗？", "Is there anything else I can do for you?", "Tôi còn có thể làm gì cho anh/chị không?"], ok: ["折扣这个我做不了主，不过可以再送您一份甜品。", "I can't approve a discount, but I can add a dessert for you.", "Giảm giá thì tôi không quyết được, nhưng có thể tặng thêm một phần tráng miệng."] },
        ],
      },
    ],
  },
  {
    id: "arc4",
    title: ["快嘴斗贫", "Rapid Regional Banter", "Đấu khẩu nhanh nhảu"],
    summary: ["Keep pace with the noodle master's fast Sichuan and northern humour during an interactive trick.", "Theo kịp lối đùa nhanh kiểu Tứ Xuyên và miền Bắc của thầy múa mì trong màn tương tác."],
    events: [
      {
        id: "e1",
        title: ["面要甩过来了", "Here comes the noodle", "Mì sắp quăng tới"],
        bg: "noodle_stage",
        npc: "noodle_master_wang",
        hot: ["noodles:捞面", "sign:表演", "pot:番茄锅"],
        opts: [
          ["来吧师傅，我站这儿不动，您要是甩到我，这碗面可得您请！", "Bring it on, master! I'll stand still, and if you hit me, this bowl's on you!", "Cứ tới đi sư phụ, tôi đứng yên đây, nếu quăng trúng tôi thì bát mì này sư phụ mời nhé!", true, ["Matching banter with a playful 'bet' is how you win over a performer.", "Đáp lại câu đùa bằng một 'kèo cược' vui vẻ là cách chiếm cảm tình nghệ sĩ."]],
          ["哎哟，我有点怕，您慢点儿！", "Whoa, I'm a bit scared, slow down!", "Ối, tôi hơi sợ, sư phụ chậm thôi!"],
          ["您说太快了，我没听懂。", "You're talking too fast, I didn't get it.", "Sư phụ nói nhanh quá, tôi không hiểu."],
        ],
        v: [
          { npc: ["这位朋友胆子大不大？我这面可是长了眼睛的！", "Is our friend here brave? My noodle has eyes, you know!", "Bạn này có gan không? Sợi mì của tôi có mắt đấy nhé!"], ok: ["嘿，巴适得板！你这嘴皮子比我还溜！", "Hey, brilliant! Your tongue is quicker than mine!", "Hay quá trời! Cái miệng của bạn còn lém hơn tôi!"] },
          { npc: ["来来来，帮我个忙，伸出手，别眨眼！", "Come, come, give me a hand. Hold out your arm and don't blink!", "Nào nào, giúp tôi một tay, đưa tay ra, đừng chớp mắt!"], ok: ["哈哈，我王师傅从来不失手，放心！", "Haha, Master Wang never misses, don't worry!", "Ha ha, sư phụ Vương chưa bao giờ trượt tay, yên tâm!"] },
          { npc: ["我这一甩，从成都甩到北京，你接不接得住？", "With one fling I'll send it from Chengdu to Beijing. Can you catch it?", "Tôi quăng một cái từ Thành Đô đến Bắc Kinh, bạn đỡ nổi không?"], ok: ["哟，接得漂亮！你这是练过的吧？", "Ooh, nice catch! You've practised this, haven't you?", "Ồ, đỡ đẹp lắm! Bạn luyện qua rồi phải không?"] },
        ],
      },
      {
        id: "e2",
        title: ["接住梗", "Catching the joke", "Bắt được câu đùa"],
        bg: "noodle_stage",
        npc: "noodle_master_wang",
        hot: ["noodles:捞面", "plate_l:捞派捞面", "lantern:灯笼"],
        opts: [
          ["师傅，您这手艺不去春晚可惜了，我第一个给您投票！", "Master, it's a shame your skills aren't on the Spring Festival Gala. I'd be the first to vote for you!", "Sư phụ ơi, tay nghề này không lên Gala mừng xuân thì phí quá, tôi bỏ phiếu đầu tiên!", true],
          ["您是四川人吧？听口音像。", "You're from Sichuan, right? Your accent sounds like it.", "Sư phụ là người Tứ Xuyên phải không? Nghe giọng giống."],
          ["哈哈，太好笑了。", "Haha, that's hilarious.", "Ha ha, buồn cười quá."],
        ],
        v: [
          { npc: ["怎么样，我这面是不是比你们老板的心还宽？", "So, isn't my noodle wider than your boss's heart?", "Thế nào, sợi mì của tôi có rộng hơn lòng sếp các bạn không?"], ok: ["哈哈哈，春晚我不去，我在这儿天天演春晚！", "Hahaha, I don't need the Gala, I put on a Gala here every day!", "Ha ha ha, Gala thì tôi không đi, ở đây ngày nào tôi cũng diễn Gala!"] },
          { npc: ["我这面啊，比我的工龄还长，你信不信？", "This noodle is longer than my years on the job, believe it or not?", "Sợi mì này còn dài hơn thâm niên của tôi, tin không?"], ok: ["耳朵尖哦！我是自贡的，我们那儿说话就是这么快。", "Sharp ears! I'm from Zigong; that's just how fast we talk.", "Thính tai đấy! Tôi người Tự Cống, ở đó ai cũng nói nhanh thế."] },
          { npc: ["你们外国朋友是不是觉得我们中国人都会功夫？", "Do you foreign friends think all Chinese people know kung fu?", "Các bạn nước ngoài có nghĩ người Trung Quốc ai cũng biết võ không?"], ok: ["笑一笑十年少，多笑笑，面更好吃！", "Laugh and stay young! Smile more and the noodles taste better!", "Cười một cái trẻ mười tuổi, cười nhiều mì càng ngon!"] },
        ],
      },
    ],
  },
  {
    id: "arc5",
    title: ["化解碰撞", "De-escalating a Table-Side Bump", "Xoa dịu va chạm"],
    summary: ["Smooth the tension after a neighbouring diner accidentally bumps your server.", "Làm dịu căng thẳng sau khi khách bàn bên vô tình va vào nhân viên phục vụ."],
    events: [
      {
        id: "e1",
        title: ["汤洒了", "A spill", "Đổ nước lẩu"],
        mood: "surprised",
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:番茄锅", "item:热毛巾", "plate_l:精品肥牛"],
        opts: [
          ["大家都没烫着吧？人多地方窄，谁也不是故意的，先收拾一下就好。", "Nobody's burnt, right? It's crowded and tight, no one meant it. Let's just clean up.", "Mọi người không ai bị bỏng chứ? Đông người chỗ chật, chẳng ai cố ý, dọn dẹp chút là được.", true, ["Check safety first, then frame it as nobody's fault (谁也不是故意的).", "Hỏi an toàn trước, rồi nói không ai có lỗi (谁也不是故意的)."]],
          ["你没事吧？手有没有烫到？", "Are you OK? Did you burn your hand?", "Bạn không sao chứ? Tay có bị bỏng không?", true],
          ["哎，那桌客人也太不小心了。", "Ugh, that table is so careless.", "Ôi, bàn kia bất cẩn quá."],
        ],
        v: [
          { npc: ["对不起对不起！旁边客人起身撞了我一下，汤洒了一点。", "Sorry, sorry! The guest next to you stood up and bumped me, some broth spilled.", "Xin lỗi xin lỗi! Khách bên cạnh đứng dậy va vào tôi, đổ một chút nước lẩu."], ok: ["谢谢您这么体谅，我马上擦干净，再给您换个新锅。", "Thank you for being so understanding. I'll wipe it up and bring a fresh pot.", "Cảm ơn anh/chị thông cảm, tôi lau sạch ngay và đổi nồi mới."] },
          { npc: ["隔壁那位先生好像有点不高兴……", "The gentleman next door seems a bit upset…", "Anh khách bàn bên hình như hơi không vui…"], ok: ["您一句话，气氛一下子就缓和了。", "One sentence from you and the mood instantly eased.", "Một câu của anh/chị mà không khí dịu hẳn."] },
          { npc: ["没事没事，是我没站稳。", "It's fine, it's fine, I lost my footing.", "Không sao không sao, tại tôi đứng không vững."], ok: ["我没事，谢谢您关心，这点小事不算什么。", "I'm fine, thanks for asking. It's nothing.", "Tôi không sao, cảm ơn anh/chị quan tâm, chuyện nhỏ thôi."] },
        ],
      },
      {
        id: "e2",
        title: ["握手言和", "Shaking hands", "Bắt tay làm lành"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["drink:啤酒", "pot:番茄锅", "lantern:灯笼"],
        opts: [
          ["不打不相识嘛，来，我敬您一杯，这事就翻篇了。", "No harm, no foul, that's how friends are made! Here, a toast to you and let's turn the page.", "Không đánh không quen mà, nào, tôi mời anh một ly, chuyện này cho qua nhé.", true],
          ["没关系，您也不是故意的。", "It's fine, you didn't do it on purpose.", "Không sao, anh cũng không cố ý."],
          ["下次小心点就行了。", "Just be more careful next time.", "Lần sau cẩn thận chút là được."],
        ],
        v: [
          { npc: ["隔壁那位大哥过来道歉了，你说两句？", "The guy from next door came over to apologise. Want to say something?", "Anh bàn bên qua xin lỗi rồi, cậu nói vài câu đi?"], ok: ["哈哈，大哥说你够爽快，还要加你微信呢。", "Haha, he says you're a straight shooter and wants to add you on WeChat.", "Ha ha, anh ấy khen cậu thẳng tính, còn muốn kết bạn WeChat đấy."] },
          { npc: ["那位先生说要请我们喝饮料赔个不是。", "That gentleman wants to buy us drinks to make amends.", "Anh khách đó nói muốn mời mình đồ uống để xin lỗi."], ok: ["你处理得真大气，我学到了。", "You handled that so graciously. I've learned something.", "Cậu xử lý thật đại lượng, mình học được rồi."] },
          { npc: ["刚才的事，他好像挺不好意思的。", "He seems pretty embarrassed about what happened.", "Chuyện vừa rồi, hình như anh ấy ngại lắm."], ok: ["嗯，说得没错，不过语气再软一点就更好了。", "Hm, you're not wrong, but a slightly softer tone would be even better.", "Ừ, nói không sai, nhưng giọng mềm hơn chút thì càng tốt."] },
        ],
      },
    ],
  },
  {
    id: "arc6",
    title: ["包间团餐", "Private Room Group Terms", "Đặt phòng riêng cho nhóm"],
    summary: ["Negotiate minimum spend and deposit flexibility for a 12-person farewell banquet.", "Thương lượng mức chi tối thiểu và tiền cọc cho tiệc chia tay 12 người."],
    events: [
      {
        id: "e1",
        title: ["最低消费", "Minimum spend", "Mức chi tối thiểu"],
        bg: "checkout_counter",
        npc: "manager_zhou",
        hot: ["sign:包间", "receipt:账单", "card:定金"],
        opts: [
          ["我们十二个人，人均预算一百五左右，最低消费两千的话，能不能把饮料和甜品也算进去？", "We're twelve, about 150 a head. If the minimum spend is 2,000, could drinks and desserts count towards it?", "Chúng tôi mười hai người, ngân sách khoảng 150 mỗi người, nếu chi tối thiểu là 2000 thì đồ uống và tráng miệng có được tính vào không?", true, ["State your numbers first: concrete figures make the negotiation easier for both sides.", "Đưa con số trước: số liệu cụ thể giúp hai bên thương lượng dễ hơn."]],
          ["包间一定要最低消费吗？", "Does the private room really need a minimum spend?", "Phòng riêng nhất định phải có mức chi tối thiểu à?"],
          ["太贵了，便宜点吧。", "Too expensive, make it cheaper.", "Đắt quá, rẻ hơn chút đi."],
        ],
        v: [
          { npc: ["包间周末的最低消费是两千元，需要先付五百定金。", "The weekend minimum for a private room is 2,000 yuan, with a 500 deposit up front.", "Phòng riêng cuối tuần chi tối thiểu 2000 tệ, cần đặt cọc trước 500."], ok: ["可以，酒水甜品都算，这样您肯定能达到。", "Yes, drinks and desserts all count. You'll reach it easily.", "Được, đồ uống và tráng miệng đều tính, vậy chắc chắn đạt."] },
          { npc: ["您要订包间？几位，什么时候？", "You'd like a private room? How many people, and when?", "Anh/chị muốn đặt phòng riêng? Mấy người, khi nào?"], ok: ["您算得很清楚，我按团餐标准给您做个方案。", "You've worked it out clearly. I'll draw up a group-dinner plan for you.", "Anh/chị tính rõ ràng quá, tôi sẽ lập phương án theo tiêu chuẩn tiệc nhóm."] },
          { npc: ["十二个人的话，大包间比较合适。", "For twelve, the large private room would suit you best.", "Mười hai người thì phòng lớn là hợp nhất."], ok: ["这是规定，不过我可以帮您争取送一个果盘。", "It's the policy, but I can try to get you a free fruit platter.", "Đây là quy định, nhưng tôi có thể xin tặng anh/chị một đĩa trái cây."] },
        ],
      },
      {
        id: "e2",
        title: ["定金能退吗", "Refundable deposit?", "Tiền cọc có hoàn không?"],
        bg: "checkout_counter",
        npc: "manager_zhou",
        hot: ["card:定金", "scanner:扫码", "receipt:合同"],
        opts: [
          ["万一有人临时来不了，人数少了，定金能不能保留到下次，而不是直接不退？", "If someone can't make it last minute and we're fewer, could the deposit carry over to next time instead of being forfeited?", "Lỡ có người đột xuất không đến được, số người ít đi, tiền cọc có thể bảo lưu cho lần sau thay vì không hoàn không?", true],
          ["定金可以退吗？", "Is the deposit refundable?", "Tiền cọc có hoàn được không?"],
          ["能不能不交定金？", "Can we skip the deposit?", "Không đặt cọc được không?"],
        ],
        v: [
          { npc: ["定金付了以后，包间就给您留着了。", "Once the deposit's paid, the room is held for you.", "Đặt cọc xong là phòng được giữ cho anh/chị."], ok: ["可以，提前二十四小时告诉我们，定金可以转到下次用。", "Yes, tell us 24 hours ahead and the deposit carries over to your next visit.", "Được, báo trước 24 giờ, tiền cọc có thể chuyển sang lần sau."] },
          { npc: ["还有什么条件需要确认的吗？", "Any other terms you'd like to confirm?", "Còn điều kiện nào cần xác nhận không?"], ok: ["您想得真周到，我在合同上写清楚。", "Very thorough of you. I'll put it in writing in the agreement.", "Anh/chị nghĩ chu đáo thật, tôi ghi rõ vào hợp đồng."] },
          { npc: ["我们一般不退定金，不过可以商量。", "We don't usually refund deposits, but it's negotiable.", "Thường thì chúng tôi không hoàn cọc, nhưng có thể thương lượng."], ok: ["这个比较难，不过定金可以少交一点，三百就行。", "That's tricky, but the deposit can be smaller: 300 will do.", "Cái này hơi khó, nhưng có thể đặt cọc ít hơn, 300 là được."] },
        ],
      },
    ],
  },
  {
    id: "arc7",
    title: ["高情商表扬", "High-EQ Staff Recognition", "Khen ngợi tinh tế"],
    summary: ["Praise a standout trainee specifically to the shift manager without embarrassing them.", "Khen cụ thể một nhân viên mới xuất sắc với quản lý ca mà không làm họ ngượng."],
    events: [
      {
        id: "e1",
        title: ["跟店长说", "A word with the manager", "Nói với quản lý"],
        bg: "checkout_counter",
        npc: "manager_zhou",
        hot: ["sign:海底捞", "receipt:账单", "lantern:灯笼"],
        opts: [
          ["想跟您说一声，今天负责我们桌的小陈特别用心，我朋友过敏，他主动换了所有餐具，这种细节真难得。", "I wanted to tell you: Xiao Chen at our table was so attentive. My friend has allergies and he replaced all the utensils without being asked. That kind of detail is rare.", "Muốn nói với anh/chị: hôm nay Tiểu Trần phục vụ bàn tôi rất tận tâm, bạn tôi bị dị ứng, cậu ấy chủ động thay hết dụng cụ, chi tiết như vậy thật hiếm có.", true, ["Specific praise (what, when, why it mattered) counts far more than 'he's great'.", "Lời khen cụ thể (việc gì, khi nào, vì sao) có giá trị hơn nhiều so với 'cậu ấy giỏi'."]],
          ["你们的服务员很好。", "Your server is very good.", "Nhân viên của các bạn rất tốt."],
          ["小陈应该加工资。", "Xiao Chen should get a raise.", "Tiểu Trần nên được tăng lương."],
        ],
        v: [
          { npc: ["您好，今天用餐体验怎么样？有什么意见尽管提。", "Hello, how was your experience today? Any feedback is welcome.", "Xin chào, trải nghiệm hôm nay thế nào? Có góp ý gì cứ nói."], ok: ["谢谢您说得这么具体，我会在晨会上表扬他。", "Thank you for being so specific. I'll praise him at the morning meeting.", "Cảm ơn anh/chị nói cụ thể thế, tôi sẽ khen cậu ấy trong buổi họp sáng."] },
          { npc: ["我看您跟我们服务员聊得挺好的。", "I see you got on well with our server.", "Tôi thấy anh/chị nói chuyện với nhân viên chúng tôi rất vui."], ok: ["他还在实习期，您这几句话对他太重要了。", "He's still a trainee. Those words mean a lot to him.", "Cậu ấy vẫn đang thực tập, mấy câu của anh/chị rất quan trọng với cậu ấy."] },
          { npc: ["请问您是要留言还是填评价表？", "Would you like to leave a note or fill in a feedback form?", "Anh/chị muốn để lại lời nhắn hay điền phiếu đánh giá?"], ok: ["哈哈，这个我记下了，会认真考虑的。", "Haha, noted. I'll seriously consider it.", "Ha ha, tôi ghi nhận rồi, sẽ cân nhắc nghiêm túc."] },
        ],
      },
      {
        id: "e2",
        title: ["别让他尴尬", "Don't embarrass him", "Đừng làm cậu ấy ngượng"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:番茄锅", "drink:酸梅汤", "item:小卡片"],
        opts: [
          ["没什么，是你做得好，我只是实话实说。加油！", "It's nothing, you did a great job and I just told the truth. Keep it up!", "Có gì đâu, bạn làm tốt, tôi chỉ nói sự thật. Cố lên!", true],
          ["你以后会当店长的。", "You'll be a manager one day.", "Sau này bạn sẽ làm quản lý."],
          ["不用谢，应该的。", "No need to thank me, it's only right.", "Không cần cảm ơn, nên làm mà."],
        ],
        v: [
          { npc: ["店长刚才夸我了，说是您表扬的……我都不知道说什么好。", "The manager just praised me and said it was you… I don't know what to say.", "Quản lý vừa khen tôi, nói là anh/chị khen… tôi không biết nói gì nữa."], ok: ["谢谢您！我会继续努力的。", "Thank you! I'll keep working hard.", "Cảm ơn anh/chị! Tôi sẽ tiếp tục cố gắng."] },
          { npc: ["您是不是跟店长说了什么？我有点紧张。", "Did you say something to the manager? I'm a bit nervous.", "Anh/chị có nói gì với quản lý không? Tôi hơi lo."], ok: ["借您吉言！今天能服务您真开心。", "From your lips to heaven! It was a joy serving you today.", "Mượn lời chúc của anh/chị! Hôm nay được phục vụ anh/chị thật vui."] },
          { npc: ["这是我写的小卡片，谢谢您的鼓励。", "Here's a little card I wrote, thanks for the encouragement.", "Đây là tấm thiệp nhỏ tôi viết, cảm ơn sự động viên của anh/chị."], ok: ["您真好，欢迎常来！", "You're so kind, please come often!", "Anh/chị tốt quá, mong anh/chị thường xuyên ghé!"] },
        ],
      },
    ],
  },
];
