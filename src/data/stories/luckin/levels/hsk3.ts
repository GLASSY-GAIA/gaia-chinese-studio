import type { ArcSrc } from "@/data/story/author";
import { LK, LUCKIN_NPCS as N } from "../catalog";

/** HSK 3 · 像常客一样点咖啡. Preferences with reasons, asking about flavour and ingredients, ordering for two. */
export const LK_HSK3: ArcSrc[] = [
  {
    id: "arc1",
    title: ["选择适合自己的咖啡", "Finding Your Favourite Drink", "Tìm đồ uống hợp với mình"],
    summary: ["Before work, a coworker asks what you drink. Ask the barista what's less bitter, what's inside, and adjust your drink.", "Trước giờ làm, đồng nghiệp hỏi bạn uống gì. Hỏi barista món nào ít đắng, có gì bên trong, rồi điều chỉnh đồ uống."],
    events: [
      {
        id: "e1",
        title: ["今天喝什么", "What are we drinking today?", "Hôm nay uống gì?"],
        bg: "lk_outside",
        npc: N.coworker,
        hot: LK("lk_outside", "sign", "poster", "qr"),
        opts: [
          ["我早上一般喝咖啡，不然上班没精神。", "I usually have coffee in the morning, otherwise I'm sleepy at work.", "Buổi sáng tôi thường uống cà phê, không thì đi làm không tỉnh.", true, ["一般 = usually. 不然 = otherwise: give a reason, it sounds natural.", "一般 = thường. 不然 = nếu không thì: đưa lý do nghe tự nhiên."]],
          ["今天我想喝茶，咖啡喝多了睡不着。", "I'd like tea today, too much coffee and I can't sleep.", "Hôm nay tôi muốn uống trà, uống nhiều cà phê không ngủ được."],
          ["我喜欢喝有牛奶的，比如拿铁。", "I like drinks with milk, like a latte.", "Tôi thích đồ uống có sữa, ví dụ latte."],
        ],
        replies: {
          0: ["我跟你一样，不喝咖啡上班没精神。", "Same as you; no coffee, no energy for work.", "Mình cũng vậy, không uống cà phê là không có sức đi làm."],
          1: ["喝茶也好，瑞幸的茉莉花茶不错。", "Tea's good too; Luckin's jasmine tea is nice.", "Uống trà cũng tốt, trà hoa nhài của Luckin ngon."],
          2: ["拿铁啊，我也喜欢有牛奶的。", "A latte, nice. I like milky ones too.", "Latte à, mình cũng thích loại có sữa."],
        },
        wrong: [
          ["我的护照找不到了。", "I can't find my passport.", "Tôi không tìm thấy hộ chiếu."],
          ["这个电影太长了。", "This film is too long.", "Bộ phim này dài quá."],
          ["我们坐地铁去吧。", "Let's take the subway.", "Mình đi tàu điện ngầm đi."],
        ],
        mem: { 0: { coffee: { favoriteCategory: "coffee" } }, 1: { coffee: { favoriteCategory: "tea" } }, 2: { coffee: { favoriteCategory: "latte" } } },
        recall: [{ when: "coffee:cat:latte", npc: ["早！你还是喝拿铁吗？还是今天换一个？", "Morning! Still a latte for you? Or switching today?", "Chào buổi sáng! Bạn vẫn uống latte à? Hay hôm nay đổi món?"] }],
        v: [
          { npc: ["早！上班前喝点儿什么？", "Morning! What are you having before work?", "Chào! Trước giờ làm uống gì?"], ok: ["我跟你一样，走，进去点吧。", "Same as you. Come on, let's go order.", "Mình cũng vậy, đi, vào gọi thôi."] },
          { npc: ["你每天早上都喝咖啡吗？", "Do you drink coffee every morning?", "Sáng nào bạn cũng uống cà phê à?"], ok: ["有道理。我今天也要来一杯。", "Makes sense. I'll have one today too.", "Có lý. Hôm nay mình cũng làm một ly."] },
          { npc: ["时间还早，买杯喝的吧。你喝咖啡还是茶？", "It's still early, let's grab a drink. Coffee or tea?", "Còn sớm, mua gì uống đi. Bạn uống cà phê hay trà?"], ok: ["好，我请你！", "OK, my treat!", "Được, mình mời!"] },
        ],
      },
      {
        id: "e2",
        title: ["咖啡推荐", "Ask for a recommendation", "Nhờ gợi ý cà phê"],
        bg: "lk_inside",
        npc: N.barista,
        hot: LK("lk_inside", "beans", "cup1@美式咖啡", "cup2@生椰拿铁"),
        opts: [
          ["哪种比较不苦？你能推荐一下吗？", "Which one is less bitter? Could you recommend one?", "Loại nào ít đắng hơn? Bạn gợi ý giúp được không?", true, ["比较 + adjective compares politely. 推荐一下 = recommend something for me.", "比较 + tính từ để so sánh lịch sự. 推荐一下 = gợi ý giúp."]],
          ["我想要咖啡味道浓一点的。", "I want something with a stronger coffee flavour.", "Tôi muốn loại có vị cà phê đậm hơn."],
          ["有没有甜一点、不太苦的？", "Is there something a bit sweeter and not too bitter?", "Có loại nào ngọt hơn chút, không đắng lắm không?"],
        ],
        wrong: [
          ["我想租一个房子。", "I want to rent a flat.", "Tôi muốn thuê một căn nhà."],
          ["他的汉语说得很好。", "His Chinese is very good.", "Tiếng Trung của anh ấy rất giỏi."],
          ["请问，银行几点开门？", "Excuse me, when does the bank open?", "Xin hỏi, ngân hàng mấy giờ mở cửa?"],
        ],
        recall: [{ when: "coffee:sweet:无糖", npc: ["你上次说不喜欢太甜的，我推荐美式或者无糖拿铁。", "You said last time you don't like it too sweet, so I'd recommend an Americano or a sugar-free latte.", "Lần trước bạn nói không thích quá ngọt, tôi gợi ý Americano hoặc latte không đường."] }],
        v: [
          { npc: ["想喝什么味道的？我可以给你推荐。", "What kind of flavour do you want? I can recommend something.", "Bạn muốn vị thế nào? Tôi gợi ý cho."], ok: ["那试试生椰拿铁，比美式甜，不太苦。", "Then try the coconut latte, it's sweeter than an Americano, not too bitter.", "Vậy thử latte dừa, ngọt hơn Americano, không đắng lắm."] },
          { npc: ["美式比较苦，拿铁有牛奶，比较香。", "The Americano is more bitter, the latte has milk and is more fragrant.", "Americano đắng hơn, latte có sữa nên thơm hơn."], ok: ["想要浓的话，可以加一份浓缩。", "If you want it stronger, add a shot of espresso.", "Muốn đậm thì có thể thêm một shot espresso."] },
          { npc: ["又来啦？想换个口味的话，我们的生椰拿铁卖得最好。", "Back again? If you fancy a change, our coconut latte sells best.", "Lại đến à? Muốn đổi vị thì latte dừa bán chạy nhất."], ok: ["好，我帮你做一杯不太甜的。", "OK, I'll make you one that's not too sweet.", "Được, tôi làm cho bạn một ly không quá ngọt."] },
        ],
      },
      {
        id: "e3",
        title: ["了解饮料成分", "What's in it?", "Hỏi thành phần đồ uống"],
        bg: "lk_inside",
        npc: N.barista,
        hot: LK("lk_inside", "milk", "oat", "cup1@茉莉花茶"),
        prop: { type: "luckin_order", prompt: ["Open a drink's detail page and read its ingredients (成分).", "Mở trang chi tiết một món và đọc thành phần (成分)."], luckin: { step: "drink", drink: "jasmine_tea" } },
        opts: [
          ["请问，这个里面有牛奶吗？", "Excuse me, is there milk in this?", "Xin hỏi, trong này có sữa không?", true, ["里面有…吗 = is there … inside? Very useful with allergies.", "里面有…吗 = bên trong có… không? Rất hữu ích khi bị dị ứng."]],
          ["茉莉花茶含有咖啡因吗？", "Does the jasmine tea contain caffeine?", "Trà hoa nhài có chứa caffeine không?"],
          ["它的成分是什么？我晚上不想喝咖啡。", "What's in it? I don't want coffee in the evening.", "Thành phần là gì? Buổi tối tôi không muốn uống cà phê."],
        ],
        wrong: [
          ["我想换一个房间。", "I'd like to change rooms.", "Tôi muốn đổi phòng."],
          ["这双鞋太小了。", "These shoes are too small.", "Đôi giày này nhỏ quá."],
          ["我在等公共汽车。", "I'm waiting for the bus.", "Tôi đang chờ xe buýt."],
        ],
        v: [
          { npc: ["有什么问题可以问我。", "Ask me if you have any questions.", "Có thắc mắc gì cứ hỏi tôi."], ok: ["茉莉花茶里面没有牛奶，也没有咖啡。", "There's no milk and no coffee in the jasmine tea.", "Trà hoa nhài không có sữa, cũng không có cà phê."] },
          { npc: ["这个是茶，那个是拿铁。你想了解哪个？", "This is tea, that's a latte. Which do you want to know about?", "Cái này là trà, cái kia là latte. Bạn muốn biết cái nào?"], ok: ["拿铁有牛奶，可以换燕麦奶。", "The latte has milk, you can swap to oat milk.", "Latte có sữa, có thể đổi sang sữa yến mạch."] },
          { npc: ["你对什么过敏吗？", "Are you allergic to anything?", "Bạn có dị ứng gì không?"], ok: ["放心，成分都写在App上。", "Don't worry, all the ingredients are in the app.", "Yên tâm, thành phần đều ghi trên app."] },
        ],
      },
      {
        id: "e4",
        title: ["调整饮料", "Customise your drink", "Điều chỉnh đồ uống"],
        bg: "lk_inside",
        npc: N.clerk,
        hot: LK("lk_inside", "oat", "cup2@拿铁", "counter_pad"),
        prop: { type: "luckin_order", prompt: ["Customise a latte: pick the milk, ice and sugar you really want, then add it to the cart.", "Tùy chỉnh latte: chọn sữa, đá và đường bạn muốn, rồi thêm vào giỏ."], luckin: { step: "cart", drink: "latte" } },
        opts: [
          ["我要{drink}，因为我喝牛奶肚子不舒服。", "I'll have {drink}, because milk upsets my stomach.", "Cho tôi {drink}, vì uống sữa tôi bị đau bụng.", true, ["因为 + reason makes a special request sound reasonable, not demanding.", "因为 + lý do làm yêu cầu đặc biệt nghe hợp lý, không đòi hỏi."]],
          ["可以少冰吗？太冰了我牙疼。", "Can I have less ice? Too cold hurts my teeth.", "Ít đá được không? Lạnh quá tôi ê răng."],
          ["请帮我换成燕麦奶，少糖。", "Please switch it to oat milk, less sugar.", "Đổi giúp tôi sang sữa yến mạch, ít đường."],
        ],
        replies: {
          0: ["没问题，给你换燕麦奶。", "No problem, I'll switch it to oat milk.", "Không vấn đề, đổi sang sữa yến mạch cho bạn."],
          1: ["好的，少冰，我备注好了。", "OK, less ice, I've noted it.", "Vâng, ít đá, tôi ghi chú rồi."],
          2: ["好，燕麦奶加少糖，换奶多两块。", "OK, oat milk and less sugar; the milk swap is two kuai extra.", "Vâng, sữa yến mạch, ít đường; đổi sữa thêm hai tệ."],
        },
        wrong: [
          ["我要一张地图。", "I want a map.", "Tôi muốn một tấm bản đồ."],
          ["你的生日是几月几号？", "When's your birthday?", "Sinh nhật bạn ngày mấy tháng mấy?"],
          ["我们下午去爬山吧。", "Let's go hiking this afternoon.", "Chiều nay mình đi leo núi đi."],
        ],
        mem: { 0: { coffee: { preferredMilk: "燕麦奶" } }, 1: { coffee: { preferredTemp: "少冰" } }, 2: { coffee: { preferredMilk: "燕麦奶", preferredSweetness: "少糖" } } },
        recall: [{ when: "coffee:milk:燕麦奶", npc: ["还是燕麦奶的，对吧？要不要再调一下甜度？", "Oat milk again, right? Want to adjust the sweetness too?", "Vẫn sữa yến mạch nhé? Có muốn chỉnh độ ngọt không?"] }],
        remember: { coffee: { order: true } },
        v: [
          { npc: ["拿铁可以换燕麦奶，也可以少冰少糖。你要怎么调？", "The latte can have oat milk, less ice or less sugar. How would you like it?", "Latte có thể đổi sữa yến mạch, ít đá hoặc ít đường. Bạn muốn chỉnh thế nào?"], ok: ["没问题，我给你备注好了。", "No problem, I've added the note.", "Không vấn đề, tôi ghi chú rồi."] },
          { npc: ["这杯还有什么要求吗？", "Any other requests for this cup?", "Ly này còn yêu cầu gì không?"], ok: ["明白，换燕麦奶多两块。", "Got it, oat milk is two kuai extra.", "Hiểu rồi, đổi sữa yến mạch thêm hai tệ."] },
          { npc: ["你要正常的，还是想改一下？", "Standard, or do you want to change something?", "Bạn lấy bình thường hay muốn đổi gì?"], ok: ["好的，这样喝会更舒服。", "OK, that'll be easier on you.", "Vâng, uống thế này sẽ dễ chịu hơn."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["和朋友一起点咖啡", "Ordering with a Friend", "Gọi cà phê cùng bạn"],
    summary: ["Order for a friend, check both drinks in the cart, then sort out a mistake at the pickup counter.", "Gọi giúp bạn, kiểm tra hai món trong giỏ, rồi xử lý một lỗi ở quầy lấy đồ."],
    events: [
      {
        id: "e1",
        title: ["帮朋友点咖啡", "Order for your friend", "Gọi giúp bạn"],
        bg: "lk_inside",
        npc: N.friend,
        hot: LK("lk_inside", "cup1@冰美式", "cup2@热拿铁", "menu_screen"),
        opts: [
          ["你要冰的还是热的？甜度呢？", "Iced or hot? And how sweet?", "Bạn lấy đá hay nóng? Độ ngọt thì sao?", true, ["…呢? asks 'and what about…?' without repeating the whole question.", "…呢? hỏi 'còn… thì sao?' mà không lặp lại cả câu."]],
          ["我帮你点吧，你喝什么？", "I'll order for you. What are you having?", "Để mình gọi giúp, bạn uống gì?"],
          ["还是跟上次一样吗？", "Same as last time?", "Vẫn giống lần trước à?"],
        ],
        wrong: [
          ["我的行李太重了。", "My luggage is too heavy.", "Hành lý của tôi nặng quá."],
          ["这里可以拍照吗？", "Can I take photos here?", "Ở đây chụp ảnh được không?"],
          ["我想学开车。", "I want to learn to drive.", "Tôi muốn học lái xe."],
        ],
        remember: { coffee: { coworkerUsualDrink: "冰美式" } },
        v: [
          { npc: ["你帮我点吧，我去找座位。", "You order for me, I'll find a seat.", "Bạn gọi giúp mình nhé, mình đi tìm chỗ ngồi."], ok: ["冰美式，不加糖，谢谢！", "Iced Americano, no sugar, thanks!", "Americano đá, không đường, cảm ơn!"] },
          { npc: ["我也想喝，可是我不知道点什么。", "I want one too, but I don't know what to get.", "Mình cũng muốn uống, mà không biết gọi gì."], ok: ["那我要冰美式吧，不要糖。", "Then I'll have an iced Americano, no sugar.", "Vậy mình lấy Americano đá, không đường."] },
          { npc: ["能帮我也点一杯吗？", "Could you order one for me too?", "Gọi giúp mình một ly được không?"], ok: ["冰的美式，谢啦！", "An iced Americano, thanks!", "Americano đá, cảm ơn nha!"] },
        ],
      },
      {
        id: "e2",
        title: ["一起确认订单", "Check the cart together", "Cùng kiểm tra giỏ hàng"],
        bg: "lk_inside",
        npc: N.friend,
        hot: LK("lk_inside", "counter_pad@实付金额", "cup1@冰美式", "cup2@拿铁"),
        prop: { type: "luckin_order", prompt: ["Put two drinks in the cart (yours and your friend's 冰美式), then check them.", "Cho hai món vào giỏ (của bạn và Americano đá của bạn bè), rồi kiểm tra."], luckin: { step: "cart", cups: 2, drink: "americano" } },
        opts: [
          ["一共两杯：你的冰美式，另外是我的{drink}。", "Two in total: your iced Americano, and {drink} for me.", "Tổng cộng hai ly: Americano đá của bạn, thêm {drink} của mình.", true, ["一共 = in total, 另外 = and also / separately. Clear and complete.", "一共 = tổng cộng, 另外 = ngoài ra. Rõ ràng và đầy đủ."]],
          ["我们分别看一下，你的不加糖，对吧？", "Let's check each one: yours is no sugar, right?", "Mình xem từng ly nhé: của bạn không đường, đúng không?"],
          ["确认一下：两杯，一冰一热。", "Let me confirm: two cups, one iced, one hot.", "Xác nhận nhé: hai ly, một đá một nóng."],
        ],
        wrong: [
          ["我把钥匙忘在家里了。", "I left my keys at home.", "Tôi để quên chìa khoá ở nhà."],
          ["下个星期考试。", "The exam is next week.", "Tuần sau thi."],
          ["那家饭馆很有名。", "That restaurant is famous.", "Nhà hàng đó rất nổi tiếng."],
        ],
        remember: { coffee: { order: true } },
        v: [
          { npc: ["你看一下购物车，对不对？", "Look at the cart, is it right?", "Bạn xem giỏ hàng có đúng không?"], ok: ["对，没问题，付吧。", "Yes, all good, go ahead and pay.", "Đúng rồi, không sao, trả tiền đi."] },
          { npc: ["我的那杯写的是热的？", "Does mine say hot?", "Ly của mình ghi là nóng à?"], ok: ["哦，没事，是冰的。好了。", "Oh, never mind, it's iced. All good.", "À không sao, là đá. Ổn rồi."] },
          { npc: ["一共多少钱？我转给你。", "How much altogether? I'll transfer you.", "Tổng bao nhiêu? Mình chuyển cho bạn."], ok: ["好，一会儿微信转你。", "OK, I'll WeChat you in a bit.", "Được, lát mình chuyển WeChat cho bạn."] },
        ],
      },
      {
        id: "e3",
        title: ["订单出了问题", "Something's wrong with the order", "Đơn hàng có vấn đề"],
        bg: "lk_pickup",
        npc: N.clerk,
        hot: LK("lk_pickup", "label", "cup2@冰美式", "pickup_screen"),
        mood: "surprised",
        opts: [
          ["不好意思，这杯应该是不加糖的，可是好像很甜。", "Sorry, this one should have no sugar, but it seems very sweet.", "Xin lỗi, ly này lẽ ra không đường, nhưng có vẻ rất ngọt.", true, ["不好意思 + 应该是… + 可是… states the problem politely and clearly.", "不好意思 + 应该是… + 可是… nêu vấn đề lịch sự và rõ ràng."]],
          ["你好，杯贴上写的跟我点的不一样。", "Hi, the label says something different from what I ordered.", "Xin chào, nhãn ly ghi khác với cái tôi gọi."],
          ["请问可以重新做一杯吗？这杯加了糖。", "Could you make it again? This one has sugar.", "Xin hỏi làm lại một ly được không? Ly này có đường."],
        ],
        wrong: [
          ["我想退房。", "I'd like to check out.", "Tôi muốn trả phòng."],
          ["这里离火车站远吗？", "Is it far from the train station?", "Đây có xa ga tàu không?"],
          ["我喜欢秋天。", "I like autumn.", "Tôi thích mùa thu."],
        ],
        remember: { coffee: { pastOrderMistake: "不加糖做成了正常糖" } },
        v: [
          { npc: ["您好，怎么了？", "Hello, what's wrong?", "Chào anh/chị, có chuyện gì ạ?"], ok: ["真不好意思，我看一下订单。", "I'm so sorry, let me check the order.", "Thật xin lỗi, để tôi xem đơn."] },
          { npc: ["饮料有什么问题吗？", "Is there a problem with the drink?", "Đồ uống có vấn đề gì không ạ?"], ok: ["哦，是我们弄错了，对不起。", "Oh, we made a mistake, sorry.", "Ồ, chúng tôi làm nhầm, xin lỗi."] },
          { npc: ["您好，这杯不对吗？", "Hello, is this one not right?", "Chào anh/chị, ly này không đúng à?"], ok: ["我马上看一下杯贴。", "I'll check the label right away.", "Tôi xem nhãn ly ngay."] },
        ],
      },
      {
        id: "e4",
        title: ["解决问题", "Problem solved", "Giải quyết vấn đề"],
        bg: "lk_pickup",
        npc: N.clerk,
        hot: LK("lk_pickup", "cup2@冰美式", "label", "straws"),
        opts: [
          ["好的，重新做一杯就可以，谢谢你。", "OK, a remake is fine, thank you.", "Được, làm lại một ly là được, cảm ơn bạn.", true, ["Accept the fix and thank them: 就可以 = that's enough for me.", "Nhận cách giải quyết và cảm ơn: 就可以 = vậy là được."]],
          ["没关系，大家都很忙。", "No worries, everyone's busy.", "Không sao, mọi người đều bận mà."],
          ["这次对了，太好了！", "This time it's right, great!", "Lần này đúng rồi, tốt quá!"],
        ],
        wrong: [
          ["我的电脑坏了。", "My computer is broken.", "Máy tính của tôi hỏng rồi."],
          ["请给我一张纸。", "Please give me a sheet of paper.", "Cho tôi một tờ giấy."],
          ["我们去看熊猫吧。", "Let's go see the pandas.", "Mình đi xem gấu trúc đi."],
        ],
        v: [
          { npc: ["我们给您重新做一杯不加糖的，大概三分钟，可以吗？", "We'll remake it with no sugar, about three minutes. Is that OK?", "Chúng tôi làm lại ly không đường, khoảng ba phút, được không ạ?"], ok: ["谢谢您的理解，马上就好。", "Thanks for understanding, it'll be right up.", "Cảm ơn anh/chị thông cảm, xong ngay."] },
          { npc: ["这是新做的，您尝一下对不对。", "This is the new one, try it and see if it's right.", "Đây là ly mới làm, anh/chị thử xem đúng chưa."], ok: ["太好了，下次见！", "Great, see you next time!", "Tốt quá, hẹn lần sau!"] },
          { npc: ["不好意思，让您等了。", "Sorry to keep you waiting.", "Xin lỗi đã để anh/chị chờ."], ok: ["谢谢，祝您今天愉快！", "Thanks, have a nice day!", "Cảm ơn, chúc một ngày vui vẻ!"] },
        ],
      },
    ],
  },
];
