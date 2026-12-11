import type { ArcSrc } from "../author";

/** HSK 9 · Near-native interaction and spontaneous communication. */
export const HSK9: ArcSrc[] = [
  {
    id: "arc1",
    title: ["节日拼桌", "Spontaneous Table-Sharing", "Ghép bàn ngày lễ"],
    summary: ["Share a booth on a sold-out holiday evening with a local food critic and debate the craft of hot pot.", "Ghép bàn trong tối lễ kín chỗ với một nhà phê bình ẩm thực địa phương và tranh luận về nghề lẩu."],
    events: [
      {
        id: "e1",
        title: ["介意拼个桌吗", "Mind sharing?", "Ghép bàn được không?"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["pot:鸳鸯锅", "lantern:灯笼", "plate_l:精品肥牛"],
        opts: [
          ["不介意不介意，相逢即是缘，正好请您这位行家指点指点。", "Not at all! Meeting by chance is fate. And it's a chance to get pointers from an expert like you.", "Không phiền đâu, gặp nhau là duyên, vừa hay được cao nhân như anh chỉ giáo.", true],
          ["可以啊，请坐。", "Sure, have a seat.", "Được chứ, mời ngồi."],
          ["我们还有朋友要来，不太方便。", "We have friends coming, it's not really convenient.", "Chúng tôi còn bạn sắp đến, không tiện lắm."],
        ],
        v: [
          { npc: ["打扰一下，今天实在没位子了，不介意的话我跟你们拼个桌？我是写美食专栏的。", "Excuse me, there are truly no seats today. Would you mind if I share your table? I write a food column.", "Làm phiền chút, hôm nay thật sự hết chỗ, nếu không phiền tôi ghép bàn với các bạn nhé? Tôi viết chuyên mục ẩm thực."], ok: ["哈哈，行家谈不上，吃货倒是真的。来，干一杯！", "Haha, expert's a stretch, but foodie for sure. Here, cheers!", "Ha ha, cao nhân thì không dám, nhưng sành ăn thì đúng. Nào, cạn ly!"] },
          { npc: ["服务员说这桌还空两个位置，你们愿意的话……", "The server says this table has two empty seats, if you're willing…", "Nhân viên nói bàn này còn trống hai chỗ, nếu các bạn đồng ý…"], ok: ["谢谢！缘分这东西，说来就来。", "Thanks! Fate shows up when it wants to.", "Cảm ơn! Duyên phận đến là đến thôi."] },
          { npc: ["我看你们锅底点的鸳鸯，挺会吃啊。", "I see you ordered the twin pot. You know how to eat.", "Thấy các bạn gọi nồi uyên ương, biết ăn đấy."], ok: ["理解，那我再等等，打扰了。", "I understand. I'll wait a bit more, sorry to bother you.", "Tôi hiểu, vậy tôi đợi thêm, làm phiền rồi."] },
        ],
      },
      {
        id: "e2",
        title: ["论火锅之道", "The way of hot pot", "Bàn về đạo lẩu"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["pot:清油麻辣锅", "plate_l:捞派毛肚", "plate_r:黄喉"],
        opts: [
          ["我倒觉得，火锅的灵魂不在锅底多正宗，而在一桌人围着热气腾腾地聊天，这才叫烟火气。", "Honestly, I think hot pot's soul isn't how authentic the broth is, but people chatting around the steam. That's real everyday warmth.", "Tôi lại nghĩ, linh hồn của lẩu không nằm ở nước dùng chính gốc đến đâu, mà ở cả bàn quây quần trò chuyện bên làn hơi nghi ngút, đó mới là hơi ấm đời thường.", true, ["烟火气 = the warmth of ordinary life. A favourite word in food writing.", "烟火气 = hơi ấm đời thường. Từ được yêu thích trong văn viết ẩm thực."]],
          ["锅底最重要，没有好锅底什么都白搭。", "The broth matters most. Without good broth nothing else counts.", "Nước dùng quan trọng nhất, không có nước dùng ngon thì mọi thứ vô ích."],
          ["我觉得蘸料比锅底更重要。", "I think the dipping sauce matters more than the broth.", "Tôi thấy nước chấm quan trọng hơn nước dùng."],
        ],
        v: [
          { npc: ["我写了十年火锅，有人说海底捞不正宗，你怎么看？", "I've written about hot pot for ten years. Some say Haidilao isn't authentic. What's your take?", "Tôi viết về lẩu mười năm, có người nói Haidilao không chính gốc, bạn nghĩ sao?"], ok: ["妙！这句我得记下来，放进下期专栏。", "Brilliant! I need to write that down for my next column.", "Tuyệt! Câu này tôi phải ghi lại, đưa vào số chuyên mục tới."] },
          { npc: ["你说一锅好火锅，关键在哪儿？", "So what's the key to a great pot of hot pot?", "Theo bạn, một nồi lẩu ngon mấu chốt ở đâu?"], ok: ["有见地，你这外国朋友比很多本地人还懂。", "Insightful. You understand it better than many locals.", "Có kiến giải đấy, bạn hiểu còn hơn nhiều người bản địa."] },
          { npc: ["川渝人吃锅底，北方人吃蘸料，你站哪边？", "Sichuanese eat for the broth, northerners for the dip. Whose side are you on?", "Người Xuyên Du ăn vì nước lẩu, người phương Bắc ăn vì nước chấm, bạn đứng về phía nào?"], ok: ["哈哈，你这是北方派，咱俩得好好辩一辩。", "Haha, so you're in the northern camp. We'll have to debate this properly.", "Ha ha, bạn thuộc phái phương Bắc rồi, chúng ta phải tranh luận cho ra lẽ."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["听懂弦外之音", "Decoding Understated Irony & Subtext", "Hiểu ý ngoài lời"],
    summary: ["Catch subtle humour, chengyu and colloquialisms in rapid-fire exchanges.", "Nắm bắt hài hước tinh tế, thành ngữ và khẩu ngữ trong những màn đối đáp nhanh."],
    events: [
      {
        id: "e1",
        title: ["话里有话", "Words behind words", "Lời trong lời"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["plate_l:日本和牛", "pot:三鲜锅", "drink:啤酒"],
        opts: [
          ["你这是“醉翁之意不在酒”吧？想让我请你吃和牛就直说嘛！", "So 'the old drunkard's mind isn't on the wine', huh? If you want me to buy you Wagyu, just say so!", "Cậu đúng là 'ý ông say không ở rượu' nhỉ? Muốn mình mời ăn Wagyu thì nói thẳng đi!", true, ["醉翁之意不在酒: having an ulterior motive. Using it playfully shows you caught the subtext.", "醉翁之意不在酒: có ý đồ khác. Dùng đùa vui cho thấy bạn đã hiểu hàm ý."]],
          ["你想吃和牛吗？那就点吧。", "Do you want Wagyu? Then order it.", "Cậu muốn ăn Wagyu à? Vậy gọi đi."],
          ["和牛确实很贵。", "Wagyu is indeed expensive.", "Wagyu đúng là đắt."],
        ],
        v: [
          { npc: ["哎呀，听说今天的和牛特别好，可惜我这个月手头紧啊……", "Ah, I hear the Wagyu is especially good today. Too bad I'm short on cash this month…", "Ôi, nghe nói Wagyu hôm nay đặc biệt ngon, tiếc là tháng này mình kẹt tiền…"], ok: ["哈哈，被你看穿了！那我就不客气了。", "Haha, you saw right through me! Then I won't hold back.", "Ha ha, bị cậu nhìn thấu rồi! Vậy mình không khách sáo nữa."] },
          { npc: ["你上次说请客，这“上次”可真够长的啊。", "You said you'd treat me 'last time'. That 'last time' sure has lasted a while.", "Lần trước cậu nói mời, cái 'lần trước' này kéo dài ghê nhỉ."], ok: ["算你反应快，这顿就当你还债了。", "Quick on the uptake! Let's call this meal you paying off your debt.", "Cậu phản ứng nhanh đấy, bữa này coi như trả nợ."] },
          { npc: ["我看隔壁桌点了和牛，那香味……啧啧。", "The next table ordered Wagyu, and that smell… tsk tsk.", "Mình thấy bàn bên gọi Wagyu, mùi thơm ấy… chậc chậc."], ok: ["你呀，真是一点就透！", "You catch on in a flash!", "Cậu đúng là nói một hiểu mười!"] },
        ],
      },
      {
        id: "e2",
        title: ["反话正说", "Saying it backwards", "Nói ngược"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:清油麻辣锅", "drink:酸梅汤", "item:纸巾"],
        opts: [
          ["“微辣”？你们这微辣是给四川人定的标准吧，我这嘴都快喷火了！", "'Mild'? Your mild must be calibrated for Sichuanese. My mouth is practically breathing fire!", "'Cay nhẹ'? Cái cay nhẹ của các bạn chắc theo chuẩn người Tứ Xuyên, miệng tôi sắp phun lửa rồi!", true],
          ["太辣了，能换个锅底吗？", "It's too spicy. Can I change the broth?", "Cay quá, đổi nước lẩu được không?"],
          ["还好，不算太辣。", "It's OK, not too spicy.", "Cũng được, không cay lắm."],
        ],
        v: [
          { npc: ["您觉得我们的微辣怎么样？", "How do you find our mild spice level?", "Anh/chị thấy mức cay nhẹ của chúng tôi thế nào?"], ok: ["哈哈，被您说中了，我给您加点清汤，再来杯冰酸梅汤救火！", "Haha, you got us! I'll add some clear broth and bring an iced sour plum drink to put out the fire!", "Ha ha, anh/chị nói trúng rồi, tôi thêm nước thanh và mang ly ô mai đá chữa cháy!"] },
          { npc: ["您脸都红了，还撑得住吗？", "Your face is red. Still holding up?", "Mặt anh/chị đỏ rồi, còn chịu được không?"], ok: ["您真幽默，我这就去给您降降火。", "You're funny. I'll go cool things down for you.", "Anh/chị hài hước thật, tôi đi hạ hoả cho anh/chị ngay."] },
          { npc: ["我们重庆的同事说，这只是入门级。", "Our Chongqing colleague says this is just beginner level.", "Đồng nghiệp Trùng Khánh của chúng tôi nói đây chỉ là mức nhập môn."], ok: ["厉害，看来您是深藏不露啊。", "Impressive. You're full of hidden talents.", "Giỏi thật, xem ra anh/chị thâm tàng bất lộ."] },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["电磁炉罢工", "Mid-Meal Induction Stove Failure", "Bếp từ đình công"],
    summary: ["Handle a sudden cooker malfunction with humour while staff swap tables and re-fire dishes.", "Xử lý bếp hỏng đột ngột bằng sự hài hước trong khi nhân viên đổi bàn và nấu lại món."],
    events: [
      {
        id: "e1",
        title: ["锅不热了", "The pot's gone cold", "Nồi nguội rồi"],
        mood: "surprised",
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:番茄锅", "item:电磁炉", "plate_l:精品肥牛"],
        opts: [
          ["看来这炉子比我们还累，先下班了。没事，你们看是换个炉子快还是直接换桌快？", "Looks like the stove got tired before we did and clocked off. No worries, is it faster to swap the stove or move tables?", "Xem ra cái bếp còn mệt hơn chúng tôi, tan ca trước rồi. Không sao, các bạn xem đổi bếp nhanh hay đổi bàn nhanh?", true, ["A joke plus a practical question relieves staff pressure and speeds things up.", "Một câu đùa kèm câu hỏi thực tế giúp nhân viên bớt áp lực và xử lý nhanh hơn."]],
          ["怎么回事？锅怎么不开了？", "What's going on? Why isn't the pot boiling?", "Sao vậy? Sao nồi không sôi nữa?"],
          ["快点修好，菜都凉了。", "Fix it fast, the food's going cold.", "Sửa nhanh lên, đồ ăn nguội hết rồi."],
        ],
        v: [
          { npc: ["真对不起！电磁炉突然跳闸了，我马上处理。", "So sorry! The induction cooker suddenly tripped. I'll sort it right away.", "Thật xin lỗi! Bếp từ đột nhiên nhảy cầu dao, tôi xử lý ngay."], ok: ["哈哈，您太幽默了！换桌更快，两分钟，菜我们重新给您做。", "Haha, you're hilarious! Moving tables is faster, two minutes, and we'll redo the dishes for you.", "Ha ha, anh/chị hài hước quá! Đổi bàn nhanh hơn, hai phút, món chúng tôi làm lại cho."] },
          { npc: ["您这桌的炉子好像不太对劲……", "Your table's stove doesn't seem quite right…", "Bếp bàn anh/chị hình như có vấn đề…"], ok: ["谢谢您这么淡定，我们马上搬过去。", "Thanks for being so calm. We'll move you over right now.", "Cảm ơn anh/chị bình tĩnh thế, chúng tôi chuyển ngay."] },
          { npc: ["哎呀，汤怎么不冒泡了？", "Oh no, why has the broth stopped bubbling?", "Ôi, sao nước lẩu không sủi nữa?"], ok: ["明白，菜我们全部重新上，您先喝口茶。", "Understood. We'll bring all the dishes again; have some tea in the meantime.", "Hiểu rồi, món chúng tôi mang lên lại hết, anh/chị uống ngụm trà trước."] },
        ],
      },
      {
        id: "e2",
        title: ["因祸得福", "A blessing in disguise", "Trong cái rủi có cái may"],
        bg: "dining_booth",
        npc: "manager_zhou",
        hot: ["pot:番茄锅", "plate_r:红糖糍粑", "lantern:灯笼"],
        opts: [
          ["这下真是塞翁失马，焉知非福，新桌子靠窗，风景还更好了！", "As the old man at the frontier said about his lost horse, who knows it isn't a blessing? The new table's by the window with a better view!", "Đúng là tái ông thất mã, biết đâu là phúc, bàn mới cạnh cửa sổ, cảnh còn đẹp hơn!", true],
          ["没关系，你们处理得很快。", "No problem, you handled it quickly.", "Không sao, các bạn xử lý nhanh lắm."],
          ["这顿能打折吗？", "Can we get a discount on this meal?", "Bữa này giảm giá được không?"],
        ],
        v: [
          { npc: ["刚才的事实在抱歉，今天的甜品算我们的。", "Truly sorry about earlier. Dessert today is on us.", "Chuyện vừa rồi thật xin lỗi, tráng miệng hôm nay chúng tôi mời."], ok: ["您这心态太好了，成语也用得妙！", "What a great attitude, and a perfectly placed idiom!", "Tâm thái anh/chị tốt quá, thành ngữ cũng dùng khéo!"] },
          { npc: ["新位置还满意吗？", "Are you happy with the new spot?", "Chỗ mới anh/chị hài lòng chứ?"], ok: ["您不怪我们就好，祝您接下来吃得尽兴。", "As long as you're not upset with us. Enjoy the rest of your meal.", "Anh/chị không trách là được rồi, chúc ăn tiếp thật vui."] },
          { npc: ["为了表示歉意，我们给您准备了一点小补偿。", "To apologise, we've prepared a little compensation for you.", "Để tỏ lòng xin lỗi, chúng tôi chuẩn bị chút bồi thường nhỏ."], ok: ["已经给您打了八折，再送一份红糖糍粑。", "We've already given you 20% off, plus brown-sugar rice cakes on the house.", "Đã giảm 20% cho anh/chị, tặng thêm một phần bánh nếp đường nâu."] },
        ],
      },
    ],
  },
  {
    id: "arc4",
    title: ["冷链与溯源", "Supply Chain & Cold-Chain Traceability", "Chuỗi cung ứng và truy xuất lạnh"],
    summary: ["Talk naturally about Haidilao's central kitchens and freshness standards.", "Trò chuyện tự nhiên về bếp trung tâm và tiêu chuẩn tươi ngon của Haidilao."],
    events: [
      {
        id: "e1",
        title: ["菜是从哪儿来的", "Where the food comes from", "Thực phẩm từ đâu đến"],
        bg: "dining_booth",
        npc: "manager_zhou",
        hot: ["plate_l:捞派毛肚", "tablet:点餐平板", "item:二维码"],
        opts: [
          ["我挺好奇的，像毛肚这种对新鲜度要求高的，你们从中央厨房到门店，冷链是怎么保证的？", "I'm curious: for something as freshness-sensitive as tripe, how do you keep the cold chain intact from the central kitchen to the store?", "Tôi khá tò mò, những món yêu cầu độ tươi cao như sách bò, từ bếp trung tâm đến cửa hàng các bạn đảm bảo chuỗi lạnh thế nào?", true],
          ["这些肉新鲜吗？", "Is this meat fresh?", "Thịt này có tươi không?"],
          ["你们的菜都是冷冻的吧？", "Your food is all frozen, right?", "Đồ ăn của các bạn đều đông lạnh hết à?"],
        ],
        v: [
          { npc: ["您对食材好像很有研究？", "You seem to know a lot about ingredients?", "Anh/chị có vẻ am hiểu về nguyên liệu?"], ok: ["全程零到四度冷链配送，每盘菜都能扫码查到批次和到店时间。", "It's a 0–4°C cold chain all the way, and every plate has a code showing its batch and arrival time.", "Toàn trình chuỗi lạnh 0–4 độ, mỗi đĩa đều quét mã xem được lô hàng và thời gian về cửa hàng."] },
          { npc: ["我们的菜单上每道菜都有二维码，您注意到了吗？", "Every dish on our menu has a QR code, did you notice?", "Mỗi món trên thực đơn đều có mã QR, anh/chị để ý không?"], ok: ["问得好，毛肚当天到店，当天卖完，绝不隔夜。", "Good question. Tripe arrives the same day and sells out the same day, never overnight.", "Hỏi hay lắm, sách bò về trong ngày, bán hết trong ngày, tuyệt đối không để qua đêm."] },
          { npc: ["很多客人关心食品安全，您有什么想了解的？", "Lots of guests care about food safety. What would you like to know?", "Nhiều khách quan tâm an toàn thực phẩm, anh/chị muốn tìm hiểu gì?"], ok: ["这是个常见的误会，鲜切的肉都是冷藏不冷冻的。", "That's a common misconception. Fresh-cut meat is chilled, not frozen.", "Đó là hiểu lầm phổ biến, thịt cắt tươi chỉ ướp lạnh chứ không đông đá."] },
        ],
      },
      {
        id: "e2",
        title: ["透明厨房", "An open kitchen", "Bếp minh bạch"],
        bg: "noodle_stage",
        npc: "manager_zhou",
        hot: ["sign:明厨亮灶", "plate_l:精品肥牛", "lantern:灯笼"],
        opts: [
          ["明厨亮灶确实让人吃得放心，这种透明度其实就是最好的广告。", "An open, well-lit kitchen really puts diners at ease. That kind of transparency is the best advertising.", "Bếp mở sáng sủa thật sự khiến người ta ăn yên tâm, sự minh bạch này chính là quảng cáo tốt nhất.", true],
          ["厨房可以参观吗？", "Can we visit the kitchen?", "Có thể tham quan bếp không?"],
          ["屏幕上放的是厨房直播吗？", "Is that a live feed of the kitchen on the screen?", "Màn hình kia đang chiếu trực tiếp bếp à?"],
        ],
        v: [
          { npc: ["您看那块屏幕，后厨实时画面都在上面。", "See that screen? The back kitchen is shown live on it.", "Anh/chị xem màn hình kia, hình ảnh bếp sau được chiếu trực tiếp."], ok: ["您说到我们心坎里了，这正是我们的初衷。", "You've put it exactly as we feel. That's our very intention.", "Anh/chị nói đúng tâm can chúng tôi, đó chính là ý định ban đầu."] },
          { npc: ["我们这家店是明厨亮灶的示范店。", "This branch is a model 'open kitchen' store.", "Chi nhánh này là cửa hàng mẫu bếp mở sáng sủa."], ok: ["可以，等高峰过了我带您进去看看，要戴帽子和口罩。", "Yes, once the rush is over I'll take you in. You'll need a cap and mask.", "Được, qua giờ cao điểm tôi dẫn anh/chị vào xem, phải đội mũ và đeo khẩu trang."] },
          { npc: ["很多客人吃饭的时候喜欢看后厨。", "Lots of guests like watching the kitchen while they eat.", "Nhiều khách thích vừa ăn vừa xem bếp."], ok: ["对，二十四小时直播，切肉、洗菜都能看到。", "Yes, it streams 24 hours. You can see the meat cutting and vegetable washing.", "Đúng, phát trực tiếp 24 giờ, cắt thịt, rửa rau đều xem được."] },
        ],
      },
    ],
  },
  {
    id: "arc5",
    title: ["即兴讲故事", "Improvised Table Storytelling", "Kể chuyện ngẫu hứng"],
    summary: ["Share an engaging, culturally resonant travel story during a toast.", "Chia sẻ một câu chuyện du lịch hấp dẫn, gần gũi văn hoá khi nâng ly."],
    events: [
      {
        id: "e1",
        title: ["轮到你讲了", "Your turn", "Đến lượt bạn"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["drink:啤酒", "pot:鸳鸯锅", "lantern:灯笼"],
        opts: [
          ["那我讲个我第一次来中国的糗事：我把“我要水饺”说成了“我要睡觉”，服务员愣了半天，给我指了指旁边的酒店。", "Then here's my embarrassing first trip to China: I said 'I want to sleep' instead of 'I want dumplings'. The waiter stared, then pointed me to the hotel next door.", "Vậy tôi kể chuyện xấu hổ lần đầu đến Trung Quốc: tôi nói 'tôi muốn ngủ' thay vì 'tôi muốn sủi cảo', nhân viên ngẩn người rồi chỉ tôi sang khách sạn bên cạnh.", true, ["Self-deprecating tone-mix-up stories (水饺 shuǐjiǎo / 睡觉 shuìjiào) always land well.", "Chuyện tự giễu về nhầm thanh điệu (水饺 / 睡觉) luôn được hưởng ứng."]],
          ["我没什么故事，你们讲吧。", "I don't have any stories, you go.", "Tôi không có chuyện gì, các bạn kể đi."],
          ["我去过很多地方，最喜欢成都。", "I've been to many places; Chengdu is my favourite.", "Tôi đi nhiều nơi rồi, thích nhất Thành Đô."],
        ],
        v: [
          { npc: ["大家都讲了一个旅行故事，该你了，别想逃！", "Everyone's told a travel story. Your turn, no escaping!", "Mọi người đều kể một chuyện du lịch rồi, đến lượt cậu, đừng hòng trốn!"], ok: ["哈哈哈哈！水饺睡觉，绝了，敬你一杯！", "Hahaha! Dumplings and sleeping, brilliant. Cheers to you!", "Ha ha ha! Sủi cảo với đi ngủ, tuyệt cú mèo, mời cậu một ly!"] },
          { npc: ["来来来，举杯之前，讲个你在中国最难忘的事。", "Come on, before we raise our glasses, tell us your most unforgettable moment in China.", "Nào nào, trước khi nâng ly, kể chuyện đáng nhớ nhất của cậu ở Trung Quốc đi."], ok: ["你这故事能上脱口秀了！", "That story could go in a stand-up show!", "Chuyện này lên talk show được rồi!"] },
          { npc: ["听说你去过好多地方，给我们讲讲呗。", "I hear you've been to lots of places. Tell us about them.", "Nghe nói cậu đi nhiều nơi lắm, kể cho tụi mình nghe đi."], ok: ["成都好啊，巴适！下次一起去。", "Chengdu's great, so chill! Let's go together next time.", "Thành Đô hay lắm, thư thái! Lần sau cùng đi."] },
        ],
      },
      {
        id: "e2",
        title: ["收个好尾", "Ending on a high note", "Kết thúc thật hay"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["drink:啤酒", "plate_r:长寿面", "pot:鸳鸯锅"],
        opts: [
          ["所以说啊，学中文最怕的不是说错，而是不敢说。来，为我们说错的每一句话干杯！", "So the scariest thing about learning Chinese isn't saying it wrong, it's not daring to speak. Here's to every sentence we've got wrong!", "Thế nên, học tiếng Trung đáng sợ nhất không phải nói sai, mà là không dám nói. Nào, cạn ly vì mọi câu chúng ta từng nói sai!", true],
          ["反正现在我不会说错了。", "Anyway, I don't get it wrong anymore.", "Dù sao giờ tôi không nói sai nữa."],
          ["好了，讲完了，喝酒吧。", "OK, story's done, let's drink.", "Xong rồi, kể xong rồi, uống thôi."],
        ],
        v: [
          { npc: ["后来呢？你现在还会说错吗？", "And then? Do you still mix it up now?", "Rồi sao nữa? Giờ cậu còn nói nhầm không?"], ok: ["说得太好了！干杯！", "Beautifully said! Cheers!", "Nói hay quá! Cạn ly!"] },
          { npc: ["这个故事一定要有个结尾。", "This story needs an ending.", "Câu chuyện này nhất định phải có kết."], ok: ["有道理，大家都敬你一杯！", "So true. Everyone, a toast to you!", "Có lý lắm, mọi người mời cậu một ly!"] },
          { npc: ["哈哈，你这故事讲得太好了，最后来句总结？", "Haha, great story! How about a closing line?", "Ha ha, chuyện cậu kể hay quá, câu tổng kết cuối đi?"], ok: ["哈哈，你也太谦虚了。", "Haha, you're too modest.", "Ha ha, cậu khiêm tốn quá."] },
        ],
      },
    ],
  },
  {
    id: "arc6",
    title: ["过期的代金券", "Navigating an Expired Voucher", "Phiếu giảm giá hết hạn"],
    summary: ["Handle an acquaintance's expired corporate voucher discreetly while protecting everyone's dignity.", "Xử lý kín đáo phiếu giảm giá công ty đã hết hạn của người quen mà vẫn giữ thể diện cho mọi người."],
    events: [
      {
        id: "e1",
        title: ["券过期了", "It's expired", "Phiếu hết hạn rồi"],
        bg: "checkout_counter",
        npc: "server_xiaochen",
        hot: ["card:代金券", "receipt:账单", "scanner:扫码"],
        opts: [
          ["（小声）没事，这单我先付了，券的事回头我跟他说，别让他当着大家尴尬。", "(Quietly) It's fine, I'll pay this one. I'll mention the voucher to him later, let's not embarrass him in front of everyone.", "(Nói nhỏ) Không sao, hoá đơn này tôi trả trước, chuyện phiếu để sau tôi nói với anh ấy, đừng để anh ấy ngượng trước mọi người.", true, ["Lowering your voice and paying quietly protects his face; nobody at the table needs to know.", "Hạ giọng và lặng lẽ trả tiền giúp anh ấy giữ thể diện; cả bàn không cần biết."]],
          ["这张券过期了，你们能通融一下吗？", "This voucher's expired. Could you make an exception?", "Phiếu này hết hạn rồi, các bạn châm chước được không?"],
          ["你的券过期了！", "Your voucher's expired!", "Phiếu của anh hết hạn rồi!"],
        ],
        v: [
          { npc: ["（小声）不好意思，您朋友给的这张代金券上个月就过期了……", "(Quietly) Sorry, the voucher your friend gave me expired last month…", "(Nói nhỏ) Xin lỗi, phiếu giảm giá bạn anh/chị đưa đã hết hạn từ tháng trước…"], ok: ["明白，我就当没这回事，您真是高情商。", "Understood, I'll act as if nothing happened. That's very emotionally intelligent of you.", "Hiểu rồi, tôi coi như không có chuyện gì, anh/chị thật tinh tế."] },
          { npc: ["这张券系统显示已经失效了，您看……", "The system says this voucher's no longer valid. What would you like to…", "Hệ thống báo phiếu này đã hết hiệu lực, anh/chị xem…"], ok: ["我去问问店长，过期不到一个月的，有时候可以特殊处理。", "I'll ask the manager. Vouchers less than a month expired can sometimes get special treatment.", "Tôi đi hỏi quản lý, phiếu hết hạn chưa đến một tháng đôi khi có thể xử lý đặc biệt."] },
          { npc: ["您朋友在那边等着，我是直接跟他说，还是……", "Your friend's waiting over there. Should I tell him directly, or…", "Bạn anh/chị đang đợi bên kia, tôi nói thẳng với anh ấy hay là…"], ok: ["哎，这样说他可能会有点下不来台。", "Oh, putting it like that might leave him a bit embarrassed.", "Ôi, nói thế chắc anh ấy hơi khó xử."] },
        ],
      },
      {
        id: "e2",
        title: ["回到桌上", "Back at the table", "Quay lại bàn"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["pot:番茄锅", "drink:啤酒", "lantern:灯笼"],
        opts: [
          ["搞定了！你那张券他们说留着下次用更划算，今天就算我的，下次你请。", "All sorted! They said your voucher's better saved for next time. Today's on me, you get the next one.", "Xong rồi! Họ nói phiếu của cậu để lần sau dùng lợi hơn, hôm nay mình trả, lần sau cậu mời.", true],
          ["券过期了，不过没关系。", "The voucher had expired, but it doesn't matter.", "Phiếu hết hạn rồi, nhưng không sao."],
          ["结好账了，走吧。", "Bill's paid, let's go.", "Thanh toán xong rồi, đi thôi."],
        ],
        v: [
          { npc: ["怎么样？我那张券能用吧？公司发的，我都没仔细看。", "So? My voucher worked, right? The company gave it out, I didn't check it closely.", "Sao rồi? Phiếu của mình dùng được chứ? Công ty phát, mình chẳng xem kỹ."], ok: ["哈，那行，下次我一定请回来！", "Ha, OK then, next time I'll definitely treat you back!", "Ha, vậy được, lần sau mình nhất định mời lại!"] },
          { npc: ["你怎么去了那么久？没出什么问题吧？", "What took you so long? Nothing went wrong, did it?", "Sao cậu đi lâu thế? Không có vấn đề gì chứ?"], ok: ["你呀，总是这么替人着想。", "You're always so considerate of others.", "Cậu đó, lúc nào cũng nghĩ cho người khác."] },
          { npc: ["哎，是不是我的券有问题啊？你别瞒我。", "Hey, was there a problem with my voucher? Don't hide it from me.", "Này, có phải phiếu của mình có vấn đề không? Đừng giấu mình."], ok: ["哦……原来过期了，还好你帮我圆了过去。", "Oh… so it had expired. Good thing you smoothed it over for me.", "Ồ… hoá ra hết hạn rồi, may mà cậu giúp mình xoay xở."] },
        ],
      },
    ],
  },
  {
    id: "arc7",
    title: ["凌晨三点的谈心", "3:00 AM Heart-to-Heart", "Tâm sự lúc 3 giờ sáng"],
    summary: ["Talk migrant work life, hometowns and hospitality philosophy with a veteran server on a quiet night shift.", "Trò chuyện về cuộc sống làm việc xa quê, quê nhà và triết lý phục vụ với một nhân viên lâu năm trong ca đêm yên tĩnh."],
    events: [
      {
        id: "e1",
        title: ["老家在哪儿", "Where's home?", "Quê ở đâu?"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["lantern:灯笼", "drink:豆浆", "pot:三鲜锅"],
        opts: [
          ["这么晚还在忙，辛苦了。你老家是哪儿的？过年能回去吗？", "Still working this late, you must be tired. Where's your hometown? Can you go back for New Year?", "Muộn thế này vẫn bận, vất vả rồi. Quê bạn ở đâu? Tết có về được không?", true],
          ["你一个月能挣多少钱？", "How much do you earn a month?", "Bạn một tháng kiếm được bao nhiêu?"],
          ["你喜欢这份工作吗？", "Do you like this job?", "Bạn có thích công việc này không?"],
        ],
        v: [
          { npc: ["凌晨三点了，店里就剩您这一桌，我陪您聊会儿？", "It's 3 AM and yours is the only table left. Mind if I chat with you a while?", "Ba giờ sáng rồi, quán chỉ còn bàn anh/chị, tôi ngồi trò chuyện một lát nhé?"], ok: ["我是河南的，出来五年了，去年才回去一次。爸妈老念叨。", "I'm from Henan. Been away five years, only went back once last year. My parents keep nagging.", "Tôi người Hà Nam, đi làm xa năm năm rồi, năm ngoái mới về một lần. Bố mẹ cứ nhắc mãi."] },
          { npc: ["夜班安静，我最喜欢这个时候。", "The night shift is quiet. This is my favourite time.", "Ca đêm yên tĩnh, tôi thích nhất lúc này."], ok: ["谢谢您问，好久没人问我这个了。", "Thanks for asking. Nobody's asked me that in a long time.", "Cảm ơn anh/chị hỏi, lâu lắm rồi không ai hỏi tôi chuyện này."] },
          { npc: ["您一个人来吃夜宵啊？", "Came for a late-night bite on your own?", "Anh/chị đi ăn khuya một mình à?"], ok: ["哈哈，这个嘛，够养家就行。", "Haha, well, enough to support the family.", "Ha ha, cái này à, đủ nuôi gia đình là được."] },
        ],
      },
      {
        id: "e2",
        title: ["服务的意义", "What service means", "Ý nghĩa của phục vụ"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["lantern:灯笼", "item:热毛巾", "pot:三鲜锅"],
        opts: [
          ["你说的“把客人当家人”，我今天真的感受到了。在异乡能有这种温暖，挺难得的。", "That idea of 'treating guests like family', I really felt it today. Finding that warmth far from home is rare.", "Câu 'coi khách như người nhà' bạn nói, hôm nay tôi thực sự cảm nhận được. Ở nơi đất khách có được sự ấm áp này thật hiếm có.", true],
          ["你以后有什么打算？", "What are your plans for the future?", "Sau này bạn có dự định gì?"],
          ["当服务员很累吧？", "Being a server must be exhausting?", "Làm phục vụ chắc mệt lắm nhỉ?"],
        ],
        v: [
          { npc: ["师傅教我，服务不是伺候人，是把客人当家人。", "My mentor taught me: service isn't waiting on people, it's treating guests like family.", "Sư phụ dạy tôi, phục vụ không phải hầu hạ người ta, mà là coi khách như người nhà."], ok: ["您这么说，我这几年的辛苦就都值了。", "Hearing you say that makes all these years of hard work worth it.", "Anh/chị nói vậy, bao năm vất vả của tôi đều đáng cả."] },
          { npc: ["我们都是离家在外的人，所以更懂客人想要什么。", "We're all far from home, so we understand what guests need even better.", "Chúng tôi đều là người xa nhà, nên càng hiểu khách cần gì."], ok: ["我想攒够钱，回老家开个小火锅店，让爸妈也尝尝。", "I want to save enough to open a little hot pot place back home, so my parents can taste it too.", "Tôi muốn dành dụm đủ tiền, về quê mở quán lẩu nhỏ cho bố mẹ cũng được nếm thử."] },
          { npc: ["天快亮了，这是我一天中最有成就感的时候。", "It's almost dawn. This is when I feel most accomplished.", "Trời sắp sáng rồi, đây là lúc tôi thấy thành tựu nhất trong ngày."], ok: ["累是累，但看到客人吃得开心，就觉得值。", "Tiring, yes, but seeing guests happy makes it worth it.", "Mệt thì mệt, nhưng thấy khách ăn vui là thấy đáng."] },
        ],
      },
    ],
  },
  {
    id: "arc8",
    title: ["成为老熟客", "Grand Finale: Becoming a Haidilao Regular", "Hồi kết: Trở thành khách quen"],
    summary: ["Host a newly arrived friend and guide them through every Haidilao ritual effortlessly.", "Làm chủ nhà dẫn một người bạn mới đến đi qua mọi nghi thức Haidilao một cách thành thạo."],
    events: [
      {
        id: "e1",
        title: ["带新朋友", "Hosting a newcomer", "Dẫn bạn mới"],
        bg: "entrance_facade",
        npc: "greeter_xiaolin",
        hot: ["kiosk:取号机", "drink:柠檬水", "snack:美甲"],
        opts: [
          ["老样子，四位，我们已经在小程序上排了号。这是我朋友，第一次来，你们的美甲和柠檬水可得让她见识见识！", "The usual, four of us, we already queued in the mini-app. This is my friend's first visit, so show her the manicure and lemon water!", "Như mọi khi, bốn người, chúng tôi đã lấy số trên mini-app. Đây là bạn tôi, lần đầu đến, phải cho cô ấy trải nghiệm làm móng và nước chanh nhé!", true],
          ["你好，四位，有位子吗？", "Hi, four people, any tables?", "Xin chào, bốn người, còn chỗ không?"],
          ["我常来，有没有会员优惠？", "I come often. Any member perks?", "Tôi hay đến, có ưu đãi thành viên không?"],
        ],
        v: [
          { npc: ["哟，老朋友来了！今天带新朋友啦？", "Oh, an old friend! Brought someone new today?", "Ồ, bạn cũ đến rồi! Hôm nay dẫn bạn mới à?"], ok: ["没问题！欢迎第一次来，我们一定好好招待。", "No problem! Welcome on your first visit, we'll take good care of you.", "Không vấn đề! Chào mừng lần đầu đến, chúng tôi nhất định tiếp đãi chu đáo."] },
          { npc: ["您又来啦！还是老位置？", "You're back again! The usual spot?", "Anh/chị lại đến rồi! Vẫn chỗ cũ chứ?"], ok: ["您现在比我们还熟悉流程了，哈哈。", "You know the routine better than we do now, haha.", "Giờ anh/chị còn thạo quy trình hơn cả chúng tôi, ha ha."] },
          { npc: ["欢迎光临！咦，您是不是上个月来过？", "Welcome! Hm, weren't you here last month?", "Chào mừng! Ơ, có phải tháng trước anh/chị đến rồi không?"], ok: ["您是黑海会员了，今天可以免费升级一个锅底。", "You're a Black Sea member now, so today you get a free broth upgrade.", "Anh/chị là hội viên Hắc Hải rồi, hôm nay được nâng cấp nước lẩu miễn phí."] },
        ],
      },
      {
        id: "e2",
        title: ["老熟客点单", "Ordering like a regular", "Gọi món như khách quen"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["tablet:点餐平板", "pot:鸳鸯锅", "plate_l:捞派毛肚"],
        prop: { type: "ordering_tablet", prompt: ["Order for the table like a regular (3+ dishes)", "Gọi món cho cả bàn như khách quen (3 món trở lên)"], n: 3, cat: "signatures" },
        opts: [
          ["老规矩，鸳鸯锅，一边番茄一边微辣；再来{dish}，毛肚记得七上八下，虾滑麻烦帮我们下锅。", "The usual: twin pot, tomato and mild mala. Plus {dish}. Remember the tripe is seven-up-eight-down, and please put the shrimp paste in for us.", "Như mọi khi: nồi uyên ương, một bên cà chua một bên cay nhẹ; thêm {dish}, sách bò nhớ bảy lên tám xuống, chả tôm phiền cho vào nồi giúp.", true, ["You've just used everything from HSK 1 to 9 in one breath. That's what a regular sounds like!", "Bạn vừa dùng mọi thứ từ HSK 1 đến 9 trong một hơi. Đó chính là giọng của khách quen!"]],
          ["跟上次一样就行。", "Same as last time.", "Giống lần trước là được."],
          ["你帮我们推荐吧，新朋友第一次来。", "You recommend for us; it's our friend's first time.", "Bạn gợi ý giúp nhé, bạn mới lần đầu đến."],
        ],
        v: [
          { npc: ["今天想吃点什么？还是您来点？", "What would you like today? Or will you order?", "Hôm nay muốn ăn gì? Hay anh/chị gọi?"], ok: ["您这点单，比我们的老员工还专业！欢迎成为海底捞的老熟客！", "You order more professionally than our veteran staff! Welcome, you're officially a Haidilao regular!", "Anh/chị gọi món còn chuyên nghiệp hơn nhân viên lâu năm! Chào mừng trở thành khách quen của Haidilao!"] },
          { npc: ["新朋友第一次来，您给她安排安排？", "Your friend's here for the first time. Will you sort things out for her?", "Bạn mới lần đầu đến, anh/chị sắp xếp giúp cô ấy nhé?"], ok: ["哇，您朋友都看呆了，您可真是个好向导。", "Wow, your friend is amazed. You're a fantastic guide.", "Oa, bạn anh/chị nhìn đến ngẩn người, anh/chị đúng là hướng dẫn viên giỏi."] },
          { npc: ["平板给您，老熟客自己来吧！", "Here's the tablet. You're a regular, go ahead!", "Máy tính bảng đây, khách quen tự gọi nhé!"], ok: ["完美！从门口到买单，您已经是真正的海底捞老熟客了。", "Perfect! From the door to the bill, you're a true Haidilao regular now.", "Hoàn hảo! Từ cửa vào đến thanh toán, anh/chị đã là khách quen thật sự của Haidilao."] },
        ],
      },
    ],
  },
];
