import type { ArcScenes } from "../author";
import { ANNA, JIE, PROF, WANG, ZHOU } from "../world";

/**
 * HSK 9 · 一口四川：街头烟火与时代记忆. Authenticity on screen (staging, reenactment, who owns a
 * recipe, 'dynamic authenticity'), Sichuan food abroad (adapted menus, supply chains, a noodle brand
 * going global, food diplomacy), and the thesis film 《一口四川：街头烟火与时代记忆》: field work in
 * Leshan, the final cut, a screening Q&A, and a last bowl at 老周's — "还是老样子？"
 */
export const SC_HSK9: ArcScenes[] = [
  {
    id: "arc1",
    title: ["纪录片与真实性", "Documentary and authenticity", "Phim tài liệu và tính chân thực"],
    summary: ["A viral food documentary turns out to be staged. Where does reenactment end and deception begin, who owns a family recipe, and can 'authentic' mean something that keeps changing?", "Một phim tài liệu ẩm thực nổi đình đám hóa ra dàn dựng. Tái hiện dừng ở đâu và lừa dối bắt đầu từ đâu, ai sở hữu công thức gia truyền, và 'chính gốc' có thể là thứ luôn đổi thay không?"],
    events: [
      {
        id: "e1",
        title: ["一部引发争议的美食纪录片", "A controversial food documentary", "Một phim tài liệu ẩm thực gây tranh cãi"],
        bg: "sc_edit_suite",
        npc: PROF,
        hot: ["poster", "monitors", "timeline"],
        vocab: ["摆拍", "争议", "误导", "叙事", "观众", "公信力"],
        note: ["Distinguish carefully before you judge: 问题不在于…而在于…", "Phân biệt kỹ trước khi phán xét: 问题不在于…而在于…"],
        wrong: ["纪录片本来就是拍给人看的，好看就行，真不真无所谓。", "Documentaries are for watching; looking good is enough, truth doesn't matter.", "Phim tài liệu vốn để người ta xem, hay là được, thật hay không chẳng quan trọng."],
        sichuan: ["那部片子火得很，结果有网友扒出来，“深夜等最后一碗面”那场是摆拍的，老板根本不是那么回事。你咋个看？", "That film went viral, then netizens dug up that the 'waiting for the last bowl at midnight' scene was staged; the owner was nothing like that. What's your take?", "Bộ phim đó nổi lắm, rồi cư dân mạng moi ra cảnh 'nửa đêm đợi bát mì cuối cùng' là dàn dựng, ông chủ hoàn toàn không phải như thế. Em thấy sao?"],
        t: [
          [
            [
              ["你自己也拍过老周的面馆，正好聊聊这个：这部美食纪录片播放量过亿，后来被发现“深夜等最后一碗面”那场是摆拍的，老板的“感人故事”也是编剧加的。你怎么评价？", "You've filmed 老周's noodle shop yourself, so let's talk about this: this food documentary passed a hundred million views; then the 'midnight last bowl' scene was found to be staged, and the owner's 'moving story' was scripted. How do you assess it?", "Em cũng từng quay quán mì của 老周, vừa hay bàn chuyện này: phim tài liệu ẩm thực này vượt trăm triệu lượt xem, sau đó bị phát hiện cảnh 'nửa đêm đợi bát mì cuối' là dàn dựng, 'câu chuyện cảm động' của ông chủ cũng do biên kịch thêm vào. Em đánh giá thế nào?"],
              ["这个区分很关键：形式可以调整，事实不能虚构。", "A crucial distinction: form can be adjusted, facts cannot be invented.", "Sự phân biệt này rất then chốt: hình thức có thể điều chỉnh, sự thật không được hư cấu."],
              [
                ["问题不在于镜头是不是重拍的，而在于它把编出来的故事当成事实，误导了观众。", "The issue isn't whether shots were retaken, but that it presented an invented story as fact and misled viewers.", "Vấn đề không nằm ở việc cảnh quay có quay lại hay không, mà ở chỗ nó coi câu chuyện bịa là sự thật, đánh lừa khán giả."],
                ["重拍一个动作可以理解，虚构人物经历就伤害了纪录片的公信力。", "Reshooting an action is understandable; inventing someone's life damages documentary credibility.", "Quay lại một động tác thì có thể hiểu, hư cấu trải nghiệm nhân vật thì làm tổn hại uy tín của phim tài liệu."],
                ["播放量再高，也不能拿虚构的叙事冒充真实。", "However many views, fiction can't pose as reality.", "Lượt xem cao đến mấy cũng không được lấy câu chuyện hư cấu giả làm sự thật."],
              ],
            ],
            [
              ["导演辩解说：“情感是真实的，细节是艺术加工。”你能接受这个说法吗？", "The director argues: 'The emotion is real; the details are artistic treatment.' Can you accept that?", "Đạo diễn biện bạch: 'Cảm xúc là thật, chi tiết là gia công nghệ thuật.' Em chấp nhận được lời giải thích này không?"],
              ["你把“艺术加工”的边界说清楚了。", "You've drawn the line of 'artistic treatment' clearly.", "Em đã nói rõ ranh giới của 'gia công nghệ thuật'."],
              [
                ["不能完全接受。艺术加工应该限于剪辑和节奏，不能改变当事人的经历。", "Not fully. Artistic treatment should stop at editing and pacing; it can't change a person's experience.", "Không thể chấp nhận hoàn toàn. Gia công nghệ thuật nên giới hạn ở dựng phim và nhịp độ, không được thay đổi trải nghiệm của người trong cuộc."],
                ["“情感真实”不能成为虚构事实的理由，观众信任的是事实。", "'Real emotion' can't justify fabricated facts; audiences trust facts.", "'Cảm xúc thật' không thể là lý do hư cấu sự thật, khán giả tin vào sự thật."],
                ["如果他一开始就标明“情景再现”，我会接受得多。", "Had he labelled it 'reenactment' from the start, I'd accept it far more.", "Nếu ngay từ đầu ông ấy ghi rõ 'tái hiện', em sẽ dễ chấp nhận hơn nhiều."],
              ],
            ],
            [
              ["争议出来以后，那家面馆客人更多了。有人说：“结果是好的，何必较真？”你怎么回应？", "After the controversy, that noodle shop got even busier. Some say, 'The outcome is good; why be pedantic?' How do you respond?", "Sau tranh cãi, quán mì đó lại đông khách hơn. Có người nói: 'Kết quả tốt là được, sao phải câu nệ?' Em đáp lại thế nào?"],
              ["说得好，公信力一旦失去，就很难找回来。", "Well said; once credibility is lost, it's hard to regain.", "Nói hay, uy tín một khi mất thì rất khó lấy lại."],
              [
                ["短期结果好不代表方法对。如果观众以后不再相信纪录片，损失是整个行业的。", "A good short-term outcome doesn't make the method right. If audiences stop trusting documentaries, the whole field loses.", "Kết quả ngắn hạn tốt không có nghĩa là cách làm đúng. Nếu sau này khán giả không còn tin phim tài liệu, tổn thất là của cả ngành."],
                ["老板得到了生意，可也被贴上了不属于他的故事。", "The owner got business, but also a story that isn't his.", "Ông chủ có được khách, nhưng cũng bị gắn một câu chuyện không thuộc về mình."],
                ["较真不是挑刺，是为了让真实的小店也有机会被看见。", "Being exacting isn't nitpicking; it gives genuinely real shops a chance to be seen.", "Câu nệ không phải bới lông tìm vết, mà để những quán nhỏ chân thực cũng có cơ hội được nhìn thấy."],
              ],
            ],
          ],
          [
            [
              ["我们自己的片子，怎么避免同样的问题？", "How do we avoid the same problem in our own film?", "Phim của mình làm sao tránh vấn đề tương tự?"],
              ["这两条写进我们的拍摄守则。", "Those two go into our filming code.", "Hai điều này đưa vào quy tắc quay phim của mình."],
              [
                ["任何重拍都在片尾说明，人物的话一个字也不改。", "Note any reshoots in the credits and never change a word people said.", "Mọi cảnh quay lại đều ghi chú cuối phim, lời nhân vật không sửa một chữ."],
                ["剪完先给当事人看，确认没有被曲解。", "Show the cut to participants first to make sure nothing is distorted.", "Dựng xong cho người trong cuộc xem trước, xác nhận không bị xuyên tạc."],
              ],
            ],
            [
              ["阿杰觉得我们太保守，片子会“不好看”。", "阿杰 thinks we're too conservative and the film will be 'boring'.", "阿杰 cho rằng mình quá bảo thủ, phim sẽ 'không hấp dẫn'."],
              ["那就证明给他看。", "Then let's prove it to him.", "Vậy chứng minh cho cậu ấy thấy."],
              [
                ["好看不一定要靠编，真实的细节往往更有力量。", "Compelling needn't mean invented; real details are often stronger.", "Hấp dẫn không nhất thiết phải bịa, chi tiết thật thường có sức mạnh hơn."],
                ["我们可以在节奏和画面上下功夫，而不是在事实上。", "We can work on pacing and images, not on facts.", "Mình có thể đầu tư vào nhịp độ và hình ảnh, chứ không phải vào sự thật."],
              ],
            ],
            [
              ["这个案例你可以写进论文的第一章。", "This case could open your thesis's first chapter.", "Trường hợp này em có thể đưa vào chương một của luận văn."],
              ["好，周五交初稿。", "Good, draft by Friday.", "Tốt, thứ sáu nộp bản nháp."],
              [
                ["好的，我会把它当作讨论真实性的切入点。", "Yes, I'll use it as the entry point on authenticity.", "Vâng, em sẽ dùng nó làm điểm khởi đầu bàn về tính chân thực."],
                ["没问题，我先收集各方的报道和回应。", "Sure, I'll gather the coverage and responses first.", "Không vấn đề, em thu thập các bài báo và phản hồi các bên trước."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["摆拍还是情景再现", "Staging or reenactment?", "Dàn dựng hay tái hiện?"],
        bg: "sc_archive",
        npc: JIE,
        hot: ["screen", "photo", "laptop"],
        vocab: ["情景再现", "标注", "边界", "传播", "商业逻辑", "底线"],
        note: ["Concede a fair point before you push back: 你说的有一定道理，但是…", "Thừa nhận ý đúng của đối phương trước khi phản bác: 你说的有一定道理，但是…"],
        wrong: ["观众都知道是假的，标不标注都一样。", "Viewers all know it's fake; labelling makes no difference.", "Khán giả đều biết là giả, ghi chú hay không cũng như nhau."],
        t: [
          [
            [
              ["说实话，我做短视频天天“摆拍”：让舅舅再揉一次面、再撒一次花椒。不重拍，光线不对，画面就没法看。这也算造假吗？", "Honestly, I 'stage' daily for short videos: Uncle kneads again, sprinkles pepper again. Without retakes the light's wrong and it's unwatchable. Is that faking too?", "Nói thật, tôi làm video ngắn ngày nào cũng 'dàn dựng': bảo cậu nhồi bột lại, rắc hoa tiêu lại. Không quay lại thì ánh sáng không đúng, hình chẳng xem được. Thế cũng tính là làm giả à?"],
              ["嗯，重复真实的动作和编一个故事，确实不一样。", "Hm, repeating a real action and inventing a story really are different.", "Ừm, lặp lại động tác thật và bịa ra một câu chuyện đúng là khác nhau."],
              [
                ["你说的有一定道理。重复一个本来就会发生的动作不算造假，编造没发生的事才是。", "You have a point. Repeating an action that really happens isn't faking; inventing what didn't happen is.", "Anh nói có lý phần nào. Lặp lại động tác vốn dĩ có xảy ra thì không phải làm giả, bịa ra việc không xảy ra mới là."],
                ["不算，只要动作是真实的、日常的，没有改变意思。", "No, as long as the action is real, everyday, and the meaning isn't changed.", "Không tính, miễn là động tác thật, thường ngày, không làm thay đổi ý nghĩa."],
                ["边界在于有没有误导观众对事实的理解。", "The line is whether it misleads the audience about facts.", "Ranh giới nằm ở chỗ có đánh lừa khán giả về sự thật hay không."],
              ],
            ],
            [
              ["可是平台的商业逻辑就是要冲突、要眼泪。不煽情，播放量就上不去。你让我怎么办？", "But the platform's business logic demands conflict and tears. No melodrama, no views. What am I supposed to do?", "Nhưng logic thương mại của nền tảng là phải có xung đột, có nước mắt. Không giật gân thì lượt xem không lên. Bạn bảo tôi làm sao?"],
              ["底线我认，但你得帮我想想怎么好看。", "I accept the line, but help me make it engaging.", "Giới hạn thì tôi nhận, nhưng bạn phải giúp tôi nghĩ cách cho hấp dẫn."],
              [
                ["我理解压力，但底线不能让给算法。可以靠真实的冲突，比如舅甥之间的分歧。", "I get the pressure, but the line can't be ceded to the algorithm. Use real conflict, like the uncle–nephew disagreement.", "Tôi hiểu áp lực, nhưng giới hạn không thể nhường cho thuật toán. Có thể dựa vào xung đột thật, như bất đồng giữa cậu cháu."],
                ["煽情能换来一时的流量，失去的是长期的信任。", "Melodrama buys short-term traffic at the cost of long-term trust.", "Giật gân đổi được lượng truy cập nhất thời, mất đi là niềm tin lâu dài."],
                ["真实的故事本身就有冲突，不需要额外制造。", "Real stories already have conflict; no need to manufacture it.", "Câu chuyện thật tự nó đã có xung đột, không cần tạo thêm."],
              ],
            ],
            [
              ["如果标注“情景再现”，观众会觉得“哦，是假的”，就划走了。标注到底有没有用？", "Label it 'reenactment' and viewers think 'oh, fake' and swipe away. Does labelling even help?", "Nếu ghi 'tái hiện', khán giả nghĩ 'à, giả' rồi lướt qua. Ghi chú rốt cuộc có tác dụng không?"],
              ["透明反而能建立信任，这个角度我没想过。", "Transparency builds trust instead; I hadn't seen it that way.", "Minh bạch lại xây dựng được niềm tin, góc nhìn này tôi chưa nghĩ tới."],
              [
                ["有用。短期可能少一些播放，但长期观众会更信任你的账号。", "Yes. Maybe fewer views short-term, but long-term viewers trust your account more.", "Có tác dụng. Ngắn hạn có thể ít lượt xem hơn, nhưng lâu dài khán giả tin tài khoản của anh hơn."],
                ["标注是对观众的尊重，也是对当事人的保护。", "Labelling respects viewers and protects participants.", "Ghi chú là tôn trọng khán giả, cũng là bảo vệ người trong cuộc."],
                ["可以标得自然一点，比如在字幕里说明，不一定要大字。", "Label it naturally, e.g. in subtitles, not necessarily in big letters.", "Có thể ghi tự nhiên hơn, ví dụ ghi trong phụ đề, không nhất thiết chữ to."],
              ],
            ],
          ],
          [
            [
              ["那你说，我下一条视频怎么拍？", "So how should I shoot my next video?", "Vậy bạn nói xem, video tiếp theo tôi quay thế nào?"],
              ["要得，我先问舅舅。", "Okay, I'll ask Uncle first.", "Được, tôi hỏi cậu trước."],
              [
                ["拍你舅舅凌晨备料的真实一天，不加旁白，让画面自己说话。", "Film your uncle's real dawn prep, no voiceover; let the images speak.", "Quay một ngày thật của cậu anh chuẩn bị nguyên liệu lúc rạng sáng, không lời bình, để hình ảnh tự nói."],
                ["拍你们两个讨论菜单，真实的争论比编的好看。", "Film you two debating the menu; real arguments beat scripted ones.", "Quay hai người bàn thực đơn, tranh luận thật hay hơn kịch bản."],
              ],
            ],
            [
              ["你觉得短视频和纪录片的标准应该一样吗？", "Should short videos and documentaries share the same standard?", "Bạn thấy video ngắn và phim tài liệu có nên cùng tiêu chuẩn không?"],
              ["形式不同，底线相同，记住了。", "Different form, same bottom line. Noted.", "Hình thức khác, giới hạn giống, nhớ rồi."],
              [
                ["形式可以不同，但不虚构事实这条应该一样。", "The form may differ, but 'don't fabricate facts' should be shared.", "Hình thức có thể khác, nhưng điều không hư cấu sự thật thì phải giống."],
                ["短视频可以更轻松，但不能更随便。", "Short videos can be lighter, not looser.", "Video ngắn có thể nhẹ nhàng hơn, nhưng không được tùy tiện hơn."],
              ],
            ],
            [
              ["辩不过你，请你吃串串。", "Can't out-argue you; skewers on me.", "Cãi không lại bạn, mời bạn ăn xiên que."],
              ["走，老地方。", "Let's go, the usual place.", "Đi, chỗ cũ."],
              [
                ["这个我不跟你辩，走。", "That I won't argue; let's go.", "Cái này tôi không cãi, đi thôi."],
                ["好啊，这次我请，上次你请过了。", "Sure, my treat; you paid last time.", "Được, lần này tôi mời, lần trước anh mời rồi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["一份菜谱属于谁", "Who owns a recipe?", "Công thức nấu ăn thuộc về ai?"],
        bg: "sc_archive",
        npc: PROF,
        hot: ["recipe", "shelves", "recorder"],
        vocab: ["所有权", "话语权", "授权", "共享", "知识产权", "社区"],
        note: ["Hold two values in tension explicitly: 既要…又要…, then say how to reconcile them.", "Nêu rõ hai giá trị đang giằng co: 既要…又要…, rồi nói cách dung hòa."],
        wrong: ["谁先发到网上，菜谱就是谁的。", "Whoever posts it online first owns the recipe.", "Ai đăng lên mạng trước thì công thức là của người đó."],
        t: [
          [
            [
              ["一家食品公司照着王婆婆的豆瓣酱做法做了产品，包装上写“传统老成都风味”，婆婆一分钱没拿到。菜谱到底属于谁？", "A food company made a product from 王婆婆's 豆瓣酱 method, labelled it 'traditional old Chengdu flavour', and she got nothing. Who does a recipe belong to?", "Một công ty thực phẩm làm sản phẩm theo cách làm tương đậu của 王婆婆, bao bì ghi 'hương vị Thành Đô truyền thống', bà không nhận được đồng nào. Rốt cuộc công thức thuộc về ai?"],
              ["这正是我们档案要回答的难题。", "That's exactly the hard question our archive must answer.", "Đó chính là câu hỏi khó mà kho lưu trữ của mình phải trả lời."],
              [
                ["菜谱很难像专利一样被拥有，但既要允许传统共享，又要让传承人得到承认和回报。", "A recipe can hardly be owned like a patent, but we must both allow tradition to be shared and give its bearers recognition and reward.", "Công thức khó có thể sở hữu như bằng sáng chế, nhưng vừa phải cho phép truyền thống được chia sẻ, vừa phải để người truyền thừa được ghi nhận và đền đáp."],
                ["做法也许属于社区，但具体的家传配方和故事应该经过授权才能用。", "The method may belong to the community, but a family's formula and story should be used only with permission.", "Cách làm có thể thuộc về cộng đồng, nhưng công thức gia truyền cụ thể và câu chuyện thì phải được cho phép mới dùng."],
                ["至少公司应该说明来源，给婆婆署名。", "At minimum the company should credit the source and name her.", "Ít nhất công ty nên ghi nguồn, ghi tên bà."],
              ],
            ],
            [
              ["有人认为：传统菜谱是公共的，谁都可以用；只有这样，饮食文化才能传播。你怎么看？", "Some argue traditional recipes are public and anyone can use them; that's how food culture spreads. Your view?", "Có người cho rằng công thức truyền thống là của chung, ai cũng dùng được; chỉ như vậy văn hóa ẩm thực mới lan tỏa. Em thấy sao?"],
              ["你区分了“使用”和“占用”，很到位。", "You distinguished 'use' from 'appropriation'; spot on.", "Em đã phân biệt 'sử dụng' và 'chiếm dụng', rất đúng chỗ."],
              [
                ["传播是好事，但用和占用不同：拿去商业化又不说明来源，就是占用。", "Spreading is good, but using differs from appropriating: commercialising without credit is appropriation.", "Lan tỏa là tốt, nhưng dùng khác với chiếm dụng: đem đi thương mại hóa mà không ghi nguồn là chiếm dụng."],
                ["公共不等于没有主人，社区和传承人也有话语权。", "Public doesn't mean ownerless; communities and bearers have a say.", "Của chung không có nghĩa là vô chủ, cộng đồng và người truyền thừa cũng có tiếng nói."],
                ["家里做可以随便用，拿去赚钱就应该有规矩。", "At home use it freely; for profit there should be rules.", "Nấu ở nhà thì cứ dùng, đem đi kiếm tiền thì phải có quy tắc."],
              ],
            ],
            [
              ["婆婆说她不想打官司，只想“让人晓得这是我们家的”。我们能为她做什么？", "王婆婆 says she doesn't want to sue, just wants people to know it's her family's. What can we do for her?", "Bà nói bà không muốn kiện tụng, chỉ muốn 'cho người ta biết đây là của nhà bà'. Mình làm được gì cho bà?"],
              ["这些都做得到，也最符合她的心愿。", "All doable, and closest to what she wants.", "Những việc này đều làm được, cũng hợp ý bà nhất."],
              [
                ["在档案和片子里清楚署名，记录她家的传承过程，让来源有据可查。", "Credit her clearly in the archive and film and document her family's lineage, so the source is verifiable.", "Ghi tên bà rõ ràng trong kho lưu trữ và phim, ghi lại quá trình truyền thừa của gia đình bà, để nguồn gốc có căn cứ tra cứu."],
                ["可以帮她写一封信给公司，请他们补充说明来源。", "Help her write to the company asking them to add a credit.", "Có thể giúp bà viết thư cho công ty, đề nghị họ bổ sung ghi nguồn."],
                ["把她的口述放进档案，就是一种公开的证明。", "Putting her oral account in the archive is a public record.", "Đưa lời kể của bà vào kho lưu trữ chính là một bằng chứng công khai."],
              ],
            ],
          ],
          [
            [
              ["你们国家的传统食物，有没有类似的争议？", "Are there similar disputes over traditional foods in your country?", "Món ăn truyền thống ở nước em có tranh cãi tương tự không?"],
              ["比较的视角会让你的论文更有深度。", "A comparative angle will deepen your thesis.", "Góc nhìn so sánh sẽ giúp luận văn em sâu hơn."],
              [
                ["有，有的地方为传统调料申请了地理标志来保护。", "Yes; some places registered geographical indications for traditional condiments.", "Có, có nơi đăng ký chỉ dẫn địa lý cho gia vị truyền thống để bảo vệ."],
                ["有，大家常争论哪里的做法才是正宗的。", "Yes; people argue over whose version is authentic.", "Có, người ta hay tranh cãi cách làm ở đâu mới chính gốc."],
              ],
            ],
            [
              ["这个问题，法律和伦理哪个更重要？", "Here, which matters more, law or ethics?", "Vấn đề này, pháp luật và đạo đức cái nào quan trọng hơn?"],
              ["对，法律是最低标准。", "Right: law is the minimum.", "Đúng, pháp luật là tiêu chuẩn tối thiểu."],
              [
                ["法律是底线，伦理要求更高，两个都不能少。", "Law is the floor; ethics asks more. We need both.", "Pháp luật là giới hạn dưới, đạo đức đòi hỏi cao hơn, thiếu cái nào cũng không được."],
                ["法律保护不到的地方，就要靠伦理和社区的共识。", "Where law can't reach, ethics and community consensus must.", "Chỗ pháp luật không bảo vệ tới thì phải dựa vào đạo đức và đồng thuận cộng đồng."],
              ],
            ],
            [
              ["你去跟婆婆说说我们的打算？", "Will you tell 王婆婆 our plan?", "Em đi nói với bà kế hoạch của mình nhé?"],
              ["好，她最信你。", "Good; she trusts you most.", "Tốt, bà tin em nhất."],
              [
                ["好，我顺便帮她把菜谱再扫描一份。", "Yes, and I'll scan her recipes again.", "Vâng, tiện thể em quét lại bản công thức cho bà."],
                ["好，我先听听她自己最想要什么。", "Sure, I'll first hear what she wants most.", "Vâng, em nghe xem bà muốn gì nhất trước."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["动态的真实性", "Dynamic authenticity", "Tính chân thực động"],
        bg: "sc_archive",
        npc: PROF,
        hot: ["lectern", "screen", "photo"],
        vocab: ["动态真实性", "本真", "演变", "固化", "建构", "语境"],
        note: ["Define a concept, illustrate it, then state its limit: 所谓…，比如…，不过…", "Định nghĩa khái niệm, minh họa, rồi nêu giới hạn: 所谓…，比如…，不过…"],
        wrong: ["真实就是永远不变，变了就是假的。", "Authentic means never changing; change means fake.", "Chân thực là không bao giờ thay đổi, thay đổi là giả."],
        sichuan: ["今天研讨会的题目是“动态的真实性”。小林，你先说说：一碗面年年都在变，它还算不算正宗嘛？", "Today's seminar topic is 'dynamic authenticity'. 小林, you start: a bowl of noodles changes every year; is it still authentic?", "Chủ đề hội thảo hôm nay là 'tính chân thực động'. 小林, em nói trước: một bát mì năm nào cũng thay đổi, nó còn tính là chính gốc không?"],
        t: [
          [
            [
              ["今天讨论“动态的真实性”：辣椒是外来的，担担面从挑担变成堂食，肉夹馍学会了吃辣。如果传统一直在变，“正宗”还有意义吗？", "Today: 'dynamic authenticity'. Chili was foreign, 担担面 went from pole to dine-in, 肉夹馍 learned to be spicy. If tradition keeps changing, does 'authentic' still mean anything?", "Hôm nay bàn về 'tính chân thực động': ớt là ngoại lai, mì gánh từ gánh hàng thành ăn tại quán, bánh kẹp thịt học ăn cay. Nếu truyền thống luôn thay đổi, 'chính gốc' còn ý nghĩa không?"],
              ["这个定义可以直接放进你论文的绪论。", "That definition can go straight into your thesis introduction.", "Định nghĩa này có thể đưa thẳng vào phần mở đầu luận văn."],
              [
                ["有意义，但要换个理解：所谓正宗，不是固定不变，而是在变化中保持和社区、记忆的联系。", "Yes, but understood differently: authenticity isn't fixity but staying connected to community and memory while changing.", "Có ý nghĩa, nhưng phải hiểu khác đi: cái gọi là chính gốc không phải bất biến, mà là giữ được gắn kết với cộng đồng và ký ức trong thay đổi."],
                ["“正宗”是一种建构，每一代人都在重新定义它。", "'Authenticity' is a construct; each generation redefines it.", "'Chính gốc' là một sự kiến tạo, mỗi thế hệ đều định nghĩa lại nó."],
                ["有意义，它提醒我们追问：谁在做、为谁做、为什么变。", "Yes; it reminds us to ask who makes it, for whom, and why it changes.", "Có ý nghĩa, nó nhắc ta truy hỏi: ai làm, làm cho ai, vì sao thay đổi."],
              ],
            ],
            [
              ["反方观点：如果什么变化都算“动态真实”，那连锁店的料包面也可以叫正宗了。你怎么回应这种担心？", "Counterpoint: if any change counts as 'dynamic authenticity', even chain-store packet noodles could be called authentic. How do you answer that?", "Quan điểm phản biện: nếu thay đổi nào cũng tính là 'chân thực động', thì mì gói gia vị của chuỗi cửa hàng cũng gọi là chính gốc được. Em đáp lại mối lo này thế nào?"],
              ["对，这个概念需要标准，否则就变成相对主义。", "Right; the concept needs criteria or it becomes relativism.", "Đúng, khái niệm này cần tiêu chuẩn, nếu không sẽ thành chủ nghĩa tương đối."],
              [
                ["这个担心有道理。所以要有标准：变化是不是由传承人主导，是否保留了核心技艺。", "A fair worry, so we need criteria: is the change led by the bearers, and is the core skill kept?", "Mối lo này có lý. Vì thế cần tiêu chuẩn: thay đổi có do người truyền thừa chủ đạo không, có giữ kỹ thuật cốt lõi không."],
                ["动态不等于没有边界，脱离了人和语境的复制就不算。", "Dynamic doesn't mean boundless; copies cut off from people and context don't count.", "Động không có nghĩa là không có ranh giới, sao chép tách khỏi con người và ngữ cảnh thì không tính."],
                ["关键在于变化是有机的演变，还是纯粹的商业复制。", "It's whether change is organic evolution or pure commercial copying.", "Mấu chốt là thay đổi đó là tiến hóa hữu cơ hay sao chép thương mại thuần túy."],
              ],
            ],
            [
              ["作为外国研究者，你会不会也在“建构”一个想象中的四川？", "As a foreign researcher, might you also be 'constructing' an imagined Sichuan?", "Là nhà nghiên cứu nước ngoài, em có đang 'kiến tạo' một Tứ Xuyên trong tưởng tượng không?"],
              ["能反思自己的位置，是好研究者的标志。", "Reflecting on your own position marks a good researcher.", "Biết tự phản tư vị trí của mình là dấu hiệu của nhà nghiên cứu giỏi."],
              [
                ["会，所以我需要不断反思自己的视角，多让当事人自己说话。", "Yes, so I must keep questioning my perspective and let participants speak for themselves.", "Có, nên em cần liên tục phản tư góc nhìn của mình, để người trong cuộc tự lên tiếng nhiều hơn."],
                ["很可能，我的“外人眼光”既是优势也是局限。", "Quite likely; my outsider's eye is both strength and limit.", "Rất có thể, 'con mắt người ngoài' của em vừa là ưu thế vừa là hạn chế."],
                ["有这个风险，所以我请老周和王婆婆看初稿。", "There's that risk, so I've asked 老周 and 王婆婆 to read the draft.", "Có rủi ro này, nên em mời 老周 và 王婆婆 đọc bản nháp."],
              ],
            ],
          ],
          [
            [
              ["台下有位厨师问：那我们厨师该怎么创新？", "A chef in the audience asks: how should chefs innovate, then?", "Một đầu bếp dưới khán đài hỏi: vậy đầu bếp nên sáng tạo thế nào?"],
              ["这个回答厨师们听得懂。", "Chefs will understand that answer.", "Câu trả lời này đầu bếp nghe hiểu được."],
              [
                ["先吃透传统，再决定改什么，改了要说得出理由。", "Master the tradition, then decide what to change, and be able to say why.", "Hiểu thấu truyền thống trước, rồi quyết định đổi gì, đổi rồi phải nói được lý do."],
                ["从顾客和食材出发，而不是从流量出发。", "Start from diners and ingredients, not traffic.", "Xuất phát từ khách hàng và nguyên liệu, chứ không phải từ lượng truy cập."],
              ],
            ],
            [
              ["你能用一句话总结今天的讨论吗？", "Can you sum up today in one sentence?", "Em tóm tắt buổi thảo luận hôm nay bằng một câu được không?"],
              ["好，这句可以当论文的题记。", "Good, that could be your thesis epigraph.", "Tốt, câu này làm đề từ luận văn được."],
              [
                ["传统不是一件文物，而是一种还在继续的生活。", "Tradition isn't an artefact but a life still going on.", "Truyền thống không phải món cổ vật, mà là cuộc sống vẫn đang tiếp diễn."],
                ["正宗不在过去，而在人和人之间的传承里。", "Authenticity isn't in the past but in what passes between people.", "Chính gốc không nằm ở quá khứ, mà ở sự truyền thừa giữa người với người."],
              ],
            ],
            [
              ["下学期你去海外川菜馆做调查，安娜可以帮你联系。", "Next term, survey Sichuan restaurants abroad; Anna can help connect you.", "Học kỳ sau em đi khảo sát quán Tứ Xuyên ở nước ngoài, 安娜 có thể giúp liên hệ."],
              ["好，比较视角会很有意思。", "Good; the comparative angle will be interesting.", "Tốt, góc nhìn so sánh sẽ rất thú vị."],
              [
                ["太好了，我先跟安娜约个时间。", "Great, I'll set a time with Anna.", "Tốt quá, em hẹn thời gian với 安娜 trước."],
                ["好的，我先做一份访谈提纲。", "Sure, I'll draft an interview guide.", "Vâng, em soạn trước dàn ý phỏng vấn."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["川菜走向世界", "Sichuan cuisine goes global", "Món Tứ Xuyên ra thế giới"],
    summary: ["Sweetened 宫保鸡丁 abroad, missing peppercorns, a noodle brand going overseas, and whether food can be diplomacy without becoming a stereotype.", "Gà Cung Bảo ngọt ở nước ngoài, hoa tiêu thiếu hàng, một thương hiệu mì ra nước ngoài, và liệu ẩm thực có thể là ngoại giao mà không thành khuôn mẫu."],
    events: [
      {
        id: "e1",
        title: ["海外的川菜馆老板", "Sichuan restaurateurs abroad", "Những chủ quán Tứ Xuyên ở nước ngoài"],
        bg: "sc_teahouse",
        npc: ANNA,
        hot: ["gaiwan", "kettle", "tangyuan"],
        vocab: ["海外", "华人社区", "迎合", "当地化", "身份认同", "生存"],
        note: ["Reframe a judgement as an understanding: 与其说…不如说…", "Chuyển phán xét thành thấu hiểu: 与其说…不如说…"],
        wrong: ["海外的川菜都是假的，根本不值得研究。", "Sichuan food abroad is all fake; not worth studying.", "Món Tứ Xuyên ở nước ngoài toàn là giả, chẳng đáng nghiên cứu."],
        t: [
          [
            [
              ["我在柏林采访了三家川菜馆。一位老板说，开店头十年，宫保鸡丁必须做甜，不然德国客人不吃。他说“我先要活下来，才能做我想做的菜”。你怎么理解？", "I interviewed three Sichuan restaurants in Berlin. One owner said for the first ten years 宫保鸡丁 had to be sweet or Germans wouldn't eat it. 'First I survive, then I cook what I want.' How do you read that?", "Mình phỏng vấn ba quán Tứ Xuyên ở Berlin. Một ông chủ nói mười năm đầu mở quán, gà Cung Bảo phải làm ngọt, không thì khách Đức không ăn. Ông nói 'phải sống sót trước đã, rồi mới nấu món mình muốn'. Cậu hiểu thế nào?"],
              ["对，我们不能站在成都的饭桌上评判他。", "Right; we can't judge him from a Chengdu dining table.", "Đúng, mình không thể đứng ở mâm cơm Thành Đô để phán xét ông ấy."],
              [
                ["与其说是不正宗，不如说是一种生存策略。他先迎合，等有了熟客再慢慢改回来。", "Less inauthentic than a survival strategy: cater first, then gradually change back once there are regulars.", "Nói là không chính gốc, chi bằng nói là chiến lược sinh tồn. Ông ấy chiều khách trước, có khách quen rồi mới từ từ đổi lại."],
                ["这是移民在当地化和身份认同之间的平衡。", "It's a migrant balancing localisation and identity.", "Đây là sự cân bằng của người di dân giữa bản địa hóa và bản sắc."],
                ["我理解他，活下来本身就是在传播川菜。", "I understand him; surviving is itself spreading Sichuan food.", "Mình hiểu ông ấy, sống sót tự nó đã là truyền bá món Tứ Xuyên."],
              ],
            ],
            [
              ["另一位老板是九零后，她坚持“一点都不改”，还在菜单上写“不辣不退”。客人一半中国人一半德国人。你觉得两种做法谁更对？", "Another owner, born in the '90s, insists on 'no changes at all' and writes 'no refunds for spiciness' on the menu. Half her diners are Chinese, half German. Whose approach is more right?", "Một bà chủ khác thuộc thế hệ 9x, kiên quyết 'không đổi chút nào', còn ghi trên thực đơn 'không cay không hoàn tiền'. Khách nửa người Hoa nửa người Đức. Cậu thấy cách nào đúng hơn?"],
              ["嗯，时代和观众都变了。", "Yes, the era and the audience have both changed.", "Ừ, thời đại và khán giả đều đã thay đổi."],
              [
                ["没有谁更对。十年前的市场和现在不一样，现在的观众更愿意尝试正宗的味道。", "Neither. The market ten years ago differs from now; today's diners are more willing to try the real thing.", "Không ai đúng hơn. Thị trường mười năm trước khác bây giờ, khách hiện nay sẵn lòng thử vị chính gốc hơn."],
                ["两种都是在传播川菜，只是时代条件不同。", "Both spread Sichuan food under different conditions.", "Cả hai đều đang truyền bá món Tứ Xuyên, chỉ là điều kiện thời đại khác nhau."],
                ["她能坚持，是因为前一代人已经打好了基础。", "She can hold firm because the previous generation laid the groundwork.", "Cô ấy kiên trì được là vì thế hệ trước đã đặt nền móng."],
              ],
            ],
            [
              ["有中国游客在点评网站骂柏林的川菜馆“丢人”，说宫保鸡丁像糖醋肉。你怎么看这种批评？", "Chinese tourists slam a Berlin restaurant online as 'embarrassing', saying its 宫保鸡丁 tastes like sweet-and-sour pork. Thoughts on that criticism?", "Có du khách Trung Quốc chê quán Tứ Xuyên ở Berlin trên trang đánh giá là 'mất mặt', nói gà Cung Bảo giống thịt chua ngọt. Cậu thấy lời phê bình này thế nào?"],
              ["你说的“语境”，正是我们论文的关键词。", "Your word 'context' is the keyword of our thesis.", "Chữ 'ngữ cảnh' cậu nói chính là từ khóa luận văn của mình."],
              [
                ["可以理解他们的失望，但忽略了语境：这家店服务的是当地人，不是游客。", "Their disappointment is understandable but ignores context: the shop serves locals, not tourists.", "Có thể hiểu sự thất vọng của họ, nhưng họ bỏ qua ngữ cảnh: quán này phục vụ người địa phương, không phải du khách."],
                ["用“丢人”这个词太重了，老板在异国他乡生存很不容易。", "'Embarrassing' is too harsh; surviving abroad is hard.", "Dùng chữ 'mất mặt' nặng quá, ông chủ sống nơi đất khách rất không dễ."],
                ["批评可以，但应该先了解店主的处境。", "Criticise if you like, but understand the owner's situation first.", "Phê bình thì được, nhưng nên hiểu hoàn cảnh chủ quán trước."],
              ],
            ],
          ],
          [
            [
              ["你老家有没有类似的川菜馆？", "Any similar Sichuan restaurants in your hometown?", "Quê cậu có quán Tứ Xuyên tương tự không?"],
              ["那你的田野点又多了一个。", "Then you've got another field site.", "Vậy là cậu có thêm một điểm điền dã."],
              [
                ["有几家，辣度都调低了，还加了本地的香菜。", "A few; heat toned down, with local herbs added.", "Có vài quán, độ cay giảm đi, còn thêm rau thơm địa phương."],
                ["有，而且越来越多年轻人去吃麻辣烫。", "Yes, and more young people go for 麻辣烫.", "Có, và ngày càng nhiều bạn trẻ đi ăn lẩu cay."],
              ],
            ],
            [
              ["我想把三位老板的故事放进你的片子，你觉得合适吗？", "I'd like to put the three owners' stories in your film. Suitable?", "Mình muốn đưa câu chuyện ba chủ quán vào phim của cậu, cậu thấy hợp không?"],
              ["好，我再联系他们。", "Good, I'll contact them again.", "Được, mình liên hệ lại họ."],
              [
                ["合适，可以做成一个对比段落，但要先拿到他们的同意。", "Yes, as a comparison segment, with their consent first.", "Hợp, có thể làm thành một đoạn đối chiếu, nhưng phải có sự đồng ý của họ trước."],
                ["很好，海外的部分能让主题更完整。", "Great; the overseas part rounds out the theme.", "Rất tốt, phần nước ngoài giúp chủ đề trọn vẹn hơn."],
              ],
            ],
            [
              ["汤圆凉了，我们边吃边整理笔记吧。", "The tangyuan's cooling; let's sort notes as we eat.", "Bánh trôi nguội rồi, vừa ăn vừa chỉnh lý ghi chép nhé."],
              ["好，你记得真细。", "Good; your notes are detailed.", "Được, cậu ghi kỹ thật."],
              [
                ["好，我把三位老板的话按时间顺序排一下。", "Sure, I'll put the three owners' words in chronological order.", "Được, mình sắp xếp lời ba chủ quán theo thứ tự thời gian."],
                ["行，我先把录音的关键时间点标出来。", "Okay, I'll mark the key timestamps in the audio.", "Ừ, mình đánh dấu các mốc thời gian quan trọng trong ghi âm trước."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["为什么国外的川菜味道不一样", "Why Sichuan food tastes different abroad", "Vì sao món Tứ Xuyên ở nước ngoài có vị khác"],
        bg: "sc_wet_market",
        npc: ANNA,
        hot: ["pepper", "doubanjiang", "chilies"],
        vocab: ["供应链", "进口", "检疫", "替代品", "成本", "风味"],
        note: ["Explain a phenomenon by layers: 一是…二是…三是…, from material causes to cultural ones.", "Giải thích hiện tượng theo tầng: 一是…二是…三是…, từ nguyên nhân vật chất đến văn hóa."],
        wrong: ["国外厨师手艺不好，就这么简单。", "Chefs abroad just aren't skilled; that's all.", "Đầu bếp nước ngoài tay nghề kém, đơn giản vậy thôi."],
        t: [
          [
            [
              ["柏林那位老板说，最难的不是手艺，是食材：花椒好多年不能进口，郫县豆瓣也很贵。你能分析一下，国外的川菜为什么味道不一样吗？", "The Berlin owner said the hardest part isn't skill but ingredients: Sichuan pepper couldn't be imported for years, and Pixian bean paste is expensive. Can you analyse why Sichuan food tastes different abroad?", "Ông chủ ở Berlin nói khó nhất không phải tay nghề mà là nguyên liệu: hoa tiêu nhiều năm không nhập khẩu được, tương đậu Bì Huyện cũng đắt. Cậu phân tích xem sao món Tứ Xuyên ở nước ngoài có vị khác?"],
              ["分层分析，很清楚，比只说“不正宗”有说服力多了。", "Layered and clear; far more convincing than just saying 'inauthentic'.", "Phân tích theo tầng, rất rõ ràng, thuyết phục hơn nhiều so với chỉ nói 'không chính gốc'."],
              [
                ["一是供应链，花椒和豆瓣进口难；二是成本，只能用替代品；三是口味，要照顾当地客人。", "One, supply chains: pepper and bean paste are hard to import. Two, cost: substitutes. Three, taste: catering to locals.", "Một là chuỗi cung ứng, hoa tiêu và tương đậu khó nhập khẩu; hai là chi phí, chỉ dùng được hàng thay thế; ba là khẩu vị, phải chiều khách địa phương."],
                ["食材过不了检疫，就只能用替代品，风味自然就变了。", "If ingredients fail quarantine, substitutes change the flavour.", "Nguyên liệu không qua được kiểm dịch thì chỉ dùng hàng thay thế, hương vị tự nhiên thay đổi."],
                ["不只是手艺问题，水、油、辣椒的品种都不一样。", "It's not just skill; water, oil and chili varieties all differ.", "Không chỉ là vấn đề tay nghề, nước, dầu, giống ớt đều khác."],
              ],
            ],
            [
              ["张大爷说，同样是二荆条辣椒，在别的地方种出来就不是这个味儿。你信不信“水土”的说法？", "Uncle Zhang says the same 二荆条 chili grown elsewhere just doesn't taste like this. Do you believe in 'terroir'?", "Chú Trương nói cùng là ớt Nhị Kinh Điều, trồng nơi khác là không ra vị này. Cậu có tin thuyết 'thủy thổ' không?"],
              ["科学和经验，你都照顾到了。", "You've covered both science and experience.", "Cả khoa học lẫn kinh nghiệm cậu đều tính đến."],
              [
                ["有一定道理，土壤和气候确实影响风味，但也不能神化。", "Partly: soil and climate do affect flavour, but we shouldn't mythologise it.", "Có lý phần nào, đất và khí hậu đúng là ảnh hưởng hương vị, nhưng cũng không nên thần thánh hóa."],
                ["我信一半，另一半可能是心理作用和记忆。", "Half; the other half may be psychology and memory.", "Mình tin một nửa, nửa kia có thể là tác dụng tâm lý và ký ức."],
                ["科学上有依据，但“家乡的味道”还包含了情感。", "There's science, but 'taste of home' also includes emotion.", "Có cơ sở khoa học, nhưng 'vị quê nhà' còn bao gồm cả tình cảm."],
              ],
            ],
            [
              ["有人说，既然食材不一样，国外的川菜就应该改名，比如叫“德式川菜”。你同意吗？", "Some say since ingredients differ, Sichuan food abroad should be renamed, like 'German-style Sichuan'. Agree?", "Có người nói nguyên liệu đã khác thì món Tứ Xuyên ở nước ngoài nên đổi tên, ví dụ 'món Tứ Xuyên kiểu Đức'. Cậu đồng ý không?"],
              ["哈，这让我想起了“加州卷”。", "Ha, that reminds me of the California roll.", "Ha, cái này làm mình nhớ đến 'cơm cuộn California'."],
              [
                ["不太同意，改不改名应该由厨师和食客自然形成，不该由外人规定。", "Not really; naming should emerge from cooks and diners, not be imposed by outsiders.", "Không đồng ý lắm, đổi tên hay không nên do đầu bếp và thực khách tự nhiên hình thành, không nên để người ngoài quy định."],
                ["可以理解，但名字一改，跟四川的联系也可能被切断。", "Understandable, but renaming might cut the link to Sichuan.", "Có thể hiểu, nhưng đổi tên thì mối liên hệ với Tứ Xuyên cũng có thể bị cắt đứt."],
                ["有些菜后来会自然地有了新名字，不用强求。", "Some dishes naturally get new names later; no need to force it.", "Có những món sau này tự nhiên có tên mới, không cần ép."],
              ],
            ],
          ],
          [
            [
              ["我想带点花椒回柏林送给那位老板，你帮我挑？", "I want to take Sichuan pepper back to Berlin for that owner; help me pick?", "Mình muốn mang ít hoa tiêu về Berlin tặng ông chủ đó, cậu chọn giúp mình?"],
              ["你比我还会挑了。", "You're a better picker than me now.", "Cậu còn biết chọn hơn cả mình."],
              [
                ["挑颜色红、香味冲、开口大的，不过要先查清楚能不能带入境。", "Red, pungent, wide-open husks; but check first whether it's allowed through customs.", "Chọn loại màu đỏ, mùi nồng, vỏ mở to, nhưng phải tra rõ có được mang nhập cảnh không."],
                ["好，买真空包装的，路上不容易受潮。", "Sure, vacuum-packed so it won't get damp.", "Được, mua loại hút chân không, đi đường không dễ ẩm."],
              ],
            ],
            [
              ["你觉得食材的问题，以后会解决吗？", "Will the ingredient problem be solved someday?", "Cậu thấy vấn đề nguyên liệu sau này có được giải quyết không?"],
              ["希望如此，柏林的老板们都在等。", "Hope so; the Berlin owners are waiting.", "Mong là vậy, các chủ quán ở Berlin đều đang đợi."],
              [
                ["会越来越好，跨境物流和标准都在完善。", "It'll improve; cross-border logistics and standards are maturing.", "Sẽ ngày càng tốt hơn, logistics xuyên biên giới và tiêu chuẩn đều đang hoàn thiện."],
                ["可能会，但完全一样的味道恐怕很难。", "Perhaps, but an identical taste is probably hard.", "Có thể, nhưng vị y hệt e là khó."],
              ],
            ],
            [
              ["婆婆说要请我们回家吃饭，走吗？", "王婆婆 invites us home to eat; going?", "Bà mời bọn mình về nhà ăn cơm, đi không?"],
              ["走，买点水果带过去。", "Let's go; bring some fruit.", "Đi, mua ít trái cây mang qua."],
              [
                ["走！婆婆做的饭比哪个馆子都正宗。", "Go! Her cooking beats any restaurant for authenticity.", "Đi! Cơm bà nấu chính gốc hơn bất cứ quán nào."],
                ["当然去，我顺便把档案的事跟她说。", "Of course, and I'll tell her about the archive.", "Tất nhiên đi, tiện thể mình kể chuyện kho lưu trữ cho bà."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["一碗面的出海计划", "Taking a bowl of noodles overseas", "Kế hoạch đưa bát mì ra nước ngoài"],
        bg: "sc_noodle_shop",
        npc: JIE,
        hot: ["menu", "sign", "chili_oil"],
        vocab: ["出海", "品牌叙事", "文化挪用", "本地伙伴", "定位", "可持续"],
        note: ["Give strategic advice as conditions: 前提是…否则…", "Đưa lời khuyên chiến lược dưới dạng điều kiện: 前提是…否则…"],
        wrong: ["出海就把店名改成英文，别提四川，外国人记不住。", "Going overseas, just rename it in English and drop Sichuan; foreigners can't remember it.", "Ra nước ngoài thì đổi tên quán sang tiếng Anh, đừng nhắc Tứ Xuyên, người nước ngoài không nhớ nổi."],
        sichuan: ["有个新加坡的投资人想带我们的面出海，先开在新加坡，再去吉隆坡。我心头又兴奋又虚。你帮我参谋一下嘛。", "A Singapore investor wants to take our noodles overseas: Singapore first, then Kuala Lumpur. I'm excited and nervous. Help me think it through.", "Có nhà đầu tư Singapore muốn đưa mì nhà tôi ra nước ngoài, mở ở Singapore trước, rồi Kuala Lumpur. Lòng tôi vừa háo hức vừa run. Bạn tư vấn giúp tôi với."],
        t: [
          [
            [
              ["新加坡的投资人想带“周记担担面”出海。他们的品牌叙事是“百年秘方，四川最正宗”。可我们只有七十年，也没有什么秘方。你觉得这个故事能讲吗？", "A Singapore investor wants to take '周记担担面' overseas. Their brand story: 'century-old secret recipe, the most authentic in Sichuan'. But we're seventy years old with no secret recipe. Can we tell that story?", "Nhà đầu tư Singapore muốn đưa 'Mì gánh họ Chu' ra nước ngoài. Câu chuyện thương hiệu của họ là 'bí truyền trăm năm, chính gốc nhất Tứ Xuyên'. Nhưng nhà tôi mới bảy mươi năm, cũng chẳng có bí truyền gì. Bạn thấy câu chuyện này kể được không?"],
              ["对，真实的故事已经够好了，何必编。", "Right; the true story is good enough, why invent?", "Đúng, câu chuyện thật đã đủ hay rồi, cần gì bịa."],
              [
                ["不能讲。前提是故事要真实，否则一旦被揭穿，品牌就毁了。三代人七十年本身就很动人。", "No. The premise is truth; otherwise, once exposed, the brand is ruined. Three generations, seventy years, is moving enough.", "Không được kể. Tiền đề là câu chuyện phải thật, nếu không một khi bị vạch trần, thương hiệu sẽ sụp. Ba thế hệ bảy mươi năm tự nó đã rất cảm động."],
                ["我建议讲真实的故事：挑担、铺面、外卖，三个时代一碗面。", "Tell the real one: the pole, the shopfront, delivery: three eras, one bowl.", "Tôi đề nghị kể câu chuyện thật: gánh hàng, cửa tiệm, giao đồ ăn, ba thời đại một bát mì."],
                ["“最正宗”这种说法太绝对，也容易引起争议。", "'Most authentic' is too absolute and invites controversy.", "Cách nói 'chính gốc nhất' quá tuyệt đối, cũng dễ gây tranh cãi."],
              ],
            ],
            [
              ["投资人还想在菜单上加“熊猫面”“功夫辣酱”，说外国人就吃这一套。你怎么看？", "The investor also wants 'panda noodles' and 'kung-fu chili sauce' on the menu, saying that's what foreigners go for. Thoughts?", "Nhà đầu tư còn muốn thêm 'mì gấu trúc', 'tương ớt kung fu' vào thực đơn, nói người nước ngoài chỉ thích kiểu này. Bạn thấy sao?"],
              ["你说的“刻板印象”，我得跟投资人好好聊聊。", "Your point about stereotypes: I need to talk it through with the investor.", "Chữ 'khuôn mẫu' bạn nói, tôi phải nói chuyện kỹ với nhà đầu tư."],
              [
                ["这是在消费刻板印象，短期吸引眼球，长期反而让人觉得廉价。", "That trades on stereotypes: eye-catching short-term, cheap-looking long-term.", "Đó là tiêu dùng khuôn mẫu, ngắn hạn hút mắt, lâu dài lại khiến người ta thấy rẻ tiền."],
                ["可以有趣，但应该从真实的四川生活出发，而不是外人的想象。", "It can be fun, but should come from real Sichuan life, not outsiders' imagination.", "Có thể thú vị, nhưng nên xuất phát từ đời sống Tứ Xuyên thật, chứ không phải tưởng tượng của người ngoài."],
                ["我担心这会变成文化挪用，最好跟本地伙伴一起设计。", "I worry it becomes appropriation; better design it with local partners.", "Tôi lo nó thành chiếm dụng văn hóa, tốt nhất cùng đối tác địa phương thiết kế."],
              ],
            ],
            [
              ["舅舅说，出海可以，但老店一天都不能关。你觉得两边能兼顾吗？", "My uncle says overseas is fine, but the old shop mustn't close a single day. Can we do both?", "Cậu tôi nói ra nước ngoài thì được, nhưng quán cũ không được đóng một ngày nào. Bạn thấy hai bên có lo được cả không?"],
              ["这样舅舅放心，我也能放手去做。", "That way Uncle's reassured and I can go for it.", "Như vậy cậu yên tâm, tôi cũng có thể buông tay làm."],
              [
                ["能，前提是分工清楚：舅舅守老店和标准，你负责海外运营。", "Yes, if roles are clear: Uncle keeps the old shop and standards; you run overseas.", "Được, tiền đề là phân công rõ ràng: cậu giữ quán cũ và tiêu chuẩn, anh phụ trách vận hành nước ngoài."],
                ["老店是品牌的根，海外店应该把它当成“总店”来讲。", "The old shop is the brand's root; overseas shops should present it as 'the flagship'.", "Quán cũ là gốc của thương hiệu, quán nước ngoài nên kể về nó như 'tổng điểm'."],
                ["可以，但要控制扩张速度，保证可持续。", "Yes, but control the pace of expansion for sustainability.", "Được, nhưng phải kiểm soát tốc độ mở rộng, đảm bảo bền vững."],
              ],
            ],
          ],
          [
            [
              ["新加坡的员工谁来培训？", "Who trains the Singapore staff?", "Nhân viên ở Singapore ai đào tạo?"],
              ["舅舅肯定高兴。", "Uncle will be pleased.", "Cậu chắc chắn vui."],
              [
                ["请他们来成都，在老店跟周叔学一个月。", "Bring them to Chengdu for a month with Uncle Zhou.", "Mời họ đến Thành Đô, học chú Chu ở quán cũ một tháng."],
                ["周叔先过去带第一批，以后由他们带新人。", "Uncle Zhou trains the first batch there; they train the next.", "Chú Chu sang dẫn lứa đầu, sau đó họ dẫn người mới."],
              ],
            ],
            [
              ["要不要把林教授的片子当成品牌宣传片？", "Should we use 林教授's film as brand promotion?", "Có nên dùng phim của 林教授 làm phim quảng bá thương hiệu không?"],
              ["对，学术和商业要分开。", "Right; scholarship and business stay separate.", "Đúng, học thuật và thương mại phải tách riêng."],
              [
                ["不合适，那是研究作品，不是广告，要分清楚。", "No; it's research, not an ad; keep them apart.", "Không hợp, đó là tác phẩm nghiên cứu, không phải quảng cáo, phải phân biệt rõ."],
                ["可以引用，但要经过林教授和所有当事人同意。", "You could quote it, with consent from 林教授 and everyone in it.", "Có thể trích dẫn, nhưng phải được 林教授 và tất cả người trong cuộc đồng ý."],
              ],
            ],
            [
              ["要是成了，开业那天请你来剪彩。", "If it works, you'll cut the ribbon at the opening.", "Nếu thành, ngày khai trương mời bạn đến cắt băng."],
              ["说定了。", "It's a deal.", "Nói chắc rồi nhé."],
              [
                ["好啊，不过剪彩还是请周叔来。", "Sure, but Uncle Zhou should cut the ribbon.", "Được, nhưng cắt băng thì nên mời chú Chu."],
                ["一言为定，我带安娜一起去。", "Deal; I'll bring Anna.", "Nhất ngôn cửu đỉnh, tôi dẫn 安娜 cùng đi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["美食外交与刻板印象", "Food diplomacy and stereotypes", "Ngoại giao ẩm thực và khuôn mẫu"],
        bg: "sc_archive",
        npc: PROF,
        hot: ["screen", "lectern", "shelves"],
        vocab: ["美食外交", "软实力", "刻板印象", "双向", "交流", "话语"],
        note: ["Offer a nuanced position: 一方面肯定…另一方面警惕…", "Đưa ra lập trường nhiều sắc thái: 一方面肯定…另一方面警惕…"],
        wrong: ["美食外交就是让外国人都爱吃中国菜，越多越好。", "Food diplomacy just means getting all foreigners to love Chinese food; the more the better.", "Ngoại giao ẩm thực là làm người nước ngoài đều thích món Trung Quốc, càng nhiều càng tốt."],
        t: [
          [
            [
              ["很多国家都在做“美食外交”，用饮食提升软实力。可也有人批评，这样会把一个地方简化成几道菜，变成刻板印象。你怎么看？", "Many countries practise 'food diplomacy' to build soft power. Critics say it reduces a place to a few dishes, a stereotype. Your view?", "Nhiều nước đang làm 'ngoại giao ẩm thực', dùng ẩm thực nâng cao quyền lực mềm. Nhưng cũng có người phê bình rằng như vậy sẽ giản lược một vùng đất thành vài món ăn, biến thành khuôn mẫu. Em thấy sao?"],
              ["既看到价值，也看到风险，这是成熟的判断。", "You see both value and risk; a mature judgement.", "Vừa thấy giá trị, vừa thấy rủi ro, đó là phán đoán chín chắn."],
              [
                ["一方面肯定美食是很好的交流入口，另一方面要警惕把四川简化成“麻辣”和“熊猫”。", "On one hand food is a great entry point; on the other, beware reducing Sichuan to 'numbing-spicy' and 'pandas'.", "Một mặt khẳng định ẩm thực là cửa ngõ giao lưu rất tốt, mặt khác phải cảnh giác việc giản lược Tứ Xuyên thành 'tê cay' và 'gấu trúc'."],
                ["美食外交应该是双向的交流，而不是单方面的展示。", "Food diplomacy should be two-way exchange, not one-way display.", "Ngoại giao ẩm thực nên là giao lưu hai chiều, chứ không phải trình diễn một phía."],
                ["关键看谁在讲故事，是官方的话语还是普通人的声音。", "It depends who tells the story: official discourse or ordinary voices.", "Mấu chốt là ai kể chuyện, là diễn ngôn chính thức hay tiếng nói người bình thường."],
              ],
            ],
            [
              ["你是外国人，在中国研究川菜。你觉得你自己算不算一种“美食外交”？", "You're a foreigner researching Sichuan food in China. Are you yourself a kind of 'food diplomacy'?", "Em là người nước ngoài nghiên cứu món Tứ Xuyên ở Trung Quốc. Em thấy bản thân em có tính là một kiểu 'ngoại giao ẩm thực' không?"],
              ["这个说法比任何官方宣传都有温度。", "That's warmer than any official promotion.", "Cách nói này ấm áp hơn bất kỳ tuyên truyền chính thức nào."],
              [
                ["算是民间的吧：我把川菜讲给家乡的朋友听，也把家乡的味道带给成都的朋友。", "A grassroots kind: I explain Sichuan food to friends back home and bring the flavours of home to Chengdu friends.", "Coi như kiểu dân gian: em kể món Tứ Xuyên cho bạn ở quê nghe, cũng mang hương vị quê nhà đến cho bạn Thành Đô."],
                ["我更愿意说是交流，不是外交，因为它是双向的。", "I'd rather call it exchange, not diplomacy, since it's two-way.", "Em muốn gọi là giao lưu hơn là ngoại giao, vì nó là hai chiều."],
                ["也许是，人和人之间的了解比任何宣传都有效。", "Perhaps; people understanding each other beats any campaign.", "Có lẽ vậy, sự thấu hiểu giữa người với người hiệu quả hơn bất kỳ tuyên truyền nào."],
              ],
            ],
            [
              ["如果有官方机构想用你的纪录片做对外宣传，但要求删掉“老店可能关门”那部分，你会怎么做？", "If an official body wanted your documentary for overseas promotion but asked you to cut the 'old shop may close' part, what would you do?", "Nếu có cơ quan chính thức muốn dùng phim tài liệu của em để quảng bá đối ngoại, nhưng yêu cầu cắt phần 'quán cũ có thể đóng cửa', em sẽ làm thế nào?"],
              ["守住作品的完整性，这需要勇气。", "Protecting the work's integrity takes courage.", "Giữ gìn sự toàn vẹn của tác phẩm, điều đó cần dũng khí."],
              [
                ["我会婉拒。那部分是片子的核心，删掉就不真实了，也对不起老周。", "I'd politely decline. That part is the film's core; cutting it makes it untrue and betrays 老周.", "Em sẽ khéo léo từ chối. Phần đó là cốt lõi của phim, cắt đi thì không còn chân thực, cũng có lỗi với 老周."],
                ["可以商量其他形式的合作，但内容的完整性不能让步。", "Other forms of collaboration are open, but not the content's integrity.", "Có thể bàn các hình thức hợp tác khác, nhưng sự toàn vẹn của nội dung không thể nhượng bộ."],
                ["我会先问老周的意见，他是当事人，他的意愿最重要。", "I'd ask 老周 first; it's his story and his wishes matter most.", "Em sẽ hỏi ý 老周 trước, ông là người trong cuộc, ý nguyện của ông quan trọng nhất."],
              ],
            ],
          ],
          [
            [
              ["你觉得你们国家的菜在中国有没有被刻板印象化？", "Has your country's food been stereotyped in China?", "Em thấy món ăn nước em ở Trung Quốc có bị khuôn mẫu hóa không?"],
              ["看来刻板印象是双向的。", "Stereotypes run both ways, it seems.", "Xem ra khuôn mẫu là hai chiều."],
              [
                ["有，大家只知道两三道名菜，其实我们的菜各地差别很大。", "Yes: people know only two or three famous dishes, but our food differs a lot from region to region.", "Có, mọi người chỉ biết vài ba món nổi tiếng, thật ra món ăn bên em mỗi vùng khác nhau rất nhiều."],
                ["有一点，很多人以为我们的菜都是一个味道。", "A bit; many think all our food tastes the same.", "Có chút, nhiều người tưởng món bên em đều một vị."],
              ],
            ],
            [
              ["论文的结论部分，你打算怎么写这一块？", "How will you treat this in your conclusion?", "Phần kết luận luận văn, em định viết phần này thế nào?"],
              ["很好，结论要留一点开放性。", "Good; a conclusion should stay a little open.", "Rất tốt, kết luận nên để ngỏ một chút."],
              [
                ["我会提出：讲好美食故事，要让做饭的人自己来讲。", "I'll argue: to tell food stories well, let the cooks tell them.", "Em sẽ đề xuất: kể tốt câu chuyện ẩm thực thì phải để người nấu tự kể."],
                ["我会把它写成一个开放的问题，留给以后的研究。", "As an open question for future research.", "Em sẽ viết thành một câu hỏi mở, để lại cho nghiên cứu sau."],
              ],
            ],
            [
              ["片子下周就要定剪了，准备好了吗？", "The film locks next week; ready?", "Tuần sau phim chốt bản dựng rồi, chuẩn bị xong chưa?"],
              ["好，我们一起把最后一关过了。", "Good; let's clear the last hurdle together.", "Tốt, cùng nhau vượt qua cửa cuối."],
              [
                ["准备好了，所有同意书都核对过了。", "Ready; all consent forms are checked.", "Chuẩn bị xong rồi ạ, tất cả giấy đồng ý đều đã đối chiếu."],
                ["差不多了，还差乐山那段的补拍。", "Almost; the Leshan pickup shots remain.", "Gần xong rồi ạ, còn thiếu đoạn quay bổ sung ở Lạc Sơn."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["《一口四川：街头烟火与时代记忆》", "'A Taste of Sichuan: Street Life and the Memory of an Era'", "'Một miếng Tứ Xuyên: Khói lửa đường phố và ký ức thời đại'"],
    summary: ["The thesis film: choosing a thesis, field work in Leshan, the final cut, a screening Q&A, and one last bowl at 老周's.", "Bộ phim luận văn: chọn luận điểm, điền dã ở Lạc Sơn, bản dựng cuối, buổi hỏi đáp sau chiếu, và bát mì cuối cùng ở quán 老周."],
    events: [
      {
        id: "e1",
        title: ["确定纪录片的主题", "Choosing the film's thesis", "Chốt chủ đề phim tài liệu"],
        bg: "sc_edit_suite",
        npc: PROF,
        hot: ["poster", "timeline", "drive"],
        vocab: ["主题", "立意", "结构", "取舍", "浪漫化", "克制"],
        note: ["Defend a creative choice with what you leave out, not only what you put in.", "Bảo vệ một lựa chọn sáng tác bằng cả điều bạn bỏ đi, không chỉ điều bạn đưa vào."],
        wrong: ["主题就叫“传统美食即将消失”，越悲情越好。", "Call it 'Traditional food is about to vanish'; the more tragic the better.", "Chủ đề là 'Ẩm thực truyền thống sắp biến mất', càng bi thương càng tốt."],
        sichuan: ["素材有一百多个小时，片子只能留五十分钟。小林，你说我们这部片子，到底想跟观众讲啥子？", "We have over a hundred hours of footage and fifty minutes of film. 小林, what is this film really trying to tell people?", "Tư liệu hơn một trăm tiếng, phim chỉ giữ được năm mươi phút. 小林, em nói xem bộ phim của mình rốt cuộc muốn nói gì với khán giả?"],
        t: [
          [
            [
              ["一百多个小时的素材，只能留五十分钟。片名定了《一口四川：街头烟火与时代记忆》，可立意还没定。你想讲什么？", "Over a hundred hours, fifty minutes to keep. The title is set, 'A Taste of Sichuan: Street Life and the Memory of an Era', but not the thesis. What do you want to say?", "Hơn một trăm tiếng tư liệu, chỉ giữ năm mươi phút. Tên phim đã định là 'Một miếng Tứ Xuyên: Khói lửa đường phố và ký ức thời đại', nhưng ý tưởng chủ đạo chưa định. Em muốn nói gì?"],
              ["克制而不冷漠，这就是我们要的语气。", "Restrained but not cold: exactly the tone we want.", "Kiềm chế mà không lạnh lùng, đó chính là giọng điệu mình muốn."],
              [
                ["我想讲：街头小吃是在变化中延续的日常生活，不是要被抢救的古董。", "Street food is everyday life continuing through change, not an antique to be rescued.", "Em muốn nói: đồ ăn đường phố là đời sống thường ngày tiếp nối qua đổi thay, không phải đồ cổ cần cứu vớt."],
                ["我想避免浪漫化，用克制的方式拍出人和城市一起变化。", "I want to avoid romanticising and show, with restraint, people and city changing together.", "Em muốn tránh lãng mạn hóa, dùng cách kiềm chế để quay con người và thành phố cùng thay đổi."],
                ["主题是“变与不变”：辣椒、门面、平台都在变，人情没变。", "The theme is 'change and continuity': chili, shopfronts and platforms change; human warmth doesn't.", "Chủ đề là 'đổi và không đổi': ớt, mặt tiền, nền tảng đều đổi, tình người không đổi."],
              ],
            ],
            [
              ["阿杰建议用“老店最后一天”当主线，说这样最有张力。你同意吗？", "阿杰 suggests 'the old shop's last day' as the through-line; most dramatic, he says. Agree?", "阿杰 đề nghị lấy 'ngày cuối cùng của quán cũ' làm mạch chính, nói như vậy kịch tính nhất. Em đồng ý không?"],
              ["对，老店还开着，我们不能替它写结局。", "Right; the shop is still open, we can't write its ending for it.", "Đúng, quán cũ vẫn mở, mình không thể viết kết cục thay nó."],
              [
                ["不同意，老店最后续约了，用“最后一天”就是在制造假悲情。", "No; the shop renewed its lease in the end, so 'last day' would be fake tragedy.", "Không đồng ý, cuối cùng quán cũ đã gia hạn hợp đồng, dùng 'ngày cuối cùng' là tạo bi kịch giả."],
                ["张力可以来自真实的选择，比如舅甥两个人的分歧。", "Tension can come from real choices, like the uncle–nephew disagreement.", "Kịch tính có thể đến từ lựa chọn thật, như bất đồng giữa hai cậu cháu."],
                ["这个主线太悲观，不符合我们的田野发现。", "Too pessimistic, and not what our field work found.", "Mạch chính này quá bi quan, không khớp với phát hiện điền dã của mình."],
              ],
            ],
            [
              ["结构上，你想按时间、按人物，还是按城市空间来剪？", "Structurally, will you cut by time, by character, or by city space?", "Về cấu trúc, em muốn dựng theo thời gian, theo nhân vật hay theo không gian đô thị?"],
              ["一天的结构，很聪明，也很有烟火气。", "A one-day structure: clever and full of street life.", "Cấu trúc một ngày, rất thông minh, cũng rất có hơi thở cuộc sống."],
              [
                ["按一天的时间：凌晨备料、早餐摊、午市、夜市，把不同的人串起来。", "By one day: dawn prep, breakfast stall, lunch rush, night market, linking different people.", "Theo thời gian một ngày: rạng sáng chuẩn bị, sạp ăn sáng, giờ trưa, chợ đêm, xâu chuỗi những con người khác nhau."],
                ["按人物，每个人代表一种变化，最后在面馆汇合。", "By character, each standing for one change, converging at the noodle shop.", "Theo nhân vật, mỗi người đại diện một kiểu thay đổi, cuối cùng hội tụ ở quán mì."],
                ["按空间，从老街到新区再到海外，一层层打开。", "By space, from old streets to new districts to abroad, layer by layer.", "Theo không gian, từ phố cũ đến khu mới rồi ra nước ngoài, mở ra từng lớp."],
              ],
            ],
          ],
          [
            [
              ["哪些素材你最舍不得删？", "Which footage are you most reluctant to cut?", "Tư liệu nào em tiếc nhất khi cắt?"],
              ["舍不得，才说明有分量。", "Reluctance shows it has weight.", "Tiếc, mới chứng tỏ có sức nặng."],
              [
                ["王婆婆凌晨晒豆瓣那段，没有一句话，但特别动人。", "王婆婆 sunning bean paste at dawn: not a word, but deeply moving.", "Đoạn 王婆婆 phơi tương đậu lúc rạng sáng, không một câu thoại, nhưng đặc biệt cảm động."],
                ["刘姐收摊后一个人数钱的镜头。", "刘姐 counting money alone after closing.", "Cảnh 刘姐 dọn sạp xong một mình đếm tiền."],
              ],
            ],
            [
              ["配乐你打算用什么？", "What music do you plan?", "Nhạc nền em định dùng gì?"],
              ["好，让城市自己发声。", "Good; let the city speak.", "Tốt, để thành phố tự cất tiếng."],
              [
                ["尽量少用配乐，多用现场的声音：油锅、吆喝、麻将。", "As little music as possible; mostly live sound: sizzling oil, calls, mahjong.", "Hạn chế nhạc nền, dùng nhiều âm thanh hiện trường: chảo dầu, tiếng rao, mạt chược."],
                ["只在结尾用一段川剧的锣鼓，其他用环境声。", "Only Sichuan opera percussion at the end; ambience elsewhere.", "Chỉ dùng một đoạn trống chiêng Xuyên kịch ở cuối, còn lại là âm thanh môi trường."],
              ],
            ],
            [
              ["下周去乐山补拍，小王陪你去？", "Leshan pickups next week; 小王 going with you?", "Tuần sau đi Lạc Sơn quay bổ sung, 小王 đi cùng em?"],
              ["好，注意安全，钵钵鸡别吃太多。", "Good; stay safe, and not too much bobo chicken.", "Tốt, chú ý an toàn, đừng ăn gà bát bát nhiều quá."],
              [
                ["对，他老家在乐山，熟悉情况。", "Yes, his hometown's Leshan; he knows the area.", "Vâng, quê cậu ấy ở Lạc Sơn, thông thạo tình hình."],
                ["是的，我们已经联系好了钵钵鸡的摊主。", "Yes, we've arranged it with the bobo-chicken vendor.", "Vâng, bọn em đã liên hệ xong với chủ sạp gà bát bát."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["乐山的田野调查", "Field work in Leshan", "Điền dã ở Lạc Sơn"],
        bg: "sc_leshan",
        npc: WANG,
        hot: ["bobo", "beef", "plaque"],
        vocab: ["田野调查", "参与观察", "访谈对象", "信任", "局内人", "反思"],
        note: ["Report field observations as evidence, then draw a careful inference: 我观察到…这可能说明…", "Báo cáo quan sát thực địa như bằng chứng, rồi rút ra suy luận thận trọng: 我观察到…这可能说明…"],
        wrong: ["田野调查就是吃吃喝喝，拍几张照片就够了。", "Field work is eating and drinking and a few photos.", "Điền dã là ăn uống, chụp vài tấm ảnh là đủ."],
        sichuan: ["我们乐山人的钵钵鸡，一串一串自己拿，最后数签签算钱，靠的就是信任。你在这儿蹲了三天，看出啥子名堂没得？", "Our Leshan bobo chicken: you take skewers yourself and pay by counting sticks; it all runs on trust. Three days here, what have you figured out?", "Gà bát bát Lạc Sơn bọn tớ, tự lấy từng xiên, cuối cùng đếm que tính tiền, dựa hết vào lòng tin. Cậu ngồi đây ba ngày rồi, nhìn ra được gì chưa?"],
        t: [
          [
            [
              ["你在钵钵鸡摊上蹲了三天，帮着串签、收碗。摊主说你是“半个乐山人”了。你观察到了什么？", "Three days at the bobo-chicken stall, threading skewers and clearing bowls. The owner calls you 'half a Leshan local'. What did you observe?", "Cậu ngồi ở sạp gà bát bát ba ngày, giúp xiên que, dọn bát. Chủ sạp nói cậu thành 'nửa người Lạc Sơn' rồi. Cậu quan sát được gì?"],
              ["你这个发现，比我们本地人看得还清楚。", "You saw it more clearly than us locals.", "Phát hiện này của cậu còn rõ hơn cả người địa phương bọn tớ."],
              [
                ["我观察到顾客自己数签、自己报数，摊主几乎不核对。这可能说明小城的街头经济建立在信任上。", "Customers count and report their own sticks; the owner hardly checks. That may show small-town street economies rest on trust.", "Mình quan sát thấy khách tự đếm que, tự báo số, chủ sạp hầu như không kiểm. Điều này có thể cho thấy kinh tế đường phố ở thành phố nhỏ dựa trên lòng tin."],
                ["参与观察以后，我才发现熟客和游客的吃法完全不一样。", "Only after participant observation did I see regulars and tourists eat completely differently.", "Sau khi quan sát tham dự, mình mới phát hiện khách quen và khách du lịch ăn hoàn toàn khác nhau."],
                ["我发现摊主会给老人多加一勺汤，不收钱，这种细节问卷问不出来。", "The owner adds a free ladle of broth for elderly diners; a questionnaire would never catch that.", "Mình thấy chủ sạp múc thêm cho người già một muôi nước, không lấy tiền, chi tiết này bảng hỏi không hỏi ra được."],
              ],
            ],
            [
              ["我是乐山人，你是外国人。你觉得我们俩看到的乐山一样吗？", "I'm from Leshan; you're foreign. Do we see the same Leshan?", "Tớ là người Lạc Sơn, cậu là người nước ngoài. Cậu thấy Lạc Sơn hai đứa mình nhìn có giống nhau không?"],
              ["对，我们两个的角度放一起，才完整。", "Right; together our two angles make it whole.", "Đúng, đặt góc nhìn hai đứa cạnh nhau mới trọn vẹn."],
              [
                ["不一样。你是局内人，习以为常；我是局外人，什么都新鲜，但也容易误读。", "No. You're an insider, used to it; I'm an outsider, everything's new but easy to misread.", "Không giống. Cậu là người trong cuộc, quen rồi; mình là người ngoài, cái gì cũng mới, nhưng cũng dễ hiểu sai."],
                ["不一样，所以我需要你帮我检查有没有误读。", "No, so I need you to check my readings.", "Không giống, nên mình cần cậu giúp kiểm tra xem có hiểu sai không."],
                ["各有盲点，把两种视角放在一起最好。", "Each has blind spots; combining them is best.", "Mỗi người có điểm mù, kết hợp hai góc nhìn là tốt nhất."],
              ],
            ],
            [
              ["有个摊主一开始不愿意被拍，后来主动来找你。你是怎么赢得信任的？", "One vendor refused filming at first, then came to you. How did you earn that trust?", "Có một chủ sạp lúc đầu không chịu cho quay, sau lại chủ động tìm cậu. Cậu làm sao có được lòng tin?"],
              ["信任是时间换来的，你做到了。", "Trust is earned with time; you did it.", "Lòng tin đổi bằng thời gian, cậu làm được rồi."],
              [
                ["我没有急着拍，先帮忙干活，听她讲，让她决定拍什么、不拍什么。", "I didn't rush filming: I helped out, listened, and let her decide what to film.", "Mình không vội quay, trước giúp làm việc, nghe chị ấy kể, để chị ấy quyết định quay gì, không quay gì."],
                ["我每天去，什么都不拍，就陪她聊天。", "I went daily, filmed nothing, just chatted.", "Ngày nào mình cũng đến, không quay gì, chỉ ngồi trò chuyện."],
                ["我把拍好的给她看，她觉得被尊重了。", "I showed her the footage, and she felt respected.", "Mình cho chị ấy xem những gì đã quay, chị ấy thấy được tôn trọng."],
              ],
            ],
          ],
          [
            [
              ["跷脚牛肉要不要也拍进去？", "Should 跷脚牛肉 go in too?", "Có quay cả bò 'gác chân' không?"],
              ["好，那家店我熟。", "Good; I know that shop.", "Được, quán đó tớ quen."],
              [
                ["要，它的来历本身就是一段城市记忆。", "Yes; its origin story is itself a city memory.", "Có, lai lịch của nó tự thân đã là một đoạn ký ức đô thị."],
                ["拍，但只拍一个镜头，片长有限。", "Yes, but one shot; runtime is limited.", "Quay, nhưng chỉ một cảnh, thời lượng có hạn."],
              ],
            ],
            [
              ["田野笔记你每天都写吗？", "Do you write field notes every day?", "Ghi chép điền dã cậu có viết mỗi ngày không?"],
              ["真认真，难怪教授信任你。", "So diligent; no wonder the professor trusts you.", "Chăm chỉ thật, chẳng trách giáo sư tin cậu."],
              [
                ["每天晚上写，记事实，也记自己的感受和怀疑。", "Every night: facts, plus my feelings and doubts.", "Tối nào cũng viết, ghi sự thật, cũng ghi cảm nhận và nghi vấn của mình."],
                ["写，而且把观察和解释分开记。", "Yes, keeping observation and interpretation apart.", "Có viết, hơn nữa ghi riêng quan sát và diễn giải."],
              ],
            ],
            [
              ["明天回成都，最后再吃一碗甜皮鸭？", "Back to Chengdu tomorrow; one last 甜皮鸭?", "Mai về Thành Đô, ăn thêm một phần vịt da ngọt nữa không?"],
              ["走，我请。", "Come on, my treat.", "Đi, tớ mời."],
              [
                ["必须的，这次我要带一只回去给婆婆。", "Of course; I'll take one back for 王婆婆.", "Phải thế chứ, lần này mình mang một con về cho bà."],
                ["好，还要买张票根做纪念。", "Sure, and keep a ticket stub as a souvenir.", "Được, còn giữ cuống vé làm kỷ niệm."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["定剪：最后的取舍", "The final cut", "Bản dựng cuối: lựa chọn sau cùng"],
        bg: "sc_edit_suite",
        npc: PROF,
        hot: ["monitors", "consent", "headphones"],
        vocab: ["定剪", "论点", "素材", "伦理审查", "叙事线", "收尾"],
        prop: { type: "documentary_storyboard", prompt: ["Lock the cut: choose a thesis the footage can support, then keep only clips with consent.", "Chốt bản dựng: chọn luận điểm mà tư liệu chứng minh được, rồi chỉ giữ các cảnh có sự đồng ý."], goal: { set: "final" } },
        note: ["Summarise a complex decision in one sentence a non-expert could repeat.", "Tóm tắt một quyết định phức tạp trong một câu mà người ngoài ngành cũng nhắc lại được."],
        wrong: ["把房东催租的偷拍放在结尾，观众一定哭。", "Put the hidden-camera rent scene at the end; viewers will cry for sure.", "Đặt cảnh quay lén chủ nhà đòi tiền ở cuối, khán giả chắc chắn khóc."],
        t: [
          [
            [
              ["定剪前最后一次讨论：你选了哪个论点？留下了哪些片段？一句话说清楚。", "Last discussion before locking: which thesis, which clips? Say it in one sentence.", "Thảo luận lần cuối trước khi chốt bản dựng: em chọn luận điểm nào? Giữ lại đoạn nào? Nói rõ trong một câu."],
              ["清楚、克制、经得起追问。可以定剪了。", "Clear, restrained, able to withstand questions. We can lock.", "Rõ ràng, kiềm chế, chịu được truy vấn. Có thể chốt bản dựng rồi."],
              [
                ["{dish}：论点有素材支撑，每个片段都有当事人同意。", "{dish}: the thesis is backed by footage, and every clip has consent.", "{dish}: luận điểm có tư liệu chứng minh, mỗi đoạn đều có sự đồng ý của người trong cuộc."],
                ["{dish}，不靠煽情，靠真实的日常细节。", "{dish}, relying on real everyday details, not melodrama.", "{dish}, không dựa vào giật gân, mà dựa vào chi tiết thường ngày chân thực."],
                ["{dish}，所有片段都通过了伦理审查。", "{dish}, and every clip passed ethics review.", "{dish}, tất cả các đoạn đều qua thẩm định đạo đức."],
              ],
            ],
            [
              ["评审老师可能会问：为什么不用“传统即将消失”这个更有冲击力的论点？你准备怎么答？", "The examiners may ask why you didn't use the punchier thesis 'tradition is vanishing'. How will you answer?", "Thầy cô hội đồng có thể hỏi: sao không dùng luận điểm gây ấn tượng hơn là 'truyền thống sắp biến mất'? Em định trả lời thế nào?"],
              ["这个回答会让评审老师点头。", "That answer will have the examiners nodding.", "Câu trả lời này sẽ khiến hội đồng gật đầu."],
              [
                ["{dish}：因为我们的田野数据不支持“消失”，老店续约了，摊主们还在适应和创新。", "{dish}: our field data doesn't support 'vanishing'; the shop renewed, and vendors are adapting and innovating.", "{dish}: vì dữ liệu điền dã không ủng hộ 'biến mất', quán cũ đã gia hạn, các tiểu thương vẫn đang thích nghi và sáng tạo."],
                ["{dish}。有冲击力不等于真实，我们选择了有证据的说法。", "{dish}. Impact isn't truth; we chose the claim with evidence.", "{dish}. Gây ấn tượng không có nghĩa là chân thực, mình chọn cách nói có bằng chứng."],
                ["{dish}，那种说法会把当事人变成悲剧的道具。", "{dish}; that claim would turn participants into props for a tragedy.", "{dish}, cách nói kia sẽ biến người trong cuộc thành đạo cụ của bi kịch."],
              ],
            ],
            [
              ["片尾想放一句字幕，你建议写什么？", "We want one closing caption. What do you suggest?", "Cuối phim muốn đặt một dòng chữ, em đề nghị viết gì?"],
              ["就用这句，简单，有余味。", "That one: simple, with an aftertaste.", "Dùng câu này, đơn giản, có dư vị."],
              [
                ["{dish}。字幕写：“这碗面还在，明天早上六点开门。”", "{dish}. Caption: 'This bowl is still here. Opens 6 a.m. tomorrow.'", "{dish}. Dòng chữ: 'Bát mì này vẫn còn, sáng mai 6 giờ mở cửa.'"],
                ["{dish}。字幕写：“传统不是被保存下来的，是被吃下去的。”", "{dish}. Caption: 'Tradition isn't preserved; it's eaten.'", "{dish}. Dòng chữ: 'Truyền thống không phải được bảo tồn, mà là được ăn vào.'"],
                ["{dish}。字幕写：“感谢所有愿意被看见的人。”", "{dish}. Caption: 'Thanks to everyone willing to be seen.'", "{dish}. Dòng chữ: 'Cảm ơn tất cả những ai sẵn lòng được nhìn thấy.'"],
              ],
            ],
          ],
          [
            [
              ["片长五十二分钟，超了两分钟，删哪里？", "Runtime's 52 minutes, two over. Cut where?", "Phim dài năm mươi hai phút, thừa hai phút, cắt chỗ nào?"],
              ["好，就这么定。", "Good, decided.", "Được, quyết vậy."],
              [
                ["删掉夜市的两个空镜，节奏会更紧。", "Cut two empty night-market shots; the pace tightens.", "Cắt hai cảnh trống ở chợ đêm, nhịp sẽ chặt hơn."],
                ["压缩一下我自己的旁白，多留当事人的声音。", "Trim my narration; keep more of the participants' voices.", "Rút gọn lời bình của em, để lại nhiều tiếng nói người trong cuộc hơn."],
              ],
            ],
            [
              ["放映会邀请谁？", "Whom do we invite to the screening?", "Buổi chiếu mời những ai?"],
              ["对，他们是第一批观众。", "Right; they're the first audience.", "Đúng, họ là khán giả đầu tiên."],
              [
                ["先请片子里的每一个人，他们最有资格先看。", "Everyone in the film first; they have the first right to see it.", "Mời trước tất cả mọi người trong phim, họ có tư cách xem trước nhất."],
                ["当事人、同学，还有几位城市规划的老师。", "Participants, classmates and some urban-planning faculty.", "Người trong cuộc, bạn học, và vài thầy cô ngành quy hoạch đô thị."],
              ],
            ],
            [
              ["辛苦了。这部片子，你成长了很多。", "Well done. You've grown a lot through this film.", "Vất vả rồi. Qua bộ phim này, em trưởng thành nhiều."],
              ["这是你自己挣来的。", "You earned it yourself.", "Đó là do em tự giành lấy."],
              [
                ["谢谢林老师，是您一直提醒我先尊重人。", "Thank you; you always reminded me to respect people first.", "Cảm ơn cô Lâm, chính cô luôn nhắc em tôn trọng con người trước."],
                ["谢谢您，也谢谢所有愿意讲故事的人。", "Thank you, and everyone who shared their stories.", "Cảm ơn cô, cũng cảm ơn tất cả những người sẵn lòng kể chuyện."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["放映会上的提问", "Questions at the screening", "Câu hỏi ở buổi chiếu phim"],
        bg: "sc_archive",
        npc: JIE,
        hot: ["screen", "lectern", "photo"],
        vocab: ["放映", "提问", "回应", "质疑", "立场", "谦逊"],
        mood: "happy_delighted",
        note: ["Answer a hostile question by thanking, restating, then giving evidence: 谢谢这个问题…", "Trả lời câu hỏi gay gắt bằng cách cảm ơn, nhắc lại, rồi đưa bằng chứng: 谢谢这个问题…"],
        wrong: ["你不懂纪录片，这个问题没有意义。", "You don't understand documentaries; your question is meaningless.", "Anh không hiểu phim tài liệu, câu hỏi này vô nghĩa."],
        sichuan: ["我先来提个尖锐的问题哈：片子里我舅舅那么固执，我看起来像个只认钱的。你是不是故意把我剪成这样的嘛？", "I'll ask a sharp one first: Uncle seems so stubborn in the film, and I look like I only care about money. Did you deliberately edit me that way?", "Tôi hỏi một câu sắc trước nhé: trong phim cậu tôi cố chấp thế, còn tôi trông như chỉ biết tiền. Có phải bạn cố ý dựng tôi thành như vậy không?"],
        t: [
          [
            [
              ["放映结束，我先提个尖锐的问题：片子里我舅舅显得那么有情怀，我看起来就像个只想赚钱的人。你是不是故意这样剪的？", "Screening's over; a sharp question first: in the film my uncle seems so principled, and I look like I only want money. Did you cut it that way on purpose?", "Chiếu xong rồi, tôi hỏi một câu sắc trước: trong phim cậu tôi trông rất có lý tưởng, còn tôi trông như người chỉ muốn kiếm tiền. Có phải bạn cố ý dựng như vậy?"],
              ["好，这个回应我服气。", "All right, I accept that answer.", "Được, câu trả lời này tôi phục."],
              [
                ["谢谢这个问题。我没有这个意图，片子里你说“想让更多人吃到”那段完整保留了，不过我可以再听听你觉得哪里不公平。", "Thanks for asking. That wasn't my intent; your 'I want more people to taste it' is kept in full, but tell me where it feels unfair.", "Cảm ơn câu hỏi này. Tôi không có ý đó, đoạn anh nói 'muốn nhiều người được ăn hơn' được giữ nguyên, nhưng tôi muốn nghe thêm anh thấy chỗ nào không công bằng."],
                ["我理解你的感受。剪辑难免有取舍，我的立场是两个人都想让面馆活下去。", "I understand. Editing means choices; my position is that both of you want the shop to live.", "Tôi hiểu cảm giác của anh. Dựng phim khó tránh lựa chọn, lập trường của tôi là cả hai người đều muốn quán mì sống tiếp."],
                ["如果你看着不舒服，说明我在平衡上还可以做得更好。", "If it feels uncomfortable, I can still improve the balance.", "Nếu anh xem thấy không thoải mái, nghĩa là tôi còn có thể cân bằng tốt hơn."],
              ],
            ],
            [
              ["台下有观众质疑：一个外国学生拍四川，凭什么代表四川人说话？你怎么回应？", "Someone in the audience challenges: what right does a foreign student have to speak for Sichuan people? Your response?", "Có khán giả chất vấn: một sinh viên nước ngoài quay về Tứ Xuyên, dựa vào đâu mà đại diện người Tứ Xuyên lên tiếng? Bạn đáp thế nào?"],
              ["谦逊又有底气，大家都在鼓掌。", "Humble yet confident; everyone's applauding.", "Khiêm tốn mà vững vàng, mọi người đều vỗ tay."],
              [
                ["这个质疑很重要。我不代表任何人说话，片子里说话的都是当事人自己，我只是提供一个平台。", "An important challenge. I speak for no one: everyone talking in the film is a participant; I only provided a platform.", "Câu chất vấn này rất quan trọng. Tôi không đại diện ai lên tiếng, những người nói trong phim đều là người trong cuộc, tôi chỉ cung cấp một nền tảng."],
                ["我承认外人的视角有局限，所以每段都请当事人看过、同意过。", "I admit an outsider's view is limited, so every participant saw and approved their part.", "Tôi thừa nhận góc nhìn người ngoài có hạn chế, nên mỗi đoạn đều mời người trong cuộc xem và đồng ý."],
                ["谢谢提醒，这也是我在论文里反复反思的问题。", "Thanks for the reminder; I reflect on it throughout my thesis.", "Cảm ơn lời nhắc, đó cũng là vấn đề tôi phản tư nhiều lần trong luận văn."],
              ],
            ],
            [
              ["最后一个问题：做完这部片子，你对“正宗”有什么新的理解？", "Last question: after this film, what's your new understanding of 'authentic'?", "Câu hỏi cuối: làm xong bộ phim này, bạn có hiểu biết mới gì về 'chính gốc'?"],
              ["说得好，这句我要发到小红书上。", "Well said; I'm posting that on 小红书.", "Nói hay, câu này tôi phải đăng lên 小红书."],
              [
                ["正宗不是某一个时间点的标准，而是做饭的人和吃饭的人之间不断延续的关系。", "Authenticity isn't a standard frozen at one moment but a continuing relationship between those who cook and those who eat.", "Chính gốc không phải tiêu chuẩn ở một thời điểm nào đó, mà là mối quan hệ liên tục giữa người nấu và người ăn."],
                ["我以前觉得正宗是不变，现在觉得是在变化中被大家认出来的味道。", "I used to think it meant unchanging; now it's a taste people still recognise as it changes.", "Trước đây tôi nghĩ chính gốc là không đổi, giờ thấy đó là vị mà mọi người vẫn nhận ra trong thay đổi."],
                ["正宗不在菜谱里，在老周每天早上开门的那一刻。", "It's not in the recipe; it's the moment 老周 opens his door each morning.", "Chính gốc không nằm trong công thức, mà ở khoảnh khắc 老周 mở cửa mỗi sáng."],
              ],
            ],
          ],
          [
            [
              ["舅舅想上台说两句，你同意不？", "Uncle wants to say a few words on stage. Okay?", "Cậu tôi muốn lên nói vài câu, bạn đồng ý không?"],
              ["他紧张得手都在抖，哈哈。", "His hands are shaking with nerves, ha.", "Ông run đến tay cũng rung, haha."],
              [
                ["当然，片子是他的故事，他最有资格说。", "Of course; it's his story, he has every right.", "Tất nhiên, phim là câu chuyện của ông, ông có tư cách nói nhất."],
                ["太好了，请大家欢迎周叔！", "Wonderful; everyone, welcome Uncle Zhou!", "Tốt quá, mời mọi người chào đón chú Chu!"],
              ],
            ],
            [
              ["片子以后想不想参加电影节？", "Want to enter festivals later?", "Sau này phim có muốn tham gia liên hoan phim không?"],
              ["有你这句话，大家都放心。", "With that, everyone can relax.", "Có câu này của bạn, mọi người đều yên tâm."],
              [
                ["想，但要先问每一位当事人同不同意公开放映。", "Yes, but first ask every participant about public screening.", "Muốn, nhưng phải hỏi trước từng người trong cuộc có đồng ý chiếu công khai không."],
                ["可以考虑，不过先把档案版交给学校。", "Maybe, but the archive version goes to the university first.", "Có thể cân nhắc, nhưng trước tiên nộp bản lưu trữ cho trường."],
              ],
            ],
            [
              ["走吧，舅舅说今晚面馆请大家吃面。", "Come on; Uncle says noodles on the house tonight.", "Đi thôi, cậu nói tối nay quán mì mời mọi người ăn."],
              ["那还等啥子，走！", "What are we waiting for? Let's go!", "Còn chờ gì nữa, đi!"],
              [
                ["好，我收拾一下设备就来。", "Sure, I'll pack the gear and come.", "Được, tôi thu dọn thiết bị rồi đến."],
                ["走！今天一定要多吃一碗。", "Let's go! An extra bowl today for sure.", "Đi! Hôm nay nhất định ăn thêm một bát."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["还是老样子", "The usual", "Vẫn như mọi khi"],
        bg: "sc_noodle_shop",
        npc: ZHOU,
        hot: ["dandan", "pepper", "lantern"],
        vocab: ["老样子", "熟客", "花椒", "告别", "回味", "缘分"],
        mood: "happy_delighted",
        note: ["Between regulars, less is more: echo the owner's words and add one personal touch.", "Giữa khách quen, càng ít càng hay: lặp lại lời ông chủ và thêm một nét riêng."],
        wrong: ["请给我看一下菜单，我想了解一下你们有什么。", "Please show me the menu; I'd like to know what you have.", "Cho tôi xem thực đơn, tôi muốn tìm hiểu quán có gì."],
        sichuan: ["哟，大导演回来了！还是老样子？", "Oh, the big director's back! The usual?", "Ồ, đại đạo diễn về rồi! Vẫn như mọi khi chứ?"],
        t: [
          [
            [
              ["还是老样子？", "The usual?", "Vẫn như mọi khi chứ?"],
              ["要得！多放点花椒，晓得你现在比我还吃得麻。", "You got it! Extra Sichuan pepper; I know you handle the numbing better than me now.", "Được! Cho thêm hoa tiêu, biết cháu giờ ăn tê còn giỏi hơn chú."],
              [
                ["对，还是老样子。今天多放一点花椒！", "Yes, the usual. A bit more Sichuan pepper today!", "Vâng, vẫn như mọi khi. Hôm nay cho thêm chút hoa tiêu!"],
                ["老样子，周叔。花椒多来点！", "The usual, Uncle Zhou. More pepper!", "Như mọi khi, chú Chu. Thêm hoa tiêu nhé!"],
                ["对，一碗担担面，跟第一次来的时候一样。", "Yes, a bowl of 担担面, same as my first visit.", "Vâng, một bát mì gánh, giống như lần đầu cháu đến."],
              ],
            ],
            [
              ["老规矩？", "Same as always?", "Như lệ cũ chứ?"],
              ["好嘞！花椒管够。", "Coming up! All the pepper you want.", "Có ngay! Hoa tiêu bao đủ."],
              [
                ["老规矩，再多加点花椒，要麻得过瘾。", "Same as always, extra pepper; make it properly numbing.", "Như lệ cũ, thêm hoa tiêu nữa, tê cho đã."],
                ["对，跟以前一样，就是花椒要多一些。", "Yes, like before, just more pepper.", "Vâng, như trước đây, chỉ là hoa tiêu nhiều hơn."],
                ["老规矩！今天我请所有人。", "Same as always! Today it's on me for everyone.", "Như lệ cũ! Hôm nay cháu mời tất cả mọi người."],
              ],
            ],
            [
              ["还是跟以前一样？", "Same as before?", "Vẫn như trước chứ?"],
              ["晓得了，第一次来你还怕辣，现在嘛…", "Got it. First time you were scared of the heat, and now…", "Biết rồi, lần đầu đến cháu còn sợ cay, giờ thì…"],
              [
                ["一样，不过今天花椒多放一点，我现在离不开那个麻了。", "The same, but more pepper today; I can't live without that tingle now.", "Như vậy, nhưng hôm nay cho thêm chút hoa tiêu, cháu giờ không rời được vị tê ấy."],
                ["跟以前一样！微辣变中辣就行。", "Same as before! Just go from mild to medium.", "Như trước! Cay nhẹ đổi thành cay vừa là được."],
                ["对，还是那碗面，还是这个位子。", "Yes, the same bowl, the same seat.", "Vâng, vẫn bát mì ấy, vẫn chỗ ngồi này."],
              ],
            ],
          ],
          [
            [
              ["听说你要回国了？还回来不？", "I hear you're going back home. Coming back?", "Nghe nói cháu sắp về nước? Còn quay lại không?"],
              ["说好了哈，门一直给你开到。", "It's a promise; the door stays open for you.", "Hứa rồi nhé, cửa luôn mở cho cháu."],
              [
                ["一定回来，这碗面是我在成都的家。", "Definitely; this bowl is my home in Chengdu.", "Nhất định quay lại, bát mì này là nhà của cháu ở Thành Đô."],
                ["会的，下次带我爸妈来尝尝。", "I will; next time I'll bring my parents to try it.", "Sẽ về ạ, lần sau dẫn bố mẹ cháu đến nếm."],
              ],
            ],
            [
              ["那个片子，我看了三遍。拍得好，没把我拍丑。", "I watched that film three times. Well made; I don't look ugly.", "Bộ phim đó chú xem ba lần. Quay đẹp, không làm chú xấu."],
              ["哈哈，那是缘分。", "Ha, that's fate.", "Haha, đó là duyên phận."],
              [
                ["是您本来就好看，我只是如实拍下来。", "You simply look good; I filmed it as it is.", "Là chú vốn dĩ đẹp sẵn, cháu chỉ quay đúng như thật."],
                ["谢谢周叔愿意把故事讲给我听。", "Thank you, Uncle Zhou, for telling me your story.", "Cảm ơn chú Chu đã sẵn lòng kể chuyện cho cháu nghe."],
              ],
            ],
            [
              ["面来了，趁热吃。", "Here's your noodles; eat while hot.", "Mì đây, ăn lúc còn nóng."],
              ["慢慢吃，吃完再来一碗。", "Take your time; have another after.", "Ăn từ từ, ăn xong làm bát nữa."],
              [
                ["好香！还是第一次吃的那个味道。", "So fragrant! Same taste as the very first time.", "Thơm quá! Vẫn là vị của lần đầu tiên."],
                ["谢谢周叔，这一碗我会记一辈子。", "Thank you, Uncle Zhou; I'll remember this bowl all my life.", "Cảm ơn chú Chu, bát mì này cháu sẽ nhớ cả đời."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
