import type { ReplaySrc } from "@/data/story/author";

/** HSK 7 replay paraphrases: deference, hints, face-saving and fine print. */
export const HDL_R7: ReplaySrc = {
  "arc1-e1": [
    {
      npc: ["平板给哪位？今天谁来点菜？", "Who gets the tablet? Who's ordering today?", "Máy tính bảng đưa ai ạ? Hôm nay ai gọi món?"],
      ok: ["好嘞，平板先交给这位贵宾。", "Right, the tablet goes to our guest of honour first.", "Vâng, máy tính bảng đưa cho vị khách quý này trước."],
      say: [["今天您是贵客，您先请。", "You're our honoured guest today; after you.", "Hôm nay anh/chị là khách quý, mời anh/chị trước.", "formal"], ["要不每人点一道拿手的？", "How about everyone picks their favourite dish?", "Hay mỗi người gọi một món tủ?", "colloquial"], ["交给我吧，这家我熟。", "Leave it to me, I know this place well.", "Để tôi lo, quán này tôi rành.", "colloquial"]],
    },
    {
      npc: ["各位慢慢商量，点菜不急。", "Take your time deciding, no rush to order.", "Mọi người cứ từ từ bàn, gọi món không vội."],
      ok: ["好的，那我把平板递给这位先生。", "OK, I'll pass the tablet to this gentleman.", "Vâng, vậy tôi đưa máy tính bảng cho anh này."],
      say: [["主角在这儿，当然您先来。", "The guest of honour's right here, so of course you go first.", "Nhân vật chính ở đây, đương nhiên anh/chị chọn trước.", "warm"], ["大家各点一个，怎么样？", "Everyone picks one, how about that?", "Mỗi người gọi một món, thế nào?", "direct"], ["我来吧，我知道哪些好吃。", "Let me; I know which ones are good.", "Để tôi, tôi biết món nào ngon.", "direct"]],
    },
  ],
  "arc1-e2": [
    {
      npc: ["这桌口味好像有分歧，锅底怎么定？", "Tastes seem split at this table. How shall we settle the broth?", "Bàn này khẩu vị hình như khác nhau, nước lẩu chốt thế nào?"],
      ok: ["鸳鸯锅两全其美，麻辣那半我做微辣。", "A split pot is the best of both worlds; I'll make the mala half mild.", "Nồi uyên ương vẹn cả đôi đường, nửa cay tê tôi làm cay nhẹ."],
      say: [["众口难调，还是来个鸳鸯锅吧。", "You can't please everyone, so let's get a split pot.", "Khó chiều hết mọi người, thôi gọi nồi uyên ương.", "colloquial"], ["一边麻辣一边番茄，两头都顾到。", "Mala one side, tomato the other; both camps covered.", "Một bên cay tê một bên cà chua, chiều cả hai phía.", "detailed"], ["怕辣的少吃点就行了。", "Those who can't take spice can just eat less.", "Ai sợ cay thì ăn ít đi là được.", "direct"]],
    },
    {
      npc: ["辣和不辣的都有人想吃，您看怎么安排？", "Some want spicy, some don't. How would you like to handle it?", "Có người muốn cay, có người không, anh/chị thấy sắp xếp thế nào?"],
      ok: ["好的，鸳鸯锅，麻辣那边微辣。", "OK, split pot, the mala side mild.", "Vâng, nồi uyên ương, bên cay tê làm cay nhẹ."],
      say: [["既然口味不同，就点鸳鸯锅吧。", "Since tastes differ, let's order the split pot.", "Đã khẩu vị khác nhau thì gọi nồi uyên ương đi.", "direct"], ["麻辣、番茄各一半，大家都满意。", "Half mala, half tomato; everyone's happy.", "Nửa cay tê, nửa cà chua, ai cũng hài lòng.", "warm"], ["不能吃辣的就别勉强了。", "Those who can't eat spicy food shouldn't force it.", "Ai không ăn cay được thì đừng cố.", "direct"]],
    },
  ],
  "arc1-e3": [
    {
      npc: ["来，我给您夹一点，刚煮好的。", "Here, let me serve you some; it's just cooked.", "Nào, tôi gắp cho anh/chị một ít, vừa chín."],
      ok: ["好，那您慢慢吃，需要再叫我。", "OK, enjoy, and call me if you need anything.", "Vâng, anh/chị ăn từ từ, cần gì cứ gọi tôi."],
      say: [["不用麻烦了，我自己来。", "No need to trouble yourself, I'll help myself.", "Không cần phiền đâu, để tôi tự làm.", "polite"], ["谢谢，我已经吃得挺饱了。", "Thanks, I'm already quite full.", "Cảm ơn, tôi ăn khá no rồi.", "warm"], ["别给我夹了，不想吃。", "Don't serve me any, I don't want it.", "Đừng gắp cho tôi, tôi không muốn ăn.", "direct"]],
    },
    {
      npc: ["这锅菜正好，要不要给您来一勺？", "This batch is perfect. Want a ladleful?", "Nồi này vừa chín tới, múc cho anh/chị một muôi nhé?"],
      ok: ["好嘞，勺子给您放这儿。", "Right, I'll leave the ladle here for you.", "Vâng, muôi để đây cho anh/chị."],
      say: [["您太客气了，我自己盛就行。", "You're too kind; I can serve myself.", "Anh/chị khách sáo quá, tôi tự múc là được.", "formal"], ["心领了，我真吃不下了。", "I appreciate it, but I really can't eat any more.", "Tôi xin nhận tấm lòng, nhưng thật sự ăn không nổi nữa.", "formal"], ["不用，我不吃了。", "No thanks, I'm done.", "Không cần, tôi không ăn nữa.", "direct"]],
    },
  ],
  "arc1-e4": [
    {
      npc: ["这汤熬得真香，可惜剩得不多了。", "This broth smells wonderful; shame there's not much left.", "Nước này hầm thơm thật, tiếc là còn không nhiều."],
      ok: ["我这就去拿骨汤给您加上。", "I'll fetch some bone broth and top it up now.", "Tôi đi lấy nước hầm xương thêm vào ngay."],
      say: [["您是说该加汤了吧？我去叫服务员。", "You mean it's time for more broth? I'll call the server.", "Ý anh/chị là nên thêm nước rồi nhỉ? Tôi gọi phục vụ.", "polite"], ["锅是不是要见底了？", "Is the pot about to run dry?", "Nồi có phải sắp cạn đáy không?", "colloquial"], ["少点就少点吧。", "Bit low, oh well.", "Ít thì ít thôi.", "direct"]],
    },
    {
      npc: ["这锅底味道真不错，就是汤快没了。", "This broth tastes great; it's just nearly gone.", "Nước lẩu này vị ngon thật, chỉ là sắp hết rồi."],
      ok: ["明白，加汤顺便把火调小。", "Got it. I'll add broth and turn the heat down.", "Hiểu rồi, thêm nước và vặn nhỏ lửa luôn."],
      say: [["听您这么说，是想加点汤吧？", "From the way you say it, you'd like more broth?", "Nghe anh/chị nói vậy, là muốn thêm nước nhỉ?", "formal"], ["汤是不是快熬干了？", "Is the broth about to boil dry?", "Nước có phải sắp cạn không?", "direct"], ["没了就没了。", "If it's gone, it's gone.", "Hết thì thôi.", "colloquial"]],
    },
  ],
  "arc1-e5": [
    {
      npc: ["（一句玩笑之后，大家都不说话了）……要不要加点饮料？", "(After the joke, nobody speaks) …Would anyone like more drinks?", "(Sau câu đùa, mọi người im lặng) …Có ai muốn thêm đồ uống không?"],
      ok: ["好的，饮料马上到，菜也正好熟了。", "Sure, drinks are on their way, and the food's just ready.", "Vâng, đồ uống tới ngay, đồ ăn cũng vừa chín."],
      say: [["他就爱开玩笑，大家别当真。", "He just loves to joke; don't take it seriously.", "Anh ấy thích đùa thôi, mọi người đừng để ý.", "warm"], ["来，趁热先吃这个，正好熟了。", "Come on, have this while it's hot; it's just done.", "Nào, ăn món này khi còn nóng, vừa chín tới.", "colloquial"], ["你这话说得太过分了。", "That remark went too far.", "Anh nói vậy quá đáng rồi.", "direct"]],
    },
    {
      npc: ["（气氛有点尴尬）……再给各位加点汤？", "(The mood is a bit awkward) …More broth for everyone?", "(Không khí hơi ngượng) …Thêm nước lẩu cho mọi người nhé?"],
      ok: ["好嘞，汤和饮料一起送过来。", "Right, broth and drinks coming together.", "Được luôn, nước lẩu và đồ uống mang tới cùng lúc."],
      say: [["开个玩笑而已，别往心里去啊。", "It was only a joke; don't take it to heart.", "Chỉ là đùa thôi, đừng để bụng nhé.", "warm"], ["来来，大家先吃，菜都熟了。", "Come on, everyone eat; the food's ready.", "Nào nào, mọi người ăn trước đi, đồ chín cả rồi.", "colloquial"], ["你怎么能这么说话？", "How can you talk like that?", "Sao anh có thể nói như vậy?", "direct"]],
    },
  ],
  "arc1-e6": [
    {
      npc: ["各位吃得还满意吗？", "Did everyone enjoy the meal?", "Mọi người ăn có hài lòng không?"],
      ok: ["账单准备好了，送各位一份果盘，欢迎再来。", "The bill's ready, and here's a fruit plate on us. Come again.", "Hoá đơn xong rồi, tặng mọi người đĩa trái cây, hoan nghênh lần sau."],
      say: [["很满意，今天就到这儿吧。", "Very much. Let's call it a night.", "Rất hài lòng, hôm nay đến đây thôi.", "warm"], ["不着急，麻烦先帮我们出个账单。", "No rush, but could you get the bill ready for us?", "Không vội, phiền in hoá đơn cho chúng tôi trước.", "polite"], ["我们赶时间，快点结账。", "We're in a hurry; let's settle up quickly.", "Chúng tôi đang vội, thanh toán nhanh lên.", "direct"]],
    },
    {
      npc: ["要不要再上点主食？", "Would you like some staples to finish?", "Có muốn thêm món chính không?"],
      ok: ["好的，账单马上给您，水果算我们的。", "OK, the bill's coming, and the fruit's on us.", "Vâng, hoá đơn tới ngay, trái cây là quà của quán."],
      say: [["不用了，大家都吃好了，差不多该散了。", "No thanks, everyone's full; it's about time to head off.", "Không cần, mọi người ăn no rồi, cũng đến lúc về.", "detailed"], ["您方便的时候帮我们准备账单。", "When you have a moment, please get our bill ready.", "Khi nào tiện thì chuẩn bị hoá đơn giúp chúng tôi.", "formal"], ["不要了，账单快拿来。", "No more. Bring the bill, quick.", "Thôi khỏi, mang hoá đơn nhanh lên.", "direct"]],
    },
  ],
  "arc2-e1": [
    {
      npc: ["平板上有本周的活动，您留意到了吗？", "There's a weekly offer on the tablet. Did you notice it?", "Trên máy tính bảng có ưu đãi tuần này, anh/chị để ý chưa?"],
      ok: ["对，这是模拟的店内活动，我把规则讲给您听。", "Yes, it's a simulated in-store offer. I'll walk you through the rules.", "Vâng, đây là ưu đãi mô phỏng, tôi giải thích quy tắc cho anh/chị."],
      say: [["看到了，这个活动具体是什么？", "I did. What exactly is the offer?", "Thấy rồi, ưu đãi này cụ thể là gì?", "direct"], ["这个套餐现在有折扣吗？", "Is this set discounted at the moment?", "Set này hiện có giảm giá không?", "polite"], ["哪个最便宜就来哪个。", "Whichever's cheapest, we'll have it.", "Cái nào rẻ nhất thì lấy cái đó.", "colloquial"]],
    },
    {
      npc: ["今天有优惠哦，点之前可以先看看。", "There are offers today; have a look before you order.", "Hôm nay có ưu đãi đấy, xem trước khi gọi nhé."],
      ok: ["好的，规则我一条条给您说。", "Sure, I'll go through the rules one by one.", "Vâng, tôi nói từng điều quy định cho anh/chị."],
      say: [["这个优惠是怎么一回事？", "What's this offer all about?", "Ưu đãi này là chuyện thế nào?", "colloquial"], ["请问这个套餐在打折吗？", "Excuse me, is this set on discount?", "Xin hỏi set này đang giảm giá à?", "polite"], ["有便宜的就行，给我来一个。", "Anything cheap is fine; give me one.", "Có gì rẻ là được, cho tôi một cái.", "direct"]],
    },
  ],
  "arc2-e2": [
    {
      npc: ["这个活动不是谁都能用的。", "Not everyone can use this offer.", "Ưu đãi này không phải ai cũng dùng được."],
      ok: ["要扫码入会，满三百减五十。", "You need to scan to join, then it's 50 off 300.", "Phải quét mã làm hội viên, đủ ba trăm giảm năm mươi."],
      say: [["那要什么条件才能用？", "So what are the conditions to use it?", "Vậy cần điều kiện gì mới dùng được?", "direct"], ["非得办会员吗？", "Do I absolutely have to become a member?", "Nhất định phải làm hội viên à?", "colloquial"], ["要是太麻烦，我就算了。", "If it's too much hassle, I'll pass.", "Nếu phiền quá thì tôi thôi.", "direct"]],
    },
    {
      npc: ["用这个优惠有几个前提。", "There are a few prerequisites for this offer.", "Dùng ưu đãi này có vài điều kiện tiên quyết."],
      ok: ["前提是会员，而且满三百才减五十。", "You need to be a member, and it's only 50 off once you spend 300.", "Điều kiện là hội viên, và đủ ba trăm mới giảm năm mươi."],
      say: [["请问需要满足哪些条件？", "Excuse me, what conditions do I need to meet?", "Xin hỏi cần đáp ứng những điều kiện nào?", "polite"], ["是不是只有会员才能参加？", "Is it members only?", "Có phải chỉ hội viên mới tham gia được?", "direct"], ["规矩太多的话就不弄了。", "If there are too many rules, I won't bother.", "Nếu lắm quy định quá thì thôi.", "colloquial"]],
    },
  ],
  "arc2-e3": [
    {
      npc: ["满减和套餐，您想用哪一个？", "Spend-and-save or the set: which would you like?", "Giảm theo hoá đơn hay set, anh/chị muốn dùng cái nào?"],
      ok: ["按人数算，套餐更划算；两个不能同时用。", "Going by headcount, the set is better value; you can't use both.", "Tính theo số người thì set lợi hơn; hai cái không dùng cùng lúc."],
      say: [["哪个对我们更划算？", "Which works out better for us?", "Cái nào lợi hơn cho chúng tôi?", "direct"], ["两个优惠能叠加吗？", "Can the two offers be stacked?", "Hai ưu đãi cộng dồn được không?", "detailed"], ["哪个省钱用哪个。", "Use whichever saves money.", "Cái nào tiết kiệm thì dùng cái đó.", "colloquial"]],
    },
    {
      npc: ["两种优惠各有好处，我帮您比比。", "Both offers have their merits; let me compare them for you.", "Hai ưu đãi đều có cái lợi, để tôi so sánh giúp."],
      ok: ["套餐省得多一点，但不能和满减一起用。", "The set saves a bit more, but can't be combined with spend-and-save.", "Set tiết kiệm hơn một chút, nhưng không dùng chung với giảm theo hoá đơn."],
      say: [["您帮我们算算，哪个更值？", "Could you work out which is better value for us?", "Anh/chị tính giúp chúng tôi cái nào đáng hơn?", "polite"], ["能不能两个一起用？", "Can we use both at once?", "Dùng cả hai cùng lúc được không?", "direct"], ["便宜就行。", "Cheap is all that matters.", "Rẻ là được.", "colloquial"]],
    },
  ],
  "arc2-e4": [
    {
      npc: ["这个优惠也有使用限制，您得留意。", "This offer has usage limits too; worth keeping in mind.", "Ưu đãi này cũng có giới hạn, anh/chị nên lưu ý."],
      ok: ["今天能用；酒水、特价菜除外，月底截止。", "Usable today; drinks and specials excluded, ends at month end.", "Hôm nay dùng được; trừ đồ uống, món giảm giá, hết hạn cuối tháng."],
      say: [["周末是不是也能用？", "Can it be used at weekends too?", "Cuối tuần có dùng được không?", "direct"], ["哪些菜不在活动范围内？", "Which dishes fall outside the offer?", "Những món nào không nằm trong ưu đãi?", "detailed"], ["这些限制怎么不早说？", "Why didn't you mention these limits earlier?", "Sao không nói sớm mấy giới hạn này?", "colloquial"]],
    },
    {
      npc: ["还有一点：活动不是所有菜都参加。", "One more thing: not every dish is included.", "Còn một điểm: không phải món nào cũng áp dụng."],
      ok: ["对，酒水和特价菜不算，有效期到月底。", "Right, drinks and specials don't count; valid till month end.", "Đúng, đồ uống và món giảm giá không tính, hạn tới cuối tháng."],
      say: [["请问周末能用吗？", "Excuse me, can it be used at weekends?", "Xin hỏi cuối tuần dùng được không?", "polite"], ["有哪些菜是不参加的？", "Which dishes aren't included?", "Có những món nào không áp dụng?", "direct"], ["是不是故意藏着不说？", "Are you hiding this on purpose?", "Có phải cố tình giấu không nói?", "direct"]],
    },
  ],
  "arc2-e5": [
    {
      npc: ["我是值班经理，规则这块我来跟您说明。", "I'm the duty manager; let me explain the rules.", "Tôi là quản lý ca, phần quy định để tôi giải thích."],
      ok: ["按原价算，酒水不算，我在小票上注明。", "It's the original price, drinks excluded. I'll note it on the receipt.", "Tính theo giá gốc, không tính đồ uống, tôi ghi chú trên hoá đơn."],
      say: [["满三百是算打折前的，还是打折后的？", "Is the 300 before or after discounts?", "Đủ ba trăm là tính trước hay sau giảm giá?", "detailed"], ["能不能麻烦您讲得再具体些？", "Could I trouble you to be a bit more specific?", "Phiền chị nói cụ thể hơn được không?", "formal"], ["规则无所谓，打折就行。", "Rules don't matter; just give me the discount.", "Quy định sao cũng được, giảm giá là được.", "colloquial"]],
    },
    {
      npc: ["听说您对活动有疑问？我来解答。", "I hear you have questions about the offer. Let me answer them.", "Nghe nói anh/chị thắc mắc về ưu đãi? Để tôi giải đáp."],
      ok: ["以原价为准，不含酒水，我写在小票上。", "It's based on the original price, excluding drinks. I'll write it on the receipt.", "Lấy giá gốc làm chuẩn, không gồm đồ uống, tôi ghi trên hoá đơn."],
      say: [["我想确认一下，三百是按原价算吗？", "Just to confirm: is the 300 at original price?", "Tôi muốn xác nhận, ba trăm tính theo giá gốc à?", "polite"], ["您能详细说说规则吗？", "Could you go over the rules in detail?", "Chị nói chi tiết quy định được không?", "formal"], ["我只要打折，别的不管。", "I just want the discount; nothing else matters.", "Tôi chỉ cần giảm giá, chuyện khác mặc kệ.", "direct"]],
    },
  ],
  "arc2-e6": [
    {
      npc: ["规则都清楚了，您打算用哪个？", "Now the rules are clear, which will you use?", "Quy định đã rõ, anh/chị định dùng cái nào?"],
      ok: ["好，已经给您换好了，有事随时找我。", "Done, it's switched. Find me anytime.", "Vâng, đã đổi xong, có gì cứ tìm tôi."],
      say: [["就四人套餐吧，会员先不办。", "The set for four, then; no membership for now.", "Lấy set bốn người, hội viên tạm thời không làm.", "direct"], ["想来想去，还是满减适合我们。", "On reflection, spend-and-save suits us best.", "Nghĩ tới nghĩ lui, giảm theo hoá đơn vẫn hợp hơn.", "detailed"], ["无所谓，你们看着办。", "Doesn't matter, you decide.", "Sao cũng được, các bạn tự quyết.", "colloquial"]],
    },
    {
      npc: ["考虑好了吗？我帮您操作。", "Made up your mind? I'll set it up.", "Cân nhắc xong chưa? Để tôi thao tác giúp."],
      ok: ["好的，帮您处理好了。", "OK, all taken care of.", "Vâng, đã xử lý xong."],
      say: [["我们决定用四人套餐，不办会员。", "We've decided on the set for four, without membership.", "Chúng tôi quyết định dùng set bốn người, không làm hội viên.", "polite"], ["权衡一下，满减更合适。", "Weighing it up, spend-and-save fits better.", "Cân nhắc rồi, giảm theo hoá đơn hợp hơn.", "formal"], ["都行，随便。", "Either's fine, whatever.", "Cái nào cũng được, tuỳ.", "direct"]],
    },
  ],
};
