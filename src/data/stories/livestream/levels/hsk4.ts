import type { ArcScenes } from "../author";
import { AYI, CS, HOST, TING, WANG } from "../world";

/**
 * HSK 4 · 学会聪明购物 (months 2–3). The new semester: a better desk lamp and a quieter fan on a
 * budget, a first 双十一 with 婷婷's links and 满减 maths, and a cracked fan that 客服小陈 replaces.
 * Comparing, giving reasons, asking about functions and after-sales.
 */
export const LS_HSK4: ArcScenes[] = [
  {
    id: "arc1",
    title: ["选对生活用品", "Choosing the right household products", "Chọn đúng đồ dùng"],
    summary: ["Start of the new semester: the old lamp is too dim and the fan too loud. 小林 compares lamps in a real store with 王阿姨, asks 主播小美 about charging, reads buyer reviews and orders on her own.", "Đầu học kỳ mới: đèn cũ quá tối, quạt quá ồn. 小林 cùng 王阿姨 so sánh đèn ở cửa hàng thật, hỏi 主播小美 về sạc, đọc đánh giá người mua rồi tự đặt hàng."],
    events: [
      {
        id: "e1",
        title: ["新的购物需求", "A new shopping need", "Nhu cầu mua sắm mới"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["lamp", "fan", "desk"],
        vocab: ["台灯", "风扇", "亮度", "噪音", "预算", "更换"],
        note: ["Name the problem, then the budget: 亮度不够…预算两百以内.", "Nói vấn đề rồi đến ngân sách: 亮度不够… 预算两百以内."],
        t: [
          [
            [
              ["又开学了！上次你说台灯太暗、风扇太吵，这次要不要换掉？", "The semester's started again! Last time you said the lamp was too dim and the fan too noisy. Replace them this time?", "Lại vào học rồi! Lần trước cậu nói đèn tối quá, quạt ồn quá, lần này có thay không?"],
              ["好，先定预算，再慢慢比较。", "OK, set a budget first, then compare slowly.", "Được, định ngân sách trước, rồi từ từ so sánh."],
              [
                ["要换，台灯亮度不够，风扇噪音太大。", "Yes. The lamp isn't bright enough and the fan is too noisy.", "Có, đèn không đủ sáng, quạt ồn quá."],
                ["想更换，但是预算不能太高。", "I want to replace them, but the budget can't be too high.", "Muốn thay, nhưng ngân sách không thể quá cao."],
              ],
            ],
            [
              ["还记得那个旧台灯吗？晚上看书眼睛都累了吧？", "Remember that old lamp? Your eyes get tired reading at night, right?", "Còn nhớ cái đèn cũ không? Tối đọc sách mỏi mắt lắm phải không?"],
              ["那我们一起看看，别花太多钱。", "Then let's look together, without spending too much.", "Vậy mình cùng xem, đừng tiêu nhiều quá."],
              [
                ["是啊，我想换一个亮一点的台灯。", "Yes, I want a brighter lamp.", "Đúng đó, mình muốn đổi đèn sáng hơn."],
                ["对，风扇也要换，太吵了，睡不着。", "Right, the fan too; it's so loud I can't sleep.", "Đúng, quạt cũng phải đổi, ồn quá ngủ không được."],
              ],
            ],
            [
              ["上个月的杯子和洗衣篮都很好用。这个月你还想买什么？", "Last month's cups and laundry basket are great. What else do you want this month?", "Cốc với giỏ đồ giặt tháng trước dùng tốt lắm. Tháng này cậu còn muốn mua gì?"],
              ["这两个确实该换了。预算多少？", "Those two really need replacing. What's the budget?", "Hai cái đó đúng là nên thay rồi. Ngân sách bao nhiêu?"],
              [
                ["一个新台灯，再更换一个安静的风扇。", "A new lamp, and a quieter fan to replace the old one.", "Một cái đèn mới, rồi đổi một cái quạt êm hơn."],
                ["台灯和风扇，旧的都不太好用。", "A lamp and a fan; the old ones don't work well.", "Đèn và quạt, cái cũ đều dùng không tốt."],
              ],
            ],
          ],
          [
            [
              ["两样东西，你的预算是多少？", "Two things. What's your budget?", "Hai món, ngân sách của cậu bao nhiêu?"],
              ["两百块够了，好的不一定最贵。", "Two hundred is enough; good doesn't have to mean most expensive.", "Hai trăm là đủ, tốt chưa chắc là đắt nhất."],
              [
                ["一共两百块以内。", "Under two hundred in total.", "Tổng cộng trong vòng hai trăm."],
                ["台灯一百以内，风扇一百左右。", "Lamp under a hundred, fan about a hundred.", "Đèn dưới một trăm, quạt khoảng một trăm."],
              ],
            ],
            [
              ["预算定好了吗？别看到便宜就买。", "Have you set a budget? Don't buy just because it's cheap.", "Định ngân sách chưa? Đừng thấy rẻ là mua."],
              ["好，这个预算很合理。", "Good, that budget is reasonable.", "Được, ngân sách này hợp lý."],
              [
                ["定好了，最多花两百。", "Yes, two hundred at most.", "Định rồi, tối đa hai trăm."],
                ["两百以内，先比较再买。", "Under two hundred; compare before buying.", "Trong hai trăm, so sánh rồi mới mua."],
              ],
            ],
            [
              ["你想先换哪个？", "Which do you want to replace first?", "Cậu muốn đổi cái nào trước?"],
              ["对，快考试了，台灯更重要。", "Right, exams are coming; the lamp matters more.", "Đúng, sắp thi rồi, đèn quan trọng hơn."],
              [
                ["先换台灯，我每天晚上都要看书。", "The lamp first; I read every night.", "Đổi đèn trước, tối nào mình cũng đọc sách."],
                ["台灯先换，风扇再等等。", "Lamp first; the fan can wait.", "Đổi đèn trước, quạt đợi chút."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["比较两款台灯", "Comparing two desk lamps", "So sánh hai mẫu đèn bàn"],
        bg: "offline_home_goods_store",
        npc: AYI,
        hot: ["lamp", "tag", "table"],
        vocab: ["功能", "亮度", "充电", "模式", "价格", "比较"],
        note: ["…比…多一个功能 is a clean way to justify the pricier option.", "…比…多一个功能 là cách gọn gàng để giải thích vì sao chọn món đắt hơn."],
        t: [
          [
            [
              ["小林，你也来家居生活馆啊？这两款台灯，一个三十九，一个六十九，你看哪个好？", "Xiao Lin, you're at the home-goods store too? These two lamps, one 39, one 69: which do you think is better?", "Tiểu Lâm, cháu cũng đến cửa hàng đồ gia dụng à? Hai cái đèn này, một cái 39, một cái 69, cháu thấy cái nào tốt?"],
              ["对，在店里能亲手试，比网上看清楚。", "Right, in a store you can try it yourself; clearer than online.", "Đúng rồi, ở cửa hàng tự tay thử được, rõ hơn xem trên mạng."],
              [
                ["六十九的可以充电，亮度也能调，功能多。", "The 69 one can be charged and the brightness adjusts; more functions.", "Cái 69 sạc được, độ sáng cũng chỉnh được, nhiều chức năng hơn."],
                ["我想比较一下亮度，阿姨您帮我看看。", "I want to compare the brightness. Could you help me look, Auntie?", "Cháu muốn so độ sáng, cô xem giúp cháu với."],
              ],
            ],
            [
              ["王阿姨我常来这家店。你看，同样是台灯，价格差了三十块。", "I come to this store a lot. Look, both are desk lamps, but the price differs by thirty.", "Cô hay đến cửa hàng này lắm. Cháu xem, cùng là đèn bàn mà giá chênh ba mươi tệ."],
              ["对喽，买东西要看功能，不能只看价格。", "That's it. When you buy, look at functions, not just the price.", "Đúng rồi, mua đồ phải xem chức năng, không chỉ nhìn giá."],
              [
                ["贵的有三种模式，还能充电。", "The pricier one has three modes and can charge.", "Cái đắt có ba chế độ, còn sạc được."],
                ["便宜的只有一个亮度，我们比较一下吧。", "The cheap one has just one brightness. Let's compare.", "Cái rẻ chỉ có một mức sáng, mình so sánh thử nhé."],
              ],
            ],
            [
              ["这两盏台灯我都开着，你看看有什么不一样？", "I've turned both lamps on. What's different?", "Cô bật cả hai đèn rồi, cháu xem có gì khác?"],
              ["眼睛真尖！灯光对眼睛很重要。", "Sharp eyes! Light matters a lot for your eyes.", "Mắt tinh ghê! Ánh sáng rất quan trọng với mắt."],
              [
                ["六十九的光比较软，亮度可以调。", "The 69 one's light is softer, and the brightness adjusts.", "Ánh sáng cái 69 dịu hơn, độ sáng chỉnh được."],
                ["三十九的有点刺眼，功能也少。", "The 39 one is a bit glaring and has fewer functions.", "Cái 39 hơi chói, chức năng cũng ít."],
              ],
            ],
          ],
          [
            [
              ["店里六十九，网上直播间说不定更便宜。你打算在哪儿买？", "69 here; the livestream might be cheaper. Where do you plan to buy?", "Ở đây 69, trong phòng live có khi rẻ hơn. Cháu định mua ở đâu?"],
              ["聪明，先看实物，再比价格。", "Smart: see the real thing first, then compare prices.", "Thông minh, xem đồ thật trước rồi so giá."],
              [
                ["我先在店里看好，再去直播间比较价格。", "I'll look here first, then compare prices in the livestream.", "Cháu xem kỹ ở đây trước, rồi vào phòng live so giá."],
                ["如果网上价格一样，我就在店里买。", "If the online price is the same, I'll buy here.", "Nếu trên mạng giá như nhau thì cháu mua ở đây."],
              ],
            ],
            [
              ["你晚上用台灯多久？要不要充电的？", "How long do you use a lamp at night? Do you need a rechargeable one?", "Buổi tối cháu dùng đèn bao lâu? Có cần loại sạc không?"],
              ["那充电的方便，书桌旁边没插座也能用。", "Then rechargeable is handy; it works even without a socket by the desk.", "Vậy loại sạc tiện, cạnh bàn không có ổ cắm cũng dùng được."],
              [
                ["三四个小时，充电的比较方便。", "Three or four hours; rechargeable is more convenient.", "Ba bốn tiếng, loại sạc tiện hơn."],
                ["每天都用，我想要可以充电的。", "Every day; I want one that charges.", "Ngày nào cũng dùng, cháu muốn loại sạc được."],
              ],
            ],
            [
              ["贵三十块，你觉得值不值？", "Thirty yuan more. Is it worth it?", "Đắt hơn ba mươi tệ, cháu thấy có đáng không?"],
              ["嗯，用得久的东西，买好一点没错。", "Mm, for something you'll use a long time, buying better is right.", "Ừ, đồ dùng lâu thì mua tốt một chút không sai."],
              [
                ["值，我每天都用，眼睛很重要。", "Yes, I use it daily, and my eyes matter.", "Đáng ạ, cháu dùng hằng ngày, mắt rất quan trọng."],
                ["我觉得值，功能多很多。", "I think so; it has many more functions.", "Cháu thấy đáng, nhiều chức năng hơn hẳn."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["看懂产品演示", "Understanding the demonstration", "Hiểu phần demo sản phẩm"],
        bg: "douyin_livestream_studio",
        npc: HOST,
        hot: ["lamp", "screen", "mic"],
        vocab: ["演示", "说明", "电池", "使用", "调节", "续航"],
        prop: { type: "douyin_livestream_room", prompt: ["Watch the lamp demo, then post the question that matters to you: can it be used while charging?", "Xem demo đèn rồi gửi câu hỏi quan trọng với bạn: vừa sạc vừa dùng được không?"], goal: { product: "lamp69", mode: "ask" } },
        note: ["边充边用 (use while charging) is the exact phrase sellers expect.", "边充边用 (vừa sạc vừa dùng) là cụm từ người bán quen nghe."],
        mood: "explaining",
        t: [
          [
            [
              ["宝子们，我现在给大家演示这款USB台灯，三档亮度，可以调节！有问题打公屏！", "Everyone, I'm demonstrating this USB lamp now: three brightness levels, adjustable! Questions on the screen!", "Mọi người ơi, giờ chị demo cây đèn USB này, ba mức sáng, chỉnh được! Có câu hỏi thì gõ lên màn hình!"],
              ["好问题！可以边充边用，说明书上也写了。", "Good question! Yes, you can use it while charging; the manual says so too.", "Câu hỏi hay! Vừa sạc vừa dùng được, sách hướng dẫn cũng ghi rồi."],
              [
                ["主播，{dish}", "Host, {dish}", "Chị ơi, {dish}"],
                ["请问这个台灯可以边充边用吗？", "Can this lamp be used while charging?", "Xin hỏi đèn này vừa sạc vừa dùng được không?"],
              ],
            ],
            [
              ["看我的演示：按一下变亮，再按一下变暗。还想知道什么？", "Watch my demo: press once, brighter; press again, dimmer. What else do you want to know?", "Xem chị demo: bấm một cái sáng hơn, bấm lần nữa tối hơn. Còn muốn biết gì?"],
              ["当然可以，充电的时候也能用！", "Of course; it works while charging too!", "Tất nhiên được, lúc sạc cũng dùng được!"],
              [
                ["充电的时候也可以使用吗？", "Can I use it while it's charging?", "Lúc sạc có dùng được không?"],
                ["电池充满能用多久？", "How long does a full battery last?", "Pin sạc đầy dùng được bao lâu?"],
              ],
            ],
            [
              ["这款台灯的说明我都讲了，宝子们还有什么问题吗？", "I've explained everything about this lamp. Any more questions?", "Chị giới thiệu hết về cây đèn này rồi, mọi người còn câu hỏi gì không?"],
              ["续航六小时左右，边充边用也没问题！", "About six hours of runtime, and using it while charging is fine!", "Dùng được khoảng sáu tiếng, vừa sạc vừa dùng cũng không vấn đề!"],
              [
                ["续航怎么样？可以边充边用吗？", "How's the battery life? Can it be used while charging?", "Thời lượng pin thế nào? Vừa sạc vừa dùng được không?"],
                ["边充边用会不会伤电池？", "Does using it while charging hurt the battery?", "Vừa sạc vừa dùng có hại pin không?"],
              ],
            ],
          ],
          [
            [
              ["中等亮度续航六个小时，你一般用多久？", "Six hours at medium brightness. How long do you usually use it?", "Mức sáng vừa dùng sáu tiếng, bạn thường dùng bao lâu?"],
              ["那完全够了，一个晚上用不完！", "Then that's plenty; you won't use it up in one evening!", "Vậy hoàn toàn đủ, một buổi tối dùng không hết!"],
              [
                ["三四个小时，六个小时够用了。", "Three or four hours; six is enough.", "Ba bốn tiếng, sáu tiếng là đủ dùng."],
                ["晚上看书用，续航够了。", "For reading at night; the battery's enough.", "Dùng đọc sách buổi tối, pin đủ rồi."],
              ],
            ],
            [
              ["亮度调节很简单吧？你觉得哪个模式最适合看书？", "Adjusting the brightness is easy, right? Which mode suits reading best?", "Chỉnh độ sáng dễ đúng không? Bạn thấy chế độ nào hợp đọc sách nhất?"],
              ["对，暖光不刺眼，很适合学习。", "Right, warm light doesn't glare; great for studying.", "Đúng, ánh sáng ấm không chói, rất hợp học bài."],
              [
                ["中间那个，暖光比较舒服。", "The middle one; warm light is more comfortable.", "Mức giữa, ánh sáng ấm dễ chịu hơn."],
                ["看书用最亮的，晚上用暖光。", "Brightest for reading, warm light late at night.", "Đọc sách dùng sáng nhất, khuya dùng ánh ấm."],
              ],
            ],
            [
              ["说明书写得很清楚，电池可以用两年。还担心什么吗？", "The manual is clear: the battery lasts two years. Anything else worrying you?", "Sách hướng dẫn ghi rõ, pin dùng được hai năm. Bạn còn lo gì không?"],
              ["放心，买家评价可以去看看，都是真实的。", "Don't worry; check the buyer reviews, they're genuine.", "Yên tâm, xem đánh giá người mua đi, đều là thật."],
              [
                ["不担心了，我再看看评价。", "Not anymore; I'll check the reviews too.", "Hết lo rồi, mình xem thêm đánh giá."],
                ["没有了，我想先看看买家怎么说。", "No; I want to see what buyers say first.", "Hết rồi, mình muốn xem người mua nói gì trước."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["查看买家评价", "Reading customer reviews", "Xem đánh giá người mua"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["phone", "lamp", "desk"],
        vocab: ["评价", "评论", "买家", "质量", "真实", "值得", "选择"],
        mood: "explaining",
        note: ["Look for buyer photos (买家秀) and repeated complaints, not star counts.", "Hãy xem ảnh người mua và lời phàn nàn lặp lại, đừng chỉ nhìn số sao."],
        t: [
          [
            [
              ["你看评论区，这个三十九块的台灯，很多买家说电池不行。", "Look at the comments: lots of buyers say this 39-yuan lamp's battery is bad.", "Cậu xem phần bình luận, cái đèn 39 tệ này nhiều người mua nói pin tệ."],
              ["对，看买家秀比看广告真实多了。", "Right, buyer photos are far more real than the ads.", "Đúng, xem ảnh người mua thật hơn quảng cáo nhiều."],
              [
                ["好几个买家都说质量不好，我不选它了。", "Several buyers say the quality's bad. I won't pick it.", "Mấy người mua đều nói chất lượng kém, mình không chọn nó nữa."],
                ["这些评价很真实，还有照片。", "These reviews look real; there are photos too.", "Mấy đánh giá này thật lắm, còn có ảnh."],
              ],
            ],
            [
              ["买家秀和主播的图片不太一样啊，你发现了吗？", "The buyer photos don't look like the host's pictures. Did you notice?", "Ảnh người mua không giống ảnh của người dẫn lắm, cậu thấy không?"],
              ["对，所以要看真实的评价。", "Right, that's why you read real reviews.", "Đúng, nên phải xem đánh giá thật."],
              [
                ["发现了，买家的照片暗很多。", "Yes, the buyers' photos are much darker.", "Thấy rồi, ảnh người mua tối hơn nhiều."],
                ["有点不一样，质量可能没那么好。", "A bit different; the quality may not be that good.", "Hơi khác, chất lượng có thể không tốt vậy."],
              ],
            ],
            [
              ["这个差评说用了一个月电池就坏了。你怎么看？", "This bad review says the battery died after a month. What do you think?", "Đánh giá xấu này nói dùng một tháng là hỏng pin. Cậu thấy sao?"],
              ["对，便宜但不值得。", "Right, cheap but not worth it.", "Đúng, rẻ nhưng không đáng."],
              [
                ["一个月就坏了，不值得买。", "Broken in a month: not worth buying.", "Một tháng là hỏng, không đáng mua."],
                ["不止一个人这么说，应该是真的。", "More than one person says so; it's probably true.", "Không chỉ một người nói vậy, chắc là thật."],
              ],
            ],
          ],
          [
            [
              ["那六十九块的评价怎么样？", "And what are the reviews like for the 69 one?", "Vậy đánh giá cái 69 tệ thế nào?"],
              ["那就选它吧，多花一点，用得久。", "Then pick it; spend a bit more and it lasts.", "Vậy chọn nó đi, tốn thêm chút mà dùng lâu."],
              [
                ["好评很多，买家说亮度和电池都不错。", "Lots of good reviews; buyers say the brightness and battery are good.", "Nhiều đánh giá tốt, người mua nói độ sáng và pin đều ổn."],
                ["差评很少，大家说质量值得。", "Very few bad reviews; people say the quality is worth it.", "Rất ít đánh giá xấu, mọi người nói chất lượng xứng đáng."],
              ],
            ],
            [
              ["你最后选择哪个？", "Which one do you choose in the end?", "Cuối cùng cậu chọn cái nào?"],
              ["好选择，比较以后再买，越来越会了！", "Good choice. Comparing before buying, you're getting good at this!", "Lựa chọn tốt, so sánh rồi mới mua, cậu ngày càng giỏi!"],
              [
                ["我选六十九的，评价更好。", "The 69 one; the reviews are better.", "Mình chọn cái 69, đánh giá tốt hơn."],
                ["贵一点的那个，质量更可靠。", "The pricier one; the quality is more reliable.", "Cái đắt hơn chút, chất lượng đáng tin hơn."],
              ],
            ],
            [
              ["评价也可能有假的，你怎么判断？", "Reviews can be fake too. How do you judge?", "Đánh giá cũng có thể giả, cậu phán đoán thế nào?"],
              ["说得对，有照片、说得具体的比较真实。", "Right, ones with photos and specifics are more genuine.", "Nói đúng, có ảnh, nói cụ thể thì thật hơn."],
              [
                ["看有没有照片，说得具体不具体。", "See whether there are photos and whether they're specific.", "Xem có ảnh không, nói có cụ thể không."],
                ["只写“很好”的不太可信。", "Ones that just say 'great' aren't very trustworthy.", "Mấy cái chỉ ghi 'rất tốt' thì không đáng tin lắm."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["更自信地独立下单", "A more confident purchase", "Tự tin đặt hàng một mình"],
        bg: "chengdu_apartment_furnished",
        npc: CS,
        hot: ["phone", "desk", "fan"],
        vocab: ["保修", "确认", "付款", "独立", "决定", "满意"],
        note: ["保修多久？ before paying: one question that saves a lot of trouble.", "Hỏi 保修多久？ trước khi trả tiền: một câu tiết kiệm nhiều rắc rối."],
        t: [
          [
            [
              ["您好，我是客服小陈，又见面啦！这次看中了什么？", "Hello, Xiaochen from customer service, nice to see you again! What caught your eye this time?", "Xin chào, 客服小陈 đây, lại gặp bạn rồi! Lần này bạn ưng món nào?"],
              ["台灯保修一年，风扇保修两年，都可以放心。", "The lamp has a one-year warranty, the fan two years. Both are safe buys.", "Đèn bảo hành một năm, quạt bảo hành hai năm, đều yên tâm được."],
              [
                ["我想买那盏六十九的台灯和一个安静的风扇，保修多久？", "I'd like the 69 lamp and a quiet fan. How long is the warranty?", "Mình muốn mua cây đèn 69 và một cái quạt êm, bảo hành bao lâu?"],
                ["台灯和风扇都有保修吗？我想确认一下。", "Do the lamp and fan both have warranties? I want to confirm.", "Đèn và quạt đều có bảo hành không? Mình muốn xác nhận."],
              ],
            ],
            [
              ["亲，您好！上次地垫的事情还满意吗？今天需要什么？", "Hi! Were you happy with how the mat was handled last time? What do you need today?", "Chào bạn! Chuyện tấm thảm lần trước bạn hài lòng chứ? Hôm nay cần gì ạ?"],
              ["都有保修，台灯一年，风扇两年。", "Both have warranties: lamp one year, fan two.", "Đều có bảo hành, đèn một năm, quạt hai năm."],
              [
                ["很满意。这次我要台灯和风扇，有保修吗？", "Very. This time I want a lamp and a fan. Is there a warranty?", "Rất hài lòng. Lần này mình lấy đèn và quạt, có bảo hành không?"],
                ["想问一下，这两个东西保修多长时间？", "I'd like to ask how long these two are under warranty.", "Cho mình hỏi, hai món này bảo hành bao lâu?"],
              ],
            ],
            [
              ["您好，下单前有什么想确认的吗？", "Hello, anything you'd like to confirm before ordering?", "Xin chào, trước khi đặt bạn có muốn xác nhận gì không?"],
              ["可以的，质量问题一年内免费换。", "Yes: quality problems are replaced free within a year.", "Được ạ, lỗi chất lượng trong một năm đổi miễn phí."],
              [
                ["台灯坏了可以换吗？保修多久？", "If the lamp breaks can I swap it? How long's the warranty?", "Đèn hỏng có đổi được không? Bảo hành bao lâu?"],
                ["我想确认保修，再决定付款。", "I want to confirm the warranty before paying.", "Mình muốn xác nhận bảo hành rồi mới quyết định trả tiền."],
              ],
            ],
          ],
          [
            [
              ["那您确认下单吗？地址还是成都那个吗？", "So, are you confirming the order? Still the same Chengdu address?", "Vậy bạn xác nhận đặt hàng chứ? Địa chỉ vẫn là ở Thành Đô chứ?"],
              ["好的，订单已经确认，我们尽快发货！", "Great, order confirmed. We'll ship as soon as possible!", "Vâng, đơn đã xác nhận, chúng tôi sẽ gửi hàng sớm nhất!"],
              [
                ["对，地址没变，我现在付款。", "Yes, same address. I'll pay now.", "Đúng, địa chỉ không đổi, mình trả tiền luôn."],
                ["确认，我自己决定好了，付款吧。", "Confirmed. I've decided on my own; let's pay.", "Xác nhận, mình tự quyết rồi, thanh toán thôi."],
              ],
            ],
            [
              ["风扇是一起买，还是下次再买？", "Are you buying the fan too, or next time?", "Quạt mua cùng luôn hay lần sau?"],
              ["好嘞，两样一起发，运费也省了。", "Sure, both ship together and you save on shipping.", "Được ạ, gửi hai món cùng lúc, tiết kiệm phí ship."],
              [
                ["一起买吧，在预算以内。", "Together; it's within budget.", "Mua cùng luôn, vẫn trong ngân sách."],
                ["一起下单，我已经比较过了。", "Order them together; I've already compared.", "Đặt cùng luôn, mình so sánh rồi."],
              ],
            ],
            [
              ["付款成功了！您对今天的服务满意吗？", "Payment successful! Are you satisfied with today's service?", "Thanh toán thành công! Bạn hài lòng với dịch vụ hôm nay không?"],
              ["谢谢您！收到后有问题随时找我。", "Thank you! If anything's wrong when it arrives, find me any time.", "Cảm ơn bạn! Nhận hàng có vấn đề gì cứ tìm tôi."],
              [
                ["很满意，回答得很清楚。", "Very satisfied; your answers were clear.", "Rất hài lòng, trả lời rất rõ ràng."],
                ["满意，这次我自己下单，很顺利。", "Yes; I ordered on my own this time and it went smoothly.", "Hài lòng, lần này tự đặt mà rất suôn sẻ."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["第一次参加双十一", "The first Double 11 shopping festival", "Lần đầu tham gia lễ 11/11"],
    summary: ["November: 婷婷 shares a pile of livestream links. 小林 and 小王 make a focused list (curtains, bedding, storage), learn 满减, see through a bedding bundle, and resist a countdown.", "Tháng 11: 婷婷 gửi cả đống link livestream. 小林 và 小王 lập danh sách gọn (rèm, chăn ga, hộp đựng), học luật giảm giá theo ngưỡng, nhìn thấu combo chăn ga và không bị cuốn theo đếm ngược."],
    events: [
      {
        id: "e1",
        title: ["准备双十一购物", "Preparing for Double 11", "Chuẩn bị mua sắm 11/11"],
        bg: "university_campus_cafe",
        npc: TING,
        hot: ["laptop", "poster", "phone"],
        vocab: ["双十一", "活动", "促销", "优惠券", "折扣", "准备"],
        note: ["我只买清单上的 is the line that saves a Double 11 budget.", "我只买清单上的 là câu giữ ngân sách mùa 11/11."],
        t: [
          [
            [
              ["小林！双十一快到了，我给你发了好多直播间链接，促销活动超多！", "Xiao Lin! Double 11 is almost here. I sent you loads of livestream links; so many promotions!", "Tiểu Lâm! Sắp 11/11 rồi, mình gửi cậu cả đống link phòng live, khuyến mãi nhiều lắm!"],
              ["好吧好吧，那我们一起准备清单。", "Fine, fine. Let's prepare a list together then.", "Thôi được, vậy mình cùng chuẩn bị danh sách."],
              [
                ["谢谢！不过我只买清单上的东西。", "Thanks! But I'm only buying what's on my list.", "Cảm ơn! Nhưng mình chỉ mua đồ trong danh sách thôi."],
                ["链接太多了，我先准备一个清单。", "Too many links; I'll prepare a list first.", "Nhiều link quá, mình chuẩn bị danh sách trước đã."],
              ],
            ],
            [
              ["你看这张海报，双十一全场折扣！你准备买什么？", "Look at this poster: discounts on everything for Double 11! What are you going to buy?", "Cậu xem tấm áp phích này, 11/11 giảm giá toàn bộ! Cậu định mua gì?"],
              ["这么有计划，比我强多了！", "So organised; much better than me!", "Có kế hoạch ghê, giỏi hơn mình nhiều!"],
              [
                ["窗帘、床上用品和收纳箱，别的不买。", "Curtains, bedding and storage chests; nothing else.", "Rèm, chăn ga và thùng đựng đồ, cái khác không mua."],
                ["我和小王列了清单，只买需要的。", "Xiao Wang and I made a list; only what we need.", "Mình với 小王 lập danh sách rồi, chỉ mua thứ cần."],
              ],
            ],
            [
              ["优惠券我都帮你领好了！你还缺什么东西？", "I've already claimed coupons for you! What else are you missing?", "Mình lấy sẵn mã giảm giá cho cậu rồi! Cậu còn thiếu gì?"],
              ["只缺这些啊？那就好办了。", "Just those? Then it's easy.", "Chỉ thiếu mấy thứ đó à? Vậy dễ rồi."],
              [
                ["缺窗帘和床单，冬天快到了。", "Curtains and a bedsheet; winter's coming.", "Thiếu rèm và ga giường, sắp đông rồi."],
                ["谢谢你！我还需要一个收纳箱。", "Thank you! I also need a storage chest.", "Cảm ơn cậu! Mình còn cần một thùng đựng đồ."],
              ],
            ],
          ],
          [
            [
              ["这个加湿器也很火，买不买？", "This humidifier is really popular too. Buying it?", "Cái máy tạo ẩm này cũng hot lắm, mua không?"],
              ["哈哈，你真的很理性。", "Haha, you really are rational.", "Haha, cậu lý trí thật đấy."],
              [
                ["不买，它不在我的清单上。", "No, it's not on my list.", "Không mua, nó không có trong danh sách."],
                ["成都不太干，我不需要。", "Chengdu isn't very dry; I don't need it.", "Thành Đô không khô lắm, mình không cần."],
              ],
            ],
            [
              ["预售已经开始了，你要不要现在就买？", "Pre-sales have already started. Do you want to buy now?", "Đặt trước bắt đầu rồi, cậu có mua luôn không?"],
              ["也对，先看看哪家更划算。", "Fair enough; see which shop is better value first.", "Cũng đúng, xem nhà nào lời hơn trước."],
              [
                ["不着急，我先比较几家的价格。", "No rush; I'll compare a few shops' prices first.", "Không vội, mình so giá vài nhà trước."],
                ["等十一号再买，先把优惠券准备好。", "I'll wait for the 11th; get the coupons ready first.", "Đợi ngày 11 rồi mua, chuẩn bị mã giảm giá trước."],
              ],
            ],
            [
              ["你预算多少？双十一很容易花多。", "What's your budget? It's easy to overspend on Double 11.", "Ngân sách của cậu bao nhiêu? 11/11 dễ tiêu quá tay lắm."],
              ["有预算就不怕了。", "With a budget, no worries.", "Có ngân sách thì không sợ."],
              [
                ["三百块左右，不能超过。", "About three hundred; can't go over.", "Khoảng ba trăm, không được vượt."],
                ["我和小王说好了，三百以内。", "Xiao Wang and I agreed: under three hundred.", "Mình với 小王 thống nhất rồi, trong ba trăm."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["搞懂满减规则", "Understanding 满减", "Hiểu luật giảm theo ngưỡng"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["phone", "window", "bed"],
        vocab: ["满减", "门槛", "金额", "条件", "总价", "划算"],
        mood: "explaining",
        prop: { type: "double11_manjian_calculator", prompt: ["Put only what you need in the cart, claim both coupons, and check you reach the 满300 threshold.", "Chỉ cho đồ cần mua vào giỏ, lấy cả hai mã giảm giá và kiểm tra đã đạt ngưỡng 300 chưa."], goal: { mode: "threshold" } },
        note: ["满三百减五十: spend 300, get 50 off. Say the final total to show you did the maths.", "满三百减五十: mua đủ 300 giảm 50. Nói tổng cuối để thể hiện bạn đã tính."],
        t: [
          [
            [
              ["满三百减五十，店铺券满一百九十九减二十，两张可以一起用。你算一下，最后多少钱？", "50 off over 300, and a store coupon of 20 off over 199; both can be used together. Work it out: what's the final price?", "Đủ 300 giảm 50, mã cửa hàng đủ 199 giảm 20, hai mã dùng cùng được. Cậu tính thử, cuối cùng bao nhiêu?"],
              ["对！刚好过门槛，又没多买东西，很划算。", "Right! Just over the threshold without buying extra. Great value.", "Đúng! Vừa qua ngưỡng mà không mua thêm, rất lời."],
              [
                ["我算好了：{dish}。", "I've worked it out: {dish}.", "Mình tính rồi: {dish}."],
                ["总价三百零二，减七十，最后二百三十二。", "Total 302, minus 70, final 232.", "Tổng 302, trừ 70, cuối cùng 232."],
              ],
            ],
            [
              ["满减的门槛是三百，你的清单够不够？", "The threshold is 300. Does your list reach it?", "Ngưỡng giảm là 300, danh sách của cậu đủ chưa?"],
              ["刚好够，不用凑单，太好了。", "Just enough, no need to pad the order. Great.", "Vừa đủ, không cần mua thêm cho đủ, tuyệt."],
              [
                ["够了，四样东西三百零二。", "Yes, four things come to 302.", "Đủ rồi, bốn món 302."],
                ["刚过门槛，可以减五十。", "Just over the threshold, so 50 off.", "Vừa qua ngưỡng, giảm được 50."],
              ],
            ],
            [
              ["很多人为了满减买一堆没用的东西。你的总价是多少？", "Lots of people buy useless stuff just to hit the threshold. What's your total?", "Nhiều người vì giảm theo ngưỡng mà mua cả đống đồ vô dụng. Tổng của cậu bao nhiêu?"],
              ["厉害，你一样多余的都没买。", "Impressive, you didn't buy a single extra thing.", "Giỏi ghê, cậu không mua món thừa nào."],
              [
                ["三百零二，用两张券以后二百三十二。", "302; with both coupons, 232.", "302, dùng hai mã còn 232."],
                ["只买需要的也超过三百了。", "Even just what I need is over 300.", "Chỉ mua đồ cần cũng đã quá 300."],
              ],
            ],
          ],
          [
            [
              ["如果只差十块才到门槛，你会怎么办？", "If you were just ten short of the threshold, what would you do?", "Nếu chỉ thiếu mười tệ mới đạt ngưỡng, cậu làm thế nào?"],
              ["对，凑单也要凑自己用得上的。", "Right, if you top up, top up with something you'll use.", "Đúng, mua thêm thì cũng phải mua thứ mình dùng."],
              [
                ["买一样以后会用的小东西，比如衣架。", "Buy something small I'll use later, like hangers.", "Mua một món nhỏ sau này sẽ dùng, như móc áo."],
                ["如果没有需要的，就不凑了。", "If there's nothing I need, I won't top up.", "Nếu không có gì cần thì không mua thêm."],
              ],
            ],
            [
              ["满减的条件你都看清楚了吗？有的券不能一起用。", "Have you read all the conditions? Some coupons can't be combined.", "Cậu đọc kỹ điều kiện chưa? Có mã không dùng chung được."],
              ["细心！这两张确实可以叠加。", "Careful! These two really do stack.", "Cẩn thận ghê! Hai mã này đúng là cộng dồn được."],
              [
                ["看了，平台券和店铺券可以一起用。", "Yes: platform and store coupons can be used together.", "Đọc rồi, mã sàn và mã cửa hàng dùng chung được."],
                ["我检查了条件，这两张能叠加。", "I checked the conditions; these two stack.", "Mình kiểm tra điều kiện rồi, hai mã này cộng được."],
              ],
            ],
            [
              ["一共省了多少钱？划算吗？", "How much did you save in total? Good value?", "Tổng cộng tiết kiệm bao nhiêu? Có lời không?"],
              ["七十块，够我们吃两顿火锅了！", "Seventy yuan: enough for two hotpot dinners!", "Bảy mươi tệ, đủ tụi mình ăn hai bữa lẩu!"],
              [
                ["省了七十块，很划算。", "Saved seventy; great value.", "Tiết kiệm bảy mươi, rất lời."],
                ["省了七十，而且都是我们需要的。", "Seventy saved, and it's all stuff we need.", "Tiết kiệm bảy mươi, mà toàn đồ mình cần."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["诱人的家居套装", "The tempting household bundle", "Combo đồ gia dụng hấp dẫn"],
        bg: "university_campus_cafe",
        npc: TING,
        hot: ["laptop", "coffee", "notebook"],
        vocab: ["套装", "单独", "组合", "需要", "浪费", "实际"],
        prop: { type: "double11_manjian_calculator", prompt: ["Compare the 159 bedding bundle with buying only the pillow and the sheet you need.", "So sánh combo chăn ga 159 với việc chỉ mua gối và ga bạn cần."], goal: { mode: "bundle" } },
        note: ["单独买更便宜 — say the numbers, and the bundle loses its shine.", "单独买更便宜: nói ra con số là combo hết hấp dẫn."],
        t: [
          [
            [
              ["这个床品三件套才一百五十九，还送毛毯！比单独买划算吧？", "This 3-piece bedding set is only 159, and comes with a blanket! Better than buying separately, right?", "Bộ chăn ga ba món này chỉ 159, còn tặng chăn lông! Lời hơn mua lẻ đúng không?"],
              ["啊？原来单买还便宜，我差点被骗了。", "What? Buying separately is cheaper? I nearly got fooled.", "Hả? Hoá ra mua lẻ còn rẻ hơn, suýt nữa bị lừa."],
              [
                ["不一定，{dish}。", "Not necessarily: {dish}.", "Chưa chắc, {dish}."],
                ["单独买枕头和床单只要一百二十八。", "The pillow and sheet on their own are just 128.", "Mua lẻ gối và ga chỉ 128 thôi."],
              ],
            ],
            [
              ["套装组合好漂亮，三样一起买多方便！", "The bundle looks so nice; buying all three together is so convenient!", "Combo đẹp quá, mua ba món một lần tiện ghê!"],
              ["对哦，毛毯你根本用不上。", "Oh right, you'd never use the blanket.", "Ừ ha, chăn lông cậu đâu có dùng."],
              [
                ["我不需要毛毯，买了就浪费。", "I don't need a blanket; buying it would be a waste.", "Mình không cần chăn lông, mua là phí."],
                ["实际上我只需要两样。", "Actually I only need two of them.", "Thực ra mình chỉ cần hai món."],
              ],
            ],
            [
              ["一百五十九三样东西，一样才五十多！你还犹豫什么？", "159 for three things, just over fifty each! What are you hesitating for?", "159 ba món, mỗi món hơn năm mươi! Cậu còn do dự gì nữa?"],
              ["算得清清楚楚，我服了！", "You've worked it out perfectly; I give up!", "Tính rõ ràng ghê, mình phục rồi!"],
              [
                ["我算了，单买需要的才一百二十八。", "I did the maths: just what I need is 128.", "Mình tính rồi, mua lẻ thứ cần chỉ 128."],
                ["多一样不需要的，不是便宜，是浪费。", "One extra thing I don't need isn't cheap; it's waste.", "Thêm một món không cần không phải rẻ, mà là phí."],
              ],
            ],
          ],
          [
            [
              ["那我是不是也不该买那个套装？", "So should I not buy that bundle either?", "Vậy mình cũng không nên mua combo đó à?"],
              ["好，我回去看看衣柜再决定。", "OK, I'll check my wardrobe at home before deciding.", "Được, mình về xem tủ rồi quyết định."],
              [
                ["你先想想，毛毯你实际需要吗？", "Think first: do you actually need a blanket?", "Cậu nghĩ trước đi, cậu thực sự cần chăn lông không?"],
                ["如果三样你都用，套装就划算。", "If you'd use all three, the bundle is good value.", "Nếu ba món cậu đều dùng thì combo lời."],
              ],
            ],
            [
              ["省下三十一块，你打算干什么？", "What will you do with the 31 you saved?", "Tiết kiệm được 31 tệ, cậu định làm gì?"],
              ["哈哈，请我喝也行！", "Haha, treating me is fine too!", "Haha, mời mình uống cũng được!"],
              [
                ["请你喝一杯咖啡！", "Buy you a coffee!", "Mời cậu một ly cà phê!"],
                ["存起来，买下一样需要的。", "Save it for the next thing I need.", "Để dành mua món cần tiếp theo."],
              ],
            ],
            [
              ["套装和单独买，你一般怎么选？", "Bundles or separate items: how do you usually choose?", "Combo với mua lẻ, cậu thường chọn thế nào?"],
              ["这个方法好，我记住了。", "Good method. I'll remember it.", "Cách này hay, mình nhớ rồi."],
              [
                ["先看需要哪几样，再比较实际价格。", "First see which items I need, then compare the real price.", "Xem cần món nào trước, rồi so giá thực tế."],
                ["套装里有用不上的，我就单独买。", "If a bundle has things I won't use, I buy separately.", "Combo có món không dùng thì mình mua lẻ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["倒计时下的理性选择", "A countdown and a difficult decision", "Lựa chọn lý trí dưới áp lực đếm ngược"],
        bg: "douyin_livestream_studio",
        npc: HOST,
        hot: ["timer", "cart", "live"],
        vocab: ["限时", "倒计时", "最终价格", "比较", "考虑", "理性"],
        mood: "explaining",
        note: ["我再考虑一下 is the polite way to step out of a countdown.", "我再考虑一下 là cách lịch sự để thoát khỏi vòng đếm ngược."],
        t: [
          [
            [
              ["宝子们！限时秒杀，倒计时最后一分钟！库存不多了，赶紧下单！", "Everyone! Flash sale, last minute on the countdown! Stock's running low, order now!", "Mọi người ơi! Flash sale, phút cuối đếm ngược! Sắp hết hàng rồi, đặt ngay đi!"],
              ["没关系，喜欢的宝子可以先加购，慢慢考虑。", "No problem, anyone who likes it can add to cart and think it over.", "Không sao, bạn nào thích thì cho vào giỏ trước, từ từ cân nhắc."],
              [
                ["我再考虑一下，先比较别家的最终价格。", "I'll think again; first I'll compare other shops' final price.", "Mình cân nhắc thêm, so giá cuối cùng của nhà khác trước."],
                ["不着急，倒计时结束我也不后悔。", "No rush; I won't regret it if the countdown ends.", "Không vội, hết đếm ngược mình cũng không tiếc."],
              ],
            ],
            [
              ["这个价格只有今天！倒计时结束就恢复原价了！", "This price is today only! When the countdown ends it goes back to the original price!", "Giá này chỉ hôm nay! Hết đếm ngược là trở về giá gốc!"],
              ["好，理性的宝子我也喜欢！", "OK, I like rational viewers too!", "Được, bạn lý trí chị cũng thích!"],
              [
                ["主播，别的店也是这个价，我先比较。", "Host, other shops have this price too; I'll compare first.", "Chị ơi, cửa hàng khác cũng giá này, mình so sánh trước."],
                ["我只买清单上的，这个不需要。", "I only buy what's on my list; I don't need this.", "Mình chỉ mua đồ trong danh sách, cái này không cần."],
              ],
            ],
            [
              ["三、二、一！还没拍的宝子在等什么？", "Three, two, one! What are those who haven't ordered waiting for?", "Ba, hai, một! Bạn nào chưa đặt còn đợi gì nữa?"],
              ["行，考虑好了再来，主播等你！", "OK, come back once you've decided. I'll be here!", "Được, cân nhắc xong thì quay lại, chị đợi bạn!"],
              [
                ["等我看完最终价格再决定。", "Waiting to see the final price before I decide.", "Đợi mình xem giá cuối rồi quyết định."],
                ["限时也要理性，我再看看。", "Even with a time limit, stay rational; I'll keep looking.", "Có giới hạn thời gian cũng phải lý trí, mình xem thêm."],
              ],
            ],
          ],
          [
            [
              ["别的店真的更便宜吗？", "Are other shops really cheaper?", "Cửa hàng khác thật sự rẻ hơn à?"],
              ["哎呀，被你发现了，我们这边运费另算。", "Oh, you caught that: our shipping is charged separately.", "Ôi, bị bạn phát hiện rồi, bên chị phí ship tính riêng."],
              [
                ["加上运费，你们家贵十块。", "With shipping, yours is ten more.", "Cộng phí ship thì nhà chị đắt hơn mười tệ."],
                ["我算了最终价格，别家包邮。", "I worked out the final price; the other shop ships free.", "Mình tính giá cuối rồi, nhà khác miễn ship."],
              ],
            ],
            [
              ["很多宝子已经拍了，你不怕买不到吗？", "Lots of people have already ordered. Aren't you afraid of missing out?", "Nhiều bạn đặt rồi, bạn không sợ hết hàng à?"],
              ["说得好，买需要的才是真划算。", "Well said: buying what you need is the real bargain.", "Nói hay lắm, mua đồ cần mới thật sự là lời."],
              [
                ["不怕，买不到就说明我不需要。", "No; if I miss it, I didn't need it.", "Không sợ, không mua được tức là mình không cần."],
                ["别人买不买，跟我没关系。", "Whether others buy has nothing to do with me.", "Người khác mua hay không chẳng liên quan đến mình."],
              ],
            ],
            [
              ["那你最后买了什么？", "So what did you buy in the end?", "Vậy cuối cùng bạn mua gì?"],
              ["清单购物，宝子你是理性消费的代表！", "Shopping by list: you're a model of rational spending!", "Mua theo danh sách, bạn đúng là đại diện tiêu dùng lý trí!"],
              [
                ["只买了窗帘和床单，别的没买。", "Only curtains and a sheet; nothing else.", "Chỉ mua rèm và ga, ngoài ra không mua."],
                ["清单上的买了，清单外的一样也没买。", "Everything on the list, nothing off it.", "Đồ trong danh sách mua rồi, ngoài danh sách không mua món nào."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["完成双十一结算", "Completing the shopping festival orders", "Hoàn tất thanh toán 11/11"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["phone", "desk", "storage"],
        vocab: ["结算", "优惠", "支付", "节省", "成功", "订单"],
        mood: "happy_delighted",
        note: ["支付成功 + the amount saved: a tidy way to report back.", "支付成功 + số tiền tiết kiệm: cách báo lại gọn gàng."],
        t: [
          [
            [
              ["零点了！快去结算，优惠券别忘了用！", "Midnight! Go to checkout, and don't forget the coupons!", "Không giờ rồi! Mau thanh toán, đừng quên dùng mã giảm giá!"],
              ["太好了，我们第一次双十一很成功！", "Great, our Double 11 was a success!", "Tuyệt quá, 11/11 của tụi mình thành công rồi!"],
              [
                ["支付成功了，用了两张券。", "Payment went through; I used both coupons.", "Thanh toán thành công rồi, dùng hai mã."],
                ["结算好了，一共节省七十块。", "Checked out; saved seventy in total.", "Thanh toán xong, tổng cộng tiết kiệm bảy mươi."],
              ],
            ],
            [
              ["结算页面怎么样？优惠都用上了吗？", "How's the checkout page? All the discounts applied?", "Trang thanh toán sao rồi? Dùng hết ưu đãi chưa?"],
              ["那就付吧，手快一点！", "Then pay, quick!", "Vậy trả tiền đi, nhanh tay lên!"],
              [
                ["都用上了，最后二百三十二。", "All applied; final 232.", "Dùng hết rồi, cuối cùng 232."],
                ["优惠都在，我现在支付。", "The discounts are there; paying now.", "Ưu đãi có đủ, mình trả tiền luôn."],
              ],
            ],
            [
              ["订单都付好了吗？有没有超预算？", "All orders paid? Did you go over budget?", "Các đơn trả hết chưa? Có vượt ngân sách không?"],
              ["厉害，比我去年强多了。", "Impressive, much better than me last year.", "Giỏi thật, hơn mình năm ngoái nhiều."],
              [
                ["都付好了，没超预算。", "All paid, and under budget.", "Trả hết rồi, không vượt ngân sách."],
                ["三个订单都成功了，还省了钱。", "All three orders went through, and I saved money.", "Ba đơn đều thành công, còn tiết kiệm được tiền."],
              ],
            ],
          ],
          [
            [
              ["这次双十一，你学到了什么？", "What did you learn this Double 11?", "11/11 lần này cậu học được gì?"],
              ["对，这就是聪明购物。", "Right, that's smart shopping.", "Đúng, đó chính là mua sắm thông minh."],
              [
                ["先列清单，再算满减，不乱买。", "List first, then work out the discounts, no random buys.", "Lập danh sách trước, rồi tính giảm giá, không mua lung tung."],
                ["优惠再大，也只买需要的。", "However big the deal, only buy what you need.", "Ưu đãi lớn mấy cũng chỉ mua đồ cần."],
              ],
            ],
            [
              ["婷婷买了五百多，你要不要告诉她你的方法？", "Tingting spent over five hundred. Will you tell her your method?", "婷婷 mua hơn năm trăm, cậu có muốn chỉ cô ấy cách của cậu không?"],
              ["哈哈，她肯定会听你的。", "Haha, she'll definitely listen to you.", "Haha, cô ấy chắc chắn sẽ nghe cậu."],
              [
                ["要，下次我帮她列清单。", "Yes, next time I'll help her make a list.", "Có, lần sau mình giúp cô ấy lập danh sách."],
                ["可以，告诉她先算实际价格。", "Sure, I'll tell her to work out the real price first.", "Được, bảo cô ấy tính giá thực trước."],
              ],
            ],
            [
              ["东西什么时候能到？", "When will things arrive?", "Bao giờ đồ tới?"],
              ["双十一快递多，可能会慢一点。", "Lots of parcels during Double 11; it may be a bit slow.", "11/11 nhiều hàng, có thể chậm một chút."],
              [
                ["订单上说三到五天。", "The order says three to five days.", "Đơn ghi ba đến năm ngày."],
                ["我会每天看一下物流。", "I'll check the tracking every day.", "Mình sẽ xem vận chuyển mỗi ngày."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["快递出了问题", "A delivery problem and a damaged fan", "Sự cố giao hàng và chiếc quạt hỏng"],
    summary: ["Several days after Double 11: the curtains and bedding arrive, but the fan is stuck in transit and turns up cracked. 小林 records evidence and negotiates a free replacement with 客服小陈.", "Vài ngày sau 11/11: rèm và chăn ga tới nơi, nhưng quạt bị kẹt ở khâu vận chuyển rồi tới nơi bị nứt. 小林 ghi lại bằng chứng và thương lượng với 客服小陈 để được gửi bù miễn phí."],
    events: [
      {
        id: "e1",
        title: ["物流延迟了", "Delayed delivery", "Giao hàng bị chậm"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["phone", "curtain", "bedding"],
        vocab: ["物流", "运输", "延迟", "预计", "送达", "状态"],
        note: ["物流显示… (the tracking shows…) is how you report a parcel's status.", "物流显示… (theo dõi vận chuyển cho thấy…) là cách báo tình trạng bưu kiện."],
        t: [
          [
            [
              ["窗帘和床上用品都到了，风扇怎么还没到？你看看物流。", "The curtains and bedding have arrived. Why isn't the fan here yet? Check the tracking.", "Rèm và chăn ga tới rồi, sao quạt chưa tới? Cậu xem vận chuyển đi."],
              ["那确实延迟了，正常应该昨天就到。", "Then it really is delayed; it should normally have come yesterday.", "Vậy đúng là bị chậm, bình thường hôm qua phải tới rồi."],
              [
                ["物流显示还在运输中，三天没动了。", "The tracking says it's still in transit; it hasn't moved in three days.", "Theo dõi cho thấy vẫn đang vận chuyển, ba ngày không nhúc nhích."],
                ["状态是“运输中”，预计送达是昨天。", "Status: 'in transit', expected delivery yesterday.", "Trạng thái 'đang vận chuyển', dự kiến giao hôm qua."],
              ],
            ],
            [
              ["新窗帘真好看！对了，风扇的物流状态怎么样？", "The new curtains look great! By the way, what's the fan's tracking status?", "Rèm mới đẹp thật! À mà tình trạng vận chuyển của quạt sao rồi?"],
              ["双十一包裹多，可能卡在哪儿了。", "Lots of parcels for Double 11; it may be stuck somewhere.", "11/11 nhiều hàng, chắc kẹt ở đâu rồi."],
              [
                ["延迟了，一直停在转运中心。", "Delayed; it's been sitting at the transit centre.", "Bị chậm rồi, cứ nằm ở trung tâm trung chuyển."],
                ["预计送达时间已经过了。", "The expected delivery time has already passed.", "Đã qua thời gian dự kiến giao hàng rồi."],
              ],
            ],
            [
              ["床铺好了，就差风扇。物流页面写什么？", "The bed's made up; just the fan missing. What does the tracking page say?", "Giường trải xong rồi, chỉ thiếu quạt. Trang vận chuyển ghi gì?"],
              ["嗯，等太久不正常，问问客服吧。", "Hmm, waiting this long isn't normal. Ask customer service.", "Ừm, đợi lâu vậy không bình thường, hỏi chăm sóc khách hàng đi."],
              [
                ["写着运输延迟，没有新的状态。", "It says shipping delayed, no new status.", "Ghi là vận chuyển chậm, không có trạng thái mới."],
                ["还在路上，预计还要两天。", "Still on the way; maybe two more days.", "Vẫn đang trên đường, dự kiến còn hai ngày."],
              ],
            ],
          ],
          [
            [
              ["要不要联系卖家问问？", "Should you contact the seller and ask?", "Có nên liên hệ người bán hỏi thử không?"],
              ["好，有什么情况告诉我。", "OK, tell me what you find out.", "Được, có gì báo mình nhé."],
              [
                ["要，我现在就问客服。", "Yes, I'll ask customer service now.", "Có, mình hỏi chăm sóc khách hàng ngay."],
                ["我先再等一天，明天还没动就问。", "I'll wait one more day; if it hasn't moved tomorrow, I'll ask.", "Mình đợi thêm một ngày, mai vẫn đứng yên thì hỏi."],
              ],
            ],
            [
              ["天气还热，没有风扇你晚上怎么睡？", "It's still warm. How will you sleep without a fan?", "Trời còn nóng, không có quạt tối cậu ngủ sao?"],
              ["开窗吧，我帮你把窗帘拉开。", "Open the window; I'll pull the curtains back for you.", "Mở cửa sổ đi, mình kéo rèm ra cho cậu."],
              [
                ["先开窗，希望快点送达。", "Window open for now; hopefully it arrives soon.", "Mở cửa sổ trước, mong sớm giao tới."],
                ["用旧风扇吧，虽然吵一点。", "I'll use the old fan, even though it's a bit loud.", "Dùng quạt cũ đi, tuy hơi ồn."],
              ],
            ],
            [
              ["你觉得是什么原因？", "What do you think the reason is?", "Cậu nghĩ nguyên nhân là gì?"],
              ["有可能，问清楚就知道了。", "Possibly; asking will tell us.", "Có thể lắm, hỏi rõ là biết."],
              [
                ["可能双十一快递太多了。", "Maybe there are too many Double 11 parcels.", "Có thể vì 11/11 nhiều hàng quá."],
                ["不知道，可能是运输出了问题。", "No idea; maybe something went wrong in transit.", "Không biết, có thể vận chuyển có vấn đề."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["向客服询问物流", "Asking the seller", "Hỏi chăm sóc khách hàng về vận chuyển"],
        bg: "chengdu_apartment_furnished",
        npc: CS,
        hot: ["phone", "fan"],
        vocab: ["卖家", "客服", "原因", "查询", "预计", "尽快"],
        mood: "apologetic",
        note: ["麻烦您帮我查询一下 is the polite request that gets things moving.", "麻烦您帮我查询一下 là lời nhờ lịch sự giúp mọi việc chạy nhanh hơn."],
        t: [
          [
            [
              ["您好，客服小陈在线！请问有什么可以帮您？", "Hello, Xiaochen from customer service here! How can I help?", "Xin chào, 客服小陈 đây! Tôi có thể giúp gì cho bạn?"],
              ["好的，我马上帮您查询。", "Sure, I'll check right away.", "Vâng, tôi kiểm tra ngay cho bạn."],
              [
                ["你好，我的风扇物流三天没动了，麻烦您帮我查询一下。", "Hi, my fan's tracking hasn't moved in three days. Could you check for me?", "Chào bạn, quạt của mình ba ngày không cập nhật vận chuyển, phiền bạn kiểm tra giúp."],
                ["请问风扇为什么还没到？是什么原因？", "Why hasn't the fan arrived? What's the reason?", "Cho hỏi sao quạt vẫn chưa tới? Nguyên nhân là gì?"],
              ],
            ],
            [
              ["亲，您好！又是您呀，这次遇到什么问题了？", "Hi! It's you again. What's the problem this time?", "Chào bạn! Lại là bạn à, lần này gặp vấn đề gì?"],
              ["抱歉，我查一下具体原因。", "Sorry, let me look into the exact reason.", "Xin lỗi, để tôi tra nguyên nhân cụ thể."],
              [
                ["风扇的物流延迟了，能帮我查一下吗？", "The fan's delivery is delayed. Can you check?", "Quạt bị chậm vận chuyển, bạn kiểm tra giúp được không?"],
                ["预计送达时间过了，东西还没到。", "The expected delivery time has passed and it's not here.", "Đã qua thời gian dự kiến mà hàng chưa tới."],
              ],
            ],
            [
              ["您好，欢迎咨询！请提供一下订单号。", "Hello, thanks for getting in touch! Please give me the order number.", "Xin chào, cảm ơn bạn đã liên hệ! Vui lòng cung cấp mã đơn."],
              ["收到，我联系快递公司查询。", "Got it, I'll contact the courier company.", "Đã nhận, tôi liên hệ công ty chuyển phát để kiểm tra."],
              [
                ["订单号发给您了，是风扇那个订单。", "I've sent the order number; it's the fan order.", "Mình gửi mã đơn rồi, là đơn cái quạt."],
                ["好的，风扇订单，物流一直不动。", "OK, the fan order; the tracking hasn't moved.", "Được, đơn quạt, vận chuyển cứ đứng yên."],
              ],
            ],
          ],
          [
            [
              ["查到了，双十一转运中心包裹太多，预计后天送达。", "Found it: the transit centre is swamped after Double 11. Expected delivery the day after tomorrow.", "Tra được rồi, trung tâm trung chuyển quá nhiều hàng 11/11, dự kiến ngày kia giao."],
              ["好的，我会跟快递公司催一下。", "Sure, I'll push the courier company.", "Vâng, tôi sẽ hối thúc công ty chuyển phát."],
              [
                ["明白了，能不能尽快送？", "I see. Can it be delivered as soon as possible?", "Hiểu rồi, giao sớm nhất được không?"],
                ["好的，麻烦您帮我催一下。", "OK, please chase it for me.", "Được, phiền bạn hối giúp mình."],
              ],
            ],
            [
              ["原因是运输高峰，真的很抱歉。您看可以再等两天吗？", "It's the peak shipping period; really sorry. Could you wait two more days?", "Nguyên nhân là cao điểm vận chuyển, thật xin lỗi. Bạn đợi thêm hai ngày được không?"],
              ["谢谢理解！一有消息我马上通知您。", "Thanks for understanding! I'll tell you as soon as I hear.", "Cảm ơn bạn đã thông cảm! Có tin là tôi báo ngay."],
              [
                ["可以，但是请您尽快处理。", "OK, but please deal with it quickly.", "Được, nhưng mong bạn xử lý sớm."],
                ["可以等，有新消息请告诉我。", "I can wait; please tell me when there's news.", "Đợi được, có tin mới thì báo mình nhé."],
              ],
            ],
            [
              ["预计周五前送达。您还有其他问题吗？", "Expected before Friday. Any other questions?", "Dự kiến trước thứ Sáu sẽ giao. Bạn còn câu hỏi gì khác không?"],
              ["当然，收到后请先检查一下。", "Of course. Please check it when it arrives.", "Tất nhiên, nhận hàng xin bạn kiểm tra trước."],
              [
                ["如果周五还没到，可以退款吗？", "If it's not here by Friday, can I get a refund?", "Nếu thứ Sáu chưa tới thì được hoàn tiền không?"],
                ["没有了，我周五再查一下物流。", "No; I'll check the tracking again on Friday.", "Hết rồi, thứ Sáu mình xem lại vận chuyển."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["发现风扇破损", "Discovering a damaged product", "Phát hiện quạt bị hỏng"],
        bg: "neighborhood_courier_station",
        npc: WANG,
        hot: ["parcel", "scanner", "counter"],
        vocab: ["损坏", "破裂", "包装", "证据", "拍照", "检查"],
        mood: "surprised",
        prop: { type: "courier_station_pickup", prompt: ["Collect the fan parcel, open it at the counter, and photograph any damage before you leave.", "Lấy bưu kiện quạt, mở ra tại quầy và chụp ảnh chỗ hỏng trước khi rời đi."], goal: { mode: "damaged", parcels: ["fan"] } },
        note: ["拍照留证据 — photos at the station are the strongest evidence.", "拍照留证据: chụp ảnh ngay tại trạm là bằng chứng mạnh nhất."],
        t: [
          [
            [
              ["哎，风扇的外壳裂了！先别走，在驿站拍照留证据。", "Oh no, the fan's casing is cracked! Don't leave yet; take photos here as evidence.", "Ôi, vỏ quạt nứt rồi! Đừng đi vội, chụp ảnh tại trạm làm bằng chứng."],
              ["对，照片和视频都要，越清楚越好。", "Right, photos and a video; the clearer the better.", "Đúng, ảnh với video đều cần, càng rõ càng tốt."],
              [
                ["我拍好了：{dish}。", "I've recorded it: {dish}.", "Mình chụp rồi: {dish}."],
                ["我先拍包装，再拍破裂的地方。", "I'll shoot the packaging first, then the crack.", "Mình chụp bao bì trước, rồi chụp chỗ nứt."],
              ],
            ],
            [
              ["打开看看……这里怎么有一条裂缝？", "Let's open it… why is there a crack here?", "Mở ra xem… sao chỗ này có vết nứt?"],
              ["别急，先拍照，有证据才好处理。", "Don't panic; photos first. With evidence it's easier to sort out.", "Đừng vội, chụp ảnh trước, có bằng chứng mới dễ xử lý."],
              [
                ["外壳破裂了，我马上拍照。", "The casing is cracked; I'll take photos now.", "Vỏ bị nứt rồi, mình chụp ảnh ngay."],
                ["包装也有点损坏，我都拍下来。", "The packaging is a bit damaged too; I'll shoot it all.", "Bao bì cũng hơi hỏng, mình chụp hết lại."],
              ],
            ],
            [
              ["你检查一下，风扇有没有损坏？", "Check it: is the fan damaged?", "Cậu kiểm tra xem quạt có hỏng không?"],
              ["拍个视频吧，从开箱开始拍。", "Film a video, from the moment you open the box.", "Quay video đi, quay từ lúc mở hộp."],
              [
                ["有，外壳裂了，我拍照留证据。", "Yes, the casing's cracked; I'll photograph it as evidence.", "Có, vỏ bị nứt, mình chụp ảnh làm bằng chứng."],
                ["坏了，这里破了，包装上也有压痕。", "It's damaged; it's broken here, and the box is dented.", "Hỏng rồi, chỗ này bị vỡ, hộp cũng bị móp."],
              ],
            ],
          ],
          [
            [
              ["要不要请驿站的工作人员看一下？", "Should we ask the station staff to look?", "Có nên nhờ nhân viên trạm xem không?"],
              ["对，有人证明更好。", "Yes, a witness is even better.", "Đúng, có người làm chứng càng tốt."],
              [
                ["要，请他们证明是收到就坏的。", "Yes, ask them to confirm it was broken on arrival.", "Có, nhờ họ xác nhận là nhận đã hỏng."],
                ["好，让工作人员也检查一下。", "OK, let the staff check it too.", "Được, nhờ nhân viên kiểm tra luôn."],
              ],
            ],
            [
              ["这个风扇你还要吗？", "Do you still want this fan?", "Cái quạt này cậu còn muốn không?"],
              ["对，先别扔包装，退回去要用。", "Right, don't throw away the box; you'll need it to send it back.", "Đúng, đừng vứt hộp, gửi trả cần dùng."],
              [
                ["要，但是要换一个新的。", "Yes, but I want a new one.", "Có, nhưng phải đổi cái mới."],
                ["不要这个了，我要找客服换。", "Not this one; I'll get customer service to replace it.", "Cái này không lấy, mình tìm chăm sóc khách hàng đổi."],
              ],
            ],
            [
              ["证据够了吗？", "Is that enough evidence?", "Bằng chứng đủ chưa?"],
              ["很完整，客服看了一定没话说。", "Very complete; customer service won't be able to argue.", "Rất đầy đủ, chăm sóc khách hàng xem chắc không nói được gì."],
              [
                ["够了，有照片、视频和包装。", "Yes: photos, a video and the packaging.", "Đủ rồi, có ảnh, video và bao bì."],
                ["够了，裂缝拍得很清楚。", "Yes, the crack is clearly visible.", "Đủ rồi, vết nứt chụp rất rõ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["申请免费补发", "Requesting a replacement", "Yêu cầu gửi bù miễn phí"],
        bg: "chengdu_apartment_furnished",
        npc: CS,
        hot: ["phone", "fan"],
        vocab: ["售后", "更换", "补发", "运费", "解决", "处理"],
        mood: "apologetic",
        note: ["Prefer 补发 (resend) when you need the product, not a partial refund.", "Hãy chọn 补发 (gửi bù) khi bạn cần món hàng, thay vì hoàn một phần tiền."],
        t: [
          [
            [
              ["非常抱歉！我们可以给您退十块钱补偿，您看可以吗？", "We're very sorry! We can refund you ten yuan as compensation. Would that be OK?", "Rất xin lỗi! Chúng tôi có thể hoàn bạn mười tệ bồi thường, bạn thấy được không?"],
              ["明白，我们给您免费补发，运费我们出。", "Understood. We'll send a free replacement and pay the shipping.", "Hiểu rồi, chúng tôi gửi bù miễn phí, phí ship bên tôi chịu."],
              [
                ["我想要补发一个新的，运费由你们出。", "I'd like a new one sent, with you paying the shipping.", "Mình muốn được gửi bù cái mới, phí ship bên bạn chịu."],
                ["退十块解决不了问题，我需要能用的风扇。", "Ten yuan doesn't solve it; I need a working fan.", "Hoàn mười tệ không giải quyết được, mình cần cái quạt dùng được."],
              ],
            ],
            [
              ["照片我们收到了，确实是运输损坏。您希望怎么处理？", "We've received the photos; it's indeed transport damage. How would you like it handled?", "Chúng tôi đã nhận ảnh, đúng là hỏng do vận chuyển. Bạn muốn xử lý thế nào?"],
              ["好的，今天就给您安排补发。", "OK, we'll arrange the replacement today.", "Vâng, hôm nay sẽ sắp xếp gửi bù cho bạn."],
              [
                ["请给我更换一个新的。", "Please replace it with a new one.", "Vui lòng đổi cho mình cái mới."],
                ["我希望免费补发，坏的我寄回去。", "A free replacement, please; I'll send the broken one back.", "Mình muốn được gửi bù miễn phí, cái hỏng mình gửi trả."],
              ],
            ],
            [
              ["给您添麻烦了，售后这边有几个方案，您想要哪个？", "Sorry for the trouble. After-sales has a few options. Which would you like?", "Làm phiền bạn rồi, bên hậu mãi có vài phương án, bạn muốn phương án nào?"],
              ["没问题，补发的风扇我们会仔细检查。", "No problem, we'll check the replacement fan carefully.", "Không vấn đề, quạt gửi bù chúng tôi sẽ kiểm tra kỹ."],
              [
                ["补发一个新的，这是最好的解决办法。", "Send a new one; that's the best solution.", "Gửi bù cái mới, đó là cách giải quyết tốt nhất."],
                ["我要更换，不要部分退款。", "I want a replacement, not a partial refund.", "Mình muốn đổi hàng, không muốn hoàn một phần tiền."],
              ],
            ],
          ],
          [
            [
              ["坏的风扇需要寄回来，运费……", "The broken fan needs to be sent back; the shipping…", "Quạt hỏng cần gửi lại, phí ship…"],
              ["对，运费我们承担，快递员上门取件。", "Right, we cover the shipping, and a courier will pick it up.", "Đúng, phí ship chúng tôi chịu, nhân viên giao hàng sẽ đến lấy."],
              [
                ["不是我的问题，运费应该你们出吧？", "It's not my fault, so you should cover the shipping, right?", "Không phải lỗi của mình, phí ship bên bạn chịu chứ?"],
                ["寄回的运费也请你们处理。", "Please take care of the return shipping too.", "Phí gửi trả cũng phiền bên bạn lo."],
              ],
            ],
            [
              ["新风扇大概三天到，可以吗？", "The new fan should arrive in about three days. Is that OK?", "Quạt mới khoảng ba ngày tới, được không ạ?"],
              ["好的，单号会发给您。", "Sure, I'll send you the tracking number.", "Vâng, mã vận đơn sẽ gửi cho bạn."],
              [
                ["可以，请发给我新的快递单号。", "Yes, please send me the new tracking number.", "Được, vui lòng gửi mình mã vận đơn mới."],
                ["可以，谢谢你们这么快处理。", "Yes, thanks for handling it so fast.", "Được, cảm ơn bên bạn xử lý nhanh."],
              ],
            ],
            [
              ["这次的处理您满意吗？", "Are you satisfied with how this was handled?", "Bạn hài lòng với cách xử lý lần này không?"],
              ["谢谢您的理解，祝您生活愉快！", "Thank you for understanding. Have a lovely day!", "Cảm ơn bạn đã thông cảm, chúc bạn vui vẻ!"],
              [
                ["满意，问题解决得很快。", "Yes, it was solved quickly.", "Hài lòng, vấn đề giải quyết nhanh."],
                ["满意，你们的售后很负责。", "Yes, your after-sales is very responsible.", "Hài lòng, hậu mãi của bên bạn rất có trách nhiệm."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["一次满意的售后体验", "A better shopping experience", "Trải nghiệm hậu mãi hài lòng"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["fan", "lamp", "window"],
        vocab: ["解决", "满意", "评价", "服务", "经验", "以后"],
        mood: "happy_delighted",
        note: ["A fair review separates the product, the delivery and the service.", "Đánh giá công bằng tách riêng sản phẩm, vận chuyển và dịch vụ."],
        t: [
          [
            [
              ["新风扇到了！开一下试试，安静吗？", "The new fan's here! Switch it on: is it quiet?", "Quạt mới tới rồi! Bật thử xem, có êm không?"],
              ["太好了，这下晚上能睡个好觉了。", "Great, now we can sleep well at night.", "Tuyệt, giờ tối ngủ ngon được rồi."],
              [
                ["很安静，外壳也没问题。", "Very quiet, and the casing is fine.", "Rất êm, vỏ cũng không sao."],
                ["比旧的安静多了，我很满意。", "Much quieter than the old one; I'm happy.", "Êm hơn cái cũ nhiều, mình rất hài lòng."],
              ],
            ],
            [
              ["问题解决了！你要不要给他们写个评价？", "Problem solved! Will you write them a review?", "Vấn đề giải quyết rồi! Cậu có viết đánh giá cho họ không?"],
              ["好，写得客观一点，别人也能参考。", "OK, keep it objective so others can use it.", "Được, viết khách quan chút, người khác còn tham khảo."],
              [
                ["要写，风扇不错，售后服务也很好。", "Yes: the fan's good and the after-sales service was great.", "Có, quạt tốt, dịch vụ hậu mãi cũng tốt."],
                ["我会写快递慢，但是客服解决得很快。", "I'll say delivery was slow, but customer service fixed it fast.", "Mình sẽ viết giao hàng chậm, nhưng chăm sóc khách hàng giải quyết nhanh."],
              ],
            ],
            [
              ["风扇转起来了，声音怎么样？", "The fan's running. How does it sound?", "Quạt chạy rồi, tiếng thế nào?"],
              ["嗯，这次买得值。", "Mm, this one was worth it.", "Ừ, lần này mua đáng."],
              [
                ["几乎听不到，很安静。", "You can barely hear it; very quiet.", "Gần như không nghe thấy, rất êm."],
                ["声音很小，风也很大。", "Very quiet, and plenty of airflow.", "Tiếng rất nhỏ, gió cũng mạnh."],
              ],
            ],
          ],
          [
            [
              ["这次的经验，以后买东西有什么用？", "How will this experience help you shop in future?", "Kinh nghiệm lần này sau này mua đồ có ích gì?"],
              ["对，你现在越来越会买东西了。", "Right, you're getting better and better at shopping.", "Đúng, giờ cậu mua đồ ngày càng giỏi."],
              [
                ["以后收到快递先检查，有问题马上拍照。", "From now on, check parcels first and photograph problems straight away.", "Sau này nhận hàng kiểm tra trước, có vấn đề chụp ảnh ngay."],
                ["我知道售后可以要求补发了。", "Now I know after-sales can resend things.", "Giờ mình biết hậu mãi có thể yêu cầu gửi bù."],
              ],
            ],
            [
              ["你给几星？", "How many stars will you give?", "Cậu cho mấy sao?"],
              ["很公平的评价。", "A very fair review.", "Đánh giá rất công bằng."],
              [
                ["四星，快递慢扣一星，服务很满意。", "Four: one off for slow delivery; the service was great.", "Bốn sao, trừ một sao vì giao chậm, dịch vụ rất hài lòng."],
                ["五星给服务，评价里写清楚快递的问题。", "Five for the service, with the delivery problem written clearly in the review.", "Năm sao cho dịch vụ, trong đánh giá ghi rõ vấn đề giao hàng."],
              ],
            ],
            [
              ["房间现在有窗帘、新台灯、新风扇，舒服多了吧？", "The room now has curtains, a new lamp and a new fan. Much more comfortable, right?", "Phòng giờ có rèm, đèn mới, quạt mới, dễ chịu hơn nhiều nhỉ?"],
              ["是啊，一点一点变成我们的家了。", "Yes, bit by bit it's becoming our home.", "Đúng vậy, từng chút một thành nhà của tụi mình rồi."],
              [
                ["舒服多了，像个家了。", "Much more comfortable; it feels like a home.", "Dễ chịu hơn nhiều, giống một mái nhà rồi."],
                ["对，以后我们慢慢布置。", "Yes, we'll keep furnishing it bit by bit.", "Đúng, sau này mình từ từ bài trí."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
