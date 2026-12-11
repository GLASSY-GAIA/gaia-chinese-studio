import type { ArcSrc } from "../author";

/** HSK 2 · Simple dining interactions. */
export const HSK2: ArcSrc[] = [
  {
    id: "arc1",
    title: ["等位小福利", "Lobby Waiting Perks", "Ưu đãi khi chờ bàn"],
    summary: ["Ask how long the wait is and enjoy free watermelon and snacks in the lobby.", "Hỏi phải đợi bao lâu và thưởng thức dưa hấu, đồ ăn vặt miễn phí ở sảnh."],
    events: [
      {
        id: "e1",
        title: ["还要等多久", "How much longer?", "Còn đợi bao lâu?"],
        bg: "entrance_facade",
        npc: "greeter_xiaolin",
        hot: ["kiosk:取号机", "door:门口", "lantern:灯笼"],
        opts: [
          ["请问，还要等多久？", "Excuse me, how much longer is the wait?", "Cho hỏi, còn phải đợi bao lâu nữa?", true, ["请问 opens any polite question to staff.", "请问 mở đầu mọi câu hỏi lịch sự với nhân viên."]],
          ["我们的号快到了吗？", "Is our number coming up soon?", "Sắp đến số của chúng tôi chưa?"],
          ["前面还有几桌？", "How many tables are ahead of us?", "Phía trước còn mấy bàn?"],
        ],
        v: [
          { npc: ["您好，您是A十二号吧？", "Hi, you're number A12, right?", "Xin chào, anh/chị là số A12 phải không?"], ok: ["大概还要二十分钟，前面还有三桌。", "About twenty more minutes. There are three tables ahead.", "Khoảng hai mươi phút nữa, phía trước còn ba bàn."] },
          { npc: ["不好意思让您久等了，有什么需要吗？", "Sorry to keep you waiting. Do you need anything?", "Xin lỗi đã để anh/chị đợi lâu, anh/chị cần gì không ạ?"], ok: ["快了快了，再等十五分钟左右。", "Almost there, about fifteen more minutes.", "Sắp rồi, đợi thêm khoảng mười lăm phút nữa."] },
          { npc: ["您好，等位的客人可以在这里休息一下。", "Hello, waiting guests can rest here for a bit.", "Xin chào, khách đợi bàn có thể nghỉ ở đây một chút."], ok: ["别着急，还有两桌就到您了。", "Don't worry, just two more tables and it's your turn.", "Đừng lo, còn hai bàn nữa là đến lượt anh/chị."] },
        ],
      },
      {
        id: "e2",
        title: ["免费西瓜和小吃", "Free watermelon and snacks", "Dưa hấu và đồ ăn vặt miễn phí"],
        bg: "entrance_facade",
        npc: "greeter_xiaolin",
        hot: ["snack:西瓜", "drink:柠檬水", "sign:海底捞"],
        opts: [
          ["谢谢！西瓜很甜。", "Thanks! The watermelon is very sweet.", "Cảm ơn! Dưa hấu ngọt lắm.", true],
          ["这些都是免费的吗？", "Is all of this free?", "Những thứ này đều miễn phí sao?"],
          ["我可以再拿一点吗？", "Can I take a little more?", "Tôi lấy thêm một chút được không?"],
        ],
        v: [
          { npc: ["等位的时候请吃点西瓜和小吃，都是免费的。", "Please have some watermelon and snacks while you wait. It's all free.", "Trong lúc đợi mời ăn chút dưa hấu và đồ ăn vặt, đều miễn phí ạ."], ok: ["喜欢就多吃一点！", "If you like it, have some more!", "Thích thì ăn thêm chút nữa nhé!"] },
          { npc: ["来，尝尝我们的西瓜，今天刚切的。", "Here, try our watermelon, cut fresh today.", "Nào, nếm thử dưa hấu của chúng tôi, mới cắt hôm nay."], ok: ["对，今天的西瓜特别好！", "Yes, today's watermelon is especially good!", "Đúng vậy, dưa hôm nay đặc biệt ngon!"] },
          { npc: ["小吃和水果随便吃，不要客气！", "Help yourself to snacks and fruit, don't be shy!", "Đồ ăn vặt và trái cây cứ tự nhiên, đừng ngại nhé!"], ok: ["当然可以，我再给您拿一盘。", "Of course, I'll bring you another plate.", "Tất nhiên rồi, tôi lấy thêm cho anh/chị một đĩa."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["平板点餐入门", "Tablet Ordering Basics", "Gọi món trên máy tính bảng"],
    summary: ["Use the Haidilao tablet to order a twin pot, fatty beef, baby cabbage and sour plum drink.", "Dùng máy tính bảng Haidilao để gọi nồi uyên ương, bò béo, cải thảo non và nước ô mai."],
    events: [
      {
        id: "e1",
        title: ["鸳鸯锅", "The twin pot", "Nồi uyên ương"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:鸳鸯锅", "tablet:点餐平板", "lantern:灯笼"],
        prop: { type: "ordering_tablet", prompt: ["Pick a soup base on the tablet (try the twin pot!)", "Chọn nước lẩu trên máy (thử nồi uyên ương nhé!)"], n: 1, cat: "broths" },
        opts: [
          ["我们要{dish}，谢谢。", "We'd like {dish}, thanks.", "Chúng tôi lấy {dish}, cảm ơn.", true],
          ["鸳鸯锅可以一边番茄，一边三鲜吗？", "Can the twin pot be half tomato, half clear broth?", "Nồi uyên ương có thể một bên cà chua, một bên tam tiên không?", true, ["鸳鸯 (mandarin ducks) = a pair. The twin pot lets two people pick two broths.", "鸳鸯 (uyên ương) = một cặp. Nồi đôi cho hai người chọn hai vị."]],
          ["哪个锅底不辣？", "Which soup base isn't spicy?", "Nước lẩu nào không cay?"],
        ],
        v: [
          { npc: ["锅底在平板上选，您看看想要哪个？", "You choose the broth on the tablet. Which one would you like?", "Nước lẩu chọn trên máy tính bảng, anh/chị xem muốn loại nào?"], ok: ["好的，番茄和三鲜，大家都能吃！", "Great, tomato and clear broth, something for everyone!", "Vâng, cà chua và tam tiên, ai cũng ăn được!"] },
          { npc: ["两个人的话，可以试试鸳鸯锅，两种口味。", "For two people, you could try the twin pot with two flavours.", "Hai người thì có thể thử nồi uyên ương, hai vị."], ok: ["没问题，马上给您下单。", "No problem, I'll put the order in right away.", "Không vấn đề, tôi đặt món ngay."] },
          { npc: ["先点锅底吧，平板上第一页就是。", "Let's order the broth first. It's on the first page of the tablet.", "Gọi nước lẩu trước nhé, ở trang đầu tiên trên máy."], ok: ["选得好！一会儿就上锅。", "Good choice! The pot will be out shortly.", "Chọn hay lắm! Lát nữa sẽ mang nồi lên."] },
        ],
      },
      {
        id: "e2",
        title: ["点肥牛和蔬菜", "Beef and veggies", "Gọi bò và rau"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["plate_l:精品肥牛", "plate_r:娃娃菜", "tablet:点餐平板"],
        prop: { type: "ordering_tablet", prompt: ["Tap 2 dishes: a meat and a vegetable", "Chọn 2 món: một món thịt và một món rau"], n: 2, cat: "meats" },
        opts: [
          ["我要{dish}。", "I'd like {dish}.", "Tôi muốn {dish}.", true],
          ["请给我们{dish}，谢谢。", "Please give us {dish}, thank you.", "Cho chúng tôi {dish}, cảm ơn.", true],
          ["这个肥牛好吃吗？", "Is this fatty beef good?", "Bò béo này có ngon không?"],
        ],
        v: [
          { npc: ["锅底点好了，肉和菜想吃什么？", "The broth is ordered. What meat and vegetables would you like?", "Nước lẩu gọi xong rồi, anh/chị muốn ăn thịt và rau gì?"], ok: ["好的，肥牛和娃娃菜，很经典！", "Got it, fatty beef and baby cabbage, a classic!", "Vâng, bò béo và cải thảo non, rất kinh điển!"] },
          { npc: ["我们的精品肥牛卖得最好，您要来一份吗？", "Our premium fatty beef is the best seller. Would you like a plate?", "Bò béo thượng hạng bán chạy nhất, anh/chị gọi một phần không?"], ok: ["收到！马上就来。", "Got it! Coming right up.", "Đã nhận! Có ngay ạ."] },
          { npc: ["肉类在第二页，蔬菜在第四页，慢慢选。", "Meats are on page two, veggies on page four. Take your time.", "Thịt ở trang hai, rau ở trang bốn, cứ từ từ chọn."], ok: ["点得不错，够两个人吃了。", "Nice order, that's enough for two.", "Gọi hợp lý đấy, đủ cho hai người ăn."] },
        ],
      },
      {
        id: "e3",
        title: ["酸梅汤", "Sour plum drink", "Nước ô mai"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["drink:酸梅汤", "pot:鸳鸯锅", "plate_l:精品肥牛"],
        opts: [
          ["我要一杯酸梅汤，要冰的。", "I'd like a sour plum drink, iced.", "Cho tôi một ly nước ô mai, có đá.", true],
          ["有什么喝的？", "What is there to drink?", "Có gì để uống?"],
          ["给我一杯水就好。", "Just a glass of water for me.", "Cho tôi một ly nước là được."],
        ],
        v: [
          { npc: ["请问喝点什么？", "What would you like to drink?", "Anh/chị uống gì ạ?"], ok: ["好的，冰酸梅汤，吃火锅最好！", "OK, an iced sour plum drink, perfect with hot pot!", "Vâng, ô mai đá, ăn lẩu là hợp nhất!"] },
          { npc: ["吃火锅很热，要不要来杯酸梅汤？", "Hot pot makes you hot. How about a sour plum drink?", "Ăn lẩu nóng lắm, anh/chị có muốn ly nước ô mai không?"], ok: ["马上给您拿来。", "I'll bring it right over.", "Tôi mang ra ngay."] },
          { npc: ["饮料要现在上还是等一会儿？", "Do you want your drinks now or a little later?", "Đồ uống mang lên bây giờ hay đợi một lát?"], ok: ["好嘞，酸梅汤一杯！", "Alright, one sour plum drink!", "Có ngay, một ly ô mai!"] },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["桌边请求与买单", "Table Requests & Payment", "Yêu cầu tại bàn và thanh toán"],
    summary: ["Ask for napkins, call the server and pay the bill.", "Xin khăn giấy, gọi nhân viên và thanh toán."],
    events: [
      {
        id: "e1",
        title: ["要餐巾纸", "Napkins, please", "Xin khăn giấy"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["item:餐巾纸", "pot:鸳鸯锅", "drink:酸梅汤"],
        opts: [
          ["服务员，请给我一些餐巾纸。", "Excuse me, could I have some napkins?", "Anh/chị ơi, cho tôi xin ít khăn giấy.", true, ["In China you call staff with 服务员 (fúwùyuán). It's normal, not rude.", "Ở Trung Quốc gọi nhân viên bằng 服务员 là bình thường, không bất lịch sự."]],
          ["有纸吗？", "Got any tissues?", "Có giấy không?"],
          ["可以再拿一点餐巾纸吗？", "Could you bring a few more napkins?", "Lấy thêm ít khăn giấy được không?"],
        ],
        v: [
          { npc: ["您好，有什么需要？", "Hi, what do you need?", "Xin chào, anh/chị cần gì ạ?"], ok: ["来了，餐巾纸给您。", "Here you go, some napkins.", "Đây ạ, khăn giấy của anh/chị."] },
          { npc: ["我看您在找东西，需要帮忙吗？", "I see you're looking for something. Need a hand?", "Tôi thấy anh/chị đang tìm gì đó, cần giúp không ạ?"], ok: ["好的，我多拿几包给您。", "Sure, I'll bring you a few packs.", "Vâng, tôi lấy thêm vài gói cho anh/chị."] },
          { npc: ["您叫我吗？", "Did you call me?", "Anh/chị gọi tôi ạ?"], ok: ["没问题，纸巾放这儿了。", "No problem, I've put the napkins here.", "Không vấn đề, khăn giấy để đây ạ."] },
        ],
      },
      {
        id: "e2",
        title: ["买单", "The bill, please", "Tính tiền"],
        bg: "checkout_counter",
        npc: "server_xiaochen",
        hot: ["scanner:扫码", "receipt:账单", "gift:小礼物"],
        prop: { type: "bill_scanner", prompt: ["Scan the QR code to see your bill", "Quét mã QR để xem hoá đơn"] },
        opts: [
          ["服务员，买单！", "Excuse me, the bill please!", "Anh/chị ơi, tính tiền!", true, ["买单 (mǎidān) is the everyday way to ask for the bill.", "买单 (mǎidān) là cách thông dụng để xin tính tiền."]],
          ["一共多少钱？", "How much is it altogether?", "Tổng cộng bao nhiêu tiền?", true],
          ["可以用手机付吗？", "Can I pay with my phone?", "Trả bằng điện thoại được không?"],
        ],
        v: [
          { npc: ["您吃好了吗？", "Have you finished eating?", "Anh/chị ăn xong chưa ạ?"], ok: ["一共一百八十八块，扫这个码就行。", "That's 188 yuan altogether. Just scan this code.", "Tổng cộng 188 tệ, quét mã này là được."] },
          { npc: ["今天吃得怎么样？", "How was your meal today?", "Hôm nay ăn thế nào ạ?"], ok: ["谢谢光临！一共一百八十八，可以扫码付。", "Thank you for coming! It's 188 in total, you can scan to pay.", "Cảm ơn đã ghé! Tổng 188, có thể quét mã thanh toán."] },
          { npc: ["还需要加点什么吗？", "Would you like to add anything else?", "Anh/chị có cần gọi thêm gì không?"], ok: ["好的，账单在这儿，欢迎下次再来！", "OK, here's the bill. Hope to see you again!", "Vâng, hoá đơn đây ạ, hẹn gặp lại lần sau!"] },
        ],
      },
    ],
  },
];
