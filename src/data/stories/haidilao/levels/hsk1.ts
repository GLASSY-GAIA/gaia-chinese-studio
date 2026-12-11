import type { ArcSrc } from "@/data/story/author";

/** HSK 1 · 第一次吃火锅 · My first hotpot experience (2 arcs, 6 events). */
export const HSK1: ArcSrc[] = [
  {
    id: "arc1",
    title: ["走进海底捞", "Entering Haidilao", "Bước vào Haidilao"],
    summary: ["Saturday evening in Chengdu: greet the receptionist, say how many people, take a queue number.", "Tối thứ Bảy ở Thành Đô: chào lễ tân, nói số người, lấy số thứ tự."],
    events: [
      {
        id: "e1",
        title: ["来到海底捞", "Arriving at Haidilao", "Đến Haidilao"],
        bg: "entrance_facade",
        zone: "entrance",
        npc: "greeter_xiaolin",
        hot: ["sign:海底捞", "door:门口", "lantern:灯笼"],
        opts: [
          ["你好！", "Hello!", "Xin chào!", true, ["你好 works with anyone, any time of day.", "你好 dùng được với mọi người, mọi lúc."]],
          ["你好，晚上好！", "Hi, good evening!", "Xin chào, chào buổi tối!"],
          ["您好！", "Hello! (polite)", "Chào anh/chị! (lịch sự)"],
        ],
        v: [
          { npc: ["你好！欢迎光临海底捞！", "Hello! Welcome to Haidilao!", "Xin chào! Chào mừng đến với Haidilao!"], ok: ["欢迎欢迎！里面请！", "Welcome, welcome! Come on in!", "Chào mừng! Mời vào trong!"] },
          { npc: ["晚上好！欢迎来到海底捞！", "Good evening! Welcome to Haidilao!", "Chào buổi tối! Chào mừng đến Haidilao!"], ok: ["您好！请进，请进！", "Hello! Please come in!", "Xin chào! Mời vào, mời vào!"] },
        ],
      },
      {
        id: "e2",
        title: ["几个人吃饭？", "How many people?", "Mấy người ăn?"],
        bg: "reception_desk",
        zone: "reception",
        npc: "greeter_xiaolin",
        hot: ["screen:叫号屏", "sign:前台", "tablet:平板"],
        opts: [
          ["两个人。", "Two people.", "Hai người.", true, ["Use 两 (liǎng), not 二, before a measure word: 两个人.", "Dùng 两 (liǎng), không dùng 二, trước lượng từ: 两个人."]],
          ["一个人。", "Just one.", "Một người."],
          ["我们三个人。", "There are three of us.", "Chúng tôi ba người."],
        ],
        mem: { 0: { party: 2 }, 1: { party: 1 }, 2: { party: 3 } },
        replies: {
          0: ["两位，好的，我给您登记一下。", "Two, OK. Let me put you down.", "Hai người, vâng, để tôi ghi tên cho anh/chị."],
          1: ["一位是吧？好的，给您登记。", "Just one, right? OK, I'll put you down.", "Một người phải không? Vâng, tôi ghi tên cho anh/chị."],
          2: ["三位，好的，马上帮您安排。", "Three, OK. I'll sort it out right away.", "Ba người, vâng, tôi sắp xếp ngay."],
        },
        v: [
          { npc: ["您好！几个人？", "Hello! How many people?", "Xin chào! Mấy người ạ?"], ok: ["好的，我给您登记一下。", "OK, let me put you down.", "Vâng, để tôi ghi tên cho anh/chị."] },
          { npc: ["请问几位？", "How many, please?", "Xin hỏi mấy người ạ?"], ok: ["好，马上帮您安排！", "OK, I'll sort it out right away!", "Vâng, tôi sắp xếp ngay!"] },
        ],
      },
      {
        id: "e3",
        title: ["拿号等位", "Take a number and wait", "Lấy số và chờ"],
        bg: "reception_desk",
        zone: "reception",
        npc: "greeter_xiaolin",
        hot: ["screen:叫号屏", "receipt:号码", "hours:营业时间"],
        prop: { type: "queue_kiosk", prompt: ["Tap to print your queue number", "Bấm để in số thứ tự"] },
        recall: [{ when: "party", npc: ["记得您是{party}位。现在要排队，请拿号。", "I remember you're a party of {party}. There's a queue now, please take a number.", "Tôi nhớ anh/chị đi {party} người. Bây giờ phải xếp hàng, xin lấy số."] }],
        opts: [
          ["好的，谢谢。", "OK, thank you.", "Vâng, cảm ơn.", true],
          ["在哪里等？", "Where do we wait?", "Đợi ở đâu ạ?", true, ["在哪里 = where. Put it at the end: 在哪里等？", "在哪里 = ở đâu. Đặt ở cuối câu: 在哪里等？"]],
          ["好，我们等。", "OK, we'll wait.", "Được, chúng tôi đợi."],
        ],
        v: [
          { npc: ["现在没有位子。这是您的号，请等一下。", "There are no tables right now. Here's your number, please wait a bit.", "Bây giờ hết bàn rồi. Đây là số của anh/chị, xin đợi một chút."], ok: ["等位区在那边，叫到号我们会通知您。", "The waiting area is over there. We'll let you know when your number is called.", "Khu chờ ở bên kia, đến số chúng tôi sẽ báo."] },
          { npc: ["今天人很多，您先拿个号吧。", "It's very busy today. Take a number first.", "Hôm nay đông lắm, anh/chị lấy số trước nhé."], ok: ["请到那边坐，有小吃和饮料。", "Please sit over there. There are snacks and drinks.", "Mời qua bên kia ngồi, có đồ ăn vặt và đồ uống."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["我要吃火锅", "Ordering my first hotpot", "Tôi muốn ăn lẩu"],
    summary: ["At the table: ask for a non-spicy broth first, then pick a dish on the tablet and order meat, vegetables and noodles.", "Ở bàn: xin nước lẩu không cay trước, rồi chọn món trên máy tính bảng và gọi thịt, rau, mì."],
    events: [
      {
        id: "e2",
        title: ["选择锅底", "Choose a soup base", "Chọn nước lẩu"],
        bg: "dining_booth",
        zone: "soup",
        npc: "server_xiaochen",
        hot: ["pot:番茄锅", "tablet:锅底", "drink:柠檬水"],
        opts: [
          ["有番茄锅吗？", "Do you have tomato broth?", "Có lẩu cà chua không?", true, ["Statement + 吗 turns it into a yes/no question.", "Câu kể + 吗 thành câu hỏi có/không."]],
          ["不要辣。", "Not spicy, please.", "Đừng cay."],
          ["我要番茄锅，不要辣。", "Tomato broth, not spicy.", "Cho tôi lẩu cà chua, không cay."],
        ],
        mem: { 0: { soup: "番茄锅", spice: "none" }, 1: { spice: "none" }, 2: { soup: "番茄锅", spice: "none" } },
        replies: {
          0: ["有！番茄锅不辣，给您来一个？", "Yes! Tomato broth isn't spicy. One for you?", "Có! Lẩu cà chua không cay, cho anh/chị một nồi nhé?"],
          1: ["好，不辣的。番茄锅和菌汤锅都不辣。", "OK, not spicy. Tomato and mushroom broth are both mild.", "Vâng, không cay. Lẩu cà chua và lẩu nấm đều không cay."],
          2: ["好，番茄锅，不辣！", "OK, tomato broth, not spicy!", "Vâng, lẩu cà chua, không cay!"],
        },
        v: [
          { npc: ["您要什么锅底？我们这里的麻辣锅很辣哦。", "Which soup base would you like? Our mala broth is very spicy.", "Anh/chị muốn nước lẩu gì? Lẩu cay tê của quán cay lắm đấy."], ok: ["好，番茄锅，不辣！", "OK, tomato broth, not spicy!", "Vâng, lẩu cà chua, không cay!"] },
          { npc: ["锅底要哪个？有辣的，也有不辣的。", "Which broth? We have spicy ones and non-spicy ones.", "Nước lẩu chọn loại nào? Có loại cay, cũng có loại không cay."], ok: ["明白，给您一个不辣的番茄锅。", "Got it, a non-spicy tomato broth for you.", "Hiểu rồi, cho anh/chị lẩu cà chua không cay."] },
        ],
      },
      {
        id: "e1",
        title: ["看菜单", "Look at the menu", "Xem thực đơn"],
        bg: "dining_booth",
        zone: "table",
        npc: "server_xiaochen",
        hot: ["tablet:点餐平板", "pot:火锅", "plate_l:肥牛"],
        prop: { type: "ordering_tablet", prompt: ["Tap a dish you'd like", "Chạm vào một món bạn muốn"], n: 1, cat: "meats" },
        opts: [
          ["我要这个：{dish}。", "I'd like this one: {dish}.", "Tôi muốn món này: {dish}.", true, ["Pointing + 这个 (this one) always works.", "Chỉ tay + 这个 (cái này) luôn dùng được."]],
          ["我要{dish}。", "I'd like {dish}.", "Tôi muốn {dish}."],
          ["这个，谢谢。", "This one, thanks.", "Món này, cảm ơn."],
        ],
        v: [
          { npc: ["锅底点好了。这是菜单，您看看吃什么？", "The broth is ordered. Here's the menu, have a look at what you'd like to eat.", "Nước lẩu gọi xong rồi. Đây là thực đơn, anh/chị xem muốn ăn gì?"], ok: ["好的，记下了！", "Got it, noted!", "Vâng, ghi lại rồi!"] },
          { npc: ["您好，用平板点菜就可以。您要什么？", "Hi, you can order on the tablet. What would you like?", "Xin chào, gọi món bằng máy tính bảng là được. Anh/chị muốn gì?"], ok: ["没问题，马上来！", "No problem, coming right up!", "Không vấn đề, có ngay!"] },
        ],
      },
      {
        id: "e3",
        title: ["点菜", "Order the food", "Gọi món"],
        bg: "dining_booth",
        zone: "menu",
        npc: "server_xiaochen",
        hot: ["plate_l:牛肉", "plate_r:青菜", "item:面条"],
        recall: [{ when: "soup:番茄锅", npc: ["番茄锅马上来。还要点什么？肉？菜？", "Your tomato broth is on its way. What else? Meat? Vegetables?", "Lẩu cà chua có ngay. Còn gọi gì nữa? Thịt? Rau?"] }],
        opts: [
          ["我要牛肉。", "I'd like beef.", "Tôi muốn thịt bò.", true],
          ["我要青菜，谢谢！", "Some greens, thanks!", "Cho tôi rau xanh, cảm ơn!", true],
          ["牛肉、青菜、面条，谢谢！", "Beef, greens and noodles, thanks!", "Bò, rau và mì, cảm ơn!", true],
        ],
        mem: { 0: { order: ["牛肉"] }, 1: { order: ["青菜"] }, 2: { order: ["牛肉", "青菜", "面条"] } },
        replies: {
          0: ["好的，一份牛肉，马上来！", "OK, one beef, coming right up!", "Vâng, một phần bò, có ngay!"],
          1: ["好的，一份青菜！", "OK, one plate of greens!", "Vâng, một đĩa rau xanh!"],
          2: ["好嘞，牛肉、青菜、面条，都记下了！", "Right, beef, greens and noodles, all noted!", "Được rồi, bò, rau và mì, ghi hết rồi!"],
        },
        v: [
          { npc: ["还要什么？", "What else would you like?", "Còn muốn gì nữa?"], ok: ["好的，菜马上来！", "OK, the food is coming right up!", "Vâng, món ăn có ngay!"] },
          { npc: ["锅底来了。还想吃点什么？", "Here's your broth. What else would you like to eat?", "Nước lẩu đến rồi. Anh/chị muốn ăn thêm gì?"], ok: ["没问题！请慢用。", "No problem! Enjoy your meal.", "Không vấn đề! Chúc ngon miệng."] },
        ],
      },
    ],
  },
];
