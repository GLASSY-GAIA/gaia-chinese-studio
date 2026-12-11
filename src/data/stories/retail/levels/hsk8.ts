import type { ArcSrc } from "@/data/story/author";
import { CHEN, H, LIU, ZHANG } from "../world";

/**
 * HSK 8 · 复杂商业情境与高层面试. The senior panel for the store-manager post: business model,
 * online competition, growth versus profit; then a live crisis simulation (a cold-chain failure at
 * the Panyu store turns into a viral complaint); then the store-manager offer negotiation with 刘女士.
 */
export const RJ_HSK8: ArcSrc[] = [
  {
    id: "arc1",
    title: ["参加高层综合面试", "The senior panel interview", "Phỏng vấn tổng hợp cấp cao"],
    summary: ["刘女士 and 张总 probe strategy: how retail makes money, competing with online, growth versus profit, scarce resources, conflict between departments, and a question you can't prepare for.", "刘女士 và 张总 thăm dò tư duy chiến lược: bán lẻ kiếm tiền thế nào, cạnh tranh với online, tăng trưởng hay lợi nhuận, nguồn lực khan hiếm, xung đột phòng ban và một câu hỏi không thể chuẩn bị trước."],
    events: [
      {
        id: "e1",
        title: ["解释零售商业模式", "Explain the retail business model", "Giải thích mô hình kinh doanh bán lẻ"],
        bg: "rj_boardroom",
        npc: LIU,
        hot: H("rj_boardroom", "dashboard", "table", "folder"),
        recall: [{ when: "cand:experience=store2y", npc: ["你在门店做了两年，应该很清楚钱是怎么赚的。用你自己的话，讲讲零售的商业模式。", "Two years in stores: you should know exactly how the money's made. In your own words, explain retail's business model.", "Bạn làm ở cửa hàng hai năm, chắc rất rõ tiền kiếm thế nào. Bằng lời của bạn, giải thích mô hình kinh doanh bán lẻ."] }],
        opts: [
          ["零售本质上是赚差价和周转的生意：毛利决定每一单赚多少，周转决定同样的钱一年能转几圈。", "Retail is at heart a business of margin and turnover: margin decides what each sale earns, turnover how many times the same money cycles in a year.", "Bản chất bán lẻ là kinh doanh chênh lệch giá và vòng quay: biên lãi quyết định mỗi đơn lời bao nhiêu, vòng quay quyết định cùng số tiền một năm quay được mấy vòng.", true, ["本质上是… then two levers (毛利, 周转) each defined by what it decides: a crisp model.", "本质上是… rồi hai đòn bẩy, mỗi cái định nghĩa bằng điều nó quyết định: mô hình gọn gàng."]],
          ["除了商品差价，供应商的进场费、促销费和会员收入也是重要的利润来源。", "Besides product margin, supplier listing fees, promotion fees and membership income are important profit sources.", "Ngoài chênh lệch giá, phí vào kệ của nhà cung cấp, phí khuyến mãi và thu nhập thành viên cũng là nguồn lợi nhuận quan trọng."],
          ["说到底是用规模换成本优势，再用服务和体验留住顾客。", "Ultimately it trades scale for cost advantage, then keeps customers with service and experience.", "Rốt cuộc là dùng quy mô đổi lấy lợi thế chi phí, rồi giữ khách bằng dịch vụ và trải nghiệm."],
        ],
        wrong: [
          ["零售就是把东西摆出来，等顾客来买。", "Retail is putting things out and waiting for people to buy.", "Bán lẻ là bày hàng ra, đợi khách đến mua."],
          ["零售赚钱全靠涨价。", "Retail makes money purely by raising prices.", "Bán lẻ kiếm tiền hoàn toàn nhờ tăng giá."],
        ],
        v: [
          { npc: ["用你自己的理解，讲讲零售企业是怎么赚钱的。", "In your own understanding, how does a retailer make money?", "Theo hiểu biết của bạn, doanh nghiệp bán lẻ kiếm tiền thế nào?"], ok: ["讲到了本质，不只是表面现象。", "You reached the fundamentals, not just the surface.", "Nói đến bản chất, không chỉ hiện tượng bề ngoài."] },
          {
            npc: ["如果给新员工上一堂课，你怎么解释我们的盈利逻辑？", "If you taught new staff a class, how would you explain our profit logic?", "Nếu dạy nhân viên mới một buổi, bạn giải thích logic lợi nhuận của chúng ta thế nào?"],
            ok: ["讲到了本质，不只是表面现象。", "You reached the fundamentals, not just the surface.", "Nói đến bản chất, không chỉ hiện tượng bề ngoài."],
            say: [["一看毛利，每单赚多少；二看周转，钱一年转几圈。", "First margin, what each sale earns; then turnover, how often money cycles a year.", "Một là biên lãi, mỗi đơn lời bao nhiêu; hai là vòng quay, tiền một năm quay mấy vòng.", "detailed"], ["除了卖货，供应商费用和会员费也很赚钱。", "Beyond selling goods, supplier fees and membership earn a lot.", "Ngoài bán hàng, phí nhà cung cấp và phí thành viên cũng lời nhiều.", "colloquial"], ["规模大，成本就低，再靠服务留人。", "Bigger scale, lower costs, then service keeps people.", "Quy mô lớn thì chi phí thấp, rồi dựa vào dịch vụ giữ khách.", "direct"]],
          },
          {
            npc: ["零售的利润这么薄，凭什么还能做大？", "Retail margins are so thin; how can it still grow big?", "Lợi nhuận bán lẻ mỏng thế, dựa vào đâu vẫn làm lớn được?"],
            ok: ["讲到了本质，不只是表面现象。", "You reached the fundamentals, not just the surface.", "Nói đến bản chất, không chỉ hiện tượng bề ngoài."],
            say: [["利润薄但周转快，资金效率高，规模就能滚起来。", "Thin margins but fast turnover: high capital efficiency lets scale snowball.", "Lãi mỏng nhưng quay nhanh, hiệu suất vốn cao, quy mô sẽ lăn lớn.", "formal"], ["因为利润不只来自商品，还有供应商和会员。", "Because profit isn't only from goods but also suppliers and members.", "Vì lợi nhuận không chỉ từ hàng hóa, còn từ nhà cung cấp và thành viên.", "polite"], ["靠规模压成本，靠体验留顾客。", "Scale cuts costs; experience keeps customers.", "Dựa quy mô ép chi phí, dựa trải nghiệm giữ khách.", "warm"]],
          },
        ],
      },
      {
        id: "e2",
        title: ["如何应对线上竞争", "Competing with online", "Ứng phó cạnh tranh online"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "map", "projector"),
        opts: [
          ["跟线上拼价格是拼不过的。门店要发挥离顾客近的优势：生鲜即时到家、现场体验，还有店员的专业建议。", "We can't win a price war with online. Stores should play to proximity: fresh food delivered instantly, in-store experience and expert advice from staff.", "Đọ giá với online thì không thắng được. Cửa hàng phải phát huy lợi thế gần khách: tươi sống giao ngay, trải nghiệm tại chỗ và lời khuyên chuyên môn của nhân viên.", true, ["拼不过 concedes the unwinnable fight, then pivots to the store's real edge.", "拼不过 thừa nhận cuộc chiến không thắng được, rồi chuyển sang lợi thế thật của cửa hàng."]],
          ["我们可以把线上当成渠道而不是对手，在小程序上做到店自提和社群预售。", "Treat online as a channel, not a rival: in-store pickup and community pre-sales via our mini-program.", "Có thể coi online là kênh chứ không phải đối thủ, làm nhận tại cửa hàng và đặt trước theo cộng đồng trên mini-app."],
          ["自有品牌是差异化的关键，线上平台买不到。", "Private label is the key differentiator; online platforms can't sell it.", "Nhãn hàng riêng là chìa khóa khác biệt, nền tảng online không mua được."],
        ],
        wrong: [
          ["我们把所有商品降价到比电商还低就行了。", "Just price everything below e-commerce.", "Cứ hạ giá mọi mặt hàng thấp hơn thương mại điện tử là được."],
          ["线上竞争是暂时的，过几年就没了。", "Online competition is temporary; it'll be gone in a few years.", "Cạnh tranh online là tạm thời, vài năm nữa là hết."],
        ],
        v: [
          { npc: ["电商平台的价格比我们低一成，你怎么应对？", "E-commerce platforms are 10% cheaper than us. How do you respond?", "Giá trên sàn thương mại điện tử thấp hơn chúng ta mười phần trăm, bạn ứng phó thế nào?"], ok: ["思路对了，不在对手最强的地方硬拼。", "Right thinking: don't fight where the rival is strongest.", "Hướng nghĩ đúng, không đối đầu ở chỗ đối thủ mạnh nhất."] },
          {
            npc: ["顾客在店里看货，回家在网上下单，你怎么看？", "Customers browse in store and order online at home. Your take?", "Khách xem hàng ở cửa hàng, về nhà đặt online, bạn thấy sao?"],
            ok: ["思路对了，不在对手最强的地方硬拼。", "Right thinking: don't fight where the rival is strongest.", "Hướng nghĩ đúng, không đối đầu ở chỗ đối thủ mạnh nhất."],
            say: [["价格拼不过，就拼近、拼快、拼专业建议。", "If we can't win on price, win on nearness, speed and expert advice.", "Giá không đọ được thì đọ gần, đọ nhanh, đọ tư vấn chuyên môn.", "direct"], ["那就让他在我们的小程序下单，到店自提。", "Then let them order on our mini-program and pick up in store.", "Vậy để họ đặt trên mini-app của mình, đến cửa hàng nhận.", "colloquial"], ["多做自有品牌，网上买不到，就得来店里。", "More private label: unavailable online, so they must come in.", "Làm nhiều nhãn riêng, online không mua được thì phải đến cửa hàng.", "detailed"]],
          },
          {
            npc: ["五年后，实体店靠什么跟电商竞争？", "In five years, what will stores compete with against e-commerce?", "Năm năm nữa, cửa hàng thực dựa vào gì cạnh tranh với thương mại điện tử?"],
            ok: ["思路对了，不在对手最强的地方硬拼。", "Right thinking: don't fight where the rival is strongest.", "Hướng nghĩ đúng, không đối đầu ở chỗ đối thủ mạnh nhất."],
            say: [["靠即时性、体验和专业服务，这是线上难以复制的。", "Immediacy, experience and expert service, which online struggles to copy.", "Dựa vào tính tức thời, trải nghiệm và dịch vụ chuyên môn, thứ online khó sao chép.", "formal"], ["线上线下打通，竞争对手也能变成渠道。", "Connect online and offline; a rival can become a channel.", "Kết nối online và offline, đối thủ cũng có thể thành kênh.", "polite"], ["靠只有我们才有的自有品牌。", "Private labels that only we have.", "Dựa vào nhãn hàng riêng chỉ chúng ta có.", "warm"]],
          },
        ],
      },
      {
        id: "e3",
        title: ["如何平衡增长与利润", "Growth versus profit", "Cân bằng tăng trưởng và lợi nhuận"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "folder", "table"),
        opts: [
          ["我会给增长设一条利润底线：新增的销售额必须带来正的毛利贡献，否则就是在用利润买数字。", "I'd put a profit floor under growth: new sales must contribute positive margin, otherwise we're buying numbers with profit.", "Tôi sẽ đặt một mức sàn lợi nhuận cho tăng trưởng: doanh số tăng thêm phải đóng góp biên lãi dương, nếu không là đang dùng lợi nhuận để mua con số.", true, ["用利润买数字 (buying numbers with profit) is the sharp image executives remember.", "用利润买数字 là hình ảnh sắc nét mà lãnh đạo nhớ."]],
          ["阶段不同，重点不同：新店先求客流和口碑，成熟店重点抓利润。", "It depends on the stage: new stores chase traffic and reputation; mature stores focus on profit.", "Giai đoạn khác thì trọng tâm khác: cửa hàng mới trước cần khách và tiếng tốt, cửa hàng lâu năm tập trung lợi nhuận."],
          ["我会看单店的投资回报，而不是只看总销售额。", "I'd look at each store's return on investment, not just total sales.", "Tôi sẽ xem lợi tức đầu tư của từng cửa hàng chứ không chỉ tổng doanh số."],
        ],
        wrong: [
          ["只要销售额涨，亏多少都没关系。", "As long as sales rise, losses don't matter.", "Chỉ cần doanh số tăng, lỗ bao nhiêu cũng không sao."],
          ["利润最重要，所以不要再开任何新店。", "Profit is everything, so never open another store.", "Lợi nhuận quan trọng nhất, nên đừng mở thêm cửa hàng nào."],
        ],
        v: [
          { npc: ["董事会要增长，财务要利润，你站哪边？", "The board wants growth, finance wants profit. Whose side are you on?", "Hội đồng quản trị muốn tăng trưởng, tài chính muốn lợi nhuận, bạn đứng về phía nào?"], ok: ["这是管理者的回答，不是站队。", "That's a manager's answer, not picking sides.", "Đây là câu trả lời của nhà quản lý, không phải chọn phe."] },
          {
            npc: ["为了冲销售额做大促，利润下降，你能接受吗？", "Would you accept lower profit from a big promotion to boost sales?", "Làm khuyến mãi lớn để đẩy doanh số mà lợi nhuận giảm, bạn chấp nhận được không?"],
            ok: ["这是管理者的回答，不是站队。", "That's a manager's answer, not picking sides.", "Đây là câu trả lời của nhà quản lý, không phải chọn phe."],
            say: [["增长要有底线，赔钱换来的销售额没有意义。", "Growth needs a floor; sales bought at a loss mean nothing.", "Tăng trưởng phải có giới hạn, doanh số đổi bằng lỗ không có ý nghĩa.", "direct"], ["新店可以，成熟店不行。", "For a new store, yes; for a mature one, no.", "Cửa hàng mới thì được, cửa hàng lâu năm thì không.", "colloquial"], ["要看这家店的投资回报能不能撑得住。", "Depends whether the store's return on investment can bear it.", "Phải xem lợi tức đầu tư của cửa hàng có chịu nổi không.", "detailed"]],
          },
          {
            npc: ["增长和利润有冲突的时候，你的判断标准是什么？", "When growth and profit clash, what's your yardstick?", "Khi tăng trưởng và lợi nhuận xung đột, tiêu chuẩn phán đoán của bạn là gì?"],
            ok: ["这是管理者的回答，不是站队。", "That's a manager's answer, not picking sides.", "Đây là câu trả lời của nhà quản lý, không phải chọn phe."],
            say: [["标准是新增销售必须带来正的毛利贡献。", "New sales must make a positive margin contribution.", "Tiêu chuẩn là doanh số tăng thêm phải mang lại đóng góp biên lãi dương.", "formal"], ["看门店处在什么阶段。", "It depends on the store's stage.", "Xem cửa hàng đang ở giai đoạn nào.", "polite"], ["我只认单店的投资回报率。", "Store-level ROI is what I trust.", "Tôi chỉ tin vào tỷ suất lợi tức đầu tư của từng cửa hàng.", "warm"]],
          },
        ],
      },
      {
        id: "e4",
        title: ["如何分配有限资源", "Allocating scarce resources", "Phân bổ nguồn lực có hạn"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "map", "dashboard", "folder"),
        opts: [
          ["我会把预算投给边际回报最高的地方：天河店客流大但转化低，一点投入就能看到效果；番禺店要先解决管理问题，钱投进去也会漏掉。", "I'd put the budget where marginal return is highest: Tianhe has heavy traffic but low conversion, so a little goes a long way; Panyu needs its management fixed first, or the money just leaks.", "Tôi sẽ đầu tư ngân sách vào nơi lợi nhuận cận biên cao nhất: Thiên Hà khách đông nhưng chuyển đổi thấp, đầu tư chút đã thấy hiệu quả; Phiên Ngung phải giải quyết vấn đề quản lý trước, bỏ tiền vào cũng rò rỉ.", true, ["边际回报 plus a reason per store: allocation as a judgement, not an even split.", "边际回报 cùng lý do cho từng cửa hàng: phân bổ là phán đoán, không chia đều."]],
          ["我不会平均分配，那样每家都不够用。我会集中资源先做成一个样板。", "I wouldn't split evenly; then nobody has enough. I'd concentrate resources and build one model store first.", "Tôi sẽ không chia đều, như vậy nhà nào cũng không đủ. Tôi tập trung nguồn lực làm thành một hình mẫu trước."],
          ["人比钱更稀缺，我会先把最好的员工调去最需要的店。", "People are scarcer than money; I'd move the best staff to the store that needs them most.", "Con người khan hiếm hơn tiền, tôi sẽ điều nhân viên giỏi nhất đến cửa hàng cần nhất trước."],
        ],
        wrong: [
          ["每家店分一样多，这样最公平，也不用动脑。", "Give every store the same; fairest and no thinking needed.", "Mỗi cửa hàng chia như nhau, công bằng nhất, cũng không cần nghĩ."],
          ["钱都给我自己的店就行了。", "Just give all the money to my own store.", "Cứ đưa hết tiền cho cửa hàng của tôi là được."],
        ],
        v: [
          { npc: ["只有五十万预算，三家店都想要，你怎么分？", "Only 500,000 in budget and three stores want it. How do you split it?", "Chỉ có năm mươi vạn ngân sách, ba cửa hàng đều muốn, bạn chia thế nào?"], ok: ["有取舍的勇气，也有理由。", "You have the nerve to choose, and the reasons.", "Có can đảm đánh đổi, cũng có lý do."] },
          {
            npc: ["资源不够的时候，你优先保哪里？", "When resources run short, what do you protect first?", "Khi nguồn lực không đủ, bạn ưu tiên giữ chỗ nào?"],
            ok: ["有取舍的勇气，也有理由。", "You have the nerve to choose, and the reasons.", "Có can đảm đánh đổi, cũng có lý do."],
            say: [["投给回报最高的：天河转化低，小投入见效快；番禺先治理管理。", "Where the return's highest: Tianhe's low conversion responds fast; Panyu needs management fixed first.", "Đầu tư nơi lợi nhuận cao nhất: Thiên Hà chuyển đổi thấp, đầu tư ít thấy hiệu quả nhanh; Phiên Ngung chấn chỉnh quản lý trước.", "detailed"], ["集中打一个样板店，别撒胡椒面。", "Concentrate on one model store; don't sprinkle it thin.", "Tập trung làm một cửa hàng mẫu, đừng rải mỏng.", "colloquial"], ["先调人，好员工比预算还缺。", "Move people first; good staff are scarcer than budget.", "Điều người trước, nhân viên giỏi còn thiếu hơn ngân sách.", "direct"]],
          },
          {
            npc: ["其他店长说你分得不公平，你怎么解释？", "Other managers say your split is unfair. How do you explain it?", "Các cửa hàng trưởng khác nói bạn chia không công bằng, bạn giải thích thế nào?"],
            ok: ["有取舍的勇气，也有理由。", "You have the nerve to choose, and the reasons.", "Có can đảm đánh đổi, cũng có lý do."],
            say: [["分配依据是边际回报，数据公开，大家都可以检验。", "The basis is marginal return; the data is open for anyone to check.", "Căn cứ phân bổ là lợi nhuận cận biên, số liệu công khai, ai cũng kiểm tra được.", "formal"], ["样板做成了，经验会复制到每家店。", "Once the model works, the playbook goes to every store.", "Mẫu làm thành công rồi, kinh nghiệm sẽ nhân rộng cho mọi cửa hàng.", "polite"], ["我理解大家，但人要先放在最急的地方。", "I understand, but people go where it's most urgent first.", "Tôi hiểu mọi người, nhưng người phải đặt ở chỗ cấp bách nhất trước.", "warm"]],
          },
        ],
      },
      {
        id: "e5",
        title: ["处理跨部门分歧", "Cross-department conflict", "Xử lý bất đồng giữa các phòng ban"],
        bg: "rj_boardroom",
        npc: LIU,
        hot: H("rj_boardroom", "table", "folder", "mic"),
        opts: [
          ["我会把两个部门拉到一起，先对齐共同目标，再把各自的顾虑摆到桌面上，找一个两边都能接受的折中方案。", "I'd bring both departments together, align on the shared goal first, put each side's concerns on the table, and find a compromise both can accept.", "Tôi sẽ kéo hai phòng ban ngồi lại, trước thống nhất mục tiêu chung, rồi đặt lo ngại của mỗi bên lên bàn, tìm phương án dung hòa hai bên chấp nhận được.", true, ["对齐共同目标 first, then 摆到桌面上: shared goal before positions.", "Thống nhất mục tiêu chung trước, rồi mới bày lo ngại: mục tiêu chung đi trước lập trường."]],
          ["采购想压成本，门店想要好卖的货。我会用销售数据说明哪些商品值得多花钱。", "Purchasing wants low costs, stores want sellable goods. I'd use sales data to show which products are worth paying more for.", "Thu mua muốn ép chi phí, cửa hàng muốn hàng dễ bán. Tôi dùng số liệu bán hàng chứng minh mặt hàng nào đáng chi thêm."],
          ["如果实在谈不拢，我会请共同的上级来拍板，而不是一直拖着。", "If we really can't agree, I'd ask our shared manager to decide rather than let it drag on.", "Nếu thật sự không thống nhất được, tôi sẽ mời cấp trên chung quyết định, chứ không kéo dài mãi."],
        ],
        wrong: [
          ["别的部门的事跟我没关系。", "Other departments' business is nothing to do with me.", "Chuyện phòng ban khác không liên quan đến tôi."],
          ["谁的职位高就听谁的。", "Whoever ranks higher wins.", "Ai chức cao thì nghe người đó."],
        ],
        v: [
          { npc: ["采购部和门店经常吵架，作为店长你怎么处理？", "Purchasing and stores often fight. As store manager, how do you handle it?", "Phòng thu mua và cửa hàng hay cãi nhau, là cửa hàng trưởng bạn xử lý thế nào?"], ok: ["你懂得在组织里推动事情。", "You know how to move things inside an organisation.", "Bạn biết cách thúc đẩy công việc trong tổ chức."] },
          {
            npc: ["市场部要做活动，门店说人手不够，你夹在中间怎么办？", "Marketing wants a campaign, the store says it's short-staffed, and you're in the middle. What do you do?", "Phòng marketing muốn làm sự kiện, cửa hàng nói thiếu người, bạn kẹt giữa làm sao?"],
            ok: ["你懂得在组织里推动事情。", "You know how to move things inside an organisation.", "Bạn biết cách thúc đẩy công việc trong tổ chức."],
            say: [["先让两边对齐目标，再把顾虑摊开，找个折中。", "Align both on the goal, lay concerns open, find a middle way.", "Cho hai bên thống nhất mục tiêu, rồi bày lo ngại ra, tìm cách dung hòa.", "detailed"], ["拿数据说话，谁有道理一看就知道。", "Let data speak; it's clear who's right.", "Để số liệu lên tiếng, ai có lý nhìn là biết.", "colloquial"], ["谈不拢就请上级拍板，别拖。", "If no deal, let the boss decide; don't drag it out.", "Không thống nhất thì mời cấp trên quyết, đừng kéo dài.", "direct"]],
          },
          {
            npc: ["跨部门合作最难的是什么？你怎么解决？", "What's hardest about cross-department work, and how do you solve it?", "Hợp tác liên phòng ban khó nhất là gì? Bạn giải quyết thế nào?"],
            ok: ["你懂得在组织里推动事情。", "You know how to move things inside an organisation.", "Bạn biết cách thúc đẩy công việc trong tổ chức."],
            say: [["最难的是目标不一致，所以第一步永远是对齐共同目标。", "The hardest is misaligned goals, so step one is always aligning on a shared goal.", "Khó nhất là mục tiêu không thống nhất, nên bước đầu luôn là thống nhất mục tiêu chung.", "formal"], ["最难的是各说各的，用数据就能统一语言。", "Everyone talks past each other; data gives a common language.", "Khó nhất là mỗi người nói một kiểu, dùng số liệu sẽ thống nhất ngôn ngữ.", "polite"], ["最难的是没人拍板，所以要有升级机制。", "Nobody deciding; so you need an escalation path.", "Khó nhất là không ai quyết, nên cần cơ chế đưa lên cấp trên.", "warm"]],
          },
        ],
      },
      {
        id: "e6",
        title: ["说服管理层支持方案", "Win support for your plan", "Thuyết phục lãnh đạo ủng hộ phương án"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "projector", "dashboard", "table"),
        opts: [
          ["我不要求一次投入全部预算，只申请在一家店试点三个月，设定清楚的成功标准；达标再推广，不达标就停。", "I'm not asking for the whole budget up front, just a three-month pilot in one store with clear success criteria: scale it if it hits, stop if it doesn't.", "Tôi không xin toàn bộ ngân sách một lần, chỉ xin thí điểm ba tháng ở một cửa hàng với tiêu chuẩn thành công rõ ràng; đạt thì nhân rộng, không đạt thì dừng.", true, ["Shrinking the ask (只申请…试点) and offering a stop rule lowers the risk a director must accept.", "Thu nhỏ đề nghị (chỉ xin thí điểm) và đưa điều kiện dừng giúp giảm rủi ro giám đốc phải chịu."]],
          ["这个方案的投入大约二十万，按保守估计，八个月可以收回成本。", "The plan costs about 200,000; on a conservative estimate it pays back in eight months.", "Phương án này đầu tư khoảng hai mươi vạn, ước tính thận trọng tám tháng có thể thu hồi vốn."],
          ["我已经跟财务和采购沟通过，他们的顾虑都写在方案里了。", "I've already talked to finance and purchasing; their concerns are addressed in the plan.", "Tôi đã trao đổi với tài chính và thu mua, lo ngại của họ đều viết trong phương án rồi."],
        ],
        wrong: [
          ["请相信我，我的感觉一向很准。", "Trust me; my instincts are always right.", "Hãy tin tôi, cảm giác của tôi luôn chuẩn."],
          ["如果不支持我的方案，我就辞职。", "If you don't back my plan, I'll resign.", "Nếu không ủng hộ phương án của tôi, tôi sẽ từ chức."],
        ],
        v: [
          { npc: ["你的方案听起来不错，但风险太大。凭什么让我们支持你？", "Your plan sounds good, but it's too risky. Why should we back you?", "Phương án của bạn nghe hay, nhưng rủi ro quá lớn. Dựa vào đâu chúng tôi ủng hộ bạn?"], ok: ["降低了我们的决策风险，这个可以谈。", "You've lowered our decision risk; that's worth discussing.", "Bạn đã giảm rủi ro quyết định cho chúng tôi, cái này có thể bàn."] },
          {
            npc: ["管理层只给你三分钟，你怎么说服他们？", "Management gives you three minutes. How do you persuade them?", "Lãnh đạo chỉ cho bạn ba phút, bạn thuyết phục họ thế nào?"],
            ok: ["降低了我们的决策风险，这个可以谈。", "You've lowered our decision risk; that's worth discussing.", "Bạn đã giảm rủi ro quyết định cho chúng tôi, cái này có thể bàn."],
            say: [["先在一家店试三个月，标准事先定好，不行就停。", "Three-month pilot in one store, criteria set beforehand; stop if it fails.", "Thử ba tháng ở một cửa hàng, tiêu chuẩn định trước, không được thì dừng.", "direct"], ["投二十万，保守八个月回本。", "Invest 200,000; conservatively, payback in eight months.", "Đầu tư hai mươi vạn, thận trọng tám tháng hoàn vốn.", "colloquial"], ["相关部门的意见我都收集了，方案里有回应。", "I've collected every department's view; the plan answers them.", "Ý kiến các phòng ban liên quan tôi đã thu thập, phương án có phản hồi.", "detailed"]],
          },
          {
            npc: ["如果失败了，谁来负责？", "If it fails, who's accountable?", "Nếu thất bại, ai chịu trách nhiệm?"],
            ok: ["降低了我们的决策风险，这个可以谈。", "You've lowered our decision risk; that's worth discussing.", "Bạn đã giảm rủi ro quyết định cho chúng tôi, cái này có thể bàn."],
            say: [["我负责。试点规模有限，并且设了止损条件，损失可控。", "I am. The pilot is small and has a stop-loss, so the downside is contained.", "Tôi chịu. Quy mô thí điểm có hạn và đã đặt điều kiện cắt lỗ, tổn thất kiểm soát được.", "formal"], ["我负责，回本周期我按保守的算。", "I am; I've used conservative payback figures.", "Tôi chịu, thời gian hoàn vốn tôi tính theo mức thận trọng.", "polite"], ["我负责，各部门的风险点也提前沟通好了。", "I am, and I've already worked through each department's risks.", "Tôi chịu, các điểm rủi ro của các phòng ban cũng đã trao đổi trước.", "warm"]],
          },
        ],
      },
      {
        id: "e7",
        title: ["回应意料之外的问题", "The unexpected question", "Trả lời câu hỏi bất ngờ"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "skyline", "table", "mic"),
        recall: [{ when: "cand:claim=overpromise", npc: ["我翻了你三年前的面试记录，你说过三个月能让销售额翻倍。现在你会怎么评价当时的自己？", "I read your interview notes from three years ago: you said you'd double sales in three months. How would you judge your past self now?", "Tôi xem lại hồ sơ phỏng vấn ba năm trước của bạn, bạn từng nói ba tháng có thể gấp đôi doanh số. Giờ bạn đánh giá bản thân lúc đó thế nào?"] }],
        opts: [
          ["这个问题我没准备过，给我几秒钟想一想。……我的答案是：当时太想证明自己，现在我更相信可验证的小目标。", "I hadn't prepared for that; give me a few seconds… My answer: back then I was too eager to prove myself; now I trust small, verifiable goals.", "Câu này tôi chưa chuẩn bị, cho tôi vài giây suy nghĩ… Câu trả lời của tôi là: lúc đó quá muốn chứng minh bản thân, giờ tôi tin vào những mục tiêu nhỏ kiểm chứng được.", true, ["Buying time openly (给我几秒钟想一想) reads as composure, not weakness.", "Xin thời gian công khai (cho tôi vài giây) thể hiện sự điềm tĩnh, không phải yếu kém."]],
          ["说实话，这个问题让我有点意外，但我愿意坦白回答：那是我的成长过程。", "Honestly, that surprises me a little, but I'll answer frankly: it was part of how I grew.", "Thật lòng, câu hỏi này khiến tôi hơi bất ngờ, nhưng tôi sẵn lòng trả lời thẳng: đó là quá trình trưởng thành của tôi."],
          ["我换个角度回答，这件事教会了我承诺之前先看数据。", "Let me answer from another angle: it taught me to check the data before promising.", "Tôi trả lời từ góc độ khác: chuyện này dạy tôi xem số liệu trước khi hứa."],
        ],
        wrong: [
          ["这个问题不在准备范围内，我拒绝回答。", "That's outside my preparation; I refuse to answer.", "Câu này ngoài phạm vi chuẩn bị, tôi từ chối trả lời."],
          ["我从来没说过这种话，你们记错了。", "I never said that; your notes are wrong.", "Tôi chưa bao giờ nói vậy, các anh ghi sai rồi."],
        ],
        v: [
          { npc: ["换个话题：如果明天你的店被一家网红店抢走一半顾客，你第一句话对员工说什么？", "Change of topic: if a trendy rival took half your customers tomorrow, what's the first thing you'd say to staff?", "Đổi chủ đề: nếu ngày mai một cửa hàng nổi trên mạng cướp mất một nửa khách của bạn, câu đầu tiên bạn nói với nhân viên là gì?"], ok: ["不慌，也不装，很好。", "Not flustered, not faking it. Good.", "Không hoảng, không giả vờ, rất tốt."] },
          {
            npc: ["我问一个跟零售无关的问题：你最近改变过的一个看法是什么？", "A question unrelated to retail: what's one view you've changed recently?", "Tôi hỏi một câu không liên quan bán lẻ: quan điểm gần đây bạn đã thay đổi là gì?"],
            ok: ["不慌，也不装，很好。", "Not flustered, not faking it. Good.", "Không hoảng, không giả vờ, rất tốt."],
            say: [["让我想一下……我以前爱定大目标，现在更信小步验证。", "Let me think… I used to love big targets; now I trust small, tested steps.", "Để tôi nghĩ chút… trước tôi thích đặt mục tiêu lớn, giờ tin vào kiểm chứng từng bước nhỏ.", "detailed"], ["有点意外，不过我老实说：以前太急着证明自己。", "A bit unexpected, but honestly: I used to rush to prove myself.", "Hơi bất ngờ, nhưng nói thật: trước đây tôi quá vội chứng minh bản thân.", "colloquial"], ["换个角度说，我学会了先看数据再表态。", "Put another way, I've learned to see the data before taking a position.", "Nói theo góc khác, tôi đã học được xem số liệu trước rồi mới bày tỏ.", "direct"]],
          },
          {
            npc: ["最后一个问题，没有标准答案：你觉得自己哪里还不够成熟？", "Last question, no right answer: where are you still not mature enough?", "Câu cuối, không có đáp án chuẩn: bạn thấy mình còn chưa chín chắn ở đâu?"],
            ok: ["不慌，也不装，很好。", "Not flustered, not faking it. Good.", "Không hoảng, không giả vờ, rất tốt."],
            say: [["请允许我思考片刻。我认为自己有时承诺得太快，正在改。", "Allow me a moment. I sometimes commit too fast, and I'm working on it.", "Cho phép tôi suy nghĩ giây lát. Tôi cho rằng đôi khi mình hứa quá nhanh, đang sửa.", "formal"], ["这个问题挺难，坦白说，我还在学怎么慢下来。", "Tough one. Frankly, I'm still learning to slow down.", "Câu này khá khó, thú thật tôi vẫn đang học cách chậm lại.", "warm"], ["从另一个角度看，我在学着用数据约束自己的冲动。", "From another angle, I'm learning to rein in impulses with data.", "Nhìn từ góc khác, tôi đang học dùng số liệu kiềm chế sự bốc đồng.", "polite"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["零售经营危机模拟", "Retail crisis simulation", "Mô phỏng khủng hoảng kinh doanh bán lẻ"],
    summary: ["A live simulation: the Panyu store's cold-chain fails overnight, a customer video goes viral and weekend traffic drops. Triage, investigate, coordinate, plan, defend and review.", "Mô phỏng trực tiếp: chuỗi lạnh của cửa hàng Phiên Ngung hỏng qua đêm, video của khách lan truyền và lượng khách cuối tuần giảm. Phân loại, điều tra, phối hợp, lập phương án, bảo vệ và tổng kết."],
    events: [
      {
        id: "e8",
        title: ["接到紧急经营报告", "The emergency report", "Nhận báo cáo kinh doanh khẩn cấp"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "packet", "laptop", "clock"),
        mood: "surprised",
        opts: [
          ["先确认三件事：受影响的商品是否已经全部下架，有没有顾客身体不适，视频现在的传播范围有多大。", "Confirm three things first: whether all affected goods are off the shelves, whether any customer has fallen ill, and how far the video has spread.", "Xác nhận ba việc trước: hàng bị ảnh hưởng đã gỡ hết khỏi kệ chưa, có khách nào bị khó chịu không, video hiện lan truyền rộng đến đâu.", true, ["先确认 facts before acting: safety, people, reputation, in that order.", "Xác nhận sự thật trước khi hành động: an toàn, con người, danh tiếng, theo thứ tự."]],
          ["我会马上让门店封存冷柜里的所有商品，保留温度记录。", "I'd have the store seal everything in the fridges immediately and keep the temperature logs.", "Tôi sẽ yêu cầu cửa hàng niêm phong ngay toàn bộ hàng trong tủ lạnh và lưu lại nhật ký nhiệt độ."],
          ["请把报告和视频发给我，我十分钟内给出初步判断。", "Send me the report and the video; I'll give a first assessment within ten minutes.", "Gửi tôi báo cáo và video, trong mười phút tôi sẽ đưa ra nhận định ban đầu."],
        ],
        wrong: [
          ["先把视频删掉，就当没发生过。", "Delete the video first and pretend it never happened.", "Xóa video trước, coi như chưa có chuyện gì."],
          ["等周一上班再处理吧。", "Let's deal with it when work starts on Monday.", "Đợi thứ Hai đi làm rồi xử lý."],
        ],
        v: [
          { npc: ["紧急情况！番禺店冷柜昨晚故障，有顾客拍了视频，已经在网上传开了。你第一步做什么？", "Emergency! Panyu's fridges failed last night; a customer filmed it and it's spreading online. What's your first step?", "Khẩn cấp! Tủ lạnh cửa hàng Phiên Ngung hỏng tối qua, có khách quay video, đã lan trên mạng. Bước đầu bạn làm gì?"], ok: ["冷静，先抓事实。报告在这里。", "Calm, facts first. Here's the report.", "Bình tĩnh, nắm sự thật trước. Báo cáo đây."] },
          {
            npc: ["报告刚到：冷链断了六个小时，网上已经有几千条评论。你怎么开始？", "Report just in: the cold chain was down six hours and there are thousands of comments online. How do you start?", "Báo cáo vừa đến: chuỗi lạnh đứt sáu tiếng, trên mạng đã có mấy nghìn bình luận. Bạn bắt đầu thế nào?"],
            ok: ["冷静，先抓事实。报告在这里。", "Calm, facts first. Here's the report.", "Bình tĩnh, nắm sự thật trước. Báo cáo đây."],
            say: [["先查清楚：货下架了没有、有没有人不舒服、视频传了多远。", "Check: are goods off the shelves, is anyone unwell, how far has the video gone?", "Kiểm tra rõ: hàng đã gỡ chưa, có ai khó chịu không, video lan bao xa.", "detailed"], ["马上封存冷柜商品，温度记录别动。", "Seal the fridge goods now; don't touch the temperature logs.", "Niêm phong ngay hàng trong tủ, đừng động vào nhật ký nhiệt độ.", "direct"], ["把材料都发我，我十分钟给你判断。", "Send me everything; ten minutes and you'll have my read.", "Gửi hết tài liệu cho tôi, mười phút tôi đưa nhận định.", "colloquial"]],
          },
          {
            npc: ["这是一次模拟，但请当真。你接到报告后的第一个指令是什么？", "This is a simulation, but treat it as real. What's your first instruction on getting the report?", "Đây là mô phỏng, nhưng hãy coi là thật. Mệnh lệnh đầu tiên sau khi nhận báo cáo là gì?"],
            ok: ["冷静，先抓事实。报告在这里。", "Calm, facts first. Here's the report.", "Bình tĩnh, nắm sự thật trước. Báo cáo đây."],
            say: [["第一个指令是核实事实：商品、顾客健康和舆情三方面。", "Verify the facts: goods, customer health and public opinion.", "Mệnh lệnh đầu là xác minh sự thật: hàng hóa, sức khỏe khách và dư luận.", "formal"], ["封存商品、保留证据，这是第一步。", "Seal the goods and keep the evidence: step one.", "Niêm phong hàng, giữ bằng chứng, đó là bước đầu.", "polite"], ["给我全部信息，我马上出初判。", "Give me all the information; first read coming right up.", "Cho tôi toàn bộ thông tin, tôi đưa nhận định sơ bộ ngay.", "warm"]],
          },
        ],
      },
      {
        id: "e9",
        title: ["判断问题的优先级", "Set priorities", "Xác định thứ tự ưu tiên"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "board", "notes", "clock"),
        opts: [
          ["第一是食品安全，第二是受影响顾客，第三是对外回应，最后才是销售损失。顺序不能反。", "First food safety, second affected customers, third the public response, and only last the lost sales. The order can't be reversed.", "Thứ nhất là an toàn thực phẩm, thứ hai là khách bị ảnh hưởng, thứ ba là phản hồi ra bên ngoài, cuối cùng mới là tổn thất doanh số. Thứ tự không thể đảo.", true, ["An explicit ranking (第一…第二…最后才是…) plus 顺序不能反 shows a principle, not a guess.", "Xếp hạng rõ ràng kèm 顺序不能反 cho thấy nguyên tắc, không phải đoán."]],
          ["我会用“影响大小”和“紧急程度”两个维度排序，安全问题永远在右上角。", "I'd rank on impact and urgency; safety always sits top-right.", "Tôi sắp xếp theo hai chiều “mức ảnh hưởng” và “mức khẩn cấp”, vấn đề an toàn luôn ở góc trên bên phải."],
          ["销售可以晚几天补回来，顾客信任丢了就很难找回。", "Sales can be made up in a few days; lost trust is very hard to win back.", "Doanh số vài ngày có thể bù lại, mất niềm tin của khách thì rất khó lấy lại."],
        ],
        wrong: [
          ["先想办法把周末的销售额补回来，其他的以后再说。", "First recover the weekend sales; everything else later.", "Trước tìm cách bù doanh số cuối tuần, chuyện khác tính sau."],
          ["所有问题一样重要，同时处理。", "Every problem matters equally; handle them all at once.", "Mọi vấn đề quan trọng như nhau, xử lý cùng lúc."],
        ],
        v: [
          { npc: ["现在桌上有四件事：食品安全、顾客投诉、网上舆论、周末销售。你怎么排？", "Four things on the table: food safety, complaints, online opinion, weekend sales. How do you rank them?", "Giờ trên bàn có bốn việc: an toàn thực phẩm, khiếu nại, dư luận mạng, doanh số cuối tuần. Bạn xếp thế nào?"], ok: ["优先级清楚，原则也对。", "Clear priorities, right principle.", "Thứ tự ưu tiên rõ, nguyên tắc cũng đúng."] },
          {
            npc: ["区域财务打电话来，最关心销售损失。你先回应他吗？", "Regional finance is calling, most worried about lost sales. Do you answer him first?", "Tài chính khu vực gọi điện, quan tâm nhất tổn thất doanh số. Bạn trả lời anh ấy trước à?"],
            ok: ["优先级清楚，原则也对。", "Clear priorities, right principle.", "Thứ tự ưu tiên rõ, nguyên tắc cũng đúng."],
            say: [["不，先安全、再顾客、再舆论，销售排最后。", "No: safety, customers, public opinion, then sales last.", "Không, trước an toàn, rồi khách, rồi dư luận, doanh số xếp cuối.", "direct"], ["按影响和紧急程度排，安全问题永远排第一。", "Rank by impact and urgency; safety always first.", "Xếp theo ảnh hưởng và mức khẩn cấp, an toàn luôn đứng đầu.", "detailed"], ["钱以后能补，信任丢了补不回来。", "Money can be made up; lost trust can't.", "Tiền sau này bù được, mất niềm tin thì không bù được.", "colloquial"]],
          },
          {
            npc: ["为什么不先止住销售下滑？", "Why not stop the sales slide first?", "Sao không chặn đà giảm doanh số trước?"],
            ok: ["优先级清楚，原则也对。", "Clear priorities, right principle.", "Thứ tự ưu tiên rõ, nguyên tắc cũng đúng."],
            say: [["因为销售下滑是结果，安全和信任才是原因，先解决原因。", "Because the slide is the effect; safety and trust are the cause. Fix the cause first.", "Vì doanh số giảm là kết quả, an toàn và niềm tin mới là nguyên nhân, giải quyết nguyên nhân trước.", "formal"], ["影响最大又最紧急的是安全，不是销售。", "The biggest and most urgent is safety, not sales.", "Ảnh hưởng lớn nhất và khẩn nhất là an toàn, không phải doanh số.", "polite"], ["顾客回来了，销售自然就回来了。", "Win the customers back and sales follow.", "Khách quay lại thì doanh số tự khắc quay lại.", "warm"]],
          },
        ],
      },
      {
        id: "e10",
        title: ["调查问题背后的原因", "Find the root cause", "Điều tra nguyên nhân phía sau"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "laptop", "packet", "board"),
        opts: [
          ["设备故障是直接原因，但真正的问题是报警响了没人处理。我要查值班制度和报警流程，而不只是修冷柜。", "The equipment failure is the direct cause, but the real problem is the alarm sounded and nobody responded. I'd examine the duty roster and alarm procedure, not just fix the fridge.", "Hỏng thiết bị là nguyên nhân trực tiếp, nhưng vấn đề thật là chuông báo kêu mà không ai xử lý. Tôi phải kiểm tra chế độ trực và quy trình báo động, không chỉ sửa tủ lạnh.", true, ["直接原因 vs 真正的问题: separating trigger from root cause is the core of a good review.", "Phân biệt nguyên nhân trực tiếp và vấn đề thật là cốt lõi của điều tra tốt."]],
          ["我会连续问五个“为什么”，一直问到制度层面。", "I'd ask 'why' five times, down to the level of the system.", "Tôi sẽ hỏi liên tiếp năm lần “tại sao”, hỏi đến tận tầng cơ chế."],
          ["我会先跟夜班员工单独谈，了解当时到底发生了什么，不急着追责。", "I'd talk to the night staff one by one first, to learn what actually happened, without rushing to blame.", "Tôi sẽ nói chuyện riêng với nhân viên ca đêm trước, tìm hiểu thật sự đã xảy ra gì, không vội truy trách nhiệm."],
        ],
        wrong: [
          ["原因很简单，就是冷柜质量差，换个牌子就好。", "Simple: the fridge is bad quality; switch brands.", "Nguyên nhân đơn giản, tủ lạnh chất lượng kém, đổi hãng là xong."],
          ["找出是谁的错，直接开除就解决了。", "Find who's at fault and fire them; problem solved.", "Tìm ra lỗi của ai, đuổi thẳng là giải quyết xong."],
        ],
        v: [
          { npc: ["温度记录显示，凌晨两点报警响了，四个小时没人处理。你怎么看？", "The logs show the alarm went off at 2 a.m. and nobody responded for four hours. Your view?", "Nhật ký nhiệt độ cho thấy hai giờ sáng chuông báo kêu, bốn tiếng không ai xử lý. Bạn thấy sao?"], ok: ["对，问题在流程，不只是设备。", "Right: it's the process, not just the equipment.", "Đúng, vấn đề ở quy trình, không chỉ thiết bị."] },
          {
            npc: ["修好冷柜，问题就解决了吗？", "Once the fridge is fixed, is the problem solved?", "Sửa xong tủ lạnh là giải quyết xong vấn đề à?"],
            ok: ["对，问题在流程，不只是设备。", "Right: it's the process, not just the equipment.", "Đúng, vấn đề ở quy trình, không chỉ thiết bị."],
            say: [["没有，报警没人管才是根子，要查值班和报警流程。", "No: the root is that nobody answered the alarm. Check the roster and procedure.", "Chưa, chuông báo không ai quản mới là gốc, phải kiểm tra trực ca và quy trình báo động.", "detailed"], ["多问几个为什么，问到制度上去。", "Ask why a few more times, right down to the system.", "Hỏi thêm vài lần tại sao, hỏi đến tận cơ chế.", "colloquial"], ["我先找夜班同事聊聊，不急着追责。", "I'll talk to the night team first, no rush to blame.", "Tôi nói chuyện với đồng nghiệp ca đêm trước, không vội truy cứu.", "warm"]],
          },
          {
            npc: ["你的调查方法是什么？", "What's your investigation method?", "Phương pháp điều tra của bạn là gì?"],
            ok: ["对，问题在流程，不只是设备。", "Right: it's the process, not just the equipment.", "Đúng, vấn đề ở quy trình, không chỉ thiết bị."],
            say: [["区分直接原因和根本原因，重点审查值班与报警机制。", "Separate the direct cause from the root cause, focusing on the duty and alarm system.", "Phân biệt nguyên nhân trực tiếp và nguyên nhân gốc, tập trung xem xét cơ chế trực và báo động.", "formal"], ["连续追问五个为什么。", "Ask 'why' five times in a row.", "Liên tục hỏi năm lần tại sao.", "direct"], ["先听当事人讲事实，再下结论。", "Hear the facts from those involved before concluding.", "Nghe người trong cuộc kể sự thật trước, rồi mới kết luận.", "polite"]],
          },
        ],
      },
      {
        id: "e11",
        title: ["协调不同部门", "Coordinate the departments", "Điều phối các phòng ban"],
        bg: "rj_case_room",
        npc: LIU,
        hot: H("rj_case_room", "board", "notes", "packet"),
        opts: [
          ["我会成立一个临时小组，每个部门出一个负责人，明确分工：门店负责现场，品控负责检测，公关负责对外口径，每两小时同步一次。", "I'd set up a temporary task force with one lead per department and clear roles: stores on site, quality on testing, PR on the external line, syncing every two hours.", "Tôi sẽ lập một tổ tạm thời, mỗi phòng ban cử một người phụ trách, phân công rõ: cửa hàng lo hiện trường, kiểm soát chất lượng lo kiểm nghiệm, PR lo thông điệp đối ngoại, hai tiếng đồng bộ một lần.", true, ["临时小组 + 明确分工 + a sync rhythm: coordination is structure, not shouting.", "Tổ tạm thời + phân công rõ + nhịp đồng bộ: điều phối là cấu trúc, không phải la hét."]],
          ["对外只能有一个声音，所有回应都要经过公关确认。", "There can only be one external voice; every response goes through PR.", "Đối ngoại chỉ được có một tiếng nói, mọi phản hồi đều phải qua PR xác nhận."],
          ["我会先找法务确认赔偿标准，避免门店各自承诺。", "I'd get legal to confirm compensation standards first, so stores don't each promise their own.", "Tôi sẽ nhờ pháp chế xác nhận tiêu chuẩn bồi thường trước, tránh mỗi cửa hàng hứa một kiểu."],
        ],
        wrong: [
          ["让每个部门自己看着办。", "Let each department handle it however it likes.", "Để mỗi phòng ban tự liệu mà làm."],
          ["我自己一个人全部搞定，不需要别的部门。", "I'll handle it all alone; no other department needed.", "Tôi tự mình lo hết, không cần phòng ban khác."],
        ],
        v: [
          { npc: ["门店、品控、公关、法务都在问该怎么办，你怎么协调？", "Stores, quality, PR and legal are all asking what to do. How do you coordinate?", "Cửa hàng, kiểm soát chất lượng, PR, pháp chế đều hỏi phải làm sao, bạn điều phối thế nào?"], ok: ["分工明确，信息有节奏，这样不会乱。", "Clear roles, steady information flow; that keeps order.", "Phân công rõ, thông tin có nhịp, như vậy không loạn."] },
          {
            npc: ["公关想马上发声明，法务说要等检测结果，你听谁的？", "PR wants a statement now; legal says wait for test results. Whom do you follow?", "PR muốn ra tuyên bố ngay, pháp chế nói phải đợi kết quả kiểm nghiệm, bạn nghe ai?"],
            ok: ["分工明确，信息有节奏，这样不会乱。", "Clear roles, steady information flow; that keeps order.", "Phân công rõ, thông tin có nhịp, như vậy không loạn."],
            say: [["拉个临时小组，各管一块，两小时碰一次。", "Form a task force, each owns a piece, meet every two hours.", "Lập tổ tạm thời, mỗi người lo một phần, hai tiếng họp một lần.", "colloquial"], ["对外统一口径，先发事实，结论等检测。", "One external line: facts now, conclusions after testing.", "Thống nhất thông điệp, công bố sự thật trước, kết luận đợi kiểm nghiệm.", "direct"], ["赔偿标准先由法务定，门店不要各说各的。", "Legal sets compensation first; stores mustn't each say their own thing.", "Tiêu chuẩn bồi thường do pháp chế định trước, cửa hàng đừng mỗi nơi nói một kiểu.", "detailed"]],
          },
          {
            npc: ["几个部门互相推，你怎么让大家动起来？", "Departments are passing the buck. How do you get everyone moving?", "Mấy phòng ban đùn đẩy nhau, bạn làm sao cho mọi người chuyển động?"],
            ok: ["分工明确，信息有节奏，这样不会乱。", "Clear roles, steady information flow; that keeps order.", "Phân công rõ, thông tin có nhịp, như vậy không loạn."],
            say: [["指定每个部门的责任人和时间节点，定期同步进展。", "Name an owner and deadline for each department and sync progress regularly.", "Chỉ định người chịu trách nhiệm và mốc thời gian cho mỗi phòng ban, định kỳ đồng bộ tiến độ.", "formal"], ["先把对外说法定下来，大家就知道往哪走。", "Settle the external message and everyone knows which way to go.", "Chốt thông điệp đối ngoại trước, mọi người sẽ biết đi hướng nào.", "polite"], ["我先跟法务把赔偿说清楚，门店心里就有底了。", "I'll clarify compensation with legal so stores feel secure.", "Tôi làm rõ bồi thường với pháp chế trước, cửa hàng sẽ yên tâm.", "warm"]],
          },
        ],
      },
      {
        id: "e12",
        title: ["制定应急方案", "Draw up the contingency plan", "Lập phương án ứng phó khẩn cấp"],
        bg: "rj_case_room",
        npc: ZHANG,
        hot: H("rj_case_room", "board", "laptop", "calc"),
        opts: [
          ["方案分三步：今天公开说明并全额退款；三天内完成设备和流程整改，邀请顾客代表参观；一个月内把冷链监控接入总部系统。", "Three steps: today, a public explanation and full refunds; within three days, fix equipment and procedure and invite customer representatives to see; within a month, connect cold-chain monitoring to HQ.", "Phương án ba bước: hôm nay công khai giải thích và hoàn tiền toàn bộ; trong ba ngày hoàn thành chấn chỉnh thiết bị và quy trình, mời đại diện khách tham quan; trong một tháng kết nối giám sát chuỗi lạnh vào hệ thống tổng bộ.", true, ["A time-boxed plan (今天/三天内/一个月内) turns crisis talk into commitments.", "Kế hoạch theo mốc thời gian biến lời nói khủng hoảng thành cam kết."]],
          ["最重要的是透明：主动公布检测结果，不管好坏。", "Above all, transparency: publish the test results proactively, good or bad.", "Quan trọng nhất là minh bạch: chủ động công bố kết quả kiểm nghiệm, dù tốt hay xấu."],
          ["对受影响的会员，除了退款，再送一张优惠券表示歉意。", "For affected members, besides refunds, give a voucher as an apology.", "Với thành viên bị ảnh hưởng, ngoài hoàn tiền còn tặng một phiếu giảm giá để xin lỗi."],
        ],
        wrong: [
          ["方案就是等风头过去，什么都不说。", "The plan is to wait for it to blow over and say nothing.", "Phương án là đợi qua cơn sóng gió, không nói gì cả."],
          ["说是顾客自己保存不当造成的。", "Say the customer stored it wrongly.", "Nói là do khách tự bảo quản sai."],
        ],
        v: [
          { npc: ["给我一个应急方案，要有时间表。", "Give me a contingency plan with a timeline.", "Đưa tôi một phương án ứng phó, phải có lịch trình."], ok: ["有节奏，有诚意，可以执行。", "Paced, sincere and executable.", "Có nhịp độ, có thành ý, thực hiện được."] },
          {
            npc: ["今天、这周、这个月，你分别做什么？", "Today, this week, this month: what do you do in each?", "Hôm nay, tuần này, tháng này, bạn lần lượt làm gì?"],
            ok: ["有节奏，有诚意，可以执行。", "Paced, sincere and executable.", "Có nhịp độ, có thành ý, thực hiện được."],
            say: [["今天道歉退款，三天整改开放参观，一个月接入总部监控。", "Today apologise and refund; three days to fix and open for visits; a month to link HQ monitoring.", "Hôm nay xin lỗi hoàn tiền, ba ngày chấn chỉnh mở cửa tham quan, một tháng kết nối giám sát tổng bộ.", "detailed"], ["检测结果出来就公布，好坏都说。", "Publish test results as soon as they're out, good or bad.", "Kết quả kiểm nghiệm có là công bố, tốt xấu đều nói.", "direct"], ["退款之外，给会员送张券道个歉。", "Beyond refunds, send members a voucher to say sorry.", "Ngoài hoàn tiền, tặng thành viên một phiếu để xin lỗi.", "colloquial"]],
          },
          {
            npc: ["你的方案怎么让顾客重新信任我们？", "How does your plan win back customer trust?", "Phương án của bạn làm sao để khách tin lại chúng ta?"],
            ok: ["有节奏，有诚意，可以执行。", "Paced, sincere and executable.", "Có nhịp độ, có thành ý, thực hiện được."],
            say: [["通过分阶段的整改承诺，并邀请顾客代表实地监督。", "Through phased commitments and inviting customer representatives to oversee on site.", "Thông qua cam kết chấn chỉnh theo giai đoạn và mời đại diện khách giám sát tại chỗ.", "formal"], ["靠透明，主动公开所有结果。", "Through transparency: publish every result proactively.", "Dựa vào minh bạch, chủ động công khai mọi kết quả.", "polite"], ["靠诚意，补偿要让顾客感觉到我们在乎。", "Through sincerity: compensation that shows we care.", "Dựa vào thành ý, bồi thường phải khiến khách thấy chúng ta quan tâm.", "warm"]],
          },
        ],
      },
      {
        id: "e13",
        title: ["面对管理层质疑", "Face management's doubts", "Đối mặt với sự chất vấn của lãnh đạo"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "table", "folder"),
        mood: "surprised",
        opts: [
          ["全额退款短期看是成本，但如果处理不好，损失的是整个区域的口碑。我算过，退款大约三万，而上周末番禺店客流已经少了百分之十八。", "Full refunds are a short-term cost, but handled badly we lose the whole region's reputation. I've done the maths: refunds are about 30,000, while Panyu's weekend traffic already fell 18%.", "Hoàn tiền toàn bộ trước mắt là chi phí, nhưng xử lý không tốt thì mất danh tiếng của cả khu vực. Tôi đã tính, hoàn tiền khoảng ba vạn, còn cuối tuần trước lượng khách Phiên Ngung đã giảm mười tám phần trăm.", true, ["Answer a cost objection with a cost comparison (三万 vs 客流少了18%).", "Trả lời phản bác chi phí bằng so sánh chi phí."]],
          ["我理解您的担心。如果您有更好的办法，我愿意调整，但安全和透明这两条我建议不要退。", "I understand your concern. If you have a better approach I'll adjust, but I'd advise not backing down on safety and transparency.", "Tôi hiểu lo lắng của anh. Nếu anh có cách tốt hơn tôi sẵn sàng điều chỉnh, nhưng hai điều an toàn và minh bạch tôi đề nghị không lùi."],
          ["这个方案参考了行业里类似事件的处理，处理得好的企业，三个月内客流基本恢复。", "The plan draws on how similar industry incidents were handled; companies that did it well recovered traffic within three months.", "Phương án này tham khảo cách xử lý sự cố tương tự trong ngành, doanh nghiệp xử lý tốt thì trong ba tháng lượng khách cơ bản hồi phục."],
        ],
        wrong: [
          ["您说得对，那就什么都不赔了。", "You're right, then we won't compensate anyone.", "Anh nói đúng, vậy không bồi thường gì nữa."],
          ["您不懂门店，别管了。", "You don't understand stores; stay out of it.", "Anh không hiểu cửa hàng, đừng quản."],
        ],
        v: [
          { npc: ["全额退款？成本太高了吧。你是不是反应过度了？", "Full refunds? Too costly, surely. Aren't you overreacting?", "Hoàn tiền toàn bộ? Chi phí cao quá. Có phải bạn phản ứng thái quá không?"], ok: ["有数据，有底线，也给我留了余地。", "Data, a line you hold, and room for me to weigh in.", "Có số liệu, có giới hạn, cũng chừa đường cho tôi."] },
          {
            npc: ["董事会有人说，这件事你们处理得太高调了。", "Some on the board say you've handled this too publicly.", "Trong hội đồng quản trị có người nói việc này các bạn xử lý quá ồn ào."],
            ok: ["有数据，有底线，也给我留了余地。", "Data, a line you hold, and room for me to weigh in.", "Có số liệu, có giới hạn, cũng chừa đường cho tôi."],
            say: [["退款三万，客流已经掉了百分之十八，哪个更贵很清楚。", "Refunds 30,000; traffic's already down 18%. It's clear which costs more.", "Hoàn tiền ba vạn, khách đã giảm mười tám phần trăm, cái nào đắt hơn rất rõ.", "detailed"], ["可以调整做法，但安全和透明不能退。", "The approach can change, but not safety and transparency.", "Cách làm có thể điều chỉnh, nhưng an toàn và minh bạch không thể lùi.", "direct"], ["同行处理得好的，三个月客流就回来了。", "Peers who handled it well got traffic back in three months.", "Đồng nghiệp trong ngành xử lý tốt thì ba tháng khách đã quay lại.", "colloquial"]],
          },
          {
            npc: ["如果我坚持要压缩成本，你怎么办？", "If I insist on cutting costs, what will you do?", "Nếu tôi kiên quyết cắt giảm chi phí, bạn làm sao?"],
            ok: ["有数据，有底线，也给我留了余地。", "Data, a line you hold, and room for me to weigh in.", "Có số liệu, có giới hạn, cũng chừa đường cho tôi."],
            say: [["我会用成本对比说明：口碑损失远大于退款支出。", "I'd show the cost comparison: reputation loss far exceeds the refunds.", "Tôi sẽ dùng so sánh chi phí chứng minh: tổn thất danh tiếng lớn hơn nhiều chi phí hoàn tiền.", "formal"], ["我尊重您的决定，但会建议保留安全和透明的部分。", "I respect your decision, but I'd recommend keeping the safety and transparency parts.", "Tôi tôn trọng quyết định của anh, nhưng sẽ đề nghị giữ phần an toàn và minh bạch.", "polite"], ["我会把同行的案例给您看，再一起决定。", "I'd show you peer cases and we decide together.", "Tôi sẽ cho anh xem các trường hợp trong ngành, rồi cùng quyết định.", "warm"]],
          },
        ],
      },
      {
        id: "e14",
        title: ["复盘危机处理过程", "Review the crisis response", "Tổng kết quá trình xử lý khủng hoảng"],
        bg: "rj_boardroom",
        npc: LIU,
        hot: H("rj_boardroom", "projector", "folder", "table"),
        opts: [
          ["做得好的是第一时间下架和公开；做得不够的是对外回应晚了四个小时。下次我会提前准备好危机声明模板。", "What went well: immediate removal and openness. What fell short: our public response was four hours late. Next time I'll have a crisis-statement template ready.", "Làm tốt là gỡ hàng ngay và công khai; làm chưa đủ là phản hồi ra ngoài chậm bốn tiếng. Lần sau tôi sẽ chuẩn bị sẵn mẫu tuyên bố khủng hoảng.", true, ["做得好的 / 做得不够的 / 下次: the three-part review structure Chinese teams use (复盘).", "Làm tốt / chưa đủ / lần sau: cấu trúc tổng kết ba phần các đội Trung Quốc dùng."]],
          ["最大的教训是：制度写在纸上没用，要定期演练。", "The biggest lesson: rules on paper are useless without regular drills.", "Bài học lớn nhất: quy chế viết trên giấy vô dụng, phải diễn tập định kỳ."],
          ["我也有判断失误：一开始低估了视频的传播速度。", "I also misjudged: at first I underestimated how fast the video would spread.", "Tôi cũng có sai lầm: lúc đầu đánh giá thấp tốc độ lan truyền của video."],
        ],
        wrong: [
          ["整个过程都很完美，没有需要改进的。", "The whole process was perfect; nothing to improve.", "Toàn bộ quá trình hoàn hảo, không có gì cần cải thiện."],
          ["出问题都是夜班员工的错，我没有责任。", "It was all the night staff's fault; I bear no responsibility.", "Có chuyện là lỗi nhân viên ca đêm, tôi không có trách nhiệm."],
        ],
        v: [
          { npc: ["模拟结束了。请你复盘一下：哪些做得好，哪些可以改进？", "The simulation's over. Please review: what went well, and what could improve?", "Mô phỏng kết thúc. Mời bạn tổng kết: điều gì làm tốt, điều gì có thể cải thiện?"], ok: ["能客观看自己，这是高级管理者很重要的素质。", "Seeing yourself objectively is a key quality in senior managers.", "Nhìn bản thân khách quan là tố chất rất quan trọng của quản lý cấp cao."] },
          {
            npc: ["如果再来一次，你会改变什么？", "If you did it again, what would you change?", "Nếu làm lại lần nữa, bạn sẽ thay đổi gì?"],
            ok: ["能客观看自己，这是高级管理者很重要的素质。", "Seeing yourself objectively is a key quality in senior managers.", "Nhìn bản thân khách quan là tố chất rất quan trọng của quản lý cấp cao."],
            say: [["下架和公开做对了，回应晚了四小时，要提前备好声明模板。", "Removal and openness were right; the response was four hours late, so prepare a statement template.", "Gỡ hàng và công khai làm đúng, phản hồi chậm bốn tiếng, phải chuẩn bị sẵn mẫu tuyên bố.", "detailed"], ["制度要练，光写不练没用。", "Rules need practice; written but never drilled is useless.", "Quy chế phải tập, chỉ viết không tập thì vô dụng.", "colloquial"], ["我会更早判断网上的传播速度。", "I'd judge the online spread sooner.", "Tôi sẽ đánh giá tốc độ lan truyền trên mạng sớm hơn.", "direct"]],
          },
          {
            npc: ["这次危机给你最大的启发是什么？", "What's your biggest takeaway from this crisis?", "Cuộc khủng hoảng này gợi mở lớn nhất cho bạn là gì?"],
            ok: ["能客观看自己，这是高级管理者很重要的素质。", "Seeing yourself objectively is a key quality in senior managers.", "Nhìn bản thân khách quan là tố chất rất quan trọng của quản lý cấp cao."],
            say: [["及时与透明是正确的，但对外沟通需要更早启动。", "Speed and openness were right, but external communication must start sooner.", "Kịp thời và minh bạch là đúng, nhưng truyền thông đối ngoại cần khởi động sớm hơn.", "formal"], ["演练比制度更重要。", "Drills matter more than rulebooks.", "Diễn tập quan trọng hơn quy chế.", "polite"], ["我得承认自己低估了舆论，这让我更谦虚了。", "I have to admit I underestimated public opinion; it made me humbler.", "Tôi phải thừa nhận mình đánh giá thấp dư luận, điều đó khiến tôi khiêm tốn hơn.", "warm"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["高级岗位的录用谈判", "Negotiating a senior offer", "Đàm phán tuyển dụng vị trí cấp cao"],
    summary: ["刘女士 brings the store-manager offer. Negotiate the bonus, location, promotion path and the package as a whole, and agree in writing.", "刘女士 mang đến đề nghị tuyển dụng cửa hàng trưởng. Đàm phán thưởng, địa điểm, lộ trình thăng tiến và toàn bộ gói, rồi chốt bằng văn bản."],
    events: [
      {
        id: "e15",
        title: ["收到初步录用方案", "The initial offer", "Nhận phương án tuyển dụng sơ bộ"],
        bg: "rj_hr_room",
        npc: LIU,
        hot: H("rj_hr_room", "offer", "pay", "contract"),
        opts: [
          ["谢谢刘总，我很重视这个机会。我想先把方案带回去仔细看，明天下班前给您答复，可以吗？", "Thank you, Ms Liu; I value this opportunity. May I take the offer away to study it and reply by end of day tomorrow?", "Cảm ơn chị Lưu, tôi rất trân trọng cơ hội này. Tôi muốn mang phương án về xem kỹ, trước giờ tan làm ngày mai trả lời chị, được không?", true, ["Thank, show interest, then ask for time with a deadline: never accept or reject on the spot.", "Cảm ơn, tỏ ý quan tâm, rồi xin thời gian kèm hạn: đừng nhận hay từ chối ngay tại chỗ."]],
          ["这份方案是初步的，对吗？正式条款会写进书面录用通知吧？", "This is preliminary, right? The formal terms will go into a written offer letter?", "Phương án này là sơ bộ, đúng không? Điều khoản chính thức sẽ ghi vào thư mời bằng văn bản chứ?"],
          ["整体我是认可的，有几个细节想跟您进一步确认。", "Overall I'm positive; there are a few details I'd like to confirm with you.", "Tổng thể tôi đồng ý, có vài chi tiết muốn xác nhận thêm với chị."],
        ],
        wrong: [
          ["我现在就签，什么都不用看。", "I'll sign now; no need to read anything.", "Tôi ký ngay, không cần xem gì."],
          ["这个方案太差了，我拒绝。", "This offer's terrible; I refuse.", "Phương án này quá tệ, tôi từ chối."],
        ],
        v: [
          { npc: ["恭喜你通过了面试。这是店长岗位的初步方案：基本工资一万二，绩效奖金另算。你看一下。", "Congratulations on passing. Here's the preliminary store-manager offer: base 12,000, performance bonus on top. Take a look.", "Chúc mừng bạn qua phỏng vấn. Đây là phương án sơ bộ vị trí cửa hàng trưởng: lương cơ bản mười hai nghìn, thưởng hiệu suất tính riêng. Bạn xem nhé."], ok: ["没问题。正式的录用通知会在条款谈定后发出。", "No problem. The formal offer letter goes out once terms are agreed.", "Không vấn đề. Thư mời chính thức sẽ gửi sau khi chốt điều khoản."] },
          {
            npc: ["这份方案你还满意吗？今天能定下来吗？", "Are you happy with the offer? Can we settle it today?", "Phương án này bạn có hài lòng không? Hôm nay chốt được chứ?"],
            ok: ["没问题。正式的录用通知会在条款谈定后发出。", "No problem. The formal offer letter goes out once terms are agreed.", "Không vấn đề. Thư mời chính thức sẽ gửi sau khi chốt điều khoản."],
            say: [["谢谢您！我想带回去好好看看，明天下班前答复您。", "Thank you! I'd like to read it carefully and reply by tomorrow evening.", "Cảm ơn chị! Tôi muốn mang về xem kỹ, trước giờ tan làm mai trả lời chị.", "warm"], ["这是初步方案吧？最后会有书面通知吗？", "This is preliminary, yes? Will there be a written offer?", "Đây là phương án sơ bộ nhỉ? Cuối cùng có thông báo bằng văn bản chứ?", "direct"], ["大方向没问题，有几个细节想再确认一下。", "The broad strokes are fine; a few details to confirm.", "Hướng lớn không vấn đề, có vài chi tiết muốn xác nhận lại.", "colloquial"]],
          },
          {
            npc: ["其他候选人也在等，你需要多久考虑？", "Other candidates are waiting too. How long do you need?", "Các ứng viên khác cũng đang đợi, bạn cần bao lâu suy nghĩ?"],
            ok: ["没问题。正式的录用通知会在条款谈定后发出。", "No problem. The formal offer letter goes out once terms are agreed.", "Không vấn đề. Thư mời chính thức sẽ gửi sau khi chốt điều khoản."],
            say: [["一天即可，我会在明天下班前给您正式答复。", "One day is enough; I'll give you a formal answer by end of day tomorrow.", "Một ngày là đủ, trước giờ tan làm mai tôi sẽ trả lời chính thức.", "formal"], ["我想先确认，正式条款会以书面形式确定吧？", "I'd like to confirm the final terms will be in writing?", "Tôi muốn xác nhận trước, điều khoản chính thức sẽ được xác định bằng văn bản chứ?", "polite"], ["不用太久，就几个细节想跟您核对。", "Not long; just a few details to check with you.", "Không lâu đâu, chỉ vài chi tiết muốn đối chiếu với chị.", "detailed"]],
          },
        ],
      },
      {
        id: "e16",
        title: ["讨论绩效奖金", "Discuss the performance bonus", "Thảo luận thưởng hiệu suất"],
        bg: "rj_hr_room",
        npc: LIU,
        hot: H("rj_hr_room", "pay", "handbook", "offer"),
        recall: [{ when: "cand:salary=high", npc: ["我看到你当年入职时就希望薪资高于范围。这次店长岗位的奖金结构，我们可以谈，但需要你拿出依据。", "I see that when you first joined, you asked for more than the band. We can discuss this store-manager bonus structure, but you'll need to back it up.", "Tôi thấy hồi mới vào bạn đã mong lương cao hơn khung. Lần này cơ cấu thưởng cửa hàng trưởng có thể bàn, nhưng bạn cần đưa ra căn cứ."] }],
        opts: [
          ["我想了解奖金和哪些指标挂钩，各占多少权重。如果利润指标占比高，我希望达标后的上限能提高一些。", "I'd like to know which metrics the bonus ties to and their weights. If profit carries most weight, I'd hope the cap rises once targets are met.", "Tôi muốn biết thưởng gắn với những chỉ số nào, mỗi chỉ số trọng số bao nhiêu. Nếu chỉ số lợi nhuận chiếm tỷ trọng cao, tôi mong mức trần sau khi đạt chuẩn được nâng lên.", true, ["Ask how the bonus works (挂钩, 权重) before asking for more: you negotiate the structure, not just the number.", "Hỏi cơ chế thưởng trước khi đòi thêm: đàm phán cấu trúc, không chỉ con số."]],
          ["我代理店长期间，门店毛利提升了一点五个点，我希望奖金方案能体现这个结果。", "While I was acting manager, store margin rose 1.5 points; I'd hope the bonus reflects that.", "Trong thời gian làm quyền cửa hàng trưởng, biên lãi cửa hàng tăng 1,5 điểm, tôi mong phương án thưởng thể hiện kết quả này."],
          ["奖金是按季度发还是年底一次性发？", "Is the bonus paid quarterly or as a lump sum at year end?", "Thưởng trả theo quý hay một lần cuối năm?"],
        ],
        wrong: [
          ["奖金我不管怎么算，越多越好。", "I don't care how it's calculated; the more the better.", "Thưởng tính thế nào tôi không quan tâm, càng nhiều càng tốt."],
          ["不给奖金也没关系，我不在乎钱。", "No bonus is fine; I don't care about money.", "Không có thưởng cũng được, tôi không quan tâm tiền."],
        ],
        v: [
          { npc: ["店长的绩效奖金是年薪的百分之十五到三十，你有什么想法？", "A store manager's bonus is 15–30% of annual pay. Any thoughts?", "Thưởng hiệu suất cửa hàng trưởng là mười lăm đến ba mươi phần trăm lương năm, bạn có ý kiến gì?"], ok: ["问到点子上了。利润占四成，上限可以再谈。", "You've hit the key point. Profit is 40%; the cap is open to discussion.", "Hỏi đúng trọng tâm. Lợi nhuận chiếm bốn phần mười, mức trần có thể bàn thêm."] },
          {
            npc: ["奖金方面，你希望怎么调整？", "On the bonus, how would you like it adjusted?", "Về thưởng, bạn mong điều chỉnh thế nào?"],
            ok: ["问到点子上了。利润占四成，上限可以再谈。", "You've hit the key point. Profit is 40%; the cap is open to discussion.", "Hỏi đúng trọng tâm. Lợi nhuận chiếm bốn phần mười, mức trần có thể bàn thêm."],
            say: [["先说说挂钩哪些指标、权重多少，利润占大头的话上限能不能高一点？", "First, which metrics and what weights? If profit dominates, could the cap be higher?", "Trước nói gắn chỉ số nào, trọng số bao nhiêu, nếu lợi nhuận chiếm phần lớn thì trần có cao hơn được không?", "detailed"], ["我代理期间毛利涨了一点五个点，希望奖金能体现。", "Margin rose 1.5 points while I was acting; I'd like that reflected.", "Lúc tôi làm quyền biên lãi tăng 1,5 điểm, mong thưởng thể hiện được.", "direct"], ["奖金是一季度一发，还是年底发？", "Paid every quarter or at year end?", "Thưởng phát mỗi quý hay cuối năm?", "colloquial"]],
          },
          {
            npc: ["你觉得这个奖金结构合理吗？", "Do you think the bonus structure is reasonable?", "Bạn thấy cơ cấu thưởng này hợp lý không?"],
            ok: ["问到点子上了。利润占四成，上限可以再谈。", "You've hit the key point. Profit is 40%; the cap is open to discussion.", "Hỏi đúng trọng tâm. Lợi nhuận chiếm bốn phần mười, mức trần có thể bàn thêm."],
            say: [["我想先了解考核指标及权重，再讨论上限是否合理。", "I'd like to understand the metrics and weights before judging the cap.", "Tôi muốn hiểu chỉ số đánh giá và trọng số trước, rồi mới bàn mức trần có hợp lý không.", "formal"], ["基本合理，希望能把我之前的业绩考虑进去。", "Broadly reasonable; I'd hope my previous results are taken into account.", "Cơ bản hợp lý, mong tính đến thành tích trước đây của tôi.", "polite"], ["想问一下发放的时间安排。", "I'd like to ask about the payment schedule.", "Muốn hỏi thời gian chi trả thế nào.", "warm"]],
          },
        ],
      },
      {
        id: "e17",
        title: ["协商工作地点", "Negotiate the location", "Thương lượng địa điểm làm việc"],
        bg: "rj_hr_room",
        npc: LIU,
        hot: H("rj_hr_room", "contract", "rota", "handbook"),
        opts: [
          ["我愿意去佛山，但希望明确外派期限，比如一年后可以申请调回广州，并且提供住房补贴。", "I'm willing to go to Foshan, but I'd like a defined term, say able to apply to return to Guangzhou after a year, plus a housing allowance.", "Tôi sẵn lòng đi Phật Sơn, nhưng mong xác định rõ thời hạn, ví dụ sau một năm có thể xin về lại Quảng Châu, kèm phụ cấp nhà ở.", true, ["愿意…但希望明确…: say yes to the principle, then pin down term and support.", "Đồng ý về nguyên tắc, rồi chốt rõ thời hạn và hỗ trợ."]],
          ["如果可以选择，我更希望留在广州，因为这里的顾客和团队我比较熟悉。", "If I can choose, I'd rather stay in Guangzhou, since I know the customers and team here.", "Nếu được chọn, tôi muốn ở lại Quảng Châu hơn, vì khách hàng và đội ngũ ở đây tôi khá quen."],
          ["请问外派期间，考核标准会考虑新店的爬坡期吗？", "During the posting, will the assessment allow for the new store's ramp-up period?", "Xin hỏi trong thời gian biệt phái, tiêu chuẩn đánh giá có tính đến giai đoạn khởi động của cửa hàng mới không?"],
        ],
        wrong: [
          ["去哪里都行，不用写进合同。", "Anywhere's fine; no need to put it in the contract.", "Đi đâu cũng được, không cần ghi vào hợp đồng."],
          ["只要不让我出广州，我什么都答应。", "As long as I don't leave Guangzhou, I'll agree to anything.", "Chỉ cần không bắt tôi rời Quảng Châu, gì tôi cũng đồng ý."],
        ],
        v: [
          { npc: ["公司计划在佛山开新店，可能需要你外派过去。你能接受吗？", "The company plans a new store in Foshan and may post you there. Can you accept that?", "Công ty dự định mở cửa hàng mới ở Phật Sơn, có thể cần bạn biệt phái sang. Bạn chấp nhận được không?"], ok: ["这些都可以写进补充协议。", "All of that can go into a supplementary agreement.", "Những điều này đều có thể ghi vào thỏa thuận bổ sung."] },
          {
            npc: ["店长前两年可能需要轮岗到不同城市，你怎么看？", "Store managers may rotate to other cities in the first two years. Your view?", "Cửa hàng trưởng hai năm đầu có thể luân chuyển đến các thành phố khác, bạn thấy sao?"],
            ok: ["这些都可以写进补充协议。", "All of that can go into a supplementary agreement.", "Những điều này đều có thể ghi vào thỏa thuận bổ sung."],
            say: [["可以去，但期限要说清楚，还要有住房补贴。", "I can go, but the term must be clear, with a housing allowance.", "Đi được, nhưng phải nói rõ thời hạn, còn phải có phụ cấp nhà ở.", "detailed"], ["能选的话，我想留在广州。", "If I can choose, I'd like to stay in Guangzhou.", "Được chọn thì tôi muốn ở lại Quảng Châu.", "direct"], ["新店考核会不会考虑刚开业的情况？", "Will a new store's assessment account for it having just opened?", "Đánh giá cửa hàng mới có tính đến việc mới khai trương không?", "colloquial"]],
          },
          {
            npc: ["关于工作地点，你有什么条件？", "What are your conditions on location?", "Về địa điểm làm việc, bạn có điều kiện gì?"],
            ok: ["这些都可以写进补充协议。", "All of that can go into a supplementary agreement.", "Những điều này đều có thể ghi vào thỏa thuận bổ sung."],
            say: [["接受外派，但需明确期限与调回机制，并提供住房支持。", "I accept a posting with a defined term, a return mechanism and housing support.", "Chấp nhận biệt phái, nhưng cần rõ thời hạn và cơ chế điều về, kèm hỗ trợ nhà ở.", "formal"], ["我更希望在广州，熟悉的团队更容易出成绩。", "I'd prefer Guangzhou; a familiar team delivers faster.", "Tôi mong ở Quảng Châu hơn, đội quen dễ ra thành tích hơn.", "polite"], ["希望考核能给新店留出爬坡的时间。", "I'd hope the assessment allows a new store time to ramp up.", "Mong đánh giá dành thời gian khởi động cho cửa hàng mới.", "warm"]],
          },
        ],
      },
      {
        id: "e18",
        title: ["讨论晋升机制", "Discuss the promotion path", "Thảo luận cơ chế thăng tiến"],
        bg: "rj_hr_room",
        npc: LIU,
        hot: H("rj_hr_room", "handbook", "checklist", "offer"),
        opts: [
          ["我想了解从店长到区域经理的晋升标准：是看任职年限，还是看业绩和带团队的结果？", "I'd like to understand the criteria from store manager to area manager: is it tenure, or results and team development?", "Tôi muốn tìm hiểu tiêu chuẩn thăng tiến từ cửa hàng trưởng lên quản lý khu vực: xem thâm niên hay xem thành tích và kết quả dẫn dắt đội?", true, ["是…还是…? asks HR to commit to the real criteria, which you can plan against.", "Câu hỏi lựa chọn buộc nhân sự nói rõ tiêu chuẩn thật để bạn lên kế hoạch."]],
          ["公司有没有管理培训项目，比如轮岗到总部或者参加领导力课程？", "Is there a management development programme, like a rotation at HQ or leadership courses?", "Công ty có chương trình đào tạo quản lý không, như luân chuyển về tổng bộ hoặc tham gia khóa học lãnh đạo?"],
          ["能不能在合同里约定一年后做一次正式的晋升评估？", "Could the contract specify a formal promotion review after one year?", "Có thể ghi trong hợp đồng một lần đánh giá thăng tiến chính thức sau một năm không?"],
        ],
        wrong: [
          ["我要求一年后直接当总经理。", "I demand to be general manager in a year.", "Tôi yêu cầu một năm sau làm thẳng tổng giám đốc."],
          ["晋升无所谓，我只想混日子。", "Promotion doesn't matter; I just want to coast.", "Thăng tiến không quan trọng, tôi chỉ muốn sống qua ngày."],
        ],
        v: [
          { npc: ["关于未来的发展，你还有什么想了解的？", "Anything else you'd like to know about future growth?", "Về phát triển tương lai, bạn còn muốn tìm hiểu gì?"], ok: ["业绩为主，年限为辅。一年后可以安排正式评估。", "Mainly results, tenure secondary. A formal review after one year can be arranged.", "Thành tích là chính, thâm niên là phụ. Sau một năm có thể sắp xếp đánh giá chính thức."] },
          {
            npc: ["你对晋升有什么期待？", "What do you expect on promotion?", "Bạn kỳ vọng gì về thăng tiến?"],
            ok: ["业绩为主，年限为辅。一年后可以安排正式评估。", "Mainly results, tenure secondary. A formal review after one year can be arranged.", "Thành tích là chính, thâm niên là phụ. Sau một năm có thể sắp xếp đánh giá chính thức."],
            say: [["想知道升区域经理看年限，还是看业绩和带人？", "Does area manager depend on tenure, or results and developing people?", "Muốn biết lên quản lý khu vực là xem thâm niên hay xem thành tích và dẫn dắt người?", "colloquial"], ["有没有去总部轮岗或者上领导力课的机会？", "Any chance of an HQ rotation or leadership courses?", "Có cơ hội luân chuyển về tổng bộ hay học khóa lãnh đạo không?", "detailed"], ["一年后能做一次正式评估吗？", "Could there be a formal review after one year?", "Sau một năm có thể đánh giá chính thức một lần không?", "direct"]],
          },
          {
            npc: ["五年后你希望自己在什么位置？公司能怎么支持你？", "Where do you want to be in five years, and how can the company support you?", "Năm năm sau bạn mong ở vị trí nào? Công ty hỗ trợ bạn ra sao?"],
            ok: ["业绩为主，年限为辅。一年后可以安排正式评估。", "Mainly results, tenure secondary. A formal review after one year can be arranged.", "Thành tích là chính, thâm niên là phụ. Sau một năm có thể sắp xếp đánh giá chính thức."],
            say: [["希望进入区域管理，因此想了解晋升的具体评价标准。", "I hope to move into area management, so I'd like the specific promotion criteria.", "Tôi mong vào quản lý khu vực, nên muốn biết tiêu chuẩn đánh giá thăng tiến cụ thể.", "formal"], ["如果有管理培训项目，我很愿意参加。", "If there's a management programme, I'd love to join.", "Nếu có chương trình đào tạo quản lý, tôi rất sẵn lòng tham gia.", "warm"], ["希望合同里约定一年后的晋升评估。", "I'd like a one-year promotion review written into the contract.", "Mong hợp đồng ghi rõ đánh giá thăng tiến sau một năm.", "polite"]],
          },
        ],
      },
      {
        id: "e19",
        title: ["提出综合条件", "Put forward your package", "Đưa ra điều kiện tổng hợp"],
        bg: "rj_hr_room",
        npc: LIU,
        hot: H("rj_hr_room", "offer", "pay", "rota"),
        recall: [{ when: "cand:pref=balance", npc: ["我记得你一直很重视工作和生活的平衡。店长的工作时间会更长，这一点也请一起提出来，我们一并考虑。", "I remember you've always valued work-life balance. A store manager works longer hours, so please raise that too and we'll consider it together.", "Tôi nhớ bạn luôn coi trọng cân bằng công việc – cuộc sống. Giờ làm cửa hàng trưởng sẽ dài hơn, điều này cũng xin nêu ra, chúng tôi cân nhắc chung."] }],
        opts: [
          ["综合来看，基本工资我可以接受一万二；希望奖金上限提到百分之三十五，外派一年并有住房补贴，一年后做晋升评估。", "Taken together: I can accept the 12,000 base; I'd ask for the bonus cap at 35%, a one-year posting with a housing allowance, and a promotion review after a year.", "Tổng hợp lại: lương cơ bản mười hai nghìn tôi chấp nhận được; mong trần thưởng nâng lên ba mươi lăm phần trăm, biệt phái một năm kèm phụ cấp nhà ở, sau một năm đánh giá thăng tiến.", true, ["Package bargaining: concede one item (基本工资可以接受) to gain on others.", "Đàm phán theo gói: nhượng một mục để được ở các mục khác."]],
          ["如果奖金上限不能调整，我希望在培训和晋升上得到更明确的承诺。", "If the bonus cap can't move, I'd like firmer commitments on training and promotion.", "Nếu trần thưởng không thể điều chỉnh, tôi mong có cam kết rõ hơn về đào tạo và thăng tiến."],
          ["我最看重的是每月有固定的两个完整周末休息，其他条件都可以灵活。", "What I value most is two full weekends off each month; everything else is flexible.", "Điều tôi coi trọng nhất là mỗi tháng có hai cuối tuần nghỉ trọn vẹn cố định, điều kiện khác đều linh hoạt."],
        ],
        wrong: [
          ["我的条件就是全部翻倍，没有商量。", "My condition: double everything, non-negotiable.", "Điều kiện của tôi là gấp đôi tất cả, không thương lượng."],
          ["我没有任何条件，你们说什么都行。", "I have no conditions; whatever you say.", "Tôi không có điều kiện gì, các chị nói gì cũng được."],
        ],
        v: [
          { npc: ["好，把你的条件放在一起说一下吧。", "Right, put your conditions together for me.", "Được, nói gộp các điều kiện của bạn lại nhé."], ok: ["条理清楚，有取舍。我向领导汇报，周五前答复你。", "Clear and with trade-offs. I'll report to management and reply by Friday.", "Mạch lạc, có đánh đổi. Tôi báo cáo lãnh đạo, trước thứ Sáu trả lời bạn."] },
          {
            npc: ["如果只能满足你一部分要求，你最看重哪一项？", "If we can meet only some of your requests, which matters most?", "Nếu chỉ đáp ứng được một phần yêu cầu, bạn coi trọng mục nào nhất?"],
            ok: ["条理清楚，有取舍。我向领导汇报，周五前答复你。", "Clear and with trade-offs. I'll report to management and reply by Friday.", "Mạch lạc, có đánh đổi. Tôi báo cáo lãnh đạo, trước thứ Sáu trả lời bạn."],
            say: [["底薪我接受，奖金上限、外派期限和晋升评估是我最关心的。", "I accept the base; the bonus cap, posting term and promotion review matter most.", "Lương cơ bản tôi chấp nhận, trần thưởng, thời hạn biệt phái và đánh giá thăng tiến là điều tôi quan tâm nhất.", "detailed"], ["奖金动不了的话，培训晋升要说得更清楚。", "If the bonus can't move, make training and promotion clearer.", "Thưởng không đổi được thì đào tạo, thăng tiến phải nói rõ hơn.", "colloquial"], ["每个月两个完整的周末，这个最重要。", "Two full weekends a month: that's the most important.", "Mỗi tháng hai cuối tuần trọn vẹn, điều này quan trọng nhất.", "direct"]],
          },
          {
            npc: ["请你提出一个完整的方案，我好向领导汇报。", "Please give me a complete proposal I can take to management.", "Mời bạn đưa ra một phương án hoàn chỉnh để tôi báo cáo lãnh đạo."],
            ok: ["条理清楚，有取舍。我向领导汇报，周五前答复你。", "Clear and with trade-offs. I'll report to management and reply by Friday.", "Mạch lạc, có đánh đổi. Tôi báo cáo lãnh đạo, trước thứ Sáu trả lời bạn."],
            say: [["接受现有底薪，奖金上限百分之三十五，外派一年含住房补贴，一年后晋升评估。", "Current base accepted; bonus cap 35%; one-year posting with housing allowance; promotion review after a year.", "Chấp nhận lương cơ bản hiện tại, trần thưởng 35%, biệt phái một năm kèm phụ cấp nhà ở, sau một năm đánh giá thăng tiến.", "formal"], ["奖金不变也可以，但希望明确培训和晋升的安排。", "The bonus can stay, but I'd like clear training and promotion arrangements.", "Thưởng giữ nguyên cũng được, nhưng mong làm rõ sắp xếp đào tạo và thăng tiến.", "polite"], ["别的都好说，周末休息希望能保证。", "Everything else is open; I'd just like weekends off guaranteed.", "Cái khác dễ nói, mong đảm bảo nghỉ cuối tuần.", "warm"]],
          },
        ],
      },
      {
        id: "e20",
        title: ["达成或调整协议", "Reach agreement", "Đạt được hoặc điều chỉnh thỏa thuận"],
        bg: "rj_hr_room",
        npc: LIU,
        hot: H("rj_hr_room", "contract", "pen", "offer"),
        opts: [
          ["谢谢您帮我争取。百分之三十可以接受，前提是住房补贴和一年后的晋升评估写进书面协议。", "Thank you for pushing for me. 30% is acceptable, provided the housing allowance and the one-year promotion review are in the written agreement.", "Cảm ơn chị đã tranh thủ giúp tôi. Ba mươi phần trăm tôi chấp nhận, với điều kiện phụ cấp nhà ở và đánh giá thăng tiến sau một năm được ghi vào thỏa thuận văn bản.", true, ["Accept with a 前提是 (on condition that) clause: the deal is only real once it's written down.", "Chấp nhận kèm điều kiện 前提是: thỏa thuận chỉ thật khi có văn bản."]],
          ["我接受这个调整后的方案，请您把正式录用通知发给我，我确认后签字。", "I accept the revised offer. Please send me the formal offer letter; I'll sign once I've checked it.", "Tôi chấp nhận phương án đã điều chỉnh, mời chị gửi thư mời chính thức, tôi xác nhận xong sẽ ký."],
          ["奖金我可以让一步，但希望外派期限能缩短到十个月。", "I can give a little on the bonus, but I'd like the posting shortened to ten months.", "Thưởng tôi có thể nhượng một bước, nhưng mong thời hạn biệt phái rút xuống mười tháng."],
        ],
        wrong: [
          ["口头说好了就行，不用书面。", "A verbal yes is enough; no need for anything written.", "Nói miệng xong là được, không cần văn bản."],
          ["不是百分之三十五我就不干了，马上走人。", "If it's not 35%, I'm out, walking right now.", "Không phải ba mươi lăm phần trăm thì tôi không làm, đi ngay."],
        ],
        v: [
          { npc: ["领导回复了：奖金上限百分之三十，住房补贴同意，晋升评估一年后做。你看可以吗？", "Management replied: bonus cap 30%, housing allowance approved, promotion review after a year. Is that OK?", "Lãnh đạo trả lời: trần thưởng ba mươi phần trăm, đồng ý phụ cấp nhà ở, đánh giá thăng tiến sau một năm. Bạn thấy được không?"], ok: ["好，我们把条款写进正式录用通知，你确认后签字才生效。", "Good. We'll put the terms in the formal offer letter; it takes effect only once you've checked and signed.", "Được, chúng tôi ghi điều khoản vào thư mời chính thức, bạn xác nhận và ký mới có hiệu lực."] },
          {
            npc: ["这是我们能给的最好方案了，你的决定是？", "This is the best we can offer. Your decision?", "Đây là phương án tốt nhất chúng tôi có thể đưa ra, quyết định của bạn là?"],
            ok: ["好，我们把条款写进正式录用通知，你确认后签字才生效。", "Good. We'll put the terms in the formal offer letter; it takes effect only once you've checked and signed.", "Được, chúng tôi ghi điều khoản vào thư mời chính thức, bạn xác nhận và ký mới có hiệu lực."],
            say: [["三十可以，但补贴和晋升评估要写到书面上。", "Thirty's fine, but put the allowance and review in writing.", "Ba mươi được, nhưng phụ cấp và đánh giá thăng tiến phải ghi ra văn bản.", "direct"], ["我接受，麻烦把正式通知发我，看完就签。", "I accept; please send the formal letter and I'll sign after reading.", "Tôi đồng ý, phiền chị gửi thông báo chính thức, xem xong là ký.", "colloquial"], ["奖金我让一点，外派能不能十个月？", "I'll give on the bonus; could the posting be ten months?", "Thưởng tôi nhượng chút, biệt phái mười tháng được không?", "detailed"]],
          },
          {
            npc: ["你还有什么需要调整的吗？没有的话我们就定下来。", "Anything else to adjust? If not, we'll finalise.", "Bạn còn gì cần điều chỉnh không? Không thì chúng ta chốt."],
            ok: ["好，我们把条款写进正式录用通知，你确认后签字才生效。", "Good. We'll put the terms in the formal offer letter; it takes effect only once you've checked and signed.", "Được, chúng tôi ghi điều khoản vào thư mời chính thức, bạn xác nhận và ký mới có hiệu lực."],
            say: [["我同意，但所有约定须以书面协议为准。", "I agree, on the basis that everything agreed is in the written agreement.", "Tôi đồng ý, nhưng mọi thỏa thuận phải căn cứ vào văn bản.", "formal"], ["没有了，谢谢您，等正式通知到了我确认签字。", "Nothing more, thank you; I'll sign once the formal letter arrives and I've checked it.", "Không còn gì, cảm ơn chị, đợi thông báo chính thức đến tôi xác nhận rồi ký.", "warm"], ["只剩外派期限，希望能缩短一点。", "Only the posting term; I'd hope to shorten it a little.", "Chỉ còn thời hạn biệt phái, mong rút ngắn chút.", "polite"]],
          },
        ],
      },
    ],
  },
];
