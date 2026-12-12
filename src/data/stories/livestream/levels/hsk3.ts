import type { ArcScenes } from "../author";
import { CS, HOST, WANG } from "../world";

/**
 * HSK 3 · 发现直播购物 (month 1). 小林 has just moved into a bare flat in Chengdu with 小王. A first
 * Douyin livestream, a first order, a first trip to the 快递驿站 and a first small mistake: a grey mat
 * instead of a pink one. Short, useful sentences about colours, prices, quantities and parcels.
 */
export const LS_HSK3: ArcScenes[] = [
  {
    id: "arc1",
    title: ["第一次看中国直播", "My first Chinese livestream", "Lần đầu xem livestream Trung Quốc"],
    summary: ["Friday evening in the new Chengdu flat: only a bed and a desk. 小王 shows 小林 a Douyin home-goods livestream, 主播小美 demonstrates ceramic cups, and 小林 places a first order.", "Tối thứ Sáu trong căn hộ mới ở Thành Đô: chỉ có giường và bàn. 小王 cho 小林 xem livestream đồ gia dụng trên Douyin, 主播小美 giới thiệu tách gốm, và 小林 đặt đơn đầu tiên."],
    events: [
      {
        id: "e1",
        title: ["空荡荡的房间", "An empty apartment", "Căn phòng trống trơn"],
        bg: "chengdu_apartment_bare",
        npc: WANG,
        hot: ["bed", "desk", "window"],
        vocab: ["房间", "桌子", "椅子", "杯子", "碗", "衣架", "需要", "买"],
        note: ["我们还需要… is the natural way to start a shopping list together.", "我们还需要… là cách tự nhiên để cùng nhau bắt đầu danh sách mua sắm."],
        t: [
          [
            [
              ["小林，我们的房间只有床和桌子，你觉得还需要买什么？", "Xiao Lin, our room only has a bed and a desk. What else do you think we need to buy?", "Tiểu Lâm, phòng mình chỉ có giường với bàn, cậu thấy còn cần mua gì?"],
              ["对，没有椅子真不方便。我们一起写下来吧。", "Right, no chair is really inconvenient. Let's write it down together.", "Đúng, không có ghế thật bất tiện. Mình cùng ghi lại đi."],
              [
                ["我们还需要杯子、碗和衣架。", "We still need cups, bowls and hangers.", "Mình còn cần cốc, bát và móc áo."],
                ["没有杯子，也没有衣架，要买一些。", "There are no cups and no hangers; we need to buy some.", "Không có cốc, cũng không có móc áo, phải mua một ít."],
              ],
            ],
            [
              ["你看，房间里东西太少了。你想先买什么？", "Look, there's too little in the room. What do you want to buy first?", "Cậu xem, trong phòng ít đồ quá. Cậu muốn mua gì trước?"],
              ["好主意，每天都要用的先买。", "Good idea. Buy the everyday things first.", "Ý hay, đồ dùng hằng ngày thì mua trước."],
              [
                ["先买杯子和碗吧，每天都要用。", "Cups and bowls first; we use them every day.", "Mua cốc và bát trước đi, ngày nào cũng dùng."],
                ["我想先买几个衣架，衣服没地方挂。", "I want a few hangers first; my clothes have nowhere to hang.", "Mình muốn mua mấy cái móc áo trước, quần áo không có chỗ treo."],
              ],
            ],
            [
              ["我们的房间有点空，除了床和桌子，还缺什么？", "Our room is a bit empty. Apart from the bed and desk, what's missing?", "Phòng mình hơi trống, ngoài giường và bàn ra còn thiếu gì?"],
              ["没错，我们列个清单，慢慢买。", "Exactly. Let's make a list and buy things bit by bit.", "Chính xác, mình lập danh sách rồi mua từ từ."],
              [
                ["还缺椅子、杯子和碗。", "We're still missing a chair, cups and bowls.", "Còn thiếu ghế, cốc và bát."],
                ["衣架也没有，我们需要买很多东西。", "No hangers either; we need to buy lots of things.", "Móc áo cũng không có, mình cần mua nhiều thứ lắm."],
              ],
            ],
          ],
          [
            [
              ["这些东西，你想去超市买，还是在网上买？", "Do you want to buy these at the supermarket or online?", "Mấy thứ này cậu muốn mua ở siêu thị hay mua trên mạng?"],
              ["网上买很方便，我晚上教你。", "Buying online is really convenient. I'll show you tonight.", "Mua trên mạng tiện lắm, tối nay mình chỉ cậu."],
              [
                ["我想在网上买，你可以教我吗？", "I'd like to buy online. Can you teach me?", "Mình muốn mua trên mạng, cậu dạy mình được không?"],
                ["网上买吧，听说比较便宜。", "Online, I heard it's cheaper.", "Mua trên mạng đi, nghe nói rẻ hơn."],
              ],
            ],
            [
              ["超市有点远，要不要在手机上买？", "The supermarket is a bit far. Shall we buy on the phone?", "Siêu thị hơi xa, hay mua trên điện thoại?"],
              ["行，我手机上有很多购物软件。", "Sure, I have lots of shopping apps on my phone.", "Được, điện thoại mình có nhiều ứng dụng mua sắm lắm."],
              [
                ["好啊，在手机上买吧，我不太会用。", "OK, let's buy on the phone. I'm not very good at it.", "Ừ, mua trên điện thoại đi, mình không rành lắm."],
                ["手机上买可以送到家吗？", "If we buy on the phone, can it be delivered home?", "Mua trên điện thoại có giao tận nhà không?"],
              ],
            ],
            [
              ["周末去商店，还是今天晚上在网上看看？", "Go to the shops at the weekend, or look online tonight?", "Cuối tuần đi cửa hàng hay tối nay xem trên mạng?"],
              ["那就今晚看，我给你介绍一个好办法。", "Tonight then. I'll introduce you to a good way.", "Vậy tối nay xem, mình giới thiệu cậu một cách hay."],
              [
                ["今天晚上在网上看看吧。", "Let's look online tonight.", "Tối nay xem trên mạng đi."],
                ["我想试试在网上买东西。", "I want to try buying things online.", "Mình muốn thử mua đồ trên mạng."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["什么是直播购物？", "What is a livestream?", "Mua sắm qua livestream là gì?"],
        bg: "chengdu_apartment_bare",
        npc: WANG,
        hot: ["phone", "desk"],
        vocab: ["直播", "主播", "手机", "购物车", "看", "喜欢", "介绍"],
        note: ["主播 is the host; asking 主播在做什么 shows you're following the stream.", "主播 là người dẫn; hỏi 主播在做什么 cho thấy bạn đang theo dõi buổi live."],
        t: [
          [
            [
              ["你看我手机，这是抖音直播。主播一边介绍东西，一边卖。", "Look at my phone, this is a Douyin livestream. The host introduces things and sells them at the same time.", "Cậu xem điện thoại mình, đây là livestream Douyin. Người dẫn vừa giới thiệu đồ vừa bán."],
              ["对，喜欢的话可以马上买。", "Right, if you like something you can buy it right away.", "Đúng, thích thì mua ngay được."],
              [
                ["主播在介绍什么？我想看看。", "What is the host introducing? I want to have a look.", "Người dẫn đang giới thiệu gì vậy? Mình muốn xem."],
                ["直播里可以直接买东西吗？", "Can you buy things directly in the livestream?", "Trong livestream mua đồ trực tiếp được à?"],
              ],
            ],
            [
              ["这个叫直播购物，主播在手机里给大家介绍东西。", "This is called livestream shopping: the host introduces things to everyone on the phone.", "Cái này gọi là mua sắm qua livestream, người dẫn giới thiệu đồ cho mọi người trên điện thoại."],
              ["对，看到喜欢的就点购物车。", "Yes, when you see something you like, tap the cart.", "Đúng, thấy thích thì bấm vào giỏ hàng."],
              [
                ["好有意思！怎么买呢？", "How interesting! How do you buy?", "Thú vị quá! Mua thế nào?"],
                ["主播介绍得很清楚，我喜欢。", "The host explains really clearly. I like it.", "Người dẫn giới thiệu rõ ràng ghê, mình thích."],
              ],
            ],
            [
              ["晚上很多人看直播买东西，你以前看过吗？", "Lots of people watch livestreams and shop in the evening. Have you watched one before?", "Buổi tối nhiều người xem livestream mua đồ lắm, trước đây cậu xem chưa?"],
              ["没关系，我们一起看，很简单。", "No problem, let's watch together. It's easy.", "Không sao, mình cùng xem, đơn giản lắm."],
              [
                ["没看过，你给我介绍一下吧。", "Never. Introduce it to me.", "Chưa xem bao giờ, cậu giới thiệu cho mình đi."],
                ["在我们国家看过，但是不太懂。", "I've seen them back in my country, but I don't really get them.", "Ở nước mình xem rồi, nhưng không hiểu lắm."],
              ],
            ],
          ],
          [
            [
              ["你看下面这个小车，就是购物车。点一下就能看到商品。", "See this little cart at the bottom? That's the shopping cart. Tap it and you'll see the products.", "Cậu xem chiếc xe nhỏ bên dưới, đó là giỏ hàng. Bấm vào là thấy sản phẩm."],
              ["对，先看看，不用马上买。", "Right, just look first; you don't have to buy right away.", "Đúng, xem trước đã, không cần mua ngay."],
              [
                ["我点一下购物车看看。", "I'll tap the cart and have a look.", "Mình bấm vào giỏ hàng xem thử."],
                ["购物车里有很多东西！", "There's so much in the cart!", "Trong giỏ hàng nhiều đồ quá!"],
              ],
            ],
            [
              ["想买的话，就点这个购物车。明白了吗？", "If you want to buy, tap this cart. Got it?", "Muốn mua thì bấm vào giỏ hàng này. Hiểu chưa?"],
              ["很好，你学得真快。", "Great, you learn fast.", "Tốt lắm, cậu học nhanh thật."],
              [
                ["明白了，点购物车就可以买。", "Got it: tap the cart and you can buy.", "Hiểu rồi, bấm giỏ hàng là mua được."],
                ["明白了，可是我想先看看主播介绍。", "Got it, but I want to watch the host's introduction first.", "Hiểu rồi, nhưng mình muốn xem người dẫn giới thiệu trước."],
              ],
            ],
            [
              ["主播说的东西都在购物车里，你喜欢哪个？", "Everything the host talks about is in the cart. Which one do you like?", "Đồ người dẫn nói đều ở trong giỏ hàng, cậu thích cái nào?"],
              ["杯子正好我们需要，等她介绍。", "We need cups anyway. Let's wait for her to introduce them.", "Cốc thì mình đang cần, đợi chị ấy giới thiệu."],
              [
                ["我喜欢那个杯子，很漂亮。", "I like those cups; they're pretty.", "Mình thích mấy cái cốc kia, đẹp lắm."],
                ["我想看看杯子，我们需要。", "I want to look at the cups; we need them.", "Mình muốn xem cốc, mình cần mà."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["第一次看产品演示", "The first product demonstration", "Lần đầu xem demo sản phẩm"],
        bg: "douyin_livestream_studio",
        npc: HOST,
        hot: ["cups", "screen", "live"],
        vocab: ["杯子", "颜色", "大小", "粉色", "白色", "漂亮", "可以", "有没有"],
        prop: { type: "douyin_livestream_room", prompt: ["Watch the cup demo, then post your question on the 公屏: can you make tea in them, and is there a pink one?", "Xem demo tách trà rồi gửi câu hỏi lên màn hình bình luận: pha trà được không, có màu hồng không?"], goal: { product: "cups", mode: "ask" } },
        note: ["有没有…的？ is the standard way to ask for another colour or size.", "有没有…的？ là cách hỏi chuẩn khi muốn màu hay cỡ khác."],
        t: [
          [
            [
              ["欢迎来到直播间！宝子们，看一下这款陶瓷茶杯，有问题可以打在公屏上！", "Welcome to the livestream! Everyone, take a look at these ceramic tea cups. Put any questions on the comment screen!", "Chào mừng đến phòng live! Mọi người xem bộ tách gốm này nhé, có câu hỏi thì gõ lên màn hình bình luận!"],
              ["看到这位宝子的问题了！可以泡茶，也有粉色的。", "I see this viewer's question! Yes, you can make tea, and there's pink too.", "Thấy câu hỏi của bạn này rồi! Pha trà được, cũng có màu hồng nhé."],
              [
                ["主播，{dish}", "Host, {dish}", "Chị ơi, {dish}"],
                ["这个杯子可以泡茶吗？有没有粉色的？", "Can these cups be used for tea? Is there a pink one?", "Cốc này pha trà được không? Có màu hồng không?"],
              ],
            ],
            [
              ["宝子们，今天给大家带来一款茶杯，大家可以看一下细节！", "Everyone, today I've brought you a tea cup. Have a look at the details!", "Mọi người ơi, hôm nay mang đến một mẫu tách trà, mọi người xem chi tiết nhé!"],
              ["好问题！粉色的有，泡茶也没问题。", "Good question! There's pink, and tea is no problem.", "Câu hỏi hay! Có màu hồng, pha trà cũng không vấn đề gì."],
              [
                ["主播，有粉色的吗？可以泡茶吗？", "Host, is there pink? Can I make tea in it?", "Chị ơi, có màu hồng không? Pha trà được không?"],
                ["这个杯子多大？有没有别的颜色？", "How big is this cup? Are there other colours?", "Cốc này to cỡ nào? Có màu khác không?"],
              ],
            ],
            [
              ["看这个白色的茶杯，很漂亮吧？大家想问什么就打在公屏上！", "Look at this white cup, pretty, right? Type whatever you want to ask on the comment screen!", "Xem tách trắng này, đẹp không? Muốn hỏi gì cứ gõ lên màn hình bình luận!"],
              ["有的有的，还有粉色和蓝色，泡茶很合适。", "Yes, there's also pink and blue, perfect for tea.", "Có chứ, còn màu hồng và xanh nữa, pha trà rất hợp."],
              [
                ["白色的很漂亮，有没有粉色的？", "The white is pretty. Is there a pink one?", "Màu trắng đẹp đó, có màu hồng không?"],
                ["这个可以泡茶吗？我想买粉色的。", "Can I make tea in it? I want a pink one.", "Cái này pha trà được không? Mình muốn mua màu hồng."],
              ],
            ],
          ],
          [
            [
              ["这款杯子大小刚好，一杯茶两百毫升。你喜欢粉色还是白色？", "This cup is just the right size: two hundred millilitres of tea. Do you like pink or white?", "Tách này cỡ vừa đẹp, một tách trà hai trăm ml. Bạn thích hồng hay trắng?"],
              ["粉色的卖得最好，眼光不错哦！", "Pink sells best. Good taste!", "Màu hồng bán chạy nhất, có mắt thẩm mỹ đó!"],
              [
                ["我喜欢粉色的，很漂亮。", "I like the pink one; it's pretty.", "Mình thích màu hồng, đẹp lắm."],
                ["粉色的吧，白色的也可以。", "Pink, I guess; white is OK too.", "Màu hồng đi, màu trắng cũng được."],
              ],
            ],
            [
              ["大小你们看，拿在手里刚刚好。你想要哪个颜色？", "Look at the size: just right in your hand. Which colour do you want?", "Mọi người xem kích cỡ, cầm vừa tay luôn. Bạn muốn màu nào?"],
              ["好嘞，粉色的给你留着！", "Sure, I'll keep a pink one for you!", "Được luôn, giữ cho bạn một bộ màu hồng!"],
              [
                ["我想要粉色的。", "I'd like pink.", "Mình muốn màu hồng."],
                ["粉色的，我房间里没有粉色的东西。", "Pink; I have nothing pink in my room.", "Màu hồng, trong phòng mình chưa có đồ màu hồng."],
              ],
            ],
            [
              ["三个颜色：粉色、白色、蓝色。宝子你选哪个？", "Three colours: pink, white, blue. Which do you choose?", "Ba màu: hồng, trắng, xanh. Bạn chọn màu nào?"],
              ["选得好，粉色的特别可爱！", "Good choice, pink is especially cute!", "Chọn hay lắm, màu hồng dễ thương ghê!"],
              [
                ["我选粉色的，谢谢主播！", "I choose pink. Thanks, host!", "Mình chọn màu hồng, cảm ơn chị!"],
                ["粉色的最漂亮，我选粉色。", "Pink is the prettiest. I choose pink.", "Màu hồng đẹp nhất, mình chọn hồng."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["第一个直播优惠", "The first discount", "Ưu đãi livestream đầu tiên"],
        bg: "chengdu_apartment_bare",
        npc: WANG,
        hot: ["phone", "lamp"],
        vocab: ["价格", "便宜", "贵", "原价", "优惠", "一个", "两个", "现在"],
        note: ["我们只需要… keeps a bargain from turning into a waste.", "我们只需要… giúp món hời không biến thành lãng phí."],
        t: [
          [
            [
              ["你看，原价三十九块，现在直播间只要十九块九！你想买一套还是两套？", "Look, originally 39 yuan, now only 19.9 in the livestream! Do you want one set or two?", "Cậu xem, giá gốc 39 tệ, giờ trong phòng live chỉ 19,9! Cậu muốn mua một bộ hay hai bộ?"],
              ["对，我们只有两个人，一套就够了。", "Right, there are only two of us. One set is enough.", "Đúng, mình chỉ có hai người, một bộ là đủ."],
              [
                ["买一套就够了，我们只需要两个杯子。", "One set is enough; we only need two cups.", "Mua một bộ là đủ, mình chỉ cần hai cái cốc."],
                ["很便宜，但是两套太多了。", "It's cheap, but two sets is too many.", "Rẻ thật, nhưng hai bộ thì nhiều quá."],
              ],
            ],
            [
              ["现在有优惠，十九块九一套，很多人一下买两套。你呢？", "There's a discount now, 19.9 a set, and lots of people buy two at once. You?", "Giờ đang ưu đãi, 19,9 một bộ, nhiều người mua liền hai bộ. Còn cậu?"],
              ["聪明，便宜也不要多买。", "Smart. Even if it's cheap, don't overbuy.", "Thông minh, rẻ cũng đừng mua nhiều."],
              [
                ["我买一个就好，便宜也不要多买。", "I'll just buy one; don't buy extra just because it's cheap.", "Mình mua một bộ thôi, rẻ cũng không nên mua nhiều."],
                ["一套两个杯子，我们用刚好。", "One set has two cups, just right for us.", "Một bộ hai cốc, mình dùng vừa đủ."],
              ],
            ],
            [
              ["原价三十九，现在一半价。买两套是不是更划算？", "Originally 39, now half price. Isn't buying two sets better value?", "Giá gốc 39, giờ còn một nửa. Mua hai bộ có lời hơn không?"],
              ["说得对，用不上的东西再便宜也是浪费。", "You're right. Something you won't use is a waste however cheap.", "Nói đúng, đồ không dùng tới thì rẻ mấy cũng phí."],
              [
                ["不用，我们只需要一套。", "No need, we only need one set.", "Không cần, mình chỉ cần một bộ."],
                ["两套用不完，一套就可以了。", "We'd never use two sets; one is fine.", "Hai bộ dùng không hết, một bộ là được rồi."],
              ],
            ],
          ],
          [
            [
              ["十九块九，你觉得贵不贵？", "19.9 yuan, do you think that's expensive?", "19,9 tệ, cậu thấy đắt không?"],
              ["对，比超市便宜多了。", "Right, much cheaper than the supermarket.", "Đúng, rẻ hơn siêu thị nhiều."],
              [
                ["不贵，比原价便宜一半。", "Not expensive; half the original price.", "Không đắt, rẻ hơn giá gốc một nửa."],
                ["很便宜，现在买很好。", "Very cheap; now's a good time to buy.", "Rẻ lắm, mua bây giờ là hợp lý."],
              ],
            ],
            [
              ["这个价格怎么样？", "How's this price?", "Giá này thế nào?"],
              ["那就现在买吧，优惠快结束了。", "Then let's buy now, the deal is ending soon.", "Vậy mua bây giờ đi, ưu đãi sắp hết rồi."],
              [
                ["价格很好，现在买吧。", "The price is good; let's buy now.", "Giá tốt đó, mua bây giờ đi."],
                ["不贵，一套十九块九可以。", "Not expensive; 19.9 a set is fine.", "Không đắt, một bộ 19,9 là được."],
              ],
            ],
            [
              ["你在你们国家买杯子贵吗？跟这个比呢？", "Are cups expensive back in your country? Compared with this?", "Ở nước cậu mua cốc có đắt không? So với cái này thì sao?"],
              ["哈哈，那这个真的很便宜。", "Ha, then this really is cheap.", "Haha, vậy cái này rẻ thật."],
              [
                ["差不多，但是这个更便宜。", "About the same, but this is cheaper.", "Cũng tương tự, nhưng cái này rẻ hơn."],
                ["我们那儿也不贵，可是没有这么漂亮。", "Not expensive back home either, but not this pretty.", "Bên mình cũng không đắt, nhưng không đẹp thế này."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["第一次成功下单", "Placing her first order", "Đặt đơn thành công lần đầu"],
        bg: "douyin_livestream_studio",
        npc: HOST,
        hot: ["cart", "cups", "timer"],
        vocab: ["下单", "付款", "地址", "数量", "订单", "完成", "收到"],
        mood: "happy_delighted",
        prop: { type: "douyin_livestream_room", prompt: ["Order one set of pink cups: pick the colour and quantity, check the Chengdu address, then pay.", "Đặt một bộ tách hồng: chọn màu và số lượng, kiểm tra địa chỉ Thành Đô rồi thanh toán."], goal: { product: "cups", mode: "buy", color: "粉色", qty: 1 } },
        note: ["我已经拍了 is how viewers tell the host they've ordered.", "我已经拍了 là cách người xem báo với người dẫn là đã đặt hàng."],
        t: [
          [
            [
              ["已经下单的宝子们，在公屏上说一声！", "Everyone who has ordered, say so on the comment screen!", "Bạn nào đặt rồi thì báo lên màn hình bình luận nhé!"],
              ["谢谢宝子！订单收到了，我们尽快发货！", "Thank you! Order received, we'll ship as soon as possible!", "Cảm ơn bạn! Đã nhận đơn, bên mình sẽ gửi hàng sớm nhất!"],
              [
                ["我已经拍了{dish}！", "I've ordered {dish}!", "Mình đặt rồi {dish}!"],
                ["我下单了，地址是成都的。", "I've placed my order; the address is in Chengdu.", "Mình đặt rồi, địa chỉ ở Thành Đô."],
              ],
            ],
            [
              ["付款完成的宝子，可以打“已拍”哦！", "If you've paid, type 'ordered'!", "Bạn nào thanh toán xong thì gõ 'đã đặt' nhé!"],
              ["好的，粉色茶杯一套，马上安排！", "OK, one set of pink cups, on it right away!", "Được rồi, một bộ tách hồng, sắp xếp ngay!"],
              [
                ["已拍！数量一套，粉色的。", "Ordered! Quantity one set, pink.", "Đã đặt! Số lượng một bộ, màu hồng."],
                ["我付款了，买了一套粉色的。", "I've paid; I bought one pink set.", "Mình thanh toán rồi, mua một bộ màu hồng."],
              ],
            ],
            [
              ["库存不多了！拍好的宝子，告诉主播你买了什么颜色！", "Stock is running low! If you've ordered, tell me what colour you got!", "Sắp hết hàng rồi! Bạn nào đặt xong thì nói cho chị biết mua màu gì nhé!"],
              ["粉色的，好眼光！订单已经完成啦。", "Pink, great taste! Your order is complete.", "Màu hồng, mắt thẩm mỹ tốt! Đơn hàng xong rồi nhé."],
              [
                ["我买了粉色的，已经付款了。", "I bought pink, and I've already paid.", "Mình mua màu hồng, đã thanh toán rồi."],
                ["粉色，一套，订单完成了！", "Pink, one set, order complete!", "Màu hồng, một bộ, đơn xong rồi!"],
              ],
            ],
          ],
          [
            [
              ["宝子，地址写清楚了吗？写错了就收不到哦。", "Did you write your address clearly? If it's wrong, you won't receive it.", "Bạn ghi rõ địa chỉ chưa? Ghi sai là không nhận được đâu nhé."],
              ["好的，收到快递记得给个好评！", "Great. When the parcel arrives, remember to leave a good review!", "Tốt lắm, nhận hàng rồi nhớ đánh giá tốt nhé!"],
              [
                ["写清楚了，我住在成都。", "It's clear; I live in Chengdu.", "Ghi rõ rồi, mình sống ở Thành Đô."],
                ["地址没问题，我检查过了。", "The address is fine; I checked it.", "Địa chỉ không vấn đề, mình kiểm tra rồi."],
              ],
            ],
            [
              ["成都的宝子，一般两三天就能收到。还有问题吗？", "For viewers in Chengdu, it usually arrives in two or three days. Any other questions?", "Bạn ở Thành Đô thì thường hai ba ngày là nhận được. Còn câu hỏi gì không?"],
              ["一般用快递驿站的取件码就可以拿。", "Usually you can collect it with the pickup code at the parcel station.", "Thường dùng mã nhận hàng ở trạm bưu kiện là lấy được."],
              [
                ["没有了，谢谢！怎么取快递呢？", "No, thanks! How do I collect the parcel?", "Hết rồi, cảm ơn! Lấy hàng thế nào ạ?"],
                ["两三天就到，太好了！", "Two or three days, great!", "Hai ba ngày là tới, tuyệt quá!"],
              ],
            ],
            [
              ["订单完成啦！你什么时候想收到？", "Order complete! When would you like to receive it?", "Đơn hàng xong rồi! Bạn muốn nhận khi nào?"],
              ["放心，周末前一定到。", "Don't worry, it'll definitely arrive before the weekend.", "Yên tâm, chắc chắn tới trước cuối tuần."],
              [
                ["越快越好，我们现在没有杯子。", "The sooner the better; we don't have cups now.", "Càng nhanh càng tốt, giờ mình chưa có cốc."],
                ["周末以前可以收到吗？", "Can I get it before the weekend?", "Trước cuối tuần nhận được không?"],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["给新家买东西", "Furnishing the apartment", "Sắm đồ cho nhà mới"],
    summary: ["The next weekend: a shopping list for the flat, a laundry basket chosen in 主播小美's livestream, a question on the 公屏, and the first parcels at the 快递驿站.", "Cuối tuần sau: danh sách đồ cho căn hộ, chọn giỏ đồ giặt trong phòng live của 主播小美, đặt câu hỏi trên màn hình bình luận và lấy bưu kiện đầu tiên ở trạm."],
    events: [
      {
        id: "e1",
        title: ["列购物清单", "Making a shopping list", "Lập danh sách mua sắm"],
        bg: "chengdu_apartment_bare",
        npc: WANG,
        hot: ["bed", "window", "desk"],
        vocab: ["垃圾桶", "衣架", "洗衣篮", "地垫", "收纳盒", "清单"],
        note: ["A short list (清单) keeps a livestream from deciding for you.", "Một danh sách ngắn giúp livestream không quyết định thay bạn."],
        t: [
          [
            [
              ["我们来列一个购物清单吧。房间里还缺什么？", "Let's make a shopping list. What's still missing in the room?", "Mình lập danh sách mua sắm đi. Trong phòng còn thiếu gì?"],
              ["好，我写上：垃圾桶、衣架、洗衣篮。", "OK, I'm writing: trash bin, hangers, laundry basket.", "Được, mình ghi: thùng rác, móc áo, giỏ đồ giặt."],
              [
                ["需要垃圾桶、衣架和洗衣篮。", "We need a trash bin, hangers and a laundry basket.", "Cần thùng rác, móc áo và giỏ đồ giặt."],
                ["先写垃圾桶，房间里没有。", "Write the trash bin first; there isn't one.", "Ghi thùng rác trước, trong phòng chưa có."],
              ],
            ],
            [
              ["床旁边空空的，地上也很凉。清单上写什么？", "It's empty by the bed and the floor is cold. What goes on the list?", "Cạnh giường trống trơn, sàn cũng lạnh. Ghi gì vào danh sách?"],
              ["地垫好主意，冬天会很冷。", "A floor mat, good idea. It gets cold in winter.", "Thảm trải sàn, ý hay, mùa đông lạnh lắm."],
              [
                ["写一个地垫，放在床旁边。", "Write a floor mat, to go by the bed.", "Ghi một tấm thảm, đặt cạnh giường."],
                ["我们需要地垫，还要收纳盒。", "We need a floor mat, and storage boxes too.", "Mình cần thảm, còn cần hộp đựng đồ nữa."],
              ],
            ],
            [
              ["衣服放哪儿？脏衣服放哪儿？你想想。", "Where do the clothes go? And the dirty clothes? Think about it.", "Quần áo để đâu? Đồ bẩn để đâu? Cậu nghĩ thử xem."],
              ["对，清单上加衣架和洗衣篮。", "Right, add hangers and a laundry basket to the list.", "Đúng rồi, thêm móc áo và giỏ đồ giặt vào danh sách."],
              [
                ["衣服用衣架，脏衣服放洗衣篮。", "Clothes on hangers, dirty clothes in a laundry basket.", "Quần áo dùng móc, đồ bẩn bỏ giỏ đồ giặt."],
                ["我们要买衣架和一个洗衣篮。", "We need hangers and a laundry basket.", "Mình phải mua móc áo và một cái giỏ đồ giặt."],
              ],
            ],
          ],
          [
            [
              ["清单写好了。这些东西我们都在直播间买吗？", "The list is done. Do we buy all of it in the livestream?", "Danh sách xong rồi. Mấy thứ này mình đều mua trong phòng live à?"],
              ["对，只买清单上的，别乱买。", "Right, only what's on the list. No random buys.", "Đúng, chỉ mua thứ trong danh sách, đừng mua lung tung."],
              [
                ["清单上的才买，别的不买。", "Only what's on the list; nothing else.", "Chỉ mua đồ trong danh sách, cái khác không mua."],
                ["先在直播间看看价格吧。", "Let's check the prices in the livestream first.", "Xem giá trong phòng live trước đã."],
              ],
            ],
            [
              ["一共五样东西，你觉得哪样最急？", "Five things altogether. Which is most urgent?", "Tổng cộng năm món, cậu thấy món nào gấp nhất?"],
              ["同意，洗衣篮先买，衣服都堆在床上了。", "Agreed, the basket first; the clothes are all piled on the bed.", "Đồng ý, mua giỏ đồ giặt trước, quần áo chất đầy trên giường rồi."],
              [
                ["洗衣篮最急，脏衣服没地方放。", "The laundry basket; dirty clothes have nowhere to go.", "Giỏ đồ giặt gấp nhất, đồ bẩn không có chỗ để."],
                ["垃圾桶和洗衣篮最急。", "The trash bin and the laundry basket.", "Thùng rác và giỏ đồ giặt gấp nhất."],
              ],
            ],
            [
              ["主播小美今晚有直播，我们看看有没有清单上的东西？", "主播小美 is live tonight. Shall we see if she has anything on our list?", "Tối nay 主播小美 có live, mình xem có đồ trong danh sách không?"],
              ["好，有合适的再买。", "OK, we'll buy only if something suits.", "Được, có cái phù hợp thì mua."],
              [
                ["好啊，我想看看洗衣篮。", "Sure, I want to see laundry baskets.", "Được đó, mình muốn xem giỏ đồ giặt."],
                ["可以，但是只看清单上的。", "OK, but only things on the list.", "Được, nhưng chỉ xem đồ trong danh sách."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["挑选洗衣篮", "Choosing a laundry basket", "Chọn giỏ đồ giặt"],
        bg: "douyin_livestream_studio",
        npc: HOST,
        hot: ["basket", "table", "ringlight"],
        vocab: ["大", "小", "颜色", "白色", "粉色", "合适", "选择"],
        prop: { type: "douyin_livestream_room", prompt: ["Pick the laundry basket that suits two people: the large size, in white or pink.", "Chọn giỏ đồ giặt hợp cho hai người: cỡ lớn, màu trắng hoặc hồng."], goal: { product: "basket", mode: "buy", qty: 1 } },
        note: ["合适 (suitable) is the key word when choosing for real needs, not looks alone.", "合适 (phù hợp) là từ khoá khi chọn theo nhu cầu thật, không chỉ vì đẹp."],
        t: [
          [
            [
              ["这款洗衣篮有大号和小号，白色和粉色。宝子们选哪个？", "This laundry basket comes in large and small, white and pink. Which do you choose?", "Giỏ đồ giặt này có cỡ lớn và nhỏ, màu trắng và hồng. Mọi người chọn cái nào?"],
              ["两个人用大号刚好，选得合适！", "Large is just right for two people. A suitable choice!", "Hai người dùng cỡ lớn là vừa, chọn hợp lý lắm!"],
              [
                ["我选{dish}，两个人用。", "I'll take {dish}, for two people.", "Mình chọn {dish}, cho hai người dùng."],
                ["大号的比较合适，我们是两个人。", "The large one suits us better; there are two of us.", "Cỡ lớn hợp hơn, tụi mình hai người."],
              ],
            ],
            [
              ["看，大号能放一个星期的衣服，小号适合一个人。你选择哪个？", "Look, the large one holds a week of clothes; the small suits one person. Which will you choose?", "Xem nè, cỡ lớn đựng được đồ cả tuần, cỡ nhỏ hợp cho một người. Bạn chọn cái nào?"],
              ["对，大号更实用。", "Right, the large one is more practical.", "Đúng, cỡ lớn thực dụng hơn."],
              [
                ["大号的，两个人一个星期刚好。", "The large one; just right for two people for a week.", "Cỡ lớn, hai người dùng một tuần là vừa."],
                ["我要大号，小号太小了。", "I want large; small is too small.", "Mình lấy cỡ lớn, cỡ nhỏ nhỏ quá."],
              ],
            ],
            [
              ["粉色的好看，白色的干净。大小也不一样哦。", "Pink looks nice, white looks clean. And the sizes differ.", "Màu hồng đẹp, màu trắng sạch sẽ. Kích cỡ cũng khác nhau nhé."],
              ["白色大号，好选择！", "White, large: good choice!", "Trắng cỡ lớn, lựa chọn tốt!"],
              [
                ["白色大号的，比较合适。", "The large white one suits best.", "Cỡ lớn màu trắng, phù hợp hơn."],
                ["我想要大号，颜色白色的吧。", "I'd like large, in white.", "Mình muốn cỡ lớn, màu trắng đi."],
              ],
            ],
          ],
          [
            [
              ["白色容易脏哦，你不怕吗？", "White gets dirty easily, aren't you worried?", "Màu trắng dễ bẩn đó, bạn không sợ à?"],
              ["哈哈，有道理，提手是粉色的，也很好看。", "Ha, fair enough. The handles are pink, so it's pretty too.", "Haha, có lý, quai cầm màu hồng nên cũng đẹp."],
              [
                ["不怕，脏了可以洗。", "No, I can wash it if it gets dirty.", "Không sợ, bẩn thì rửa được."],
                ["没关系，白色的看起来干净。", "It's fine; white looks clean.", "Không sao, màu trắng nhìn sạch sẽ."],
              ],
            ],
            [
              ["你房间里是什么颜色？跟洗衣篮配吗？", "What colour is your room? Does it go with the basket?", "Phòng bạn màu gì? Hợp với giỏ đồ giặt không?"],
              ["白色百搭，放哪儿都好看。", "White goes with everything; it looks good anywhere.", "Màu trắng dễ phối, để đâu cũng đẹp."],
              [
                ["房间是白色的，很配。", "The room is white; it matches.", "Phòng màu trắng, rất hợp."],
                ["我们的房间很简单，白色合适。", "Our room is simple; white suits it.", "Phòng tụi mình đơn giản, màu trắng hợp."],
              ],
            ],
            [
              ["大号的有一点重，你可以接受吗？", "The large one is a bit heavy. Is that OK?", "Cỡ lớn hơi nặng, bạn chấp nhận được không?"],
              ["放心，可以折叠，很方便。", "Don't worry, it folds; very handy.", "Yên tâm, gấp lại được, tiện lắm."],
              [
                ["可以，大一点更实用。", "Yes, bigger is more practical.", "Được, to hơn thì thực dụng hơn."],
                ["没问题，我们放在房间里不动。", "No problem, it'll just stay in the room.", "Không vấn đề, để trong phòng không di chuyển."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["在公屏上提问", "Asking in the comment section", "Đặt câu hỏi trên màn hình bình luận"],
        bg: "douyin_livestream_studio",
        npc: HOST,
        hot: ["screen", "basket", "mic"],
        vocab: ["可以", "适合", "问题", "回答", "材料", "两个人"],
        note: ["Short comments with 吗 get answered fastest on a busy 公屏.", "Bình luận ngắn có 吗 được trả lời nhanh nhất khi màn hình bình luận đông."],
        t: [
          [
            [
              ["公屏上问题好多啊！宝子们还有什么问题？我一个一个回答。", "So many questions on the screen! Any more? I'll answer them one by one.", "Màn hình bình luận nhiều câu hỏi quá! Mọi người còn câu hỏi gì không? Chị trả lời từng câu."],
              ["适合的，大号两个人用没问题！", "Yes, it suits; the large one is fine for two!", "Hợp chứ, cỡ lớn hai người dùng không vấn đề!"],
              [
                ["这个洗衣篮适合两个人用吗？", "Is this laundry basket suitable for two people?", "Giỏ đồ giặt này có hợp cho hai người dùng không?"],
                ["大号的可以放两个人的衣服吗？", "Can the large one hold two people's clothes?", "Cỡ lớn đựng được quần áo của hai người không?"],
              ],
            ],
            [
              ["有问题打在公屏上，主播都会回答！", "Type your questions on the screen; I'll answer them all!", "Có câu hỏi thì gõ lên màn hình, chị sẽ trả lời hết!"],
              ["是加厚塑料的，很结实。", "It's thick plastic, very sturdy.", "Là nhựa dày, rất chắc chắn."],
              [
                ["这个是什么材料的？", "What material is it?", "Cái này làm bằng chất liệu gì?"],
                ["请问这个洗衣篮结实吗？", "Excuse me, is this basket sturdy?", "Xin hỏi giỏ này có chắc không?"],
              ],
            ],
            [
              ["我看到有宝子在问发货，还有别的问题吗？", "I see someone asking about shipping. Other questions?", "Chị thấy có bạn hỏi về gửi hàng, còn câu hỏi khác không?"],
              ["可以折叠的，不用的时候很省地方。", "It folds, so it saves space when not in use.", "Gấp lại được, lúc không dùng rất tiết kiệm chỗ."],
              [
                ["这个洗衣篮可以折叠吗？", "Can this basket fold?", "Giỏ này gấp lại được không?"],
                ["小房间可以放吗？我们的房间不大。", "Will it fit a small room? Ours isn't big.", "Phòng nhỏ để được không? Phòng tụi mình không lớn."],
              ],
            ],
          ],
          [
            [
              ["你看别人也在问：包邮吗？什么时候发货？你知道答案吗？", "Look, others are asking: free shipping? When does it ship? Do you know?", "Bạn xem người khác cũng hỏi: miễn ship không? Khi nào gửi? Bạn biết câu trả lời không?"],
              ["对啦，你听得很认真！", "That's right, you listened carefully!", "Đúng rồi, bạn nghe kỹ ghê!"],
              [
                ["包邮，四十八小时内发货。", "Free shipping, ships within 48 hours.", "Miễn ship, gửi trong 48 giờ."],
                ["主播说了，直播间下单包邮。", "The host said orders in the livestream ship free.", "Chị nói rồi, đặt trong phòng live thì miễn ship."],
              ],
            ],
            [
              ["很多宝子问材料，我刚才怎么回答的？", "Many people asked about the material. What did I just answer?", "Nhiều bạn hỏi chất liệu, vừa rồi chị trả lời thế nào?"],
              ["记得真清楚，给你点个赞！", "You remembered it clearly. A like for you!", "Nhớ rõ ghê, tặng bạn một like!"],
              [
                ["加厚的塑料，可以折叠。", "Thick plastic, and it folds.", "Nhựa dày, gấp lại được."],
                ["你说是塑料的，很结实。", "You said it's plastic and very sturdy.", "Chị nói là nhựa, rất chắc."],
              ],
            ],
            [
              ["公屏上有人问可不可以退，你觉得重要吗？", "Someone asked whether it can be returned. Do you think that matters?", "Trên màn hình có người hỏi có trả hàng được không, bạn thấy quan trọng không?"],
              ["对，七天内可以退，放心买。", "Right, returns within seven days, so buy with confidence.", "Đúng, trong bảy ngày trả được, yên tâm mua."],
              [
                ["很重要，买错了可以退。", "Very; if I buy the wrong thing I can return it.", "Quan trọng lắm, mua nhầm thì trả được."],
                ["重要，我也想问这个问题。", "Yes, I wanted to ask that too.", "Quan trọng, mình cũng muốn hỏi câu đó."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["去快递驿站取件", "Collecting the first packages", "Đến trạm lấy bưu kiện"],
        bg: "neighborhood_courier_station",
        npc: WANG,
        hot: ["sign", "shelves", "parcel"],
        vocab: ["快递", "包裹", "到了", "取件", "打开", "带回来"],
        prop: { type: "courier_station_pickup", prompt: ["Enter the two pickup codes, find the parcels on the shelf and open them.", "Nhập hai mã nhận hàng, tìm bưu kiện trên kệ rồi mở ra."], goal: { mode: "pickup", parcels: ["cups", "basket"] } },
        note: ["The 取件码 (shelf-row-number) tells you exactly where your parcel sits.", "Mã nhận hàng (kệ-tầng-số) cho biết chính xác bưu kiện nằm ở đâu."],
        t: [
          [
            [
              ["快递到了！手机上有取件码，你找一下我们的包裹。", "The parcels are here! There's a pickup code on the phone; find our packages.", "Hàng tới rồi! Trên điện thoại có mã nhận hàng, cậu tìm bưu kiện của mình đi."],
              ["找到了！两个包裹，我们带回去吧。", "Found them! Two parcels; let's take them home.", "Tìm thấy rồi! Hai bưu kiện, mình mang về thôi."],
              [
                ["找到了，取件码是{dish}。", "Found them, the pickup codes are {dish}.", "Tìm thấy rồi, mã nhận hàng là {dish}."],
                ["两个包裹都在六号架上。", "Both parcels are on shelf six.", "Hai bưu kiện đều ở kệ số sáu."],
              ],
            ],
            [
              ["你取件的时候先看取件码，再找架子。找到了吗？", "When you collect, check the pickup code first, then find the shelf. Found it?", "Lúc lấy hàng xem mã trước, rồi tìm kệ. Thấy chưa?"],
              ["对，扫一下就取好了。", "Right, scan it and you're done.", "Đúng, quét một cái là lấy xong."],
              [
                ["找到了，在六号架第二层和第三层。", "Found them, on shelf six, rows two and three.", "Thấy rồi, ở kệ sáu tầng hai và tầng ba."],
                ["是这两个吧？上面有我的名字。", "These two, right? My name's on them.", "Là hai cái này phải không? Có tên mình trên đó."],
              ],
            ],
            [
              ["驿站人有点多，你记得取件码吗？", "The station is a bit busy. Do you remember the pickup code?", "Trạm hơi đông, cậu nhớ mã nhận hàng không?"],
              ["厉害，你一下就找到了！", "Impressive, you found it straight away!", "Giỏi quá, cậu tìm ra ngay!"],
              [
                ["记得，取件码在手机上，我已经找到了。", "Yes, it's on my phone and I've found them.", "Nhớ chứ, mã ở trên điện thoại, mình tìm thấy rồi."],
                ["六号架，我看到我们的包裹了。", "Shelf six; I can see our parcels.", "Kệ sáu, mình thấy bưu kiện của tụi mình rồi."],
              ],
            ],
          ],
          [
            [
              ["打开看看吧，杯子没问题吧？", "Open them up. Are the cups OK?", "Mở ra xem đi, cốc không sao chứ?"],
              ["太好了，带回去就能用。", "Great, we can use them as soon as we're home.", "Tốt quá, mang về là dùng được."],
              [
                ["杯子没问题，粉色的很漂亮。", "The cups are fine; the pink is lovely.", "Cốc không sao, màu hồng đẹp lắm."],
                ["都很好，洗衣篮也没坏。", "All good; the basket isn't broken either.", "Đều ổn, giỏ đồ giặt cũng không hỏng."],
              ],
            ],
            [
              ["要不要在这儿打开检查一下？", "Shall we open and check them here?", "Có nên mở ra kiểm tra ở đây không?"],
              ["好习惯，有问题马上能发现。", "Good habit; you'll spot problems right away.", "Thói quen tốt, có vấn đề là phát hiện ngay."],
              [
                ["好，在这儿打开看看。", "Yes, let's open them here.", "Được, mở ra xem ở đây."],
                ["打开吧，先检查再带回来。", "Open them; check first, then take them home.", "Mở đi, kiểm tra rồi mới mang về."],
              ],
            ],
            [
              ["东西都对吗？跟你买的一样吗？", "Is everything right? Same as what you bought?", "Đồ đúng hết chưa? Giống cái cậu mua không?"],
              ["好，那我们带回去吧。", "OK, let's take them home then.", "Được, vậy mình mang về thôi."],
              [
                ["一样，粉色杯子和白色洗衣篮。", "Yes: pink cups and a white basket.", "Giống, cốc hồng và giỏ trắng."],
                ["都对，杯子和洗衣篮都到了。", "All correct; the cups and basket are both here.", "Đúng hết, cốc và giỏ đều tới rồi."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["第一次买错东西", "A small shopping mistake", "Lần đầu mua nhầm"],
    summary: ["A few days later the floor mat arrives grey, not pink. 小林 checks the order, messages 客服小陈 with a photo, and decides with 小王 whether to return it.", "Vài ngày sau, tấm thảm tới màu xám chứ không phải hồng. 小林 kiểm tra đơn, nhắn 客服小陈 kèm ảnh và cùng 小王 quyết định có trả hàng không."],
    events: [
      {
        id: "e1",
        title: ["颜色买错了", "The wrong colour", "Nhầm màu rồi"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["mat", "basket", "cups"],
        vocab: ["错了", "颜色", "灰色", "粉色", "检查", "订单"],
        mood: "surprised",
        note: ["我检查一下订单 — check the order before blaming anyone.", "我检查一下订单: kiểm tra đơn trước khi trách ai."],
        t: [
          [
            [
              ["咦，你买的地垫不是粉色的吗？怎么是灰色的？", "Huh, didn't you buy a pink mat? Why is it grey?", "Ơ, cậu mua thảm màu hồng mà? Sao lại là màu xám?"],
              ["好，你先看看订单上写的是什么。", "OK, check what the order says first.", "Được, cậu xem đơn hàng ghi gì trước đã."],
              [
                ["颜色错了！我检查一下订单。", "Wrong colour! Let me check the order.", "Sai màu rồi! Mình kiểm tra đơn đã."],
                ["我买的是粉色的，我看看订单。", "I bought pink; let me look at the order.", "Mình mua màu hồng mà, để mình xem đơn."],
              ],
            ],
            [
              ["这个灰色的地垫是你的吗？", "Is this grey mat yours?", "Tấm thảm xám này của cậu à?"],
              ["那可能是发错了，查一下订单吧。", "Then they may have sent the wrong one. Check the order.", "Vậy có thể gửi nhầm rồi, kiểm tra đơn đi."],
              [
                ["是我的，但是我买的是粉色。", "It's mine, but I bought pink.", "Của mình, nhưng mình mua màu hồng."],
                ["是，可是颜色不对。", "Yes, but the colour is wrong.", "Đúng, nhưng màu không đúng."],
              ],
            ],
            [
              ["打开了！地垫……是灰色的？", "It's open! The mat is… grey?", "Mở ra rồi! Tấm thảm… màu xám à?"],
              ["别着急，先检查订单。", "Don't worry, check the order first.", "Đừng vội, kiểm tra đơn trước."],
              [
                ["怎么是灰色的？我要的是粉色。", "Why is it grey? I wanted pink.", "Sao lại màu xám? Mình muốn màu hồng mà."],
                ["颜色不对，我看一下订单。", "The colour's wrong; let me look at the order.", "Màu không đúng, mình xem đơn một chút."],
              ],
            ],
          ],
          [
            [
              ["订单上写的是什么颜色？", "What colour does the order say?", "Đơn hàng ghi màu gì?"],
              ["那就是商家发错了，不是你的问题。", "Then the seller sent the wrong one. Not your fault.", "Vậy là người bán gửi nhầm, không phải lỗi của cậu."],
              [
                ["订单上写的是粉色。", "The order says pink.", "Đơn hàng ghi màu hồng."],
                ["我检查了，订单是粉色的。", "I checked: the order is pink.", "Mình kiểm tra rồi, đơn là màu hồng."],
              ],
            ],
            [
              ["你是不是点错了？看看订单。", "Did you tap the wrong one? Look at the order.", "Có phải cậu bấm nhầm không? Xem đơn đi."],
              ["好，那就要联系客服了。", "OK, then we need to contact customer service.", "Được, vậy phải liên hệ chăm sóc khách hàng rồi."],
              [
                ["没点错，订单上是粉色。", "I didn't; the order says pink.", "Không bấm nhầm, đơn ghi màu hồng."],
                ["我看了，我买的就是粉色。", "I looked; I definitely bought pink.", "Mình xem rồi, mình mua đúng màu hồng."],
              ],
            ],
            [
              ["订单和东西一样吗？", "Do the order and the item match?", "Đơn hàng và món đồ có giống nhau không?"],
              ["那我们告诉客服吧。", "Then let's tell customer service.", "Vậy mình báo cho chăm sóc khách hàng đi."],
              [
                ["不一样，订单是粉色，东西是灰色。", "No: the order says pink, the item is grey.", "Không giống, đơn màu hồng, đồ màu xám."],
                ["不一样，他们发错颜色了。", "No, they sent the wrong colour.", "Không giống, họ gửi nhầm màu rồi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["联系客服小陈", "Contacting customer service", "Liên hệ 客服小陈"],
        bg: "chengdu_apartment_furnished",
        npc: CS,
        hot: ["mat", "phone"],
        vocab: ["客服", "照片", "发给", "告诉", "怎么", "问题"],
        mood: "apologetic",
        note: ["Order number + photo: the two things 客服 always asks for.", "Mã đơn + ảnh: hai thứ chăm sóc khách hàng luôn hỏi."],
        t: [
          [
            [
              ["您好，我是客服小陈，请问有什么可以帮您？", "Hello, I'm Xiaochen from customer service. How can I help you?", "Xin chào, tôi là 客服小陈, tôi có thể giúp gì cho bạn?"],
              ["收到，我看一下订单，请稍等。", "Got it, let me look at the order. One moment.", "Đã nhận, tôi xem đơn hàng, vui lòng đợi chút."],
              [
                ["你好，我买的是粉色地垫，收到的是灰色的。", "Hi, I bought a pink mat but got a grey one.", "Chào bạn, mình mua thảm màu hồng nhưng nhận được màu xám."],
                ["你好，地垫颜色不对，我发给你照片。", "Hi, the mat's the wrong colour. I'll send you a photo.", "Chào bạn, thảm sai màu, mình gửi ảnh cho bạn."],
              ],
            ],
            [
              ["您好，请问遇到什么问题了？", "Hello, what problem have you run into?", "Xin chào, bạn gặp vấn đề gì vậy?"],
              ["非常抱歉，麻烦您把订单号发给我。", "I'm very sorry. Please send me the order number.", "Rất xin lỗi, phiền bạn gửi mã đơn cho tôi."],
              [
                ["颜色发错了，我要粉色，你们发了灰色。", "Wrong colour: I wanted pink, you sent grey.", "Gửi nhầm màu rồi, mình muốn hồng, bên bạn gửi xám."],
                ["你好，地垫的颜色有问题。", "Hi, there's a problem with the mat's colour.", "Chào bạn, màu thảm có vấn đề."],
              ],
            ],
            [
              ["亲，您好！小陈在线，请问怎么了？", "Hi dear! Xiaochen online. What's the matter?", "Chào bạn thân mến! 小陈 đang trực, có chuyện gì vậy?"],
              ["不好意思给您添麻烦了，我马上查。", "Sorry for the trouble; I'll check right away.", "Xin lỗi đã làm phiền bạn, tôi kiểm tra ngay."],
              [
                ["我收到的地垫是灰色的，不是粉色。", "The mat I got is grey, not pink.", "Thảm mình nhận là màu xám, không phải hồng."],
                ["你们发错了，我告诉你订单号。", "You sent the wrong one; I'll give you the order number.", "Bên bạn gửi nhầm, mình báo mã đơn cho bạn."],
              ],
            ],
          ],
          [
            [
              ["可以麻烦您发一张照片给我吗？", "Could you please send me a photo?", "Phiền bạn gửi cho tôi một tấm ảnh được không?"],
              ["收到照片了，确实是我们发错了，真抱歉。", "Photo received. It really was our mistake. So sorry.", "Đã nhận ảnh, đúng là bên tôi gửi nhầm, thật xin lỗi."],
              [
                ["好的，我现在拍照片发给你。", "OK, I'll take a photo and send it now.", "Được, mình chụp ảnh gửi bạn ngay."],
                ["可以，照片和订单号都发给你。", "Sure, I'll send the photo and order number.", "Được, gửi bạn cả ảnh và mã đơn."],
              ],
            ],
            [
              ["请告诉我订单号，再发一张地垫的照片。", "Please tell me the order number and send a photo of the mat.", "Vui lòng cho tôi mã đơn và gửi một ảnh của tấm thảm."],
              ["好的，我们看到了，确实是灰色。", "OK, we can see it. It's indeed grey.", "Vâng, chúng tôi thấy rồi, đúng là màu xám."],
              [
                ["订单号发给你了，照片也发了。", "I've sent the order number and the photo.", "Mình gửi mã đơn rồi, ảnh cũng gửi rồi."],
                ["好，我先发照片，再发订单号。", "OK, photo first, then the order number.", "Được, mình gửi ảnh trước rồi gửi mã đơn."],
              ],
            ],
            [
              ["您想怎么处理呢？换货还是退货？", "How would you like to handle it? Exchange or return?", "Bạn muốn xử lý thế nào? Đổi hàng hay trả hàng?"],
              ["没问题，您考虑好了告诉我。", "No problem, tell me once you've decided.", "Không vấn đề, bạn suy nghĩ xong thì báo tôi."],
              [
                ["我想想，一会儿告诉你。", "Let me think; I'll tell you in a bit.", "Để mình nghĩ, lát nữa báo bạn."],
                ["我先问一下室友，再告诉你。", "I'll ask my roommate first, then tell you.", "Mình hỏi bạn cùng phòng trước rồi báo bạn."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["决定退货还是留下", "Deciding whether to return it", "Trả hàng hay giữ lại"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["mat", "bed", "trash"],
        vocab: ["退货", "退款", "可以", "需要", "决定", "如果"],
        note: ["如果…就… lays out a decision clearly: 如果颜色配，就留下。", "如果…就… trình bày quyết định rõ ràng: nếu màu hợp thì giữ lại."],
        t: [
          [
            [
              ["七天内可以退货，退款也很快。你决定退还是留下？", "You can return it within seven days, and refunds are quick. Are you returning it or keeping it?", "Trong bảy ngày trả hàng được, hoàn tiền cũng nhanh. Cậu quyết định trả hay giữ?"],
              ["我也觉得灰色跟房间挺配的。", "I think grey goes well with the room too.", "Mình cũng thấy màu xám khá hợp với phòng."],
              [
                ["我决定留下，灰色跟房间很配。", "I'll keep it; grey goes well with the room.", "Mình quyết định giữ lại, màu xám hợp với phòng."],
                ["如果退货太麻烦，我就留下吧。", "If returning is a hassle, I'll just keep it.", "Nếu trả hàng phiền quá thì mình giữ lại."],
              ],
            ],
            [
              ["你看，灰色放在床旁边，也不错吧？", "Look, the grey by the bed isn't bad, is it?", "Cậu xem, màu xám để cạnh giường cũng được đó chứ?"],
              ["对，灰色不容易脏，很实用。", "Right, grey doesn't show dirt; very practical.", "Đúng, màu xám ít thấy bẩn, rất thực dụng."],
              [
                ["不错，我决定不退了。", "Not bad. I've decided not to return it.", "Được đó, mình quyết định không trả nữa."],
                ["还可以，灰色也很好看。", "It's fine; grey looks nice too.", "Cũng được, màu xám cũng đẹp."],
              ],
            ],
            [
              ["如果你要退货，需要拍照片、寄回去。你想退吗？", "If you return it, you need photos and to send it back. Do you want to?", "Nếu trả hàng thì phải chụp ảnh, gửi lại. Cậu muốn trả không?"],
              ["好，省时间，也挺好看的。", "OK, saves time, and it looks nice.", "Được, đỡ mất thời gian, cũng đẹp mà."],
              [
                ["不退了，灰色我也喜欢。", "No, I like grey too.", "Không trả nữa, màu xám mình cũng thích."],
                ["我需要地垫，就留下吧。", "I need a mat, so I'll keep it.", "Mình cần thảm, giữ lại đi."],
              ],
            ],
          ],
          [
            [
              ["那你要告诉客服吗？", "Then will you tell customer service?", "Vậy cậu có báo chăm sóc khách hàng không?"],
              ["对，说清楚，以后有问题好处理。", "Yes, be clear; easier to deal with later if there's a problem.", "Đúng, nói rõ ràng, sau này có vấn đề dễ xử lý."],
              [
                ["要，我告诉她我不退货了。", "Yes, I'll tell her I'm not returning it.", "Có, mình báo chị ấy là không trả hàng."],
                ["我会告诉客服，我决定留下。", "I'll tell customer service I've decided to keep it.", "Mình sẽ báo chăm sóc khách hàng là mình giữ lại."],
              ],
            ],
            [
              ["下次买东西，你会怎么做？", "Next time you buy something, what will you do?", "Lần sau mua đồ cậu sẽ làm thế nào?"],
              ["很好，这次学到了。", "Great, you've learned something this time.", "Tốt lắm, lần này học được rồi."],
              [
                ["下次收到就马上检查颜色。", "Next time I'll check the colour as soon as it arrives.", "Lần sau nhận hàng là kiểm tra màu ngay."],
                ["我会先看订单，再打开包裹。", "I'll read the order first, then open the parcel.", "Mình sẽ xem đơn trước rồi mới mở bưu kiện."],
              ],
            ],
            [
              ["客服说可以退一点钱，你要吗？", "Customer service says they can refund a little. Do you want it?", "Chăm sóc khách hàng nói có thể hoàn lại một ít tiền, cậu lấy không?"],
              ["对啊，是他们发错了，要一点补偿很正常。", "Right, they made the mistake; a little compensation is normal.", "Đúng vậy, họ gửi nhầm, nhận chút bồi thường là bình thường."],
              [
                ["要，他们发错了，退一点钱可以。", "Yes, they sent the wrong one; a small refund is fair.", "Có, họ gửi nhầm, hoàn một ít tiền là được."],
                ["可以，退一点钱，我留下地垫。", "Sure, refund a little and I'll keep the mat.", "Được, hoàn chút tiền, mình giữ thảm."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
