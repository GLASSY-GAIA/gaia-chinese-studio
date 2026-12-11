import type { ArcSrc } from "@/data/story/author";
import { CLERK, H } from "../zones";

/** HSK 1 · 买东西 Buying something. Short sentences, picture-supported, pinyin on, slow clerk. */
export const MYJ_HSK1: ArcSrc[] = [
  {
    id: "arc1",
    title: ["我想买水", "I Want to Buy Water", "Tôi muốn mua nước"],
    summary: ["A hot afternoon in Dongguan: walk into the neighbourhood Meiyijia, find the water and pay.", "Một buổi chiều nóng ở Đông Quan: bước vào Meiyijia gần nhà, tìm nước và trả tiền."],
    events: [
      {
        id: "e1",
        title: ["走进便利店", "Walk into the store", "Bước vào cửa hàng"],
        bg: "myj_storefront",
        npc: CLERK,
        hot: H("sign_store", "door", "aircon"),
        opts: [
          ["你好！", "Hello!", "Xin chào!", true, ["你好 is all you need: Chinese shop staff don't expect small talk back.", "Chỉ cần 你好: nhân viên cửa hàng ở Trung Quốc không chờ bạn nói chuyện xã giao."]],
          ["你好，我想买水。", "Hello, I'd like to buy some water.", "Xin chào, tôi muốn mua nước."],
          ["您好！", "Hello! (polite)", "Chào anh/chị! (lịch sự)"],
        ],
        wrong: [
          ["再见！", "Goodbye!", "Tạm biệt!"],
          ["不客气。", "You're welcome.", "Không có gì."],
          ["对不起，我不要。", "Sorry, I don't want it.", "Xin lỗi, tôi không cần."],
        ],
        v: [
          { npc: ["你好！欢迎光临美宜佳！", "Hi! Welcome to Meiyijia!", "Xin chào! Chào mừng đến Meiyijia!"], ok: ["你好！外面很热吧？进来吧。", "Hi! It's hot outside, right? Come on in.", "Chào bạn! Ngoài trời nóng lắm nhỉ? Vào đi."] },
          { npc: ["欢迎光临！今天好热啊。", "Welcome! It's so hot today.", "Chào mừng! Hôm nay nóng quá."], ok: ["是啊，店里有空调，很凉快。", "Yeah, there's air con in here, nice and cool.", "Đúng vậy, trong tiệm có điều hoà, mát lắm."] },
          { npc: ["你好！进来看看吧。", "Hi! Come in and have a look.", "Xin chào! Vào xem đi."], ok: ["好的，慢慢看。", "Sure, take your time.", "Được, cứ từ từ xem."] },
        ],
      },
      {
        id: "e2",
        title: ["找一瓶水", "Find a bottle of water", "Tìm một chai nước"],
        bg: "myj_drinks",
        npc: CLERK,
        hot: H("water", "big_water", "green_tea"),
        prop: { type: "store_explore", prompt: ["Walk the store and find the bottled water (矿泉水). Tap things to hear their names.", "Đi quanh cửa hàng và tìm nước đóng chai (矿泉水). Chạm vào đồ để nghe tên."], zone: "myj_storefront", targets: ["water", "big_water"] },
        opts: [
          ["我要买水。", "I want to buy water.", "Tôi muốn mua nước.", true, ["要 + verb = want to do. 买水 = buy water.", "要 + động từ = muốn làm gì. 买水 = mua nước."]],
          ["请问，水在哪里？", "Excuse me, where's the water?", "Xin hỏi, nước ở đâu?", false, ["请问 (excuse me / may I ask) opens any question politely.", "请问 (xin hỏi) mở đầu câu hỏi một cách lịch sự."]],
          ["有水吗？", "Do you have water?", "Có nước không?"],
        ],
        wrong: [
          ["我不喝水。", "I don't drink water.", "Tôi không uống nước."],
          ["今天星期一。", "Today is Monday.", "Hôm nay là thứ Hai."],
          ["我是老师。", "I'm a teacher.", "Tôi là giáo viên."],
        ],
        v: [
          { npc: ["你要买什么？", "What would you like to buy?", "Bạn muốn mua gì?"], ok: ["水在冷柜里，那边。", "The water's in the fridge, over there.", "Nước ở trong tủ lạnh, đằng kia."] },
          { npc: ["你好，要找什么吗？", "Hi, looking for something?", "Chào bạn, tìm gì à?"], ok: ["矿泉水在饮料冷柜，第一个。", "Mineral water is in the drinks fridge, the first one.", "Nước khoáng ở tủ đồ uống, chai đầu tiên."] },
          { npc: ["你好，你要什么？", "Hi, what do you need?", "Chào bạn, bạn cần gì?"], ok: ["在那边，冷柜里有。", "Over there, the fridge has some.", "Ở đằng kia, trong tủ lạnh có."] },
        ],
      },
      {
        id: "e3",
        title: ["买水结账", "Pay for the water", "Trả tiền chai nước"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@water", "wechat_pay", "scanner"),
        opts: [
          ["这个多少钱？", "How much is this?", "Cái này bao nhiêu tiền?", true, ["Point at the item and say 这个 (this one) + 多少钱 (how much).", "Chỉ vào món hàng và nói 这个 (cái này) + 多少钱 (bao nhiêu tiền)."]],
          ["我要这个，谢谢！", "I'll take this, thanks!", "Tôi lấy cái này, cảm ơn!"],
          ["请问，这个怎么卖？", "Excuse me, how much is this one?", "Xin hỏi, cái này bán thế nào?", false, ["怎么卖 (how is it sold) is the everyday shop way to ask a price.", "怎么卖 (bán thế nào) là cách hỏi giá rất đời thường ở cửa hàng."]],
        ],
        wrong: [
          ["我叫小明。", "My name is Xiaoming.", "Tôi tên là Tiểu Minh."],
          ["现在几点？", "What time is it?", "Bây giờ mấy giờ?"],
          ["我没有朋友。", "I don't have friends.", "Tôi không có bạn."],
        ],
        v: [
          { npc: ["你好，要这个吗？", "Hi, is it this one?", "Chào bạn, lấy cái này à?"], ok: ["两块钱。扫这里就可以。", "Two kuai. Just scan here.", "Hai tệ. Quét ở đây là được."] },
          { npc: ["就这一瓶吗？", "Just this one bottle?", "Chỉ một chai này thôi à?"], ok: ["好，一共两块，谢谢！", "OK, two kuai in total, thanks!", "Được, tổng cộng hai tệ, cảm ơn!"] },
          { npc: ["你好！买这瓶水吗？", "Hi! Buying this water?", "Chào bạn! Mua chai nước này à?"], ok: ["两块钱，微信还是支付宝？", "Two kuai. WeChat or Alipay?", "Hai tệ. WeChat hay Alipay?"] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["买点零食", "Buying Some Snacks", "Mua chút đồ ăn vặt"],
    summary: ["An evening visit: look at the snack shelves, pick biscuits and chips, and pay for them together.", "Ghé buổi tối: xem kệ đồ ăn vặt, chọn bánh quy và khoai tây chiên, rồi trả tiền một lần."],
    events: [
      {
        id: "e1",
        title: ["看看有什么零食", "See what snacks there are", "Xem có đồ ăn vặt gì"],
        bg: "myj_snacks",
        npc: CLERK,
        hot: H("chips", "cookies", "chocolate"),
        prop: { type: "store_explore", prompt: ["Look around the snack shelves. Find 饼干 (biscuits) and 薯片 (chips).", "Xem kệ đồ ăn vặt. Tìm 饼干 (bánh quy) và 薯片 (khoai tây chiên)."], zone: "myj_snacks", targets: ["cookies", "chips"] },
        opts: [
          ["这个是什么？", "What is this?", "Cái này là gì?", true, ["Point and ask 这个是什么: the most useful question in a shop.", "Chỉ tay và hỏi 这个是什么: câu hỏi hữu ích nhất khi đi mua sắm."]],
          ["请问，这是饼干吗？", "Excuse me, are these biscuits?", "Xin hỏi, đây là bánh quy à?"],
          ["这个是薯片吗？", "Is this chips?", "Cái này là khoai tây chiên à?"],
        ],
        wrong: [
          ["我在学校。", "I'm at school.", "Tôi ở trường."],
          ["我不认识你。", "I don't know you.", "Tôi không quen bạn."],
          ["明天见！", "See you tomorrow!", "Mai gặp!"],
        ],
        v: [
          { npc: ["晚上好！随便看看。", "Good evening! Feel free to look around.", "Chào buổi tối! Cứ xem tự nhiên."], ok: ["这个是饼干，那个是薯片。", "This is biscuits, that's chips.", "Cái này là bánh quy, cái kia là khoai tây chiên."] },
          { npc: ["你好，想买点什么？", "Hi, want to buy something?", "Chào bạn, muốn mua gì không?"], ok: ["这是薯片，很好吃。", "These are chips, they're tasty.", "Đây là khoai tây chiên, ngon lắm."] },
          { npc: ["零食都在这边。", "All the snacks are over here.", "Đồ ăn vặt đều ở bên này."], ok: ["这个是饼干，今天买一送一。", "These are biscuits, buy one get one free today.", "Đây là bánh quy, hôm nay mua một tặng một."] },
        ],
      },
      {
        id: "e2",
        title: ["选择零食", "Choose your snacks", "Chọn đồ ăn vặt"],
        bg: "myj_snacks",
        npc: CLERK,
        hot: H("chips", "cookies", "bread"),
        opts: [
          ["我要饼干。", "I want biscuits.", "Tôi muốn bánh quy.", true],
          ["我要两包薯片。", "I want two bags of chips.", "Tôi muốn hai gói khoai tây chiên.", false, ["包 is the measure word for bags and packs: 一包薯片, 两包饼干.", "包 là lượng từ cho túi, gói: 一包薯片, 两包饼干."]],
          ["饼干和薯片，我都要。", "Biscuits and chips, I'll take both.", "Bánh quy và khoai tây chiên, tôi lấy cả hai."],
        ],
        wrong: [
          ["他是我爸爸。", "He's my dad.", "Ông ấy là bố tôi."],
          ["我不吃饭。", "I'm not eating.", "Tôi không ăn cơm."],
          ["我想去北京。", "I want to go to Beijing.", "Tôi muốn đi Bắc Kinh."],
        ],
        v: [
          { npc: ["你要哪个？", "Which one do you want?", "Bạn muốn cái nào?"], ok: ["好的，给你。", "OK, here you go.", "Được, của bạn đây."] },
          { npc: ["要饼干还是薯片？", "Biscuits or chips?", "Bánh quy hay khoai tây chiên?"], ok: ["好，我帮你拿。", "OK, I'll get them for you.", "Được, để tôi lấy cho bạn."] },
          { npc: ["想好了吗？要什么？", "Decided? What would you like?", "Chọn xong chưa? Bạn muốn gì?"], ok: ["没问题。", "No problem.", "Không vấn đề gì."] },
        ],
      },
      {
        id: "e3",
        title: ["一起结账", "Pay for it all", "Thanh toán cùng lúc"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@cookies", "bag", "wechat_pay"),
        opts: [
          ["一共多少钱？", "How much is it altogether?", "Tổng cộng bao nhiêu tiền?", true, ["一共 = in total. Use it whenever you buy more than one thing.", "一共 = tổng cộng. Dùng khi mua từ hai món trở lên."]],
          ["不要了，谢谢。", "Nothing else, thanks.", "Không cần nữa, cảm ơn.", false, ["不要了 politely declines anything extra the clerk offers.", "不要了 từ chối lịch sự khi nhân viên mời mua thêm."]],
          ["就这些，一共多少钱？", "That's all. How much in total?", "Chỉ vậy thôi, tổng cộng bao nhiêu?"],
        ],
        wrong: [
          ["我要上课。", "I have class.", "Tôi phải lên lớp."],
          ["你几岁？", "How old are you?", "Bạn mấy tuổi?"],
          ["我很忙，再见。", "I'm busy, bye.", "Tôi bận lắm, tạm biệt."],
        ],
        v: [
          { npc: ["还要别的吗？", "Anything else?", "Còn lấy gì nữa không?"], ok: ["一共十一块五，扫码就行。", "Eleven fifty in total, just scan the code.", "Tổng cộng mười một tệ rưỡi, quét mã là được."] },
          { npc: ["还要买饮料吗？", "Want a drink too?", "Có mua thêm đồ uống không?"], ok: ["好的，一共十一块五。", "OK, eleven fifty altogether.", "Được, tổng cộng mười một tệ rưỡi."] },
          { npc: ["还需要什么吗？", "Need anything else?", "Còn cần gì nữa không?"], ok: ["好，一共十一块五，谢谢！", "OK, eleven fifty, thanks!", "Được, mười một tệ rưỡi, cảm ơn!"] },
        ],
      },
    ],
  },
];
