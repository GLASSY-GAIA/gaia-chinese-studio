import type { ArcSrc } from "@/data/story/author";
import { CLERK, H } from "../zones";

/** HSK 2 · 自己买东西 Shopping independently: classifiers, flavours, simple comparisons. */
export const MYJ_HSK2: ArcSrc[] = [
  {
    id: "arc1",
    title: ["买饮料和方便面", "Buying Drinks and Instant Noodles", "Mua đồ uống và mì gói"],
    summary: ["A quick lunch: pick a cold drink, compare two bottled teas, choose noodles and ask for hot water.", "Bữa trưa nhanh: chọn đồ uống lạnh, so sánh hai loại trà chai, chọn mì và hỏi xin nước nóng."],
    events: [
      {
        id: "e1",
        title: ["选一瓶饮料", "Pick a drink", "Chọn một chai đồ uống"],
        bg: "myj_drinks",
        npc: CLERK,
        hot: H("green_tea", "ice_tea", "cola"),
        prop: { type: "store_explore", prompt: ["Open the drink refrigerator and look at what's cold today.", "Mở tủ đồ uống và xem hôm nay có gì lạnh."], zone: "myj_drinks" },
        opts: [
          ["有什么饮料？", "What drinks do you have?", "Có những đồ uống gì?", true],
          ["请问，有冰的饮料吗？", "Excuse me, do you have cold drinks?", "Xin hỏi, có đồ uống lạnh không?", false, ["冰的 = iced/cold ones. In Guangdong summers almost everyone asks for 冰的.", "冰的 = loại lạnh. Mùa hè Quảng Đông hầu như ai cũng hỏi 冰的."]],
          ["你们这儿有什么冷的喝的？", "What cold drinks have you got here?", "Ở đây có gì uống lạnh không?"],
        ],
        wrong: [
          ["我想去医院。", "I want to go to the hospital.", "Tôi muốn đi bệnh viện."],
          ["这件衣服很漂亮。", "This piece of clothing is pretty.", "Bộ quần áo này đẹp quá."],
          ["我是坐出租车来的。", "I came by taxi.", "Tôi đến bằng taxi."],
        ],
        v: [
          { npc: ["中午好！想喝点什么？", "Good afternoon! What would you like to drink?", "Chào buổi trưa! Muốn uống gì?"], ok: ["冷柜里有可乐、绿茶、果汁，都是冰的。", "The fridge has cola, green tea and juice, all cold.", "Trong tủ có cô-ca, trà xanh, nước ép, đều lạnh cả."] },
          { npc: ["今天太热了，要不要买瓶喝的？", "It's so hot today. Want to get something to drink?", "Hôm nay nóng quá, có mua chai gì uống không?"], ok: ["饮料都在冷柜里，可乐、茶、果汁都有。", "Drinks are all in the fridge: cola, tea, juice.", "Đồ uống đều ở trong tủ lạnh, cô-ca, trà, nước ép đều có."] },
          { npc: ["你好，找饮料吗？", "Hi, looking for a drink?", "Chào bạn, tìm đồ uống à?"], ok: ["左边是茶，右边是可乐和果汁。", "Tea on the left, cola and juice on the right.", "Bên trái là trà, bên phải là cô-ca và nước ép."] },
        ],
      },
      {
        id: "e2",
        title: ["选择口味", "Choose a flavour", "Chọn vị"],
        bg: "myj_drinks",
        npc: CLERK,
        hot: H("green_tea", "ice_tea", "lemon_tea"),
        opts: [
          ["哪个比较好喝？", "Which one tastes better?", "Cái nào ngon hơn?", true, ["比较 softens a comparison: 'which is (relatively) better?'.", "比较 làm câu so sánh mềm hơn: 'cái nào (tương đối) ngon hơn?'."]],
          ["这个甜不甜？", "Is this one sweet?", "Cái này có ngọt không?", false, ["Adjective + 不 + adjective makes a yes/no question: 甜不甜, 辣不辣.", "Tính từ + 不 + tính từ tạo câu hỏi có/không: 甜不甜, 辣不辣."]],
          ["绿茶和冰红茶，哪个不太甜？", "Green tea or iced tea: which isn't too sweet?", "Trà xanh và hồng trà đá, cái nào ít ngọt?"],
        ],
        wrong: [
          ["我已经吃饭了。", "I've already eaten.", "Tôi ăn cơm rồi."],
          ["我住在三楼。", "I live on the third floor.", "Tôi ở tầng ba."],
          ["他是我同学。", "He's my classmate.", "Cậu ấy là bạn cùng lớp tôi."],
        ],
        v: [
          { npc: ["这两种茶卖得都很好。", "Both of these teas sell really well.", "Hai loại trà này đều bán chạy."], ok: ["冰红茶比较甜，绿茶不太甜。", "Iced tea is sweeter, green tea isn't very sweet.", "Hồng trà đá ngọt hơn, trà xanh không ngọt lắm."] },
          { npc: ["你喜欢甜的还是不甜的？", "Do you like it sweet or not sweet?", "Bạn thích ngọt hay không ngọt?"], ok: ["那你试试绿茶，不太甜。", "Then try the green tea, it's not too sweet.", "Vậy bạn thử trà xanh đi, không ngọt lắm."] },
          { npc: ["绿茶和冰红茶都是三块五。", "Green tea and iced tea are both three fifty.", "Trà xanh và hồng trà đá đều ba tệ rưỡi."], ok: ["冰红茶甜一点，很多学生喜欢。", "Iced tea is a bit sweeter, lots of students like it.", "Hồng trà đá ngọt hơn một chút, nhiều học sinh thích."] },
        ],
      },
      {
        id: "e3",
        title: ["买方便面", "Buy instant noodles", "Mua mì gói"],
        bg: "myj_instant",
        npc: CLERK,
        hot: H("noodles", "noodles_spicy", "sausage"),
        prop: { type: "store_explore", prompt: ["Find the instant noodles. Which one is spicy (辣)?", "Tìm mì ăn liền. Loại nào cay (辣)?"], zone: "myj_instant", targets: ["noodles", "noodles_spicy"] },
        opts: [
          ["有辣的吗？", "Do you have a spicy one?", "Có loại cay không?", true, ["有…吗 asks if they have something; 辣的 = a spicy one.", "有…吗 hỏi có thứ gì không; 辣的 = loại cay."]],
          ["我要一桶这个，不要辣的。", "I'll take a cup of this one, not the spicy one.", "Tôi lấy một hộp này, không lấy loại cay.", false, ["桶 (tub/cup) is the measure word for cup noodles; 瓶 is for bottles.", "桶 (hộp/thùng) là lượng từ cho mì ly; 瓶 dùng cho chai."]],
          ["我要一瓶这个，再要一桶方便面。", "One bottle of this, plus a cup of instant noodles.", "Cho tôi một chai này, thêm một hộp mì."],
        ],
        wrong: [
          ["我想睡觉。", "I want to sleep.", "Tôi muốn đi ngủ."],
          ["我不会开车。", "I can't drive.", "Tôi không biết lái xe."],
          ["这是我的房间。", "This is my room.", "Đây là phòng tôi."],
        ],
        v: [
          { npc: ["方便面在这边，有很多口味。", "Instant noodles are over here, lots of flavours.", "Mì ăn liền ở bên này, có nhiều vị."], ok: ["香辣牛肉面是辣的，红烧的不辣。", "The spicy beef one is spicy, the braised one isn't.", "Mì bò cay thì cay, mì bò hầm thì không."] },
          { npc: ["要买方便面吗？", "Buying instant noodles?", "Mua mì ăn liền à?"], ok: ["红色的是香辣的，这个红烧牛肉面不辣。", "The red one is spicy; this braised-beef one isn't.", "Gói màu đỏ là vị cay, mì bò hầm này không cay."] },
          { npc: ["这两种卖得最好。", "These two sell the best.", "Hai loại này bán chạy nhất."], ok: ["这个辣，那个不辣，你看看。", "This one's spicy, that one isn't. Have a look.", "Cái này cay, cái kia không cay, bạn xem đi."] },
        ],
      },
      {
        id: "e4",
        title: ["借用热水", "Use the hot water", "Xin nước nóng"],
        bg: "myj_instant",
        npc: CLERK,
        hot: H("hotwater", "microwave", "noodles"),
        services: { hot_water: "available" },
        opts: [
          ["可以加热水吗？", "Can I add hot water?", "Tôi có thể chế nước nóng không?", true, ["可以…吗 asks for permission: 'may I…?'.", "可以…吗 dùng để xin phép: 'tôi có thể… không?'."]],
          ["请问，在哪里吃？", "Excuse me, where can I eat?", "Xin hỏi, ăn ở đâu được?"],
          ["热水在哪儿？我想泡面。", "Where's the hot water? I want to make my noodles.", "Nước nóng ở đâu? Tôi muốn pha mì."],
        ],
        wrong: [
          ["我要买火车票。", "I want to buy a train ticket.", "Tôi muốn mua vé tàu."],
          ["我喜欢下雨。", "I like rain.", "Tôi thích trời mưa."],
          ["你家在哪儿？", "Where's your home?", "Nhà bạn ở đâu?"],
        ],
        v: [
          { npc: ["面要现在吃吗？", "Are you eating the noodles now?", "Bạn ăn mì bây giờ à?"], ok: ["热水机在那边，可以自己加。门口有桌子。", "The hot-water machine is over there, help yourself. There's a table by the door.", "Máy nước nóng ở đằng kia, tự chế nhé. Cạnh cửa có bàn."] },
          { npc: ["要用热水吗？", "Need hot water?", "Cần nước nóng à?"], ok: ["可以，那边有热水，小心烫！", "Sure, there's hot water over there. Careful, it's hot!", "Được, đằng kia có nước nóng, cẩn thận bỏng!"] },
          { npc: ["你要在店里吃吗？", "Are you eating in the store?", "Bạn ăn trong cửa hàng à?"], ok: ["可以，窗边有小桌子，热水在微波炉旁边。", "Sure, there's a little table by the window; hot water's next to the microwave.", "Được, cạnh cửa sổ có bàn nhỏ, nước nóng ở cạnh lò vi sóng."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["今天有什么优惠？", "Today's Promotions", "Hôm nay có khuyến mãi gì?"],
    summary: ["Spot the promo signs, find out what 买一送一 means, compare prices and check the discount before paying.", "Thấy biển khuyến mãi, tìm hiểu 买一送一 là gì, so sánh giá và kiểm tra giảm giá trước khi trả tiền."],
    events: [
      {
        id: "e1",
        title: ["看到优惠牌", "Spot the promo sign", "Thấy biển khuyến mãi"],
        bg: "myj_promo",
        npc: CLERK,
        hot: H("promo_poster", "coupon_qr", "promo_tea"),
        prop: { type: "store_explore", prompt: ["Start at the A-frame by the door, then check the promotion display inside.", "Bắt đầu từ biển chữ A ở cửa, rồi xem khu khuyến mãi bên trong."], zone: "myj_storefront", targets: ["promo_poster", "aframe"] },
        opts: [
          ["今天有什么优惠？", "What deals are on today?", "Hôm nay có khuyến mãi gì?", true, ["优惠 covers any deal: discounts, freebies, coupons.", "优惠 dùng cho mọi ưu đãi: giảm giá, tặng kèm, phiếu giảm giá."]],
          ["请问，这个活动是什么？", "Excuse me, what's this promotion?", "Xin hỏi, chương trình này là gì?"],
          ["今天有打折吗？", "Are there discounts today?", "Hôm nay có giảm giá không?"],
        ],
        wrong: [
          ["我想换钱。", "I want to change money.", "Tôi muốn đổi tiền."],
          ["这是我的护照。", "This is my passport.", "Đây là hộ chiếu của tôi."],
          ["我要去机场。", "I'm going to the airport.", "Tôi muốn ra sân bay."],
        ],
        v: [
          { npc: ["门口的牌子你看到了吗？今天有活动。", "Did you see the sign at the door? There's a promotion today.", "Bạn thấy biển ở cửa chưa? Hôm nay có chương trình."], ok: ["冰红茶买一送一，果汁第二件半价。", "Iced tea is buy one get one free; juice is half price for the second one.", "Hồng trà đá mua một tặng một, nước ép chai thứ hai nửa giá."] },
          { npc: ["你好，今天店里有活动哦。", "Hi, the store has a promotion on today.", "Chào bạn, hôm nay cửa hàng có khuyến mãi đấy."], ok: ["饮料有优惠，满三十还减五块。", "Drinks are on offer, and spend thirty, get five off.", "Đồ uống có ưu đãi, mua đủ ba mươi tệ còn giảm năm tệ."] },
          { npc: ["要不要看看我们的优惠？", "Want to see our deals?", "Có muốn xem ưu đãi của chúng tôi không?"], ok: ["这边都是今天的特价商品。", "Everything here is today's special price.", "Bên này đều là hàng giá đặc biệt hôm nay."] },
        ],
      },
      {
        id: "e2",
        title: ["买一送一", "Buy one, get one free", "Mua một tặng một"],
        bg: "myj_promo",
        npc: CLERK,
        hot: H("promo_tea", "promo_juice", "promo_poster"),
        opts: [
          ["买一送一是什么意思？", "What does 买一送一 mean?", "买一送一 nghĩa là gì?", true, ["…是什么意思? (what does … mean?) works for any sign you can't read.", "…是什么意思? (… nghĩa là gì?) dùng được với mọi biển bạn chưa hiểu."]],
          ["这个也是买一送一吗？", "Is this one buy-one-get-one too?", "Cái này cũng mua một tặng một à?"],
          ["买一瓶，送一瓶，对吗？", "Buy one bottle, get one free, right?", "Mua một chai, tặng một chai, đúng không?"],
        ],
        wrong: [
          ["我要两张电影票。", "I want two movie tickets.", "Tôi muốn hai vé xem phim."],
          ["我妈妈是医生。", "My mum is a doctor.", "Mẹ tôi là bác sĩ."],
          ["这里可以停车吗？", "Can I park here?", "Ở đây đỗ xe được không?"],
        ],
        v: [
          { npc: ["冰红茶今天买一送一。", "Iced tea is buy one get one free today.", "Hôm nay hồng trà đá mua một tặng một."], ok: ["对，买一瓶，再送你一瓶，一样的。", "Yes, buy one bottle and you get another one the same.", "Đúng, mua một chai, tặng thêm một chai giống vậy."] },
          { npc: ["这个活动很便宜的。", "This deal is really cheap.", "Chương trình này rẻ lắm."], ok: ["就是你买一瓶，我们送你一瓶。", "It means you buy one bottle, we give you one.", "Tức là bạn mua một chai, chúng tôi tặng bạn một chai."] },
          { npc: ["这个茶有买一送一。", "This tea is buy one get one.", "Loại trà này có mua một tặng một."], ok: ["是的，拿两瓶，只付一瓶的钱。", "Yes, take two, pay for one.", "Đúng vậy, lấy hai chai, chỉ trả tiền một chai."] },
        ],
      },
      {
        id: "e3",
        title: ["比较价格", "Compare prices", "So sánh giá"],
        bg: "myj_drinks",
        npc: CLERK,
        hot: H("water", "big_water", "juice"),
        opts: [
          ["这个多少钱？", "How much is this?", "Cái này bao nhiêu tiền?", true],
          ["哪个便宜一点？", "Which one is a bit cheaper?", "Cái nào rẻ hơn một chút?", false, ["Adjective + 一点 = 'a bit more …': 便宜一点, 大一点.", "Tính từ + 一点 = '… hơn một chút': 便宜一点, 大一点."]],
          ["大瓶的多少钱？小瓶的呢？", "How much is the big bottle? And the small one?", "Chai lớn bao nhiêu? Còn chai nhỏ?"],
        ],
        wrong: [
          ["我想学游泳。", "I want to learn to swim.", "Tôi muốn học bơi."],
          ["我不喜欢猫。", "I don't like cats.", "Tôi không thích mèo."],
          ["她是我姐姐。", "She's my older sister.", "Cô ấy là chị tôi."],
        ],
        v: [
          { npc: ["这两种水你要哪个？", "Which of these two waters do you want?", "Hai loại nước này bạn lấy loại nào?"], ok: ["小瓶两块，大瓶四块，大瓶的多很多。", "Small is two, big is four, and the big one holds much more.", "Chai nhỏ hai tệ, chai lớn bốn tệ, chai lớn nhiều hơn hẳn."] },
          { npc: ["大瓶和小瓶都有。", "We have big and small bottles.", "Có cả chai lớn và chai nhỏ."], ok: ["小的两块，大的四块，大的更便宜。", "Small's two, big's four; the big one is better value.", "Chai nhỏ hai tệ, chai lớn bốn tệ, chai lớn lợi hơn."] },
          { npc: ["要大的还是小的？", "Big or small?", "Lấy chai lớn hay nhỏ?"], ok: ["小瓶两块，大瓶四块。", "Small bottle two, big bottle four.", "Chai nhỏ hai tệ, chai lớn bốn tệ."] },
        ],
      },
      {
        id: "e4",
        title: ["付款前确认", "Check before paying", "Kiểm tra trước khi trả tiền"],
        bg: "myj_cashier",
        npc: CLERK,
        hot: H("goods@promo_tea", "pos", "wechat_pay"),
        opts: [
          ["这个有打折吗？", "Is this one discounted?", "Cái này có giảm giá không?", true, ["打折 = discount. 打八折 means you pay 80%.", "打折 = giảm giá. 打八折 nghĩa là trả 80%."]],
          ["一共多少钱？", "How much altogether?", "Tổng cộng bao nhiêu tiền?"],
          ["买一送一已经算了吗？", "Has the buy-one-get-one been counted?", "Đã tính mua một tặng một chưa?"],
        ],
        wrong: [
          ["我要寄信。", "I want to send a letter.", "Tôi muốn gửi thư."],
          ["我的猫很可爱。", "My cat is cute.", "Con mèo của tôi dễ thương lắm."],
          ["我明天去上海。", "I'm going to Shanghai tomorrow.", "Ngày mai tôi đi Thượng Hải."],
        ],
        v: [
          { npc: ["两瓶冰红茶，一瓶果汁，对吗？", "Two iced teas and one juice, right?", "Hai chai hồng trà đá, một chai nước ép, đúng không?"], ok: ["冰红茶买一送一，一共八块五。", "Iced tea is buy one get one, so eight fifty in total.", "Hồng trà đá mua một tặng một, tổng cộng tám tệ rưỡi."] },
          { npc: ["我帮你扫一下。", "Let me scan these for you.", "Để tôi quét cho bạn."], ok: ["打过折了，一共八块五。", "The discount's applied, eight fifty altogether.", "Đã giảm giá rồi, tổng cộng tám tệ rưỡi."] },
          { npc: ["就这些吗？", "Is that everything?", "Chỉ vậy thôi à?"], ok: ["优惠已经算好了，八块五。", "The deal's already counted: eight fifty.", "Ưu đãi đã tính rồi, tám tệ rưỡi."] },
        ],
      },
    ],
  },
];
