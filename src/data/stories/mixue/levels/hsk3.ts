import type { ArcSrc } from "@/data/story/author";
import { MIXUE_NPCS as N, MX } from "../catalog";

/** HSK 3 · 探索蜜雪冰城的菜单 Exploring products and customising orders. Natural speech, pinyin optional. */
export const MX_HSK3: ArcSrc[] = [
  {
    id: "arc1",
    title: ["找到自己喜欢的饮料", "Finding Your Favourite Drink", "Tìm đồ uống mình thích"],
    summary: ["Ask what the popular drinks taste like, get a recommendation, choose between milk tea and fruit tea, and adjust the sugar.", "Hỏi các món nổi tiếng có vị thế nào, nhờ gợi ý, chọn giữa trà sữa và trà trái cây, rồi chỉnh độ ngọt."],
    events: [
      {
        id: "e1",
        title: ["看看热门饮料", "Look at the popular drinks", "Xem các món nổi tiếng"],
        bg: "mx_inside",
        npc: N.friend,
        hot: MX("mx_inside", "menu", "lemons", "cups", "shaker"),
        opts: [
          ["这个是酸的还是甜的？", "Is this one sour or sweet?", "Món này chua hay ngọt?", true, ["A还是B? asks someone to pick between two: great for tastes.", "A还是B? hỏi người khác chọn một trong hai: rất hợp để hỏi vị."]],
          ["百香果果茶是什么味道？", "What does the passion-fruit tea taste like?", "Trà chanh dây có vị gì?"],
          ["你最喜欢喝哪个？", "Which one do you like best?", "Bạn thích uống món nào nhất?"],
        ],
        wrong: [
          ["我觉得这个菜太辣了。", "I think this dish is too spicy.", "Tôi thấy món này cay quá."],
          ["我们去看医生吧。", "Let's go see a doctor.", "Mình đi khám bác sĩ đi."],
          ["这个电脑多少钱？", "How much is this computer?", "Máy tính này bao nhiêu tiền?"],
        ],
        v: [
          { npc: ["你看，这个百香果果茶特别火，我每次都点。", "Look, this passion-fruit tea is super popular. I order it every time.", "Nhìn này, trà chanh dây này hot lắm, lần nào tôi cũng gọi."], ok: ["酸酸甜甜的，很清爽，你一定喜欢。", "Sweet and sour, very refreshing. You'll love it.", "Chua chua ngọt ngọt, rất mát, chắc chắn bạn thích."] },
          {
            npc: ["菜单上这几个都是热门的，你想试哪个？", "These on the menu are all popular. Which do you want to try?", "Mấy món này trên thực đơn đều nổi tiếng, bạn muốn thử món nào?"],
            ok: ["柠檬水最清爽，奶茶比较甜。", "Lemonade is the most refreshing, milk tea is sweeter.", "Nước chanh mát nhất, trà sữa thì ngọt hơn."],
            say: [
              ["哪个比较清爽？", "Which one's more refreshing?", "Món nào mát hơn?", "direct"],
              ["这个果茶酸不酸？", "Is this fruit tea sour?", "Trà trái cây này có chua không?", "direct"],
              ["你平时喝什么？", "What do you usually drink?", "Bình thường bạn uống gì?", "warm"],
            ],
          },
          {
            npc: ["大家都说这家的果茶好喝，你要不要试试？", "Everyone says the fruit tea here is good. Want to try it?", "Ai cũng nói trà trái cây ở đây ngon, bạn thử không?"],
            ok: ["有点酸，但是很香。", "A bit sour, but very fragrant.", "Hơi chua, nhưng thơm lắm."],
            say: [
              ["好啊，它甜不甜？", "Sure, is it sweet?", "Được, nó có ngọt không?", "colloquial"],
              ["它是什么味道的？", "What flavour is it?", "Nó vị gì vậy?", "direct"],
              ["你觉得哪个最好喝？", "Which do you think is the best?", "Bạn thấy món nào ngon nhất?", "warm"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["请店员推荐", "Ask for a recommendation", "Nhờ nhân viên gợi ý"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "menu", "promo", "price"),
        recall: [{ when: "mixue:ice:少冰", npc: ["你好！上次你要的是少冰，今天还是少冰吗？想喝点什么？", "Hi! Last time you had less ice. Less ice again today? What would you like?", "Chào bạn! Lần trước bạn lấy ít đá, hôm nay vẫn ít đá chứ? Muốn uống gì?"] }],
        opts: [
          ["你能推荐一个清爽的饮料吗？", "Can you recommend something refreshing?", "Bạn gợi ý giúp một món uống mát được không?", true, ["推荐 = recommend. 能…吗 keeps the request polite.", "推荐 = gợi ý. 能…吗 giữ cho lời nhờ lịch sự."]],
          ["哪个比较好喝？", "Which one is better?", "Món nào ngon hơn?"],
          ["不太甜的有吗？", "Is there something not too sweet?", "Có món nào không ngọt lắm không?"],
        ],
        wrong: [
          ["请推荐一家医院。", "Please recommend a hospital.", "Gợi ý giúp một bệnh viện."],
          ["你喜欢打篮球吗？", "Do you like basketball?", "Bạn thích bóng rổ không?"],
          ["我想买一张地图。", "I want to buy a map.", "Tôi muốn mua một tấm bản đồ."],
        ],
        v: [
          { npc: ["你好，想喝点什么？", "Hi, what would you like?", "Chào bạn, muốn uống gì?"], ok: ["那我推荐冰鲜柠檬水，酸酸的，特别解渴。", "Then I'd recommend the fresh lemonade: tangy and really thirst-quenching.", "Vậy tôi gợi ý nước chanh tươi, chua chua, rất giải khát."] },
          {
            npc: ["第一次来吗？不知道点什么可以问我。", "First time here? Ask me if you're not sure what to get.", "Lần đầu đến à? Không biết gọi gì thì cứ hỏi tôi."],
            ok: ["柠檬红茶不错，不太甜，比较清爽。", "The lemon black tea is good: not too sweet, quite refreshing.", "Hồng trà chanh ngon, không ngọt lắm, khá mát."],
            say: [
              ["对，有什么推荐吗？", "Yes, any recommendations?", "Đúng, có gợi ý gì không?", "polite"],
              ["哪个卖得最好？", "Which sells best?", "Món nào bán chạy nhất?", "direct"],
              ["我想要不太甜的。", "I'd like something not too sweet.", "Tôi muốn món không ngọt lắm.", "direct"],
            ],
          },
          {
            npc: ["今天天气热，很多人点冰的。", "It's hot today, lots of people get something iced.", "Hôm nay trời nóng, nhiều người gọi đồ lạnh."],
            ok: ["那就柠檬水吧，大家都说清爽。", "Then lemonade: everyone says it's refreshing.", "Vậy nước chanh đi, ai cũng khen mát."],
            say: [
              ["那你推荐哪个？", "Then which do you recommend?", "Vậy bạn gợi ý món nào?", "direct"],
              ["冰的里面哪个最好喝？", "Of the iced ones, which is best?", "Trong mấy món lạnh, món nào ngon nhất?", "direct"],
              ["有没有不那么甜的？", "Anything less sweet?", "Có món nào bớt ngọt không?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["选择奶茶", "Choosing milk tea", "Chọn trà sữa"],
        bg: "mx_inside",
        npc: N.friend,
        hot: MX("mx_inside", "menu", "cups", "pickup_shelf@珍珠奶茶"),
        mem: { 0: { mixue: { preferredDrinkCategory: "milktea", favoriteCategory: "milktea" } }, 1: { mixue: { preferredDrinkCategory: "fruittea", dislikesMilkTea: true } } },
        replies: {
          0: ["好，那你点珍珠奶茶，我点果茶。", "OK, you get the bubble milk tea, I'll get fruit tea.", "Được, bạn gọi trà sữa trân châu, tôi gọi trà trái cây."],
          1: ["好吧，不喜欢奶茶就喝果茶。", "Fine, if you don't like milk tea, have fruit tea.", "Thôi được, không thích trà sữa thì uống trà trái cây."],
          2: ["都可以，你决定就行。", "Either's fine, you decide.", "Cái nào cũng được, bạn quyết là được."],
        },
        opts: [
          ["我想喝奶茶，因为我喜欢珍珠。", "I want milk tea because I like the pearls.", "Tôi muốn trà sữa vì tôi thích trân châu.", true, ["因为 + reason: give a reason after your choice.", "因为 + lý do: nói lý do sau lựa chọn của mình."]],
          ["我不太喜欢奶茶，还是果茶吧。", "I'm not big on milk tea. Fruit tea, then.", "Tôi không thích trà sữa lắm, thôi trà trái cây."],
          ["两个都想喝，你帮我选吧。", "I want both. You choose for me.", "Cả hai đều muốn, bạn chọn giúp đi."],
        ],
        wrong: [
          ["我不想喝饮料，我想买衣服。", "I don't want a drink, I want to buy clothes.", "Tôi không muốn uống, tôi muốn mua quần áo."],
          ["奶茶是我哥哥。", "Milk tea is my brother.", "Trà sữa là anh tôi."],
          ["我昨天去了公园。", "I went to the park yesterday.", "Hôm qua tôi đi công viên."],
        ],
        v: [
          { npc: ["你要奶茶还是果茶？奶茶比较甜哦。", "Milk tea or fruit tea? Milk tea's sweeter, mind.", "Trà sữa hay trà trái cây? Trà sữa ngọt hơn đó."], ok: ["好，就这么定了。", "OK, decided.", "Được, quyết vậy nhé."] },
          {
            npc: ["我想点果茶，你呢？要不要试试奶茶？", "I'm getting fruit tea. You? Want to try milk tea?", "Tôi gọi trà trái cây, còn bạn? Thử trà sữa không?"],
            ok: ["行，我们去点吧。", "Right, let's order.", "Được, mình đi gọi thôi."],
            say: [
              ["我要奶茶，珍珠很好吃。", "Milk tea for me, the pearls are tasty.", "Tôi lấy trà sữa, trân châu ngon lắm.", "direct"],
              ["奶茶太甜了，我也喝果茶。", "Milk tea's too sweet, I'll have fruit tea too.", "Trà sữa ngọt quá, tôi cũng uống trà trái cây.", "direct"],
              ["我都行，听你的。", "Either's fine, your call.", "Gì tôi cũng được, nghe bạn.", "colloquial"],
            ],
          },
          {
            npc: ["这家的珍珠奶茶也很有名，你喝不喝？", "The bubble milk tea here is famous too. Having one?", "Trà sữa trân châu tiệm này cũng nổi tiếng, bạn uống không?"],
            ok: ["那我们一人一种。", "One of each, then.", "Vậy mỗi người một loại."],
            say: [
              ["喝！我最喜欢珍珠了。", "Yes! I love pearls most.", "Uống! Tôi thích trân châu nhất.", "warm"],
              ["不了，我不爱喝奶茶。", "No, I don't like milk tea.", "Thôi, tôi không thích trà sữa.", "direct"],
              ["你喝什么我就喝什么。", "I'll have whatever you have.", "Bạn uống gì tôi uống nấy.", "colloquial"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["调整饮料", "Adjust the drink", "Điều chỉnh đồ uống"],
        bg: "mx_inside",
        npc: N.maker,
        hot: MX("mx_inside", "shaker", "ice", "sealer", "lemons"),
        prop: { type: "mixue_order", prompt: ["Open a drink and set 少糖 (less sugar) and an ice level. Toppings only show where the drink allows them.", "Mở một đồ uống và chọn 少糖 (ít đường) cùng mức đá. Topping chỉ hiện ở món cho phép."], mixue: { step: "product", product: "passion" } },
        mem: { 0: { mixue: { sweetnessPreference: "少糖" } }, 1: { mixue: { sweetnessPreference: "不加糖" } }, 2: { mixue: { icePreference: "少冰" } } },
        replies: {
          0: ["可以，少糖没问题，我给你少放一半糖。", "Sure, less sugar's fine. I'll put in half the sugar.", "Được, ít đường không vấn đề, tôi cho nửa lượng đường."],
          1: ["这个果茶不能完全不加糖，最少是少糖，可以吗？", "This fruit tea can't be sugar-free. Less sugar is the minimum, OK?", "Trà trái cây này không thể không đường hoàn toàn, ít nhất là ít đường, được không?"],
          2: ["少冰可以，饮料会多一点。", "Less ice is fine, you'll get a bit more drink.", "Ít đá được, nước sẽ nhiều hơn một chút."],
        },
        opts: [
          ["可以少糖吗？", "Could it be less sweet?", "Cho ít đường được không?", true, ["可以…吗 is the standard polite way to ask for a change.", "可以…吗 là cách lịch sự chuẩn để xin đổi."]],
          ["能不加糖吗？", "Can you leave out the sugar?", "Không cho đường được không?"],
          ["麻烦少放点冰。", "A bit less ice, please.", "Phiền cho ít đá thôi."],
        ],
        wrong: [
          ["可以多放点辣椒吗？", "Could you add more chilli?", "Cho thêm ớt được không?"],
          ["能帮我修一下手机吗？", "Could you fix my phone?", "Sửa giúp tôi điện thoại được không?"],
          ["我要一杯热咖啡。", "A hot coffee, please.", "Cho tôi một ly cà phê nóng."],
        ],
        v: [
          { npc: ["百香果果茶，要不要调一下甜度和冰？", "Passion-fruit tea. Want to adjust the sweetness or ice?", "Trà chanh dây, có muốn chỉnh độ ngọt và đá không?"], ok: ["好的，马上做。", "OK, making it now.", "Được, làm ngay."] },
          {
            npc: ["这杯正常糖、正常冰，可以吗？", "Normal sugar, normal ice for this one, OK?", "Ly này đường bình thường, đá bình thường, được không?"],
            ok: ["行，按你说的做。", "Sure, I'll make it your way.", "Được, làm theo ý bạn."],
            say: [
              ["换成少糖吧。", "Make it less sugar.", "Đổi thành ít đường đi.", "colloquial"],
              ["能做成不加糖的吗？", "Could you make it sugar-free?", "Làm không đường được không?", "polite"],
              ["冰少一点，谢谢。", "Less ice, thanks.", "Ít đá thôi, cảm ơn.", "polite"],
            ],
          },
          {
            npc: ["甜度和冰量都可以选，你有要求吗？", "You can choose sweetness and ice. Any requests?", "Độ ngọt và lượng đá đều chọn được, bạn có yêu cầu gì không?"],
            ok: ["记下了。", "Noted.", "Ghi lại rồi."],
            say: [
              ["有，我要少糖。", "Yes, less sugar.", "Có, tôi lấy ít đường.", "direct"],
              ["我不要糖，可以吗？", "No sugar, is that OK?", "Tôi không lấy đường, được không?", "polite"],
              ["请少放一点冰。", "Please put in a bit less ice.", "Vui lòng cho ít đá thôi.", "polite"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["和朋友一起买饮料", "Buying Drinks with Friends", "Mua đồ uống cùng bạn"],
    summary: ["Order for your friend, check everyone's drinks, then sort out a mix-up at the pickup counter.", "Gọi giúp bạn, kiểm tra đồ uống của từng người, rồi giải quyết chuyện lấy nhầm ở quầy."],
    events: [
      {
        id: "e1",
        title: ["帮朋友点饮料", "Order for your friend", "Gọi giúp bạn"],
        bg: "mx_counter",
        npc: N.friend,
        hot: MX("mx_counter", "menu", "cone", "promo"),
        opts: [
          ["你要冰的还是常温的？", "Do you want it iced or room temperature?", "Bạn lấy lạnh hay nhiệt độ thường?", true, ["Confirm the details before you order for someone else.", "Hỏi rõ chi tiết trước khi gọi giúp người khác."]],
          ["你确定要柠檬红茶吗？", "Are you sure you want lemon black tea?", "Bạn chắc muốn hồng trà chanh chứ?"],
          ["要不要少糖？", "Less sugar or not?", "Có lấy ít đường không?"],
        ],
        wrong: [
          ["你几点下班？", "What time do you finish work?", "Mấy giờ bạn tan làm?"],
          ["你的护照在哪儿？", "Where's your passport?", "Hộ chiếu của bạn đâu?"],
          ["我们打车回家吧。", "Let's take a taxi home.", "Mình bắt taxi về nhà đi."],
        ],
        v: [
          { npc: ["你帮我点吧，我要柠檬红茶。", "Order for me, will you? I want lemon black tea.", "Gọi giúp tôi nhé, tôi muốn hồng trà chanh."], ok: ["冰的，少糖，谢谢你！", "Iced, less sugar, thanks!", "Lạnh, ít đường, cảm ơn bạn!"] },
          {
            npc: ["我去找座位，你帮我点一杯柠檬红茶。", "I'll find somewhere to stand. Get me a lemon black tea.", "Tôi đi tìm chỗ, bạn gọi giúp tôi một ly hồng trà chanh."],
            ok: ["常温的就行，我怕冷。", "Room temperature's fine, I feel the cold.", "Nhiệt độ thường thôi, tôi sợ lạnh."],
            say: [
              ["好，冰的还是常温？", "OK, iced or room temp?", "Được, lạnh hay thường?", "direct"],
              ["是柠檬红茶，对吧？", "It's lemon black tea, right?", "Là hồng trà chanh, đúng không?", "colloquial"],
              ["甜度呢？少糖吗？", "And sweetness? Less sugar?", "Còn độ ngọt? Ít đường à?", "direct"],
            ],
          },
          {
            npc: ["我跟平时一样，柠檬红茶。", "Same as usual for me, lemon black tea.", "Tôi như mọi khi, hồng trà chanh."],
            ok: ["对，冰的，糖少一点。", "Right, iced, a bit less sugar.", "Đúng, lạnh, ít đường một chút."],
            say: [
              ["和平时一样是冰的吗？", "Iced like usual?", "Lạnh như mọi khi à?", "direct"],
              ["柠檬红茶，没错吧？", "Lemon black tea, right?", "Hồng trà chanh, không nhầm chứ?", "colloquial"],
              ["糖要正常还是少一点？", "Normal sugar or a bit less?", "Đường bình thường hay ít hơn?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["确认每个人的饮料", "Check everyone's drinks", "Kiểm tra đồ uống của mọi người"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "receipt", "register", "qr"),
        prop: { type: "mixue_order", prompt: ["Build the order: a lemon black tea (iced, less sugar) and one more item for you. Check the total.", "Lên đơn: một hồng trà chanh (lạnh, ít đường) và một món nữa cho bạn. Kiểm tra tổng tiền."], mixue: { step: "cart", items: 2, product: "lemon_tea" } },
        opts: [
          ["一杯冰的柠檬红茶，少糖，一杯果茶，一共两杯。", "One iced lemon black tea, less sugar, and one fruit tea: two in total.", "Một hồng trà chanh lạnh ít đường, một trà trái cây, tổng cộng hai ly.", true, ["List each item, then sum up with 一共: staff love a clear order.", "Kể từng món rồi chốt bằng 一共: nhân viên rất thích đơn rõ ràng."]],
          ["我确认一下：两杯，分别是柠檬红茶和果茶。", "Let me confirm: two cups, a lemon black tea and a fruit tea.", "Tôi xác nhận lại: hai ly, lần lượt là hồng trà chanh và trà trái cây."],
          ["每个人一杯，一共两杯，对吗？", "One each, two in total, right?", "Mỗi người một ly, tổng hai ly, đúng không?"],
        ],
        wrong: [
          ["我们一共有三个房间。", "We have three rooms in total.", "Chúng tôi có tổng cộng ba phòng."],
          ["每个人都要坐飞机。", "Everyone has to take a plane.", "Ai cũng phải đi máy bay."],
          ["我的生日是五月。", "My birthday is in May.", "Sinh nhật tôi vào tháng năm."],
        ],
        v: [
          { npc: ["你们要几杯？分别是什么？", "How many cups? What are they?", "Các bạn lấy mấy ly? Lần lượt là gì?"], ok: ["好的，两杯，一共十二块。", "OK, two cups, twelve kuai in total.", "Được, hai ly, tổng mười hai tệ."] },
          {
            npc: ["我重复一下你们的订单。", "Let me repeat your order.", "Tôi nhắc lại đơn của các bạn nhé."],
            ok: ["没错，马上做。", "That's right, coming up.", "Không sai, làm ngay."],
            say: [
              ["好，柠檬红茶少糖，还有一杯果茶。", "OK, lemon tea less sugar, plus a fruit tea.", "Được, hồng trà chanh ít đường, thêm một trà trái cây.", "detailed"],
              ["对，分别是红茶和果茶。", "Yes, a black tea and a fruit tea.", "Đúng, lần lượt là hồng trà và trà trái cây.", "direct"],
              ["一人一杯，两杯，对吧？", "One each, two, right?", "Mỗi người một ly, hai ly, đúng chứ?", "colloquial"],
            ],
          },
          {
            npc: ["是两杯还是三杯？", "Two cups or three?", "Hai ly hay ba ly?"],
            ok: ["明白了，两杯。", "Got it, two.", "Hiểu rồi, hai ly."],
            say: [
              ["两杯：一杯柠檬红茶，一杯果茶。", "Two: a lemon tea and a fruit tea.", "Hai ly: một hồng trà chanh, một trà trái cây.", "detailed"],
              ["两杯，红茶要少糖。", "Two, the black tea with less sugar.", "Hai ly, hồng trà ít đường.", "direct"],
              ["每人一杯，两杯就够了。", "One each, two's enough.", "Mỗi người một ly, hai ly là đủ.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["拿错饮料了", "Wrong drink!", "Lấy nhầm đồ uống"],
        bg: "mx_pickup",
        npc: N.staff,
        mood: "surprised",
        hot: MX("mx_pickup", "label", "screen", "milktea", "fruittea"),
        remember: { mixue: { pastOrderIssue: "拿错饮料" } },
        opts: [
          ["不好意思，这杯不是我的。", "Sorry, this cup isn't mine.", "Xin lỗi, ly này không phải của tôi.", true, ["不好意思 softens it: you're pointing out a mistake, not blaming.", "不好意思 làm nhẹ câu nói: bạn chỉ ra lỗi chứ không trách."]],
          ["我点的是果茶，这是奶茶。", "I ordered fruit tea, this is milk tea.", "Tôi gọi trà trái cây, đây là trà sữa."],
          ["杯贴上的号码不对。", "The number on the cup label is wrong.", "Số trên nhãn ly không đúng."],
        ],
        wrong: [
          ["没关系，我喝别人的吧。", "Never mind, I'll drink someone else's.", "Không sao, tôi uống của người khác."],
          ["这杯奶茶是你的吗？送给你。", "Is this milk tea yours? It's a gift.", "Ly trà sữa này của bạn à? Tặng bạn."],
          ["你为什么不会做饮料？", "Why can't you make drinks?", "Sao bạn không biết pha đồ uống?"],
        ],
        v: [
          { npc: ["八十八号，你的奶茶！", "Number 88, your milk tea!", "Số tám mươi tám, trà sữa của bạn!"], ok: ["啊，对不起！这杯是八十三号的，我再看看。", "Oh, sorry! This one's number 83's. Let me check.", "À, xin lỗi! Ly này của số tám mươi ba, để tôi xem lại."] },
          {
            npc: ["给，你的饮料。", "Here, your drink.", "Đây, đồ uống của bạn."],
            ok: ["哎呀，拿错了，不好意思！", "Oops, wrong one. Sorry!", "Ôi, đưa nhầm rồi, xin lỗi!"],
            say: [
              ["这杯好像不是我的。", "I don't think this one's mine.", "Ly này hình như không phải của tôi.", "polite"],
              ["我要的是果茶，不是奶茶。", "I wanted fruit tea, not milk tea.", "Tôi gọi trà trái cây chứ không phải trà sữa.", "direct"],
              ["你看，杯贴上不是我的号。", "Look, the label isn't my number.", "Bạn xem, nhãn không phải số của tôi.", "direct"],
            ],
          },
          {
            npc: ["八十八号的两杯，拿好。", "Number 88's two cups, here.", "Hai ly của số tám mươi tám, cầm nhé."],
            ok: ["真的吗？我看一下……对，弄错了。", "Really? Let me see… yes, mixed up.", "Thật à? Để tôi xem… đúng, nhầm rồi."],
            say: [
              ["等一下，这杯不对。", "Wait, this one's wrong.", "Khoan, ly này không đúng.", "direct"],
              ["我们没点奶茶啊。", "We didn't order milk tea.", "Chúng tôi đâu có gọi trà sữa.", "colloquial"],
              ["号码不是八十八，是八十三。", "The number isn't 88, it's 83.", "Số không phải tám mươi tám, là tám mươi ba.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["找到自己的饮料", "Find your own drinks", "Tìm đúng đồ uống của mình"],
        bg: "mx_pickup",
        npc: N.staff,
        hot: MX("mx_pickup", "label", "fruittea", "lemonade@柠檬红茶", "bag"),
        remember: { mixue: { ordered: ["lemon_tea", "passion"] } },
        recall: [{ when: "mixue:issue", npc: ["刚才不好意思！这次是你的两杯，你先看一下杯贴。", "Sorry about that! These are your two. Check the labels first.", "Lúc nãy xin lỗi nhé! Lần này là hai ly của bạn, bạn xem nhãn trước đi."] }],
        opts: [
          ["我看一下杯贴，对了，谢谢！", "Let me check the labels… right, thanks!", "Để tôi xem nhãn… đúng rồi, cảm ơn!", true, ["Checking the 杯贴 (cup label) is what regulars do.", "Kiểm tra 杯贴 (nhãn ly) là thói quen của khách quen."]],
          ["是这两杯，没问题了。", "It's these two, all good.", "Đúng hai ly này, ổn rồi."],
          ["没关系，谢谢你帮我找。", "No worries, thanks for finding them.", "Không sao, cảm ơn bạn tìm giúp."],
        ],
        wrong: [
          ["我不看了，随便给我一杯。", "I won't look, just give me any.", "Tôi không xem nữa, đưa đại một ly."],
          ["你们店太差了，我不来了。", "Your shop's terrible, I'm not coming back.", "Tiệm các bạn tệ quá, tôi không đến nữa."],
          ["请帮我叫一辆出租车。", "Please call me a taxi.", "Gọi giúp tôi một chiếc taxi."],
        ],
        v: [
          { npc: ["找到了，这两杯是你的。", "Found them, these two are yours.", "Tìm thấy rồi, hai ly này của bạn."], ok: ["不好意思，让你久等了。", "Sorry to keep you waiting.", "Xin lỗi để bạn chờ lâu."] },
          {
            npc: ["八十八号，柠檬红茶和果茶，对吗？", "Number 88, lemon black tea and fruit tea, right?", "Số tám mươi tám, hồng trà chanh và trà trái cây, đúng không?"],
            ok: ["好，慢走！", "Great, take care!", "Được, đi cẩn thận!"],
            say: [
              ["对，杯贴也没错，谢谢。", "Yes, labels are right too. Thanks.", "Đúng, nhãn cũng đúng, cảm ơn.", "polite"],
              ["对，就是这两杯。", "Yes, these two.", "Đúng, chính hai ly này.", "direct"],
              ["没事，谢谢你。", "No worries, thank you.", "Không sao, cảm ơn bạn.", "warm"],
            ],
          },
          {
            npc: ["这次没错了，你检查一下。", "Right ones this time. Have a check.", "Lần này đúng rồi, bạn kiểm tra nhé."],
            ok: ["谢谢理解！", "Thanks for understanding!", "Cảm ơn đã thông cảm!"],
            say: [
              ["我看看……没问题！", "Let me see… all good!", "Để tôi xem… ổn rồi!", "colloquial"],
              ["好，都对了。", "OK, all correct.", "Được, đúng hết rồi.", "direct"],
              ["谢谢，你们很快。", "Thanks, that was quick.", "Cảm ơn, các bạn nhanh thật.", "warm"],
            ],
          },
        ],
      },
    ],
  },
];
