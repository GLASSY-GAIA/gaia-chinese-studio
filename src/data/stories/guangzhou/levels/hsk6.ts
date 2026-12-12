import type { ArcSrc } from "@/data/story/author";
import { G, MEAT, SEA, VEG } from "../zones";

/** HSK 6 · 熟练采购与食材管理 Advanced shopping: a family dinner for eight, then judging quality. */
export const GZM_HSK6: ArcSrc[] = [
  {
    id: "arc1",
    title: ["为家庭聚餐采购", "Shopping for a Family Gathering", "Đi chợ cho bữa tiệc gia đình"],
    summary: ["Eight people for dinner: plan the greens, choose cuts for braising and stir-frying, low-bone fish, scale the quantities and work around a sold-out item.", "Tám người ăn tối: lên kế hoạch rau, chọn thịt để kho và xào, cá ít xương, tính số lượng và xoay xở khi một món hết hàng."],
    events: [
      {
        id: "e1",
        title: ["确定采购需求", "Work out what you need", "Xác định nhu cầu"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("choy_sum", "winter_melon", "lotus_root"),
        remember: { party: 8 },
        opts: [
          ["我们家今天有八个人吃饭。", "There are eight of us eating at home today.", "Hôm nay nhà tôi có tám người ăn cơm.", true, ["Start with the headcount: every vendor sizes your order from it.", "Nói số người trước: người bán nào cũng dựa vào đó để tính lượng."]],
          ["今晚家庭聚餐，八个人，菜要准备多一点。", "Family dinner tonight, eight people, so I need more veg.", "Tối nay họp mặt gia đình, tám người, cần chuẩn bị nhiều rau hơn."],
          ["八个人的话，青菜买几斤比较合适？", "For eight, how many jin of greens makes sense?", "Tám người thì mua mấy cân rau là hợp?"],
        ],
        wrong: [
          ["我们家今天有八只猫吃饭。", "Eight cats are eating at ours today.", "Hôm nay nhà tôi có tám con mèo ăn cơm."],
          ["八个人吃一根葱就够了。", "One spring onion is enough for eight.", "Tám người ăn một cọng hành là đủ."],
          ["聚餐取消了，帮我多买点。", "The dinner's cancelled, so buy me more.", "Bữa tiệc huỷ rồi, mua thêm giúp tôi."],
        ],
        v: [
          { npc: ["哟，老熟人！今天买这么多啊？", "Oh, a familiar face! Buying a lot today?", "Ồ, người quen! Hôm nay mua nhiều thế?"], ok: ["八个人啊，那青菜起码要三四斤。", "Eight people? Then at least three or four jin of greens.", "Tám người à, vậy rau ít nhất ba bốn cân."] },
          { npc: ["家里来客人？", "Guests at home?", "Nhà có khách à?"], ok: ["好，人多就要准备几样不同的菜。", "Right, with a crowd you want a few different dishes.", "Được, đông người thì chuẩn bị vài món khác nhau."] },
          { npc: ["几个人吃饭？", "How many for dinner?", "Mấy người ăn?"], ok: ["明白，我帮你算一下分量。", "Got it, I'll help you work out the amounts.", "Hiểu rồi, để tôi tính giúp lượng."] },
        ],
      },
      {
        id: "e2",
        title: ["规划蔬菜搭配", "Plan the vegetables", "Kết hợp các món rau"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("choy_sum", "bamboo", "tomato"),
        recall: [{ when: "goal", npc: ["除了{goal}，还要几个炒菜吧？", "Besides the {goal}, you'll want a few stir-fries, right?", "Ngoài {goal}, còn cần vài món xào nhỉ?"] }],
        opts: [
          ["这些菜需要搭配起来，不能太单调。", "These dishes need to go together, not be too samey.", "Mấy món này cần kết hợp, không được đơn điệu quá.", true, ["搭配 = combine, pair. 单调 = monotonous.", "搭配 = phối hợp. 单调 = đơn điệu."]],
          ["一个炒的、一个煲汤、一个凉拌，你看怎么配？", "One stir-fry, one soup, one cold dish: how would you pair them?", "Một món xào, một món canh, một món trộn, bạn thấy phối thế nào?"],
          ["颜色和口感都想丰富一点。", "I'd like more variety in colour and texture.", "Tôi muốn màu sắc và độ giòn mềm phong phú hơn."],
        ],
        wrong: [
          ["所有菜都一样最好，八盘白菜。", "All the same is best: eight plates of cabbage.", "Món nào cũng giống nhau là tốt nhất, tám đĩa cải thảo."],
          ["搭配就是搭公交车吗？", "Does dapei mean catching a bus?", "Phối hợp là đi xe buýt à?"],
          ["我不在乎好不好吃。", "I don't care whether it tastes good.", "Tôi không quan tâm ngon hay không."],
        ],
        v: [
          { npc: ["想做几个菜？", "How many dishes?", "Định làm mấy món?"], ok: ["菜心炒一个，西红柿炒蛋一个，春笋焖肉一个，刚好。", "Stir-fried choy sum, tomato and egg, and braised bamboo shoots with pork: perfect.", "Một đĩa cải ngồng xào, một đĩa cà chua trứng, một món măng om thịt, vừa đẹp."] },
          { npc: ["人多菜要多样。", "A crowd needs variety.", "Đông người thì món phải đa dạng."], ok: ["绿的、红的、白的都有，好看又好吃。", "Green, red and white: looks good and tastes good.", "Có xanh, đỏ, trắng, vừa đẹp vừa ngon."] },
          { npc: ["你打算怎么配？", "How will you pair them?", "Bạn định phối thế nào?"], ok: ["有脆的有软的，大家都爱吃。", "Some crisp, some soft: everyone's happy.", "Có giòn có mềm, ai cũng thích."] },
        ],
      },
      {
        id: "e3",
        title: ["采购肉类", "Buy the meat", "Mua thịt"],
        bg: "gzm_meat",
        npc: MEAT,
        hot: G("pork_belly", "lean_pork", "trotters"),
        opts: [
          ["这块肉适合红烧还是清炒？", "Is this cut better braised or stir-fried?", "Miếng thịt này hợp kho hay xào?", true, ["红烧 = red-braise in soy and sugar; 清炒 = plain stir-fry.", "红烧 = kho tàu với xì dầu và đường; 清炒 = xào đơn giản."]],
          ["红烧用五花肉，清炒用瘦肉，对吗？", "Pork belly for braising, lean for stir-frying, right?", "Kho dùng ba chỉ, xào dùng nạc, đúng không?"],
          ["我想做红烧肉，哪块肥瘦比较均匀？", "I'm making braised pork. Which piece has even fat and lean?", "Tôi muốn làm thịt kho, miếng nào nạc mỡ đều?"],
        ],
        wrong: [
          ["这块肉适合当枕头吗？", "Would this cut make a good pillow?", "Miếng thịt này làm gối được không?"],
          ["红烧要放冰淇淋吗？", "Does braised pork need ice cream?", "Kho thịt có cho kem không?"],
          ["我什么肉都不懂，也不想问。", "I don't understand meat and don't want to ask.", "Tôi không hiểu gì về thịt, cũng không muốn hỏi."],
        ],
        v: [
          { npc: ["要做什么菜？", "What are you cooking?", "Nấu món gì?"], ok: ["五花肉红烧最香，瘦肉切片清炒。", "Pork belly is best braised; slice the lean for stir-fries.", "Ba chỉ kho thơm nhất, nạc thái lát để xào."] },
          { npc: ["今天五花很靓。", "The belly's lovely today.", "Ba chỉ hôm nay đẹp lắm."], ok: ["这块三层分明，红烧一流。", "This one's got clear layers, top-notch for braising.", "Miếng này ba lớp rõ ràng, kho tuyệt."] },
          { npc: ["八个人要不少肉。", "Eight people need plenty of meat.", "Tám người cần nhiều thịt đấy."], ok: ["对，红烧两斤，清炒一斤。", "Right, two jin to braise, one to stir-fry.", "Đúng, kho hai cân, xào một cân."] },
        ],
      },
      {
        id: "e4",
        title: ["选择海鲜", "Choose the seafood", "Chọn hải sản"],
        bg: "gzm_seafood",
        npc: SEA,
        hot: G("bass", "shrimp", "crucian"),
        recall: [{ when: "bones:few", npc: ["你怕刺我记得，家里有老人小孩，还是买鲈鱼。", "I remember you mind bones. With elders and kids, go for sea bass.", "Tôi nhớ bạn sợ xương, nhà có người già trẻ nhỏ thì vẫn nên mua cá vược."] }],
        mem: { 0: { bones: "few" } },
        opts: [
          ["有没有刺少一点的鱼？家里有老人和小孩。", "Any fish with fewer bones? There are elders and kids at home.", "Có cá nào ít xương hơn không? Nhà có người già và trẻ nhỏ.", true],
          ["虾要活的，八个人大概要几斤？", "Live shrimp, please. About how many jin for eight?", "Tôm phải sống, tám người khoảng mấy cân?"],
          ["鲈鱼和石斑鱼，哪个更适合请客？", "Sea bass or grouper: which is better for guests?", "Cá vược với cá mú, con nào hợp đãi khách hơn?"],
        ],
        replies: {
          0: ["有，鲈鱼刺少，老人小孩吃都放心。", "Yes, sea bass has few bones; safe for elders and kids.", "Có, cá vược ít xương, người già trẻ nhỏ ăn đều yên tâm."],
          1: ["八个人的话，活虾两斤差不多，白灼一大碟。", "For eight, about two jin of live prawns, one big plate blanched.", "Tám người thì khoảng hai cân tôm sống, luộc một đĩa lớn."],
          2: ["石斑好看但贵，家常请客，鲈鱼就够体面了。", "Grouper looks great but costs more; for a home dinner, sea bass is respectable enough.", "Cá mú đẹp nhưng đắt, mời khách tại nhà thì cá vược là đủ sang."],
        },
        wrong: [
          ["有没有刺多一点的鱼？越多越好。", "Any fish with more bones? The more the better.", "Có cá nào nhiều xương hơn không? Càng nhiều càng tốt."],
          ["鱼可以不放水吗？", "Can the fish do without water?", "Cá không cần nước được không?"],
          ["老人小孩不吃饭。", "Old people and children don't eat.", "Người già trẻ nhỏ không ăn cơm."],
        ],
        v: [
          { npc: ["请客啊？看看今天的鱼。", "Having guests? Look at today's fish.", "Đãi khách à? Xem cá hôm nay đi."], ok: ["鲈鱼刺少，清蒸一条；虾两斤白灼。", "Sea bass has few bones, steam one; two jin of shrimp, blanched.", "Cá vược ít xương, hấp một con; tôm hai cân luộc."] },
          { npc: ["要鱼还是要虾？", "Fish or shrimp?", "Lấy cá hay tôm?"], ok: ["都要的话，一条鱼加两斤虾，够八个人。", "If both, one fish plus two jin of shrimp feeds eight.", "Lấy cả hai thì một con cá thêm hai cân tôm, đủ tám người."] },
          { npc: ["石斑贵一点，但好看。", "Grouper's dearer but looks impressive.", "Cá mú đắt hơn nhưng nhìn sang."], ok: ["家常请客，鲈鱼就够体面了。", "For a family dinner, sea bass is respectable enough.", "Đãi khách trong nhà thì cá vược là đủ tươm tất."] },
        ],
      },
      {
        id: "e5",
        title: ["控制食材分量", "Scale the quantities", "Tính lượng thực phẩm"],
        bg: "gzm_scale",
        npc: MEAT,
        hot: G("pan@ribs", "scale", "jin_chart"),
        prop: { type: "jin_scale", prompt: ["Ribs for eight people: two jin (1 kg). Set the scale to 两斤 and check the total.", "Sườn cho tám người: hai cân (1 kg). Chỉnh cân về 两斤 và xem tổng tiền."], item: "ribs", target: 20 },
        recall: [{ when: "party", npc: ["{party}个人吃饭，排骨我建议两斤。", "{party} people eating: I'd suggest two jin of ribs.", "{party} người ăn, sườn tôi gợi ý hai cân."] }],
        remember: { buy: ["ribs"] },
        opts: [
          ["每种食材大概买多少比较合适？", "Roughly how much of each ingredient should I buy?", "Mỗi loại nên mua khoảng bao nhiêu thì hợp?", true],
          ["排骨来{qty}，够不够八个人？", "{qty} of ribs: enough for eight?", "Sườn lấy {qty}, đủ tám người không?"],
          ["按八个人算，排骨两斤可以吗？", "Working on eight people, is two jin of ribs OK?", "Tính tám người, sườn hai cân được không?"],
        ],
        wrong: [
          ["八个人吃，一两排骨就够了吧。", "For eight, one liang of ribs is enough, surely.", "Tám người ăn, một lạng sườn là đủ nhỉ."],
          ["分量越多越好，买二十斤。", "The more the better, twenty jin.", "Càng nhiều càng tốt, mua hai mươi cân."],
          ["我不想算，你随便给我。", "I don't want to work it out, give me whatever.", "Tôi không muốn tính, đưa đại cho tôi."],
        ],
        v: [
          { npc: ["排骨要多少？", "How many ribs?", "Lấy bao nhiêu sườn?"], ok: ["两斤，煲汤加一道椒盐排骨，刚好。", "Two jin: soup plus a salt-and-pepper ribs dish, just right.", "Hai cân, nấu canh thêm một món sườn rang muối, vừa đủ."] },
          { npc: ["人多不能买少了。", "With a crowd, don't under-buy.", "Đông người không được mua ít."], ok: ["两斤，五十六块。", "Two jin, fifty-six kuai.", "Hai cân, năm mươi sáu tệ."] },
          { npc: ["我来称，你看着。", "I'll weigh it, you watch.", "Tôi cân, bạn xem nhé."], ok: ["刚好两斤，一公斤。", "Exactly two jin, one kilo.", "Vừa đúng hai cân, một ký."] },
        ],
      },
      {
        id: "e6",
        title: ["协调不同摊位", "Work around a sold-out item", "Xoay xở khi hết hàng"],
        bg: "gzm_veg",
        npc: VEG,
        mood: "surprised",
        hot: G("bamboo", "lotus_root", "radish"),
        opts: [
          ["如果这个没有了，有没有类似的替代品？", "If this is gone, is there something similar instead?", "Nếu món này hết, có món tương tự thay thế không?", true, ["类似的替代品 = a similar substitute.", "类似的替代品 = món thay thế tương tự."]],
          ["春笋卖完了？那换成莲藕可以吗？", "Bamboo shoots sold out? Could I use lotus root instead?", "Măng xuân hết rồi à? Đổi sang củ sen được không?"],
          ["别的摊位还有吗？", "Do other stalls still have it?", "Sạp khác còn không?"],
        ],
        replies: {
          2: ["你去对面阿婆那儿看看，可能还有。", "Try the auntie's stall opposite; she might have some.", "Bạn qua sạp bà cụ đối diện xem, có thể còn."],
        },
        wrong: [
          ["没有了就等明年吧，我不吃了。", "If it's gone, I'll wait until next year and not eat.", "Hết rồi thì đợi sang năm, tôi không ăn nữa."],
          ["替代品就是假货。", "Substitutes are fakes.", "Đồ thay thế là hàng giả."],
          ["没有春笋，那我买一辆车。", "No bamboo shoots? Then I'll buy a car.", "Không có măng thì tôi mua một chiếc xe."],
        ],
        v: [
          { npc: ["不好意思，春笋早上就卖完了。", "Sorry, the bamboo shoots sold out this morning.", "Xin lỗi, măng xuân sáng nay bán hết rồi."], ok: ["莲藕也脆，焖肉一样好吃。", "Lotus root's crunchy too; braised with pork it's just as good.", "Củ sen cũng giòn, om thịt cũng ngon như vậy."] },
          { npc: ["哎呀，今天没货了。", "Oh dear, none today.", "Ôi, hôm nay hết hàng rồi."], ok: ["萝卜焖肉也不错，便宜又入味。", "Braised radish with pork is good too: cheap and soaks up flavour.", "Củ cải om thịt cũng ngon, rẻ lại thấm."] },
          { npc: ["这个没了。", "This one's gone.", "Cái này hết rồi."], ok: ["你去对面阿婆那儿看看，可能还有。", "Try the old lady's stall opposite, she might have some.", "Bạn qua sạp bà cụ đối diện xem, có thể còn."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["选择优质食材", "Selecting Quality Ingredients", "Chọn thực phẩm chất lượng"],
    summary: ["Ask where things come from, judge a live fish, compare cuts, learn storage tips and choose quality over the lowest price.", "Hỏi nguồn gốc, đánh giá cá sống, so sánh phần thịt, học cách bảo quản và chọn chất lượng hơn giá rẻ nhất."],
    events: [
      {
        id: "e1",
        title: ["了解食材来源", "Ask about origin", "Tìm hiểu nguồn gốc"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("choy_sum", "water_spinach", "corn"),
        opts: [
          ["这个是哪里产的？今天到货的吗？", "Where's this from? Did it arrive today?", "Cái này sản xuất ở đâu? Hôm nay mới về à?", true, ["产 = produced. 到货 = goods arrived. Both are everyday market words.", "产 = sản xuất. 到货 = hàng về. Đều là từ dùng hằng ngày ở chợ."]],
          ["菜心是本地的还是外地运来的？", "Is the choy sum local or brought in from elsewhere?", "Cải ngồng là của địa phương hay chở từ nơi khác đến?"],
          ["几点进的货？", "What time did the stock come in?", "Mấy giờ nhập hàng?"],
        ],
        wrong: [
          ["这个是哪里产的？火星吗？", "Where's this from? Mars?", "Cái này sản xuất ở đâu? Sao Hoả à?"],
          ["到货是什么意思？我不想知道。", "What does daohuo mean? I don't want to know.", "到货 nghĩa là gì? Tôi không muốn biết."],
          ["产地不重要，颜色最重要。", "Origin doesn't matter, colour is everything.", "Nơi sản xuất không quan trọng, màu sắc mới quan trọng."],
        ],
        v: [
          { npc: ["今天看点什么？", "What are you looking at today?", "Hôm nay xem gì?"], ok: ["本地的，增城那边，早上四点到的。", "Local, from Zengcheng, arrived at four this morning.", "Hàng địa phương, bên Tăng Thành, bốn giờ sáng về."] },
          { npc: ["这批菜很好。", "This batch is very good.", "Lô rau này rất tốt."], ok: ["今天到货，你看叶子都挺着。", "Arrived today; look, the leaves are standing up.", "Hôm nay về, xem lá còn đứng thẳng."] },
          { npc: ["你挺讲究的嘛。", "You're particular, aren't you.", "Bạn kỹ tính nhỉ."], ok: ["本地菜心最好吃，外地的运过来就不嫩了。", "Local choy sum is best; shipped-in stuff isn't as tender.", "Cải ngồng địa phương ngon nhất, chở từ xa về không còn non."] },
        ],
      },
      {
        id: "e2",
        title: ["判断新鲜程度", "Judge freshness", "Đánh giá độ tươi"],
        bg: "gzm_seafood",
        npc: SEA,
        hot: G("bass", "tank", "grouper"),
        recall: [{ when: "bones:few", npc: ["还是要鲈鱼吧？刺少的我都记得。", "Sea bass again? I remember you like few bones.", "Vẫn lấy cá vược chứ? Ít xương tôi nhớ mà."] }],
        opts: [
          ["怎么判断这个鱼新不新鲜？", "How do you tell if this fish is fresh?", "Làm sao biết con cá này tươi hay không?", true],
          ["眼睛亮、鳃是红的，就新鲜吗？", "Bright eyes and red gills mean fresh?", "Mắt sáng, mang đỏ là tươi à?"],
          ["这条游得很有劲，是不是更新鲜？", "This one swims strongly: is it fresher?", "Con này bơi khoẻ, có phải tươi hơn không?"],
        ],
        wrong: [
          ["鱼会唱歌就是新鲜的。", "If the fish sings, it's fresh.", "Cá biết hát là tươi."],
          ["新鲜不新鲜看价格就知道。", "You can tell freshness from the price alone.", "Tươi hay không nhìn giá là biết."],
          ["我只买已经不动的鱼。", "I only buy fish that have stopped moving.", "Tôi chỉ mua cá đã nằm im."],
        ],
        v: [
          { npc: ["自己挑还是我帮你？", "Pick it yourself or shall I?", "Tự chọn hay để tôi chọn giúp?"], ok: ["看眼睛，要亮；看鳃，要红；按一下，要有弹性。", "Eyes bright, gills red, and the flesh springs back when pressed.", "Mắt phải sáng, mang phải đỏ, ấn vào thịt phải đàn hồi."] },
          { npc: ["这缸都是今早到的。", "This whole tank came this morning.", "Cả bể này sáng nay mới về."], ok: ["游得快、鳞片完整的最新鲜。", "Fast swimmers with intact scales are freshest.", "Bơi nhanh, vảy còn nguyên là tươi nhất."] },
          { npc: ["你懂行啊。", "You know your stuff.", "Bạn rành nghề nhỉ."], ok: ["对，眼睛浑的就不要买。", "Right, don't buy if the eyes are cloudy.", "Đúng, mắt đục thì đừng mua."] },
        ],
      },
      {
        id: "e3",
        title: ["选择合适的肉", "Compare cuts", "Chọn phần thịt phù hợp"],
        bg: "gzm_meat",
        npc: MEAT,
        hot: G("lean_pork", "pork_belly", "pork_bones"),
        opts: [
          ["这两个部位有什么区别？", "What's the difference between these two cuts?", "Hai phần này khác nhau thế nào?", true],
          ["梅花肉和里脊哪个更嫩？", "Pork shoulder or tenderloin: which is more tender?", "Nạc vai với thăn, cái nào mềm hơn?"],
          ["做叉烧应该用哪个部位？", "Which cut should I use for char siu?", "Làm xá xíu nên dùng phần nào?"],
        ],
        wrong: [
          ["这两个部位哪个会说英语？", "Which of these cuts speaks English?", "Phần nào biết nói tiếng Anh?"],
          ["部位都一样，你随便切。", "All cuts are the same, cut whatever.", "Phần nào cũng như nhau, cắt đại đi."],
          ["我不要肉，我要骨头里的肉的骨头。", "I want the bone of the meat in the bone.", "Tôi muốn xương của thịt trong xương."],
        ],
        v: [
          { npc: ["你要哪块？", "Which piece?", "Lấy miếng nào?"], ok: ["这块有点肥，炖着香；那块瘦，炒着嫩。", "This one's a bit fatty, fragrant stewed; that one's lean, tender stir-fried.", "Miếng này hơi mỡ, hầm thơm; miếng kia nạc, xào mềm."] },
          { npc: ["两块价钱差不多。", "The two are about the same price.", "Hai miếng giá gần như nhau."], ok: ["梅花肉肥瘦相间，做叉烧最好。", "Shoulder is marbled: best for char siu.", "Nạc vai xen mỡ, làm xá xíu ngon nhất."] },
          { npc: ["看你怎么做。", "Depends how you cook it.", "Tuỳ bạn nấu thế nào."], ok: ["里脊最嫩，但是不耐煮。", "Tenderloin's the most tender but doesn't take long cooking.", "Thăn mềm nhất nhưng không chịu được nấu lâu."] },
        ],
      },
      {
        id: "e4",
        title: ["询问保存方式", "Ask how to store it", "Hỏi cách bảo quản"],
        bg: "gzm_meat",
        npc: MEAT,
        hot: G("pork", "ribs", "c1@eco_bag"),
        opts: [
          ["买回去需要怎么保存？", "How should I store it once I get home?", "Mua về cần bảo quản thế nào?", true],
          ["放冰箱冷藏可以放几天？", "How many days will it keep in the fridge?", "Để ngăn mát tủ lạnh được mấy ngày?"],
          ["要不要分成小份冷冻？", "Should I split it into portions and freeze it?", "Có nên chia thành phần nhỏ rồi cấp đông không?"],
        ],
        wrong: [
          ["买回去放在太阳下面就行吧。", "I'll just leave it in the sun at home, right?", "Mua về để ngoài nắng là được nhỉ."],
          ["保存是一种运动吗？", "Is storing a sport?", "Bảo quản là một môn thể thao à?"],
          ["冰箱是用来放衣服的。", "The fridge is for clothes.", "Tủ lạnh là để đựng quần áo."],
        ],
        v: [
          { npc: ["今天吃不完吧？", "You won't finish it today, will you?", "Hôm nay ăn không hết nhỉ?"], ok: ["今天吃的放冷藏，明天以后的分小袋冷冻。", "Chill what you'll eat today; bag the rest in portions and freeze.", "Phần ăn hôm nay để ngăn mát, phần mai trở đi chia túi nhỏ cấp đông."] },
          { npc: ["天热，肉要早点放冰箱。", "It's hot; get the meat in the fridge soon.", "Trời nóng, thịt phải sớm cho vào tủ lạnh."], ok: ["冷藏一两天，冷冻一个月没问题。", "A day or two chilled, a month frozen, no problem.", "Ngăn mát một hai ngày, cấp đông một tháng không sao."] },
          { npc: ["要不要给你多一个袋子？", "Want an extra bag?", "Có cần thêm túi không?"], ok: ["分开装，回去直接放冰箱。", "Packed separately, straight into the fridge at home.", "Đựng riêng, về là cho thẳng vào tủ lạnh."] },
        ],
      },
      {
        id: "e5",
        title: ["讨论烹饪用途", "Match cut to dish", "Bàn về cách dùng"],
        bg: "gzm_meat",
        npc: MEAT,
        hot: G("chicken", "pork_bones", "lean_pork"),
        opts: [
          ["这个适合清蒸还是煲汤？", "Is this better steamed or in soup?", "Cái này hợp hấp hay nấu canh?", true],
          ["鸡肉清蒸好，还是煲汤好？", "Is chicken better steamed or in soup?", "Thịt gà hấp ngon hay nấu canh ngon?"],
          ["猪骨只能煲汤吗？", "Are pork bones only for soup?", "Xương heo chỉ nấu canh thôi à?"],
        ],
        wrong: [
          ["这个适合送给老师吗？", "Is this a good present for my teacher?", "Cái này tặng thầy giáo được không?"],
          ["清蒸和煲汤是一样的。", "Steaming and soup are the same.", "Hấp và nấu canh là như nhau."],
          ["我不做饭，问问而已，再见。", "I don't cook, just asking, bye.", "Tôi không nấu, chỉ hỏi thôi, tạm biệt."],
        ],
        v: [
          { npc: ["这只鸡很不错。", "This chicken's very good.", "Con gà này ngon lắm."], ok: ["走地鸡适合白切或者清蒸，煲汤有点浪费。", "Free-range chicken suits white-cut or steaming; it's a waste in soup.", "Gà thả vườn hợp luộc hoặc hấp, nấu canh hơi phí."] },
          { npc: ["猪骨很便宜。", "Pork bones are cheap.", "Xương heo rẻ lắm."], ok: ["猪骨就是煲汤的，熬粥也行。", "Pork bones are for soup; congee works too.", "Xương heo là để nấu canh, nấu cháo cũng được."] },
          { npc: ["你要做什么菜？", "What are you making?", "Bạn nấu món gì?"], ok: ["瘦肉可以清蒸，也能煲汤，看你。", "Lean pork can be steamed or go in soup, up to you.", "Thịt nạc hấp được, nấu canh cũng được, tuỳ bạn."] },
        ],
      },
      {
        id: "e6",
        title: ["做出购买决定", "Decide what to buy", "Quyết định mua"],
        bg: "gzm_seafood",
        npc: SEA,
        hot: G("grouper", "bass", "shrimp"),
        remember: { buy: ["bass"] },
        opts: [
          ["我更看重品质，不一定要买最便宜的。", "I care more about quality; it doesn't have to be the cheapest.", "Tôi coi trọng chất lượng hơn, không nhất thiết mua cái rẻ nhất.", true, ["看重 = value, care about. A clear way to state your priority.", "看重 = coi trọng. Cách nói rõ ưu tiên của bạn."]],
          ["贵一点没关系，要最新鲜的那条。", "A bit pricier is fine; I want the freshest one.", "Đắt hơn chút không sao, lấy con tươi nhất."],
          ["请客嘛，就这条吧。", "It's for guests, so this one.", "Đãi khách mà, lấy con này."],
        ],
        wrong: [
          ["我更看重价格，品质无所谓，要死鱼。", "I care about price, not quality: dead fish, please.", "Tôi coi trọng giá, chất lượng mặc kệ, lấy cá chết."],
          ["品质是一个人吗？", "Is quality a person?", "Chất lượng là một người à?"],
          ["我什么都不买，但你要送我。", "I'm buying nothing, but you give it to me.", "Tôi không mua gì nhưng bạn phải tặng tôi."],
        ],
        v: [
          { npc: ["这条贵点，那条便宜点。", "This one's dearer, that one's cheaper.", "Con này đắt hơn, con kia rẻ hơn."], ok: ["识货！这条最生猛，我给你处理好。", "You know your stuff! This is the liveliest; I'll clean it for you.", "Biết hàng đấy! Con này khoẻ nhất, tôi làm sạch cho."] },
          { npc: ["想好要哪条了吗？", "Decided which one?", "Chọn được con nào chưa?"], ok: ["好鱼值这个价，你放心。", "A good fish is worth it, trust me.", "Cá ngon đáng giá này, bạn yên tâm."] },
          { npc: ["便宜的也不错哦。", "The cheap one's not bad, you know.", "Con rẻ cũng không tệ đâu."], ok: ["明白，请客要体面。", "Understood: guests deserve the best.", "Hiểu rồi, đãi khách phải tươm tất."] },
        ],
      },
    ],
  },
];
