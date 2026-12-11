import type { ReplaySrc } from "@/data/story/author";

/** HSK 4 replay paraphrases: multi-clause requests, comparisons and problem talk. */
export const HDL_R4: ReplaySrc = {
  "arc1-e1": [
    {
      npc: ["锅底可以单点，也可以拼。您喜欢什么口味？", "You can get one broth or combine a few. What flavours do you like?", "Nước lẩu có thể gọi một loại hoặc ghép. Anh/chị thích vị gì?"],
      ok: ["好的，我帮您记下了。", "OK, I've noted that for you.", "Vâng, tôi ghi lại rồi."],
      say: [["哪个锅底辣得少一点？", "Which broth is a bit less spicy?", "Nước lẩu nào ít cay hơn một chút?", "direct"], ["麻辣锅跟菌汤锅比，有什么不同？", "How does the mala broth compare with the mushroom one?", "Lẩu cay tê so với lẩu nấm khác nhau ở đâu?", "detailed"], ["拼一个鸳鸯锅吧，麻辣配菌汤。", "Let's combine them in a twin pot: mala with mushroom.", "Ghép nồi uyên ương đi, cay tê với nấm.", "colloquial"]],
    },
    {
      npc: ["今天锅底想吃什么？我可以给您介绍一下。", "Which broth do you fancy today? I can tell you about them.", "Hôm nay muốn ăn nước lẩu gì? Tôi giới thiệu cho nhé."],
      ok: ["没问题，按您说的来。", "No problem, we'll do as you say.", "Không vấn đề, làm theo ý anh/chị."],
      say: [["请问有不太辣的吗？", "Excuse me, do you have anything not too spicy?", "Xin hỏi có loại nào không cay lắm không?", "polite"], ["这几个锅底有什么区别？", "What's the difference between these broths?", "Mấy loại nước lẩu này khác nhau gì?", "direct"], ["我想一半麻辣、一半菌汤，行吗？", "I'd like half mala, half mushroom. Is that OK?", "Tôi muốn nửa cay tê, nửa nấm, được không?", "polite"]],
    },
  ],
  "arc1-e2": [
    {
      npc: ["这三样是成都火锅的经典：毛肚、黄喉、鸭血。", "These three are Chengdu hotpot classics: tripe, aorta and duck blood.", "Ba món này là kinh điển của lẩu Thành Đô: sách bò, cuống tim, tiết vịt."],
      ok: ["毛肚脆，黄喉有嚼劲，鸭血嫩。", "Tripe is crunchy, aorta is chewy, duck blood is soft.", "Sách bò giòn, cuống tim dai, tiết vịt mềm."],
      say: [["这三个有什么区别？", "What's the difference between these three?", "Ba món này khác nhau thế nào?", "direct"], ["黄喉是什么？口感怎么样？", "What's aorta? What's the texture like?", "Cuống tim là gì? Ăn thế nào?", "detailed"], ["鸭血是用什么做的？", "What's the duck blood made of?", "Tiết vịt làm bằng gì?", "direct"]],
    },
    {
      npc: ["这几个菜外地人不太敢点，其实很好吃。", "Out-of-towners are a bit wary of these, but they're really good.", "Mấy món này người nơi khác hơi ngại gọi, thật ra ngon lắm."],
      ok: ["您可以每样点半份，都尝尝。", "You can get a half portion of each and try them all.", "Anh/chị có thể gọi mỗi món nửa phần, nếm thử hết."],
      say: [["毛肚、黄喉、鸭血，哪个不一样？", "Tripe, aorta, duck blood: how do they differ?", "Sách bò, cuống tim, tiết vịt, khác nhau ở đâu?", "colloquial"], ["请问黄喉好吃吗？是什么？", "Excuse me, is the aorta good? What is it?", "Xin hỏi cuống tim ngon không? Là gì vậy?", "polite"], ["鸭血是什么东西做的？", "What's duck blood made from?", "Tiết vịt làm từ cái gì?", "colloquial"]],
    },
  ],
  "arc1-e3": [
    {
      npc: ["要一次点完吗？吃完了也可以再加。", "Ordering everything at once? You can always add more later.", "Gọi hết một lần à? Ăn xong cũng có thể gọi thêm."],
      ok: ["好的，先上这些，不够再叫我。", "OK, these first. Call me if you need more.", "Vâng, lên mấy món này trước, thiếu thì gọi tôi."],
      say: [["先点这几个，不够再加，可以吗？", "We'll order these first and add more if needed. OK?", "Gọi mấy món này trước, thiếu thì thêm, được không?", "polite"], ["先要{dish}，吃完再说。", "{dish} for now; we'll see after.", "Trước lấy {dish}, ăn xong rồi tính.", "colloquial"], ["{dish}先上吧。", "Bring {dish} first.", "{dish} lên trước đi.", "direct"]],
    },
    {
      npc: ["人多的话，可以分两次点，菜比较新鲜。", "With a bigger group you can order in two rounds; the food stays fresher.", "Đông người thì có thể chia hai lần gọi, món tươi hơn."],
      ok: ["明白，先给您上第一轮。", "Got it, first round coming up.", "Hiểu rồi, lên đợt đầu cho anh/chị."],
      say: [["那我们先点这些，等会儿再加吧。", "Then we'll order these now and add more later.", "Vậy chúng tôi gọi mấy món này trước, lát nữa thêm.", "colloquial"], ["第一轮就要{dish}。", "First round: just {dish}.", "Đợt đầu chỉ lấy {dish}.", "direct"], ["麻烦先上{dish}。", "Please bring {dish} first.", "Phiền lên {dish} trước.", "polite"]],
    },
  ],
  "arc1-e4": [
    {
      npc: ["涮火锅也有讲究，不同的菜时间不一样。", "There's an art to it: different foods take different times.", "Nhúng lẩu cũng có bí quyết, món khác nhau thời gian khác nhau."],
      ok: ["毛肚十五秒，鸭肠十秒，涮久了就老了。", "Tripe fifteen seconds, duck intestine ten. Any longer and they get tough.", "Sách bò mười lăm giây, ruột vịt mười giây, nhúng lâu là dai."],
      say: [["毛肚要怎么涮才好吃？", "How do I cook tripe so it tastes best?", "Sách bò nhúng thế nào mới ngon?", "detailed"], ["鸭肠涮几秒？", "How many seconds for duck intestine?", "Ruột vịt nhúng mấy giây?", "direct"], ["「七上八下」到底是什么意思？", "What exactly does 'seven up, eight down' mean?", "'Bảy lên tám xuống' rốt cuộc nghĩa là gì?", "colloquial"]],
    },
    {
      npc: ["这些菜不能煮太久，我教您怎么涮。", "These shouldn't cook too long. Let me show you how to dip them.", "Mấy món này không được nấu lâu, để tôi chỉ cách nhúng."],
      ok: ["对，拿着筷子上下涮，十几秒就熟。", "Right, hold them with chopsticks and dip up and down; ten-odd seconds and they're done.", "Đúng, cầm đũa nhúng lên xuống, hơn mười giây là chín."],
      say: [["好啊，毛肚怎么涮？", "Great, how do I dip tripe?", "Được, sách bò nhúng thế nào?", "colloquial"], ["请问鸭肠要煮多久？", "Excuse me, how long does duck intestine take?", "Xin hỏi ruột vịt nấu bao lâu?", "polite"], ["七上八下是怎么涮？", "How do you do 'seven up, eight down'?", "Bảy lên tám xuống là nhúng thế nào?", "direct"]],
    },
  ],
  "arc1-e5": [
    {
      npc: ["这是您的账单，请扫码看明细。", "Here's your bill. Scan the code for the details.", "Đây là hoá đơn, quét mã để xem chi tiết."],
      ok: ["没错，小料费每位十块，都在里面了。", "That's right. The sauce fee is ten yuan each, all included.", "Đúng rồi, phí nước chấm mười tệ mỗi người, đã tính vào rồi."],
      say: [["能帮我核对一下账单吗？", "Could you check the bill with me?", "Kiểm tra hoá đơn giúp tôi được không?", "polite"], ["一共是{total}块吧？", "{total} yuan altogether, right?", "Tổng cộng {total} tệ nhỉ?", "colloquial"], ["小料一个人多少钱？", "How much is the sauce per person?", "Nước chấm bao nhiêu tiền một người?", "direct"]],
    },
    {
      npc: ["您好，买单吗？扫一下这个码就行。", "Hi, paying? Just scan this code.", "Xin chào, thanh toán à? Quét mã này là được."],
      ok: ["对的，没问题，谢谢光临！", "That's right, all good. Thanks for coming!", "Đúng rồi, không vấn đề, cảm ơn đã ghé!"],
      say: [["麻烦你帮我看看账单。", "Could you look over the bill for me?", "Phiền bạn xem hoá đơn giúp tôi.", "polite"], ["总共{total}块，对不对？", "{total} yuan in total, right?", "Tổng {total} tệ, đúng không?", "direct"], ["小料费是按人算的吗？", "Is the sauce fee charged per person?", "Phí nước chấm tính theo đầu người à?", "detailed"]],
    },
  ],
  "arc2-e1": [
    {
      npc: ["哎呀，您一直在喝水，是不是太辣了？", "Oh, you keep drinking water. Is it too spicy?", "Ôi, anh/chị cứ uống nước mãi, cay quá à?"],
      ok: ["别急，我先给您拿杯豆浆，马上处理。", "Don't worry, let me get you some soy milk first and I'll sort it out.", "Đừng lo, tôi lấy ly sữa đậu nành trước, rồi xử lý ngay."],
      say: [["比我想的辣多了。", "It's way spicier than I thought.", "Cay hơn tôi nghĩ nhiều.", "colloquial"], ["太辣了，能给我点水吗？", "Too spicy. Could I have some water?", "Cay quá, cho tôi ít nước được không?", "polite"], ["是啊，辣得我受不了了。", "Yes, it's so hot I can't stand it.", "Đúng vậy, cay đến mức tôi chịu không nổi.", "detailed"]],
    },
    {
      npc: ["这个锅底是不是有点辣？", "Is this broth a bit too hot?", "Nước lẩu này có hơi cay không?"],
      ok: ["我明白了，马上帮您想办法。", "I see, I'll find a solution right away.", "Tôi hiểu rồi, tìm cách giúp anh/chị ngay."],
      say: [["这个锅底太辣了，跟我想的不一样。", "This broth is too hot, not what I expected.", "Nước lẩu này cay quá, khác với tôi nghĩ.", "detailed"], ["辣死了！有冰水吗？", "It's burning! Any iced water?", "Cay chết mất! Có nước đá không?", "colloquial"], ["有点受不了，太辣了。", "I can barely handle it. Too spicy.", "Hơi chịu không nổi, cay quá.", "direct"]],
    },
  ],
  "arc2-e2": [
    {
      npc: ["您平时吃辣吃到什么程度？", "How spicy do you usually go?", "Bình thường anh/chị ăn cay đến mức nào?"],
      ok: ["好，那我们换个辣度低的。", "OK, then let's switch to something less spicy.", "Được, vậy đổi loại ít cay hơn."],
      say: [["这么辣的我真吃不了。", "I really can't eat it this spicy.", "Cay thế này tôi thật sự ăn không nổi.", "direct"], ["我一般只能吃微辣。", "I can usually only handle mild.", "Tôi thường chỉ ăn được cay nhẹ.", "detailed"], ["朋友没问题，我不太行。", "My friend's fine, but I'm not.", "Bạn tôi không sao, tôi thì không ổn lắm.", "colloquial"]],
    },
    {
      npc: ["是锅底点错了，还是您不太吃辣？", "Did we get the broth wrong, or do you not really eat spicy food?", "Gọi nhầm nước lẩu, hay anh/chị không ăn cay lắm?"],
      ok: ["明白，我们来调整。", "Understood, we'll adjust it.", "Hiểu rồi, chúng tôi sẽ điều chỉnh."],
      say: [["不好意思，我不太能吃辣。", "Sorry, I'm not great with spicy food.", "Xin lỗi, tôi không ăn cay giỏi.", "polite"], ["我只吃微辣的。", "I only eat mild.", "Tôi chỉ ăn cay nhẹ.", "direct"], ["我朋友爱吃辣，我不行。", "My friend loves spicy food; I can't.", "Bạn tôi thích ăn cay, tôi thì không.", "colloquial"]],
    },
  ],
  "arc2-e3": [
    {
      npc: ["有几个办法：加清汤，或者换锅底。", "There are a few options: add clear broth, or swap the broth.", "Có vài cách: thêm nước trong, hoặc đổi nước lẩu."],
      ok: ["好的，我先给您加点清汤。", "OK, I'll add some clear broth first.", "Vâng, tôi thêm ít nước trong trước."],
      say: [["能不能想个办法？", "Can you think of something?", "Có thể nghĩ cách nào không?", "colloquial"], ["换成番茄锅行吗？", "Can we change to tomato broth?", "Đổi sang lẩu cà chua được không?", "direct"], ["麻烦加点清汤，冲淡一点。", "Please add some clear broth to dilute it.", "Phiền thêm chút nước trong cho loãng.", "polite"]],
    },
    {
      npc: ["您看怎么处理比较好？", "How would you like us to handle it?", "Anh/chị thấy xử lý thế nào thì tốt?"],
      ok: ["好的，马上安排。", "OK, I'll arrange it right away.", "Vâng, sắp xếp ngay."],
      say: [["有什么办法能不那么辣？", "Is there a way to make it less spicy?", "Có cách nào cho bớt cay không?", "detailed"], ["我们想换番茄锅。", "We'd like to switch to tomato broth.", "Chúng tôi muốn đổi sang lẩu cà chua.", "direct"], ["加点清汤可以吗？", "Could you add some clear broth?", "Thêm chút nước trong được không?", "polite"]],
    },
  ],
  "arc2-e4": [
    {
      npc: ["换成番茄锅的话，我现在去准备。", "If you're switching to tomato, I'll go and get it ready now.", "Nếu đổi sang lẩu cà chua, tôi đi chuẩn bị ngay."],
      ok: ["这次免费，大概五分钟。", "This one's free, about five minutes.", "Lần này miễn phí, khoảng năm phút."],
      say: [["换锅底要加钱吗？", "Does swapping the broth cost extra?", "Đổi nước lẩu có phải trả thêm không?", "direct"], ["大概要等几分钟？", "Roughly how many minutes' wait?", "Khoảng phải đợi mấy phút?", "polite"], ["行，换吧。", "OK, swap it.", "Được, đổi đi.", "colloquial"]],
    },
    {
      npc: ["番茄锅不辣，给您换一个吧？", "Tomato broth isn't spicy. Shall we swap it for you?", "Lẩu cà chua không cay, đổi cho anh/chị nhé?"],
      ok: ["不收费，马上就好。", "No charge, it'll be ready in no time.", "Không tính phí, xong ngay."],
      say: [["换锅底的话，要另外付钱吗？", "If we swap the broth, do we pay extra?", "Nếu đổi nước lẩu thì có phải trả thêm không?", "detailed"], ["换要多长时间？", "How long does a swap take?", "Đổi mất bao lâu?", "direct"], ["好啊，那就麻烦你了。", "Great, thanks for the trouble.", "Được, vậy phiền bạn nhé.", "polite"]],
    },
  ],
  "arc2-e5": [
    {
      npc: ["番茄锅给您换好了，尝尝看。", "Your tomato broth's all set. Have a taste.", "Lẩu cà chua đã đổi xong, nếm thử xem."],
      ok: ["放心，番茄锅一点不辣。", "Don't worry, the tomato broth isn't spicy at all.", "Yên tâm, lẩu cà chua không cay chút nào."],
      say: [["能再帮我确认一下吗？", "Could you double-check it for me?", "Xác nhận lại giúp tôi được không?", "polite"], ["这个不辣，对吧？", "This one's not spicy, right?", "Cái này không cay, đúng không?", "colloquial"], ["太好了，谢谢！", "Great, thanks!", "Tốt quá, cảm ơn!", "warm"]],
    },
    {
      npc: ["新锅底到了，小心烫。", "The new broth is here. Careful, it's hot.", "Nồi mới tới rồi, cẩn thận nóng."],
      ok: ["对，是番茄锅，不辣的，吃得开心！", "Yes, it's tomato broth, not spicy. Enjoy!", "Đúng, là lẩu cà chua, không cay, ăn ngon miệng nhé!"],
      say: [["麻烦确认一下，是番茄锅吧？", "Just to confirm: this is the tomato broth, right?", "Phiền xác nhận chút, là lẩu cà chua phải không?", "polite"], ["这次不辣了吧？", "It's not spicy this time, right?", "Lần này không cay nữa chứ?", "colloquial"], ["谢谢，服务真好！", "Thanks, great service!", "Cảm ơn, phục vụ tốt quá!", "warm"]],
    },
  ],
};
