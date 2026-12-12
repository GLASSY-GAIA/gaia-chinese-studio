import type { ArcScenes } from "../author";
import { JIE, LIU, PROF, WANG, ZHOU } from "../world";

/**
 * HSK 8 · 传承、转型与街头美食的未来. 老周's family noodle shop faces a rent rise and no willing
 * heir: an oral-history recording, the tacit knowledge of red oil, a nephew's plan to modernise and
 * the ethics of filming people at their lowest. Then the wider street: vendor regulation,
 * standardised food streets, algorithms, delivery commissions and a digital archive.
 */
export const SC_HSK8: ArcScenes[] = [
  {
    id: "arc1",
    title: ["传承与转型：一家老面馆的故事", "Heritage and change: the story of an old noodle shop", "Kế thừa và chuyển mình: chuyện một quán mì cũ"],
    summary: ["Three generations of 老周's noodles, a lease that may not be renewed, the knowledge that lives only in his hands, and what a documentary may or may not show.", "Ba đời mì nhà 老周, hợp đồng thuê có thể không được gia hạn, tri thức chỉ nằm trong đôi tay ông, và điều một bộ phim tài liệu được và không được chiếu."],
    events: [
      {
        id: "e1",
        title: ["面馆可能要关门了", "The noodle shop may close", "Quán mì có thể phải đóng cửa"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["sign", "pot", "stool"],
        vocab: ["租金", "续约", "接班人", "经营压力", "去留", "无奈"],
        mood: "explaining",
        note: ["Comfort without false promises: name the difficulty, then offer a concrete, modest help.", "An ủi mà không hứa suông: gọi tên khó khăn, rồi đề nghị một sự giúp đỡ cụ thể, vừa phải."],
        wrong: ["关就关嘛，反正附近还有很多面馆。", "So it closes; there are plenty of noodle shops nearby anyway.", "Đóng thì đóng, dù sao gần đây còn nhiều quán mì."],
        sichuan: ["房东说明年租金要涨一半，我儿子又不想接班。三代人的面馆，说不定就要在我手上关了哦。", "The landlord says rent goes up by half next year, and my son doesn't want to take over. Three generations of noodles might end with me.", "Chủ nhà nói sang năm tiền thuê tăng một nửa, con trai tôi lại không muốn nối nghiệp. Quán mì ba đời, có khi đến tay tôi thì đóng cửa."],
        t: [
          [
            [
              ["你又来了，坐。房东说明年租金涨一半，不续约就得搬。儿子在上海做设计，不想接班。三代人的面馆，可能就到我这儿了。", "You're back again; sit down. The landlord says rent rises by half next year; if I don't renew, I move. My son designs in Shanghai and doesn't want to take over. Three generations, and it may end with me.", "Cháu lại đến rồi, ngồi đi. Chủ nhà nói sang năm tiền thuê tăng một nửa, không gia hạn thì phải dọn. Con trai làm thiết kế ở Thượng Hải, không muốn nối nghiệp. Quán ba đời, có lẽ đến tôi là hết."],
              ["谢谢你，有人愿意听，心里就没那么堵了。", "Thank you. With someone listening, it doesn't weigh so heavily.", "Cảm ơn cháu, có người chịu nghe thì lòng cũng bớt nghẹn."],
              [
                ["这种无奈我能理解。您愿意的话，我们可以先把面馆的故事记录下来，至少不让它消失。", "I understand how helpless that feels. If you're willing, we could record the shop's story first, so at least it won't vanish.", "Cháu hiểu sự bất lực này. Nếu chú muốn, mình có thể ghi lại câu chuyện của quán trước, ít nhất không để nó biến mất."],
                ["经营压力这么大，还要面对去留的问题，太不容易了。有什么我能帮上忙的吗？", "Such business pressure, plus the question of staying or going; that's really hard. Is there anything I can help with?", "Áp lực kinh doanh lớn thế, lại phải đối mặt chuyện đi hay ở, thật không dễ. Có gì cháu giúp được không?"],
                ["您先别急着决定，也许还有别的办法，比如跟房东再谈谈。", "Don't rush the decision; there may be other ways, like talking to the landlord again.", "Chú đừng vội quyết, có thể còn cách khác, ví dụ nói chuyện lại với chủ nhà."],
              ],
            ],
            [
              ["三十年了，这条街的人都是吃我的面长大的。要是关了，我真不晓得怎么跟老顾客交代。", "Thirty years: everyone on this street grew up on my noodles. If I close, I don't know how I'll face my regulars.", "Ba mươi năm rồi, người phố này đều lớn lên nhờ mì của tôi. Nếu đóng cửa, tôi thật không biết ăn nói sao với khách quen."],
              ["你说得对，至少要给大家一个交代。", "You're right; at least I owe everyone an explanation.", "Cháu nói đúng, ít nhất phải cho mọi người một lời giải thích."],
              [
                ["老顾客会理解的，问题不在您。也许他们还能一起想办法。", "Your regulars will understand; it isn't your fault. Maybe they can help find a way.", "Khách quen sẽ hiểu, vấn đề không nằm ở chú. Có khi họ còn cùng nghĩ cách."],
                ["您对这条街的感情，大家都看在眼里。", "Everyone sees how much you care for this street.", "Tình cảm chú dành cho phố này, ai cũng thấy."],
                ["不管最后怎么决定，这三十年本身就很有意义。", "Whatever you decide, these thirty years mean a lot in themselves.", "Dù cuối cùng quyết thế nào, ba mươi năm này tự nó đã rất ý nghĩa."],
              ],
            ],
            [
              ["阿杰说可以搬到新区开连锁，我觉得那就不是我的面馆了。你说我是不是太固执？", "阿杰 says I could move to a new district and franchise; I feel it wouldn't be my shop anymore. Am I too stubborn?", "阿杰 nói có thể chuyển sang khu mới mở chuỗi, tôi thấy thế thì không còn là quán của tôi nữa. Cháu nói xem tôi có cố chấp quá không?"],
              ["嗯，你这么一分，我脑壳清楚多了。", "Hm, split like that, my head's much clearer.", "Ừ, cháu tách bạch thế, đầu óc tôi sáng ra nhiều."],
              [
                ["不是固执，是在乎。不过可以分开想：哪些一定要保留，哪些可以变。", "Not stubborn, caring. But you could separate it: what must stay, what can change.", "Không phải cố chấp, mà là trân trọng. Nhưng có thể tách ra nghĩ: cái gì nhất định giữ, cái gì có thể đổi."],
                ["您的坚持有道理，但阿杰的想法也许能让手艺活下去。", "Your stance has reasons, but 阿杰's idea might keep the craft alive.", "Sự kiên trì của chú có lý, nhưng ý của 阿杰 có thể giúp tay nghề sống tiếp."],
                ["这不是固执，是对一家店的认同感，很正常。", "It's not stubbornness; it's identity with your shop, perfectly normal.", "Đây không phải cố chấp, mà là sự gắn bó với quán, rất bình thường."],
              ],
            ],
          ],
          [
            [
              ["你说要记录，怎么个记法？", "You said 'record'; how?", "Cháu nói ghi lại, ghi kiểu gì?"],
              ["要得，不过莫拍我哭哈。", "All right, but don't film me crying.", "Được, nhưng đừng quay lúc tôi khóc nhé."],
              [
                ["请林教授来做口述史，您讲，我们录音、整理。", "Ask 林教授 to do an oral history: you talk, we record and transcribe.", "Mời 林教授 làm lịch sử truyền miệng, chú kể, bọn cháu ghi âm và chỉnh lý."],
                ["拍一些做面的过程，再请您讲讲三代人的故事。", "Film the noodle-making and have you tell the three-generation story.", "Quay quá trình làm mì, rồi mời chú kể chuyện ba đời."],
              ],
            ],
            [
              ["我儿子要是看到片子，会不会怪我？", "If my son sees the film, will he blame me?", "Nếu con trai tôi xem phim, nó có trách tôi không?"],
              ["你想得周到，我先问问他。", "Thoughtful of you; I'll ask him first.", "Cháu nghĩ chu đáo, để tôi hỏi nó trước."],
              [
                ["我们可以先问他的意见，他不同意的部分就不放。", "We can ask him first and leave out anything he objects to.", "Mình có thể hỏi ý cậu ấy trước, phần nào cậu ấy không đồng ý thì không đưa vào."],
                ["也许他看了会更理解您，不过要尊重他的选择。", "He may understand you better, but his choice must be respected.", "Có thể xem xong cậu ấy hiểu chú hơn, nhưng phải tôn trọng lựa chọn của cậu ấy."],
              ],
            ],
            [
              ["今天的面不收你钱，就当谢你陪我说话。", "No charge today; thanks for keeping me company.", "Hôm nay mì không lấy tiền, coi như cảm ơn cháu ngồi trò chuyện."],
              ["那你下次多吃一碗。", "Then eat an extra bowl next time.", "Vậy lần sau ăn thêm một bát."],
              [
                ["那怎么好意思，下次我一定多带朋友来。", "I couldn't; next time I'll bring more friends.", "Thế sao được ạ, lần sau cháu nhất định dẫn thêm bạn đến."],
                ["谢谢周叔，我明天就联系林教授。", "Thanks, Uncle Zhou; I'll contact 林教授 tomorrow.", "Cảm ơn chú Chu, mai cháu liên hệ 林教授 ngay."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["录下三代人的记忆", "Recording three generations of memory", "Ghi lại ký ức ba thế hệ"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["dandan", "menu", "lantern"],
        vocab: ["口述史", "记忆", "细节", "时代", "见证", "追问"],
        note: ["Good interviewers follow up on a detail (那时候…是什么样子？) instead of jumping to the next question.", "Người phỏng vấn giỏi truy hỏi một chi tiết (那时候…是什么样子？) thay vì nhảy sang câu tiếp theo."],
        wrong: ["您说得太慢了，能不能直接说重点？", "You're too slow; can you get to the point?", "Chú nói chậm quá, nói thẳng vào trọng tâm được không?"],
        t: [
          [
            [
              ["我爷爷一九五几年挑担子卖面，一头是炉子，一头是碗筷，走街串巷，所以叫“担担面”。", "In the 1950s my grandfather sold noodles from a shoulder pole: a stove at one end, bowls at the other, walking the lanes. That's why they're 'carrying-pole noodles'.", "Những năm 1950 ông nội tôi gánh mì đi bán, một đầu là lò, một đầu là bát đũa, đi khắp ngõ phố, nên gọi là 'mì gánh'."],
              ["你问得细，我都想起好多年没想的事了。", "You ask in such detail I'm remembering things I haven't thought of in years.", "Cháu hỏi kỹ quá, tôi nhớ ra bao chuyện mấy chục năm không nghĩ tới."],
              [
                ["那时候一碗面多少钱？顾客都是些什么人？", "How much was a bowl back then? Who were the customers?", "Hồi đó một bát mì bao nhiêu tiền? Khách là những ai ạ?"],
                ["您还记得爷爷吆喝的声音吗？能学一下吗？", "Do you remember how your grandfather called out? Could you imitate it?", "Chú còn nhớ tiếng rao của ông không? Chú bắt chước được không ạ?"],
                ["挑着担子走街串巷，冬天的时候是什么样子？", "Carrying it through the lanes; what was it like in winter?", "Gánh đi khắp ngõ phố, mùa đông thì thế nào ạ?"],
              ],
            ],
            [
              ["我爸那一代开了这个铺面，八十年代，改革开放，大家手里有点钱了，第一件事就是下馆子。", "My father's generation opened this shopfront in the '80s, reform and opening; people had a bit of money, and the first thing they did was eat out.", "Thế hệ bố tôi mở cửa tiệm này những năm 80, cải cách mở cửa, người ta có chút tiền, việc đầu tiên là đi ăn quán."],
              ["对头，这个铺子就是那个时代的见证。", "Right, this shop is a witness to that era.", "Chuẩn, cái tiệm này là nhân chứng của thời đại đó."],
              [
                ["从挑担子到开铺面，您觉得最大的变化是什么？", "From pole to shopfront, what was the biggest change?", "Từ gánh hàng đến mở tiệm, chú thấy thay đổi lớn nhất là gì?"],
                ["那时候开店要办什么手续？难不难？", "What paperwork did opening a shop take then? Hard?", "Hồi đó mở tiệm phải làm thủ tục gì? Có khó không ạ?"],
                ["您小时候在店里帮忙吗？记得什么细节？", "Did you help in the shop as a kid? Any details you remember?", "Hồi nhỏ chú có phụ quán không? Còn nhớ chi tiết nào không ạ?"],
              ],
            ],
            [
              ["到我这代，就是外卖、网红、扫码点单。三代人，三个时代，一碗面。", "In my generation it's delivery, influencers, QR ordering. Three generations, three eras, one bowl of noodles.", "Đến đời tôi là giao đồ ăn, người nổi tiếng mạng, quét mã gọi món. Ba thế hệ, ba thời đại, một bát mì."],
              ["说得好，片子的标题就用这句。", "Well said; that's the film's title.", "Nói hay, lấy câu này làm tên phim."],
              [
                ["这碗面变了多少？有什么是三代都没变的？", "How much has the bowl changed? What has stayed the same for three generations?", "Bát mì đã thay đổi bao nhiêu? Có gì ba đời không đổi không ạ?"],
                ["“三个时代，一碗面”，这句话可以当片名了。", "'Three eras, one bowl': that could be the film's title.", "'Ba thời đại, một bát mì', câu này làm tên phim được đấy."],
                ["您觉得哪个时代做面馆最难？", "Which era was hardest to run a noodle shop?", "Chú thấy thời nào mở quán mì khó nhất?"],
              ],
            ],
          ],
          [
            [
              ["录音要不要停一下？我说累了。", "Shall we pause the recording? I'm tired.", "Có dừng ghi âm một lát không? Tôi nói mệt rồi."],
              ["好，喝口茶再来。", "Good; a sip of tea and we'll continue.", "Được, uống ngụm trà rồi tiếp."],
              [
                ["好，休息一下，您想什么时候继续都行。", "Sure, rest; continue whenever you like.", "Vâng, nghỉ chút, chú muốn tiếp lúc nào cũng được."],
                ["当然，今天已经录了很多宝贵的内容。", "Of course; we've already recorded a lot of precious material.", "Tất nhiên, hôm nay đã ghi được rất nhiều nội dung quý."],
              ],
            ],
            [
              ["刚才说爷爷的那段，可以只放声音，不放我的脸不？", "That part about Grandfather: can it be voice only, without my face?", "Đoạn vừa nói về ông nội, chỉ để tiếng, không để mặt tôi được không?"],
              ["那我就放心了。", "Then I can relax.", "Vậy tôi yên tâm rồi."],
              [
                ["当然可以，我记下来，剪辑的时候照您的意思办。", "Of course; I'll note it and edit as you wish.", "Tất nhiên được, cháu ghi lại, lúc dựng sẽ làm theo ý chú."],
                ["没问题，怎么呈现都由您决定。", "No problem; how it's shown is your call.", "Không vấn đề, trình bày thế nào do chú quyết định."],
              ],
            ],
            [
              ["下回来，我教你调红油，那个录不出来，得用手学。", "Next time I'll teach you red oil; that can't be recorded, you learn it with your hands.", "Lần sau tôi dạy cháu pha dầu đỏ, cái đó không ghi lại được, phải học bằng tay."],
              ["好，穿旧衣服来，溅油。", "Good; wear old clothes, it splatters.", "Được, mặc đồ cũ đến, dầu bắn."],
              [
                ["太好了，我一直想学这个。", "Wonderful, I've always wanted to learn it.", "Tốt quá, cháu luôn muốn học cái này."],
                ["好，我带个本子，把您说的诀窍记下来。", "Okay, I'll bring a notebook for your tips.", "Vâng, cháu mang sổ ghi lại bí quyết của chú."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["写不进菜谱的手艺", "Craft that won't fit in a recipe", "Tay nghề không viết vào công thức được"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["chili_oil", "pepper", "vinegar"],
        vocab: ["隐性知识", "油温", "分寸", "标准化", "经验", "火候"],
        note: ["Describe a sensory process precisely: 先…等到…再…, plus what you see, hear and smell.", "Mô tả một quá trình cảm quan thật chính xác: 先…等到…再…, kèm những gì thấy, nghe, ngửi."],
        wrong: ["您告诉我几度、几秒，我回家照着做就行。", "Just tell me the degrees and seconds; I'll follow it at home.", "Chú cứ nói mấy độ, mấy giây, cháu về nhà làm theo là được."],
        t: [
          [
            [
              ["红油的关键是油温。太烫，辣椒面就糊了；太凉，香味出不来。我从来不用温度计，你猜我靠啥？", "The key to red oil is temperature. Too hot, the chili burns; too cool, no aroma. I never use a thermometer. Guess what I rely on?", "Mấu chốt của dầu đỏ là nhiệt độ dầu. Nóng quá ớt bột cháy; nguội quá không dậy mùi. Tôi chưa bao giờ dùng nhiệt kế, cháu đoán tôi dựa vào gì?"],
              ["对，看、听、闻，这就是写不进菜谱的东西。", "Right: sight, sound, smell. That's what won't go into a recipe.", "Đúng, nhìn, nghe, ngửi, đó là thứ không viết vào công thức được."],
              [
                ["靠观察吧：油面开始冒青烟、筷子插进去起小泡的时候。", "Observation: when the surface starts to smoke faintly and a chopstick raises small bubbles.", "Dựa vào quan sát ạ: khi mặt dầu bắt đầu bốc khói xanh, cắm đũa vào sủi bọt nhỏ."],
                ["是不是靠声音和气味？经验多了就有分寸了。", "Sound and smell? With enough experience you get the measure.", "Có phải dựa vào âm thanh và mùi? Kinh nghiệm nhiều thì có chừng mực."],
                ["我猜是靠手感和几十年的经验。", "Feel, and decades of experience.", "Cháu đoán là dựa vào cảm giác tay và mấy chục năm kinh nghiệm."],
              ],
            ],
            [
              ["林教授说我这个叫“隐性知识”。你给我解释一下，啥子叫隐性知识？", "林教授 calls this 'tacit knowledge'. Explain it to me: what's tacit knowledge?", "林教授 bảo cái này gọi là 'tri thức ngầm'. Cháu giải thích cho tôi, tri thức ngầm là gì?"],
              ["哦，那我这个隐性知识还多得很。", "Oh, then I've got plenty of tacit knowledge.", "Ồ, thế thì tri thức ngầm của tôi còn nhiều lắm."],
              [
                ["就是会做但说不清楚的本事，像您调红油，只能手把手教。", "Know-how you can do but not fully explain, like your red oil: only taught hand to hand.", "Là bản lĩnh làm được mà nói không rõ, như chú pha dầu đỏ, chỉ có thể cầm tay chỉ việc."],
                ["是靠经验积累的知识，很难写成文字或者数字。", "Knowledge built from experience, hard to turn into words or numbers.", "Là tri thức tích lũy từ kinh nghiệm, rất khó viết thành chữ hay con số."],
                ["比如骑自行车，会骑的人也说不清平衡是怎么掌握的。", "Like riding a bike: riders can't explain how they balance.", "Ví dụ đi xe đạp, người biết đi cũng không nói rõ được cách giữ thăng bằng."],
              ],
            ],
            [
              ["阿杰想把我的红油标准化，做成料包卖。你觉得能做出我这个味道不？", "阿杰 wants to standardise my red oil into seasoning packs. Can they capture my flavour?", "阿杰 muốn tiêu chuẩn hóa dầu đỏ của tôi, làm thành gói gia vị bán. Cháu thấy có làm ra được vị của tôi không?"],
              ["你这个说法公道，我可以试试。", "That's fair; I could give it a try.", "Cách nói của cháu công bằng, tôi có thể thử."],
              [
                ["能接近，但很难一模一样。标准化可以让更多人尝到，现做的还是独一份。", "Close, but hardly identical. Standardising lets more people taste it; fresh-made stays unique.", "Có thể gần giống, nhưng khó y hệt. Tiêu chuẩn hóa giúp nhiều người nếm được hơn, còn làm tại chỗ vẫn là độc nhất."],
                ["可以先试试，用数据记录您的每一步，再慢慢调。", "Try it: record each of your steps as data, then adjust.", "Có thể thử trước, ghi lại từng bước của chú bằng dữ liệu, rồi điều chỉnh dần."],
                ["味道可能差一点，但能让手艺换一种方式传下去。", "The taste may fall a bit short, but the craft gets passed on another way.", "Vị có thể kém một chút, nhưng giúp tay nghề được truyền lại theo cách khác."],
              ],
            ],
          ],
          [
            [
              ["来，你试一次。油冒烟了，下不下？", "Here, your turn. The oil's smoking; pour?", "Nào, cháu thử một lần. Dầu bốc khói rồi, đổ không?"],
              ["好，三次下油，香、色、辣都有了。", "Good: three pours, and you've got aroma, colour and heat.", "Tốt, đổ dầu ba lần là có đủ thơm, màu, cay."],
              [
                ["等一下，先让它稍微凉一点，分三次浇。", "Wait, let it cool slightly, then pour in three goes.", "Đợi chút, để nguội bớt rồi chia ba lần rưới."],
                ["我先浇一小勺试试，听听声音。", "I'll pour a small spoon first and listen.", "Cháu rưới một thìa nhỏ trước, nghe thử âm thanh."],
              ],
            ],
            [
              ["你调的这碗，打几分？", "The bowl you made: what score?", "Bát cháu pha, chấm mấy điểm?"],
              ["谦虚，不过确实还差点火候。", "Modest, but yes, it needs more practice.", "Khiêm tốn, nhưng đúng là còn thiếu lửa."],
              [
                ["六十分吧，香味够了，颜色还不够红亮。", "Sixty: aroma's there, colour isn't bright enough.", "Sáu mươi điểm, thơm thì đủ, màu chưa đỏ bóng."],
                ["及格都难，跟您的差远了。", "Barely a pass; far from yours.", "Đậu còn khó, kém xa của chú."],
              ],
            ],
            [
              ["阿杰来了，他又要跟我讲他的计划。你在旁边听听。", "阿杰's here to pitch his plan again. Listen in.", "阿杰 đến rồi, nó lại định nói kế hoạch với tôi. Cháu ngồi cạnh nghe."],
              ["好，有你在，我们少吵两句。", "Good; with you here we'll argue less.", "Được, có cháu ở đây, chú cháu tôi bớt cãi."],
              [
                ["好，我只听，不插嘴。", "Okay, I'll just listen.", "Vâng, cháu chỉ nghe, không chen vào."],
                ["好的，需要的话我帮你们记一下要点。", "Sure; I can note the key points if needed.", "Vâng, cần thì cháu ghi giúp ý chính."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["侄子的转型计划", "The nephew's modernisation plan", "Kế hoạch chuyển mình của người cháu"],
        bg: "sc_noodle_shop",
        npc: JIE,
        hot: ["menu", "sign", "dumplings"],
        vocab: ["品牌化", "连锁", "初心", "规模", "风险", "折中"],
        note: ["Mediate: restate each side's core concern, then propose a step both can test.", "Hòa giải: nhắc lại mối quan tâm cốt lõi của mỗi bên, rồi đề xuất một bước cả hai có thể thử."],
        wrong: ["老周太老了，听阿杰的就对了。", "老周 is too old; just do what 阿杰 says.", "老周 già quá rồi, cứ nghe 阿杰 là đúng."],
        sichuan: ["我舅舅那个人，死脑筋！我说品牌化、开连锁，他就说我忘了初心。你评评理，到底哪个对嘛？", "My uncle's so stubborn! I say branding and franchising, he says I've forgotten our roots. You judge: who's right?", "Ông cậu tôi cứng đầu lắm! Tôi nói xây thương hiệu, mở chuỗi, ông bảo tôi quên tâm ban đầu. Bạn phân xử đi, ai đúng?"],
        t: [
          [
            [
              ["我的计划是：保留老店，注册品牌，在新区开两家小店，红油做成料包。舅舅觉得我是在拿家里的名声冒险。你怎么看？", "My plan: keep the old shop, register the brand, open two small shops in new districts, sell the red oil as packs. My uncle thinks I'm gambling the family name. Your view?", "Kế hoạch của tôi: giữ quán cũ, đăng ký thương hiệu, mở hai quán nhỏ ở khu mới, làm dầu đỏ thành gói gia vị. Cậu tôi thấy tôi đem danh tiếng gia đình ra mạo hiểm. Bạn thấy sao?"],
              ["先保住老店再扩张，这个折中我能接受。", "Secure the old shop first, then expand. I can accept that compromise.", "Giữ quán cũ trước rồi mở rộng, kiểu dung hòa này tôi chấp nhận được."],
              [
                ["你们都想让面馆活下去，只是方式不同。可以先开一家试一年，用数据说话。", "You both want the shop to survive, just differently. Open one shop for a year and let the data speak.", "Hai người đều muốn quán sống tiếp, chỉ khác cách làm. Có thể mở thử một quán một năm, để số liệu lên tiếng."],
                ["规模大了风险也大。先把老店的租金问题解决，再谈连锁。", "Bigger scale, bigger risk. Solve the old shop's rent first, then talk franchising.", "Quy mô lớn thì rủi ro cũng lớn. Giải quyết tiền thuê quán cũ trước, rồi mới bàn chuỗi."],
                ["我理解老周担心失去初心，也理解你想让更多人吃到。", "I understand 老周 fears losing the roots, and that you want more people to taste it.", "Tôi hiểu 老周 lo mất tâm ban đầu, cũng hiểu anh muốn nhiều người được ăn hơn."],
              ],
            ],
            [
              ["舅舅最怕的是“连锁”两个字，他觉得连锁就是没有灵魂的中央厨房。你能帮我说服他吗？", "My uncle dreads the word 'chain'; to him it means a soulless central kitchen. Can you help me persuade him?", "Cậu tôi sợ nhất hai chữ 'chuỗi', ông nghĩ chuỗi là bếp trung tâm không có linh hồn. Bạn giúp tôi thuyết phục ông được không?"],
              ["有道理，让他教，不是让他退休。", "Makes sense: have him teach, not retire.", "Có lý, để ông dạy, không phải để ông nghỉ hưu."],
              [
                ["我不想帮谁说服谁。但如果每家店的师傅都由他亲自培训，他也许会放心。", "I won't take sides, but if he personally trained every shop's cook, he might feel reassured.", "Tôi không muốn giúp ai thuyết phục ai. Nhưng nếu đầu bếp mỗi quán đều do ông tự đào tạo, có lẽ ông sẽ yên tâm."],
                ["与其说服，不如请他定标准：什么不能变，由他说了算。", "Rather than persuade, let him set the standard: he decides what can't change.", "Thay vì thuyết phục, hãy mời ông đặt tiêu chuẩn: cái gì không được đổi, ông quyết."],
                ["可以换个词，不叫连锁，叫“周家面馆的徒弟店”。", "Change the word: not a chain, but 'apprentice shops of the Zhou family'.", "Có thể đổi chữ, không gọi là chuỗi, gọi là 'quán học trò của nhà họ Chu'."],
              ],
            ],
            [
              ["说实话，你觉得一家老面馆，非得做大才算成功吗？", "Honestly: must an old noodle shop grow big to count as a success?", "Nói thật, bạn thấy một quán mì cũ nhất thiết phải làm lớn mới là thành công à?"],
              ["你把我问住了。也许我想证明的是我自己。", "You've stumped me. Maybe it's myself I want to prove.", "Bạn hỏi làm tôi cứng họng. Có lẽ điều tôi muốn chứng minh là chính mình."],
              [
                ["不一定。小而有名、活得久，也是一种成功。关键是你们想要什么。", "Not necessarily. Small, known and long-lived is success too. What matters is what you want.", "Không nhất thiết. Nhỏ mà có tiếng, sống lâu cũng là thành công. Quan trọng là các anh muốn gì."],
                ["我觉得成功的标准不只是规模，还有能不能传下去。", "Success isn't only scale but whether it can be passed on.", "Tôi thấy tiêu chuẩn thành công không chỉ là quy mô, mà còn là có truyền lại được không."],
                ["做大是一种选择，不是唯一的出路。", "Growing is one choice, not the only way out.", "Làm lớn là một lựa chọn, không phải lối thoát duy nhất."],
              ],
            ],
          ],
          [
            [
              ["那你说，第一步做啥子？", "So what's step one?", "Vậy bạn nói, bước đầu làm gì?"],
              ["要得，今晚就跟舅舅说。", "Right, I'll tell my uncle tonight.", "Được, tối nay nói với cậu luôn."],
              [
                ["先坐下来，把三件“不能变”的事一起写下来。", "Sit down together and write the three things that can't change.", "Trước tiên ngồi xuống, cùng viết ra ba điều 'không được đổi'."],
                ["先帮老店跟房东谈续约，稳住根据地。", "First help the old shop renegotiate the lease; secure the base.", "Trước giúp quán cũ đàm phán gia hạn với chủ nhà, giữ vững căn cứ."],
              ],
            ],
            [
              ["林教授的纪录片，会拍到我们吵架不？", "Will 林教授's documentary show us arguing?", "Phim tài liệu của 林教授 có quay cảnh chú cháu tôi cãi nhau không?"],
              ["那就好，吵架是家事。", "Good; arguments are family business.", "Vậy thì tốt, cãi nhau là chuyện nhà."],
              [
                ["你们不同意的画面不会用，我们会先给你们看。", "Nothing you don't agree to will be used; we'll show you first.", "Cảnh nào các anh không đồng ý sẽ không dùng, bọn tôi cho xem trước."],
                ["只拍你们愿意分享的部分。", "Only what you're willing to share.", "Chỉ quay phần các anh sẵn lòng chia sẻ."],
              ],
            ],
            [
              ["谢谢你。外人说话，舅舅反而听得进去。", "Thanks. Uncle listens to an outsider more.", "Cảm ơn bạn. Người ngoài nói, cậu tôi lại nghe lọt tai."],
              ["下次请你吃新店的第一碗。", "The new shop's first bowl is on me.", "Lần sau mời bạn bát đầu tiên ở quán mới."],
              [
                ["不客气，你们其实早就想到一块儿了。", "You're welcome; you two already agree more than you think.", "Không có gì, thật ra hai người đã nghĩ chung một hướng từ lâu."],
                ["我只是把你们的话换了个说法。", "I only rephrased what you both said.", "Tôi chỉ nói lại lời hai người theo cách khác."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["哪些镜头可以用", "Which shots can we use?", "Cảnh quay nào được dùng?"],
        bg: "sc_edit_suite",
        npc: PROF,
        hot: ["consent", "camera", "monitors"],
        vocab: ["知情同意", "隐私", "伦理", "撤回", "剪辑", "尊重"],
        prop: { type: "documentary_storyboard", prompt: ["Pick the clips the film may use: only interviewees who consented, and none who refused or withdrew.", "Chọn các cảnh phim được dùng: chỉ người đã đồng ý, không dùng người từ chối hoặc đã rút lại."], goal: { set: "consent" } },
        note: ["State an ethical principle, then apply it to the specific clip: 原则上…所以这段…", "Nêu nguyên tắc đạo đức, rồi áp dụng vào đoạn phim cụ thể: 原则上…所以这段…"],
        wrong: ["偷拍的那段最有冲击力，观众最爱看，一定要用。", "The hidden-camera clip has the most impact; viewers love it, we must use it.", "Đoạn quay lén có sức nặng nhất, khán giả thích nhất, nhất định phải dùng."],
        t: [
          [
            [
              ["房东催租、老周崩溃那段是偷拍的，他明确拒绝了；他儿子的采访，事后要求删除。你选的片段里，留下了哪些？为什么？", "The landlord scene where 老周 breaks down was filmed secretly and he refused; his son later asked to delete his interview. Which clips did you keep, and why?", "Đoạn chủ nhà đòi tiền, 老周 suy sụp là quay lén, ông đã từ chối rõ ràng; con trai ông sau đó yêu cầu xóa phỏng vấn. Trong các đoạn em chọn, giữ lại những gì? Vì sao?"],
              ["对，知情同意是底线，冲击力不能凌驾于尊重之上。", "Right: informed consent is the bottom line; impact can't override respect.", "Đúng, đồng ý có hiểu biết là giới hạn cuối, sức nặng không được đặt trên sự tôn trọng."],
              [
                ["{dish}。原则上没有知情同意的都不能用，所以偷拍和撤回的两段都删了。", "{dish}. In principle nothing without informed consent can be used, so the hidden-camera and withdrawn clips are out.", "{dish}. Về nguyên tắc, không có sự đồng ý thì không được dùng, nên hai đoạn quay lén và đã rút lại đều bỏ."],
                ["{dish}。他儿子撤回了同意，我们必须尊重，哪怕那段很真实。", "{dish}. His son withdrew consent, and we must respect it, however real the clip is.", "{dish}. Con trai ông đã rút lại sự đồng ý, mình phải tôn trọng, dù đoạn đó rất chân thực."],
                ["{dish}。拍摄伦理比画面效果重要。", "{dish}. Filming ethics matter more than visual effect.", "{dish}. Đạo đức quay phim quan trọng hơn hiệu quả hình ảnh."],
              ],
            ],
            [
              ["剪辑师说，没有崩溃那段，片子就“不够感人”。你怎么回应他？", "The editor says without the breakdown, the film 'isn't moving enough'. How do you respond?", "Người dựng phim nói không có đoạn suy sụp thì phim 'không đủ cảm động'. Em đáp lại thế nào?"],
              ["说得好，真诚比煽情更打动人。", "Well said: sincerity moves people more than sensationalism.", "Nói hay, chân thành cảm động hơn giật gân."],
              [
                ["{dish}。感人可以靠细节，比如老周凌晨揉面，不需要靠别人的痛苦。", "{dish}. Emotion can come from details like 老周 kneading at dawn, not from someone's pain.", "{dish}. Cảm động có thể nhờ chi tiết, như 老周 nhồi bột lúc rạng sáng, không cần dựa vào nỗi đau của người khác."],
                ["{dish}。我理解他的考虑，但当事人拒绝了，我们没有权利用。", "{dish}. I see his point, but the person refused; we have no right to use it.", "{dish}. Em hiểu cân nhắc của anh ấy, nhưng người trong cuộc đã từ chối, mình không có quyền dùng."],
                ["{dish}。煽情的镜头会伤害老周，也会伤害我们的信用。", "{dish}. A sensational shot would hurt 老周 and our credibility.", "{dish}. Cảnh giật gân sẽ làm tổn thương 老周, cũng làm tổn hại uy tín của mình."],
              ],
            ],
            [
              ["自贡那段只有口头同意，没有签字。你觉得能不能用？", "The Zigong clip only has verbal consent, no signature. Usable?", "Đoạn Tự Cống chỉ có đồng ý miệng, không ký giấy. Em thấy dùng được không?"],
              ["很严谨，这就是专业的做法。", "Rigorous; that's the professional way.", "Rất chặt chẽ, đó là cách làm chuyên nghiệp."],
              [
                ["{dish}。口头同意可以先保留，但播出前要补签同意书。", "{dish}. Keep it for now, but get a signed form before broadcast.", "{dish}. Đồng ý miệng có thể giữ tạm, nhưng trước khi phát phải bổ sung giấy đồng ý."],
                ["{dish}。最好再联系当事人确认一次，书面的更稳妥。", "{dish}. Better to contact them again; written consent is safer.", "{dish}. Tốt nhất liên hệ lại người trong cuộc xác nhận lần nữa, bằng văn bản chắc chắn hơn."],
                ["{dish}。在补签之前，这段先不放进正片。", "{dish}. Until it's signed, it stays out of the final cut.", "{dish}. Trước khi ký bổ sung, đoạn này chưa đưa vào bản chính."],
              ],
            ],
          ],
          [
            [
              ["老周的儿子后来打电话来，说想看看片子。你怎么安排？", "老周's son called; he wants to see the film. How do you handle it?", "Con trai 老周 sau đó gọi điện, nói muốn xem phim. Em sắp xếp thế nào?"],
              ["好，透明是信任的基础。", "Good; transparency is the basis of trust.", "Tốt, minh bạch là nền tảng của niềm tin."],
              [
                ["先给他看初剪，告诉他我们已经删掉了他的部分。", "Show him the rough cut and tell him his part is gone.", "Cho anh ấy xem bản dựng thô, nói rằng phần của anh ấy đã bỏ."],
                ["邀请他和老周一起来看，听听他们的意见。", "Invite him and 老周 to watch together and hear them out.", "Mời anh ấy và 老周 cùng xem, nghe ý kiến của họ."],
              ],
            ],
            [
              ["这次的伦理讨论，你能写成一页备忘录吗？", "Could you write up today's ethics discussion as a one-page memo?", "Cuộc thảo luận đạo đức lần này, em viết thành bản ghi nhớ một trang được không?"],
              ["好，以后的项目都用得上。", "Good; future projects will use it.", "Tốt, các dự án sau đều dùng được."],
              [
                ["可以，我按“原则、案例、做法”三部分来写。", "Yes, in three parts: principles, cases, practice.", "Được ạ, em viết theo ba phần: nguyên tắc, trường hợp, cách làm."],
                ["没问题，我明天交给您。", "No problem; you'll have it tomorrow.", "Không vấn đề, mai em nộp cô."],
              ],
            ],
            [
              ["累了吧？剪辑室待一天，眼睛都花了。", "Tired? A day in the edit suite blurs your eyes.", "Mệt rồi phải không? Ngồi phòng dựng cả ngày, mắt hoa hết."],
              ["走，去老周那儿吃碗面。", "Come on, let's get noodles at 老周's.", "Đi, đến chỗ 老周 ăn bát mì."],
              [
                ["有点累，但今天学到的比上课还多。", "A little, but I learned more than in class.", "Hơi mệt, nhưng hôm nay học được còn nhiều hơn lên lớp."],
                ["还好，不过现在很想吃一碗面。", "I'm fine, but I'd love a bowl of noodles now.", "Cũng ổn, nhưng giờ rất thèm một bát mì."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["街头美食的未来", "The future of street food", "Tương lai của ẩm thực đường phố"],
    summary: ["Vendor rules and the night economy, cloned food streets, algorithms that decide who gets seen, delivery commissions that eat the margin, and an archive that might keep it all.", "Quy định với tiểu thương và kinh tế ban đêm, phố ẩm thực rập khuôn, thuật toán quyết định ai được nhìn thấy, phí sàn giao đồ ăn ăn mất lãi, và một kho lưu trữ có thể giữ lại tất cả."],
    events: [
      {
        id: "e1",
        title: ["摊贩管理与夜间经济", "Vendor rules and the night economy", "Quản lý sạp hàng và kinh tế ban đêm"],
        bg: "sc_night_market",
        npc: LIU,
        hot: ["grill", "fridge", "banner"],
        vocab: ["规范", "夜间经济", "卫生许可", "城管", "灵活", "一刀切"],
        rush: true,
        note: ["Criticise a policy constructively: acknowledge its goal, name the side effect, suggest a fix.", "Phê bình chính sách một cách xây dựng: ghi nhận mục tiêu, chỉ ra tác dụng phụ, đề xuất cách sửa."],
        wrong: ["规定都是瞎定的，不用管它。", "The rules are nonsense; ignore them.", "Quy định toàn đặt bừa, kệ nó đi."],
        sichuan: ["前几年城管天天撵，现在又说要搞夜间经济，鼓励摆摊。规定变来变去，我们这些小摊摊都搞不懂了。", "A few years ago the inspectors chased us daily; now it's 'night economy', stalls encouraged. The rules keep changing and us small stalls can't keep up.", "Mấy năm trước đội quản lý đô thị ngày nào cũng đuổi, giờ lại nói phát triển kinh tế ban đêm, khuyến khích bày sạp. Quy định đổi tới đổi lui, mấy sạp nhỏ bọn chị chẳng hiểu nổi."],
        t: [
          [
            [
              ["现在要办卫生许可，要统一的推车，还规定只能在晚上六点到十二点摆。规范是好事，可一套推车就要八千。你怎么看？", "Now we need a hygiene permit and a standard cart, and may only trade 6 p.m. to midnight. Rules are good, but a cart costs 8,000. What do you think?", "Giờ phải làm giấy phép vệ sinh, phải dùng xe đẩy thống nhất, còn quy định chỉ được bày từ 6 giờ tối đến 12 giờ đêm. Quy chuẩn là tốt, nhưng một xe đẩy đã tám nghìn. Em thấy sao?"],
              ["你说到我心坎上了，我们不是不守规矩，是怕撑不住。", "You've hit the nail on the head: we're not against rules, we're afraid we can't hold out.", "Em nói trúng tim chị rồi, bọn chị không phải không chịu quy củ, mà sợ trụ không nổi."],
              [
                ["规范卫生是为了顾客好，但成本太高的话，可以分期付款或者给补贴。", "Hygiene rules protect customers, but if costs are too high, there could be instalments or subsidies.", "Quy chuẩn vệ sinh là vì khách hàng, nhưng nếu chi phí quá cao thì có thể trả góp hoặc trợ cấp."],
                ["初衷是好的，就怕一刀切，把小摊主挤走了。", "The intent is good; the worry is a one-size-fits-all rule squeezing out small vendors.", "Ý định ban đầu là tốt, chỉ sợ áp dụng một khuôn, đẩy tiểu thương ra ngoài."],
                ["管理要有，但也要给小摊留一点灵活的空间。", "Management is needed, but leave small stalls some flexibility.", "Phải có quản lý, nhưng cũng nên chừa cho sạp nhỏ chút không gian linh hoạt."],
              ],
            ],
            [
              ["政府说夜间经济能带动消费，可是街坊投诉油烟和噪音。你要是管这条街，咋个平衡？", "The government says the night economy drives spending, but residents complain about smoke and noise. If you ran this street, how would you balance it?", "Chính quyền nói kinh tế ban đêm thúc đẩy tiêu dùng, nhưng hàng xóm khiếu nại khói dầu và tiếng ồn. Nếu em quản phố này, cân bằng thế nào?"],
              ["这个办法实在，比开会讨论强。", "That's practical, better than endless meetings.", "Cách này thiết thực, hơn hẳn họp bàn."],
              [
                ["可以统一装油烟净化，十点以后降低音乐音量，两边都照顾到。", "Install smoke filters across the board and lower music after ten; both sides get looked after.", "Có thể lắp thống nhất máy lọc khói, sau 10 giờ giảm âm lượng nhạc, chăm lo được cả hai bên."],
                ["让摊主和居民一起开个会，定一个大家都能接受的规矩。", "Get vendors and residents in one meeting to set rules everyone accepts.", "Cho tiểu thương và cư dân cùng họp, đặt ra quy tắc mọi người đều chấp nhận."],
                ["把烧烤摊移到离住宅远一点的一头。", "Move the grill stalls to the end farther from homes.", "Dời sạp nướng sang đầu phố xa khu dân cư hơn."],
              ],
            ],
            [
              ["有人说，摊贩规范化以后，夜市就“不像夜市了”。你同意不？", "Some say once vendors are standardised, the night market 'won't feel like a night market'. Agree?", "Có người nói tiểu thương bị quy chuẩn hóa thì chợ đêm 'không còn giống chợ đêm'. Em đồng ý không?"],
              ["嗯，规矩管得了卫生，管不了人情味。", "Yes: rules can manage hygiene, not human warmth.", "Ừ, quy củ quản được vệ sinh, không quản được tình người."],
              [
                ["部分同意。卫生要统一，但每家摊的个性和吆喝不应该被统一掉。", "Partly. Hygiene should be uniform, but each stall's character and calls shouldn't be.", "Đồng ý một phần. Vệ sinh cần thống nhất, nhưng cá tính và tiếng rao của mỗi sạp không nên bị đồng hóa."],
                ["要看怎么规范，统一推车可以，统一菜单就不行。", "Depends how: uniform carts fine, uniform menus not.", "Tùy cách quy chuẩn, xe đẩy thống nhất thì được, thực đơn thống nhất thì không."],
                ["我觉得夜市的灵魂是人，不是推车。", "The night market's soul is the people, not the carts.", "Em thấy linh hồn chợ đêm là con người, không phải xe đẩy."],
              ],
            ],
          ],
          [
            [
              ["你帮我看看这个许可申请表，咋个填？", "Help me with this permit form; how do I fill it in?", "Em xem giúp chị tờ đơn xin giấy phép này, điền thế nào?"],
              ["有你在，我就不怕表格了。", "With you, forms don't scare me.", "Có em, chị chẳng sợ giấy tờ nữa."],
              [
                ["我们一项一项来，先填经营地址和品种。", "One item at a time: address and products first.", "Mình làm từng mục, điền địa chỉ kinh doanh và mặt hàng trước."],
                ["健康证您带了吗？这里要附上。", "Did you bring your health certificate? It's attached here.", "Chị mang giấy khám sức khỏe chưa? Chỗ này phải đính kèm."],
              ],
            ],
            [
              ["要是街道开座谈会，你愿意陪我去说说不？", "If the subdistrict holds a forum, will you come and speak with me?", "Nếu phường mở tọa đàm, em có muốn đi cùng chị nói vài câu không?"],
              ["要得，我们一起准备。", "Deal, we'll prepare together.", "Được, mình cùng chuẩn bị."],
              [
                ["愿意，我们把具体的成本算清楚再去。", "Yes; let's work out the costs exactly first.", "Có ạ, mình tính rõ chi phí cụ thể rồi hẵng đi."],
                ["可以，您讲经历，我帮忙整理建议。", "Sure: you share experience, I'll organise suggestions.", "Được ạ, chị kể trải nghiệm, em giúp sắp xếp đề xuất."],
              ],
            ],
            [
              ["来，冰粉送你的，夏天快过完了。", "Here, ice jelly on me; summer's nearly over.", "Này, bánh thạch đá chị tặng, mùa hè sắp hết rồi."],
              ["吃了好好帮我想办法哈。", "Eat up, then help me think.", "Ăn xong nhớ nghĩ cách giúp chị nhé."],
              [
                ["谢谢刘姐，那我就不客气了。", "Thanks, 刘姐; I won't refuse.", "Cảm ơn chị Lưu, em không khách sáo nữa."],
                ["太甜了，下次我付钱哦。", "So sweet of you; next time I pay.", "Ngọt quá, lần sau em trả tiền đấy."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["千篇一律的美食街", "Food streets that all look the same", "Những phố ẩm thực giống hệt nhau"],
        bg: "sc_breakfast",
        npc: WANG,
        hot: ["awning", "table", "soymilk"],
        vocab: ["千篇一律", "同质化", "地方特色", "游客", "复制", "真实性"],
        note: ["Use a vivid comparison (就像…一样) to make an abstract critique concrete.", "Dùng phép so sánh sinh động (就像…一样) để biến lời phê bình trừu tượng thành cụ thể."],
        wrong: ["美食街都一样才好，游客不用动脑子。", "Identical food streets are better; tourists needn't think.", "Phố ẩm thực giống nhau mới tốt, khách khỏi phải nghĩ."],
        t: [
          [
            [
              ["我去了五个城市的“古镇美食街”，卖的全是臭豆腐、烤鱿鱼、网红奶茶。换个招牌，你根本不知道自己在哪个城市。", "I visited 'old-town food streets' in five cities: all stinky tofu, grilled squid and trendy milk tea. Change the sign and you'd never know which city you're in.", "Tớ đi 'phố ẩm thực cổ trấn' ở năm thành phố, bán toàn đậu phụ thối, mực nướng, trà sữa nổi mạng. Đổi cái biển là chẳng biết mình đang ở thành phố nào."],
              ["比喻得好，同质化就是这么回事。", "Good comparison; that's homogenisation.", "So sánh hay, đồng chất hóa chính là thế."],
              [
                ["就像同一套模板复制了五遍，地方特色反而被挤掉了。", "Like one template copied five times; local character gets squeezed out.", "Giống như một khuôn mẫu sao chép năm lần, đặc sắc địa phương lại bị đẩy ra."],
                ["这种同质化对游客是方便，对城市是损失。", "Homogenisation is convenient for tourists, a loss for cities.", "Đồng chất hóa như vậy tiện cho khách, nhưng là tổn thất cho thành phố."],
                ["千篇一律的美食街，就像没有口音的人说话。", "Cookie-cutter food streets are like speech without an accent.", "Phố ẩm thực rập khuôn giống như người nói mà không có giọng địa phương."],
              ],
            ],
            [
              ["为什么各地都在复制同一种美食街？你分析一下原因。", "Why does everywhere copy the same food street? Analyse the reasons.", "Sao nơi nào cũng sao chép cùng một kiểu phố ẩm thực? Cậu phân tích nguyên nhân xem."],
              ["分析得透，比我们新闻写得清楚。", "A sharp analysis; clearer than the news.", "Phân tích thấu đáo, rõ hơn cả báo chí."],
              [
                ["因为复制成本低、风险小，开发商只看哪些东西卖得快。", "Copying is cheap and low-risk, and developers only look at what sells fast.", "Vì sao chép chi phí thấp, rủi ro nhỏ, nhà phát triển chỉ nhìn thứ gì bán chạy."],
                ["游客想拍照打卡，商家就迎合，地方特色反而没人投资。", "Tourists want check-in photos, merchants cater to it, and nobody invests in local character.", "Khách muốn chụp ảnh check-in, người bán chiều theo, đặc sắc địa phương lại chẳng ai đầu tư."],
                ["可能是评价标准只有流量和营业额。", "Maybe the only yardsticks are traffic and revenue.", "Có thể vì tiêu chuẩn đánh giá chỉ có lượt truy cập và doanh thu."],
              ],
            ],
            [
              ["要是让你设计一条成都美食街，你会怎么避免千篇一律？", "If you designed a Chengdu food street, how would you avoid the cookie-cutter look?", "Nếu để cậu thiết kế một phố ẩm thực Thành Đô, cậu tránh rập khuôn thế nào?"],
              ["这个想法我喜欢，有真实性。", "I like that idea; it's authentic.", "Tớ thích ý này, có tính chân thực."],
              [
                ["只招本地老摊主，每家讲自己的故事，菜单不能互相重复。", "Only local veteran vendors, each telling their story, with no duplicated menus.", "Chỉ tuyển tiểu thương lâu năm ở địa phương, mỗi nhà kể chuyện của mình, thực đơn không được trùng."],
                ["按街区特色来，早上是豆花，晚上是串串，跟着生活节奏走。", "Follow the neighbourhood: 豆花 in the morning, skewers at night, following daily rhythm.", "Theo đặc sắc khu phố, sáng là tào phớ, tối là xiên que, theo nhịp sống."],
                ["留一半位置给新摊主，但要求用本地食材。", "Keep half the spots for new vendors, but require local ingredients.", "Để một nửa chỗ cho tiểu thương mới, nhưng yêu cầu dùng nguyên liệu địa phương."],
              ],
            ],
          ],
          [
            [
              ["这家早餐摊算不算“真实”的成都？", "Does this breakfast stall count as 'real' Chengdu?", "Sạp ăn sáng này có tính là Thành Đô 'thật' không?"],
              ["对，真实不是装出来的。", "Right: authenticity can't be staged.", "Đúng, chân thực không thể giả vờ được."],
              [
                ["算，因为它是给街坊开的，不是给游客演的。", "Yes, because it serves neighbours, not a show for tourists.", "Có, vì nó mở cho hàng xóm, không phải diễn cho khách du lịch."],
                ["我觉得算，老板认识每个熟客。", "I think so; the owner knows every regular.", "Tớ thấy có, chủ quán quen từng khách."],
              ],
            ],
            [
              ["你能把今天的讨论写成一篇小红书笔记吗？", "Could you turn today's talk into a 小红书 post?", "Cậu viết cuộc thảo luận hôm nay thành một bài trên 小红书 được không?"],
              ["写好了发我，我帮你转。", "Send it when done; I'll share it.", "Viết xong gửi tớ, tớ chia sẻ giúp."],
              [
                ["可以，标题就叫“哪条美食街还有自己的口音”。", "Sure; title: 'Which food street still has its own accent'.", "Được, tiêu đề là 'Phố ẩm thực nào còn giữ giọng riêng'."],
                ["好，我配几张早餐摊的照片，先问老板同不同意。", "Okay, with a few photos of the stall, asking the owner first.", "Được, kèm vài ảnh sạp ăn sáng, hỏi chủ quán trước có đồng ý không."],
              ],
            ],
            [
              ["豆浆凉了，再来一碗？", "The soy milk's cold; another bowl?", "Sữa đậu nguội rồi, thêm bát nữa không?"],
              ["老板，两碗热的！", "Boss, two hot ones!", "Chủ quán, hai bát nóng!"],
              [
                ["来，这次要甜的。", "Yes, sweet this time.", "Thêm, lần này lấy ngọt."],
                ["好，再加一个锅盔。", "Sure, and a 锅盔.", "Được, thêm một cái bánh nướng."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["被算法决定的小店", "Small shops ruled by algorithms", "Quán nhỏ bị thuật toán chi phối"],
        bg: "sc_teahouse",
        npc: JIE,
        hot: ["mahjong", "kettle", "birdcage"],
        vocab: ["算法", "流量", "曝光", "推荐", "数据", "被动"],
        note: ["Separate what data shows from what it hides: 数据能说明…但说明不了…", "Tách điều dữ liệu cho thấy với điều nó che giấu: 数据能说明…但说明不了…"],
        wrong: ["算法说什么就是什么，数据不会错。", "Whatever the algorithm says goes; data is never wrong.", "Thuật toán nói gì là thế, dữ liệu không bao giờ sai."],
        sichuan: ["平台一改算法，我那个店的曝光就掉了七成，一夜之间莫得人了。你说这个流量，到底是哪个说了算嘛？", "When the platform changed its algorithm my shop's exposure fell seventy percent; empty overnight. Who actually controls this traffic?", "Nền tảng đổi thuật toán một cái, lượt hiển thị quán tôi tụt bảy phần, qua một đêm chẳng còn ai. Bạn nói xem lượng truy cập này rốt cuộc ai quyết?"],
        t: [
          [
            [
              ["上个月平台改了推荐算法，我的店曝光掉了七成，客人少了一半。味道没变，服务没变，就因为算法变了。你怎么看？", "Last month the platform changed its recommendation algorithm; my exposure fell 70% and customers halved. Same taste, same service; only the algorithm changed. Thoughts?", "Tháng trước nền tảng đổi thuật toán đề xuất, lượt hiển thị quán tôi giảm bảy phần, khách giảm một nửa. Vị không đổi, phục vụ không đổi, chỉ vì thuật toán đổi. Bạn thấy sao?"],
              ["你说的“不把命交给一个平台”，我得写在墙上。", "'Don't hand your fate to one platform': I should write that on the wall.", "Câu 'đừng giao số phận cho một nền tảng' của bạn, tôi phải viết lên tường."],
              [
                ["这说明太依赖一个平台很被动。最好有自己的熟客群，不把命交给一个平台。", "Relying on one platform leaves you passive. Better to build your own regulars and not hand your fate to one platform.", "Điều đó cho thấy phụ thuộc một nền tảng rất bị động. Tốt nhất có nhóm khách quen riêng, đừng giao số phận cho một nền tảng."],
                ["数据能说明曝光少了，但说明不了你的面不好吃。", "Data shows exposure fell, not that your noodles got worse.", "Dữ liệu cho thấy lượt hiển thị giảm, nhưng không chứng minh mì của bạn dở đi."],
                ["流量来得快去得也快，口碑才是长期的。", "Traffic comes and goes fast; reputation lasts.", "Lượng truy cập đến nhanh đi cũng nhanh, tiếng lành mới là lâu dài."],
              ],
            ],
            [
              ["有人说小店要学会“讨好算法”：发视频、买推广、刷好评。你觉得该不该？", "Some say small shops must learn to 'please the algorithm': post videos, buy promotion, fake good reviews. Should they?", "Có người nói quán nhỏ phải học cách 'chiều thuật toán': đăng video, mua quảng cáo, đánh giá ảo. Bạn thấy có nên không?"],
              ["对，刷好评那条红线我不碰。", "Right; I won't cross the fake-review line.", "Đúng, lằn ranh đánh giá ảo tôi không đụng."],
              [
                ["发视频、做推广可以，但刷好评不行，那是欺骗顾客。", "Videos and promotion are fine; fake reviews aren't, that's deceiving customers.", "Đăng video, làm quảng cáo thì được, nhưng đánh giá ảo thì không, đó là lừa khách."],
                ["要了解规则，但不能被规则牵着走。", "Understand the rules, but don't be led by them.", "Phải hiểu luật chơi, nhưng không thể để luật dắt mũi."],
                ["适当用平台可以，造假的话迟早会被发现。", "Use the platform sensibly; faking gets found out sooner or later.", "Dùng nền tảng hợp lý thì được, làm giả sớm muộn cũng bị phát hiện."],
              ],
            ],
            [
              ["老周说“我不上网也活了三十年”。你觉得现在的小店还能完全不碰平台吗？", "老周 says 'I survived thirty years without the internet'. Can small shops avoid platforms entirely now?", "老周 nói 'tôi không lên mạng cũng sống được ba mươi năm'. Bạn thấy quán nhỏ bây giờ còn hoàn toàn tránh nền tảng được không?"],
              ["这个分析我可以拿去说服舅舅。", "I can use this to persuade my uncle.", "Phân tích này tôi có thể đem đi thuyết phục cậu."],
              [
                ["老店有熟客可以少碰，但新客人主要从平台来，完全不碰会越来越难。", "An old shop with regulars can use them less, but new customers mostly come via platforms; avoiding them entirely gets harder.", "Quán cũ có khách quen thì ít dùng cũng được, nhưng khách mới chủ yếu đến từ nền tảng, hoàn toàn không dùng sẽ ngày càng khó."],
                ["可以不依赖，但最好有一个基本的页面，让人找得到。", "No need to depend on it, but a basic page so people can find you helps.", "Có thể không phụ thuộc, nhưng tốt nhất có một trang cơ bản để người ta tìm được."],
                ["看定位吧，老周的店靠口碑，不一定需要追流量。", "Depends on positioning; 老周's shop runs on word of mouth, needn't chase traffic.", "Tùy định vị, quán 老周 sống nhờ tiếng lành, không nhất thiết đuổi theo lượng truy cập."],
              ],
            ],
          ],
          [
            [
              ["那你帮我想想，怎么建熟客群？", "Help me think: how do I build a regulars' group?", "Vậy bạn nghĩ giúp tôi, xây nhóm khách quen thế nào?"],
              ["好主意，下周就试。", "Good idea; we'll try next week.", "Ý hay, tuần sau thử luôn."],
              [
                ["建个微信群，每周发新品和故事，不只发广告。", "A WeChat group with weekly new dishes and stories, not just ads.", "Lập một nhóm WeChat, mỗi tuần đăng món mới và câu chuyện, không chỉ quảng cáo."],
                ["办个老顾客品鉴会，请他们给新菜提意见。", "Host a tasting for regulars and ask for feedback on new dishes.", "Tổ chức buổi nếm thử cho khách quen, mời họ góp ý món mới."],
              ],
            ],
            [
              ["你觉得平台应该对小店负什么责任？", "What responsibility should platforms bear toward small shops?", "Bạn thấy nền tảng nên chịu trách nhiệm gì với quán nhỏ?"],
              ["对，至少要让我们知道规则是什么。", "Right; at least tell us what the rules are.", "Đúng, ít nhất phải cho bọn tôi biết luật là gì."],
              [
                ["算法改动应该提前通知，规则要透明。", "Algorithm changes should be announced in advance; rules should be transparent.", "Thay đổi thuật toán nên thông báo trước, quy tắc phải minh bạch."],
                ["至少要给小店一些公平的曝光机会。", "At least give small shops fair exposure.", "Ít nhất phải cho quán nhỏ cơ hội hiển thị công bằng."],
              ],
            ],
            [
              ["茶馆的大爷们在笑我，说我天天看手机比看锅还多。", "The old men in the teahouse laugh that I watch my phone more than my wok.", "Mấy ông cụ trong quán trà cười tôi, nói tôi nhìn điện thoại còn nhiều hơn nhìn chảo."],
              ["哈哈，我先把手机收起来。", "Ha, I'll put my phone away.", "Haha, tôi cất điện thoại trước đã."],
              [
                ["他们说得有道理，锅才是根本。", "They have a point; the wok is the root.", "Họ nói có lý, chảo mới là gốc."],
                ["那今天就别看了，陪大爷们打一圈麻将。", "Then skip it today; play a round of mahjong with them.", "Vậy hôm nay đừng xem nữa, chơi một ván mạt chược với các cụ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["外卖平台的抽成", "The delivery platform's commission", "Phí hoa hồng của sàn giao đồ ăn"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["pot", "chili_oil", "stool"],
        vocab: ["外卖", "抽成", "利润", "包装", "口感", "取舍"],
        note: ["Reason with numbers before you recommend: 如果…那么…, then a clear trade-off.", "Lập luận bằng con số trước khi khuyên: 如果…那么…, rồi nêu rõ được mất."],
        wrong: ["外卖单越多越好，亏一点也没关系。", "The more delivery orders the better; losing a bit doesn't matter.", "Đơn giao càng nhiều càng tốt, lỗ chút cũng không sao."],
        t: [
          [
            [
              ["外卖一碗卖二十，平台抽两成，包装盒两块，还要做满减活动。算下来，一碗只赚一块多。你说我还做不做外卖？", "A delivery bowl sells for 20; the platform takes 20%, packaging is 2, plus discount promotions. That leaves just over 1 yuan a bowl. Should I keep doing delivery?", "Giao đồ ăn một bát bán hai mươi, nền tảng lấy hai phần mười, hộp đựng hai tệ, còn phải chạy khuyến mãi. Tính ra một bát chỉ lãi hơn một tệ. Cháu nói tôi có làm giao đồ ăn nữa không?"],
              ["算得清楚。我一直凭感觉，从来没细算过。", "Clearly worked out. I've always gone by feel and never really calculated.", "Tính rõ ràng thật. Tôi toàn dựa vào cảm giác, chưa bao giờ tính kỹ."],
              [
                ["如果只赚一块多，就不该靠外卖赚钱，可以把它当广告，只上几样适合外卖的。", "At just over 1 yuan, delivery shouldn't be your profit source; treat it as advertising and list only delivery-friendly items.", "Nếu chỉ lãi hơn một tệ thì không nên dựa vào giao đồ ăn để kiếm tiền, coi nó như quảng cáo, chỉ đăng vài món hợp giao."],
                ["可以做，但要取舍：不参加满减，价格比堂食稍高一点。", "Keep it, but choose: skip discounts, price slightly above dine-in.", "Có thể làm, nhưng phải chọn lựa: không tham gia khuyến mãi, giá cao hơn ăn tại quán một chút."],
                ["利润太薄了，我觉得应该减少外卖，把重点放在堂食。", "Margins are too thin; cut delivery and focus on dine-in.", "Lợi nhuận mỏng quá, cháu thấy nên giảm giao đồ ăn, tập trung ăn tại quán."],
              ],
            ],
            [
              ["面送到客人手里都坨了，差评说“名不副实”。我这三十年的名声，被一个外卖盒毁了。", "By the time noodles arrive they're clumped, and reviews say 'not as advertised'. Thirty years' reputation ruined by a takeaway box.", "Mì đến tay khách thì dính bết, đánh giá xấu nói 'danh không xứng thực'. Danh tiếng ba mươi năm của tôi bị một hộp đồ ăn hủy hoại."],
              ["这个办法好，面和汤分开，我咋没想到。", "Good idea, noodles and broth apart; why didn't I think of that?", "Cách này hay, mì với nước để riêng, sao tôi không nghĩ ra."],
              [
                ["可以把面和汤分开装，让客人自己拌，口感会好很多。", "Pack noodles and sauce separately so customers mix them; texture improves a lot.", "Có thể đựng mì và nước riêng, để khách tự trộn, độ ngon sẽ khá hơn nhiều."],
                ["干脆不送汤面，只送不容易坨的，比如钟水饺。", "Just don't deliver soup noodles; send things that hold up, like 钟水饺.", "Dứt khoát không giao mì nước, chỉ giao món khó bết như sủi cảo Chung."],
                ["在包装上写清楚“建议十五分钟内食用”，也能减少差评。", "Print 'best eaten within 15 minutes' on the packaging to cut bad reviews.", "In rõ trên bao bì 'nên dùng trong 15 phút' cũng giảm được đánh giá xấu."],
              ],
            ],
            [
              ["阿杰说不做外卖就等于放弃年轻人。我说年轻人想吃，就该来店里坐。你觉得呢？", "阿杰 says no delivery means giving up on young people. I say if they want it, they should come sit here. You?", "阿杰 nói không giao đồ ăn là bỏ người trẻ. Tôi nói người trẻ muốn ăn thì nên đến quán ngồi. Cháu nghĩ sao?"],
              ["嗯，让他们来体验，有道理。", "Hm, getting them to come experience it makes sense.", "Ừ, để họ đến trải nghiệm, có lý."],
              [
                ["都有道理。外卖可以让年轻人认识您的面，再吸引他们来店里感受氛围。", "Both have a point. Delivery introduces young people to your noodles; then draw them in for the atmosphere.", "Đều có lý. Giao đồ ăn giúp người trẻ biết đến mì của chú, rồi thu hút họ đến quán cảm nhận không khí."],
                ["年轻人习惯不同，但只要味道好、有故事，他们也愿意来店里。", "Young people's habits differ, but with good taste and a story they'll come in.", "Thói quen người trẻ khác, nhưng chỉ cần ngon và có câu chuyện, họ cũng sẵn lòng đến quán."],
                ["我觉得可以少量做外卖，当作一个入口。", "Do a little delivery as a way in.", "Cháu thấy có thể làm giao đồ ăn ít thôi, coi như một cửa vào."],
              ],
            ],
          ],
          [
            [
              ["那菜单上留几样外卖？", "So how many items stay on the delivery menu?", "Vậy thực đơn giao để mấy món?"],
              ["要得，就这么定。", "Right, settled.", "Được, quyết thế."],
              [
                ["三样就够了：水饺、干拌面、凉面。", "Three is enough: dumplings, dry noodles, cold noodles.", "Ba món là đủ: sủi cảo, mì trộn khô, mì lạnh."],
                ["留卖得最好、最不怕路上颠的几样。", "The bestsellers that survive the ride.", "Giữ mấy món bán chạy nhất, ít sợ xóc đường nhất."],
              ],
            ],
            [
              ["你帮我回一下那条差评？我不会打字。", "Help me reply to that bad review? I can't type.", "Cháu trả lời giúp tôi cái đánh giá xấu đó? Tôi không biết gõ chữ."],
              ["写得好，不卑不亢。", "Well written; neither servile nor haughty.", "Viết hay, không tự ti không kiêu ngạo."],
              [
                ["好，先道歉，再说我们改了包装，欢迎来店里尝。", "Sure: apologise, say we changed packaging, invite them in.", "Vâng, xin lỗi trước, rồi nói đã đổi bao bì, mời đến quán nếm."],
                ["我写好念给您听，您同意了再发。", "I'll write it and read it to you; post when you approve.", "Cháu viết xong đọc cho chú nghe, chú đồng ý rồi mới đăng."],
              ],
            ],
            [
              ["今天的账，你比我儿子算得还清楚。", "You did today's accounts better than my son.", "Sổ sách hôm nay cháu tính còn rõ hơn con trai tôi."],
              ["哈哈，来，吃面。", "Ha, come, eat.", "Haha, nào, ăn mì."],
              [
                ["您儿子是设计师，说不定能帮您设计包装。", "Your son's a designer; maybe he can design the packaging.", "Con trai chú là nhà thiết kế, biết đâu giúp chú thiết kế bao bì."],
                ["过奖了，都是跟阿杰学的。", "You flatter me; I learned it from 阿杰.", "Chú quá khen, cháu học từ 阿杰 đấy."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["街头美食数字档案", "A digital archive of street food", "Kho lưu trữ số về ẩm thực đường phố"],
        bg: "sc_archive",
        npc: PROF,
        hot: ["recipe", "recorder", "laptop"],
        vocab: ["档案", "非物质文化遗产", "数字化", "公开", "版权", "长期保存"],
        note: ["Propose a plan in priorities: 首先…其次…最后…", "Đề xuất kế hoạch theo thứ tự ưu tiên: 首先…其次…最后…"],
        wrong: ["把所有菜谱都放网上，谁想用就用，不用问。", "Put every recipe online for anyone to use, no need to ask.", "Đưa hết công thức lên mạng, ai muốn dùng thì dùng, khỏi hỏi."],
        sichuan: ["我们收了好多老菜谱、录音和照片，堆在这儿也不是办法。你说这个档案，要咋个做才能真正留得下来？", "We've gathered so many old recipes, recordings and photos; piling them here won't do. How should this archive be built to truly last?", "Bọn cô thu được bao nhiêu công thức cũ, ghi âm và ảnh, chất đống ở đây cũng không phải cách. Em nói xem kho lưu trữ này làm thế nào mới thật sự giữ lại được?"],
        t: [
          [
            [
              ["我们收集了二十本手写菜谱、五十小时录音和上千张照片。学校愿意出钱做一个街头美食数字档案。如果你来负责，第一步做什么？", "We've collected twenty handwritten recipe books, fifty hours of audio and thousands of photos. The university will fund a street-food digital archive. If you led it, what's step one?", "Bọn cô đã thu thập hai mươi cuốn công thức viết tay, năm mươi giờ ghi âm và hàng nghìn bức ảnh. Trường sẵn lòng chi tiền làm kho lưu trữ số về ẩm thực đường phố. Nếu em phụ trách, bước đầu làm gì?"],
              ["思路清楚，先守住伦理，再谈技术。", "Clear thinking: ethics first, technology second.", "Tư duy rõ ràng, giữ đạo đức trước, rồi mới bàn kỹ thuật."],
              [
                ["首先确认每份资料的授权，其次做数字化和分类，最后再决定哪些公开。", "First confirm permission for every item, then digitise and categorise, and finally decide what goes public.", "Trước tiên xác nhận quyền sử dụng từng tư liệu, tiếp theo số hóa và phân loại, cuối cùng mới quyết định cái gì công khai."],
                ["先把最容易损坏的手写菜谱扫描下来，再整理录音。", "Scan the fragile handwritten recipes first, then sort the audio.", "Trước hết quét các công thức viết tay dễ hỏng nhất, rồi chỉnh lý ghi âm."],
                ["第一步是跟每位提供者签协议，说清楚怎么使用。", "Step one: sign agreements with each contributor about use.", "Bước đầu là ký thỏa thuận với từng người cung cấp, nói rõ cách sử dụng."],
              ],
            ],
            [
              ["王婆婆的菜谱是家里的秘方，她同意存档，但不想公开。档案应该怎么处理这种情况？", "王婆婆's recipes are family secrets; she agrees to archiving but not publication. How should the archive handle it?", "Công thức của 王婆婆 là bí truyền gia đình, bà đồng ý lưu trữ nhưng không muốn công khai. Kho lưu trữ nên xử lý trường hợp này thế nào?"],
              ["分级管理，这是档案学的常规做法。", "Tiered access, standard archival practice.", "Phân cấp quản lý, đó là cách làm thông thường của ngành lưu trữ."],
              [
                ["可以分级：公开、只给研究者看、完全保密，由提供者选择。", "Use levels: public, researchers only, fully confidential, chosen by the contributor.", "Có thể phân cấp: công khai, chỉ cho nhà nghiên cứu xem, hoàn toàn bảo mật, do người cung cấp chọn."],
                ["尊重她的意愿，只保存，不公开，以后她改主意再说。", "Respect her wish: keep, don't publish; revisit if she changes her mind.", "Tôn trọng ý bà, chỉ lưu, không công khai, sau này bà đổi ý thì tính."],
                ["可以公开她的故事，但菜谱的具体做法保密。", "Publish her story, but keep the recipe details confidential.", "Có thể công khai câu chuyện của bà, nhưng giữ bí mật cách làm cụ thể."],
              ],
            ],
            [
              ["有人说街头小吃算不上“非物质文化遗产”，太普通了。你怎么反驳？", "Some say street snacks are too ordinary to count as intangible cultural heritage. How do you rebut that?", "Có người nói đồ ăn vặt đường phố quá bình thường, không tính là di sản văn hóa phi vật thể. Em phản bác thế nào?"],
              ["反驳得有力，普通恰恰是价值所在。", "A strong rebuttal: ordinariness is exactly the value.", "Phản bác có sức nặng, bình thường chính là chỗ có giá trị."],
              [
                ["非遗保护的正是普通人的生活技艺，越普通，越容易消失。", "Intangible heritage protects exactly ordinary people's skills; the more ordinary, the easier to lose.", "Bảo vệ di sản phi vật thể chính là bảo vệ kỹ năng sống của người bình thường, càng bình thường càng dễ mất."],
                ["担担面背后有三代人的手艺和城市记忆，这不普通。", "Behind 担担面 are three generations of craft and city memory; that's not ordinary.", "Đằng sau mì gánh là tay nghề ba đời và ký ức đô thị, không hề bình thường."],
                ["“普通”不是标准，关键是有没有传承价值。", "'Ordinary' isn't the test; heritage value is.", "'Bình thường' không phải tiêu chuẩn, quan trọng là có giá trị truyền thừa không."],
              ],
            ],
          ],
          [
            [
              ["档案做好以后，你希望谁来用？", "Once built, who do you want to use it?", "Kho lưu trữ làm xong, em mong ai sử dụng?"],
              ["对，档案不只是给学者的。", "Yes; archives aren't only for scholars.", "Đúng, kho lưu trữ không chỉ dành cho học giả."],
              [
                ["研究者、厨师，还有摊主的后代。", "Researchers, cooks, and vendors' descendants.", "Nhà nghiên cứu, đầu bếp, và con cháu tiểu thương."],
                ["希望普通市民也能听到这些声音。", "I hope ordinary citizens can hear these voices too.", "Mong người dân bình thường cũng nghe được những tiếng nói này."],
              ],
            ],
            [
              ["明年你做我的研究助理，写硕士论文，怎么样？", "Next year: be my research assistant and write your master's thesis?", "Năm sau em làm trợ lý nghiên cứu cho cô, viết luận văn thạc sĩ, thế nào?"],
              ["好，我们从纪录片开始。", "Good; we'll start with the documentary.", "Tốt, mình bắt đầu từ phim tài liệu."],
              [
                ["我非常愿意，这就是我想研究的方向。", "I'd love to; it's exactly my research direction.", "Em rất sẵn lòng, đó chính là hướng em muốn nghiên cứu."],
                ["谢谢您的信任，我会认真准备。", "Thank you for trusting me; I'll prepare seriously.", "Cảm ơn cô tin tưởng, em sẽ chuẩn bị nghiêm túc."],
              ],
            ],
            [
              ["今天就到这儿，回去休息吧。", "That's all for today; go rest.", "Hôm nay đến đây thôi, về nghỉ đi."],
              ["路上慢点。", "Take care on the way.", "Đi đường cẩn thận."],
              [
                ["好的，林老师再见。", "Okay, goodbye, Professor Lin.", "Vâng, chào cô Lâm."],
                ["谢谢老师，下周见。", "Thank you; see you next week.", "Cảm ơn cô, tuần sau gặp."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
