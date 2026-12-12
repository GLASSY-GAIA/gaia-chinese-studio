import type { ArcScenes } from "../author";
import { LIU, POPO, PROF, WANG } from "../world";

/**
 * HSK 7 · 川菜的历史与城市记忆. With 林教授 in the university food archive: when the chili arrived,
 * what old texts say about Sichuan taste, and how waves of migrants built the cuisine; then 刘姐's
 * ten years as a Shaanxi vendor in Chengdu, and what old streets and new districts do to the way a
 * city eats. Opening lines have a 🎧 Sichuan-flavoured version.
 */
export const SC_HSK7: ArcScenes[] = [
  {
    id: "arc1",
    title: ["追溯川菜的历史", "Tracing the history of Sichuan cuisine", "Truy tìm lịch sử món Tứ Xuyên"],
    summary: ["Old texts, trade routes and migrant cooks: 林教授 shows that 'Sichuan = chili' is a recent story, and 王婆婆 opens her handwritten recipes.", "Văn bản cổ, đường buôn và đầu bếp di dân: 林教授 cho thấy 'Tứ Xuyên = ớt' là chuyện gần đây, còn 王婆婆 mở sổ công thức viết tay."],
    events: [
      {
        id: "e1",
        title: ["辣椒是什么时候来到四川的", "When did the chili reach Sichuan?", "Ớt đến Tứ Xuyên từ khi nào?"],
        bg: "sc_archive",
        npc: PROF,
        hot: ["recipe", "photo", "shelves"],
        vocab: ["辣椒", "传入", "美洲", "花椒", "调味", "文献"],
        note: ["Hedge a historical claim with 据说 / 好像 and ask for the source: that is how scholars talk.", "Rào đón khi nói về lịch sử bằng 据说 / 好像 và hỏi nguồn: giới học thuật nói như vậy."],
        wrong: ["四川人从古到今一直吃辣椒，这个不用研究。", "Sichuan people have always eaten chili; nothing to research.", "Người Tứ Xuyên ăn ớt từ xưa đến nay, không cần nghiên cứu."],
        sichuan: ["你晓得不，辣椒来四川才几百年，莫得好久哦。之前四川人吃啥子来调味嘛？", "Did you know chili has only been in Sichuan a few hundred years, not long at all? What did people season with before?", "Biết không, ớt đến Tứ Xuyên mới vài trăm năm, chẳng lâu lắm đâu. Trước đó người Tứ Xuyên nêm bằng gì?"],
        t: [
          [
            [
              ["很多人以为川菜一直这么辣，其实辣椒原产美洲，明朝后期才传入中国，到四川就更晚了。那之前四川人用什么调味呢？", "Many think Sichuan food was always this hot, but chili comes from the Americas and reached China only in the late Ming, Sichuan even later. What did people season with before?", "Nhiều người tưởng món Tứ Xuyên luôn cay thế này, thật ra ớt gốc châu Mỹ, cuối nhà Minh mới vào Trung Quốc, đến Tứ Xuyên còn muộn hơn. Trước đó người ta nêm bằng gì?"],
              ["对，花椒是本地的老朋友，辣椒才是新来的客人。", "Right: Sichuan pepper is the old local friend; chili is the newcomer.", "Đúng, hoa tiêu là bạn cũ bản địa, ớt mới là khách mới đến."],
              [
                ["据说以前主要靠花椒、姜和茱萸，对吧？有没有文献可以看？", "I hear it was mostly Sichuan pepper, ginger and evodia, right? Are there texts to read?", "Nghe nói trước đây chủ yếu dùng hoa tiêu, gừng và thù du, đúng không? Có tài liệu nào xem được không?"],
                ["我猜是花椒吧，毕竟它是四川本地的。", "I'd guess Sichuan pepper, since it's native.", "Tôi đoán là hoa tiêu, dù sao nó cũng là cây bản địa."],
                ["没想到辣椒这么晚才来，那以前的“辣”是哪儿来的？", "I didn't expect chili to come so late; where did the 'heat' come from before?", "Không ngờ ớt đến muộn vậy, thế cái 'cay' ngày trước từ đâu ra?"],
              ],
            ],
            [
              ["辣椒到四川，最多也就三百来年。你猜在辣椒之前，川菜的“辣”靠什么？", "Chili has been in Sichuan three hundred years at most. Before it, what gave Sichuan food its 'heat'?", "Ớt đến Tứ Xuyên nhiều lắm ba trăm năm. Cậu đoán trước ớt, món Tứ Xuyên 'cay' nhờ gì?"],
              ["没错，姜、花椒、茱萸，古人叫它们“三香”。", "Exactly: ginger, Sichuan pepper and evodia, which the ancients called the 'three aromatics'.", "Chính xác, gừng, hoa tiêu, thù du, người xưa gọi là 'tam hương'."],
              [
                ["可能是花椒的麻，再加上姜的辣吧？", "Maybe the numbing of Sichuan pepper, plus ginger's heat?", "Có lẽ là vị tê của hoa tiêu, cộng thêm vị cay của gừng?"],
                ["好像听说过一种叫茱萸的植物，是它吗？", "I think I've heard of a plant called evodia; is that it?", "Hình như từng nghe một loại cây tên thù du, có phải nó không?"],
                ["这个我真不知道，您能讲讲吗？", "I really don't know; could you tell me?", "Cái này em thật không biết, cô kể được không ạ?"],
              ],
            ],
            [
              ["说川菜“自古就辣”，其实是个误会。辣椒是外来的，清朝以后才慢慢普及。你听了有什么感想？", "Saying Sichuan food has 'always been hot' is a misunderstanding: chili is foreign and only spread after the Qing began. What do you make of that?", "Nói món Tứ Xuyên 'cay từ xưa' thật ra là hiểu lầm: ớt là cây ngoại lai, sau khi nhà Thanh bắt đầu mới phổ biến dần. Em nghe xong thấy thế nào?"],
              ["这就是研究饮食史的乐趣：常识不一定可靠。", "That's the fun of food history: common sense isn't always reliable.", "Đó là cái thú của nghiên cứu lịch sử ẩm thực: lẽ thường chưa chắc đáng tin."],
              [
                ["有点颠覆我的印象，原来一种调味可以这么快改变一个地方的饮食。", "It overturns my impression: one seasoning changed a region's food so quickly.", "Hơi đảo lộn ấn tượng của em, hóa ra một gia vị có thể nhanh chóng thay đổi ẩm thực một vùng."],
                ["很意外，那我们国家的辣椒是不是也是后来传入的？", "Surprising. Did chili reach my country later too?", "Bất ngờ thật, vậy ớt ở nước em có phải cũng du nhập sau không?"],
                ["这说明“传统”也是在变化中形成的。", "It shows 'tradition' is itself formed through change.", "Điều đó cho thấy 'truyền thống' cũng hình thành trong biến đổi."],
              ],
            ],
          ],
          [
            [
              ["你看这本清代的手抄本，上面写的是“海椒”。为什么叫“海”椒？", "Look at this Qing manuscript: it says 'sea pepper'. Why 'sea'?", "Xem bản chép tay đời Thanh này, ghi là 'hải tiêu'. Sao lại gọi 'hải'?"],
              ["对，从海外来的，四川人到今天还这么叫。", "Yes, it came from overseas, and Sichuan people still call it that.", "Đúng, từ hải ngoại đến, người Tứ Xuyên đến giờ vẫn gọi vậy."],
              [
                ["是不是因为它是从海外传进来的？", "Because it came from overseas?", "Có phải vì nó du nhập từ hải ngoại?"],
                ["“海”大概指外国吧，像“海外”的海。", "'Sea' probably means foreign, as in 'overseas'.", "'Hải' chắc là chỉ nước ngoài, như chữ hải trong 'hải ngoại'."],
              ],
            ],
            [
              ["我们的研究需要找更多手写的老菜谱，你愿意帮忙吗？", "We need more old handwritten recipes; will you help?", "Nghiên cứu cần tìm thêm công thức viết tay cũ, em giúp được không?"],
              ["太好了，民间的资料往往最珍贵。", "Wonderful; folk sources are often the most precious.", "Tốt quá, tư liệu dân gian thường quý nhất."],
              [
                ["愿意，王婆婆家好像就有一本，我去问问她。", "Gladly; I think 王婆婆 has one, I'll ask her.", "Sẵn lòng, hình như nhà 王婆婆 có một quyển, em đi hỏi bà."],
                ["当然，不过我得先学会看繁体字。", "Of course, though I'll need to learn traditional characters first.", "Tất nhiên, nhưng em phải học đọc chữ phồn thể trước."],
              ],
            ],
            [
              ["下周我们看文献，你先把今天的要点总结一下？", "Next week we read texts; can you sum up today first?", "Tuần sau đọc văn bản, em tóm tắt ý chính hôm nay trước nhé?"],
              ["总结得很清楚，下次见。", "A clear summary. See you next time.", "Tóm tắt rất rõ, hẹn lần sau."],
              [
                ["辣椒来得晚，之前靠花椒和姜，川菜一直在变。", "Chili came late; before it, pepper and ginger; the cuisine keeps changing.", "Ớt đến muộn, trước đó nhờ hoa tiêu và gừng, món Tứ Xuyên luôn thay đổi."],
                ["今天学到：传统不是一成不变的。", "Today's lesson: tradition isn't fixed.", "Hôm nay học được: truyền thống không bất biến."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["从古代文献看川菜", "Sichuan food in ancient texts", "Món Tứ Xuyên qua văn bản cổ"],
        bg: "sc_archive",
        npc: PROF,
        hot: ["shelves", "screen", "lectern"],
        vocab: ["文献", "记载", "滋味", "口味", "古人", "考证"],
        note: ["Paraphrase a classical line in modern Chinese before you comment on it: it shows you understood.", "Diễn giải câu cổ văn sang tiếng Trung hiện đại trước khi bình luận: cho thấy bạn đã hiểu."],
        wrong: ["古书太难了，我只看网上的短视频。", "Old books are too hard; I only watch short videos online.", "Sách cổ khó quá, tôi chỉ xem video ngắn trên mạng."],
        t: [
          [
            [
              ["东晋的《华阳国志》说蜀人“尚滋味，好辛香”。你能用现代汉语说说这是什么意思吗？", "The Eastern Jin 'Chronicles of Huayang' says the people of Shu 'value flavour and love pungent aromas'. Can you put that in modern Chinese?", "Sách 'Hoa Dương quốc chí' thời Đông Tấn nói người Thục 'chuộng vị, thích cay thơm'. Em diễn giải sang tiếng Trung hiện đại được không?"],
              ["很准确。可见早在辣椒之前，四川人就重口味了。", "Accurate. So even before chili, Sichuan people liked bold flavours.", "Rất chính xác. Thấy rằng từ trước khi có ớt, người Tứ Xuyên đã thích vị đậm."],
              [
                ["意思是四川人很讲究味道，喜欢辛辣、香的东西。", "It means Sichuan people care about flavour and like pungent, fragrant food.", "Nghĩa là người Tứ Xuyên rất chú trọng hương vị, thích đồ cay và thơm."],
                ["大概是说古人就爱吃味道重、香气浓的菜。", "Roughly: people back then already loved strong, aromatic dishes.", "Đại khái là người xưa đã thích món vị đậm, thơm nồng."],
                ["“好辛香”就是喜欢辛辣和香味，对吗？", "'好辛香' means they like pungent heat and aroma, right?", "'好辛香' nghĩa là thích cay và mùi thơm, đúng không ạ?"],
              ],
            ],
            [
              ["古书里有一句“尚滋味，好辛香”，形容的是古代四川人。你怎么理解？", "An old book describes the ancient Sichuanese as '尚滋味，好辛香'. How do you read it?", "Sách cổ có câu '尚滋味，好辛香' tả người Tứ Xuyên xưa. Em hiểu thế nào?"],
              ["对，“尚”是重视，“好”是喜欢，你抓住了。", "Yes: 尚 is 'value', 好 is 'love'. You've got it.", "Đúng, '尚' là coi trọng, '好' là thích, em nắm được rồi."],
              [
                ["他们重视味道，也特别喜欢辛香的调料。", "They valued taste and loved pungent spices.", "Họ coi trọng hương vị, cũng đặc biệt thích gia vị cay thơm."],
                ["我理解是“口味重，爱香辣”。", "I read it as 'bold palate, loves hot and fragrant'.", "Em hiểu là 'khẩu vị đậm, thích cay thơm'."],
                ["应该是说四川人自古以来就很会吃。", "It must mean Sichuan people have always been great eaters.", "Chắc là nói người Tứ Xuyên từ xưa đã rất sành ăn."],
              ],
            ],
            [
              ["这条记载常被引用：蜀人“尚滋味，好辛香”。不过引用前要考证。你觉得要考证什么？", "This record is often quoted: '尚滋味，好辛香'. But it should be checked first. What would you check?", "Ghi chép này hay được trích: '尚滋味，好辛香'. Nhưng trước khi trích cần khảo chứng. Em thấy cần khảo chứng gì?"],
              ["好问题意识。原文、版本、语境，一个都不能少。", "Good instinct: original text, edition, context, none can be skipped.", "Ý thức đặt vấn đề tốt. Nguyên văn, phiên bản, ngữ cảnh, không thiếu cái nào."],
              [
                ["先看原文的上下文，再看“辛香”当时指的是哪些调料。", "First the context of the original, then which spices '辛香' meant at the time.", "Trước xem ngữ cảnh nguyên văn, rồi xem '辛香' thời đó chỉ gia vị nào."],
                ["要确认这句话是不是原书里的，有没有被改过。", "Confirm it's really in the original and hasn't been altered.", "Phải xác nhận câu này có trong sách gốc không, có bị sửa không."],
                ["我会查一下不同的版本，看说法是否一致。", "I'd check different editions to see if they agree.", "Em sẽ tra các phiên bản khác nhau xem có thống nhất không."],
              ],
            ],
          ],
          [
            [
              ["很多网上文章把这句话说成“四川人自古爱吃辣椒”。错在哪儿？", "Many online articles turn this into 'Sichuan people have always loved chili'. What's wrong?", "Nhiều bài trên mạng biến câu này thành 'người Tứ Xuyên từ xưa thích ăn ớt'. Sai ở đâu?"],
              ["就是这样，时代错位是最常见的错误。", "Exactly; anachronism is the most common mistake.", "Đúng vậy, lệch thời đại là lỗi phổ biến nhất."],
              [
                ["那时候还没有辣椒，“辛香”不等于辣椒。", "There was no chili then; '辛香' isn't chili.", "Hồi đó chưa có ớt, '辛香' không phải là ớt."],
                ["他们把后来的东西放进了古代的话里。", "They read a later thing into an ancient line.", "Họ đem thứ đến sau gán vào lời người xưa."],
              ],
            ],
            [
              ["你能想到你们国家有类似的古代饮食记载吗？", "Can you think of similar old food records in your country?", "Em nghĩ ra ghi chép ẩm thực cổ tương tự ở nước em không?"],
              ["比较研究很有价值，你可以写成小论文。", "Comparative work is valuable; you could write a short paper.", "So sánh rất có giá trị, em có thể viết thành tiểu luận."],
              [
                ["一时想不起来，不过我知道一些古书写过酱料的做法。", "Nothing comes to mind right now, but I know some old books describe how sauces were made.", "Nhất thời chưa nhớ ra, nhưng em biết vài sách cổ có ghi cách làm nước chấm."],
                ["我回去问问我老家的老师，应该有。", "I'll ask my teacher back home; there must be some.", "Em về hỏi thầy ở quê, chắc là có."],
              ],
            ],
            [
              ["今天的文献课，你最大的收获是什么？", "What did you gain most from today's text session?", "Buổi đọc văn bản hôm nay, em thu hoạch lớn nhất là gì?"],
              ["这正是做研究的第一步。", "That's the first step of research.", "Đó chính là bước đầu của nghiên cứu."],
              [
                ["学会了不随便相信网上的说法，要回到原文。", "Not to trust online claims blindly, but go back to the source.", "Học được là không tin bừa trên mạng, phải quay về nguyên văn."],
                ["知道了古人的口味跟现在不完全一样。", "That ancient tastes weren't quite like today's.", "Biết khẩu vị người xưa không hoàn toàn giống bây giờ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["移民与口味的形成", "Migration and the making of a palate", "Di dân và sự hình thành khẩu vị"],
        bg: "sc_archive",
        npc: PROF,
        hot: ["photo", "screen", "recorder"],
        vocab: ["移民", "湖广填四川", "融合", "人口", "家乡菜", "包容"],
        note: ["Give a cause, then a consequence, then your own example: a three-step argument.", "Nêu nguyên nhân, rồi hệ quả, rồi ví dụ của bạn: lập luận ba bước."],
        wrong: ["移民跟吃的没关系，菜都是厨师发明的。", "Migration has nothing to do with food; chefs invent dishes.", "Di dân chẳng liên quan đồ ăn, món ăn đều do đầu bếp phát minh."],
        sichuan: ["清朝那阵子，湖广的人大批大批搬到四川来，这个叫“湖广填四川”。你想嘛，人来了，菜是不是也跟到来了？", "In the Qing, huge numbers moved from Huguang to Sichuan: 'Huguang fills Sichuan'. Think about it: when people came, didn't their food come too?", "Thời Thanh, người Hồ Quảng ồ ạt chuyển đến Tứ Xuyên, gọi là 'Hồ Quảng lấp Tứ Xuyên'. Thử nghĩ xem, người đến thì món ăn có theo đến không?"],
        t: [
          [
            [
              ["清初战乱后四川人口锐减，朝廷鼓励湖南、湖北、广东等地的人迁来，这就是“湖广填四川”。你觉得移民对川菜有什么影响？", "After early-Qing wars Sichuan's population collapsed, and the court encouraged people from Hunan, Hubei, Guangdong and elsewhere to move in: 'Huguang fills Sichuan'. How did migration shape Sichuan food?", "Sau chiến loạn đầu Thanh, dân số Tứ Xuyên giảm mạnh, triều đình khuyến khích người Hồ Nam, Hồ Bắc, Quảng Đông… di cư đến, gọi là 'Hồ Quảng lấp Tứ Xuyên'. Em thấy di dân ảnh hưởng gì đến món Tứ Xuyên?"],
              ["说得好。川菜的“百菜百味”，本身就是融合的结果。", "Well put. Sichuan's 'a hundred dishes, a hundred flavours' is itself the product of fusion.", "Nói hay. 'Trăm món trăm vị' của món Tứ Xuyên chính là kết quả của dung hợp."],
              [
                ["大家带来了家乡菜，互相学习，所以川菜变得特别包容、味型特别多。", "Everyone brought home dishes and learned from each other, so Sichuan food became open, with many flavour profiles.", "Mọi người mang món quê đến, học hỏi lẫn nhau, nên món Tứ Xuyên rất bao dung, nhiều kiểu vị."],
                ["移民带来不同的做法，慢慢融合成了新的风格。", "Migrants brought different methods that slowly fused into a new style.", "Di dân mang cách nấu khác nhau, dần dung hợp thành phong cách mới."],
                ["人口变了，口味也一定跟着变了吧。", "When the population changed, tastes must have changed with it.", "Dân số thay đổi thì khẩu vị chắc cũng đổi theo."],
              ],
            ],
            [
              ["四川话里有很多湖南、湖北的词，饭桌上也一样。你能推测一下移民带来了什么吗？", "Sichuanese has many Hunan and Hubei words, and so does its table. Can you guess what migrants brought?", "Tiếng Tứ Xuyên có nhiều từ Hồ Nam, Hồ Bắc, mâm cơm cũng vậy. Em đoán di dân mang đến gì?"],
              ["推测有道理，学界也是这么认为的。", "A sound guess; scholars think so too.", "Suy đoán có lý, giới học thuật cũng nghĩ vậy."],
              [
                ["可能带来了腌制、做腊肉的方法，还有爱吃辣的习惯。", "Maybe pickling and cured-meat methods, and a taste for heat.", "Có thể là cách muối dưa, làm thịt xông khói, và thói quen ăn cay."],
                ["大概带来了不同的烹饪技术和家乡的调料。", "Probably different techniques and home seasonings.", "Chắc là kỹ thuật nấu khác nhau và gia vị quê nhà."],
                ["我猜移民之间互相影响，形成了新的家常菜。", "I'd guess migrants influenced each other into new home cooking.", "Em đoán di dân ảnh hưởng lẫn nhau, hình thành món nhà mới."],
              ],
            ],
            [
              ["这张老照片是移民会馆的宴席。不同籍贯的人坐在一起吃饭，你觉得会发生什么？", "This old photo shows a banquet at a migrant guild hall. People from different provinces eating together: what would happen?", "Ảnh cũ này là tiệc ở hội quán di dân. Người khác quê ngồi ăn chung, em nghĩ sẽ xảy ra gì?"],
              ["对，饭桌是最早的文化交流现场。", "Yes, the table was the first place of cultural exchange.", "Đúng, mâm cơm là nơi giao lưu văn hóa sớm nhất."],
              [
                ["会互相尝对方的家乡菜，慢慢地口味就融合了。", "They'd taste each other's dishes, and tastes would slowly blend.", "Sẽ nếm món quê của nhau, dần dần khẩu vị dung hợp."],
                ["可能一开始会吵口味，后来互相接受。", "Maybe they'd argue over taste at first, then accept each other.", "Có thể lúc đầu cãi nhau về khẩu vị, sau thì chấp nhận nhau."],
                ["这种宴席应该推动了很多新菜的出现。", "Such banquets must have produced many new dishes.", "Những bữa tiệc như vậy chắc thúc đẩy nhiều món mới ra đời."],
              ],
            ],
          ],
          [
            [
              ["今天的成都也有很多新移民，包括你。你也算在“填四川”吗？", "Chengdu has many new migrants today, you included. Are you 'filling Sichuan' too?", "Thành Đô hôm nay cũng có nhiều người mới đến, kể cả em. Em cũng tính là 'lấp Tứ Xuyên' chứ?"],
              ["哈哈，说不定以后会有你家乡风味的川菜。", "Ha, maybe there'll be Sichuan dishes with a taste of your home one day.", "Haha, biết đâu sau này có món Tứ Xuyên mang vị quê em."],
              [
                ["算吧，我带来了家乡的调料，也学会了吃花椒。", "I suppose: I brought seasonings from home and learned to eat Sichuan pepper.", "Cũng tính chứ, em mang gia vị quê nhà đến, cũng học ăn hoa tiêu."],
                ["我只是很小的一部分，但我也在改变自己的口味。", "I'm a tiny part, but my palate is changing too.", "Em chỉ là phần rất nhỏ, nhưng khẩu vị em cũng đang thay đổi."],
              ],
            ],
            [
              ["我想录一段你的饮食经历，作为口述资料，可以吗？", "May I record your food story as oral-history material?", "Cô muốn ghi âm trải nghiệm ẩm thực của em làm tư liệu truyền miệng, được không?"],
              ["谢谢，我会先给你看同意书。", "Thanks; I'll show you the consent form first.", "Cảm ơn, cô sẽ cho em xem giấy đồng ý trước."],
              [
                ["可以，不过我想先了解一下资料会怎么使用。", "Yes, but I'd like to know how it'll be used first.", "Được, nhưng em muốn biết trước tư liệu sẽ dùng thế nào."],
                ["没问题，能为研究出一点力我很高兴。", "Sure, I'm glad to help the research.", "Không vấn đề, góp chút sức cho nghiên cứu em rất vui."],
              ],
            ],
            [
              ["下次我们去王婆婆家看老菜谱，你约一下？", "Next time we'll see 王婆婆's old recipes. Will you arrange it?", "Lần sau đi xem sổ công thức cũ nhà 王婆婆, em hẹn nhé?"],
              ["好，替我问婆婆好。", "Good; give her my regards.", "Được, cho cô gửi lời hỏi thăm bà."],
              [
                ["好的，我今晚就给婆婆打电话。", "Sure, I'll call her tonight.", "Vâng, tối nay em gọi điện cho bà."],
                ["行，我问问她周末方不方便。", "Okay, I'll ask if the weekend suits her.", "Được, em hỏi xem cuối tuần bà có tiện không."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["婆婆的老菜谱", "Granny's old recipe book", "Sổ công thức cũ của bà"],
        bg: "sc_kitchen",
        npc: POPO,
        hot: ["doubanjiang", "wok", "pickle"],
        vocab: ["菜谱", "回锅肉", "火候", "手艺", "传承", "凭感觉"],
        mood: "happy_delighted",
        note: ["Ask about a skill with respect: 请教 + a concrete question, not 'teach me everything'.", "Hỏi về tay nghề với sự tôn trọng: 请教 + câu hỏi cụ thể, không phải 'dạy hết cho cháu'."],
        wrong: ["婆婆，您把菜谱卖给我吧，我出钱。", "Granny, sell me the recipe book; I'll pay.", "Bà ơi, bà bán sổ công thức cho cháu đi, cháu trả tiền."],
        sichuan: ["这本菜谱是我妈传给我的，好多都莫写清楚，全靠手上的感觉。你要学，就站到灶边上看嘛。", "My mother passed this book to me; lots isn't written clearly, it's all in the hands. If you want to learn, stand by the stove and watch.", "Sổ này mẹ bà truyền lại, nhiều chỗ chẳng ghi rõ, toàn dựa vào cảm giác tay. Muốn học thì đứng cạnh bếp mà xem."],
        t: [
          [
            [
              ["这本菜谱是我妈传下来的，回锅肉那页写的是“豆瓣适量，火候看肉”。你说这个“适量”咋个学？", "This book came from my mother. The twice-cooked pork page says 'bean paste to taste, heat by the meat'. How do you learn 'to taste'?", "Sổ này mẹ bà truyền lại, trang thịt luộc xào ghi 'tương đậu vừa đủ, lửa xem thịt'. Cái 'vừa đủ' ấy học kiểu gì?"],
              ["对头，眼睛看、鼻子闻，做多了就晓得了。", "Right: watch with your eyes, smell with your nose; do it enough and you'll know.", "Chuẩn, mắt nhìn, mũi ngửi, làm nhiều là biết."],
              [
                ["我想请教您：肉炒到什么样子算火候到了？", "May I ask: what does the pork look like when the heat is right?", "Cháu xin hỏi bà: thịt xào đến mức nào thì là đủ lửa ạ?"],
                ["“适量”得靠经验吧，我能在旁边看您做一次吗？", "'To taste' takes experience; may I watch you make it once?", "'Vừa đủ' chắc phải nhờ kinh nghiệm, cháu đứng cạnh xem bà làm một lần được không?"],
                ["这种手艺写不出来，只能多练、凭感觉。", "Skill like this can't be written down; only practice and feel.", "Tay nghề này không viết ra được, chỉ có luyện nhiều và dựa vào cảm giác."],
              ],
            ],
            [
              ["我做了一辈子回锅肉，从来不称。你们年轻人做菜都要看克数，是不是？", "I've made twice-cooked pork all my life and never weighed anything. You young people need exact measures, don't you?", "Bà làm thịt luộc xào cả đời, chưa bao giờ cân. Bọn trẻ các cháu nấu ăn đều phải xem số lượng, phải không?"],
              ["哈哈，你倒是老实。", "Ha, at least you're honest.", "Haha, cháu thật thà đấy."],
              [
                ["是有点依赖菜谱，所以更想学您的“感觉”是怎么来的。", "We do lean on recipes, so I want to learn where your 'feel' comes from.", "Đúng là hơi phụ thuộc công thức, nên cháu càng muốn học 'cảm giác' của bà từ đâu mà có."],
                ["我们是靠数字，但您的经验比数字准。", "We rely on numbers, but your experience is more precise.", "Bọn cháu dựa vào con số, nhưng kinh nghiệm của bà chuẩn hơn."],
                ["对，我们怕失败，您能教我看哪些信号吗？", "Yes, we fear failing; can you teach me what signs to watch?", "Vâng, bọn cháu sợ hỏng, bà dạy cháu nhìn dấu hiệu nào được không?"],
              ],
            ],
            [
              ["我的手艺没传给儿子，他在深圳上班。你觉得这些老菜谱以后还有人要不？", "My skills didn't pass to my son; he works in Shenzhen. Will anyone want these old recipes later?", "Tay nghề bà không truyền cho con trai, nó làm ở Thâm Quyến. Cháu nghĩ sau này còn ai cần sổ công thức cũ không?"],
              ["听你这么说，我心里舒服多了。", "Hearing you say that makes me feel much better.", "Nghe cháu nói vậy, lòng bà dễ chịu hơn nhiều."],
              [
                ["有的，林教授就在收集，这是很珍贵的传承。", "Yes: 林教授 is collecting them; it's a precious heritage.", "Có chứ, 林教授 đang thu thập, đây là di sản rất quý."],
                ["当然有，我就想学，也想帮您记录下来。", "Of course; I want to learn, and help you record them.", "Tất nhiên có, cháu muốn học, cũng muốn giúp bà ghi lại."],
                ["说不定您儿子以后也会想回来学。", "Maybe your son will want to come back and learn one day.", "Biết đâu sau này con trai bà cũng muốn về học."],
              ],
            ],
          ],
          [
            [
              ["好，豆瓣下锅了，闻到没得？啥时候下肉？", "Bean paste's in. Smell that? When does the pork go in?", "Rồi, tương đậu vào chảo rồi, ngửi thấy chưa? Lúc nào cho thịt?"],
              ["对，红油出来就下，你有灵性。", "Yes, once the red oil comes out. You've got a knack.", "Đúng, ra dầu đỏ là cho vào, cháu có khiếu đấy."],
              [
                ["等油变红、香味出来的时候？", "When the oil turns red and smells fragrant?", "Khi dầu chuyển đỏ và dậy mùi thơm ạ?"],
                ["是不是要等豆瓣炒出红油？", "Wait until the paste releases red oil?", "Có phải đợi tương đậu xào ra dầu đỏ không ạ?"],
              ],
            ],
            [
              ["我说你记，下次你自己做给我吃。", "I'll talk, you write; next time you cook it for me.", "Bà nói cháu ghi, lần sau cháu tự làm cho bà ăn."],
              ["要得，我等到起。", "Deal, I'll be waiting.", "Được, bà chờ đấy."],
              [
                ["好，我会用照片和视频一起记下来。", "Okay, I'll record it with photos and video too.", "Vâng, cháu ghi lại cả ảnh và video."],
                ["一言为定，做得不好您可别笑我。", "It's a promise; don't laugh if it's bad.", "Nhất ngôn cửu đỉnh, làm không ngon bà đừng cười cháu."],
              ],
            ],
            [
              ["林教授要来拍菜谱？她要拍就拍，莫把我拍丑了哈。", "林教授 wants to photograph the book? Fine, just don't make me look ugly.", "林教授 muốn chụp sổ công thức à? Chụp thì chụp, đừng chụp bà xấu nhé."],
              ["那就好，我去换件衣服。", "Good then, I'll change clothes.", "Thế thì tốt, bà đi thay áo."],
              [
                ["放心，拍之前会先问您同不同意。", "Don't worry; she'll ask your consent before filming.", "Bà yên tâm, trước khi chụp sẽ hỏi bà có đồng ý không."],
                ["您想拍哪些、不拍哪些，都由您决定。", "What gets filmed or not is up to you.", "Chụp gì, không chụp gì đều do bà quyết định."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["迁徙与城市变迁中的饮食文化", "Food, migration and a changing city", "Ẩm thực giữa di cư và đô thị đổi thay"],
    summary: ["刘姐's ten years as a Shaanxi vendor in Chengdu, a 肉夹馍 that learned to be spicy, old streets against new districts, and a symposium where 小林 has to argue a position.", "Mười năm của 刘姐, tiểu thương Thiểm Tây ở Thành Đô, chiếc bánh kẹp thịt học cách cay, phố cũ với khu mới, và hội thảo nơi 小林 phải bảo vệ quan điểm."],
    events: [
      {
        id: "e1",
        title: ["外地摊主的成都生活", "A Shaanxi vendor's life in Chengdu", "Đời sống tiểu thương nơi khác ở Thành Đô"],
        bg: "sc_night_market",
        npc: LIU,
        hot: ["potato", "banner", "lanterns"],
        vocab: ["外地人", "打拼", "扎根", "归属感", "适应", "乡愁"],
        rush: true,
        note: ["Acknowledge someone's hardship before asking a personal question: 不容易 + a gentle 想问一下.", "Ghi nhận vất vả của người khác trước khi hỏi chuyện riêng: 不容易 + 想问一下 nhẹ nhàng."],
        wrong: ["外地人在这儿摆摊，抢了本地人的生意吧？", "Outsiders running stalls here steal locals' business, right?", "Người nơi khác bày sạp ở đây là giành mối của dân bản xứ nhỉ?"],
        sichuan: ["我是陕西人，在成都摆了十年摊了，现在说话都带到四川口音了。你一个外国娃儿，也是来打拼的嘛？", "I'm from Shaanxi and have run a stall in Chengdu for ten years; I even talk with a Sichuan accent now. You've come from abroad to make your way too?", "Chị người Thiểm Tây, bày sạp ở Thành Đô mười năm rồi, giờ nói cũng mang giọng Tứ Xuyên. Em từ nước ngoài sang cũng là để lập nghiệp hả?"],
        t: [
          [
            [
              ["我是陕西人，在成都摆了十年摊。白天卖豆花，晚上卖狼牙土豆。你也是外地来的吧？在这边待得惯不？", "I'm from Shaanxi and have had a stall in Chengdu for ten years: 豆花 by day, crinkle-cut potatoes by night. You're from elsewhere too? Settling in?", "Chị người Thiểm Tây, bày sạp ở Thành Đô mười năm. Ban ngày bán tào phớ, tối bán khoai tây răng sói. Em cũng từ nơi khác đến nhỉ? Ở đây quen chưa?"],
              ["慢慢来，成都这个城市对外地人很包容。", "Take your time; Chengdu is open to outsiders.", "Từ từ thôi, Thành Đô rất bao dung với người nơi khác."],
              [
                ["越来越习惯了。一个人在外打拼不容易，您当初为什么选成都？", "More and more. Making a living away from home isn't easy; why did you choose Chengdu?", "Ngày càng quen rồi. Một mình lập nghiệp xa nhà không dễ, ngày đó sao chị chọn Thành Đô?"],
                ["还在适应，不过吃的方面已经离不开这里了。", "Still adjusting, but food-wise I can't leave this place now.", "Vẫn đang thích nghi, nhưng về ăn uống thì đã không rời được nơi này rồi."],
                ["待得惯，就是有时候会想家，您也会吗？", "I'm settled, though sometimes homesick; you too?", "Quen rồi, chỉ là có lúc nhớ nhà, chị cũng vậy chứ?"],
              ],
            ],
            [
              ["十年前我拖着两个箱子来成都，第一年差点就回去了。你刚来的时候难不难？", "Ten years ago I came to Chengdu dragging two suitcases and nearly went home the first year. Was it hard when you arrived?", "Mười năm trước chị kéo hai cái vali đến Thành Đô, năm đầu suýt nữa thì về. Lúc em mới đến có khó không?"],
              ["都是这样过来的，熬过第一年就好了。", "Everyone goes through it; once you survive the first year it's fine.", "Ai cũng thế cả, qua được năm đầu là ổn."],
              [
                ["挺难的，语言和口味都要适应，所以特别佩服您能坚持十年。", "Quite hard: language and taste both. That's why I admire you lasting ten years.", "Khá khó, cả ngôn ngữ lẫn khẩu vị đều phải thích nghi, nên em rất khâm phục chị trụ được mười năm."],
                ["难，最难的是没有朋友，后来慢慢好了。", "Hard; hardest was having no friends, then it got better.", "Khó, khó nhất là không có bạn, sau dần dần ổn."],
                ["一开始听不懂四川话，现在好多了。您呢？", "At first I couldn't understand Sichuanese; it's better now. And you?", "Lúc đầu không hiểu tiếng Tứ Xuyên, giờ khá hơn nhiều. Còn chị?"],
              ],
            ],
            [
              ["好多人以为摆摊的都是本地人，其实这条街一半是外地人。你看得出来不？", "Many assume stallholders are locals, but half this street are outsiders. Can you tell?", "Nhiều người tưởng bày sạp toàn dân bản xứ, thật ra phố này một nửa là người nơi khác. Em nhận ra không?"],
              ["眼睛尖！口音和小吃都骗不了人。", "Sharp eyes! Accents and snacks don't lie.", "Tinh mắt đấy! Giọng nói và món ăn vặt không lừa được ai."],
              [
                ["看招牌能看出来，有凉皮、肉夹馍，还有您的口音。", "The signs give it away: cold noodles, 肉夹馍, and your accent.", "Nhìn biển hiệu là thấy, có mì lạnh, bánh kẹp thịt, còn có giọng chị nữa."],
                ["说实话看不出来，大家好像都已经扎根在这里了。", "Honestly no; everyone seems rooted here already.", "Nói thật là không nhận ra, mọi người như đã bám rễ ở đây rồi."],
                ["这说明成都的夜市本身就是移民的城市缩影。", "It shows the night market is a miniature of a migrant city.", "Điều đó cho thấy chợ đêm Thành Đô chính là thu nhỏ của thành phố di dân."],
              ],
            ],
          ],
          [
            [
              ["你觉得我现在算成都人不？", "Do you think I count as a Chengdu person now?", "Em thấy chị giờ tính là người Thành Đô chưa?"],
              ["哈哈，我也觉得两边都是家。", "Ha, I feel both places are home too.", "Haha, chị cũng thấy cả hai nơi đều là nhà."],
              [
                ["我觉得算，您在这儿有生意、有朋友，也有归属感。", "I'd say yes: business, friends and a sense of belonging here.", "Em thấy tính rồi, chị có việc làm, có bạn, có cảm giác thuộc về nơi này."],
                ["算半个吧，另外一半还是陕西的乡愁。", "Half, I'd say; the other half is still Shaanxi homesickness.", "Tính một nửa ạ, nửa kia vẫn là nỗi nhớ quê Thiểm Tây."],
              ],
            ],
            [
              ["要不要尝一口我老家的油泼辣子？比四川的香，不咋辣。", "Want a taste of my hometown's hot-oil chili? More fragrant than Sichuan's, not so hot.", "Thử chút ớt dầu nóng quê chị không? Thơm hơn của Tứ Xuyên, không cay lắm."],
              ["你一说，我就晓得你懂吃。", "Hearing that, I can tell you know food.", "Em nói vậy là chị biết em sành ăn."],
              [
                ["好啊，我正想比较一下两个地方的辣法。", "Yes, I want to compare the two regions' kinds of heat.", "Được ạ, em đang muốn so sánh cách cay của hai nơi."],
                ["要一点点，香味重的辣我最喜欢。", "Just a bit; fragrant heat is my favourite.", "Một chút thôi ạ, cay thơm là em thích nhất."],
              ],
            ],
            [
              ["明天早上来吃我的肉夹馍，我给它加了点四川的东西。", "Come for my 肉夹馍 tomorrow morning; I've added a Sichuan touch.", "Sáng mai đến ăn bánh kẹp thịt của chị, chị thêm chút đồ Tứ Xuyên vào."],
              ["来嘛，我给你留一个。", "Come; I'll save you one.", "Đến nhé, chị để dành cho em một cái."],
              [
                ["一定来，我很好奇是什么。", "I'll come; I'm curious what it is.", "Nhất định đến, em tò mò là gì lắm."],
                ["好，早上几点出摊？", "Sure, what time do you set up?", "Vâng, sáng mấy giờ chị dọn sạp?"],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["肉夹馍也学会了吃辣", "When 肉夹馍 learned to be spicy", "Khi bánh kẹp thịt học ăn cay"],
        bg: "sc_breakfast",
        npc: LIU,
        hot: ["steamer", "board", "condiments"],
        vocab: ["本土化", "改良", "正宗", "顾客需求", "妥协", "创新"],
        note: ["When you disagree with a craftsperson, start from their reasons: 我理解您的考虑，不过…", "Khi không đồng ý với người làm nghề, bắt đầu từ lý do của họ: 我理解您的考虑，不过…"],
        wrong: ["加了辣椒就不是肉夹馍了，您这是骗顾客。", "With chili it's not 肉夹馍 anymore; you're cheating customers.", "Cho ớt vào thì không còn là bánh kẹp thịt nữa, chị lừa khách đấy."],
        t: [
          [
            [
              ["我的肉夹馍在西安是不放辣的，来成都以后加了青椒和一勺红油，生意一下子好了。你说这算不算不正宗？", "In Xi'an my 肉夹馍 had no chili; in Chengdu I added green pepper and a spoon of red oil, and business took off. Is that inauthentic?", "Bánh kẹp thịt của chị ở Tây An không cay, đến Thành Đô thêm ớt xanh và một thìa dầu đỏ, buôn bán khá hẳn lên. Em thấy thế có mất chính gốc không?"],
              ["我也这么想，根还在，枝叶可以变。", "That's how I see it: the roots stay, the leaves can change.", "Chị cũng nghĩ thế, gốc vẫn còn, cành lá có thể đổi."],
              [
                ["我觉得是本土化，核心的做法没变，只是适应了顾客需求。", "I'd call it localisation: the core method is unchanged; it just meets customer needs.", "Em thấy đó là bản địa hóa, cách làm cốt lõi không đổi, chỉ là đáp ứng nhu cầu khách."],
                ["正宗不正宗要看标准，好吃又有人买就是成功的改良。", "'Authentic' depends on the standard; tasty and selling means a successful adaptation.", "Chính gốc hay không tùy tiêu chuẩn, ngon lại có người mua là cải tiến thành công."],
                ["不算吧，菜跟着人走，也跟着地方变。", "No; food follows people and changes with places.", "Không tính đâu, món ăn theo người đi, cũng đổi theo nơi chốn."],
              ],
            ],
            [
              ["老乡来吃，说我的肉夹馍“变味了”。你帮我评评理。", "People from home say my 肉夹馍 'tastes different now'. Be the judge.", "Đồng hương đến ăn, nói bánh của chị 'đổi vị rồi'. Em phân xử giúp chị."],
              ["好主意，两样都做，谁也不得罪。", "Good idea: make both and offend nobody.", "Ý hay, làm cả hai, không mất lòng ai."],
              [
                ["可以做两种：原味的给老乡，加辣的给本地人。", "Make two kinds: plain for people from home, spicy for locals.", "Có thể làm hai loại: vị gốc cho đồng hương, thêm cay cho người bản xứ."],
                ["他们怀念家乡的味道，您的创新也有道理，都没错。", "They miss home flavours; your innovation makes sense too. Nobody's wrong.", "Họ nhớ vị quê, sáng tạo của chị cũng có lý, đều không sai."],
                ["我理解老乡的感受，不过生意也要考虑大多数顾客。", "I understand them, but business has to consider most customers.", "Em hiểu cảm giác của đồng hương, nhưng làm ăn cũng phải tính đến đa số khách."],
              ],
            ],
            [
              ["有人说我这是向市场妥协，有人说是创新。你站哪边？", "Some say I've caved to the market, others say I've innovated. Which side are you on?", "Có người nói chị nhượng bộ thị trường, có người nói là sáng tạo. Em đứng về phía nào?"],
              ["你这个回答比我想的还周到。", "That's more thoughtful than I expected.", "Câu trả lời của em còn chu đáo hơn chị nghĩ."],
              [
                ["我觉得是有意识的创新，因为您保留了馍和肉的做法。", "Deliberate innovation, I think, since you kept how the bread and meat are made.", "Em thấy là sáng tạo có ý thức, vì chị giữ cách làm bánh và thịt."],
                ["妥协和创新不矛盾，关键是您自己认不认同。", "Compromise and innovation aren't opposites; what matters is whether you believe in it.", "Nhượng bộ và sáng tạo không mâu thuẫn, quan trọng là chị có tán thành không."],
                ["有一点妥协，但妥协得很聪明。", "A bit of compromise, but a clever one.", "Có chút nhượng bộ, nhưng nhượng bộ rất khéo."],
              ],
            ],
          ],
          [
            [
              ["很多国家的小吃也是这样变来的吧？", "Lots of countries' snacks changed like this too, right?", "Đồ ăn vặt ở nhiều nước cũng biến đổi như vậy nhỉ?"],
              ["你看，全世界的小吃都在搬家。", "See, snacks all over the world are moving house.", "Thấy chưa, đồ ăn vặt khắp thế giới đều đang chuyển nhà."],
              [
                ["对，从外国传来的东西，加了本地的香料和酱就成了新东西。", "Yes: something from abroad gets local herbs and sauces and becomes new.", "Đúng, món từ nước ngoài truyền sang, thêm gia vị và nước sốt bản địa thì thành món mới."],
                ["是的，有时候大家反而觉得后来的版本才正宗。", "Yes, and sometimes people think the later version is the real one.", "Vâng, có khi người ta lại thấy bản sau mới là chính gốc."],
              ],
            ],
            [
              ["给你来一个，加不加红油？", "One for you; red oil or not?", "Cho em một cái, thêm dầu đỏ không?"],
              ["好，马上就好。", "Coming right up.", "Được, xong ngay."],
              [
                ["加一点，我想尝尝成都版本。", "A little; I want to try the Chengdu version.", "Thêm một chút, em muốn nếm bản Thành Đô."],
                ["先来原味的，下次再试加辣的。", "Plain first; spicy next time.", "Cho vị gốc trước, lần sau thử loại cay."],
              ],
            ],
            [
              ["林教授说要请我去讲讲外地人摆摊的故事，我有点紧张。", "林教授 wants me to talk about outsiders running stalls; I'm a bit nervous.", "林教授 muốn mời chị đi kể chuyện người nơi khác bày sạp, chị hơi run."],
              ["有你这句话，我就敢去了。", "With you saying that, I'll dare to go.", "Có câu này của em, chị dám đi rồi."],
              [
                ["别紧张，您的经历就是最好的材料。", "Don't be; your experience is the best material.", "Đừng run, trải nghiệm của chị là tư liệu tốt nhất."],
                ["我陪您去，讲的时候我在下面给您加油。", "I'll go with you and cheer from the audience.", "Em đi cùng chị, lúc chị nói em ở dưới cổ vũ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["老街与新区", "Old streets and new districts", "Phố cũ và khu mới"],
        bg: "sc_teahouse",
        npc: WANG,
        hot: ["ginkgo", "chair", "gaiwan"],
        vocab: ["拆迁", "城市更新", "烟火气", "商业化", "老街坊", "保留"],
        note: ["Weigh both sides with 一方面…另一方面…, then land on a view.", "Cân nhắc hai mặt bằng 一方面…另一方面…, rồi đưa ra quan điểm."],
        wrong: ["老街又破又旧，全拆了最好。", "Old streets are shabby; best to tear them all down.", "Phố cũ vừa nát vừa cũ, phá hết là tốt nhất."],
        sichuan: ["我小时候住的那条街拆了，现在修成仿古商业街，东西贵得很，老街坊一个都莫得了。你说这算好事还是坏事嘛？", "The street I grew up on was torn down and rebuilt as a mock-ancient shopping street; everything's pricey and none of the old neighbours are left. Good thing or bad?", "Con phố hồi nhỏ tớ ở bị phá rồi, giờ xây thành phố thương mại giả cổ, đồ đắt lắm, hàng xóm cũ chẳng còn ai. Cậu nói xem là chuyện tốt hay xấu?"],
        t: [
          [
            [
              ["我小时候住的那条街拆了，现在是仿古商业街，房子漂亮了，可老街坊都搬走了，小吃也换成了连锁店。你怎么看？", "My childhood street was demolished; now it's a mock-ancient shopping street. Prettier buildings, but the old neighbours moved away and the snacks became chains. What do you think?", "Con phố hồi nhỏ tớ ở bị phá rồi, giờ là phố thương mại giả cổ, nhà đẹp hơn, nhưng hàng xóm cũ dọn đi hết, đồ ăn vặt thành chuỗi cửa hàng. Cậu thấy sao?"],
              ["对，我就是舍不得那股烟火气。", "Yes, it's that lived-in bustle I miss.", "Đúng, tớ chính là tiếc cái hơi khói bếp đó."],
              [
                ["一方面城市需要更新，另一方面街坊和老味道走了，烟火气也就没了。", "On one hand the city needs renewal; on the other, when neighbours and old flavours leave, the street loses its life.", "Một mặt thành phố cần đổi mới, mặt khác hàng xóm và vị cũ đi rồi, hơi thở cuộc sống cũng mất."],
                ["房子是新了，可是一条街的灵魂是人，不是建筑。", "The buildings are new, but a street's soul is people, not architecture.", "Nhà thì mới, nhưng linh hồn một con phố là con người, không phải kiến trúc."],
                ["太商业化了，我觉得应该保留一些老店。", "Too commercial; some old shops should be kept.", "Thương mại hóa quá, tớ thấy nên giữ lại một số quán cũ."],
              ],
            ],
            [
              ["政府说城市更新是为了改善居住条件。可我们一家搬到二环外，再也吃不到楼下的那碗面了。你站哪一边？", "The government says renewal improves living conditions. But my family moved beyond the 2nd Ring and can never have that bowl of noodles downstairs again. Whose side are you on?", "Chính quyền nói đổi mới đô thị để cải thiện điều kiện sống. Nhưng nhà tớ dọn ra ngoài vành đai hai, không còn ăn được bát mì dưới lầu nữa. Cậu đứng về bên nào?"],
              ["你说的“两边都要”，难，但值得努力。", "'Have both,' as you put it: hard, but worth trying.", "'Phải được cả hai' như cậu nói, khó, nhưng đáng cố gắng."],
              [
                ["改善条件是对的，但更新的时候应该给老店留位置。", "Improving conditions is right, but renewal should leave room for old shops.", "Cải thiện điều kiện là đúng, nhưng khi đổi mới nên chừa chỗ cho quán cũ."],
                ["我不想简单地选边，两种需要都是真实的。", "I don't want to just pick a side; both needs are real.", "Tớ không muốn chọn phe đơn giản, cả hai nhu cầu đều có thật."],
                ["居住条件重要，可是人和人的关系也很重要。", "Living conditions matter, but so do relationships between people.", "Điều kiện sống quan trọng, nhưng quan hệ giữa người với người cũng quan trọng."],
              ],
            ],
            [
              ["新区的美食街全是网红店，排队两小时，吃完就忘。老街的苍蝇馆子脏是脏，味道一辈子忘不了。你更喜欢哪种？", "The new districts' food streets are all influencer shops: two-hour queues, forgotten as soon as you eat. The old 'fly restaurants' are grubby but unforgettable. Which do you prefer?", "Phố ẩm thực khu mới toàn quán nổi mạng, xếp hàng hai tiếng, ăn xong là quên. Quán ruồi ở phố cũ bẩn thì bẩn, nhưng vị nhớ cả đời. Cậu thích loại nào hơn?"],
              ["哈哈，你也成老成都了。", "Ha, you've become an old Chengdu hand.", "Haha, cậu cũng thành dân Thành Đô lâu năm rồi."],
              [
                ["我更喜欢苍蝇馆子，因为它有故事，也有人情味。", "The fly restaurants: they have stories and human warmth.", "Tớ thích quán ruồi hơn, vì nó có câu chuyện, có tình người."],
                ["网红店好拍照，但我吃饭是为了味道，不是为了排队。", "Influencer shops are photogenic, but I eat for taste, not queues.", "Quán nổi mạng chụp ảnh đẹp, nhưng tớ ăn vì vị, không phải vì xếp hàng."],
                ["各有各的好，不过老馆子更值得保护。", "Each has merits, but the old places deserve protecting more.", "Mỗi loại có cái hay, nhưng quán cũ đáng được bảo vệ hơn."],
              ],
            ],
          ],
          [
            [
              ["你老家的老城区也在变吧？", "The old town in your hometown is changing too, isn't it?", "Phố cũ ở quê cậu cũng đang thay đổi nhỉ?"],
              ["看来哪个城市都有同样的烦恼。", "Every city seems to have the same worries.", "Xem ra thành phố nào cũng có nỗi lo giống nhau."],
              [
                ["也在变，很多老店变成了给游客的咖啡馆。", "Yes, many old shops became cafés for tourists.", "Cũng đang đổi, nhiều quán cũ thành quán cà phê cho khách du lịch."],
                ["是的，大家都在讨论怎么保留老城的生活。", "Yes, people are debating how to keep old-town life.", "Vâng, mọi người đang bàn cách giữ đời sống phố cổ."],
              ],
            ],
            [
              ["林教授下周有个研讨会，讲城市更新和饮食，你去不去？", "林教授 has a symposium next week on renewal and food. Going?", "Tuần sau 林教授 có hội thảo về đổi mới đô thị và ẩm thực, cậu đi không?"],
              ["好，我帮你报名。", "Good, I'll sign you up.", "Được, tớ đăng ký giúp cậu."],
              [
                ["去，我还想把你说的老街故事讲给大家听。", "Yes, and I'd like to share your old-street story.", "Đi chứ, tớ còn muốn kể câu chuyện phố cũ của cậu cho mọi người nghe."],
                ["当然去，正好可以问问专家的看法。", "Sure; a chance to hear the experts.", "Tất nhiên đi, vừa hay hỏi ý kiến chuyên gia."],
              ],
            ],
            [
              ["再续一杯茶？这家老茶馆说不定明年也没了。", "Another cup? This old teahouse might be gone next year too.", "Thêm chén trà nữa? Quán trà cũ này có khi sang năm cũng không còn."],
              ["那就多坐会儿。", "Then let's stay a while.", "Vậy ngồi thêm lát nữa."],
              [
                ["续！趁它还在，多来几次。", "Yes! Let's come often while it's here.", "Thêm! Nhân lúc nó còn, đến nhiều lần."],
                ["那我们拍几张照片留个纪念吧。", "Let's take some photos as a keepsake.", "Vậy mình chụp vài tấm làm kỷ niệm nhé."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["城市更新研讨会", "The urban renewal symposium", "Hội thảo đổi mới đô thị"],
        bg: "sc_archive",
        npc: PROF,
        hot: ["lectern", "screen", "laptop"],
        vocab: ["观点", "论据", "案例", "政策", "平衡", "建议"],
        note: ["Structure a public answer: view → evidence → suggestion. Keep each part short.", "Trả lời trước đám đông theo cấu trúc: quan điểm → luận cứ → đề xuất. Mỗi phần ngắn gọn."],
        wrong: ["我没准备，随便说说：拆不拆都行。", "I didn't prepare; whatever, tear down or not, either's fine.", "Tôi chưa chuẩn bị, nói đại: phá hay không cũng được."],
        sichuan: ["好，下面请小林同学谈谈她的看法。莫紧张哈，就是聊天，说说你在老街和新区吃饭的感受。", "Now let's hear from 小林. Don't be nervous; it's just a chat about eating in old streets and new districts.", "Nào, mời bạn 小林 nói quan điểm. Đừng run nhé, chỉ là trò chuyện, kể cảm nhận khi ăn ở phố cũ và khu mới."],
        t: [
          [
            [
              ["下面请小林谈谈：在城市更新中，街头小吃应该怎么保留？请给出你的观点和一个具体案例。", "Now 小林: how should street food be kept during urban renewal? Give your view and one concrete case.", "Mời 小林 chia sẻ: trong đổi mới đô thị, đồ ăn đường phố nên được giữ lại thế nào? Hãy nêu quan điểm và một ví dụ cụ thể."],
              ["观点清楚，案例具体，大家鼓掌。", "Clear view, concrete case. A round of applause.", "Quan điểm rõ ràng, ví dụ cụ thể, mọi người vỗ tay."],
              [
                ["我认为更新不能只看建筑。比如刘姐的摊位，如果给老摊主留低租金的位置，烟火气就能留下。", "Renewal can't look only at buildings. Take 刘姐's stall: reserve low-rent spots for long-time vendors and the street life stays.", "Tôi cho rằng đổi mới không thể chỉ nhìn kiến trúc. Ví dụ sạp của 刘姐, nếu giữ chỗ thuê rẻ cho tiểu thương lâu năm, hơi thở cuộc sống sẽ còn."],
                ["我的观点是要平衡。案例是我朋友家楼下的面馆，搬走以后整条街就冷清了。", "My view is balance. The case: the noodle shop under my friend's flat; once it left, the whole street went quiet.", "Quan điểm của tôi là cân bằng. Ví dụ là quán mì dưới nhà bạn tôi, nó dọn đi thì cả phố vắng hẳn."],
                ["我建议在政策里写明保留一定比例的老店。", "I suggest policies require keeping a share of old shops.", "Tôi đề xuất chính sách quy định giữ một tỷ lệ quán cũ nhất định."],
              ],
            ],
            [
              ["有的学者认为，小吃摊影响市容，应该统一进商场。你同意吗？请说明理由。", "Some scholars think food stalls spoil the cityscape and should move into malls. Do you agree? Give reasons.", "Có học giả cho rằng sạp ăn vặt làm xấu bộ mặt đô thị, nên dồn hết vào trung tâm thương mại. Em có đồng ý không? Hãy nêu lý do."],
              ["反驳得很有礼貌，也很有力。", "A polite and forceful rebuttal.", "Phản bác rất lịch sự mà cũng rất mạnh."],
              [
                ["我不完全同意。卫生要管，但进了商场，租金高，老摊主就活不下去了。", "Not entirely. Hygiene needs managing, but in malls rents are high and veteran vendors can't survive.", "Tôi không hoàn toàn đồng ý. Vệ sinh cần quản lý, nhưng vào trung tâm thương mại thì tiền thuê cao, tiểu thương lâu năm không sống nổi."],
                ["我理解这个担心，不过街头本身就是小吃文化的一部分。", "I understand the concern, but the street itself is part of snack culture.", "Tôi hiểu nỗi lo này, nhưng chính đường phố là một phần của văn hóa ăn vặt."],
                ["可以统一管理，但不一定要统一搬走。", "Manage them uniformly, yes, but they needn't all be moved.", "Có thể quản lý thống nhất, nhưng không nhất thiết phải dời đi hết."],
              ],
            ],
            [
              ["作为一个外国学生，你觉得成都的街头饮食给你留下最深的印象是什么？这对城市政策有什么启示？", "As a foreign student, what struck you most about Chengdu's street food? What does it suggest for city policy?", "Là sinh viên nước ngoài, ẩm thực đường phố Thành Đô để lại cho em ấn tượng sâu nhất là gì? Điều đó gợi ý gì cho chính sách đô thị?"],
              ["从外人的角度看，往往更清楚。谢谢。", "An outsider's view is often clearer. Thank you.", "Nhìn từ góc độ người ngoài thường rõ hơn. Cảm ơn em."],
              [
                ["最深的印象是人情味。所以政策不只要管理摊位，也要保护人和人的联系。", "The human warmth. So policy should not just manage stalls but protect connections between people.", "Ấn tượng sâu nhất là tình người. Nên chính sách không chỉ quản lý sạp mà còn bảo vệ sự gắn kết giữa người với người."],
                ["是包容。外地人也能在这里摆摊，政策应该继续保持这种开放。", "Openness: outsiders can run stalls here too. Policy should keep that openness.", "Là sự bao dung. Người nơi khác cũng bày sạp được ở đây, chính sách nên tiếp tục giữ sự cởi mở này."],
                ["是便宜又好吃。启示是：不要让更新把价格推得太高。", "Cheap and delicious. The lesson: don't let renewal push prices too high.", "Là rẻ mà ngon. Gợi ý: đừng để đổi mới đẩy giá lên quá cao."],
              ],
            ],
          ],
          [
            [
              ["台下有人问：外国人为什么关心成都的老街？", "Someone asks: why does a foreigner care about Chengdu's old streets?", "Dưới khán đài có người hỏi: sao người nước ngoài lại quan tâm phố cũ Thành Đô?"],
              ["这个回答很打动人。", "A moving answer.", "Câu trả lời rất cảm động."],
              [
                ["因为这里也是我的生活，我在这些小店里找到了第二个家。", "Because this is my life too; I found a second home in these little shops.", "Vì đây cũng là cuộc sống của tôi, tôi tìm thấy ngôi nhà thứ hai trong những quán nhỏ này."],
                ["因为每个城市都面对同样的问题，我的家乡也一样。", "Every city faces the same question, my hometown included.", "Vì thành phố nào cũng đối mặt cùng vấn đề, quê tôi cũng vậy."],
              ],
            ],
            [
              ["会后有记者想采访你，你愿意吗？", "A journalist wants to interview you afterwards. Willing?", "Sau hội thảo có phóng viên muốn phỏng vấn em, em có muốn không?"],
              ["好，我跟记者说一下。", "Fine, I'll tell the journalist.", "Được, cô nói với phóng viên."],
              [
                ["可以，不过我想先看一下采访提纲。", "Yes, but I'd like to see the questions first.", "Được ạ, nhưng em muốn xem trước dàn ý phỏng vấn."],
                ["我愿意，但请别只写我是外国人，多写摊主的故事。", "Yes, but please don't just write that I'm foreign; write more about the vendors.", "Em đồng ý, nhưng xin đừng chỉ viết em là người nước ngoài, hãy viết nhiều hơn về các tiểu thương."],
              ],
            ],
            [
              ["下学期我想做一个更大的项目：给老店做口述史。你有兴趣吗？", "Next term I want a bigger project: oral histories of old shops. Interested?", "Học kỳ sau cô muốn làm dự án lớn hơn: lịch sử truyền miệng của các quán cũ. Em có hứng thú không?"],
              ["太好了，老周的面馆是第一站。", "Wonderful; 老周's noodle shop is our first stop.", "Tốt quá, quán mì của 老周 là điểm đầu tiên."],
              [
                ["非常有兴趣，我可以先从老周的面馆开始。", "Very; I could start with 老周's noodle shop.", "Rất hứng thú, em có thể bắt đầu từ quán mì của 老周."],
                ["有兴趣，我也认识几个老摊主，可以帮忙联系。", "Yes; I know a few veteran vendors and can help connect.", "Có ạ, em cũng quen vài tiểu thương lâu năm, có thể giúp liên lạc."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
