import type { ArcSrc } from "@/data/story/author";
import { MIXUE_NPCS as N, MX } from "../catalog";

/** HSK 5 · 体验真正的蜜雪冰城日常 Natural conversations and everyday situations. Pinyin hidden by default. */
export const MX_HSK5: ArcSrc[] = [
  {
    id: "arc1",
    title: ["夏天的蜜雪冰城", "A Hot Summer Afternoon", "Mixue ngày hè"],
    summary: ["An afternoon break with your coworker 李姐: a long queue, a seasonal launch, different tastes, and a cone melting in the heat.", "Giờ nghỉ chiều với đồng nghiệp 李姐: hàng dài, món mới theo mùa, khẩu vị khác nhau và cây kem tan chảy dưới nắng."],
    events: [
      {
        id: "e1",
        title: ["天气太热了", "It's way too hot", "Trời nóng quá"],
        bg: "mx_outside",
        npc: N.coworker,
        hot: MX("mx_outside", "sign", "snow_king", "rider", "poster"),
        opts: [
          ["好主意，正好休息一下，来杯冰的。", "Good idea. Perfect time for a break and something cold.", "Ý hay, vừa lúc nghỉ một chút, làm ly gì lạnh.", true, ["正好 = just right / conveniently: very natural in suggestions.", "正好 = vừa đúng lúc: rất tự nhiên khi đáp lời rủ."]],
          ["我请客吧，上次你请我了。", "My treat. You paid last time.", "Để tôi mời, lần trước chị mời tôi rồi."],
          ["只能待十分钟，三点还有会。", "We can only stay ten minutes, I have a meeting at three.", "Chỉ được mười phút thôi, ba giờ tôi có họp."],
        ],
        wrong: [
          ["今天太冷了，我们去喝热汤吧。", "It's so cold today, let's get hot soup.", "Hôm nay lạnh quá, mình đi ăn canh nóng đi."],
          ["我下午要去机场接朋友。", "I'm picking up a friend at the airport this afternoon.", "Chiều nay tôi phải ra sân bay đón bạn."],
          ["你的报告写错了。", "Your report has mistakes.", "Báo cáo của chị viết sai rồi."],
        ],
        v: [
          { npc: ["这天儿也太热了吧！趁休息去蜜雪冰城买点冰的？", "This weather is ridiculous! Shall we grab something cold at Mixue on our break?", "Trời gì mà nóng thế! Tranh thủ giờ nghỉ đi Mixue mua gì lạnh không?"], ok: ["走走走，再待下去我要化了。", "Let's go, any longer out here and I'll melt.", "Đi đi đi, ở đây nữa là tôi tan chảy mất."] },
          {
            npc: ["下午开会开得头都大了，要不要出去透透气？", "This afternoon's meetings have fried my brain. Want to get some air?", "Họp cả chiều đau cả đầu, ra ngoài hít thở chút không?"],
            ok: ["那就去楼下那家蜜雪，近。", "Then the Mixue downstairs, it's close.", "Vậy đi tiệm Mixue dưới lầu, gần."],
            say: [
              ["走吧，顺便买杯冰饮料。", "Let's, and grab an iced drink while we're at it.", "Đi thôi, tiện mua ly nước lạnh.", "colloquial"],
              ["这次我来请，你别抢。", "This one's on me, don't fight me for it.", "Lần này tôi mời, đừng giành nhé.", "warm"],
              ["好，不过得快点回来。", "OK, but we need to be back quickly.", "Được, nhưng phải về nhanh đấy.", "direct"],
            ],
          },
          {
            npc: ["空调坏了，办公室跟蒸笼一样。", "The air con's broken, the office is like a steamer.", "Điều hoà hỏng, văn phòng như cái lồng hấp."],
            ok: ["对对，去雪王那儿！", "Yes yes, let's go to the Snow King's!", "Đúng đúng, đi chỗ Vua Tuyết!"],
            say: [
              ["那我们去买点冰的降降温。", "Then let's get something cold to cool down.", "Vậy mình đi mua gì lạnh hạ nhiệt.", "direct"],
              ["我请你喝柠檬水吧。", "Let me treat you to a lemonade.", "Để tôi mời chị ly nước chanh.", "warm"],
              ["出去可以，别超过一刻钟。", "We can go out, just not more than fifteen minutes.", "Ra ngoài được, đừng quá mười lăm phút.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["排队点单", "Queue and order", "Xếp hàng gọi món"],
        bg: "mx_counter",
        npc: N.staff,
        rush: true,
        hot: MX("mx_counter", "queue", "menu", "register"),
        opts: [
          ["两杯冰鲜柠檬水，都少冰，扫码。", "Two fresh lemonades, both less ice, paying by scan.", "Hai nước chanh tươi, đều ít đá, quét mã.", true, ["In a rush: item + quantity + options + payment, all in one breath.", "Lúc đông: món + số lượng + tuỳ chọn + cách trả, nói một hơi."]],
          ["我想好了，一杯柠檬水一杯百香果，常温。", "I've decided: one lemonade, one passion-fruit, room temperature.", "Tôi chọn xong rồi: một nước chanh, một chanh dây, nhiệt độ thường."],
          ["跟前面那位一样，两杯柠檬水。", "Same as the person before me, two lemonades.", "Giống người phía trước, hai nước chanh."],
        ],
        wrong: [
          ["我还没想好，你先给后面的人点吧……不，等等。", "I haven't decided, serve the next… no, wait.", "Tôi chưa nghĩ xong, phục vụ người sau đi… à không, khoan."],
          ["这里可以办信用卡吗？", "Can I apply for a credit card here?", "Ở đây làm thẻ tín dụng được không?"],
          ["我要一份宫保鸡丁。", "One kung pao chicken, please.", "Cho tôi một phần gà Kung Pao."],
        ],
        v: [
          { npc: ["下一位！要什么？快一点哦，后面人多。", "Next! What'll it be? Quick, please, it's a long line.", "Người tiếp theo! Gọi gì? Nhanh chút nhé, phía sau đông lắm."], ok: ["好嘞，两杯少冰，扫这儿。", "Right, two less ice, scan here.", "Được rồi, hai ly ít đá, quét ở đây."] },
          {
            npc: ["来，到你了，想好了吗？", "Your turn. Decided?", "Nào, tới bạn rồi, chọn xong chưa?"],
            ok: ["收到，请扫码，等叫号。", "Got it, scan please, then wait for your number.", "Nhận rồi, mời quét mã, chờ gọi số."],
            say: [
              ["想好了，两杯柠檬水，少冰。", "Yes, two lemonades, less ice.", "Xong rồi, hai nước chanh, ít đá.", "direct"],
              ["柠檬水和百香果各一杯，常温的。", "One lemonade and one passion-fruit, room temp.", "Mỗi loại một ly nước chanh và chanh dây, nhiệt độ thường.", "detailed"],
              ["和前面一样，来两杯柠檬水。", "Same as before, two lemonades.", "Như người trước, cho hai nước chanh.", "colloquial"],
            ],
          },
          {
            npc: ["不好意思久等了，您点什么？", "Sorry for the wait, what can I get you?", "Xin lỗi đã để chờ lâu, anh/chị gọi gì?"],
            ok: ["好的，马上安排。", "Sure, on it.", "Được, làm ngay."],
            say: [
              ["没事，两杯少冰柠檬水，扫码。", "No worries. Two less-ice lemonades, scan.", "Không sao, hai nước chanh ít đá, quét mã.", "direct"],
              ["一杯柠檬水，一杯百香果果茶，都常温。", "A lemonade and a passion-fruit tea, both room temp.", "Một nước chanh, một trà chanh dây, đều nhiệt độ thường.", "detailed"],
              ["来两杯柠檬水，跟前面那位一样。", "Two lemonades, like the last person.", "Cho hai nước chanh, giống người trước.", "colloquial"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["新品推荐", "The new launch", "Giới thiệu món mới"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "promo@桃桃冰沙", "menu", "price"),
        recall: [{ when: "mixue:nomilk", npc: ["我记得你不太喜欢奶茶，这款新品是果味冰沙，没有奶，要不要试试？", "I remember you're not into milk tea. This new one's a fruit slush with no milk. Want to try it?", "Tôi nhớ bạn không thích trà sữa lắm, món mới này là đá xay vị trái cây, không có sữa, thử không?"] }],
        opts: [
          ["这款新品里面有什么？甜不甜？", "What's in this new one? Is it sweet?", "Món mới này có gì bên trong? Có ngọt không?", true, ["Ask about 成分 (ingredients) and taste before trying a new launch.", "Hỏi thành phần và vị trước khi thử món mới."]],
          ["是限定的吗？过几天还有吗？", "Is it limited? Will it still be around in a few days?", "Có phải món giới hạn không? Vài hôm nữa còn không?"],
          ["和百香果果茶比，哪个更清爽？", "Compared with passion-fruit tea, which is more refreshing?", "So với trà chanh dây, cái nào mát hơn?"],
        ],
        wrong: [
          ["新品是哪个国家生产的手机？", "Which country makes the new phone?", "Điện thoại mới sản xuất ở nước nào?"],
          ["我不想听，你别说了。", "I don't want to hear it, stop talking.", "Tôi không muốn nghe, đừng nói nữa."],
          ["请问这里有停车场吗？", "Is there a car park here?", "Xin hỏi ở đây có bãi đỗ xe không?"],
        ],
        v: [
          { npc: ["我们这周上了新品桃桃冰沙，夏天限定，要不要试试？", "We launched a peach slush this week, summer only. Want to try it?", "Tuần này có món mới đá xay đào, chỉ mùa hè, thử không?"], ok: ["用的是桃子果肉加冰沙，甜度可以选少糖。", "It's peach flesh blended with ice; you can choose less sugar.", "Làm từ thịt đào xay với đá, có thể chọn ít đường."] },
          {
            npc: ["新品桃桃冰沙，今天第一天卖。", "The new peach slush, first day on sale.", "Đá xay đào mới, hôm nay ngày đầu bán."],
            ok: ["果味很浓，冰沙口感，不加奶。", "Strong fruit flavour, slushy texture, no milk.", "Vị trái cây đậm, kết cấu đá xay, không có sữa."],
            say: [
              ["它是什么做的？会不会很甜？", "What's it made of? Is it very sweet?", "Nó làm từ gì? Có ngọt lắm không?", "direct"],
              ["这个只是夏天卖吗？", "Is it only sold in summer?", "Món này chỉ bán mùa hè à?", "direct"],
              ["它和果茶比，哪个更解渴？", "Versus fruit tea, which quenches thirst better?", "So với trà trái cây, cái nào giải khát hơn?", "direct"],
            ],
          },
          {
            npc: ["今天推荐新品，桃子味的，很多人点。", "Today's pick is the new peach one, lots of people are getting it.", "Hôm nay gợi ý món mới vị đào, nhiều người gọi lắm."],
            ok: ["用新鲜桃肉，清爽不腻，只卖到八月底。", "Fresh peach, refreshing not cloying, only until end of August.", "Dùng đào tươi, mát không ngấy, chỉ bán đến cuối tháng tám."],
            say: [
              ["桃子味的？成分是什么？", "Peach? What's in it?", "Vị đào à? Thành phần là gì?", "direct"],
              ["这是季节限定的吧？", "This is seasonal, right?", "Đây là món theo mùa phải không?", "colloquial"],
              ["跟柠檬水比，哪个不那么甜？", "Versus lemonade, which is less sweet?", "So với nước chanh, cái nào bớt ngọt hơn?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["选择适合的饮料", "Choose what suits you", "Chọn món phù hợp"],
        bg: "mx_counter",
        npc: N.coworker,
        hot: MX("mx_counter", "menu", "promo", "price"),
        recall: [{ when: "mixue:sweet:少糖", npc: ["你不是一向喝少糖的吗？我也想要不太甜的，你帮我看看。", "Don't you always get less sugar? I want something not too sweet either. Help me pick.", "Không phải bạn luôn uống ít đường sao? Tôi cũng muốn món không ngọt lắm, chọn giúp tôi."] }],
        opts: [
          ["你要不太甜的，就点柠檬水少糖；我想要果味重一点的，点百香果。", "You want not-too-sweet, so lemonade with less sugar; I want stronger fruit, so passion-fruit.", "Chị muốn không ngọt lắm thì gọi nước chanh ít đường; tôi muốn vị trái cây đậm thì gọi chanh dây.", true, ["Contrast two needs with 就 and a semicolon: one sentence, two decisions.", "So sánh hai nhu cầu với 就: một câu, hai quyết định."]],
          ["桃桃冰沙可以选少糖，果味也浓，我们都点这个？", "The peach slush comes in less sugar and has a strong fruit taste. Both get that?", "Đá xay đào chọn được ít đường, vị trái cây cũng đậm, mình đều gọi món này nhé?"],
          ["其实柠檬红茶不太甜，果味也够。", "Actually lemon black tea isn't too sweet and has enough fruit.", "Thật ra hồng trà chanh không ngọt lắm, vị trái cây cũng đủ."],
        ],
        wrong: [
          ["甜不甜无所谓，我们点十杯吧。", "Who cares about sweetness, let's order ten.", "Ngọt hay không kệ, mình gọi mười ly đi."],
          ["我不喝水，只吃饭。", "I don't drink, I only eat.", "Tôi không uống nước, chỉ ăn cơm."],
          ["你应该少说话。", "You should talk less.", "Chị nên nói ít lại."],
        ],
        v: [
          { npc: ["我不要太甜的，你呢？你不是喜欢果味浓的吗？", "I don't want anything too sweet. You? Don't you like a strong fruit taste?", "Tôi không muốn quá ngọt, còn bạn? Không phải bạn thích vị trái cây đậm sao?"], ok: ["行，就这么点，各取所需。", "Right, that's the order: everyone gets what they want.", "Được, gọi vậy đi, ai cần gì lấy nấy."] },
          {
            npc: ["菜单这么多，我都挑花眼了。", "So much on the menu, I can't choose.", "Thực đơn nhiều quá, tôi nhìn hoa cả mắt."],
            ok: ["有道理，就按你说的。", "Makes sense, let's do what you said.", "Có lý, làm theo bạn nói."],
            say: [
              ["你点少糖柠檬水，我点百香果，各选各的。", "You get less-sugar lemonade, I'll get passion-fruit. Each our own.", "Chị gọi nước chanh ít đường, tôi gọi chanh dây, mỗi người một kiểu.", "detailed"],
              ["要不都试试新品桃桃冰沙？可以少糖。", "Why not both try the peach slush? It can be less sweet.", "Hay cả hai thử đá xay đào mới? Có thể ít đường.", "colloquial"],
              ["柠檬红茶怎么样？不太甜，也有果味。", "How about lemon black tea? Not too sweet, still fruity.", "Hồng trà chanh thì sao? Không ngọt lắm, cũng có vị trái cây.", "direct"],
            ],
          },
          {
            npc: ["我们口味不一样，怎么点比较好？", "Our tastes are different. How should we order?", "Khẩu vị mình khác nhau, gọi sao cho hợp?"],
            ok: ["好，听你的，你比我会点。", "OK, your call, you're better at ordering than me.", "Được, nghe bạn, bạn gọi giỏi hơn tôi."],
            say: [
              ["各点各的：你柠檬水少糖，我百香果。", "Separately: you lemonade less sugar, me passion-fruit.", "Gọi riêng: chị nước chanh ít đường, tôi chanh dây.", "direct"],
              ["新品可以调甜度，我们都点它吧。", "The new one's sweetness is adjustable, let's both get it.", "Món mới chỉnh được độ ngọt, mình gọi món đó đi.", "colloquial"],
              ["柠檬红茶两全其美，不甜又有果味。", "Lemon black tea is the best of both: not sweet, still fruity.", "Hồng trà chanh vẹn cả đôi đường: không ngọt mà có vị trái cây.", "detailed"],
            ],
          },
        ],
      },
      {
        id: "e5",
        title: ["冰淇淋融化了", "The ice cream is melting", "Kem tan chảy rồi"],
        bg: "mx_outside",
        npc: N.coworker,
        mood: "surprised",
        hot: MX("mx_outside", "snow_king", "door", "lightbox"),
        opts: [
          ["哎呀，快化了！我们就在门口吃完再走吧。", "Oh no, it's melting! Let's finish it here by the door before we go.", "Ôi, sắp tan rồi! Mình ăn xong ở trước cửa rồi đi.", true, ["哎呀 + a quick plan: the natural reaction to a small mishap.", "哎呀 + một kế hoạch nhanh: phản ứng tự nhiên trước sự cố nhỏ."]],
          ["拿张纸巾，别滴到衣服上。", "Grab a tissue, don't drip on your clothes.", "Lấy tờ giấy ăn, đừng để nhỏ xuống áo."],
          ["去旁边树荫下吃，那儿凉快点。", "Let's eat it in the shade over there, it's cooler.", "Ra bóng cây bên cạnh ăn, chỗ đó mát hơn."],
        ],
        wrong: [
          ["化了就扔了吧，再买十个。", "If it melts, bin it and buy ten more.", "Tan thì vứt đi, mua thêm mười cây."],
          ["我们把它放进口袋吧。", "Let's put it in our pocket.", "Mình cho nó vào túi quần đi."],
          ["冰淇淋融化是因为下雪了。", "The ice cream's melting because it's snowing.", "Kem tan vì trời có tuyết."],
        ],
        v: [
          { npc: ["哎哟，我的甜筒在滴了！这太阳也太狠了。", "Argh, my cone is dripping! This sun is brutal.", "Ui, kem của tôi đang chảy! Nắng gắt quá."], ok: ["对，先吃了再说，不然全化了。", "Yes, eat first, or it'll all melt.", "Đúng, ăn trước đã, không thì tan hết."] },
          {
            npc: ["才走了两步就化成这样了！", "Two steps and it's already melted like this!", "Mới đi vài bước đã tan thế này!"],
            ok: ["好主意，那边有阴凉。", "Good idea, there's shade over there.", "Ý hay, đằng kia có bóng râm."],
            say: [
              ["别走了，就在这儿吃完吧。", "Stop walking, let's finish it here.", "Đừng đi nữa, ăn xong ở đây luôn.", "colloquial"],
              ["给你纸巾，小心滴到手上。", "Here's a tissue, careful it doesn't drip on your hand.", "Đây giấy ăn, cẩn thận kẻo chảy xuống tay.", "warm"],
              ["我们去树荫下面吃吧。", "Let's eat under the trees.", "Mình xuống dưới bóng cây ăn đi.", "colloquial"],
            ],
          },
          {
            npc: ["这甜筒撑不到办公室了。", "This cone won't make it back to the office.", "Cây kem này không trụ nổi đến văn phòng đâu."],
            ok: ["哈哈，三口就吃完了。", "Haha, gone in three bites.", "Haha, ba miếng là hết."],
            say: [
              ["那就在雪王旁边吃完再回去。", "Then let's finish by the Snow King and head back.", "Vậy ăn xong cạnh Vua Tuyết rồi về.", "detailed"],
              ["我这有纸巾，先擦擦手。", "I've got tissues, wipe your hands first.", "Tôi có giấy ăn, lau tay trước đi.", "warm"],
              ["找个阴凉的地方，快吃！", "Find some shade, quick, eat!", "Tìm chỗ mát, ăn nhanh!", "colloquial"],
            ],
          },
        ],
      },
      {
        id: "e6",
        title: ["评价今天的饮料", "Rate today's drinks", "Nhận xét đồ uống hôm nay"],
        bg: "mx_outside",
        npc: N.coworker,
        hot: MX("mx_outside", "door", "poster", "snow_king"),
        remember: { mixue: { ordered: ["passion", "peach"] } },
        opts: [
          ["酸甜刚好，冰沙口感很细，下次还会点。", "Just the right sweet-sour, the slush is smooth. I'd order it again.", "Chua ngọt vừa phải, đá xay mịn, lần sau vẫn gọi.", true, ["Rate taste (味道), texture (口感) and whether you'd buy again.", "Nhận xét vị (味道), kết cấu (口感) và có mua lại không."]],
          ["好喝是好喝，就是有点太甜了。", "It's good, it's just a bit too sweet.", "Ngon thì ngon, chỉ là hơi ngọt quá."],
          ["性价比挺高的，四块钱能喝这么一大杯。", "Great value: this big a cup for four kuai.", "Đáng tiền lắm, bốn tệ mà được ly to thế."],
        ],
        wrong: [
          ["这杯饮料的颜色是数学。", "This drink's colour is maths.", "Màu của ly này là toán học."],
          ["我觉得会议室太小了。", "I think the meeting room is too small.", "Tôi thấy phòng họp nhỏ quá."],
          ["好喝，所以我再也不喝了。", "It's good, so I'll never drink it again.", "Ngon, nên tôi không bao giờ uống nữa."],
        ],
        v: [
          { npc: ["怎么样？你那杯好喝吗？下次还点不点？", "Well? Is yours good? Would you get it again?", "Sao? Ly của bạn ngon không? Lần sau còn gọi không?"], ok: ["我那杯也不错，就是冰多了点。", "Mine's good too, just a bit much ice.", "Ly của tôi cũng ngon, chỉ là hơi nhiều đá."] },
          {
            npc: ["你给打几分？", "What score would you give it?", "Bạn chấm mấy điểm?"],
            ok: ["哈哈，你说得很专业。", "Haha, you sound like a pro.", "Haha, bạn nói chuyên nghiệp ghê."],
            say: [
              ["八分吧，酸甜正好，下次还来。", "Eight, sweet and sour just right, I'll be back.", "Tám điểm, chua ngọt vừa đúng, lần sau lại đến.", "detailed"],
              ["七分，味道好，但甜了点。", "Seven: tasty, but a bit sweet.", "Bảy điểm, vị ngon nhưng hơi ngọt.", "direct"],
              ["这个价格，给九分不过分。", "At this price, nine isn't too much.", "Giá này, chín điểm cũng không quá.", "colloquial"],
            ],
          },
          {
            npc: ["新品跟你平时喝的比，哪个好？", "The new one versus your usual: which is better?", "Món mới so với món bạn hay uống, cái nào ngon hơn?"],
            ok: ["那下次我也试试。", "Then I'll try it next time.", "Vậy lần sau tôi cũng thử."],
            say: [
              ["新品更清爽，口感更细。", "The new one's more refreshing, smoother texture.", "Món mới mát hơn, kết cấu mịn hơn.", "direct"],
              ["还是平时的好，新品太甜。", "My usual's better, the new one's too sweet.", "Vẫn là món quen ngon hơn, món mới ngọt quá.", "direct"],
              ["差不多，但这个便宜。", "About the same, but this one's cheaper.", "Na ná nhau, nhưng món này rẻ hơn.", "direct"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["为大家买饮料", "Ordering for a Group", "Mua đồ uống cho cả nhóm"],
    summary: ["Your classmates send you to buy drinks for a small gathering: collect requests, deal with a sold-out item and a slow pickup, and hand everything out correctly.", "Bạn cùng lớp nhờ bạn đi mua đồ uống cho buổi gặp mặt nhỏ: gom yêu cầu, xử lý món hết hàng và chờ lâu, rồi phát đúng cho từng người."],
    events: [
      {
        id: "e1",
        title: ["收集大家的要求", "Collect everyone's requests", "Gom yêu cầu của mọi người"],
        bg: "mx_outside",
        npc: N.classmate,
        hot: MX("mx_outside", "sign", "lightbox", "rider"),
        opts: [
          ["你在群里发一下，每个人要什么、冰不冰、甜度，我照着点。", "Post it in the group chat: what each person wants, ice, sweetness. I'll order from that.", "Cậu gửi vào nhóm: mỗi người muốn gì, đá hay không, độ ngọt, mình gọi theo đó.", true, ["Ask for the list in writing: fewer mistakes in a group order.", "Xin danh sách bằng chữ: đơn nhóm ít sai hơn."]],
          ["一共几个人？有没有人不喝奶茶？", "How many people? Anyone not drinking milk tea?", "Tổng cộng mấy người? Có ai không uống trà sữa không?"],
          ["钱大家先转给我，还是回来再算？", "Will everyone send me money first, or settle up later?", "Mọi người chuyển tiền cho mình trước, hay về rồi tính?"],
        ],
        wrong: [
          ["我不管了，随便买吧。", "I don't care, I'll buy whatever.", "Mình kệ, mua đại đi."],
          ["我们去图书馆借书吧。", "Let's borrow books at the library.", "Mình đi thư viện mượn sách đi."],
          ["每个人都要考试吗？", "Does everyone have an exam?", "Ai cũng phải thi à?"],
        ],
        v: [
          { npc: ["晚上宿舍聚会，你顺路去蜜雪帮大家带饮料吧？", "Dorm get-together tonight. You're passing Mixue, can you bring drinks for everyone?", "Tối nay tụ tập ở ký túc, cậu tiện đường qua Mixue mua đồ uống cho mọi người nhé?"], ok: ["行，我在群里接龙，你照着买。", "Sure, I'll start a list in the group, buy from that.", "Được, mình làm danh sách trong nhóm, cậu mua theo."] },
          {
            npc: ["一共六个人，大家口味不一样，头疼。", "Six of us, all different tastes. Headache.", "Tổng cộng sáu người, mỗi người một khẩu vị, đau đầu."],
            ok: ["小美不喝奶茶，其他人都可以。", "Xiaomei doesn't drink milk tea, everyone else is fine.", "Tiểu Mỹ không uống trà sữa, còn lại ai cũng được."],
            say: [
              ["让大家把要求发群里，我一个个记。", "Have everyone post their order, I'll note each one.", "Bảo mọi người gửi yêu cầu vào nhóm, mình ghi từng cái.", "detailed"],
              ["有人不能喝奶茶吗？", "Can anyone not have milk tea?", "Có ai không uống được trà sữa không?", "direct"],
              ["钱怎么算？先转给我吧。", "How do we split it? Send it to me first.", "Tiền tính sao? Chuyển cho mình trước đi.", "colloquial"],
            ],
          },
          {
            npc: ["班长说你点单最靠谱，交给你了！", "The class monitor says you're the most reliable orderer. It's on you!", "Lớp trưởng nói cậu gọi món đáng tin nhất, giao cho cậu!"],
            ok: ["好，我马上统计，钱回来AA。", "OK, I'll tally it now, we'll split the bill after.", "Được, mình thống kê ngay, về rồi chia đều."],
            say: [
              ["那每个人的要求发给我，写清楚冰和糖。", "Then send me each order, with ice and sugar spelled out.", "Vậy gửi mình yêu cầu từng người, ghi rõ đá và đường.", "detailed"],
              ["几个人？有忌口的吗？", "How many? Any dietary limits?", "Mấy người? Có ai kiêng gì không?", "direct"],
              ["钱是先给还是后给？", "Money first or later?", "Tiền đưa trước hay sau?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["处理不同的口味", "Handle different tastes", "Xử lý khẩu vị khác nhau"],
        bg: "mx_counter",
        npc: N.classmate,
        hot: MX("mx_counter", "menu", "receipt", "cone"),
        prop: { type: "mixue_order", prompt: ["Build the group order: at least 4 items across fruit tea, milk tea and ice cream.", "Lên đơn cho nhóm: ít nhất 4 món gồm trà trái cây, trà sữa và kem."], mixue: { step: "cart", items: 4, product: "pearl" } },
        opts: [
          ["我按种类排一下：果茶两杯，奶茶两杯，甜筒两支。", "Let me group them by type: two fruit teas, two milk teas, two cones.", "Mình xếp theo loại: hai trà trái cây, hai trà sữa, hai kem.", true, ["Grouping by category (按种类) makes a long order easy to read back.", "Xếp theo loại (按种类) giúp đọc lại đơn dài dễ hơn."]],
          ["小美的那杯不要奶，我单独标一下。", "Xiaomei's has no milk; I'll mark it separately.", "Ly của Tiểu Mỹ không sữa, mình đánh dấu riêng."],
          ["甜筒最后再买，不然回去就化了。", "We'll buy the cones last, or they'll melt on the way back.", "Kem mua sau cùng, không thì về đến nơi tan mất."],
        ],
        wrong: [
          ["全部点一样的，别管他们。", "Order the same for everyone, ignore them.", "Gọi giống hết, kệ họ."],
          ["我们应该先去买火车票。", "We should buy train tickets first.", "Mình nên đi mua vé tàu trước."],
          ["奶茶和果茶都是蔬菜。", "Milk tea and fruit tea are both vegetables.", "Trà sữa và trà trái cây đều là rau."],
        ],
        v: [
          { npc: ["群里好乱啊，有要果茶的，有要奶茶的，还有要甜筒的。", "The group chat's a mess: some want fruit tea, some milk tea, some cones.", "Nhóm loạn quá, người muốn trà trái cây, người trà sữa, còn có người muốn kem."], ok: ["清楚多了，我念给店员听。", "Much clearer. I'll read it to the staff.", "Rõ hơn nhiều rồi, mình đọc cho nhân viên."] },
          {
            npc: ["这么多要求，会不会点错啊？", "With all these requests, won't we get it wrong?", "Nhiều yêu cầu thế, có gọi nhầm không?"],
            ok: ["有道理，这样就不容易错了。", "Good point, harder to get wrong that way.", "Có lý, vậy thì khó nhầm hơn."],
            say: [
              ["分类点：果茶、奶茶、冰淇淋各两份。", "Order by type: two each of fruit tea, milk tea, ice cream.", "Gọi theo loại: trà trái cây, trà sữa, kem mỗi loại hai.", "detailed"],
              ["不要奶的那杯我写在杯贴上。", "I'll put the no-milk one on the label.", "Ly không sữa mình ghi lên nhãn.", "direct"],
              ["冰淇淋留到最后，免得化。", "Ice cream last so it doesn't melt.", "Kem để sau cùng, kẻo tan.", "direct"],
            ],
          },
          {
            npc: ["老王改主意了，又说要果茶不要奶茶。", "Lao Wang changed his mind: fruit tea, not milk tea.", "Lão Vương đổi ý, lại muốn trà trái cây không muốn trà sữa."],
            ok: ["好，我在群里也说一声。", "OK, I'll mention it in the group too.", "Được, mình nhắn vào nhóm luôn."],
            say: [
              ["那就果茶三杯，奶茶一杯，甜筒两支。", "Then three fruit teas, one milk tea, two cones.", "Vậy ba trà trái cây, một trà sữa, hai kem.", "detailed"],
              ["我把不要奶的单独记下来。", "I'll note the no-milk ones separately.", "Mình ghi riêng mấy ly không sữa.", "direct"],
              ["甜筒最后拿，别着急。", "Cones last, no rush.", "Kem lấy sau cùng, đừng vội.", "colloquial"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["确认数量和价格", "Confirm quantities and price", "Xác nhận số lượng và giá"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "register", "promo", "receipt"),
        prop: { type: "mixue_order", prompt: ["Check the group order total and see whether 满20减3 and the cone offer can be combined.", "Kiểm tra tổng đơn nhóm và xem 满20减3 với ưu đãi kem có dùng chung được không."], mixue: { step: "cart", items: 4, product: "cone", promos: ["spend20", "cone_half"] } },
        opts: [
          ["一共六样，满二十减三和甜筒半价能一起用吗？", "Six items in total. Can spend-20-save-3 and the cone deal be combined?", "Tổng cộng sáu món, đủ 20 giảm 3 và kem nửa giá dùng chung được không?", true, ["能一起用吗 = can they be combined: the key promo question.", "能一起用吗 = dùng chung được không: câu hỏi then chốt về khuyến mãi."]],
          ["麻烦帮我算一下，优惠后一共多少？", "Could you work out the total after discounts?", "Phiền tính giúp, sau ưu đãi tổng bao nhiêu?"],
          ["我核对一下：果茶三杯、奶茶一杯、甜筒两支。", "Let me check: three fruit teas, one milk tea, two cones.", "Mình kiểm tra lại: ba trà trái cây, một trà sữa, hai kem."],
        ],
        wrong: [
          ["我不在乎多少钱，随便收。", "I don't care how much, charge whatever.", "Tôi không quan tâm bao nhiêu, thu bao nhiêu cũng được."],
          ["能用优惠券买手机吗？", "Can I buy a phone with the coupon?", "Dùng phiếu giảm giá mua điện thoại được không?"],
          ["请把所有饮料都送到北京。", "Please send all the drinks to Beijing.", "Gửi hết đồ uống đến Bắc Kinh giúp tôi."],
        ],
        v: [
          { npc: ["这么多？我先跟你核对一下数量。", "That many? Let me check the quantities with you first.", "Nhiều vậy? Để tôi kiểm tra số lượng với bạn trước."], ok: ["可以叠加，满减按甜筒以外的算，最后二十八块五。", "They stack: spend-and-save counts items other than cones. Final total ¥28.5.", "Dùng chung được, giảm theo mức chi tính các món ngoài kem. Cuối cùng hai mươi tám tệ rưỡi."] },
          {
            npc: ["六样东西，要不要用优惠？", "Six items. Want to use an offer?", "Sáu món, có dùng ưu đãi không?"],
            ok: ["两个优惠可以一起用，我帮你算好了。", "Both offers can be used together; I've worked it out.", "Hai ưu đãi dùng chung được, tôi tính sẵn rồi."],
            say: [
              ["要，两个优惠能叠加吗？", "Yes, can the two offers stack?", "Có, hai ưu đãi cộng dồn được không?", "direct"],
              ["优惠完一共是多少？", "What's the total after discounts?", "Sau ưu đãi tổng bao nhiêu?", "direct"],
              ["先对一下数量吧，三果茶一奶茶两甜筒。", "Let's check quantities first: three fruit teas, one milk tea, two cones.", "Kiểm tra số lượng trước: ba trà trái cây, một trà sữa, hai kem.", "detailed"],
            ],
          },
          {
            npc: ["我念一遍订单，你听对不对。", "I'll read the order back, tell me if it's right.", "Tôi đọc lại đơn, bạn nghe xem đúng không."],
            ok: ["对，一起用的话便宜四块。", "Right, together they save you four kuai.", "Đúng, dùng chung thì rẻ hơn bốn tệ."],
            say: [
              ["没错。满减和半价能一起用吗？", "Correct. Can spend-and-save and half-price combine?", "Đúng rồi. Giảm theo mức chi với nửa giá dùng chung được không?", "direct"],
              ["对，最后实付多少？", "Yes, and the final amount?", "Đúng, cuối cùng thực trả bao nhiêu?", "direct"],
              ["对，三杯果茶，一杯奶茶，两支甜筒。", "Yes: three fruit teas, one milk tea, two cones.", "Đúng: ba trà trái cây, một trà sữa, hai kem.", "detailed"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["有一款饮料卖完了", "One drink is sold out", "Một món đã hết"],
        bg: "mx_counter",
        npc: N.staff,
        mood: "surprised",
        hot: MX("mx_counter", "menu", "promo@桃桃冰沙", "price"),
        opts: [
          ["卖完了啊，那有没有味道差不多的？我问问同学。", "Sold out? Is there something similar? I'll ask my classmate.", "Hết rồi à, vậy có món nào vị tương tự không? Để tôi hỏi bạn cùng lớp.", true, ["Ask for an alternative (差不多的) and check with the person it's for.", "Hỏi món thay thế (差不多的) và hỏi lại người mình mua giúp."]],
          ["那换成百香果果茶吧，她也喜欢果味的。", "Switch it to passion-fruit tea then, she likes fruity ones too.", "Vậy đổi sang trà chanh dây, bạn ấy cũng thích vị trái cây."],
          ["大概什么时候会有货？", "Roughly when will it be back in stock?", "Khoảng khi nào có hàng lại?"],
        ],
        wrong: [
          ["卖完了也没关系，你还是给我做吧。", "Doesn't matter it's sold out, make it anyway.", "Hết cũng không sao, bạn cứ làm cho tôi."],
          ["那我不买了，大家都别喝了。", "Then I'm not buying, nobody drinks.", "Vậy tôi không mua nữa, không ai uống hết."],
          ["卖完了？那我买你们的冰箱。", "Sold out? Then I'll buy your fridge.", "Hết rồi? Vậy tôi mua tủ lạnh của các bạn."],
        ],
        v: [
          { npc: ["不好意思，桃桃冰沙今天卖完了。", "Sorry, the peach slush is sold out today.", "Xin lỗi, đá xay đào hôm nay hết rồi."], ok: ["可以换百香果果茶，果味也很足，我先给你留着单。", "You could switch to passion-fruit tea, it's very fruity too. I'll hold your order.", "Có thể đổi sang trà chanh dây, vị trái cây cũng đậm, tôi giữ đơn cho bạn trước."] },
          {
            npc: ["桃子的原料没了，这个做不了了。", "We're out of peach, can't make that one.", "Hết nguyên liệu đào rồi, món này không làm được nữa."],
            ok: ["明天上午应该会补货。", "We should restock tomorrow morning.", "Sáng mai chắc sẽ nhập thêm."],
            say: [
              ["有类似的推荐吗？我跟同学说一下。", "Any similar ones? I'll let my classmate know.", "Có món tương tự không? Tôi báo bạn cùng lớp.", "polite"],
              ["那就换百香果果茶。", "Then switch to passion-fruit tea.", "Vậy đổi sang trà chanh dây.", "direct"],
              ["什么时候能补货？", "When will it be restocked?", "Khi nào nhập hàng lại?", "direct"],
            ],
          },
          {
            npc: ["新品今天卖完了，换一个行吗？", "The new one's sold out. Could you pick another?", "Món mới hôm nay hết rồi, đổi món khác được không?"],
            ok: ["好，我等你确认。", "OK, I'll wait for you to confirm.", "Được, tôi chờ bạn xác nhận."],
            say: [
              ["行，哪个跟它最像？", "Sure, which is closest to it?", "Được, món nào giống nó nhất?", "direct"],
              ["换百香果吧，她应该会喜欢。", "Passion-fruit then, she should like it.", "Đổi chanh dây đi, chắc bạn ấy thích.", "colloquial"],
              ["那明天还有吗？", "Will there be any tomorrow?", "Vậy mai còn không?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e5",
        title: ["等待比较久", "A long wait", "Chờ khá lâu"],
        bg: "mx_pickup",
        npc: N.rider,
        rush: true,
        hot: MX("mx_pickup", "screen", "bag", "label"),
        flavor: ["The rider is waiting too: he's collecting delivery orders, which go into the same queue as yours.", "Anh shipper cũng đang chờ: anh lấy đơn giao hàng, xếp chung hàng đợi với đơn của bạn."],
        opts: [
          ["师傅，您也等很久了吧？一般要等多长时间？", "You've been waiting a while too? How long is the usual wait?", "Anh ơi, anh cũng chờ lâu rồi nhỉ? Thường phải chờ bao lâu?", true, ["师傅 is a friendly, respectful way to address a delivery rider or worker.", "师傅 là cách gọi thân thiện, tôn trọng với shipper hay thợ."]],
          ["原来外卖单这么多，难怪慢。", "So there are this many delivery orders, no wonder it's slow.", "Hoá ra đơn giao hàng nhiều thế, thảo nào chậm."],
          ["我去问问店员还要多久。", "I'll go ask the staff how much longer.", "Tôi đi hỏi nhân viên còn bao lâu nữa."],
        ],
        wrong: [
          ["你的外卖给我吧，我很急。", "Give me your delivery order, I'm in a hurry.", "Đưa tôi đơn giao của anh đi, tôi gấp lắm."],
          ["骑手不能进来，出去！", "Riders can't come in, get out!", "Shipper không được vào, ra ngoài!"],
          ["我们一起去爬山吧。", "Let's go hiking together.", "Mình cùng đi leo núi đi."],
        ],
        v: [
          { npc: ["你也在等啊？今天外卖单特别多，我都等二十分钟了。", "You waiting too? Loads of delivery orders today, I've been here twenty minutes.", "Bạn cũng đang chờ à? Hôm nay đơn giao hàng nhiều lắm, tôi chờ hai mươi phút rồi."], ok: ["平时五分钟，高峰期十五到二十分钟吧。", "Usually five minutes; at peak, fifteen to twenty.", "Bình thường năm phút, giờ cao điểm mười lăm đến hai mươi phút."] },
          {
            npc: ["唉，下午这个点最忙，屏幕上还有十几个号。", "Sigh, this time of afternoon is busiest. A dozen-plus numbers on the screen.", "Haiz, giờ này buổi chiều đông nhất, màn hình còn hơn chục số."],
            ok: ["你问问也好，催一下说不定快点。", "Worth asking, a nudge might speed it up.", "Hỏi cũng được, giục một chút biết đâu nhanh hơn."],
            say: [
              ["您经常来取单吧？一般等多久？", "You pick up here often? How long's the usual wait?", "Anh hay đến lấy đơn nhỉ? Thường chờ bao lâu?", "polite"],
              ["怪不得这么慢，原来这么多单。", "No wonder it's slow, so many orders.", "Thảo nào chậm thế, hoá ra nhiều đơn.", "colloquial"],
              ["我去柜台问一下还要多久。", "I'll ask at the counter how long.", "Tôi ra quầy hỏi còn bao lâu.", "direct"],
            ],
          },
          {
            npc: ["这单再不出来，我就要超时了。", "If this order doesn't come out soon, I'll be late.", "Đơn này không ra sớm là tôi trễ giờ mất."],
            ok: ["没事，你也辛苦了。", "No worries, you work hard too.", "Không sao, bạn cũng vất vả rồi."],
            say: [
              ["您辛苦了，一般要等多久啊？", "Hard work, huh? How long do you usually wait?", "Anh vất vả quá, thường phải chờ bao lâu?", "warm"],
              ["外卖这么多，难怪我们的慢。", "With this much delivery, no wonder ours is slow.", "Đơn giao nhiều thế, thảo nào đơn mình chậm.", "direct"],
              ["我帮您也问问店员吧。", "I'll ask the staff for you too.", "Tôi hỏi nhân viên giúp anh luôn.", "warm"],
            ],
          },
        ],
      },
      {
        id: "e6",
        title: ["把饮料分给大家", "Hand out the drinks", "Phát đồ uống cho mọi người"],
        bg: "mx_outside",
        npc: N.classmate,
        hot: MX("mx_outside", "door", "snow_king", "sign"),
        remember: { mixue: { ordered: ["passion", "pearl", "cone"], favoriteBranch: "大学城店" } },
        opts: [
          ["我按杯贴一个个发：小美的果茶不加奶，你的奶茶少冰。", "I'll hand them out by label: Xiaomei's fruit tea, no milk; your milk tea, less ice.", "Mình phát theo nhãn từng ly: trà trái cây không sữa của Tiểu Mỹ, trà sữa ít đá của cậu.", true, ["Checking each 杯贴 as you hand out avoids mix-ups.", "Kiểm tra từng 杯贴 khi phát giúp tránh nhầm."]],
          ["大家看一下自己的对不对。", "Everyone check yours is right.", "Mọi người xem của mình đúng chưa."],
          ["桃桃卖完了，所以给你换成了百香果，可以吗？", "The peach was sold out, so I got you passion-fruit. OK?", "Đào hết rồi nên mình đổi cho cậu chanh dây, được không?"],
        ],
        wrong: [
          ["随便拿吧，反正都差不多。", "Grab any, they're all about the same.", "Lấy đại đi, đằng nào cũng như nhau."],
          ["饮料我都喝了，不好意思。", "I drank all the drinks, sorry.", "Mình uống hết rồi, xin lỗi."],
          ["我们下次去海边吧。", "Let's go to the beach next time.", "Lần sau mình đi biển nhé."],
        ],
        v: [
          { npc: ["回来啦！快分一下，大家都渴死了。", "You're back! Hand them out quick, everyone's dying of thirst.", "Về rồi à! Phát nhanh đi, ai cũng khát khô cả rồi."], ok: ["厉害，一杯都没错！", "Impressive, not a single one wrong!", "Giỏi thật, không sai ly nào!"] },
          {
            npc: ["这么多杯，哪杯是谁的啊？", "So many cups, whose is which?", "Nhiều ly thế, ly nào của ai vậy?"],
            ok: ["好，大家自己再看看杯贴。", "OK, everyone check the labels again.", "Được, mọi người tự xem lại nhãn nhé."],
            say: [
              ["杯贴上都写了，我一杯杯发。", "It's all on the labels, I'll go one by one.", "Nhãn ghi hết rồi, mình phát từng ly.", "direct"],
              ["每人拿到后确认一下。", "Everyone confirm once you've got yours.", "Mọi người nhận xong thì xác nhận nhé.", "direct"],
              ["小美，你的桃桃换成百香果了。", "Xiaomei, your peach became passion-fruit.", "Tiểu Mỹ, đào của cậu đổi thành chanh dây rồi.", "direct"],
            ],
          },
          {
            npc: ["我的奶茶呢？是少冰的吗？", "Where's my milk tea? Is it less ice?", "Trà sữa của mình đâu? Ít đá chứ?"],
            ok: ["靠谱！下次还找你。", "Reliable! I'll ask you again next time.", "Đáng tin! Lần sau lại nhờ cậu."],
            say: [
              ["这杯，杯贴写着少冰。", "This one, the label says less ice.", "Ly này, nhãn ghi ít đá.", "direct"],
              ["你看看，对不对？", "Have a look, is it right?", "Cậu xem đi, đúng không?", "colloquial"],
              ["对，另外小美的换成百香果了。", "Yes, and Xiaomei's became passion-fruit.", "Đúng, còn của Tiểu Mỹ đổi thành chanh dây.", "direct"],
            ],
          },
        ],
      },
    ],
  },
];
