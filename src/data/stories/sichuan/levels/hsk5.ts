import type { ArcScenes } from "../author";
import { ANNA, POPO, UNCLE, WANG, ZHOU } from "../world";

/**
 * HSK 5 · 深入了解四川美食文化. The wet market with 王婆婆 (斤 and 两, 花椒, 郫县豆瓣酱, 火候), the
 * stories behind 龙抄手, 赖汤圆 and 锅盔, and a weekend trip to Leshan with 小王 and 安娜.
 */
export const SC_HSK5: ArcScenes[] = [
  {
    id: "arc1",
    title: ["走进成都传统菜市场", "Exploring Chengdu's traditional food markets", "Vào chợ truyền thống Thành Đô"],
    summary: ["Early morning with 王婆婆: choosing ingredients, red vs green 花椒, real 郫县豆瓣酱, weighing by 斤 and 两, then cooking in her kitchen.", "Sáng sớm cùng bà Vương: chọn nguyên liệu, hoa tiêu đỏ và xanh, tương đậu Bì Huyện, cân theo 斤 và 两, rồi nấu ăn trong bếp bà."],
    events: [
      {
        id: "e1",
        title: ["清晨的菜市场", "An early morning at the market", "Chợ sáng sớm"],
        bg: "sc_wet_market",
        npc: POPO,
        hot: ["greens", "pork", "price", "chilies"],
        vocab: ["菜市场", "摊贩", "新鲜", "食材", "挑选", "价格", "品质"],
        note: ["Ask a senior how to choose (怎么挑) rather than what to buy: it invites a story.", "Hỏi người lớn cách chọn (怎么挑) thay vì mua gì: họ sẽ kể nhiều hơn."],
        wrong: ["婆婆，菜市场太脏了，我们去超市买冷冻的吧。", "Granny, the market's too dirty; let's buy frozen at the supermarket.", "Bà ơi, chợ bẩn quá, mình ra siêu thị mua đồ đông lạnh đi."],
        t: [
          [
            [
              ["小林，早上六点的菜市场最新鲜。你看，摊贩都认识我。今天你想学啥子？", "Xiao Lin, the market's freshest at six a.m. See, the stallholders all know me. What do you want to learn today?", "Tiểu Lâm, chợ sáu giờ sáng là tươi nhất. Nhìn kìa, người bán ai cũng quen bà. Hôm nay cháu muốn học gì?"],
              ["好，婆婆教你：先看颜色，再闻味道，最后问价格。", "Right, Granny will teach you: look at the colour, smell it, then ask the price.", "Được, bà dạy cháu: nhìn màu trước, ngửi mùi, cuối cùng hỏi giá."],
              [
                ["婆婆，我想学怎么挑选新鲜的食材。", "Granny, I want to learn how to pick fresh ingredients.", "Bà ơi, cháu muốn học cách chọn nguyên liệu tươi."],
                ["我想知道您怎么判断品质好不好。", "I want to know how you judge quality.", "Cháu muốn biết bà đánh giá chất lượng thế nào."],
                ["您跟摊贩这么熟，能教我怎么买菜吗？", "You know the stallholders so well; can you teach me how to shop?", "Bà quen người bán thế, dạy cháu cách đi chợ được không?"],
              ],
            ],
            [
              ["来得早！菜市场就是要早来，晚了好东西都被挑走了。你平时在哪儿买菜？", "You're early! You have to come early; later the good stuff's gone. Where do you usually shop?", "Đến sớm đấy! Đi chợ phải đi sớm, muộn là đồ ngon bị chọn hết. Bình thường cháu mua ở đâu?"],
              ["超市方便，但菜市场的人情味不一样。", "Supermarkets are convenient, but the market has a human touch.", "Siêu thị tiện, nhưng chợ có tình người khác hẳn."],
              [
                ["一般在超市，所以想跟您学学菜市场。", "Usually the supermarket, so I want to learn the market from you.", "Thường ở siêu thị, nên muốn học bà cách đi chợ."],
                ["我很少来菜市场，价格和品质都不太懂。", "I rarely come; I don't know prices or quality.", "Cháu ít đi chợ, giá cả và chất lượng đều không rành."],
                ["在老家我也去菜市场，可是这里的菜不一样。", "Back home I go to markets too, but the produce here is different.", "Ở quê cháu cũng đi chợ, nhưng rau ở đây khác."],
              ],
            ],
            [
              ["今天给你做回锅肉，先买食材。你觉得这把青菜新鲜不？", "Today I'll make you twice-cooked pork; first the ingredients. Is this bunch of greens fresh?", "Hôm nay bà nấu thịt luộc xào lại cho cháu, mua nguyên liệu trước. Bó rau này tươi không?"],
              ["眼睛尖！会挑菜就会过日子。", "Sharp eyes! Pick good vegetables and you can run a home.", "Mắt tinh đấy! Biết chọn rau là biết sống."],
              [
                ["叶子很挺，根也是绿的，应该很新鲜。", "The leaves are crisp and the roots green; should be fresh.", "Lá còn đứng, gốc còn xanh, chắc là tươi."],
                ["看起来新鲜，您教我怎么判断吧。", "Looks fresh; teach me how to tell.", "Trông tươi, bà dạy cháu cách nhận biết nhé."],
                ["这把有点黄了，旁边那把更好。", "This bunch is a bit yellow; the one next to it is better.", "Bó này hơi vàng, bó bên cạnh tốt hơn."],
              ],
            ],
          ],
          [
            [
              ["你看那个摊贩，跟我买了二十年了。为啥子我只在他那儿买？", "See that stallholder? I've bought from him for twenty years. Why only him?", "Cháu thấy người bán kia không? Bà mua ở đó hai mươi năm rồi. Sao bà chỉ mua ở đó?"],
              ["对，信得过，比便宜几毛钱重要。", "Right, trust matters more than saving a few jiao.", "Đúng, tin được thì quan trọng hơn rẻ vài hào."],
              [
                ["因为他的品质稳定，您信得过他。", "Because his quality is steady and you trust him.", "Vì chất lượng ổn định, bà tin ông ấy."],
                ["老顾客有好价格，也有好东西吧？", "Regulars get good prices and good stuff, right?", "Khách quen được giá tốt, hàng tốt nhỉ?"],
              ],
            ],
            [
              ["买菜不光是买东西，还是聊天。你发现没？", "Shopping isn't just buying; it's chatting too. Noticed?", "Đi chợ không chỉ là mua, còn là tán gẫu. Cháu để ý không?"],
              ["对喽，这就是生活。", "That's right, that's life.", "Đúng rồi, đó là cuộc sống."],
              [
                ["发现了，大家都像邻居一样。", "Yes, everyone's like neighbours.", "Có ạ, mọi người như hàng xóm vậy."],
                ["对，比超市热闹多了。", "Yes, much livelier than a supermarket.", "Vâng, náo nhiệt hơn siêu thị nhiều."],
              ],
            ],
            [
              ["回锅肉还差啥子食材，你记得不？", "What else do we need for twice-cooked pork, remember?", "Thịt luộc xào lại còn thiếu nguyên liệu gì, cháu nhớ không?"],
              ["记性好！走，去买肉。", "Good memory! Let's go buy pork.", "Nhớ giỏi! Đi, mua thịt."],
              [
                ["还要猪肉、蒜苗和豆瓣酱。", "Pork, garlic shoots and bean paste.", "Còn thịt heo, tỏi tây và tương đậu."],
                ["肥瘦相间的猪肉，对吧？", "Half-fat pork, right?", "Thịt nạc mỡ xen kẽ, đúng không bà?"],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["认识四川花椒", "Understanding Sichuan pepper", "Tìm hiểu hoa tiêu Tứ Xuyên"],
        bg: "sc_wet_market",
        npc: UNCLE,
        hot: ["pepper", "chilies", "price"],
        vocab: ["花椒", "麻味", "香气", "品种", "产地", "调料"],
        note: ["Asking the difference (有什么区别) lets the seller show expertise.", "Hỏi khác nhau thế nào (有什么区别) để người bán thể hiện hiểu biết."],
        wrong: ["花椒和胡椒是一样的东西吧？", "Sichuan pepper and black pepper are the same thing, right?", "Hoa tiêu với hạt tiêu là một thứ nhỉ?"],
        t: [
          [
            [
              ["哟，又是你！今天买花椒？红花椒、青花椒都有，汉源的最好。", "Oh, it's you again! Buying Sichuan pepper today? Red and green, and Hanyuan's the best.", "Ơ, lại là cháu! Hôm nay mua hoa tiêu à? Có hoa tiêu đỏ, hoa tiêu xanh, của Hán Nguyên là ngon nhất."],
              ["问得好：红的香，青的麻，做菜不一样。", "Good question: red is fragrant, green is numbing; they're for different dishes.", "Hỏi hay: đỏ thì thơm, xanh thì tê, nấu món khác nhau."],
              [
                ["张大爷，红花椒和青花椒有什么区别？", "Uncle Zhang, what's the difference between red and green pepper?", "Chú Trương, hoa tiêu đỏ và xanh khác nhau thế nào ạ?"],
                ["汉源是产地吗？那里的为什么最香？", "Is Hanyuan a growing area? Why is it the most fragrant?", "Hán Nguyên là nơi trồng ạ? Sao ở đó thơm nhất?"],
                ["这两个品种，做回锅肉用哪个？", "Which variety for twice-cooked pork?", "Hai loại này, làm thịt luộc xào lại dùng loại nào ạ?"],
              ],
            ],
            [
              ["你闻闻这两个，香气一样不？", "Smell these two. Same aroma?", "Cháu ngửi hai loại này xem, mùi giống nhau không?"],
              ["鼻子好！青的像柠檬，红的像木头香。", "Good nose! Green's like lemon, red's woody.", "Mũi thính đấy! Xanh như chanh, đỏ như mùi gỗ."],
              [
                ["不一样，青的更清香，红的更浓。", "No; green is fresher, red is richer.", "Không giống, xanh thơm mát hơn, đỏ đậm hơn."],
                ["红的香气更暖，青的有点像柠檬。", "Red smells warmer; green's a bit lemony.", "Đỏ mùi ấm hơn, xanh hơi giống chanh."],
                ["我闻不太出来，您给我讲讲吧。", "I can't really tell; please explain.", "Cháu ngửi không ra lắm, chú giải thích giúp."],
              ],
            ],
            [
              ["花椒是川菜的灵魂。你知道麻味从哪儿来不？", "Sichuan pepper is the soul of Sichuan food. Know where the numbing comes from?", "Hoa tiêu là linh hồn món Tứ Xuyên. Biết vị tê từ đâu ra không?"],
              ["对，最麻的是外面那层壳，籽不要。", "Right, the numbing is in the husk; you don't use the seeds.", "Đúng, tê nhất là lớp vỏ ngoài, hạt thì bỏ."],
              [
                ["是花椒的壳吧？籽好像不香。", "The husk, right? The seeds don't seem fragrant.", "Là vỏ hoa tiêu nhỉ? Hạt hình như không thơm."],
                ["不知道，是花椒里面的籽吗？", "No idea; the seeds inside?", "Cháu không biết, là hạt bên trong ạ?"],
                ["我听说开口的花椒比较麻。", "I heard the opened husks are more numbing.", "Cháu nghe nói hoa tiêu nứt vỏ thì tê hơn."],
              ],
            ],
          ],
          [
            [
              ["要买多少？一两还是二两？", "How much? One liang or two?", "Mua bao nhiêu? Một lạng hay hai lạng?"],
              ["一两够你用一个月了。", "One liang will last you a month.", "Một lạng đủ cháu dùng một tháng."],
              [
                ["先来一两红花椒，用完再来。", "One liang of red first; I'll come back when it's used up.", "Cho một lạng hoa tiêu đỏ trước, dùng hết lại đến."],
                ["一两就够了，我一个人做饭。", "One liang's enough; I cook for one.", "Một lạng là đủ, cháu nấu một mình."],
              ],
            ],
            [
              ["花椒怎么存才不跑味？你晓得不？", "How do you store pepper so it doesn't lose its aroma? Know?", "Hoa tiêu bảo quản thế nào để không mất mùi, biết không?"],
              ["对，密封，放阴凉的地方。", "Right: sealed, somewhere cool and dark.", "Đúng, đậy kín, để chỗ râm mát."],
              [
                ["放在密封的罐子里吧？", "In a sealed jar?", "Để trong hũ kín ạ?"],
                ["不知道，您教教我？", "I don't know; teach me?", "Cháu không biết, chú dạy cháu nhé?"],
              ],
            ],
            [
              ["你们国家有没有花椒？", "Is there Sichuan pepper in your country?", "Nước cháu có hoa tiêu không?"],
              ["那你带点回去给家里人尝尝！", "Then take some home for your family!", "Vậy mang ít về cho người nhà nếm!"],
              [
                ["山区有一种野生的香料，有点像。", "The mountains have a wild spice that's a bit similar.", "Vùng núi có một loại gia vị dại, hơi giống."],
                ["很少，我们那儿做菜一般不用花椒。", "Rarely; cooking back home seldom uses it.", "Rất ít, bên cháu nấu ăn thường không dùng hoa tiêu."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["购买郫县豆瓣酱", "Buying Pixian doubanjiang", "Mua tương đậu Bì Huyện"],
        bg: "sc_wet_market",
        npc: POPO,
        hot: ["doubanjiang", "chilies", "price"],
        vocab: ["郫县豆瓣酱", "发酵", "蚕豆", "辣椒", "传统工艺", "品质"],
        note: ["Repeating what you learned (所以…是…吧？) checks understanding warmly.", "Nhắc lại điều vừa học (所以…是…吧？) để xác nhận một cách thân thiện."],
        wrong: ["豆瓣酱就是番茄酱吧，哪个都一样。", "Bean paste is just ketchup; any will do.", "Tương đậu cũng như tương cà, loại nào cũng được."],
        t: [
          [
            [
              ["回锅肉离不开郫县豆瓣酱。好的豆瓣要晒好几年，你看颜色，红褐色、油亮亮的。", "Twice-cooked pork needs Pixian bean paste. Good paste is sun-fermented for years. See the colour: red-brown and glossy.", "Thịt luộc xào lại không thể thiếu tương đậu Bì Huyện. Tương ngon phải phơi mấy năm, nhìn màu kìa, nâu đỏ bóng dầu."],
              ["对头，蚕豆加辣椒，太阳晒、慢慢发酵，这是传统工艺。", "Exactly: broad beans and chili, sun-dried and slowly fermented. That's the traditional craft.", "Chuẩn, đậu tằm với ớt, phơi nắng, lên men từ từ, đó là nghề truyền thống."],
              [
                ["所以颜色越深，发酵的时间越长吧？", "So the darker it is, the longer it's fermented?", "Vậy màu càng đậm thì lên men càng lâu ạ?"],
                ["它跟普通辣椒酱有什么不一样？", "How is it different from ordinary chili sauce?", "Nó khác tương ớt thường thế nào ạ?"],
                ["闻起来有一种酱香，是因为发酵吗？", "It has a deep savoury smell; is that from fermenting?", "Ngửi có mùi tương, là do lên men ạ?"],
              ],
            ],
            [
              ["豆瓣酱有好多牌子，你会挑不？", "There are lots of bean paste brands. Can you choose?", "Tương đậu nhiều nhãn lắm, cháu biết chọn không?"],
              ["记住：红褐色、有酱香、蚕豆瓣看得见。", "Remember: red-brown, savoury aroma, visible bean pieces.", "Nhớ nhé: màu nâu đỏ, có mùi tương, thấy rõ mảnh đậu."],
              [
                ["不会，您教我怎么看品质。", "No; teach me how to judge quality.", "Không ạ, bà dạy cháu xem chất lượng."],
                ["是不是要看颜色和味道？", "Should I look at colour and smell?", "Có phải xem màu và mùi không bà?"],
                ["我只知道要买郫县的。", "I only know to buy the Pixian kind.", "Cháu chỉ biết phải mua loại Bì Huyện."],
              ],
            ],
            [
              ["这罐是一年的，那罐是三年的，价格差一倍。你说买哪个？", "This jar's one year, that one's three; twice the price. Which would you buy?", "Hũ này một năm, hũ kia ba năm, giá gấp đôi. Cháu nói mua hũ nào?"],
              ["想得周到！炒菜用老的，蘸水用新的。", "Thoughtful! Old for stir-frying, new for dipping.", "Chu đáo đấy! Xào dùng loại lâu năm, chấm dùng loại mới."],
              [
                ["做回锅肉的话，三年的更香吧？", "For twice-cooked pork, the three-year one is more fragrant?", "Làm thịt luộc xào lại thì loại ba năm thơm hơn nhỉ?"],
                ["先买一年的试试，看看区别。", "Try the one-year first to see the difference.", "Mua loại một năm thử trước, xem khác thế nào."],
                ["您平时用哪个，我就买哪个。", "I'll buy whichever you use.", "Bà thường dùng loại nào thì cháu mua loại đó."],
              ],
            ],
          ],
          [
            [
              ["豆瓣酱下锅前要剁细，你知道为啥不？", "You chop the paste fine before it goes in the wok. Know why?", "Tương đậu trước khi cho vào chảo phải băm nhỏ, biết vì sao không?"],
              ["对，剁细了才出红油。", "Right, chopped fine it releases its red oil.", "Đúng, băm nhỏ mới ra dầu đỏ."],
              [
                ["剁细了味道更容易出来吧？", "So the flavour comes out more easily?", "Băm nhỏ thì vị dễ ra hơn ạ?"],
                ["是为了炒出红油吗？", "To fry out the red oil?", "Để xào ra dầu đỏ ạ?"],
              ],
            ],
            [
              ["要买一斤还是半斤？", "One jin or half?", "Mua một cân hay nửa cân?"],
              ["对，豆瓣不会坏，越放越香。", "Right, it won't spoil; it gets better with age.", "Đúng, tương không hỏng, càng để càng thơm."],
              [
                ["一斤吧，以后经常做川菜。", "One jin; I'll cook Sichuan food often.", "Một cân đi ạ, sau này hay nấu món Tứ Xuyên."],
                ["半斤先试试，用得快再来。", "Half to try; I'll come back if I use it up.", "Nửa cân thử trước, dùng hết lại đến."],
              ],
            ],
            [
              ["你们国家有没有发酵的酱？", "Do you have fermented sauces in your country?", "Nước cháu có loại tương lên men không?"],
              ["看嘛，好吃的东西都要时间。", "See, good things take time.", "Thấy chưa, đồ ngon đều cần thời gian."],
              [
                ["有，有的酱要发酵好几个月。", "Yes; some sauces ferment for several months.", "Có, có loại tương phải lên men mấy tháng."],
                ["有，我老家有一种豆酱，也是用豆子做的。", "Yes, my hometown has a bean sauce made from beans too.", "Có, quê cháu có tương đậu, cũng làm từ đậu."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["买菜与讲价", "Bargaining and buying ingredients", "Mua đồ và mặc cả"],
        bg: "sc_wet_market",
        npc: UNCLE,
        hot: ["scale", "pepper", "greens", "garlic", "pork"],
        vocab: ["称重", "斤", "两", "价格", "讨价还价", "分量", "付款"],
        prop: { type: "wet_market_scale_cart", prompt: ["Weigh 半斤 (5 两) of 猪肉, 一斤 of 青菜 and 二两 of 红花椒, then check the total.", "Cân nửa cân (5 lạng) thịt heo, một cân rau xanh và hai lạng hoa tiêu đỏ, rồi kiểm tra tổng tiền."], goal: { cart: [["zhurou", 5], ["qingcai", 10], ["hongjiao", 2]] } },
        note: ["Bargain lightly with a reason (买得多 / 老顾客); 抹个零 (drop the small change) is the usual ask.", "Mặc cả nhẹ có lý do (mua nhiều / khách quen); 抹个零 (bỏ số lẻ) là yêu cầu phổ biến."],
        wrong: ["太贵了！不便宜一半我就报警。", "Too expensive! Half off or I'll call the police.", "Đắt quá! Không giảm một nửa tôi gọi cảnh sát."],
        t: [
          [
            [
              ["都称好了。你自己算算，一共多少？", "All weighed. Work it out yourself: how much altogether?", "Cân xong rồi. Cháu tự tính xem tổng bao nhiêu?"],
              ["算得对！老顾客嘛，抹个零，给你便宜点。", "Correct! You're a regular, so I'll round it down for you.", "Tính đúng! Khách quen mà, bỏ số lẻ, bớt cho cháu."],
              [
                ["一共{total}块，买得多，能不能抹个零？", "{total} yuan altogether; I'm buying a lot, could you drop the change?", "Tổng {total} tệ, cháu mua nhiều, bớt số lẻ được không ạ?"],
                ["{items}，一共{total}块，对吧？", "That's {total} yuan altogether, right?", "Tổng cộng {total} tệ, đúng không ạ?"],
                ["张大爷，算便宜一点嘛，我天天来。", "Uncle Zhang, a little cheaper? I come every day.", "Chú Trương, bớt chút đi ạ, ngày nào cháu cũng đến."],
              ],
            ],
            [
              ["斤和两会不会算？一斤十两，你要的都在秤上了。多少钱？", "Can you do 斤 and 两? Ten liang to a jin; everything's on the scale. How much?", "Biết tính cân và lạng không? Một cân mười lạng, đồ cháu cần đều trên cân rồi. Bao nhiêu tiền?"],
              ["对头，你比我孙子算得还快！", "Spot on; faster than my grandson!", "Chuẩn, tính nhanh hơn cả cháu nội chú!"],
              [
                ["我算了一下，{total}块。可以少一点吗？", "I worked it out: {total} yuan. Could it be a bit less?", "Cháu tính rồi, {total} tệ. Bớt chút được không ạ?"],
                ["一共{total}块，我扫码付款。", "{total} yuan; I'll pay by scanning.", "Tổng {total} tệ, cháu quét mã trả tiền."],
                ["{items}，分量都对，一共{total}块。", "Weights all correct; {total} yuan altogether.", "Cân đều đúng, tổng {total} tệ."],
              ],
            ],
            [
              ["你看秤：猪肉、青菜、花椒都称好了。会讨价还价不？", "Look at the scale: pork, greens and pepper all weighed. Can you bargain?", "Nhìn cân đi: thịt, rau, hoa tiêu cân xong rồi. Biết mặc cả không?"],
              ["哈哈，会讲价！好，送你一把葱。", "Ha, you can bargain! OK, a bunch of spring onion for free.", "Ha ha, biết mặc cả! Được, tặng cháu một bó hành."],
              [
                ["一共{total}块吧？送我一把葱就行。", "{total} yuan, right? Just throw in some spring onion.", "Tổng {total} tệ nhỉ? Tặng cháu bó hành là được."],
                ["我算的是{total}块，零头就不要了吧？", "I make it {total} yuan; skip the change?", "Cháu tính ra {total} tệ, bỏ số lẻ nhé?"],
                ["价格很公道，{total}块，我付款。", "Fair price; {total} yuan, I'll pay.", "Giá công bằng, {total} tệ, cháu trả."],
              ],
            ],
          ],
          [
            [
              ["扫码还是现金？", "Scan or cash?", "Quét mã hay tiền mặt?"],
              ["好，收到了，慢走！", "Got it, take care!", "Được, nhận rồi, đi cẩn thận!"],
              [
                ["扫码吧，您的码在哪儿？", "Scan; where's your code?", "Quét mã ạ, mã của chú đâu?"],
                ["现金吧，我带了零钱。", "Cash; I've got small change.", "Tiền mặt ạ, cháu có tiền lẻ."],
              ],
            ],
            [
              ["分量够不够？要不要再加点？", "Enough? Want a bit more?", "Đủ chưa? Thêm chút không?"],
              ["够就好，吃完再来。", "Good, come back when it's gone.", "Đủ là được, ăn hết lại đến."],
              [
                ["够了，一个人吃刚好。", "Enough, just right for one.", "Đủ rồi ạ, một người ăn vừa."],
                ["青菜再加二两吧。", "Two more liang of greens, please.", "Thêm hai lạng rau nữa ạ."],
              ],
            ],
            [
              ["你那个老秤看得懂不？", "Can you read that old steelyard?", "Cái cân đòn đó cháu đọc được không?"],
              ["学会了就是半个成都人了！", "Learn that and you're half Chengdu!", "Học được là nửa người Thành Đô rồi!"],
              [
                ["看不太懂，您教我看秤星吧。", "Not really; teach me to read the marks.", "Không rõ lắm, chú dạy cháu đọc vạch cân nhé."],
                ["看懂一点，秤杆平了就是准的吧？", "A bit; when the beam is level, it's accurate?", "Hiểu chút, đòn cân thăng bằng là chuẩn nhỉ?"],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["用买来的食材做饭", "Cooking with the ingredients", "Nấu ăn với nguyên liệu đã mua"],
        bg: "sc_kitchen",
        npc: POPO,
        hot: ["wok", "stove", "doubanjiang", "shelf"],
        vocab: ["炒菜", "火候", "翻炒", "调味", "比例", "步骤", "锅气"],
        mood: "surprised",
        note: ["When something goes wrong, ask for the fix (怎么补救) rather than just apologising.", "Khi có sự cố, hỏi cách cứu (怎么补救) thay vì chỉ xin lỗi."],
        wrong: ["火越大越好，一直开最大火就行。", "The bigger the flame the better; keep it on max.", "Lửa càng to càng tốt, cứ để lửa lớn nhất."],
        t: [
          [
            [
              ["哎呀，你豆瓣放多了，太咸太辣了！火候也大了点。咋办？", "Oh dear, too much bean paste: too salty and spicy! The heat's a bit high too. What now?", "Ối, cháu cho nhiều tương quá, mặn và cay quá! Lửa cũng hơi to. Làm sao đây?"],
              ["对，加点蒜苗和一点糖，比例就回来了。别慌！", "Right, add garlic shoots and a little sugar; the balance comes back. Don't panic!", "Đúng, thêm tỏi tây và chút đường là cân lại. Đừng hoảng!"],
              [
                ["婆婆，怎么补救？加点糖和蔬菜可以吗？", "Granny, how do I fix it? Can I add sugar and vegetables?", "Bà ơi, cứu thế nào ạ? Thêm đường và rau được không?"],
                ["我先把火关小，再加点别的菜平衡一下。", "I'll turn the heat down first, then add something to balance it.", "Cháu vặn nhỏ lửa trước, rồi thêm rau cho cân bằng."],
                ["对不起！下一步该怎么调味？", "Sorry! How should I season it next?", "Cháu xin lỗi! Bước tiếp theo nêm thế nào ạ?"],
              ],
            ],
            [
              ["锅冒烟了！豆瓣酱要小火炒出红油，你火开太大了。", "The wok's smoking! Bean paste needs low heat to release red oil; your flame's too high.", "Chảo bốc khói rồi! Tương phải xào lửa nhỏ cho ra dầu đỏ, cháu để lửa to quá."],
              ["好，转小火，慢慢翻炒，看到红油就对了。", "Good, low heat, stir slowly; when you see red oil it's right.", "Được, vặn nhỏ, đảo từ từ, thấy dầu đỏ là đúng."],
              [
                ["我马上关小火，是这样翻炒吗？", "Turning it down now; is this how I stir?", "Cháu vặn nhỏ ngay, đảo thế này phải không ạ?"],
                ["原来火候这么重要，您看着我炒。", "So heat control matters this much; watch me.", "Hóa ra lửa quan trọng thế, bà xem cháu xào nhé."],
                ["要不要先把锅拿起来？", "Should I lift the wok first?", "Có cần nhấc chảo lên trước không ạ?"],
              ],
            ],
            [
              ["你炒的回锅肉没有锅气。晓得啥子是锅气不？", "Your twice-cooked pork has no 'wok breath'. Know what that is?", "Thịt luộc xào lại cháu xào không có hơi chảo. Biết hơi chảo là gì không?"],
              ["对喽，火大、锅热、动作快，香味就出来了。", "That's it: big flame, hot wok, quick hands, and the aroma comes out.", "Đúng rồi, lửa to, chảo nóng, tay nhanh, mùi thơm sẽ ra."],
              [
                ["是大火快炒出来的那种香味吧？", "The aroma from quick, high-heat frying?", "Là mùi thơm do xào nhanh lửa lớn ạ?"],
                ["不知道，是不是锅要很热？", "Not sure; does the wok need to be very hot?", "Cháu không biết, có phải chảo phải rất nóng?"],
                ["您示范一次，我看看步骤。", "Show me once and I'll watch the steps.", "Bà làm mẫu một lần, cháu xem các bước."],
              ],
            ],
          ],
          [
            [
              ["这回尝尝，咋样？", "Taste it now. How is it?", "Giờ nếm thử, thế nào?"],
              ["记住这个比例，你就出师了。", "Remember these proportions and you've graduated.", "Nhớ tỉ lệ này là cháu xuất sư rồi."],
              [
                ["好多了！咸味和辣味都刚好。", "Much better! The salt and heat are just right.", "Ngon hơn nhiều! Mặn và cay đều vừa."],
                ["有锅气了，比刚才香多了。", "Now there's wok breath; much more fragrant.", "Có hơi chảo rồi, thơm hơn lúc nãy nhiều."],
              ],
            ],
            [
              ["回锅肉的步骤你记住了吗？", "Have you got the steps down?", "Các bước làm thịt luộc xào lại cháu nhớ chưa?"],
              ["好，下次你做给婆婆吃。", "Good; next time you cook for Granny.", "Được, lần sau cháu nấu cho bà ăn."],
              [
                ["先煮肉，再切片，最后跟豆瓣一起炒。", "Boil the pork, slice it, then fry with the bean paste.", "Luộc thịt trước, thái lát, cuối cùng xào với tương."],
                ["差不多，我写在本子上了。", "Mostly; I wrote them in my notebook.", "Gần hết, cháu ghi vào sổ rồi."],
              ],
            ],
            [
              ["婆婆的方子没写下来，都在脑子里。你想学不？", "Granny's recipes aren't written down; they're in my head. Want to learn?", "Công thức của bà không ghi lại, đều trong đầu. Cháu muốn học không?"],
              ["好，周末来，婆婆慢慢教。", "Good; come on weekends and I'll teach you slowly.", "Được, cuối tuần đến, bà dạy từ từ."],
              [
                ["想学！我可以每个周末来吗？", "Yes! Can I come every weekend?", "Muốn ạ! Cháu đến mỗi cuối tuần được không?"],
                ["想，我帮您写下来好不好？", "Yes; shall I write them down for you?", "Muốn ạ, cháu ghi lại giúp bà nhé?"],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["成都名小吃背后的故事", "The stories behind Chengdu's famous snacks", "Câu chuyện sau các món vặt nổi tiếng Thành Đô"],
    summary: ["Around 文殊院 and the old lanes: 龙抄手's thin wrappers, black-sesame 赖汤圆, crispy 锅盔, and a debate on tourist food vs everyday food.", "Quanh chùa Văn Thù và hẻm cũ: hoành thánh Long vỏ mỏng, chè trôi nước mè đen, bánh 锅盔 giòn, và tranh luận món cho khách du lịch với món thường ngày."],
    events: [
      {
        id: "e1",
        title: ["龙抄手的来历", "The story of Long Chao Shou", "Lai lịch hoành thánh Long"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["pot", "menu", "sign"],
        vocab: ["来历", "传统小吃", "馄饨", "馅料", "制作方法", "历史"],
        note: ["抄手 is the Sichuan word for 馄饨; using it shows you've listened.", "抄手 là từ Tứ Xuyên chỉ hoành thánh; dùng nó cho thấy bạn đã lắng nghe."],
        wrong: ["抄手就是把手放在口袋里吃的面条吧？", "Chao shou is noodles you eat with your hands in your pockets?", "抄手 là mì ăn khi đút tay vào túi à?"],
        t: [
          [
            [
              ["抄手就是北方说的馄饨。龙抄手是老字号，皮薄得能看见馅料。你想听它的来历不？", "Chao shou is what the north calls wonton. Long Chao Shou is an old brand; the wrappers are so thin you can see the filling. Want the story?", "抄手 là hoành thánh như phương Bắc gọi. Long Sao Thủ là hiệu lâu năm, vỏ mỏng đến nhìn thấy nhân. Muốn nghe lai lịch không?"],
              ["好，坐，我慢慢讲。", "Good, sit; I'll tell it slowly.", "Được, ngồi đi, tôi kể từ từ."],
              [
                ["想听！为什么叫“龙”抄手？", "Yes! Why is it called 'dragon' chao shou?", "Muốn nghe! Sao gọi là 'Long' ạ?"],
                ["好啊，这个传统小吃有多少年的历史了？", "Sure; how many years of history does this snack have?", "Được ạ, món vặt truyền thống này có lịch sử bao lâu rồi?"],
                ["想听，顺便学学它的制作方法。", "Yes, and I'd like to learn how it's made too.", "Muốn nghe, tiện học cách làm luôn."],
              ],
            ],
            [
              ["你吃过馄饨吧？在成都我们叫抄手，因为包的时候两只手像抄起来一样。", "Had wontons? In Chengdu we call them chao shou, because your hands fold like crossed arms when wrapping.", "Ăn hoành thánh rồi chứ? Ở Thành Đô gọi là 抄手, vì lúc gói hai tay như khoanh lại."],
              ["对，名字里都是生活。", "Right, names are full of everyday life.", "Đúng, trong cái tên toàn là đời sống."],
              [
                ["原来是这样！这个名字好形象。", "So that's it! What a vivid name.", "Hóa ra vậy! Cái tên thật hình tượng."],
                ["那“龙”是人的名字吗？", "Then is 'Long' someone's name?", "Vậy 'Long' là tên người ạ?"],
                ["真有意思，每个小吃都有来历。", "So interesting; every snack has a story.", "Thú vị thật, món nào cũng có lai lịch."],
              ],
            ],
            [
              ["抄手皮要薄、馅要嫩，汤要清。好的抄手讲究得很。你知道为什么皮这么薄不？", "Wrappers thin, filling tender, broth clear: good chao shou is fussy. Know why the wrapper's so thin?", "Vỏ phải mỏng, nhân phải mềm, nước phải trong: hoành thánh ngon cầu kỳ lắm. Biết sao vỏ mỏng thế không?"],
              ["对，靠手艺，几十年的功夫。", "Right, it's skill: decades of practice.", "Đúng, nhờ tay nghề, mấy chục năm công phu."],
              [
                ["是为了吃到馅料的鲜味吗？", "So you taste the freshness of the filling?", "Để ăn được vị ngọt của nhân ạ?"],
                ["是不是擀皮的方法很特别？", "Is the rolling method special?", "Có phải cách cán vỏ rất đặc biệt?"],
                ["不知道，您讲讲制作方法吧。", "I don't know; tell me how it's made.", "Cháu không biết, ông kể cách làm đi ạ."],
              ],
            ],
          ],
          [
            [
              ["要清汤的还是红油的？", "Clear broth or red oil?", "Nước trong hay dầu đỏ?"],
              ["好，马上包。", "OK, wrapping them now.", "Được, gói ngay."],
              [
                ["清汤的，我想尝尝馅料本来的味道。", "Clear; I want the filling's own flavour.", "Nước trong, cháu muốn nếm vị nguyên bản của nhân."],
                ["红油的，我已经爱上辣椒油了。", "Red oil; I'm hooked on chili oil now.", "Dầu đỏ, cháu mê dầu ớt rồi."],
              ],
            ],
            [
              ["你们国家有没有类似的？", "Anything similar in your country?", "Nước cháu có món tương tự không?"],
              ["哈哈，吃的东西走到哪儿都有亲戚。", "Ha, food has relatives everywhere.", "Ha ha, món ăn đi đâu cũng có họ hàng."],
              [
                ["有，名字不一样，样子差不多！", "Yes; a different name, but it looks about the same!", "Có, tên khác nhưng trông gần giống!"],
                ["有，但是我们的汤更甜一点。", "Yes, but our broth is a bit sweeter.", "Có, nhưng nước dùng bên cháu ngọt hơn chút."],
              ],
            ],
            [
              ["你家里人会包抄手不？", "Does your family make wontons?", "Nhà cháu có ai gói hoành thánh không?"],
              ["那下次来店里学！", "Then come learn at the shop!", "Vậy lần sau đến quán học!"],
              [
                ["我妈妈会，过年的时候常常包。", "My mum does, often at New Year.", "Mẹ cháu biết, Tết hay gói."],
                ["不会，但我很想学。", "No, but I'd love to learn.", "Không ạ, nhưng cháu rất muốn học."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["品尝赖汤圆", "Trying Lai Tangyuan", "Nếm chè trôi nước Lại"],
        bg: "sc_teahouse",
        npc: ANNA,
        hot: ["tangyuan", "gaiwan", "lantern"],
        vocab: ["汤圆", "糯米", "芝麻馅", "甜品", "口感", "传统"],
        note: ["Describing texture (口感) with 软软糯糯 sounds very natural in Chinese.", "Tả kết cấu (口感) bằng 软软糯糯 nghe rất tự nhiên."],
        wrong: ["汤圆是咸的，里面是牛肉。", "Tangyuan are savoury with beef inside.", "Chè trôi nước là món mặn, nhân thịt bò."],
        t: [
          [
            [
              ["小林，你尝尝这个赖汤圆，黑芝麻馅的。跟你老家的甜品像吗？", "Xiao Lin, try this Lai tangyuan, black-sesame filling. Like any dessert back home?", "Tiểu Lâm, nếm chè trôi nước Lại này đi, nhân mè đen. Giống món ngọt nào ở quê cậu không?"],
              ["真的吗？世界上的甜品都是亲戚！", "Really? Desserts around the world are all related!", "Thật à? Đồ ngọt trên thế giới đều là họ hàng!"],
              [
                ["很像我老家的一种甜品，也是糯米做的，不过馅不一样。", "Very like a dessert from back home, also glutinous rice, but a different filling.", "Rất giống một món ngọt ở quê mình, cũng làm từ nếp, nhưng nhân khác."],
                ["口感软软糯糯的，芝麻馅特别香。", "Soft and chewy, and the sesame filling's so fragrant.", "Mềm dẻo, nhân mè thơm đặc biệt."],
                ["我们也有类似的，不过是绿豆馅的。", "We have something similar, but with mung bean.", "Bên mình cũng có món tương tự, nhưng nhân đậu xanh."],
              ],
            ],
            [
              ["我第一次吃汤圆，差点被烫到！你吃过吗？", "My first tangyuan and I nearly burned myself! Had them before?", "Lần đầu mình ăn chè trôi, suýt bị bỏng! Cậu ăn bao giờ chưa?"],
              ["对，小口小口吃，馅很烫。", "Right, small bites; the filling's hot.", "Đúng, ăn từng miếng nhỏ, nhân nóng lắm."],
              [
                ["吃过，要先咬一小口，芝麻馅很烫。", "Yes; take a small bite first, the sesame's hot.", "Ăn rồi, phải cắn miếng nhỏ trước, nhân mè nóng lắm."],
                ["我们国家也有类似的甜品，我很熟悉。", "My country has a similar dessert; I know it well.", "Nước mình cũng có món ngọt tương tự, mình quen lắm."],
                ["吃过，但这个比家乡的更甜。", "Yes, but this is sweeter than at home.", "Ăn rồi, nhưng cái này ngọt hơn ở quê."],
              ],
            ],
            [
              ["听说赖汤圆是一个姓赖的人开始卖的，很传统。你喜欢这个口感吗？", "I heard Lai tangyuan was started by a man named Lai; very traditional. Do you like the texture?", "Nghe nói chè trôi nước Lại do một người họ Lại bán đầu tiên, rất truyền thống. Cậu thích kết cấu này không?"],
              ["我也是！吃完心里暖暖的。", "Me too! It warms your heart.", "Mình cũng vậy! Ăn xong thấy ấm lòng."],
              [
                ["喜欢，糯米很软，又不太粘牙。", "Yes, the rice is soft and not too sticky.", "Thích, nếp mềm mà không dính răng lắm."],
                ["很喜欢，让我想起家乡的甜品。", "Very much; it reminds me of desserts from home.", "Rất thích, làm mình nhớ món chè quê nhà."],
                ["喜欢，芝麻的香味很浓。", "Yes, the sesame aroma is so rich.", "Thích, mùi mè đậm lắm."],
              ],
            ],
          ],
          [
            [
              ["在你们国家，什么时候吃这种甜品？", "When do people eat this in your country?", "Ở nước cậu ăn món này vào dịp nào?"],
              ["中国也是！元宵节吃汤圆。", "Same in China! Tangyuan at the Lantern Festival.", "Trung Quốc cũng vậy! Tết Nguyên Tiêu ăn chè trôi."],
              [
                ["过年过节的时候，家家户户都做。", "At New Year and festivals every family makes it.", "Dịp Tết và lễ, nhà nhà đều làm."],
                ["节日的时候吃，意思是团团圆圆。", "At festivals; it means family togetherness.", "Ăn vào dịp lễ, ý nghĩa là đoàn viên."],
              ],
            ],
            [
              ["你最喜欢什么馅？", "Favourite filling?", "Cậu thích nhân gì nhất?"],
              ["那我们下次再来试别的馅。", "Then let's come back and try another.", "Vậy lần sau mình đến thử nhân khác."],
              [
                ["芝麻馅，太香了。", "Sesame; so fragrant.", "Nhân mè, thơm quá."],
                ["还是绿豆的，因为是家乡的味道。", "Still mung bean; it tastes of home.", "Vẫn là đậu xanh, vì là vị quê nhà."],
              ],
            ],
            [
              ["要不要再来一碗？", "Another bowl?", "Thêm một bát nữa không?"],
              ["好，那我们去走走。", "OK, let's go for a walk.", "Được, vậy mình đi dạo."],
              [
                ["不了，我想留点肚子吃锅盔。", "No, I'm saving room for guokui.", "Thôi, mình để bụng ăn bánh 锅盔."],
                ["好啊，分着吃吧。", "Sure, let's share.", "Được, chia nhau ăn nhé."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["锅盔的故事", "The story of guokui", "Câu chuyện bánh 锅盔"],
        bg: "sc_breakfast",
        npc: WANG,
        hot: ["guokui", "steamer", "awning"],
        vocab: ["锅盔", "面团", "烘烤", "酥脆", "制作", "地方特色"],
        note: ["Ask about local variation (每个地方都不一样吗？) to show cultural curiosity.", "Hỏi về khác biệt vùng miền (每个地方都不一样吗？) thể hiện tò mò văn hóa."],
        wrong: ["锅盔是用来戴在头上的帽子吧？", "Guokui is a hat you wear on your head?", "锅盔 là cái mũ đội đầu à?"],
        t: [
          [
            [
              ["你看师傅，面团擀开，包上馅，先烙再放进炉子烘烤。锅盔要吃刚出炉的！你想要啥馅？", "Watch the master: roll the dough, add filling, pan-sear then bake in the oven. Guokui must be fresh out! Which filling?", "Nhìn sư phụ kìa: cán bột, cho nhân, áp chảo rồi nướng trong lò. 锅盔 phải ăn khi vừa ra lò! Cậu muốn nhân gì?"],
              ["好，两个！刚出炉的最酥脆。", "Right, two! Fresh from the oven they're crispiest.", "Được, hai cái! Vừa ra lò là giòn nhất."],
              [
                ["我想试试牛肉馅的，听说最有地方特色。", "Beef; I hear it's the most local.", "Tớ muốn thử nhân bò, nghe nói đặc trưng nhất."],
                ["来个夹凉粉的吧，看起来好特别。", "One stuffed with cold jelly noodles; it looks so special.", "Lấy cái kẹp miến lạnh đi, trông đặc biệt quá."],
                ["你推荐哪个馅？我都想尝尝。", "Which filling do you recommend? I want to try them all.", "Cậu gợi ý nhân nào? Tớ muốn thử hết."],
              ],
            ],
            [
              ["听，咔嚓咔嚓，这就是锅盔的酥脆！你知道它为什么叫锅盔不？", "Listen to that crunch: that's guokui crispness! Know why it's called guokui?", "Nghe kìa, rộp rộp, đó là độ giòn của 锅盔! Biết sao gọi là 锅盔 không?"],
              ["有人说像古代的头盔，有人说是锅里烙的。说法多得很。", "Some say it looks like an ancient helmet, others say it's seared in a pan. Lots of stories.", "Có người bảo giống mũ giáp xưa, có người bảo vì áp chảo. Nhiều giả thuyết lắm."],
              [
                ["是不是因为样子像头盔？", "Is it because it looks like a helmet?", "Có phải vì hình dạng giống mũ giáp?"],
                ["不知道，跟锅有关系吧？", "No idea; something to do with a pan?", "Không biết, liên quan đến cái chảo nhỉ?"],
                ["你给我讲讲它的来历吧。", "Tell me the story behind it.", "Cậu kể tớ nghe lai lịch đi."],
              ],
            ],
            [
              ["锅盔在四川到处都有，每个地方做法不一样。你想吃哪种？", "Guokui is everywhere in Sichuan, made differently in each place. Which kind?", "锅盔 ở Tứ Xuyên đâu cũng có, mỗi nơi làm khác nhau. Cậu muốn ăn loại nào?"],
              ["走，排队！这家是成都人最爱的。", "Let's queue! Chengdu people love this one.", "Đi, xếp hàng! Quán này người Thành Đô thích nhất."],
              [
                ["每个地方都不一样吗？那先吃成都的。", "Different everywhere? Then Chengdu-style first.", "Mỗi nơi đều khác à? Vậy ăn kiểu Thành Đô trước."],
                ["想吃最酥脆的那种。", "The crispiest kind.", "Muốn ăn loại giòn nhất."],
                ["甜的咸的都有吗？我想要咸的。", "Sweet and savoury? I'd like savoury.", "Có cả ngọt cả mặn à? Tớ muốn mặn."],
              ],
            ],
          ],
          [
            [
              ["跟你老家的面包比呢？", "Compared with the bread back home?", "So với bánh mì ở quê cậu thì sao?"],
              ["哈哈，都是街头的好朋友。", "Ha, they're both street-food friends.", "Ha ha, đều là bạn tốt của đường phố."],
              [
                ["都可以夹馅，但锅盔更酥，我们的面包更软。", "Both take fillings, but guokui is flakier and our bread softer.", "Đều kẹp nhân được, nhưng 锅盔 giòn hơn, bánh mì bên mình mềm hơn."],
                ["都很方便，边走边吃。", "Both handy; eat on the go.", "Đều tiện, vừa đi vừa ăn."],
              ],
            ],
            [
              ["师傅一天要做几百个，你觉得辛苦不？", "The master makes hundreds a day. Hard work, huh?", "Sư phụ một ngày làm mấy trăm cái, cậu thấy vất vả không?"],
              ["对，每个小吃后面都是手艺人。", "Right, behind every snack is a craftsperson.", "Đúng, sau mỗi món vặt là một người thợ."],
              [
                ["很辛苦，一直站在炉子旁边。", "Very; standing by the oven all day.", "Vất vả lắm, đứng cạnh lò suốt."],
                ["辛苦，但他做得又快又好。", "Hard, but fast and great.", "Vất vả, nhưng làm nhanh mà ngon."],
              ],
            ],
            [
              ["吃饱了没？", "Full yet?", "No chưa?"],
              ["那明天带你去宽窄巷子看看。", "Then tomorrow I'll show you Kuanzhai Alley.", "Vậy mai dẫn cậu đi xem Khoan Trách Hạng."],
              [
                ["饱了，锅盔很顶饱。", "Yes, guokui is filling.", "No rồi, 锅盔 chắc bụng lắm."],
                ["还没，还能再吃一个！", "Not yet, I could eat another!", "Chưa, còn ăn được thêm cái nữa!"],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["游客吃的和当地人吃的有什么不同", "Tourist food versus everyday food", "Món cho khách du lịch và món người địa phương ăn"],
        bg: "sc_noodle_shop",
        npc: WANG,
        hot: ["sign", "lantern", "menu"],
        vocab: ["游客", "本地人", "商业化", "地道", "口碑", "日常消费"],
        note: ["Hedge a view with 我觉得… 不过… so a debate stays friendly.", "Nói quan điểm bằng 我觉得… 不过… để tranh luận vẫn thân thiện."],
        wrong: ["游客多的地方一定是最好吃的。", "Wherever has lots of tourists must be the tastiest.", "Chỗ nhiều khách du lịch chắc chắn ngon nhất."],
        t: [
          [
            [
              ["宽窄巷子一碗担担面三十块，奎星楼街才十二块。你觉得游客吃的和本地人吃的有啥不同？", "A bowl of dan dan noodles is thirty yuan in Kuanzhai Alley and twelve on Kuixinglou Street. How's tourist food different from what locals eat?", "Ở Khoan Trách Hạng một bát mì đam đam ba mươi tệ, phố Khuê Tinh Lâu chỉ mười hai. Cậu thấy món khách du lịch ăn với người địa phương ăn khác gì?"],
              ["说得好，商业化不全是坏事，但口碑靠的是回头客。", "Well said: commercialisation isn't all bad, but reputation comes from repeat customers.", "Nói hay, thương mại hóa không hẳn xấu, nhưng tiếng thơm nhờ khách quay lại."],
              [
                ["我觉得游客街更商业化，不过环境也更好。本地店靠口碑。", "Tourist streets are more commercial, though nicer; local shops live on reputation.", "Tớ thấy phố du lịch thương mại hơn, nhưng không gian đẹp hơn. Quán địa phương sống nhờ tiếng thơm."],
                ["游客店卖的是体验，本地店卖的是日常消费。", "Tourist shops sell an experience; local shops sell everyday meals.", "Quán du lịch bán trải nghiệm, quán địa phương bán bữa ăn thường ngày."],
                ["价格差这么多，地道的味道可能在小店里。", "With such a price gap, the authentic taste may be in small shops.", "Giá chênh thế, vị chuẩn có lẽ ở quán nhỏ."],
              ],
            ],
            [
              ["很多游客说宽窄巷子的小吃“不地道”。你同意不？", "Lots of tourists say Kuanzhai Alley snacks are 'not authentic'. Agree?", "Nhiều khách du lịch nói đồ ăn ở Khoan Trách Hạng 'không chuẩn'. Cậu đồng ý không?"],
              ["对，不能一棒子打死。", "Right, you can't condemn them all at once.", "Đúng, không thể vơ đũa cả nắm."],
              [
                ["不完全同意，有些店也很用心，只是价格贵。", "Not entirely; some shops care a lot, they're just pricey.", "Không hoàn toàn, có quán cũng làm tâm huyết, chỉ là đắt."],
                ["有一点同意，因为味道要照顾所有游客。", "A bit; the flavour has to suit every tourist.", "Đồng ý một phần, vì vị phải chiều mọi du khách."],
                ["我觉得要看具体的店，不能都说不地道。", "Depends on the shop; you can't call them all inauthentic.", "Tớ thấy tùy quán, không thể nói tất cả đều không chuẩn."],
              ],
            ],
            [
              ["本地人平时吃饭去哪儿？你发现规律没？", "Where do locals eat day to day? Noticed a pattern?", "Người địa phương bình thường ăn ở đâu? Cậu phát hiện quy luật chưa?"],
              ["观察得好！老街坊吃了几十年，口碑最真。", "Good observation! Decades of neighbourhood diners make the truest reputation.", "Quan sát tốt! Hàng xóm ăn mấy chục năm, tiếng thơm thật nhất."],
              [
                ["去小区附近的老店，很多都是老顾客。", "Old shops near their homes, mostly regulars.", "Đến quán cũ gần khu nhà, phần lớn là khách quen."],
                ["招牌不大，但是排队的都是本地人。", "Small signs, but the queues are all locals.", "Biển hiệu không to, nhưng người xếp hàng toàn dân địa phương."],
                ["价格实惠的地方，天天吃也不贵。", "Affordable places, cheap enough to eat daily.", "Chỗ giá phải chăng, ăn ngày nào cũng không đắt."],
              ],
            ],
          ],
          [
            [
              ["那你以后带朋友来成都，去哪儿？", "So when friends visit Chengdu, where will you take them?", "Vậy sau này bạn bè đến Thành Đô, cậu dẫn đi đâu?"],
              ["这个安排巴适！", "That plan is perfect!", "Sắp xếp vậy tuyệt!"],
              [
                ["白天逛宽窄巷子，吃饭去奎星楼街。", "Kuanzhai Alley by day, dinner on Kuixinglou Street.", "Ban ngày dạo Khoan Trách Hạng, ăn ở phố Khuê Tinh Lâu."],
                ["都去，让他们自己比较。", "Both, and let them compare.", "Đi cả hai, để họ tự so sánh."],
              ],
            ],
            [
              ["你觉得商业化对老街是好事还是坏事？", "Is commercialisation good or bad for old streets?", "Cậu thấy thương mại hóa tốt hay xấu cho phố cũ?"],
              ["对，关键是平衡。", "Right, the key is balance.", "Đúng, mấu chốt là cân bằng."],
              [
                ["有好处也有问题，要看怎么管理。", "Both upsides and problems; depends on management.", "Có lợi cũng có vấn đề, tùy cách quản lý."],
                ["能带来生意，但不能把本地人赶走。", "It brings business but mustn't push locals out.", "Mang lại việc làm ăn, nhưng không được đẩy dân địa phương đi."],
              ],
            ],
            [
              ["你的美食清单要不要加一条“本地人推荐”？", "Add 'local picks' to your food list?", "Danh sách món ngon có muốn thêm mục 'người địa phương gợi ý' không?"],
              ["好，我来当你的顾问！", "Great, I'll be your adviser!", "Được, tớ làm cố vấn cho cậu!"],
              [
                ["好主意，你帮我写几家。", "Good idea; write a few for me.", "Ý hay, cậu viết giúp vài quán."],
                ["要加，以后先问本地人。", "Yes; from now on I'll ask locals first.", "Thêm chứ, sau này hỏi người địa phương trước."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["周末去乐山吃美食", "A weekend food trip to Leshan", "Cuối tuần đi Lạc Sơn ăn ngon"],
    summary: ["High-speed rail with 小王 and 安娜: 钵钵鸡 in red oil and 藤椒, braised 甜皮鸭, the old street's 烟火气, and what makes Leshan food Leshan.", "Tàu cao tốc cùng 小王 và 安娜: gà bát bát dầu đỏ và tiêu đằng, vịt da ngọt, không khí khói bếp phố cổ, và điều làm nên vị Lạc Sơn."],
    events: [
      {
        id: "e1",
        title: ["计划一次美食之旅", "Planning the food trip", "Lên kế hoạch chuyến ăn"],
        bg: "sc_teahouse",
        npc: ANNA,
        hot: ["gaiwan", "chair", "ginkgo"],
        vocab: ["周末旅行", "交通方式", "住宿", "行程", "特色菜", "当地美食"],
        note: ["Propose with 要不… (要不我们坐高铁？) to sound collaborative.", "Đề xuất bằng 要不… (要不我们坐高铁？) để nghe như cùng bàn bạc."],
        wrong: ["去乐山要坐飞机，要飞五个小时。", "We have to fly to Leshan; it's a five-hour flight.", "Đi Lạc Sơn phải bay, bay năm tiếng."],
        t: [
          [
            [
              ["小王说乐山的美食最多！周末去两天，交通方式、住宿你来安排？", "Xiao Wang says Leshan has the most food! Two days this weekend; can you sort transport and a place to stay?", "小王 nói Lạc Sơn nhiều món ngon nhất! Cuối tuần đi hai ngày, phương tiện và chỗ ở cậu sắp xếp nhé?"],
              ["太好了，高铁快，住老街附近吃东西方便。", "Great: the train's fast, and staying near the old street makes eating easy.", "Tuyệt, tàu cao tốc nhanh, ở gần phố cổ ăn uống tiện."],
              [
                ["要不我们坐高铁？一个小时就到，住在老街附近。", "How about the high-speed train? Just an hour; we'll stay near the old street.", "Hay mình đi tàu cao tốc? Một tiếng là tới, ở gần phố cổ."],
                ["我来订高铁票，你订住宿怎么样？", "I'll book the train; you book the room?", "Mình đặt vé tàu, cậu đặt chỗ ở nhé?"],
                ["先排行程吧：第一天吃钵钵鸡，第二天吃跷脚牛肉。", "Itinerary first: bobo chicken day one, qiaojiao beef day two.", "Lên lịch trình trước: ngày đầu ăn gà bát bát, ngày hai ăn bò kiều cước."],
              ],
            ],
            [
              ["我列了乐山的特色菜：钵钵鸡、甜皮鸭、跷脚牛肉、豆腐脑……太多了！行程怎么排？", "I listed Leshan specialities: bobo chicken, sweet-skin duck, qiaojiao beef, tofu pudding… so many! How do we plan it?", "Mình liệt kê món đặc sản Lạc Sơn: gà bát bát, vịt da ngọt, bò kiều cước, đậu hũ non… nhiều quá! Lịch trình sắp thế nào?"],
              ["好，早中晚各一个，完美！", "Good, one for each meal: perfect!", "Được, sáng trưa tối mỗi bữa một món, hoàn hảo!"],
              [
                ["早上吃豆腐脑，中午跷脚牛肉，晚上钵钵鸡。", "Tofu pudding for breakfast, qiaojiao beef lunch, bobo chicken dinner.", "Sáng ăn đậu hũ non, trưa bò kiều cước, tối gà bát bát."],
                ["按地图走，在同一条街的放一起吃。", "Follow the map; group the ones on the same street.", "Theo bản đồ, món cùng một phố thì ăn chung."],
                ["甜皮鸭可以买回成都，别的在当地吃。", "Duck can come back to Chengdu; eat the rest there.", "Vịt da ngọt mua về Thành Đô, món khác ăn tại chỗ."],
              ],
            ],
            [
              ["坐大巴便宜，坐高铁快。我们怎么去？", "The coach is cheap, the train is fast. How shall we go?", "Xe khách rẻ, tàu cao tốc nhanh. Mình đi bằng gì?"],
              ["同意，时间要留给吃！", "Agreed, save the time for eating!", "Đồng ý, thời gian để dành cho ăn!"],
              [
                ["坐高铁吧，多出来的时间可以多吃一顿。", "The train; the time saved means one more meal.", "Đi tàu cao tốc đi, thời gian dư ra ăn thêm một bữa."],
                ["高铁票不贵，我们早点出发。", "Train tickets aren't expensive; let's leave early.", "Vé tàu không đắt, mình đi sớm."],
                ["我都可以，你们决定吧。", "Either's fine; you decide.", "Mình sao cũng được, các cậu quyết."],
              ],
            ],
          ],
          [
            [
              ["预算呢？每个人多少钱？", "Budget? How much each?", "Ngân sách thì sao? Mỗi người bao nhiêu?"],
              ["够了，乐山东西实惠。", "Enough; Leshan is good value.", "Đủ rồi, đồ ở Lạc Sơn rẻ."],
              [
                ["每人五百块左右，吃的多一点。", "About 500 yuan each, mostly on food.", "Mỗi người khoảng năm trăm tệ, ăn là chính."],
                ["住宿便宜点，钱留着吃当地美食。", "Cheap room, money for local food.", "Ở rẻ thôi, tiền để ăn đặc sản."],
              ],
            ],
            [
              ["要不要顺便去看乐山大佛？", "Shall we see the Giant Buddha too?", "Có ghé xem Đại Phật Lạc Sơn không?"],
              ["好，吃和玩都不能少！", "Yes, eating and sightseeing both!", "Được, ăn và chơi đều không thể thiếu!"],
              [
                ["当然，早上去，人少一点。", "Of course; in the morning, fewer people.", "Tất nhiên, đi buổi sáng cho vắng."],
                ["去，看完正好去吃午饭。", "Yes, then straight to lunch.", "Đi, xem xong vừa kịp ăn trưa."],
              ],
            ],
            [
              ["小王说他知道一家本地人去的店，我们信他吗？", "Xiao Wang knows a local spot. Trust him?", "小王 nói biết quán dân địa phương hay đi, tin cậu ấy không?"],
              ["哈哈，那就跟着小王走。", "Ha, then follow Xiao Wang.", "Ha ha, vậy theo 小王 thôi."],
              [
                ["信！他从来没让我们失望过。", "Yes! He's never let us down.", "Tin! Cậu ấy chưa bao giờ làm mình thất vọng."],
                ["信，本地人的推荐最可靠。", "Yes, local tips are the most reliable.", "Tin, người địa phương giới thiệu là đáng tin nhất."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["第一次吃钵钵鸡", "Trying Leshan bobo chicken", "Lần đầu ăn gà bát bát"],
        bg: "sc_leshan",
        npc: ANNA,
        hot: ["bobo", "sign", "plaque"],
        vocab: ["钵钵鸡", "冷串串", "红油", "浸泡", "调料", "风味"],
        prop: { type: "skewer_pot_counter", prompt: ["Pick 10 cold skewers from the 钵钵 (red oil or 藤椒), then count the sticks for the bill.", "Chọn 10 xiên nguội trong bát (dầu đỏ hoặc tiêu đằng), rồi đếm que để tính tiền."], goal: { mode: "bobo", sticks: 10 } },
        note: ["Compare with something both of you know (跟串串香比…) to describe a new taste.", "So sánh với món cả hai đều biết (跟串串香比…) để tả vị mới."],
        wrong: ["钵钵鸡要放进锅里煮半个小时再吃。", "Bobo chicken has to be boiled for half an hour first.", "Gà bát bát phải cho vào nồi nấu nửa tiếng rồi mới ăn."],
        t: [
          [
            [
              ["钵钵鸡是冷的！串串都泡在红油里，还有藤椒的。跟成都的串串香比，你觉得哪儿不一样？", "Bobo chicken is cold! The skewers soak in red oil, or rattan pepper. How's it different from Chengdu's chuan chuan?", "Gà bát bát là món nguội! Xiên ngâm trong dầu đỏ, còn có loại tiêu đằng. So với xiên lẩu Thành Đô, cậu thấy khác gì?"],
              ["对，冷的更清爽，夏天吃最好。", "Right, cold is more refreshing; best in summer.", "Đúng, nguội thì thanh mát hơn, mùa hè ăn là nhất."],
              [
                ["串串香是热锅煮，钵钵鸡是冷串串浸泡，风味更清爽。", "Chuan chuan is cooked in a hot pot; bobo chicken is cold skewers soaked, so it's fresher.", "Xiên lẩu nấu nồi nóng, gà bát bát là xiên nguội ngâm, vị thanh hơn."],
                ["一个热一个冷，我觉得藤椒的特别香。", "One hot, one cold; the rattan pepper one is especially fragrant.", "Một nóng một nguội, mình thấy loại tiêu đằng thơm đặc biệt."],
                ["一共{total}块，比成都的还便宜！", "{total} yuan altogether, cheaper than Chengdu!", "Tổng {total} tệ, còn rẻ hơn Thành Đô!"],
              ],
            ],
            [
              ["我选了藤椒的，你选了红油的。我们交换尝尝？", "I picked rattan pepper, you picked red oil. Swap a taste?", "Mình chọn tiêu đằng, cậu chọn dầu đỏ. Đổi nếm thử nhé?"],
              ["哇，我也更喜欢你的！", "Wow, I like yours more too!", "Ồ, mình cũng thích của cậu hơn!"],
              [
                ["好啊！红油的更香，藤椒的更麻更清新。", "Sure! Red oil is richer; rattan pepper is more numbing and fresh.", "Được! Dầu đỏ thơm hơn, tiêu đằng tê hơn và tươi mát hơn."],
                ["换！我数了竹签，一共{total}块。", "Swap! I counted the sticks: {total} yuan.", "Đổi! Mình đếm que rồi, tổng {total} tệ."],
                ["你的调料是绿色的，好特别。", "Your sauce is green, how unusual.", "Nước sốt của cậu màu xanh, đặc biệt ghê."],
              ],
            ],
            [
              ["老板说钵钵鸡是按签子算钱的，跟成都一样。你来算？", "The owner says bobo chicken is priced by the stick, like in Chengdu. You do the maths?", "Ông chủ nói gà bát bát tính tiền theo que, giống Thành Đô. Cậu tính nhé?"],
              ["厉害，你都成本地人了。", "Impressive, you're practically a local.", "Giỏi đấy, cậu thành dân địa phương rồi."],
              [
                ["我算好了，一共{total}块。", "Done: {total} yuan.", "Mình tính xong rồi, tổng {total} tệ."],
                ["签子都在这儿，荤的素的分开数。", "Sticks are here; count meat and veg separately.", "Que đều ở đây, đếm riêng mặn và chay."],
                ["交给我，在成都我已经练过了！", "Leave it to me; I practised in Chengdu!", "Để mình, ở Thành Đô mình luyện rồi!"],
              ],
            ],
          ],
          [
            [
              ["为什么冷的也这么入味？", "Why is it so flavourful even cold?", "Sao nguội mà vẫn ngấm vị thế?"],
              ["对，时间就是调料。", "Right, time is an ingredient.", "Đúng, thời gian cũng là gia vị."],
              [
                ["因为串串在调料里浸泡了很久。", "Because the skewers soak in the sauce a long time.", "Vì xiên ngâm trong nước sốt rất lâu."],
                ["红油是提前做好的，味道全进去了。", "The red oil is made ahead; the flavour soaks in.", "Dầu đỏ làm sẵn, vị ngấm hết vào."],
              ],
            ],
            [
              ["你最喜欢哪一串？", "Which skewer's your favourite?", "Cậu thích xiên nào nhất?"],
              ["我也是！再拿两串。", "Same! Two more.", "Mình cũng vậy! Lấy thêm hai xiên."],
              [
                ["鸡胗，脆脆的，很有嚼劲。", "Gizzard: crunchy and chewy.", "Mề gà, giòn giòn, dai dai."],
                ["藕片，吸满了红油。", "Lotus root, full of red oil.", "Củ sen, ngấm đầy dầu đỏ."],
              ],
            ],
            [
              ["要不要给小王带一份？", "Take some for Xiao Wang?", "Mang một phần cho 小王 không?"],
              ["好，打包！", "Yes, to go!", "Được, gói mang về!"],
              [
                ["要，他肯定喜欢藤椒的。", "Yes, he'll love the rattan pepper one.", "Có, chắc cậu ấy thích loại tiêu đằng."],
                ["他是本地人，应该吃过了吧？", "He's local; surely he's had it?", "Cậu ấy dân bản địa, chắc ăn rồi nhỉ?"],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["品尝甜皮鸭", "Discovering sweet-skin duck", "Nếm vịt da ngọt"],
        bg: "sc_leshan",
        npc: WANG,
        hot: ["duck", "sign", "tofu"],
        vocab: ["甜皮鸭", "卤制", "糖色", "鸭皮", "酥脆", "口味"],
        note: ["先…再…最后… lays out a cooking process clearly.", "先…再…最后… trình bày quy trình nấu rõ ràng."],
        wrong: ["甜皮鸭是用巧克力做的。", "Sweet-skin duck is made with chocolate.", "Vịt da ngọt làm bằng sô-cô-la."],
        t: [
          [
            [
              ["这就是乐山甜皮鸭！先卤制，再炸，最后刷上糖色，鸭皮又甜又酥脆。你尝出来没？", "This is Leshan sweet-skin duck! Braised, then fried, then brushed with caramel, so the skin's sweet and crisp. Can you taste it?", "Đây là vịt da ngọt Lạc Sơn! Kho trước, rồi chiên, cuối cùng phết nước đường, da vừa ngọt vừa giòn. Cậu nếm ra không?"],
              ["对头，咸里带甜，乐山人的口味。", "Exactly, salty with sweetness: the Leshan palate.", "Chuẩn, mặn pha ngọt, khẩu vị người Lạc Sơn."],
              [
                ["尝出来了！外面甜甜的，里面是卤的咸香。", "I can! Sweet outside, savoury braise inside.", "Nếm ra rồi! Ngoài ngọt ngọt, trong là vị kho mặn thơm."],
                ["鸭皮好酥脆，糖色是怎么做的？", "The skin's so crisp; how is the caramel made?", "Da giòn quá, nước đường làm thế nào?"],
                ["先卤再炸最后刷糖，难怪这么香。", "Braised, fried, then glazed: no wonder it's so fragrant.", "Kho rồi chiên rồi phết đường, chẳng trách thơm vậy."],
              ],
            ],
            [
              ["很多乐山人买甜皮鸭当下酒菜。你觉得它跟北京烤鸭像不像？", "Lots of Leshan folk buy sweet-skin duck to go with drinks. Is it like Peking duck?", "Nhiều người Lạc Sơn mua vịt da ngọt làm mồi nhắm. Cậu thấy giống vịt quay Bắc Kinh không?"],
              ["对，一个讲片皮，一个讲卤香。", "Right, one's about the sliced skin, the other the braise.", "Đúng, một bên chú trọng lạng da, một bên chú trọng vị kho."],
              [
                ["不太像，甜皮鸭是卤制的，口味更甜。", "Not really; this is braised and sweeter.", "Không giống lắm, vịt da ngọt là kho, vị ngọt hơn."],
                ["都很香，但甜皮鸭的鸭皮更甜更脆。", "Both fragrant, but this skin is sweeter and crisper.", "Đều thơm, nhưng da vịt này ngọt và giòn hơn."],
                ["没吃过北京烤鸭，所以没法比。", "Never had Peking duck, so I can't compare.", "Chưa ăn vịt quay Bắc Kinh nên không so được."],
              ],
            ],
            [
              ["甜的川菜，没想到吧？", "Sweet Sichuan food: didn't see that coming, huh?", "Món Tứ Xuyên mà ngọt, không ngờ nhỉ?"],
              ["川菜不只是麻辣，这个你记住了。", "Sichuan food isn't just numbing-hot; remember that.", "Món Tứ Xuyên không chỉ tê cay, nhớ nhé."],
              [
                ["没想到！原来川菜也有甜的口味。", "No! So Sichuan food has sweet flavours too.", "Không ngờ! Hóa ra món Tứ Xuyên cũng có vị ngọt."],
                ["钟水饺也甜，现在甜皮鸭也甜。", "Zhong dumplings are sweet, and now this duck.", "Sủi cảo họ Chung cũng ngọt, giờ vịt cũng ngọt."],
                ["这改变了我对川菜的印象。", "This changes my impression of Sichuan food.", "Món này thay đổi ấn tượng của tớ về món Tứ Xuyên."],
              ],
            ],
          ],
          [
            [
              ["买半只还是一只？", "Half a duck or a whole one?", "Mua nửa con hay một con?"],
              ["好，真空包装，带回成都没问题。", "OK, vacuum-packed; it'll travel fine.", "Được, đóng gói hút chân không, mang về Thành Đô không sao."],
              [
                ["一只吧，带回去给王婆婆尝尝。", "A whole one; let's take it back for Granny Wang.", "Một con đi, mang về cho bà Vương nếm."],
                ["半只就够，我们还要吃别的。", "Half's enough; there's more to eat.", "Nửa con thôi, mình còn ăn món khác."],
              ],
            ],
            [
              ["凉了还好吃吗？", "Still good cold?", "Nguội rồi còn ngon không?"],
              ["对，甜皮鸭就是凉着吃的。", "Right, it's meant to be eaten cold.", "Đúng, vịt da ngọt vốn ăn nguội."],
              [
                ["好吃，皮还是脆的。", "Yes, the skin's still crisp.", "Ngon, da vẫn giòn."],
                ["凉的更能吃出卤的味道。", "Cold, you taste the braise more.", "Nguội càng ăn ra vị kho."],
              ],
            ],
            [
              ["安娜说太甜了，你觉得呢？", "Anna says it's too sweet. You?", "安娜 bảo ngọt quá, cậu thấy sao?"],
              ["口味没有对错，哈哈。", "No right or wrong in taste, ha.", "Khẩu vị không có đúng sai, ha ha."],
              [
                ["我觉得刚好，甜和咸很平衡。", "Just right to me; sweet and salty balance.", "Tớ thấy vừa, ngọt mặn cân bằng."],
                ["有一点甜，配啤酒正好。", "A little sweet; perfect with beer.", "Hơi ngọt, ăn với bia vừa đẹp."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["探索乐山老街", "Visiting a local food street", "Khám phá phố cổ Lạc Sơn"],
        bg: "sc_leshan",
        npc: ANNA,
        hot: ["plaque", "beef", "tofu", "sign"],
        vocab: ["老街", "街坊", "生活气息", "传统店铺", "烟火气", "热闹"],
        rush: true,
        note: ["烟火气 (the 'smoke and fire' of daily life) is the word Chinese people use for this feeling.", "烟火气 (khói lửa đời thường) là từ người Trung Quốc dùng cho cảm giác này."],
        wrong: ["老街太旧了，应该全部拆掉。", "The old street is too old; tear it all down.", "Phố cổ cũ quá, nên phá hết đi."],
        t: [
          [
            [
              ["你看，街坊坐在门口吃跷脚牛肉，小孩在跑，老店的招牌都几十年了。你怎么形容这种感觉？", "Look: neighbours eating qiaojiao beef at their doors, kids running, shop signs decades old. How would you describe this feeling?", "Nhìn kìa: hàng xóm ngồi trước cửa ăn bò kiều cước, trẻ con chạy nhảy, biển hiệu quán cũ mấy chục năm. Cậu tả cảm giác này thế nào?"],
              ["烟火气！我学会一个新词。", "烟火气! I've learned a new word.", "烟火气! Mình học được từ mới."],
              [
                ["中国人说这叫“烟火气”，很有生活气息。", "Chinese call it 烟火气: full of everyday life.", "Người Trung Quốc gọi là 'khói lửa đời thường', rất có hơi thở cuộc sống."],
                ["很热闹，但是不吵，像回到了小时候。", "Lively but not noisy; like going back to childhood.", "Náo nhiệt mà không ồn, như trở về tuổi thơ."],
                ["传统店铺和街坊在一起，这才是真的老街。", "Traditional shops and neighbours together: that's a real old street.", "Quán truyền thống và hàng xóm ở cùng nhau, đó mới là phố cổ thật."],
              ],
            ],
            [
              ["这条老街跟宽窄巷子比，你更喜欢哪个？", "This old street or Kuanzhai Alley, which do you prefer?", "Phố cổ này với Khoan Trách Hạng, cậu thích bên nào hơn?"],
              ["我也是，这里人在生活，不是在表演。", "Me too: people here are living, not performing.", "Mình cũng vậy, ở đây người ta đang sống, không phải diễn."],
              [
                ["更喜欢这里，生活气息更浓。", "Here; more everyday life.", "Thích ở đây hơn, hơi thở cuộc sống đậm hơn."],
                ["这里人少一点，都是街坊，很自然。", "Fewer people, all neighbours, very natural.", "Ở đây ít người, toàn hàng xóm, rất tự nhiên."],
                ["宽窄巷子漂亮，但这里更有烟火气。", "Kuanzhai's pretty, but this has more 烟火气.", "Khoan Trách Hạng đẹp, nhưng ở đây nhiều khói lửa đời thường hơn."],
              ],
            ],
            [
              ["跷脚牛肉的老板说，以前客人吃饭都把脚跷在凳子上，所以叫跷脚牛肉！", "The beef-soup owner says diners used to prop their feet on the bench, hence 'qiaojiao' beef!", "Ông chủ quán bò nói ngày xưa khách ăn hay gác chân lên ghế, nên gọi là bò kiều cước!"],
              ["哈哈，这些故事让老街活起来了。", "Ha, these stories bring the old street to life.", "Ha ha, những câu chuyện này làm phố cổ sống động."],
              [
                ["好有意思！名字里都是老街的生活。", "So fun! The name holds old-street life.", "Thú vị ghê! Trong tên toàn là đời sống phố cổ."],
                ["那我们也跷起脚来吃一碗吧！", "Then let's prop our feet up and have a bowl!", "Vậy mình cũng gác chân ăn một bát!"],
                ["传统店铺的故事比味道还有意思。", "The shops' stories are even better than the food.", "Chuyện của quán truyền thống còn thú vị hơn món ăn."],
              ],
            ],
          ],
          [
            [
              ["要不要拍点照片？", "Take some photos?", "Chụp ít ảnh không?"],
              ["对，尊重街坊。", "Right, respect the neighbours.", "Đúng, tôn trọng hàng xóm."],
              [
                ["拍店铺可以，拍人要先问一下。", "Shops yes; ask before photographing people.", "Chụp quán thì được, chụp người phải hỏi trước."],
                ["拍一点，但我更想好好看看。", "A few, but I'd rather just look.", "Chụp chút, nhưng mình muốn ngắm kỹ hơn."],
              ],
            ],
            [
              ["你觉得这条街能保持多久？", "How long can this street stay like this?", "Cậu thấy con phố này giữ được bao lâu?"],
              ["希望吧，烟火气不能丢。", "Let's hope; we can't lose that life.", "Hy vọng thế, không thể mất khói lửa đời thường."],
              [
                ["希望一直这样，但房租可能会涨。", "Hopefully forever, but rents may rise.", "Mong mãi như vậy, nhưng giá thuê có thể tăng."],
                ["要看年轻人愿不愿意留下来。", "Depends on whether young people stay.", "Tùy người trẻ có muốn ở lại không."],
              ],
            ],
            [
              ["晚上还吃吗？", "Still eating tonight?", "Tối còn ăn nữa không?"],
              ["哈哈，美食之旅就是要吃到最后！", "Ha, a food trip means eating till the end!", "Ha ha, chuyến du lịch ẩm thực là phải ăn đến cuối!"],
              [
                ["吃！豆腐脑还没吃呢。", "Yes! We haven't had tofu pudding.", "Ăn chứ! Chưa ăn đậu hũ non mà."],
                ["吃一点点，明天还要坐车。", "A little; we travel tomorrow.", "Ăn chút thôi, mai còn đi tàu."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["成都和乐山的美食有什么不同", "Comparing Chengdu and Leshan food", "Ẩm thực Thành Đô và Lạc Sơn khác nhau thế nào"],
        bg: "sc_leshan",
        npc: WANG,
        hot: ["ticket", "duck", "bobo"],
        vocab: ["地域差异", "饮食习惯", "地方特色", "风味", "文化认同"],
        note: ["Summarise with 总的来说… to wrap up a comparison.", "Tóm lại bằng 总的来说… để kết thúc phần so sánh."],
        wrong: ["四川所有地方的菜都一模一样。", "Food is identical everywhere in Sichuan.", "Món ăn mọi nơi ở Tứ Xuyên đều giống hệt nhau."],
        t: [
          [
            [
              ["回成都的高铁上，我们总结一下：成都和乐山的美食有啥不同？", "On the train back to Chengdu, let's sum up: how do Chengdu and Leshan food differ?", "Trên tàu về Thành Đô, mình tổng kết nhé: món ăn Thành Đô và Lạc Sơn khác nhau gì?"],
              ["总结得好！都是川菜，但每个地方都有自己的地方特色。", "Great summary! All Sichuan food, but each place has its own character.", "Tổng kết hay! Đều là món Tứ Xuyên, nhưng mỗi nơi có đặc sắc riêng."],
              [
                ["总的来说，乐山的风味更甜、更多冷吃，成都的更麻辣。", "Overall, Leshan is sweeter with more cold dishes; Chengdu is more numbing-hot.", "Nói chung, vị Lạc Sơn ngọt hơn, nhiều món ăn nguội, Thành Đô thì tê cay hơn."],
                ["地域差异很明显，饮食习惯也不一样。", "Clear regional differences, and different eating habits.", "Khác biệt vùng miền rõ ràng, thói quen ăn uống cũng khác."],
                ["乐山人很骄傲自己的小吃，这是一种文化认同吧。", "Leshan people are proud of their snacks; a kind of cultural identity.", "Người Lạc Sơn rất tự hào món vặt của mình, đó là một kiểu bản sắc văn hóa."],
              ],
            ],
            [
              ["两天吃了十几样！哪个最能代表乐山？", "A dozen dishes in two days! Which best represents Leshan?", "Hai ngày ăn hơn chục món! Món nào đại diện cho Lạc Sơn nhất?"],
              ["有道理，一道菜就是一个地方的名片。", "Makes sense; a dish is a place's calling card.", "Có lý, một món ăn là tấm danh thiếp của một vùng."],
              [
                ["钵钵鸡吧，成都没有这种冷的风味。", "Bobo chicken; Chengdu doesn't have that cold flavour.", "Gà bát bát, Thành Đô không có vị nguội kiểu này."],
                ["甜皮鸭，它让我知道川菜不只是辣。", "Sweet-skin duck; it taught me Sichuan food isn't only spicy.", "Vịt da ngọt, nó cho tớ biết món Tứ Xuyên không chỉ cay."],
                ["跷脚牛肉，因为它的故事最有地方特色。", "Qiaojiao beef; its story is the most local.", "Bò kiều cước, vì câu chuyện của nó đặc trưng nhất."],
              ],
            ],
            [
              ["很多人说“川菜就是辣”。这次旅行以后，你怎么看？", "People say 'Sichuan food is just spicy'. After this trip, what do you think?", "Nhiều người nói 'món Tứ Xuyên chỉ là cay'. Sau chuyến đi, cậu nghĩ sao?"],
              ["对，这就是你的研究开始了！", "Right, your research has begun!", "Đúng, nghiên cứu của cậu bắt đầu rồi đó!"],
              [
                ["这种说法太简单了，每个地方的风味都不一样。", "That's too simple; each place tastes different.", "Nói vậy đơn giản quá, mỗi nơi một vị."],
                ["辣只是一部分，还有甜、鲜、香。", "Spice is only part; there's sweet, savoury, fragrant too.", "Cay chỉ là một phần, còn có ngọt, ngọt thanh, thơm."],
                ["我想去更多城市，看看还有什么不同。", "I want to visit more cities to see what else differs.", "Tớ muốn đi thêm nhiều thành phố xem còn khác gì."],
              ],
            ],
          ],
          [
            [
              ["下一站想去哪儿？", "Where next?", "Chặng tiếp theo muốn đi đâu?"],
              ["好，下次去自贡和宜宾！", "OK, Zigong and Yibin next time!", "Được, lần sau đi Tự Cống và Nghi Tân!"],
              [
                ["听说自贡的盐帮菜很特别，想去。", "I hear Zigong's salt-bang cuisine is special.", "Nghe nói món muối bang Tự Cống rất đặc biệt, muốn đi."],
                ["宜宾燃面！名字太酷了。", "Yibin burning noodles! Cool name.", "Mì Nghi Tân! Tên ngầu quá."],
              ],
            ],
            [
              ["你会把这次旅行写下来吗？", "Will you write this trip up?", "Cậu sẽ viết lại chuyến đi này chứ?"],
              ["好，写完给我看！", "Great, show me when it's done!", "Được, viết xong cho tớ xem!"],
              [
                ["会，我想写一篇美食日记。", "Yes, a food diary entry.", "Có, tớ muốn viết một bài nhật ký ẩm thực."],
                ["会，还要配上照片和地图。", "Yes, with photos and a map.", "Có, còn kèm ảnh và bản đồ."],
              ],
            ],
            [
              ["累不累？", "Tired?", "Mệt không?"],
              ["哈哈，吃累了，最幸福的累。", "Ha, tired from eating: the happiest kind.", "Ha ha, mệt vì ăn, kiểu mệt hạnh phúc nhất."],
              [
                ["累，但是很开心。", "Tired, but very happy.", "Mệt, nhưng rất vui."],
                ["不累，肚子有点撑。", "Not tired; just stuffed.", "Không mệt, chỉ hơi no căng."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
