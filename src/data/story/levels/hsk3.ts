import type { ArcSrc } from "../author";

/** HSK 3 · Independent ordering. */
export const HSK3: ArcSrc[] = [
  {
    id: "arc1",
    title: ["锅底和分量", "Customizing Broth & Portions", "Tuỳ chỉnh nước lẩu và khẩu phần"],
    summary: ["Order half portions to try more dishes, ask for mild spice and say no cilantro.", "Gọi nửa phần để thử nhiều món, xin cay nhẹ và nói không lấy ngò."],
    events: [
      {
        id: "e1",
        title: ["点半份", "Half portions", "Gọi nửa phần"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["tablet:点餐平板", "plate_l:猪梅花肉", "plate_r:精品肥牛"],
        prop: { type: "ordering_tablet", prompt: ["Order 2–3 dishes. Switch some to 半份 (half) to try more!", "Gọi 2–3 món. Chuyển vài món sang 半份 (nửa phần) để thử nhiều hơn!"], n: 2, cat: "meats" },
        opts: [
          ["我们人少，{dish}，这样可以多尝几样。", "There aren't many of us: {dish}, so we can try more things.", "Chúng tôi ít người: {dish}, như vậy thử được nhiều món hơn.", true],
          ["这些菜都可以点半份吗？", "Can all of these dishes be ordered as half portions?", "Mấy món này đều gọi nửa phần được không?"],
          ["给我们来{dish}吧。", "Let's get {dish}.", "Cho chúng tôi {dish} nhé."],
        ],
        v: [
          { npc: ["两个人的话，很多菜可以点半份，您要试试吗？", "For two people, lots of dishes come in half portions. Want to try?", "Hai người thì nhiều món gọi được nửa phần, anh/chị muốn thử không?"], ok: ["聪明！半份价格也便宜一半左右。", "Smart! Half portions cost about half as much too.", "Thông minh! Nửa phần giá cũng rẻ khoảng một nửa."] },
          { npc: ["您想多尝几样的话，半份最合适。", "If you want to try a few things, half portions are best.", "Nếu muốn nếm nhiều món thì nửa phần là hợp nhất."], ok: ["好的，都给您改成半份了。", "Done, I've switched them to half portions for you.", "Vâng, tôi đã đổi hết sang nửa phần cho anh/chị."] },
          { npc: ["肉类都有整份和半份，您看着选。", "All the meats come as full or half portions. Choose as you like.", "Các món thịt đều có phần đầy đủ và nửa phần, anh/chị cứ chọn."], ok: ["没问题，这样点刚刚好。", "No problem, that's just the right amount.", "Không vấn đề, gọi vậy là vừa đẹp."] },
        ],
      },
      {
        id: "e2",
        title: ["微辣，不要香菜", "Mild, no cilantro", "Cay nhẹ, không ngò"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:清油麻辣锅", "plate_r:香菜", "drink:酸梅汤"],
        opts: [
          ["麻辣锅要微辣的，还有，我不要香菜，谢谢。", "Mild for the spicy broth please, and no cilantro for me, thanks.", "Lẩu cay cho cay nhẹ thôi, với lại tôi không ăn ngò, cảm ơn.", true, ["微辣 (mild) < 中辣 (medium) < 特辣 (extra hot). Even 微辣 is spicy for many visitors!", "微辣 (cay nhẹ) < 中辣 (vừa) < 特辣 (rất cay). Với nhiều khách, 微辣 cũng đã cay rồi!"]],
          ["我不太能吃辣，可以少放一点辣椒吗？", "I can't handle much spice. Could you use a little less chili?", "Tôi không ăn cay giỏi lắm, bỏ ít ớt hơn được không?", true],
          ["越辣越好！", "The spicier the better!", "Càng cay càng tốt!"],
        ],
        v: [
          { npc: ["麻辣锅您要什么辣度？", "How spicy would you like the mala broth?", "Lẩu cay anh/chị muốn độ cay thế nào?"], ok: ["好，微辣，不放香菜，我记下了。", "OK, mild with no cilantro. Noted.", "Được, cay nhẹ, không cho ngò, tôi ghi lại rồi."] },
          { npc: ["我们的辣有好几种，您能吃辣吗？", "We have several spice levels. Can you handle spicy food?", "Chỗ chúng tôi có mấy mức cay, anh/chị ăn cay được không?"], ok: ["明白，我跟厨房说一声。", "Understood, I'll let the kitchen know.", "Hiểu rồi, tôi sẽ báo nhà bếp."] },
          { npc: ["有什么不吃的吗？比如葱、香菜？", "Anything you don't eat? Like scallions or cilantro?", "Có gì anh/chị không ăn không? Ví dụ hành, ngò?"], ok: ["收到，香菜一点都不放。", "Got it, not a single bit of cilantro.", "Đã rõ, không cho chút ngò nào."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["海底捞招牌菜", "Signature Haidilao Dishes", "Món đặc trưng Haidilao"],
    summary: ["Order 捞派滑牛肉, 招牌虾滑 and 红糖糍粑, and ask the server to portion the shrimp paste into the pot.", "Gọi bò mềm, chả tôm đặc trưng và bánh nếp đường nâu, nhờ nhân viên nặn chả tôm vào nồi."],
    events: [
      {
        id: "e1",
        title: ["点招牌菜", "Order the signatures", "Gọi món đặc trưng"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["tablet:点餐平板", "plate_l:招牌虾滑", "plate_r:捞派滑牛肉"],
        prop: { type: "ordering_tablet", prompt: ["Open 招牌菜 (Signatures) and pick 2 dishes", "Mở 招牌菜 (Món đặc trưng) và chọn 2 món"], n: 2, cat: "signatures" },
        opts: [
          ["你们的招牌菜是什么？我想试试{dish}。", "What are your signature dishes? I'd like to try {dish}.", "Món đặc trưng của quán là gì? Tôi muốn thử {dish}.", true],
          ["来{dish}，听说很有名。", "We'll have {dish}. I hear it's famous.", "Cho {dish}, nghe nói rất nổi tiếng."],
          ["有什么推荐的吗？", "Any recommendations?", "Có món gì gợi ý không?"],
        ],
        v: [
          { npc: ["第一次来一定要试试我们的招牌菜。", "On your first visit you really should try our signature dishes.", "Lần đầu đến nhất định phải thử món đặc trưng của chúng tôi."], ok: ["好选择！虾滑和滑牛肉都是必点。", "Great choice! The shrimp paste and tender beef are must-orders.", "Chọn hay! Chả tôm và bò mềm đều là món phải gọi."] },
          { npc: ["招牌菜在平板第三页，虾滑最受欢迎。", "The signatures are on page three of the tablet. Shrimp paste is the favourite.", "Món đặc trưng ở trang ba, chả tôm được chuộng nhất."], ok: ["没问题，都是现做的。", "No problem, everything is made fresh.", "Không vấn đề, món nào cũng làm tươi."] },
          { npc: ["您还想加点什么特别的吗？", "Anything special you'd like to add?", "Anh/chị muốn thêm món gì đặc biệt không?"], ok: ["您真会点！糍粑饭后吃最好。", "You really know how to order! The rice cakes are best after the meal.", "Anh/chị gọi khéo thật! Bánh nếp ăn tráng miệng là ngon nhất."] },
        ],
      },
      {
        id: "e2",
        title: ["帮忙下虾滑", "Shrimp paste into the pot", "Nhờ cho chả tôm vào nồi"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["plate_l:招牌虾滑", "pot:番茄锅", "item:漏勺"],
        opts: [
          ["可以帮我们把虾滑下到锅里吗？", "Could you help us put the shrimp paste into the pot?", "Bạn giúp chúng tôi cho chả tôm vào nồi được không?", true, ["Haidilao servers shape shrimp paste into balls for you. Just ask!", "Nhân viên Haidilao sẽ nặn chả tôm thành viên giúp bạn. Cứ nhờ nhé!"]],
          ["虾滑要煮几分钟？", "How many minutes should the shrimp paste cook?", "Chả tôm nấu mấy phút?"],
          ["我自己来就好。", "I'll do it myself.", "Tôi tự làm là được."],
        ],
        v: [
          { npc: ["虾滑来了！要我帮您下锅吗？", "Here's the shrimp paste! Want me to put it in the pot for you?", "Chả tôm đến rồi! Để tôi cho vào nồi giúp nhé?"], ok: ["好的，浮起来再煮一分钟就能吃了。", "Sure. Once they float, give them one more minute and they're ready.", "Vâng, nổi lên rồi nấu thêm một phút là ăn được."] },
          { npc: ["虾滑需要用勺子一个一个下，我来帮您吧。", "The shrimp paste goes in spoonful by spoonful. Let me help.", "Chả tôm phải cho từng thìa một, để tôi giúp nhé."], ok: ["看，一个个都圆圆的，很漂亮吧？", "Look, all nice and round. Pretty, right?", "Nhìn này, viên nào cũng tròn đều, đẹp không?"] },
          { npc: ["汤开了，现在可以下虾滑了。", "The broth is boiling, you can add the shrimp paste now.", "Nước sôi rồi, giờ cho chả tôm vào được."], ok: ["没问题，大概三分钟就熟。", "No problem, they'll be cooked in about three minutes.", "Không vấn đề, khoảng ba phút là chín."] },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["自助小料台", "DIY Sauce Bar", "Quầy nước chấm tự chọn"],
    summary: ["Mix sesame paste, minced garlic and diced beef at the sauce bar, then tell the server what you made.", "Pha sốt mè, tỏi băm và bò hạt lựu ở quầy nước chấm rồi kể cho nhân viên nghe."],
    events: [
      {
        id: "e1",
        title: ["调一碗蘸料", "Mix a dipping bowl", "Pha một chén nước chấm"],
        bg: "sauce_bar",
        npc: "server_xiaochen",
        hot: ["sauce_l:芝麻酱", "sauce_m:蒜泥", "sauce_r:牛肉粒", "sign:小料台"],
        prop: { type: "sauce_bar", prompt: ["Click 3 bowls to build your dipping sauce", "Bấm 3 chén để pha nước chấm của bạn"], n: 3 },
        opts: [
          ["我的蘸料放了{sauce}。", "My dipping sauce has {sauce}.", "Nước chấm của tôi có {sauce}.", true],
          ["我想要{sauce}，这样配可以吗？", "I want {sauce}. Does that combination work?", "Tôi muốn {sauce}, pha như vậy được không?", true],
          ["你可以教我调吗？", "Can you teach me how to mix it?", "Bạn chỉ tôi pha được không?"],
        ],
        v: [
          { npc: ["这就是我们的小料台，您喜欢什么口味？", "This is our sauce bar. What flavours do you like?", "Đây là quầy nước chấm của chúng tôi, anh/chị thích vị gì?"], ok: ["哇，这个配法很地道！", "Wow, that's a really authentic mix!", "Ồ, cách pha này chuẩn vị lắm!"] },
          { npc: ["蘸料自己调，想放什么都可以。", "You mix the sauce yourself, add whatever you like.", "Nước chấm tự pha, thích gì cho nấy."], ok: ["不错不错，芝麻酱配肥牛最好吃。", "Nice! Sesame paste with fatty beef is the best.", "Được lắm, sốt mè chấm bò béo là ngon nhất."] },
          { npc: ["第一次调蘸料吗？我给您介绍一下。", "First time mixing a sauce? Let me show you around.", "Lần đầu pha nước chấm ạ? Để tôi giới thiệu nhé."], ok: ["很好，北方人最喜欢这样吃。", "Great, northerners love eating it this way.", "Rất tốt, người miền Bắc thích ăn kiểu này nhất."] },
        ],
      },
      {
        id: "e2",
        title: ["水果和小料", "Fruit and toppings", "Trái cây và đồ chấm"],
        bg: "sauce_bar",
        npc: "server_xiaochen",
        hot: ["fruit:水果", "sauce_l:香油", "bowl:小碗"],
        opts: [
          ["水果也可以随便拿吗？", "Can I take fruit freely as well?", "Trái cây cũng lấy tự do được không?", true],
          ["香油是放在哪儿的？", "Where's the sesame oil?", "Dầu mè để ở đâu?"],
          ["小料要另外收钱吗？", "Do the toppings cost extra?", "Đồ chấm có tính tiền riêng không?"],
        ],
        v: [
          { npc: ["这边还有水果和小吃，您看看。", "There's fruit and snacks over here too, have a look.", "Bên này còn có trái cây và đồ ăn vặt, anh/chị xem nhé."], ok: ["可以的，吃多少拿多少就好。", "Yes, just take as much as you'll eat.", "Được ạ, ăn bao nhiêu lấy bấy nhiêu thôi."] },
          { npc: ["小碗在这儿，水果在最右边。", "The small bowls are here, the fruit is on the far right.", "Chén nhỏ ở đây, trái cây ở bên phải cùng."], ok: ["对，小料费每人十块，水果免费。", "Right, the sauce fee is ten yuan per person, the fruit is free.", "Đúng vậy, phí đồ chấm mười tệ mỗi người, trái cây miễn phí."] },
          { npc: ["您需要什么，我帮您拿。", "Whatever you need, I'll get it for you.", "Anh/chị cần gì để tôi lấy giúp."], ok: ["好的，香油在芝麻酱旁边。", "Sure, the sesame oil is next to the sesame paste.", "Vâng, dầu mè ở cạnh sốt mè."] },
        ],
      },
    ],
  },
  {
    id: "arc4",
    title: ["加汤与打包", "Soup Refills & Takeaway", "Thêm nước lẩu và gói mang về"],
    summary: ["Ask for a broth top-up and pack leftover fruit and snacks.", "Xin thêm nước lẩu và gói trái cây, đồ ăn thừa mang về."],
    events: [
      {
        id: "e1",
        title: ["加汤", "Top up the broth", "Thêm nước lẩu"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:番茄锅", "item:汤壶", "plate_l:娃娃菜"],
        opts: [
          ["服务员，汤快没了，麻烦加点汤。", "Excuse me, the broth is almost gone. Could you top it up?", "Anh/chị ơi, nước lẩu sắp hết rồi, phiền thêm chút nước.", true, ["麻烦 + verb = 'could I trouble you to…', a soft request.", "麻烦 + động từ = 'phiền anh/chị…', cách nhờ nhẹ nhàng."]],
          ["可以加番茄汤吗？", "Can you add more tomato broth?", "Thêm nước lẩu cà chua được không?"],
          ["加汤要钱吗？", "Does a refill cost money?", "Thêm nước có tính tiền không?"],
        ],
        v: [
          { npc: ["我看您的锅里汤不多了。", "I see there's not much broth left in your pot.", "Tôi thấy nồi của anh/chị còn ít nước."], ok: ["马上给您加，加汤是免费的。", "Topping it up now. Refills are free.", "Tôi thêm ngay, thêm nước miễn phí ạ."] },
          { npc: ["您好，需要帮您做什么吗？", "Hi, can I help you with something?", "Xin chào, tôi giúp gì được ạ?"], ok: ["好的，番茄汤加满了，小心烫。", "Done, the tomato broth is topped up. Careful, it's hot.", "Xong rồi, nước cà chua đã đầy, cẩn thận nóng."] },
          { npc: ["锅里的汤有点咸了吧？", "The broth is getting a bit salty, isn't it?", "Nước lẩu hơi mặn rồi phải không?"], ok: ["我给您加点清汤，味道就刚好了。", "I'll add some clear broth, then it'll taste just right.", "Tôi thêm ít nước dùng thanh, vị sẽ vừa ngay."] },
        ],
      },
      {
        id: "e2",
        title: ["打包带走", "Pack it to go", "Gói mang về"],
        bg: "checkout_counter",
        npc: "server_xiaochen",
        hot: ["gift:打包盒", "receipt:账单", "card:小吃"],
        opts: [
          ["这些没吃完，可以帮我打包吗？", "We didn't finish these. Could you pack them up for me?", "Mấy món này ăn không hết, gói giúp tôi được không?", true, ["打包 (dǎbāo) = pack leftovers. Totally normal in China, no one finds it stingy.", "打包 (dǎbāo) = gói đồ thừa. Ở Trung Quốc rất bình thường."]],
          ["水果可以带走吗？", "Can I take the fruit with me?", "Trái cây mang về được không?"],
          ["打包盒要钱吗？", "Do the takeaway boxes cost extra?", "Hộp đựng có tính tiền không?"],
        ],
        v: [
          { npc: ["您吃好了？剩下的要打包吗？", "All done? Want the rest packed up?", "Anh/chị ăn xong rồi ạ? Phần còn lại có gói không?"], ok: ["没问题，我给您装好，还送您一点小吃。", "No problem, I'll box it up and throw in some snacks too.", "Không vấn đề, tôi gói cho anh/chị, tặng thêm ít đồ ăn vặt."] },
          { npc: ["这么多没吃完，浪费了多可惜。", "So much left over, it'd be a shame to waste it.", "Còn nhiều thế này, bỏ thì phí lắm."], ok: ["好的，打包盒免费，马上就好。", "Sure, the boxes are free. Just a moment.", "Vâng, hộp miễn phí, xong ngay ạ."] },
          { npc: ["请问还需要什么吗？", "Is there anything else you need?", "Anh/chị còn cần gì nữa không ạ?"], ok: ["可以的，我给您拿个袋子。", "Of course, let me get you a bag.", "Được ạ, để tôi lấy túi cho anh/chị."] },
        ],
      },
    ],
  },
];
