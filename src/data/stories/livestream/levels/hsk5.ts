import type { ArcScenes } from "../author";
import { CS, HOST, JIE, TING, WANG } from "../world";

/**
 * HSK 5 · 成为有经验的网购达人 (months 4–5). 阿杰 teaches 小林 to compare final prices across
 * 淘宝, 京东, 拼多多 and 抖音; a storage shelf arrives; a "原价599" pot turns out to be a fake
 * discount; 小王 loses a pre-sale deposit; the roommates read specs and split a cordless vacuum.
 * Weighing evidence, explaining trade-offs, reading rules and conditions.
 */
export const LS_HSK5: ArcScenes[] = [
  {
    id: "arc1",
    title: ["不同平台的购物体验", "Shopping across platforms", "Mua sắm trên các sàn khác nhau"],
    summary: ["Month 4: the flat needs a storage shelf. Classmate 阿杰, a seasoned online shopper, shows 小林 how 淘宝, 京东, 拼多多 and 抖音 differ, and why the final price and the shop's record matter more than the sticker price.", "Tháng 4: căn hộ cần một cái kệ để đồ. Bạn học 阿杰, dân mua online lâu năm, chỉ cho 小林 sự khác nhau giữa 淘宝, 京东, 拼多多 và 抖音, và vì sao giá thực trả và uy tín cửa hàng quan trọng hơn giá niêm yết."],
    events: [
      {
        id: "e1",
        title: ["东西越来越多，需要收纳", "More stuff, more storage", "Đồ ngày càng nhiều, cần chỗ cất"],
        bg: "chengdu_apartment_furnished",
        npc: JIE,
        hot: ["storage", "desk", "phone"],
        vocab: ["收纳", "置物架", "平台", "比价", "空间", "合适"],
        note: ["Say what you need and what you've already noticed: 空间不够…我只在直播间看过.", "Nói thứ bạn cần và điều bạn đã để ý: 空间不够… 我只在直播间看过."],
        t: [
          [
            [
              ["哇，你们这个房间东西不少啊！桌上都堆满了，没地方放书了吧？", "Wow, you've got a lot of stuff in here! The desk is piled up; no room for books, right?", "Wow, phòng các cậu nhiều đồ ghê! Bàn chất đầy rồi, hết chỗ để sách rồi nhỉ?"],
              ["置物架不错，靠墙放不占地方。你打算在哪个平台买？", "A shelf is a good idea; against the wall it takes no floor space. Which platform will you buy on?", "Kệ để đồ được đấy, kê sát tường không tốn chỗ. Cậu định mua trên sàn nào?"],
              [
                ["是啊，空间不够了，我想买一个置物架收纳一下。", "Yes, we've run out of space. I want a shelf to tidy things away.", "Đúng vậy, hết chỗ rồi, mình muốn mua một cái kệ để cất gọn."],
                ["收纳盒已经满了，得买个更大的置物架。", "The storage box is full; we need a bigger shelf.", "Hộp đựng đồ đầy rồi, phải mua cái kệ lớn hơn."],
              ],
            ],
            [
              ["小林，听小王说你现在网购上瘾了？这房间可比开学时满多了。", "Xiao Lin, Xiao Wang says you're hooked on online shopping now? The room's much fuller than at the start of term.", "Tiểu Lâm, nghe 小王 nói giờ cậu nghiện mua online à? Phòng đầy hơn hồi đầu kỳ nhiều."],
              ["哈哈，那就别乱买，先想清楚放在哪儿、多大合适。", "Ha, then don't buy at random: first decide where it goes and what size fits.", "Haha, vậy đừng mua bừa, nghĩ kỹ để đâu, cỡ nào hợp đã."],
              [
                ["没有上瘾啦，就是东西多了，需要一个置物架。", "I'm not hooked! There's just more stuff; we need a shelf.", "Đâu có nghiện, chỉ là đồ nhiều lên, cần một cái kệ."],
                ["都是需要的东西，现在缺一个收纳的地方。", "It's all stuff we need; what's missing is somewhere to store it.", "Toàn đồ cần thiết, giờ thiếu chỗ cất thôi."],
              ],
            ],
            [
              ["你桌子旁边那块空地，放个架子正合适。你想过吗？", "That empty spot next to your desk is perfect for a shelf. Have you thought about it?", "Chỗ trống cạnh bàn cậu đặt cái kệ là vừa. Cậu nghĩ tới chưa?"],
              ["空间量好了就好办。下一步是比价。", "Once the space is measured it's easy. Next step: compare prices.", "Đo chỗ xong là dễ rồi. Bước tiếp theo là so giá."],
              [
                ["想过，我量了一下，宽度六十厘米左右的合适。", "I have. I measured; about sixty centimetres wide would fit.", "Nghĩ rồi, mình đo rồi, rộng khoảng sáu mươi phân là hợp."],
                ["对，我想买一个四层的置物架，放书和杂物。", "Yes, I want a four-tier shelf for books and odds and ends.", "Đúng, mình muốn mua kệ bốn tầng để sách và đồ lặt vặt."],
              ],
            ],
          ],
          [
            [
              ["你平时都在哪儿买？只在抖音直播间吗？", "Where do you usually buy? Only in Douyin livestreams?", "Bình thường cậu mua ở đâu? Chỉ trong phòng live Douyin thôi à?"],
              ["那可亏了。同一款东西，淘宝、京东、拼多多价格都不一样，要比价。", "Then you're missing out. The same item is priced differently on Taobao, JD and Pinduoduo; you have to compare.", "Vậy thiệt rồi. Cùng một món mà 淘宝, 京东, 拼多多 giá đều khác, phải so giá."],
              [
                ["差不多，我只在直播间买过，别的平台不太熟。", "Pretty much. I've only bought in livestreams; I don't know the other platforms well.", "Gần như vậy, mình chỉ mua trong phòng live, sàn khác không rành lắm."],
                ["大部分在直播间，你能教我怎么在别的平台比价吗？", "Mostly livestreams. Can you show me how to compare on other platforms?", "Phần lớn trong phòng live, cậu chỉ mình cách so giá trên sàn khác được không?"],
              ],
            ],
            [
              ["你知道不同平台有什么区别吗？", "Do you know how the platforms differ?", "Cậu có biết các sàn khác nhau thế nào không?"],
              ["大概是这样：京东快，拼多多便宜，淘宝选择多。不过还要看具体的店。", "Roughly: JD is fast, Pinduoduo is cheap, Taobao has the most choice. But it depends on the shop.", "Đại khái vậy: 京东 nhanh, 拼多多 rẻ, 淘宝 nhiều lựa chọn. Nhưng còn tùy cửa hàng."],
              [
                ["听说京东送货快，拼多多比较便宜，对吗？", "I hear JD delivers fast and Pinduoduo is cheaper, right?", "Nghe nói 京东 giao nhanh, 拼多多 rẻ hơn, đúng không?"],
                ["不太清楚，我只知道直播间有优惠。", "Not really; I only know livestreams have deals.", "Không rõ lắm, mình chỉ biết phòng live có ưu đãi."],
              ],
            ],
            [
              ["要不周末在咖啡馆，我帮你一起比一比？", "How about I help you compare at the café this weekend?", "Hay cuối tuần ra quán cà phê mình so giúp cậu?"],
              ["行，带上你量好的尺寸，我们一家一家看。", "Deal. Bring your measurements and we'll go shop by shop.", "Được, mang số đo theo, mình xem từng cửa hàng."],
              [
                ["太好了，我请你喝咖啡，你教我比价。", "Great, I'll buy you a coffee and you teach me to compare prices.", "Tuyệt quá, mình mời cậu cà phê, cậu dạy mình so giá."],
                ["好啊，正好我也想学学怎么在不同平台买东西。", "Sure, I want to learn how to shop on different platforms anyway.", "Được đó, mình cũng đang muốn học mua đồ trên các sàn."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["婷婷推荐拼单", "Tingting recommends group buying", "Đình Đình gợi ý mua chung"],
        bg: "chengdu_apartment_furnished",
        npc: TING,
        hot: ["phone", "storage", "bedding"],
        vocab: ["拼单", "砍价", "质量", "评价", "风险", "便宜"],
        mood: "happy_delighted",
        note: ["Acknowledge the deal, then raise the risk: 便宜是便宜，不过…", "Ghi nhận món hời rồi nêu rủi ro: 便宜是便宜，不过…"],
        t: [
          [
            [
              ["小林！听说你要买置物架？拼多多上拼单才五十九块，帮我砍一刀呗！", "Xiao Lin! I hear you're buying a shelf? On Pinduoduo it's only 59 with a group buy. Help me bargain it down!", "Tiểu Lâm! Nghe nói cậu muốn mua kệ? Trên 拼多多 mua chung chỉ 59 tệ, giúp mình 'chém' một nhát đi!"],
              ["好吧好吧，你说得也有道理。那我们看看评价再说。", "OK, OK, you have a point. Let's check the reviews first.", "Thôi được, cậu nói cũng có lý. Vậy xem đánh giá rồi tính."],
              [
                ["便宜是便宜，不过这么便宜，质量会不会有问题？", "It's cheap, sure, but at that price, could the quality be a problem?", "Rẻ thì rẻ thật, nhưng rẻ thế này, chất lượng có vấn đề không?"],
                ["可以帮你砍，但我得先看看买家评价。", "I can help you bargain, but I need to read the buyer reviews first.", "Giúp cậu chém được, nhưng mình phải xem đánh giá người mua trước."],
              ],
            ],
            [
              ["你看这个链接，拼单价比单买便宜三十块！我们拼一单吧？", "Look at this link: the group price is thirty less than buying alone! Shall we team up?", "Cậu xem link này, giá mua chung rẻ hơn mua lẻ ba mươi tệ! Mình mua chung một đơn nhé?"],
              ["嗯……差评说少螺丝？那确实得小心。", "Hmm… bad reviews say screws are missing? Then we do need to be careful.", "Ừm… đánh giá xấu nói thiếu ốc vít à? Vậy đúng là phải cẩn thận."],
              [
                ["拼单是挺划算的，可是我看到有差评说少了零件。", "Group buying is good value, but I saw bad reviews saying parts were missing.", "Mua chung đúng là lời, nhưng mình thấy có đánh giá xấu nói thiếu linh kiện."],
                ["先别急，我想看看它的质量和评价。", "Not so fast; I want to check its quality and reviews.", "Khoan đã, mình muốn xem chất lượng và đánh giá của nó."],
              ],
            ],
            [
              ["五十九块！比直播间便宜多了，还犹豫什么？", "Fifty-nine! Way cheaper than the livestream. What's to hesitate about?", "Năm mươi chín tệ! Rẻ hơn phòng live nhiều, còn do dự gì nữa?"],
              ["行，你比上个月谨慎多了。", "Fine, you're much more careful than last month.", "Được rồi, cậu cẩn thận hơn tháng trước nhiều."],
              [
                ["置物架要放很多书，太便宜的我怕不结实。", "The shelf has to hold lots of books; I'm worried a very cheap one won't be sturdy.", "Kệ phải để nhiều sách, rẻ quá mình sợ không chắc."],
                ["便宜有便宜的风险，我想多比较几家。", "Cheap comes with its own risks; I want to compare a few more shops.", "Rẻ có cái rủi ro của rẻ, mình muốn so thêm vài nhà."],
              ],
            ],
          ],
          [
            [
              ["那你说，买东西最重要的是什么？", "So tell me, what matters most when buying something?", "Vậy theo cậu, mua đồ quan trọng nhất là gì?"],
              ["说得好！我买床单的时候就是只看价格，结果起球了。", "Well said! When I bought sheets I only looked at the price, and they pilled.", "Nói hay lắm! Hồi mua ga giường mình chỉ nhìn giá, kết quả bị xù lông."],
              [
                ["我觉得不能只看价格，还要看质量和售后。", "I think you can't look only at price; quality and after-sales count too.", "Mình nghĩ không thể chỉ nhìn giá, còn phải xem chất lượng và hậu mãi."],
                ["价格、质量、评价都要考虑，缺一不可。", "Price, quality and reviews all count; you can't leave any out.", "Giá, chất lượng, đánh giá đều phải xét, thiếu một cũng không được."],
              ],
            ],
            [
              ["那你还帮不帮我砍一刀？", "So will you still help me bargain?", "Vậy cậu còn giúp mình chém không?"],
              ["哈哈，好，那你也帮我看看评价靠不靠谱。", "Ha, fine, then you help me check whether the reviews are trustworthy.", "Haha, được, vậy cậu cũng giúp mình xem đánh giá có đáng tin không."],
              [
                ["帮你砍可以，不过我自己的置物架还要再比比。", "I'll help you bargain, but I'll compare more for my own shelf.", "Giúp cậu chém thì được, nhưng kệ của mình còn phải so thêm."],
                ["行，我帮你，但是我买不买还没决定。", "OK, I'll help, but I haven't decided whether I'll buy.", "Được, mình giúp, nhưng mua hay không mình chưa quyết."],
              ],
            ],
            [
              ["阿杰说周末要帮你比价？带上我！", "阿杰 says he's helping you compare this weekend? Count me in!", "阿杰 nói cuối tuần giúp cậu so giá à? Cho mình theo với!"],
              ["好嘞，到时候我负责看买家秀！", "Great, I'll be in charge of the buyer photos!", "Được luôn, lúc đó mình phụ trách xem ảnh người mua!"],
              [
                ["好啊，人多看得更全面。", "Sure, more people means we see more.", "Được, đông người xem toàn diện hơn."],
                ["一起来吧，我们把几个平台都看一遍。", "Come along; we'll go through all the platforms.", "Đi cùng đi, mình xem hết mấy sàn một lượt."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["算一算实际支付", "Working out the final price", "Tính giá thực trả"],
        bg: "university_campus_cafe",
        npc: JIE,
        hot: ["laptop", "notebook", "coffee"],
        vocab: ["实际支付", "运费", "包邮", "售价", "平台", "划算"],
        mood: "explaining",
        note: ["Give the answer with the reason in numbers: 九十二包邮，比九十四和九十九都便宜.", "Đưa đáp án kèm lý do bằng con số: 九十二包邮，比九十四和九十九都便宜."],
        prop: { type: "platform_spec_comparator", prompt: ["Same shelf, three platforms: add the shipping to each price and pick the lowest final price.", "Cùng một cái kệ, ba sàn: cộng phí ship vào từng giá rồi chọn giá thực trả thấp nhất."], goal: { set: "shelf", mode: "platform" } },
        t: [
          [
            [
              ["同一款置物架，三个平台。你别只看大字的价格，算算实际支付是多少。哪家最划算？", "Same shelf, three platforms. Don't just look at the big number; work out the final price. Which is the best deal?", "Cùng một cái kệ, ba sàn. Đừng chỉ nhìn số to, tính giá thực trả xem. Nhà nào lời nhất?"],
              ["对了！很多人只看售价，最后被运费坑了。", "Exactly! Lots of people only see the sticker price and then get caught by shipping.", "Đúng rồi! Nhiều người chỉ nhìn giá bán, cuối cùng bị phí ship 'hố'."],
              [
                ["{dish}。抖音的售价最低，但加上运费反而更贵。", "{dish}. Douyin's sticker price is lowest, but with shipping it's actually dearer.", "{dish}. Giá niêm yết trên Douyin thấp nhất, nhưng cộng phí ship lại đắt hơn."],
                ["算上运费的话，{dish}。", "Counting shipping: {dish}.", "Tính cả phí ship thì: {dish}."],
              ],
            ],
            [
              ["七十九、八十九、九十二，你第一眼会选哪个？现在再算一遍。", "79, 89, 92: which would you pick at first glance? Now work it out again.", "79, 89, 92, nhìn qua cậu chọn cái nào? Giờ tính lại xem."],
              ["没错，七十九加十五其实是九十四。", "Right: 79 plus 15 is actually 94.", "Chuẩn, 79 cộng 15 thật ra là 94."],
              [
                ["第一眼会选七十九的，可是算完以后是{dish}。", "At first glance the 79 one, but after working it out: {dish}.", "Nhìn qua sẽ chọn cái 79, nhưng tính xong thì là {dish}."],
                ["实际支付最低的是{dish}。", "The lowest final price is {dish}.", "Giá thực trả thấp nhất là {dish}."],
              ],
            ],
            [
              ["考你一下：哪家最后付的钱最少？", "Quick test: which shop costs the least in the end?", "Đố cậu: nhà nào cuối cùng trả ít tiền nhất?"],
              ["学得真快！比价就是要比实际支付。", "Fast learner! Comparing prices means comparing what you actually pay.", "Học nhanh thật! So giá là phải so giá thực trả."],
              [
                ["{dish}，运费也要算进去。", "{dish}; shipping has to be counted too.", "{dish}, phí ship cũng phải tính vào."],
                ["我算了一下，{dish}，其他两家都要另付运费。", "I worked it out: {dish}; the other two charge shipping.", "Mình tính rồi, {dish}, hai nhà kia đều phải trả thêm phí ship."],
              ],
            ],
          ],
          [
            [
              ["除了价格，京东还有什么好处？", "Apart from price, what else does JD have going for it?", "Ngoài giá ra, 京东 còn lợi gì nữa?"],
              ["对，自营一般售后也方便。", "Right, and self-operated stores usually have easy after-sales.", "Đúng, hàng 自营 thường hậu mãi cũng tiện."],
              [
                ["次日达，而且是京东自营，评分也最高。", "Next-day delivery, it's JD self-operated, and it has the highest rating.", "Giao hôm sau, lại là 京东自营, điểm đánh giá cũng cao nhất."],
                ["送货快，买家秀也很清楚，比较放心。", "Fast delivery and clear buyer photos; it feels safer.", "Giao nhanh, ảnh người mua cũng rõ, yên tâm hơn."],
              ],
            ],
            [
              ["如果抖音那家包邮，你会改变主意吗？", "If the Douyin shop offered free shipping, would you change your mind?", "Nếu nhà Douyin miễn phí ship thì cậu có đổi ý không?"],
              ["思路很清楚，不光看价格。", "Clear thinking; not just price.", "Tư duy rõ ràng, không chỉ nhìn giá."],
              [
                ["可能会，不过它的买家秀颜色偏暗，我还要考虑一下。", "Maybe, but its buyer photos look darker; I'd still think it over.", "Có thể, nhưng ảnh người mua bên đó màu tối hơn, mình còn phải cân nhắc."],
                ["那就便宜了，可是我还得看评价和售后。", "Then it'd be cheaper, but I'd still check reviews and after-sales.", "Vậy thì rẻ hơn, nhưng mình vẫn phải xem đánh giá và hậu mãi."],
              ],
            ],
            [
              ["下次你自己比价，会先看什么？", "Next time you compare on your own, what will you look at first?", "Lần sau tự so giá, cậu sẽ xem gì trước?"],
              ["出师了！这杯咖啡请得值。", "You've graduated! That coffee was worth it.", "Ra nghề rồi! Ly cà phê này mời đáng lắm."],
              [
                ["先看售价加运费，算出实际支付。", "Sticker price plus shipping first, to get the final price.", "Xem giá bán cộng phí ship trước, tính ra giá thực trả."],
                ["先算实际支付，再看评分和售后。", "Work out the final price first, then the rating and after-sales.", "Tính giá thực trả trước, rồi xem điểm và hậu mãi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["哪家店更靠谱", "Which shop is more reliable", "Cửa hàng nào đáng tin hơn"],
        bg: "university_campus_cafe",
        npc: JIE,
        hot: ["laptop", "phone", "notebook"],
        vocab: ["店铺评分", "差评", "销量", "运费险", "买家秀", "靠谱"],
        mood: "skeptical",
        note: ["Separate signal from noise: 销量高不代表…, 差评少、有运费险…", "Tách tín hiệu khỏi nhiễu: 销量高不代表…, 差评少、有运费险…"],
        prop: { type: "platform_spec_comparator", prompt: ["Three shops sell a similar shelf. Look past the sales numbers: which shop is most reliable?", "Ba cửa hàng bán kệ tương tự. Đừng chỉ nhìn doanh số: cửa hàng nào đáng tin nhất?"], goal: { set: "reputation", mode: "seller" } },
        t: [
          [
            [
              ["再看这三家。一家便宜，一家销量两万多，一家评分高。你觉得哪家最靠谱？", "Now these three. One's cheap, one has sold over twenty thousand, one has a high rating. Which is most reliable?", "Giờ xem ba nhà này. Một nhà rẻ, một nhà bán hơn hai vạn, một nhà điểm cao. Cậu thấy nhà nào đáng tin nhất?"],
              ["对。销量可以刷，差评和运费险比较难骗人。", "Right. Sales can be faked; bad reviews and return insurance are harder to fake.", "Đúng. Doanh số có thể 'buff', đánh giá xấu và bảo hiểm phí ship khó lừa hơn."],
              [
                ["{dish}。差评少，有运费险，买家秀也和图片一样。", "{dish}. Few bad reviews, return insurance, and the buyer photos match.", "{dish}. Ít đánh giá xấu, có bảo hiểm phí ship, ảnh người mua cũng giống ảnh mẫu."],
                ["我选{dish}，销量高不代表质量好。", "I'd pick {dish}; high sales don't mean good quality.", "Mình chọn {dish}, bán chạy không có nghĩa là chất lượng tốt."],
              ],
            ],
            [
              ["销量两万六的那家，你不心动吗？", "The one with twenty-six thousand sales: not tempted?", "Nhà bán hai vạn sáu, cậu không xiêu lòng à?"],
              ["眼光不错，“默认好评”确实没什么参考价值。", "Good eye. Auto-generated reviews really aren't worth much.", "Tinh mắt đấy, 'đánh giá tốt mặc định' đúng là chẳng có giá trị tham khảo."],
              [
                ["不心动，很多评价是默认好评。{dish}更靠谱。", "No; lots of its reviews are automatic. {dish} is more reliable.", "Không, nhiều đánh giá là mặc định. {dish} đáng tin hơn."],
                ["销量高可是差评也不少，我觉得{dish}更好。", "High sales but quite a few bad reviews; I think {dish} is better.", "Bán chạy nhưng đánh giá xấu cũng không ít, mình thấy {dish} tốt hơn."],
              ],
            ],
            [
              ["五十九块那家呢？最便宜啊。", "What about the 59 one? It's the cheapest.", "Còn nhà 59 tệ thì sao? Rẻ nhất mà."],
              ["没错，便宜但不能退，等于把风险都留给自己。", "Exactly. Cheap but no returns means you carry all the risk.", "Chính xác, rẻ mà không đổi trả được thì rủi ro mình chịu hết."],
              [
                ["它不支持七天无理由退货，还有人说少螺丝，我选{dish}。", "It has no 7-day returns and people say screws are missing. I'd pick {dish}.", "Nó không hỗ trợ đổi trả 7 ngày, còn có người nói thiếu ốc vít, mình chọn {dish}."],
                ["太便宜的不敢买，{dish}评分最高，也有保障。", "I don't dare buy something that cheap; {dish} has the best rating and protection.", "Rẻ quá không dám mua, {dish} điểm cao nhất, lại có bảo đảm."],
              ],
            ],
          ],
          [
            [
              ["那上次算出来的京东自营，和这家比怎么样？", "And the JD self-operated one from last time: how does it compare with this shop?", "Vậy nhà 京东自营 tính ra lần trước so với nhà này thế nào?"],
              ["结论很清楚：价格和口碑都要看，两个都好的最好。", "A clear conclusion: look at both price and reputation; best if both are good.", "Kết luận rõ rồi: phải xem cả giá lẫn uy tín, cả hai đều tốt là nhất."],
              [
                ["京东评分四点九，还包邮，比这家更便宜，我就买京东的。", "JD's rating is 4.9, with free shipping, and cheaper than this one, so I'll buy from JD.", "京东 điểm 4,9, lại miễn ship, rẻ hơn nhà này, mình mua bên 京东."],
                ["京东的价格和口碑都不错，我觉得是最好的选择。", "JD has both a good price and a good reputation; I think it's the best choice.", "京东 cả giá lẫn uy tín đều ổn, mình thấy là lựa chọn tốt nhất."],
              ],
            ],
            [
              ["你现在看评价，会先看什么？", "When you read reviews now, what do you look at first?", "Giờ đọc đánh giá, cậu xem gì trước?"],
              ["这就是会看评价的人。", "That's someone who knows how to read reviews.", "Đây mới là người biết đọc đánh giá."],
              [
                ["先看差评，看大家都抱怨什么问题。", "The bad reviews first, to see what people complain about.", "Xem đánh giá xấu trước, xem mọi người phàn nàn chuyện gì."],
                ["先看有图的评价和追评，比较真实。", "Reviews with photos and follow-up reviews first; they're more genuine.", "Xem đánh giá có ảnh và đánh giá bổ sung trước, thật hơn."],
              ],
            ],
            [
              ["运费险到底有什么用？", "What's return-shipping insurance actually for?", "Bảo hiểm phí ship rốt cuộc có tác dụng gì?"],
              ["对，退货的时候就知道它多重要了。", "Right; you'll see how much it matters when you return something.", "Đúng, lúc trả hàng mới biết nó quan trọng thế nào."],
              [
                ["如果要退货，运费不用自己出。", "If you return something, you don't pay the shipping yourself.", "Nếu trả hàng thì không phải tự trả phí ship."],
                ["退货的时候平台帮你付运费，买得更放心。", "When you return it the platform covers shipping, so you buy with more peace of mind.", "Khi trả hàng sàn trả phí ship giúp, mua yên tâm hơn."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["下单买置物架", "Ordering the shelf", "Đặt mua kệ để đồ"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["phone", "storage", "desk"],
        vocab: ["下单", "自营", "安装", "尺寸", "次日达", "放心"],
        note: ["Summarise your decision with 既…又…: 既便宜又靠谱.", "Tóm tắt quyết định bằng 既…又…: 既便宜又靠谱."],
        t: [
          [
            [
              ["回来啦！听婷婷说你们比了一下午价？最后买哪家的？", "You're back! Tingting says you compared prices all afternoon? Which did you buy in the end?", "Về rồi à! Nghe Đình Đình nói các cậu so giá cả buổi chiều? Cuối cùng mua nhà nào?"],
              ["厉害啊，以前你看到直播间就直接下单了。", "Impressive. You used to order straight from the livestream.", "Giỏi đấy, trước đây cậu thấy phòng live là đặt luôn."],
              [
                ["京东自营那家，九十二包邮，既便宜又靠谱。", "The JD self-operated one: 92 with free shipping, both cheap and reliable.", "Nhà 京东自营, 92 miễn ship, vừa rẻ vừa đáng tin."],
                ["我在京东下单了，实际支付最低，评分也最高。", "I ordered on JD: lowest final price and highest rating.", "Mình đặt trên 京东 rồi, giá thực trả thấp nhất, điểm cũng cao nhất."],
              ],
            ],
            [
              ["置物架定了吗？我看你跟阿杰聊得挺认真。", "Settled on the shelf? You and 阿杰 seemed very serious.", "Chốt kệ chưa? Thấy cậu với 阿杰 bàn nghiêm túc lắm."],
              ["不错嘛，现在会货比三家了。", "Nice; now you shop around.", "Được đấy, giờ biết so sánh ba nhà rồi."],
              [
                ["定了，比了三个平台，京东的最划算。", "Yes, I compared three platforms; JD's is the best deal.", "Chốt rồi, so ba sàn, bên 京东 lời nhất."],
                ["定了，抖音的看着便宜，加上运费反而贵。", "Yes. Douyin's looked cheap, but with shipping it was dearer.", "Chốt rồi, bên Douyin nhìn rẻ, cộng phí ship lại đắt hơn."],
              ],
            ],
            [
              ["之前说要买置物架，买好了没？", "You said you'd buy a shelf. Done yet?", "Trước nói mua kệ, mua xong chưa?"],
              ["这么快！那明天就能收拾房间了。", "So fast! Then we can tidy the room tomorrow.", "Nhanh vậy! Vậy mai dọn phòng được rồi."],
              [
                ["买好了，京东次日达，明天就到。", "Done: JD next-day delivery, it arrives tomorrow.", "Mua rồi, 京东 giao hôm sau, mai tới."],
                ["刚下单，选了京东自营，售后放心。", "Just ordered, JD self-operated, so after-sales is safe.", "Vừa đặt, chọn 京东自营, hậu mãi yên tâm."],
              ],
            ],
          ],
          [
            [
              ["要自己安装吧？你会吗？", "We have to assemble it ourselves, right? Can you?", "Phải tự lắp nhỉ? Cậu biết không?"],
              ["好，明天我们一起装，我负责拧螺丝。", "OK, we'll assemble it together tomorrow; I'll do the screws.", "Được, mai mình cùng lắp, mình phụ trách vặn ốc."],
              [
                ["有安装说明，评价说十分钟就能装好。", "There are instructions; reviews say it takes ten minutes.", "Có hướng dẫn lắp, đánh giá nói mười phút là xong."],
                ["我看了买家视频，不难，我们一起装吧。", "I watched buyer videos; it's not hard. Let's do it together.", "Mình xem video người mua rồi, không khó, mình cùng lắp nhé."],
              ],
            ],
            [
              ["尺寸没问题吧？别像地垫那次一样。", "The size is OK? Not like the mat that time.", "Kích thước ổn chứ? Đừng như lần tấm thảm."],
              ["哈哈，那就好，这次不会有惊喜了。", "Ha, good, no surprises this time.", "Haha, vậy tốt, lần này không có 'bất ngờ' nữa."],
              [
                ["放心，我量过了，六十厘米宽，正好放在桌子旁边。", "Don't worry, I measured: sixty wide, just right next to the desk.", "Yên tâm, mình đo rồi, rộng sáu mươi phân, vừa đặt cạnh bàn."],
                ["这次我认真看了尺寸和颜色，不会错。", "This time I read the size and colour carefully; it won't be wrong.", "Lần này mình xem kỹ kích thước và màu, không sai đâu."],
              ],
            ],
            [
              ["你现在买东西比以前谨慎多了，怎么做到的？", "You're much more careful buying things now. How'd you do it?", "Giờ cậu mua đồ cẩn thận hơn trước nhiều, làm sao vậy?"],
              ["看来跟阿杰学了不少。", "Looks like you learned a lot from 阿杰.", "Xem ra học được của 阿杰 không ít."],
              [
                ["先想清楚需不需要，再比价格和口碑。", "First decide whether I need it, then compare price and reputation.", "Nghĩ kỹ có cần không trước, rồi so giá và uy tín."],
                ["多比较几个平台，别只相信直播间。", "Compare several platforms and don't just trust the livestream.", "So sánh nhiều sàn, đừng chỉ tin phòng live."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["直播促销背后的门道", "What's behind livestream promotions", "Bí mật đằng sau khuyến mãi livestream"],
    summary: ["Month 4–5: with the shelf up, 小林 spots a cooking pot sold at a fake \"原价599\", checks its price history with 阿杰, then helps 小王 read the rules of a robot-vacuum pre-sale. 小王 forgets the balance and loses the deposit.", "Tháng 4–5: kệ đã lắp xong, 小林 phát hiện một cái nồi bán với 'giá gốc 599' giả, cùng 阿杰 kiểm tra lịch sử giá, rồi giúp 小王 đọc luật đặt trước robot hút bụi. 小王 quên trả phần còn lại và mất tiền cọc."],
    events: [
      {
        id: "e1",
        title: ["“原价599”的料理锅", "The \"was ¥599\" cooking pot", "Cái nồi 'giá gốc 599'"],
        bg: "douyin_livestream_studio",
        npc: HOST,
        hot: ["timer", "box", "screen"],
        vocab: ["原价", "秒杀", "限时", "库存", "历史价格", "优惠幅度"],
        mood: "welcoming",
        note: ["Ask for evidence, politely: 能不能说一下…历史价格？", "Hỏi bằng chứng một cách lịch sự: 能不能说一下…历史价格？"],
        t: [
          [
            [
              ["宝子们，又见面啦！这款多功能料理锅，原价五百九十九，今天直播间秒杀只要三百四十九！只剩五十单！", "Hi everyone, we meet again! This multi-cooker, originally 599, is just 349 in today's flash sale! Only fifty left!", "Các bạn ơi, lại gặp nhau rồi! Nồi đa năng này giá gốc 599, hôm nay flash sale chỉ 349! Chỉ còn năm mươi suất!"],
              ["这位宝子很专业！我们的价格大家可以去比。", "This viewer is very professional! Everyone's welcome to compare our price.", "Bạn này chuyên nghiệp ghê! Giá của chúng mình mọi người cứ đi so."],
              [
                ["主播，这个“原价”是哪儿来的？平时卖多少钱？", "Host, where does this 'original price' come from? What does it usually sell for?", "Chủ live ơi, 'giá gốc' này ở đâu ra vậy? Bình thường bán bao nhiêu?"],
                ["能不能说一下这款锅的历史价格？", "Could you tell us this pot's price history?", "Có thể nói lịch sử giá của cái nồi này không?"],
              ],
            ],
            [
              ["家人们，限时秒杀倒计时开始！三百四十九，错过今天就没有了！", "Family, the flash-sale countdown has started! 349: miss today and it's gone!", "Cả nhà ơi, đếm ngược flash sale bắt đầu! 349, lỡ hôm nay là hết!"],
              ["我们说的是直播间专属价，大家理性下单哦。", "We mean the livestream-exclusive price. Everyone, order rationally.", "Bọn mình nói là giá riêng phòng live, mọi người đặt hàng lý trí nhé."],
              [
                ["真的只有今天吗？我上个月好像也看到三百多。", "Is it really only today? I think I saw it at three hundred-something last month too.", "Thật chỉ hôm nay thôi à? Tháng trước hình như mình cũng thấy hơn ba trăm."],
                ["倒计时结束以后，价格会变回五百九十九吗？", "After the countdown ends, will the price go back to 599?", "Hết đếm ngược thì giá có về lại 599 không?"],
              ],
            ],
            [
              ["五百九十九直降两百五十！这个优惠幅度，你们在别的地方找不到！", "599 slashed by 250! You won't find a discount like this anywhere else!", "599 giảm thẳng 250! Mức giảm này các bạn không tìm được ở đâu khác!"],
              ["好问题，我们会把链接价格公开给大家看。", "Good question; we'll show everyone the listing price openly.", "Câu hỏi hay, bọn mình sẽ công khai giá link cho mọi người xem."],
              [
                ["真的降了两百五吗？之前有没有卖过五百九十九？", "Was it really cut by 250? Has it ever actually sold for 599?", "Thật giảm 250 không? Trước đây đã từng bán 599 chưa?"],
                ["优惠幅度是跟什么价格比的？", "The discount is compared with which price?", "Mức giảm này là so với giá nào?"],
              ],
            ],
          ],
          [
            [
              ["宝子，库存真的不多了，要不要先拍下？", "Dear, stock really is low. Want to grab one first?", "Bạn ơi, hàng thật sự không còn nhiều, có muốn chốt trước không?"],
              ["没关系，想清楚再来，链接一直都在。", "No problem; come back when you've decided. The link stays up.", "Không sao, nghĩ kỹ rồi quay lại, link vẫn luôn ở đây."],
              [
                ["我先不拍，想查一下历史价格再决定。", "I won't grab it yet; I want to check the price history first.", "Mình chưa chốt, muốn tra lịch sử giá rồi mới quyết."],
                ["谢谢，我不着急，先比较一下其他平台。", "Thanks, I'm in no hurry; I'll compare other platforms first.", "Cảm ơn, mình không vội, so sánh các sàn khác trước đã."],
              ],
            ],
            [
              ["这款锅能煮火锅、蒸包子，特别适合学生宿舍！", "This pot can do hotpot and steam buns: perfect for student dorms!", "Nồi này nấu lẩu, hấp bánh bao được, cực hợp ký túc xá sinh viên!"],
              ["哈哈，这位宝子说得对，需要的再买。", "Ha, this viewer is right: buy it if you need it.", "Haha, bạn này nói đúng, cần thì hãy mua."],
              [
                ["功能是多，可是我们宿舍不一定用得上。", "It does a lot, but our flat might not use it.", "Chức năng nhiều thật, nhưng phòng mình chưa chắc dùng tới."],
                ["我们已经有锅了，我得想想是不是真的需要。", "We already have a pot; I need to think whether I really need it.", "Bọn mình có nồi rồi, mình phải nghĩ xem có thật sự cần không."],
              ],
            ],
            [
              ["公屏上很多人在问，你也想要优惠券吗？", "Lots of people are asking on screen. Do you want a coupon too?", "Màn hình bình luận nhiều người hỏi lắm, bạn cũng muốn mã giảm giá không?"],
              ["好的，等你哦！", "OK, we'll wait for you!", "Được, đợi bạn nhé!"],
              [
                ["先不用，我回去比完价再来。", "Not yet; I'll come back after comparing prices.", "Chưa cần, mình về so giá xong rồi quay lại."],
                ["谢谢，但是我想先看看这个价格是不是真的便宜。", "Thanks, but first I want to see whether this price is really cheap.", "Cảm ơn, nhưng mình muốn xem giá này có thật sự rẻ không đã."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["查一查历史价格", "Checking the price history", "Tra lịch sử giá"],
        bg: "university_campus_cafe",
        npc: JIE,
        hot: ["laptop", "phone", "coffee"],
        vocab: ["历史价格", "虚高", "比价插件", "套路", "优惠", "营销"],
        mood: "skeptical",
        note: ["Back your conclusion with the curve: 半年来一直…，所以…", "Dẫn chứng bằng đường giá: 半年来一直…，所以…"],
        prop: { type: "platform_spec_comparator", prompt: ["Read the pot's six-month price curve and decide: is the \"原价599\" real?", "Xem đường giá sáu tháng của cái nồi và quyết định: 'giá gốc 599' có thật không?"], goal: { set: "history", mode: "seller" } },
        t: [
          [
            [
              ["我用比价插件查了这个锅半年的价格。你看看，“原价五百九十九”靠谱吗？", "I used a price-checker plug-in to pull this pot's prices for six months. Look: is the 'original price 599' credible?", "Mình dùng plugin so giá tra giá cái nồi này nửa năm. Cậu xem, 'giá gốc 599' có đáng tin không?"],
              ["没错，这就是典型的先涨价再打折。", "Exactly. That's the classic raise-the-price-then-discount trick.", "Chuẩn, đây là kiểu điển hình tăng giá rồi mới giảm."],
              [
                ["{dish}，半年来一直卖三百四左右。", "{dish}; it's sold for about 340 for six months.", "{dish}, nửa năm nay đều bán khoảng 340."],
                ["不靠谱，{dish}，根本没卖过五百九十九。", "Not credible: {dish}; it never sold for 599.", "Không đáng tin, {dish}, chưa từng bán 599."],
              ],
            ],
            [
              ["三百三、三百五、三百四……这条线有什么问题？", "330, 350, 340… what's wrong with this line?", "330, 350, 340… đường này có vấn đề gì?"],
              ["对，所谓优惠，其实几乎没有。", "Right; the so-called discount is really almost nothing.", "Đúng, cái gọi là ưu đãi thật ra gần như không có."],
              [
                ["价格一直差不多，所以{dish}。", "The price has hardly changed, so {dish}.", "Giá lúc nào cũng gần như nhau, nên {dish}."],
                ["说明{dish}，优惠幅度几乎是零。", "It shows {dish}; the discount is close to zero.", "Chứng tỏ {dish}, mức giảm gần như bằng không."],
              ],
            ],
            [
              ["主播说直降两百五，你信吗？", "The host says it's 250 off. Do you believe it?", "Chủ live nói giảm thẳng 250, cậu tin không?"],
              ["学会用数据说话了，不错！", "You've learned to let data speak. Nice!", "Biết dùng số liệu để nói rồi, giỏi!"],
              [
                ["不信，历史价格显示{dish}。", "No. The price history shows {dish}.", "Không tin, lịch sử giá cho thấy {dish}."],
                ["我觉得{dish}，直播间的价格跟平时一样。", "I think {dish}; the livestream price is the same as usual.", "Mình thấy {dish}, giá phòng live y như bình thường."],
              ],
            ],
          ],
          [
            [
              ["那商家为什么要这么做？", "So why do sellers do this?", "Vậy tại sao người bán làm vậy?"],
              ["说到点子上了，这叫价格锚点。", "Spot on. That's called price anchoring.", "Nói trúng rồi, cái này gọi là 'mỏ neo giá'."],
              [
                ["写一个很高的原价，大家就会觉得现在很便宜。", "Write a high original price and people feel the current one is cheap.", "Ghi một giá gốc thật cao, mọi người sẽ thấy giá bây giờ rất rẻ."],
                ["这是营销套路，让人觉得不买就亏了。", "It's a marketing trick to make you feel you lose out if you don't buy.", "Đây là chiêu marketing, khiến người ta thấy không mua là thiệt."],
              ],
            ],
            [
              ["是不是所有直播间都这样？", "Are all livestreams like this?", "Có phải phòng live nào cũng vậy không?"],
              ["对，判断要具体，不能一棍子打死。", "Right: judge case by case, don't condemn them all.", "Đúng, phải đánh giá cụ thể, không thể vơ đũa cả nắm."],
              [
                ["不一定，有的优惠是真的，所以每次都要查。", "Not necessarily. Some deals are real, so check every time.", "Không hẳn, có ưu đãi là thật, nên lần nào cũng phải tra."],
                ["也不是，小美的杯子就真的便宜，关键是要比较。", "No; 小美's cups really were cheap. The key is to compare.", "Cũng không phải, tách trà của 小美 rẻ thật, quan trọng là so sánh."],
              ],
            ],
            [
              ["以后看到“限时秒杀”，你会怎么办？", "From now on, when you see a 'flash sale', what will you do?", "Sau này thấy 'flash sale giới hạn thời gian', cậu sẽ làm gì?"],
              ["稳！你现在比我还冷静。", "Solid! You're calmer than I am now.", "Chắc cú! Giờ cậu còn bình tĩnh hơn mình."],
              [
                ["先别急着下单，查一下历史价格再说。", "Don't rush to order; check the price history first.", "Đừng vội đặt, tra lịch sử giá rồi tính."],
                ["先冷静，问自己需不需要，再查价格。", "Stay calm, ask whether I need it, then check the price.", "Bình tĩnh trước, hỏi mình có cần không, rồi tra giá."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["小王的预售订单", "Xiao Wang's pre-sale order", "Đơn đặt trước của Tiểu Vương"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["phone", "shelf", "mat"],
        vocab: ["预售", "定金", "尾款", "膨胀", "规则", "截止"],
        mood: "happy_delighted",
        note: ["Restate the rule as a condition: 只有…才…; 如果…就…", "Nhắc lại luật dưới dạng điều kiện: 只有…才…; 如果…就…"],
        prop: { type: "presale_deposit_timeline", prompt: ["Read the robot-vacuum pre-sale page: when is the deposit, when is the balance, and what happens if it's missed?", "Đọc trang đặt trước robot hút bụi: khi nào trả cọc, khi nào trả phần còn lại, và lỡ hạn thì sao?"], goal: { mode: "rules" } },
        t: [
          [
            [
              ["小林快看！扫地机器人预售，定金五十能抵一百！我已经付了定金。你帮我看看后面还要干什么？", "Look, Xiao Lin! Robot vacuum pre-sale: a 50 deposit counts as 100! I've paid it. Can you check what I have to do next?", "Tiểu Lâm xem nè! Robot hút bụi đặt trước, cọc 50 được trừ 100! Mình trả cọc rồi. Cậu xem giúp sau đó phải làm gì?"],
              ["哦，原来还有尾款！我还以为付完定金就好了。", "Oh, so there's a balance too! I thought paying the deposit was it.", "Ồ, hóa ra còn phần còn lại! Mình tưởng trả cọc là xong."],
              [
                ["{dish}，一定要按时付。", "{dish}; you must pay on time.", "{dish}, nhất định phải trả đúng hạn."],
                ["规则写着：{dish}。", "The rules say: {dish}.", "Luật ghi: {dish}."],
              ],
            ],
            [
              ["定金膨胀是什么意思啊？我就是觉得划算才付的。", "What does 'deposit inflation' mean? I just paid because it seemed a good deal.", "'Cọc nở' là gì vậy? Mình thấy lời nên trả thôi."],
              ["懂了，原来要付完尾款才能抵一百。", "Got it; it only counts as 100 once the balance is paid.", "Hiểu rồi, hóa ra trả hết phần còn lại mới được trừ 100."],
              [
                ["定金五十抵一百，但只有按时付尾款才算数：{dish}。", "50 counts as 100, but only if you pay the balance on time: {dish}.", "Cọc 50 trừ 100, nhưng chỉ khi trả phần còn lại đúng hạn: {dish}."],
                ["就是说五十当一百用，前提是{dish}。", "It means 50 works as 100, on condition that {dish}.", "Nghĩa là 50 dùng như 100, với điều kiện {dish}."],
              ],
            ],
            [
              ["我付完定金了，然后呢？是不是等着收货就行？", "I've paid the deposit. Then what? Do I just wait for delivery?", "Mình trả cọc rồi, sau đó thì sao? Đợi nhận hàng là được à?"],
              ["还好你看了，我差点以为不用管了。", "Good thing you read it; I almost thought I didn't need to do anything.", "May cậu đọc, mình suýt tưởng không cần làm gì nữa."],
              [
                ["不行，还要付尾款：{dish}。", "No, you still pay the balance: {dish}.", "Không được, còn phải trả phần còn lại: {dish}."],
                ["还没完，{dish}，不付的话定金不退。", "Not done yet: {dish}. If you don't, the deposit isn't refunded.", "Chưa xong đâu, {dish}, không trả thì không hoàn cọc."],
              ],
            ],
          ],
          [
            [
              ["如果我到时候不想要了呢？定金能退吗？", "What if I don't want it by then? Can I get the deposit back?", "Nếu đến lúc đó mình không muốn nữa thì sao? Có hoàn cọc không?"],
              ["啊？那五十块就白花了……", "What? Then the fifty is wasted…", "Hả? Vậy năm mươi tệ mất trắng à…"],
              [
                ["不能，因为个人原因不付尾款，定金是不退的。", "No. If you don't pay the balance for personal reasons, the deposit isn't refunded.", "Không, vì lý do cá nhân không trả phần còn lại thì không hoàn cọc."],
                ["只有商家发不了货，才会全额退定金。", "Only if the seller can't ship is the deposit refunded in full.", "Chỉ khi người bán không giao được hàng mới hoàn toàn bộ cọc."],
              ],
            ],
            [
              ["十一月一号到三号……我那几天要考试，万一忘了怎么办？", "November 1st to 3rd… I have exams then. What if I forget?", "Mùng 1 đến mùng 3 tháng 11… mấy hôm đó mình thi, lỡ quên thì sao?"],
              ["好主意，你提醒我，我就放心了。", "Good idea; with you reminding me, I'm not worried.", "Ý hay, cậu nhắc mình là mình yên tâm."],
              [
                ["你在手机上定个闹钟吧，我也提醒你。", "Set an alarm on your phone; I'll remind you too.", "Cậu đặt báo thức trên điện thoại đi, mình cũng nhắc cậu."],
                ["要不先设置一个提醒，截止前一天再看一下。", "How about a reminder, and check again the day before the deadline.", "Hay đặt nhắc nhở trước, trước hạn một ngày xem lại."],
              ],
            ],
            [
              ["你觉得预售划算吗？", "Do you think pre-sales are a good deal?", "Cậu thấy đặt trước có lời không?"],
              ["嗯，便宜是有条件的。", "Mm, the discount comes with conditions.", "Ừm, rẻ là có điều kiện."],
              [
                ["划算是划算，但是规则很多，得记住时间。", "It's a good deal, but there are lots of rules; you have to remember the dates.", "Lời thì lời, nhưng luật nhiều lắm, phải nhớ thời gian."],
                ["要看情况，如果确定要买才值得付定金。", "It depends; a deposit is only worth it if you're sure you'll buy.", "Tùy trường hợp, chắc chắn mua thì mới đáng trả cọc."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["错过尾款怎么办", "Missing the balance payment", "Lỡ hạn trả phần còn lại"],
        bg: "chengdu_apartment_furnished",
        npc: CS,
        hot: ["phone", "shelf", "desk"],
        vocab: ["尾款", "定金", "个人原因", "规则", "理解", "例外"],
        mood: "apologetic",
        note: ["Ask for an exception without arguing: 想问一下有没有…的可能?", "Xin ngoại lệ mà không cãi: 想问一下有没有…的可能?"],
        prop: { type: "presale_deposit_timeline", prompt: ["小王 missed the balance window. Find the rule that applies before you ask customer service.", "小王 đã lỡ khung trả phần còn lại. Tìm luật áp dụng trước khi hỏi chăm sóc khách hàng."], goal: { mode: "missed" } },
        t: [
          [
            [
              ["您好，我是客服小陈，又是您呀！请问有什么可以帮您？", "Hello, Xiaochen from customer service. It's you again! How can I help?", "Xin chào, 客服小陈 đây, lại là bạn à! Tôi giúp gì được ạ?"],
              ["我查了一下，尾款时间确实已经过了。非常抱歉，按照规则定金是不退的。", "I've checked; the balance window has indeed passed. I'm very sorry: by the rules, the deposit isn't refunded.", "Tôi kiểm tra rồi, đúng là đã quá hạn trả phần còn lại. Rất xin lỗi, theo luật thì không hoàn cọc."],
              [
                ["我室友忘了付扫地机器人的尾款，想问一下定金还能退吗？", "My roommate forgot to pay the balance on a robot vacuum. Can the deposit still be refunded?", "Bạn cùng phòng mình quên trả phần còn lại của robot hút bụi, cho hỏi còn hoàn cọc được không?"],
                ["我知道规则是{dish}，但还是想问问有没有例外。", "I know the rule is that {dish}, but I'd like to ask if there's any exception.", "Mình biết luật là {dish}, nhưng vẫn muốn hỏi có ngoại lệ không."],
              ],
            ],
            [
              ["亲，您好！预售的订单有什么问题吗？", "Hi! Is there a problem with the pre-sale order?", "Chào bạn! Đơn đặt trước có vấn đề gì ạ?"],
              ["是的，过了截止时间订单就自动关闭了，真不好意思。", "Yes: once the deadline passes the order closes automatically. Really sorry.", "Vâng, quá hạn thì đơn tự động đóng, thật ngại quá."],
              [
                ["尾款截止时间过了，我室友没来得及付，订单还在吗？", "The balance deadline has passed and my roommate didn't pay in time. Is the order still there?", "Hết hạn trả phần còn lại, bạn mình chưa kịp trả, đơn còn không?"],
                ["是这样的，我室友错过了尾款，规则说{dish}，对吗？", "Well, my roommate missed the balance; the rules say {dish}, right?", "Chuyện là bạn mình lỡ hạn trả, luật nói {dish}, đúng không?"],
              ],
            ],
            [
              ["您好，请问是订单的问题，还是售后的问题？", "Hello, is this about an order or after-sales?", "Xin chào, cho hỏi là vấn đề đơn hàng hay hậu mãi ạ?"],
              ["我明白了。很遗憾，尾款时间过了以后就不能再付了。", "I see. Unfortunately, once the window closes the balance can't be paid.", "Tôi hiểu rồi. Rất tiếc, quá khung giờ thì không thể trả nữa."],
              [
                ["订单的问题。预售的尾款没付，现在还能补吗？", "The order. The pre-sale balance wasn't paid. Can it still be paid now?", "Vấn đề đơn hàng. Phần còn lại của đơn đặt trước chưa trả, giờ trả bù được không?"],
                ["是预售订单，我们错过了付尾款的时间。", "It's a pre-sale order; we missed the time to pay the balance.", "Là đơn đặt trước, bọn mình lỡ thời gian trả phần còn lại."],
              ],
            ],
          ],
          [
            [
              ["给您带来不便很抱歉。不过这个规则在下单页面上写清楚了。", "Sorry for the inconvenience. But this rule was written clearly on the order page.", "Xin lỗi vì sự bất tiện. Nhưng luật này đã ghi rõ trên trang đặt hàng."],
              ["谢谢理解。我们可以送您一张二十元的店铺优惠券，作为补偿。", "Thank you for understanding. We can give you a 20-yuan shop coupon to make up for it.", "Cảm ơn bạn đã thông cảm. Chúng tôi có thể tặng bạn một phiếu giảm giá 20 tệ của cửa hàng để bù đắp."],
              [
                ["我理解，是我们自己的原因，规则也写得很清楚。", "I understand; it was our own fault, and the rule was clear.", "Mình hiểu, là lỗi của bọn mình, luật cũng ghi rất rõ."],
                ["好吧，下次我们会注意时间的。", "OK, next time we'll watch the dates.", "Thôi được, lần sau bọn mình sẽ chú ý thời gian."],
              ],
            ],
            [
              ["您还有其他问题吗？", "Anything else I can help with?", "Bạn còn câu hỏi nào khác không ạ?"],
              ["可以的，以后预售页面上会有尾款提醒的开关。", "Yes: the pre-sale page will have a switch for balance reminders.", "Được ạ, sau này trang đặt trước sẽ có nút bật nhắc trả phần còn lại."],
              [
                ["想问一下，以后能不能在付尾款前发个提醒？", "Could you send a reminder before the balance is due in future?", "Cho hỏi, sau này có thể gửi nhắc trước khi trả phần còn lại không?"],
                ["没有了，就是希望提醒能更明显一点。", "No, I just hope the reminders could be more visible.", "Không còn, chỉ mong nhắc nhở rõ ràng hơn chút."],
              ],
            ],
            [
              ["实在抱歉，没能帮上忙。", "I'm really sorry I couldn't help.", "Thật xin lỗi vì không giúp được."],
              ["谢谢您的理解，祝您生活愉快！", "Thank you for understanding. Have a great day!", "Cảm ơn bạn đã thông cảm, chúc bạn vui vẻ!"],
              [
                ["没关系，你解释得很清楚，谢谢。", "That's OK, you explained it clearly. Thanks.", "Không sao, bạn giải thích rất rõ, cảm ơn."],
                ["不怪你，规则就是规则。", "It's not your fault; rules are rules.", "Không trách bạn, luật là luật."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["总结促销套路", "Summing up the sales tricks", "Tổng kết chiêu khuyến mãi"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["phone", "shelf", "mat"],
        vocab: ["套路", "冲动", "饥饿营销", "教训", "理性", "提醒"],
        mood: "apologetic",
        note: ["Comfort first, then the lesson: 别难过…，以后…", "An ủi trước, rồi rút bài học: 别难过…，以后…"],
        t: [
          [
            [
              ["唉，五十块定金就这么没了……我真是太冲动了。", "Sigh, fifty yuan of deposit, just gone… I was so impulsive.", "Haiz, năm mươi tệ tiền cọc cứ thế mất… mình bốc đồng quá."],
              ["嗯，你说得对，就当花五十块买了个教训。", "Mm, you're right. Call it fifty yuan for a lesson.", "Ừm, cậu nói đúng, coi như bỏ năm mươi tệ mua bài học."],
              [
                ["别难过，至少我们知道了预售的规则，以后会注意的。", "Don't be upset; at least we know how pre-sales work now. We'll be careful.", "Đừng buồn, ít nhất bọn mình biết luật đặt trước rồi, sau này sẽ chú ý."],
                ["没关系，五十块换一个教训，也不算太亏。", "It's OK; fifty for a lesson isn't too bad.", "Không sao, năm mươi tệ đổi lấy bài học, cũng không thiệt lắm."],
              ],
            ],
            [
              ["定金没退，我还收到一张二十块的券……感觉更亏了。", "No deposit back, and I got a twenty-yuan coupon… feels even worse.", "Không hoàn cọc, còn nhận được phiếu 20 tệ… cảm giác càng thiệt."],
              ["对！我差点又被券骗了。", "Right! I nearly fell for a coupon again.", "Đúng! Suýt nữa lại bị phiếu giảm giá lừa."],
              [
                ["那张券也是套路，让你再去买东西。不需要就别用。", "That coupon is another trick to get you shopping again. Don't use it if you don't need anything.", "Phiếu đó cũng là chiêu, để cậu lại đi mua đồ. Không cần thì đừng dùng."],
                ["别为了用券又乱买，那才是真的亏。", "Don't buy random stuff just to use the coupon; that's the real loss.", "Đừng vì dùng phiếu mà lại mua bừa, thế mới thật sự thiệt."],
              ],
            ],
            [
              ["这个月我们被多少套路骗过，你算算？", "Count how many tricks we fell for this month.", "Tháng này bọn mình bị bao nhiêu chiêu lừa, cậu đếm xem?"],
              ["哈哈，记性真好，一个不落。", "Ha, what a memory, didn't miss one.", "Haha, trí nhớ tốt thật, không sót cái nào."],
              [
                ["虚高的原价、限时秒杀、预售定金，三个了。", "Inflated original prices, flash sales, pre-sale deposits: three.", "Giá gốc bị đội lên, flash sale, cọc đặt trước, ba cái rồi."],
                ["原价五百九十九的锅，还有你的定金，至少两个。", "The 'was 599' pot and your deposit: at least two.", "Cái nồi 'giá gốc 599', còn cả tiền cọc của cậu, ít nhất hai."],
              ],
            ],
          ],
          [
            [
              ["主播总说“库存不多了”，是真的吗？", "The hosts always say 'stock is running low'. Is that true?", "Chủ live hay nói 'hàng không còn nhiều', có thật không?"],
              ["怪不得我每次一听就着急。", "No wonder I panic every time I hear it.", "Thảo nào lần nào nghe mình cũng sốt ruột."],
              [
                ["不一定，这叫饥饿营销，让人觉得不马上买就没了。", "Not necessarily. It's scarcity marketing: it makes you feel it'll be gone if you don't buy now.", "Chưa chắc, cái này gọi là marketing khan hiếm, khiến người ta thấy không mua ngay là hết."],
                ["有时候是真的，有时候只是为了让大家冲动下单。", "Sometimes it's true, sometimes it's just to make people order on impulse.", "Có lúc là thật, có lúc chỉ để mọi người đặt hàng bốc đồng."],
              ],
            ],
            [
              ["那我们以后定个规矩吧，你觉得呢？", "Let's set ourselves a rule from now on. What do you think?", "Vậy sau này mình đặt ra quy tắc đi, cậu thấy sao?"],
              ["好，贴在冰箱上！", "Great, we'll stick it on the fridge!", "Được, dán lên tủ lạnh!"],
              [
                ["好啊，超过一百块的东西，先放购物车，等一天再决定。", "Sure: anything over a hundred goes in the cart, and we wait a day before deciding.", "Được, đồ trên một trăm tệ thì để giỏ hàng trước, đợi một ngày rồi quyết."],
                ["付定金之前，先把尾款时间写在日历上。", "Before paying a deposit, write the balance date on the calendar.", "Trước khi trả cọc, ghi thời gian trả phần còn lại lên lịch."],
              ],
            ],
            [
              ["说真的，地上灰好多，扫地机器人还是挺需要的……", "Honestly, there's so much dust on the floor; we kind of need a robot vacuum…", "Nói thật, dưới sàn bụi nhiều lắm, robot hút bụi vẫn khá cần…"],
              ["好，这次我们慢慢比，不着急。", "OK, this time we'll compare slowly, no rush.", "Được, lần này mình từ từ so, không vội."],
              [
                ["那我们一起好好研究一下吸尘器，这次理性一点。", "Then let's research vacuums properly together, more rationally this time.", "Vậy bọn mình cùng nghiên cứu kỹ máy hút bụi, lần này lý trí hơn."],
                ["需要就买，不过先去店里试试，再比价格。", "If we need it, we buy, but let's try them in a store first, then compare prices.", "Cần thì mua, nhưng ra cửa hàng thử trước, rồi so giá."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["给公寓买吸尘器", "Buying a vacuum for the flat", "Mua máy hút bụi cho căn hộ"],
    summary: ["Month 5: the roommates need a vacuum. 小林 tries models in a store with 婷婷, learns to read specs with 阿杰, quizzes 主播小美 on warranty and battery, picks model B over the cheaper A, and splits the cost with 小王.", "Tháng 5: hai bạn cùng phòng cần máy hút bụi. 小林 thử máy ở cửa hàng với 婷婷, học đọc thông số với 阿杰, hỏi 主播小美 về bảo hành và pin, chọn mẫu B thay vì mẫu A rẻ hơn, rồi chia tiền với 小王."],
    events: [
      {
        id: "e1",
        title: ["在店里试吸尘器", "Trying vacuums in a store", "Thử máy hút bụi ở cửa hàng"],
        bg: "offline_home_goods_store",
        npc: TING,
        hot: ["vacuum", "tag", "shelf"],
        vocab: ["吸力", "续航", "噪音", "重量", "体验", "实物"],
        note: ["Report what you felt, specifically: 比我想象的…，而且…", "Kể cảm nhận cụ thể: 比我想象的…，而且…"],
        t: [
          [
            [
              ["你们要买吸尘器？来来，先在店里试试实物。你拿起来感觉怎么样？", "You're buying a vacuum? Come on, try the real thing in the store first. How does it feel in your hand?", "Các cậu định mua máy hút bụi à? Lại đây, thử đồ thật trong cửa hàng trước. Cầm lên thấy sao?"],
              ["对吧，网上只看图片，根本感觉不到重量。", "Right? Online you only see pictures; you can't feel the weight at all.", "Đúng không, trên mạng chỉ xem ảnh, chẳng cảm nhận được trọng lượng."],
              [
                ["比我想象的重一点，而且声音有点大。", "A bit heavier than I imagined, and quite loud.", "Nặng hơn mình tưởng, mà tiếng cũng hơi to."],
                ["挺轻的，吸力也不错，就是噪音有点大。", "Quite light with good suction, just a bit noisy.", "Khá nhẹ, lực hút cũng ổn, chỉ hơi ồn."],
              ],
            ],
            [
              ["这台是店里卖得最好的，你开一下，听听声音。", "This is the store's best-seller. Switch it on and listen.", "Cái này bán chạy nhất cửa hàng, cậu bật thử nghe tiếng xem."],
              ["我们宿舍楼隔音不好，噪音确实要考虑。", "Our building's soundproofing is bad; noise really matters.", "Tòa nhà bọn mình cách âm kém, tiếng ồn đúng là phải tính."],
              [
                ["吸力很强，可是声音太大了，晚上用会吵到邻居。", "Strong suction, but too loud; it'd bother the neighbours at night.", "Lực hút mạnh, nhưng tiếng to quá, tối dùng sẽ làm phiền hàng xóm."],
                ["声音还可以接受，我想知道它的续航有多久。", "The noise is acceptable; I want to know how long the battery lasts.", "Tiếng ồn chấp nhận được, mình muốn biết pin dùng được bao lâu."],
              ],
            ],
            [
              ["你看这两台，一台小一点，一台大一点。哪台更适合你们？", "Look at these two: one smaller, one bigger. Which suits you better?", "Cậu xem hai cái này, một cái nhỏ hơn, một cái to hơn. Cái nào hợp với các cậu hơn?"],
              ["有道理，房间小就不用买太大的。", "Makes sense; a small room doesn't need a big one.", "Có lý, phòng nhỏ thì không cần mua to quá."],
              [
                ["小的那台，我们房间不大，放在置物架旁边就行。", "The smaller one. Our room isn't big; it can go next to the shelf.", "Cái nhỏ, phòng bọn mình không lớn, để cạnh kệ là được."],
                ["小的更方便，不过我还想比较一下吸力。", "The small one's handier, but I still want to compare suction.", "Cái nhỏ tiện hơn, nhưng mình còn muốn so lực hút."],
              ],
            ],
          ],
          [
            [
              ["店里八百九十九，不便宜。你打算在这儿买吗？", "899 in the store; not cheap. Will you buy here?", "Ở cửa hàng 899, không rẻ. Cậu định mua ở đây không?"],
              ["线下体验，线上比价，你现在是老手了。", "Try it offline, compare online: you're a pro now.", "Trải nghiệm ngoài cửa hàng, so giá trên mạng, giờ cậu thành tay lão luyện rồi."],
              [
                ["先不买，我拍一下型号，回去查查参数和网上价格。", "Not yet. I'll photograph the model number and check the specs and online prices.", "Chưa mua, mình chụp lại mã sản phẩm, về tra thông số và giá trên mạng."],
                ["今天先体验一下，回去和小王商量再决定。", "Just trying today; I'll decide after talking to 小王.", "Hôm nay thử trước, về bàn với 小王 rồi quyết."],
              ],
            ],
            [
              ["要不要问问店员有没有活动？", "Should we ask the staff about promotions?", "Có muốn hỏi nhân viên có khuyến mãi không?"],
              ["好，我去问，你先拍价签。", "OK, I'll ask; you photograph the price tag.", "Được, mình đi hỏi, cậu chụp thẻ giá trước."],
              [
                ["可以问问，顺便问一下保修多久。", "Sure, and ask how long the warranty is.", "Hỏi thử được, tiện hỏi bảo hành bao lâu."],
                ["问问吧，不过有活动我也不会马上买。", "Let's ask, though even with a promotion I won't buy right away.", "Hỏi thử đi, nhưng có khuyến mãi mình cũng không mua ngay."],
              ],
            ],
            [
              ["试完了，你最在乎哪一点？", "Now that you've tried them, what matters most to you?", "Thử xong rồi, cậu quan tâm điểm nào nhất?"],
              ["记下来，回去比参数的时候用得上。", "Write it down; you'll need it when comparing specs.", "Ghi lại đi, về so thông số sẽ dùng tới."],
              [
                ["续航和噪音，我们晚上才有时间打扫。", "Battery life and noise; we only have time to clean at night.", "Thời lượng pin và tiếng ồn, bọn mình tối mới có thời gian dọn."],
                ["重量和吸力，太重了我拿不动。", "Weight and suction; if it's too heavy I can't carry it.", "Trọng lượng và lực hút, nặng quá mình không cầm nổi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["读懂参数", "Reading the specs", "Đọc hiểu thông số"],
        bg: "university_campus_cafe",
        npc: JIE,
        hot: ["laptop", "notebook", "phone"],
        vocab: ["参数", "功率", "续航", "滤网", "电池", "型号"],
        mood: "explaining",
        note: ["Interpret a number for your situation: …对我们来说够用了.", "Diễn giải con số theo hoàn cảnh của mình: …对我们来说够用了."],
        t: [
          [
            [
              ["参数表看得懂吗？续航二十五分钟和四十分钟，对你们来说差别大吗？", "Can you read the spec sheet? 25 minutes versus 40 minutes of runtime: does that matter much to you?", "Đọc bảng thông số hiểu không? Pin 25 phút với 40 phút, với các cậu khác nhau nhiều không?"],
              ["对，参数要放在自己的生活里看。", "Right: specs have to be read against your own life.", "Đúng, thông số phải đặt vào cuộc sống của mình mà xem."],
              [
                ["我们房间小，二十五分钟够用了，但是四十分钟更保险。", "Our room's small, so 25 is enough, but 40 is safer.", "Phòng bọn mình nhỏ, 25 phút là đủ, nhưng 40 phút chắc ăn hơn."],
                ["差别不小，打扫完房间和楼道，二十五分钟可能不够。", "Quite a difference: for the room and the hallway, 25 minutes might not be enough.", "Khác không ít, dọn xong phòng và hành lang, 25 phút có thể không đủ."],
              ],
            ],
            [
              ["很多人只看功率，觉得功率越大越好。你怎么看？", "Lots of people only look at wattage and think more is better. What do you think?", "Nhiều người chỉ nhìn công suất, thấy càng lớn càng tốt. Cậu thấy sao?"],
              ["说得好，参数要一起看，不能只看一个。", "Well said; read the specs together, not just one.", "Nói hay, thông số phải xem tổng thể, không chỉ nhìn một cái."],
              [
                ["不一定，功率大的噪音也大，还费电。", "Not necessarily: higher wattage means more noise and more power use.", "Chưa chắc, công suất lớn thì ồn hơn, còn tốn điện."],
                ["功率大吸力强，可是续航可能更短。", "Higher wattage means stronger suction, but maybe shorter runtime.", "Công suất lớn lực hút mạnh, nhưng pin có thể ngắn hơn."],
              ],
            ],
            [
              ["这两款型号只差一个字母，你看出区别了吗？", "The two model numbers differ by one letter. Can you see the difference?", "Hai mã sản phẩm chỉ khác một chữ cái, cậu thấy khác gì chưa?"],
              ["观察很仔细。很多区别就藏在小字里。", "Sharp. Lots of differences hide in the small print.", "Quan sát kỹ đấy. Nhiều khác biệt giấu trong chữ nhỏ."],
              [
                ["B款的电池可以单独更换，滤网还能水洗。", "Model B's battery can be replaced separately, and the filter is washable.", "Mẫu B pin thay riêng được, lưới lọc còn rửa được."],
                ["A款的电池换不了，坏了只能整台修。", "Model A's battery can't be swapped; if it dies the whole unit needs repair.", "Mẫu A pin không thay được, hỏng là phải sửa cả máy."],
              ],
            ],
          ],
          [
            [
              ["电池能不能换，为什么这么重要？", "Why does a replaceable battery matter so much?", "Pin thay được hay không, sao lại quan trọng vậy?"],
              ["对，这就是用长远的眼光看价格。", "Right: that's looking at price in the long run.", "Đúng, đó là nhìn giá về lâu dài."],
              [
                ["电池用两三年就会变差，能换的话就不用买新的。", "Batteries degrade after two or three years; if you can swap it you don't need a new machine.", "Pin dùng hai ba năm sẽ kém đi, thay được thì không cần mua máy mới."],
                ["能换电池的话，用得更久，算下来更省钱。", "With a swappable battery it lasts longer, so it saves money overall.", "Thay được pin thì dùng lâu hơn, tính ra tiết kiệm hơn."],
              ],
            ],
            [
              ["参数里有没有你看不懂的词？", "Any words in the specs you don't understand?", "Trong thông số có từ nào cậu không hiểu không?"],
              ["就是吸力的单位，数字越大吸力越强。", "It's the unit of suction; the bigger the number, the stronger.", "Là đơn vị lực hút, số càng lớn hút càng mạnh."],
              [
                ["这个“Pa”是什么意思？", "What does this 'Pa' mean?", "Chữ 'Pa' này nghĩa là gì?"],
                ["有，旁边这个单位我不太明白，你能解释一下吗？", "Yes, I don't get this unit here. Can you explain?", "Có, đơn vị bên cạnh mình không hiểu lắm, cậu giải thích được không?"],
              ],
            ],
            [
              ["看完参数，你现在倾向哪款？", "Having read the specs, which way are you leaning?", "Xem xong thông số, giờ cậu nghiêng về mẫu nào?"],
              ["先别急，问问直播间，再算一下总价。", "Don't rush; ask the livestream, then work out the total.", "Đừng vội, hỏi phòng live rồi tính tổng giá."],
              [
                ["倾向B款，不过它贵两百，我还要想想值不值。", "Leaning towards B, but it's 200 more; I need to think whether it's worth it.", "Nghiêng về B, nhưng đắt hơn 200, mình còn phải nghĩ có đáng không."],
                ["参数上B款更好，但我想先问问保修。", "On specs B is better, but I want to ask about the warranty first.", "Về thông số B tốt hơn, nhưng mình muốn hỏi bảo hành trước."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["在直播间问售后", "Asking about after-sales in the livestream", "Hỏi hậu mãi trong phòng live"],
        bg: "douyin_livestream_studio",
        npc: HOST,
        hot: ["screen", "mic", "box"],
        vocab: ["保修", "售后", "型号", "区别", "赠品", "正品"],
        mood: "explaining",
        note: ["A precise question gets a precise answer: name the model and the point.", "Câu hỏi chính xác sẽ có câu trả lời chính xác: nêu rõ mẫu và điểm cần hỏi."],
        t: [
          [
            [
              ["欢迎回到直播间！今天吸尘器专场，A款六百九十九，B款八百九十九，有问题打在公屏上！", "Welcome back to the stream! Vacuum special today: model A 699, model B 899. Put your questions on the screen!", "Chào mừng trở lại phòng live! Hôm nay chuyên đề máy hút bụi, mẫu A 699, mẫu B 899, có câu hỏi cứ gõ lên màn hình!"],
              ["这位宝子问得很专业！A款保修一年，B款保修两年，B款电池可以单独买。", "Very professional question! A has a one-year warranty, B two years, and B's battery can be bought separately.", "Bạn này hỏi chuyên nghiệp ghê! Mẫu A bảo hành một năm, mẫu B hai năm, pin mẫu B mua riêng được."],
              [
                ["主播，两款的保修一样吗？电池坏了能换吗？", "Host, are the two warranties the same? Can a dead battery be replaced?", "Chủ live ơi, bảo hành hai mẫu có giống nhau không? Pin hỏng thay được không?"],
                ["请问A款和B款除了价格，还有什么区别？", "Apart from price, how do A and B differ?", "Cho hỏi mẫu A và B ngoài giá ra còn khác gì?"],
              ],
            ],
            [
              ["宝子们，A款今天送一个床铺除螨头，B款送两个！还有问题吗？", "Everyone, A comes with a free mattress head today, B with two! Any questions?", "Các bạn ơi, mẫu A hôm nay tặng một đầu hút giường, mẫu B tặng hai! Còn câu hỏi không?"],
              ["问到点子上了，赠品是小事，保修才是大事。", "Right on the point: freebies are minor, warranty is what matters.", "Hỏi đúng trọng tâm rồi, quà tặng là chuyện nhỏ, bảo hành mới là chuyện lớn."],
              [
                ["赠品不重要，我想知道保修多久，售后在哪儿修。", "The freebies don't matter. I want to know the warranty and where repairs are done.", "Quà tặng không quan trọng, mình muốn biết bảo hành bao lâu, sửa ở đâu."],
                ["电池是不是可以单独更换？换一个多少钱？", "Can the battery be replaced on its own? How much is one?", "Pin có thay riêng được không? Thay một cục bao nhiêu tiền?"],
              ],
            ],
            [
              ["老粉又来啦！这次想看什么？", "A regular is back! What do you want to see this time?", "Fan cứng lại đến rồi! Lần này muốn xem gì?"],
              ["好嘞，我把两款的参数并排给大家看！", "Sure, I'll show both models' specs side by side!", "Được luôn, mình để thông số hai mẫu cạnh nhau cho mọi người xem!"],
              [
                ["想看看两款吸尘器的区别，特别是电池和保修。", "I want to see how the two vacuums differ, especially battery and warranty.", "Muốn xem hai máy hút bụi khác nhau thế nào, nhất là pin và bảo hành."],
                ["能不能对比一下A款和B款的续航？", "Could you compare A's and B's runtime?", "Có thể so sánh thời lượng pin mẫu A và B không?"],
              ],
            ],
          ],
          [
            [
              ["宝子还担心什么？是不是正品？", "Anything else worrying you? Whether it's genuine?", "Bạn còn lo gì nữa không? Có phải hàng chính hãng không?"],
              ["当然，我们是品牌授权店，可以查防伪码。", "Of course; we're an authorised brand shop and you can check the anti-counterfeit code.", "Tất nhiên, bọn mình là cửa hàng ủy quyền chính hãng, có thể tra mã chống giả."],
              [
                ["对，是品牌授权的吗？可以查真假吗？", "Yes: is it brand-authorised? Can I verify it?", "Đúng, có ủy quyền của hãng không? Kiểm tra thật giả được không?"],
                ["想确认一下是不是正品，有没有发票。", "I want to confirm it's genuine and that there's an invoice.", "Muốn xác nhận có phải hàng chính hãng không, có hóa đơn không."],
              ],
            ],
            [
              ["现在下单还送延保半年哦，要不要冲？", "Order now and you get six months' extra warranty. Going for it?", "Đặt bây giờ còn tặng thêm nửa năm bảo hành nhé, có chốt không?"],
              ["理解，想好了再来，链接不会跑。", "Understood; come back when you've decided, the link isn't going anywhere.", "Hiểu mà, nghĩ kỹ rồi quay lại, link không chạy đâu."],
              [
                ["谢谢主播，我先和室友商量一下。", "Thanks, I'll talk it over with my roommate first.", "Cảm ơn chủ live, mình bàn với bạn cùng phòng trước."],
                ["我想先比较一下其他平台的价格。", "I'd like to compare prices on other platforms first.", "Mình muốn so giá ở sàn khác trước."],
              ],
            ],
            [
              ["你觉得哪款更适合学生？", "Which do you think suits students better?", "Bạn thấy mẫu nào hợp với sinh viên hơn?"],
              ["说得很实在，大家可以参考这位宝子的想法。", "Very down-to-earth; everyone can take this viewer's view into account.", "Nói thực tế lắm, mọi người có thể tham khảo ý của bạn này."],
              [
                ["预算少的话A款，想用得久的话B款。", "A if the budget's tight, B if you want it to last.", "Ngân sách ít thì mẫu A, muốn dùng lâu thì mẫu B."],
                ["我觉得B款，保修长，电池还能换。", "I think B: longer warranty, and the battery can be replaced.", "Mình thấy mẫu B, bảo hành dài, pin còn thay được."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["贵两百值不值", "Is ¥200 more worth it?", "Đắt hơn 200 có đáng không"],
        bg: "university_campus_cafe",
        npc: JIE,
        hot: ["laptop", "notebook", "coffee"],
        vocab: ["性价比", "保修", "电池", "长期", "成本", "值得"],
        mood: "skeptical",
        note: ["Weigh it out loud: 虽然…贵…，但是…，算下来…", "Cân nhắc thành lời: 虽然…贵…，但是…，算下来…"],
        prop: { type: "platform_spec_comparator", prompt: ["Model A or model B? Compare warranty, battery and runtime, not just the price.", "Mẫu A hay mẫu B? So bảo hành, pin và thời lượng, không chỉ giá."], goal: { set: "vacuum", mode: "compare" } },
        t: [
          [
            [
              ["A款六百九十九，B款八百九十九。我故意问你：便宜的不香吗？你选哪个？", "A is 699, B is 899. Devil's advocate: isn't the cheap one great? Which do you pick?", "Mẫu A 699, mẫu B 899. Mình cố tình hỏi: rẻ không thơm à? Cậu chọn cái nào?"],
              ["理由很充分，我被你说服了。", "Solid reasons; you've convinced me.", "Lý do rất thuyết phục, mình bị cậu thuyết phục rồi."],
              [
                ["{dish}。虽然贵两百，但是算下来性价比更高。", "{dish}. It's 200 more, but overall it's better value.", "{dish}. Tuy đắt hơn 200, nhưng tính ra đáng tiền hơn."],
                ["我选{dish}，长期用的话更划算。", "I'd pick {dish}; over the long term it's the better deal.", "Mình chọn {dish}, dùng lâu dài thì lời hơn."],
              ],
            ],
            [
              ["两百块够吃好几顿火锅了，真的值吗？", "Two hundred buys several hotpot dinners. Really worth it?", "Hai trăm đủ ăn mấy bữa lẩu rồi, thật đáng không?"],
              ["哈哈，火锅输了。", "Ha, hotpot loses.", "Haha, lẩu thua rồi."],
              [
                ["值，{dish}，多用一年就回本了。", "Yes: {dish}; one extra year of use and it pays for itself.", "Đáng, {dish}, dùng thêm một năm là hòa vốn."],
                ["值得，{dish}，A款电池坏了只能换新的。", "Worth it: {dish}; when A's battery dies you need a new machine.", "Đáng, {dish}, pin mẫu A hỏng là phải mua máy mới."],
              ],
            ],
            [
              ["如果只看价格，肯定选A。你为什么不这么选？", "On price alone you'd obviously pick A. Why not?", "Nếu chỉ nhìn giá thì chắc chắn chọn A. Sao cậu không chọn vậy?"],
              ["这就是会算账的人。", "That's someone who can do the maths.", "Đây mới là người biết tính toán."],
              [
                ["因为{dish}，便宜的不一定省钱。", "Because {dish}; cheap doesn't always save money.", "Vì {dish}, rẻ chưa chắc tiết kiệm."],
                ["只看价格不全面，{dish}。", "Price alone is incomplete: {dish}.", "Chỉ nhìn giá thì không toàn diện, {dish}."],
              ],
            ],
          ],
          [
            [
              ["八百九十九，你一个人出吗？", "899: are you paying alone?", "899, cậu trả một mình à?"],
              ["对，一起用的东西一起出钱，很公平。", "Right: shared things, shared cost. Fair.", "Đúng, đồ dùng chung thì cùng góp tiền, công bằng."],
              [
                ["不，跟小王平摊，一人四百五左右。", "No, split with 小王, about 450 each.", "Không, chia đôi với 小王, mỗi người khoảng 450."],
                ["我们两个人一起用，打算AA。", "We both use it, so we'll go halves.", "Hai đứa cùng dùng, định chia đều."],
              ],
            ],
            [
              ["B款在哪个平台买？", "Which platform for model B?", "Mẫu B mua trên sàn nào?"],
              ["包邮加两年保修，京东确实不错。", "Free shipping plus two years' warranty; JD's good.", "Miễn ship thêm bảo hành hai năm, 京东 đúng là ổn."],
              [
                ["京东，包邮，售后也方便。", "JD: free shipping and easy after-sales.", "京东, miễn ship, hậu mãi cũng tiện."],
                ["我比了一下，京东的最终价格最低。", "I compared; JD's final price is the lowest.", "Mình so rồi, giá cuối của 京东 thấp nhất."],
              ],
            ],
            [
              ["你现在买东西，最先考虑什么？", "When you buy now, what do you consider first?", "Giờ mua đồ, cậu xét gì đầu tiên?"],
              ["从直播间小白到这样，你进步真大。", "From livestream newbie to this: huge progress.", "Từ 'gà mờ' phòng live đến giờ, cậu tiến bộ thật lớn."],
              [
                ["先考虑需不需要，再看质量和售后，最后看价格。", "Whether I need it, then quality and after-sales, and price last.", "Xét có cần không trước, rồi chất lượng và hậu mãi, cuối cùng mới đến giá."],
                ["长期用的成本，不只是今天付多少钱。", "The long-term cost, not just what I pay today.", "Chi phí dùng lâu dài, không chỉ hôm nay trả bao nhiêu."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["吸尘器到家了", "The vacuum arrives", "Máy hút bụi về nhà"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["vacuum", "mat", "shelf"],
        vocab: ["平摊", "转账", "打扫", "分工", "干净", "值得"],
        mood: "happy_delighted",
        note: ["Settle money between friends lightly: 我转给你…，你看一下.", "Chuyện tiền giữa bạn bè nói nhẹ nhàng: 我转给你…，你看一下."],
        t: [
          [
            [
              ["吸尘器到啦！你看，地垫下面这么多灰，一下就吸干净了！", "The vacuum's here! Look, all that dust under the mat, gone in one go!", "Máy hút bụi tới rồi! Cậu xem, dưới tấm thảm bao nhiêu bụi, hút một cái sạch bóng!"],
              ["收到！那以后打扫就有工具了。", "Got it! Now we've got the tool for cleaning.", "Nhận rồi! Vậy sau này dọn dẹp có dụng cụ rồi."],
              [
                ["太好了！一人四百五，我现在转账给你。", "Great! 450 each; I'll transfer my half now.", "Tuyệt quá! Mỗi người 450, mình chuyển khoản cho cậu luôn."],
                ["真干净！钱我们平摊，我转给你四百五。", "So clean! We split it; I'll send you 450.", "Sạch ghê! Tiền mình chia đôi, mình chuyển cậu 450."],
              ],
            ],
            [
              ["声音比店里那台小多了，晚上用也没问题。", "It's much quieter than the one in the store; fine to use at night.", "Tiếng nhỏ hơn cái ở cửa hàng nhiều, tối dùng cũng không sao."],
              ["嗯，这次买得一点都不后悔。", "Mm, no regrets about this one at all.", "Ừm, lần này mua không hối hận chút nào."],
              [
                ["对，我们比了这么久，选得值。", "Yes, we compared for so long, and it was worth it.", "Đúng, so sánh lâu vậy, chọn đáng lắm."],
                ["是啊，B款贵一点，但是用起来真的舒服。", "Yes, B cost a bit more, but it's really nice to use.", "Đúng vậy, mẫu B đắt hơn chút, nhưng dùng thật sự dễ chịu."],
              ],
            ],
            [
              ["你看，放在置物架旁边正好！怎么样？", "Look, it fits right next to the shelf! What do you think?", "Cậu xem, để cạnh kệ vừa khít! Thế nào?"],
              ["对，这个公寓越来越像家了。", "Yes, this flat feels more and more like home.", "Đúng, căn hộ này ngày càng giống nhà."],
              [
                ["正好！我们的房间终于又整齐又干净了。", "Perfect! Our room is finally tidy and clean.", "Vừa khít! Phòng bọn mình cuối cùng vừa gọn vừa sạch."],
                ["很合适，跟刚搬来的时候比，完全不一样了。", "Just right; totally different from when we moved in.", "Rất hợp, so với lúc mới dọn đến thì khác hẳn."],
              ],
            ],
          ],
          [
            [
              ["那我们怎么分工？一个星期打扫几次？", "So how do we split the chores? How many cleanings a week?", "Vậy mình phân công thế nào? Một tuần dọn mấy lần?"],
              ["成交！我先来，今天就把楼道也吸一下。", "Deal! I'll go first and do the hallway too today.", "Chốt! Mình làm trước, hôm nay hút luôn cả hành lang."],
              [
                ["一个星期两次，你周三，我周六，怎么样？", "Twice a week: you on Wednesdays, me on Saturdays. OK?", "Một tuần hai lần, cậu thứ Tư, mình thứ Bảy, được không?"],
                ["轮流吧，这周你，下周我。", "Let's take turns: you this week, me next week.", "Thay phiên đi, tuần này cậu, tuần sau mình."],
              ],
            ],
            [
              ["说真的，比起那个扫地机器人，这个更适合我们吧？", "Honestly, this suits us better than that robot vacuum, right?", "Nói thật, so với robot hút bụi kia, cái này hợp với bọn mình hơn nhỉ?"],
              ["哈哈，那五十块就当学费吧。", "Ha, call that fifty yuan tuition.", "Haha, năm mươi tệ đó coi như học phí."],
              [
                ["对，房间小，手持的更方便，也更便宜。", "Yes: the room's small, a handheld is handier and cheaper.", "Đúng, phòng nhỏ, loại cầm tay tiện hơn, lại rẻ hơn."],
                ["是啊，比较以后才知道什么最适合自己。", "Yes; only after comparing do you know what suits you.", "Đúng vậy, so sánh rồi mới biết cái gì hợp với mình nhất."],
              ],
            ],
            [
              ["这几个月你学了好多，下一步呢？", "You've learned a lot these months. What's next?", "Mấy tháng nay cậu học được nhiều lắm, bước tiếp theo thì sao?"],
              ["好主意，你写，我第一个看。", "Great idea; you write it, I'll be the first reader.", "Ý hay, cậu viết, mình là người đọc đầu tiên."],
              [
                ["我想把这些经验记下来，以后可以分享给别人。", "I want to write down what I've learned to share with others later.", "Mình muốn ghi lại những kinh nghiệm này, sau này chia sẻ cho người khác."],
                ["继续当一个聪明的买家，少花冤枉钱。", "Keep being a smart buyer and waste less money.", "Tiếp tục làm người mua thông minh, ít tốn tiền oan."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
