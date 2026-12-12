import type { ArcScenes } from "../author";
import { AYI, CS, HOST, JIE, TING, WANG } from "../world";

/**
 * HSK 6 · 批判性思维与消费者权益保护 (month 6+). 小林 questions exaggerated claims, debates
 * influencer selling with 阿杰 and 婷婷, buys an ergonomic chair that turns out 货不对板, builds
 * an evidence packet, negotiates calmly with 客服小陈 and gets the platform to step in, helps
 * 王阿姨 with a dubious pillow, then writes an anti-scam guide and organises a sensible group buy.
 * Arguing from evidence, negotiating, persuading, reflecting.
 */
export const LS_HSK6: ArcScenes[] = [
  {
    id: "arc1",
    title: ["看穿夸大宣传", "Seeing through exaggerated claims", "Nhìn thấu quảng cáo phóng đại"],
    summary: ["Month 6: thesis season, and 小林 needs a proper chair. She questions 主播小美's claims, debates how influencers earn with 阿杰, talks 婷婷 through impulse buying and the advertising law, and decides to buy only on promises written in the listing.", "Tháng 6: mùa viết luận văn, 小林 cần một cái ghế tử tế. Cô chất vấn lời quảng cáo của 主播小美, tranh luận với 阿杰 về cách KOL kiếm tiền, cùng 婷婷 bàn về mua sắm bốc đồng và luật quảng cáo, rồi quyết định chỉ mua dựa trên cam kết ghi trong trang sản phẩm."],
    events: [
      {
        id: "e1",
        title: ["“医生推荐”的椅子", "The \"doctor-recommended\" chair", "Chiếc ghế 'bác sĩ khuyên dùng'"],
        bg: "douyin_livestream_studio",
        npc: HOST,
        hot: ["screen", "ringlight", "table"],
        vocab: ["夸大宣传", "依据", "认证", "承重", "材质", "质疑"],
        mood: "welcoming",
        note: ["Challenge a claim without hostility: 想请问一下…有什么依据？", "Chất vấn mà không gay gắt: 想请问一下…有什么依据？"],
        t: [
          [
            [
              ["哎呀，老粉又来我们直播间啦！今天这款人体工学椅，医生都推荐，坐一天腰都不疼，治好你的腰酸背痛！", "Oh, a regular is back in our stream! Today's ergonomic chair: doctors recommend it, sit all day without back pain, it cures your aches!", "Ôi, fan cứng lại vào phòng live rồi! Ghế công thái học hôm nay, bác sĩ cũng khuyên dùng, ngồi cả ngày không đau lưng, chữa khỏi đau mỏi lưng của bạn!"],
              ["呃……这个嘛，是我们的说法不够严谨。准确地说，它有腰托，可以减轻久坐的压力。", "Er… well, our wording wasn't rigorous enough. To be precise, it has lumbar support that reduces the strain of sitting long.", "Ờ… cái này thì cách nói của bọn mình chưa chặt chẽ. Nói chính xác là nó có đỡ lưng, giảm áp lực khi ngồi lâu."],
              [
                ["想请问一下，“医生推荐”有什么依据？一把椅子真的能治病吗？", "May I ask what 'doctor-recommended' is based on? Can a chair really cure anything?", "Cho mình hỏi, 'bác sĩ khuyên dùng' dựa trên căn cứ gì? Một cái ghế thật sự chữa được bệnh à?"],
                ["“治好腰痛”这种说法是不是有点夸大？有没有相关认证？", "Isn't 'cures back pain' a bit exaggerated? Is there any certification?", "Nói 'chữa khỏi đau lưng' có phóng đại quá không? Có chứng nhận liên quan không?"],
              ],
            ],
            [
              ["宝子们，又见面啦！这把椅子全网最低价，用上就再也不想换了！", "Everyone, we meet again! This chair is the lowest price online; once you use it you'll never want another!", "Các bạn ơi, lại gặp nhau rồi! Ghế này giá thấp nhất toàn mạng, dùng rồi không muốn đổi nữa!"],
              ["这位宝子很较真，我们去核实一下再回复大家。", "This viewer is very thorough; we'll verify and get back to everyone.", "Bạn này kỹ tính ghê, bọn mình đi xác minh rồi trả lời mọi người."],
              [
                ["“全网最低价”是怎么比出来的？能给我们看看依据吗？", "How was 'lowest price online' worked out? Can you show us the basis?", "'Giá thấp nhất toàn mạng' so ra thế nào vậy? Cho bọn mình xem căn cứ được không?"],
                ["主播，“最低价”这种说法好像不太严谨吧？", "Host, 'lowest price' doesn't sound very rigorous, does it?", "Chủ live ơi, nói 'giá thấp nhất' hình như không chặt chẽ lắm nhỉ?"],
              ],
            ],
            [
              ["老朋友好久不见！这款椅子特别火，明星同款，坐上去就像躺在云上！", "Long time no see, old friend! This chair is a hit, the same one celebrities use: sitting on it is like lying on a cloud!", "Lâu rồi không gặp bạn cũ! Ghế này đang hot lắm, cùng mẫu với người nổi tiếng, ngồi lên như nằm trên mây!"],
              ["好问题！承重一百五十公斤，铝合金脚，这些详情页上都写着。", "Good question! 150 kg load, aluminium base; it's all on the listing page.", "Câu hỏi hay! Chịu tải 150 kg, chân hợp kim nhôm, trang chi tiết đều ghi cả."],
              [
                ["明星同款不重要，我想知道它的承重和材质。", "Celebrity endorsement doesn't matter; I want to know the load rating and materials.", "Cùng mẫu với người nổi tiếng không quan trọng, mình muốn biết chịu tải và chất liệu."],
                ["能不能少说感觉，多说参数？椅子脚是什么材质的？", "Could you say less about feelings and more about specs? What's the base made of?", "Có thể bớt nói cảm giác, nói nhiều thông số hơn không? Chân ghế làm bằng chất liệu gì?"],
              ],
            ],
          ],
          [
            [
              ["那宝子还有什么想确认的？", "Anything else you'd like to confirm?", "Bạn còn muốn xác nhận gì nữa không?"],
              ["都写在详情页了，宝子可以截图保存。", "It's all on the listing; you can screenshot it.", "Đều ghi trong trang chi tiết rồi, bạn có thể chụp màn hình lưu lại."],
              [
                ["承重一百五十公斤和铝合金脚，详情页上都写清楚了吗？", "Are the 150 kg load and the aluminium base both written clearly on the listing?", "Chịu tải 150 kg và chân hợp kim nhôm, trang chi tiết đều ghi rõ chưa?"],
                ["保修多久？如果实物和描述不一样，怎么处理？", "How long is the warranty? If the real thing doesn't match the description, what happens?", "Bảo hành bao lâu? Nếu đồ thật khác mô tả thì xử lý thế nào?"],
              ],
            ],
            [
              ["很多宝子已经下单了，你还在犹豫吗？", "Lots of people have already ordered. Still hesitating?", "Nhiều bạn đặt rồi, bạn còn do dự à?"],
              ["理解理解，理性消费我们也支持。", "Understood; we support rational spending too.", "Hiểu mà, bọn mình cũng ủng hộ tiêu dùng lý trí."],
              [
                ["别人买不买和我没关系，我要先看清楚参数。", "Whether others buy is nothing to do with me; I want to read the specs first.", "Người khác mua hay không chẳng liên quan đến mình, mình phải xem kỹ thông số trước."],
                ["我想先跟朋友商量，再比较一下其他店。", "I'd like to discuss it with friends and compare other shops first.", "Mình muốn bàn với bạn bè, rồi so với các cửa hàng khác trước."],
              ],
            ],
            [
              ["说实话，你觉得我们直播间的介绍怎么样？", "Honestly, what do you think of how we present things?", "Nói thật, bạn thấy cách giới thiệu của phòng live bọn mình thế nào?"],
              ["谢谢你的建议，我们会注意用词的。", "Thanks for the suggestion; we'll watch our wording.", "Cảm ơn góp ý của bạn, bọn mình sẽ chú ý cách dùng từ."],
              [
                ["产品介绍很详细，但是有些说法太夸张了，比如“治好腰痛”。", "The product details are thorough, but some claims are over the top, like 'cures back pain'.", "Giới thiệu sản phẩm rất chi tiết, nhưng có vài cách nói quá cường điệu, ví dụ 'chữa khỏi đau lưng'."],
                ["参数讲得清楚的时候我很信任，说得太夸张反而让人怀疑。", "When the specs are clear I trust you; overstatement makes people suspicious.", "Khi thông số nói rõ thì mình rất tin, nói quá lên lại khiến người ta nghi ngờ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["主播靠什么赚钱", "How hosts make money", "Chủ live kiếm tiền bằng gì"],
        bg: "university_campus_cafe",
        npc: JIE,
        hot: ["laptop", "poster", "coffee"],
        vocab: ["带货", "佣金", "坑位费", "利益", "立场", "客观"],
        mood: "skeptical",
        note: ["Concede part, then qualify: 这话有道理，但是…不能一概而论.", "Nhượng bộ một phần rồi bổ sung: 这话有道理，但是…不能一概而论."],
        t: [
          [
            [
              ["我跟你说，主播推荐什么都别信。他们卖一单就拿佣金，能客观吗？", "I'm telling you, don't believe anything hosts recommend. They get commission on every sale; how can they be objective?", "Mình nói cậu nghe, chủ live giới thiệu gì cũng đừng tin. Họ bán một đơn là có hoa hồng, sao khách quan được?"],
              ["嗯，你这个说法比我的更全面。", "Hm, your take is more balanced than mine.", "Ừm, cách nói của cậu toàn diện hơn của mình."],
              [
                ["这话有道理，但是不能一概而论。有的主播会把缺点也讲清楚。", "That has a point, but you can't generalise. Some hosts explain the downsides too.", "Câu đó có lý, nhưng không thể vơ đũa cả nắm. Có chủ live nói rõ cả nhược điểm."],
                ["拿佣金不代表一定骗人，关键是看他说的能不能被验证。", "Taking commission doesn't mean they're lying; the key is whether what they say can be checked.", "Nhận hoa hồng không có nghĩa là lừa người, quan trọng là lời họ nói có kiểm chứng được không."],
              ],
            ],
            [
              ["你知道吗？品牌要先给主播交坑位费，卖得好不好，主播都赚钱。", "Did you know? Brands pay hosts a slot fee up front; the host earns whether it sells or not.", "Cậu biết không? Nhãn hàng phải trả phí slot cho chủ live trước, bán được hay không chủ live vẫn có tiền."],
              ["对，看清利益关系，就知道该信几分了。", "Right: see the interests, and you know how much to trust.", "Đúng, nhìn rõ quan hệ lợi ích là biết nên tin mấy phần."],
              [
                ["所以主播的立场不可能完全中立，我们要自己判断。", "So a host's stance can't be fully neutral; we have to judge for ourselves.", "Vậy lập trường của chủ live không thể hoàn toàn trung lập, mình phải tự phán đoán."],
                ["这说明他们有利益关系，推荐只能参考，不能全信。", "It shows they have a stake, so recommendations are only a reference, not gospel.", "Điều đó cho thấy họ có lợi ích, lời giới thiệu chỉ để tham khảo, không thể tin hết."],
              ],
            ],
            [
              ["说真的，直播带货到底是帮了消费者，还是坑了消费者？", "Seriously, does livestream selling help consumers or rip them off?", "Nói thật, livestream bán hàng rốt cuộc giúp người tiêu dùng hay 'hố' người tiêu dùng?"],
              ["这个回答很成熟，不是简单的好或坏。", "A mature answer, not simply good or bad.", "Câu trả lời rất chín chắn, không đơn giản là tốt hay xấu."],
              [
                ["两方面都有。它让价格更透明，但也容易让人冲动消费。", "Both. It makes prices more transparent but also makes impulse buying easy.", "Cả hai mặt. Nó làm giá minh bạch hơn, nhưng cũng dễ khiến người ta mua bốc đồng."],
                ["取决于消费者自己。会比价、会提问，就不容易被坑。", "It depends on the consumer. If you compare and ask questions, you're hard to fool.", "Tùy vào người tiêu dùng. Biết so giá, biết đặt câu hỏi thì khó bị lừa."],
              ],
            ],
          ],
          [
            [
              ["那你会怎么判断一个主播靠不靠谱？", "So how would you judge whether a host is reliable?", "Vậy cậu đánh giá chủ live có đáng tin không thế nào?"],
              ["标准很清楚，可以写进你的笔记。", "Clear criteria; put them in your notes.", "Tiêu chí rõ ràng, có thể ghi vào sổ của cậu."],
              [
                ["看他敢不敢讲缺点，说的参数和详情页一不一致。", "Whether they dare mention downsides, and whether the specs match the listing.", "Xem họ có dám nói nhược điểm không, thông số nói ra có khớp trang chi tiết không."],
                ["看他的售后怎么样，以前的买家评价好不好。", "How their after-sales is, and what past buyers say.", "Xem hậu mãi của họ thế nào, đánh giá của người mua trước có tốt không."],
              ],
            ],
            [
              ["小美今天说椅子能“治腰痛”，你怎么看？", "Today 小美 said the chair 'cures back pain'. Your view?", "Hôm nay 小美 nói ghế 'chữa đau lưng', cậu thấy sao?"],
              ["她能改口，说明还算有底线。", "That she corrected herself shows she has some standards.", "Cô ấy chịu sửa lời, chứng tỏ vẫn còn giới hạn."],
              [
                ["那是夸大宣传，不过我问了以后她马上改口了。", "That's an exaggerated claim, but she corrected it straight away when I asked.", "Đó là quảng cáo phóng đại, nhưng mình hỏi xong cô ấy sửa lời ngay."],
                ["说法有问题，但承重和材质她讲得很具体。", "The wording was wrong, but she was specific about the load and materials.", "Cách nói có vấn đề, nhưng chịu tải và chất liệu cô ấy nói rất cụ thể."],
              ],
            ],
            [
              ["那你还打算在她那儿买椅子吗？", "So are you still buying the chair from her?", "Vậy cậu còn định mua ghế ở chỗ cô ấy không?"],
              ["稳妥，有截图就有底气。", "Sensible; with screenshots you're covered.", "Chắc ăn, có ảnh chụp là có cơ sở."],
              [
                ["还在考虑，如果买，我会把详情页截图保存下来。", "Still thinking; if I buy, I'll screenshot the listing.", "Còn đang cân nhắc, nếu mua mình sẽ chụp lại trang chi tiết."],
                ["先比较一下，买的话只相信详情页写的内容。", "I'll compare first; if I buy, I'll only trust what the listing says.", "So sánh trước, nếu mua thì chỉ tin nội dung ghi trên trang chi tiết."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["婷婷又剁手了", "Tingting splurges again", "Đình Đình lại 'chặt tay'"],
        bg: "chengdu_apartment_furnished",
        npc: TING,
        hot: ["phone", "storage", "bedding"],
        vocab: ["冲动消费", "后悔", "消费主义", "焦虑", "需求", "克制"],
        mood: "apologetic",
        note: ["Empathise before advising: 我懂那种感觉…，不过…", "Đồng cảm trước khi khuyên: 我懂那种感觉…，不过…"],
        t: [
          [
            [
              ["小林，我又剁手了……昨晚看直播看到两点，买了五样东西，现在一样都不想要。", "Xiao Lin, I splurged again… watched streams till 2 a.m., bought five things, and now I don't want any of them.", "Tiểu Lâm, mình lại 'chặt tay' rồi… tối qua xem live đến hai giờ, mua năm món, giờ chẳng muốn món nào."],
              ["你说得对，我就是怕错过，结果买了一堆用不上的。", "You're right; I was afraid of missing out and bought a pile of things I won't use.", "Cậu nói đúng, mình chỉ sợ bỏ lỡ, kết quả mua một đống không dùng tới."],
              [
                ["我懂那种感觉，深夜直播最容易冲动。不过没拆的还能七天无理由退。", "I know that feeling; late-night streams are the most tempting. But unopened ones can go back within seven days.", "Mình hiểu cảm giác đó, live đêm khuya dễ bốc đồng nhất. Nhưng đồ chưa mở vẫn trả được trong bảy ngày."],
                ["别太自责，先看看哪些还能退，我们一起处理。", "Don't beat yourself up; let's see which can still be returned and sort it together.", "Đừng tự trách quá, xem món nào còn trả được, mình cùng xử lý."],
              ],
            ],
            [
              ["你看这堆快递……我当时觉得每一样都“必须要有”。", "Look at this pile of parcels… at the time each one felt like a 'must-have'.", "Cậu xem đống bưu kiện này… lúc đó mình thấy món nào cũng 'phải có'."],
              ["是啊，它们好像是在制造需求。", "Yes, it's like they manufacture the need.", "Đúng vậy, hình như họ đang tạo ra nhu cầu."],
              [
                ["“必须要有”就是主播最常用的话，让你觉得没有就落后了。", "'Must-have' is hosts' favourite phrase; it makes you feel behind without it.", "'Phải có' là câu chủ live hay dùng nhất, khiến cậu thấy không có là lạc hậu."],
                ["很多需求是直播间给我们的，不是我们自己真的需要。", "Many needs are handed to us by the stream, not things we really need.", "Nhiều nhu cầu là phòng live cho mình, chứ không phải mình thật sự cần."],
              ],
            ],
            [
              ["我是不是太容易被影响了？大家都在买，我也忍不住。", "Am I too easily influenced? Everyone's buying and I can't help it.", "Có phải mình dễ bị ảnh hưởng quá không? Mọi người đều mua, mình cũng không nhịn được."],
              ["嗯……被你这么一说，我轻松多了。", "Mm… hearing you say that, I feel much better.", "Ừm… cậu nói vậy, mình nhẹ nhõm hơn nhiều."],
              [
                ["不是你的问题，直播间就是设计来让人忍不住的。", "It's not you; streams are designed to make people unable to resist.", "Không phải lỗi của cậu, phòng live được thiết kế để người ta không nhịn được."],
                ["谁都会被影响，我以前也一样，重要的是慢慢学会克制。", "Everyone is influenced; I used to be the same. What matters is learning restraint.", "Ai cũng bị ảnh hưởng, trước mình cũng vậy, quan trọng là dần học cách kiềm chế."],
              ],
            ],
          ],
          [
            [
              ["那你是怎么忍住的？教教我。", "So how do you hold back? Teach me.", "Vậy cậu nhịn kiểu gì? Dạy mình với."],
              ["一天冷静期，这个我能做到！", "A one-day cooling-off period: I can do that!", "Một ngày bình tĩnh, cái này mình làm được!"],
              [
                ["想买的先加购物车，等一天，第二天还想要再买。", "Put it in the cart, wait a day, and buy only if you still want it.", "Muốn mua thì cho vào giỏ trước, đợi một ngày, hôm sau vẫn muốn mới mua."],
                ["我和小王有个规矩：超过一百块的东西，必须冷静一天。", "小王 and I have a rule: anything over a hundred needs a day to cool off.", "Mình với 小王 có quy tắc: đồ trên một trăm tệ phải bình tĩnh một ngày."],
              ],
            ],
            [
              ["可是不买东西，我总觉得生活缺了点什么。", "But if I don't buy things, life feels like it's missing something.", "Nhưng không mua đồ, mình luôn thấy cuộc sống thiếu thiếu gì đó."],
              ["好，那周末一起去爬山，不看直播！", "OK, let's go hiking this weekend, no streams!", "Được, cuối tuần cùng đi leo núi, không xem live!"],
              [
                ["那种感觉可能是焦虑，买东西只能让你开心一会儿。", "That feeling might be anxiety; buying only cheers you up for a moment.", "Cảm giác đó có thể là lo âu, mua đồ chỉ làm cậu vui một lúc thôi."],
                ["也许可以换一种方式放松，比如约朋友出去走走。", "Maybe relax another way, like going out with friends.", "Có lẽ đổi cách thư giãn khác, ví dụ hẹn bạn ra ngoài dạo."],
              ],
            ],
            [
              ["你觉得现在大家是不是太爱买东西了？", "Do you think people today love buying things too much?", "Cậu có thấy bây giờ mọi người quá thích mua sắm không?"],
              ["你思考得好深，像在写论文。", "That's deep; like you're writing a thesis.", "Cậu nghĩ sâu ghê, như đang viết luận văn."],
              [
                ["消费本身没问题，问题是被消费主义推着走。", "Consuming isn't the problem; being swept along by consumerism is.", "Tiêu dùng bản thân không có vấn đề, vấn đề là bị chủ nghĩa tiêu dùng đẩy đi."],
                ["有一点，很多人买的是一种感觉，不是东西本身。", "A bit; many people buy a feeling, not the thing itself.", "Có một chút, nhiều người mua một cảm giác, chứ không phải bản thân món đồ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["“全网最低”合法吗", "Is \"lowest online\" even legal?", "'Thấp nhất toàn mạng' có hợp pháp không"],
        bg: "chengdu_apartment_furnished",
        npc: TING,
        hot: ["phone", "desk", "lamp"],
        vocab: ["广告法", "绝对化用语", "违规", "举报", "合法", "误导"],
        mood: "surprised",
        note: ["Explain a rule and its purpose: 按照…规定，…，因为…容易误导消费者.", "Giải thích quy định và mục đích: 按照…规定，…，因为…容易误导消费者."],
        t: [
          [
            [
              ["你看这个直播片段，“全国第一”“最好用”“史上最低”……这样说合法吗？", "Look at this stream clip: 'number one in China', 'the best ever', 'all-time lowest'… is that legal?", "Cậu xem đoạn live này, 'số một toàn quốc', 'dễ dùng nhất', 'thấp nhất lịch sử'… nói vậy có hợp pháp không?"],
              ["原来还有这样的规定！我一直以为只是夸张一点。", "So there's a rule like that! I always thought it was just a bit of hype.", "Hóa ra còn có quy định như vậy! Mình cứ tưởng chỉ là nói quá chút thôi."],
              [
                ["按照《广告法》，广告里不能用“最”“第一”这样的绝对化用语。", "Under the Advertising Law, ads can't use absolute terms like 'best' or 'number one'.", "Theo Luật Quảng cáo, quảng cáo không được dùng từ tuyệt đối như 'nhất', 'số một'."],
                ["这些是绝对化用语，《广告法》是不允许的，因为容易误导消费者。", "Those are absolute terms; the Advertising Law forbids them because they easily mislead consumers.", "Đó là từ ngữ tuyệt đối, Luật Quảng cáo không cho phép, vì dễ gây hiểu lầm cho người tiêu dùng."],
              ],
            ],
            [
              ["主播说“用了就能瘦十斤”，你说这算不算违规？", "The host says 'use it and lose five kilos'. Does that break the rules?", "Chủ live nói 'dùng là giảm được năm cân', cậu nói có tính là vi phạm không?"],
              ["对哦，没有证据的承诺最可疑。", "Right: promises without evidence are the most suspicious.", "Đúng nhỉ, lời hứa không có bằng chứng là đáng ngờ nhất."],
              [
                ["算，承诺效果又没有依据，属于虚假宣传。", "Yes: promising results without evidence counts as false advertising.", "Có, hứa hiệu quả mà không có căn cứ là quảng cáo sai sự thật."],
                ["我觉得算，这种说法会误导消费者，可以举报。", "I think so; it misleads consumers and can be reported.", "Mình thấy có, cách nói này gây hiểu lầm cho người tiêu dùng, có thể tố cáo."],
              ],
            ],
            [
              ["直播间里天天都有人说“史上最低价”，难道都是假的？", "Every day someone says 'all-time lowest' in a stream. Are they all lying?", "Phòng live ngày nào cũng có người nói 'giá thấp nhất lịch sử', chẳng lẽ đều là giả?"],
              ["懂了，说“最低”的地方反而要多查一下。", "Got it; wherever it says 'lowest', check harder.", "Hiểu rồi, chỗ nào nói 'thấp nhất' lại càng phải tra kỹ."],
              [
                ["不一定都是假的，但是这种说法本身就不合规，而且没法证明。", "Not necessarily lies, but the wording itself breaks the rules and can't be proven.", "Không hẳn đều là giả, nhưng cách nói này bản thân đã không hợp quy định, lại không chứng minh được."],
                ["很难证明，上次那个锅就说“原价五百九十九”，结果是假的。", "It's hard to prove; that pot claimed 'was 599' and it turned out false.", "Rất khó chứng minh, lần trước cái nồi nói 'giá gốc 599', kết quả là giả."],
              ],
            ],
          ],
          [
            [
              ["那遇到这种情况，我们能做什么？", "So when we see this, what can we do?", "Vậy gặp trường hợp này, bọn mình làm được gì?"],
              ["原来消费者也有这么多办法。", "So consumers have plenty of options.", "Hóa ra người tiêu dùng cũng có nhiều cách vậy."],
              [
                ["可以在平台上举报，严重的还可以打一二三一五。", "Report it on the platform; serious cases can go to 12315.", "Có thể tố cáo trên sàn, nghiêm trọng thì còn gọi 12315."],
                ["最简单的是不买，也可以截图保存，向平台反映。", "The simplest is not buying; you can also screenshot and report to the platform.", "Đơn giản nhất là không mua, cũng có thể chụp màn hình rồi phản ánh với sàn."],
              ],
            ],
            [
              ["你觉得这些规定有用吗？", "Do you think these rules work?", "Cậu thấy những quy định này có tác dụng không?"],
              ["是，法律是底线，脑子还得自己带。", "Yes: the law is the floor; you still have to bring your own brain.", "Đúng, luật là giới hạn cuối, đầu óc vẫn phải tự mang theo."],
              [
                ["有用，但规定只是底线，消费者自己也要有判断力。", "Yes, but rules are only the baseline; consumers need judgement too.", "Có, nhưng quy định chỉ là giới hạn cuối, người tiêu dùng cũng phải có khả năng phán đoán."],
                ["有一定作用，不过执行起来很难，直播的内容太多了。", "Somewhat, but enforcement is hard; there's too much stream content.", "Có tác dụng nhất định, nhưng thực thi rất khó, nội dung livestream quá nhiều."],
              ],
            ],
            [
              ["你这么懂，是不是要写一篇帖子了？", "You know so much; are you going to write a post?", "Cậu rành vậy, có phải sắp viết một bài đăng không?"],
              ["我第一个点赞！", "I'll be the first to like it!", "Mình là người thả tim đầu tiên!"],
              [
                ["有这个想法，等我把椅子的事情搞定再说。", "I'm thinking about it, once I've sorted the chair.", "Có ý đó, đợi mình giải quyết xong chuyện cái ghế đã."],
                ["也许吧，把这半年的经验整理一下。", "Maybe; I'd pull together what I've learned this half year.", "Có thể, sắp xếp lại kinh nghiệm nửa năm nay."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["只相信写下来的承诺", "Trusting only written promises", "Chỉ tin lời cam kết bằng văn bản"],
        bg: "university_campus_cafe",
        npc: JIE,
        hot: ["laptop", "phone", "notebook"],
        vocab: ["详情页", "截图", "承诺", "保障", "风险", "决定"],
        mood: "explaining",
        note: ["Justify a decision and its safeguard: 我决定…，不过我已经…，万一…", "Lý giải quyết định và biện pháp phòng ngừa: 我决定…，不过我已经…，万一…"],
        t: [
          [
            [
              ["椅子最后怎么决定的？我看你研究了一个星期。", "What did you decide about the chair? You researched it for a week.", "Cuối cùng quyết định cái ghế thế nào? Thấy cậu nghiên cứu cả tuần."],
              ["思路很清楚，买之前就想好了万一的情况。", "Clear thinking: you planned for the worst before buying.", "Tư duy rõ ràng, trước khi mua đã nghĩ sẵn trường hợp xấu."],
              [
                ["我决定在小美那儿买，不过我已经把详情页截图了，万一不对就有证据。", "I'm buying from 小美, but I've screenshotted the listing, so if it's wrong I have evidence.", "Mình quyết định mua ở chỗ 小美, nhưng đã chụp lại trang chi tiết, lỡ không đúng thì có bằng chứng."],
                ["买了，参数比别家好，承重和材质都写在详情页上了。", "Bought it; the specs beat the others, and the load and materials are on the listing.", "Mua rồi, thông số tốt hơn nhà khác, chịu tải và chất liệu đều ghi trên trang chi tiết."],
              ],
            ],
            [
              ["你不是说主播的话只能参考吗？怎么还在直播间买？", "Didn't you say hosts are only a reference? Why buy in the stream?", "Cậu chẳng bảo lời chủ live chỉ để tham khảo à? Sao vẫn mua trong phòng live?"],
              ["有道理，口说无凭，写下来才算数。", "Fair: spoken words prove nothing; written ones count.", "Có lý, lời nói gió bay, ghi ra mới tính."],
              [
                ["我不是相信主播说的，是相信详情页写的，那是商家的承诺。", "I'm not trusting what the host says, but what the listing says; that's the seller's commitment.", "Mình không tin lời chủ live, mà tin nội dung trang chi tiết, đó là cam kết của người bán."],
                ["她那儿价格合理，而且所有参数都写下来了，出了问题有依据。", "Her price is fair and every spec is in writing, so there's a basis if something goes wrong.", "Giá chỗ cô ấy hợp lý, mọi thông số đều ghi rõ, có vấn đề thì có căn cứ."],
              ],
            ],
            [
              ["人体工学椅贵，选错了很麻烦。你最后选的哪一把？", "Ergonomic chairs are pricey; picking wrong is a pain. Which did you go with?", "Ghế công thái học đắt, chọn sai rất phiền. Cuối cùng cậu chọn cái nào?"],
              ["稳！截图保存，这是老手的做法。", "Solid! Saving screenshots is what pros do.", "Chắc cú! Chụp lại lưu giữ, đây là cách của dân lão luyện."],
              [
                ["小美直播间那把，承重一百五十公斤，铝合金脚，我都截图了。", "The one from 小美's stream: 150 kg load, aluminium base, and I screenshotted it all.", "Cái ở phòng live của 小美, chịu tải 150 kg, chân hợp kim nhôm, mình chụp lại hết rồi."],
                ["我选了参数最好的那把，下单前把承诺都截图保存了。", "The one with the best specs; I saved screenshots of the promises before ordering.", "Mình chọn cái thông số tốt nhất, trước khi đặt đã chụp lưu hết các cam kết."],
              ],
            ],
          ],
          [
            [
              ["万一到货和描述不一样，你打算怎么办？", "If it arrives and doesn't match the description, what will you do?", "Lỡ hàng tới không giống mô tả, cậu định làm thế nào?"],
              ["冷静、有证据，这样谁都不怕。", "Calm and with evidence: then you fear no one.", "Bình tĩnh, có bằng chứng, vậy thì chẳng sợ ai."],
              [
                ["先拍开箱照片，再拿证据找客服，不行就申请平台介入。", "Photograph the unboxing, take the evidence to customer service, and if that fails, ask the platform to step in.", "Chụp ảnh mở hộp trước, rồi mang bằng chứng tìm chăm sóc khách hàng, không được thì xin sàn can thiệp."],
                ["冷静地跟客服沟通，用事实说话，不乱发脾气。", "Talk calmly to customer service and let the facts speak, without losing my temper.", "Bình tĩnh trao đổi với chăm sóc khách hàng, để sự thật lên tiếng, không nổi nóng bừa."],
              ],
            ],
            [
              ["你觉得这次买得冒险吗？", "Do you think this purchase is risky?", "Cậu thấy lần mua này có mạo hiểm không?"],
              ["风险能控制住，就不算冒险。", "If the risk is managed, it's not really a gamble.", "Rủi ro kiểm soát được thì không tính là mạo hiểm."],
              [
                ["有一点风险，但是我做好了准备，有保障。", "A little, but I'm prepared and protected.", "Có chút rủi ro, nhưng mình chuẩn bị rồi, có bảo đảm."],
                ["网购都有风险，关键是出了问题能不能解决。", "Online shopping always has risk; what matters is whether problems can be fixed.", "Mua online đều có rủi ro, quan trọng là có vấn đề thì giải quyết được không."],
              ],
            ],
            [
              ["什么时候到？到了告诉我好不好用。", "When does it arrive? Tell me how it is.", "Khi nào tới? Tới rồi kể mình nghe dùng tốt không nhé."],
              ["好，等你的“开箱报告”。", "OK, I'll wait for your 'unboxing report'.", "Được, đợi 'báo cáo mở hộp' của cậu."],
              [
                ["这周末就到，我到时候认真检查一下。", "This weekend; I'll check it carefully then.", "Cuối tuần này tới, lúc đó mình kiểm tra kỹ."],
                ["后天到，开箱的时候我会拍照。", "The day after tomorrow; I'll take photos when I open it.", "Ngày kia tới, lúc mở hộp mình sẽ chụp ảnh."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["货不对板：理性维权", "Not as described: standing up for your rights", "Hàng không đúng mô tả: bảo vệ quyền lợi"],
    summary: ["The chair arrives with a plastic base and a 100 kg label. 小林 builds an evidence packet, turns down a coupon, keeps her temper with 客服小陈, asks the platform to step in, helps 王阿姨 with a dubious pillow, and gets a full refund.", "Chiếc ghế tới với chân nhựa và nhãn chịu tải 100 kg. 小林 gom bằng chứng, từ chối phiếu giảm giá, giữ bình tĩnh với 客服小陈, xin sàn can thiệp, giúp 王阿姨 với chiếc gối đáng ngờ, và được hoàn tiền đầy đủ."],
    events: [
      {
        id: "e1",
        title: ["开箱发现问题", "Problems on unboxing", "Mở hộp phát hiện vấn đề"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["chair", "phone", "desk"],
        vocab: ["货不对板", "证据", "标签", "开箱", "截图", "描述"],
        mood: "surprised",
        prop: { type: "evidence_dispute_builder", prompt: ["The chair doesn't match the listing. Pick the evidence that proves it to the seller; leave out anything that's just feelings.", "Ghế không khớp mô tả. Chọn bằng chứng chứng minh với người bán; bỏ những thứ chỉ là cảm xúc."], goal: { mode: "seller" } },
        note: ["Facts first, in order: listing, photos, label.", "Sự thật trước, theo thứ tự: trang chi tiết, ảnh, nhãn."],
        t: [
          [
            [
              ["椅子到了！咦，这椅子脚怎么是塑料的？详情页不是写铝合金吗？", "The chair's here! Huh, why is the base plastic? Didn't the listing say aluminium?", "Ghế tới rồi! Ơ, sao chân ghế lại bằng nhựa? Trang chi tiết chẳng ghi hợp kim nhôm à?"],
              ["证据这么齐，他们没法不认。", "With evidence that complete, they can't deny it.", "Bằng chứng đầy đủ thế này, họ không chối được."],
              [
                ["货不对板。我准备好了{dish}，先找商家。", "It's not as described. I've got {dish} ready; the seller first.", "Hàng không đúng mô tả. Mình chuẩn bị {dish} rồi, tìm người bán trước."],
                ["对，我要用{dish}证明这不是详情页上的那把。", "Right, I'll use {dish} to prove this isn't the chair on the listing.", "Đúng, mình sẽ dùng {dish} để chứng minh đây không phải cái ghế trên trang chi tiết."],
              ],
            ],
            [
              ["你看底下这个标签，承重一百公斤！不是一百五吗？", "Look at the label underneath: 100 kg load! Wasn't it 150?", "Cậu xem nhãn dưới này, chịu tải 100 kg! Không phải 150 à?"],
              ["这下有铁证了。", "Now that's hard evidence.", "Giờ có bằng chứng thép rồi."],
              [
                ["你帮我拍清楚。{dish}，这些放在一起就够了。", "Help me get a clear photo. {dish}: together that's enough.", "Cậu chụp rõ giúp mình. {dish}, gộp lại là đủ."],
                ["标签和详情页对不上，我整理一下：{dish}。", "The label doesn't match the listing. Let me put together: {dish}.", "Nhãn với trang chi tiết không khớp, mình tổng hợp lại: {dish}."],
              ],
            ],
            [
              ["网布都起球了……气死我了，要不要直接给差评？", "The mesh is already pilling… so annoying. Shall we just leave a bad review?", "Lưới đã bị xù rồi… tức chết đi được, có nên đánh giá xấu luôn không?"],
              ["嗯，有理有据，比发火有用。", "Mm, reasoned and evidenced; more useful than getting angry.", "Ừm, có lý có cứ, hữu ích hơn nổi giận."],
              [
                ["先别急，用事实说话：{dish}。", "Hold on; let the facts speak: {dish}.", "Khoan đã, để sự thật lên tiếng: {dish}."],
                ["差评以后再说，我先把{dish}发给商家。", "The review can wait; I'll send the seller {dish} first.", "Đánh giá để sau, mình gửi {dish} cho người bán trước."],
              ],
            ],
          ],
          [
            [
              ["要不要把你生气的话也写上？让他们知道你有多不满。", "Should you write how angry you are too? Let them know how unhappy you are.", "Có nên viết cả những lời bực tức không? Cho họ biết cậu bất mãn thế nào."],
              ["也对，情绪解决不了问题。", "True; emotions won't solve it.", "Cũng đúng, cảm xúc không giải quyết được vấn đề."],
              [
                ["不用，生气的话不算证据，只会让沟通更难。", "No; anger isn't evidence and only makes talking harder.", "Không cần, lời bực tức không tính là bằng chứng, chỉ làm trao đổi khó hơn."],
                ["写清楚事实就够了，语气要礼貌但坚定。", "Stating the facts clearly is enough; polite but firm.", "Ghi rõ sự thật là đủ, giọng điệu lịch sự nhưng kiên quyết."],
              ],
            ],
            [
              ["你想要什么结果？换货还是退款？", "What outcome do you want? Exchange or refund?", "Cậu muốn kết quả gì? Đổi hàng hay hoàn tiền?"],
              ["目标明确，谈的时候就不会被带偏。", "A clear goal means you won't get sidetracked.", "Mục tiêu rõ ràng thì lúc nói chuyện không bị dắt mũi."],
              [
                ["退货退款，运费应该由商家承担，因为是他们的问题。", "Return and refund, with the seller paying shipping, since it's their fault.", "Trả hàng hoàn tiền, phí ship người bán phải chịu, vì lỗi của họ."],
                ["我想退货退款，不想要优惠券这种补偿。", "Return and refund; I don't want coupons as compensation.", "Mình muốn trả hàng hoàn tiền, không muốn bù bằng phiếu giảm giá."],
              ],
            ],
            [
              ["那这几天你坐什么写论文？", "So what will you sit on to write your thesis meanwhile?", "Vậy mấy hôm nay cậu ngồi gì viết luận văn?"],
              ["行，我那把借你，赶紧去找客服吧。", "OK, borrow mine; go contact customer service.", "Được, cho cậu mượn cái của mình, mau đi tìm chăm sóc khách hàng đi."],
              [
                ["先坐原来的椅子，这把不能再用了，免得影响退货。", "My old chair; I shouldn't use this one, so the return isn't affected.", "Ngồi ghế cũ trước, cái này không dùng nữa, kẻo ảnh hưởng trả hàng."],
                ["先放着不用，保持原样，方便退货。", "I'll leave it unused, as it is, to make returning easy.", "Để đó không dùng, giữ nguyên trạng, tiện trả hàng."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["和客服讲道理", "Reasoning with customer service", "Nói lý với chăm sóc khách hàng"],
        bg: "chengdu_apartment_furnished",
        npc: CS,
        hot: ["chair", "phone"],
        vocab: ["退货退款", "补偿", "承担", "诉求", "合理", "协商"],
        mood: "apologetic",
        note: ["Decline an offer while keeping the door open: 谢谢…，不过我的诉求是…", "Từ chối đề nghị mà vẫn giữ thiện chí: 谢谢…，不过我的诉求是…"],
        t: [
          [
            [
              ["亲，您好！我是客服小陈。看到您发来的照片了，真的很抱歉。我们给您补偿一张三十元优惠券，可以吗？", "Hi! Xiaochen from customer service. I've seen your photos; we're really sorry. Can we compensate you with a 30-yuan coupon?", "Chào bạn! Tôi là 客服小陈. Đã xem ảnh bạn gửi, thật sự rất xin lỗi. Chúng tôi bù cho bạn phiếu giảm giá 30 tệ, được không ạ?"],
              ["明白您的诉求了，我向主管申请一下。", "I understand your request; I'll apply to my supervisor.", "Tôi hiểu yêu cầu của bạn rồi, tôi xin ý kiến quản lý."],
              [
                ["谢谢，不过我的诉求是退货退款，运费由你们承担。", "Thank you, but what I'm asking for is a return and refund, with you covering shipping.", "Cảm ơn, nhưng yêu cầu của mình là trả hàng hoàn tiền, phí ship các bạn chịu."],
                ["优惠券解决不了问题，实物和描述不一致，我要求退货退款。", "A coupon doesn't fix it; the item doesn't match the description, so I'm requesting a return and refund.", "Phiếu giảm giá không giải quyết được, hàng thật không khớp mô tả, mình yêu cầu trả hàng hoàn tiền."],
              ],
            ],
            [
              ["您好，又是您！这次是椅子有问题吗？", "Hello, it's you again! Is it the chair this time?", "Xin chào, lại là bạn! Lần này ghế có vấn đề à?"],
              ["确实和详情页不一样，真的对不起。", "It really doesn't match the listing; I'm truly sorry.", "Đúng là không giống trang chi tiết, thật sự xin lỗi."],
              [
                ["对，详情页写铝合金脚、承重一百五，实物是塑料脚、标签写一百。", "Yes: the listing says aluminium base, 150 kg; the real one has a plastic base and a 100 kg label.", "Đúng, trang chi tiết ghi chân hợp kim nhôm, chịu tải 150, đồ thật chân nhựa, nhãn ghi 100."],
                ["是的，货不对板，证据我都发给您了，请您看一下。", "Yes, it's not as described. I've sent you all the evidence; please take a look.", "Vâng, hàng không đúng mô tả, bằng chứng mình gửi hết rồi, bạn xem giúp."],
              ],
            ],
            [
              ["亲，可能是批次不同，其实塑料脚也很结实的。要不给您退二十块差价？", "It might be a different batch; plastic bases are actually sturdy too. How about refunding a 20-yuan difference?", "Có thể khác lô hàng, thật ra chân nhựa cũng chắc lắm. Hay hoàn bạn 20 tệ chênh lệch?"],
              ["您说得有道理，我这就去申请。", "You have a point; I'll apply right away.", "Bạn nói có lý, tôi đi xin ngay."],
              [
                ["批次不同不是理由，我买的是详情页上描述的那一把。", "A different batch isn't an excuse; I bought the one described on the listing.", "Khác lô không phải lý do, mình mua cái được mô tả trên trang chi tiết."],
                ["承重差了五十公斤，这是安全问题，退差价不合理。", "The load rating is 50 kg less; that's a safety issue, and a price difference isn't reasonable.", "Chịu tải chênh 50 kg, đây là vấn đề an toàn, hoàn chênh lệch không hợp lý."],
              ],
            ],
          ],
          [
            [
              ["您看能不能先换一把新的？", "Could we swap it for a new one first?", "Bạn xem có thể đổi cái mới trước được không?"],
              ["好的，我理解，那就按退货退款处理。", "OK, I understand; we'll process a return and refund.", "Vâng, tôi hiểu, vậy xử lý trả hàng hoàn tiền."],
              [
                ["如果新的还是塑料脚，换了也没用，我还是选择退款。", "If the new one has a plastic base too, swapping is pointless; I'll still choose a refund.", "Nếu cái mới vẫn chân nhựa thì đổi cũng vô ích, mình vẫn chọn hoàn tiền."],
                ["谢谢，但我已经不太信任这款产品了，请直接退款。", "Thanks, but I no longer trust this product; please just refund.", "Cảm ơn, nhưng mình không còn tin sản phẩm này lắm, xin hoàn tiền trực tiếp."],
              ],
            ],
            [
              ["主管那边需要一点时间，您能等一下吗？", "My supervisor needs a little time. Could you wait?", "Bên quản lý cần chút thời gian, bạn đợi một chút được không?"],
              ["好的，明天下午之前一定给您答复。", "Yes, you'll have an answer by tomorrow afternoon.", "Vâng, trước chiều mai chắc chắn trả lời bạn."],
              [
                ["可以，请问最晚什么时候能给我答复？", "Sure. When at the latest can you get back to me?", "Được, xin hỏi muộn nhất khi nào trả lời mình được?"],
                ["能等，但希望明天之前有结果。", "I can wait, but I hope for a result by tomorrow.", "Đợi được, nhưng mong trước mai có kết quả."],
              ],
            ],
            [
              ["给您添麻烦了，您还有什么要求吗？", "Sorry for the trouble. Any other requests?", "Làm phiền bạn rồi, bạn còn yêu cầu gì không?"],
              ["收到，我会写在申请里的。", "Noted; I'll put it in the request.", "Đã nhận, tôi sẽ ghi vào đơn."],
              [
                ["希望退货的时候上门取件，运费不用我先垫付。", "I'd like the return picked up from my door, without me fronting the shipping.", "Mong khi trả hàng thì đến tận nơi lấy, mình không phải ứng trước phí ship."],
                ["也希望你们把详情页改正，别让别人再买错。", "And please correct the listing so others don't buy the wrong thing.", "Cũng mong các bạn sửa lại trang chi tiết, đừng để người khác mua nhầm nữa."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["客服拖延", "Customer service stalls", "Chăm sóc khách hàng trì hoãn"],
        bg: "chengdu_apartment_furnished",
        npc: CS,
        hot: ["chair", "phone", "desk"],
        vocab: ["拖延", "期限", "平台介入", "答复", "立场", "坚定"],
        mood: "strict",
        note: ["Set a deadline and name the next step, calmly: 如果…之前…，我只能…", "Đặt hạn chót và nói rõ bước tiếp theo một cách bình tĩnh: 如果…之前…，我只能…"],
        t: [
          [
            [
              ["您好，主管说这个情况比较特殊，还要再核实一下，可能要等三到五个工作日。", "Hello, my supervisor says this case is unusual and needs further checking; it may take three to five working days.", "Xin chào, quản lý nói trường hợp này khá đặc biệt, cần xác minh thêm, có thể phải đợi ba đến năm ngày làm việc."],
              ["我明白了，我马上再催一下主管。", "Understood; I'll chase my supervisor right away.", "Tôi hiểu rồi, tôi giục quản lý ngay."],
              [
                ["证据已经很清楚了。如果明天之前还没有答复，我只能申请平台介入。", "The evidence is already clear. If there's no answer by tomorrow, I'll have to ask the platform to step in.", "Bằng chứng đã rất rõ. Nếu trước mai vẫn chưa có trả lời, mình đành xin sàn can thiệp."],
                ["昨天您说今天下午给答复，现在又要等五天，这不太合理。", "Yesterday you said I'd hear today; now it's five more days. That isn't reasonable.", "Hôm qua bạn nói chiều nay trả lời, giờ lại phải đợi năm ngày, như vậy không hợp lý lắm."],
              ],
            ],
            [
              ["亲，其实很多买家都说这把椅子挺好的，您要不再试用几天？", "Actually lots of buyers say this chair is great. Why not try it a few more days?", "Thật ra nhiều người mua nói ghế này khá tốt, bạn dùng thử thêm vài ngày nhé?"],
              ["好的，我理解您的立场，会尽快处理。", "OK, I understand your position; we'll handle it quickly.", "Vâng, tôi hiểu lập trường của bạn, sẽ xử lý sớm nhất."],
              [
                ["别人觉得好不好，跟我的椅子货不对板没有关系。", "Whether others like it has nothing to do with my chair not matching the description.", "Người khác thấy tốt hay không chẳng liên quan đến việc ghế của mình không đúng mô tả."],
                ["我不想再试了，请按照我的诉求处理。", "I don't want to try it further; please handle my request.", "Mình không muốn thử nữa, xin xử lý theo yêu cầu của mình."],
              ],
            ],
            [
              ["实在不好意思，系统显示您的申请还在审核中。", "I'm really sorry; the system shows your request is still under review.", "Thật ngại quá, hệ thống hiển thị đơn của bạn vẫn đang được xét duyệt."],
              ["收到，我今天之内给您一个明确的结果。", "Noted; I'll give you a definite result today.", "Đã nhận, trong hôm nay tôi sẽ cho bạn kết quả rõ ràng."],
              [
                ["我理解您也是按流程办事，但请给我一个具体的处理时间。", "I understand you follow procedure, but please give me a specific time.", "Mình hiểu bạn làm theo quy trình, nhưng xin cho mình thời gian xử lý cụ thể."],
                ["已经两天了，请问审核卡在哪一步？", "It's been two days. Which step is the review stuck at?", "Đã hai ngày rồi, xin hỏi xét duyệt đang kẹt ở bước nào?"],
              ],
            ],
          ],
          [
            [
              ["您别生气，我们也是想解决问题的。", "Please don't be angry; we want to solve this too.", "Bạn đừng giận, bọn tôi cũng muốn giải quyết vấn đề."],
              ["谢谢您这么理解，我会继续跟进。", "Thank you for being so understanding; I'll follow up.", "Cảm ơn bạn đã thông cảm, tôi sẽ tiếp tục theo dõi."],
              [
                ["我没有生气，只是希望按事实处理，我知道你也很为难。", "I'm not angry; I just want it handled on the facts. I know it's hard for you too.", "Mình không giận, chỉ mong xử lý theo sự thật, mình biết bạn cũng khó xử."],
                ["我理解，这不是你个人的问题，我们一起把它解决。", "I understand it's not your personal fault; let's solve it together.", "Mình hiểu, đây không phải lỗi của cá nhân bạn, mình cùng giải quyết."],
              ],
            ],
            [
              ["如果平台介入，处理时间也许更长哦。", "If the platform steps in, it might take even longer.", "Nếu sàn can thiệp, thời gian xử lý có khi còn lâu hơn đấy."],
              ["……好的，我明白了。", "…OK, I understand.", "…Vâng, tôi hiểu rồi."],
              [
                ["没关系，我有完整的证据，愿意等平台的结果。", "That's fine; I have complete evidence and I'm willing to wait for the platform.", "Không sao, mình có đủ bằng chứng, sẵn lòng đợi kết quả của sàn."],
                ["时间长一点我能接受，但结果必须公平。", "I can accept longer, but the result must be fair.", "Lâu hơn chút mình chấp nhận được, nhưng kết quả phải công bằng."],
              ],
            ],
            [
              ["那我再帮您问问，您先别申请平台介入，好吗？", "Let me ask again for you. Please don't apply to the platform yet, OK?", "Vậy tôi hỏi lại giúp bạn, bạn tạm đừng xin sàn can thiệp nhé?"],
              ["好的，明天中午之前一定答复您。", "OK, you'll have an answer by noon tomorrow without fail.", "Vâng, trước trưa mai chắc chắn trả lời bạn."],
              [
                ["可以，我等到明天中午。到时候没结果，我就申请。", "OK, I'll wait until noon tomorrow. If there's no result, I'll apply.", "Được, mình đợi đến trưa mai. Đến lúc đó không có kết quả thì mình xin."],
                ["好，最后一次。我希望明天能看到退款申请通过。", "OK, one last time. I hope to see the refund approved tomorrow.", "Được, lần cuối. Mình mong mai thấy đơn hoàn tiền được duyệt."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["申请平台介入", "Asking the platform to step in", "Xin sàn can thiệp"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["chair", "phone", "desk"],
        vocab: ["平台介入", "举证", "申诉", "交易记录", "直播回放", "消费者权益"],
        mood: "explaining",
        prop: { type: "evidence_dispute_builder", prompt: ["The seller stalled. Build the packet the platform needs: the deal itself, what the host promised, and what was said in chat.", "Người bán trì hoãn. Lập hồ sơ sàn cần: bản thân giao dịch, lời chủ live đã hứa, và nội dung đã chat."], goal: { mode: "platform" } },
        note: ["Describe the packet as a whole: 除了…，我还准备了…", "Mô tả cả bộ hồ sơ: 除了…，我还准备了…"],
        t: [
          [
            [
              ["中午了，客服还是没消息？那就申请平台介入吧！平台要什么证据？", "It's noon and still nothing from customer service? Then ask the platform to step in! What evidence do they need?", "Trưa rồi mà chăm sóc khách hàng vẫn im à? Vậy xin sàn can thiệp đi! Sàn cần bằng chứng gì?"],
              ["这么全，平台一看就明白了。", "So complete; the platform will get it at a glance.", "Đầy đủ thế này, sàn nhìn là hiểu ngay."],
              [
                ["除了照片和标签，我还准备了{dish}。", "Besides the photos and label, I've prepared {dish}.", "Ngoài ảnh và nhãn, mình còn chuẩn bị {dish}."],
                ["平台需要{dish}，证明商家承诺过什么。", "The platform needs {dish} to show what the seller promised.", "Sàn cần {dish} để chứng minh người bán đã hứa gì."],
              ],
            ],
            [
              ["直播里小美说的话也能当证据吗？", "Can what 小美 said in the stream count as evidence too?", "Lời 小美 nói trong live cũng tính là bằng chứng được à?"],
              ["厉害，连回放都找到了。", "Impressive, you even found the replay.", "Giỏi thật, tìm được cả đoạn phát lại."],
              [
                ["能，我找到了回放。加上{dish}，就很完整了。", "Yes, I found the replay. Together with {dish}, it's complete.", "Được, mình tìm được đoạn phát lại rồi. Cộng thêm {dish}, rất đầy đủ."],
                ["当然，{dish}都能证明她亲口说过铝合金脚。", "Of course; {dish} all prove she said 'aluminium base' herself.", "Tất nhiên, {dish} đều chứng minh cô ấy tự nói chân hợp kim nhôm."],
              ],
            ],
            [
              ["你那个生气的长文要不要也交上去？", "Do you want to submit your angry rant too?", "Bài dài bực tức của cậu có nộp luôn không?"],
              ["对，平台只看证据，不看谁嗓门大。", "Right; the platform looks at evidence, not who shouts loudest.", "Đúng, sàn chỉ xem bằng chứng, không xem ai to tiếng."],
              [
                ["不交，那个没用。平台要的是{dish}。", "No, that's useless. The platform wants {dish}.", "Không nộp, cái đó vô dụng. Sàn cần {dish}."],
                ["不用，我只交事实：{dish}。", "No need; I'm only submitting facts: {dish}.", "Không cần, mình chỉ nộp sự thật: {dish}."],
              ],
            ],
          ],
          [
            [
              ["申诉理由你打算怎么写？", "How will you write the grounds for the complaint?", "Lý do khiếu nại cậu định viết thế nào?"],
              ["简单清楚，比写一大段强多了。", "Short and clear; much better than a long paragraph.", "Ngắn gọn rõ ràng, hơn hẳn viết cả đoạn dài."],
              [
                ["三句话：承诺了什么，收到了什么，我要求什么。", "Three sentences: what was promised, what arrived, what I'm asking for.", "Ba câu: đã hứa gì, nhận được gì, mình yêu cầu gì."],
                ["写清楚商品和描述不一致，商家拖延，要求退货退款。", "That the item doesn't match the description, the seller stalled, and I request a return and refund.", "Ghi rõ hàng không khớp mô tả, người bán trì hoãn, yêu cầu trả hàng hoàn tiền."],
              ],
            ],
            [
              ["说真的，为了几百块折腾这么久，值得吗？", "Honestly, all this hassle for a few hundred yuan: worth it?", "Nói thật, vì vài trăm tệ mà loay hoay lâu vậy, có đáng không?"],
              ["说得好，我以后也不忍了。", "Well said; I won't just put up with it either.", "Nói hay lắm, sau này mình cũng không nhịn nữa."],
              [
                ["值得，这是消费者权益，不只是钱的问题。", "Yes; it's about consumer rights, not just money.", "Đáng, đây là quyền lợi người tiêu dùng, không chỉ là chuyện tiền."],
                ["如果大家都不说，商家就会一直这样骗下去。", "If nobody speaks up, sellers will keep doing this.", "Nếu ai cũng im lặng, người bán sẽ cứ lừa mãi như vậy."],
              ],
            ],
            [
              ["提交了吗？平台多久处理？", "Submitted? How long will the platform take?", "Nộp chưa? Sàn xử lý bao lâu?"],
              ["好，等结果，晚上请你吃火锅压压惊。", "OK, we wait. Hotpot's on me tonight to calm your nerves.", "Được, đợi kết quả, tối mình mời cậu ăn lẩu cho đỡ căng thẳng."],
              [
                ["提交了，页面说两到三个工作日给结果。", "Done; the page says a result in two to three working days.", "Nộp rồi, trang nói hai đến ba ngày làm việc có kết quả."],
                ["刚提交，现在就等平台的判断了。", "Just submitted; now we wait for the platform's ruling.", "Vừa nộp, giờ chỉ đợi phán quyết của sàn."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["王阿姨的神奇枕头", "Wang Ayi's miracle pillow", "Chiếc gối thần kỳ của cô Vương"],
        bg: "neighbor_hallway",
        npc: AYI,
        hot: ["parcel", "door", "notice"],
        vocab: ["保健", "功效", "夸大", "退货", "七天无理由", "提醒"],
        mood: "confused",
        note: ["Advise an elder tactfully: 阿姨，我不是说…，只是…", "Khuyên người lớn tuổi khéo léo: 阿姨，我不是说…，只是…"],
        t: [
          [
            [
              ["小林，你来得正好！阿姨在直播间买了个枕头，说能治失眠、降血压，三百九十八呢。你帮我看看？", "Xiao Lin, perfect timing! I bought a pillow in a livestream; they say it cures insomnia and lowers blood pressure. 398 yuan! Can you take a look?", "Tiểu Lâm, cháu đến đúng lúc! Cô mua cái gối trong phòng live, nói chữa mất ngủ, hạ huyết áp, những 398 tệ. Cháu xem giúp cô?"],
              ["哎呀，听你这么一说，是有点玄乎。", "Oh my, now you put it that way, it does sound far-fetched.", "Ôi chao, nghe cháu nói vậy, đúng là hơi huyền hoặc."],
              [
                ["阿姨，我不是说枕头不好，只是“治病”这种功效没有依据，属于夸大宣传。", "Auntie, I'm not saying the pillow's bad, only that claims like 'curing illness' have no basis; it's exaggerated advertising.", "Cô ơi, cháu không nói gối không tốt, chỉ là công dụng 'chữa bệnh' không có căn cứ, là quảng cáo phóng đại."],
                ["阿姨，枕头是生活用品，不是药，说能降血压肯定有问题。", "Auntie, a pillow is a household item, not medicine; claiming it lowers blood pressure is definitely a problem.", "Cô ơi, gối là đồ dùng sinh hoạt, không phải thuốc, nói hạ được huyết áp chắc chắn có vấn đề."],
              ],
            ],
            [
              ["主播说只剩最后十个，我一着急就拍了。现在想想有点后悔。", "The host said only ten left, so I panicked and bought it. Now I regret it a bit.", "Chủ live nói chỉ còn mười cái cuối, cô sốt ruột nên chốt luôn. Giờ nghĩ lại hơi hối hận."],
              ["原来是这样，阿姨又学到了。", "So that's how it is; I've learned something again.", "Hóa ra là vậy, cô lại học được rồi."],
              [
                ["“只剩最后十个”是常见的套路，就是让人着急下单。", "'Only ten left' is a common trick to make people order in a hurry.", "'Chỉ còn mười cái cuối' là chiêu quen thuộc, để người ta vội đặt hàng."],
                ["阿姨，我以前也被这句话骗过，没关系，还能想办法。", "Auntie, I fell for that line before too. Don't worry, we can sort it out.", "Cô ơi, trước đây cháu cũng bị câu này lừa, không sao, vẫn còn cách."],
              ],
            ],
            [
              ["你看这个快递，还没拆呢。说是“磁疗”，我也不懂，你懂吗？", "Look, this parcel's still unopened. It says 'magnetic therapy'. I don't understand it; do you?", "Cháu xem bưu kiện này, chưa mở đâu. Nói là 'trị liệu từ tính', cô cũng không hiểu, cháu hiểu không?"],
              ["还是你们年轻人懂得多。", "You young people know so much more.", "Vẫn là người trẻ các cháu biết nhiều."],
              [
                ["这些词听起来很厉害，其实没有科学依据，阿姨别太相信。", "Words like that sound impressive but have no scientific basis; don't put too much faith in them.", "Những từ này nghe rất ghê gớm, thật ra không có căn cứ khoa học, cô đừng tin quá."],
                ["没拆正好！我帮您查一下能不能退。", "Unopened is perfect! Let me check if you can return it.", "Chưa mở càng tốt! Cháu kiểm tra giúp cô xem trả được không."],
              ],
            ],
          ],
          [
            [
              ["那还能退吗？阿姨不会弄。", "Can it still go back? I don't know how.", "Vậy còn trả được không? Cô không biết làm."],
              ["哎哟，太谢谢你了，比我儿子还耐心。", "Oh, thank you so much; you're more patient than my son.", "Ôi, cảm ơn cháu nhiều, còn kiên nhẫn hơn con trai cô."],
              [
                ["能，七天无理由退货，没拆就更简单，我帮您在手机上申请。", "Yes, seven-day no-reason returns, and unopened is even easier. I'll apply on your phone.", "Được ạ, đổi trả bảy ngày không cần lý do, chưa mở càng dễ, cháu xin giúp cô trên điện thoại."],
                ["可以退的，我教您一步一步操作，下次您自己也会了。", "It can; I'll walk you through it step by step so you can do it yourself next time.", "Trả được ạ, cháu chỉ cô từng bước, lần sau cô tự làm được."],
              ],
            ],
            [
              ["以后阿姨看直播，要注意什么？", "When I watch streams from now on, what should I watch out for?", "Sau này cô xem live, phải chú ý gì?"],
              ["好，阿姨记住了，下次先问你。", "OK, I'll remember. Next time I'll ask you first.", "Được, cô nhớ rồi, lần sau hỏi cháu trước."],
              [
                ["说能治病的都别信，着急的时候先放一放，第二天再决定。", "Don't believe anything that claims to cure illness, and when you feel rushed, wait a day.", "Cái gì nói chữa được bệnh thì đừng tin, lúc sốt ruột thì để đó, hôm sau rồi quyết."],
                ["保健的东西最好先问问医生，别只听主播说。", "For health products, ask a doctor first; don't just listen to hosts.", "Đồ bảo vệ sức khỏe tốt nhất hỏi bác sĩ trước, đừng chỉ nghe chủ live."],
              ],
            ],
            [
              ["听小王说，你自己也在跟商家打官司？", "小王 says you're fighting a seller yourself?", "Nghe 小王 nói cháu cũng đang 'kiện' người bán à?"],
              ["好孩子，有理不在声高，阿姨支持你！", "Good kid. Being right doesn't need a loud voice; I support you!", "Con ngoan, có lý không cần to tiếng, cô ủng hộ cháu!"],
              [
                ["不算打官司，椅子货不对板，我申请了平台介入，在等结果。", "Not a lawsuit; the chair isn't as described, so I asked the platform to step in and I'm waiting.", "Không tính là kiện, ghế không đúng mô tả, cháu xin sàn can thiệp rồi, đang đợi kết quả."],
                ["是啊，不过我一直很冷静，用证据说话。", "Yes, but I've stayed calm and let the evidence talk.", "Vâng ạ, nhưng cháu luôn bình tĩnh, để bằng chứng lên tiếng."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e6",
        title: ["维权成功", "Getting the refund", "Đòi quyền lợi thành công"],
        bg: "chengdu_apartment_furnished",
        npc: CS,
        hot: ["chair", "phone"],
        vocab: ["退款", "上门取件", "道歉", "客观", "评价", "改进"],
        mood: "apologetic",
        note: ["Close graciously, and keep a review factual: 谢谢…，我会客观地…", "Kết thúc lịch sự, đánh giá giữ khách quan: 谢谢…，我会客观地…"],
        t: [
          [
            [
              ["您好，平台已经判定支持退货退款了。运费由我们承担，明天上门取件。之前处理得太慢，真的很抱歉。", "Hello, the platform has ruled for a return and refund. We'll cover shipping and pick it up tomorrow. We were too slow before; we're truly sorry.", "Xin chào, sàn đã phán quyết ủng hộ trả hàng hoàn tiền. Phí ship chúng tôi chịu, mai đến tận nơi lấy hàng. Trước đây xử lý quá chậm, thật sự rất xin lỗi."],
              ["谢谢您的理解，您的建议我们会反馈给商家。", "Thank you for understanding; we'll pass your suggestion to the seller.", "Cảm ơn bạn đã thông cảm, góp ý của bạn chúng tôi sẽ phản hồi cho người bán."],
              [
                ["谢谢您。我知道您也很为难，希望详情页能尽快改正。", "Thank you. I know it was hard for you too; I hope the listing gets corrected soon.", "Cảm ơn bạn. Mình biết bạn cũng khó xử, mong trang chi tiết sớm được sửa."],
                ["好的，谢谢。问题解决了就好，也希望以后不再出现这种情况。", "OK, thanks. I'm glad it's solved, and I hope it doesn't happen again.", "Vâng, cảm ơn. Giải quyết được là tốt rồi, cũng mong sau này không xảy ra nữa."],
              ],
            ],
            [
              ["亲，您好！好消息，您的退款申请通过了！", "Hi! Good news: your refund has been approved!", "Chào bạn! Tin vui, đơn hoàn tiền của bạn đã được duyệt!"],
              ["明天上午十点到十二点，快递员上门。", "The courier will come tomorrow between ten and twelve.", "Sáng mai từ mười đến mười hai giờ, nhân viên giao hàng đến tận nơi."],
              [
                ["太好了，谢谢！请问什么时候上门取件？", "Great, thanks! When will the pickup be?", "Tuyệt quá, cảm ơn! Cho hỏi khi nào đến lấy hàng?"],
                ["谢谢通知！运费是你们承担吧？取件时间是什么时候？", "Thanks for letting me know! You're covering shipping, right? When's the pickup?", "Cảm ơn đã báo! Phí ship các bạn chịu đúng không? Thời gian lấy hàng là khi nào?"],
              ],
            ],
            [
              ["您好，这次的事情给您添了很多麻烦，我们代表店铺向您道歉。", "Hello, this caused you a lot of trouble; on behalf of the shop, we apologise.", "Xin chào, chuyện lần này gây cho bạn nhiều phiền phức, chúng tôi thay mặt cửa hàng xin lỗi bạn."],
              ["谢谢您这么通情达理。", "Thank you for being so reasonable.", "Cảm ơn bạn thấu tình đạt lý như vậy."],
              [
                ["接受道歉。退款到账以后，这件事就结束了。", "Apology accepted. Once the refund lands, this is closed.", "Mình nhận lời xin lỗi. Tiền hoàn về tài khoản thì chuyện này kết thúc."],
                ["没关系，最后能解决就好，谢谢您一直帮我跟进。", "It's fine; what matters is it's solved. Thanks for following up for me.", "Không sao, cuối cùng giải quyết được là tốt, cảm ơn bạn luôn theo dõi giúp mình."],
              ],
            ],
          ],
          [
            [
              ["您会给我们写评价吗？", "Will you leave us a review?", "Bạn sẽ viết đánh giá cho chúng tôi chứ?"],
              ["好的，客观的评价我们都接受。", "OK, we accept any objective review.", "Vâng, đánh giá khách quan nào chúng tôi cũng nhận."],
              [
                ["会，我会客观地写：货不对板，但最后退款处理了。", "Yes, objectively: not as described, but the refund was handled in the end.", "Có, mình sẽ viết khách quan: hàng không đúng mô tả, nhưng cuối cùng đã hoàn tiền."],
                ["会写，只写事实，不夸大，也不骂人。", "Yes, facts only: no exaggeration, no insults.", "Có, chỉ viết sự thật, không phóng đại, cũng không chửi."],
              ],
            ],
            [
              ["以后还会来我们店吗？", "Will you shop with us again?", "Sau này bạn còn ghé cửa hàng chúng tôi chứ?"],
              ["明白，我们会努力改进。", "Understood; we'll work to improve.", "Hiểu rồi, chúng tôi sẽ cố gắng cải thiện."],
              [
                ["看情况吧，如果详情页改正了，我会考虑。", "Depends; if the listing is corrected, I'll consider it.", "Tùy tình hình, nếu trang chi tiết được sửa, mình sẽ cân nhắc."],
                ["说实话，要看你们以后怎么做。", "Honestly, it depends on what you do from here.", "Nói thật, còn tùy sau này các bạn làm thế nào."],
              ],
            ],
            [
              ["还有什么需要帮您的吗？", "Anything else I can help with?", "Còn gì cần tôi giúp không ạ?"],
              ["谢谢，祝您生活愉快，论文顺利！", "Thanks, take care, and good luck with your thesis!", "Cảm ơn, chúc bạn vui vẻ, viết luận văn thuận lợi!"],
              [
                ["没有了，谢谢你这段时间的帮助。", "No, thanks for your help through all this.", "Không còn, cảm ơn bạn thời gian qua đã giúp."],
                ["没有了。退款到账我会确认收货的。", "No. I'll confirm once the refund arrives.", "Không còn. Tiền hoàn về mình sẽ xác nhận."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["成为理性消费者", "Becoming a rational consumer", "Trở thành người tiêu dùng lý trí"],
    summary: ["The chair is gone and the lessons stay. 小林 writes an anti-scam guide for 小红书 with 婷婷 and 阿杰, keeps it fair and factual, organises a needs-only group buy with 小王, and looks back on half a year of shopping.", "Chiếc ghế đã đi, bài học thì ở lại. 小林 cùng 婷婷 và 阿杰 viết cẩm nang tránh bẫy trên 小红书, giữ công bằng và đúng sự thật, cùng 小王 tổ chức một đợt mua chung chỉ theo nhu cầu, và nhìn lại nửa năm mua sắm."],
    events: [
      {
        id: "e1",
        title: ["写一篇避坑指南", "Writing an anti-scam guide", "Viết cẩm nang tránh bẫy"],
        bg: "chengdu_apartment_furnished",
        npc: TING,
        hot: ["phone", "desk", "shelf"],
        vocab: ["避坑指南", "分享", "经验", "结构", "读者", "实用"],
        mood: "happy_delighted",
        note: ["Propose a structure: 我打算分成…部分：第一…，第二…", "Đề xuất bố cục: 我打算分成…部分：第一…，第二…"],
        t: [
          [
            [
              ["椅子退掉啦？太厉害了！你这半年的经历，写成小红书避坑指南吧，肯定有很多人看！", "The chair's gone back? Amazing! Turn your half year into an anti-scam guide on Xiaohongshu; loads of people will read it!", "Trả ghế rồi à? Giỏi quá! Trải nghiệm nửa năm của cậu viết thành cẩm nang tránh bẫy trên 小红书 đi, chắc chắn nhiều người xem!"],
              ["结构很清楚，读者一看就知道怎么用。", "Clear structure; readers will know how to use it at a glance.", "Bố cục rất rõ, người đọc nhìn là biết dùng thế nào."],
              [
                ["好主意！我打算分成三部分：买之前、买的时候、出问题以后。", "Great idea! I'll split it into three parts: before buying, while buying, and when something goes wrong.", "Ý hay! Mình định chia ba phần: trước khi mua, lúc mua, và khi có vấn đề."],
                ["我也想写，第一部分写比价，第二部分写套路，第三部分写维权。", "I want to as well: part one on comparing prices, part two on tricks, part three on standing up for your rights.", "Mình cũng muốn viết, phần một viết so giá, phần hai viết chiêu trò, phần ba viết đòi quyền lợi."],
              ],
            ],
            [
              ["你看，我已经帮你想好标题了：《留学生直播购物血泪史》！", "Look, I've already thought of a title: 'An International Student's Livestream Shopping Horror Story'!", "Cậu xem, mình nghĩ sẵn tiêu đề rồi: 'Lịch sử máu và nước mắt mua sắm qua live của du học sinh'!"],
              ["也是，标题党看多了大家也烦。", "True, people are tired of clickbait.", "Cũng phải, tiêu đề câu view nhiều mọi người cũng chán."],
              [
                ["哈哈，有点夸张。我想要实用一点的，比如《直播购物避坑指南》。", "Ha, a bit dramatic. I'd like something practical, like 'A Guide to Avoiding Livestream Shopping Traps'.", "Haha, hơi phóng đại. Mình muốn thực tế hơn, ví dụ 'Cẩm nang tránh bẫy khi mua sắm qua live'."],
                ["我不想用太夸张的标题，不然跟那些主播一样了。", "I don't want a sensational title, or I'd be like those hosts.", "Mình không muốn tiêu đề quá cường điệu, không thì giống mấy chủ live kia."],
              ],
            ],
            [
              ["你觉得谁会看这篇指南？", "Who do you think will read the guide?", "Cậu nghĩ ai sẽ đọc cẩm nang này?"],
              ["想清楚读者是谁，写起来就有方向了。", "Once you know your readers, the writing has direction.", "Nghĩ rõ người đọc là ai thì viết sẽ có phương hướng."],
              [
                ["像我一样的留学生，还有刚开始网购的新手。", "International students like me, and people new to online shopping.", "Du học sinh như mình, và những người mới bắt đầu mua online."],
                ["刚搬家需要买很多东西的人，比如我们半年前。", "People who've just moved and need lots of things, like us six months ago.", "Những người mới chuyển nhà cần mua nhiều đồ, như bọn mình nửa năm trước."],
              ],
            ],
          ],
          [
            [
              ["要放照片吗？比如那把椅子？", "Will you include photos? Like that chair?", "Có đăng ảnh không? Ví dụ cái ghế đó?"],
              ["对，要有证据，但也要公平。", "Right: evidence, but fairness too.", "Đúng, phải có bằng chứng, nhưng cũng phải công bằng."],
              [
                ["放，但是会把店名遮住，只讲事实。", "Yes, but I'll blur the shop name and stick to facts.", "Có, nhưng sẽ che tên cửa hàng, chỉ nói sự thật."],
                ["放开箱照片和标签，让读者自己判断。", "The unboxing photos and the label, so readers can judge for themselves.", "Đăng ảnh mở hộp và nhãn, để người đọc tự phán đoán."],
              ],
            ],
            [
              ["要不要写写好的经验？不能全是坑吧。", "Will you include the good experiences? It can't all be traps.", "Có viết cả kinh nghiệm tốt không? Không thể toàn bẫy được."],
              ["没错，这样才客观。", "Exactly; that's what makes it balanced.", "Chính xác, vậy mới khách quan."],
              [
                ["当然，比如小美的茶杯就很好用，京东买的置物架也不错。", "Of course: 小美's tea cups are great, and the JD shelf is good too.", "Tất nhiên, ví dụ tách trà của 小美 dùng rất tốt, kệ mua trên 京东 cũng ổn."],
                ["要写，好的和坏的都写，才可信。", "Yes, the good and the bad, so it's credible.", "Phải viết, cả tốt lẫn xấu, mới đáng tin."],
              ],
            ],
            [
              ["需要帮忙吗？我可以帮你拍封面！", "Need help? I can shoot the cover!", "Cần giúp không? Mình chụp ảnh bìa giúp cậu!"],
              ["包在我身上！", "Leave it to me!", "Cứ giao cho mình!"],
              [
                ["太好了，再叫上阿杰，他比价最专业。", "Great, and let's get 阿杰; he's the pro at comparing prices.", "Tuyệt quá, gọi thêm 阿杰, cậu ấy so giá chuyên nghiệp nhất."],
                ["好啊，封面就拍我们现在的房间吧。", "Sure, let's use our room as it is now for the cover.", "Được đó, ảnh bìa chụp căn phòng bây giờ của bọn mình."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["做一张对比表", "Building a comparison sheet", "Làm bảng so sánh"],
        bg: "university_campus_cafe",
        npc: JIE,
        hot: ["laptop", "notebook", "coffee"],
        vocab: ["对比表", "标准", "数据", "来源", "主观", "可靠"],
        mood: "explaining",
        prop: { type: "platform_spec_comparator", prompt: ["Build the guide's comparison sheet: keep the criteria that are data, drop the ones that are opinions.", "Lập bảng so sánh cho cẩm nang: giữ tiêu chí là số liệu, bỏ những cái là ý kiến chủ quan."], goal: { set: "guide", mode: "compare" } },
        note: ["Distinguish data from opinion: …是数据，…只是主观感受.", "Phân biệt số liệu với ý kiến: …是数据，…只是主观感受."],
        t: [
          [
            [
              ["指南里放一张对比表最实用。你打算比较哪些标准？", "A comparison sheet is the most useful thing in a guide. Which criteria will you compare?", "Trong cẩm nang có một bảng so sánh là thực dụng nhất. Cậu định so những tiêu chí nào?"],
              ["这几项都是能查到的数据，很可靠。", "Those are all checkable data; very reliable.", "Mấy mục này đều là số liệu tra được, rất đáng tin."],
              [
                ["{dish}，这些都是能查到的数据。", "{dish}: all checkable data.", "{dish}, đều là số liệu tra được."],
                ["我会比较{dish}，不写主观感受。", "I'll compare {dish}, without subjective impressions.", "Mình sẽ so {dish}, không viết cảm nhận chủ quan."],
              ],
            ],
            [
              ["“主播好不好看”“直播间人多不多”，要不要也放进去？", "'How good-looking the host is', 'how crowded the stream is': include those too?", "'Chủ live có xinh không', 'phòng live có đông không', có đưa vào luôn không?"],
              ["对，人多不代表东西好。", "Right; a crowd doesn't mean a good product.", "Đúng, đông người không có nghĩa là đồ tốt."],
              [
                ["不放，那些只是主观感受。我只放{dish}。", "No, those are just impressions. Only {dish}.", "Không, đó chỉ là cảm nhận chủ quan. Mình chỉ đưa {dish}."],
                ["那些跟质量没关系，表里只要{dish}。", "Those have nothing to do with quality; the sheet only needs {dish}.", "Mấy cái đó không liên quan chất lượng, bảng chỉ cần {dish}."],
              ],
            ],
            [
              ["如果只能选五项，你留哪五项？", "If you could keep only five, which five?", "Nếu chỉ được chọn năm mục, cậu giữ năm mục nào?"],
              ["这五项很全面，买大部分家居用品都够用了。", "Those five are thorough; enough for most household goods.", "Năm mục này rất toàn diện, mua phần lớn đồ gia dụng là đủ."],
              [
                ["{dish}，这五项最能看出东西值不值。", "{dish}; these five show best whether something's worth it.", "{dish}, năm mục này thể hiện rõ nhất món đồ có đáng không."],
                ["留{dish}，别的都是次要的。", "Keep {dish}; the rest is secondary.", "Giữ {dish}, cái khác đều là thứ yếu."],
              ],
            ],
          ],
          [
            [
              ["数据要不要写来源？", "Should you cite sources for the data?", "Số liệu có cần ghi nguồn không?"],
              ["专业！有来源，别人才能自己查证。", "Professional! With sources, others can verify it.", "Chuyên nghiệp! Có nguồn thì người khác mới tự kiểm chứng được."],
              [
                ["要，写清楚是详情页、标签还是买家评价。", "Yes: whether it's from the listing, the label or buyer reviews.", "Có, ghi rõ là từ trang chi tiết, nhãn hay đánh giá người mua."],
                ["当然要写，还要写查的日期，因为价格会变。", "Of course, plus the date checked, because prices change.", "Tất nhiên phải ghi, còn ghi ngày tra, vì giá sẽ thay đổi."],
              ],
            ],
            [
              ["表里要不要写哪家最好？", "Should the sheet say which shop is best?", "Bảng có ghi nhà nào tốt nhất không?"],
              ["对，给方法比给答案更有用。", "Right: a method is more useful than an answer.", "Đúng, cho phương pháp hữu ích hơn cho đáp án."],
              [
                ["不写，每个人需求不一样，让读者自己选。", "No; everyone's needs differ, so readers choose.", "Không ghi, nhu cầu mỗi người khác nhau, để người đọc tự chọn."],
                ["只写我的选择和理由，不替别人决定。", "Only my choice and reasons; I won't decide for others.", "Chỉ ghi lựa chọn và lý do của mình, không quyết thay người khác."],
              ],
            ],
            [
              ["要是有商家来找你，说给钱让你推荐呢？", "What if a seller offers you money to recommend them?", "Nếu có người bán tìm cậu, trả tiền để cậu giới thiệu thì sao?"],
              ["有原则，这才是真正的避坑指南。", "Principled; that's a real anti-scam guide.", "Có nguyên tắc, đây mới là cẩm nang tránh bẫy thật sự."],
              [
                ["我会拒绝，收了钱就不客观了。", "I'd refuse; taking money would make it biased.", "Mình sẽ từ chối, nhận tiền rồi thì không khách quan nữa."],
                ["如果接受，一定要写明是广告，不然就是骗读者。", "If I accepted, I'd label it an ad; otherwise I'd be fooling readers.", "Nếu nhận thì phải ghi rõ là quảng cáo, không thì là lừa người đọc."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["用事实说话", "Letting facts speak", "Để sự thật lên tiếng"],
        bg: "university_campus_cafe",
        npc: TING,
        hot: ["phone", "laptop", "coffee"],
        vocab: ["措辞", "客观", "攻击", "责任", "建议", "修改"],
        mood: "skeptical",
        note: ["Revise a harsh sentence into a fair one: 与其说…，不如说…", "Sửa câu gay gắt thành câu công bằng: 与其说…，不如说…"],
        t: [
          [
            [
              ["我看了你的草稿。这句“这家店全是骗子”是不是太狠了？", "I read your draft. Isn't 'this shop is full of liars' a bit harsh?", "Mình đọc bản nháp của cậu rồi. Câu 'cửa hàng này toàn lừa đảo' có gắt quá không?"],
              ["这样改好多了，有事实，也没有人身攻击。", "Much better: factual, and no personal attacks.", "Sửa vậy tốt hơn nhiều, có sự thật, cũng không công kích cá nhân."],
              [
                ["对，与其说“全是骗子”，不如说“收到的椅子和详情页描述不一致”。", "Right; instead of 'full of liars', better to say 'the chair I received didn't match the listing'.", "Đúng, thay vì nói 'toàn lừa đảo', chi bằng nói 'ghế nhận được không khớp với mô tả trang chi tiết'."],
                ["你说得对，我改成只描述事实，不下结论。", "You're right; I'll change it to describe facts only, without verdicts.", "Cậu nói đúng, mình sửa thành chỉ mô tả sự thật, không kết luận."],
              ],
            ],
            [
              ["你写“千万别在直播间买东西”，可是你自己也买了好多好东西呀。", "You wrote 'never buy anything in livestreams', but you bought lots of good things there yourself.", "Cậu viết 'tuyệt đối đừng mua đồ trong phòng live', nhưng chính cậu cũng mua được nhiều đồ tốt mà."],
              ["这样才公平，读者也更容易接受。", "That's fair, and easier for readers to accept.", "Vậy mới công bằng, người đọc cũng dễ chấp nhận hơn."],
              [
                ["有道理，我改成“在直播间买东西，要先做好这三件事”。", "Fair point. I'll change it to 'before buying in a livestream, do these three things'.", "Có lý, mình sửa thành 'mua đồ trong phòng live thì trước tiên làm tốt ba việc này'."],
                ["是，太绝对了，跟“全网最低”一样，我自己都在犯错。", "Yes, too absolute, like 'lowest online'; I'm making the same mistake.", "Đúng, tuyệt đối quá, giống 'thấp nhất toàn mạng', chính mình cũng đang mắc lỗi."],
              ],
            ],
            [
              ["要不要写出小美直播间的名字？大家都想知道。", "Should you name 小美's stream? Everyone wants to know.", "Có nên ghi tên phòng live của 小美 không? Ai cũng muốn biết."],
              ["想得周到，这样也保护了你自己。", "Thoughtful; that protects you too.", "Nghĩ chu đáo, như vậy cũng bảo vệ chính cậu."],
              [
                ["不写名字，问题已经解决了，写出来像报复。", "No names; it's resolved, and naming them would look like revenge.", "Không ghi tên, vấn đề đã giải quyết rồi, ghi ra giống trả thù."],
                ["我只写经过和结果，不点名，避免引起误会。", "Just what happened and the outcome, no names, to avoid misunderstandings.", "Mình chỉ viết diễn biến và kết quả, không nêu tên, tránh gây hiểu lầm."],
              ],
            ],
          ],
          [
            [
              ["最后要不要加一句提醒？", "Should you add a reminder at the end?", "Cuối bài có nên thêm một câu nhắc không?"],
              ["这句写得好，诚实又负责任。", "Well written: honest and responsible.", "Câu này viết hay, trung thực lại có trách nhiệm."],
              [
                ["加一句：以上是个人经验，仅供参考，大家根据自己的需要判断。", "Yes: 'This is personal experience, for reference only; judge by your own needs.'", "Thêm một câu: 'Trên đây là kinh nghiệm cá nhân, chỉ để tham khảo, mọi người tự phán đoán theo nhu cầu.'"],
                ["要加，提醒大家遇到问题先保存证据。", "Yes, reminding people to save evidence first when something goes wrong.", "Phải thêm, nhắc mọi người gặp vấn đề thì lưu bằng chứng trước."],
              ],
            ],
            [
              ["你觉得这篇最有用的是哪部分？", "Which part do you think is most useful?", "Cậu thấy phần nào hữu ích nhất?"],
              ["同意，这部分很多人不知道。", "Agreed; lots of people don't know this.", "Đồng ý, phần này nhiều người không biết."],
              [
                ["维权那部分，很多人遇到问题只会生气，不知道怎么办。", "The rights part; many people only get angry and don't know what to do.", "Phần đòi quyền lợi, nhiều người gặp chuyện chỉ biết giận, không biết làm gì."],
                ["算实际支付那部分，简单但是很多人忽略。", "Working out the final price; simple but often overlooked.", "Phần tính giá thực trả, đơn giản nhưng nhiều người bỏ qua."],
              ],
            ],
            [
              ["改完了！现在发吗？", "Done! Post it now?", "Sửa xong rồi! Đăng luôn không?"],
              ["好，我去转发！", "Great, I'll share it!", "Được, mình đi chia sẻ!"],
              [
                ["我再从头读一遍，确认没有错别字和夸张的话。", "I'll read it once more for typos and overstatements.", "Mình đọc lại từ đầu một lượt, kiểm tra không có lỗi chính tả và lời phóng đại."],
                ["发吧，有读者提问我会认真回复。", "Let's post; I'll answer readers' questions carefully.", "Đăng thôi, người đọc hỏi mình sẽ trả lời nghiêm túc."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["按需团购", "A needs-only group buy", "Mua chung theo nhu cầu"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["phone", "vacuum", "shelf"],
        vocab: ["团购", "统计", "需求", "囤货", "分摊", "组织"],
        mood: "explaining",
        note: ["Set conditions for a group plan: 可以，不过要先…，而且…", "Đặt điều kiện cho kế hoạch chung: 可以，不过要先…，而且…"],
        t: [
          [
            [
              ["你的帖子火了！楼里好几个邻居问能不能一起团购收纳盒和洗衣液。你来组织吧？", "Your post went viral! Several neighbours in the building asked about a group buy of storage boxes and laundry detergent. Will you organise it?", "Bài của cậu nổi rồi! Mấy hàng xóm trong tòa hỏi có mua chung hộp đựng đồ và nước giặt được không. Cậu đứng ra tổ chức nhé?"],
              ["好，按需求买，谁也不浪费。", "Good: buy by need, nobody wastes.", "Được, mua theo nhu cầu, không ai lãng phí."],
              [
                ["可以，不过要先统计每家真正需要多少，不能为了凑单多买。", "Sure, but first we count what each household really needs; no buying extra to hit a threshold.", "Được, nhưng phải thống kê trước mỗi nhà thật sự cần bao nhiêu, không vì gom đơn mà mua nhiều."],
                ["好啊，我做一个表，大家填需要的数量，够了再下单。", "Sure, I'll make a form; everyone fills in what they need, then we order.", "Được, mình làm một bảng, mọi người điền số lượng cần, đủ rồi mới đặt."],
              ],
            ],
            [
              ["王阿姨说她要十瓶洗衣液，说便宜就多囤点。", "王阿姨 wants ten bottles of detergent; she says stock up while it's cheap.", "王阿姨 nói muốn mười chai nước giặt, bảo rẻ thì tích trữ nhiều."],
              ["哈哈，那你去跟阿姨说，她听你的。", "Ha, you tell her; she listens to you.", "Haha, vậy cậu đi nói với cô ấy, cô nghe cậu mà."],
              [
                ["十瓶太多了，囤货不一定省钱，还占地方，我去跟阿姨说说。", "Ten's too many; stockpiling doesn't always save money and takes space. I'll talk to her.", "Mười chai nhiều quá, tích trữ chưa chắc tiết kiệm, còn chiếm chỗ, mình đi nói với cô."],
                ["建议她先买够两个月的，用完再团。", "I'll suggest she buys two months' worth and joins the next round.", "Khuyên cô mua đủ dùng hai tháng trước, dùng hết rồi mua chung tiếp."],
              ],
            ],
            [
              ["团购的话，你打算在哪个平台下单？", "For the group buy, which platform will you use?", "Mua chung thì cậu định đặt trên sàn nào?"],
              ["厉害，一套流程走下来，比我还熟。", "Impressive; you know the whole process better than I do.", "Giỏi thật, cả quy trình thuộc hơn cả mình."],
              [
                ["先比较实际支付和售后，再看哪家团购价最合适。", "First compare final prices and after-sales, then see who has the best group price.", "So giá thực trả và hậu mãi trước, rồi xem nhà nào giá mua chung hợp nhất."],
                ["用我们的对比表一项一项比，选评分高、包邮的。", "Go through our comparison sheet item by item and pick a well-rated shop with free shipping.", "Dùng bảng so sánh của bọn mình so từng mục, chọn nhà điểm cao, miễn ship."],
              ],
            ],
          ],
          [
            [
              ["钱怎么收？我怕算错了邻居不高兴。", "How do we collect the money? I'm worried a mistake will upset the neighbours.", "Thu tiền thế nào? Mình sợ tính sai hàng xóm không vui."],
              ["透明最重要，这样大家都放心。", "Transparency matters most; then everyone's at ease.", "Minh bạch là quan trọng nhất, như vậy ai cũng yên tâm."],
              [
                ["按实际支付分摊，运费平均分，把订单截图发到群里。", "Split by the actual price, share the shipping evenly, and post the order screenshot in the group.", "Chia theo giá thực trả, phí ship chia đều, gửi ảnh chụp đơn hàng vào nhóm."],
                ["每家付自己那一份，账单公开，谁都能查。", "Each household pays its share, and the bill is public for anyone to check.", "Mỗi nhà trả phần của mình, hóa đơn công khai, ai cũng kiểm tra được."],
              ],
            ],
            [
              ["要是有人收到的东西有问题呢？", "What if someone's item has a problem?", "Nếu có người nhận hàng bị lỗi thì sao?"],
              ["有你在，大家都不怕了。", "With you around, nobody's worried.", "Có cậu ở đây, mọi người chẳng sợ gì."],
              [
                ["让他们先拍照留证据，我帮忙联系客服。", "They photograph it for evidence first, and I'll help contact customer service.", "Bảo họ chụp ảnh lưu bằng chứng trước, mình giúp liên hệ chăm sóc khách hàng."],
                ["开箱时拍视频，有问题统一找商家处理。", "Film the unboxing, and we'll raise problems with the seller together.", "Quay video lúc mở hộp, có vấn đề thì cùng tìm người bán xử lý."],
              ],
            ],
            [
              ["半年前你连取件码都不会用，现在都能组织团购了。", "Six months ago you couldn't use a pickup code; now you're organising group buys.", "Nửa năm trước cậu còn chưa biết dùng mã nhận hàng, giờ đã tổ chức được mua chung."],
              ["是我们一起成长了。", "We've grown together.", "Là bọn mình cùng trưởng thành."],
              [
                ["都是一次一次学出来的，你也帮了我很多。", "I learned it one step at a time, and you helped me a lot.", "Đều là từng lần từng lần học ra, cậu cũng giúp mình nhiều lắm."],
                ["哈哈，是啊，地垫那次我到现在都记得。", "Ha, yes, I still remember the mat.", "Haha, đúng vậy, chuyện tấm thảm đến giờ mình vẫn nhớ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["从网购新手到理性消费者", "From beginner to rational consumer", "Từ người mới đến người tiêu dùng lý trí"],
        bg: "chengdu_apartment_furnished",
        npc: WANG,
        hot: ["mat", "lamp", "shelf"],
        vocab: ["理性消费", "回顾", "成长", "需要", "质量", "划算"],
        mood: "happy_delighted",
        note: ["Contrast past and present: 以前我觉得…，现在我知道…", "Đối chiếu quá khứ với hiện tại: 以前我觉得…，现在我知道…"],
        t: [
          [
            [
              ["你看我们的房间！刚搬来的时候什么都没有，现在台灯、置物架、吸尘器……还有那块灰色的地垫。", "Look at our room! When we moved in there was nothing; now there's a lamp, a shelf, a vacuum… and that grey mat.", "Cậu xem phòng bọn mình! Lúc mới dọn đến chẳng có gì, giờ có đèn, kệ, máy hút bụi… còn cả tấm thảm xám kia."],
              ["哈哈，最后它成了我们房间最有故事的东西。", "Ha, in the end it's the thing in our room with the most stories.", "Haha, cuối cùng nó thành món có nhiều câu chuyện nhất trong phòng."],
              [
                ["那块灰色地垫我一直没换，它提醒我买东西前要看清楚。", "I never replaced the grey mat; it reminds me to read carefully before buying.", "Tấm thảm xám mình vẫn không đổi, nó nhắc mình mua đồ phải xem kỹ."],
                ["每样东西背后都有一个故事，地垫是我学到的第一课。", "Every item has a story; the mat was my first lesson.", "Mỗi món đồ đều có một câu chuyện, tấm thảm là bài học đầu tiên của mình."],
              ],
            ],
            [
              ["还记得刚搬来那天吗？你在直播间看到茶杯，眼睛都亮了。", "Remember the day we moved in? You saw the tea cups in the stream and your eyes lit up.", "Còn nhớ hôm mới dọn đến không? Cậu thấy tách trà trong phòng live, mắt sáng rực."],
              ["是啊，那些茶杯到现在还天天用。", "Yes, and we still use those cups every day.", "Đúng vậy, mấy cái tách đó đến giờ ngày nào cũng dùng."],
              [
                ["记得，那时候我连“包邮”都听不懂。", "I do; back then I didn't even understand 'free shipping'.", "Nhớ chứ, hồi đó mình còn nghe không hiểu 'miễn phí ship'."],
                ["当然记得，不过那套茶杯确实买对了。", "Of course, and those cups really were a good buy.", "Tất nhiên nhớ, nhưng bộ tách đó đúng là mua đúng."],
              ],
            ],
            [
              ["半年了，你觉得自己最大的变化是什么？", "It's been half a year. What's your biggest change?", "Nửa năm rồi, cậu thấy thay đổi lớn nhất của mình là gì?"],
              ["说得真好，我也有同感。", "Beautifully put; I feel the same.", "Nói hay thật, mình cũng có cảm giác đó."],
              [
                ["以前看到便宜就想买，现在先问自己需不需要。", "I used to want anything cheap; now I ask myself whether I need it.", "Trước thấy rẻ là muốn mua, giờ hỏi mình có cần không trước."],
                ["以前很容易冲动，现在会比较、会提问，也敢维权了。", "I used to be impulsive; now I compare, ask questions and stand up for my rights.", "Trước rất dễ bốc đồng, giờ biết so sánh, biết đặt câu hỏi, cũng dám đòi quyền lợi."],
              ],
            ],
          ],
          [
            [
              ["如果用一句话总结这半年，你会怎么说？", "If you summed up this half year in one sentence, what would you say?", "Nếu tóm tắt nửa năm này bằng một câu, cậu sẽ nói gì?"],
              ["这句话应该写在你指南的第一页。", "That sentence belongs on the first page of your guide.", "Câu này nên viết ở trang đầu cẩm nang của cậu."],
              [
                ["以前我觉得直播间里便宜就值得买，现在我知道，真正划算的不是价格最低，而是买到自己真正需要、质量可靠的东西。", "I used to think anything cheap in a livestream was worth buying. Now I know the real bargain isn't the lowest price; it's buying what you truly need, at reliable quality.", "Trước đây mình nghĩ trong phòng live cứ rẻ là đáng mua, giờ mình biết, thật sự lời không phải giá thấp nhất, mà là mua được thứ mình thật sự cần, chất lượng đáng tin."],
                ["理性消费不是不买，而是买得明白。", "Rational spending isn't not buying; it's buying with your eyes open.", "Tiêu dùng lý trí không phải là không mua, mà là mua cho rõ ràng."],
              ],
            ],
            [
              ["那你以后还会看直播吗？", "So will you still watch livestreams?", "Vậy sau này cậu còn xem live không?"],
              ["哈哈，这才是真正的高手。", "Ha, that's a true expert.", "Haha, đây mới là cao thủ thật sự."],
              [
                ["会啊，直播很方便，只是现在我知道怎么看、怎么问了。", "Sure, livestreams are handy; I just know how to watch and ask now.", "Có chứ, live rất tiện, chỉ là giờ mình biết cách xem, cách hỏi rồi."],
                ["会看，但是不会再被“最后十单”催着下单了。", "I'll watch, but 'last ten left' won't rush me any more.", "Có xem, nhưng sẽ không bị 'mười đơn cuối' hối thúc đặt hàng nữa."],
              ],
            ],
            [
              ["下学期我们还住一起吧？", "Let's still live together next semester, OK?", "Học kỳ sau bọn mình vẫn ở cùng nhé?"],
              ["一言为定！", "It's a deal!", "Một lời đã định!"],
              [
                ["当然！这个家是我们一点一点布置起来的。", "Of course! We furnished this home bit by bit.", "Tất nhiên! Ngôi nhà này là bọn mình từng chút một bày biện nên."],
                ["好啊，不过下次买东西，还是要先商量、再比价。", "Sure, but next time we buy anything, we talk first and compare prices.", "Được, nhưng lần sau mua đồ vẫn phải bàn trước, rồi so giá."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
