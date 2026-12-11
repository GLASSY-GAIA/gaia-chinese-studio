import type { ArcSrc } from "@/data/story/author";
import { CHEN, FRIEND, H, LIN, ZHANG } from "../world";

/** HSK 6 · 应对高级面试与复杂业务问题: the director round, a three-store case study, then pay and terms. */
export const RJ_HSK6: ArcSrc[] = [
  {
    id: "arc1",
    title: ["与区域运营总监面试", "Interviewing with the Regional Operations Director", "Phỏng vấn với giám đốc vận hành khu vực"],
    summary: ["张总 asks the big questions: retail trends, a growth plan, a struggling branch, quick wins versus structural fixes, managing people and disagreeing with him.", "张总 hỏi những câu lớn: xu hướng bán lẻ, kế hoạch tăng trưởng, chi nhánh gặp khó, giải pháp nhanh và gốc rễ, quản lý con người và bất đồng với ông."],
    events: [
      {
        id: "e1",
        title: ["介绍零售行业趋势", "Retail trends", "Xu hướng ngành bán lẻ"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "map", "skyline"),
        opts: [
          ["顾客越来越习惯线上下单，实体店的优势在于体验、即时性和信任，所以要做线上线下结合。", "Shoppers increasingly order online; physical stores win on experience, immediacy and trust, so online and offline must work together.", "Khách ngày càng quen đặt hàng online; lợi thế của cửa hàng thực là trải nghiệm, tính tức thời và niềm tin, nên phải kết hợp online và offline.", true, ["Name the shift, then the store's edge (体验、即时性、信任), then the response (线上线下结合).", "Nêu chuyển dịch, rồi lợi thế của cửa hàng (trải nghiệm, tức thời, niềm tin), rồi cách ứng phó (kết hợp online-offline)."]],
          ["即时配送发展很快，门店也可以变成附近顾客的前置仓。", "Instant delivery is booming; stores can double as forward warehouses for nearby customers.", "Giao hàng tức thì phát triển nhanh, cửa hàng cũng có thể thành kho tiền phương cho khách gần đó."],
          ["年轻顾客更看重性价比和购物体验，不只是价格。", "Younger shoppers care about value and experience, not just price.", "Khách trẻ coi trọng đáng đồng tiền và trải nghiệm mua sắm, không chỉ giá."],
        ],
        wrong: [
          ["电商会让所有实体店在明年消失。", "E-commerce will make every physical store vanish next year.", "Thương mại điện tử sẽ khiến mọi cửa hàng thực biến mất vào năm sau."],
          ["零售行业二十年都没有变化。", "Retail hasn't changed in twenty years.", "Ngành bán lẻ hai mươi năm nay không thay đổi gì."],
        ],
        v: [
          { npc: ["电商和即时零售对实体店冲击很大，你怎么看？", "E-commerce and instant retail hit physical stores hard. What's your view?", "Thương mại điện tử và bán lẻ tức thì tác động mạnh đến cửa hàng thực, bạn nghĩ sao?"], ok: ["看得比较全面，不是简单地说“线下不行了”。", "A rounded view, not just 'offline is finished'.", "Nhìn khá toàn diện, không đơn giản nói “offline hết thời”."] },
          {
            npc: ["这几年顾客的购物习惯变了很多，对我们意味着什么？", "Shopping habits have changed a lot. What does it mean for us?", "Mấy năm nay thói quen mua sắm thay đổi nhiều, điều đó có ý nghĩa gì với chúng ta?"],
            ok: ["看得比较全面，不是简单地说“线下不行了”。", "A rounded view, not just 'offline is finished'.", "Nhìn khá toàn diện, không đơn giản nói “offline hết thời”."],
            say: [["线上越来越方便，门店要靠体验和即时性取胜，两边打通。", "Online keeps getting easier; stores must win on experience and immediacy, with both channels connected.", "Online ngày càng tiện, cửa hàng phải thắng bằng trải nghiệm và tính tức thời, kết nối hai bên.", "detailed"], ["门店可以兼做配送点，三十分钟送到家。", "Stores can double as delivery points: home in thirty minutes.", "Cửa hàng có thể kiêm điểm giao hàng, ba mươi phút tới nhà.", "direct"], ["年轻人买东西更看重体验和性价比。", "Young people shop for experience and value.", "Người trẻ mua sắm coi trọng trải nghiệm và đáng đồng tiền.", "colloquial"]],
          },
          {
            npc: ["你觉得未来五年，实体零售的机会在哪里？", "Where are the opportunities for physical retail in the next five years?", "Theo bạn năm năm tới cơ hội của bán lẻ truyền thống nằm ở đâu?"],
            ok: ["看得比较全面，不是简单地说“线下不行了”。", "A rounded view, not just 'offline is finished'.", "Nhìn khá toàn diện, không đơn giản nói “offline hết thời”."],
            say: [["机会在于把门店的体验和信任，跟线上的便利结合起来。", "In combining the store's experience and trust with online convenience.", "Cơ hội nằm ở việc kết hợp trải nghiệm và niềm tin của cửa hàng với sự tiện lợi online.", "formal"], ["社区门店做即时配送，离顾客最近就是优势。", "Community stores doing instant delivery: being closest is the advantage.", "Cửa hàng khu dân cư làm giao nhanh, gần khách nhất chính là lợi thế.", "detailed"], ["抓住重视体验的年轻顾客。", "Win the young shoppers who value experience.", "Nắm bắt khách trẻ coi trọng trải nghiệm.", "direct"]],
          },
        ],
      },
      {
        id: "e2",
        title: ["如何提高门店业绩", "A plan to grow a store", "Cách nâng cao hiệu quả cửa hàng"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "table", "folder"),
        recall: [{ when: "cand:strength=analytical", npc: ["你一直说自己擅长数据。好，用数据框架告诉我，一家店的业绩怎么提升。", "You keep saying you're good with data. Fine: use a data framework to tell me how to grow a store.", "Bạn luôn nói mình giỏi số liệu. Được, dùng khung số liệu nói tôi nghe cách nâng hiệu quả một cửa hàng."] }],
        opts: [
          ["我会从客流量、转化率、客单价和复购率四个指标入手，每个指标配一个具体动作。", "I'd work on four metrics, traffic, conversion, basket size and repeat rate, each with one concrete action.", "Tôi sẽ bắt đầu từ bốn chỉ số: lưu lượng khách, tỷ lệ chuyển đổi, giá trị đơn và tỷ lệ mua lại, mỗi chỉ số một hành động cụ thể.", true, ["The four-metric chain is the language directors think in; pairing each with an action shows execution.", "Chuỗi bốn chỉ số là ngôn ngữ của giám đốc; gắn mỗi chỉ số với hành động cho thấy khả năng thực thi."]],
          ["客单价可以靠组合促销和关联陈列来提高。", "Basket size can rise through bundle offers and cross-merchandising.", "Giá trị đơn có thể tăng nhờ khuyến mãi theo combo và trưng bày liên kết."],
          ["复购率最容易被忽视，会员运营很关键。", "Repeat rate is most often overlooked; membership is key.", "Tỷ lệ mua lại hay bị bỏ qua nhất, vận hành thành viên rất quan trọng."],
        ],
        wrong: [
          ["业绩只看销售额就够了，其他指标不重要。", "Sales alone is enough; other metrics don't matter.", "Hiệu quả chỉ cần nhìn doanh số, các chỉ số khác không quan trọng."],
          ["多开几家店，业绩自然就好了。", "Open more stores and performance will sort itself out.", "Mở thêm vài cửa hàng, hiệu quả tự khắc tốt."],
        ],
        v: [
          { npc: ["一家店的业绩要提升，你的思路是什么？", "How would you think about growing a store's results?", "Muốn nâng hiệu quả một cửa hàng, hướng suy nghĩ của bạn là gì?"], ok: ["有框架，也有动作，这是管理者的思维。", "A framework with actions: that's how a manager thinks.", "Có khung, có hành động, đó là tư duy của người quản lý."] },
          {
            npc: ["给你一家普通的门店，三个月内怎么把业绩做上去？", "Given an ordinary store, how do you raise results within three months?", "Giao bạn một cửa hàng bình thường, trong ba tháng làm sao nâng hiệu quả?"],
            ok: ["有框架，也有动作，这是管理者的思维。", "A framework with actions: that's how a manager thinks.", "Có khung, có hành động, đó là tư duy của người quản lý."],
            say: [["把业绩拆成客流、转化、客单、复购四块，各自定一个动作。", "Split results into traffic, conversion, basket and repeat, with one action each.", "Tách hiệu quả thành bốn mảng lượng khách, chuyển đổi, giá trị đơn, mua lại, mỗi mảng một hành động.", "detailed"], ["用组合促销和关联陈列把客单价做高。", "Use bundles and cross-merchandising to push up basket size.", "Dùng khuyến mãi combo và trưng bày liên kết để tăng giá trị đơn.", "direct"], ["重点抓会员，提高复购。", "Focus on members to lift repeat purchases.", "Tập trung vào thành viên, tăng mua lại.", "colloquial"]],
          },
          {
            npc: ["说说你的业绩提升方案。", "Talk me through your plan for better results.", "Nói về phương án nâng hiệu quả của bạn."],
            ok: ["有框架，也有动作，这是管理者的思维。", "A framework with actions: that's how a manager thinks.", "Có khung, có hành động, đó là tư duy của người quản lý."],
            say: [["我的方案围绕四个核心指标展开，每个指标都有负责人和目标。", "My plan centres on four core metrics, each with an owner and a target.", "Phương án của tôi xoay quanh bốn chỉ số cốt lõi, mỗi chỉ số có người phụ trách và mục tiêu.", "formal"], ["我会先做关联陈列，带动客单价。", "I'd start with cross-merchandising to drive basket size.", "Tôi sẽ làm trưng bày liên kết trước, kéo giá trị đơn lên.", "direct"], ["老顾客是最稳定的，我会先做会员复购。", "Regulars are the most stable; I'd start with member repeat purchases.", "Khách quen ổn định nhất, tôi sẽ làm mua lại của thành viên trước.", "polite"]],
          },
        ],
      },
      {
        id: "e3",
        title: ["分析门店经营问题", "Diagnose a struggling branch", "Phân tích vấn đề kinh doanh của cửa hàng"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "map", "folder"),
        opts: [
          ["这三个问题可能是连在一起的：库存积压说明订货不准，缺货和过期又会带来投诉，最后影响销售。", "These three may be linked: excess stock means poor ordering; stock-outs and expiry cause complaints, which then hit sales.", "Ba vấn đề này có thể liên kết: tồn kho ứ đọng cho thấy đặt hàng không chuẩn; hết hàng và hết hạn gây khiếu nại, cuối cùng ảnh hưởng doanh số.", true, ["连在一起 (linked) moves you from listing symptoms to finding a causal chain.", "连在一起 (liên kết với nhau) đưa bạn từ liệt kê triệu chứng sang tìm chuỗi nguyên nhân."]],
          ["我会先看投诉内容，找出顾客最不满意的地方。", "I'd read the complaints first to find what upsets customers most.", "Tôi sẽ xem nội dung khiếu nại trước, tìm điều khách không hài lòng nhất."],
          ["库存周转率太低，我会先清理滞销商品。", "Stock turnover is too low; I'd clear slow movers first.", "Vòng quay tồn kho quá thấp, tôi sẽ xử lý hàng bán chậm trước."],
        ],
        wrong: [
          ["销售下降、库存多、投诉多，都是运气不好。", "Falling sales, overstock, complaints: all bad luck.", "Doanh số giảm, tồn kho nhiều, khiếu nại nhiều, đều do xui."],
          ["投诉不重要，只要库存少了就行。", "Complaints don't matter as long as stock goes down.", "Khiếu nại không quan trọng, chỉ cần tồn kho giảm là được."],
        ],
        v: [
          { npc: ["番禺店销售下滑、库存积压、投诉增加，你怎么分析？", "Panyu has falling sales, piled-up stock and rising complaints. How do you analyse it?", "Cửa hàng Phiên Ngung doanh số giảm, tồn kho ứ đọng, khiếu nại tăng, bạn phân tích thế nào?"], ok: ["你在找问题之间的关系，很好。", "You're looking for links between the problems. Good.", "Bạn đang tìm mối liên hệ giữa các vấn đề, rất tốt."] },
          {
            npc: ["一家店同时出了几个问题，你先抓哪个？", "One store has several problems at once. Which do you tackle first?", "Một cửa hàng cùng lúc có vài vấn đề, bạn nắm cái nào trước?"],
            ok: ["你在找问题之间的关系，很好。", "You're looking for links between the problems. Good.", "Bạn đang tìm mối liên hệ giữa các vấn đề, rất tốt."],
            say: [["先看它们是不是一条链：订货不准导致积压和缺货，再引起投诉。", "First see if they're one chain: bad ordering causes overstock and stock-outs, then complaints.", "Trước hết xem có phải một chuỗi: đặt hàng sai dẫn đến ứ đọng và hết hàng, rồi gây khiếu nại.", "detailed"], ["先从投诉入手，听听顾客怎么说。", "Start with the complaints; hear what customers say.", "Bắt đầu từ khiếu nại, nghe khách nói gì.", "direct"], ["先处理滞销品，把库存周转提上来。", "Deal with slow movers to lift stock turnover.", "Xử lý hàng bán chậm trước, nâng vòng quay tồn kho.", "colloquial"]],
          },
          {
            npc: ["这些数据背后，真正的问题是什么？", "What's the real problem behind these numbers?", "Đằng sau số liệu này, vấn đề thật sự là gì?"],
            ok: ["你在找问题之间的关系，很好。", "You're looking for links between the problems. Good.", "Bạn đang tìm mối liên hệ giữa các vấn đề, rất tốt."],
            say: [["我判断根源在订货和库存管理，其余是连锁反应。", "I'd say the root is ordering and stock control; the rest is knock-on.", "Tôi cho rằng gốc rễ ở khâu đặt hàng và quản lý tồn kho, còn lại là phản ứng dây chuyền.", "formal"], ["投诉里说得最多的是什么，就是真正的问题。", "Whatever complaints mention most is the real issue.", "Khiếu nại nói nhiều nhất điều gì, đó là vấn đề thật.", "colloquial"], ["周转率只有五点一，明显卖不动。", "Turnover's only 5.1; it clearly isn't selling.", "Vòng quay chỉ 5,1, rõ ràng bán không chạy.", "direct"]],
          },
        ],
      },
      {
        id: "e4",
        title: ["制定改善方案", "Short-term and long-term fixes", "Lập phương án cải thiện"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "table", "folder", "projector"),
        opts: [
          ["短期先处理临期和滞销商品、补齐缺货；长期改订货系统，按销量预测来订。", "Short term: clear near-expiry and slow stock and fill gaps. Long term: fix ordering so it follows sales forecasts.", "Ngắn hạn xử lý hàng cận date và bán chậm, bù hàng thiếu; dài hạn sửa hệ thống đặt hàng theo dự báo bán.", true, ["短期…长期… separates firefighting from the structural fix: exactly what the director wants.", "短期…长期… tách việc chữa cháy và sửa gốc: đúng điều giám đốc muốn."]],
          ["先止血，再治病：一周内把投诉降下来，一个季度内调整人员培训。", "Stop the bleeding, then treat the illness: cut complaints within a week, retrain staff within a quarter.", "Cầm máu trước, chữa bệnh sau: trong một tuần giảm khiếu nại, trong một quý điều chỉnh đào tạo nhân viên."],
          ["长期来看，要让店长有更多订货的权限，更了解本地顾客。", "Long term, give store managers more ordering authority, since they know local shoppers.", "Về lâu dài, cho cửa hàng trưởng nhiều quyền đặt hàng hơn để sát khách địa phương."],
        ],
        wrong: [
          ["短期和长期都一样，先什么都不做。", "Short or long term, same thing: do nothing for now.", "Ngắn hạn dài hạn như nhau, tạm thời không làm gì."],
          ["长期方案就是每年换一个店长。", "The long-term plan is a new store manager every year.", "Phương án dài hạn là mỗi năm thay một cửa hàng trưởng."],
        ],
        v: [
          { npc: ["方案要分轻重缓急。哪些马上做，哪些慢慢改？", "A plan needs priorities. What do you do now, and what do you change over time?", "Phương án phải phân nặng nhẹ. Việc nào làm ngay, việc nào sửa dần?"], ok: ["主次分明，短期见效，长期治本。", "Clear priorities: quick results now, root fix later.", "Rõ chính phụ, ngắn hạn thấy hiệu quả, dài hạn trị tận gốc."] },
          {
            npc: ["你的方案里，第一周做什么？第一年做什么？", "In your plan, what happens in week one? In year one?", "Trong phương án, tuần đầu làm gì? Năm đầu làm gì?"],
            ok: ["主次分明，短期见效，长期治本。", "Clear priorities: quick results now, root fix later.", "Rõ chính phụ, ngắn hạn thấy hiệu quả, dài hạn trị tận gốc."],
            say: [["第一周清临期品、补缺货；第一年换成按预测订货。", "Week one: clear near-expiry, fill gaps. Year one: switch to forecast-based ordering.", "Tuần đầu xử lý hàng cận date, bù hàng thiếu; năm đầu chuyển sang đặt hàng theo dự báo.", "detailed"], ["先把投诉压下来，然后系统地做培训。", "Bring complaints down first, then train systematically.", "Giảm khiếu nại trước, rồi đào tạo bài bản.", "direct"], ["长期要给店长更多自主权。", "Long term, give store managers more autonomy.", "Lâu dài cần cho cửa hàng trưởng nhiều quyền tự chủ hơn.", "polite"]],
          },
          {
            npc: ["资源有限，你怎么安排先后顺序？", "Resources are limited. How do you sequence things?", "Nguồn lực có hạn, bạn sắp xếp thứ tự trước sau thế nào?"],
            ok: ["主次分明，短期见效，长期治本。", "Clear priorities: quick results now, root fix later.", "Rõ chính phụ, ngắn hạn thấy hiệu quả, dài hạn trị tận gốc."],
            say: [["影响顾客的先做，比如缺货和临期；系统性的问题分阶段改。", "Customer-facing first, like gaps and near-expiry; system issues in phases.", "Việc ảnh hưởng khách làm trước, như hết hàng và cận date; vấn đề hệ thống sửa theo giai đoạn.", "formal"], ["先止血后治病，一周和一个季度两个节点。", "Stop the bleeding, then cure: milestones at one week and one quarter.", "Cầm máu trước chữa bệnh sau, hai mốc một tuần và một quý.", "colloquial"], ["订货权下放给店长，是长期要做的。", "Handing ordering power to store managers is the long-term move.", "Giao quyền đặt hàng cho cửa hàng trưởng là việc lâu dài.", "direct"]],
          },
        ],
      },
      {
        id: "e5",
        title: ["如何管理团队", "Managing a team", "Cách quản lý đội ngũ"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "table", "dashboard", "mic"),
        opts: [
          ["我会先了解员工为什么服务不好，是不会、不想，还是太忙，再对症下药。", "I'd first find out why service is weak: can't, won't, or too busy, then treat the cause.", "Tôi sẽ tìm hiểu vì sao nhân viên phục vụ kém: không biết, không muốn hay quá bận, rồi chữa đúng bệnh.", true, ["不会、不想、太忙 separates skill, motivation and workload: three different fixes.", "不会、不想、太忙 tách kỹ năng, động lực và khối lượng việc: ba cách xử lý khác nhau."]],
          ["KPI要清楚，但也要让大家看到做好了有什么奖励。", "KPIs must be clear, and people should see the reward for doing well.", "KPI phải rõ ràng, nhưng cũng phải để mọi người thấy làm tốt thì được thưởng gì."],
          ["我会每天班前花五分钟表扬做得好的同事。", "I'd spend five minutes before each shift praising good work.", "Mỗi ngày trước ca tôi dành năm phút khen đồng nghiệp làm tốt."],
        ],
        wrong: [
          ["员工不听话就直接开除。", "Fire staff who don't obey.", "Nhân viên không nghe lời thì đuổi thẳng."],
          ["管理团队就是每天发红包。", "Managing a team means handing out red envelopes every day.", "Quản lý đội là mỗi ngày phát lì xì."],
        ],
        v: [
          { npc: ["如果门店员工服务质量差，你作为管理者怎么带？", "If store staff give poor service, how would you lead them?", "Nếu nhân viên phục vụ kém, là người quản lý bạn dẫn dắt thế nào?"], ok: ["先找原因再管人，比只盯KPI有效。", "Finding the cause before managing people beats only chasing KPIs.", "Tìm nguyên nhân rồi mới quản người, hiệu quả hơn chỉ nhìn KPI."] },
          {
            npc: ["怎么让员工既完成KPI，又愿意好好服务？", "How do you get staff to hit KPIs and still want to serve well?", "Làm sao để nhân viên vừa đạt KPI vừa sẵn lòng phục vụ tốt?"],
            ok: ["先找原因再管人，比只盯KPI有效。", "Finding the cause before managing people beats only chasing KPIs.", "Tìm nguyên nhân rồi mới quản người, hiệu quả hơn chỉ nhìn KPI."],
            say: [["先搞清楚是能力、意愿还是工作量的问题。", "Work out whether it's skill, will or workload.", "Làm rõ là vấn đề năng lực, ý muốn hay khối lượng việc.", "direct"], ["目标清楚，奖励也要看得见。", "Clear goals, and rewards people can see.", "Mục tiêu rõ ràng, phần thưởng cũng phải thấy được.", "detailed"], ["多表扬，让大家有成就感。", "Praise often so people feel they're achieving.", "Khen nhiều, để mọi người có cảm giác thành tựu.", "warm"]],
          },
          {
            npc: ["你没有带过大团队，凭什么能管好？", "You've never led a big team. What makes you think you can?", "Bạn chưa từng dẫn đội lớn, dựa vào đâu quản tốt được?"],
            ok: ["先找原因再管人，比只盯KPI有效。", "Finding the cause before managing people beats only chasing KPIs.", "Tìm nguyên nhân rồi mới quản người, hiệu quả hơn chỉ nhìn KPI."],
            say: [["我会先倾听，分清员工是不会、不愿还是忙不过来。", "I'd listen first and tell apart can't, won't and overloaded.", "Tôi sẽ lắng nghe trước, phân biệt nhân viên không biết, không muốn hay làm không xuể.", "formal"], ["我会把KPI和激励讲清楚，让大家知道努力有回报。", "I'd explain KPIs and incentives so effort is seen to pay.", "Tôi sẽ nói rõ KPI và khuyến khích để mọi người biết cố gắng có đền đáp.", "detailed"], ["从小事做起，比如每天表扬做得好的人。", "Start small, like praising good work every day.", "Bắt đầu từ việc nhỏ, như mỗi ngày khen người làm tốt.", "polite"]],
          },
        ],
      },
      {
        id: "e6",
        title: ["面对不同意见", "Disagreeing respectfully", "Đối diện ý kiến khác"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "table", "mic"),
        opts: [
          ["我理解您的考虑，打折见效快。不过数据显示问题在转化率，打折可能会伤毛利，我建议先试服务改善。", "I see your point: discounts work fast. But the data puts the problem in conversion, and discounting could hurt margin, so I'd test service first.", "Tôi hiểu cân nhắc của anh, giảm giá thấy hiệu quả nhanh. Nhưng số liệu cho thấy vấn đề ở chuyển đổi, giảm giá có thể hại biên lợi nhuận, tôi đề nghị thử cải thiện dịch vụ trước.", true, ["我理解您的考虑，不过… acknowledges the senior view before disagreeing with data.", "我理解您的考虑，不过… ghi nhận ý kiến cấp trên trước khi phản biện bằng số liệu."]],
          ["可以两个方案各在一家店试一个月，用结果来决定。", "We could test each plan in one store for a month and let the results decide.", "Có thể thử mỗi phương án ở một cửa hàng một tháng, dùng kết quả để quyết."],
          ["如果您有我没看到的信息，我很愿意调整我的判断。", "If you have information I haven't seen, I'm happy to adjust my view.", "Nếu anh có thông tin tôi chưa thấy, tôi rất sẵn lòng điều chỉnh nhận định."],
        ],
        wrong: [
          ["您说得对，我刚才说的全都不算。", "You're right; forget everything I said.", "Anh nói đúng, những gì tôi vừa nói đều không tính."],
          ["您不懂数据，听我的就行。", "You don't understand data; just listen to me.", "Anh không hiểu số liệu, cứ nghe tôi là được."],
        ],
        v: [
          { npc: ["我不同意你的看法。我觉得番禺店就是该大力打折。你怎么说？", "I disagree. I think Panyu just needs heavy discounting. What do you say?", "Tôi không đồng ý. Tôi thấy Phiên Ngung cứ giảm giá mạnh là được. Bạn nói sao?"], ok: ["有立场，也有分寸，这一点很重要。", "You hold your position with tact. That matters a lot.", "Có lập trường mà vẫn có chừng mực, điều này rất quan trọng."] },
          {
            npc: ["如果我坚持我的方案，你还会说服我吗？", "If I insist on my plan, will you still try to persuade me?", "Nếu tôi kiên quyết theo phương án của tôi, bạn còn thuyết phục tôi không?"],
            ok: ["有立场，也有分寸，这一点很重要。", "You hold your position with tact. That matters a lot.", "Có lập trường mà vẫn có chừng mực, điều này rất quan trọng."],
            say: [["我会尊重您的决定，但还是想把数据讲清楚：问题在转化，打折会伤毛利。", "I'll respect your decision, but let me lay out the data: it's conversion, and discounts hurt margin.", "Tôi sẽ tôn trọng quyết định của anh, nhưng vẫn muốn nói rõ số liệu: vấn đề ở chuyển đổi, giảm giá hại biên lợi nhuận.", "formal"], ["不如两个方案都试一试，看哪个效果好。", "Why not try both and see which works?", "Hay là thử cả hai, xem cái nào hiệu quả.", "colloquial"], ["也许您掌握的信息比我多，我愿意听听。", "Perhaps you know more than I do; I'd like to hear it.", "Có lẽ anh nắm nhiều thông tin hơn tôi, tôi muốn nghe.", "polite"]],
          },
          {
            npc: ["我当了十几年总监，我的经验告诉我你错了。", "I've been a director for over ten years. Experience tells me you're wrong.", "Tôi làm giám đốc hơn mười năm, kinh nghiệm cho tôi biết bạn sai."],
            ok: ["有立场，也有分寸，这一点很重要。", "You hold your position with tact. That matters a lot.", "Có lập trường mà vẫn có chừng mực, điều này rất quan trọng."],
            say: [["您的经验很宝贵。我只是想补充一点数据：转化率低才是主要原因。", "Your experience is valuable. I just want to add data: low conversion is the main cause.", "Kinh nghiệm của anh rất quý. Tôi chỉ muốn bổ sung chút số liệu: chuyển đổi thấp mới là nguyên nhân chính.", "polite"], ["我们可以用一个月的小范围试点来验证。", "We could check it with a month-long small pilot.", "Mình có thể kiểm chứng bằng thí điểm nhỏ trong một tháng.", "direct"], ["您能说说您看到的情况吗？也许我漏掉了什么。", "Could you share what you've seen? I may have missed something.", "Anh có thể nói những gì anh thấy không? Có thể tôi bỏ sót gì đó.", "detailed"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["零售运营案例分析", "Retail Operations Case Study", "Phân tích tình huống vận hành bán lẻ"],
    summary: ["Three stores, one dataset. 陈主管 times you: read the metrics, find the core problem, build an action plan and present it to management.", "Ba cửa hàng, một bộ số liệu. 陈主管 bấm giờ: đọc chỉ số, tìm vấn đề cốt lõi, lập kế hoạch hành động và trình bày với ban quản lý."],
    events: [
      {
        id: "e7",
        title: ["接收案例材料", "Receive the case pack", "Nhận tài liệu tình huống"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "packet", "laptop", "clock"),
        opts: [
          ["好的。请问数据是哪个时间段的？有没有去年同期可以对比？", "OK. What period does the data cover? Is there last year's figure for comparison?", "Vâng. Xin hỏi số liệu là giai đoạn nào? Có cùng kỳ năm ngoái để so sánh không?", true, ["Clarify the time frame (时间段) and baseline (同期) before analysing: good analysts ask first.", "Làm rõ khung thời gian và mốc so sánh trước khi phân tích: người phân tích giỏi hỏi trước."]],
          ["我先花五分钟通读一遍，再决定重点看哪些指标。", "I'll skim it for five minutes, then decide which metrics to focus on.", "Tôi đọc lướt năm phút trước, rồi quyết định tập trung vào chỉ số nào."],
          ["三家店的人员数据也在里面吗？", "Is staffing data for the three stores included?", "Số liệu nhân sự của ba cửa hàng cũng có trong đó chứ?"],
        ],
        wrong: [
          ["我不需要看材料，我已经知道答案了。", "I don't need the materials; I know the answer.", "Tôi không cần xem tài liệu, tôi biết đáp án rồi."],
          ["四十分钟太长了，我十分钟就走。", "Forty minutes is too long; I'll leave in ten.", "Bốn mươi phút dài quá, mười phút tôi đi."],
        ],
        v: [
          { npc: ["这是三家门店的数据，有销售、客流和人员。你有四十分钟准备。", "Here's data for three stores: sales, traffic and staffing. You have forty minutes.", "Đây là số liệu ba cửa hàng: doanh số, lượng khách và nhân sự. Bạn có bốn mươi phút chuẩn bị."], ok: ["问得好。这是上个月的数据，同期数据在附表里。", "Good question. It's last month; the year-earlier data is in the appendix.", "Hỏi hay. Đây là số liệu tháng trước, cùng kỳ năm ngoái ở phụ lục."] },
          {
            npc: ["材料给你了，计时开始。有问题现在问。", "Here's the pack; the clock is running. Ask questions now.", "Tài liệu đây, bắt đầu tính giờ. Có câu hỏi thì hỏi ngay."],
            ok: ["问得好。这是上个月的数据，同期数据在附表里。", "Good question. It's last month; the year-earlier data is in the appendix.", "Hỏi hay. Đây là số liệu tháng trước, cùng kỳ năm ngoái ở phụ lục."],
            say: [["数据是哪个月的？有同比吗？", "Which month is it? Any year-on-year?", "Số liệu tháng nào? Có so cùng kỳ không?", "direct"], ["我先快速浏览一遍，再挑重点指标。", "I'll skim quickly, then pick the key metrics.", "Tôi lướt nhanh một lượt, rồi chọn chỉ số trọng điểm.", "detailed"], ["请问人员配置的数据也有吗？", "Is the staffing data included too?", "Xin hỏi có cả số liệu bố trí nhân sự không?", "polite"]],
          },
          {
            npc: ["这个案例没有标准答案，看你的思路。", "There's no model answer; it's about how you think.", "Tình huống này không có đáp án chuẩn, xem tư duy của bạn."],
            ok: ["问得好。这是上个月的数据，同期数据在附表里。", "Good question. It's last month; the year-earlier data is in the appendix.", "Hỏi hay. Đây là số liệu tháng trước, cùng kỳ năm ngoái ở phụ lục."],
            say: [["明白。想确认一下数据的时间范围和对比基准。", "Understood. I'd like to confirm the time range and the baseline.", "Hiểu rồi. Tôi muốn xác nhận phạm vi thời gian và mốc so sánh.", "formal"], ["好，我先通读，五分钟后列重点。", "OK, I'll read through and list the key points in five minutes.", "Được, tôi đọc hết, năm phút sau liệt kê trọng điểm.", "direct"], ["三家店各有多少员工，这里有吗？", "Does it show how many staff each store has?", "Mỗi cửa hàng bao nhiêu nhân viên, ở đây có không?", "colloquial"]],
          },
        ],
      },
      {
        id: "e8",
        title: ["分析关键指标", "Read the key metrics", "Phân tích chỉ số then chốt"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "laptop", "calc", "board"),
        opts: [
          ["CBD店客流最大，但转化率只有百分之十八；毛利率和周转率却是三家里最好的。", "The CBD store has the most traffic but only 18% conversion, yet the best margin and turnover of the three.", "Cửa hàng CBD lượng khách lớn nhất nhưng chuyển đổi chỉ 18%; biên lợi nhuận và vòng quay lại tốt nhất trong ba.", true, ["Contrast metrics (但…却…) to show you read them together, not one by one.", "Đối chiếu chỉ số (但…却…) để cho thấy bạn đọc chúng cùng nhau, không riêng lẻ."]],
          ["番禺店客单价最高，可是周转率最低，库存压力大。", "Panyu has the biggest basket but the lowest turnover: heavy stock pressure.", "Phiên Ngung giá trị đơn cao nhất nhưng vòng quay thấp nhất, áp lực tồn kho lớn."],
          ["天河店各项都比较均衡，可以作为标杆。", "Tianhe is balanced across the board and could be the benchmark.", "Thiên Hà các chỉ số khá cân bằng, có thể làm chuẩn."],
        ],
        wrong: [
          ["三家店的数据都一样，没什么可分析的。", "All three stores are the same; nothing to analyse.", "Ba cửa hàng số liệu như nhau, chẳng có gì phân tích."],
          ["毛利率越低越好。", "The lower the gross margin, the better.", "Biên lợi nhuận càng thấp càng tốt."],
        ],
        v: [
          { npc: ["说说三家店的关键指标，你看到了什么？", "Talk me through the three stores' key metrics. What do you see?", "Nói về chỉ số then chốt của ba cửa hàng, bạn thấy gì?"], ok: ["对比得很清楚，指标之间的关系也看到了。", "Clear comparisons, and you see how the metrics relate.", "So sánh rất rõ, còn thấy được quan hệ giữa các chỉ số."] },
          {
            npc: ["哪些数字最值得注意？", "Which numbers matter most?", "Những con số nào đáng chú ý nhất?"],
            ok: ["对比得很清楚，指标之间的关系也看到了。", "Clear comparisons, and you see how the metrics relate.", "So sánh rất rõ, còn thấy được quan hệ giữa các chỉ số."],
            say: [["CBD店人多但转化低，不过毛利和周转最好。", "CBD: busy but low conversion, though best margin and turnover.", "CBD đông người nhưng chuyển đổi thấp, tuy biên lợi nhuận và vòng quay tốt nhất.", "detailed"], ["番禺店客单价高，周转却最慢。", "Panyu: high basket, slowest turnover.", "Phiên Ngung giá trị đơn cao, vòng quay lại chậm nhất.", "direct"], ["天河店最稳，可以当参照。", "Tianhe is steadiest; use it as the reference.", "Thiên Hà ổn định nhất, có thể làm tham chiếu.", "colloquial"]],
          },
          {
            npc: ["用三句话概括三家店。", "Sum up the three stores in three sentences.", "Tóm tắt ba cửa hàng trong ba câu."],
            ok: ["对比得很清楚，指标之间的关系也看到了。", "Clear comparisons, and you see how the metrics relate.", "So sánh rất rõ, còn thấy được quan hệ giữa các chỉ số."],
            say: [["CBD店：流量大，转化弱，盈利质量高。", "CBD: heavy traffic, weak conversion, strong profitability.", "CBD: lượng khách lớn, chuyển đổi yếu, chất lượng lợi nhuận cao.", "formal"], ["番禺店：买得多但卖得慢，库存是隐患。", "Panyu: big baskets but slow sell-through; stock is the risk.", "Phiên Ngung: mua nhiều nhưng bán chậm, tồn kho là mối lo.", "detailed"], ["天河店：各方面平衡，是标杆。", "Tianhe: balanced all round, the benchmark.", "Thiên Hà: cân bằng mọi mặt, là chuẩn mực.", "direct"]],
          },
        ],
      },
      {
        id: "e9",
        title: ["找出核心问题", "Find the core problem", "Tìm vấn đề cốt lõi"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "board", "notes", "packet"),
        opts: [
          ["最需要关注的是番禺店。销售下降和投诉是表面现象，根本原因可能是订货和库存管理。", "Panyu needs the most attention. Falling sales and complaints are symptoms; the root cause is likely ordering and stock control.", "Cần chú ý nhất là Phiên Ngung. Doanh số giảm và khiếu nại là hiện tượng bề mặt, nguyên nhân gốc có thể là đặt hàng và quản lý tồn kho.", true, ["表面现象 vs 根本原因: separating symptoms from root causes is the core skill here.", "表面现象 và 根本原因: tách triệu chứng với nguyên nhân gốc là kỹ năng cốt lõi ở đây."]],
          ["我认为是番禺店人手不足，十六个人撑不起这么大的门店。", "I think Panyu is understaffed: sixteen people can't carry a store that size.", "Tôi cho rằng Phiên Ngung thiếu người, mười sáu người không gánh nổi cửa hàng lớn vậy."],
          ["CBD店转化率低也要看，但它的利润质量还不错，可以排第二。", "CBD's low conversion matters too, but its profit quality is fine, so it's second priority.", "Chuyển đổi thấp ở CBD cũng cần xem, nhưng chất lượng lợi nhuận vẫn tốt, xếp thứ hai."],
        ],
        wrong: [
          ["最大的问题是天河店太成功了。", "The biggest problem is Tianhe being too successful.", "Vấn đề lớn nhất là Thiên Hà quá thành công."],
          ["核心问题是顾客不懂得买东西。", "The core problem is that customers don't know how to shop.", "Vấn đề cốt lõi là khách không biết mua sắm."],
        ],
        v: [
          { npc: ["哪家店最危险？核心问题是什么？", "Which store is most at risk? What's the core problem?", "Cửa hàng nào nguy hiểm nhất? Vấn đề cốt lõi là gì?"], ok: ["区分了现象和原因，这就是分析的价值。", "You separated symptom from cause: that's what analysis is for.", "Phân biệt được hiện tượng và nguyên nhân, đó là giá trị của phân tích."] },
          {
            npc: ["如果只能救一家店，你选哪家？为什么？", "If you could save only one store, which and why?", "Nếu chỉ cứu được một cửa hàng, bạn chọn cái nào? Vì sao?"],
            ok: ["区分了现象和原因，这就是分析的价值。", "You separated symptom from cause: that's what analysis is for.", "Phân biệt được hiện tượng và nguyên nhân, đó là giá trị của phân tích."],
            say: [["番禺店。投诉和下滑只是症状，病根在订货和库存。", "Panyu. Complaints and decline are symptoms; the root is ordering and stock.", "Phiên Ngung. Khiếu nại và sụt giảm chỉ là triệu chứng, gốc bệnh ở đặt hàng và tồn kho.", "detailed"], ["番禺店，人手太少是关键。", "Panyu: too few staff is the key.", "Phiên Ngung, thiếu người là then chốt.", "direct"], ["先救番禺，CBD的转化问题第二步处理。", "Save Panyu first; CBD's conversion comes second.", "Cứu Phiên Ngung trước, vấn đề chuyển đổi ở CBD xử lý bước hai.", "polite"]],
          },
          {
            npc: ["很多人会被表面数字骗到。你的判断是什么？", "Many people get fooled by surface numbers. What's your judgement?", "Nhiều người bị con số bề mặt đánh lừa. Nhận định của bạn là gì?"],
            ok: ["区分了现象和原因，这就是分析的价值。", "You separated symptom from cause: that's what analysis is for.", "Phân biệt được hiện tượng và nguyên nhân, đó là giá trị của phân tích."],
            say: [["我的判断是：番禺店的根本问题在库存管理，销售和投诉是结果。", "My view: Panyu's root problem is stock control; sales and complaints are effects.", "Nhận định của tôi: vấn đề gốc của Phiên Ngung là quản lý tồn kho, doanh số và khiếu nại là kết quả.", "formal"], ["我觉得是人手配置的问题，十六个人不够。", "I think it's staffing: sixteen isn't enough.", "Tôi thấy là vấn đề bố trí nhân sự, mười sáu người không đủ.", "colloquial"], ["CBD看着有问题，其实利润不错，不是最急的。", "CBD looks troubled but profits fine; not the most urgent.", "CBD trông có vấn đề nhưng lợi nhuận tốt, không phải gấp nhất.", "direct"]],
          },
        ],
      },
      {
        id: "e10",
        title: ["制定行动计划", "Build the action plan", "Lập kế hoạch hành động"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "board", "notes", "planogram"),
        opts: [
          ["第一步由店长两周内清理滞销库存；第二步由商品部一个月内调整订货；目标是三个月周转率提到七。", "Step one: the store manager clears slow stock within two weeks. Step two: merchandising fixes ordering within a month. Target: turnover of 7 in three months.", "Bước một, cửa hàng trưởng xử lý hàng tồn bán chậm trong hai tuần; bước hai, phòng ngành hàng điều chỉnh đặt hàng trong một tháng; mục tiêu ba tháng vòng quay lên 7.", true, ["Who (由谁), by when (多久内), what target (目标): the three things a plan must have.", "Ai làm, trong bao lâu, mục tiêu gì: ba thứ kế hoạch phải có."]],
          ["每周开一次复盘会，跟踪进度，有偏差马上调整。", "A weekly review meeting to track progress and correct course fast.", "Mỗi tuần họp rà soát một lần, theo dõi tiến độ, lệch thì điều chỉnh ngay."],
          ["同时给番禺店临时增加两个人手，先把服务稳住。", "Meanwhile add two temporary staff at Panyu to steady service.", "Đồng thời tạm thêm hai người cho Phiên Ngung, giữ ổn định dịch vụ trước."],
        ],
        wrong: [
          ["计划就是大家一起加油。", "The plan is: everyone try harder.", "Kế hoạch là mọi người cùng cố gắng."],
          ["不用定目标，做到哪里算哪里。", "No targets; we'll see how far we get.", "Không cần mục tiêu, làm tới đâu hay tới đó."],
        ],
        v: [
          { npc: ["好，给我一个能执行的计划：谁来做、什么时候、达到什么目标。", "Right, give me an executable plan: who, when, what target.", "Được, cho tôi một kế hoạch thực thi được: ai làm, khi nào, đạt mục tiêu gì."], ok: ["有负责人、有时间、有指标，可以执行。", "Owners, deadlines, metrics: executable.", "Có người phụ trách, có thời gian, có chỉ tiêu, thực thi được."] },
          {
            npc: ["计划要具体到人和时间。", "The plan must name people and dates.", "Kế hoạch phải cụ thể đến người và thời gian."],
            ok: ["有负责人、有时间、有指标，可以执行。", "Owners, deadlines, metrics: executable.", "Có người phụ trách, có thời gian, có chỉ tiêu, thực thi được."],
            say: [["店长两周清库存，商品部一个月改订货，三个月周转到七。", "Store manager clears stock in two weeks, merchandising fixes ordering in a month, turnover 7 in three months.", "Cửa hàng trưởng hai tuần xử lý tồn, phòng ngành hàng một tháng sửa đặt hàng, ba tháng vòng quay lên 7.", "detailed"], ["每周复盘一次，发现问题马上改。", "Review weekly and fix issues straight away.", "Mỗi tuần rà soát một lần, phát hiện vấn đề sửa ngay.", "direct"], ["先临时加两个人，稳住服务。", "Add two temps first to steady service.", "Tạm thêm hai người trước, giữ ổn định dịch vụ.", "colloquial"]],
          },
          {
            npc: ["你的计划怎么保证真的落地？", "How does your plan make sure it actually happens?", "Kế hoạch của bạn làm sao đảm bảo thực sự triển khai?"],
            ok: ["有负责人、有时间、有指标，可以执行。", "Owners, deadlines, metrics: executable.", "Có người phụ trách, có thời gian, có chỉ tiêu, thực thi được."],
            say: [["每一步都有负责人和截止时间，结果用周转率来衡量。", "Every step has an owner and deadline, measured by turnover.", "Mỗi bước có người phụ trách và hạn chót, kết quả đo bằng vòng quay.", "formal"], ["靠每周的复盘会跟进，及时纠偏。", "Weekly reviews keep it on track and correct drift.", "Dựa vào họp rà soát hằng tuần để theo sát, kịp thời điều chỉnh.", "detailed"], ["人手先补上，执行才有保障。", "Fill the staffing gap first so execution is possible.", "Bù nhân sự trước, thực thi mới có bảo đảm.", "direct"]],
          },
        ],
      },
      {
        id: "e11",
        title: ["展示分析结果", "Present your findings", "Trình bày kết quả phân tích"],
        bg: "rj_presentation",
        npc: CHEN,
        hot: H("rj_presentation", "screen", "chart", "pointer"),
        opts: [
          ["我的结论是：先解决番禺店的库存问题，再提升CBD店的转化率。下面我用三张图说明原因。", "My conclusion: fix Panyu's stock first, then lift CBD's conversion. Three charts will show why.", "Kết luận của tôi: giải quyết tồn kho Phiên Ngung trước, rồi nâng chuyển đổi ở CBD. Sau đây tôi dùng ba biểu đồ để giải thích.", true, ["Conclusion first (结论先行), then evidence: the standard shape of a Chinese business presentation.", "Kết luận trước (结论先行), bằng chứng sau: khung chuẩn của thuyết trình kinh doanh."]],
          ["我先讲问题，再讲原因，最后讲方案和需要的资源。", "Problem first, then causes, then the plan and resources needed.", "Tôi nói vấn đề trước, rồi nguyên nhân, cuối cùng là phương án và nguồn lực cần."],
          ["之所以把番禺放在第一位，是因为它的风险最大、最紧急。", "Panyu comes first because it's the biggest and most urgent risk.", "Sở dĩ đặt Phiên Ngung lên đầu là vì rủi ro lớn nhất, cấp bách nhất."],
        ],
        wrong: [
          ["我没准备好，我们改天再讲吧。", "I'm not ready; let's do it another day.", "Tôi chưa chuẩn bị xong, hôm khác nói nhé."],
          ["我的结论是三家店都很好。", "My conclusion: all three stores are great.", "Kết luận của tôi là cả ba cửa hàng đều tốt."],
        ],
        v: [
          { npc: ["时间到。请开始你的汇报，十分钟。", "Time's up. Please begin your presentation, ten minutes.", "Hết giờ. Mời bắt đầu trình bày, mười phút."], ok: ["结构清楚，重点突出。", "Clear structure, strong focus.", "Cấu trúc rõ, trọng tâm nổi bật."] },
          {
            npc: ["管理层都到了，你可以开始了。", "Management is here. You may begin.", "Ban quản lý đến đủ rồi, bạn có thể bắt đầu."],
            ok: ["结构清楚，重点突出。", "Clear structure, strong focus.", "Cấu trúc rõ, trọng tâm nổi bật."],
            say: [["先说结论：番禺先治库存，CBD再提转化。", "Conclusion first: Panyu fixes stock, then CBD lifts conversion.", "Nói kết luận trước: Phiên Ngung xử lý tồn kho trước, CBD nâng chuyển đổi sau.", "direct"], ["我按问题、原因、方案、资源的顺序来讲。", "I'll go problem, cause, plan, resources.", "Tôi trình bày theo thứ tự vấn đề, nguyên nhân, phương án, nguồn lực.", "detailed"], ["番禺排第一，因为风险最大。", "Panyu is first because the risk is highest.", "Phiên Ngung đứng đầu vì rủi ro lớn nhất.", "colloquial"]],
          },
          {
            npc: ["请用最短的时间讲清楚你的建议。", "Make your recommendation clear in the shortest time.", "Hãy trình bày đề xuất trong thời gian ngắn nhất."],
            ok: ["结构清楚，重点突出。", "Clear structure, strong focus.", "Cấu trúc rõ, trọng tâm nổi bật."],
            say: [["我的建议分两步：先解决番禺的库存，再改善CBD的转化。", "My advice has two steps: Panyu's stock, then CBD's conversion.", "Đề xuất của tôi gồm hai bước: giải quyết tồn kho Phiên Ngung, rồi cải thiện chuyển đổi CBD.", "formal"], ["问题、原因、方案，我各用一张图说明。", "Problem, cause, plan: one chart each.", "Vấn đề, nguyên nhân, phương án, mỗi cái một biểu đồ.", "direct"], ["番禺最紧急，所以优先处理。", "Panyu is most urgent, so it goes first.", "Phiên Ngung cấp bách nhất nên ưu tiên xử lý.", "polite"]],
          },
        ],
      },
      {
        id: "e12",
        title: ["回答管理层问题", "Take management's questions", "Trả lời câu hỏi của ban quản lý"],
        bg: "rj_presentation",
        npc: CHEN,
        hot: H("rj_presentation", "screen", "score", "timer"),
        opts: [
          ["最大的风险是清库存会暂时拉低毛利。我会控制折扣力度，并且每周看毛利的变化。", "The biggest risk is that clearing stock temporarily lowers margin. I'd cap discounts and track margin weekly.", "Rủi ro lớn nhất là xử lý tồn kho sẽ tạm kéo giảm biên lợi nhuận. Tôi sẽ kiểm soát mức giảm giá và theo dõi biên lợi nhuận hằng tuần.", true, ["Name the risk honestly, then the control (控制…, 每周看…): that answers an ROI question.", "Nêu thẳng rủi ro, rồi biện pháp kiểm soát: đó là cách trả lời câu hỏi về hiệu quả đầu tư."]],
          ["人手的投入大概每月一万块，如果周转率提到七，三个月内能收回。", "The extra staff cost about 10,000 a month; if turnover reaches 7, it pays back within three months.", "Chi phí thêm người khoảng một vạn mỗi tháng; nếu vòng quay đạt 7 thì trong ba tháng thu hồi được."],
          ["如果资源不够，我会先保证库存清理，人手可以晚一点加。", "If resources are short, I'd secure the stock clearance first and add staff later.", "Nếu thiếu nguồn lực, tôi sẽ đảm bảo xử lý tồn kho trước, thêm người có thể muộn hơn."],
        ],
        wrong: [
          ["我的方案没有任何风险。", "My plan has no risks at all.", "Phương án của tôi không có rủi ro nào."],
          ["投资回报的事情不归我管。", "Return on investment isn't my concern.", "Chuyện lợi nhuận đầu tư không phải việc của tôi."],
        ],
        v: [
          { npc: ["我们问几个问题。你的方案有什么风险？投入产出怎么算？", "A few questions. What are the risks? How do costs and returns add up?", "Chúng tôi hỏi vài câu. Phương án có rủi ro gì? Đầu vào đầu ra tính thế nào?"], ok: ["回答得很专业，风险和回报都考虑到了。", "A professional answer that covers risk and return.", "Trả lời rất chuyên nghiệp, tính cả rủi ro và lợi ích."] },
          {
            npc: ["如果总部只能给你一半的资源，你怎么办？", "If HQ can only give you half the resources, what then?", "Nếu trụ sở chỉ cấp được một nửa nguồn lực, bạn làm sao?"],
            ok: ["回答得很专业，风险和回报都考虑到了。", "A professional answer that covers risk and return.", "Trả lời rất chuyên nghiệp, tính cả rủi ro và lợi ích."],
            say: [["清库存会影响毛利，我会限制折扣，每周盯毛利。", "Clearing stock hits margin; I'd limit discounts and watch margin weekly.", "Xử lý tồn kho ảnh hưởng biên lợi nhuận, tôi sẽ giới hạn giảm giá, theo dõi hằng tuần.", "detailed"], ["一个月一万的人工成本，三个月可以回本。", "Ten thousand a month in labour pays back in three months.", "Chi phí nhân công một vạn mỗi tháng, ba tháng hoàn vốn.", "direct"], ["资源减半的话，先做清库存，加人往后放。", "With half the resources, clear stock first and push hiring back.", "Nguồn lực giảm một nửa thì xử lý tồn kho trước, thêm người để sau.", "colloquial"]],
          },
          {
            npc: ["你的假设如果错了，后果是什么？", "If your assumption is wrong, what happens?", "Nếu giả định của bạn sai, hậu quả là gì?"],
            ok: ["回答得很专业，风险和回报都考虑到了。", "A professional answer that covers risk and return.", "Trả lời rất chuyên nghiệp, tính cả rủi ro và lợi ích."],
            say: [["最大的代价是毛利暂时下降，所以我设了折扣上限和每周检查。", "The main cost is a temporary margin dip, so I set a discount cap and weekly checks.", "Cái giá lớn nhất là biên lợi nhuận tạm giảm, nên tôi đặt trần giảm giá và kiểm tra hằng tuần.", "formal"], ["投入不大，回报周期大约三个月。", "The outlay is small; payback is about three months.", "Đầu tư không lớn, chu kỳ hoàn vốn khoảng ba tháng.", "polite"], ["资源有限时，我会优先保证最关键的一步。", "When resources are tight, I protect the most critical step.", "Khi nguồn lực hạn chế, tôi ưu tiên bảo đảm bước then chốt nhất.", "detailed"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["讨论薪资与工作条件", "Discussing Compensation and Employment Conditions", "Thảo luận lương và điều kiện làm việc"],
    summary: ["林小姐 brings a verbal offer: base pay, probation, bonus, shifts and 五险一金. State your expectation, check the benefits, and decide with 小雅.", "Chị Lâm báo ý định tuyển miệng: lương cơ bản, thử việc, thưởng, ca làm và 五险一金. Nêu mức mong muốn, xem phúc lợi, rồi quyết định cùng 小雅."],
    events: [
      {
        id: "e13",
        title: ["收到录用意向", "A verbal offer", "Nhận ý định tuyển dụng"],
        bg: "rj_chat",
        npc: LIN,
        hot: H("rj_chat", "invite", "bubble", "calendar"),
        opts: [
          ["谢谢林小姐，我很高兴！请问正式的录用通知和合同什么时候能发给我？", "Thank you Ms Lin, I'm delighted! When will I get the formal offer letter and contract?", "Cảm ơn chị Lâm, tôi rất vui! Xin hỏi khi nào tôi nhận được thư mời chính thức và hợp đồng?", true, ["A verbal intention (录用意向) isn't a contract: asking for the written offer is normal and smart.", "Ý định tuyển miệng không phải hợp đồng: hỏi thư mời bằng văn bản là bình thường và khôn ngoan."]],
          ["太好了，下一步需要我准备什么材料？", "Wonderful. What documents do I need to prepare next?", "Tuyệt quá, bước tiếp theo tôi cần chuẩn bị tài liệu gì?"],
          ["谢谢！在正式确认之前，我想先了解一下薪资结构。", "Thanks! Before confirming, I'd like to understand the pay structure.", "Cảm ơn! Trước khi xác nhận chính thức, tôi muốn tìm hiểu cơ cấu lương."],
        ],
        wrong: [
          ["那我明天就不去学校了，直接辞掉兼职。", "Then I'll quit school and my part-time job tomorrow.", "Vậy mai tôi nghỉ học, bỏ luôn việc làm thêm."],
          ["口头说了就等于签合同了吧？", "Saying it out loud is the same as signing, right?", "Nói miệng là coi như ký hợp đồng rồi nhỉ?"],
        ],
        v: [
          { npc: ["恭喜！公司决定向您发出录用意向。具体的条件我们约个时间面谈。", "Congratulations! We intend to offer you the role. Let's meet to go through the terms.", "Chúc mừng! Công ty quyết định gửi ý định tuyển bạn. Điều kiện cụ thể mình hẹn gặp trao đổi."], ok: ["面谈确认后，三个工作日内发正式录用通知。", "After the meeting, the formal offer goes out within three working days.", "Sau khi gặp xác nhận, trong ba ngày làm việc sẽ gửi thư mời chính thức."] },
          {
            npc: ["好消息！您通过了所有面试，我们想邀请您加入。", "Good news! You passed every round and we'd like you to join.", "Tin vui! Bạn đã qua tất cả vòng phỏng vấn, chúng tôi muốn mời bạn gia nhập."],
            ok: ["面谈确认后，三个工作日内发正式录用通知。", "After the meeting, the formal offer goes out within three working days.", "Sau khi gặp xác nhận, trong ba ngày làm việc sẽ gửi thư mời chính thức."],
            say: [["太感谢了！正式的录用通知什么时候发？", "Thank you so much! When does the formal offer come?", "Cảm ơn nhiều! Khi nào gửi thư mời chính thức ạ?", "warm"], ["好的，我需要准备哪些材料？", "OK, which documents should I prepare?", "Vâng, tôi cần chuẩn bị những tài liệu gì?", "direct"], ["我很愿意，不过想先确认一下薪资的组成。", "I'd love to, but I'd like to confirm the pay breakdown first.", "Tôi rất sẵn lòng, nhưng muốn xác nhận cơ cấu lương trước.", "polite"]],
          },
          {
            npc: ["您好，我是林小姐，有个好消息要告诉您。", "Hello, it's Ms Lin. I have good news.", "Chào bạn, tôi là chị Lâm, có tin vui báo bạn."],
            ok: ["面谈确认后，三个工作日内发正式录用通知。", "After the meeting, the formal offer goes out within three working days.", "Sau khi gặp xác nhận, trong ba ngày làm việc sẽ gửi thư mời chính thức."],
            say: [["谢谢！在拿到书面通知和合同之前，我先不辞掉现在的兼职。", "Thanks! I'll keep my part-time job until I have the written offer and contract.", "Cảm ơn! Trước khi nhận thông báo bằng văn bản và hợp đồng, tôi chưa nghỉ việc làm thêm.", "detailed"], ["请问接下来的流程是怎样的？", "What does the process look like from here?", "Xin hỏi quy trình tiếp theo thế nào ạ?", "formal"], ["我想先了解一下薪资和福利的情况。", "I'd like to learn about pay and benefits first.", "Tôi muốn tìm hiểu tình hình lương và phúc lợi trước.", "direct"]],
          },
        ],
      },
      {
        id: "e14",
        title: ["了解薪资结构", "Understand the pay structure", "Tìm hiểu cơ cấu lương"],
        bg: "rj_hr_room",
        npc: LIN,
        hot: H("rj_hr_room", "pay", "offer", "contract"),
        opts: [
          ["请问绩效奖金是按门店业绩还是个人表现来算？试用期工资是全额吗？", "Is the bonus based on store results or personal performance? Is probation pay in full?", "Xin hỏi thưởng hiệu suất tính theo kết quả cửa hàng hay cá nhân? Lương thử việc có trả đủ không?", true, ["Ask how the variable part is calculated (怎么算): that's where offers differ most.", "Hỏi phần biến đổi tính thế nào: đó là chỗ các offer khác nhau nhiều nhất."]],
          ["基本工资六千五，再加餐补和夜班补贴，对吗？", "Base pay is 6,500, plus meal and night-shift allowances, right?", "Lương cơ bản sáu nghìn rưỡi, cộng phụ cấp ăn và ca đêm, đúng không ạ?"],
          ["一年是十三薪吗？年终奖怎么发？", "Is it thirteen months' pay a year? How is the year-end bonus paid?", "Một năm có lương tháng mười ba không? Thưởng cuối năm phát thế nào?"],
        ],
        wrong: [
          ["工资多少都行，我不关心。", "Any salary is fine; I don't care.", "Lương bao nhiêu cũng được, tôi không quan tâm."],
          ["可以用公司的股票付我午饭钱吗？", "Can you pay for my lunch in company shares?", "Có thể trả tiền ăn trưa cho tôi bằng cổ phiếu công ty không?"],
        ],
        v: [
          { npc: ["这是薪资结构表：基本工资、绩效奖金、补贴，试用期三个月。有什么问题吗？", "Here's the pay sheet: base, bonus, allowances, three months' probation. Any questions?", "Đây là bảng cơ cấu lương: lương cơ bản, thưởng, phụ cấp, thử việc ba tháng. Có câu hỏi gì không?"], ok: ["奖金看门店达标情况，试用期工资是全额的，都写在合同里。", "The bonus depends on store targets, probation pay is in full; it's all in the contract.", "Thưởng theo mức đạt chỉ tiêu của cửa hàng, lương thử việc trả đủ, đều ghi trong hợp đồng."] },
          {
            npc: ["薪资分几部分，我给您讲一下。", "Pay has several parts; let me explain.", "Lương gồm mấy phần, tôi giải thích nhé."],
            ok: ["奖金看门店达标情况，试用期工资是全额的，都写在合同里。", "The bonus depends on store targets, probation pay is in full; it's all in the contract.", "Thưởng theo mức đạt chỉ tiêu của cửa hàng, lương thử việc trả đủ, đều ghi trong hợp đồng."],
            say: [["奖金按什么算？试用期打不打折？", "How is the bonus calculated? Is probation pay reduced?", "Thưởng tính theo gì? Thử việc có bị giảm lương không?", "direct"], ["我确认一下：六千五底薪，加餐补和夜班补贴？", "Let me confirm: 6,500 base, plus meal and night allowances?", "Tôi xác nhận lại: lương cứng sáu nghìn rưỡi, cộng phụ cấp ăn và ca đêm?", "detailed"], ["请问有没有十三薪或者年终奖？", "Is there a thirteenth month or a year-end bonus?", "Xin hỏi có lương tháng mười ba hay thưởng cuối năm không?", "polite"]],
          },
          {
            npc: ["薪资方面，您最关心哪一块？", "On pay, what matters most to you?", "Về lương, bạn quan tâm phần nào nhất?"],
            ok: ["奖金看门店达标情况，试用期工资是全额的，都写在合同里。", "The bonus depends on store targets, probation pay is in full; it's all in the contract.", "Thưởng theo mức đạt chỉ tiêu của cửa hàng, lương thử việc trả đủ, đều ghi trong hợp đồng."],
            say: [["我想了解绩效奖金的计算方式和试用期的工资比例。", "I'd like to understand how the bonus works and the probation pay ratio.", "Tôi muốn tìm hiểu cách tính thưởng hiệu suất và tỷ lệ lương thử việc.", "formal"], ["基本工资加补贴，一个月大概能拿多少？", "Base plus allowances: roughly how much a month?", "Lương cơ bản cộng phụ cấp, một tháng khoảng bao nhiêu?", "colloquial"], ["年终奖和十三薪是怎么规定的？", "What are the rules on year-end bonus and the thirteenth month?", "Thưởng cuối năm và lương tháng mười ba quy định thế nào?", "direct"]],
          },
        ],
      },
      {
        id: "e15",
        title: ["讨论工作时间", "Shifts and days off", "Thảo luận thời gian làm việc"],
        bg: "rj_hr_room",
        npc: LIN,
        hot: H("rj_hr_room", "rota", "handbook", "contract"),
        recall: [{ when: "cand:pref=balance", npc: ["您之前提到很重视工作和生活的平衡，所以我先把排班和加班的情况说清楚：做五休二，加班按规定给调休或加班费。", "You said work-life balance matters to you, so let me be clear on shifts and overtime first: five days on, two off; overtime gets time off in lieu or overtime pay as required.", "Bạn từng nói rất coi trọng cân bằng công việc – cuộc sống, nên tôi nói rõ ca làm và tăng ca trước: làm năm nghỉ hai, tăng ca thì được nghỉ bù hoặc trả lương tăng ca theo quy định."] }],
        opts: [
          ["我想确认一下，加班是给加班费还是调休？轮岗会不会去别的城市？", "To confirm: is overtime paid or given as time off? Could rotation be in another city?", "Tôi muốn xác nhận: tăng ca được trả tiền hay nghỉ bù? Luân chuyển có đi thành phố khác không?", true, ["加班费 vs 调休 and 轮岗 location: the two shift questions people forget to ask.", "Tiền tăng ca hay nghỉ bù, và nơi luân chuyển: hai câu về ca làm mọi người hay quên hỏi."]],
          ["早班和晚班是固定的，还是每周轮换？", "Are early and late shifts fixed or rotated weekly?", "Ca sáng ca tối cố định hay luân phiên mỗi tuần?"],
          ["节假日门店最忙，休息一般怎么安排？", "Holidays are busiest in stores; how are days off usually arranged?", "Ngày lễ cửa hàng bận nhất, ngày nghỉ thường sắp xếp thế nào?"],
        ],
        wrong: [
          ["我只想周一上班，其他时间休息。", "I only want to work Mondays.", "Tôi chỉ muốn làm thứ Hai, còn lại nghỉ."],
          ["上班时间无所谓，反正我会迟到。", "Hours don't matter; I'll be late anyway.", "Giờ làm không quan trọng, đằng nào tôi cũng đi muộn."],
        ],
        v: [
          { npc: ["工作时间这块，您还有什么想确认的？", "Anything else to confirm about working hours?", "Về thời gian làm việc, bạn còn muốn xác nhận gì không?"], ok: ["加班有加班费或调休，轮岗先在广州，一般不跨城市。", "Overtime is paid or time off in lieu; rotation is in Guangzhou first, usually not other cities.", "Tăng ca có tiền tăng ca hoặc nghỉ bù, luân chuyển trước ở Quảng Châu, thường không sang thành phố khác."] },
          {
            npc: ["门店是排班制，这点您清楚吧？", "Stores run on rotas; you're aware of that?", "Cửa hàng làm theo ca, bạn rõ điều này chứ?"],
            ok: ["加班有加班费或调休，轮岗先在广州，一般不跨城市。", "Overtime is paid or time off in lieu; rotation is in Guangzhou first, usually not other cities.", "Tăng ca có tiền tăng ca hoặc nghỉ bù, luân chuyển trước ở Quảng Châu, thường không sang thành phố khác."],
            say: [["清楚。加班怎么补偿？轮岗会出广州吗？", "Yes. How is overtime compensated? Does rotation leave Guangzhou?", "Rõ ạ. Tăng ca bù thế nào? Luân chuyển có ra ngoài Quảng Châu không?", "direct"], ["早晚班是固定的还是轮着来？", "Are shifts fixed or rotating?", "Ca sáng tối cố định hay luân phiên?", "colloquial"], ["节假日的休息是怎么安排的？", "How are days off arranged around holidays?", "Ngày nghỉ dịp lễ được sắp xếp thế nào?", "polite"]],
          },
          {
            npc: ["排班表在这里，您看一下。", "Here's the rota; take a look.", "Bảng phân ca ở đây, bạn xem nhé."],
            ok: ["加班有加班费或调休，轮岗先在广州，一般不跨城市。", "Overtime is paid or time off in lieu; rotation is in Guangzhou first, usually not other cities.", "Tăng ca có tiền tăng ca hoặc nghỉ bù, luân chuyển trước ở Quảng Châu, thường không sang thành phố khác."],
            say: [["请问加班的补偿方式和轮岗的地点范围是怎样的？", "How is overtime compensated, and where can rotation take place?", "Xin hỏi cách bù tăng ca và phạm vi địa điểm luân chuyển thế nào?", "formal"], ["这个早晚班是每周换一次吗？", "Do early and late shifts swap weekly?", "Ca sáng tối này mỗi tuần đổi một lần à?", "direct"], ["过节的时候一般能休息吗？", "Can you usually rest over holidays?", "Dịp lễ thường có được nghỉ không?", "colloquial"]],
          },
        ],
      },
      {
        id: "e16",
        title: ["提出薪资期望", "State your salary expectation", "Nêu mức lương mong muốn"],
        bg: "rj_hr_room",
        npc: LIN,
        hot: H("rj_hr_room", "pay", "offer", "pen"),
        mem: { 0: { cand: { salary: "market" } }, 1: { cand: { salary: "high" } }, 2: { cand: { salary: "flexible" } } },
        opts: [
          ["我了解到这个岗位在广州一般是六到八千，考虑到我的实习经验，希望基本工资能到七千。", "I understand this role pays 6–8K in Guangzhou; given my internship, I'd hope for a base of 7,000.", "Tôi tìm hiểu thấy vị trí này ở Quảng Châu thường sáu đến tám nghìn; xét kinh nghiệm thực tập của tôi, mong lương cơ bản đạt bảy nghìn.", true, ["Anchor on the market range (一般是…) and one reason (考虑到…), then name a number inside it.", "Neo vào khung thị trường và một lý do, rồi nêu con số nằm trong khung."]],
          ["我希望能拿到九千，因为我觉得自己的能力比较强。", "I'd like 9,000, because I think I'm quite capable.", "Tôi mong được chín nghìn, vì tôi thấy năng lực mình khá mạnh."],
          ["薪资我可以商量，我更看重培训和发展机会。", "Pay is negotiable; I care more about training and growth.", "Lương có thể thương lượng, tôi coi trọng đào tạo và cơ hội phát triển hơn."],
        ],
        replies: {
          0: ["七千在范围内，我向领导申请一下，问题不大。", "Seven thousand is within the band; I'll request it, it should be fine.", "Bảy nghìn nằm trong khung, tôi đề xuất với lãnh đạo, chắc không vấn đề."],
          1: ["九千超出了这个岗位的范围。您能说说有什么依据吗？", "Nine thousand is above this role's band. What supports it?", "Chín nghìn vượt khung của vị trí này. Bạn có thể nói căn cứ không?"],
          2: ["好的，我们的培训体系很完整，您会喜欢的。", "Good, our training programme is thorough; you'll like it.", "Được, hệ thống đào tạo của chúng tôi rất đầy đủ, bạn sẽ thích."],
        },
        wrong: [
          ["我要一个月十万，不然不来。", "I want 100,000 a month or I won't come.", "Tôi muốn mười vạn một tháng, không thì không đến."],
          ["你们给多少都行，不给也行。", "Pay me whatever, or nothing.", "Các chị trả bao nhiêu cũng được, không trả cũng được."],
        ],
        v: [
          { npc: ["您对薪资有什么期望？", "What are your salary expectations?", "Bạn mong muốn mức lương thế nào?"], ok: ["好的，我记下了。", "OK, noted.", "Vâng, tôi ghi lại rồi."] },
          {
            npc: ["关于工资，您心里有一个数吗？", "Do you have a figure in mind for pay?", "Về lương, trong lòng bạn có con số nào chưa?"],
            ok: ["好的，我记下了。", "OK, noted.", "Vâng, tôi ghi lại rồi."],
            say: [["根据市场行情和我的实习经历，我希望七千左右。", "Based on the market and my internship, about 7,000.", "Dựa trên mặt bằng thị trường và kinh nghiệm thực tập, tôi mong khoảng bảy nghìn.", "detailed"], ["我的期望是九千。", "I'm expecting 9,000.", "Mong muốn của tôi là chín nghìn.", "direct"], ["钱不是最重要的，成长空间更重要。", "Money isn't everything; room to grow matters more.", "Tiền không phải quan trọng nhất, không gian phát triển quan trọng hơn.", "warm"]],
          },
          {
            npc: ["我们给的范围是六千到八千，您怎么看？", "Our band is 6,000 to 8,000. What do you think?", "Khung chúng tôi đưa là sáu đến tám nghìn, bạn thấy sao?"],
            ok: ["好的，我记下了。", "OK, noted.", "Vâng, tôi ghi lại rồi."],
            say: [["这个范围合理，结合我的经验，希望能定在七千。", "The band's fair; with my experience I'd hope for 7,000.", "Khung này hợp lý, kết hợp kinh nghiệm của tôi, mong định ở bảy nghìn.", "formal"], ["我觉得我值九千，希望能再高一些。", "I think I'm worth 9,000; I'd hope for more.", "Tôi thấy mình đáng chín nghìn, mong cao hơn chút.", "colloquial"], ["范围内都可以，我更关心培训和晋升。", "Anything in the band is fine; I care more about training and promotion.", "Trong khung đều được, tôi quan tâm đào tạo và thăng tiến hơn.", "polite"]],
          },
        ],
      },
      {
        id: "e17",
        title: ["评估福利待遇", "Check the benefits", "Đánh giá phúc lợi"],
        bg: "rj_hr_room",
        npc: LIN,
        hot: H("rj_hr_room", "handbook", "pay", "checklist"),
        recall: [{ when: "cand:salary=high", npc: ["关于您说的九千，领导希望看到依据，比如相关经验或者其他公司的录用条件。我们先把福利看完？", "About the 9,000 you mentioned, management would like to see support, such as relevant experience or another offer. Shall we go through benefits first?", "Về mức chín nghìn bạn nói, lãnh đạo muốn thấy căn cứ, ví dụ kinh nghiệm liên quan hoặc điều kiện tuyển của công ty khác. Mình xem phúc lợi trước nhé?"] }],
        opts: [
          ["五险一金是按实际工资交，还是按最低标准交？公积金比例是多少？", "Is social insurance paid on actual salary or the minimum base? What's the housing-fund rate?", "Năm loại bảo hiểm và quỹ nhà ở đóng theo lương thực tế hay mức tối thiểu? Tỷ lệ quỹ nhà ở là bao nhiêu?", true, ["缴纳基数 (the base it's paid on) matters as much as having 五险一金 at all.", "Mức nền đóng (缴纳基数) quan trọng ngang việc có 五险一金 hay không."]],
          ["带薪年假有几天？培训是公司出钱吗？", "How many days' paid leave? Does the company pay for training?", "Nghỉ phép có lương mấy ngày? Đào tạo công ty chi trả không?"],
          ["有没有住房补贴或者员工宿舍？", "Is there a housing allowance or staff accommodation?", "Có phụ cấp nhà ở hoặc ký túc xá nhân viên không?"],
        ],
        wrong: [
          ["五险一金是五种水果和一斤金子吗？", "Is 五险一金 five fruits and a jin of gold?", "五险一金 là năm loại trái cây và một cân vàng à?"],
          ["福利我不要，全部换成奶茶吧。", "Skip the benefits; give me bubble tea instead.", "Phúc lợi tôi không cần, đổi hết thành trà sữa đi."],
        ],
        v: [
          { npc: ["福利方面，我们有五险一金、带薪年假和培训。", "Benefits include social insurance and housing fund, paid leave and training.", "Về phúc lợi, chúng tôi có năm loại bảo hiểm và quỹ nhà ở, nghỉ phép có lương và đào tạo."], ok: ["按实际工资交，公积金百分之七；年假五天起，培训公司负责。", "Paid on actual salary, housing fund at 7%; leave starts at five days, training is on us.", "Đóng theo lương thực tế, quỹ nhà ở 7%; phép năm từ năm ngày, đào tạo công ty lo."] },
          {
            npc: ["除了工资，您还想了解哪些福利？", "Besides pay, which benefits would you like to know about?", "Ngoài lương, bạn muốn tìm hiểu phúc lợi nào?"],
            ok: ["按实际工资交，公积金百分之七；年假五天起，培训公司负责。", "Paid on actual salary, housing fund at 7%; leave starts at five days, training is on us.", "Đóng theo lương thực tế, quỹ nhà ở 7%; phép năm từ năm ngày, đào tạo công ty lo."],
            say: [["五险一金按什么基数交？公积金几个点？", "What base is insurance paid on? How many points for the housing fund?", "Bảo hiểm đóng theo mức nền nào? Quỹ nhà ở mấy phần trăm?", "direct"], ["年假几天？培训要自己出钱吗？", "How many days' leave? Do I pay for training?", "Phép năm mấy ngày? Đào tạo có phải tự trả tiền không?", "colloquial"], ["请问公司提供住宿或者住房补贴吗？", "Does the company provide housing or a housing allowance?", "Xin hỏi công ty có hỗ trợ chỗ ở hay phụ cấp nhà ở không?", "polite"]],
          },
          {
            npc: ["这是员工手册，福利都在里面。", "Here's the employee handbook; benefits are all in it.", "Đây là sổ tay nhân viên, phúc lợi đều ở trong đó."],
            ok: ["按实际工资交，公积金百分之七；年假五天起，培训公司负责。", "Paid on actual salary, housing fund at 7%; leave starts at five days, training is on us.", "Đóng theo lương thực tế, quỹ nhà ở 7%; phép năm từ năm ngày, đào tạo công ty lo."],
            say: [["我想确认五险一金的缴纳基数和公积金比例。", "I'd like to confirm the contribution base and housing-fund rate.", "Tôi muốn xác nhận mức nền đóng bảo hiểm và tỷ lệ quỹ nhà ở.", "formal"], ["带薪年假和培训支持具体是怎样的？", "What exactly are the paid leave and training support?", "Phép năm có lương và hỗ trợ đào tạo cụ thể thế nào?", "detailed"], ["住宿这块有补贴吗？", "Is there any help with accommodation?", "Chỗ ở có phụ cấp không?", "direct"]],
          },
        ],
      },
      {
        id: "e18",
        title: ["做出最终决定", "Make your decision", "Đưa ra quyết định cuối cùng"],
        bg: "rj_home",
        npc: FRIEND,
        hot: H("rj_home", "laptop", "notes", "calendar"),
        mem: { 0: { cand: { decision: "accept" } }, 1: { cand: { decision: "confirm" } }, 2: { cand: { decision: "negotiate" } } },
        opts: [
          ["我决定接受。薪资在市场范围内，更重要的是能学到门店运营，符合我的职业目标。", "I'll accept. The pay is in the market range and, more importantly, I'll learn store operations, which fits my career goal.", "Mình quyết định nhận. Lương trong khung thị trường, quan trọng hơn là học được vận hành cửa hàng, phù hợp mục tiêu nghề nghiệp.", true, ["Weigh it out loud: pay (薪资), learning (学到), fit with goals (符合目标).", "Cân nhắc thành lời: lương, cơ hội học, mức phù hợp với mục tiêu."]],
          ["我会接受，但要先拿到书面的录用通知，确认条件都写清楚。", "I'll accept, but only once I have the written offer with all the terms spelled out.", "Mình sẽ nhận, nhưng phải có thư mời bằng văn bản trước, xác nhận điều kiện ghi rõ."],
          ["我想再争取一下补贴，谈好了就接受。", "I want to push a little on allowances, then accept.", "Mình muốn thương lượng thêm phụ cấp, xong thì nhận."],
        ],
        replies: {
          0: ["想清楚了就好，恭喜你！", "If you've thought it through, congratulations!", "Nghĩ kỹ rồi là tốt, chúc mừng bạn!"],
          1: ["对，口头的不算数，书面的才稳。", "Right, verbal doesn't count; written is safe.", "Đúng, nói miệng không tính, văn bản mới chắc."],
          2: ["可以试试，语气客气一点，别把机会谈没了。", "Worth a try; keep it polite so you don't talk yourself out of it.", "Thử được, giọng nhẹ nhàng chút, đừng thương lượng mất cơ hội."],
        },
        wrong: [
          ["我决定用抛硬币来决定。", "I'll decide by tossing a coin.", "Mình quyết bằng cách tung đồng xu."],
          ["我要先问问我的猫。", "I need to ask my cat first.", "Mình phải hỏi con mèo trước."],
        ],
        v: [
          { npc: ["怎么样？这个offer你打算接吗？", "So? Are you going to take this offer?", "Sao rồi? Offer này bạn định nhận không?"], ok: ["支持你！以后当店长请我吃饭。", "I'm with you! Treat me to dinner when you're a store manager.", "Ủng hộ bạn! Sau này làm cửa hàng trưởng mời mình ăn nhé."] },
          {
            npc: ["工资、时间、福利你都了解了，怎么想？", "You know the pay, hours and benefits. What do you think?", "Lương, giờ làm, phúc lợi bạn đều biết rồi, nghĩ sao?"],
            ok: ["支持你！以后当店长请我吃饭。", "I'm with you! Treat me to dinner when you're a store manager.", "Ủng hộ bạn! Sau này làm cửa hàng trưởng mời mình ăn nhé."],
            say: [["我接受，工资合理，最重要的是能学到东西。", "I'll accept: fair pay, and above all I'll learn.", "Mình nhận, lương hợp lý, quan trọng nhất là học được nhiều.", "detailed"], ["等书面通知到了，条件没问题我就接。", "Once the written offer arrives and the terms are fine, I'll accept.", "Đợi thư mời văn bản đến, điều kiện ổn thì mình nhận.", "direct"], ["我想再谈谈补贴，然后再接。", "I'd like to talk allowances once more, then accept.", "Mình muốn bàn thêm phụ cấp, rồi mới nhận.", "colloquial"]],
          },
          {
            npc: ["你还在犹豫吗？说说你的想法。", "Still hesitating? Tell me what you think.", "Bạn còn do dự à? Nói suy nghĩ của bạn đi."],
            ok: ["支持你！以后当店长请我吃饭。", "I'm with you! Treat me to dinner when you're a store manager.", "Ủng hộ bạn! Sau này làm cửa hàng trưởng mời mình ăn nhé."],
            say: [["不犹豫了，这份工作跟我的目标很一致，我接受。", "No more hesitating: it matches my goals. I'm accepting.", "Không do dự nữa, công việc này rất khớp mục tiêu của mình, mình nhận.", "warm"], ["我先确认合同条款，没问题再签。", "I'll confirm the contract terms first, then sign if all's well.", "Mình xác nhận điều khoản hợp đồng trước, ổn thì ký.", "formal"], ["补贴如果能再加一点，我马上接受。", "If they add a bit to the allowances, I'll accept straight away.", "Nếu phụ cấp tăng thêm chút, mình nhận ngay.", "polite"]],
          },
        ],
      },
    ],
  },
];
