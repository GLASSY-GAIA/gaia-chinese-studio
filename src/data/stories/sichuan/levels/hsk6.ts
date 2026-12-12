import type { ArcScenes } from "../author";
import { ANNA, JIE, WANG, ZHOU } from "../world";

/**
 * HSK 6 · 深入四川各地的饮食文化. Beyond Chengdu (Zigong salt-bang cuisine, Yibin burning noodles,
 * the salt museum), a dawn-to-dusk week inside 老周's family noodle shop, and what a viral video and
 * online reviews do to a small business and its neighbourhood.
 */
export const SC_HSK6: ArcScenes[] = [
  {
    id: "arc1",
    title: ["走出成都，探索四川", "Beyond Chengdu: a journey across Sichuan", "Rời Thành Đô, khám phá Tứ Xuyên"],
    summary: ["Zigong's salt-bang cuisine, Yibin's 燃面, the salt museum's trade routes, and friends from four cities who refuse to be called 'just spicy'.", "Món muối bang Tự Cống, mì Nghi Tân, tuyến buôn muối trong bảo tàng, và những người bạn bốn thành phố không chịu bị gọi là 'chỉ cay'."],
    events: [
      {
        id: "e1",
        title: ["探索自贡盐帮菜", "Discovering Zigong salt-bang cuisine", "Khám phá món muối bang Tự Cống"],
        bg: "sc_zigong",
        npc: WANG,
        hot: ["derrick", "rabbit", "salt"],
        vocab: ["盐帮菜", "盐业", "饮食传统", "地域文化", "历史背景", "烹饪风格"],
        note: ["Link cause and effect with 正因为…所以… to show you followed the history.", "Nối nhân quả bằng 正因为…所以… để cho thấy bạn theo kịp lịch sử."],
        wrong: ["盐帮菜就是放很多盐，咸得不能吃。", "Salt-bang food just means so much salt it's inedible.", "Món muối bang là cho thật nhiều muối, mặn không ăn nổi."],
        t: [
          [
            [
              ["乐山已经去过了，这次带你去自贡！自贡靠盐业富了一千多年。盐商、盐工吃得讲究，就有了盐帮菜，像冷吃兔、鲜锅兔。你觉得盐业跟这种烹饪风格有啥关系？", "We've done Leshan; this time I'm taking you to Zigong! Zigong grew rich on salt for over a thousand years. Salt merchants and workers ate well, so salt-bang cuisine was born: cold-eaten rabbit, fresh-pot rabbit. How does the salt trade relate to this cooking style?", "Lạc Sơn đi rồi, lần này dẫn cậu đi Tự Cống! Tự Cống giàu lên nhờ nghề muối hơn nghìn năm. Thương nhân và thợ muối ăn uống cầu kỳ, thế là có món muối bang như thỏ cay ăn nguội, lẩu thỏ tươi. Cậu thấy nghề muối liên quan gì đến phong cách nấu này?"],
              ["对头，有钱有盐，口味就重、就大胆。", "Exactly: money and salt made the flavours bold.", "Chuẩn, có tiền có muối thì vị đậm và táo bạo."],
              [
                ["正因为盐商有钱，盐工干重活，所以菜的味道浓、分量足。", "Because merchants were rich and workers did heavy labour, the food is bold and hearty.", "Chính vì thương nhân giàu, thợ muối làm việc nặng, nên món ăn vị đậm, lượng nhiều."],
                ["盐多、调料也多，饮食传统自然就变得大胆了。", "Lots of salt and spices made the food tradition bold.", "Muối nhiều, gia vị nhiều, truyền thống ăn uống tự nhiên trở nên táo bạo."],
                ["这是一种地域文化，历史背景决定了烹饪风格。", "It's regional culture: history shaped the cooking style.", "Đó là văn hóa vùng miền, bối cảnh lịch sử quyết định phong cách nấu."],
              ],
            ],
            [
              ["冷吃兔为啥叫“冷吃”？你猜猜。", "Why is it 'cold-eaten' rabbit? Guess.", "Sao gọi thỏ cay là 'ăn nguội'? Cậu đoán xem."],
              ["差不多！干辣椒和花椒炒干，放凉了更入味，也好保存。", "Close! Fried dry with chilies and pepper, it tastes better cool and keeps well.", "Gần đúng! Xào khô với ớt khô và hoa tiêu, để nguội càng ngấm, lại dễ bảo quản."],
              [
                ["是不是做好以后放凉了吃，味道更浓？", "Cooked, then eaten cool for a stronger flavour?", "Có phải nấu xong để nguội ăn, vị đậm hơn?"],
                ["可能是为了方便盐工带着吃吧？", "Maybe so salt workers could carry it?", "Có lẽ để thợ muối mang theo ăn cho tiện?"],
                ["冷的也能保存得更久吧。", "Cold, it also keeps longer.", "Nguội thì cũng giữ được lâu hơn."],
              ],
            ],
            [
              ["很多成都人说自贡菜“太辣太咸”。你尝了以后怎么看？", "Many Chengdu people say Zigong food is 'too spicy and salty'. Now you've tried it?", "Nhiều người Thành Đô nói món Tự Cống 'cay quá mặn quá'. Cậu nếm rồi thấy sao?"],
              ["对，不能用成都的口味来评价自贡。", "Right, you can't judge Zigong by Chengdu's palate.", "Đúng, không thể lấy khẩu vị Thành Đô đánh giá Tự Cống."],
              [
                ["味道确实重，但跟它的历史背景很配。", "It's strong, but it suits its history.", "Vị đúng là đậm, nhưng hợp với bối cảnh lịch sử."],
                ["很刺激，但我觉得是另一种风格，不是缺点。", "Intense, but a different style, not a flaw.", "Rất kích thích, nhưng tớ thấy là phong cách khác, không phải khuyết điểm."],
                ["每个地方的饮食传统都有原因。", "Every place's food tradition has its reasons.", "Truyền thống ăn uống mỗi nơi đều có lý do."],
              ],
            ],
          ],
          [
            [
              ["鲜锅兔要现杀现做，你敢吃不？", "Fresh-pot rabbit is cooked fresh. Dare to try?", "Lẩu thỏ tươi làm tại chỗ, cậu dám ăn không?"],
              ["好，入乡随俗。", "Good: when in Rome.", "Được, nhập gia tùy tục."],
              [
                ["敢，来都来了，一定要试试。", "Yes; since I'm here, I must.", "Dám chứ, đã đến thì phải thử."],
                ["有点犹豫，但我想尊重当地的饮食习惯。", "A bit hesitant, but I want to respect local habits.", "Hơi do dự, nhưng muốn tôn trọng thói quen địa phương."],
              ],
            ],
            [
              ["你们国家有没有因为一个行业形成的菜？", "Any dishes in your country born from one industry?", "Nước cậu có món ăn hình thành từ một nghề không?"],
              ["看嘛，饮食和经济分不开。", "See, food and economy go together.", "Thấy chưa, ăn uống và kinh tế không tách rời."],
              [
                ["有，渔村的很多海鲜菜就是靠打鱼发展起来的。", "Yes; fishing villages built many seafood dishes.", "Có, nhiều món hải sản làng chài phát triển nhờ nghề đánh cá."],
                ["应该有，我回去查查资料。", "Probably; I'll look it up.", "Chắc có, tớ về tra tài liệu."],
              ],
            ],
            [
              ["下一站去宜宾吃燃面？", "Yibin for burning noodles next?", "Chặng tiếp đi Nghi Tân ăn mì?"],
              ["走，安娜在那边等我们。", "Let's go; Anna's waiting there.", "Đi, 安娜 đang đợi ở đó."],
              [
                ["好，名字我已经期待很久了。", "Yes, I've been waiting for that name.", "Được, cái tên đó tớ mong lâu rồi."],
                ["去！我想比较一下两个城市。", "Yes! I want to compare the two cities.", "Đi! Tớ muốn so sánh hai thành phố."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["认识宜宾燃面", "Understanding Yibin burning noodles", "Tìm hiểu mì Nghi Tân"],
        bg: "sc_zigong",
        npc: ANNA,
        hot: ["noodles", "yacai"],
        vocab: ["宜宾燃面", "芽菜", "花生碎", "干拌", "香料", "层次感"],
        note: ["层次感 (layered flavour) is how food writers praise a dish; use it with 先…后….", "层次感 (vị có tầng lớp) là cách giới viết ẩm thực khen món ăn; dùng với 先…后…."],
        wrong: ["燃面要点火烧着吃，小心别烫到。", "You set burning noodles on fire before eating; careful.", "Mì Nghi Tân phải châm lửa đốt rồi ăn, cẩn thận bỏng."],
        t: [
          [
            [
              ["燃面是干拌的，没有汤。老板说油多、水分少，以前点火就能燃起来，所以叫燃面。你尝尝，什么味道？", "Burning noodles are dry-tossed, no soup. The owner says with so much oil and so little water they once could catch fire, hence the name. Taste: what's it like?", "Mì Nghi Tân trộn khô, không nước. Ông chủ nói nhiều dầu ít nước, ngày xưa châm lửa là cháy được, nên gọi là 燃面. Nếm đi, vị thế nào?"],
              ["说得真专业，你快成美食作家了！", "So professional; you're becoming a food writer!", "Nói chuyên nghiệp ghê, cậu sắp thành nhà văn ẩm thực rồi!"],
              [
                ["先是芽菜的咸鲜，再是花生碎的香，最后辣，很有层次感。", "First the savoury mustard greens, then peanuts, then the heat: very layered.", "Đầu tiên là vị mặn ngọt của cải mầm, rồi thơm lạc, cuối cùng là cay, rất có tầng lớp."],
                ["干拌的面很香，芽菜是关键香料吧？", "Dry-tossed and fragrant; the mustard greens are key?", "Mì trộn khô thơm lắm, cải mầm là gia vị chủ chốt nhỉ?"],
                ["油很香，但不腻，花生碎很脆。", "Fragrant oil, not greasy; crunchy peanuts.", "Dầu thơm mà không ngấy, lạc giã giòn."],
              ],
            ],
            [
              ["宜宾人早上就吃燃面，配一碗汤。你觉得它跟担担面比怎么样？", "Yibin folk eat it for breakfast with a bowl of soup. How does it compare with dan dan noodles?", "Người Nghi Tân sáng ăn mì này kèm bát canh. Cậu thấy so với mì đam đam thế nào?"],
              ["对，一个城市一碗面，一种性格。", "Right: one city, one bowl, one personality.", "Đúng, mỗi thành phố một bát mì, một tính cách."],
              [
                ["燃面更干更香，担担面的肉末更多。", "Burning noodles are drier and more fragrant; dan dan has more pork.", "Mì Nghi Tân khô và thơm hơn, mì đam đam nhiều thịt băm hơn."],
                ["都是干拌的，但燃面的芽菜味很特别。", "Both dry, but the mustard-green flavour is unique.", "Đều trộn khô, nhưng vị cải mầm của mì Nghi Tân rất đặc biệt."],
                ["燃面更有层次感，担担面更直接。", "Burning noodles are more layered; dan dan is more direct.", "Mì Nghi Tân có tầng lớp hơn, mì đam đam thẳng thắn hơn."],
              ],
            ],
            [
              ["老板说芽菜是宜宾的宝贝，用芥菜腌制的。你闻得出来吗？", "The owner says 芽菜 is Yibin's treasure, pickled mustard greens. Can you smell it?", "Ông chủ nói cải mầm là bảo bối Nghi Tân, muối từ cải bẹ. Cậu ngửi ra không?"],
              ["对，没有芽菜就不是燃面。", "Right, no 芽菜, no burning noodles.", "Đúng, không có cải mầm thì không phải mì Nghi Tân."],
              [
                ["闻得出，有一种发酵的咸香。", "Yes, a fermented savoury aroma.", "Ngửi ra, có mùi mặn thơm lên men."],
                ["有点甜，又有点咸，很像我老家的咸菜。", "Slightly sweet and salty; like the pickled greens back home.", "Hơi ngọt, hơi mặn, giống dưa muối ở quê tớ."],
                ["芽菜让面的香味更有层次。", "It gives the noodles layered aroma.", "Cải mầm làm mùi thơm của mì có tầng lớp hơn."],
              ],
            ],
          ],
          [
            [
              ["为什么要配一碗汤？", "Why the bowl of soup?", "Sao phải kèm bát canh?"],
              ["对，干的配湿的，刚好平衡。", "Right: dry with wet, balanced.", "Đúng, khô kèm ướt, vừa cân bằng."],
              [
                ["因为面很干很油，喝汤解腻。", "The noodles are dry and oily; soup cuts the richness.", "Vì mì khô và nhiều dầu, uống canh cho đỡ ngấy."],
                ["早上吃干的，喝点汤胃更舒服。", "Dry food in the morning; soup settles the stomach.", "Sáng ăn đồ khô, uống chút canh dạ dày dễ chịu hơn."],
              ],
            ],
            [
              ["能不能在成都吃到一样的燃面？", "Can you get the same in Chengdu?", "Ở Thành Đô có ăn được mì y hệt không?"],
              ["有道理，水土也是调料。", "Good point; the local land is an ingredient too.", "Có lý, thủy thổ cũng là gia vị."],
              [
                ["能吃到，但芽菜和面可能没有这么地道。", "Yes, but the greens and noodles may not be as authentic.", "Ăn được, nhưng cải mầm và mì có thể không chuẩn bằng."],
                ["我觉得在当地吃，味道才最对。", "Only here does it taste exactly right.", "Tớ thấy ăn tại chỗ mới đúng vị nhất."],
              ],
            ],
            [
              ["要不要买点芽菜带回去？", "Buy some 芽菜 to take back?", "Mua ít cải mầm mang về không?"],
              ["好，回去做给王婆婆。", "Yes, cook it for Granny Wang.", "Được, về nấu cho bà Vương."],
              [
                ["要，我想自己试着做燃面。", "Yes, I want to try making it.", "Có, tớ muốn tự làm thử."],
                ["买一小包，炒菜也可以用。", "A small pack; good for stir-fries too.", "Mua gói nhỏ, xào rau cũng dùng được."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["盐与川菜的关系", "The relationship between salt and Sichuan cuisine", "Muối và ẩm thực Tứ Xuyên"],
        bg: "sc_zigong",
        npc: ANNA,
        hot: ["map", "panel", "derrick", "salt"],
        vocab: ["盐业历史", "贸易网络", "食物保存", "地理条件", "经济发展", "饮食演变"],
        note: ["Summarise an exhibit with 从…可以看出… to sound analytical.", "Tóm tắt triển lãm bằng 从…可以看出… để nghe có phân tích."],
        wrong: ["盐跟做菜没关系，博物馆没意思。", "Salt has nothing to do with cooking; the museum is boring.", "Muối chẳng liên quan gì nấu ăn, bảo tàng chán."],
        t: [
          [
            [
              ["这张贸易路线图太厉害了！自贡的井盐运到四川各地，还到了贵州、湖北。你从这里看出了什么？", "This trade-route map is amazing! Zigong's well salt went all over Sichuan, even to Guizhou and Hubei. What do you take from it?", "Bản đồ tuyến buôn này tuyệt quá! Muối giếng Tự Cống chở khắp Tứ Xuyên, cả Quý Châu, Hồ Bắc. Cậu nhìn ra điều gì?"],
              ["我也这么想：盐不只是调料，是整个经济发展的线。", "I think so too: salt wasn't just seasoning; it was a thread through the whole economy.", "Mình cũng nghĩ vậy: muối không chỉ là gia vị, mà là sợi chỉ của cả sự phát triển kinh tế."],
              [
                ["从这张图可以看出，盐的贸易网络也把饮食习惯带到了各地。", "From this map you can see the salt network carried eating habits too.", "Từ bản đồ có thể thấy mạng lưới buôn muối cũng mang thói quen ăn uống đi khắp nơi."],
                ["有了盐，食物保存更容易，腌菜和腊肉就多了。", "With salt, preserving food got easier: more pickles and cured meat.", "Có muối, bảo quản thức ăn dễ hơn, dưa muối và thịt xông khói nhiều lên."],
                ["地理条件给了自贡盐井，盐又推动了经济发展。", "Geography gave Zigong its wells; salt drove the economy.", "Điều kiện địa lý cho Tự Cống giếng muối, muối lại thúc đẩy kinh tế."],
              ],
            ],
            [
              ["展板上说，几百年前的盐井能打到一千米深！你觉得这对饮食演变有什么影响？", "The panel says wells centuries ago reached a thousand metres deep! What did that mean for how food evolved?", "Bảng trưng bày nói giếng muối mấy trăm năm trước sâu tới nghìn mét! Cậu thấy điều đó ảnh hưởng thế nào đến sự biến đổi ẩm thực?"],
              ["有道理，饮食演变后面都是生产方式。", "Makes sense: how people produce shapes how they eat.", "Có lý, sau sự biến đổi ẩm thực là phương thức sản xuất."],
              [
                ["盐多了、便宜了，腌制和发酵的食物就发展起来了。", "Cheaper, abundant salt let pickled and fermented foods develop.", "Muối nhiều và rẻ hơn, đồ muối và lên men phát triển."],
                ["豆瓣酱、泡菜都离不开盐，所以影响很大。", "Bean paste and pickles need salt, so a big influence.", "Tương đậu, dưa muối đều cần muối, nên ảnh hưởng rất lớn."],
                ["盐工多了，吃饭的需求也改变了饮食。", "More salt workers changed what food was needed.", "Thợ muối nhiều lên, nhu cầu ăn uống cũng thay đổi món ăn."],
              ],
            ],
            [
              ["我以前以为川菜只有辣椒的历史。看完这个博物馆，你怎么想？", "I used to think Sichuan food was only about chili. After this museum, what do you think?", "Trước mình tưởng món Tứ Xuyên chỉ có lịch sử của ớt. Xem bảo tàng xong, cậu nghĩ sao?"],
              ["对，辣椒才来了几百年，盐有两千年了。", "Right: chili's been here a few centuries, salt two thousand years.", "Đúng, ớt mới đến vài trăm năm, muối thì hai nghìn năm."],
              [
                ["盐业历史比辣椒更长，是川菜更深的基础。", "Salt's history is longer; it's a deeper foundation.", "Lịch sử nghề muối dài hơn ớt, là nền tảng sâu hơn."],
                ["川菜的历史比我想的复杂多了。", "Sichuan food history is much more complex than I thought.", "Lịch sử món Tứ Xuyên phức tạp hơn tớ nghĩ nhiều."],
                ["咸味其实是川菜的底味吧。", "Salt is really the base note of Sichuan food.", "Vị mặn thật ra là vị nền của món Tứ Xuyên."],
              ],
            ],
          ],
          [
            [
              ["要不要买本博物馆的书？", "Buy a museum book?", "Mua một cuốn sách của bảo tàng không?"],
              ["好，你的研究资料又多了。", "Good, more research material.", "Được, tài liệu nghiên cứu của cậu lại nhiều thêm."],
              [
                ["要，我想以后写盐和川菜的文章。", "Yes, I want to write about salt and Sichuan food.", "Có, sau này tớ muốn viết bài về muối và món Tứ Xuyên."],
                ["买一本，回去慢慢看。", "One, to read slowly at home.", "Mua một cuốn, về đọc từ từ."],
              ],
            ],
            [
              ["你最想记住哪一点？", "What do you most want to remember?", "Điều cậu muốn nhớ nhất là gì?"],
              ["说得好，这句话可以写进论文。", "Well put; that could go in a paper.", "Nói hay, câu này có thể đưa vào luận văn."],
              [
                ["一种调料可以改变一个地区的饮食。", "One seasoning can change a region's food.", "Một loại gia vị có thể thay đổi ẩm thực cả một vùng."],
                ["贸易网络就是饮食的传播网络。", "Trade networks are food networks.", "Mạng lưới buôn bán chính là mạng lưới lan truyền ẩm thực."],
              ],
            ],
            [
              ["你们国家也有很长的盐业历史吗？", "Does your country have a long salt history too?", "Nước cậu cũng có lịch sử nghề muối dài không?"],
              ["那以后可以做个比较研究！", "Then you could do a comparative study!", "Vậy sau này có thể làm nghiên cứu so sánh!"],
              [
                ["有，不过是海盐，跟井盐不一样。", "Yes, but sea salt, unlike well salt.", "Có, nhưng là muối biển, khác muối giếng."],
                ["有，海边的盐田很有名。", "Yes, the coastal salt fields are famous.", "Có, ruộng muối ven biển rất nổi tiếng."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["比较四川不同地区的口味", "Comparing regional Sichuan flavours", "So sánh khẩu vị các vùng Tứ Xuyên"],
        bg: "sc_teahouse",
        npc: WANG,
        hot: ["gaiwan", "chair", "kettle"],
        vocab: ["地方流派", "区域差异", "口味偏好", "食材来源", "饮食文化", "地域特色"],
        note: ["Avoid over-generalising: 不能一概而论 is the phrase Chinese speakers use.", "Tránh quy chụp: 不能一概而论 là cụm người Trung Quốc hay dùng."],
        wrong: ["四川人都爱吃特辣，这是统一的。", "All Sichuanese love extra-hot; it's uniform.", "Người Tứ Xuyên ai cũng thích siêu cay, thống nhất cả."],
        t: [
          [
            [
              ["我把成都、自贡、宜宾、乐山的朋友都叫来了，你采访一下，看川菜到底是不是一个味道？", "I've brought friends from Chengdu, Zigong, Yibin and Leshan. Interview them: is Sichuan food really one flavour?", "Tớ gọi bạn ở Thành Đô, Tự Cống, Nghi Tân, Lạc Sơn đến rồi, cậu phỏng vấn xem món Tứ Xuyên có phải chỉ một vị không?"],
              ["对，川菜有很多地方流派，不能一概而论。", "Right: Sichuan cuisine has many local schools; you can't lump them together.", "Đúng, món Tứ Xuyên có nhiều trường phái địa phương, không thể vơ đũa cả nắm."],
              [
                ["我想先问每个人家乡的口味偏好和常用食材。", "I'll first ask each about their hometown's tastes and usual ingredients.", "Tớ muốn hỏi trước mỗi người về khẩu vị quê nhà và nguyên liệu thường dùng."],
                ["听下来区域差异很大，自贡重口，乐山偏甜。", "From what they say, big regional differences: Zigong bold, Leshan sweeter.", "Nghe ra khác biệt vùng miền rất lớn, Tự Cống đậm, Lạc Sơn thiên ngọt."],
                ["看来川菜不能一概而论，每个地方都有地域特色。", "Clearly you can't generalise; each place has its own character.", "Có vẻ không thể quy chụp món Tứ Xuyên, nơi nào cũng có đặc sắc riêng."],
              ],
            ],
            [
              ["宜宾的说燃面最好，乐山的说钵钵鸡第一，都吵起来了！你怎么总结？", "The Yibin friend says burning noodles are best, the Leshan one says bobo chicken; they're arguing! How do you sum up?", "Bạn Nghi Tân bảo mì Nghi Tân ngon nhất, bạn Lạc Sơn bảo gà bát bát số một, cãi nhau rồi! Cậu tổng kết sao?"],
              ["哈哈，外交家！大家都满意。", "Ha, a diplomat! Everyone's happy.", "Ha ha, nhà ngoại giao! Ai cũng hài lòng."],
              [
                ["每个人都爱自己家乡的味道，这就是饮食文化的认同。", "Everyone loves home flavours; that's food-culture identity.", "Ai cũng yêu vị quê mình, đó là bản sắc văn hóa ẩm thực."],
                ["没有最好，只有不同的地域特色。", "There's no best, only different local characters.", "Không có ngon nhất, chỉ có đặc sắc vùng miền khác nhau."],
                ["食材来源不一样，味道当然不一样。", "Different ingredient sources, different flavours, naturally.", "Nguồn nguyên liệu khác thì vị đương nhiên khác."],
              ],
            ],
            [
              ["外国人常说“川菜=麻辣”。听完大家的话，你会怎么跟外国朋友解释？", "Foreigners often say 'Sichuan = numbing-hot'. After hearing everyone, how would you explain it to foreign friends?", "Người nước ngoài hay nói 'món Tứ Xuyên = tê cay'. Nghe mọi người xong, cậu giải thích với bạn nước ngoài thế nào?"],
              ["说得太好了，我要录下来。", "Brilliantly put; I'm recording that.", "Nói hay quá, tớ phải ghi âm lại."],
              [
                ["麻辣只是一种风格，川菜还有很多地方流派。", "Numbing-hot is one style; there are many local schools.", "Tê cay chỉ là một phong cách, còn nhiều trường phái địa phương."],
                ["我会说：川菜像一个大家庭，每个城市性格不同。", "I'd say it's a big family; each city has its own personality.", "Tớ sẽ nói: món Tứ Xuyên như đại gia đình, mỗi thành phố một tính cách."],
                ["我会带他们去不同城市吃，自己感受区域差异。", "I'd take them to different cities to feel the differences.", "Tớ sẽ dẫn họ đi ăn ở nhiều thành phố để tự cảm nhận."],
              ],
            ],
          ],
          [
            [
              ["你最喜欢哪个地方的口味？", "Whose flavours do you like best?", "Cậu thích khẩu vị vùng nào nhất?"],
              ["好答案，谁都不得罪！", "Good answer, nobody offended!", "Câu trả lời hay, chẳng mất lòng ai!"],
              [
                ["每个都喜欢，看心情选。", "All of them, depending on my mood.", "Thích hết, tùy tâm trạng mà chọn."],
                ["成都吧，毕竟是我的第二个家。", "Chengdu; it's my second home after all.", "Thành Đô, dù sao cũng là ngôi nhà thứ hai."],
              ],
            ],
            [
              ["采访的内容你打算怎么用？", "What will you do with the interviews?", "Nội dung phỏng vấn cậu định dùng thế nào?"],
              ["好，以后说不定能拍成片子。", "Great; maybe a film someday.", "Được, biết đâu sau này quay thành phim."],
              [
                ["整理成一张四川口味地图。", "Turn them into a Sichuan flavour map.", "Sắp xếp thành bản đồ khẩu vị Tứ Xuyên."],
                ["写一篇文章，讲川菜的多样性。", "Write an article on Sichuan food's diversity.", "Viết một bài về sự đa dạng của món Tứ Xuyên."],
              ],
            ],
            [
              ["要不要请大家吃饭感谢一下？", "Treat everyone to a meal as thanks?", "Mời mọi người ăn để cảm ơn không?"],
              ["好，去老周那儿！", "Yes, to 老周's!", "Được, đến chỗ 老周!"],
              [
                ["当然，我请客，去吃老周的面。", "Of course, my treat; 老周's noodles.", "Tất nhiên, tớ mời, đi ăn mì 老周."],
                ["好主意，每个人点一个家乡菜。", "Good idea; everyone orders a hometown dish.", "Ý hay, mỗi người gọi một món quê."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["走进一家传统小吃店", "Inside a traditional Sichuan food stall", "Bên trong một quán ăn truyền thống"],
    summary: ["A week with 老周: the family recipe, 4:30 a.m. prep, what a bowl really earns, milder palates and 阿杰's ideas, and a Saturday rush.", "Một tuần với 老周: công thức gia truyền, chuẩn bị lúc 4:30 sáng, một bát mì thật sự lời bao nhiêu, khẩu vị nhẹ hơn và ý tưởng của 阿杰, và cơn đông khách thứ Bảy."],
    events: [
      {
        id: "e1",
        title: ["认识三代经营者", "Meeting a third-generation vendor", "Gặp người kinh doanh đời thứ ba"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["sign", "pot", "menu"],
        vocab: ["家族经营", "代代相传", "祖传配方", "经营理念", "老字号", "传承"],
        note: ["Open an interview with gratitude and a broad question: 能不能请您讲讲…", "Mở đầu phỏng vấn bằng lời cảm ơn và câu hỏi mở: 能不能请您讲讲…"],
        wrong: ["您把祖传配方告诉我，我拿去开店吧。", "Tell me the family recipe and I'll open my own shop.", "Ông cho cháu công thức gia truyền, cháu mang đi mở quán nhé."],
        t: [
          [
            [
              ["你想采访我？我爷爷五十年代挑着担子卖面，我爸开了这个店，现在是我。家族经营，代代相传。你想问啥？", "You want to interview me? My grandfather sold noodles from a shoulder pole in the fifties, my father opened this shop, and now it's me. A family business, passed down. What do you want to ask?", "Cháu muốn phỏng vấn tôi à? Ông tôi những năm năm mươi gánh mì đi bán, bố tôi mở quán này, giờ đến tôi. Kinh doanh gia đình, đời đời truyền lại. Cháu muốn hỏi gì?"],
              ["好问题。我们的理念就八个字：用料实在，价格公道。", "Good question. Our philosophy is eight characters: honest ingredients, fair prices.", "Câu hỏi hay. Triết lý của nhà tôi chỉ tám chữ: nguyên liệu thật, giá cả công bằng."],
              [
                ["谢谢周叔！能不能请您讲讲家里的经营理念？", "Thank you, Uncle Zhou! Could you tell me about the family's business philosophy?", "Cảm ơn chú Chu! Chú có thể kể về triết lý kinh doanh của gia đình không ạ?"],
                ["三代人传承下来，最重要的是什么？", "Across three generations, what matters most?", "Ba đời truyền lại, điều quan trọng nhất là gì ạ?"],
                ["您爷爷那时候的担担面，跟现在一样吗？", "Were your grandfather's noodles the same as today's?", "Mì đam đam thời ông chú có giống bây giờ không ạ?"],
              ],
            ],
            [
              ["这块招牌是我爸写的，挂了四十年。你想从哪里开始了解我们这个老字号？", "My father wrote this sign; it's hung for forty years. Where do you want to start with our old shop?", "Tấm biển này bố tôi viết, treo bốn mươi năm rồi. Cháu muốn tìm hiểu quán lâu năm này từ đâu?"],
              ["从头讲就要讲到挑担子的年代喽。", "From the start means the shoulder-pole days.", "Kể từ đầu là phải kể đến thời gánh hàng rong."],
              [
                ["想从您爷爷挑担子卖面开始听。", "From your grandfather's shoulder-pole days.", "Muốn nghe từ thời ông chú gánh mì đi bán."],
                ["我想知道祖传配方是怎么传下来的。", "How the family recipe was handed down.", "Cháu muốn biết công thức gia truyền được truyền lại thế nào."],
                ["先讲讲店里最难的时候吧。", "The hardest times for the shop first.", "Kể trước những lúc khó khăn nhất của quán ạ."],
              ],
            ],
            [
              ["很多人问我配方，我都说：配方不难，难的是几十年天天一样。你怎么理解？", "People ask for the recipe; I always say the recipe's easy, doing it the same every day for decades is hard. How do you take that?", "Nhiều người hỏi công thức, tôi luôn nói: công thức không khó, khó là mấy chục năm ngày nào cũng như nhau. Cháu hiểu thế nào?"],
              ["对，传承不是一张纸，是一双手。", "Right, heritage isn't a sheet of paper; it's a pair of hands.", "Đúng, truyền thừa không phải tờ giấy, mà là đôi tay."],
              [
                ["传承靠的不只是祖传配方，更是每天的坚持。", "Heritage isn't just the recipe; it's daily persistence.", "Truyền thừa không chỉ nhờ công thức gia truyền, mà là kiên trì mỗi ngày."],
                ["老字号的价值就是稳定，让老顾客放心。", "An old shop's value is consistency that reassures regulars.", "Giá trị của quán lâu năm là ổn định, để khách quen yên tâm."],
                ["配方是死的，人是活的。", "A recipe is fixed; people are alive.", "Công thức là chết, con người là sống."],
              ],
            ],
          ],
          [
            [
              ["你以后想把这些写下来？", "You want to write this down?", "Cháu muốn ghi lại những điều này?"],
              ["写吧，但配方的数字我不说哦。", "Go ahead, but I won't give the recipe numbers.", "Ghi đi, nhưng số liệu công thức thì tôi không nói đâu."],
              [
                ["想，我会先给您看，您同意了再发。", "Yes; I'll show you first and publish only if you agree.", "Muốn ạ, cháu sẽ cho chú xem trước, chú đồng ý mới đăng."],
                ["想记录您家的故事，不写配方细节。", "Your family's story, not the recipe details.", "Muốn ghi lại câu chuyện nhà chú, không ghi chi tiết công thức."],
              ],
            ],
            [
              ["你觉得我们这种小店，未来会怎么样？", "What future for a little shop like ours?", "Cháu thấy quán nhỏ như của chú, tương lai sẽ ra sao?"],
              ["希望吧，我也在想。", "Let's hope; I'm thinking about it too.", "Hy vọng thế, chú cũng đang nghĩ."],
              [
                ["只要味道在，老顾客就会在。", "As long as the flavour stays, regulars will stay.", "Chỉ cần vị còn, khách quen sẽ còn."],
                ["可能要找到传统和变化的平衡。", "You may need to balance tradition and change.", "Có lẽ phải tìm cân bằng giữa truyền thống và thay đổi."],
              ],
            ],
            [
              ["明天早上四点半，你敢来看我备料不？", "Tomorrow at 4:30 a.m.: dare to come watch me prep?", "Sáng mai bốn rưỡi, cháu dám đến xem chú chuẩn bị không?"],
              ["好，别迟到哦！", "Good, don't be late!", "Được, đừng đến muộn nhé!"],
              [
                ["敢！我定三个闹钟。", "Yes! I'll set three alarms.", "Dám! Cháu đặt ba cái báo thức."],
                ["好，我一定准时到。", "Yes, I'll be on time.", "Vâng, cháu nhất định đến đúng giờ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["凌晨开始的准备工作", "Preparing food before sunrise", "Công việc chuẩn bị từ rạng sáng"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["pot", "chili_oil", "pepper", "stool"],
        vocab: ["备料", "清洗", "切配", "提前准备", "操作流程", "劳动强度"],
        mood: "explaining",
        note: ["Offer help with a specific task (我来…吧) rather than a vague 要帮忙吗？", "Đề nghị giúp việc cụ thể (我来…吧) thay vì hỏi chung chung."],
        wrong: ["这么早太累了，我回去睡觉了。", "It's too early and tiring; I'm going back to bed.", "Sớm quá mệt lắm, cháu về ngủ đây."],
        t: [
          [
            [
              ["四点半了，先熬骨头汤，再炸辣椒油，然后清洗、切配。备料要三个钟头，客人七点就来了。你来帮忙？", "It's 4:30. First the bone broth, then frying chili oil, then washing and cutting. Prep takes three hours, and customers come at seven. Helping?", "Bốn rưỡi rồi. Ninh nước xương trước, rồi phi dầu ớt, rồi rửa, thái. Chuẩn bị mất ba tiếng, bảy giờ khách đã đến. Cháu giúp nhé?"],
              ["好，葱要切细，跟我学。", "Good, slice the spring onion fine; watch me.", "Được, hành phải thái nhỏ, học theo chú."],
              [
                ["我来清洗青菜吧，切配我还不熟练。", "I'll wash the greens; I'm not good at cutting yet.", "Cháu rửa rau nhé, thái thì cháu chưa thạo."],
                ["我来切葱，您告诉我切多细。", "I'll slice spring onion; tell me how fine.", "Cháu thái hành, chú bảo thái nhỏ cỡ nào."],
                ["您的操作流程好清楚，我能先看一遍吗？", "Your process is so clear; can I watch once first?", "Quy trình của chú rõ ràng quá, cháu xem một lần trước được không?"],
              ],
            ],
            [
              ["天还没亮，街上只有我们和送菜的。你看这锅辣椒油，温度不对就苦了。", "It's still dark; only us and the delivery guy. Look at this chili oil: get the temperature wrong and it turns bitter.", "Trời chưa sáng, ngoài phố chỉ có mình và người giao rau. Nhìn nồi dầu ớt này, nhiệt độ sai là bị đắng."],
              ["对，靠眼睛和鼻子，几十年练出来的。", "Right, by eye and nose: decades of practice.", "Đúng, nhờ mắt và mũi, mấy chục năm luyện ra."],
              [
                ["您怎么知道温度对不对？用温度计吗？", "How do you know the temperature's right? A thermometer?", "Làm sao chú biết nhiệt độ đúng? Dùng nhiệt kế ạ?"],
                ["原来每一步都要提前准备，难怪这么早。", "Every step needs preparing ahead; no wonder it's so early.", "Hóa ra bước nào cũng phải chuẩn bị trước, chẳng trách sớm thế."],
                ["劳动强度真大，您每天都这样吗？", "Such hard work; is it like this every day?", "Cường độ lao động lớn thật, ngày nào chú cũng vậy ạ?"],
              ],
            ],
            [
              ["一天两百多碗面，全靠早上这几个钟头。你觉得最累的是哪一步？", "Over two hundred bowls a day all depend on these morning hours. Which step looks hardest?", "Một ngày hơn hai trăm bát mì, đều nhờ mấy tiếng buổi sáng này. Cháu thấy bước nào mệt nhất?"],
              ["说对了，手和腰都是这么累坏的。", "You're right: hands and backs wear out that way.", "Nói đúng, tay và lưng đều mỏi vì thế."],
              [
                ["站着切配三个小时，腰肯定受不了。", "Standing and cutting for three hours must kill your back.", "Đứng thái ba tiếng, lưng chắc chịu không nổi."],
                ["熬汤要一直看着火，一点不能放松。", "Watching the broth's flame non-stop, no letup.", "Ninh nước phải canh lửa liên tục, không lơi được."],
                ["每一步都累，最累的是天天都要这样。", "Every step's tiring; the hardest part is doing it daily.", "Bước nào cũng mệt, mệt nhất là ngày nào cũng vậy."],
              ],
            ],
          ],
          [
            [
              ["七点了，开门！你累不累？", "Seven o'clock, opening! Tired?", "Bảy giờ rồi, mở cửa! Cháu mệt không?"],
              ["哈哈，第一碗面给你。", "Ha, the first bowl is yours.", "Ha ha, bát mì đầu tiên cho cháu."],
              [
                ["有点累，但我现在更尊重每一碗面了。", "A bit, but I respect every bowl more now.", "Hơi mệt, nhưng giờ cháu trân trọng từng bát mì hơn."],
                ["不累，就是有点饿了！", "Not tired, just hungry!", "Không mệt, chỉ hơi đói!"],
              ],
            ],
            [
              ["你觉得年轻人愿意做这种工作吗？", "Would young people do this work?", "Cháu thấy người trẻ có chịu làm việc này không?"],
              ["这就是我担心的。", "That's what worries me.", "Đó là điều chú lo."],
              [
                ["很难，起得太早，收入也不稳定。", "Hard: too early, unsteady income.", "Khó, dậy quá sớm, thu nhập lại không ổn định."],
                ["有人愿意，但需要看到希望。", "Some would, if they saw a future.", "Có người chịu, nhưng cần thấy hy vọng."],
              ],
            ],
            [
              ["要不要把流程记下来？", "Want to note the process?", "Có muốn ghi lại quy trình không?"],
              ["记吧，以后说不定有用。", "Go on, it may be useful someday.", "Ghi đi, biết đâu sau này có ích."],
              [
                ["要，我画了一张流程图。", "Yes, I've drawn a flowchart.", "Có, cháu vẽ một sơ đồ quy trình rồi."],
                ["要，时间和步骤我都写下来了。", "Yes, I've written times and steps.", "Có, thời gian và các bước cháu ghi hết rồi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["一碗面到底赚多少钱", "Calculating the cost of a bowl of noodles", "Một bát mì thật sự lời bao nhiêu"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["menu", "dandan", "sign"],
        vocab: ["原材料成本", "人工成本", "租金", "营业额", "利润率", "经营压力"],
        prop: { type: "stall_unit_economics", prompt: ["Find a bowl price that keeps 老周's 利润率 at 15% or more, without pricing out the neighbours (≤ ¥16).", "Tìm giá một bát giữ biên lợi nhuận của 老周 từ 15% trở lên mà không quá đắt với hàng xóm (≤ ¥16)."], goal: { margin: 15 } },
        note: ["Put numbers in context: 看起来…，其实… shows you see past the surface.", "Đặt con số vào bối cảnh: 看起来…，其实… cho thấy bạn nhìn sâu hơn bề mặt."],
        wrong: ["一碗面十几块，老板肯定是有钱人。", "A dozen yuan a bowl; the boss must be rich.", "Một bát hơn mười tệ, ông chủ chắc giàu lắm."],
        t: [
          [
            [
              ["你算出来了？原材料、房租、两个帮工，一个月下来，压力大得很。", "You've worked it out? Ingredients, rent, two helpers: by the end of the month, the pressure is huge.", "Cháu tính ra rồi à? Nguyên liệu, tiền thuê, hai người phụ, hết tháng là áp lực lớn lắm."],
              ["你算得清楚。涨价，老街坊心疼；不涨，我心疼。", "You've got it. Raise prices and neighbours suffer; don't, and I do.", "Cháu tính rõ ràng. Tăng giá thì hàng xóm xót; không tăng thì chú xót."],
              [
                ["要是一碗卖{dish}，利润率大概是百分之{total}，看起来不少，其实经营压力很大。", "At {dish} a bowl the margin is about {total}%: looks OK, but the pressure is real.", "Nếu một bát bán {dish}, biên lợi nhuận khoảng {total}%, trông không ít nhưng thật ra áp lực lớn."],
                ["租金和人工成本占了一大半，营业额高也赚不多。", "Rent and labour eat over half; high turnover, low profit.", "Tiền thuê và nhân công chiếm hơn nửa, doanh thu cao cũng không lời bao nhiêu."],
                ["原材料成本一涨，利润率马上就下来了。", "When ingredient costs rise, the margin drops right away.", "Chi phí nguyên liệu tăng là biên lợi nhuận tụt ngay."],
              ],
            ],
            [
              ["很多人觉得开面馆很赚钱。你用数字说说，到底赚多少？", "Many think a noodle shop is a gold mine. Tell me in numbers: how much does it really make?", "Nhiều người nghĩ mở quán mì lời lắm. Cháu nói bằng con số xem, thật sự lời bao nhiêu?"],
              ["对，这就是一碗面的真相。", "Right, that's the truth of a bowl of noodles.", "Đúng, đó là sự thật của một bát mì."],
              [
                ["一碗{dish}的话，利润率只有百分之{total}左右。", "At {dish}, the margin's only about {total}%.", "Một bát {dish} thì biên lợi nhuận chỉ khoảng {total}%."],
                ["每碗分摊的租金和人工就要好几块钱。", "Rent and labour per bowl alone come to several yuan.", "Riêng tiền thuê và nhân công chia mỗi bát đã mấy tệ."],
                ["赚的是辛苦钱，不是大钱。", "It's hard-earned money, not big money.", "Lời là tiền vất vả, không phải tiền lớn."],
              ],
            ],
            [
              ["房东说明年房租要涨百分之二十。你帮我看看，面要涨价吗？", "The landlord says rent goes up 20% next year. Should I raise prices?", "Chủ nhà nói năm sau tăng tiền thuê hai mươi phần trăm. Cháu xem giúp, mì có phải tăng giá không?"],
              ["你说得有道理，我再想想。", "That makes sense; let me think.", "Cháu nói có lý, để chú nghĩ thêm."],
              [
                ["我算了，一碗{dish}，利润率还有百分之{total}，可以少涨一点。", "I calculated: at {dish} there's still {total}% margin, so raise it a little.", "Cháu tính rồi, một bát {dish} vẫn còn {total}%, có thể tăng ít thôi."],
                ["可以涨一两块，同时控制原材料成本。", "Raise one or two yuan and control ingredient costs.", "Có thể tăng một hai tệ, đồng thời kiểm soát chi phí nguyên liệu."],
                ["先跟老顾客解释清楚，他们会理解的。", "Explain to regulars first; they'll understand.", "Giải thích rõ với khách quen trước, họ sẽ hiểu."],
              ],
            ],
          ],
          [
            [
              ["那你说，除了涨价还有啥办法？", "So besides raising prices, what else?", "Vậy ngoài tăng giá còn cách nào?"],
              ["阿杰也这么说，看来年轻人想得一样。", "阿杰 says the same; young people think alike.", "阿杰 cũng nói vậy, người trẻ nghĩ giống nhau."],
              [
                ["可以增加外卖，提高营业额。", "Add delivery to raise turnover.", "Có thể thêm giao hàng để tăng doanh thu."],
                ["推出套餐，让每个客人多点一样。", "Offer set meals so each customer orders one more item.", "Ra combo để mỗi khách gọi thêm một món."],
              ],
            ],
            [
              ["你算完以后，对小店的看法变了没？", "After the maths, has your view of small shops changed?", "Tính xong, cái nhìn của cháu về quán nhỏ có đổi không?"],
              ["懂了就好，吃面别浪费。", "Good. Don't waste noodles!", "Hiểu là tốt, ăn mì đừng lãng phí."],
              [
                ["变了，每一碗面都不容易。", "Yes, every bowl is hard-won.", "Đổi rồi, mỗi bát mì đều không dễ."],
                ["变了，我以后不会说小店贵了。", "Yes; I'll never call small shops expensive again.", "Đổi rồi, sau này cháu không chê quán nhỏ đắt nữa."],
              ],
            ],
            [
              ["这些数字你可以写，但别写我家的具体收入哦。", "You can write these numbers, but not my exact income.", "Mấy con số này cháu viết được, nhưng đừng viết thu nhập cụ thể nhà chú nhé."],
              ["好，你做事有分寸。", "Good, you know where the line is.", "Được, cháu làm việc có chừng mực."],
              [
                ["明白，我只写比例，不写具体数字。", "Understood; ratios only, no exact figures.", "Hiểu ạ, cháu chỉ viết tỉ lệ, không viết số cụ thể."],
                ["放心，写之前我会给您看。", "Don't worry, I'll show you first.", "Chú yên tâm, viết xong cháu cho chú xem trước."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["如何保持传统味道", "The challenge of keeping traditional flavours", "Làm sao giữ vị truyền thống"],
        bg: "sc_noodle_shop",
        npc: JIE,
        hot: ["chili_oil", "dandan", "menu"],
        vocab: ["传统配方", "市场需求", "口味调整", "品质稳定", "创新", "消费习惯"],
        note: ["Mediate with 既…又… (既保留…又照顾…) to offer a middle path.", "Hòa giải bằng 既…又… để đưa ra con đường ở giữa."],
        wrong: ["传统都是老古董，全部改成奶茶店吧。", "Tradition is all antiques; turn it into a bubble-tea shop.", "Truyền thống toàn đồ cổ, đổi hết thành quán trà sữa đi."],
        t: [
          [
            [
              ["我跟我叔吵了一下午！年轻人吃不了那么辣，我想出个“少辣版”，他说是砸招牌。你站哪边？", "I argued with my uncle all afternoon! Young people can't handle that much spice; I want a 'less-spicy' version, he says it'll ruin the name. Whose side are you on?", "Anh cãi với chú cả buổi chiều! Người trẻ không ăn cay nổi thế, anh muốn ra 'bản ít cay', chú bảo là làm hỏng biển hiệu. Em đứng về phía ai?"],
              ["嗯……这个说法我叔可能听得进去。", "Hmm… my uncle might actually listen to that.", "Ừm… cách nói này chú anh có thể nghe lọt."],
              [
                ["我觉得可以既保留传统配方，又让客人自己选辣度。", "Keep the traditional recipe while letting customers choose the heat.", "Em thấy có thể vừa giữ công thức truyền thống, vừa để khách tự chọn độ cay."],
                ["口味调整可以，但品质要稳定，招牌菜不能变。", "Adjusting is fine, but quality must stay steady and the signature can't change.", "Điều chỉnh vị được, nhưng chất lượng phải ổn định, món đặc trưng không được đổi."],
                ["市场需求在变，但老顾客的消费习惯也要尊重。", "Demand is changing, but regulars' habits deserve respect.", "Nhu cầu thị trường đang thay đổi, nhưng thói quen của khách quen cũng phải tôn trọng."],
              ],
            ],
            [
              ["我叔说创新就是背叛传统。你觉得呢？", "My uncle says innovation betrays tradition. You?", "Chú anh nói đổi mới là phản bội truyền thống. Em thấy sao?"],
              ["对哦，我爷爷当年也是创新的人！", "True: my grandfather was an innovator too!", "Đúng nhỉ, ông anh năm xưa cũng là người đổi mới!"],
              [
                ["传统也是以前的人创新出来的。", "Tradition was once someone's innovation.", "Truyền thống cũng do người xưa đổi mới mà ra."],
                ["不一定，关键是改什么、不改什么。", "Not necessarily; it's about what changes and what doesn't.", "Không hẳn, mấu chốt là đổi gì, giữ gì."],
                ["创新可以，但要先懂传统。", "Innovate, but understand tradition first.", "Đổi mới được, nhưng phải hiểu truyền thống trước."],
              ],
            ],
            [
              ["辣椒和花椒越来越贵了，我想换便宜一点的。我叔死活不同意。你说呢？", "Chili and pepper keep getting pricier; I want cheaper ones. My uncle won't hear of it. What do you say?", "Ớt với hoa tiêu ngày càng đắt, anh muốn đổi loại rẻ hơn. Chú anh nhất quyết không chịu. Em nói sao?"],
              ["唉，你们两个都说得对。", "Sigh, you're both right.", "Haiz, hai người đều nói đúng."],
              [
                ["原料是味道的根本，省这个钱可能得不偿失。", "Ingredients are the root of flavour; saving there may cost more.", "Nguyên liệu là gốc của hương vị, tiết kiệm chỗ này có khi được không bù mất."],
                ["可以在别的地方省钱，花椒最好别换。", "Save elsewhere; better not switch the pepper.", "Có thể tiết kiệm chỗ khác, hoa tiêu tốt nhất đừng đổi."],
                ["先小量试试，让老顾客尝了再决定。", "Test small and let regulars taste before deciding.", "Thử lượng nhỏ trước, cho khách quen nếm rồi quyết."],
              ],
            ],
          ],
          [
            [
              ["你能帮我跟我叔说说吗？", "Could you talk to my uncle for me?", "Em giúp anh nói với chú được không?"],
              ["好，你说话他爱听。", "Great, he listens to you.", "Được, em nói chú hay nghe."],
              [
                ["可以，但我会先听听他的担心。", "Sure, but I'll hear his worries first.", "Được, nhưng em sẽ nghe nỗi lo của chú trước."],
                ["我们三个坐下来，一起尝一尝再说。", "Let's all three sit down and taste first.", "Ba người mình ngồi lại, cùng nếm rồi hãy nói."],
              ],
            ],
            [
              ["你觉得年轻人真正想要什么？", "What do young people really want?", "Em nghĩ người trẻ thật sự muốn gì?"],
              ["有道理，我记下来。", "Good point; I'll note it.", "Có lý, anh ghi lại."],
              [
                ["想要好吃，也想要选择。", "Good food, and choices.", "Muốn ngon, cũng muốn được lựa chọn."],
                ["想要故事，老店的故事很吸引人。", "Stories; old shops' stories draw people in.", "Muốn câu chuyện, chuyện quán lâu năm rất hấp dẫn."],
              ],
            ],
            [
              ["要是改了，老顾客跑了咋办？", "If we change and regulars leave?", "Nếu đổi mà khách quen bỏ đi thì sao?"],
              ["你想得比我周到。", "You've thought it through better than me.", "Em nghĩ chu đáo hơn anh."],
              [
                ["所以招牌担担面不改，只加新的选择。", "So keep the signature noodles; just add options.", "Nên mì đam đam đặc trưng giữ nguyên, chỉ thêm lựa chọn mới."],
                ["先问问老顾客的意见。", "Ask the regulars first.", "Hỏi ý kiến khách quen trước."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["周末生意特别忙", "A busy weekend service", "Cuối tuần quán đông khách"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["pot", "stool", "menu", "dandan"],
        vocab: ["排队等候", "订单", "出餐速度", "服务态度", "顾客反馈", "经营效率"],
        rush: true,
        mood: "surprised",
        note: ["Calm a customer with acknowledgement + time + small gesture: 让您久等了，再五分钟，送您一碗冰粉.", "Xoa dịu khách bằng: ghi nhận + thời gian + cử chỉ nhỏ."],
        wrong: ["嫌慢你就去别家吧！", "If it's too slow, go somewhere else!", "Chê chậm thì đi quán khác đi!"],
        t: [
          [
            [
              ["哎呀，十五桌在催单，说等了二十分钟！你帮我去说一下，我这边出餐跟不上了！", "Oh no, table fifteen's chasing their order, says they've waited twenty minutes! Go talk to them; I can't keep up!", "Ối, bàn mười lăm đang giục, nói đợi hai mươi phút rồi! Cháu ra nói giúp, chú ra món không kịp!"],
              ["好，你处理得好！客人笑了。", "Good, nicely handled! The customer's smiling.", "Được, cháu xử lý tốt! Khách cười rồi."],
              [
                ["不好意思，让您久等了！面马上好，再五分钟，先送您一碗冰粉。", "Sorry to keep you waiting! The noodles are nearly done, five more minutes; here's a bingfen on us.", "Xin lỗi đã để anh chị đợi lâu! Mì sắp xong, năm phút nữa, xin tặng trước một bát băng phấn."],
                ["真抱歉，今天订单特别多，我去帮您催一下。", "So sorry, lots of orders today; I'll chase it for you.", "Thật xin lỗi, hôm nay nhiều đơn quá, em đi giục giúp anh chị."],
                ["您是十五桌吧？您的面是下一锅，马上就到。", "Table fifteen? Yours is in the next batch, almost there.", "Bàn mười lăm phải không ạ? Mì của anh chị là nồi tiếp theo, đến ngay."],
              ],
            ],
            [
              ["门口排队等候的有三十个人了！出餐速度要快，你帮我想想办法？", "Thirty people queuing at the door! We need speed; can you help think of something?", "Trước cửa xếp hàng ba mươi người rồi! Ra món phải nhanh, cháu nghĩ cách giúp?"],
              ["好主意，经营效率马上就上来了。", "Good idea; efficiency's up right away.", "Ý hay, hiệu quả kinh doanh lên ngay."],
              [
                ["先让排队的客人扫码点单，到座位就能出餐。", "Let the queue order by scanning; food comes when they sit.", "Cho khách xếp hàng quét mã gọi món trước, ngồi xuống là có món."],
                ["我来负责收碗擦桌子，您专心煮面。", "I'll clear and wipe tables; you focus on noodles.", "Cháu lo dọn bát lau bàn, chú tập trung nấu mì."],
                ["把担担面和钟水饺分开做，一锅一锅出。", "Separate noodles and dumplings, batch by batch.", "Làm riêng mì và sủi cảo, ra từng nồi một."],
              ],
            ],
            [
              ["有客人说服务态度不好，在门口生气。我走不开，你去？", "A customer says the service is rude and is angry at the door. I can't leave; can you go?", "Có khách nói thái độ phục vụ không tốt, đang giận ngoài cửa. Chú không đi được, cháu ra nhé?"],
              ["谢谢你，顾客反馈也是帮我们进步。", "Thank you; feedback helps us improve.", "Cảm ơn cháu, phản hồi của khách cũng giúp quán tiến bộ."],
              [
                ["我先听他说完，再道歉，把他的意见记下来。", "I'll hear him out, apologise, and note the feedback.", "Cháu nghe anh ấy nói hết, rồi xin lỗi, ghi lại ý kiến."],
                ["好，我去跟他解释今天人多，再请他先坐。", "OK, I'll explain we're busy and seat him first.", "Được, cháu ra giải thích hôm nay đông, rồi mời ngồi trước."],
                ["我去，您别担心，先忙您的。", "I'll go; don't worry, keep cooking.", "Cháu ra, chú đừng lo, cứ làm việc của chú."],
              ],
            ],
          ],
          [
            [
              ["终于忙完了！今天卖了三百碗。你累坏了吧？", "Finally done! Three hundred bowls today. Exhausted?", "Cuối cùng cũng xong! Hôm nay bán ba trăm bát. Cháu mệt lả rồi nhỉ?"],
              ["哈哈，以后周末都请你！", "Ha, I'll hire you every weekend!", "Ha ha, sau này cuối tuần nào cũng mời cháu!"],
              [
                ["累，但很有成就感！", "Tired, but so satisfying!", "Mệt, nhưng rất có cảm giác thành tựu!"],
                ["腿都站麻了，比花椒还麻。", "My legs are number than Sichuan pepper.", "Chân đứng tê hết, còn tê hơn hoa tiêu."],
              ],
            ],
            [
              ["今天的经验，你觉得最重要的是什么？", "What's the key lesson from today?", "Kinh nghiệm hôm nay, cháu thấy điều quan trọng nhất là gì?"],
              ["对，人比面还重要。", "Right, people matter more than noodles.", "Đúng, con người còn quan trọng hơn mì."],
              [
                ["忙的时候，态度比速度更重要。", "When busy, attitude matters more than speed.", "Lúc đông, thái độ quan trọng hơn tốc độ."],
                ["分工清楚，大家就不会乱。", "Clear roles prevent chaos.", "Phân công rõ thì mọi người không loạn."],
              ],
            ],
            [
              ["明天还来吗？", "Coming tomorrow?", "Mai còn đến không?"],
              ["来就给你吃最好的！", "Come and you'll get the best bowl!", "Đến thì chú cho ăn bát ngon nhất!"],
              [
                ["来，但我要先睡一觉。", "Yes, after a good sleep.", "Đến ạ, nhưng cháu phải ngủ một giấc đã."],
                ["来，不过只当客人！", "Yes, but just as a customer!", "Đến, nhưng chỉ làm khách thôi!"],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["美食博主与网络流量", "The rise of food influencers and online reviews", "Blogger ẩm thực và lưu lượng mạng"],
    summary: ["A short video filmed with permission, a sudden viral wave, an audit of 大众点评 and 小红书 reviews, and a debate on what 网红经济 does to a neighbourhood.", "Video ngắn quay có xin phép, làn sóng viral bất ngờ, kiểm tra đánh giá trên 大众点评 và 小红书, và tranh luận kinh tế người nổi tiếng mạng làm gì với khu phố."],
    events: [
      {
        id: "e1",
        title: ["拍摄第一条美食视频", "Making my first food video", "Quay video ẩm thực đầu tiên"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["sign", "pot", "lantern"],
        vocab: ["美食博主", "短视频", "拍摄", "镜头", "宣传", "授权"],
        note: ["Ask permission explicitly and offer control: 拍完先给您看，您不同意就不发.", "Xin phép rõ ràng và trao quyền: quay xong cho xem trước, không đồng ý thì không đăng."],
        wrong: ["我已经偷偷拍好了，现在发出去吧。", "I already filmed secretly; let's post it now.", "Cháu đã quay lén xong rồi, giờ đăng luôn nhé."],
        t: [
          [
            [
              ["你要拍我？我又不是明星。拍了发到网上，会不会有麻烦？", "Film me? I'm no celebrity. If it goes online, will there be trouble?", "Cháu muốn quay chú à? Chú đâu phải ngôi sao. Quay rồi đăng lên mạng, có rắc rối không?"],
              ["好嘛，你这么讲道理，我就放心了。", "All right; you're so considerate, I feel reassured.", "Thôi được, cháu biết điều thế, chú yên tâm."],
              [
                ["周叔，拍之前想先问您授权。拍完先给您看，您不同意就不发。", "Uncle Zhou, I want your permission first. I'll show you the edit; if you don't agree, I won't post.", "Chú Chu, trước khi quay cháu muốn xin phép chú. Quay xong cho chú xem trước, chú không đồng ý thì không đăng."],
                ["我只拍做面的手和锅，不拍您的脸也可以。", "I can film just your hands and the pot, not your face.", "Cháu chỉ quay tay làm mì và nồi, không quay mặt chú cũng được."],
                ["这不是宣传广告，只是记录您的手艺。", "It's not an ad, just a record of your craft.", "Đây không phải quảng cáo, chỉ ghi lại tay nghề của chú."],
              ],
            ],
            [
              ["现在美食博主到处都是，有的拍完就乱写。你拍我们想说啥？", "Food bloggers are everywhere; some write nonsense after filming. What do you want to say with us?", "Bây giờ blogger ẩm thực khắp nơi, có người quay xong viết lung tung. Cháu quay quán chú muốn nói gì?"],
              ["这个我喜欢，你拍吧。", "I like that; go ahead and film.", "Cái này chú thích, quay đi."],
              [
                ["想拍一碗面后面的人和时间，不夸张，不乱写。", "The people and time behind a bowl; no exaggeration, no nonsense.", "Muốn quay con người và thời gian sau một bát mì, không phóng đại, không viết bừa."],
                ["想让更多人知道三代人的手艺。", "Let more people know three generations' craft.", "Muốn nhiều người biết tay nghề ba đời."],
                ["只拍真实的样子，镜头不摆拍。", "Just real life, no staged shots.", "Chỉ quay đúng thực tế, không dàn dựng."],
              ],
            ],
            [
              ["阿杰天天说要拍短视频，我一直不肯。你又来了！为啥一定要拍？", "阿杰 keeps saying make short videos and I always refuse. Now you too! Why must you film?", "阿杰 ngày nào cũng đòi quay video ngắn, chú không chịu. Giờ cháu lại đến! Sao nhất định phải quay?"],
              ["你说的这个，我考虑一下……好，拍吧。", "What you say… let me think… OK, film it.", "Cháu nói vậy, để chú nghĩ… được, quay đi."],
              [
                ["因为手艺会消失，影像可以留下来。您同意我才拍。", "Crafts can disappear; footage stays. Only with your consent.", "Vì tay nghề có thể mất, hình ảnh thì ở lại. Chú đồng ý cháu mới quay."],
                ["不是为了流量，是想给您家留个记录。", "Not for traffic; a record for your family.", "Không vì lượt xem, mà muốn lưu lại cho nhà chú."],
                ["您不想拍的部分，我一个镜头都不拍。", "Anything you don't want, I won't shoot a frame of.", "Phần nào chú không muốn, cháu không quay cảnh nào."],
              ],
            ],
          ],
          [
            [
              ["拍完了，我看看……嗯，这个镜头我脸好红！", "Done, let me see… hmm, my face is so red in this shot!", "Quay xong rồi, để chú xem… ừm, cảnh này mặt chú đỏ quá!"],
              ["好，那就发吧。", "OK, post it then.", "Được, vậy đăng đi."],
              [
                ["我把这个镜头删掉，换一个您揉面的。", "I'll cut that and use one of you kneading.", "Cháu cắt cảnh này, thay bằng cảnh chú nhồi bột."],
                ["那是灶台的火光，很好看。要不要留？您决定。", "It's the stove's glow, rather lovely. Keep it? Your call.", "Đó là ánh lửa bếp, đẹp lắm. Giữ không? Chú quyết."],
              ],
            ],
            [
              ["要不要写店的地址？", "Include the address?", "Có ghi địa chỉ quán không?"],
              ["写吧，但我怕人太多。", "Go ahead, though I'm afraid of crowds.", "Ghi đi, nhưng chú sợ đông quá."],
              [
                ["您决定，不写也可以。", "Your call; we can leave it out.", "Chú quyết, không ghi cũng được."],
                ["只写街道，不写门牌号。", "Just the street, not the number.", "Chỉ ghi tên phố, không ghi số nhà."],
              ],
            ],
            [
              ["你给视频起个啥名字？", "What'll you call the video?", "Cháu đặt tên video là gì?"],
              ["好听，就这个。", "Nice, that one.", "Hay đấy, lấy cái đó."],
              [
                ["《凌晨四点半的一碗面》。", "'A bowl of noodles at 4:30 a.m.'", "'Bát mì lúc bốn rưỡi sáng'."],
                ["《三代人，一碗面》。", "'Three generations, one bowl'.", "'Ba thế hệ, một bát mì'."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["视频突然火了", "The video suddenly goes viral", "Video bỗng nổi tiếng"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["sign", "stool", "pot"],
        vocab: ["流量", "点赞", "评论", "转发", "走红", "客流量"],
        rush: true,
        mood: "surprised",
        note: ["Validate before advising: 我理解您的担心，我们可以…", "Thấu hiểu trước khi khuyên: 我理解您的担心，我们可以…"],
        wrong: ["太好了，赶紧把价格翻一倍！", "Great, double the prices right away!", "Tuyệt, tăng giá gấp đôi ngay!"],
        t: [
          [
            [
              ["小林！你的视频三天五十万点赞，门口排到街角了！我一个人哪做得过来？面都煮坨了！", "Xiao Lin! Your video got 500,000 likes in three days; the queue's round the corner! How can I cope alone? The noodles are going mushy!", "Tiểu Lâm! Video của cháu ba ngày năm trăm nghìn lượt thích, xếp hàng đến góc phố! Một mình chú sao làm xuể? Mì nấu nát cả rồi!"],
              ["唉，好，我们试试。", "Sigh, OK, let's try.", "Haiz, được, thử xem."],
              [
                ["我理解您的担心，我们可以每天限量，质量第一。", "I understand your worry. We can cap daily bowls: quality first.", "Cháu hiểu nỗi lo của chú, mình có thể giới hạn số bát mỗi ngày, chất lượng trên hết."],
                ["对不起给您添麻烦了，我发个评论请大家错峰来。", "Sorry for the trouble; I'll post asking people to come off-peak.", "Xin lỗi đã gây phiền cho chú, cháu đăng bình luận nhờ mọi người đến lệch giờ."],
                ["客流量太大了，先请阿杰来帮几天忙吧。", "Too much traffic; let's get 阿杰 to help for a few days.", "Lượng khách đông quá, nhờ 阿杰 đến giúp vài hôm đi ạ."],
              ],
            ],
            [
              ["好多人转发，评论说我是“成都最强面馆”。我是做面的，不是网红！你说咋办？", "So many shares; comments call me 'Chengdu's strongest noodle shop'. I make noodles, I'm not an influencer! What now?", "Bao nhiêu người chia sẻ, bình luận gọi chú là 'quán mì mạnh nhất Thành Đô'. Chú nấu mì chứ đâu phải người nổi tiếng mạng! Làm sao đây?"],
              ["对，我还是我。", "Right, I'm still me.", "Đúng, chú vẫn là chú."],
              [
                ["您不用变，还是按老规矩做面就好。", "You don't have to change; just make noodles the old way.", "Chú không cần thay đổi, cứ làm mì theo nếp cũ."],
                ["我在视频下面说明一下，不要夸张。", "I'll add a note under the video: no exaggeration.", "Cháu ghi chú dưới video, đừng phóng đại."],
                ["流量会过去的，口碑才会留下。", "Traffic passes; reputation stays.", "Lượt xem rồi sẽ qua, tiếng thơm mới ở lại."],
              ],
            ],
            [
              ["老街坊说排不上队，都不来了。走红了，老顾客却没了。你说这是好事还是坏事？", "Neighbours say they can't get in, so they've stopped coming. We go viral and lose the regulars. Good or bad?", "Hàng xóm nói xếp hàng không tới lượt nên không đến nữa. Nổi tiếng rồi mà khách quen lại mất. Cháu nói tốt hay xấu?"],
              ["你想得周到，老街坊会感动的。", "Thoughtful; the neighbours will be touched.", "Cháu chu đáo, hàng xóm sẽ cảm động."],
              [
                ["有好有坏。可以给老顾客留个时间段，比如早上七点到八点。", "Both. Reserve a slot for regulars, say seven to eight a.m.", "Có tốt có xấu. Có thể dành khung giờ cho khách quen, ví dụ bảy đến tám giờ sáng."],
                ["生意好是好事，但老顾客是店的根。", "Business is good, but regulars are the roots.", "Đông khách là tốt, nhưng khách quen là gốc rễ của quán."],
                ["我去跟街坊们道个歉，请他们别走。", "I'll apologise to the neighbours and ask them to stay.", "Cháu đi xin lỗi hàng xóm, mời họ đừng bỏ đi."],
              ],
            ],
          ],
          [
            [
              ["阿杰说要趁热度开分店。你觉得呢？", "阿杰 says open a branch while it's hot. Thoughts?", "阿杰 bảo tranh thủ đang hot mở chi nhánh. Cháu nghĩ sao?"],
              ["我也是这么想的。", "That's what I think too.", "Chú cũng nghĩ vậy."],
              [
                ["太快了，热度过了怎么办？", "Too fast; what about when the buzz fades?", "Nhanh quá, hết hot rồi thì sao?"],
                ["先把这家做稳，再考虑。", "Stabilise this one first.", "Làm ổn quán này trước rồi tính."],
              ],
            ],
            [
              ["要不要把视频删了？", "Should we delete the video?", "Có nên xóa video không?"],
              ["好，那就不删。", "OK, we won't delete it.", "Được, vậy không xóa."],
              [
                ["如果您不舒服，我马上删。", "If it bothers you, I'll delete it now.", "Nếu chú không thoải mái, cháu xóa ngay."],
                ["可以先关评论，让热度慢下来。", "We could close comments to cool things down.", "Có thể tắt bình luận để hạ nhiệt."],
              ],
            ],
            [
              ["你后悔拍了没？", "Regret filming?", "Cháu có hối hận vì đã quay không?"],
              ["别自责，我们一起想办法。", "Don't blame yourself; we'll figure it out together.", "Đừng tự trách, mình cùng nghĩ cách."],
              [
                ["有一点，我没想到会影响您的生活。", "A little; I didn't expect it to affect your life.", "Có chút ạ, cháu không ngờ ảnh hưởng đến cuộc sống của chú."],
                ["不后悔，但我学到了媒体的责任。", "No, but I've learned media responsibility.", "Không, nhưng cháu học được trách nhiệm của truyền thông."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["网络评价可信吗", "Positive reviews and negative experiences", "Đánh giá trên mạng có đáng tin không"],
        bg: "sc_teahouse",
        npc: JIE,
        hot: ["gaiwan", "chair", "birdcage"],
        vocab: ["口碑", "评分", "真实性", "评价体系", "消费体验", "信息偏差"],
        prop: { type: "dianping_review_auditor", prompt: ["Sort six reviews of 老周's shop: real 口碑, 网红 hype, or unfair expectations.", "Phân loại sáu đánh giá về quán 老周: tiếng thơm thật, thổi phồng kiểu người nổi tiếng mạng, hay kỳ vọng không công bằng."] },
        note: ["Separate fact from feeling: 这条说的是事实，那条是个人感受.", "Tách sự thật và cảm xúc: 这条说的是事实，那条是个人感受."],
        wrong: ["五星的都是真的，一星的都是假的。", "Five-star reviews are all true, one-star all fake.", "Năm sao đều thật, một sao đều giả."],
        t: [
          [
            [
              ["大众点评评分从4.8掉到4.3了！小红书上有人夸上天，有人骂得很凶。你看完了，哪些评价可信？", "Our Dianping score dropped from 4.8 to 4.3! On Xiaohongshu some praise us to the skies, others are savage. You've read them: which can we trust?", "Điểm trên Dianping tụt từ 4.8 xuống 4.3! Trên Xiaohongshu có người khen lên trời, có người chửi dữ. Em đọc xong rồi, đánh giá nào đáng tin?"],
              ["厉害，我得改改出餐速度了。", "Sharp; I need to fix our speed.", "Giỏi đấy, anh phải cải thiện tốc độ ra món."],
              [
                ["具体、长期、有好有坏的才可信，比如说出餐慢那条，是真实问题。", "Specific, long-term, balanced reviews are trustworthy; the one about slow service is a real issue.", "Cụ thể, lâu dài, có khen có chê mới đáng tin, như cái nói ra món chậm là vấn đề thật."],
                ["博主收了免费的菜，那条评价的真实性要打问号。", "The blogger got free food; that review's honesty is questionable.", "Blogger được tặng món, độ chân thực của đánh giá đó phải đặt dấu hỏi."],
                ["评分掉了，但有信息偏差，很多差评是期待不合理。", "The score fell, but there's bias: many bad reviews had unrealistic expectations.", "Điểm giảm, nhưng có sai lệch thông tin, nhiều đánh giá xấu là do kỳ vọng không hợp lý."],
              ],
            ],
            [
              ["有人说“不能刷外卡，差评”。这种我该生气吗？", "Someone wrote 'can't use foreign cards, one star'. Should I be angry?", "Có người viết 'không quẹt thẻ nước ngoài, chê'. Kiểu này anh có nên giận không?"],
              ["好，这个改起来简单。", "Good, that's an easy fix.", "Được, cái này sửa dễ."],
              [
                ["不用生气，但可以在门口写清楚支付方式。", "No need, but post the payment methods clearly at the door.", "Không cần giận, nhưng có thể ghi rõ cách thanh toán ở cửa."],
                ["这是消费体验的问题，不是味道的问题。", "That's about experience, not flavour.", "Đó là vấn đề trải nghiệm, không phải hương vị."],
                ["一部分合理，外国游客确实不方便。", "Partly fair; it's inconvenient for foreign tourists.", "Hợp lý một phần, khách nước ngoài thật sự bất tiện."],
              ],
            ],
            [
              ["我们要不要请人刷好评？好多店都这么干。", "Should we pay for fake good reviews? Lots of shops do.", "Mình có nên thuê người viết đánh giá tốt không? Nhiều quán làm vậy."],
              ["你说得对，我叔也会这么说。", "You're right; my uncle would say the same.", "Em nói đúng, chú anh cũng sẽ nói vậy."],
              [
                ["千万别，评价体系一乱，口碑就毁了。", "Absolutely not; mess with the system and your reputation's ruined.", "Tuyệt đối đừng, làm loạn hệ thống đánh giá là tiếng thơm hỏng hết."],
                ["不如认真回复差评，把问题改好。", "Better to answer bad reviews seriously and fix things.", "Chi bằng trả lời đánh giá xấu nghiêm túc và sửa vấn đề."],
                ["刷好评不诚实，老顾客会看出来。", "Fake praise is dishonest; regulars will notice.", "Viết khen giả là không trung thực, khách quen sẽ nhận ra."],
              ],
            ],
          ],
          [
            [
              ["差评要不要回复？怎么回？", "Reply to bad reviews? How?", "Có trả lời đánh giá xấu không? Trả lời thế nào?"],
              ["好，我用这个模板。", "Good, I'll use that template.", "Được, anh dùng mẫu này."],
              [
                ["要回，先感谢，再说明改进，不要争论。", "Yes: thank them, explain the fix, don't argue.", "Có, cảm ơn trước, rồi nói cách cải thiện, đừng tranh cãi."],
                ["回复要具体，比如“周末加了一个帮工”。", "Be specific, like 'added a helper on weekends'.", "Trả lời cụ thể, ví dụ 'cuối tuần đã thêm người phụ'."],
              ],
            ],
            [
              ["你以后看评价，会怎么看？", "How will you read reviews from now on?", "Sau này em xem đánh giá sẽ xem thế nào?"],
              ["学到了，我也这么看。", "Learned something; I'll do the same.", "Học được rồi, anh cũng xem vậy."],
              [
                ["先看中评，最真实。", "Middle reviews first; they're the most honest.", "Xem đánh giá trung bình trước, thật nhất."],
                ["看内容，不只看评分。", "The content, not just the score.", "Xem nội dung, không chỉ xem điểm."],
              ],
            ],
            [
              ["我叔说评分不重要，味道重要。你同意吗？", "My uncle says the score doesn't matter, flavour does. Agree?", "Chú anh nói điểm không quan trọng, vị mới quan trọng. Em đồng ý không?"],
              ["对，两个都要。", "Right, both.", "Đúng, cả hai đều cần."],
              [
                ["味道最重要，但评分会影响新客人。", "Flavour matters most, but scores affect new customers.", "Vị quan trọng nhất, nhưng điểm ảnh hưởng đến khách mới."],
                ["一半同意，评价也是顾客的声音。", "Half agree; reviews are customers' voices too.", "Đồng ý một nửa, đánh giá cũng là tiếng nói của khách."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["网红店对街区的影响", "When popularity changes a neighbourhood", "Quán nổi tiếng mạng ảnh hưởng đến khu phố"],
        bg: "sc_night_market",
        npc: JIE,
        hot: ["banner", "lanterns", "fridge"],
        vocab: ["网红经济", "商业活力", "社区环境", "交通压力", "居民生活", "双重影响"],
        rush: true,
        note: ["Weigh both sides with 一方面…另一方面…, then give your view.", "Cân nhắc hai mặt bằng 一方面…另一方面…, rồi nêu quan điểm."],
        wrong: ["居民的意见不重要，赚钱最重要。", "Residents' opinions don't matter; money does.", "Ý kiến cư dân không quan trọng, kiếm tiền mới quan trọng."],
        t: [
          [
            [
              ["网红经济多好！整条街都火了，商业活力起来了。小王却说居民晚上睡不着觉。你怎么看？", "Influencer economy is great! The whole street's buzzing with business. But Xiao Wang says residents can't sleep at night. Your view?", "Kinh tế người nổi tiếng mạng tốt biết mấy! Cả con phố nổi lên, sức sống thương mại tăng. Nhưng 小王 nói cư dân tối không ngủ được. Em thấy sao?"],
              ["好吧，我承认我只看到了一面。", "OK, I admit I only saw one side.", "Thôi được, anh thừa nhận chỉ thấy một mặt."],
              [
                ["一方面带来了商业活力，另一方面也给居民生活带来了压力，是双重影响。", "On one hand business vitality, on the other pressure on residents: a double-edged effect.", "Một mặt mang lại sức sống thương mại, mặt khác gây áp lực cho cư dân, là ảnh hưởng hai mặt."],
                ["交通压力和噪音都是真问题，要跟社区一起想办法。", "Traffic and noise are real problems; solve them with the community.", "Áp lực giao thông và tiếng ồn đều là vấn đề thật, phải cùng cộng đồng nghĩ cách."],
                ["生意好不能以社区环境变差为代价。", "Good business can't cost the neighbourhood its environment.", "Làm ăn tốt không thể đánh đổi bằng môi trường cộng đồng xấu đi."],
              ],
            ],
            [
              ["房东看街火了，都想涨租金。老店会不会被赶走？", "Seeing the street boom, landlords want to raise rent. Will old shops be pushed out?", "Chủ nhà thấy phố nổi lên đều muốn tăng giá thuê. Quán cũ có bị đẩy đi không?"],
              ["这个……确实值得担心。", "That… is worrying.", "Chuyện này… thật đáng lo."],
              [
                ["有可能，最后留下的都是连锁店。", "Possibly; in the end only chains remain.", "Có thể, cuối cùng chỉ còn chuỗi cửa hàng."],
                ["网红热度一过，街区可能只剩高租金。", "When the buzz fades, the street may be left with high rents.", "Hết hot, khu phố có thể chỉ còn lại giá thuê cao."],
                ["所以需要政策保护老店。", "So old shops need protective policy.", "Nên cần chính sách bảo vệ quán cũ."],
              ],
            ],
            [
              ["游客来拍照，在居民楼下大声喊。我拍视频，是不是也有责任？", "Tourists come for photos and shout under people's windows. Since I make videos, am I responsible too?", "Khách đến chụp ảnh, la lớn dưới nhà dân. Anh quay video, có phải cũng có trách nhiệm không?"],
              ["你说得对，我下一条视频就这么说。", "You're right; I'll say that in my next video.", "Em nói đúng, video sau anh sẽ nói vậy."],
              [
                ["有一点，博主可以提醒粉丝尊重居民生活。", "A little; bloggers can remind fans to respect residents.", "Có một phần, blogger có thể nhắc người hâm mộ tôn trọng cư dân."],
                ["流量是一种力量，用得好也能帮社区。", "Traffic is power; used well, it can help the community.", "Lượt xem là một sức mạnh, dùng tốt cũng giúp được cộng đồng."],
                ["不是你的错，但你可以带个好头。", "Not your fault, but you can set an example.", "Không phải lỗi anh, nhưng anh có thể làm gương."],
              ],
            ],
          ],
          [
            [
              ["那你觉得理想的网红街是什么样？", "What would an ideal viral street look like?", "Vậy em nghĩ phố nổi tiếng lý tưởng trông thế nào?"],
              ["听起来不错，可以试试。", "Sounds good; worth a try.", "Nghe hay đấy, có thể thử."],
              [
                ["游客和居民都舒服，老店也能留下来。", "Comfortable for tourists and residents, and old shops survive.", "Khách và cư dân đều thoải mái, quán cũ cũng ở lại được."],
                ["晚上十点以后安静，周末限流。", "Quiet after ten, crowd caps at weekends.", "Sau mười giờ tối yên tĩnh, cuối tuần giới hạn lượng người."],
              ],
            ],
            [
              ["你会把这个写进你的研究吗？", "Will this go into your research?", "Em sẽ đưa chuyện này vào nghiên cứu chứ?"],
              ["好，到时候采访我！", "Great, interview me then!", "Được, lúc đó phỏng vấn anh nhé!"],
              [
                ["会，这是城市变化的好例子。", "Yes, a great example of urban change.", "Có, đây là ví dụ hay về thay đổi đô thị."],
                ["会，我想听听更多居民的声音。", "Yes; I want to hear more residents.", "Có, em muốn nghe thêm tiếng nói của cư dân."],
              ],
            ],
            [
              ["说真的，你会劝我别做博主吗？", "Seriously, would you tell me to quit blogging?", "Nói thật, em có khuyên anh đừng làm blogger không?"],
              ["谢谢，我会注意的。", "Thanks, I'll be careful.", "Cảm ơn, anh sẽ chú ý."],
              [
                ["不会，但要做有责任感的博主。", "No, but be a responsible one.", "Không, nhưng phải làm blogger có trách nhiệm."],
                ["不会，你的视频也帮了很多小店。", "No, your videos help lots of small shops.", "Không, video của anh cũng giúp nhiều quán nhỏ."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
