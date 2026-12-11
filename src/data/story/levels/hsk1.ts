import type { ArcSrc } from "../author";

/** HSK 1 · Basic survival communication. */
export const HSK1: ArcSrc[] = [
  {
    id: "arc1",
    title: ["到达海底捞", "Arriving at Haidilao", "Đến Haidilao"],
    summary: ["Greet the host, say how many people, take a queue number and a free lemon water.", "Chào nhân viên đón khách, nói số người, lấy số thứ tự và một ly nước chanh miễn phí."],
    events: [
      {
        id: "e1",
        title: ["欢迎光临", "Welcome in", "Chào mừng quý khách"],
        bg: "entrance_facade",
        npc: "greeter_xiaolin",
        hot: ["sign:海底捞", "lantern:灯笼", "door:门口"],
        opts: [
          ["你好！两位。", "Hi! Two people.", "Xin chào! Hai người.", true, ["Say the number + 位 (wèi), the polite measure word for guests.", "Nói số + 位 (wèi), lượng từ lịch sự dùng cho khách."]],
          ["你好，我们两个人。", "Hello, there are two of us.", "Xin chào, chúng tôi hai người."],
          ["你好，一位。", "Hello, just one.", "Xin chào, một người."],
        ],
        v: [
          { npc: ["欢迎光临海底捞！请问几位？", "Welcome to Haidilao! How many people?", "Chào mừng đến với Haidilao! Xin hỏi mấy người ạ?"], ok: ["好的，两位，这边请！", "Great, two of you, this way please!", "Vâng, hai người, mời đi lối này!"] },
          { npc: ["您好！欢迎来到海底捞！几位用餐？", "Hello! Welcome to Haidilao! How many for dinner?", "Xin chào! Chào mừng đến Haidilao! Mấy người dùng bữa ạ?"], ok: ["明白，我帮您安排！", "Got it, I'll arrange it for you!", "Hiểu rồi, để tôi sắp xếp cho anh/chị!"] },
          { npc: ["晚上好！欢迎光临！请问您几位呀？", "Good evening! Welcome! How many of you, please?", "Chào buổi tối! Chào mừng quý khách! Xin hỏi mấy người ạ?"], ok: ["好嘞，请跟我来！", "Alright, please follow me!", "Dạ được, mời đi theo tôi!"] },
        ],
      },
      {
        id: "e2",
        title: ["取号排队", "Take a queue number", "Lấy số thứ tự"],
        bg: "entrance_facade",
        npc: "greeter_xiaolin",
        hot: ["kiosk:取号机", "sign:海底捞", "snack:小吃"],
        prop: { type: "queue_kiosk", prompt: ["Tap the kiosk to print your queue number", "Bấm máy để in số thứ tự"] },
        opts: [
          ["好的，谢谢！我等一下。", "OK, thanks! I'll wait a bit.", "Vâng, cảm ơn! Tôi đợi một chút.", true],
          ["要等多久？", "How long is the wait?", "Phải đợi bao lâu?"],
          ["没问题，我们在这里等。", "No problem, we'll wait here.", "Không sao, chúng tôi đợi ở đây."],
        ],
        v: [
          { npc: ["现在没有位子，请先取号，好吗？", "There are no tables right now. Please take a number first, OK?", "Bây giờ hết chỗ, anh/chị lấy số trước nhé?"], ok: ["您的号是A十二，请稍等！", "Your number is A12, please wait a moment!", "Số của anh/chị là A12, xin đợi một chút!"] },
          { npc: ["不好意思，今天人很多，您先在这里取个号。", "Sorry, it's very busy today. Please take a number here first.", "Xin lỗi, hôm nay đông khách, anh/chị lấy số ở đây trước nhé."], ok: ["好的，叫到号我们会通知您！", "Great, we'll let you know when your number is called!", "Vâng, khi đến số chúng tôi sẽ báo anh/chị!"] },
          { npc: ["您好，要排队哦，请在机器上取号。", "Hi, there's a queue. Please take a number from the machine.", "Xin chào, phải xếp hàng ạ, anh/chị lấy số ở máy nhé."], ok: ["谢谢您的耐心，前面还有五桌。", "Thanks for your patience. There are five tables ahead of you.", "Cảm ơn anh/chị đã kiên nhẫn, phía trước còn năm bàn."] },
        ],
      },
      {
        id: "e3",
        title: ["免费柠檬水", "Free lemon water", "Nước chanh miễn phí"],
        bg: "entrance_facade",
        npc: "greeter_xiaolin",
        hot: ["drink:柠檬水", "snack:小吃", "lantern:灯笼"],
        opts: [
          ["好啊，谢谢！我要一杯。", "Sure, thank you! I'll have a glass.", "Được ạ, cảm ơn! Cho tôi một ly.", true],
          ["免费的吗？太好了！", "It's free? Great!", "Miễn phí ạ? Tuyệt quá!"],
          ["不用了，谢谢。", "No need, thanks.", "Không cần đâu, cảm ơn."],
        ],
        v: [
          { npc: ["先来一杯免费的柠檬水吧！", "Have a free lemon water first!", "Uống trước một ly nước chanh miễn phí nhé!"], ok: ["好的，请慢用！", "Here you go, enjoy!", "Dạ, mời anh/chị dùng!"] },
          { npc: ["等位的时候，要不要喝杯柠檬水？免费的。", "While you wait, would you like a lemon water? It's free.", "Trong lúc đợi, anh/chị có muốn uống ly nước chanh không? Miễn phí ạ."], ok: ["来，您的柠檬水，小心冰。", "Here's your lemon water, careful, it's cold.", "Đây, nước chanh của anh/chị, cẩn thận lạnh ạ."] },
          { npc: ["天气热，我给您倒杯柠檬水，好吗？", "It's hot out. Shall I pour you a lemon water?", "Trời nóng, tôi rót cho anh/chị ly nước chanh nhé?"], ok: ["不客气，有需要叫我！", "You're welcome, call me if you need anything!", "Không có gì, cần gì cứ gọi tôi!"] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["入座", "Getting Seated", "Vào chỗ ngồi"],
    summary: ["Sit at a booth, accept a free apron, hair tie and phone bag, and order a mild tomato broth.", "Ngồi vào bàn, nhận tạp dề, dây buộc tóc và túi điện thoại miễn phí, gọi lẩu cà chua không cay."],
    events: [
      {
        id: "e1",
        title: ["围裙和手机袋", "Apron and phone bag", "Tạp dề và túi điện thoại"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["item:围裙", "drink:柠檬水", "lantern:灯笼"],
        opts: [
          ["好的，谢谢你！", "OK, thank you!", "Vâng, cảm ơn bạn!", true],
          ["我要一个手机袋，谢谢。", "I'd like a phone bag, thanks.", "Cho tôi một túi điện thoại, cảm ơn.", true],
          ["不要，谢谢。", "No, thanks.", "Không cần, cảm ơn."],
        ],
        v: [
          { npc: ["这是围裙，这是手机袋，请用。", "Here's an apron and here's a phone bag. Please use them.", "Đây là tạp dề, đây là túi điện thoại, mời anh/chị dùng."], ok: ["不客气！吃火锅不怕脏了。", "You're welcome! Now you won't get messy eating hot pot.", "Không có gì! Giờ ăn lẩu không sợ bẩn nữa."] },
          { npc: ["您好，给您一条围裙，还有手机袋，防油的。", "Hi, here's an apron for you, and a phone bag. They keep the oil off.", "Xin chào, gửi anh/chị tạp dề và túi điện thoại, chống dầu mỡ."], ok: ["好的，需要橡皮筋也可以找我。", "Sure. If you need a hair tie, just ask me too.", "Vâng, cần dây buộc tóc cũng cứ gọi tôi."] },
          { npc: ["来，围裙穿上，手机放这个袋子里，很干净。", "Here, put on the apron, and put your phone in this bag. Nice and clean.", "Nào, mặc tạp dề vào, điện thoại để trong túi này cho sạch."], ok: ["很好！您的头发长，要橡皮筋吗？", "Great! Your hair is long, would you like a hair tie?", "Tốt lắm! Tóc anh/chị dài, có cần dây buộc tóc không?"] },
        ],
      },
      {
        id: "e2",
        title: ["要番茄锅", "Order a tomato broth", "Gọi lẩu cà chua"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:番茄锅", "tablet:点餐平板", "plate_l:娃娃菜"],
        opts: [
          ["我要番茄锅，不要辣的。", "I'd like the tomato broth, not spicy.", "Tôi muốn lẩu cà chua, không cay.", true, ["不要 + thing = 'no ..., please'. Short and polite enough with 谢谢.", "不要 + món = 'không lấy …'. Ngắn gọn, thêm 谢谢 là đủ lịch sự."]],
          ["番茄锅，谢谢。", "Tomato broth, thanks.", "Lẩu cà chua, cảm ơn."],
          ["我们要一个番茄锅。", "We'll have one tomato broth.", "Chúng tôi lấy một nồi lẩu cà chua."],
        ],
        v: [
          { npc: ["您好，请问要什么锅底？", "Hello, which soup base would you like?", "Xin chào, anh/chị muốn nước lẩu gì ạ?"], ok: ["好的，番茄锅，一点儿也不辣！", "Sure, tomato broth, not spicy at all!", "Vâng, lẩu cà chua, không cay chút nào!"] },
          { npc: ["锅底想吃什么？番茄的很受欢迎。", "What broth would you like? The tomato one is very popular.", "Anh/chị muốn ăn lẩu gì? Lẩu cà chua được ưa chuộng lắm."], ok: ["没问题，马上给您上锅！", "No problem, I'll bring the pot right away!", "Không vấn đề, tôi mang nồi lên ngay!"] },
          { npc: ["第一次来吗？我推荐番茄锅，酸酸甜甜的。", "First time here? I recommend the tomato broth, sweet and sour.", "Lần đầu đến ạ? Tôi gợi ý lẩu cà chua, chua chua ngọt ngọt."], ok: ["好的，您的番茄锅五分钟就好！", "OK, your tomato broth will be ready in five minutes!", "Vâng, lẩu cà chua của anh/chị năm phút là xong!"] },
        ],
      },
    ],
  },
];
