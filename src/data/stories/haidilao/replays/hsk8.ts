import type { ReplaySrc } from "@/data/story/author";

/** HSK 8 replay paraphrases: formal problem-solving, face-saving and firm requests. */
export const HDL_R8: ReplaySrc = {
  "arc1-e1": [
    {
      npc: ["抱歉，今晚的包间名单里没有您的名字。", "Sorry, your name isn't on tonight's private-room list.", "Xin lỗi, danh sách phòng riêng tối nay không có tên anh/chị."],
      ok: ["查到了，是日期登记错了，我这就处理。", "Found it: the date was logged wrong. I'll handle it now.", "Tìm thấy rồi, ghi sai ngày, tôi xử lý ngay."],
      say: [["包间是上周订好的，麻烦您再查一遍。", "The room was booked last week. Please check once more.", "Phòng đã đặt từ tuần trước, phiền chị tra lại một lượt.", "polite"], ["订的人姓王，手机后四位六八八八。", "Booked under Wang, last four digits 6888.", "Người đặt họ Vương, bốn số cuối 6888.", "detailed"], ["这是怎么回事？", "What's going on here?", "Chuyện này là sao?", "direct"]],
    },
    {
      npc: ["不好意思，系统显示今晚包间没有预订记录。", "Sorry, the system shows no private-room booking tonight.", "Xin lỗi, hệ thống hiển thị tối nay không có đặt phòng riêng."],
      ok: ["找到了，日期录错了，非常抱歉。", "Found it. The date was entered wrong. I'm very sorry.", "Tìm thấy rồi, nhập sai ngày, thành thật xin lỗi."],
      say: [["我们一周前就订了，能否再核实一下？", "We booked a week ago. Could you verify again?", "Chúng tôi đặt từ một tuần trước, có thể xác minh lại không?", "formal"], ["预订用的是王先生的名字，尾号六八八八。", "It's under Mr Wang, number ending 6888.", "Đặt bằng tên anh Vương, số đuôi 6888.", "detailed"], ["你们这是怎么搞的？", "How did you manage this?", "Các chị làm sao thế này?", "colloquial"]],
    },
  ],
  "arc1-e2": [
    {
      npc: ["我是值班经理。今晚包间确实满了，非常抱歉。", "I'm the duty manager. The private rooms really are full tonight. I'm very sorry.", "Tôi là quản lý ca. Tối nay phòng riêng thật sự kín, thành thật xin lỗi."],
      ok: ["我给您留靠窗带屏风的位置，安静也体面。", "I'll hold the screened window table for you: quiet and presentable.", "Tôi giữ bàn cạnh cửa sổ có bình phong, yên tĩnh và tươm tất."],
      say: [["没有包间的话，大厅能找个安静的角落吗？", "Without a private room, could we find a quiet corner in the hall?", "Không có phòng riêng thì sảnh có góc nào yên tĩnh không?", "polite"], ["客户马上到，请尽快帮我们安排。", "Our client is about to arrive; please arrange it quickly.", "Khách hàng sắp tới, xin sắp xếp nhanh giúp chúng tôi.", "formal"], ["没包间我们就换一家。", "No private room, we'll go elsewhere.", "Không có phòng riêng thì chúng tôi đổi quán.", "direct"]],
    },
    {
      npc: ["包间今天全订出去了，我们想办法补救。", "The private rooms are all taken today; let us make it up to you.", "Phòng riêng hôm nay kín hết, chúng tôi sẽ tìm cách bù đắp."],
      ok: ["窗边屏风位给您，相对独立。", "The screened window spot is yours; it's fairly private.", "Bàn bình phong cạnh cửa sổ dành cho anh/chị, khá riêng tư."],
      say: [["那大厅里有没有相对安静的位置？", "Then is there a relatively quiet spot in the hall?", "Vậy sảnh có chỗ nào tương đối yên tĩnh không?", "direct"], ["客人马上就到了，还请抓紧。", "Our guest is almost here; please hurry.", "Khách sắp tới rồi, mong nhanh tay giúp.", "formal"], ["没包间就算了，我们走。", "Forget it without a room; we're off.", "Không có phòng thì thôi, chúng tôi đi.", "colloquial"]],
    },
  ],
  "arc1-e3": [
    {
      npc: ["欢迎！今天是陪客户吃饭吧？", "Welcome! Hosting a client tonight?", "Chào mừng! Hôm nay tiếp khách ạ?"],
      ok: ["我建议清汤配虾滑、肥牛，再教客人涮毛肚。", "I'd suggest clear broth with shrimp paste and beef, and I'll teach your guest to dip tripe.", "Tôi gợi ý nước trong với tôm viên, bò, rồi hướng dẫn khách nhúng sách bò."],
      say: [["这位是贵客，第一次吃火锅，还请多关照。", "This is our honoured guest, his first hotpot. Please take good care of him.", "Đây là khách quý, lần đầu ăn lẩu, mong anh chiếu cố.", "formal"], ["有没有既有特色又不太辣的菜？", "Anything distinctive but not too spicy?", "Có món vừa đặc sắc vừa không quá cay không?", "direct"], ["你跟客人讲讲怎么吃，我们谈点事。", "Tell our guest how to eat it; we've got things to discuss.", "Anh nói cho khách cách ăn nhé, chúng tôi bàn chút việc.", "colloquial"]],
    },
    {
      npc: ["几位晚上好，客人是第一次来吗？", "Good evening. Is your guest here for the first time?", "Chào buổi tối, khách lần đầu tới à?"],
      ok: ["放心，我会一道一道介绍。", "Don't worry, I'll introduce each dish.", "Yên tâm, tôi sẽ giới thiệu từng món."],
      say: [["对，是我们的重要客户，麻烦您用心照顾。", "Yes, he's an important client. Please look after him carefully.", "Vâng, là khách hàng quan trọng, phiền anh chăm sóc chu đáo.", "polite"], ["能推荐几道招牌、口味温和的菜吗？", "Could you recommend some signature dishes with gentle flavours?", "Gợi ý vài món đặc trưng, vị dịu được không?", "polite"], ["你给他介绍，我们先聊正事。", "You introduce things to him; we'll get down to business.", "Anh giới thiệu cho ông ấy, chúng tôi bàn chuyện chính trước.", "direct"]],
    },
  ],
  "arc1-e4": [
    {
      npc: ["抱歉，后厨今晚订单太多。", "Sorry, the kitchen is swamped tonight.", "Xin lỗi, tối nay bếp quá nhiều đơn."],
      ok: ["我去后厨催，备好的先给您上。", "I'll chase the kitchen and bring what's ready first.", "Tôi vào bếp giục, món nào xong mang lên trước."],
      say: [["我们等了快二十分钟了，能帮忙催一下吗？", "We've waited nearly twenty minutes. Could you chase it?", "Chúng tôi đợi gần hai mươi phút rồi, giục giúp được không?", "polite"], ["锅早就开了，先上几样也好。", "The pot's been boiling for ages; even a few dishes first would help.", "Nồi sôi từ lâu rồi, lên trước vài món cũng được.", "colloquial"], ["再等下去，这顿饭就不用吃了。", "If we wait any longer, there's no point eating.", "Đợi thêm nữa thì khỏi ăn bữa này.", "direct"]],
    },
    {
      npc: ["菜还没上齐，实在抱歉。", "The dishes aren't all out yet. Truly sorry.", "Món chưa lên đủ, thật xin lỗi."],
      ok: ["马上，先上已经备好的。", "Right away, starting with what's ready.", "Ngay đây, mang trước món đã chuẩn bị."],
      say: [["二十分钟了，还请帮我们催一催。", "It's been twenty minutes; please hurry it along for us.", "Đã hai mươi phút rồi, mong giục giúp chúng tôi.", "formal"], ["能不能先上几道，客户在等。", "Could a few dishes come first? Our client's waiting.", "Lên trước vài món được không, khách đang đợi.", "direct"], ["再不来我可不付钱了。", "If it doesn't come, I'm not paying.", "Không tới nữa thì tôi không trả tiền đâu.", "colloquial"]],
    },
  ],
  "arc1-e5": [
    {
      npc: ["今天的情况我都清楚了，给您添麻烦了。", "I know everything that happened today. Sorry for the trouble.", "Tình hình hôm nay tôi đã rõ, làm phiền anh/chị rồi."],
      ok: ["理解。后面的菜我亲自跟，再送一份虾滑。", "I understand. I'll handle the rest myself and add a shrimp paste on us.", "Tôi hiểu. Món còn lại tôi đích thân theo, tặng thêm một phần tôm viên."],
      say: [["今天这安排让我们很被动，希望您体谅。", "Today's arrangements left us in an awkward spot. I hope you understand.", "Sắp xếp hôm nay khiến chúng tôi rất bị động, mong chị thông cảm.", "formal"], ["我不是来投诉的，只希望接下来顺利点。", "I'm not here to complain; I just hope the rest goes smoothly.", "Tôi không tới khiếu nại, chỉ mong phần sau suôn sẻ.", "polite"], ["你们是怎么管理的？", "How is this place managed?", "Các chị quản lý kiểu gì vậy?", "direct"]],
    },
    {
      npc: ["您好，我是值班经理，听说今晚不太顺利。", "Hello, I'm the duty manager. I hear tonight hasn't gone smoothly.", "Xin chào, tôi là quản lý ca, nghe nói tối nay không suôn sẻ."],
      ok: ["非常抱歉，剩下的我亲自盯，送您一份招牌菜。", "I'm very sorry. I'll oversee the rest personally and send a signature dish on us.", "Thành thật xin lỗi, phần còn lại tôi đích thân theo, tặng một món đặc trưng."],
      say: [["说实话，今天让我们挺尴尬的，希望理解。", "Honestly, today's been quite embarrassing for us. I hope you understand.", "Nói thật, hôm nay khiến chúng tôi khá ngại, mong chị hiểu.", "detailed"], ["不是投诉，就是希望后面别再出岔子。", "It's not a complaint; I just hope nothing else goes wrong.", "Không phải khiếu nại, chỉ mong phía sau đừng trục trặc nữa.", "colloquial"], ["经理是怎么当的？", "What kind of manager are you?", "Quản lý kiểu gì vậy?", "direct"]],
    },
  ],
  "arc1-e6": [
    {
      npc: ["给客人看看捞面表演怎么样？", "How about showing your guest the noodle dance?", "Cho khách xem múa mì thế nào?"],
      ok: ["好嘞！两米长的面，请王总先尝。", "Here we go! A two-metre noodle. Mr Wang, please try first.", "Được luôn! Sợi mì dài hai mét, mời ông Vương nếm trước."],
      say: [["王总，这个捞面表演是这里的一绝。", "Mr Wang, this noodle dance is something special here.", "Ông Vương, màn múa mì này là đặc sắc ở đây.", "formal"], ["那给我们来一份捞面吧。", "Then let's have the noodle dance.", "Vậy cho chúng tôi một phần mì kéo.", "colloquial"], ["表演不用了，菜快点上。", "No show needed, just hurry the food.", "Không cần biểu diễn, mau lên món.", "direct"]],
    },
    {
      npc: ["师傅有空，可以来一段捞面表演。", "The noodle chef is free and can do a noodle dance.", "Thầy múa mì đang rảnh, có thể biểu diễn một đoạn."],
      ok: ["好！面拉好了，请贵宾先尝。", "Great! The noodle's ready; our honoured guest tastes first.", "Hay! Mì kéo xong rồi, mời khách quý nếm trước."],
      say: [["王总您看，这可是海底捞的招牌表演。", "Look, Mr Wang, this is Haidilao's signature show.", "Ông Vương xem, đây là tiết mục đặc trưng của Haidilao.", "warm"], ["麻烦也给我们这桌安排一份。", "Please arrange one for our table too.", "Phiền sắp xếp cho bàn chúng tôi một phần.", "polite"], ["别表演了，先上菜。", "Skip the show; food first.", "Đừng biểu diễn nữa, lên món trước.", "colloquial"]],
    },
  ],
  "arc1-e7": [
    {
      npc: ["今天有些地方没做好，请多包涵。怎么付款？", "We fell short in places today; please bear with us. How will you pay?", "Hôm nay có chỗ làm chưa tốt, mong lượng thứ. Thanh toán thế nào ạ?"],
      ok: ["发票抬头填好了，这份小礼物送给客人。", "The invoice header's filled in, and this little gift is for your guest.", "Tên hoá đơn đã điền, món quà nhỏ này tặng khách."],
      say: [["请开公司抬头的发票。", "Please make the invoice out to the company.", "Xin xuất hoá đơn ghi tên công ty.", "polite"], ["虽然有点小波折，后面服务很到位，谢谢。", "There were a few bumps, but the service afterwards was spot on. Thanks.", "Dù có chút trục trặc, phục vụ sau đó rất chu đáo, cảm ơn.", "warm"], ["发票随便开就行。", "Any invoice will do.", "Hoá đơn xuất sao cũng được.", "colloquial"]],
    },
    {
      npc: ["今晚让您受累了。需要开发票吗？", "Sorry you had a rough evening. Do you need an invoice?", "Tối nay làm anh/chị vất vả rồi. Cần xuất hoá đơn không?"],
      ok: ["好的，都办好了，祝您生意顺利。", "All done. Wishing you every success in business.", "Vâng, xong hết rồi, chúc làm ăn thuận lợi."],
      say: [["需要，抬头写我们公司。", "Yes, with our company name on it.", "Cần, ghi tên công ty chúng tôi.", "direct"], ["今天有插曲，不过后来照顾得很周到，谢谢你们。", "There was a hiccup, but you looked after us well afterwards. Thank you.", "Hôm nay có sự cố, nhưng sau đó chăm sóc rất chu đáo, cảm ơn các bạn.", "formal"], ["随便开一张吧。", "Just make one out.", "Xuất đại một tờ đi.", "direct"]],
    },
  ],
  "arc2-e1": [
    {
      npc: ["菜品还满意吗？", "Are you happy with the dishes?", "Món ăn có vừa ý không?"],
      ok: ["确实不对劲，我先撤下去。", "Something's definitely wrong. I'll take it away first.", "Đúng là có vấn đề, tôi dọn xuống trước."],
      say: [["不好意思，这盘虾滑吃着不太对。", "Excuse me, this shrimp paste doesn't taste right.", "Xin lỗi, đĩa tôm viên này ăn không ổn lắm.", "polite"], ["这个闻着有股酸味，您帮忙看看？", "This has a sour smell. Could you take a look?", "Món này có mùi chua, anh xem giúp?", "detailed"], ["这东西坏了吧？吃坏了谁负责？", "This has gone off, hasn't it? Who's responsible if we get sick?", "Thứ này hỏng rồi phải không? Ăn bệnh thì ai chịu?", "direct"]],
    },
    {
      npc: ["请问菜品有什么问题吗？", "Is there a problem with the food?", "Xin hỏi món ăn có vấn đề gì không?"],
      ok: ["抱歉，我马上把这盘撤掉。", "Sorry, I'll take this plate away right now.", "Xin lỗi, tôi dọn đĩa này ngay."],
      say: [["这份虾滑的味道恐怕有问题。", "I'm afraid this shrimp paste tastes off.", "E là vị phần tôm viên này có vấn đề.", "formal"], ["这个有点酸味，能帮我闻闻吗？", "This smells a bit sour. Could you smell it for me?", "Món này hơi có mùi chua, ngửi giúp tôi được không?", "polite"], ["菜都坏了还端上来？", "You served this when it's gone off?", "Đồ hỏng rồi mà còn mang lên?", "colloquial"]],
    },
  ],
  "arc2-e2": [
    {
      npc: ["请您说说具体情况，我好处理。", "Please tell me exactly what happened so I can deal with it.", "Anh/chị nói cụ thể tình hình để tôi xử lý."],
      ok: ["明白，先给您朋友倒杯温水，经理马上来。", "Understood. Warm water for your friend first; the supervisor's on her way.", "Hiểu rồi, rót nước ấm cho bạn anh/chị trước, quản lý tới ngay."],
      say: [["已经吃了几个，有个朋友胃不太舒服。", "We'd eaten a few, and one friend's stomach is uncomfortable.", "Đã ăn vài viên, một người bạn hơi khó chịu dạ dày.", "detailed"], ["这件事希望你们认真对待。", "I'd like you to take this seriously.", "Mong các anh xem trọng chuyện này.", "formal"], ["算了，跟你说也没用。", "Forget it, telling you is pointless.", "Thôi, nói với anh cũng vô ích.", "colloquial"]],
    },
    {
      npc: ["是哪里不舒服吗？", "Is someone feeling unwell?", "Có ai thấy khó chịu không?"],
      ok: ["我先拿温水来，马上请经理处理。", "I'll bring warm water and get the supervisor to handle it.", "Tôi mang nước ấm, mời quản lý xử lý ngay."],
      say: [["我们吃了几个，一位朋友有点反胃。", "We ate a few, and one friend feels a bit queasy.", "Chúng tôi ăn vài viên, một người bạn hơi buồn nôn.", "direct"], ["请你们重视一下这个问题。", "Please give this problem proper attention.", "Mong các anh coi trọng vấn đề này.", "polite"], ["说了也白说。", "No point saying anything.", "Nói cũng như không.", "colloquial"]],
    },
  ],
  "arc2-e3": [
    {
      npc: ["我是值班经理，初步查了一下，可能是解冻太久。", "I'm the duty manager. A first check suggests it was thawed too long.", "Tôi là quản lý ca, kiểm tra sơ bộ có thể do rã đông quá lâu."],
      ok: ["是后厨把关不严，这批已经全部撤了。", "The kitchen's checks were lax; the whole batch has been withdrawn.", "Bếp kiểm soát không chặt, lô này đã rút hết."],
      say: [["出错难免，我更关心怎么处理。", "Mistakes happen; I'm more concerned about how it's handled.", "Sai sót khó tránh, tôi quan tâm hơn là xử lý thế nào.", "formal"], ["具体是哪一步出了问题？", "Which step exactly went wrong?", "Cụ thể là bước nào xảy ra vấn đề?", "direct"], ["解释就免了。", "Spare me the explanations.", "Khỏi giải thích.", "colloquial"]],
    },
    {
      npc: ["我们查到原因了，是这批虾滑放太久了。", "We've found the cause: this batch of shrimp paste sat too long.", "Chúng tôi tìm ra nguyên nhân, lô tôm viên này để quá lâu."],
      ok: ["这是我们的责任，同批的都下架了。", "It's our responsibility; the whole batch is off the menu.", "Đây là trách nhiệm của chúng tôi, cả lô đã gỡ khỏi thực đơn."],
      say: [["谁都会出错，关键看后续怎么办。", "Everyone makes mistakes; what counts is the follow-up.", "Ai cũng có lúc sai, quan trọng là xử lý sau đó.", "detailed"], ["能说说是哪个环节的问题吗？", "Could you say which stage the problem was at?", "Có thể nói vấn đề ở khâu nào không?", "polite"], ["不用解释了。", "No need to explain.", "Không cần giải thích.", "direct"]],
    },
  ],
  "arc2-e4": [
    {
      npc: ["这件事您希望我们怎么弥补？", "How would you like us to make this right?", "Chuyện này anh/chị muốn chúng tôi bù đắp thế nào?"],
      ok: ["应该的，这道菜退，就医费用我们出。", "Of course. That dish is refunded, and we'll pay any medical costs.", "Đó là trách nhiệm, món này hoàn, chi phí khám bệnh chúng tôi trả."],
      say: [["这道菜请退掉，也请关注一下我朋友。", "Please refund that dish and keep an eye on my friend.", "Xin hoàn món này, và để ý giúp bạn tôi.", "polite"], ["万一要去医院，希望你们负责到底。", "If a hospital visit is needed, we expect you to see it through.", "Lỡ phải đi viện, mong các chị chịu trách nhiệm tới cùng.", "formal"], ["全部免单，不然我发朋友圈。", "Everything free, or I'm posting it on WeChat.", "Miễn phí hết, không thì tôi đăng lên WeChat.", "colloquial"]],
    },
    {
      npc: ["您有什么要求，可以直接跟我说。", "Whatever you need, tell me directly.", "Anh/chị có yêu cầu gì cứ nói thẳng với tôi."],
      ok: ["没问题，菜退掉，医药费我们负责。", "No problem. The dish is refunded and we'll cover the medical bills.", "Không vấn đề, món hoàn lại, tiền thuốc chúng tôi lo."],
      say: [["这道菜希望能退，朋友那边也请多留意。", "We'd like that dish refunded, and please watch over our friend.", "Mong hoàn món này, bên bạn tôi cũng xin để ý giúp.", "detailed"], ["如果需要看医生，费用应该由你们承担。", "If a doctor is needed, the cost should be on you.", "Nếu cần khám bác sĩ, chi phí nên do các chị chịu.", "direct"], ["不免单我就曝光你们。", "Comp it all or I'll expose you.", "Không miễn phí thì tôi bóc phốt các chị.", "direct"]],
    },
  ],
  "arc2-e5": [
    {
      npc: ["我们的方案是：整桌八折，另送一张代金券。", "Our offer: 20% off the whole table and a voucher.", "Phương án của chúng tôi: cả bàn giảm 20%, tặng thêm phiếu."],
      ok: ["谢谢体谅，后厨流程我们一定改进。", "Thanks for understanding. We'll definitely improve the kitchen process.", "Cảm ơn thông cảm, chúng tôi nhất định cải thiện quy trình bếp."],
      say: [["可以接受，感谢您的诚意。", "That's acceptable. Thank you for your good faith.", "Chấp nhận được, cảm ơn thiện chí của chị.", "formal"], ["券就免了，打个折就行。", "Skip the voucher; the discount's enough.", "Phiếu thì thôi, giảm giá là được.", "colloquial"], ["八折？有点少吧。", "20% off? That's a bit little.", "Giảm 20%? Hơi ít nhỉ.", "direct"]],
    },
    {
      npc: ["这样处理您看行不行：八折，加一张券。", "Would this work for you: 20% off plus a voucher?", "Xử lý thế này được không: giảm 20%, thêm một phiếu."],
      ok: ["多谢理解，今天让各位受累了。", "Thank you for understanding. Sorry for the ordeal tonight.", "Cảm ơn đã thông cảm, hôm nay làm phiền mọi người rồi."],
      say: [["行，这个处理我们认可。", "OK, we're fine with that.", "Được, cách xử lý này chúng tôi đồng ý.", "direct"], ["代金券不用了，打折就够了。", "No voucher needed; the discount is enough.", "Không cần phiếu, giảm giá là đủ.", "polite"], ["才打八折，说不过去吧。", "Just 20% off? That hardly seems fair.", "Chỉ giảm 20%, nói sao cho qua?", "colloquial"]],
    },
  ],
  "arc2-e6": [
    {
      npc: ["这是改好的账单，您过目。", "Here's the revised bill for you to look over.", "Đây là hoá đơn đã sửa, mời anh/chị xem."],
      ok: ["没错，虾滑退了，八折在退菜后算。", "That's right: shrimp paste refunded, 20% after the refund.", "Đúng vậy, tôm viên đã hoàn, giảm 20% tính sau khi hoàn."],
      say: [["虾滑那项删了吗？", "Has the shrimp paste line been deleted?", "Dòng tôm viên đã xoá chưa?", "direct"], ["八折是在退菜后打的，对吧？", "The 20% comes after the refund, right?", "Giảm 20% là sau khi hoàn món, đúng không?", "detailed"], ["不看了，直接付。", "I won't look; just let me pay.", "Không xem nữa, trả luôn.", "colloquial"]],
    },
    {
      npc: ["经理交代过了，这是新的账单。", "The supervisor briefed me; here's the new bill.", "Quản lý đã dặn rồi, đây là hoá đơn mới."],
      ok: ["对，都按经理说的处理了。", "Yes, it's all done as the supervisor said.", "Vâng, đều xử lý theo lời quản lý."],
      say: [["请问虾滑已经退掉了吗？", "Excuse me, has the shrimp paste been refunded?", "Xin hỏi tôm viên đã hoàn chưa?", "polite"], ["折扣是按退菜后的金额算吧？", "The discount is on the post-refund amount, right?", "Giảm giá tính trên số tiền sau khi hoàn món nhỉ?", "direct"], ["直接扫码吧。", "I'll just scan.", "Quét mã luôn đi.", "direct"]],
    },
  ],
  "arc2-e7": [
    {
      npc: ["如果方便，给我们提点意见吧。", "If you don't mind, give us some feedback.", "Nếu tiện, góp ý cho chúng tôi nhé."],
      ok: ["感谢建议，一定转达后厨。慢走！", "Thanks for the suggestion; we'll pass it on. Take care!", "Cảm ơn góp ý, nhất định chuyển cho bếp. Đi cẩn thận!"],
      say: [["虽然出了问题，但处理得及时，我会客观评价。", "There was a problem, but it was handled promptly; I'll review it fairly.", "Dù có sự cố nhưng xử lý kịp thời, tôi sẽ đánh giá khách quan.", "formal"], ["建议后厨把食材检查做得更严一些。", "I'd suggest the kitchen be stricter about checking ingredients.", "Đề nghị bếp kiểm tra nguyên liệu nghiêm ngặt hơn.", "polite"], ["差评是肯定的。", "A bad review is guaranteed.", "Chắc chắn đánh giá xấu.", "direct"]],
    },
    {
      npc: ["扫这个码可以写评价，谢谢您。", "Scan this to write a review. Thank you.", "Quét mã này để viết đánh giá, cảm ơn anh/chị."],
      ok: ["您的话我们记下了，欢迎再来监督。", "We've taken your words on board; come back and hold us to it.", "Lời anh/chị chúng tôi ghi nhận, mời quay lại giám sát."],
      say: [["有问题，但态度很好，我会如实写。", "There was a problem, but your attitude was good; I'll write it honestly.", "Có vấn đề, nhưng thái độ tốt, tôi sẽ viết đúng sự thật.", "detailed"], ["希望以后食材能多检查几遍。", "I hope ingredients get checked more thoroughly in future.", "Mong sau này nguyên liệu được kiểm tra kỹ hơn.", "polite"], ["我要写差评。", "I'm writing a bad review.", "Tôi sẽ viết đánh giá xấu.", "direct"]],
    },
  ],
};
