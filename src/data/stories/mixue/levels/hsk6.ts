import type { ArcSrc } from "@/data/story/author";
import { MIXUE_NPCS as N, MX } from "../catalog";

/** HSK 6 · 蜜雪冰城消费高手 Complex decisions, social communication and service situations. */
export const MX_HSK6: ArcSrc[] = [
  {
    id: "arc1",
    title: ["为社团活动准备饮料", "Drinks for a Club Event", "Chuẩn bị đồ uống cho sự kiện câu lạc bộ"],
    summary: ["You're the drinks buyer for the club's welcome event: headcount, budget, special requests, promotions, a last-minute change and an on-time delivery.", "Bạn phụ trách mua đồ uống cho buổi chào tân thành viên của câu lạc bộ: số người, ngân sách, yêu cầu đặc biệt, khuyến mãi, thay đổi phút chót và giao đúng giờ."],
    events: [
      {
        id: "e1",
        title: ["接到采购任务", "Take on the buying job", "Nhận nhiệm vụ mua hàng"],
        bg: "mx_outside",
        npc: N.lead,
        hot: MX("mx_outside", "sign", "poster", "lightbox"),
        remember: { mixue: { typicalBudget: 150 } },
        opts: [
          ["没问题。我先确认三件事：一共多少人、预算多少、几点前要送到？", "No problem. Let me confirm three things: how many people, the budget, and the deadline?", "Không vấn đề. Tôi xác nhận ba việc trước: tổng bao nhiêu người, ngân sách bao nhiêu, mấy giờ phải giao đến?", true, ["Numbering your questions (三件事) sounds organised and saves back-and-forth.", "Đánh số câu hỏi (三件事) nghe có tổ chức và đỡ phải hỏi đi hỏi lại."]],
          ["预算是人均还是总共？超了怎么办？", "Is the budget per head or total? What if we go over?", "Ngân sách tính theo đầu người hay tổng? Vượt thì sao?"],
          ["人数定了吗？会不会临时有人加入？", "Is the headcount fixed? Might people join last minute?", "Số người chốt chưa? Có ai tham gia phút chót không?"],
        ],
        wrong: [
          ["采购？我只会买火车票。", "Buying? I only know how to buy train tickets.", "Mua hàng? Tôi chỉ biết mua vé tàu."],
          ["预算无所谓，想买多少买多少。", "The budget doesn't matter, buy as much as we like.", "Ngân sách không quan trọng, muốn mua bao nhiêu thì mua."],
          ["这个任务我没兴趣，你找别人吧。", "Not interested in this job, find someone else.", "Tôi không hứng thú, tìm người khác đi."],
        ],
        v: [
          { npc: ["下周五迎新会，饮料就交给你采购了，预算一百五。", "The welcome party is next Friday. You're in charge of drinks, budget 150.", "Thứ sáu tuần sau có tiệc chào tân, đồ uống giao cho bạn mua, ngân sách một trăm năm mươi."], ok: ["二十个人左右，总预算一百五，下午四点前送到活动室。", "About twenty people, 150 total, delivered to the club room by 4 pm.", "Khoảng hai mươi người, tổng ngân sách một trăm năm mươi, giao đến phòng sinh hoạt trước bốn giờ chiều."] },
          {
            npc: ["这次活动经费有限，饮料你看着安排。", "Funding's tight for this event; you sort out the drinks.", "Kinh phí lần này có hạn, đồ uống bạn tự sắp xếp nhé."],
            ok: ["总共一百五，超出的部分社团不报销，人数暂定二十。", "150 in total; the club won't cover any overspend. About twenty people for now.", "Tổng một trăm năm mươi, vượt thì câu lạc bộ không thanh toán, tạm thời hai mươi người."],
            say: [
              ["好，具体人数、预算和截止时间是？", "OK, the exact headcount, budget and deadline?", "Được, số người, ngân sách và hạn chót cụ thể là?", "direct"],
              ["预算按人头算还是总数？超了谁出？", "Budget per head or total? Who covers an overspend?", "Ngân sách tính đầu người hay tổng? Vượt thì ai trả?", "direct"],
              ["人数还会变吗？我好提前准备。", "Will the numbers change? So I can plan ahead.", "Số người còn thay đổi không? Để tôi chuẩn bị trước.", "polite"],
            ],
          },
          {
            npc: ["你买饮料比较有经验，帮社团个忙？", "You know your drinks. Help the club out?", "Bạn có kinh nghiệm mua đồ uống, giúp câu lạc bộ một tay nhé?"],
            ok: ["太好了，有你在我就放心了。", "Great, with you on it I can relax.", "Tuyệt, có bạn là tôi yên tâm."],
            say: [
              ["可以，不过我得先知道人数、预算和时间。", "Sure, but first I need the headcount, budget and time.", "Được, nhưng tôi cần biết số người, ngân sách và thời gian trước.", "detailed"],
              ["预算是人均多少？", "What's the budget per person?", "Ngân sách mỗi người bao nhiêu?", "direct"],
              ["人数最后什么时候能定？", "When will the numbers be final?", "Khi nào chốt số người cuối cùng?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["收集参与者的需求", "Collect what people want", "Thu thập nhu cầu"],
        bg: "mx_outside",
        npc: N.member,
        hot: MX("mx_outside", "lightbox", "sign", "door"),
        opts: [
          ["我做了个在线表格，大家在里面选种类、冰量和甜度，周三截止。", "I've made an online form: pick type, ice and sweetness, closes Wednesday.", "Tôi làm một biểu mẫu online, mọi người chọn loại, mức đá và độ ngọt, hạn thứ tư.", true, ["A form with a deadline (截止) turns twenty opinions into one list.", "Biểu mẫu có hạn chót (截止) biến hai mươi ý kiến thành một danh sách."]],
          ["选项别太多，就果茶、奶茶、冰淇淋三类，好统计。", "Keep options few: fruit tea, milk tea, ice cream. Easier to tally.", "Đừng nhiều lựa chọn quá, chỉ trà trái cây, trà sữa, kem ba loại, dễ thống kê."],
          ["没填的人默认柠檬水，你觉得行吗？", "Anyone who doesn't fill it in gets lemonade by default. OK with you?", "Ai không điền thì mặc định nước chanh, bạn thấy được không?"],
        ],
        wrong: [
          ["每个人都给我打电话说一遍吧。", "Have everyone phone me and tell me.", "Bảo mọi người gọi điện nói cho tôi đi."],
          ["大家喝什么我不管。", "I don't care what people drink.", "Mọi người uống gì tôi không quan tâm."],
          ["表格是用来写作文的。", "Forms are for writing essays.", "Biểu mẫu là để viết văn."],
        ],
        v: [
          { npc: ["群里已经有人说要果茶、奶茶、甜筒，乱七八糟的。", "People in the group want fruit tea, milk tea, cones… it's chaos.", "Trong nhóm người đòi trà trái cây, trà sữa, kem… loạn hết cả."], ok: ["这个办法好，我现在就转发。", "Good idea, I'll forward it now.", "Cách này hay, tôi chuyển tiếp ngay."] },
          {
            npc: ["二十个人二十种要求，怎么统计啊？", "Twenty people, twenty requests. How do we tally that?", "Hai mươi người hai mươi yêu cầu, thống kê kiểu gì?"],
            ok: ["行，默认柠檬水，我在群里说一下。", "Right, lemonade by default. I'll announce it.", "Được, mặc định nước chanh, tôi báo trong nhóm."],
            say: [
              ["用问卷收集，周三前填完。", "Collect it with a form, due Wednesday.", "Thu bằng biểu mẫu, điền xong trước thứ tư.", "direct"],
              ["只给三类选择，统计起来快。", "Only three categories, quick to tally.", "Chỉ cho ba loại, thống kê nhanh.", "direct"],
              ["不填就默认柠檬水，大家没意见吧？", "No reply means lemonade, no objections?", "Không điền thì mặc định nước chanh, mọi người không phản đối chứ?", "colloquial"],
            ],
          },
          {
            npc: ["有人私聊我，有人在群里说，我都记不住了。", "Some message me privately, some in the group, I can't keep track.", "Người nhắn riêng, người nói trong nhóm, tôi nhớ không xuể."],
            ok: ["明白，我让大家统一填表。", "Got it, I'll get everyone to use the form.", "Hiểu rồi, tôi bảo mọi người điền chung một biểu mẫu."],
            say: [
              ["统一用表格，别私聊了。", "Everyone uses the form, no private messages.", "Dùng chung biểu mẫu, đừng nhắn riêng.", "direct"],
              ["分三类：果茶、奶茶、冰淇淋。", "Three types: fruit tea, milk tea, ice cream.", "Chia ba loại: trà trái cây, trà sữa, kem.", "direct"],
              ["截止前没填的，我就按柠檬水算。", "No reply by the deadline counts as lemonade.", "Hết hạn chưa điền thì tôi tính là nước chanh.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["处理特殊要求", "Handle special requests", "Xử lý yêu cầu đặc biệt"],
        bg: "mx_outside",
        npc: N.lead,
        hot: MX("mx_outside", "lightbox", "poster", "door"),
        opts: [
          ["乳糖不耐受的同学不能喝奶茶，我给她选果茶，再去店里确认配料。", "The lactose-intolerant student can't have milk tea; I'll pick fruit tea and confirm the ingredients in store.", "Bạn không dung nạp lactose không uống được trà sữa, tôi chọn trà trái cây cho bạn ấy rồi hỏi lại thành phần ở tiệm.", true, ["Never guess on dietary needs: 确认配料 (confirm ingredients) with the shop.", "Đừng đoán khi liên quan đến ăn kiêng: 确认配料 (xác nhận thành phần) với tiệm."]],
          ["要无糖的那位，我先问问店里能不能做到。", "For the one who wants zero sugar, I'll first ask if the shop can do it.", "Bạn muốn không đường, tôi hỏi tiệm trước xem làm được không."],
          ["这些特殊要求我单独列一张清单，避免搞混。", "I'll list these special requests separately so they don't get mixed up.", "Mấy yêu cầu đặc biệt này tôi lập danh sách riêng để khỏi nhầm."],
        ],
        wrong: [
          ["过敏的人别来参加就好了。", "People with allergies just shouldn't come.", "Ai dị ứng thì đừng đến là được."],
          ["奶茶没有奶，所以大家都能喝。", "Milk tea has no milk, so everyone can have it.", "Trà sữa không có sữa nên ai cũng uống được."],
          ["特殊要求太麻烦，全部忽略。", "Special requests are a pain, ignore them all.", "Yêu cầu đặc biệt phiền quá, bỏ qua hết."],
        ],
        v: [
          { npc: ["表格里有人写乳糖不耐受，还有人要完全无糖，怎么办？", "Someone wrote lactose intolerance, someone wants totally sugar-free. What now?", "Trong biểu mẫu có người ghi không dung nạp lactose, có người muốn hoàn toàn không đường, làm sao đây?"], ok: ["对，这种事一定要问清楚，别想当然。", "Right, these things must be checked, never assumed.", "Đúng, chuyện này phải hỏi rõ, đừng tự cho là vậy."] },
          {
            npc: ["有个新生说自己对牛奶过敏。", "A new member says they're allergic to milk.", "Một bạn mới nói bị dị ứng sữa."],
            ok: ["好，这个你负责到底，有问题随时跟我说。", "Good, you own this one. Tell me if anything comes up.", "Được, việc này bạn lo đến cùng, có gì báo tôi ngay."],
            say: [
              ["那就给他果茶，我再找店员确认没有奶。", "Then fruit tea for them; I'll check with staff there's no milk.", "Vậy cho bạn ấy trà trái cây, tôi hỏi nhân viên xác nhận không có sữa.", "detailed"],
              ["无糖能不能做，我先问店里。", "Whether sugar-free is possible, I'll ask the shop first.", "Không đường làm được không, tôi hỏi tiệm trước.", "direct"],
              ["特殊要求我另外记一张表。", "I'll keep the special requests on a separate list.", "Yêu cầu đặc biệt tôi ghi riêng một bảng.", "direct"],
            ],
          },
          {
            npc: ["还有人说不要珍珠，怕噎着。", "Someone else says no pearls, worried about choking.", "Còn có người nói không lấy trân châu, sợ hóc."],
            ok: ["你考虑得很周到。", "You've thought of everything.", "Bạn suy nghĩ chu đáo thật."],
            say: [
              ["这些我都标出来，到店里一个个确认。", "I'll flag them all and confirm one by one in store.", "Tôi đánh dấu hết, đến tiệm xác nhận từng cái.", "detailed"],
              ["不要珍珠没问题，不加就行。", "No pearls is easy, just leave them out.", "Không trân châu thì dễ, không thêm là được.", "direct"],
              ["特殊需求单独一张清单，不会乱。", "Special needs on their own list, no confusion.", "Nhu cầu đặc biệt một danh sách riêng, không lộn xộn.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["设计采购方案", "Plan the purchase", "Lên phương án mua"],
        bg: "mx_counter",
        npc: N.member,
        hot: MX("mx_counter", "menu", "price", "promo"),
        prop: { type: "mixue_order", prompt: ["Draft the club order in the simulator (at least 6 items) and keep an eye on the total against the ¥150 budget.", "Lên nháp đơn câu lạc bộ trong mô phỏng (ít nhất 6 món) và theo dõi tổng tiền so với ngân sách 150 tệ."], mixue: { step: "cart", items: 6, product: "lemonade", promos: ["spend20", "combo"] } },
        opts: [
          ["柠檬水便宜，做主力；奶茶和果茶按表格数量买，总价控制在一百三左右，留点余地。", "Lemonade is cheap, so it's the main drink; milk and fruit tea by the form's numbers. Keep the total around 130 to leave a margin.", "Nước chanh rẻ, làm chủ lực; trà sữa và trà trái cây mua theo số trong biểu mẫu, tổng khoảng một trăm ba để có dư.", true, ["留点余地 (leave some margin) is how planners talk about budgets.", "留点余地 (chừa khoảng dư) là cách người lên kế hoạch nói về ngân sách."]],
          ["甜筒放到最后单独买，不然送到就化了。", "Cones bought separately at the end, or they'll melt in transit.", "Kem mua riêng sau cùng, không thì giao đến là tan."],
          ["算下来人均六块多，在预算之内。", "That works out at just over six per head, within budget.", "Tính ra mỗi người hơn sáu tệ, trong ngân sách."],
        ],
        wrong: [
          ["全部买最贵的，反正是社团的钱。", "Buy the priciest for everyone, it's the club's money anyway.", "Mua toàn món đắt nhất, đằng nào cũng là tiền câu lạc bộ."],
          ["预算不够就别买了，喝水吧。", "If the budget's short, skip it, drink water.", "Không đủ ngân sách thì thôi, uống nước đi."],
          ["方案就是去游泳。", "The plan is to go swimming.", "Phương án là đi bơi."],
        ],
        v: [
          { npc: ["表格统计好了：果茶八杯，奶茶六杯，柠檬水四杯，还有两个要甜筒。", "Form's tallied: eight fruit teas, six milk teas, four lemonades and two cones.", "Biểu mẫu thống kê xong: tám trà trái cây, sáu trà sữa, bốn nước chanh, còn hai người muốn kem."], ok: ["这个方案靠谱，我拿给负责人看。", "That plan's solid. I'll show the leader.", "Phương án này ổn, tôi đưa trưởng nhóm xem."] },
          {
            npc: ["一百五够不够啊？我有点担心。", "Is 150 enough? I'm a bit worried.", "Một trăm năm mươi có đủ không? Tôi hơi lo."],
            ok: ["那就放心了。", "That's a relief.", "Vậy thì yên tâm rồi."],
            say: [
              ["够，柠檬水多买点，总价压到一百三。", "Enough: more lemonade, total kept to 130.", "Đủ, mua nhiều nước chanh, tổng giữ ở một trăm ba.", "direct"],
              ["甜筒最后买，单独结。", "Cones last, paid separately.", "Kem mua cuối, tính riêng.", "direct"],
              ["人均才六块多，绰绰有余。", "Just over six a head, plenty of room.", "Mỗi người mới hơn sáu tệ, dư dả.", "colloquial"],
            ],
          },
          {
            npc: ["你打算怎么分配这些钱？", "How are you going to split the money?", "Bạn định phân bổ số tiền này thế nào?"],
            ok: ["清楚，就这么定。", "Clear. Let's go with that.", "Rõ ràng, chốt vậy."],
            say: [
              ["主力是柠檬水，其他按需，留二十块备用。", "Lemonade's the base, the rest as needed, twenty kept in reserve.", "Chủ lực là nước chanh, còn lại theo nhu cầu, chừa hai mươi tệ dự phòng.", "detailed"],
              ["冰淇淋单独留出来最后买。", "Ice cream set aside to buy last.", "Kem để riêng mua sau cùng.", "direct"],
              ["平均每人六块多，没超。", "About six each, not over.", "Trung bình mỗi người hơn sáu tệ, không vượt.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e5",
        title: ["研究优惠条件", "Check the promotion terms", "Nghiên cứu điều kiện ưu đãi"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "promo", "register", "price"),
        prop: { type: "mixue_order", prompt: ["Check which promotions apply to a large mixed order. Expand the terms for 满20减3 and the combo.", "Kiểm tra ưu đãi nào áp dụng cho đơn lớn nhiều món. Mở điều kiện của 满20减3 và combo."], mixue: { step: "cart", items: 6, product: "pearl", promos: ["spend20", "combo", "cone_half"] } },
        opts: [
          ["我们一次买二十杯左右，满减是整单只能用一次，还是每满二十都能减？", "We're buying about twenty drinks. Is spend-and-save once per order, or every ¥20?", "Chúng tôi mua khoảng hai mươi ly một lần, giảm theo mức chi chỉ dùng một lần cho cả đơn, hay cứ đủ hai mươi là giảm?", true, ["Pin down the exact rule (整单一次 vs 每满) before you plan around it.", "Hỏi chính xác quy tắc (整单一次 hay 每满) trước khi lên kế hoạch."]],
          ["分成几单下，是不是能多用几次优惠？", "If we split it into several orders, can we use the offer more times?", "Nếu chia thành vài đơn, có dùng ưu đãi được nhiều lần không?"],
          ["套餐每单限一套，那对我们意义不大吧？", "The combo's one per order, so it doesn't help us much, right?", "Combo mỗi đơn một suất, vậy với chúng tôi không có ý nghĩa mấy nhỉ?"],
        ],
        wrong: [
          ["优惠就是免费的意思吧？", "An offer means free, right?", "Ưu đãi nghĩa là miễn phí nhỉ?"],
          ["你们能给我们打一折吗？", "Can you give us 90% off?", "Giảm cho chúng tôi chín mươi phần trăm được không?"],
          ["条件我不看，你随便给我减。", "I won't read the terms, just knock some off.", "Tôi không đọc điều kiện, bạn cứ giảm đại."],
        ],
        v: [
          { npc: ["你们是团购吗？有什么想了解的？", "Is this a group order? What would you like to know?", "Các bạn mua theo nhóm à? Muốn hỏi gì?"], ok: ["满减整单只能用一次；可以分开下单，但每单都要满二十，新品不算。", "Spend-and-save is once per order. You can split orders, but each must reach 20, and new items don't count.", "Giảm theo mức chi mỗi đơn chỉ một lần; có thể chia đơn nhưng đơn nào cũng phải đủ hai mươi, món mới không tính."] },
          {
            npc: ["量这么大，可以先看看活动规则。", "With an order this size, check the promo rules first.", "Đơn lớn thế thì xem điều kiện khuyến mãi trước."],
            ok: ["对，分单可以，每单单独算满减。", "Yes, you can split; each order counts separately for the discount.", "Đúng, chia đơn được, mỗi đơn tính giảm riêng."],
            say: [
              ["满减是一单一次，还是满多少减多少？", "Is spend-and-save once per order or per threshold?", "Giảm theo mức chi là một lần mỗi đơn hay đủ bao nhiêu giảm bấy nhiêu?", "direct"],
              ["分开下单的话，优惠能用几次？", "If we split orders, how many times does the offer apply?", "Nếu chia đơn, ưu đãi dùng được mấy lần?", "direct"],
              ["套餐限一套，对团购没什么用吧？", "One combo per order isn't much use for a group buy, is it?", "Combo giới hạn một suất, với đơn nhóm chẳng có tác dụng mấy nhỉ?", "colloquial"],
            ],
          },
          {
            npc: ["团体订单很多人会问优惠，我给您解释一下。", "Lots of group buyers ask about offers. Let me explain.", "Nhiều đơn nhóm hỏi về ưu đãi, để tôi giải thích."],
            ok: ["您理解得完全正确。", "You've got it exactly right.", "Bạn hiểu hoàn toàn chính xác."],
            say: [
              ["麻烦您讲一下满减怎么算。", "Could you explain how spend-and-save works?", "Phiền bạn giải thích cách tính giảm theo mức chi.", "formal"],
              ["拆成五单，是不是能减五次？", "Split into five orders, five discounts?", "Chia thành năm đơn thì được giảm năm lần à?", "direct"],
              ["套餐只限一套，我们就不考虑了。", "The combo's limited to one, so we'll skip it.", "Combo chỉ một suất, chúng tôi không tính đến.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e6",
        title: ["突然增加订单", "Last-minute extra people", "Thêm người phút chót"],
        bg: "mx_counter",
        npc: N.lead,
        mood: "surprised",
        hot: MX("mx_counter", "receipt", "register", "menu"),
        opts: [
          ["加五个人，按人均六块多算还要三十多，一百五会超一点，可以从备用的二十块里出，再把五杯换成柠檬水。", "Five more at six-odd each is 30+, slightly over 150. Use the 20 in reserve and make those five lemonades.", "Thêm năm người, mỗi người hơn sáu tệ thì cần thêm hơn ba mươi, một trăm năm mươi hơi vượt, lấy hai mươi tệ dự phòng và đổi năm ly đó thành nước chanh.", true, ["Give the number, the problem and the fix in one go: that's how you keep a plan alive.", "Đưa con số, vấn đề và cách xử lý trong một lần: đó là cách giữ kế hoạch."]],
          ["那原来的方案要调整，我先重新算一下总价。", "Then the plan needs adjusting. Let me recalculate the total first.", "Vậy phương án ban đầu phải điều chỉnh, tôi tính lại tổng trước."],
          ["预算能不能再加一点？不然只能都换成便宜的。", "Can the budget go up a bit? Otherwise everything goes cheaper.", "Ngân sách tăng thêm chút được không? Không thì phải đổi hết sang món rẻ."],
        ],
        wrong: [
          ["加人？那就让他们自己买吧。", "More people? Let them buy their own.", "Thêm người? Để họ tự mua đi."],
          ["我不管了，活动取消吧。", "I give up, cancel the event.", "Tôi mặc kệ, huỷ sự kiện đi."],
          ["多五个人就是少五杯。", "Five more people means five fewer drinks.", "Thêm năm người tức là bớt năm ly."],
        ],
        v: [
          { npc: ["刚刚又有五个新生报名了，饮料还够吗？", "Five more newcomers just signed up. Are there enough drinks?", "Vừa có thêm năm tân sinh viên đăng ký, đồ uống còn đủ không?"], ok: ["好，用备用金，换柠檬水，我同意。", "OK, use the reserve and switch to lemonade. Agreed.", "Được, dùng tiền dự phòng, đổi nước chanh, tôi đồng ý."] },
          {
            npc: ["不好意思，人数从二十变成二十五了。", "Sorry, numbers have gone from twenty to twenty-five.", "Xin lỗi, số người từ hai mươi lên hai mươi lăm rồi."],
            ok: ["预算最多再加二十，别超过一百七。", "I can add twenty at most. Don't go over 170.", "Ngân sách tối đa thêm hai mươi, đừng vượt một trăm bảy mươi."],
            say: [
              ["多五杯，用备用金，换成柠檬水就够。", "Five more: use the reserve, make them lemonade.", "Thêm năm ly, dùng tiền dự phòng, đổi nước chanh là đủ.", "detailed"],
              ["我重算一遍，看看方案要不要改。", "I'll recalculate and see if the plan needs changing.", "Tôi tính lại xem phương án có cần đổi không.", "direct"],
              ["预算能再加一点吗？", "Can the budget go up a bit?", "Ngân sách tăng thêm chút được không?", "polite"],
            ],
          },
          {
            npc: ["临时加了几个人，原计划还行吗？", "A few people were added last minute. Does the plan still work?", "Thêm vài người phút chót, kế hoạch cũ còn ổn không?"],
            ok: ["行，你算好了跟我说。", "Fine, tell me once you've worked it out.", "Được, tính xong báo tôi."],
            say: [
              ["基本可以，超出的部分用备用的二十块。", "Mostly, the extra comes out of the 20 reserve.", "Cơ bản được, phần vượt lấy từ hai mươi tệ dự phòng.", "direct"],
              ["需要调整，我马上重新算。", "It needs adjusting, I'll redo the sums now.", "Cần điều chỉnh, tôi tính lại ngay.", "direct"],
              ["要么加预算，要么换便宜的。", "Either more budget or cheaper drinks.", "Hoặc thêm ngân sách, hoặc đổi món rẻ hơn.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e7",
        title: ["确认最终订单", "Confirm the final order", "Xác nhận đơn cuối"],
        bg: "mx_counter",
        npc: N.staff,
        rush: true,
        hot: MX("mx_counter", "receipt", "register", "qr"),
        prop: { type: "mixue_order", prompt: ["Finalise the club order: check every line's ice, sugar and toppings, apply the offer that fits, and pay (simulated).", "Chốt đơn câu lạc bộ: kiểm tra đá, đường, topping từng dòng, áp dụng ưu đãi phù hợp và thanh toán (mô phỏng)."], mixue: { step: "paid", items: 6, product: "passion", promos: ["spend20", "cone_half"] } },
        remember: { mixue: { order: true, ordered: ["passion", "pearl", "lemonade"] } },
        opts: [
          ["我逐项核对一下：果茶八杯，其中两杯不加奶；奶茶六杯少冰；柠檬水九杯；甜筒两支最后做。", "Let me go line by line: eight fruit teas, two of them dairy-free; six milk teas less ice; nine lemonades; two cones made last.", "Tôi đối chiếu từng mục: tám trà trái cây, trong đó hai ly không sữa; sáu trà sữa ít đá; chín nước chanh; hai kem làm sau cùng.", true, ["逐项核对 (check item by item) before paying saves an argument at pickup.", "逐项核对 (đối chiếu từng mục) trước khi trả tiền tránh tranh cãi lúc lấy đồ."]],
          ["分成两单付款，每单都满二十，各减一次。", "Pay as two orders, each over 20, one discount each.", "Chia làm hai đơn thanh toán, đơn nào cũng đủ hai mươi, mỗi đơn giảm một lần."],
          ["能不能帮我们按种类分袋装？", "Could you bag them by type?", "Có thể đóng túi riêng theo loại giúp không?"],
        ],
        wrong: [
          ["差不多就行，不用核对了。", "Close enough, no need to check.", "Đại khái là được, không cần kiểm tra."],
          ["你们自己看着做吧，做错了也没事。", "Make whatever you think, mistakes are fine.", "Các bạn cứ làm tùy, sai cũng không sao."],
          ["我们要的是二十碗米饭。", "We want twenty bowls of rice.", "Chúng tôi cần hai mươi bát cơm."],
        ],
        v: [
          { npc: ["单子比较长，您确认一下每一项。", "It's a long order. Please confirm each line.", "Đơn khá dài, bạn xác nhận từng mục nhé."], ok: ["全部核对无误，四点前肯定做好。", "All correct. It'll definitely be ready before four.", "Đối chiếu xong không sai, chắc chắn xong trước bốn giờ."] },
          {
            npc: ["二十五杯加两支甜筒，我念一遍？", "Twenty-five drinks and two cones. Shall I read it back?", "Hai mươi lăm ly và hai kem, tôi đọc lại nhé?"],
            ok: ["没问题，按种类分袋，袋子上写好。", "No problem, bagged by type with labels on the bags.", "Không vấn đề, đóng túi theo loại, ghi rõ trên túi."],
            say: [
              ["我自己对一遍：果茶八、奶茶六、柠檬水九、甜筒二。", "I'll check: fruit tea 8, milk tea 6, lemonade 9, cones 2.", "Tôi tự đối chiếu: trà trái cây tám, trà sữa sáu, nước chanh chín, kem hai.", "detailed"],
              ["分两单结，每单各减一次。", "Two bills, one discount each.", "Chia hai đơn, mỗi đơn giảm một lần.", "direct"],
              ["麻烦按种类分开装袋。", "Please bag them by type.", "Phiền đóng túi riêng theo loại.", "polite"],
            ],
          },
          {
            npc: ["下单前最后确认一下。", "Final check before I place it.", "Xác nhận lần cuối trước khi lên đơn."],
            ok: ["好，都记下了。", "OK, all noted.", "Được, ghi lại hết rồi."],
            say: [
              ["不加奶的两杯一定要标清楚。", "The two dairy-free ones must be clearly marked.", "Hai ly không sữa nhất định phải ghi rõ.", "direct"],
              ["满减分两单用，对吧？", "Spend-and-save over two orders, right?", "Giảm theo mức chi chia hai đơn, đúng không?", "colloquial"],
              ["装袋的时候按种类分开，谢谢。", "Separate by type when bagging, thanks.", "Khi đóng túi chia theo loại, cảm ơn.", "polite"],
            ],
          },
        ],
      },
      {
        id: "e8",
        title: ["按时完成采购", "Deliver on time", "Hoàn thành đúng giờ"],
        bg: "mx_pickup",
        npc: N.member,
        hot: MX("mx_pickup", "bag", "label", "screen", "straws"),
        opts: [
          ["你拿果茶和奶茶两袋，我拿柠檬水和甜筒，三点五十前到活动室。", "You take the fruit tea and milk tea bags, I'll take lemonade and cones. Club room by 3:50.", "Bạn cầm hai túi trà trái cây và trà sữa, tôi cầm nước chanh và kem, có mặt ở phòng sinh hoạt trước ba giờ năm mươi.", true, ["Split the load and set a time: clear, practical teamwork.", "Chia việc và hẹn giờ: làm việc nhóm rõ ràng, thực tế."]],
          ["先数一下，二十五杯加两支，一个都不能少。", "Count first: twenty-five plus two, none missing.", "Đếm trước đã: hai mươi lăm ly cộng hai kem, không thiếu cái nào."],
          ["吸管和纸巾也拿上，别到了才发现没有。", "Grab straws and napkins too, don't find out we have none when we arrive.", "Lấy cả ống hút và giấy ăn, đừng để đến nơi mới phát hiện không có."],
        ],
        wrong: [
          ["我们慢慢走，五点再到吧。", "Let's stroll, arrive at five.", "Mình đi từ từ, năm giờ đến."],
          ["你一个人拿吧，我先走了。", "You carry it all, I'm off.", "Bạn tự cầm hết đi, tôi đi trước."],
          ["袋子太重了，扔掉一半吧。", "The bags are too heavy, throw half away.", "Túi nặng quá, vứt bớt một nửa."],
        ],
        v: [
          { npc: ["东西都好了！我们怎么拿回去？", "Everything's ready! How do we carry it back?", "Đồ xong hết rồi! Mình mang về thế nào?"], ok: ["好，三点五十见，路上小心。", "OK, see you at 3:50. Careful on the way.", "Được, ba giờ năm mươi gặp, đi đường cẩn thận."] },
          {
            npc: ["快三点半了，来得及吗？", "It's nearly half three. Will we make it?", "Sắp ba rưỡi rồi, kịp không?"],
            ok: ["一个不少，出发！", "Nothing missing. Let's go!", "Không thiếu cái nào, xuất phát!"],
            say: [
              ["来得及，你两袋我两袋，走快点。", "We'll make it: two bags each, walk fast.", "Kịp, bạn hai túi tôi hai túi, đi nhanh lên.", "colloquial"],
              ["先点清楚数量，再出发。", "Count it properly, then go.", "Đếm rõ số lượng rồi hãy đi.", "direct"],
              ["别忘了吸管和纸巾。", "Don't forget straws and napkins.", "Đừng quên ống hút và giấy ăn.", "direct"],
            ],
          },
          {
            npc: ["负责人在催了，说四点准时开始。", "The leader's chasing us. It starts at four sharp.", "Trưởng nhóm đang giục, nói bốn giờ đúng bắt đầu."],
            ok: ["没问题，提前十分钟到。", "No problem, we'll be ten minutes early.", "Không vấn đề, đến sớm mười phút."],
            say: [
              ["跟她说三点五十一定到。", "Tell her we'll be there by 3:50 for sure.", "Báo chị ấy ba giờ năm mươi chắc chắn đến.", "direct"],
              ["数好了，二十五杯，两支甜筒。", "Counted: twenty-five drinks, two cones.", "Đếm xong: hai mươi lăm ly, hai kem.", "direct"],
              ["吸管我拿了，走吧。", "I've got the straws, let's go.", "Ống hút tôi lấy rồi, đi thôi.", "colloquial"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["看起来便宜，真的划算吗？", "Is the Promotion Really Worth It?", "Trông rẻ, nhưng có thật hời?"],
    summary: ["A flashy headline offer tempts your friend. Read the small print, find what's excluded, do the maths, and explain your sensible choice.", "Một ưu đãi hào nhoáng hấp dẫn bạn của bạn. Đọc chữ nhỏ, tìm món bị loại trừ, tính toán và giải thích lựa chọn hợp lý."],
    events: [
      {
        id: "e1",
        title: ["发现特别优惠", "A flashy offer", "Phát hiện ưu đãi đặc biệt"],
        bg: "mx_outside",
        npc: N.friend,
        hot: MX("mx_outside", "poster", "snow_king", "lightbox"),
        opts: [
          ["先别激动，海报上的大字往往有条件，看看下面的小字。", "Don't get excited yet: big print usually has conditions. Check the small print.", "Khoan vội mừng, chữ to trên áp phích thường có điều kiện, xem chữ nhỏ phía dưới.", true, ["往往 (often, as a rule) gives a general observation a measured tone.", "往往 (thường thì) làm cho nhận xét chung nghe chừng mực."]],
          ["\"低至\"的意思是最便宜的才这个价吧？", "'As low as' means only the cheapest is that price, right?", "'Chỉ từ' nghĩa là món rẻ nhất mới có giá đó nhỉ?"],
          ["我们本来想喝什么？别被优惠牵着走。", "What did we want in the first place? Don't let the deal lead us.", "Ban đầu mình định uống gì? Đừng để ưu đãi dắt mũi."],
        ],
        wrong: [
          ["打折就买，越多越省钱！", "If it's discounted, buy, the more the more we save!", "Giảm giá thì mua, càng nhiều càng tiết kiệm!"],
          ["海报上的雪王是真的国王吗？", "Is the Snow King on the poster a real king?", "Vua Tuyết trên áp phích là vua thật à?"],
          ["优惠和天气没关系，我们去游泳吧。", "Deals have nothing to do with the weather, let's swim.", "Ưu đãi chẳng liên quan thời tiết, mình đi bơi đi."],
        ],
        v: [
          { npc: ["哇，\"全场饮品低至三元\"！这也太划算了吧？", "Wow, 'all drinks from ¥3'! That's such a bargain!", "Oa, 'toàn bộ đồ uống chỉ từ 3 tệ'! Hời quá trời!"], ok: ["你说得也对……那我们进去问问细则。", "Fair point… let's go in and ask about the details.", "Bạn nói cũng đúng… vậy vào hỏi chi tiết đi."] },
          {
            npc: ["买得越多省得越多，我们多买几杯吧！", "The more you buy the more you save, let's get a few extra!", "Mua càng nhiều càng tiết kiệm, mình mua thêm vài ly đi!"],
            ok: ["好吧，先弄清楚再说。", "Fine, let's figure it out first.", "Thôi được, làm rõ trước đã."],
            say: [
              ["大字吸引人，限制都在小字里。", "The big print draws you in; the limits are in the small print.", "Chữ to thu hút, hạn chế đều nằm ở chữ nhỏ.", "direct"],
              ["低至三元，其实只有一两种吧。", "'From ¥3' probably means one or two items.", "Chỉ từ 3 tệ, thật ra chỉ một hai món thôi.", "colloquial"],
              ["我们只需要两杯，多买不是浪费吗？", "We only need two; isn't buying more a waste?", "Mình chỉ cần hai ly, mua thêm chẳng phí sao?", "direct"],
            ],
          },
          {
            npc: ["雪王旁边那块牌子写着\"买三送一\"！", "The board by the Snow King says 'buy three get one'!", "Tấm biển cạnh Vua Tuyết ghi 'mua ba tặng một'!"],
            ok: ["嗯，我们看清楚再决定。", "Mm, let's read it properly before deciding.", "Ừ, xem rõ rồi quyết."],
            say: [
              ["送的那杯可能是指定款，先看条件。", "The free one is probably a set item; check the conditions.", "Ly tặng có lẽ là món chỉ định, xem điều kiện trước.", "direct"],
              ["买三送一，我们俩喝得完四杯吗？", "Buy three get one: can the two of us finish four?", "Mua ba tặng một, hai đứa mình uống hết bốn ly không?", "colloquial"],
              ["别为了送一杯多花钱。", "Don't spend more just to get one free.", "Đừng vì được tặng một ly mà tiêu thêm tiền.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["仔细查看活动规则", "Read the rules closely", "Đọc kỹ điều kiện"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "promo", "menu", "price"),
        prop: { type: "mixue_order", prompt: ["Expand every promotion's terms and note the excluded products, hours and limits.", "Mở điều kiện của mọi ưu đãi và ghi lại món bị loại trừ, giờ áp dụng và giới hạn."], mixue: { step: "product", product: "peach", promos: ["spend20", "new_coupon", "cone_half", "combo"] } },
        opts: [
          ["我想确认几个细节：哪些产品不参加、几点结束、有没有最低消费？", "I'd like to confirm some details: what's excluded, when it ends, and is there a minimum spend?", "Tôi muốn xác nhận vài chi tiết: món nào không tham gia, mấy giờ kết thúc, có mức chi tối thiểu không?", true, ["Ask the three questions every promo hides: exclusions, time, threshold.", "Hỏi ba điều mọi khuyến mãi hay giấu: loại trừ, thời gian, ngưỡng."]],
          ["新品算不算在满减里？", "Do new items count towards spend-and-save?", "Món mới có được tính vào giảm theo mức chi không?"],
          ["\"每单限一次\"是指一个人还是一张小票？", "Does 'once per order' mean per person or per receipt?", "'Mỗi đơn một lần' là tính theo người hay theo hoá đơn?"],
        ],
        wrong: [
          ["规则太长了，你直接给我最低价。", "The rules are too long, just give me the lowest price.", "Điều kiện dài quá, cứ đưa tôi giá thấp nhất."],
          ["我觉得规则都是骗人的，不用看。", "Rules are all scams, no need to read them.", "Tôi thấy điều kiện toàn lừa người, khỏi xem."],
          ["请问规则里有没有说明天会下雨？", "Do the rules say it'll rain tomorrow?", "Điều kiện có nói mai trời mưa không?"],
        ],
        v: [
          { npc: ["活动规则都在这张卡上，您慢慢看，有问题问我。", "The rules are all on this card. Take your time and ask me anything.", "Điều kiện đều ở thẻ này, bạn cứ xem từ từ, có gì hỏi tôi."], ok: ["新品不参加满减，活动到周日，满二十才能用。", "New items are excluded from spend-and-save, it runs till Sunday, and you need 20 to use it.", "Món mới không tham gia giảm theo mức chi, khuyến mãi đến chủ nhật, đủ hai mươi mới dùng được."] },
          {
            npc: ["优惠的细则比较多，有不清楚的吗？", "There's a lot of fine print. Anything unclear?", "Chi tiết ưu đãi khá nhiều, có chỗ nào chưa rõ không?"],
            ok: ["一张小票只能用一次，跟人数没关系。", "Once per receipt, nothing to do with how many people.", "Mỗi hoá đơn một lần, không liên quan số người."],
            say: [
              ["除外的产品、截止时间和门槛，麻烦说一下。", "Exclusions, end time and threshold, please.", "Phiền nói giúp món loại trừ, thời hạn và ngưỡng.", "polite"],
              ["新品能参加满减吗？", "Can new items join spend-and-save?", "Món mới tham gia giảm theo mức chi được không?", "direct"],
              ["限一次是按小票算吗？", "Is 'once' counted per receipt?", "Giới hạn một lần là tính theo hoá đơn à?", "direct"],
            ],
          },
          {
            npc: ["这几个活动不能全部叠加，您要哪个？", "These offers can't all stack. Which do you want?", "Mấy ưu đãi này không cộng dồn hết được, bạn muốn cái nào?"],
            ok: ["对，所以要先算清楚哪个最合适。", "Right, so work out which suits you first.", "Đúng, nên phải tính xem cái nào hợp nhất trước."],
            say: [
              ["我先问清楚：哪些能叠加，哪些不能？", "First: which ones stack and which don't?", "Tôi hỏi rõ trước: cái nào cộng dồn được, cái nào không?", "direct"],
              ["新品是不是被排除在外了？", "Are new items excluded?", "Món mới có bị loại ra không?", "direct"],
              ["最低消费是多少？", "What's the minimum spend?", "Mức chi tối thiểu là bao nhiêu?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["发现不适用的产品", "An excluded item", "Phát hiện món không áp dụng"],
        bg: "mx_counter",
        npc: N.staff,
        mood: "surprised",
        hot: MX("mx_counter", "promo@桃桃冰沙", "menu", "price"),
        opts: [
          ["桃桃冰沙不参加的话，有没有口味相近、又能参加活动的？", "If the peach slush isn't included, is there something similar that is?", "Nếu đá xay đào không tham gia, có món nào vị gần giống mà được áp dụng không?", true, ["Ask for an eligible near-alternative instead of arguing the rule.", "Hỏi món thay thế được áp dụng thay vì cãi quy tắc."]],
          ["那新品尝鲜券能用在它上面吗？", "Then can the new-item coupon be used on it?", "Vậy phiếu thử món mới dùng cho nó được không?"],
          ["明白了，那我分开算，看哪种更省。", "Understood. I'll work it out both ways and see which saves more.", "Hiểu rồi, vậy tôi tính riêng xem cách nào tiết kiệm hơn."],
        ],
        wrong: [
          ["规则改一下吧，我是老顾客。", "Change the rule, I'm a regular.", "Sửa điều kiện đi, tôi là khách quen."],
          ["不参加？那我不买任何东西了，也不付钱。", "Not included? Then I'm not buying or paying.", "Không áp dụng? Vậy tôi không mua gì, cũng không trả tiền."],
          ["桃子是水果还是蔬菜？", "Is a peach a fruit or a vegetable?", "Đào là trái cây hay rau?"],
        ],
        v: [
          { npc: ["不好意思，桃桃冰沙是新品，不参加满减。", "Sorry, the peach slush is new, so it's excluded from spend-and-save.", "Xin lỗi, đá xay đào là món mới, không tham gia giảm theo mức chi."], ok: ["百香果果茶参加，果味也浓；冰沙可以用新品券减两块。", "Passion-fruit tea is included and very fruity; the slush can take the new-item coupon for ¥2 off.", "Trà chanh dây được áp dụng, vị trái cây cũng đậm; đá xay dùng phiếu món mới giảm hai tệ."] },
          {
            npc: ["您选的这款不在活动范围内。", "The one you picked isn't covered by the offer.", "Món bạn chọn không nằm trong phạm vi khuyến mãi."],
            ok: ["新品券可以用，减两块，但不能和满减一起。", "The new-item coupon works for ¥2 off, but not together with spend-and-save.", "Phiếu món mới dùng được, giảm hai tệ, nhưng không dùng chung với giảm theo mức chi."],
            say: [
              ["有类似的能参加活动吗？", "Is there something similar that's eligible?", "Có món tương tự được áp dụng không?", "direct"],
              ["新品券能用在冰沙上吗？", "Can the new-item coupon go on the slush?", "Phiếu món mới dùng cho đá xay được không?", "direct"],
              ["好，我两种方案都算一下。", "OK, I'll calculate both options.", "Được, tôi tính cả hai phương án.", "direct"],
            ],
          },
          {
            npc: ["系统没有给这款打折，因为它不是指定产品。", "The system didn't discount it because it's not an eligible item.", "Hệ thống không giảm cho món này vì nó không phải sản phẩm chỉ định."],
            ok: ["对，百香果最接近，而且能满减。", "Right, passion-fruit is closest, and it counts for the discount.", "Đúng, chanh dây gần nhất, lại được giảm."],
            say: [
              ["换哪款最接近又能参加？", "Which eligible one is closest?", "Đổi món nào gần nhất mà được áp dụng?", "direct"],
              ["那它能用新品尝鲜券吗？", "Can it use the new-item coupon then?", "Vậy nó dùng phiếu thử món mới được không?", "direct"],
              ["我算算两种方式哪个便宜。", "Let me see which way is cheaper.", "Để tôi tính xem cách nào rẻ hơn.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["计算实际成本", "Work out the real cost", "Tính chi phí thực"],
        bg: "mx_counter",
        npc: N.friend,
        hot: MX("mx_counter", "price", "promo", "receipt"),
        prop: { type: "mixue_order", prompt: ["Compare: two drinks you actually want vs. adding extras to reach ¥20 for 满20减3. Watch the amount you actually pay.", "So sánh: hai ly bạn thật sự muốn với việc mua thêm cho đủ 20 tệ để được 满20减3. Để ý số tiền thực trả."], mixue: { step: "cart", items: 2, product: "passion", promos: ["spend20"] } },
        opts: [
          ["两杯是十四块；为了满二十多买一杯，付十八块，反而多花四块。", "Two drinks are 14; buying a third to hit 20 means paying 18: four more, not less.", "Hai ly là mười bốn tệ; mua thêm một ly cho đủ hai mươi thì trả mười tám, ngược lại tốn thêm bốn tệ.", true, ["反而 (on the contrary) is perfect for 'the deal costs you more'.", "反而 (ngược lại) rất hợp để nói 'ưu đãi làm bạn tốn hơn'."]],
          ["除非第三杯我们真的会喝，不然不划算。", "Unless we'd really drink a third, it's not worth it.", "Trừ khi mình thật sự uống ly thứ ba, không thì không hời."],
          ["看单价是便宜了，看总价是更贵了。", "The unit price is lower, but the total is higher.", "Nhìn đơn giá thì rẻ hơn, nhìn tổng thì đắt hơn."],
        ],
        wrong: [
          ["多买多省，买五杯最划算。", "Buy more save more, five is the best deal.", "Mua nhiều tiết kiệm nhiều, năm ly là hời nhất."],
          ["数学太难了，我不算了。", "Maths is too hard, I'm not doing it.", "Toán khó quá, tôi không tính nữa."],
          ["十四比十八贵。", "Fourteen is more than eighteen.", "Mười bốn đắt hơn mười tám."],
        ],
        v: [
          { npc: ["满二十减三！我们再加一杯就能减三块，不是很划算吗？", "Spend 20 save 3! One more drink and we save three, isn't that a bargain?", "Đủ hai mươi giảm ba! Thêm một ly là được giảm ba tệ, chẳng hời sao?"], ok: ["哎，你这么一算，确实没必要。", "Huh, put like that, there's really no point.", "Ơ, bạn tính vậy thì đúng là không cần thiết."] },
          {
            npc: ["减三块呢，不要白不要！", "Three off, it'd be silly not to!", "Giảm ba tệ đấy, không lấy thì phí!"],
            ok: ["好吧，被你说服了。", "Fine, you've convinced me.", "Thôi được, bạn thuyết phục tôi rồi."],
            say: [
              ["不加是十四，加了要付十八，多花四块。", "Without it's 14, with it you pay 18: four more.", "Không thêm là mười bốn, thêm thì trả mười tám, tốn thêm bốn tệ.", "detailed"],
              ["第三杯谁喝？没人喝就是浪费。", "Who drinks the third? Nobody, so it's waste.", "Ly thứ ba ai uống? Không ai uống thì phí.", "colloquial"],
              ["单价低了，总价高了。", "Lower unit price, higher total.", "Đơn giá thấp hơn, tổng giá cao hơn.", "direct"],
            ],
          },
          {
            npc: ["我们算算，加一杯到底亏还是赚？", "Let's do the sums: is adding one a loss or a gain?", "Mình tính thử, thêm một ly rốt cuộc lỗ hay lời?"],
            ok: ["行，那就两杯。", "Right, two it is.", "Được, vậy hai ly."],
            say: [
              ["亏：多付四块，多一杯我们不需要的。", "A loss: four more for a drink we don't need.", "Lỗ: trả thêm bốn tệ cho một ly mình không cần.", "direct"],
              ["要是有人想喝第三杯，才算划算。", "Only worth it if someone wants a third.", "Chỉ hời nếu có người muốn ly thứ ba.", "direct"],
              ["看起来省了三块，其实多花了四块。", "Looks like saving three, really spending four more.", "Trông như tiết kiệm ba tệ, thực ra tốn thêm bốn.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e5",
        title: ["解释自己的选择", "Explain your choice", "Giải thích lựa chọn"],
        bg: "mx_outside",
        npc: N.friend,
        hot: MX("mx_outside", "poster", "sign", "snow_king"),
        opts: [
          ["优惠是给需要的人用的，我们只要两杯，按需买最省。", "Offers are for people who need them; we only want two, so buying what we need is cheapest.", "Ưu đãi dành cho người cần, mình chỉ cần hai ly, mua đúng nhu cầu là tiết kiệm nhất.", true, ["按需 (according to need) sums up the sensible-shopper principle.", "按需 (theo nhu cầu) tóm gọn nguyên tắc mua sắm hợp lý."]],
          ["大字的折扣是为了吸引人，关键是看实付多少。", "Big-print discounts are there to lure you; what matters is what you actually pay.", "Giảm giá chữ to là để thu hút, quan trọng là thực trả bao nhiêu."],
          ["下次真要买多杯的时候，再用满减就划算了。", "Next time we really need several drinks, spend-and-save will be worth it.", "Lần sau thật sự cần mua nhiều ly thì dùng giảm theo mức chi mới hời."],
        ],
        wrong: [
          ["我选两杯是因为我讨厌雪王。", "I picked two because I hate the Snow King.", "Tôi chọn hai ly vì tôi ghét Vua Tuyết."],
          ["我没有选择，是你选的。", "I didn't choose, you did.", "Tôi không chọn, là bạn chọn."],
          ["优惠都是假的，以后别来了。", "Offers are all fake, let's never come back.", "Ưu đãi toàn giả, sau này đừng đến nữa."],
        ],
        v: [
          { npc: ["说实话，我还是觉得没用满减有点可惜。", "Honestly, I still feel it's a shame we didn't use the discount.", "Nói thật, tôi vẫn thấy không dùng giảm giá hơi tiếc."], ok: ["嗯，有道理，钱要花在刀刃上。", "Mm, makes sense: spend money where it counts.", "Ừ, có lý, tiền phải tiêu đúng chỗ."] },
          {
            npc: ["别人都在凑单，我们是不是亏了？", "Everyone else is padding orders. Did we lose out?", "Người khác đều mua gộp, mình có thiệt không?"],
            ok: ["你这么说我就明白了。", "Put that way, I get it.", "Bạn nói vậy là tôi hiểu rồi."],
            say: [
              ["没亏，我们只买需要的，花得最少。", "No, we bought only what we need and spent least.", "Không thiệt, mình chỉ mua thứ cần, tiêu ít nhất.", "direct"],
              ["凑单看着便宜，实付反而高。", "Padding looks cheap, but you pay more.", "Mua gộp trông rẻ, thực trả lại cao hơn.", "direct"],
              ["哪天人多了，我们再凑单。", "When there are more of us, we'll pad the order.", "Hôm nào đông người, mình hẵng mua gộp.", "colloquial"],
            ],
          },
          {
            npc: ["你怎么这么会算账？", "How are you so good with money?", "Sao bạn tính toán giỏi thế?"],
            ok: ["学到了，下次我也这么算。", "Learned something. I'll do the same next time.", "Học được rồi, lần sau tôi cũng tính vậy."],
            say: [
              ["就一个原则：需要多少买多少。", "One rule: buy what you need.", "Chỉ một nguyên tắc: cần bao nhiêu mua bấy nhiêu.", "direct"],
              ["别看折扣多大，看最后付多少。", "Don't look at the discount, look at the final bill.", "Đừng nhìn mức giảm, nhìn số tiền cuối cùng.", "direct"],
              ["满减留到团购的时候用。", "Save spend-and-save for group orders.", "Giảm theo mức chi để dành lúc mua nhóm.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e6",
        title: ["做出最终决定", "Make the final decision", "Đưa ra quyết định cuối"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "register", "qr", "receipt"),
        prop: { type: "mixue_order", prompt: ["Order exactly what you need (two drinks) and pay. Check the amount before you pay.", "Gọi đúng thứ bạn cần (hai ly) và thanh toán. Kiểm tra số tiền trước khi trả."], mixue: { step: "paid", items: 2, product: "passion", promos: ["spend20", "new_coupon"] } },
        remember: { mixue: { order: true, ordered: ["passion", "peach"] } },
        opts: [
          ["就这两杯：一杯百香果果茶，一杯桃桃冰沙用尝鲜券，实付十三块，对吧？", "Just these two: a passion-fruit tea, and a peach slush with the new-item coupon. Thirteen to pay, right?", "Chỉ hai ly này: một trà chanh dây, một đá xay đào dùng phiếu thử món mới, thực trả mười ba tệ, đúng không?", true, ["State the order, the offer and the amount: no surprises at the scanner.", "Nói rõ đơn, ưu đãi và số tiền: không bất ngờ khi quét mã."]],
          ["不凑满减了，按原价买这两杯。", "We won't pad for the discount; these two at normal price.", "Không mua gộp nữa, mua hai ly này theo giá gốc."],
          ["麻烦先给我看一下最后的金额。", "Could you show me the final amount first?", "Phiền cho tôi xem số tiền cuối cùng trước."],
        ],
        wrong: [
          ["给我二十杯，凑满减。", "Give me twenty drinks to hit the discount.", "Cho tôi hai mươi ly cho đủ giảm giá."],
          ["我不看金额，直接扣吧。", "I won't look at the amount, just charge me.", "Tôi không xem số tiền, cứ trừ đi."],
          ["我决定不喝饮料，买一台冰淇淋机。", "I've decided to skip drinks and buy an ice cream machine.", "Tôi quyết không uống, mua một cái máy làm kem."],
        ],
        v: [
          { npc: ["想好了吗？要不要再加一杯凑满减？", "Decided? Want to add one more for the discount?", "Quyết chưa? Có thêm một ly cho đủ giảm không?"], ok: ["对，十三块，请扫码。", "Right, thirteen, please scan.", "Đúng, mười ba tệ, mời quét mã."] },
          {
            npc: ["最后就这些吗？", "Is this everything?", "Cuối cùng chỉ những món này à?"],
            ok: ["好的，金额在屏幕上，您确认。", "OK, the amount's on the screen. Please confirm.", "Được, số tiền trên màn hình, bạn xác nhận."],
            say: [
              ["对，两杯，冰沙用券，十三块。", "Yes, two, coupon on the slush, thirteen.", "Đúng, hai ly, đá xay dùng phiếu, mười ba tệ.", "direct"],
              ["就这些，不用凑单了。", "That's all, no padding.", "Chỉ vậy, không cần mua gộp.", "direct"],
              ["付款前让我看看总价。", "Let me see the total before paying.", "Cho tôi xem tổng trước khi trả.", "direct"],
            ],
          },
          {
            npc: ["这样的话用不了满减哦，确定吗？", "That way you can't use spend-and-save, sure?", "Như vậy thì không dùng được giảm theo mức chi, chắc chưa?"],
            ok: ["明白，按您说的来。", "Understood, as you say.", "Hiểu rồi, làm theo ý bạn."],
            say: [
              ["确定，两杯就够了，冰沙用尝鲜券。", "Sure, two's enough, coupon on the slush.", "Chắc chắn, hai ly là đủ, đá xay dùng phiếu thử món.", "direct"],
              ["确定，原价就原价。", "Sure, full price is fine.", "Chắc chắn, giá gốc cũng được.", "colloquial"],
              ["确定，麻烦再报一下总价。", "Yes, please tell me the total again.", "Chắc chắn, phiền đọc lại tổng tiền.", "polite"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["一次复杂的消费纠纷", "A Complicated Customer-Service Issue", "Một tranh chấp phức tạp"],
    summary: ["A big order comes out with one item missing and one drink made wrong. Lay out the facts, listen, make a fair request, escalate calmly to the manager and agree a solution.", "Một đơn lớn thiếu một món và làm sai một ly. Trình bày sự việc, lắng nghe, đưa ra yêu cầu hợp lý, bình tĩnh trình lên cửa hàng trưởng và thống nhất cách giải quyết."],
    events: [
      {
        id: "e1",
        title: ["发现订单有问题", "Spot the problems", "Phát hiện đơn có vấn đề"],
        bg: "mx_pickup",
        npc: N.staff,
        rush: true,
        mood: "surprised",
        hot: MX("mx_pickup", "bag", "label", "screen", "milktea"),
        recall: [{ when: "mixue:issue", npc: ["一零七号的单都在袋子里了……您之前好像遇到过问题，这次先自己检查一下吧。", "Order 107's all in the bag… you've had trouble before, so check it yourself first.", "Đơn số một trăm linh bảy đều trong túi rồi… lần trước bạn từng gặp sự cố, lần này tự kiểm tra trước nhé."] }],
        remember: { mixue: { pastOrderIssue: "漏单和做错" } },
        opts: [
          ["不好意思，我核对了一下，少了一支甜筒，还有一杯奶茶应该是去冰，这杯是正常冰。", "Sorry, I've checked: one cone is missing, and a milk tea should be no ice but this one has normal ice.", "Xin lỗi, tôi đối chiếu rồi, thiếu một kem ốc quế, và một ly trà sữa đáng lẽ không đá nhưng ly này đá bình thường.", true, ["State both problems at once, precisely: missing (少了) and wrong (应该是…).", "Nêu cả hai vấn đề cùng lúc, chính xác: thiếu (少了) và sai (应该是…)."]],
          ["这单有两个问题，我一个一个说。", "There are two problems with this order; I'll go one by one.", "Đơn này có hai vấn đề, tôi nói từng cái."],
          ["数量好像不对，麻烦您也对一下。", "The count seems off. Could you check as well?", "Số lượng hình như không đúng, phiền anh/chị đối chiếu luôn."],
        ],
        wrong: [
          ["算了，少一支就少一支吧。", "Forget it, one cone less is fine.", "Thôi, thiếu một cây thì thiếu."],
          ["你们是故意少给的吧！", "You shorted me on purpose, didn't you!", "Các bạn cố tình đưa thiếu phải không!"],
          ["袋子很漂亮，谢谢。", "Lovely bag, thanks.", "Túi đẹp quá, cảm ơn."],
        ],
        v: [
          { npc: ["一零七号，您的单齐了，拿好！", "Number 107, your order's complete, here you go!", "Số một trăm linh bảy, đơn của bạn đủ rồi, cầm nhé!"], ok: ["啊？我看一下……确实，甜筒漏了，奶茶也做错了。", "Huh? Let me see… yes, the cone was missed and the milk tea's wrong.", "Hả? Để tôi xem… đúng là sót kem, trà sữa cũng làm sai."] },
          {
            npc: ["东西都在袋子里了，还有问题吗？", "Everything's in the bag. Any problem?", "Đồ trong túi hết rồi, còn vấn đề gì không?"],
            ok: ["您说得对，我马上查。", "You're right, I'll check right away.", "Bạn nói đúng, tôi kiểm tra ngay."],
            say: [
              ["有，少一支甜筒，一杯奶茶冰也不对。", "Yes: one cone short, and a milk tea has the wrong ice.", "Có, thiếu một kem, một trà sữa sai mức đá.", "direct"],
              ["有两处问题，我分开说。", "Two problems; I'll take them one at a time.", "Có hai chỗ có vấn đề, tôi nói riêng.", "direct"],
              ["数量对不上，麻烦一起核对。", "The count doesn't add up, let's check together.", "Số lượng không khớp, phiền cùng đối chiếu.", "polite"],
            ],
          },
          {
            npc: ["忙死了……一零七号，好了！", "So busy… number 107, ready!", "Bận chết mất… số một trăm linh bảy, xong!"],
            ok: ["抱歉抱歉，太忙了没注意。", "Sorry, sorry, too busy to notice.", "Xin lỗi xin lỗi, bận quá không để ý."],
            say: [
              ["辛苦了，不过少了一支甜筒，奶茶也应该是去冰。", "Thanks for your work, but a cone's missing and the milk tea should be no ice.", "Vất vả rồi, nhưng thiếu một kem, trà sữa cũng phải là không đá.", "warm"],
              ["稍等，这单有两个问题。", "One moment, this order has two issues.", "Khoan, đơn này có hai vấn đề.", "direct"],
              ["数目好像不对，您看看。", "The numbers look off, have a look.", "Số lượng hình như sai, anh/chị xem.", "polite"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["整理订单信息", "Lay out the evidence", "Sắp xếp thông tin đơn"],
        bg: "mx_pickup",
        npc: N.staff,
        hot: MX("mx_pickup", "label", "screen", "bag"),
        opts: [
          ["这是订单截图：第六行是甜筒两支，现在只有一支；第三行奶茶写着去冰，杯贴上却是正常冰。", "Here's the order screenshot: line 6 is two cones, there's only one; line 3 says milk tea no ice, but the label says normal ice.", "Đây là ảnh chụp đơn: dòng sáu là hai kem, giờ chỉ có một; dòng ba trà sữa ghi không đá, nhãn lại ghi đá bình thường.", true, ["Point to the line (第几行) and contrast with 却 (but, contrary to expectation).", "Chỉ rõ dòng (第几行) và đối chiếu bằng 却 (nhưng lại)."]],
          ["您对比一下小票和杯贴，就能看出来。", "Compare the receipt with the label and you'll see.", "Anh/chị so hoá đơn với nhãn ly là thấy."],
          ["我把有问题的两项单独拿出来了。", "I've set the two problem items aside.", "Tôi để riêng hai món có vấn đề ra rồi."],
        ],
        wrong: [
          ["我没有证据，但你要相信我。", "I have no proof, but you must believe me.", "Tôi không có bằng chứng, nhưng bạn phải tin tôi."],
          ["小票我扔了，你自己猜吧。", "I threw the receipt away, guess yourself.", "Hoá đơn tôi vứt rồi, bạn tự đoán đi."],
          ["证据就是我很生气。", "The proof is that I'm angry.", "Bằng chứng là tôi rất tức."],
        ],
        v: [
          { npc: ["您能给我看一下订单吗？我得核对。", "Could you show me the order? I need to check.", "Bạn cho tôi xem đơn được không? Tôi phải đối chiếu."], ok: ["清清楚楚，确实是我们的问题。", "Crystal clear. It's definitely our fault.", "Rõ ràng rành mạch, đúng là lỗi bên tôi."] },
          {
            npc: ["系统里显示都做了啊……", "The system shows it was all made…", "Hệ thống hiển thị làm hết rồi mà…"],
            ok: ["我看到了，是做的时候弄错了。", "I see it, it went wrong when it was made.", "Tôi thấy rồi, lúc làm bị nhầm."],
            say: [
              ["您看截图：甜筒两支，现在一支；奶茶写去冰，杯贴却是正常冰。", "See the screenshot: two cones, now one; milk tea says no ice, but the label says normal.", "Anh/chị xem ảnh: hai kem, giờ một; trà sữa ghi không đá, nhãn lại đá bình thường.", "detailed"],
              ["小票和杯贴对一下就清楚了。", "Match the receipt to the label and it's clear.", "So hoá đơn với nhãn là rõ.", "direct"],
              ["有问题的我放这边了。", "I've put the problem ones here.", "Món có vấn đề tôi để bên này rồi.", "direct"],
            ],
          },
          {
            npc: ["具体是哪里不对？", "What exactly is wrong?", "Cụ thể là sai ở đâu?"],
            ok: ["明白了，谢谢您整理得这么清楚。", "Understood, thanks for laying it out so clearly.", "Hiểu rồi, cảm ơn bạn sắp xếp rõ ràng thế."],
            say: [
              ["两处：甜筒少一支，奶茶冰量不对。截图在这儿。", "Two: one cone short, milk tea ice wrong. Screenshot's here.", "Hai chỗ: thiếu một kem, trà sữa sai lượng đá. Ảnh chụp đây.", "detailed"],
              ["对比小票就知道了。", "Compare with the receipt and you'll see.", "So với hoá đơn là biết.", "direct"],
              ["这两样是有问题的。", "These two are the problem.", "Hai món này có vấn đề.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["听取员工解释", "Hear the employee out", "Lắng nghe nhân viên giải thích"],
        bg: "mx_pickup",
        npc: N.staff,
        rush: true,
        hot: MX("mx_pickup", "screen", "label", "bag"),
        opts: [
          ["我理解你们现在特别忙，不过这单还是得解决一下。", "I understand you're really busy right now, but this order still needs fixing.", "Tôi hiểu các bạn đang rất bận, nhưng đơn này vẫn phải giải quyết.", true, ["我理解…不过… acknowledges their side before restating yours.", "我理解…不过… ghi nhận phía họ trước khi nhắc lại yêu cầu của mình."]],
          ["您的意思是现在补做要等一会儿，对吗？", "You mean remaking it now will take a while, right?", "Ý anh/chị là giờ làm bù phải chờ một lúc, đúng không?"],
          ["没关系，我可以等，只要能补上。", "That's fine, I can wait, as long as it's made up.", "Không sao, tôi chờ được, miễn là bù đủ."],
        ],
        wrong: [
          ["忙不是我的问题，你们自己想办法！", "Busy isn't my problem, sort yourselves out!", "Bận không phải chuyện của tôi, các bạn tự lo!"],
          ["那我不要了，钱也不用退。", "Then I don't want it, no need to refund.", "Vậy tôi không lấy nữa, khỏi hoàn tiền."],
          ["你说得太快了，我们说英语吧。", "You speak too fast, let's speak English.", "Bạn nói nhanh quá, mình nói tiếng Anh đi."],
        ],
        v: [
          { npc: ["真不好意思，现在外卖单和堂食单挤在一起，机器也忙不过来……", "Really sorry, delivery and walk-in orders are piling up together, the machines can't keep up…", "Thật xin lỗi, giờ đơn giao hàng với đơn tại chỗ dồn lại một lúc, máy cũng không kịp…"], ok: ["谢谢理解，我马上给您补，大概要五分钟。", "Thanks for understanding. I'll make it up now, about five minutes.", "Cảm ơn đã thông cảm, tôi làm bù ngay, khoảng năm phút."] },
          {
            npc: ["冰淇淋机刚在清洗，所以甜筒可能要等一下……", "The ice cream machine was just being cleaned, so the cone may take a moment…", "Máy kem vừa vệ sinh xong, nên kem có thể phải chờ một chút…"],
            ok: ["对，大概七八分钟，您不介意的话我先做奶茶。", "Yes, about seven or eight minutes. If you don't mind, I'll do the milk tea first.", "Đúng, khoảng bảy tám phút, nếu bạn không phiền tôi làm trà sữa trước."],
            say: [
              ["明白你们忙，但这两样还是要补。", "I get that you're busy, but these two still need making.", "Hiểu là các bạn bận, nhưng hai món này vẫn phải bù.", "direct"],
              ["也就是说要等几分钟，是吧？", "So it means waiting a few minutes, right?", "Tức là phải chờ vài phút, đúng không?", "colloquial"],
              ["我不急，补上就行。", "I'm not in a hurry, just make it up.", "Tôi không vội, bù là được.", "direct"],
            ],
          },
          {
            npc: ["这个点人手不够，可能是同事看错了杯贴……", "We're short-staffed right now; a colleague may have misread the label…", "Giờ này thiếu người, có thể đồng nghiệp đọc nhầm nhãn…"],
            ok: ["谢谢您这么体谅。", "Thank you for being so understanding.", "Cảm ơn bạn đã thông cảm."],
            say: [
              ["能理解，不过我们还是得把单弄对。", "Understandable, but we still need to get the order right.", "Hiểu được, nhưng mình vẫn phải làm đúng đơn.", "direct"],
              ["您是说看错了杯贴，对吗？", "You mean the label was misread, right?", "Ý anh/chị là đọc nhầm nhãn, đúng không?", "polite"],
              ["没事，等一下也可以。", "No problem, I can wait a bit.", "Không sao, chờ một chút cũng được.", "warm"],
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["提出合理要求", "Make a fair request", "Đưa ra yêu cầu hợp lý"],
        bg: "mx_pickup",
        npc: N.staff,
        hot: MX("mx_pickup", "milktea", "cone", "label"),
        opts: [
          ["麻烦把少的那支甜筒补上，奶茶重新做一杯去冰的；活动四点开始，能三点五十前好吗？", "Please make up the missing cone and remake the milk tea with no ice. The event starts at four; could it be ready before 3:50?", "Phiền bù cây kem bị thiếu, làm lại ly trà sữa không đá; sự kiện bốn giờ bắt đầu, xong trước ba giờ năm mươi được không?", true, ["Name the fix and the deadline: clear, firm and still polite.", "Nêu cách khắc phục và thời hạn: rõ ràng, dứt khoát mà vẫn lịch sự."]],
          ["如果甜筒来不及，可以先退甜筒的钱吗？", "If the cone can't be done in time, could you refund it?", "Nếu kem không kịp, hoàn tiền kem trước được không?"],
          ["奶茶不用全部重做，只要那一杯就行。", "No need to remake all the milk teas, just that one.", "Trà sữa không cần làm lại hết, chỉ ly đó thôi."],
        ],
        wrong: [
          ["全部重做，再送我们二十杯。", "Remake everything and give us twenty free.", "Làm lại hết và tặng thêm hai mươi ly."],
          ["我要你们店长马上道歉一百次。", "I want your manager to apologise a hundred times now.", "Tôi muốn cửa hàng trưởng xin lỗi một trăm lần ngay."],
          ["随便吧，你们看着办。", "Whatever, do what you like.", "Tuỳ, các bạn muốn sao thì làm."],
        ],
        v: [
          { npc: ["您看希望我们怎么处理？", "How would you like us to handle it?", "Bạn muốn bên tôi xử lý thế nào?"], ok: ["奶茶可以马上做，但甜筒机要等清洗完，我得问一下店长。", "The milk tea can be done now, but the cone machine has to finish cleaning. I need to ask the manager.", "Trà sữa làm ngay được, nhưng máy kem phải vệ sinh xong, tôi phải hỏi cửa hàng trưởng."] },
          {
            npc: ["您有什么要求可以直接说。", "Tell me directly what you need.", "Bạn có yêu cầu gì cứ nói thẳng."],
            ok: ["这个要求合理，我去跟店长说甜筒的事。", "That's reasonable. I'll talk to the manager about the cone.", "Yêu cầu này hợp lý, tôi đi báo cửa hàng trưởng chuyện kem."],
            say: [
              ["补一支甜筒，重做一杯去冰奶茶，三点五十前要。", "One cone made up, one no-ice milk tea remade, by 3:50.", "Bù một kem, làm lại một trà sữa không đá, cần trước ba giờ năm mươi.", "direct"],
              ["甜筒来不及的话，就退那支的钱。", "If the cone won't make it, refund that one.", "Nếu kem không kịp thì hoàn tiền cây đó.", "direct"],
              ["只重做那一杯奶茶就好。", "Just remake that one milk tea.", "Chỉ làm lại ly trà sữa đó là được.", "direct"],
            ],
          },
          {
            npc: ["我们可以补做，您还有别的要求吗？", "We can make them up. Anything else you need?", "Bên tôi làm bù được, bạn còn yêu cầu gì khác không?"],
            ok: ["好，时间我尽量保证，不行我请店长来。", "OK, I'll do my best on time; if not, I'll get the manager.", "Được, thời gian tôi cố đảm bảo, không được tôi mời cửa hàng trưởng."],
            say: [
              ["就是时间，三点五十前能好吗？", "Just the time: ready before 3:50?", "Chỉ là thời gian, trước ba giờ năm mươi xong được không?", "direct"],
              ["甜筒要是做不了，退款也可以。", "If the cone's impossible, a refund is fine.", "Nếu không làm được kem thì hoàn tiền cũng được.", "direct"],
              ["没有了，别的都对。", "No, everything else is right.", "Không còn gì, những thứ khác đều đúng.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e5",
        title: ["与店长沟通", "Talk to the store manager", "Trao đổi với cửa hàng trưởng"],
        bg: "mx_counter",
        npc: N.manager,
        hot: MX("mx_counter", "register", "receipt", "queue"),
        opts: [
          ["陈店长您好，简单说一下：一零七号单少了一支甜筒，一杯奶茶冰量做错了，员工说甜筒机在清洗，我们四点要用。", "Hello Manager Chen, briefly: order 107 is missing a cone and one milk tea has the wrong ice. Your staff say the cone machine is being cleaned, and we need everything by four.", "Chào cửa hàng trưởng Trần, nói ngắn gọn: đơn số một trăm linh bảy thiếu một kem, một ly trà sữa sai lượng đá, nhân viên nói máy kem đang vệ sinh, bốn giờ chúng tôi cần dùng.", true, ["A calm 30-second summary (简单说一下) is the most persuasive thing at escalation.", "Một bản tóm tắt bình tĩnh 30 giây (简单说一下) là cách thuyết phục nhất khi trình lên cấp trên."]],
          ["您好，我不是来投诉的，只是想把问题解决好。", "Hello, I'm not here to complain, I just want to sort the problem out.", "Chào anh, tôi không đến để khiếu nại, chỉ muốn giải quyết ổn thoả."],
          ["员工已经很努力了，主要是时间来不及，想请您帮忙协调。", "Your staff have tried hard; it's mainly the timing. Could you help coordinate?", "Nhân viên đã cố gắng lắm rồi, chủ yếu là không kịp giờ, muốn nhờ anh giúp điều phối."],
        ],
        wrong: [
          ["你就是店长？你们店太差了，我要曝光你们！", "You're the manager? Your shop's awful, I'll expose you!", "Anh là cửa hàng trưởng? Tiệm tệ quá, tôi sẽ bóc phốt!"],
          ["店长，你的员工都该被开除。", "Manager, all your staff should be fired.", "Cửa hàng trưởng, nhân viên của anh nên bị đuổi hết."],
          ["我忘了发生什么了，你问他们吧。", "I forget what happened, ask them.", "Tôi quên chuyện gì rồi, anh hỏi họ đi."],
        ],
        v: [
          { npc: ["您好，我是这里的店长，听说订单出了点问题？", "Hello, I'm the manager here. I hear there's a problem with an order?", "Chào bạn, tôi là cửa hàng trưởng, nghe nói đơn có chút vấn đề?"], ok: ["情况我清楚了，谢谢您说得这么冷静、这么清楚。", "I've got the picture. Thank you for explaining so calmly and clearly.", "Tôi nắm tình hình rồi, cảm ơn bạn đã trình bày bình tĩnh và rõ ràng."] },
          {
            npc: ["员工跟我说了一点，您再详细讲讲？", "My staff told me a bit. Could you go into detail?", "Nhân viên kể tôi nghe một chút, bạn nói chi tiết hơn được không?"],
            ok: ["明白，我们一定给您解决。", "Understood, we'll definitely sort it for you.", "Hiểu rồi, chúng tôi nhất định giải quyết cho bạn."],
            say: [
              ["两件事：少一支甜筒，一杯奶茶冰做错了，四点前要。", "Two things: a cone short, a milk tea with wrong ice, needed by four.", "Hai việc: thiếu một kem, một trà sữa làm sai đá, cần trước bốn giờ.", "direct"],
              ["我只是想把事情解决，不是来吵架的。", "I just want it resolved, I'm not here to argue.", "Tôi chỉ muốn giải quyết, không đến để cãi nhau.", "warm"],
              ["员工尽力了，主要是时间紧，请您协调一下。", "Staff tried their best; time's tight. Please help coordinate.", "Nhân viên đã cố hết sức, chủ yếu là gấp giờ, nhờ anh điều phối.", "formal"],
            ],
          },
          {
            npc: ["不好意思让您久等了，现在是什么情况？", "Sorry to keep you waiting. What's the situation?", "Xin lỗi để bạn chờ lâu, giờ tình hình thế nào?"],
            ok: ["您放心，我来安排。", "Don't worry, I'll arrange it.", "Bạn yên tâm, tôi sắp xếp."],
            say: [
              ["一零七号单少了甜筒，奶茶该去冰却是正常冰。", "Order 107 is missing a cone, and a milk tea that should be no ice has normal ice.", "Đơn một trăm linh bảy thiếu kem, trà sữa đáng lẽ không đá lại đá bình thường.", "direct"],
              ["没关系，我们一起想办法就好。", "That's fine, let's just find a solution together.", "Không sao, mình cùng tìm cách là được.", "warm"],
              ["麻烦您帮忙看看时间上能不能安排。", "Could you see whether the timing can be arranged?", "Phiền anh xem về thời gian có sắp xếp được không.", "formal"],
            ],
          },
        ],
      },
      {
        id: "e6",
        title: ["达成解决方案", "Agree a solution", "Thống nhất cách giải quyết"],
        bg: "mx_counter",
        npc: N.manager,
        hot: MX("mx_counter", "receipt", "register", "promo"),
        opts: [
          ["奶茶马上重做，我接受；甜筒的话，我更希望退款，因为三点五十前做不出来就没意义了。", "Remaking the milk tea now, I accept. For the cone, I'd rather have a refund: if it can't be ready by 3:50, there's no point.", "Làm lại trà sữa ngay, tôi đồng ý; còn kem, tôi muốn hoàn tiền hơn, vì không xong trước ba giờ năm mươi thì cũng vô nghĩa.", true, ["Accept part, counter part, give your reason: fair negotiation, no confrontation.", "Chấp nhận một phần, đề xuất phần còn lại, nêu lý do: thương lượng công bằng, không đối đầu."]],
          ["送优惠券也可以，不过能不能先确认奶茶几点能好？", "A coupon is fine too, but could you first confirm when the milk tea will be ready?", "Tặng phiếu giảm giá cũng được, nhưng xác nhận trước giúp mấy giờ trà sữa xong?"],
          ["这个方案挺公平的，就这么办吧。", "That's a fair solution. Let's go with it.", "Phương án này khá công bằng, cứ vậy đi."],
        ],
        wrong: [
          ["这不够，你们要赔我一千块。", "Not enough, you owe me a thousand kuai.", "Chưa đủ, các anh phải đền tôi một nghìn tệ."],
          ["我不同意任何方案。", "I won't agree to any solution.", "Tôi không đồng ý bất kỳ phương án nào."],
          ["方案是什么意思？我们去吃火锅吧。", "What's a solution? Let's go for hot pot.", "Phương án là gì? Mình đi ăn lẩu đi."],
        ],
        v: [
          { npc: ["我们的方案是：奶茶马上重做，甜筒十分钟后做好，再送您一张满减券。您看可以吗？", "Our proposal: the milk tea remade now, the cone ready in ten minutes, plus a discount coupon. Does that work?", "Phương án của chúng tôi: làm lại trà sữa ngay, kem mười phút nữa xong, tặng thêm bạn một phiếu giảm giá. Bạn thấy được không?"], ok: ["很合理，甜筒按原价退给您，奶茶三分钟好。", "Very reasonable. The cone's refunded at full price, the milk tea's ready in three minutes.", "Rất hợp lý, kem hoàn lại theo giá gốc, trà sữa ba phút nữa xong."] },
          {
            npc: ["甜筒要等机器，大概十分钟，您能接受吗？", "The cone needs the machine, about ten minutes. Is that acceptable?", "Kem phải chờ máy, khoảng mười phút, bạn chấp nhận được không?"],
            ok: ["行，按您说的办。", "Fine, we'll do it your way.", "Được, làm theo ý bạn."],
            say: [
              ["奶茶重做没问题，甜筒来不及就退款吧。", "Remaking the milk tea is fine; if the cone's late, refund it.", "Làm lại trà sữa không vấn đề, kem không kịp thì hoàn tiền.", "direct"],
              ["给券也行，奶茶先告诉我几点好。", "A coupon's fine; first tell me when the milk tea's ready.", "Tặng phiếu cũng được, trà sữa báo tôi mấy giờ xong trước.", "direct"],
              ["十分钟可以，那就这样。", "Ten minutes is OK, let's do that.", "Mười phút được, vậy cứ thế.", "direct"],
            ],
          },
          {
            npc: ["您觉得怎么处理比较公平？", "What do you think would be fair?", "Bạn thấy xử lý thế nào là công bằng?"],
            ok: ["很公平，我马上安排，谢谢您体谅。", "Very fair. I'll arrange it now, thank you for understanding.", "Rất công bằng, tôi sắp xếp ngay, cảm ơn bạn thông cảm."],
            say: [
              ["重做奶茶，甜筒退款，这样最公平。", "Remake the milk tea, refund the cone: fairest that way.", "Làm lại trà sữa, hoàn tiền kem, như vậy công bằng nhất.", "direct"],
              ["给张优惠券也行，但时间要保证。", "A coupon works too, but the timing has to be guaranteed.", "Tặng phiếu cũng được, nhưng phải đảm bảo thời gian.", "direct"],
              ["您安排吧，我相信你们。", "You arrange it, I trust you.", "Anh sắp xếp đi, tôi tin các anh.", "warm"],
            ],
          },
        ],
      },
      {
        id: "e7",
        title: ["反思这次经历", "Look back on it", "Nhìn lại trải nghiệm"],
        bg: "mx_outside",
        npc: N.friend,
        hot: MX("mx_outside", "snow_king", "sign", "door"),
        opts: [
          ["最重要的是先核对再离开，有证据、语气平和，问题就好解决。", "The key is to check before leaving: with evidence and a calm tone, problems are easy to solve.", "Quan trọng nhất là kiểm tra rồi mới đi, có bằng chứng, giọng ôn hoà thì dễ giải quyết.", true, ["Draw the lesson in one sentence: what worked and why.", "Rút ra bài học trong một câu: điều gì hiệu quả và vì sao."]],
          ["下次大订单，我会提前一小时下单，留出出错的时间。", "Next big order, I'll order an hour early to leave room for mistakes.", "Lần sau đơn lớn, tôi sẽ đặt sớm một tiếng để có thời gian phòng sai sót."],
          ["其实店员也不容易，高峰期出错很正常。", "Honestly the staff have it hard; mistakes at peak time are normal.", "Thật ra nhân viên cũng vất vả, giờ cao điểm nhầm là bình thường."],
        ],
        wrong: [
          ["下次我再也不买饮料了。", "I'll never buy drinks again.", "Lần sau tôi không bao giờ mua đồ uống nữa."],
          ["吵架才能解决问题。", "Only arguing solves problems.", "Chỉ cãi nhau mới giải quyết được vấn đề."],
          ["我觉得这件事和天气有关系。", "I think this had to do with the weather.", "Tôi thấy chuyện này liên quan đến thời tiết."],
        ],
        v: [
          { npc: ["今天真是一波三折，你觉得最大的收获是什么？", "Quite the rollercoaster today. What's your biggest takeaway?", "Hôm nay đúng là lắm sóng gió, bạn thấy thu hoạch lớn nhất là gì?"], ok: ["说得好，我都学到了。", "Well said, I learned a lot.", "Nói hay lắm, tôi học được nhiều."] },
          {
            npc: ["要是我，可能当场就急了。", "If it were me, I'd probably have lost it on the spot.", "Nếu là tôi, chắc tại chỗ đã nổi nóng rồi."],
            ok: ["嗯，下次我也这么做。", "Mm, I'll do the same next time.", "Ừ, lần sau tôi cũng làm vậy."],
            say: [
              ["急没用，拿出证据、好好说才有用。", "Getting upset doesn't help; evidence and calm words do.", "Nóng vội vô ích, đưa bằng chứng, nói tử tế mới có ích.", "direct"],
              ["以后大单早点下，留个余量。", "Order big ones earlier from now on, leave a margin.", "Sau này đơn lớn đặt sớm, chừa khoảng dư.", "direct"],
              ["店员也挺难的，大家互相理解吧。", "The staff have it tough too; let's understand each other.", "Nhân viên cũng vất vả, mọi người thông cảm cho nhau.", "warm"],
            ],
          },
          {
            npc: ["下次再遇到，你会怎么做？", "If it happens again, what will you do?", "Lần sau gặp lại, bạn sẽ làm gì?"],
            ok: ["你真成了蜜雪冰城消费高手了！", "You've really become a Mixue master!", "Bạn thành cao thủ Mixue thật rồi!"],
            say: [
              ["当场核对，有问题马上说，别等到回去。", "Check on the spot, speak up at once, don't wait till later.", "Kiểm tra tại chỗ, có vấn đề nói ngay, đừng đợi về rồi.", "detailed"],
              ["提前下单，给出错留时间。", "Order early, leave time for errors.", "Đặt sớm, chừa thời gian cho sai sót.", "direct"],
              ["态度好一点，事情反而好办。", "Be nicer and things actually go smoother.", "Thái độ tốt hơn thì việc lại dễ xong.", "direct"],
            ],
          },
        ],
      },
    ],
  },
];
