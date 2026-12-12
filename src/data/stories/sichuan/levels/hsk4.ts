import type { ArcScenes } from "../author";
import { JIE, LIU, UNCLE, WANG, ZHOU } from "../world";

/**
 * HSK 4 · 第一次探索四川街头美食. 小林 has just moved to Chengdu: famous snacks with 小王, a
 * breakfast queue near Sichuan University, and a Friday night at 抚琴夜市. Short, useful sentences:
 * ordering, asking about spice, saying what you like.
 */
export const SC_HSK4: ArcScenes[] = [
  {
    id: "arc1",
    title: ["寻找成都特色小吃", "Discovering Chengdu's famous snacks", "Đi tìm món ăn vặt đặc sắc Thành Đô"],
    summary: ["Saturday afternoon with 小王: tourist streets or neighbourhood shops? Then 担担面, 麻 vs 辣 and 钟水饺 at 老周's noodle shop.", "Chiều thứ Bảy cùng 小王: phố du lịch hay quán trong khu dân cư? Rồi mì đam đam, tê và cay, sủi cảo họ Chung ở quán 老周."],
    events: [
      {
        id: "e1",
        title: ["今天吃什么？", "Where should we eat?", "Hôm nay ăn gì?"],
        bg: "sc_noodle_shop",
        npc: WANG,
        hot: ["lantern", "sign", "menu"],
        vocab: ["小吃", "特色", "美食街", "推荐", "附近", "地道", "选择"],
        note: ["Asking for a local's pick (你推荐…) is the fastest way to good food in Chengdu.", "Hỏi người địa phương gợi ý (你推荐…) là cách nhanh nhất để ăn ngon ở Thành Đô."],
        wrong: ["我们去吃汉堡吧，成都菜太麻烦了。", "Let's get burgers; Chengdu food is too much trouble.", "Mình đi ăn hamburger đi, món Thành Đô phiền quá."],
        t: [
          [
            [
              ["小林，宽窄巷子人多，小吃也多；奎星楼街是本地人去的。你想去哪儿？", "Xiao Lin, Kuanzhai Alley is crowded with lots of snacks; Kuixinglou Street is where locals go. Where do you want to go?", "Tiểu Lâm, Khoan Trách Hạng đông người, nhiều đồ ăn vặt; phố Khuê Tinh Lâu là chỗ người địa phương đi. Cậu muốn đi đâu?"],
              ["要得！那我们就去吃地道的，跟我走。", "Great! Then let's go for the real thing. Follow me.", "Được đó! Vậy mình đi ăn món chuẩn vị, theo tớ."],
              [
                ["我想吃地道的，你推荐附近哪家？", "I want the authentic stuff. Which place nearby do you recommend?", "Tớ muốn ăn món chuẩn vị, cậu gợi ý quán nào gần đây?"],
                ["去本地人常去的地方吧，我想试试特色小吃。", "Let's go where locals go; I want to try the local snacks.", "Đi chỗ người địa phương hay đi đi, tớ muốn thử món đặc sắc."],
                ["宽窄巷子可以看看，但吃饭还是去奎星楼街吧。", "We can look around Kuanzhai Alley, but let's eat on Kuixinglou Street.", "Khoan Trách Hạng thì dạo xem, còn ăn thì ra phố Khuê Tinh Lâu nhé."],
              ],
            ],
            [
              ["周末了，想吃点成都小吃不？游客街和老街，你选一个。", "It's the weekend. Fancy some Chengdu snacks? Tourist street or old street, you pick.", "Cuối tuần rồi, muốn ăn đồ vặt Thành Đô không? Phố du lịch hay phố cũ, cậu chọn đi."],
              ["好嘞，老街那边有家面馆，开了好多年了。", "Right, there's a noodle shop on the old street that's been open for years.", "Được, bên phố cũ có quán mì mở lâu lắm rồi."],
              [
                ["选老街吧，我想吃本地人真正爱吃的。", "The old street; I want what locals really love.", "Chọn phố cũ đi, tớ muốn ăn món người địa phương thật sự thích."],
                ["你是成都人，听你的，带我去地道的店。", "You're the Chengdu native, your call. Take me somewhere authentic.", "Cậu là người Thành Đô, nghe cậu, dẫn tớ đi quán chuẩn vị."],
                ["游客街太挤了，我们去附近的小店吧。", "The tourist street is too packed; let's try a little shop nearby.", "Phố du lịch đông quá, mình đi quán nhỏ gần đây đi."],
              ],
            ],
            [
              ["成都好吃的太多了，第一次的话，你想去热闹的地方还是安静点的？", "Chengdu has so much good food. For a first time, somewhere lively or somewhere quieter?", "Thành Đô nhiều món ngon lắm. Lần đầu thì cậu muốn chỗ náo nhiệt hay yên tĩnh hơn?"],
              ["懂了，安静的小店味道才稳，走！", "Got it. Quiet little shops have the steadiest flavour. Let's go!", "Hiểu rồi, quán nhỏ yên tĩnh thì vị mới ổn định, đi thôi!"],
              [
                ["安静点的吧，最好是开了很多年的老店。", "Quieter, ideally an old shop that's been open for years.", "Yên tĩnh hơn đi, tốt nhất là quán lâu năm."],
                ["我更想去当地人排队的小店。", "I'd rather go to a small shop where locals queue.", "Tớ muốn đến quán nhỏ người địa phương xếp hàng hơn."],
                ["热闹的地方下次去，今天想吃点地道的。", "Lively places next time; today I want something authentic.", "Chỗ náo nhiệt để lần sau, hôm nay muốn ăn chuẩn vị."],
              ],
            ],
          ],
          [
            [
              ["前面那家就是老周的面馆，他家担担面很有名。你能吃辣吗？", "That's 老周's noodle shop up ahead; his dan dan noodles are famous. Can you handle spice?", "Quán phía trước là quán mì của 老周, mì đam đam nhà ông nổi tiếng lắm. Cậu ăn cay được không?"],
              ["没事，点微辣就行，老周人很好。", "No problem, just order mild. 老周 is lovely.", "Không sao, gọi ít cay là được, 老周 tốt bụng lắm."],
              [
                ["能吃一点，但不太能吃很辣的。", "A bit, but not very spicy food.", "Ăn được chút chút, nhưng không ăn được cay lắm."],
                ["我会试试，不行就点微辣。", "I'll try; if not, I'll order mild.", "Tớ sẽ thử, không được thì gọi ít cay."],
              ],
            ],
            [
              ["到了！这家店开了快五十年了。你吃辣怎么样？", "Here we are! This shop has been open almost fifty years. How are you with spice?", "Đến rồi! Quán này mở gần năm mươi năm rồi. Cậu ăn cay thế nào?"],
              ["那就从微辣开始，慢慢来。", "Then start with mild and take it slow.", "Vậy bắt đầu từ ít cay, từ từ thôi."],
              [
                ["一般般，我老家的菜也辣，但是不麻。", "So-so. Food back home is spicy too, but not numbing.", "Bình thường, món quê tớ cũng cay nhưng không tê."],
                ["我怕太辣，先少一点吧。", "I'm afraid it's too hot; a little less first.", "Tớ sợ cay quá, trước tiên ít thôi."],
              ],
            ],
            [
              ["就是这家！先问问你，辣椒你受得了吗？", "This is the one! First, can you take chili?", "Chính quán này! Hỏi trước nhé, cậu chịu được ớt không?"],
              ["行，等会儿跟老板说少放点辣椒。", "OK, we'll tell the boss to go easy on the chili.", "Được, lát nữa bảo ông chủ cho ít ớt."],
              [
                ["受得了一点点，太辣的不行。", "A little; not too hot.", "Chịu được chút xíu, cay quá thì không."],
                ["我想挑战一下，但是先别太辣。", "I want to challenge myself, but not too hot to start.", "Tớ muốn thử thách, nhưng đừng cay quá lúc đầu."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["第一次吃担担面", "Trying Chengdu dan dan noodles", "Lần đầu ăn mì đam đam"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["dandan", "chili_oil", "pepper", "pot"],
        vocab: ["担担面", "辣椒油", "花椒", "肉末", "香味", "麻", "辣"],
        prop: { type: "flavor_spice_profiler", prompt: ["Set your bowl of 担担面: 微辣 (mild) and less 花椒.", "Chỉnh bát mì đam đam: 微辣 (ít cay) và ít hoa tiêu."], goal: { dish: "担担面", la: 1, ma: 1 } },
        note: ["微辣 + 少放花椒 is the standard way to order gently; 老板 is how you address any owner.", "微辣 + 少放花椒 là cách gọi nhẹ nhàng chuẩn; gọi chủ quán là 老板."],
        wrong: ["老板，我要一碗不放面的担担面。", "Boss, a bowl of dan dan noodles without the noodles.", "Ông chủ, cho một bát mì đam đam không có mì."],
        t: [
          [
            [
              ["来了，吃点啥子？我们家担担面是招牌，要几辣？", "Hi there, what'll it be? Our dan dan noodles are the house speciality. How spicy?", "Đến rồi à, ăn gì nào? Mì đam đam là món đặc trưng nhà tôi, cay mấy độ?"],
              ["好嘞，一碗担担面，马上来！", "Right, one dan dan noodles, coming right up!", "Được, một bát mì đam đam, có ngay!"],
              [
                ["老板，来一碗担担面，{dish}，谢谢！", "Boss, one bowl of dan dan noodles, {dish}, thanks!", "Ông chủ, cho một bát mì đam đam, {dish}, cảm ơn!"],
                ["一碗担担面，微辣就行。", "One dan dan noodles, mild is fine.", "Một bát mì đam đam, ít cay là được."],
                ["我第一次吃，辣椒和花椒都少放一点。", "It's my first time; go easy on both the chili and the pepper.", "Lần đầu tôi ăn, ớt và hoa tiêu đều cho ít thôi."],
              ],
            ],
            [
              ["第一次来吧？担担面要不要？辣度你自己说。", "First time here, right? Dan dan noodles? You tell me how spicy.", "Cậu lần đầu tới hả? Ăn mì đam đam không? Độ cay cậu tự nói."],
              ["要得，照你说的做，稍等哈。", "Sure, just as you said. One moment.", "Được, làm đúng như cậu nói, đợi chút nhé."],
              [
                ["要一碗，麻烦{dish}。", "One bowl, please: {dish}.", "Cho một bát, phiền {dish}."],
                ["担担面一碗，别太辣。", "One dan dan noodles, not too spicy.", "Một bát mì đam đam, đừng cay quá."],
                ["给我来一碗，花椒少一点。", "Give me a bowl, less Sichuan pepper.", "Cho tôi một bát, ít hoa tiêu thôi."],
              ],
            ],
            [
              ["欢迎欢迎！今天想吃啥？担担面卖得最好。", "Welcome! What would you like today? Dan dan noodles sell best.", "Chào mừng! Hôm nay muốn ăn gì? Mì đam đam bán chạy nhất."],
              ["没问题，这个口味刚刚好。", "No problem, that flavour is just right.", "Không thành vấn đề, vị này vừa đẹp."],
              [
                ["那就来一碗担担面吧，{dish}。", "Then one dan dan noodles, {dish}.", "Vậy cho một bát mì đam đam, {dish}."],
                ["我要招牌担担面，微辣。", "The signature dan dan noodles, mild.", "Tôi lấy mì đam đam đặc trưng, ít cay."],
                ["听说你们家担担面很有名，来一碗。", "I heard your dan dan noodles are famous. One bowl.", "Nghe nói mì đam đam quán nổi tiếng lắm, cho một bát."],
              ],
            ],
          ],
          [
            [
              ["面来了！拌匀了再吃，肉末和辣椒油都在下面。味道咋样？", "Here are your noodles! Mix them first; the minced pork and chili oil are at the bottom. How does it taste?", "Mì đây! Trộn đều rồi ăn, thịt băm và dầu ớt ở dưới. Vị thế nào?"],
              ["哈哈，好吃就常来！", "Ha, if you like it, come often!", "Ha ha, ngon thì hay đến nhé!"],
              [
                ["好香啊！有点麻，但是很好吃。", "So fragrant! A little numbing, but delicious.", "Thơm quá! Hơi tê, nhưng rất ngon."],
                ["肉末很香，辣得刚刚好。", "The minced pork is fragrant and the heat is just right.", "Thịt băm thơm, cay vừa phải."],
              ],
            ],
            [
              ["先拌一拌！底下有肉末。吃得惯不？", "Stir it first! There's minced pork underneath. Are you getting used to it?", "Trộn đi đã! Dưới có thịt băm. Ăn quen không?"],
              ["吃得惯就好，下次可以试试中辣。", "Good. Next time you could try medium.", "Quen là tốt, lần sau thử cay vừa xem."],
              [
                ["吃得惯，这个香味我很喜欢。", "Yes, I love this aroma.", "Quen ạ, tôi rất thích mùi thơm này."],
                ["很好吃，就是舌头有点麻。", "Delicious, my tongue's just a bit numb.", "Rất ngon, chỉ là lưỡi hơi tê."],
              ],
            ],
            [
              ["尝尝嘛，觉得怎么样？", "Go on, try it. What do you think?", "Nếm thử đi, thấy sao?"],
              ["这就是我们成都的味道！", "That's the taste of Chengdu!", "Đó chính là vị Thành Đô của chúng tôi!"],
              [
                ["太好吃了！辣椒油特别香。", "So good! The chili oil is especially fragrant.", "Ngon quá! Dầu ớt thơm đặc biệt."],
                ["又麻又辣，但我很喜欢。", "Numbing and spicy, but I love it.", "Vừa tê vừa cay, nhưng tôi rất thích."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["麻和辣有什么区别？", "The difference between 麻 and 辣", "Tê và cay khác nhau thế nào?"],
        bg: "sc_noodle_shop",
        npc: WANG,
        hot: ["pepper", "chili_oil", "dandan"],
        vocab: ["麻辣", "刺激", "舌头", "味道", "感觉", "香料", "辣味"],
        note: ["Describe sensations with 感觉 + adjective: 舌头感觉麻麻的.", "Tả cảm giác bằng 感觉 + tính từ: 舌头感觉麻麻的."],
        wrong: ["麻就是很甜的意思。", "麻 means very sweet.", "麻 nghĩa là rất ngọt."],
        t: [
          [
            [
              ["你刚才说舌头有点怪？那是花椒的麻。你觉得麻和辣有什么不一样？", "You said your tongue felt odd? That's the numbing from 花椒. How is 麻 different from 辣 to you?", "Cậu vừa bảo lưỡi hơi lạ? Đó là vị tê của hoa tiêu. Cậu thấy tê và cay khác nhau ra sao?"],
              ["对头！辣是辣椒，麻是花椒，川菜就是这两个一起。", "Exactly! 辣 is chili, 麻 is Sichuan pepper; Sichuan food puts the two together.", "Chuẩn! Cay là ớt, tê là hoa tiêu, món Tứ Xuyên kết hợp cả hai."],
              [
                ["辣是热热的，麻是舌头一跳一跳的感觉。", "辣 feels hot; 麻 is a tingling, jumping feeling on the tongue.", "Cay là nóng nóng, tê là cảm giác lưỡi giật giật."],
                ["辣的感觉很刺激，麻的感觉有点像过电。", "辣 is fiery; 麻 is a bit like an electric buzz.", "Cay thì kích thích, tê thì hơi giống bị điện giật nhẹ."],
                ["辣是辣椒的味道，麻是花椒的味道吧？", "辣 comes from chili and 麻 from Sichuan pepper, right?", "Cay là vị của ớt, tê là vị của hoa tiêu phải không?"],
              ],
            ],
            [
              ["哈哈，你在摸嘴巴！这就是麻。跟辣比起来，你觉得怎么样？", "Ha, you're touching your lips! That's 麻. Compared with 辣, how does it feel?", "Ha ha, cậu đang sờ miệng kìa! Đó là tê. So với cay thì cậu thấy sao?"],
              ["说得好！麻不是疼，是一种香料的感觉。", "Well put! 麻 isn't pain; it's a spice sensation.", "Nói hay lắm! Tê không phải đau, là cảm giác của gia vị."],
              [
                ["麻不太辣，但是嘴巴一直在跳。", "麻 isn't really hot, but my mouth keeps buzzing.", "Tê không cay lắm, nhưng miệng cứ rần rần."],
                ["辣是烧，麻是震，很奇怪但很香。", "辣 burns, 麻 vibrates. Strange but fragrant.", "Cay là bỏng, tê là rung, lạ mà thơm."],
                ["我第一次有这种感觉，舌头麻麻的。", "First time I've felt this; my tongue's tingly.", "Lần đầu tớ có cảm giác này, lưỡi tê tê."],
              ],
            ],
            [
              ["很多外国朋友分不清麻和辣。你来说说？", "Lots of foreign friends can't tell 麻 from 辣. You explain?", "Nhiều bạn nước ngoài không phân biệt được tê và cay. Cậu nói thử?"],
              ["厉害，你已经懂川菜的一半了！", "Impressive, you already get half of Sichuan food!", "Giỏi đấy, cậu đã hiểu nửa món Tứ Xuyên rồi!"],
              [
                ["辣让我出汗，麻让我的舌头没感觉。", "辣 makes me sweat; 麻 makes my tongue go numb.", "Cay làm tớ đổ mồ hôi, tê làm lưỡi mất cảm giác."],
                ["麻来自花椒，辣来自辣椒，对吧？", "麻 is from Sichuan pepper and 辣 from chili, right?", "Tê từ hoa tiêu, cay từ ớt, đúng không?"],
                ["辣味是火，麻味像小电流。", "Heat is fire; numbing is like a little current.", "Vị cay là lửa, vị tê như dòng điện nhỏ."],
              ],
            ],
          ],
          [
            [
              ["那你更喜欢麻还是辣？", "So which do you like more, 麻 or 辣?", "Vậy cậu thích tê hay cay hơn?"],
              ["慢慢吃，你会爱上麻的。", "Keep eating, you'll fall for 麻.", "Ăn từ từ, cậu sẽ mê vị tê thôi."],
              [
                ["我更喜欢辣，麻还要慢慢习惯。", "I prefer 辣; I still need to get used to 麻.", "Tớ thích cay hơn, tê thì phải quen từ từ."],
                ["都喜欢，一起吃的时候最香。", "Both; together they're most fragrant.", "Thích cả hai, ăn chung thì thơm nhất."],
              ],
            ],
            [
              ["要是只能选一个，麻还是辣？", "If you could only pick one, 麻 or 辣?", "Nếu chỉ chọn một, tê hay cay?"],
              ["哈哈，以后带你吃更麻的！", "Ha, I'll take you for something even more numbing!", "Ha ha, sau này dẫn cậu ăn món tê hơn!"],
              [
                ["选辣吧，我从小就习惯吃辣。", "辣. I've been used to chili since I was little.", "Chọn cay đi, tớ quen ăn cay từ nhỏ."],
                ["我选麻，这个感觉很新鲜。", "麻. That sensation is so new.", "Tớ chọn tê, cảm giác này mới lạ."],
              ],
            ],
            [
              ["你觉得哪个更刺激？", "Which one feels more intense?", "Cậu thấy cái nào kích thích hơn?"],
              ["对，刚开始都是这样。", "Right, it's like that at the start.", "Đúng rồi, lúc đầu ai cũng vậy."],
              [
                ["麻更刺激，因为我以前没吃过。", "麻, because I'd never had it before.", "Tê kích thích hơn, vì trước đây tớ chưa ăn bao giờ."],
                ["辣更刺激，我现在一直在喝水。", "辣. I can't stop drinking water.", "Cay hơn, giờ tớ cứ uống nước suốt."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["品尝钟水饺", "Trying Zhong Shui Jiao", "Nếm sủi cảo họ Chung"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["dumplings", "chili_oil", "vinegar"],
        vocab: ["饺子", "酱汁", "蒜泥", "甜味", "咸味", "比较", "特色"],
        note: ["Comparing with home (跟…比，…) makes great small talk with owners.", "So sánh với quê nhà (跟…比，…) là cách bắt chuyện hay với chủ quán."],
        wrong: ["饺子太多了，我一个都不想吃。", "Too many dumplings, I don't want a single one.", "Nhiều sủi cảo quá, tôi không muốn ăn cái nào."],
        t: [
          [
            [
              ["再来一份钟水饺嘛？我们的红油酱汁是甜的，跟北方饺子不一样。", "Another plate of Zhong dumplings? Our red-oil sauce is sweet, not like northern dumplings.", "Thêm một phần sủi cảo họ Chung nhé? Sốt dầu đỏ nhà tôi ngọt, khác sủi cảo phương Bắc."],
              ["好，一份钟水饺，酱汁多给你淋点。", "Right, one Zhong dumplings, I'll pour on extra sauce.", "Được, một phần sủi cảo, rưới thêm sốt cho cậu."],
              [
                ["好啊，来一份钟水饺，我想尝尝甜甜的酱汁。", "Sure, one Zhong dumplings; I want to taste the sweet sauce.", "Được ạ, cho một phần sủi cảo họ Chung, tôi muốn nếm sốt ngọt."],
                ["再来一份吧，听说是成都的特色。", "One more then; I hear it's a Chengdu speciality.", "Cho thêm một phần, nghe nói là đặc sản Thành Đô."],
                ["来一份，蒜泥可以多放一点吗？", "One plate. Could you add more garlic?", "Cho một phần, cho thêm tỏi băm được không?"],
              ],
            ],
            [
              ["钟水饺吃不吃？甜甜的、蒜香很浓，好多人专门来吃。", "Want some Zhong dumplings? Sweet with lots of garlic; people come just for them.", "Ăn sủi cảo họ Chung không? Ngọt ngọt, thơm tỏi, nhiều người đến chỉ để ăn món này."],
              ["要得，马上给你煮。", "Sure, I'll boil them now.", "Được, nấu ngay cho cậu."],
              [
                ["吃！给我来一份，酱汁多一点。", "Yes! Give me a plate, extra sauce.", "Ăn! Cho tôi một phần, nhiều sốt chút."],
                ["专门来吃的？那我一定要试试。", "People come just for them? Then I must try.", "Người ta đến chỉ để ăn? Vậy tôi phải thử."],
                ["好的，再要一份钟水饺。", "OK, one more Zhong dumplings.", "Vâng, thêm một phần sủi cảo họ Chung."],
              ],
            ],
            [
              ["面吃完了？还可以试试钟水饺，成都老小吃。", "Finished your noodles? You could try Zhong dumplings, an old Chengdu snack.", "Ăn xong mì rồi à? Có thể thử sủi cảo họ Chung, món vặt lâu đời của Thành Đô."],
              ["好眼光，这是我们家的老味道。", "Good choice, that's our family's old flavour.", "Biết chọn đấy, đây là vị cũ của nhà tôi."],
              [
                ["老小吃一定要尝，来一份吧。", "An old snack is a must. One plate, please.", "Món lâu đời nhất định phải nếm, cho một phần."],
                ["好，我想比较一下成都和我老家的饺子。", "OK, I want to compare Chengdu dumplings with the ones back home.", "Được, tôi muốn so sánh sủi cảo Thành Đô với sủi cảo quê tôi."],
                ["来一小份就行，我有点饱了。", "Just a small portion; I'm a bit full.", "Cho phần nhỏ thôi, tôi hơi no rồi."],
              ],
            ],
          ],
          [
            [
              ["怎么样？你们国家有没有类似的？", "How is it? Do you have anything like it in your country?", "Thế nào? Nước bạn có món giống vậy không?"],
              ["有意思！都是皮薄，但是酱汁不一样。", "Interesting! Both thin wrappers, different sauces.", "Thú vị! Đều vỏ mỏng, nhưng sốt khác nhau."],
              [
                ["有点像我们那儿的一种小吃，但是这个甜味和蒜味更重。", "A bit like a snack we have back home, but sweeter and more garlicky.", "Hơi giống một món ăn vặt bên chúng tôi, nhưng vị ngọt và tỏi đậm hơn."],
                ["我们也有饺子，可是没有这么甜的酱汁。", "We have dumplings too, but no sauce this sweet.", "Chúng tôi cũng có sủi cảo, nhưng không có sốt ngọt thế này."],
              ],
            ],
            [
              ["跟你家乡的味道比，哪个好吃？", "Compared with home, which tastes better?", "So với vị quê nhà, cái nào ngon hơn?"],
              ["哈哈，会说话！", "Ha, smooth talker!", "Ha ha, khéo nói!"],
              [
                ["各有特色，这个又甜又咸，很特别。", "Each has its character; this is sweet and salty, very special.", "Mỗi món một vẻ, món này vừa ngọt vừa mặn, rất đặc biệt."],
                ["家乡的是清淡的，你的是浓的，我都喜欢。", "Home's is light, yours is rich; I like both.", "Món quê thì thanh, của ông thì đậm, tôi đều thích."],
              ],
            ],
            [
              ["味道是不是有点甜？成都人喜欢甜一点。", "A bit sweet, isn't it? Chengdu folks like it sweetish.", "Vị hơi ngọt nhỉ? Người Thành Đô thích ngọt chút."],
              ["对，红油加点糖，香得很。", "Right, a little sugar in the red oil makes it so fragrant.", "Đúng, dầu đỏ thêm chút đường, thơm lắm."],
              [
                ["有点甜，我没想到川菜也有甜的。", "A bit sweet; I didn't expect Sichuan food to be sweet too.", "Hơi ngọt, tôi không ngờ món Tứ Xuyên cũng có vị ngọt."],
                ["甜里面有辣，跟我老家的菜很不一样。", "Heat inside the sweetness; very unlike the food back home.", "Trong ngọt có cay, rất khác món quê tôi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["我的成都美食清单", "Creating my first food list", "Danh sách món ngon Thành Đô của tôi"],
        bg: "sc_noodle_shop",
        npc: WANG,
        hot: ["menu", "stool", "sign"],
        vocab: ["清单", "记录", "尝试", "下次", "值得", "继续探索"],
        note: ["下次 + 想 + verb is a natural way to plan: 下次想试试甜水面.", "下次 + 想 + động từ là cách lên kế hoạch tự nhiên: 下次想试试甜水面."],
        wrong: ["我吃够了，以后不想再吃成都菜了。", "I've had enough; I never want Chengdu food again.", "Tớ ăn đủ rồi, sau này không muốn ăn món Thành Đô nữa."],
        t: [
          [
            [
              ["今天吃了担担面和钟水饺，要不要做个美食清单，记录一下？", "Today we had dan dan noodles and Zhong dumplings. Shall we make a food list to keep track?", "Hôm nay ăn mì đam đam với sủi cảo rồi, làm danh sách món ngon để ghi lại không?"],
              ["好主意！我帮你写下一站。", "Good idea! I'll help write the next stops.", "Ý hay! Tớ giúp cậu viết chặng tiếp theo."],
              [
                ["好啊，我想把吃过的都记下来，下次继续探索。", "Yes, I want to write down everything I've had and keep exploring next time.", "Được, tớ muốn ghi hết món đã ăn, lần sau tiếp tục khám phá."],
                ["要做！下次还想试试甜水面和蛋烘糕。", "Yes! Next time I want to try sweet water noodles and egg pancakes.", "Làm đi! Lần sau còn muốn thử mì nước ngọt và bánh trứng nướng."],
                ["你帮我推荐几个值得吃的吧。", "Recommend a few that are worth eating.", "Cậu gợi ý giúp tớ vài món đáng ăn nhé."],
              ],
            ],
            [
              ["你手机里拍了好多照片哦。干脆做一张成都美食清单？", "You took so many photos. Why not make a Chengdu food list?", "Điện thoại cậu chụp nhiều ảnh thế. Hay làm luôn danh sách món ngon Thành Đô?"],
              ["对，吃过的打勾，没吃过的接着吃。", "Yes: tick what you've had, keep eating the rest.", "Đúng, món ăn rồi thì đánh dấu, chưa ăn thì ăn tiếp."],
              [
                ["好啊，我想每个周末尝试一个新小吃。", "Sure, I want to try a new snack every weekend.", "Được, tớ muốn mỗi cuối tuần thử một món mới."],
                ["我先记录今天的，再写下次想吃的。", "I'll record today's first, then what I want next time.", "Tớ ghi món hôm nay trước, rồi viết món lần sau muốn ăn."],
                ["清单上一定要有冰粉！", "Bingfen has to be on the list!", "Danh sách nhất định phải có băng phấn!"],
              ],
            ],
            [
              ["成都小吃一天吃不完的。我们列个清单慢慢吃？", "You can't eat all Chengdu's snacks in a day. Shall we list them and go slowly?", "Đồ vặt Thành Đô một ngày ăn không hết. Mình lập danh sách ăn dần nhé?"],
              ["巴适！这样每周都有盼头。", "Perfect! Something to look forward to every week.", "Tuyệt! Vậy tuần nào cũng có cái để mong."],
              [
                ["好，我们一个一个尝试，吃完就打勾。", "OK, we'll try them one by one and tick them off.", "Được, mình thử từng món, ăn xong đánh dấu."],
                ["慢慢吃才能记住每个味道。", "Going slowly is how I'll remember each flavour.", "Ăn từ từ mới nhớ được từng vị."],
                ["我想先写甜水面、蛋烘糕和冰粉。", "I'll write sweet water noodles, egg pancakes and bingfen first.", "Tớ muốn ghi mì nước ngọt, bánh trứng và băng phấn trước."],
              ],
            ],
          ],
          [
            [
              ["清单第一个写什么？", "What goes first on the list?", "Món đầu tiên trong danh sách là gì?"],
              ["好，下周六就去！", "Great, next Saturday then!", "Được, thứ Bảy tuần sau đi luôn!"],
              [
                ["先写甜水面，听说又甜又辣。", "Sweet water noodles first; I hear they're sweet and spicy.", "Ghi mì nước ngọt trước, nghe nói vừa ngọt vừa cay."],
                ["蛋烘糕吧，看起来很可爱。", "Egg pancakes; they look so cute.", "Bánh trứng nướng đi, nhìn dễ thương ghê."],
              ],
            ],
            [
              ["你觉得今天哪个最值得再吃一次？", "What from today is most worth eating again?", "Cậu thấy hôm nay món nào đáng ăn lại nhất?"],
              ["那我们下次还来老周这儿。", "Then we'll come back to 老周's.", "Vậy lần sau lại đến chỗ 老周."],
              [
                ["担担面，我已经开始想它了。", "The dan dan noodles. I miss them already.", "Mì đam đam, tớ bắt đầu nhớ rồi."],
                ["钟水饺，那个酱汁太特别了。", "The Zhong dumplings; that sauce is so special.", "Sủi cảo họ Chung, sốt đó đặc biệt quá."],
              ],
            ],
            [
              ["下一次你想去哪儿吃？", "Where do you want to eat next time?", "Lần sau cậu muốn đi ăn ở đâu?"],
              ["没问题，我带路。", "No problem, I'll lead the way.", "Không vấn đề, tớ dẫn đường."],
              [
                ["想去夜市，听说那里小吃最多。", "The night market; I hear it has the most snacks.", "Muốn đi chợ đêm, nghe nói ở đó nhiều đồ vặt nhất."],
                ["想吃成都人的早餐，可以吗？", "A Chengdu breakfast, can we?", "Muốn ăn sáng kiểu Thành Đô, được không?"],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["成都人的早餐", "A morning at a traditional breakfast shop", "Bữa sáng của người Thành Đô"],
    summary: ["Near Sichuan University before work: join the queue, order savoury 豆花, share a table with 张大爷, then slow down in a teahouse.", "Gần Đại học Tứ Xuyên trước giờ làm: xếp hàng, gọi tào phớ mặn, ngồi chung bàn với 张大爷, rồi chậm lại trong quán trà."],
    events: [
      {
        id: "e1",
        title: ["跟着当地人吃早餐", "Following the morning crowd", "Ăn sáng theo người địa phương"],
        bg: "sc_breakfast",
        npc: UNCLE,
        hot: ["awning", "steamer", "soymilk", "board"],
        vocab: ["早餐", "排队", "豆浆", "包子", "早起", "习惯"],
        rush: true,
        note: ["请问 + 一般 is a polite way to ask what's usual: 请问，这里一般点什么？", "请问 + 一般 là cách lịch sự hỏi thói quen: 请问，这里一般点什么？"],
        wrong: ["我不排队，让我先买吧。", "I'm not queuing; let me buy first.", "Tôi không xếp hàng đâu, cho tôi mua trước."],
        t: [
          [
            [
              ["年轻人，排队排这么认真，第一次来吧？想吃啥子？", "Young one, queuing so seriously, first time here? What are you after?", "Bạn trẻ, xếp hàng nghiêm túc thế, lần đầu đến à? Muốn ăn gì?"],
              ["包子加豆浆，成都人的标配！", "Buns plus soy milk: the Chengdu standard!", "Bánh bao với sữa đậu, combo chuẩn Thành Đô!"],
              [
                ["对，第一次来。请问，这里一般点什么？", "Yes, my first time. Excuse me, what do people usually order here?", "Vâng, lần đầu ạ. Xin hỏi ở đây thường gọi gì ạ?"],
                ["大爷，您推荐吃什么？", "Uncle, what do you recommend?", "Chú ơi, chú gợi ý ăn gì ạ?"],
                ["我看大家都在排队，肯定很好吃吧？", "Everyone's queuing; it must be good, right?", "Cháu thấy ai cũng xếp hàng, chắc ngon lắm ạ?"],
              ],
            ],
            [
              ["早啊！这家人多，但是快得很。你晓得点啥不？", "Morning! It's busy, but quick. Know what to order?", "Chào buổi sáng! Quán này đông nhưng nhanh lắm. Biết gọi gì không?"],
              ["来个肉包子，一杯热豆浆，安逸！", "A pork bun and a hot soy milk. Perfect!", "Một bánh bao thịt, một cốc sữa đậu nóng, tuyệt!"],
              [
                ["不太知道，您一般吃什么？", "Not really; what do you usually have?", "Không biết lắm, chú thường ăn gì ạ?"],
                ["大爷，这里的包子有名吗？", "Uncle, are the buns famous here?", "Chú ơi, bánh bao ở đây nổi tiếng không ạ?"],
                ["我想吃点成都人的早餐，帮我推荐一下？", "I want a Chengdu-style breakfast. Could you suggest something?", "Cháu muốn ăn sáng kiểu Thành Đô, chú gợi ý giúp ạ?"],
              ],
            ],
            [
              ["你也早起来吃早餐？这么早，学生吗？", "Up early for breakfast too? This early, a student?", "Cháu cũng dậy sớm ăn sáng à? Sớm thế, sinh viên hả?"],
              ["好嘛，先吃饱再上班！", "Right, eat well before work!", "Được, ăn no rồi đi làm!"],
              [
                ["不是，我在附近上班。这里大家都吃什么？", "No, I work nearby. What does everyone eat here?", "Không ạ, cháu làm gần đây. Ở đây mọi người ăn gì ạ?"],
                ["我想习惯早起，先从早餐开始。", "I'm trying to get used to rising early, starting with breakfast.", "Cháu muốn tập dậy sớm, bắt đầu từ bữa sáng."],
                ["我听说这家早餐很有名，就来排队了。", "I heard this breakfast spot is famous, so I came to queue.", "Cháu nghe nói quán ăn sáng này nổi tiếng nên đến xếp hàng."],
              ],
            ],
          ],
          [
            [
              ["要不要豆浆？甜的还是咸的？", "Soy milk? Sweet or savoury?", "Uống sữa đậu không? Ngọt hay mặn?"],
              ["甜的好，配包子刚好。", "Sweet's good; it goes with buns.", "Ngọt được, ăn với bánh bao vừa đẹp."],
              [
                ["甜的吧，咸豆浆我还不习惯。", "Sweet, please; I'm not used to savoury soy milk yet.", "Ngọt ạ, sữa đậu mặn cháu chưa quen."],
                ["我想试试咸的，我们那儿没有。", "I'd like to try savoury; we don't have it back home.", "Cháu muốn thử loại mặn, bên cháu không có."],
              ],
            ],
            [
              ["包子要肉的还是菜的？", "Meat buns or vegetable buns?", "Bánh bao nhân thịt hay nhân rau?"],
              ["好，等会儿一起端过去。", "OK, I'll bring them together.", "Được, lát mang ra cùng."],
              [
                ["一个肉包子，一个菜包子。", "One meat bun, one vegetable bun.", "Một cái nhân thịt, một cái nhân rau."],
                ["两个肉包子，再来一杯豆浆。", "Two meat buns and a soy milk.", "Hai bánh bao thịt, thêm một cốc sữa đậu."],
              ],
            ],
            [
              ["你平时早餐吃什么？", "What do you normally have for breakfast?", "Bình thường cháu ăn sáng gì?"],
              ["在成都就换换口味嘛。", "In Chengdu, switch it up!", "Ở Thành Đô thì đổi khẩu vị đi."],
              [
                ["在老家常吃面包，在这儿想试试包子。", "Back home I usually have bread; here I want buns.", "Ở quê hay ăn bánh mì, ở đây muốn thử bánh bao."],
                ["我以前常常不吃早餐，现在想改。", "I used to skip breakfast; I want to change that.", "Trước đây cháu hay bỏ bữa sáng, giờ muốn sửa."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["第一次吃豆花", "Ordering douhua", "Lần đầu ăn tào phớ"],
        bg: "sc_breakfast",
        npc: LIU,
        hot: ["douhua", "condiments", "soymilk"],
        vocab: ["豆花", "调料", "酱油", "香菜", "配料", "咸味"],
        prop: { type: "flavor_spice_profiler", prompt: ["Top your 豆花: a little 辣椒油 (微辣), no 花椒.", "Rắc gia vị cho tào phớ: chút dầu ớt (微辣), không hoa tiêu."], goal: { dish: "豆花", la: 1, ma: 0 } },
        note: ["不要 + topping is fine at a stall; 不要香菜 is the most common request in China.", "不要 + topping là bình thường ở sạp; 不要香菜 là yêu cầu phổ biến nhất ở Trung Quốc."],
        wrong: ["我要一碗甜甜的豆花，放很多糖和花椒。", "A sweet douhua with lots of sugar and Sichuan pepper.", "Cho một bát tào phớ ngọt, thật nhiều đường và hoa tiêu."],
        t: [
          [
            [
              ["豆花要不要？我们这儿是咸的，调料自己说。", "Douhua? Ours is savoury; tell me the toppings.", "Ăn tào phớ không? Ở đây là mặn, gia vị tự nói nhé."],
              ["好，一碗豆花，照你说的放，马上好！", "Right, one douhua, topped as you said, coming up!", "Được, một bát tào phớ, cho đúng như em nói, xong ngay!"],
              [
                ["要一碗豆花，{dish}，谢谢。", "One douhua, {dish}, thanks.", "Cho một bát tào phớ, {dish}, cảm ơn."],
                ["一碗咸豆花，少放辣椒油，不要花椒。", "One savoury douhua, a little chili oil, no Sichuan pepper.", "Một bát tào phớ mặn, ít dầu ớt, không hoa tiêu."],
                ["豆花一碗，酱油多一点，不要香菜。", "One douhua, extra soy sauce, no coriander.", "Một bát tào phớ, nhiều xì dầu chút, không ngò."],
              ],
            ],
            [
              ["你好呀，豆花吃过没？咸的哦，配料可以选。", "Ever had douhua? It's savoury here; pick your toppings.", "Chào em, ăn tào phớ bao giờ chưa? Mặn đó, topping tự chọn."],
              ["要得，照你说的配。", "Sure, I'll top it just like that.", "Được, rắc đúng như em nói."],
              [
                ["没吃过咸的，给我来一碗，{dish}。", "Never had it savoury. One bowl, {dish}.", "Chưa ăn loại mặn, cho em một bát, {dish}."],
                ["来一碗，黄豆多放点，辣椒少放点。", "One bowl, more soybeans, less chili.", "Cho một bát, nhiều đậu nành, ít ớt."],
                ["我要一碗，配料您看着放。", "One bowl; toppings up to you.", "Em lấy một bát, topping chị cứ cho."],
              ],
            ],
            [
              ["早上好！来碗热豆花暖暖胃？", "Morning! A hot douhua to warm you up?", "Chào buổi sáng! Bát tào phớ nóng cho ấm bụng nhé?"],
              ["好嘞，热乎乎的豆花一碗！", "Right, one piping-hot douhua!", "Được rồi, một bát tào phớ nóng hổi!"],
              [
                ["好，来一碗，{dish}。", "OK, one bowl, {dish}.", "Vâng, cho một bát, {dish}."],
                ["来一碗豆花，香菜和黄豆都要。", "One douhua, with coriander and soybeans.", "Một bát tào phớ, có cả ngò và đậu nành."],
                ["好啊，咸的豆花我想试试。", "Sure, I want to try savoury douhua.", "Được ạ, em muốn thử tào phớ mặn."],
              ],
            ],
          ],
          [
            [
              ["咋样？咸豆花吃得惯不？", "How is it? Used to savoury douhua?", "Sao? Tào phớ mặn ăn quen không?"],
              ["哈哈，明天再来！", "Ha, come again tomorrow!", "Ha ha, mai lại đến nhé!"],
              [
                ["很嫩，咸味刚好，我喜欢！", "So silky, just salty enough. I love it!", "Mềm lắm, mặn vừa, em thích!"],
                ["我吃过的豆花都是甜的，这个很新鲜。", "All the douhua I've had was sweet; this is new to me.", "Tào phớ em từng ăn đều ngọt, món này mới lạ."],
              ],
            ],
            [
              ["配料够不够？要不要再加点？", "Enough toppings? Want more?", "Topping đủ chưa? Thêm chút không?"],
              ["自己加，桌上都有。", "Help yourself; it's all on the table.", "Tự thêm nhé, trên bàn có đủ."],
              [
                ["可以再加一点黄豆吗？", "Could I have a few more soybeans?", "Cho em thêm ít đậu nành được không?"],
                ["够了，谢谢，味道刚刚好。", "Enough, thanks; it's just right.", "Đủ rồi ạ, cảm ơn, vị vừa đẹp."],
              ],
            ],
            [
              ["第一次吃咸豆花，感觉咋样？", "First savoury douhua: how does it feel?", "Lần đầu ăn tào phớ mặn, cảm thấy sao?"],
              ["喜欢就常来，我每天早上都在。", "Come often; I'm here every morning.", "Thích thì hay đến, sáng nào chị cũng ở đây."],
              [
                ["一开始有点奇怪，现在觉得很香。", "A bit odd at first; now it tastes great.", "Lúc đầu hơi lạ, giờ thấy thơm lắm."],
                ["很好吃，比我想的好多了。", "Delicious, much better than I expected.", "Ngon lắm, hơn em tưởng nhiều."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["和当地人拼桌", "Sharing a table with a local", "Ngồi chung bàn với người địa phương"],
        bg: "sc_breakfast",
        npc: UNCLE,
        hot: ["table", "steamer", "douhua"],
        vocab: ["拼桌", "上班", "方便", "便宜", "生活方式", "当地人"],
        note: ["这儿有人吗？ is the polite way to ask before sharing a table (拼桌).", "这儿有人吗？ là cách lịch sự hỏi trước khi ngồi chung bàn."],
        wrong: ["这张桌子是我的，您去别的地方吧。", "This table's mine; go somewhere else.", "Bàn này của cháu, chú đi chỗ khác đi."],
        t: [
          [
            [
              ["坐嘛坐嘛，拼个桌，没关系。你是哪儿人哦？", "Sit, sit, share the table, no problem. Where are you from?", "Ngồi đi ngồi đi, ngồi chung bàn không sao. Cháu người ở đâu?"],
              ["外国朋友啊！欢迎来成都，多吃点好的。", "A friend from abroad! Welcome to Chengdu; eat well.", "Bạn nước ngoài à! Chào mừng đến Thành Đô, ăn nhiều món ngon vào."],
              [
                ["谢谢大爷！我是外国人，现在在成都上班。", "Thank you, Uncle! I'm from abroad; I work in Chengdu now.", "Cảm ơn chú! Cháu là người nước ngoài, giờ làm việc ở Thành Đô."],
                ["打扰了！我从国外来，刚来成都不久。", "Sorry to bother you! I'm from abroad, new to Chengdu.", "Làm phiền chú! Cháu từ nước ngoài đến, mới tới Thành Đô."],
                ["我不是中国人，大爷您是本地人吧？", "I'm not Chinese. You're local, Uncle?", "Cháu không phải người Trung Quốc, chú là người địa phương ạ?"],
              ],
            ],
            [
              ["这儿有空位，坐过来嘛。看你不像本地人？", "There's a free seat here, come sit. You don't look local?", "Ở đây còn chỗ, ngồi đây đi. Trông cháu không giống người ở đây?"],
              ["外国来的啊，欢迎欢迎！", "From abroad, welcome!", "Từ nước ngoài đến à, hoan nghênh hoan nghênh!"],
              [
                ["谢谢！我是从国外来的，在附近上班。", "Thanks! I'm from abroad, working nearby.", "Cảm ơn ạ! Cháu từ nước ngoài đến, làm gần đây."],
                ["对，我不是本地人，可以拼个桌吗？", "Right, I'm not local. May I share the table?", "Vâng, cháu không phải người ở đây, cho cháu ngồi chung được không?"],
                ["不是，我是外国人，住在成都。", "No, I'm a foreigner living in Chengdu.", "Không ạ, cháu là người nước ngoài sống ở Thành Đô."],
              ],
            ],
            [
              ["人太多了，一起坐嘛。你一个人来吃早饭？", "Too many people, let's share. Eating breakfast alone?", "Đông quá, ngồi chung đi. Cháu ăn sáng một mình à?"],
              ["一个人在外面不容易，多吃点！", "Being away alone isn't easy. Eat up!", "Một mình xa nhà không dễ, ăn nhiều vào!"],
              [
                ["对，我一个人在成都工作，谢谢大爷。", "Yes, I work in Chengdu on my own. Thank you, Uncle.", "Vâng, cháu làm ở Thành Đô một mình, cảm ơn chú."],
                ["是的，我从国外来，在这儿上班。", "Yes, I'm from abroad and work here.", "Vâng, cháu từ nước ngoài đến, làm việc ở đây."],
                ["谢谢您让我拼桌，我叫小林。", "Thanks for letting me share; I'm Xiao Lin.", "Cảm ơn chú cho ngồi chung, cháu tên Tiểu Lâm."],
              ],
            ],
          ],
          [
            [
              ["你们那边早上吃啥子？跟成都一样不？", "What do people eat in the morning where you're from? Same as Chengdu?", "Bên cháu sáng ăn gì? Giống Thành Đô không?"],
              ["哦，都爱吃面！又方便又便宜。", "Oh, everyone loves noodles! Easy and cheap.", "Ồ, đều thích ăn mì! Vừa tiện vừa rẻ."],
              [
                ["我们也爱吃面，也是在路边吃，很方便。", "We love noodles too, also at the roadside; very convenient.", "Bọn cháu cũng thích ăn mì, cũng ăn ở vỉa hè, rất tiện."],
                ["差不多，我们那儿的人也喜欢在小摊吃早餐。", "Pretty similar; people back home love stall breakfasts too.", "Gần giống ạ, người bên cháu cũng thích ăn sáng ở sạp."],
              ],
            ],
            [
              ["你天天来这儿吃不？", "Do you eat here every day?", "Ngày nào cháu cũng ăn ở đây à?"],
              ["好！以后天天拼桌！", "Good! Let's share a table every day!", "Tốt! Sau này ngày nào cũng ngồi chung!"],
              [
                ["以后会常来，这儿便宜又好吃。", "I'll come often; it's cheap and tasty.", "Sau này sẽ hay đến, ở đây rẻ mà ngon."],
                ["想天天来，这就是成都的生活方式吧？", "I'd like to every day. That's the Chengdu way of life, right?", "Muốn ngày nào cũng đến, đây là lối sống Thành Đô nhỉ?"],
              ],
            ],
            [
              ["在成都过得习惯不？", "Getting used to life in Chengdu?", "Sống ở Thành Đô quen chưa?"],
              ["慢慢就习惯了，成都人好耍。", "You'll get used to it; Chengdu folks are fun.", "Từ từ sẽ quen, người Thành Đô vui tính lắm."],
              [
                ["越来越习惯了，当地人都很热情。", "More and more; locals are so friendly.", "Ngày càng quen, người địa phương nhiệt tình lắm."],
                ["吃的习惯了，就是冬天有点冷。", "Used to the food; winter's just a bit cold.", "Đồ ăn thì quen rồi, chỉ có mùa đông hơi lạnh."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["成都人的生活节奏", "Understanding Chengdu's slow lifestyle", "Nhịp sống người Thành Đô"],
        bg: "sc_teahouse",
        npc: WANG,
        hot: ["gaiwan", "chair", "mahjong", "kettle"],
        vocab: ["茶馆", "悠闲", "生活节奏", "聊天", "休闲", "习惯"],
        note: ["Contrasting with 不像… (不像我老家那么忙) sounds natural and fluent.", "So sánh bằng 不像… (不像我老家那么忙) nghe tự nhiên và trôi chảy."],
        wrong: ["喝茶太浪费时间了，我们快点走吧。", "Tea is a waste of time; let's hurry up and go.", "Uống trà phí thời gian quá, mình đi nhanh lên."],
        t: [
          [
            [
              ["来，坐竹椅，泡碗盖碗茶。成都人一坐就是一下午，你觉得咋样？", "Here, sit in a bamboo chair and have lidded-bowl tea. Chengdu people sit all afternoon. What do you think?", "Nào, ngồi ghế tre, pha chén trà nắp. Người Thành Đô ngồi là cả buổi chiều. Cậu thấy sao?"],
              ["这就是成都，安逸！", "That's Chengdu: so relaxed!", "Đây chính là Thành Đô, thư thái!"],
              [
                ["很悠闲，生活节奏比我老家慢多了。", "Very leisurely; the pace of life is much slower than back home.", "Rất thong thả, nhịp sống chậm hơn quê tớ nhiều."],
                ["我很喜欢，大家喝茶聊天，一点也不着急。", "I love it: everyone drinks tea and chats, no rush at all.", "Tớ rất thích, mọi người uống trà tán gẫu, chẳng vội gì."],
                ["这样休闲的下午，在我们国家我很少有。", "I rarely get an afternoon this relaxed back in my country.", "Buổi chiều nhàn nhã thế này ở nước tớ ít có."],
              ],
            ],
            [
              ["你看，打麻将的、掏耳朵的、看报纸的，这就是茶馆。习惯这种节奏不？", "Look: mahjong, ear cleaning, newspapers. That's a teahouse. Used to this pace?", "Nhìn kìa, đánh mạt chược, ngoáy tai, đọc báo, đó là quán trà. Quen nhịp này chưa?"],
              ["慢慢来，在成都不着急。", "Take it easy; no hurry in Chengdu.", "Từ từ thôi, ở Thành Đô chẳng vội."],
              [
                ["还在习惯，但是我觉得很舒服。", "Still adjusting, but it feels so comfortable.", "Vẫn đang quen, nhưng tớ thấy rất thoải mái."],
                ["很有意思，大家好像都不赶时间。", "Interesting; nobody seems in a hurry.", "Thú vị thật, ai cũng như không vội."],
                ["这种悠闲的生活，我很羡慕。", "I envy this leisurely life.", "Cuộc sống thong thả này tớ rất ngưỡng mộ."],
              ],
            ],
            [
              ["周末下午，成都人最爱来茶馆。你那边周末都干啥？", "On weekend afternoons Chengdu folk love teahouses. What do you do on weekends back home?", "Chiều cuối tuần người Thành Đô thích ra quán trà nhất. Bên cậu cuối tuần làm gì?"],
              ["那你在成都就学会休闲嘛！", "Then learn to relax here in Chengdu!", "Vậy ở Thành Đô học cách thư giãn đi!"],
              [
                ["我们喝咖啡聊天，但是没有这么悠闲。", "We chat over coffee, but not this leisurely.", "Bọn tớ uống cà phê tán gẫu, nhưng không thong thả thế này."],
                ["周末也很忙，常常加班。", "Weekends are busy too; I often work overtime.", "Cuối tuần cũng bận, hay tăng ca."],
                ["我们那儿的人爱坐在路边喝咖啡，有点像这儿。", "People back home love roadside coffee; a bit like here.", "Người bên tớ thích ngồi vỉa hè uống cà phê, hơi giống đây."],
              ],
            ],
          ],
          [
            [
              ["要不要试试长嘴壶？师傅倒茶很好看。", "Want to try the long-spout kettle? The master pours beautifully.", "Thử ấm vòi dài không? Sư phụ rót trà đẹp lắm."],
              ["来，师傅，加水！", "Master, more hot water please!", "Sư phụ ơi, thêm nước!"],
              [
                ["好啊，我想看看，帮我加点热水吧。", "Sure, I want to watch. Top me up with hot water.", "Được, tớ muốn xem, thêm cho tớ ít nước nóng."],
                ["太厉害了，我可以拍个视频吗？", "Amazing, can I film it?", "Giỏi quá, tớ quay video được không?"],
              ],
            ],
            [
              ["喝完茶，我们去吃点东西？", "After tea, shall we grab a bite?", "Uống trà xong, mình đi ăn chút gì nhé?"],
              ["晚上带你去夜市！", "Tonight I'll take you to the night market!", "Tối dẫn cậu đi chợ đêm!"],
              [
                ["不着急，再坐一会儿吧。", "No rush; let's sit a bit longer.", "Không vội, ngồi thêm chút đi."],
                ["好，晚上想去夜市看看。", "OK, tonight I want to see the night market.", "Được, tối muốn đi xem chợ đêm."],
              ],
            ],
            [
              ["你会打麻将不？", "Can you play mahjong?", "Cậu biết đánh mạt chược không?"],
              ["学嘛，成都人人都会！", "Learn! Everyone in Chengdu can.", "Học đi, người Thành Đô ai cũng biết!"],
              [
                ["不会，你可以教我吗？", "No, could you teach me?", "Không biết, cậu dạy tớ được không?"],
                ["会一点点，但是规则不一样吧？", "A little, but the rules are different, right?", "Biết chút chút, nhưng luật khác nhỉ?"],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["探索成都夜市", "Exploring a Chengdu night market", "Khám phá chợ đêm Thành Đô"],
    summary: ["Friday evening at 抚琴夜市: sizzling skewers, 阿杰's 串串香 stall, a spice challenge, and 刘姐's 狼牙土豆.", "Tối thứ Sáu ở chợ đêm Phủ Cầm: xiên nướng xèo xèo, sạp xiên lẩu của 阿杰, thử thách cay và khoai tây răng sói của 刘姐."],
    events: [
      {
        id: "e1",
        title: ["走进夜市", "Entering the night market", "Bước vào chợ đêm"],
        bg: "sc_night_market",
        npc: WANG,
        hot: ["lanterns", "grill", "potato", "bingfen"],
        vocab: ["夜市", "摊位", "烤串", "烧烤", "热闹", "香味"],
        rush: true,
        note: ["好 + adjective + 啊 (好热闹啊) is the natural way to react.", "好 + tính từ + 啊 (好热闹啊) là cách phản ứng tự nhiên."],
        wrong: ["这里太安静了，一个人都没有。", "It's too quiet here, nobody around.", "Ở đây yên tĩnh quá, không có ai."],
        t: [
          [
            [
              ["到抚琴夜市了！闻到没？烧烤的香味。你想先去哪个摊位？", "We're at Fuqin Night Market! Smell that? Barbecue. Which stall first?", "Đến chợ đêm Phủ Cầm rồi! Ngửi thấy chưa? Mùi đồ nướng. Cậu muốn đến sạp nào trước?"],
              ["走，先去吃烤串！", "Come on, skewers first!", "Đi, ăn xiên nướng trước!"],
              [
                ["好热闹啊！先去那个烤串的摊位吧。", "So lively! Let's start at that skewer stall.", "Náo nhiệt quá! Đến sạp xiên nướng kia trước đi."],
                ["香味太浓了，我想先吃烧烤。", "That smell is so strong; barbecue first.", "Mùi thơm nồng quá, tớ muốn ăn đồ nướng trước."],
                ["人好多！你带我去最有名的摊位吧。", "So many people! Take me to the most famous stall.", "Đông quá! Cậu dẫn tớ đến sạp nổi tiếng nhất đi."],
              ],
            ],
            [
              ["周五晚上的夜市最热闹了。你看这么多摊位，眼睛都不够用吧？", "Friday night is the liveliest. So many stalls, your eyes can't keep up, right?", "Tối thứ Sáu chợ đêm náo nhiệt nhất. Nhiều sạp thế, mắt nhìn không xuể nhỉ?"],
              ["哈哈，一个一个来！", "Ha, one at a time!", "Ha ha, từng cái một!"],
              [
                ["真的！我想每个都尝尝。", "Totally! I want to taste them all.", "Thật đó! Tớ muốn nếm hết."],
                ["好多烤串，我们先去那边看看。", "So many skewers; let's check over there first.", "Nhiều xiên nướng quá, mình qua bên kia xem trước."],
                ["比我老家的夜市还热闹。", "Livelier than the night markets back home.", "Còn náo nhiệt hơn chợ đêm quê tớ."],
              ],
            ],
            [
              ["夜市来了！你饿了没？想吃辣的还是凉的？", "Night market! Hungry? Spicy or cold?", "Đến chợ đêm rồi! Đói chưa? Muốn ăn cay hay đồ mát?"],
              ["好，我们边走边吃。", "Good, let's eat as we walk.", "Được, mình vừa đi vừa ăn."],
              [
                ["饿了！先吃辣的，再吃冰粉。", "Starving! Spicy first, then bingfen.", "Đói rồi! Ăn cay trước, rồi ăn băng phấn."],
                ["我想先看看，每个摊位都好香。", "I want to look first; every stall smells great.", "Tớ muốn xem trước, sạp nào cũng thơm."],
                ["来点烤串吧，我闻到香味了。", "Some skewers; I can smell them.", "Ăn ít xiên nướng đi, tớ ngửi thấy mùi rồi."],
              ],
            ],
          ],
          [
            [
              ["前面是我朋友阿杰的串串摊，他还拍短视频。去不去？", "Up ahead is my friend 阿杰's skewer stall; he makes short videos too. Go?", "Phía trước là sạp xiên lẩu của bạn tớ 阿杰, cậu ấy còn quay video ngắn. Đi không?"],
              ["走，让他给你打个折！", "Let's go; he'll give you a discount!", "Đi, bảo cậu ấy giảm giá cho!"],
              [
                ["去！我想认识一下你的朋友。", "Yes! I'd love to meet your friend.", "Đi! Tớ muốn làm quen bạn cậu."],
                ["好啊，串串香我还没吃过。", "Sure, I've never had chuan chuan xiang.", "Được, xiên lẩu tớ chưa ăn bao giờ."],
              ],
            ],
            [
              ["要不要先买杯饮料？", "Grab a drink first?", "Mua cốc nước trước không?"],
              ["好，冰的，夜市必备！", "OK, iced, a night-market must!", "Được, đồ lạnh, chợ đêm phải có!"],
              [
                ["好，买个冰的，等会儿吃辣用。", "Yes, something iced for the spicy food later.", "Được, mua đồ lạnh để lát ăn cay."],
                ["先不用，我想先吃东西。", "Not yet; food first.", "Chưa cần, tớ muốn ăn trước."],
              ],
            ],
            [
              ["这里每个摊位都有自己的老顾客。你想当谁的老顾客？", "Every stall here has its regulars. Whose regular do you want to be?", "Sạp nào ở đây cũng có khách quen. Cậu muốn làm khách quen của ai?"],
              ["那就多吃几次！", "Then eat here a few more times!", "Vậy ăn thêm vài lần đi!"],
              [
                ["我要先吃一圈，再决定。", "I'll eat my way around first, then decide.", "Tớ ăn một vòng trước rồi quyết."],
                ["最香的那家！", "The best-smelling one!", "Quán thơm nhất!"],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["吃串串香", "Ordering chuan chuan xiang", "Ăn xiên lẩu"],
        bg: "sc_night_market",
        npc: JIE,
        hot: ["fridge", "pot", "sticks"],
        vocab: ["串串香", "竹签", "锅底", "食材", "价格", "结账"],
        prop: { type: "skewer_pot_counter", prompt: ["Pick 8 skewers from the 冷柜, cook them, then count the 竹签 to get the bill.", "Chọn 8 xiên trong tủ mát, nhúng lẩu, rồi đếm que tre để tính tiền."], goal: { mode: "chuanchuan", sticks: 8 } },
        note: ["一共 + amount + 对吧？ checks a bill politely without accusing anyone.", "一共 + số tiền + 对吧？ kiểm tra hóa đơn lịch sự, không trách ai."],
        wrong: ["竹签我吃掉了，所以不用付钱吧。", "I ate the sticks, so I don't need to pay, right?", "Que tre em ăn mất rồi, nên không cần trả tiền nhỉ?"],
        t: [
          [
            [
              ["小王的朋友？欢迎！自己去冷柜拿，荤的一块，素的五毛，最后数竹签结账。", "Xiao Wang's friend? Welcome! Grab from the fridge: meat one yuan, veg fifty fen; we count the sticks at the end.", "Bạn của 小王 à? Chào mừng! Tự lấy trong tủ mát, mặn một tệ, chay năm hào, cuối cùng đếm que tính tiền."],
              ["没错，就是这个数，扫这个码就行！", "Right, that's the number; just scan this code!", "Chuẩn, đúng số đó, quét mã này là được!"],
              [
                ["阿杰，我数好了，一共{total}块，对吧？", "阿杰, I've counted: {total} yuan altogether, right?", "阿杰, em đếm rồi, tổng cộng {total} tệ, đúng không?"],
                ["我拿好了，你帮我数一下竹签吧。", "I've got mine; could you count the sticks?", "Em lấy xong rồi, anh đếm que giúp em nhé."],
                ["结账！荤的素的都有，一共多少钱？", "Bill please! Meat and veg; how much altogether?", "Tính tiền! Có cả mặn cả chay, tổng bao nhiêu?"],
              ],
            ],
            [
              ["来来来，串串香！食材在冷柜，锅底在桌上。拿完了算钱。", "Come on, chuan chuan! Ingredients in the fridge, broth on the table. We tally when you're done.", "Lại đây lại đây, xiên lẩu! Nguyên liệu trong tủ, nồi nước lẩu trên bàn. Lấy xong tính tiền."],
              ["对头，算得好清楚！", "Exactly, nicely counted!", "Chuẩn, tính rõ ràng ghê!"],
              [
                ["我吃完了，一共{total}块，我扫码。", "I'm done: {total} yuan, I'll scan.", "Em ăn xong rồi, {total} tệ, em quét mã."],
                ["竹签都在这儿，麻烦你算一下。", "All the sticks are here; please tally them.", "Que đều ở đây, phiền anh tính giúp."],
                ["荤的一块、素的五毛，对吧？那我算好了。", "Meat one yuan, veg fifty fen, right? Then I've worked it out.", "Mặn một tệ, chay năm hào phải không? Vậy em tính xong rồi."],
              ],
            ],
            [
              ["第一次吃串串？简单得很：拿签子，下锅，最后数签子！", "First time with chuan chuan? Easy: take sticks, into the pot, count the sticks at the end!", "Lần đầu ăn xiên lẩu à? Dễ thôi: lấy que, nhúng lẩu, cuối cùng đếm que!"],
              ["算得比我还快，厉害！", "Faster than me, impressive!", "Tính còn nhanh hơn anh, giỏi đấy!"],
              [
                ["好了，我算了一下，{total}块。", "Done. I worked it out: {total} yuan.", "Xong rồi, em tính thử, {total} tệ."],
                ["我拿了八串，帮我看看价格对不对。", "I took eight; can you check the price?", "Em lấy tám xiên, anh xem giá đúng không."],
                ["这个方法好有意思，我来结账。", "What a fun system; I'll pay now.", "Cách này thú vị ghê, em tính tiền."],
              ],
            ],
          ],
          [
            [
              ["锅底辣不辣？我可以给你换个清汤。", "Is the broth too spicy? I can switch you to clear broth.", "Nước lẩu cay không? Anh đổi cho nồi nước trong nhé."],
              ["好，我顺便拍你一下，发抖音可以吗？", "OK. Mind if I film you for Douyin?", "Được, tiện anh quay em đăng Douyin được không?"],
              [
                ["有点辣，但是很香，不用换。", "A bit spicy but fragrant; no need to switch.", "Hơi cay nhưng thơm, không cần đổi."],
                ["可以换清汤吗？我有点受不了。", "Can I switch to clear broth? It's a bit much.", "Đổi sang nước trong được không? Em hơi chịu không nổi."],
              ],
            ],
            [
              ["哪个食材你最喜欢？", "Which ingredient did you like best?", "Em thích nguyên liệu nào nhất?"],
              ["眼光好！下次再来。", "Good taste! Come again.", "Biết chọn đấy! Lần sau lại đến."],
              [
                ["毛肚最好吃，脆脆的。", "The tripe, nice and crunchy.", "Lá sách ngon nhất, giòn giòn."],
                ["藕片！吸满了汤，太香了。", "Lotus root! Soaked in broth, so good.", "Củ sen! Ngấm đầy nước lẩu, thơm quá."],
              ],
            ],
            [
              ["吃得开心不？给个好评嘛！", "Enjoying it? Give me a good review!", "Ăn vui không? Cho anh đánh giá tốt nhé!"],
              ["谢谢！欢迎下次再来！", "Thanks! Come again!", "Cảm ơn! Lần sau lại đến nhé!"],
              [
                ["很开心，我一定给你好评！", "Very happy; I'll definitely leave a good review!", "Vui lắm, em nhất định đánh giá tốt!"],
                ["好吃！我会推荐给朋友。", "Delicious! I'll recommend you to friends.", "Ngon! Em sẽ giới thiệu bạn bè."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["挑战四川辣味", "A spice challenge", "Thử thách vị cay Tứ Xuyên"],
        bg: "sc_night_market",
        npc: WANG,
        hot: ["bingfen", "pot", "grill"],
        vocab: ["太辣了", "受不了", "解辣", "饮料", "挑战", "开玩笑"],
        mood: "surprised",
        prop: { type: "flavor_spice_profiler", prompt: ["小王 made it 特辣! Turn the heat down and pick something to cool off (解辣).", "小王 làm siêu cay! Giảm độ cay và chọn món giải cay."], goal: { dish: "串串", la: 1, cool: true } },
        note: ["受不了 (can't stand it) + asking for 解辣 shows humour, not weakness.", "受不了 + xin món 解辣 cho thấy hài hước, không phải yếu."],
        wrong: ["一点都不辣，再来十串特辣的！", "Not spicy at all; ten more extra-hot ones!", "Chẳng cay chút nào, thêm mười xiên siêu cay!"],
        t: [
          [
            [
              ["哈哈，我刚才偷偷给你点了特辣！敢不敢挑战？", "Ha, I secretly ordered you extra-hot! Dare to take the challenge?", "Ha ha, tớ lén gọi cho cậu siêu cay! Dám thử thách không?"],
              ["开玩笑的嘛，来，冰粉给你，解辣！", "Just kidding! Here's bingfen to cool you down!", "Đùa thôi mà, đây, băng phấn cho cậu giải cay!"],
              [
                ["太辣了，我受不了！快给我一碗冰粉！", "Too spicy, I can't take it! Quick, a bingfen!", "Cay quá, tớ chịu không nổi! Mau cho tớ bát băng phấn!"],
                ["你开玩笑吧？我的嘴巴着火了！", "You're joking, right? My mouth's on fire!", "Cậu đùa à? Miệng tớ bốc cháy rồi!"],
                ["挑战失败，我要喝点饮料解辣。", "Challenge failed; I need a drink to cool off.", "Thử thách thất bại, tớ phải uống gì giải cay."],
              ],
            ],
            [
              ["怎么样？成都人的特辣，还行吧？", "How's it? Chengdu extra-hot, not bad, right?", "Sao? Siêu cay kiểu Thành Đô, cũng được nhỉ?"],
              ["哈哈，冰粉来了，慢慢吃。", "Ha, here's bingfen, take it slow.", "Ha ha, băng phấn đây, ăn từ từ."],
              [
                ["不行不行，太辣了，有什么解辣的？", "No, no, too spicy. What cools it down?", "Không được không được, cay quá, có gì giải cay không?"],
                ["我眼泪都出来了，你是故意的吧？", "I'm in tears; you did that on purpose, right?", "Nước mắt tớ chảy ra rồi, cậu cố ý đúng không?"],
                ["辣得我受不了，快帮我买杯豆浆！", "It's unbearable; quick, buy me a soy milk!", "Cay chịu không nổi, mau mua cho tớ cốc sữa đậu!"],
              ],
            ],
            [
              ["来，四川人的挑战：这串最辣，你吃一口试试！", "Here's the Sichuan challenge: this stick's the hottest. Try a bite!", "Nào, thử thách người Tứ Xuyên: xiên này cay nhất, cắn thử một miếng!"],
              ["厉害，敢吃就是好样的！喝点冰的。", "Brave! Anyone who tries is a champ. Have something cold.", "Giỏi, dám ăn là giỏi rồi! Uống chút đồ lạnh đi."],
              [
                ["好，我挑战……哇，太辣了！冰粉在哪儿？", "OK, challenge accepted… wow, too hot! Where's the bingfen?", "Được, tớ thử… ôi, cay quá! Băng phấn đâu?"],
                ["我只吃一小口，受不了就喝饮料。", "Just a tiny bite; if I can't stand it, I'll drink.", "Tớ chỉ cắn miếng nhỏ, không chịu nổi thì uống nước."],
                ["你先吃，我看着你。开玩笑的，我试试！", "You first, I'll watch. Kidding, I'll try!", "Cậu ăn trước, tớ xem. Đùa thôi, tớ thử!"],
              ],
            ],
          ],
          [
            [
              ["好点没？冰粉是不是很解辣？", "Better? Bingfen really cools it down, right?", "Đỡ chưa? Băng phấn giải cay lắm nhỉ?"],
              ["下次你就能吃中辣了！", "Next time you'll manage medium!", "Lần sau cậu ăn được cay vừa rồi!"],
              [
                ["好多了，冰粉凉凉甜甜的，太舒服了。", "Much better; cool and sweet bingfen is so soothing.", "Đỡ nhiều rồi, băng phấn mát mát ngọt ngọt, dễ chịu quá."],
                ["好一点了，不过下次我只点微辣。", "A bit better, but next time I'm ordering mild only.", "Đỡ chút rồi, nhưng lần sau tớ chỉ gọi ít cay."],
              ],
            ],
            [
              ["生我的气没？", "Mad at me?", "Giận tớ không?"],
              ["那我请你吃冰粉！", "Then the bingfen's on me!", "Vậy tớ mời cậu băng phấn!"],
              [
                ["没有，很好玩，但你要请客！", "No, it was fun, but you're paying!", "Không, vui mà, nhưng cậu phải mời!"],
                ["有一点点，哈哈，开玩笑的。", "A little bit, ha, just kidding.", "Có chút xíu, ha ha, đùa thôi."],
              ],
            ],
            [
              ["你现在知道四川人有多能吃辣了吧？", "Now you know how much heat Sichuanese can take?", "Giờ biết người Tứ Xuyên ăn cay giỏi thế nào chưa?"],
              ["慢慢练，你也可以！", "Practise and you'll get there too!", "Luyện dần, cậu cũng làm được!"],
              [
                ["知道了，太厉害了，我甘拜下风。", "I do. Amazing; I admit defeat.", "Biết rồi, giỏi quá, tớ chịu thua."],
                ["知道了，但是我想继续挑战。", "I do, but I want to keep trying.", "Biết rồi, nhưng tớ muốn tiếp tục thử thách."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["找到最喜欢的小摊", "Finding my favourite stall", "Tìm được sạp yêu thích"],
        bg: "sc_night_market",
        npc: LIU,
        hot: ["potato", "banner", "lanterns"],
        vocab: ["老顾客", "调味", "熟悉", "老板", "再来一份", "下次见"],
        note: ["还是老样子 / 跟上次一样 is how regulars order without repeating details.", "还是老样子 / 跟上次一样 là cách khách quen gọi món không cần nói lại."],
        wrong: ["我们不认识吧？我第一次来。", "We don't know each other, do we? First time here.", "Mình không quen nhau nhỉ? Lần đầu em đến."],
        t: [
          [
            [
              ["哟，是你呀，吃豆花的外国朋友！我早上卖豆花，晚上在这儿卖狼牙土豆。还是微辣、多放葱？", "Oh, it's you, my douhua friend from abroad! I sell douhua mornings and wolf-tooth potatoes here at night. Mild with extra spring onion again?", "Ơ, là em à, người bạn nước ngoài ăn tào phớ! Sáng chị bán tào phớ, tối bán khoai tây răng sói ở đây. Vẫn ít cay, nhiều hành hả?"],
              ["好嘞，老顾客多给你一点！", "Right, a little extra for a regular!", "Được rồi, khách quen cho thêm chút!"],
              [
                ["刘姐，你还记得！对，跟早上一样，再来一份。", "Liu Jie, you remember! Yes, like this morning; one portion.", "Chị Lưu, chị còn nhớ! Vâng, giống buổi sáng, cho một phần."],
                ["对，老样子，微辣多放葱。", "Yes, the usual: mild, extra spring onion.", "Vâng, như cũ, ít cay nhiều hành."],
                ["没想到在这儿见到你！来一份狼牙土豆。", "Didn't expect to see you here! One wolf-tooth potatoes.", "Không ngờ gặp chị ở đây! Cho một phần khoai tây răng sói."],
              ],
            ],
            [
              ["又是你！上次的调味还记得：微辣、加醋。今天还那样？", "You again! I remember last time: mild with vinegar. Same today?", "Lại là em! Gia vị lần trước chị nhớ: ít cay, thêm giấm. Hôm nay vẫn vậy?"],
              ["记住了，以后不用说！", "Got it, no need to tell me next time!", "Nhớ rồi, sau này khỏi nói!"],
              [
                ["对，跟上次一样，你记性真好！", "Yes, same as last time. What a memory!", "Vâng, giống lần trước, chị nhớ giỏi thật!"],
                ["还是那样，再多放一点醋吧。", "The same, with a bit more vinegar.", "Vẫn vậy, cho thêm chút giấm."],
                ["今天想换中辣，挑战一下！", "Medium today; time for a challenge!", "Hôm nay đổi cay vừa, thử thách chút!"],
              ],
            ],
            [
              ["老顾客来了！狼牙土豆一份？调味我都熟悉了。", "My regular! One wolf-tooth potatoes? I know your seasoning by now.", "Khách quen đến rồi! Một phần khoai tây răng sói? Gia vị chị thuộc rồi."],
              ["好，马上炸！", "OK, frying now!", "Được, chiên ngay!"],
              [
                ["对，一份，调味你看着办。", "Yes, one; season it your way.", "Vâng, một phần, gia vị chị cứ làm."],
                ["老板，再来一份，跟以前一样。", "Boss, another one, same as before.", "Chị chủ, thêm một phần, như trước."],
                ["今天要两份，我朋友也要吃。", "Two today; my friend wants one too.", "Hôm nay lấy hai phần, bạn em cũng muốn ăn."],
              ],
            ],
          ],
          [
            [
              ["你为啥子喜欢我们家？", "Why do you like our stall?", "Sao em thích sạp chị?"],
              ["嘴巴真甜！下次见！", "Sweet talker! See you next time!", "Miệng ngọt ghê! Hẹn gặp lại!"],
              [
                ["土豆又脆又香，而且你很热情。", "The potatoes are crisp and fragrant, and you're so warm.", "Khoai giòn lại thơm, mà chị còn nhiệt tình."],
                ["因为你记得我，感觉像在家一样。", "Because you remember me; it feels like home.", "Vì chị nhớ em, cảm giác như ở nhà."],
              ],
            ],
            [
              ["下周还来不？", "Coming next week?", "Tuần sau còn đến không?"],
              ["好，给你留位置！", "Great, I'll keep a spot for you!", "Được, chị giữ chỗ cho!"],
              [
                ["一定来，下周见！", "Definitely. See you next week!", "Nhất định đến, tuần sau gặp!"],
                ["来，我还要带朋友来。", "Yes, and I'll bring friends.", "Đến chứ, em còn dẫn bạn đến."],
              ],
            ],
            [
              ["吃完了？味道还是那个味道吧？", "All done? Same old taste?", "Ăn xong rồi? Vẫn vị đó nhỉ?"],
              ["对，老味道才留得住人。", "Right, old flavours keep people coming back.", "Đúng, vị cũ mới giữ chân khách."],
              [
                ["对，还是那么好吃！", "Yes, as good as ever!", "Vâng, vẫn ngon như vậy!"],
                ["一样好吃，我会一直来。", "Just as good; I'll keep coming.", "Ngon y như cũ, em sẽ đến mãi."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
