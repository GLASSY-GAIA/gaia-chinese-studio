import type { ArcSrc } from "@/data/story/author";
import { LK, LUCKIN_NPCS as N } from "../catalog";

/** HSK 1 · 我的第一杯瑞幸咖啡. Short sentences, pictures, pinyin on, slow speech, guided choices. */
export const LK_HSK1: ArcSrc[] = [
  {
    id: "arc1",
    title: ["走进瑞幸咖啡", "Entering Luckin Coffee", "Bước vào Luckin Coffee"],
    summary: ["A Monday morning in Shanghai: your friend spots a blue Luckin sign, you go in and look at the menu.", "Sáng thứ Hai ở Thượng Hải: bạn của bạn thấy biển hiệu xanh của Luckin, hai người vào xem thực đơn."],
    events: [
      {
        id: "e1",
        title: ["找到瑞幸咖啡", "Find the Luckin branch", "Tìm cửa hàng Luckin"],
        bg: "lk_outside",
        npc: N.friend,
        hot: LK("lk_outside", "sign", "door@咖啡", "qr"),
        opts: [
          ["那是瑞幸咖啡！", "That's Luckin Coffee!", "Kia là Luckin Coffee!", true, ["那是… = that is… Point and say the name: 瑞幸咖啡 (Ruìxìng kāfēi).", "那是… = kia là… Chỉ tay và nói tên: 瑞幸咖啡 (Ruìxìng kāfēi)."]],
          ["好，我们去喝咖啡。", "OK, let's go get a coffee.", "Được, mình đi uống cà phê."],
          ["我要喝咖啡！", "I want a coffee!", "Tôi muốn uống cà phê!"],
        ],
        wrong: [
          ["我不认识他。", "I don't know him.", "Tôi không quen anh ấy."],
          ["今天星期天。", "Today is Sunday.", "Hôm nay là Chủ nhật."],
          ["我在学校。", "I'm at school.", "Tôi đang ở trường."],
        ],
        v: [
          { npc: ["你看，蓝色的那个，是什么？", "Look, the blue one. What is it?", "Nhìn kìa, cái màu xanh đó là gì?"], ok: ["对！瑞幸咖啡。我们进去吧。", "Right! Luckin Coffee. Let's go in.", "Đúng! Luckin Coffee. Mình vào đi."] },
          { npc: ["你想喝咖啡吗？那里有一家。", "Do you want a coffee? There's one over there.", "Bạn muốn uống cà phê không? Đằng kia có một quán."], ok: ["好啊，瑞幸咖啡很快。", "Great, Luckin is quick.", "Hay đấy, Luckin nhanh lắm."] },
          { npc: ["早上好！你喝咖啡吗？", "Good morning! Do you drink coffee?", "Chào buổi sáng! Bạn uống cà phê không?"], ok: ["我也想喝。走吧！", "I want one too. Let's go!", "Mình cũng muốn uống. Đi thôi!"] },
        ],
      },
      {
        id: "e2",
        title: ["看菜单", "Look at the menu", "Xem thực đơn"],
        bg: "lk_inside",
        npc: N.clerk,
        hot: LK("lk_inside", "menu_screen@菜单", "cup1@咖啡", "milk"),
        opts: [
          ["你好！我看一下菜单。", "Hi! I'll take a look at the menu.", "Xin chào! Tôi xem thực đơn một chút.", true, ["看一下 = have a quick look. It sounds relaxed and polite.", "看一下 = xem qua một chút. Nghe thoải mái và lịch sự."]],
          ["你好！有茶吗？", "Hi! Do you have tea?", "Xin chào! Có trà không?"],
          ["你好，这是咖啡吗？", "Hi, is this coffee?", "Xin chào, đây là cà phê à?"],
        ],
        wrong: [
          ["我不吃饭。", "I'm not eating.", "Tôi không ăn cơm."],
          ["明天见！", "See you tomorrow!", "Mai gặp!"],
          ["我是医生。", "I'm a doctor.", "Tôi là bác sĩ."],
        ],
        v: [
          { npc: ["你好，欢迎光临瑞幸！", "Hi, welcome to Luckin!", "Xin chào, chào mừng đến Luckin!"], ok: ["好的。有咖啡，有茶，也有牛奶。", "Sure. There's coffee, tea and milk too.", "Vâng. Có cà phê, có trà, cũng có sữa."] },
          { npc: ["你好！喝点儿什么？", "Hi! What would you like to drink?", "Xin chào! Uống gì ạ?"], ok: ["菜单在这里。冰的、热的都有。", "The menu's here. We have iced and hot.", "Thực đơn ở đây. Có cả đá và nóng."] },
          { npc: ["早上好！要喝咖啡吗？", "Morning! Coffee?", "Chào buổi sáng! Uống cà phê không?"], ok: ["你看，这个是咖啡，那个是茶。", "Look, this is coffee, that's tea.", "Bạn xem, cái này là cà phê, cái kia là trà."] },
        ],
      },
      {
        id: "e3",
        title: ["选择饮料", "Choose a drink", "Chọn đồ uống"],
        bg: "lk_inside",
        npc: N.friend,
        hot: LK("lk_inside", "cup1@美式咖啡", "cup2@拿铁", "menu_screen"),
        opts: [
          ["我要这个，拿铁。", "I want this one, the latte.", "Tôi lấy cái này, latte.", true, ["这个 (this one) + the name is all you need when you can point.", "这个 (cái này) + tên món là đủ khi bạn có thể chỉ tay."]],
          ["我要那个。", "I want that one.", "Tôi lấy cái kia."],
          ["我想喝茶。", "I'd like tea.", "Tôi muốn uống trà."],
        ],
        replies: {
          0: ["好！我也喝拿铁。", "Great! I'll have a latte too.", "Hay! Mình cũng uống latte."],
          1: ["那个？好，我们去点。", "That one? OK, let's go order.", "Cái kia à? Được, mình đi gọi."],
          2: ["喝茶？好啊，瑞幸也有茶。", "Tea? Sure, Luckin has tea too.", "Uống trà à? Được, Luckin cũng có trà."],
        },
        wrong: [
          ["他是我老师。", "He's my teacher.", "Ông ấy là thầy tôi."],
          ["我去医院。", "I'm going to the hospital.", "Tôi đi bệnh viện."],
          ["现在几点？", "What time is it?", "Bây giờ mấy giờ?"],
        ],
        mem: { 0: { coffee: { favoriteCategory: "latte", tried: ["latte"] } }, 2: { coffee: { favoriteCategory: "tea" } } },
        v: [
          { npc: ["你喝哪个？这个好喝。", "Which one will you have? This one's good.", "Bạn uống cái nào? Cái này ngon."], ok: ["好！我也喝拿铁。", "Great! I'll have a latte too.", "Hay! Mình cũng uống latte."] },
          { npc: ["我要美式。你呢？", "I'm getting an Americano. You?", "Mình lấy Americano. Còn bạn?"], ok: ["好，那我们去点。", "OK, let's go order.", "Được, vậy mình đi gọi món."] },
          { npc: ["这个、那个，都好喝。你要什么？", "This one, that one, all good. What do you want?", "Cái này, cái kia đều ngon. Bạn muốn gì?"], ok: ["好的，我帮你看看。", "OK, I'll help you look.", "Được, để mình xem giúp."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["点一杯咖啡", "Ordering a Coffee", "Gọi một ly cà phê"],
    summary: ["Order your very first drink: say what you want, iced or hot, and collect it at the counter.", "Gọi ly đồ uống đầu tiên: nói bạn muốn gì, đá hay nóng, rồi lấy ở quầy."],
    events: [
      {
        id: "e1",
        title: ["我要一杯咖啡", "I'd like a coffee", "Cho tôi một ly cà phê"],
        bg: "lk_inside",
        npc: N.clerk,
        hot: LK("lk_inside", "counter_pad", "cup2@拿铁", "qr"),
        prop: { type: "luckin_order", prompt: ["Open the menu in the app and pick a drink. Tap a name to hear it.", "Mở thực đơn trong app và chọn một món. Chạm vào tên để nghe."], luckin: { step: "drink", drink: "latte" } },
        opts: [
          ["你好，我要{drink}。", "Hi, I'd like {drink}.", "Xin chào, cho tôi {drink}.", true, ["我要 + 一杯 + drink. 杯 is the measure word for cups.", "我要 + 一杯 + món. 杯 là lượng từ cho ly, cốc."]],
          ["一杯拿铁，谢谢。", "One latte, thanks.", "Một ly latte, cảm ơn."],
          ["我要这个，一杯。", "This one, one cup.", "Tôi lấy cái này, một ly."],
        ],
        wrong: [
          ["我要一个面包。", "I want a loaf of bread.", "Tôi muốn một ổ bánh mì."],
          ["再见，老师！", "Goodbye, teacher!", "Tạm biệt thầy!"],
          ["我没有钱。", "I don't have money.", "Tôi không có tiền."],
        ],
        remember: { coffee: { order: true } },
        v: [
          { npc: ["你好，喝什么？", "Hi, what are you drinking?", "Xin chào, uống gì ạ?"], ok: ["好的，一杯。请等一下。", "OK, one cup. One moment please.", "Vâng, một ly. Chờ một chút nhé."] },
          { npc: ["您好，要点什么？", "Hello, what can I get you?", "Chào anh/chị, gọi gì ạ?"], ok: ["好的，没问题。", "Sure, no problem.", "Vâng, không vấn đề gì."] },
          { npc: ["你好！想喝点儿什么？", "Hi! What would you like?", "Xin chào! Muốn uống gì?"], ok: ["好，马上给你做。", "OK, I'll make it right away.", "Được, làm cho bạn ngay."] },
        ],
      },
      {
        id: "e2",
        title: ["冰的还是热的", "Iced or hot?", "Đá hay nóng?"],
        bg: "lk_inside",
        npc: N.clerk,
        hot: LK("lk_inside", "cup1@冰美式", "cup2@热拿铁", "machine"),
        opts: [
          ["我要冰的。", "Iced, please.", "Cho tôi đá.", true, ["冰的 = the iced one, 热的 = the hot one. 的 turns the word into 'the … one'.", "冰的 = loại đá, 热的 = loại nóng. 的 biến từ thành 'loại …'."]],
          ["热的，谢谢。", "Hot, thanks.", "Nóng, cảm ơn."],
          ["不要冰的，要热的。", "Not iced, hot.", "Không đá, nóng."],
        ],
        replies: {
          0: ["好的，冰的。", "OK, iced.", "Vâng, đá."],
          1: ["好的，热的。", "OK, hot.", "Vâng, nóng."],
          2: ["好，热的，不要冰。", "OK, hot, no ice.", "Vâng, nóng, không đá."],
        },
        wrong: [
          ["我叫大卫。", "My name is David.", "Tôi tên là David."],
          ["我很忙。", "I'm busy.", "Tôi bận lắm."],
          ["这是我妈妈。", "This is my mum.", "Đây là mẹ tôi."],
        ],
        mem: { 0: { coffee: { preferredTemp: "冰" } }, 1: { coffee: { preferredTemp: "热" } }, 2: { coffee: { preferredTemp: "热" } } },
        v: [
          { npc: ["冰的还是热的？", "Iced or hot?", "Đá hay nóng?"], ok: ["好的，知道了。", "OK, got it.", "Vâng, hiểu rồi."] },
          { npc: ["你要冰的吗？", "Do you want it iced?", "Bạn muốn đá không?"], ok: ["好，没问题。", "OK, no problem.", "Được, không vấn đề."] },
          { npc: ["今天很热，要冰的吗？还是热的？", "It's hot today. Iced? Or hot?", "Hôm nay nóng, lấy đá không? Hay nóng?"], ok: ["好的，我写一下。", "OK, let me note that.", "Vâng, để tôi ghi lại."] },
        ],
      },
      {
        id: "e3",
        title: ["取咖啡", "Collect your coffee", "Lấy cà phê"],
        bg: "lk_pickup",
        npc: N.clerk,
        hot: LK("lk_pickup", "cup2@拿铁", "pickup_screen", "straws"),
        opts: [
          ["谢谢！", "Thank you!", "Cảm ơn!", true, ["When someone hands you something, 谢谢 is perfect. No need for more.", "Khi ai đưa đồ cho bạn, 谢谢 là đủ."]],
          ["好的，谢谢你！", "OK, thank you!", "Vâng, cảm ơn bạn!"],
          ["谢谢，再见！", "Thanks, bye!", "Cảm ơn, tạm biệt!"],
        ],
        wrong: [
          ["对不起，我不要。", "Sorry, I don't want it.", "Xin lỗi, tôi không lấy."],
          ["你几岁？", "How old are you?", "Bạn mấy tuổi?"],
          ["我想睡觉。", "I want to sleep.", "Tôi muốn ngủ."],
        ],
        recall: [{ when: "coffee:temp:冰", npc: ["你的冰拿铁好了，请拿好！", "Your iced latte is ready, here you go!", "Latte đá của bạn xong rồi, cầm lấy nhé!"] }],
        v: [
          { npc: ["你的咖啡好了，请拿好。", "Your coffee's ready, here you go.", "Cà phê của bạn xong rồi, cầm lấy nhé."], ok: ["不客气，再见！", "You're welcome, bye!", "Không có gì, tạm biệt!"] },
          { npc: ["这杯是你的。", "This one's yours.", "Ly này của bạn."], ok: ["不客气！欢迎再来。", "You're welcome! Come again.", "Không có gì! Lần sau lại đến nhé."] },
          { npc: ["请拿好，小心热！", "Here you go, careful, it's hot!", "Cầm lấy nhé, cẩn thận nóng!"], ok: ["不客气，慢走！", "You're welcome, take care!", "Không có gì, đi cẩn thận!"] },
        ],
      },
    ],
  },
];
