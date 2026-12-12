import type { ArcSrc } from "@/data/story/author";
import { MIXUE_NPCS as N, MX } from "../catalog";

/** HSK 2 · 学会点饮料 Ordering drinks on your own. Pinyin on, slow speech, guided choices. */
export const MX_HSK2: ArcSrc[] = [
  {
    id: "arc1",
    title: ["买一杯柠檬水", "Buying Lemonade", "Mua một ly nước chanh"],
    summary: ["A hot afternoon: pick a lemonade, say how cold you want it, and confirm the order.", "Một buổi chiều nóng: chọn nước chanh, nói muốn lạnh cỡ nào và xác nhận đơn."],
    events: [
      {
        id: "e1",
        title: ["今天喝什么", "What shall we drink today?", "Hôm nay uống gì"],
        bg: "mx_outside",
        npc: N.friend,
        hot: MX("mx_outside", "sign", "lightbox", "snow_king"),
        opts: [
          ["我想喝冰的。", "I want something cold.", "Tôi muốn uống đồ lạnh.", true, ["冰的 = something iced. 的 turns the adjective into 'the cold kind'.", "冰的 = đồ lạnh. 的 biến tính từ thành 'loại lạnh'."]],
          ["喝柠檬水吧。", "Let's have lemonade.", "Uống nước chanh đi."],
          ["我也很渴。", "I'm thirsty too.", "Tôi cũng khát."],
        ],
        wrong: [
          ["我想喝热汤。", "I want some hot soup.", "Tôi muốn uống canh nóng."],
          ["我明天去北京。", "I'm going to Beijing tomorrow.", "Mai tôi đi Bắc Kinh."],
          ["我不会开车。", "I can't drive.", "Tôi không biết lái xe."],
        ],
        v: [
          { npc: ["上次的冰淇淋好吃吧？今天太热了！你想喝什么？", "That ice cream last time was good, right? It's so hot today! What do you want to drink?", "Kem lần trước ngon nhỉ? Hôm nay nóng quá! Bạn muốn uống gì?"], ok: ["那我们去蜜雪冰城吧！", "Then let's go to Mixue!", "Vậy mình đi Mixue nhé!"] },
          {
            npc: ["好渴啊，我们买点喝的吧？", "So thirsty. Shall we get something to drink?", "Khát quá, mình mua gì uống nhé?"],
            ok: ["好，那家店的柠檬水很便宜。", "OK, that shop's lemonade is cheap.", "Ừ, nước chanh tiệm đó rẻ lắm."],
            say: [
              ["好啊，要冰的！", "Sure, something iced!", "Được, phải lạnh nhé!", "colloquial"],
              ["我想喝柠檬水。", "I'd like lemonade.", "Tôi muốn nước chanh.", "direct"],
              ["买吧，我也渴了。", "Let's, I'm thirsty too.", "Mua đi, tôi cũng khát rồi.", "colloquial"],
            ],
          },
          {
            npc: ["蜜雪冰城就在那儿，去不去？", "Mixue is right there. Going or not?", "Mixue ở ngay kia, đi không?"],
            ok: ["走！我请你。", "Let's go! My treat.", "Đi! Tôi mời."],
            say: [
              ["去！我要喝冰的。", "Yes! I want something cold.", "Đi! Tôi muốn uống đồ lạnh.", "direct"],
              ["去吧，喝杯柠檬水。", "Let's, a cup of lemonade.", "Đi thôi, uống ly nước chanh.", "colloquial"],
              ["好，外面太热了。", "OK, it's too hot out here.", "Ừ, ngoài này nóng quá.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["选择柠檬水", "Choose lemonade", "Chọn nước chanh"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "menu", "price", "cone"),
        prop: { type: "mixue_order", prompt: ["Open 冰鲜柠檬水 (fresh lemonade) on the menu and add it.", "Mở 冰鲜柠檬水 (nước chanh tươi) trên thực đơn và thêm vào đơn."], mixue: { step: "product", product: "lemonade" } },
        recall: [{ when: "mixue:cat:icecream", npc: ["欢迎！上次你买了甜筒，今天要喝点什么？", "Welcome! You had a cone last time. What will you drink today?", "Chào mừng! Lần trước bạn mua kem, hôm nay uống gì?"] }],
        opts: [
          ["我要一杯柠檬水。", "A lemonade, please.", "Cho tôi một ly nước chanh.", true, ["杯 is the measure word for drinks: 一杯柠檬水.", "杯 là lượng từ cho đồ uống: 一杯柠檬水."]],
          ["柠檬水多少钱？", "How much is the lemonade?", "Nước chanh bao nhiêu tiền?"],
          ["有果茶吗？", "Do you have fruit tea?", "Có trà trái cây không?"],
        ],
        wrong: [
          ["我要一碗面。", "A bowl of noodles, please.", "Cho tôi một bát mì."],
          ["我要一杯咖啡。", "A coffee, please.", "Cho tôi một ly cà phê."],
          ["我要两个包子。", "Two buns, please.", "Cho tôi hai cái bánh bao."],
        ],
        v: [
          { npc: ["你好，喝点什么？", "Hi, what would you like to drink?", "Chào bạn, uống gì?"], ok: ["好的，柠檬水四块钱。", "OK, lemonade is four kuai.", "Được, nước chanh bốn tệ."] },
          {
            npc: ["我们有柠檬水、果茶、奶茶。", "We have lemonade, fruit tea and milk tea.", "Bên mình có nước chanh, trà trái cây, trà sữa."],
            ok: ["柠檬水卖得最好！", "The lemonade sells best!", "Nước chanh bán chạy nhất!"],
            say: [
              ["柠檬水，一杯。", "Lemonade, one cup.", "Nước chanh, một ly.", "direct"],
              ["柠檬水贵不贵？", "Is the lemonade expensive?", "Nước chanh có đắt không?", "direct"],
              ["果茶好喝吗？", "Is the fruit tea good?", "Trà trái cây ngon không?", "direct"],
            ],
          },
          {
            npc: ["要冰淇淋还是饮料？", "Ice cream or a drink?", "Kem hay đồ uống?"],
            ok: ["好，一杯柠檬水。", "OK, one lemonade.", "Được, một ly nước chanh."],
            say: [
              ["饮料，要柠檬水。", "A drink, lemonade.", "Đồ uống, nước chanh.", "direct"],
              ["请问柠檬水几块？", "How many kuai is lemonade?", "Xin hỏi nước chanh mấy tệ?", "polite"],
              ["有没有果茶？", "Is there fruit tea?", "Có trà trái cây không?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["要冰的还是常温的", "Iced or room temperature?", "Lạnh hay nhiệt độ thường?"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "menu", "register", "promo@冰鲜柠檬水"),
        mem: { 0: { mixue: { icePreference: "冰的" } }, 1: { mixue: { icePreference: "常温" } }, 2: { mixue: { icePreference: "少冰" } } },
        replies: {
          0: ["好，冰的，很凉快。", "OK, iced, nice and cool.", "Được, lạnh, mát lắm."],
          1: ["好，常温的，不冰。", "OK, room temperature, no ice.", "Được, nhiệt độ thường, không lạnh."],
          2: ["没问题，少放一点冰。", "No problem, a bit less ice.", "Không vấn đề, cho ít đá thôi."],
        },
        opts: [
          ["要冰的。", "Iced, please.", "Lấy lạnh.", true, ["要 + 冰的 / 常温的: the quickest way to choose.", "要 + 冰的 / 常温的: cách chọn nhanh nhất."]],
          ["常温的，谢谢。", "Room temperature, thanks.", "Nhiệt độ thường, cảm ơn."],
          ["不要太冰。", "Not too cold.", "Đừng lạnh quá."],
        ],
        wrong: [
          ["要大碗的。", "A big bowl, please.", "Lấy bát to."],
          ["我要三张。", "I want three sheets.", "Tôi lấy ba tờ."],
          ["我不要钱。", "I don't want money.", "Tôi không cần tiền."],
        ],
        v: [
          { npc: ["要冰的还是常温的？", "Iced or room temperature?", "Lạnh hay nhiệt độ thường?"], ok: ["好的。", "OK.", "Được."] },
          {
            npc: ["柠檬水要冰的吗？", "Do you want the lemonade iced?", "Nước chanh lấy lạnh không?"],
            ok: ["好的，记下了。", "OK, noted.", "Được, ghi rồi."],
            say: [
              ["要，冰的好喝。", "Yes, iced tastes better.", "Có, lạnh mới ngon.", "direct"],
              ["不要冰，常温。", "No ice, room temperature.", "Không đá, nhiệt độ thường.", "direct"],
              ["冰少一点，好吗？", "A bit less ice, OK?", "Ít đá thôi, được không?", "polite"],
            ],
          },
          {
            npc: ["今天很热，要不要冰？", "It's hot today. Ice or not?", "Hôm nay nóng, có lấy đá không?"],
            ok: ["行，马上做。", "Sure, making it now.", "Được, làm ngay."],
            say: [
              ["要冰，谢谢！", "Ice, thanks!", "Có đá, cảm ơn!", "polite"],
              ["不要冰，常温就好。", "No ice, room temp is fine.", "Không đá, thường là được.", "direct"],
              ["少放点冰吧。", "Just a little ice.", "Cho ít đá thôi.", "colloquial"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["确认饮料", "Confirm the drink", "Xác nhận đồ uống"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "register", "receipt", "qr"),
        opts: [
          ["对，就这些。", "Yes, that's all.", "Đúng, chỉ vậy thôi.", true, ["就这些 = that's everything: it tells the staff to ring it up.", "就这些 = chỉ vậy thôi: báo nhân viên tính tiền."]],
          ["对，一杯就好。", "Yes, just one cup.", "Đúng, một ly thôi."],
          ["还要一杯，两杯。", "One more, two cups.", "Thêm một ly nữa, hai ly."],
        ],
        wrong: [
          ["不对，我是医生。", "No, I'm a doctor.", "Không, tôi là bác sĩ."],
          ["我们去看电影吧。", "Let's go see a film.", "Mình đi xem phim đi."],
          ["我没有手机。", "I don't have a phone.", "Tôi không có điện thoại."],
        ],
        v: [
          { npc: ["一杯冰鲜柠檬水，对吗？还要别的吗？", "One fresh lemonade, right? Anything else?", "Một ly nước chanh tươi, đúng không? Còn gì nữa không?"], ok: ["好，一共四块。", "OK, four kuai in total.", "Được, tổng cộng bốn tệ."] },
          {
            npc: ["就一杯吗？", "Just one cup?", "Chỉ một ly thôi à?"],
            ok: ["好的，我帮你下单。", "OK, I'll put the order in.", "Được, tôi lên đơn cho bạn."],
            say: [
              ["对，一杯。", "Yes, one.", "Đúng, một ly.", "direct"],
              ["是的，不要别的了。", "Yes, nothing else.", "Vâng, không cần gì nữa.", "polite"],
              ["不，要两杯。", "No, two cups.", "Không, lấy hai ly.", "direct"],
            ],
          },
          {
            npc: ["柠檬水，好了吗？", "Lemonade, all set?", "Nước chanh, xong chưa?"],
            ok: ["好，请扫码。", "OK, please scan.", "Được, mời quét mã."],
            say: [
              ["好了，就要这个。", "Yes, just this.", "Xong rồi, lấy cái này thôi.", "direct"],
              ["好了，谢谢你。", "All set, thank you.", "Xong rồi, cảm ơn bạn.", "polite"],
              ["再来一杯吧。", "One more, please.", "Thêm một ly nữa đi.", "colloquial"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["买饮料和冰淇淋", "Buying a Drink and Ice Cream", "Mua đồ uống và kem"],
    summary: ["Your friend wants a cone too: add it, ask the total, pay at the counter and wait for your number.", "Bạn của bạn cũng muốn ăn kem: thêm vào đơn, hỏi tổng tiền, trả tiền ở quầy và chờ số."],
    events: [
      {
        id: "e1",
        title: ["再买一个冰淇淋", "Add an ice cream", "Mua thêm một cây kem"],
        bg: "mx_counter",
        npc: N.friend,
        hot: MX("mx_counter", "cone", "menu", "promo"),
        opts: [
          ["好，再要一个甜筒。", "OK, one more cone.", "Được, thêm một cây kem.", true, ["再 + 要 = order one more. 还要 works too.", "再 + 要 = gọi thêm. Dùng 还要 cũng được."]],
          ["我也要一个！", "I want one too!", "Tôi cũng muốn một cây!"],
          ["还要一个冰淇淋。", "One more ice cream.", "Thêm một cây kem nữa."],
        ],
        wrong: [
          ["我不想见你。", "I don't want to see you.", "Tôi không muốn gặp bạn."],
          ["这是我的书。", "This is my book.", "Đây là sách của tôi."],
          ["我们坐火车吧。", "Let's take the train.", "Mình đi tàu nhé."],
        ],
        v: [
          { npc: ["我也想吃冰淇淋！再买一个吧？", "I want ice cream too! Shall we get one more?", "Tôi cũng muốn ăn kem! Mua thêm một cây nhé?"], ok: ["太好了，谢谢你！", "Great, thank you!", "Tuyệt, cảm ơn bạn!"] },
          {
            npc: ["甜筒看起来好好吃！", "The cones look so good!", "Kem ốc quế trông ngon quá!"],
            ok: ["哈哈，那我们一人一个。", "Haha, one each then.", "Haha, vậy mỗi người một cây."],
            say: [
              ["那再买一个甜筒。", "Then let's get another cone.", "Vậy mua thêm một cây kem.", "direct"],
              ["我也想吃一个！", "I want one too!", "Tôi cũng muốn ăn một cây!", "warm"],
              ["好，还要一个。", "OK, one more.", "Được, thêm một cái.", "direct"],
            ],
          },
          {
            npc: ["我不喝柠檬水，我想吃甜筒。", "I'm not having lemonade, I want a cone.", "Tôi không uống nước chanh, tôi muốn ăn kem."],
            ok: ["好，我去说。", "OK, I'll tell them.", "Được, để tôi nói."],
            say: [
              ["没问题，加一个甜筒。", "No problem, add a cone.", "Không vấn đề, thêm một cây kem.", "direct"],
              ["好啊，我帮你买！", "Sure, I'll get it for you!", "Được, để tôi mua cho!", "warm"],
              ["那再来一个吧。", "Then one more.", "Vậy thêm một cái nữa.", "colloquial"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["一共多少钱", "How much altogether?", "Tổng cộng bao nhiêu"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "price", "register", "receipt"),
        prop: { type: "mixue_order", prompt: ["Put one lemonade and one cone in the order and look at the total.", "Cho một nước chanh và một kem vào đơn rồi xem tổng tiền."], mixue: { step: "cart", items: 2, product: "cone" } },
        opts: [
          ["一共多少钱？", "How much altogether?", "Tổng cộng bao nhiêu tiền?", true, ["一共 = in total. Use it when you buy more than one thing.", "一共 = tổng cộng. Dùng khi mua từ hai món trở lên."]],
          ["六块钱吗？很便宜！", "Six kuai? That's cheap!", "Sáu tệ à? Rẻ quá!"],
          ["两个一共几块？", "How many kuai for the two?", "Hai món tổng mấy tệ?"],
        ],
        wrong: [
          ["我要上课了。", "I have class now.", "Tôi phải lên lớp."],
          ["你住在哪儿？", "Where do you live?", "Bạn sống ở đâu?"],
          ["我今天很忙。", "I'm busy today.", "Hôm nay tôi rất bận."],
        ],
        v: [
          { npc: ["一杯柠檬水，一个甜筒。", "One lemonade, one cone.", "Một ly nước chanh, một cây kem."], ok: ["一共六块钱。", "Six kuai in total.", "Tổng cộng sáu tệ."] },
          {
            npc: ["好了，两样东西。", "OK, two things.", "Được rồi, hai món."],
            ok: ["六块，不贵吧？", "Six kuai, not expensive, right?", "Sáu tệ, không đắt nhỉ?"],
            say: [
              ["一共几块钱？", "How many kuai in all?", "Tổng cộng mấy tệ?", "direct"],
              ["哇，这么便宜！", "Wow, so cheap!", "Oa, rẻ thế!", "warm"],
              ["请问两个多少钱？", "How much for both, please?", "Xin hỏi hai món bao nhiêu?", "polite"],
            ],
          },
          {
            npc: ["还要别的吗？", "Anything else?", "Còn gì nữa không?"],
            ok: ["不要了的话，一共六块。", "If that's all, six kuai.", "Nếu không lấy thêm thì tổng sáu tệ."],
            say: [
              ["不要了，一共多少？", "No, how much in total?", "Không cần nữa, tổng bao nhiêu?", "direct"],
              ["就这些，贵吗？", "That's all. Is it expensive?", "Chỉ vậy, có đắt không?", "direct"],
              ["不用了，几块钱？", "No thanks, how many kuai?", "Thôi, mấy tệ?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["付款", "Pay", "Thanh toán"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "qr", "register", "receipt"),
        prop: { type: "mixue_order", prompt: ["Pay at the counter: choose 扫码付款 (scan) or 现金 (cash). It's a simulation.", "Trả tiền ở quầy: chọn 扫码付款 (quét mã) hoặc 现金 (tiền mặt). Đây là mô phỏng."], mixue: { step: "paid", items: 2, product: "cone" } },
        opts: [
          ["我扫码付款。", "I'll pay by scanning.", "Tôi quét mã thanh toán.", true, ["扫码 (scan the code) is how most people pay in China.", "扫码 (quét mã) là cách hầu hết mọi người trả tiền ở Trung Quốc."]],
          ["可以用现金吗？", "Can I pay cash?", "Trả tiền mặt được không?"],
          ["我付现金，给你十块。", "Cash. Here's ten kuai.", "Tôi trả tiền mặt, gửi bạn mười tệ."],
        ],
        wrong: [
          ["我不付钱。", "I'm not paying.", "Tôi không trả tiền."],
          ["我想睡觉。", "I want to sleep.", "Tôi muốn ngủ."],
          ["你的钱给我。", "Give me your money.", "Đưa tiền của bạn cho tôi."],
        ],
        v: [
          { npc: ["一共六块，怎么付？", "Six kuai. How will you pay?", "Tổng sáu tệ, trả thế nào?"], ok: ["好的，付好了，谢谢！", "OK, paid, thanks!", "Được, trả xong rồi, cảm ơn!"] },
          {
            npc: ["扫码还是现金？", "Scan or cash?", "Quét mã hay tiền mặt?"],
            ok: ["收到了，谢谢。", "Received, thanks.", "Nhận được rồi, cảm ơn."],
            say: [
              ["扫码，扫这里吗？", "Scan. Here?", "Quét mã, quét ở đây à?", "direct"],
              ["现金可以吗？", "Is cash OK?", "Tiền mặt được không?", "polite"],
              ["现金，十块给你。", "Cash, here's ten.", "Tiền mặt, mười tệ đây.", "direct"],
            ],
          },
          {
            npc: ["请付款，六块。", "Please pay, six kuai.", "Mời thanh toán, sáu tệ."],
            ok: ["好了，找你四块。", "Done, here's four back.", "Xong, thối bạn bốn tệ."],
            say: [
              ["好，我扫一下。", "OK, I'll scan.", "Được, tôi quét nhé.", "direct"],
              ["我能付现金吗？", "Can I pay cash?", "Tôi trả tiền mặt được không?", "polite"],
              ["给你十块钱。", "Here's ten kuai.", "Gửi bạn mười tệ.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["等待取餐", "Wait for your order", "Chờ lấy đồ"],
        bg: "mx_pickup",
        npc: N.staff,
        hot: MX("mx_pickup", "screen", "lemonade", "cone"),
        remember: { mixue: { ordered: ["lemonade", "cone"], preferredDrinkCategory: "lemonade" } },
        opts: [
          ["好的，我等一下。", "OK, I'll wait a moment.", "Được, tôi chờ một chút.", true, ["等一下 = wait a moment: polite and natural.", "等一下 = chờ một chút: lịch sự và tự nhiên."]],
          ["好了吗？", "Is it ready?", "Xong chưa?"],
          ["谢谢，我拿好了。", "Thanks, I've got it.", "Cảm ơn, tôi cầm rồi."],
        ],
        wrong: [
          ["我不要了，再见。", "I don't want it anymore, bye.", "Tôi không lấy nữa, tạm biệt."],
          ["这是我的号码？我不知道。", "Is this my number? I don't know.", "Đây là số của tôi? Tôi không biết."],
          ["我要回学校睡觉。", "I'm going back to school to sleep.", "Tôi về trường ngủ."],
        ],
        v: [
          { npc: ["请等一下，马上好。", "Please wait a moment, almost ready.", "Chờ một chút, sắp xong."], ok: ["八十六号好了，拿好！", "Number 86 is ready, here you go!", "Số tám mươi sáu xong rồi, cầm nhé!"] },
          {
            npc: ["八十六号，你的饮料好了！", "Number 86, your drink is ready!", "Số tám mươi sáu, đồ uống xong rồi!"],
            ok: ["慢走！", "Take care!", "Đi cẩn thận!"],
            say: [
              ["谢谢，我拿了。", "Thanks, I've got it.", "Cảm ơn, tôi lấy rồi.", "polite"],
              ["是我的，谢谢！", "That's mine, thanks!", "Của tôi, cảm ơn!", "polite"],
              ["好的，拿好了。", "OK, got it.", "Được, cầm rồi.", "direct"],
            ],
          },
          {
            npc: ["做好了叫你，等两分钟。", "I'll call you when it's done, two minutes.", "Xong tôi gọi, chờ hai phút."],
            ok: ["好了！柠檬水和甜筒，拿好。", "Ready! Lemonade and a cone, here.", "Xong rồi! Nước chanh và kem, cầm nhé."],
            say: [
              ["好，我在这儿等。", "OK, I'll wait here.", "Được, tôi chờ ở đây.", "direct"],
              ["没关系，不着急。", "No problem, no rush.", "Không sao, không vội.", "warm"],
              ["好，谢谢你。", "OK, thank you.", "Vâng, cảm ơn bạn.", "polite"],
            ],
          },
        ],
      },
    ],
  },
];
