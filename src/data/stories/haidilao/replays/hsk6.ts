import type { ReplaySrc } from "@/data/story/author";

/** HSK 6 replay paraphrases: booking, group logistics, budget and a billing dispute. */
export const HDL_R6: ReplaySrc = {
  "arc1-e1": [
    {
      npc: ["您好，这里是海底捞春熙路店，订位吗？", "Hello, Haidilao Chunxi Road. Are you booking a table?", "Xin chào, Haidilao chi nhánh Xuân Hy đây, đặt bàn ạ?"],
      ok: ["好的，周六晚七点，八位，给您留好了。", "OK, Saturday at seven, eight people, it's reserved.", "Vâng, bảy giờ tối thứ Bảy, tám người, đã giữ chỗ."],
      say: [["对，想订一张八个人的桌子。", "Yes, I'd like to book a table for eight.", "Vâng, muốn đặt một bàn tám người.", "direct"], ["麻烦帮我订周六晚上七点，八位。", "Please book me Saturday at seven, eight people.", "Phiền đặt giúp tôi bảy giờ tối thứ Bảy, tám người.", "polite"], ["周六还有八人的大桌吗？", "Any big tables for eight left on Saturday?", "Thứ Bảy còn bàn lớn tám người không?", "colloquial"]],
    },
    {
      npc: ["海底捞您好！请问是订位还是咨询？", "Haidilao, hello! Booking or a question?", "Haidilao xin chào! Đặt bàn hay hỏi thông tin ạ?"],
      ok: ["没问题，已经帮您登记好了，周六见！", "No problem, you're all booked. See you Saturday!", "Không vấn đề, đã ghi nhận rồi, hẹn gặp thứ Bảy!"],
      say: [["订位。我们八个人，想订一桌。", "Booking. There are eight of us; we'd like a table.", "Đặt bàn. Chúng tôi tám người, muốn đặt một bàn.", "detailed"], ["周六七点，八位，还有位置吗？", "Saturday at seven, eight people, any space?", "Thứ Bảy bảy giờ, tám người, còn chỗ không?", "direct"], ["周六有能坐八个人的桌子吗？", "Is there a table that seats eight on Saturday?", "Thứ Bảy có bàn ngồi được tám người không?", "polite"]],
    },
  ],
  "arc1-e2": [
    {
      npc: ["八位可以坐大厅的大桌，也可以考虑包间。", "Eight can sit at a big table in the hall, or you could consider a private room.", "Tám người có thể ngồi bàn lớn ở sảnh, hoặc cân nhắc phòng riêng."],
      ok: ["包间有的，最低消费一千二，不收包间费。", "We have private rooms: 1,200 minimum spend, no room fee.", "Có phòng riêng, tiêu dùng tối thiểu một nghìn hai, không thu phí phòng."],
      say: [["包间还有空的吗？", "Are any private rooms free?", "Phòng riêng còn trống không?", "direct"], ["包间有消费门槛吗？", "Is there a spending threshold for the room?", "Phòng riêng có ngưỡng chi tiêu không?", "detailed"], ["包间另外收钱吗？", "Do you charge extra for the room?", "Phòng riêng có thu thêm tiền không?", "colloquial"]],
    },
    {
      npc: ["人多的话，包间会安静一些。", "With a big group, a private room is quieter.", "Đông người thì phòng riêng yên tĩnh hơn."],
      ok: ["可以订，最低消费一千二，不额外收费。", "You can book one. 1,200 minimum spend, no extra charge.", "Đặt được, tiêu dùng tối thiểu một nghìn hai, không thu thêm."],
      say: [["那请问还能订包间吗？", "Then could I still book a private room?", "Vậy xin hỏi còn đặt được phòng riêng không?", "polite"], ["包间最低消费多少？", "What's the minimum spend for a room?", "Phòng riêng tiêu tối thiểu bao nhiêu?", "direct"], ["订包间要加服务费吗？", "Is there a service fee for a private room?", "Đặt phòng riêng có thêm phí phục vụ không?", "polite"]],
    },
  ],
  "arc1-e3": [
    {
      npc: ["您好，周六的包间还为您留着。", "Hello, your Saturday private room is still held for you.", "Xin chào, phòng riêng thứ Bảy vẫn giữ cho anh/chị."],
      ok: ["没问题，改成七位，包间照样能用。", "No problem, changed to seven. The room still works.", "Không vấn đề, sửa thành bảy người, phòng vẫn dùng được."],
      say: [["人数可能还会变。", "The headcount might still change.", "Số người có thể vẫn thay đổi.", "direct"], ["有一位朋友来不了，七个人还能用包间吗？", "One friend can't come. Can seven still use the room?", "Một người bạn không tới được, bảy người vẫn dùng phòng được không?", "detailed"], ["少一位，不影响吧？", "One fewer won't matter, right?", "Bớt một người, không ảnh hưởng gì nhỉ?", "colloquial"]],
    },
    {
      npc: ["有什么需要调整的吗？", "Anything you need to adjust?", "Có gì cần điều chỉnh không?"],
      ok: ["好的，已经改好了。", "OK, it's updated.", "Vâng, đã sửa xong."],
      say: [["我们的人数还没完全确定。", "Our numbers aren't fully confirmed yet.", "Số người của chúng tôi chưa chốt hẳn.", "polite"], ["改成七位，包间还可以用吧？", "Change to seven; we can still use the room, right?", "Đổi thành bảy người, phòng vẫn dùng được chứ?", "colloquial"], ["少了一个人，有问题吗？", "One person fewer. Is that a problem?", "Bớt một người, có vấn đề gì không?", "direct"]],
    },
  ],
  "arc1-e4": [
    {
      npc: ["各位好！点菜前有什么忌口要告诉我们吗？", "Hello, everyone! Any dietary needs to tell us before ordering?", "Chào mọi người! Trước khi gọi món có kiêng gì cần báo không?"],
      ok: ["好的，都记下了，厨房会分开处理。", "OK, all noted. The kitchen will handle them separately.", "Vâng, ghi hết rồi, bếp sẽ xử lý riêng."],
      say: [["我们有几位饮食上有些讲究。", "A few of us are particular about food.", "Vài người chúng tôi có yêu cầu riêng về ăn uống.", "polite"], ["两位不碰牛肉，还有一位吃素。", "Two won't touch beef, and one's vegetarian.", "Hai người không đụng thịt bò, còn một người ăn chay.", "colloquial"], ["能不能单独一格清汤，专门涮素菜？", "Could we have a separate clear-broth section just for vegetables?", "Có thể để riêng một ngăn nước trong chuyên nhúng rau không?", "detailed"]],
    },
    {
      npc: ["人比较多，口味和忌口我先了解一下。", "It's a big group, so let me check tastes and restrictions first.", "Khá đông người, để tôi tìm hiểu khẩu vị và kiêng cữ trước."],
      ok: ["明白，我在订单上标出来了。", "Understood, I've marked it on the order.", "Hiểu rồi, tôi đã đánh dấu trên đơn."],
      say: [["有几位有忌口。", "A few people have dietary restrictions.", "Có vài người kiêng ăn.", "direct"], ["不好意思，两位不吃牛肉，一位吃素。", "Sorry, two don't eat beef and one's vegetarian.", "Xin lỗi, hai người không ăn bò, một người ăn chay.", "polite"], ["清汤那格只放素菜，行吗？", "Clear-broth section for veg only, OK?", "Ngăn nước trong chỉ cho rau, được không?", "colloquial"]],
    },
  ],
  "arc1-e5": [
    {
      npc: ["人多菜也多，要不要我帮您搭配一下？", "More people, more dishes. Want me to help put it together?", "Đông người thì nhiều món, có cần tôi phối giúp không?"],
      ok: ["那就多点半份，荤素各一半。", "Then go for more half portions, half meat and half veg.", "Vậy gọi nhiều nửa phần, mặn chay mỗi loại một nửa."],
      say: [["想多吃几样，但别浪费。", "We want to try lots, but without waste.", "Muốn ăn nhiều món, nhưng đừng lãng phí.", "colloquial"], ["荤的素的都点一些，半份就行。", "Some meat, some veg, half portions are fine.", "Gọi cả mặn lẫn chay, nửa phần là được.", "direct"], ["要不你帮我们搭配一下？", "Maybe you could put a selection together for us?", "Hay bạn phối giúp chúng tôi nhé?", "polite"]],
    },
    {
      npc: ["点多了吃不完，点少了不够，挺难的吧？", "Too much and you can't finish; too little and it's not enough. Tricky, right?", "Gọi nhiều ăn không hết, gọi ít lại không đủ, khó nhỉ?"],
      ok: ["我建议半份为主，这样种类多、不浪费。", "I'd suggest mostly half portions: more variety, less waste.", "Tôi gợi ý chủ yếu nửa phần, vừa nhiều loại vừa không lãng phí."],
      say: [["是啊，我们希望种类多一点，量别太大。", "Yes, we'd like more variety, not huge amounts.", "Đúng vậy, chúng tôi muốn nhiều loại, lượng đừng quá nhiều.", "detailed"], ["荤素搭配，都点半份，可以吗？", "Mix of meat and veg, all half portions, OK?", "Phối mặn chay, đều nửa phần, được không?", "polite"], ["你看着帮我们配吧。", "You put it together for us as you see fit.", "Bạn xem rồi phối giúp chúng tôi nhé.", "colloquial"]],
    },
  ],
  "arc1-e6": [
    {
      npc: ["菜点得差不多了，我帮您算一下。", "You've ordered about enough. Let me work it out.", "Gọi món gần đủ rồi, để tôi tính giúp."],
      ok: ["人均一百四左右，没超预算。", "About 140 a head, within budget.", "Khoảng một trăm bốn mỗi người, không vượt ngân sách."],
      say: [["我们人均想控制在一百五以内。", "We want to keep it under 150 a head.", "Chúng tôi muốn mỗi người dưới một trăm năm mươi.", "detailed"], ["和牛先不要了，太贵。", "Skip the Wagyu, it's too expensive.", "Thôi bỏ Wagyu đi, đắt quá.", "colloquial"], ["现在算下来一个人多少钱？", "What does it work out to per person now?", "Giờ tính ra mỗi người bao nhiêu tiền?", "direct"]],
    },
    {
      npc: ["要不要看看现在的价格？", "Want to see where the price is now?", "Có muốn xem giá hiện tại không?"],
      ok: ["好的，帮您调整完了。", "OK, I've adjusted it for you.", "Vâng, đã điều chỉnh xong."],
      say: [["我们预算是人均一百五左右。", "Our budget is about 150 per person.", "Ngân sách của chúng tôi khoảng một trăm năm mươi mỗi người.", "direct"], ["和牛就算了吧，有点超了。", "Let's forget the Wagyu; it's a bit over.", "Wagyu thôi bỏ đi, hơi quá rồi.", "colloquial"], ["麻烦算一下人均多少。", "Could you work out the per-head cost, please?", "Phiền tính giúp mỗi người bao nhiêu.", "polite"]],
    },
  ],
  "arc2-e1": [
    {
      npc: ["这是您的消费明细，请扫码查看。", "Here's your itemised bill. Scan to view it.", "Đây là chi tiết chi tiêu, mời quét mã xem."],
      ok: ["您慢慢核对，有疑问随时问我。", "Take your time checking. Ask me anything.", "Anh/chị cứ đối chiếu từ từ, có thắc mắc cứ hỏi."],
      say: [["我先核对一下明细。", "Let me check the breakdown first.", "Để tôi đối chiếu chi tiết trước.", "direct"], ["{total}块？我仔细看看。", "{total} yuan? Let me take a closer look.", "{total} tệ? Để tôi xem kỹ.", "colloquial"], ["这个账单好像有问题。", "This bill looks wrong.", "Hoá đơn này hình như có vấn đề.", "direct"]],
    },
    {
      npc: ["您好，要买单吗？账单在这里。", "Hi, settling up? Here's the bill.", "Xin chào, thanh toán ạ? Hoá đơn đây."],
      ok: ["好的，您看清楚再付款。", "Sure, check it carefully before you pay.", "Vâng, anh/chị xem kỹ rồi hãy trả."],
      say: [["麻烦让我对一下账。", "Please let me check the bill.", "Phiền cho tôi đối chiếu hoá đơn.", "polite"], ["一共是{total}，我看看对不对。", "{total} altogether; let me see if that's right.", "Tổng là {total}, để tôi xem có đúng không.", "detailed"], ["等一下，这个金额不太对吧？", "Hang on, this amount isn't quite right, is it?", "Đợi chút, số tiền này không đúng lắm nhỉ?", "colloquial"]],
    },
  ],
  "arc2-e2": [
    {
      npc: ["哪一项看不明白？我给您解释。", "Which item is unclear? I'll explain.", "Khoản nào chưa rõ? Tôi giải thích cho."],
      ok: ["这是小料费，按人头收，每位十块。", "That's the sauce fee, per head, ten yuan each.", "Đây là phí nước chấm, tính theo đầu người, mười tệ mỗi người."],
      say: [["这一行收的是什么钱？", "What's this line charging for?", "Dòng này thu tiền gì vậy?", "colloquial"], ["小料费是一人一份吗？", "Is the sauce fee one per person?", "Phí nước chấm là mỗi người một suất à?", "direct"], ["这一项我之前没注意到。", "I didn't notice this item before.", "Khoản này trước đây tôi không để ý.", "polite"]],
    },
    {
      npc: ["有不清楚的地方吗？", "Anything that isn't clear?", "Có chỗ nào chưa rõ không?"],
      ok: ["小料费每位十块，大家都要收的。", "The sauce fee is ten yuan each; everyone pays it.", "Phí nước chấm mười tệ mỗi người, ai cũng phải trả."],
      say: [["请问这一项是什么费用？", "Excuse me, what is this charge?", "Xin hỏi khoản này là phí gì?", "polite"], ["小料费怎么算的？", "How is the sauce fee calculated?", "Phí nước chấm tính thế nào?", "direct"], ["这个费用我不太清楚。", "I'm not clear on this charge.", "Khoản phí này tôi không rõ lắm.", "direct"]],
    },
  ],
  "arc2-e3": [
    {
      npc: ["您再看看，还有哪里不对吗？", "Have another look. Anything else that's off?", "Anh/chị xem lại, còn chỗ nào không đúng không?"],
      ok: ["确实有点奇怪，我马上查。", "That does look odd. I'll check right away.", "Đúng là hơi lạ, tôi kiểm tra ngay."],
      say: [["这道菜好像算了两次。", "This dish seems to have been charged twice.", "Món này hình như bị tính hai lần.", "direct"], ["这个我们应该没点过。", "I don't think we ordered this.", "Món này chắc chúng tôi không gọi.", "polite"], ["毛肚只要了一份，怎么有两行？", "We only had one tripe. Why are there two lines?", "Sách bò chỉ gọi một phần, sao lại có hai dòng?", "detailed"]],
    },
    {
      npc: ["这边还有什么问题吗？", "Any other problem here?", "Bên này còn vấn đề gì không?"],
      ok: ["您说得有道理，我核实一下。", "You have a point. Let me verify.", "Anh/chị nói có lý, để tôi xác minh."],
      say: [["是不是重复收费了？", "Have we been charged twice?", "Có phải bị tính trùng không?", "direct"], ["印象中我们没点这道菜。", "As far as I remember, we didn't order this dish.", "Theo tôi nhớ chúng tôi không gọi món này.", "detailed"], ["毛肚就点了一份啊。", "We only ordered one tripe!", "Sách bò chỉ gọi một phần mà.", "colloquial"]],
    },
  ],
  "arc2-e4": [
    {
      npc: ["我得先查一下系统记录。", "I need to check the system record first.", "Tôi phải kiểm tra lịch sử trên hệ thống trước."],
      ok: ["查到了，毛肚只下了一单。", "Found it: tripe was only ordered once.", "Tìm thấy rồi, sách bò chỉ đặt một lần."],
      say: [["麻烦调一下点菜记录。", "Could you pull up the order record, please?", "Phiền mở lịch sử gọi món giúp.", "polite"], ["十八号桌，我们是在平板上点的。", "Table eighteen; we ordered on the tablet.", "Bàn mười tám, chúng tôi gọi trên máy tính bảng.", "detailed"], ["是不是系统搞错了？", "Did the system get it wrong?", "Có phải hệ thống làm sai không?", "colloquial"]],
    },
    {
      npc: ["您是哪一桌？我查一下下单时间。", "Which table were you? I'll check the order times.", "Anh/chị bàn nào? Để tôi kiểm tra giờ đặt món."],
      ok: ["对，记录里毛肚只有一次。", "Yes, the record shows tripe only once.", "Đúng, trong lịch sử sách bò chỉ có một lần."],
      say: [["能帮我查查系统里的记录吗？", "Could you check the record in the system for me?", "Kiểm tra giúp tôi lịch sử trên hệ thống được không?", "polite"], ["十八号桌，用平板点的。", "Table eighteen, ordered on the tablet.", "Bàn mười tám, gọi bằng máy tính bảng.", "direct"], ["会不会是系统的问题？", "Could it be a system problem?", "Có thể là lỗi hệ thống không?", "polite"]],
    },
  ],
  "arc2-e5": [
    {
      npc: ["您好，我是值班经理，给您添麻烦了。", "Hello, I'm the duty manager. Sorry for the trouble.", "Xin chào, tôi là quản lý ca, làm phiền anh/chị rồi."],
      ok: ["是我们的失误，多收的删掉，再送一份果盘。", "Our mistake. The extra charge is removed, and a fruit platter is on us.", "Là sơ suất của chúng tôi, khoản thu thừa xoá đi, tặng thêm một đĩa trái cây."],
      say: [["我没有怀疑的意思，只是确认一下。", "I'm not suspicious, just checking.", "Tôi không có ý nghi ngờ, chỉ xác nhận thôi.", "formal"], ["没事，改了就行。", "It's fine, just fix it.", "Không sao, sửa là được.", "colloquial"], ["麻烦您特地过来，谢谢。", "Thank you for taking the trouble to come over.", "Phiền chị đặc biệt tới đây, cảm ơn.", "polite"]],
    },
    {
      npc: ["情况我都清楚了，非常抱歉。", "I understand what happened. I'm very sorry.", "Tình hình tôi đã rõ, thành thật xin lỗi."],
      ok: ["多收的我们马上退，果盘算我们的。", "We'll refund the overcharge right away, and the fruit platter is on us.", "Khoản thu thừa chúng tôi hoàn ngay, đĩa trái cây là quà của quán."],
      say: [["您别误会，我就是想核实一下。", "Please don't misunderstand, I just wanted to verify.", "Chị đừng hiểu lầm, tôi chỉ muốn xác minh thôi.", "formal"], ["没关系，弄清楚就好。", "No problem, as long as it's cleared up.", "Không sao, làm rõ là được.", "warm"], ["谢谢您亲自来处理。", "Thank you for handling it personally.", "Cảm ơn chị đích thân xử lý.", "polite"]],
    },
  ],
  "arc2-e6": [
    {
      npc: ["账单已经改好了，您再看一下。", "The bill's been corrected. Have another look.", "Hoá đơn đã sửa xong, anh/chị xem lại nhé."],
      ok: ["新的总额在这里，发票扫码就能开。", "The new total's here. Scan for the invoice.", "Tổng mới ở đây, quét mã là xuất được hoá đơn."],
      say: [["麻烦再算一遍总数。", "Please add up the total once more.", "Phiền tính lại tổng một lần nữa.", "polite"], ["现在总共多少钱？", "How much is it altogether now?", "Giờ tổng cộng bao nhiêu tiền?", "direct"], ["能开张发票吗？", "Can I get an invoice?", "Xuất cho tôi một hoá đơn được không?", "polite"]],
    },
    {
      npc: ["多出来的那一项删掉了。", "The extra item has been removed.", "Khoản thừa đã được xoá."],
      ok: ["好了，新的金额就是屏幕上这个。", "Done, the new amount is the one on the screen.", "Xong rồi, số tiền mới là số trên màn hình."],
      say: [["请帮我重新核算一下。", "Please recalculate it for me.", "Làm ơn tính lại giúp tôi.", "polite"], ["那现在是多少？", "So how much is it now?", "Vậy giờ là bao nhiêu?", "colloquial"], ["顺便开个发票，谢谢。", "And an invoice while you're at it, thanks.", "Tiện xuất luôn hoá đơn, cảm ơn.", "colloquial"]],
    },
  ],
};
