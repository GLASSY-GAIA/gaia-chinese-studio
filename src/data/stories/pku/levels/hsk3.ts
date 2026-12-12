import type { ArcSrc } from "@/data/story/author";
import { CHEN, H, LI, WANG } from "../world";

/** HSK 3 · 在北京找房子: find a first room near 北大 and move in. */
export const PKU_HSK3: ArcSrc[] = [
  {
    id: "arc1",
    title: ["寻找北大附近的房子", "Looking for a Room Near Peking University", "Tìm nhà gần Đại học Bắc Kinh"],
    summary: ["小林 has just arrived in 海淀. Senior student 小王 explains dorms, 合租 and living alone, then helps compare listings and a first viewing in 魏公村.", "小林 vừa tới Hải Điến. Đàn anh 小王 giải thích ký túc xá, ở ghép và ở một mình, rồi giúp so sánh tin cho thuê và đi xem nhà lần đầu ở Ngụy Công Thôn."],
    events: [
      {
        id: "e1",
        title: ["向学长学姐打听租房信息", "Ask a senior for rental advice", "Hỏi đàn anh về chuyện thuê nhà"],
        bg: "pku_campus",
        npc: WANG,
        hot: H("pku_campus", "board", "map", "handbook"),
        opts: [
          ["学长，学校附近租房方便吗？", "Is it easy to rent near the school?", "Anh ơi, thuê nhà gần trường có tiện không?", true, ["学长 is how you address a senior male student; 方便吗 asks if something is convenient.", "学长 là cách gọi đàn anh khóa trên; 方便吗 hỏi có tiện không."]],
          ["住宿舍好还是租房子好？", "Is a dorm better, or renting?", "Ở ký túc xá tốt hơn hay thuê nhà tốt hơn?"],
          ["我想在学校附近租房子。", "I want to rent near the school.", "Tôi muốn thuê nhà gần trường."],
        ],
        wrong: [
          ["今天的面条很好吃。", "Today's noodles are delicious.", "Mì hôm nay ngon quá."],
          ["我明天想去爬长城。", "I want to climb the Great Wall tomorrow.", "Mai tôi muốn đi leo Vạn Lý Trường Thành."],
        ],
        v: [
          { npc: ["你好！你是新来的留学生吧？要住宿舍吗？", "Hi! You're a new international student, right? Staying in the dorms?", "Chào em! Em là du học sinh mới đến phải không? Ở ký túc xá à?"], ok: ["很多人住五道口或者魏公村，离学校不远。", "Lots of people live in Wudaokou or Weigongcun, not far from school.", "Nhiều người ở Ngũ Đạo Khẩu hoặc Ngụy Công Thôn, không xa trường."] },
          {
            npc: ["欢迎来北大！你住的地方找好了吗？", "Welcome to PKU! Have you found a place to live?", "Chào mừng đến Bắc Đại! Em tìm được chỗ ở chưa?"],
            ok: ["宿舍不够的话，可以在附近合租。", "If the dorms are full, you can share a flat nearby.", "Nếu ký túc xá không đủ chỗ thì có thể ở ghép gần đây."],
            say: [["还没有。学校附近好租房子吗？", "Not yet. Is it easy to rent near school?", "Chưa ạ. Gần trường có dễ thuê nhà không?", "polite"], ["宿舍和租房，哪个好？", "Dorm or renting, which is better?", "Ký túc xá với thuê nhà, cái nào tốt hơn?", "direct"], ["我想租个房子，离学校近一点的。", "I'd like to rent somewhere close to school.", "Tôi muốn thuê nhà, gần trường một chút.", "colloquial"]],
          },
          {
            npc: ["新同学，有什么问题吗？我可以帮你。", "New student, any questions? I can help.", "Bạn mới, có thắc mắc gì không? Anh giúp được."],
            ok: ["一个人住贵一点，合租便宜，还能认识朋友。", "Living alone costs more; sharing is cheaper and you make friends.", "Ở một mình đắt hơn; ở ghép rẻ hơn mà còn quen bạn."],
            say: [["请问，在学校附近租房子方便吗？", "Excuse me, is renting near school convenient?", "Cho hỏi, thuê nhà gần trường có tiện không?", "polite"], ["学长，你觉得住宿舍还是租房好？", "What do you think, dorm or renting?", "Anh thấy ở ký túc xá hay thuê nhà tốt hơn?", "warm"], ["我在找房子，想住学校附近。", "I'm looking for a place near school.", "Tôi đang tìm nhà, muốn ở gần trường.", "direct"]],
          },
        ],
        more: [
          [
            { npc: ["你想一个人住，还是跟别人合租？", "Do you want to live alone or share?", "Em muốn ở một mình hay ở ghép?"], ok: ["好，那先看看合租的房子。", "OK, then let's look at shared flats first.", "Được, vậy xem nhà ở ghép trước."], say: [["合租吧，便宜一点。", "Sharing, it's a bit cheaper.", "Ở ghép đi, rẻ hơn một chút.", "colloquial"], ["我想合租，可以练习中文。", "I'd like to share, so I can practise Chinese.", "Tôi muốn ở ghép để luyện tiếng Trung.", "detailed"]] },
            { npc: ["合租和一个人住，你喜欢哪个？", "Sharing or living alone, which do you prefer?", "Ở ghép hay ở một mình, em thích cái nào?"], ok: ["对，合租又便宜又热闹。", "Right, sharing is cheap and lively.", "Đúng, ở ghép vừa rẻ vừa vui."], say: [["我喜欢合租，有室友一起。", "I prefer sharing, with roommates.", "Tôi thích ở ghép, có bạn cùng phòng.", "direct"], ["一个人住太贵了，我选合租。", "Living alone is too pricey; I'll share.", "Ở một mình đắt quá, tôi chọn ở ghép.", "detailed"]] },
            { npc: ["你的预算多少？一个人住还是合租？", "What's your budget? Alone or shared?", "Ngân sách của em bao nhiêu? Ở một mình hay ở ghép?"], ok: ["四千以内的话，合租比较合适。", "Under four thousand, sharing makes more sense.", "Dưới bốn nghìn thì ở ghép hợp hơn."], say: [["四千以内，我想合租。", "Under four thousand; I'll share.", "Dưới bốn nghìn, tôi muốn ở ghép.", "direct"], ["不要太贵，合租就可以。", "Not too expensive; sharing is fine.", "Đừng đắt quá, ở ghép là được.", "colloquial"]] },
          ],
        ],
      },
      {
        id: "e2",
        title: ["在网上看房源", "Browse listings online", "Xem tin cho thuê trên mạng"],
        bg: "pku_guestroom",
        npc: WANG,
        hot: H("pku_guestroom", "laptop", "phone", "notes"),
        prop: { type: "beike_listing_browser", prompt: ["Compare the listings: pick a room under ¥4,000 near a metro station.", "So sánh các tin: chọn một phòng dưới 4.000 tệ gần ga tàu điện."], pku: "first" },
        opts: [
          ["这个房间多少钱一个月？", "How much is this room a month?", "Phòng này bao nhiêu tiền một tháng?", true, ["多少钱一个月 is how people ask monthly rent (月租).", "多少钱一个月 là cách hỏi tiền thuê tháng (月租)."]],
          ["这套房子还在出租吗？", "Is this flat still for rent?", "Căn này còn cho thuê không?"],
          ["面积多大？有照片吗？", "How big is it? Are there photos?", "Diện tích bao nhiêu? Có ảnh không?"],
        ],
        wrong: [
          ["我想买一杯奶茶。", "I'd like a milk tea.", "Tôi muốn mua một ly trà sữa."],
          ["这本书是谁的？", "Whose book is this?", "Quyển sách này của ai?"],
        ],
        v: [
          { npc: ["你看，贝壳和链家上有很多房源。你喜欢哪个？", "Look, Beike and Lianjia have lots of listings. Which one do you like?", "Xem này, trên Beike và Lianjia có nhiều nhà lắm. Em thích căn nào?"], ok: ["月租三千六，面积十四平米，离地铁很近。", "Rent is 3,600 a month, 14 square metres, close to the metro.", "Thuê 3.600 một tháng, 14 mét vuông, gần tàu điện."] },
          {
            npc: ["这几个房源价格不一样，你先比较一下。", "These listings cost different amounts; compare them first.", "Mấy căn này giá khác nhau, em so sánh trước đi."],
            ok: ["我帮你给张先生发消息，问问还有没有。", "I'll message Mr Zhang for you to ask if it's still free.", "Anh nhắn cho anh Trương giúp em, hỏi xem còn không."],
            say: [["这间月租多少？", "What's the monthly rent for this one?", "Phòng này thuê bao nhiêu một tháng?", "direct"], ["请问，这个房子还出租吗？", "Excuse me, is this place still available?", "Cho hỏi, nhà này còn cho thuê không?", "polite"], ["房间多大？我想看看照片。", "How big is the room? I'd like to see photos.", "Phòng rộng bao nhiêu? Tôi muốn xem ảnh.", "detailed"]],
          },
          {
            npc: ["网上的房子很多，要注意价格和面积。", "There are many flats online; watch the price and size.", "Trên mạng nhiều nhà lắm, chú ý giá và diện tích."],
            ok: ["这个不错，我们问问中介还有吗。", "This one's good; let's ask the agent if it's still there.", "Căn này được, mình hỏi môi giới còn không."],
            say: [["这个房间一个月多少钱？", "How much is this room per month?", "Phòng này mỗi tháng bao nhiêu tiền?", "direct"], ["这套还有吗？还在出租吧？", "Is this one still there? Still for rent?", "Căn này còn không? Vẫn cho thuê chứ?", "colloquial"], ["有几平米？照片是真的吗？", "How many square metres? Are the photos real?", "Bao nhiêu mét vuông? Ảnh có thật không?", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["张先生回消息了：房子还有，明天可以看。", "Mr Zhang replied: it's available, you can see it tomorrow.", "Anh Trương trả lời rồi: nhà còn, mai xem được."], ok: ["好，明天下午我陪你去。", "Good, I'll go with you tomorrow afternoon.", "Được, chiều mai anh đi cùng em."], say: [["太好了！明天下午可以吗？", "Great! Is tomorrow afternoon OK?", "Tuyệt quá! Chiều mai được không?", "warm"], ["好的，请问几点去看房？", "OK, what time do we go?", "Vâng, mấy giờ đi xem nhà ạ?", "polite"]] },
            { npc: ["中介说这间还在出租，你想什么时候去看？", "The agent says it's still for rent. When do you want to see it?", "Môi giới nói phòng này còn cho thuê, em muốn đi xem lúc nào?"], ok: ["行，我跟他约明天。", "Fine, I'll set it up with him for tomorrow.", "Được, anh hẹn với anh ấy ngày mai."], say: [["明天就去吧。", "Let's go tomorrow.", "Mai đi luôn đi.", "colloquial"], ["我明天下午有时间。", "I'm free tomorrow afternoon.", "Chiều mai tôi rảnh.", "direct"]] },
            { npc: ["房子还有！明天你有空吗？", "It's still available! Are you free tomorrow?", "Nhà vẫn còn! Mai em rảnh không?"], ok: ["那就明天下午三点。", "Then tomorrow at three.", "Vậy ba giờ chiều mai nhé."], say: [["有空，下午三点怎么样？", "Yes, how about three in the afternoon?", "Rảnh, ba giờ chiều được không?", "polite"], ["明天下午可以，我们一起去。", "Tomorrow afternoon works; let's go together.", "Chiều mai được, mình đi cùng nhau.", "warm"]] },
          ],
        ],
      },
      {
        id: "e3",
        title: ["第一次看房", "First viewing", "Đi xem nhà lần đầu"],
        bg: "pku_weigongcun",
        npc: LI,
        hot: H("pku_weigongcun", "ac", "washer", "router", "radiator"),
        opts: [
          ["阿姨，卧室有空调吗？", "Is there air-conditioning in the bedroom?", "Cô ơi, phòng ngủ có điều hòa không ạ?", true, ["阿姨 (auntie) is the friendly way to address a middle-aged woman.", "阿姨 là cách gọi thân thiện với phụ nữ trung niên."]],
          ["洗衣机和网络都有吗？", "Is there a washing machine and internet?", "Có máy giặt và mạng không ạ?"],
          ["厨房和卫生间干净吗？", "Are the kitchen and bathroom clean?", "Bếp và nhà vệ sinh có sạch không ạ?"],
        ],
        wrong: [
          ["我想吃北京烤鸭。", "I want to eat Peking duck.", "Tôi muốn ăn vịt quay Bắc Kinh."],
          ["你的猫叫什么名字？", "What's your cat's name?", "Con mèo của cô tên gì?"],
        ],
        v: [
          { npc: ["来，进来看看。这是卧室，旁边是厨房和卫生间。", "Come in and have a look. This is the bedroom; the kitchen and bathroom are next to it.", "Vào xem đi. Đây là phòng ngủ, bên cạnh là bếp và nhà vệ sinh."], ok: ["都有，空调、洗衣机、网络，都是新的。", "All of them: AC, washing machine, internet, all new.", "Có hết: điều hòa, máy giặt, mạng, đều mới."] },
          {
            npc: ["房子不大，但是很干净。你随便看。", "It's not big, but it's clean. Look around.", "Nhà không lớn nhưng sạch. Cứ xem thoải mái."],
            ok: ["空调去年换的，网络一个月一百块。", "The AC was replaced last year; internet is 100 a month.", "Điều hòa thay năm ngoái, mạng một trăm một tháng."],
            say: [["卧室里有没有空调？", "Is there AC in the bedroom?", "Trong phòng ngủ có điều hòa không?", "direct"], ["请问，有洗衣机吗？能上网吗？", "Is there a washing machine? Is there internet?", "Cho hỏi có máy giặt không? Có mạng không?", "polite"], ["厨房、卫生间我能看看吗？", "Can I see the kitchen and bathroom?", "Cho tôi xem bếp với nhà vệ sinh được không?", "polite"]],
          },
          {
            npc: ["这是客厅，那边是你的房间。有什么问题就问。", "This is the living room; your room is over there. Ask anything.", "Đây là phòng khách, bên kia là phòng của cháu. Có gì cứ hỏi."],
            ok: ["放心，我每个星期来打扫一次客厅。", "Don't worry, I clean the living room once a week.", "Yên tâm, mỗi tuần cô đến dọn phòng khách một lần."],
            say: [["阿姨，房间里空调好用吗？", "Does the AC in the room work well?", "Cô ơi, điều hòa trong phòng dùng tốt không ạ?", "warm"], ["有网络吗？洗衣机在哪儿？", "Is there internet? Where's the washing machine?", "Có mạng không? Máy giặt ở đâu?", "direct"], ["卫生间和厨房平时干净吗？", "Are the bathroom and kitchen usually clean?", "Nhà vệ sinh và bếp bình thường có sạch không?", "detailed"]],
          },
        ],
        more: [
          [
            { npc: ["暖气也有，冬天很暖和。你觉得怎么样？", "There's heating too; it's warm in winter. What do you think?", "Có cả sưởi, mùa đông ấm lắm. Cháu thấy sao?"], ok: ["好，你考虑一下，明天告诉我。", "OK, think it over and tell me tomorrow.", "Được, cháu suy nghĩ rồi mai báo cô."], say: [["房间很干净，我很喜欢。", "The room's clean; I like it.", "Phòng sạch lắm, cháu rất thích.", "warm"], ["不错，我想再想一想。", "Not bad; I'd like to think about it.", "Được đấy, cháu muốn nghĩ thêm.", "polite"]] },
            { npc: ["窗户朝南，阳光很好。喜欢吗？", "The window faces south; lots of sun. Do you like it?", "Cửa sổ hướng nam, nắng đẹp lắm. Thích không?"], ok: ["不着急，看好了再说。", "No rush; decide when you're sure.", "Không vội, xem kỹ rồi tính."], say: [["喜欢，房间很亮。", "Yes, the room is bright.", "Thích ạ, phòng sáng lắm.", "direct"], ["挺好的，我比较一下再决定。", "Pretty good; I'll compare and then decide.", "Khá tốt, cháu so sánh rồi quyết định.", "detailed"]] },
            { npc: ["你看完了？这个房子合适吗？", "Done looking? Does it suit you?", "Xem xong chưa? Nhà này hợp không?"], ok: ["行，有问题给我打电话。", "Fine, call me if you have questions.", "Được, có gì gọi cho cô."], say: [["很合适，就是有点远。", "It suits me, just a bit far.", "Rất hợp, chỉ hơi xa thôi.", "direct"], ["我很喜欢，明天给您回复。", "I like it a lot; I'll reply tomorrow.", "Cháu rất thích, mai cháu trả lời cô.", "polite"]] },
          ],
        ],
      },
      {
        id: "e4",
        title: ["决定住在哪里", "Decide where to live", "Quyết định ở đâu"],
        bg: "pku_guestroom",
        npc: WANG,
        hot: H("pku_guestroom", "laptop", "notes", "suitcase"),
        mem: { 0: { cand: { pku_area: "metro" } }, 1: { cand: { pku_area: "cheap" } }, 2: { cand: { pku_area: "metro" } } },
        replies: {
          0: ["对，离地铁近，每天上课方便。我也觉得这个合适。", "Right, close to the metro makes class every day easy. I think that one suits you too.", "Đúng, gần tàu điện thì đi học mỗi ngày tiện. Anh cũng thấy căn đó hợp."],
          1: ["便宜是便宜，但是每天坐车要一个小时，你要想好。", "It's cheap, sure, but it's an hour on the bus every day. Think it through.", "Rẻ thì rẻ, nhưng mỗi ngày đi xe mất một tiếng, em nghĩ kỹ nhé."],
          2: ["比较完再选，没错。近的那个我觉得更合适。", "Compare, then choose; that's right. I think the closer one suits you better.", "So sánh rồi chọn là đúng. Anh thấy căn gần hơn hợp hơn."],
        },
        opts: [
          ["我觉得近一点的比较合适，虽然贵一点。", "I think the closer one suits me, though it's a bit pricier.", "Tôi thấy căn gần hơn hợp hơn, dù đắt hơn chút.", true, ["虽然… gives the downside you accept; 比较合适 means 'suits me better'.", "虽然… nêu nhược điểm mình chấp nhận; 比较合适 là 'hợp hơn'."]],
          ["远的那个便宜，我选便宜的。", "The far one is cheaper; I'll take the cheap one.", "Căn xa rẻ hơn, tôi chọn căn rẻ."],
          ["我想再比较一下价格和距离。", "I'd like to compare price and distance again.", "Tôi muốn so sánh lại giá và khoảng cách."],
        ],
        wrong: [
          ["我的手机没电了。", "My phone's battery is dead.", "Điện thoại tôi hết pin rồi."],
          ["这个周末我去看电影。", "I'm going to a film this weekend.", "Cuối tuần này tôi đi xem phim."],
        ],
        v: [
          { npc: ["一个便宜但是远，一个贵一点但是离地铁近。你选哪个？", "One is cheap but far, one is pricier but near the metro. Which do you pick?", "Một căn rẻ mà xa, một căn đắt hơn mà gần tàu điện. Em chọn căn nào?"], ok: ["想好了就跟房东说吧。", "Once you've decided, tell the landlord.", "Quyết rồi thì báo chủ nhà nhé."] },
          {
            npc: ["这两个房子，你觉得哪个好？", "Of these two flats, which do you think is better?", "Hai căn này, em thấy căn nào tốt hơn?"],
            ok: ["好，那就这么决定。", "Good, it's decided then.", "Được, vậy quyết định thế nhé."],
            say: [["近的那个更合适，贵一点也没关系。", "The near one suits me better; a bit pricier is fine.", "Căn gần hợp hơn, đắt chút cũng không sao.", "detailed"], ["我要便宜的，远一点没关系。", "I want the cheap one; far is OK.", "Tôi lấy căn rẻ, xa chút không sao.", "direct"], ["我还想比较比较。", "I still want to compare.", "Tôi còn muốn so sánh thêm.", "colloquial"]],
          },
          {
            npc: ["选房子要比较价格、距离和交通。你怎么想？", "Choosing a flat means comparing price, distance and transport. What do you think?", "Chọn nhà phải so sánh giá, khoảng cách và giao thông. Em nghĩ sao?"],
            ok: ["嗯，你的选择没问题。", "Mm, your choice is fine.", "Ừ, lựa chọn của em ổn."],
            say: [["离地铁近的方便，我选那个。", "Near the metro is convenient; I'll pick that one.", "Gần tàu điện tiện hơn, tôi chọn căn đó.", "direct"], ["钱不多，我还是选便宜的吧。", "I don't have much money; I'll go cheap.", "Không nhiều tiền, tôi chọn căn rẻ thôi.", "colloquial"], ["我觉得应该再比较一下。", "I think I should compare again.", "Tôi thấy nên so sánh lại.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["对了，五道口那边还有一个合租，房东也是李阿姨。要不要见见？", "Oh, there's also a shared flat in Wudaokou; the landlord is Auntie Li too. Want to meet her?", "À, bên Ngũ Đạo Khẩu còn một căn ở ghép, chủ cũng là cô Lý. Muốn gặp không?"], ok: ["好，我帮你约周六。", "OK, I'll book Saturday for you.", "Được, anh hẹn thứ Bảy cho em."], say: [["好啊，我想见见。", "Sure, I'd like to meet her.", "Được ạ, tôi muốn gặp.", "colloquial"], ["可以，什么时候方便？", "OK, when is convenient?", "Được, lúc nào tiện ạ?", "polite"]] },
            { npc: ["李阿姨在五道口也有一套合租的房子，离地铁很近。", "Auntie Li also has a shared flat in Wudaokou, close to the metro.", "Cô Lý cũng có một căn ở ghép ở Ngũ Đạo Khẩu, gần tàu điện."], ok: ["那周末一起去看看。", "Then let's go see it at the weekend.", "Vậy cuối tuần cùng đi xem."], say: [["真的吗？我想去看看。", "Really? I'd like to see it.", "Thật à? Tôi muốn đi xem.", "warm"], ["离地铁近？那太好了。", "Close to the metro? That's great.", "Gần tàu điện à? Tốt quá.", "direct"]] },
            { npc: ["我还知道五道口一个合租，房东人不错。", "I also know a shared flat in Wudaokou; the landlord is nice.", "Anh còn biết một căn ở ghép ở Ngũ Đạo Khẩu, chủ nhà tốt lắm."], ok: ["没问题，我把电话给你。", "No problem, I'll give you the number.", "Không sao, anh đưa số điện thoại cho em."], say: [["能帮我问问吗？", "Can you ask for me?", "Anh hỏi giúp tôi được không?", "polite"], ["好，我想联系房东。", "OK, I'd like to contact the landlord.", "Được, tôi muốn liên lạc chủ nhà.", "direct"]] },
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["认识房东，准备搬家", "Meeting the Landlord and Moving In", "Gặp chủ nhà và chuẩn bị chuyển đến"],
    summary: ["A shared flat near 五道口: confirm the rent and bills with 李阿姨, pay the deposit with a receipt, meet roommates 小陈 and 安娜, and sort out a cold radiator on the first night.", "Căn hộ ở ghép gần Ngũ Đạo Khẩu: xác nhận tiền nhà và điện nước với cô Lý, đóng cọc có biên lai, gặp bạn cùng nhà 小陈 và 安娜, và xử lý lò sưởi lạnh đêm đầu tiên."],
    events: [
      {
        id: "e1",
        title: ["第一次见房东", "Meet the landlord", "Gặp chủ nhà lần đầu"],
        bg: "pku_shared",
        npc: LI,
        mood: "strict",
        hot: H("pku_shared", "meter", "fridge", "sofa"),
        recall: [{ when: "cand:pku_area=cheap", npc: ["小王说你喜欢便宜的。这间不贵，离地铁也近。", "Xiao Wang says you like cheap places. This room isn't expensive and it's near the metro.", "Tiểu Vương nói cháu thích chỗ rẻ. Phòng này không đắt mà gần tàu điện."] }],
        opts: [
          ["阿姨，房租包括水费和电费吗？", "Does the rent include water and electricity?", "Cô ơi, tiền nhà có gồm tiền nước và điện không ạ?", true, ["包括 asks what is included; the bills here are 水费, 电费, 网费.", "包括 hỏi có bao gồm không; các khoản ở đây là 水费, 电费, 网费."]],
          ["这个费用包含在房租里吗？", "Is this cost included in the rent?", "Khoản này có tính trong tiền nhà không ạ?"],
          ["我下个星期一可以入住吗？", "Can I move in next Monday?", "Thứ Hai tuần sau cháu vào ở được không ạ?"],
        ],
        wrong: [
          ["我不喜欢吃辣的。", "I don't like spicy food.", "Tôi không thích ăn cay."],
          ["请问去天安门怎么走？", "How do I get to Tiananmen?", "Cho hỏi đi Thiên An Môn thế nào?"],
        ],
        v: [
          { npc: ["我是房东，姓李。月租三千九，水费、电费、网费你们自己付。", "I'm the landlord, surname Li. Rent is 3,900; you pay water, electricity and internet yourselves.", "Cô là chủ nhà, họ Lý. Thuê 3.900 một tháng, tiền nước, điện, mạng các cháu tự trả."], ok: ["不包括。每个月看水电表，大家一起分。", "Not included. We read the meters each month and everyone splits it.", "Không gồm. Mỗi tháng xem đồng hồ điện nước, mọi người chia nhau."] },
          {
            npc: ["这间房三千九一个月。你有什么问题？", "This room is 3,900 a month. Any questions?", "Phòng này 3.900 một tháng. Cháu có thắc mắc gì?"],
            ok: ["水电网费另外付，入住时间可以商量。", "Water, power and internet are extra; the move-in date is negotiable.", "Điện nước mạng trả riêng, ngày vào ở có thể bàn."],
            say: [["水电费包括在房租里吗？", "Are utilities included in the rent?", "Tiền điện nước có tính trong tiền nhà không?", "polite"], ["网费要另外付吗？", "Is internet paid separately?", "Tiền mạng phải trả riêng à?", "direct"], ["我什么时候能搬进来？", "When can I move in?", "Khi nào cháu chuyển vào được?", "direct"]],
          },
          {
            npc: ["你就是小王的学妹吧？房子你看了，还满意吗？", "You're Xiao Wang's junior, right? You've seen the flat; happy with it?", "Cháu là đàn em của Tiểu Vương hả? Xem nhà rồi, hài lòng không?"],
            ok: ["房租不包括水电，入住前我们再确认一下。", "Rent doesn't include utilities; we'll confirm before you move in.", "Tiền nhà không gồm điện nước, trước khi vào ở mình xác nhận lại."],
            say: [["满意！阿姨，水费电费怎么算？", "Yes! How are water and electricity charged?", "Hài lòng ạ! Cô ơi, tiền nước điện tính sao?", "warm"], ["房租里有没有网费？", "Is internet in the rent?", "Trong tiền nhà có tiền mạng không?", "direct"], ["我想下周一入住，可以吗？", "I'd like to move in next Monday. Is that OK?", "Cháu muốn vào ở thứ Hai tuần sau, được không ạ?", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["还有，房间要保持干净，不能在屋里抽烟。", "Also, keep the room clean, and no smoking inside.", "Còn nữa, phòng phải giữ sạch, không được hút thuốc trong nhà."], ok: ["好，那我们说好了。", "Good, then we're agreed.", "Được, vậy mình thống nhất nhé."], say: [["没问题，我不抽烟。", "No problem, I don't smoke.", "Không sao, cháu không hút thuốc.", "direct"], ["好的阿姨，我会注意的。", "OK, I'll be careful.", "Vâng cô, cháu sẽ chú ý.", "polite"]] },
            { npc: ["我对房子要求比较高，你能好好爱护吗？", "I'm quite particular about the flat. Will you look after it?", "Cô khá khắt khe với nhà, cháu giữ gìn cẩn thận được không?"], ok: ["行，我相信你。", "Fine, I trust you.", "Được, cô tin cháu."], say: [["您放心，我会保持干净。", "Don't worry, I'll keep it clean.", "Cô yên tâm, cháu sẽ giữ sạch.", "polite"], ["可以，我很爱干净。", "Sure, I like things clean.", "Được ạ, cháu ưa sạch sẽ.", "colloquial"]] },
            { npc: ["我的规矩不多：干净、安静、按时交房租。", "I don't have many rules: clean, quiet, pay rent on time.", "Quy định của cô không nhiều: sạch sẽ, yên tĩnh, đóng tiền đúng hạn."], ok: ["那就好，欢迎你。", "Good, welcome.", "Vậy thì tốt, chào mừng cháu."], say: [["明白，我每个月按时交。", "Understood, I'll pay on time every month.", "Cháu hiểu, mỗi tháng cháu đóng đúng hạn.", "direct"], ["好的，这些我都能做到。", "OK, I can do all of that.", "Vâng, những điều này cháu làm được.", "polite"]] },
          ],
        ],
      },
      {
        id: "e2",
        title: ["交押金", "Pay the deposit", "Đóng tiền cọc"],
        bg: "pku_shared",
        npc: LI,
        hot: H("pku_shared", "agreement", "meter"),
        remember: { cand: { pku_receipt: "yes" } },
        opts: [
          ["押金多少钱？什么时候退？", "How much is the deposit? When is it returned?", "Tiền cọc bao nhiêu? Khi nào trả lại ạ?", true, ["押金什么时候退 is the key question: deposits are returned at move-out.", "押金什么时候退 là câu hỏi quan trọng: cọc được trả lại khi dọn đi."]],
          ["我转账给您，可以给我一张收据吗？", "I'll transfer it to you; could you give me a receipt?", "Cháu chuyển khoản cho cô, cô cho cháu biên lai được không?"],
          ["可以用微信转账吗？我没有现金。", "Can I pay by WeChat transfer? I don't have cash.", "Chuyển khoản WeChat được không ạ? Cháu không có tiền mặt."],
        ],
        wrong: [
          ["我想去图书馆借书。", "I want to borrow books at the library.", "Tôi muốn đi thư viện mượn sách."],
          ["今天天气真好啊。", "The weather is lovely today.", "Hôm nay trời đẹp thật."],
        ],
        v: [
          { npc: ["押金是一个月房租，三千九。你怎么付款？", "The deposit is one month's rent, 3,900. How will you pay?", "Tiền cọc là một tháng tiền nhà, 3.900. Cháu trả thế nào?"], ok: ["搬走的时候，房子没问题就全部退还。我给你写收据。", "When you move out, if the flat is fine, it's all returned. I'll write you a receipt.", "Khi dọn đi, nhà không sao thì trả lại hết. Cô viết biên lai cho cháu."] },
          {
            npc: ["先交押金，再交第一个月房租。", "Pay the deposit first, then the first month's rent.", "Đóng cọc trước, rồi đóng tiền nhà tháng đầu."],
            ok: ["转账就行，收据我现在写。", "A transfer is fine; I'll write the receipt now.", "Chuyển khoản là được, cô viết biên lai ngay."],
            say: [["押金是多少？以后怎么退？", "How much is the deposit? How is it returned later?", "Cọc bao nhiêu? Sau này trả lại thế nào?", "direct"], ["我付款以后，请给我一张收据。", "After I pay, please give me a receipt.", "Sau khi trả tiền, cô cho cháu một tờ biên lai.", "polite"], ["转账可以吗？现金我带得不多。", "Is a transfer OK? I don't have much cash.", "Chuyển khoản được không? Cháu mang ít tiền mặt.", "colloquial"]],
          },
          {
            npc: ["今天签字的话，押金今天交。", "If you sign today, the deposit is due today.", "Nếu ký hôm nay thì đóng cọc hôm nay."],
            ok: ["行，转账以后我签收据给你。", "OK, after the transfer I'll sign a receipt for you.", "Được, chuyển khoản xong cô ký biên lai cho cháu."],
            say: [["押金什么时候能退还？", "When can the deposit be returned?", "Khi nào được trả lại cọc ạ?", "polite"], ["给您转账，麻烦写个收据。", "I'll transfer it; please write a receipt.", "Cháu chuyển khoản, phiền cô viết biên lai.", "polite"], ["多少钱？我用手机转给您。", "How much? I'll send it by phone.", "Bao nhiêu ạ? Cháu chuyển bằng điện thoại.", "direct"]],
          },
        ],
        more: [
          [
            { npc: ["好了，收据给你：押金三千九，已收。", "Done, here's the receipt: deposit 3,900, received.", "Xong rồi, biên lai đây: cọc 3.900, đã nhận."], ok: ["对，收据要放好，退房的时候要用。", "Right, keep the receipt safe; you'll need it at move-out.", "Đúng, giữ biên lai cẩn thận, lúc trả nhà cần dùng."], say: [["谢谢，我把收据拍个照。", "Thanks, I'll take a photo of the receipt.", "Cảm ơn, cháu chụp ảnh biên lai lại.", "warm"], ["好的，我会好好保存。", "OK, I'll keep it safe.", "Vâng, cháu sẽ giữ cẩn thận.", "polite"]] },
            { npc: ["收据上写了日期、金额和我的名字。你看看。", "The receipt has the date, the amount and my name. Check it.", "Biên lai ghi ngày, số tiền và tên cô. Cháu xem đi."], ok: ["没错就好。", "Good if it's right.", "Đúng là được."], say: [["日期和金额都对，谢谢阿姨。", "The date and amount are right, thank you.", "Ngày và số tiền đều đúng, cảm ơn cô.", "polite"], ["没问题，我收好了。", "All fine; I've put it away.", "Không vấn đề, cháu cất rồi.", "direct"]] },
            { npc: ["收据给你。丢了可不好办。", "Here's the receipt. It's a hassle if you lose it.", "Biên lai đây. Mất là khó xử lắm."], ok: ["这样最好。", "That's best.", "Như vậy là tốt nhất."], say: [["我拍照保存，原件也留着。", "I'll keep a photo and the original.", "Cháu chụp ảnh lưu, bản gốc cũng giữ.", "detailed"], ["放心，不会丢的。", "Don't worry, I won't lose it.", "Yên tâm, không mất đâu.", "colloquial"]] },
          ],
        ],
      },
      {
        id: "e3",
        title: ["认识室友", "Meet the roommates", "Làm quen bạn cùng nhà"],
        bg: "pku_shared",
        npc: CHEN,
        hot: H("pku_shared", "rota", "stove", "sink"),
        opts: [
          ["你好，我叫小林，以后我们一起住。", "Hi, I'm Xiao Lin; we'll be living together.", "Chào bạn, mình là 小林, sau này mình ở chung nhé.", true, ["以后我们一起住 is a natural, warm first line with a new roommate.", "以后我们一起住 là câu mở đầu tự nhiên, thân thiện với bạn cùng nhà."]],
          ["厨房可以一起用吗？我喜欢做饭。", "Can we share the kitchen? I like cooking.", "Bếp dùng chung được không? Mình thích nấu ăn."],
          ["我们轮流打扫卫生，好吗？", "Shall we take turns cleaning?", "Mình thay phiên nhau dọn dẹp nhé?"],
        ],
        wrong: [
          ["这件衣服多少钱？", "How much is this piece of clothing?", "Cái áo này bao nhiêu tiền?"],
          ["我的飞机几点起飞？", "What time does my flight leave?", "Máy bay của tôi mấy giờ cất cánh?"],
        ],
        v: [
          { npc: ["你好！我是小陈，北京人。安娜在房间里学习呢。", "Hi! I'm Xiao Chen, from Beijing. Anna is studying in her room.", "Chào! Mình là 小陈, người Bắc Kinh. 安娜 đang học trong phòng."], ok: ["好啊！厨房一起用，卫生我们轮流打扫。", "Sure! We share the kitchen and take turns cleaning.", "Được! Bếp dùng chung, vệ sinh mình thay phiên dọn."] },
          {
            npc: ["欢迎欢迎！你是新室友吧？", "Welcome! You're the new roommate, right?", "Chào mừng! Bạn là bạn cùng nhà mới hả?"],
            ok: ["没问题，冰箱下面那层给你。", "No problem, the bottom shelf of the fridge is yours.", "Không sao, ngăn dưới tủ lạnh cho bạn."],
            say: [["对，我是小林，很高兴认识你。", "Yes, I'm Xiao Lin, nice to meet you.", "Đúng, mình là 小林, rất vui được làm quen.", "warm"], ["我常常做饭，厨房能一起用吗？", "I cook often; can we share the kitchen?", "Mình hay nấu ăn, bếp dùng chung được không?", "polite"], ["打扫的事，我们轮流吧。", "Let's take turns with the cleaning.", "Chuyện dọn dẹp, mình thay phiên nhé.", "colloquial"]],
          },
          {
            npc: ["你来啦！行李多吗？我帮你拿。", "You're here! Lots of luggage? I'll help.", "Bạn đến rồi! Hành lý nhiều không? Mình xách giúp."],
            ok: ["好习惯！我们写个值日表吧。", "Good habit! Let's make a cleaning rota.", "Thói quen tốt! Mình viết bảng trực nhật nhé."],
            say: [["谢谢！我叫小林，是留学生。", "Thanks! I'm Xiao Lin, an international student.", "Cảm ơn! Mình là 小林, du học sinh.", "warm"], ["我想问问，厨房平时谁用？", "Who usually uses the kitchen?", "Mình muốn hỏi, bình thường ai dùng bếp?", "polite"], ["卫生间和客厅大家轮流打扫，怎么样？", "How about everyone takes turns with the bathroom and living room?", "Nhà vệ sinh và phòng khách mọi người thay phiên dọn, được không?", "detailed"]],
          },
        ],
        more: [
          [
            { npc: ["你每天几点上课？我们的习惯不一样也没关系。", "What time are your classes? It's fine if our habits differ.", "Mỗi ngày mấy giờ bạn đi học? Thói quen khác nhau cũng không sao."], ok: ["好，那我早上先用卫生间。", "OK, then I'll use the bathroom first in the morning.", "Được, vậy sáng mình dùng nhà vệ sinh trước."], say: [["我早上八点上课，晚上在家。", "Classes at eight; I'm home in the evening.", "Mình học lúc tám giờ sáng, tối ở nhà.", "direct"], ["我每天早上有课，你呢？", "I have class every morning; you?", "Sáng nào mình cũng có tiết, còn bạn?", "warm"]] },
            { npc: ["我工作日早出晚归，你的课多吗？", "I leave early and get back late on weekdays. Many classes?", "Ngày thường mình đi sớm về muộn, bạn học nhiều không?"], ok: ["那我们正好错开。", "Then our schedules don't clash.", "Vậy vừa khéo lệch giờ nhau."], say: [["挺多的，上午都有课。", "Quite a lot; every morning.", "Khá nhiều, sáng nào cũng có.", "colloquial"], ["不太多，下午常常在家。", "Not many; I'm often home in the afternoon.", "Không nhiều lắm, chiều mình hay ở nhà.", "direct"]] },
            { npc: ["我们定个时间表吧，你喜欢早上还是晚上用厨房？", "Let's set a schedule. Do you use the kitchen mornings or evenings?", "Mình đặt lịch đi, bạn thích dùng bếp sáng hay tối?"], ok: ["好，就这么定。", "Good, it's settled.", "Được, cứ thế nhé."], say: [["我晚上做饭，早上只喝咖啡。", "I cook in the evening; mornings just coffee.", "Mình nấu buổi tối, sáng chỉ uống cà phê.", "detailed"], ["晚上吧，早上我没时间。", "Evenings; no time in the morning.", "Buổi tối đi, sáng mình không có thời gian.", "colloquial"]] },
          ],
        ],
      },
      {
        id: "e4",
        title: ["在北京的第一个晚上", "First night in Beijing", "Đêm đầu tiên ở Bắc Kinh"],
        bg: "pku_shared",
        npc: CHEN,
        hot: H("pku_shared", "meter", "sofa", "fridge"),
        mood: "explaining",
        opts: [
          ["小陈，我房间的暖气好像不热。", "Xiao Chen, the radiator in my room doesn't seem warm.", "小陈 ơi, lò sưởi phòng mình hình như không nóng.", true, ["好像 softens a report: 'seems to'. 暖气 is the radiator heating.", "好像 làm nhẹ lời báo: 'hình như'. 暖气 là lò sưởi."]],
          ["暖气有问题，我们找人修理吧。", "The heating has a problem; let's get it repaired.", "Lò sưởi có vấn đề, mình tìm người sửa nhé."],
          ["我给李阿姨发个消息，明天请人来看看。", "I'll message Auntie Li to have someone look tomorrow.", "Mình nhắn cô Lý, mai nhờ người đến xem."],
        ],
        wrong: [
          ["我喜欢踢足球。", "I like playing football.", "Mình thích đá bóng."],
          ["这个周末去哪儿玩？", "Where shall we go this weekend?", "Cuối tuần này đi chơi đâu?"],
        ],
        v: [
          { npc: ["行李都搬好了？房间冷不冷？", "Luggage all moved? Is your room cold?", "Chuyển hành lý xong chưa? Phòng có lạnh không?"], ok: ["老房子的暖气常常这样。给李阿姨发消息吧，她明天找人修理。", "Old flats' heating often does this. Message Auntie Li; she'll get it fixed tomorrow.", "Lò sưởi nhà cũ hay bị thế. Nhắn cô Lý đi, mai cô tìm người sửa."] },
          {
            npc: ["搬家累不累？今天晚上有点冷。", "Tired from moving? It's a bit cold tonight.", "Chuyển nhà có mệt không? Tối nay hơi lạnh."],
            ok: ["别着急，明天让房东找师傅来修。", "Don't worry; tomorrow the landlord can send a repairman.", "Đừng lo, mai nhờ chủ nhà gọi thợ đến sửa."],
            say: [["我房间的暖气不太热。", "My room's heating isn't very warm.", "Lò sưởi phòng mình không nóng lắm.", "direct"], ["暖气坏了吧？得找人修。", "Heating's broken? We need someone to fix it.", "Lò sưởi hỏng rồi à? Phải tìm người sửa.", "colloquial"], ["我想问一下李阿姨，明天能修理吗？", "I'll ask Auntie Li if it can be fixed tomorrow.", "Mình muốn hỏi cô Lý xem mai sửa được không.", "polite"]],
          },
          {
            npc: ["东西多不多？需要帮忙吗？", "Lots of stuff? Need a hand?", "Đồ nhiều không? Cần giúp không?"],
            ok: ["这个问题不大，明天修理就好了。", "It's no big problem; it'll be fine after tomorrow's repair.", "Không có gì lớn, mai sửa là xong."],
            say: [["不用，谢谢。就是暖气不热。", "No, thanks. It's just that the heating isn't warm.", "Không cần, cảm ơn. Chỉ là lò sưởi không nóng.", "polite"], ["有个问题：暖气好像坏了。", "One problem: the heating seems broken.", "Có một vấn đề: lò sưởi hình như hỏng.", "direct"], ["我得告诉房东，请她找人来修理。", "I need to tell the landlord to send someone.", "Mình phải báo chủ nhà, nhờ cô tìm người sửa.", "detailed"]],
          },
        ],
        more: [
          [
            { npc: ["李阿姨回消息了：明天上午九点，师傅来修。", "Auntie Li replied: the repairman comes tomorrow at nine.", "Cô Lý trả lời rồi: chín giờ sáng mai thợ đến sửa."], ok: ["今天晚上先多盖一条被子吧。", "Use an extra quilt tonight.", "Tối nay đắp thêm một cái chăn đi."], say: [["太好了，明天上午我在家。", "Great, I'm home tomorrow morning.", "Tốt quá, sáng mai mình ở nhà.", "warm"], ["好，九点我等师傅。", "OK, I'll wait for him at nine.", "Được, chín giờ mình đợi thợ.", "direct"]] },
            { npc: ["房东说明天派人来。你明天有课吗？", "The landlord will send someone tomorrow. Do you have class?", "Chủ nhà nói mai cử người đến. Mai bạn có tiết không?"], ok: ["那我帮你开门。", "Then I'll let them in for you.", "Vậy mình mở cửa giúp bạn."], say: [["上午有课，你能帮我开门吗？", "Morning class; can you let him in?", "Sáng mình có tiết, bạn mở cửa giúp được không?", "polite"], ["有课，麻烦你了。", "I do; sorry to trouble you.", "Có tiết, phiền bạn rồi.", "polite"]] },
            { npc: ["修理的事搞定了。第一个晚上在北京，感觉怎么样？", "The repair's sorted. First night in Beijing, how do you feel?", "Chuyện sửa xong rồi. Đêm đầu ở Bắc Kinh, cảm giác thế nào?"], ok: ["慢慢就习惯了，晚安！", "You'll get used to it. Good night!", "Từ từ sẽ quen, chúc ngủ ngon!"], say: [["有点冷，但是很开心。", "A bit cold, but I'm happy.", "Hơi lạnh nhưng rất vui.", "warm"], ["还不习惯，不过室友很好。", "Not used to it yet, but my roommates are great.", "Chưa quen, nhưng bạn cùng nhà rất tốt.", "detailed"]] },
          ],
        ],
      },
    ],
  },
];
