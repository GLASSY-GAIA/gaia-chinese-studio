import type { ReplaySrc } from "@/data/story/author";

/** HSK 5 replay paraphrases: natural group talk, negotiating waits and the bill. */
export const HDL_R5: ReplaySrc = {
  "arc1-e1": [
    {
      npc: ["人多口味杂，大家能吃辣吗？", "Big groups have mixed tastes. Can everyone eat spicy food?", "Đông người khẩu vị khác nhau, mọi người ăn cay được không?"],
      ok: ["明白，那我们找个大家都能接受的。", "Got it, let's find something everyone's happy with.", "Hiểu rồi, mình tìm loại mà ai cũng chấp nhận được."],
      say: [["我们的口味差别挺大的。", "Our tastes differ quite a lot.", "Khẩu vị của chúng tôi khác nhau khá nhiều.", "direct"], ["有的爱吃辣，有的一点辣都不碰。", "Some love spicy food, some won't touch it at all.", "Có người mê cay, có người không đụng tí cay nào.", "colloquial"], ["我们五个，多数人怕辣。", "Five of us, and most are scared of spice.", "Chúng tôi năm người, đa số sợ cay.", "detailed"]],
    },
    {
      npc: ["五位是吧？先说说大家的口味吧。", "Five of you, right? Tell me about everyone's tastes first.", "Năm người nhỉ? Nói trước khẩu vị của mọi người đi."],
      ok: ["好，锅底就按这个来配。", "OK, we'll match the broth to that.", "Được, phối nước lẩu theo vậy."],
      say: [["说实话，大家口味不太统一。", "Honestly, our tastes aren't very uniform.", "Nói thật, khẩu vị mọi người không thống nhất lắm.", "colloquial"], ["一半人能吃辣，一半人完全不行。", "Half of us can eat spicy food, half can't at all.", "Một nửa ăn cay được, một nửa hoàn toàn không.", "detailed"], ["我们大部分人都不太能吃辣。", "Most of us can't really handle spice.", "Phần lớn chúng tôi không ăn cay giỏi lắm.", "polite"]],
    },
  ],
  "arc1-e2": [
    {
      npc: ["要照顾到每个人，锅底得好好搭配。", "To keep everyone happy, the broths need to be paired well.", "Muốn hợp với mọi người thì nước lẩu phải phối khéo."],
      ok: ["那就四宫格，四种口味，不会有人吃不了。", "Then the four-grid pot: four flavours, so nobody's left out.", "Vậy nồi bốn ngăn, bốn vị, không ai phải nhịn."],
      say: [["你觉得怎么搭配大家都满意？", "What combination do you think would please everyone?", "Theo bạn phối thế nào thì ai cũng hài lòng?", "polite"], ["要不来个四宫格？", "How about a four-grid pot?", "Hay là lấy nồi bốn ngăn?", "colloquial"], ["麻辣、番茄、菌汤各来一格吧。", "One section each of mala, tomato and mushroom.", "Cay tê, cà chua, nấm mỗi thứ một ngăn đi.", "detailed"]],
    },
    {
      npc: ["五个人吃，建议选四宫格，选择多一点。", "For five, I'd suggest the four-grid pot. More choice.", "Năm người ăn thì nên chọn nồi bốn ngăn, nhiều lựa chọn hơn."],
      ok: ["好的，四宫格，马上给您上。", "OK, four-grid pot, coming right up.", "Vâng, nồi bốn ngăn, lên ngay."],
      say: [["有没有适合大家的组合？", "Is there a combination that suits everyone?", "Có cách kết hợp nào hợp với mọi người không?", "direct"], ["四宫格会不会更好？", "Would the four-grid pot be better?", "Nồi bốn ngăn có tốt hơn không?", "direct"], ["我们要麻辣、番茄和菌汤，行吗？", "We'd like mala, tomato and mushroom. Is that OK?", "Chúng tôi lấy cay tê, cà chua và nấm, được không?", "polite"]],
    },
  ],
  "arc1-e3": [
    {
      npc: ["菜可以先少点，吃着不够再加。", "You can start small and add more as you go.", "Món có thể gọi ít trước, ăn không đủ thì thêm."],
      ok: ["好的，第一轮先上这些。", "OK, these for the first round.", "Vâng, đợt đầu lên mấy món này."],
      say: [["这个先来两份，不够再说。", "Two of this to start; we'll see if it's enough.", "Món này lấy hai phần trước, không đủ rồi tính.", "colloquial"], ["先给我们上{dish}。", "Bring us {dish} first.", "Lên {dish} cho chúng tôi trước.", "direct"], ["{dish}都要大份的。", "Large portions of {dish}.", "{dish} đều lấy phần lớn.", "direct"]],
    },
    {
      npc: ["点好了吗？五个人的量我帮您估一下。", "Ready to order? I'll help you estimate for five.", "Gọi xong chưa? Tôi ước lượng giúp phần năm người nhé."],
      ok: ["这些差不多够了，不够随时叫我。", "That should be about right. Call me anytime if not.", "Chừng này gần đủ rồi, thiếu cứ gọi tôi."],
      say: [["这道菜要两份，吃完再加。", "Two of this dish; we'll add more after.", "Món này hai phần, ăn xong thì thêm.", "direct"], ["我们打算先点{dish}。", "We're planning to start with {dish}.", "Chúng tôi định gọi {dish} trước.", "detailed"], ["{dish}，麻烦都上大份。", "{dish}, large portions please.", "{dish}, phiền lên phần lớn hết.", "polite"]],
    },
  ],
  "arc1-e4": [
    {
      npc: ["点菜之前，大家有没有不能吃的？", "Before you order, is there anything anyone can't eat?", "Trước khi gọi món, mọi người có gì không ăn được không?"],
      ok: ["收到，我们会特别注意。", "Got it, we'll take special care.", "Đã nhận, chúng tôi sẽ đặc biệt chú ý."],
      say: [["我们有个朋友吃虾会过敏。", "One of our friends is allergic to shrimp.", "Một người bạn của chúng tôi ăn tôm bị dị ứng.", "detailed"], ["有人花生过敏，蘸料里别放花生。", "Someone's allergic to peanuts; no peanuts in the sauce.", "Có người dị ứng đậu phộng, nước chấm đừng cho đậu phộng.", "direct"], ["有人过敏，帮忙记一下。", "Someone has an allergy; please make a note.", "Có người bị dị ứng, ghi lại giúp nhé.", "colloquial"]],
    },
    {
      npc: ["有忌口的话一定要告诉我。", "If anyone has dietary restrictions, please tell me.", "Nếu có kiêng gì nhất định phải nói tôi biết."],
      ok: ["好的，已经写在订单上了。", "OK, it's written on the order.", "Vâng, đã ghi vào đơn rồi."],
      say: [["我们有人对虾过敏，麻烦注意一下。", "One of us is allergic to shrimp. Please be careful.", "Chúng tôi có người dị ứng tôm, phiền chú ý giúp.", "polite"], ["花生不行，有人过敏。", "No peanuts, someone's allergic.", "Đậu phộng thì không được, có người dị ứng.", "colloquial"], ["有人会过敏，能备注吗？", "Someone has allergies. Can you note it?", "Có người bị dị ứng, ghi chú được không?", "polite"]],
    },
  ],
  "arc1-e5": [
    {
      npc: ["吃得差不多了吗？要不要再加点菜？", "Nearly done? Want to add some more dishes?", "Ăn gần xong chưa? Có muốn gọi thêm món không?"],
      ok: ["好的，拉面马上来，还有表演哦！", "OK, the noodles are coming, with a show too!", "Vâng, mì sắp tới, còn có biểu diễn nữa!"],
      say: [["这几个菜一起加吧。", "Let's add these dishes together.", "Thêm mấy món này cùng lúc đi.", "colloquial"], ["加一份拉面，想看甩面！", "Add hand-pulled noodles; we want to see the noodle show!", "Thêm một phần mì kéo, muốn xem múa mì!", "warm"], ["再来土豆片和宽粉各一份。", "One more each of potato slices and wide noodles.", "Thêm mỗi thứ một phần khoai tây lát và miến dẹt.", "direct"]],
    },
    {
      npc: ["还有什么想吃的吗？现在加菜很快。", "Anything else you fancy? Add-ons come out fast now.", "Còn muốn ăn gì không? Giờ gọi thêm lên nhanh lắm."],
      ok: ["好嘞，马上给您安排！", "Right, I'll sort it out now!", "Được luôn, sắp xếp ngay!"],
      say: [["麻烦这几道一起加上。", "Please add these dishes together.", "Phiền thêm mấy món này cùng lúc.", "polite"], ["来份拉面吧，我们还没看过捞面表演。", "Let's get noodles. We've never seen the noodle show.", "Lấy một phần mì đi, chúng tôi chưa xem múa mì bao giờ.", "detailed"], ["土豆片、宽粉，再各要一份。", "Potato slices and wide noodles, one more each.", "Khoai tây lát, miến dẹt, thêm mỗi thứ một phần.", "direct"]],
    },
  ],
  "arc1-e6": [
    {
      npc: ["您好，这边结账。一起付还是分开付？", "Hi, checkout's here. Paying together or separately?", "Xin chào, thanh toán ở đây. Trả chung hay trả riêng?"],
      ok: ["没问题，每个人扫码付自己的就行。", "No problem, everyone can scan and pay their share.", "Không vấn đề, mỗi người quét mã trả phần mình là được."],
      say: [["先让我们看一下明细。", "Let us see the breakdown first.", "Cho chúng tôi xem chi tiết trước.", "polite"], ["总共{total}，能AA吗？", "{total} altogether. Can we split it?", "Tổng {total}, chia đều được không?", "colloquial"], ["今天我请客。", "It's my treat today.", "Hôm nay tôi mời.", "warm"]],
    },
    {
      npc: ["五位的账单在这里，您看一下。", "Here's the bill for the five of you. Take a look.", "Hoá đơn của năm người đây, anh/chị xem nhé."],
      ok: ["可以分开付，扫码选「AA」就行。", "You can split it: scan and choose 'split evenly'.", "Có thể trả riêng, quét mã chọn 'chia đều' là được."],
      say: [["我们先核对一下账单。", "We'll check the bill first.", "Chúng tôi kiểm tra hoá đơn trước.", "direct"], ["一共{total}块，可以各付各的吗？", "{total} yuan in total. Can we each pay our own?", "Tổng {total} tệ, mỗi người tự trả được không?", "polite"], ["别争了，我来付。", "Don't argue, I'll pay.", "Đừng giành nữa, để tôi trả.", "colloquial"]],
    },
  ],
  "arc2-e1": [
    {
      npc: ["您好，取号了吗？今天要排一会儿。", "Hi, have you taken a number? There's a bit of a queue today.", "Xin chào, lấy số chưa? Hôm nay phải xếp hàng một lúc."],
      ok: ["前面十二桌，估计四十分钟左右。", "Twelve tables ahead, roughly forty minutes.", "Phía trước mười hai bàn, ước chừng bốn mươi phút."],
      say: [["现在排队大概多长时间？", "How long is the queue now, roughly?", "Giờ xếp hàng khoảng bao lâu?", "direct"], ["我们前面还有多少桌？", "How many tables are ahead of us?", "Phía trước chúng tôi còn bao nhiêu bàn?", "direct"], ["得等挺久吧？", "It's going to be a long wait, huh?", "Chắc phải đợi lâu nhỉ?", "colloquial"]],
    },
    {
      npc: ["A三十二号，中桌，请拿好您的号。", "A32, medium table. Please keep your number.", "Số A32, bàn vừa, xin giữ số."],
      ok: ["还有十二桌，大约四十分钟。", "Twelve more tables, about forty minutes.", "Còn mười hai bàn, khoảng bốn mươi phút."],
      say: [["请问大概要等多久？", "Excuse me, about how long is the wait?", "Xin hỏi khoảng phải đợi bao lâu?", "polite"], ["前面排了几桌？", "How many tables are queued ahead?", "Phía trước xếp mấy bàn rồi?", "colloquial"], ["要等很长时间吗？", "Is it a long wait?", "Có phải đợi lâu không?", "direct"]],
    },
  ],
  "arc2-e2": [
    {
      npc: ["不好意思，号又往后排了一些。", "Sorry, your number's been pushed back a bit.", "Xin lỗi, số lại bị lùi về sau một chút."],
      ok: ["有几桌预订的客人到了，我们尽快安排。", "A few booked parties arrived. We'll seat you as soon as we can.", "Có mấy bàn đặt trước tới, chúng tôi sẽ sắp xếp sớm nhất."],
      say: [["怎么又要多等了？", "Why do we have to wait longer again?", "Sao lại phải đợi thêm nữa?", "colloquial"], ["之前说四十分钟，现在怎么变一个小时了？", "Earlier it was forty minutes. How is it an hour now?", "Lúc trước nói bốn mươi phút, sao giờ thành một tiếng?", "detailed"], ["我们还要等多久才轮到？", "How much longer until it's our turn?", "Chúng tôi còn phải đợi bao lâu mới tới lượt?", "direct"]],
    },
    {
      npc: ["真抱歉，等的时间比预计的长了。", "Really sorry, the wait is longer than expected.", "Thật xin lỗi, thời gian chờ lâu hơn dự kiến."],
      ok: ["主要是预订的客人先到了，请再稍等。", "Mainly because booked guests arrived first. Please bear with us.", "Chủ yếu là khách đặt trước tới trước, xin đợi thêm chút."],
      say: [["请问为什么时间变长了？", "Excuse me, why has the wait got longer?", "Xin hỏi sao thời gian lại dài hơn?", "polite"], ["说好的四十分钟，怎么成一小时了？", "It was supposed to be forty minutes. How did it become an hour?", "Đã nói bốn mươi phút, sao thành một tiếng rồi?", "colloquial"], ["还没轮到我们吗？", "Still not our turn?", "Vẫn chưa tới lượt chúng tôi à?", "direct"]],
    },
  ],
  "arc2-e3": [
    {
      npc: ["还要再等一段时间，您有什么需要吗？", "There's still a wait. Is there anything you need?", "Còn phải đợi một lúc, anh/chị cần gì không?"],
      ok: ["可以，扫码就能看到排队进度。", "Sure, scan the code to see the queue progress.", "Được, quét mã là xem được tiến độ hàng chờ."],
      say: [["快到的时候能提前说一声吗？", "Could you give us a heads-up when it's nearly our turn?", "Gần tới lượt có thể báo trước một tiếng không?", "polite"], ["我们出去逛逛，到号了能打个电话吗？", "We'll go for a stroll. Could you call when our number's up?", "Chúng tôi ra ngoài dạo, tới số gọi điện được không?", "detailed"], ["手机上能查排队吗？", "Can we check the queue on our phones?", "Trên điện thoại tra hàng chờ được không?", "direct"]],
    },
    {
      npc: ["等位区有小吃和饮料，您随意。", "There are snacks and drinks in the waiting area. Help yourselves.", "Khu chờ có đồ ăn vặt và đồ uống, cứ tự nhiên."],
      ok: ["没问题，小程序会提醒您。", "No problem, the mini-app will remind you.", "Không vấn đề, mini-app sẽ nhắc anh/chị."],
      say: [["能不能提前通知我们？", "Can you notify us in advance?", "Có thể báo trước cho chúng tôi không?", "direct"], ["我们想出去走一下，快到了打我电话行吗？", "We want to pop out. Could you ring me when we're close?", "Chúng tôi muốn ra ngoài một chút, gần tới gọi tôi được không?", "colloquial"], ["有没有手机上看排队的办法？", "Is there a way to follow the queue on a phone?", "Có cách nào xem hàng chờ trên điện thoại không?", "polite"]],
    },
  ],
  "arc2-e4": [
    {
      npc: ["人数有变化吗？", "Has your party size changed?", "Số người có thay đổi không?"],
      ok: ["好的，已经改成四位了，号不变。", "OK, changed to four. Your number stays the same.", "Vâng, đã sửa thành bốn người, số giữ nguyên."],
      say: [["有一位朋友临时有事来不了了。", "One friend has something come up and can't make it.", "Một người bạn đột xuất có việc không tới được.", "detailed"], ["改成四位，可以吗？", "Change it to four, is that OK?", "Đổi thành bốn người, được không?", "polite"], ["少一个人，还要重新排吗？", "One fewer. Do we need to queue again?", "Bớt một người, có phải xếp lại không?", "direct"]],
    },
    {
      npc: ["您好，A三十二号对吧？有什么变化吗？", "Hi, A32, right? Any changes?", "Xin chào, số A32 nhỉ? Có thay đổi gì không?"],
      ok: ["没问题，不用重新取号，改成四位就行。", "No problem, no new number needed; just four now.", "Không vấn đề, không cần lấy số mới, sửa thành bốn người là được."],
      say: [["我们一个人来不了了。", "One of us can't come.", "Chúng tôi có một người không tới được.", "direct"], ["现在四个人，麻烦帮我改一下。", "Four of us now. Please update it.", "Giờ bốn người, phiền sửa giúp tôi.", "polite"], ["少了一位，号还有效吗？", "One person fewer. Is our number still valid?", "Bớt một người, số còn hiệu lực không?", "detailed"]],
    },
  ],
  "arc2-e5": [
    {
      npc: ["A三十二号！A三十二号的客人请到前台！", "A32! Party A32, please come to the front desk!", "Số A32! Khách số A32 mời tới quầy lễ tân!"],
      ok: ["没关系，过号三桌以内还能安排，您来得正好。", "No problem, we can still seat you within three numbers. You're just in time.", "Không sao, qua số trong vòng ba bàn vẫn xếp được, anh/chị tới đúng lúc."],
      say: [["刚才叫的是我们吗？", "Was that us just now?", "Vừa gọi là chúng tôi à?", "colloquial"], ["过号了的话还能进吗？", "If we've missed our number, can we still go in?", "Nếu qua số rồi thì còn vào được không?", "direct"], ["我们是A三十二，刚才没听到。", "We're A32. We didn't hear it just now.", "Chúng tôi là A32, lúc nãy không nghe thấy.", "detailed"]],
    },
    {
      npc: ["刚才叫了A三十二号，没人答应。", "We just called A32, but nobody answered.", "Vừa gọi số A32 nhưng không ai trả lời."],
      ok: ["您正好赶上，三桌以内都可以给您安排。", "You've just made it. Within three numbers we can still seat you.", "Anh/chị vừa kịp, trong vòng ba bàn vẫn xếp được."],
      say: [["不好意思，是叫我们吗？", "Sorry, was that for us?", "Xin lỗi, là gọi chúng tôi à?", "polite"], ["错过了叫号，还能补上吗？", "We missed the call. Can we still get in?", "Lỡ gọi số rồi, còn bù được không?", "detailed"], ["A三十二！我们在这儿！", "A32! We're here!", "A32! Chúng tôi ở đây!", "colloquial"]],
    },
  ],
  "arc2-e6": [
    {
      npc: ["久等了！A三十二号，这边请。", "Thanks for waiting! A32, this way please.", "Để anh/chị đợi lâu! Số A32, mời đi lối này."],
      ok: ["十八号桌，用餐愉快！", "Table eighteen. Enjoy your meal!", "Bàn mười tám, chúc ngon miệng!"],
      say: [["终于可以入座了吗？", "Can we finally sit down?", "Cuối cùng cũng được vào chỗ rồi à?", "colloquial"], ["辛苦了，谢谢你们安排！", "Thanks for all your trouble arranging it!", "Vất vả rồi, cảm ơn đã sắp xếp!", "warm"], ["有靠窗的桌子吗？", "Is there a table by the window?", "Có bàn gần cửa sổ không?", "direct"]],
    },
    {
      npc: ["四位的桌子准备好了。", "Your table for four is ready.", "Bàn bốn người đã chuẩn bị xong."],
      ok: ["是的，请跟我来，十八号桌。", "Yes, please follow me, table eighteen.", "Vâng, mời theo tôi, bàn mười tám."],
      say: [["现在能带我们过去了吗？", "Can you take us over now?", "Giờ dẫn chúng tôi qua được chưa?", "direct"], ["太感谢了，等得值！", "Thanks so much, worth the wait!", "Cảm ơn nhiều, đợi cũng đáng!", "warm"], ["方便的话，想坐窗边。", "If possible, we'd like to sit by the window.", "Nếu tiện thì muốn ngồi cạnh cửa sổ.", "polite"]],
    },
  ],
};
