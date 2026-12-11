import type { ArcSrc } from "@/data/story/author";
import { CHEN, FRIEND, H, LIU, ZHANG } from "../world";

/**
 * HSK 9 · 成为真正的中国零售行业管理人才. One more year on: the candidate now runs a store and is
 * interviewed for 区域运营副经理. The final panel, an eight-step regional strategy challenge, then the
 * formal offer, the contract check, a last disagreement, a career choice and onboarding.
 */
export const RJ_HSK9: ArcSrc[] = [
  {
    id: "arc1",
    title: ["最终管理层面试", "The final leadership interview", "Phỏng vấn cấp lãnh đạo cuối cùng"],
    summary: ["A year later, now a store manager, you sit the final boardroom interview for deputy regional operations manager: career logic, success, strategy, pressure, team-building, and a deliberately vague question.", "Một năm sau, đã là cửa hàng trưởng, bạn vào vòng phỏng vấn cuối cho vị trí phó quản lý vận hành khu vực: logic nghề nghiệp, thành công, chiến lược, áp lực, xây đội và một câu hỏi cố tình mơ hồ."],
    events: [
      {
        id: "e1",
        title: ["介绍自己的职业发展逻辑", "Your career logic", "Logic phát triển nghề nghiệp của bạn"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "skyline", "dashboard", "table"),
        remember: { cand: { experience: "manager3y" } },
        recall: [{ when: "cand:goal=regional", npc: ["四年前你第一次面试就说想做区域管理。今天你坐在这里，讲讲这条路你是怎么一步步走过来的。", "Four years ago, at your very first interview, you said you wanted regional management. Today you're here: tell me how you walked that road step by step.", "Bốn năm trước, ngay buổi phỏng vấn đầu, bạn nói muốn làm quản lý khu vực. Hôm nay bạn ngồi đây, kể xem con đường đó bạn đi từng bước thế nào."] }],
        opts: [
          ["我的路径是先懂一线，再管一家店，然后管多家店。每一步我都刻意补一块能力：培训生时学运营，副店长时学带人，店长时学盈亏。", "My path: understand the front line, run one store, then several. At each step I deliberately added a capability: operations as a trainee, people as assistant manager, P&L as store manager.", "Lộ trình của tôi là hiểu tuyến đầu, rồi quản một cửa hàng, sau đó nhiều cửa hàng. Mỗi bước tôi cố ý bổ sung một năng lực: thực tập sinh học vận hành, cửa hàng phó học dẫn người, cửa hàng trưởng học lãi lỗ.", true, ["A career told as deliberate capability-building (刻意补一块能力), not as luck.", "Sự nghiệp kể như quá trình cố ý xây năng lực, không phải nhờ may mắn."]],
          ["说实话，这条路并不是一开始就规划好的，但每次选择我都问自己：这一步能不能让我离顾客和决策都更近。", "Honestly, it wasn't all planned from the start, but at each choice I asked: does this step bring me closer to both customers and decisions?", "Nói thật, con đường này không phải lên kế hoạch sẵn từ đầu, nhưng mỗi lần chọn tôi đều tự hỏi: bước này có đưa tôi gần hơn cả khách hàng lẫn quyết định không."],
          ["从执行者到管理者，我最大的转变是：从“把事做对”变成“让别人把事做对”。", "From doer to manager, my biggest shift was from 'doing things right' to 'getting others to do things right'.", "Từ người thực thi thành người quản lý, chuyển biến lớn nhất của tôi là từ “làm đúng việc” thành “khiến người khác làm đúng việc”."],
        ],
        wrong: [
          ["我的职业发展都是领导安排的，我没想过。", "My career was all arranged by my bosses; I never thought about it.", "Phát triển nghề nghiệp của tôi đều do lãnh đạo sắp xếp, tôi chưa từng nghĩ."],
          ["我换岗位只是因为钱多。", "I only changed roles for the money.", "Tôi đổi vị trí chỉ vì nhiều tiền hơn."],
        ],
        v: [
          { npc: ["从培训生到店长，四年时间。你的职业发展背后有什么逻辑？", "Trainee to store manager in four years. What logic lies behind your career?", "Từ thực tập sinh lên cửa hàng trưởng, bốn năm. Đằng sau sự phát triển nghề nghiệp của bạn là logic gì?"], ok: ["有主线，有自觉，我听到了。", "A clear thread and self-awareness; I hear it.", "Có mạch chính, có sự tự giác, tôi nghe rõ."] },
          {
            npc: ["回头看这几年，每一步你是怎么选的？", "Looking back on these years, how did you choose each step?", "Nhìn lại mấy năm qua, mỗi bước bạn chọn thế nào?"],
            ok: ["有主线，有自觉，我听到了。", "A clear thread and self-awareness; I hear it.", "Có mạch chính, có sự tự giác, tôi nghe rõ."],
            say: [["一线、单店、多店，每个阶段补一块：运营、带人、盈亏。", "Front line, one store, many: each stage added a piece: operations, people, P&L.", "Tuyến đầu, một cửa hàng, nhiều cửa hàng, mỗi giai đoạn bổ sung một mảng: vận hành, dẫn người, lãi lỗ.", "detailed"], ["没全规划好，但我总选离顾客和决策更近的那条路。", "Not all planned, but I always chose the path closer to customers and decisions.", "Không phải đã lên kế hoạch hết, nhưng tôi luôn chọn con đường gần khách và gần quyết định hơn.", "colloquial"], ["从自己做对，到让别人做对。", "From doing it right myself to getting others to do it right.", "Từ tự mình làm đúng đến khiến người khác làm đúng.", "direct"]],
          },
          {
            npc: ["用一句话概括你的职业路径。", "Sum up your career path in one sentence.", "Tóm tắt con đường nghề nghiệp của bạn trong một câu."],
            ok: ["有主线，有自觉，我听到了。", "A clear thread and self-awareness; I hear it.", "Có mạch chính, có sự tự giác, tôi nghe rõ."],
            say: [["由一线到单店再到区域，每个阶段都有意识地构建一项核心能力。", "From front line to store to region, consciously building one core capability at each stage.", "Từ tuyến đầu đến cửa hàng rồi khu vực, mỗi giai đoạn đều có ý thức xây một năng lực cốt lõi.", "formal"], ["一直往离顾客和决策都近的地方走。", "Always moving toward where customers and decisions are both close.", "Luôn đi về nơi gần cả khách hàng lẫn quyết định.", "warm"], ["从执行者成长为管理者。", "Growing from doer into manager.", "Trưởng thành từ người thực thi thành người quản lý.", "polite"]],
          },
        ],
      },
      {
        id: "e2",
        title: ["如何定义成功", "Defining success", "Định nghĩa thành công"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "map", "table"),
        opts: [
          ["对区域管理者来说，成功不是某一家店的爆发，而是八家店都能持续健康地增长，并且我离开以后这套体系还能运转。", "For a regional manager, success isn't one store's spike but eight stores growing sustainably, with a system that still runs after I leave.", "Với người quản lý khu vực, thành công không phải một cửa hàng bùng nổ, mà là tám cửa hàng tăng trưởng bền vững, và hệ thống vẫn vận hành sau khi tôi rời đi.", true, ["不是…而是… plus a test (我离开以后还能运转) makes success measurable and mature.", "不是…而是… kèm phép thử khiến thành công đo được và chín chắn."]],
          ["我用三个维度定义成功：数字、团队和顾客口碑，缺一个都不算。", "I define success in three dimensions: numbers, team and customer reputation; missing any one doesn't count.", "Tôi định nghĩa thành công theo ba chiều: con số, đội ngũ và tiếng tốt với khách, thiếu một là không tính."],
          ["我心里的成功是：我带过的人里，有人成为了比我更好的店长。", "To me, success is when someone I've developed becomes a better store manager than me.", "Thành công trong lòng tôi là: trong những người tôi dẫn dắt, có người trở thành cửa hàng trưởng giỏi hơn tôi."],
        ],
        wrong: [
          ["成功就是我自己升职加薪。", "Success is my own promotion and pay rise.", "Thành công là bản thân tôi thăng chức tăng lương."],
          ["只要这个季度数字好看就是成功。", "If this quarter's numbers look good, that's success.", "Chỉ cần quý này số đẹp là thành công."],
        ],
        v: [
          { npc: ["你怎么定义一个区域管理者的成功？", "How do you define success for a regional manager?", "Bạn định nghĩa thành công của người quản lý khu vực thế nào?"], ok: ["格局不一样了。", "That's a different scale of thinking.", "Tầm nhìn đã khác rồi."] },
          {
            npc: ["三年后，我们怎么判断你干得好不好？", "In three years, how do we judge whether you've done well?", "Ba năm sau, chúng tôi đánh giá bạn làm tốt hay không thế nào?"],
            ok: ["格局不一样了。", "That's a different scale of thinking.", "Tầm nhìn đã khác rồi."],
            say: [["看八家店是不是都在健康增长，我走了体系还转不转。", "See if all eight stores grow healthily, and if the system runs without me.", "Xem tám cửa hàng có đều tăng trưởng lành mạnh không, tôi đi rồi hệ thống còn chạy không.", "detailed"], ["数字、团队、口碑，三样一起看。", "Numbers, team, reputation, all three together.", "Con số, đội ngũ, tiếng tốt, xem cả ba.", "direct"], ["看我带的人里有没有超过我的。", "See if anyone I've developed has surpassed me.", "Xem trong người tôi dẫn dắt có ai vượt tôi không.", "colloquial"]],
          },
          {
            npc: ["很多人把成功等同于业绩，你同意吗？", "Many equate success with results. Do you agree?", "Nhiều người đánh đồng thành công với thành tích, bạn đồng ý không?"],
            ok: ["格局不一样了。", "That's a different scale of thinking.", "Tầm nhìn đã khác rồi."],
            say: [["业绩是必要条件，但持续性和体系的可复制性才是充分条件。", "Results are necessary, but sustainability and a repeatable system are what make it sufficient.", "Thành tích là điều kiện cần, nhưng tính bền vững và khả năng nhân rộng của hệ thống mới là điều kiện đủ.", "formal"], ["只同意一部分，团队和口碑同样重要。", "Only partly; team and reputation matter just as much.", "Chỉ đồng ý một phần, đội ngũ và tiếng tốt quan trọng như nhau.", "polite"], ["对我来说，培养出人才比任何数字都有成就感。", "For me, developing talent beats any number.", "Với tôi, đào tạo ra nhân tài có cảm giác thành tựu hơn bất kỳ con số nào.", "warm"]],
          },
        ],
      },
      {
        id: "e3",
        title: ["面对战略方向的分歧", "Disagreeing on strategy", "Đối mặt với bất đồng về chiến lược"],
        bg: "rj_boardroom",
        npc: LIU,
        hot: H("rj_boardroom", "map", "folder", "projector"),
        opts: [
          ["我会把分歧从“谁对谁错”变成“在什么条件下哪个方案更好”，然后设计一个小规模测试，让数据来裁判。", "I'd turn the disagreement from 'who's right' into 'under what conditions is each plan better', then design a small test and let the data judge.", "Tôi sẽ biến bất đồng từ “ai đúng ai sai” thành “trong điều kiện nào phương án nào tốt hơn”, rồi thiết kế một thử nghiệm quy mô nhỏ để số liệu phân xử.", true, ["Reframing the question (把…变成…) defuses ego and opens a path to evidence.", "Đổi khung câu hỏi giúp hạ cái tôi và mở đường cho bằng chứng."]],
          ["我会先充分表达我的观点和依据；一旦公司定了方向，我会坚决执行，并在执行中及时反馈风险。", "I'd state my view and evidence fully; once the company sets the direction, I'd execute firmly and flag risks promptly along the way.", "Tôi sẽ trình bày đầy đủ quan điểm và căn cứ; một khi công ty đã định hướng, tôi kiên quyết thực hiện và kịp thời phản hồi rủi ro trong quá trình."],
          ["战略分歧往往来自对未来的假设不同，我会先把双方的假设写出来对比。", "Strategic disagreements usually come from different assumptions about the future; I'd write both sides' assumptions down and compare them.", "Bất đồng chiến lược thường đến từ giả định khác nhau về tương lai, tôi sẽ viết giả định của hai bên ra để so sánh."],
        ],
        wrong: [
          ["我会坚持自己的方向，不管公司怎么决定。", "I'd stick to my own direction whatever the company decides.", "Tôi sẽ giữ hướng của mình, bất kể công ty quyết thế nào."],
          ["有分歧我就不说话，免得得罪人。", "If we disagree I'll stay quiet so as not to offend anyone.", "Có bất đồng thì tôi im lặng, khỏi mất lòng ai."],
        ],
        v: [
          { npc: ["总部想把资源集中到线上，你认为门店才是根本。这种战略分歧你怎么处理？", "HQ wants to pour resources into online; you believe stores are the foundation. How do you handle that strategic disagreement?", "Tổng bộ muốn dồn nguồn lực cho online, bạn cho rằng cửa hàng mới là gốc. Bất đồng chiến lược này bạn xử lý thế nào?"], ok: ["成熟。分歧本身不可怕，可怕的是没有办法处理分歧。", "Mature. Disagreement isn't the danger; having no way to resolve it is.", "Chín chắn. Bất đồng tự nó không đáng sợ, đáng sợ là không có cách xử lý bất đồng."] },
          {
            npc: ["如果你的上级和你对区域方向的看法完全相反呢？", "What if your boss sees the region's direction exactly opposite to you?", "Nếu cấp trên và bạn có cái nhìn hoàn toàn trái ngược về hướng đi của khu vực thì sao?"],
            ok: ["成熟。分歧本身不可怕，可怕的是没有办法处理分歧。", "Mature. Disagreement isn't the danger; having no way to resolve it is.", "Chín chắn. Bất đồng tự nó không đáng sợ, đáng sợ là không có cách xử lý bất đồng."],
            say: [["别争谁对，先问在什么条件下哪个更好，再小范围试一试。", "Don't argue who's right; ask when each is better, then test small.", "Đừng tranh ai đúng, hỏi trước điều kiện nào cái nào tốt hơn, rồi thử phạm vi nhỏ.", "detailed"], ["我把话说透，定了我就执行，有风险随时报。", "I'll say my piece fully; once decided, I execute and flag risks as they come.", "Tôi nói cho rõ, chốt rồi thì làm, có rủi ro báo ngay.", "colloquial"], ["先把两边的假设摆出来比一比。", "Lay out both sides' assumptions and compare.", "Bày giả định của hai bên ra so sánh trước.", "direct"]],
          },
          {
            npc: ["你在什么情况下会坚持己见，什么情况下会让步？", "When would you hold your ground, and when would you give way?", "Trong trường hợp nào bạn giữ ý kiến, trường hợp nào bạn nhượng bộ?"],
            ok: ["成熟。分歧本身不可怕，可怕的是没有办法处理分歧。", "Mature. Disagreement isn't the danger; having no way to resolve it is.", "Chín chắn. Bất đồng tự nó không đáng sợ, đáng sợ là không có cách xử lý bất đồng."],
            say: [["当数据支持我时坚持，当测试结果否定我时让步。", "I hold when data supports me and yield when a test proves me wrong.", "Khi số liệu ủng hộ tôi thì giữ, khi kết quả thử nghiệm phủ định tôi thì nhượng.", "formal"], ["决策之前坚持表达，决策之后坚决执行。", "Before the decision I speak up; after it, I execute.", "Trước khi quyết thì kiên trì nói, sau khi quyết thì kiên quyết làm.", "polite"], ["假设站得住我就坚持，站不住我就改。", "If my assumptions hold, I hold; if not, I change.", "Giả định đứng vững thì tôi giữ, không vững thì tôi sửa.", "warm"]],
          },
        ],
      },
      {
        id: "e4",
        title: ["如何处理短期业绩压力", "Short-term pressure", "Xử lý áp lực thành tích ngắn hạn"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "table", "folder"),
        opts: [
          ["我会把季度目标拆成两部分：一部分用确定性高的动作保底，比如会员日和关联陈列；另一部分继续投入长期项目，但把节点说清楚，让总部看得到进展。", "I'd split the quarterly target: secure a baseline with high-certainty moves like member days and cross-merchandising, and keep investing in long-term projects with clear milestones so HQ can see progress.", "Tôi sẽ chia mục tiêu quý thành hai phần: một phần dùng hành động chắc chắn cao để giữ mức sàn, như ngày thành viên và trưng bày liên kết; phần kia tiếp tục đầu tư dự án dài hạn, nhưng nói rõ các mốc để tổng bộ thấy tiến độ.", true, ["保底 + 长期 with visible 节点: you protect today without selling tomorrow.", "Giữ sàn + dài hạn với mốc rõ: bảo vệ hôm nay mà không bán rẻ ngày mai."]],
          ["我不会用透支未来的方式完成季度数字，比如压货或者过度打折。", "I won't hit quarterly numbers by mortgaging the future, like channel stuffing or excessive discounting.", "Tôi sẽ không hoàn thành số quý bằng cách vay mượn tương lai, như dồn hàng hay giảm giá quá mức."],
          ["我会主动跟总部沟通预期，用数据说明哪些下滑是暂时的、哪些需要警惕。", "I'd proactively manage HQ's expectations, using data to show which dips are temporary and which need watching.", "Tôi sẽ chủ động trao đổi kỳ vọng với tổng bộ, dùng số liệu chỉ rõ sụt giảm nào là tạm thời, cái nào cần cảnh giác."],
        ],
        wrong: [
          ["为了完成数字，什么办法都可以用。", "Any method's fine to hit the number.", "Để hoàn thành con số, cách gì cũng được."],
          ["短期业绩不重要，总部的压力我不理。", "Short-term results don't matter; I ignore HQ's pressure.", "Thành tích ngắn hạn không quan trọng, áp lực tổng bộ tôi mặc kệ."],
        ],
        v: [
          { npc: ["上个季度区域业绩差了百分之八，总部在施压。你怎么办？", "Last quarter the region missed by 8% and HQ is applying pressure. What do you do?", "Quý trước thành tích khu vực thiếu tám phần trăm, tổng bộ đang gây áp lực. Bạn làm sao?"], ok: ["既扛得住压力，也守得住长期，这正是我们要的。", "You can take the pressure and still protect the long term; that's exactly what we need.", "Vừa chịu được áp lực, vừa giữ được dài hạn, đó đúng là điều chúng tôi cần."] },
          {
            npc: ["短期目标和长期投入打架，你怎么排？", "Short-term targets clash with long-term investment. How do you prioritise?", "Mục tiêu ngắn hạn và đầu tư dài hạn đá nhau, bạn sắp xếp thế nào?"],
            ok: ["既扛得住压力，也守得住长期，这正是我们要的。", "You can take the pressure and still protect the long term; that's exactly what we need.", "Vừa chịu được áp lực, vừa giữ được dài hạn, đó đúng là điều chúng tôi cần."],
            say: [["一半用稳的动作保底，一半继续做长期，节点讲清楚。", "Half with safe moves to secure the floor, half on the long term, milestones clear.", "Một nửa dùng hành động chắc để giữ sàn, một nửa tiếp tục làm dài hạn, mốc nói rõ.", "detailed"], ["不压货，不乱打折，不透支明年。", "No stuffing, no wild discounts, no borrowing from next year.", "Không dồn hàng, không giảm giá bừa, không vay của năm sau.", "direct"], ["先跟总部把预期对清楚，哪些是暂时的。", "First align expectations with HQ on what's temporary.", "Trước làm rõ kỳ vọng với tổng bộ, cái nào là tạm thời.", "colloquial"]],
          },
          {
            npc: ["如果总部要求你这个季度必须补回差额，你会牺牲什么？", "If HQ insists you make up the gap this quarter, what would you sacrifice?", "Nếu tổng bộ yêu cầu quý này nhất định phải bù chênh lệch, bạn sẽ hy sinh gì?"],
            ok: ["既扛得住压力，也守得住长期，这正是我们要的。", "You can take the pressure and still protect the long term; that's exactly what we need.", "Vừa chịu được áp lực, vừa giữ được dài hạn, đó đúng là điều chúng tôi cần."],
            say: [["可以调整长期项目的节奏，但不会砍掉，保底部分全力冲刺。", "I'd re-pace long-term projects, not cut them, and sprint on the baseline.", "Có thể điều chỉnh nhịp dự án dài hạn nhưng không cắt bỏ, phần giữ sàn dốc toàn lực.", "formal"], ["我宁可解释差距，也不做透支未来的事。", "I'd rather explain the gap than mortgage the future.", "Tôi thà giải thích chênh lệch, chứ không làm việc vay mượn tương lai.", "warm"], ["我会拿数据说明，哪部分差额是可以接受的。", "I'd use data to show which part of the gap is acceptable.", "Tôi sẽ dùng số liệu chứng minh phần chênh lệch nào có thể chấp nhận.", "polite"]],
          },
        ],
      },
      {
        id: "e5",
        title: ["如何建立管理团队", "Building a leadership team", "Xây dựng đội ngũ quản lý"],
        bg: "rj_boardroom",
        npc: LIU,
        hot: H("rj_boardroom", "table", "map", "mic"),
        opts: [
          ["我会先评估八位店长：谁能独当一面，谁需要带，谁可能不适合。然后搭一个互补的团队，而不是找八个像我的人。", "I'd first assess the eight store managers: who can stand alone, who needs coaching, who may not fit. Then build a complementary team, not eight copies of me.", "Tôi sẽ đánh giá tám cửa hàng trưởng trước: ai tự gánh được, ai cần kèm, ai có thể không phù hợp. Rồi xây một đội bổ sung cho nhau, chứ không tìm tám người giống tôi.", true, ["互补 (complementary), not 像我 (like me): the mark of a senior builder of teams.", "Bổ sung cho nhau, không phải giống mình: dấu hiệu của người xây đội cấp cao."]],
          ["我会给每个店长一个明确的成长目标，每月一对一面谈，而不是只在出问题时才找他们。", "I'd give each store manager a clear development goal and meet one-to-one monthly, not only when something goes wrong.", "Tôi sẽ cho mỗi cửa hàng trưởng một mục tiêu phát triển rõ ràng, mỗi tháng gặp riêng một lần, chứ không chỉ tìm họ khi có chuyện."],
          ["信任是团队的基础，我会先放权给有能力的店长，让他们有决策空间。", "Trust is the foundation; I'd first delegate to capable managers and give them room to decide.", "Niềm tin là nền tảng của đội, tôi sẽ trao quyền trước cho cửa hàng trưởng có năng lực, để họ có không gian quyết định."],
        ],
        wrong: [
          ["我会把现在的店长都换成我自己的人。", "I'd replace all the current managers with my own people.", "Tôi sẽ thay hết cửa hàng trưởng hiện tại bằng người của tôi."],
          ["团队不重要，我一个人管八家店就够了。", "The team doesn't matter; I can manage eight stores alone.", "Đội ngũ không quan trọng, một mình tôi quản tám cửa hàng là đủ."],
        ],
        v: [
          { npc: ["你要管八家店，八个店长背景各不相同。你怎么建立管理团队？", "You'll oversee eight stores with eight managers from different backgrounds. How do you build a leadership team?", "Bạn sẽ quản tám cửa hàng, tám cửa hàng trưởng xuất thân khác nhau. Bạn xây đội ngũ quản lý thế nào?"], ok: ["这是带团队的人说的话。", "Spoken like someone who builds teams.", "Đây là lời của người biết dẫn dắt đội."] },
          {
            npc: ["有几个店长资历比你老，你怎么让他们服你？", "Some managers are more senior than you. How do you earn their respect?", "Có mấy cửa hàng trưởng thâm niên hơn bạn, bạn làm sao để họ phục?"],
            ok: ["这是带团队的人说的话。", "Spoken like someone who builds teams.", "Đây là lời của người biết dẫn dắt đội."],
            say: [["先看清每个人的长处，搭互补的班子，不找像我的人。", "See each person's strengths and build a complementary team, not clones of me.", "Nhìn rõ điểm mạnh từng người, dựng đội bổ sung cho nhau, không tìm người giống tôi.", "detailed"], ["每月一对一聊，帮他们定成长目标。", "Monthly one-to-ones, helping them set growth goals.", "Mỗi tháng nói chuyện riêng, giúp họ đặt mục tiêu phát triển.", "colloquial"], ["先放权，信任他们的经验。", "Delegate first; trust their experience.", "Trao quyền trước, tin vào kinh nghiệm của họ.", "direct"]],
          },
          {
            npc: ["一个好的管理团队，最重要的特质是什么？", "What's the most important trait of a good leadership team?", "Một đội ngũ quản lý tốt, đặc điểm quan trọng nhất là gì?"],
            ok: ["这是带团队的人说的话。", "Spoken like someone who builds teams.", "Đây là lời của người biết dẫn dắt đội."],
            say: [["能力互补，而且各自清楚自己的角色和边界。", "Complementary strengths, each clear on role and boundaries.", "Năng lực bổ sung, và mỗi người rõ vai trò và giới hạn của mình.", "formal"], ["每个人都知道自己往哪里成长。", "Everyone knows where they're growing.", "Ai cũng biết mình phát triển về đâu.", "polite"], ["彼此信任，敢放手也敢担责。", "Mutual trust: daring to let go and to take responsibility.", "Tin tưởng lẫn nhau, dám buông tay cũng dám nhận trách nhiệm.", "warm"]],
          },
        ],
      },
      {
        id: "e6",
        title: ["回答模糊的问题", "A deliberately vague question", "Trả lời câu hỏi mơ hồ"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "skyline", "map", "dashboard"),
        opts: [
          ["我想先确认一下：“足够的资源”是指预算、人，还是授权？如果是授权，我会先改变订货决策的权限，把它下放到门店。", "May I clarify first: does 'enough resources' mean budget, people or authority? If authority, I'd first change ordering rights and push them down to stores.", "Tôi muốn xác nhận trước: “đủ nguồn lực” là ngân sách, con người hay quyền hạn? Nếu là quyền hạn, tôi sẽ thay đổi quyền quyết định đặt hàng trước, giao xuống cửa hàng.", true, ["Clarify the ambiguity (是指…还是…), then answer one reading concretely.", "Làm rõ chỗ mơ hồ, rồi trả lời cụ thể theo một cách hiểu."]],
          ["我会先改变的不是某个项目，而是决策流程：让数据从门店到总部的时间从一周缩短到一天。", "What I'd change first isn't a project but the decision process: cut the time data takes from store to HQ from a week to a day.", "Thứ tôi thay đổi trước không phải một dự án, mà là quy trình ra quyết định: rút thời gian số liệu từ cửa hàng lên tổng bộ từ một tuần xuống một ngày."],
          ["我会先花三十天什么都不改，只听、只看，然后再决定改什么。", "I'd spend the first thirty days changing nothing, just listening and watching, then decide what to change.", "Ba mươi ngày đầu tôi sẽ không thay đổi gì, chỉ nghe, chỉ nhìn, rồi mới quyết định thay đổi gì."],
        ],
        wrong: [
          ["我会把所有门店都重新装修一遍。", "I'd refurbish every single store.", "Tôi sẽ sửa sang lại toàn bộ các cửa hàng."],
          ["资源越多越好，我全部用来打广告。", "The more the better; I'd spend it all on advertising.", "Nguồn lực càng nhiều càng tốt, tôi dùng hết để quảng cáo."],
        ],
        v: [
          { npc: ["如果给你足够的资源，你会先改变什么？", "If you were given enough resources, what would you change first?", "Nếu cho bạn đủ nguồn lực, bạn sẽ thay đổi gì trước?"], ok: ["你没有急着回答，而是先想清楚问题本身。", "You didn't rush; you thought about the question itself first.", "Bạn không vội trả lời, mà nghĩ rõ bản thân câu hỏi trước."] },
          {
            npc: ["假如没有任何限制，你第一件事做什么？", "Suppose there were no limits at all. What's the first thing you'd do?", "Giả sử không có bất kỳ giới hạn nào, việc đầu tiên bạn làm là gì?"],
            ok: ["你没有急着回答，而是先想清楚问题本身。", "You didn't rush; you thought about the question itself first.", "Bạn không vội trả lời, mà nghĩ rõ bản thân câu hỏi trước."],
            say: [["您说的资源是钱、人还是权？如果是权，我先把订货权下放。", "By resources do you mean money, people or power? If power, I'd devolve ordering first.", "Nguồn lực anh nói là tiền, người hay quyền? Nếu là quyền, tôi giao quyền đặt hàng xuống trước.", "detailed"], ["先改决策流程，让数据一天就能到总部。", "Change the decision process first: data reaches HQ in a day.", "Đổi quy trình ra quyết định trước, để số liệu một ngày là tới tổng bộ.", "direct"], ["头一个月我啥也不改，先听先看。", "The first month I change nothing; I listen and look.", "Tháng đầu tôi không đổi gì, nghe và nhìn trước.", "colloquial"]],
          },
          {
            npc: ["这个问题没有标准答案，你随便说。", "There's no right answer; say whatever you like.", "Câu này không có đáp án chuẩn, bạn cứ nói tự nhiên."],
            ok: ["你没有急着回答，而是先想清楚问题本身。", "You didn't rush; you thought about the question itself first.", "Bạn không vội trả lời, mà nghĩ rõ bản thân câu hỏi trước."],
            say: [["请允许我先界定“资源”的含义，再给出具体答案。", "Allow me to define 'resources' first, then answer concretely.", "Cho phép tôi xác định hàm ý của “nguồn lực” trước, rồi đưa câu trả lời cụ thể.", "formal"], ["我最想改的是信息传递的速度。", "What I'd most like to change is how fast information travels.", "Điều tôi muốn đổi nhất là tốc độ truyền thông tin.", "polite"], ["我会先倾听一个月，再动手。", "I'd listen for a month before acting.", "Tôi sẽ lắng nghe một tháng rồi mới bắt tay.", "warm"]],
          },
        ],
      },
      {
        id: "e7",
        title: ["展现领导判断力", "Show leadership judgement", "Thể hiện khả năng phán đoán của lãnh đạo"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "folder", "map"),
        opts: [
          ["我会给番禺店店长一个季度、明确的目标和支持，同时准备好接替人选。到期不达标，就调整岗位，但会给他一个合适的去处。", "I'd give the Panyu manager one quarter with clear targets and support, while preparing a successor. If targets aren't met by then, I'd move him, but to a suitable role.", "Tôi sẽ cho cửa hàng trưởng Phiên Ngung một quý, kèm mục tiêu rõ ràng và hỗ trợ, đồng thời chuẩn bị người kế nhiệm. Hết hạn không đạt thì điều chỉnh vị trí, nhưng sẽ cho anh ấy một chỗ phù hợp.", true, ["A judgement with a deadline, support, a fallback and dignity: firm but humane.", "Phán đoán có hạn chót, hỗ trợ, phương án dự phòng và giữ thể diện: cứng rắn mà nhân văn."]],
          ["我会先区分是能力问题还是环境问题。如果是商圈变了，换人也没用。", "I'd first separate a capability problem from an environment problem. If the catchment has changed, replacing him won't help.", "Tôi sẽ phân biệt trước là vấn đề năng lực hay vấn đề môi trường. Nếu khu thương mại đã thay đổi, đổi người cũng vô ích."],
          ["这种决定不能拖，拖得越久，团队的士气损失越大。", "This kind of decision can't be delayed; the longer it drags, the more team morale suffers.", "Quyết định kiểu này không thể kéo dài, càng kéo dài tinh thần đội càng tổn thất."],
        ],
        wrong: [
          ["他是老员工，不管业绩怎么样都不能动。", "He's a veteran; whatever his results, he can't be touched.", "Anh ấy là nhân viên lâu năm, thành tích thế nào cũng không được động."],
          ["明天就开除他，杀鸡儆猴。", "Fire him tomorrow as a warning to the others.", "Ngày mai đuổi anh ấy luôn, giết gà dọa khỉ."],
        ],
        v: [
          { npc: ["番禺店店长是十年的老员工，但连续三个季度不达标。你上任后怎么处理？", "The Panyu manager is a ten-year veteran but has missed for three quarters running. How do you handle it when you take over?", "Cửa hàng trưởng Phiên Ngung là nhân viên mười năm, nhưng ba quý liền không đạt. Bạn nhậm chức rồi xử lý thế nào?"], ok: ["果断，但不冷酷。今天的面试到这里。", "Decisive but not cold. That concludes today's interview.", "Quyết đoán nhưng không lạnh lùng. Buổi phỏng vấn hôm nay đến đây."] },
          {
            npc: ["这个决定对团队影响很大，你会怎么拿捏分寸？", "This decision will hit the team hard. How do you strike the balance?", "Quyết định này ảnh hưởng lớn tới đội, bạn sẽ giữ chừng mực thế nào?"],
            ok: ["果断，但不冷酷。今天的面试到这里。", "Decisive but not cold. That concludes today's interview.", "Quyết đoán nhưng không lạnh lùng. Buổi phỏng vấn hôm nay đến đây."],
            say: [["给他一个季度和支持，同时备好接班人，不行再调岗。", "A quarter and support for him, a successor ready, and a move if it fails.", "Cho anh ấy một quý và hỗ trợ, đồng thời chuẩn bị người kế nhiệm, không được thì điều chuyển.", "detailed"], ["先看是人的问题还是商圈的问题。", "First see whether it's the person or the catchment.", "Xem trước là vấn đề con người hay khu thương mại.", "colloquial"], ["不能拖，拖久了团队更受伤。", "Don't drag it out; the team suffers more.", "Không thể kéo, kéo lâu đội càng tổn thương.", "direct"]],
          },
          {
            npc: ["如果他是你以前的师傅，你还会这么做吗？", "If he had once been your mentor, would you still do this?", "Nếu anh ấy từng là người thầy của bạn, bạn có còn làm vậy không?"],
            ok: ["果断，但不冷酷。今天的面试到这里。", "Decisive but not cold. That concludes today's interview.", "Quyết đoán nhưng không lạnh lùng. Buổi phỏng vấn hôm nay đến đây."],
            say: [["会，标准一致才公平；但我会更用心地为他安排去处。", "Yes: one standard is fair; but I'd take extra care finding him the right next role.", "Có, tiêu chuẩn nhất quán mới công bằng; nhưng tôi sẽ để tâm hơn khi sắp xếp chỗ cho anh ấy.", "formal"], ["我还是会先查清楚是不是环境变了。", "I'd still first check whether the environment changed.", "Tôi vẫn sẽ kiểm tra trước xem có phải môi trường đã thay đổi.", "polite"], ["会，而且正因为是师傅，更不能拖着他。", "Yes, and precisely because he's my mentor, I can't leave him hanging.", "Có, và chính vì là thầy, càng không thể để anh ấy lửng lơ.", "warm"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["区域经营战略挑战", "The regional strategy challenge", "Thử thách chiến lược kinh doanh khu vực"],
    summary: ["A full strategy cycle for eight Guangzhou stores: the brief, store diagnosis, shifting consumer behaviour, differentiated plans, internal resistance, incentive design, the board report and a final challenge.", "Một chu trình chiến lược trọn vẹn cho tám cửa hàng Quảng Châu: nhận nhiệm vụ, chẩn đoán cửa hàng, hành vi người tiêu dùng thay đổi, chiến lược khác biệt, lực cản nội bộ, cơ chế khuyến khích, báo cáo hội đồng và thử thách cuối."],
    events: [
      {
        id: "e8",
        title: ["接收区域经营任务", "Receive the regional brief", "Nhận nhiệm vụ kinh doanh khu vực"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "map", "dashboard", "folder"),
        opts: [
          ["我先确认三个边界：目标是销售额还是利润优先，预算上限是多少，有没有哪家店是不能动的。", "Let me confirm three boundaries first: is the target sales- or profit-first, what's the budget ceiling, and is any store off-limits?", "Tôi xác nhận ba giới hạn trước: mục tiêu ưu tiên doanh số hay lợi nhuận, trần ngân sách bao nhiêu, có cửa hàng nào không được động không.", true, ["Pin down 边界 (boundaries) before planning: senior people clarify the brief first.", "Chốt giới hạn trước khi lên kế hoạch: người cấp cao làm rõ nhiệm vụ trước."]],
          ["我需要过去十二个月八家店的经营数据和顾客调研，两周内给您初步诊断。", "I'll need twelve months of operating data and customer research for all eight stores; you'll have a first diagnosis within two weeks.", "Tôi cần số liệu kinh doanh mười hai tháng và khảo sát khách hàng của tám cửa hàng, trong hai tuần sẽ gửi anh chẩn đoán sơ bộ."],
          ["百分之十二的利润增长目标有挑战，但如果优化商品结构，我认为是可以做到的。", "A 12% profit-growth target is a stretch, but with a better product mix I think it's achievable.", "Mục tiêu tăng lợi nhuận mười hai phần trăm có thách thức, nhưng nếu tối ưu cơ cấu hàng hóa, tôi cho rằng làm được."],
        ],
        wrong: [
          ["没问题，我明天就开始全部改。", "No problem; I'll start changing everything tomorrow.", "Không vấn đề, mai tôi bắt đầu thay đổi toàn bộ."],
          ["这个任务太难了，能不能换一个？", "This task is too hard; can I have another?", "Nhiệm vụ này khó quá, đổi cái khác được không?"],
        ],
        v: [
          { npc: ["这是你的任务：一年内，让广州八家店的整体利润增长百分之十二。", "Here's your brief: within a year, grow total profit across the eight Guangzhou stores by 12%.", "Đây là nhiệm vụ của bạn: trong một năm, làm tổng lợi nhuận tám cửa hàng Quảng Châu tăng mười hai phần trăm."], ok: ["问得专业。利润优先，预算三百万，旗舰店不动。", "Professional questions. Profit first, budget three million, the flagship stays as is.", "Hỏi chuyên nghiệp. Ưu tiên lợi nhuận, ngân sách ba triệu, cửa hàng flagship giữ nguyên."] },
          {
            npc: ["区域交给你了。你开始之前需要什么？", "The region is yours. What do you need before you start?", "Khu vực giao cho bạn. Trước khi bắt đầu bạn cần gì?"],
            ok: ["问得专业。利润优先，预算三百万，旗舰店不动。", "Professional questions. Profit first, budget three million, the flagship stays as is.", "Hỏi chuyên nghiệp. Ưu tiên lợi nhuận, ngân sách ba triệu, cửa hàng flagship giữ nguyên."],
            say: [["先问清楚：利润还是销售优先、预算多少、哪家店不能动。", "First: profit or sales first, how much budget, which store is off-limits.", "Hỏi rõ trước: ưu tiên lợi nhuận hay doanh số, ngân sách bao nhiêu, cửa hàng nào không được động.", "detailed"], ["给我一年的数据和顾客调研，两周出诊断。", "Give me a year's data and customer research; diagnosis in two weeks.", "Cho tôi số liệu một năm và khảo sát khách, hai tuần ra chẩn đoán.", "direct"], ["百分之十二不容易，但调好商品结构能做到。", "12% isn't easy, but a better product mix gets there.", "Mười hai phần trăm không dễ, nhưng điều chỉnh cơ cấu hàng thì làm được.", "colloquial"]],
          },
          {
            npc: ["你对这个任务有什么疑问？", "Any questions about the brief?", "Bạn có thắc mắc gì về nhiệm vụ này?"],
            ok: ["问得专业。利润优先，预算三百万，旗舰店不动。", "Professional questions. Profit first, budget three million, the flagship stays as is.", "Hỏi chuyên nghiệp. Ưu tiên lợi nhuận, ngân sách ba triệu, cửa hàng flagship giữ nguyên."],
            say: [["我希望明确目标优先级、预算上限以及不可调整的门店。", "I'd like the target priority, budget ceiling and any non-negotiable stores made clear.", "Tôi mong làm rõ thứ tự ưu tiên mục tiêu, trần ngân sách và cửa hàng không được điều chỉnh.", "formal"], ["能把八家店的数据和调研先发给我吗？", "Could you send me the eight stores' data and research first?", "Có thể gửi tôi số liệu và khảo sát tám cửa hàng trước không?", "polite"], ["没有大的疑问，目标有挑战，但我有信心。", "No big questions; it's a stretch, but I'm confident.", "Không thắc mắc lớn, mục tiêu có thách thức nhưng tôi tự tin.", "warm"]],
          },
        ],
      },
      {
        id: "e9",
        title: ["识别不同门店的问题", "Diagnose each store", "Nhận diện vấn đề của từng cửa hàng"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "laptop", "board", "calc"),
        opts: [
          ["三家店的问题完全不同：天河是客流大、转化低，番禺是商圈萎缩加管理问题，珠江新城毛利高但转化最低，说明价格带和白领需求不匹配。", "The three stores' problems are entirely different: Tianhe has heavy traffic but low conversion; Panyu has a shrinking catchment plus management issues; Zhujiang New Town has high margin but the lowest conversion, so its price band doesn't match office workers' needs.", "Vấn đề của ba cửa hàng hoàn toàn khác nhau: Thiên Hà khách đông nhưng chuyển đổi thấp; Phiên Ngung là khu thương mại co lại cộng vấn đề quản lý; Châu Giang Tân Thành biên lãi cao nhưng chuyển đổi thấp nhất, cho thấy dải giá không khớp nhu cầu dân văn phòng.", true, ["One diagnosis per store, each tied to a number: the opposite of a one-size-fits-all plan.", "Mỗi cửa hàng một chẩn đoán gắn với con số: trái ngược kế hoạch cào bằng."]],
          ["我建议把八家店按“商圈类型”分成三类：社区店、商务店和郊区店，分别诊断。", "I'd group the eight stores by catchment type, community, business and suburban, and diagnose each group.", "Tôi đề xuất chia tám cửa hàng theo “loại khu thương mại” thành ba nhóm: khu dân cư, thương mại văn phòng và ngoại ô, chẩn đoán riêng."],
          ["珠江新城客流高峰集中在午餐时间，可以考虑增加即食和轻食。", "Zhujiang New Town's traffic peaks at lunch; consider adding ready-to-eat and light meals.", "Lượng khách Châu Giang Tân Thành tập trung giờ ăn trưa, có thể cân nhắc tăng đồ ăn liền và đồ ăn nhẹ."],
        ],
        wrong: [
          ["八家店的问题都一样，用同一个方案就行。", "All eight stores have the same problem; one plan will do.", "Tám cửa hàng vấn đề như nhau, dùng chung một phương án là được."],
          ["数据太多看不懂，凭感觉判断吧。", "Too much data to understand; let's go on gut feel.", "Số liệu nhiều quá không hiểu, phán đoán theo cảm giác đi."],
        ],
        v: [
          { npc: ["这是天河、番禺和珠江新城三家店的数据。你看出了什么？", "Here's the data for Tianhe, Panyu and Zhujiang New Town. What do you see?", "Đây là số liệu ba cửa hàng Thiên Hà, Phiên Ngung và Châu Giang Tân Thành. Bạn nhìn ra điều gì?"], ok: ["诊断很准，不是一刀切。", "Sharp diagnosis, not one-size-fits-all.", "Chẩn đoán rất chuẩn, không cào bằng."] },
          {
            npc: ["这三家店，问题一样吗？", "Do these three stores have the same problem?", "Ba cửa hàng này vấn đề có giống nhau không?"],
            ok: ["诊断很准，不是一刀切。", "Sharp diagnosis, not one-size-fits-all.", "Chẩn đoán rất chuẩn, không cào bằng."],
            say: [["不一样：天河转化低，番禺商圈缩，珠江新城价格带不对。", "No: Tianhe converts poorly, Panyu's catchment shrank, Zhujiang's price band is off.", "Không: Thiên Hà chuyển đổi thấp, Phiên Ngung khu thương mại co lại, Châu Giang dải giá không đúng.", "detailed"], ["按商圈分三类来看会更清楚。", "Group them into three catchment types; it's clearer.", "Chia ba loại theo khu thương mại sẽ rõ hơn.", "direct"], ["珠江新城中午人多，可以多做轻食。", "Zhujiang is busy at lunch; do more light meals.", "Châu Giang buổi trưa đông, có thể làm nhiều đồ ăn nhẹ.", "colloquial"]],
          },
          {
            npc: ["哪家店的问题最容易被误判？", "Which store's problem is easiest to misread?", "Vấn đề cửa hàng nào dễ bị đánh giá sai nhất?"],
            ok: ["诊断很准，不是一刀切。", "Sharp diagnosis, not one-size-fits-all.", "Chẩn đoán rất chuẩn, không cào bằng."],
            say: [["珠江新城。毛利高容易让人放心，但转化率只有百分之十八。", "Zhujiang New Town: high margin reassures, but conversion is only 18%.", "Châu Giang Tân Thành. Biên lãi cao dễ khiến người ta yên tâm, nhưng chuyển đổi chỉ mười tám phần trăm.", "formal"], ["郊区店，大家容易把商圈问题当成管理问题。", "The suburban one: people mistake a catchment problem for a management one.", "Cửa hàng ngoại ô, mọi người dễ nhầm vấn đề khu thương mại thành vấn đề quản lý.", "polite"], ["商务店，看午餐时段的数据就明白了。", "The business-district store; lunchtime data makes it clear.", "Cửa hàng khu văn phòng, xem số liệu giờ trưa là rõ.", "warm"]],
          },
        ],
      },
      {
        id: "e10",
        title: ["分析消费者行为变化", "Shifting consumer behaviour", "Phân tích thay đổi hành vi người tiêu dùng"],
        bg: "rj_case_room",
        npc: LIU,
        hot: H("rj_case_room", "packet", "laptop", "notes"),
        opts: [
          ["顾客从“囤货式购物”转向“高频小批量”，所以门店要缩小大包装的面积，增加小份装和即时配送。", "Shoppers have moved from stocking up to frequent small baskets, so stores should shrink bulk-pack space and add small packs and instant delivery.", "Khách đã chuyển từ “mua tích trữ” sang “tần suất cao, số lượng nhỏ”, nên cửa hàng phải thu hẹp diện tích gói lớn, tăng gói nhỏ và giao hàng tức thì.", true, ["从…转向… names the shift; 所以 turns insight into a store-level change.", "Nêu chuyển dịch, rồi 所以 biến hiểu biết thành thay đổi tại cửa hàng."]],
          ["理性消费在上升，顾客更看重质价比，自有品牌是机会。", "Rational consumption is rising; shoppers want quality for price, and private label is an opportunity.", "Tiêu dùng lý trí đang tăng, khách coi trọng chất lượng so với giá, nhãn hàng riêng là cơ hội."],
          ["年轻家庭更依赖线上下单，老年顾客仍然喜欢到店，这两类人的服务要分开设计。", "Young families rely more on online ordering while older shoppers still prefer coming in; design service separately for each.", "Gia đình trẻ phụ thuộc đặt online nhiều hơn, khách lớn tuổi vẫn thích đến cửa hàng, dịch vụ cho hai nhóm này phải thiết kế riêng."],
        ],
        wrong: [
          ["顾客的习惯从来不会变。", "Customer habits never change.", "Thói quen của khách không bao giờ thay đổi."],
          ["顾客想要什么不重要，我们卖什么他们就买什么。", "What customers want doesn't matter; they'll buy what we sell.", "Khách muốn gì không quan trọng, chúng ta bán gì họ mua nấy."],
        ],
        v: [
          { npc: ["调研显示，过去一年顾客的购物方式变化很大。你怎么解读？", "Research shows shopping habits changed a lot over the past year. How do you read it?", "Khảo sát cho thấy năm qua cách mua sắm của khách thay đổi nhiều. Bạn giải đọc thế nào?"], ok: ["你把趋势变成了门店的动作。", "You turned a trend into store actions.", "Bạn đã biến xu hướng thành hành động của cửa hàng."] },
          {
            npc: ["这些变化对我们的商品结构意味着什么？", "What do these changes mean for our product mix?", "Những thay đổi này có ý nghĩa gì với cơ cấu hàng hóa của chúng ta?"],
            ok: ["你把趋势变成了门店的动作。", "You turned a trend into store actions.", "Bạn đã biến xu hướng thành hành động của cửa hàng."],
            say: [["大家少量多次买，大包装要缩，小份装和配送要加。", "People buy little and often: cut bulk packs, add small packs and delivery.", "Mọi người mua ít nhưng nhiều lần, gói lớn phải giảm, gói nhỏ và giao hàng phải tăng.", "detailed"], ["顾客更精打细算，自有品牌有机会。", "Shoppers are more careful with money; private label has a chance.", "Khách tính toán kỹ hơn, nhãn hàng riêng có cơ hội.", "colloquial"], ["年轻家庭和老年人要分开服务。", "Serve young families and older shoppers separately.", "Gia đình trẻ và người lớn tuổi phải phục vụ riêng.", "direct"]],
          },
          {
            npc: ["哪一个变化对我们威胁最大？", "Which change threatens us most?", "Thay đổi nào đe dọa chúng ta lớn nhất?"],
            ok: ["你把趋势变成了门店的动作。", "You turned a trend into store actions.", "Bạn đã biến xu hướng thành hành động của cửa hàng."],
            say: [["高频小批量的趋势，因为它直接削弱了大卖场模式的优势。", "Frequent small baskets: they directly erode the big-box advantage.", "Xu hướng tần suất cao số lượng nhỏ, vì nó trực tiếp làm suy yếu lợi thế của mô hình đại siêu thị.", "formal"], ["理性消费，如果我们没有质价比，顾客就会流失。", "Rational spending: without quality for price, we'll lose customers.", "Tiêu dùng lý trí, nếu không có chất lượng so với giá, khách sẽ rời đi.", "polite"], ["年轻家庭转向线上，这批顾客最值钱。", "Young families going online: they're the most valuable customers.", "Gia đình trẻ chuyển sang online, nhóm khách này giá trị nhất.", "warm"]],
          },
        ],
      },
      {
        id: "e11",
        title: ["制定差异化经营策略", "A differentiated strategy", "Xây dựng chiến lược kinh doanh khác biệt"],
        bg: "rj_case_room",
        npc: ZHANG,
        hot: H("rj_case_room", "board", "planogram", "laptop"),
        opts: [
          ["社区店做“生鲜+即时配送”，商务店做“早午餐+轻食”，郊区店做“家庭大包装+周末活动”。总部统一供应链，门店决定商品组合。", "Community stores: fresh food plus instant delivery. Business stores: breakfast, lunch and light meals. Suburban stores: family packs plus weekend events. HQ runs one supply chain; stores choose the mix.", "Cửa hàng khu dân cư làm “tươi sống + giao ngay”, cửa hàng văn phòng làm “bữa sáng trưa + đồ ăn nhẹ”, cửa hàng ngoại ô làm “gói gia đình + hoạt động cuối tuần”. Tổng bộ thống nhất chuỗi cung ứng, cửa hàng quyết định tổ hợp hàng.", true, ["Three formats plus a governance line (总部统一…门店决定…): strategy and operating model together.", "Ba mô hình kèm nguyên tắc quản trị: chiến lược và mô hình vận hành đi cùng nhau."]],
          ["差异化不等于各自为政，标准化的部分要守住，比如食品安全和会员体系。", "Differentiation doesn't mean everyone for themselves; the standard parts must hold, like food safety and membership.", "Khác biệt không có nghĩa là mạnh ai nấy làm, phần tiêu chuẩn hóa phải giữ, như an toàn thực phẩm và hệ thống thành viên."],
          ["我会先在每一类店选一家试点，三个月后再复制。", "I'd pilot one store of each type first and replicate after three months.", "Tôi sẽ chọn một cửa hàng thí điểm mỗi loại trước, ba tháng sau mới nhân rộng."],
        ],
        wrong: [
          ["八家店全部改成一模一样的高端超市。", "Turn all eight into identical high-end supermarkets.", "Đổi cả tám cửa hàng thành siêu thị cao cấp giống hệt nhau."],
          ["让每个店长想干什么就干什么。", "Let each manager do whatever they like.", "Để mỗi cửa hàng trưởng muốn làm gì thì làm."],
        ],
        v: [
          { npc: ["诊断有了，你的差异化策略是什么？", "You have the diagnosis. What's your differentiated strategy?", "Đã có chẩn đoán, chiến lược khác biệt của bạn là gì?"], ok: ["有分有合，这是成熟的区域策略。", "Differentiated yet unified: a mature regional strategy.", "Có tách có hợp, đây là chiến lược khu vực chín chắn."] },
          {
            npc: ["不同类型的店，你打算怎么做？", "How will you run the different store types?", "Các loại cửa hàng khác nhau, bạn định làm thế nào?"],
            ok: ["有分有合，这是成熟的区域策略。", "Differentiated yet unified: a mature regional strategy.", "Có tách có hợp, đây là chiến lược khu vực chín chắn."],
            say: [["社区做生鲜配送，商务做轻食，郊区做家庭装，供应链统一。", "Community does fresh delivery, business does light meals, suburbs do family packs; one supply chain.", "Khu dân cư làm tươi sống giao hàng, văn phòng làm đồ ăn nhẹ, ngoại ô làm gói gia đình, chuỗi cung ứng thống nhất.", "detailed"], ["可以不一样，但安全和会员必须统一。", "They can differ, but safety and membership must be uniform.", "Có thể khác nhau, nhưng an toàn và thành viên phải thống nhất.", "direct"], ["每类先试一家，行了再铺开。", "Try one of each first, then roll out.", "Mỗi loại thử một cửa hàng trước, được rồi mới mở rộng.", "colloquial"]],
          },
          {
            npc: ["差异化会不会让管理变得更复杂？", "Won't differentiation make management more complex?", "Khác biệt có khiến quản lý phức tạp hơn không?"],
            ok: ["有分有合，这是成熟的区域策略。", "Differentiated yet unified: a mature regional strategy.", "Có tách có hợp, đây là chiến lược khu vực chín chắn."],
            say: [["会，所以要明确划分总部统一和门店自主的边界。", "Yes, so the line between HQ standards and store autonomy must be clear.", "Có, nên phải phân định rõ ranh giới giữa tổng bộ thống nhất và cửa hàng tự chủ.", "formal"], ["只要底线标准守住，复杂度是可控的。", "As long as baseline standards hold, the complexity is manageable.", "Chỉ cần giữ tiêu chuẩn tối thiểu, độ phức tạp kiểm soát được.", "polite"], ["所以要先试点，把经验变成手册再复制。", "Hence pilots first, turning lessons into a playbook before copying.", "Vì vậy phải thí điểm trước, biến kinh nghiệm thành cẩm nang rồi mới nhân rộng.", "warm"]],
          },
        ],
      },
      {
        id: "e12",
        title: ["处理组织内部阻力", "Handle internal resistance", "Xử lý lực cản nội bộ"],
        bg: "rj_boardroom",
        npc: LIU,
        hot: H("rj_boardroom", "table", "folder", "mic"),
        opts: [
          ["阻力通常来自担心：怕失去权力、怕增加工作、怕失败被追责。我会分别跟采购和店长谈，找出他们真正的顾虑，再调整方案里对他们影响最大的部分。", "Resistance usually comes from fear: of losing power, of more work, of blame for failure. I'd talk to purchasing and the store managers separately, find their real concerns, and adjust the parts of the plan that hit them hardest.", "Lực cản thường đến từ lo lắng: sợ mất quyền, sợ thêm việc, sợ thất bại bị truy trách nhiệm. Tôi sẽ nói chuyện riêng với thu mua và các cửa hàng trưởng, tìm lo ngại thật của họ, rồi điều chỉnh phần phương án ảnh hưởng họ nhiều nhất.", true, ["Diagnose resistance as fear (怕…怕…怕…) before treating it: empathy as a management tool.", "Chẩn đoán lực cản là nỗi sợ trước khi xử lý: thấu cảm là công cụ quản lý."]],
          ["我会让最有影响力的老店长参与方案设计，让他从反对者变成共同作者。", "I'd bring the most influential veteran manager into designing the plan, turning him from opponent into co-author.", "Tôi sẽ mời cửa hàng trưởng lâu năm có ảnh hưởng nhất tham gia thiết kế phương án, biến anh ấy từ người phản đối thành đồng tác giả."],
          ["试点成功的数据是最好的说服工具，我会先让一家店做出成绩。", "Successful pilot data is the best persuasion; I'd get one store delivering first.", "Số liệu thí điểm thành công là công cụ thuyết phục tốt nhất, tôi sẽ để một cửa hàng làm ra thành tích trước."],
        ],
        wrong: [
          ["谁反对就把谁调走。", "Transfer anyone who objects.", "Ai phản đối thì điều người đó đi."],
          ["既然有人反对，那就放弃这个方案吧。", "Since some object, let's drop the plan.", "Đã có người phản đối thì bỏ phương án này đi."],
        ],
        v: [
          { npc: ["采购部说你的方案会打乱统一采购，几个老店长也不配合。你怎么推进？", "Purchasing says your plan disrupts central buying, and several veteran managers won't cooperate. How do you move forward?", "Phòng thu mua nói phương án của bạn làm rối thu mua tập trung, mấy cửa hàng trưởng lâu năm cũng không hợp tác. Bạn thúc đẩy thế nào?"], ok: ["推动变革，先理解人。说得好。", "To drive change, understand people first. Well said.", "Thúc đẩy thay đổi, trước hết hiểu con người. Nói hay lắm."] },
          {
            npc: ["有人在会上公开反对你，你怎么回应？", "Someone opposes you openly in a meeting. How do you respond?", "Có người công khai phản đối bạn trong cuộc họp, bạn đáp thế nào?"],
            ok: ["推动变革，先理解人。说得好。", "To drive change, understand people first. Well said.", "Thúc đẩy thay đổi, trước hết hiểu con người. Nói hay lắm."],
            say: [["会后单独聊，搞清楚他到底担心什么，再改对他影响大的部分。", "Talk one-to-one after, find what really worries them, then adjust what affects them most.", "Sau họp nói riêng, làm rõ anh ấy thật sự lo gì, rồi sửa phần ảnh hưởng anh ấy nhiều nhất.", "detailed"], ["请他一起来设计方案。", "Invite them to help design the plan.", "Mời anh ấy cùng thiết kế phương án.", "direct"], ["先让一家店跑出数据，用结果说话。", "Get one store producing data and let the results talk.", "Để một cửa hàng chạy ra số liệu trước, để kết quả nói.", "colloquial"]],
          },
          {
            npc: ["变革总会有阻力，你的原则是什么？", "Change always meets resistance. What's your principle?", "Thay đổi luôn có lực cản, nguyên tắc của bạn là gì?"],
            ok: ["推动变革，先理解人。说得好。", "To drive change, understand people first. Well said.", "Thúc đẩy thay đổi, trước hết hiểu con người. Nói hay lắm."],
            say: [["先识别阻力背后的顾虑，再针对性地调整方案和沟通方式。", "Identify the concern behind the resistance, then tailor the plan and the communication.", "Nhận diện lo ngại đằng sau lực cản trước, rồi điều chỉnh phương án và cách giao tiếp cho phù hợp.", "formal"], ["让反对者参与进来，他们就会变成推动者。", "Bring opponents in and they become drivers.", "Để người phản đối tham gia, họ sẽ thành người thúc đẩy.", "warm"], ["用小范围的成功来带动大范围的改变。", "Use small wins to drive wide change.", "Dùng thành công phạm vi nhỏ để kéo theo thay đổi phạm vi lớn.", "polite"]],
          },
        ],
      },
      {
        id: "e13",
        title: ["设计绩效管理机制", "Design the incentive system", "Thiết kế cơ chế quản lý hiệu suất"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "board", "calc", "notes"),
        opts: [
          ["只考核销售额会鼓励短期行为，比如压货和过度打折。我会用利润、顾客满意度和库存健康度组合考核，并把一部分奖金延迟到年底发。", "Measuring sales alone encourages short-termism like stuffing and over-discounting. I'd combine profit, customer satisfaction and inventory health, and defer part of the bonus to year end.", "Chỉ đánh giá doanh số sẽ khuyến khích hành vi ngắn hạn, như dồn hàng và giảm giá quá mức. Tôi sẽ đánh giá kết hợp lợi nhuận, mức hài lòng của khách và sức khỏe tồn kho, và hoãn một phần thưởng đến cuối năm.", true, ["Name the perverse incentive (鼓励短期行为), then two fixes: a balanced scorecard and deferral.", "Nêu khuyến khích lệch lạc, rồi hai cách sửa: thẻ điểm cân bằng và hoãn thưởng."]],
          ["考核指标不能超过五个，太多了大家就不知道重点在哪里。", "No more than five metrics; with too many, nobody knows what matters.", "Chỉ số đánh giá không được quá năm cái, nhiều quá mọi người không biết trọng tâm ở đâu."],
          ["除了个人奖励，我还会设区域团队奖，鼓励门店之间互相帮助。", "Besides individual rewards, I'd add a regional team bonus to encourage stores to help one another.", "Ngoài thưởng cá nhân, tôi sẽ đặt thưởng đội khu vực để khuyến khích các cửa hàng giúp đỡ nhau."],
        ],
        wrong: [
          ["只看销售额，越简单越好。", "Sales only; the simpler the better.", "Chỉ nhìn doanh số, càng đơn giản càng tốt."],
          ["绩效考核没必要，大家凭良心干活。", "No need for performance reviews; let people work on conscience.", "Không cần đánh giá hiệu suất, mọi người làm việc theo lương tâm."],
        ],
        v: [
          { npc: ["新策略需要新的考核机制。你怎么设计，才能避免店长只追求短期数字？", "The new strategy needs a new appraisal system. How do you design it so managers don't just chase short-term numbers?", "Chiến lược mới cần cơ chế đánh giá mới. Bạn thiết kế thế nào để cửa hàng trưởng không chỉ chạy theo con số ngắn hạn?"], ok: ["你考虑到了人性，机制才会有效。", "You've allowed for human nature; that's why the system will work.", "Bạn đã tính đến bản tính con người, nên cơ chế mới hiệu quả."] },
          {
            npc: ["以前我们只看销售额，有什么问题？", "We used to look only at sales. What was wrong with that?", "Trước đây chúng ta chỉ nhìn doanh số, có vấn đề gì?"],
            ok: ["你考虑到了人性，机制才会有效。", "You've allowed for human nature; that's why the system will work.", "Bạn đã tính đến bản tính con người, nên cơ chế mới hiệu quả."],
            say: [["只看销售会逼人压货、乱打折，要加利润、满意度和库存，奖金部分延后。", "Sales-only pushes stuffing and discounting; add profit, satisfaction and stock, and defer some bonus.", "Chỉ nhìn doanh số sẽ ép người dồn hàng, giảm giá bừa; phải thêm lợi nhuận, hài lòng và tồn kho, một phần thưởng hoãn lại.", "detailed"], ["指标别超过五个，不然没重点。", "No more than five metrics, or there's no focus.", "Chỉ số đừng quá năm cái, không thì mất trọng tâm.", "colloquial"], ["再加个团队奖，让店和店互相帮忙。", "Add a team bonus so stores help each other.", "Thêm thưởng đội, để các cửa hàng giúp nhau.", "direct"]],
          },
          {
            npc: ["好的绩效机制应该具备什么特点？", "What should a good incentive system look like?", "Cơ chế hiệu suất tốt nên có đặc điểm gì?"],
            ok: ["你考虑到了人性，机制才会有效。", "You've allowed for human nature; that's why the system will work.", "Bạn đã tính đến bản tính con người, nên cơ chế mới hiệu quả."],
            say: [["兼顾短期与长期，通过多维指标和递延奖金抑制短期行为。", "Balance short and long term, curbing short-termism with multiple metrics and deferred bonuses.", "Cân bằng ngắn hạn và dài hạn, dùng chỉ số đa chiều và thưởng trả chậm để kiềm chế hành vi ngắn hạn.", "formal"], ["简单、聚焦，大家一看就懂。", "Simple and focused, understood at a glance.", "Đơn giản, tập trung, ai nhìn cũng hiểu.", "polite"], ["个人和团队都要照顾到。", "It should look after both individuals and the team.", "Phải chăm lo cả cá nhân lẫn đội.", "warm"]],
          },
        ],
      },
      {
        id: "e14",
        title: ["向管理层汇报战略", "Present the strategy", "Báo cáo chiến lược với lãnh đạo"],
        bg: "rj_presentation",
        npc: ZHANG,
        hot: H("rj_presentation", "screen", "chart", "pointer"),
        opts: [
          ["结论先行：通过三类门店差异化经营，预计一年内区域利润增长百分之十三。下面我用三页说明依据、投入和风险。", "Conclusion first: by running three store types differently, we expect regional profit to grow 13% in a year. In three slides I'll cover the evidence, investment and risks.", "Kết luận trước: thông qua kinh doanh khác biệt cho ba loại cửa hàng, dự kiến trong một năm lợi nhuận khu vực tăng mười ba phần trăm. Tiếp theo tôi dùng ba trang trình bày căn cứ, đầu tư và rủi ro.", true, ["结论先行 (conclusion first) is how Chinese executives expect a report to open.", "Kết luận trước là cách lãnh đạo Trung Quốc mong một bản báo cáo mở đầu."]],
          ["我们最大的风险是供应链能否支撑三种商品组合，所以我准备了一个分阶段的上线计划。", "Our biggest risk is whether the supply chain can support three product mixes, so I've prepared a phased roll-out plan.", "Rủi ro lớn nhất là chuỗi cung ứng có đáp ứng được ba tổ hợp hàng không, nên tôi đã chuẩn bị kế hoạch triển khai theo giai đoạn."],
          ["这个方案需要的投入是两百六十万，在预算之内，预计十四个月收回。", "The plan needs 2.6 million, within budget, with payback expected in fourteen months.", "Phương án cần đầu tư hai triệu sáu, trong ngân sách, dự kiến mười bốn tháng thu hồi."],
        ],
        wrong: [
          ["我先花二十分钟介绍一下零售行业的历史。", "Let me first spend twenty minutes on the history of retail.", "Tôi dành hai mươi phút giới thiệu lịch sử ngành bán lẻ trước."],
          ["这个方案没有任何风险，请大家放心。", "This plan has no risk whatsoever; rest assured.", "Phương án này không có rủi ro nào, mọi người cứ yên tâm."],
        ],
        v: [
          { npc: ["董事们时间有限，你有十分钟。开始吧。", "The directors' time is limited; you have ten minutes. Begin.", "Thời gian của các giám đốc có hạn, bạn có mười phút. Bắt đầu đi."], ok: ["清楚、有数字、敢讲风险。继续。", "Clear, numbers-based and honest about risk. Go on.", "Rõ ràng, có con số, dám nói rủi ro. Tiếp tục."] },
          {
            npc: ["先告诉我们最重要的一句话。", "Tell us the single most important line first.", "Nói chúng tôi câu quan trọng nhất trước."],
            ok: ["清楚、有数字、敢讲风险。继续。", "Clear, numbers-based and honest about risk. Go on.", "Rõ ràng, có con số, dám nói rủi ro. Tiếp tục."],
            say: [["三类店分开做，一年利润涨百分之十三，后面三页讲依据、投入和风险。", "Three store types run separately, profit up 13% in a year; three slides on evidence, cost and risk.", "Ba loại cửa hàng làm riêng, một năm lợi nhuận tăng 13%, ba trang sau nói căn cứ, đầu tư và rủi ro.", "detailed"], ["最大的风险在供应链，所以分阶段上线。", "The biggest risk is supply chain, so we roll out in phases.", "Rủi ro lớn nhất ở chuỗi cung ứng, nên triển khai từng giai đoạn.", "direct"], ["投两百六十万，十四个月回本。", "2.6 million in, payback in fourteen months.", "Đầu tư hai triệu sáu, mười bốn tháng hoàn vốn.", "colloquial"]],
          },
          {
            npc: ["我们为什么要批准这个方案？", "Why should we approve this plan?", "Vì sao chúng tôi nên phê duyệt phương án này?"],
            ok: ["清楚、有数字、敢讲风险。继续。", "Clear, numbers-based and honest about risk. Go on.", "Rõ ràng, có con số, dám nói rủi ro. Tiếp tục."],
            say: [["因为它以可控的投入，实现超出目标的利润增长。", "Because it delivers above-target profit growth for a controlled investment.", "Vì nó đạt mức tăng lợi nhuận vượt mục tiêu với khoản đầu tư kiểm soát được.", "formal"], ["因为主要风险已经识别，并有分阶段的应对计划。", "Because the main risk is identified, with a phased response plan.", "Vì rủi ro chính đã được nhận diện và có kế hoạch ứng phó theo giai đoạn.", "polite"], ["因为投入在预算内，回本周期也合理。", "Because it's within budget and the payback is reasonable.", "Vì đầu tư trong ngân sách, thời gian hoàn vốn cũng hợp lý.", "warm"]],
          },
        ],
      },
      {
        id: "e15",
        title: ["接受最终挑战", "The final challenge", "Đón nhận thử thách cuối cùng"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "skyline", "table"),
        opts: [
          ["如果预算砍半，我会保留社区店和商务店的改造，郊区店先只调整商品、不动装修。目标可能从百分之十三降到百分之九，我会提前说明。", "If the budget's halved, I'd keep the community and business-store changes, and for suburban stores adjust only the range, no refit. The target may fall from 13% to 9%; I'd say so up front.", "Nếu ngân sách cắt một nửa, tôi giữ cải tạo cửa hàng khu dân cư và văn phòng, cửa hàng ngoại ô trước chỉ điều chỉnh hàng hóa, không sửa sang. Mục tiêu có thể giảm từ mười ba xuống chín phần trăm, tôi sẽ nói trước.", true, ["Re-prioritise under constraint and re-state the target honestly: judgement plus candour.", "Sắp xếp lại ưu tiên khi bị giới hạn và nói thẳng mục tiêu mới: phán đoán cộng sự thẳng thắn."]],
          ["我会先问砍预算的原因。如果是公司现金流紧张，我可以把回本快的项目提前。", "I'd first ask why the budget is being cut. If cash flow is tight, I can bring forward the projects with the fastest payback.", "Tôi sẽ hỏi trước lý do cắt ngân sách. Nếu dòng tiền công ty eo hẹp, tôi có thể đưa các dự án hoàn vốn nhanh lên trước."],
          ["资源少了，更要靠人。我会把试点成功的店长变成内部教练，用经验代替投入。", "With fewer resources, people matter more. I'd turn the managers from successful pilots into internal coaches, replacing spend with know-how.", "Nguồn lực ít đi thì càng phải dựa vào con người. Tôi sẽ biến cửa hàng trưởng thí điểm thành công thành huấn luyện viên nội bộ, dùng kinh nghiệm thay cho đầu tư."],
        ],
        wrong: [
          ["预算砍半我就不做了。", "If the budget's halved, I won't do it.", "Ngân sách cắt một nửa thì tôi không làm."],
          ["预算少了，目标还是百分之十三，我保证。", "Less budget, still 13%: I promise.", "Ngân sách ít đi, mục tiêu vẫn mười ba phần trăm, tôi đảm bảo."],
        ],
        v: [
          { npc: ["最后一个挑战：如果明年预算只有一半，你的方案怎么改？", "One last challenge: if next year's budget is only half, how does your plan change?", "Thử thách cuối: nếu ngân sách năm sau chỉ còn một nửa, phương án của bạn thay đổi thế nào?"], ok: ["压力下还能想清楚，我们决定录用你。正式通知刘总会发给你。", "Clear thinking under pressure. We've decided to hire you; Ms Liu will send the formal offer.", "Dưới áp lực vẫn nghĩ rõ ràng, chúng tôi quyết định tuyển bạn. Thông báo chính thức chị Lưu sẽ gửi."] },
          {
            npc: ["董事会刚刚决定削减预算，你现在怎么办？", "The board has just cut the budget. What now?", "Hội đồng quản trị vừa quyết định cắt ngân sách, giờ bạn làm sao?"],
            ok: ["压力下还能想清楚，我们决定录用你。正式通知刘总会发给你。", "Clear thinking under pressure. We've decided to hire you; Ms Liu will send the formal offer.", "Dưới áp lực vẫn nghĩ rõ ràng, chúng tôi quyết định tuyển bạn. Thông báo chính thức chị Lưu sẽ gửi."],
            say: [["保社区和商务店，郊区只调商品；目标从十三降到九，我先说明。", "Keep community and business stores, suburbs adjust range only; target 13 to 9, and I'll flag it now.", "Giữ cửa hàng khu dân cư và văn phòng, ngoại ô chỉ chỉnh hàng; mục tiêu từ mười ba xuống chín, tôi nói rõ trước.", "detailed"], ["先问为什么砍，钱紧就先做回本快的。", "Ask why first; if cash is tight, do the quick-payback projects first.", "Hỏi vì sao cắt trước, thiếu tiền thì làm dự án hoàn vốn nhanh trước.", "colloquial"], ["钱少了就靠人，让试点店长当教练。", "Less money, more people: pilot managers become coaches.", "Ít tiền thì dựa vào người, để cửa hàng trưởng thí điểm làm huấn luyện viên.", "direct"]],
          },
          {
            npc: ["资源减半，目标不变，你接不接？", "Half the resources, same target: do you accept?", "Nguồn lực giảm một nửa, mục tiêu giữ nguyên, bạn có nhận không?"],
            ok: ["压力下还能想清楚，我们决定录用你。正式通知刘总会发给你。", "Clear thinking under pressure. We've decided to hire you; Ms Liu will send the formal offer.", "Dưới áp lực vẫn nghĩ rõ ràng, chúng tôi quyết định tuyển bạn. Thông báo chính thức chị Lưu sẽ gửi."],
            say: [["我接受挑战，但会如实说明：在此条件下更现实的目标是百分之九。", "I accept the challenge but, to be candid, 9% is the realistic target under these conditions.", "Tôi nhận thử thách, nhưng sẽ nói thật: trong điều kiện này mục tiêu thực tế hơn là chín phần trăm.", "formal"], ["我想先了解削减的原因，再调整项目顺序。", "I'd like to understand the cut first, then reorder the projects.", "Tôi muốn hiểu lý do cắt giảm trước, rồi điều chỉnh thứ tự dự án.", "polite"], ["接，我会用团队的经验补上资源的缺口。", "Yes; I'll fill the resource gap with the team's experience.", "Nhận, tôi sẽ dùng kinh nghiệm của đội bù khoảng trống nguồn lực.", "warm"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["最终录用与职业选择", "The final offer and your career choice", "Tuyển dụng cuối cùng và lựa chọn nghề nghiệp"],
    summary: ["The formal offer arrives. Check pay and contract terms, define your authority, settle the last disagreement, weigh a rival offer with a friend, decide, and prepare for day one.", "Thư mời chính thức đến. Kiểm tra lương và điều khoản hợp đồng, xác định quyền hạn, giải quyết bất đồng cuối, cùng bạn cân nhắc một lời mời khác, quyết định và chuẩn bị cho ngày đầu tiên."],
    events: [
      {
        id: "e16",
        title: ["收到正式录用通知", "The formal offer letter", "Nhận thư mời tuyển dụng chính thức"],
        bg: "rj_hr_room",
        npc: LIU,
        hot: H("rj_hr_room", "offer", "contract", "pay"),
        opts: [
          ["谢谢刘总！我会仔细阅读每一条。我注意到汇报对象写的是张总，管辖范围是八家店，这跟我们谈的一致。", "Thank you, Ms Liu! I'll read every clause. I see the reporting line is to 张总 and the scope is eight stores, which matches what we discussed.", "Cảm ơn chị Lưu! Tôi sẽ đọc kỹ từng điều. Tôi để ý cấp báo cáo ghi là 张总, phạm vi quản lý tám cửa hàng, khớp với những gì chúng ta đã bàn.", true, ["Thank, then check the letter against what was agreed (跟我们谈的一致).", "Cảm ơn, rồi đối chiếu thư mời với những gì đã thỏa thuận."]],
          ["请问这份通知的有效期是多久？我需要在什么时间之前回复？", "How long is this offer valid? By when do I need to reply?", "Xin hỏi thư mời này có hiệu lực bao lâu? Tôi cần trả lời trước khi nào?"],
          ["我注意到年薪写的是十三薪，第十三个月是固定的还是跟绩效挂钩？", "I see the package is thirteen months' pay. Is the thirteenth month guaranteed or tied to performance?", "Tôi để ý lương năm ghi là mười ba tháng, tháng thứ mười ba là cố định hay gắn với hiệu suất?"],
        ],
        wrong: [
          ["不用看了，直接签吧。", "No need to read; I'll just sign.", "Không cần xem, ký luôn đi."],
          ["通知书上的内容和面试说的不一样也没关系。", "It doesn't matter if the letter differs from what was said in interviews.", "Nội dung thư mời khác với lúc phỏng vấn nói cũng không sao."],
        ],
        v: [
          { npc: ["恭喜！这是区域运营副经理的正式录用通知，请你仔细看一下。", "Congratulations! Here's the formal offer for Deputy Regional Operations Manager; please read it carefully.", "Chúc mừng! Đây là thư mời chính thức vị trí phó quản lý vận hành khu vực, mời bạn xem kỹ."], ok: ["对，内容和面试时谈的一致。有效期五个工作日，第十三薪是固定的。", "Yes, it matches the interviews. It's valid for five working days, and the thirteenth month is guaranteed.", "Đúng, nội dung khớp với lúc phỏng vấn. Hiệu lực năm ngày làm việc, lương tháng thứ mười ba là cố định."] },
          {
            npc: ["通知书你都看过了吗？有什么问题吗？", "Have you read the letter? Any questions?", "Thư mời bạn xem hết chưa? Có vấn đề gì không?"],
            ok: ["对，内容和面试时谈的一致。有效期五个工作日，第十三薪是固定的。", "Yes, it matches the interviews. It's valid for five working days, and the thirteenth month is guaranteed.", "Đúng, nội dung khớp với lúc phỏng vấn. Hiệu lực năm ngày làm việc, lương tháng thứ mười ba là cố định."],
            say: [["汇报给张总、管八家店，跟谈的一样，谢谢您。", "Report to 张总, eight stores: just as agreed. Thank you.", "Báo cáo cho 张总, quản tám cửa hàng, đúng như đã bàn, cảm ơn chị.", "detailed"], ["这个通知多久之内要回复？", "How soon do I need to reply?", "Thư này trong bao lâu phải trả lời?", "direct"], ["第十三个月工资是固定发的吗？", "Is the thirteenth month paid regardless?", "Lương tháng mười ba là phát cố định à?", "colloquial"]],
          },
          {
            npc: ["这是最终版本了。你确认一下有没有遗漏。", "This is the final version. Check nothing's missing.", "Đây là bản cuối cùng. Bạn xác nhận xem có thiếu gì không."],
            ok: ["对，内容和面试时谈的一致。有效期五个工作日，第十三薪是固定的。", "Yes, it matches the interviews. It's valid for five working days, and the thirteenth month is guaranteed.", "Đúng, nội dung khớp với lúc phỏng vấn. Hiệu lực năm ngày làm việc, lương tháng thứ mười ba là cố định."],
            say: [["职位、汇报关系与管辖范围均与面试时的约定相符。", "Title, reporting line and scope all match what was agreed in interviews.", "Chức danh, quan hệ báo cáo và phạm vi quản lý đều khớp với thỏa thuận khi phỏng vấn.", "formal"], ["想确认一下这份通知的有效期。", "I'd like to confirm the offer's validity period.", "Muốn xác nhận thời hạn hiệu lực của thư mời này.", "polite"], ["十三薪的发放条件能再说明一下吗？", "Could you clarify the conditions for the thirteenth month?", "Điều kiện chi trả lương tháng mười ba có thể giải thích thêm không?", "warm"]],
          },
        ],
      },
      {
        id: "e17",
        title: ["核实薪酬与合同条款", "Verify pay and contract terms", "Xác minh lương và điều khoản hợp đồng"],
        bg: "rj_hr_room",
        npc: LIU,
        hot: H("rj_hr_room", "contract", "pay", "handbook"),
        opts: [
          ["我想确认三点：试用期是三个月，期间工资是不是全额；五险一金按实际工资基数缴纳；劳动合同是三年期的固定期限合同。", "I'd like to confirm three points: probation is three months, at full pay; social insurance and housing fund are paid on actual salary; the employment contract is a three-year fixed term.", "Tôi muốn xác nhận ba điểm: thử việc ba tháng, trong thời gian đó lương có đủ không; năm loại bảo hiểm và quỹ nhà ở đóng theo mức lương thực tế; hợp đồng lao động là hợp đồng có thời hạn ba năm.", true, ["List the three legal essentials (试用期, 五险一金基数, 合同期限) and confirm each explicitly.", "Liệt kê ba yếu tố pháp lý thiết yếu và xác nhận từng cái rõ ràng."]],
          ["竞业限制条款的范围和补偿是怎么规定的？", "What's the scope of the non-compete clause, and how is it compensated?", "Điều khoản hạn chế cạnh tranh quy định phạm vi và bồi thường thế nào?"],
          ["我之前的年假天数可以延续吗？还是重新计算？", "Does my existing annual-leave entitlement carry over, or is it recalculated?", "Số ngày phép năm trước đây của tôi có được kế thừa không, hay tính lại?"],
        ],
        wrong: [
          ["合同条款都是格式化的，我不用看。", "Contract terms are boilerplate; I don't need to read them.", "Điều khoản hợp đồng đều theo mẫu, tôi không cần xem."],
          ["五险一金我不要了，直接发现金吧。", "Skip the social insurance and housing fund; just pay me cash.", "Bảo hiểm và quỹ nhà ở tôi không cần, trả tiền mặt luôn đi."],
        ],
        v: [
          { npc: ["这是劳动合同。签之前，你还有什么要核实的？", "Here's the employment contract. Anything to verify before signing?", "Đây là hợp đồng lao động. Trước khi ký, bạn còn gì cần xác minh?"], ok: ["都对。内部晋升试用期按规定是三个月、全额发放；年假按工龄延续。", "All correct. Internal promotion probation is three months at full pay as required; annual leave carries over with service.", "Đều đúng. Thử việc khi thăng chức nội bộ theo quy định là ba tháng, trả đủ; phép năm kế thừa theo thâm niên."] },
          {
            npc: ["合同里你最想确认的是哪几条？", "Which contract clauses do you most want to confirm?", "Trong hợp đồng bạn muốn xác nhận nhất là những điều nào?"],
            ok: ["都对。内部晋升试用期按规定是三个月、全额发放；年假按工龄延续。", "All correct. Internal promotion probation is three months at full pay as required; annual leave carries over with service.", "Đều đúng. Thử việc khi thăng chức nội bộ theo quy định là ba tháng, trả đủ; phép năm kế thừa theo thâm niên."],
            say: [["试用期三个月全额、五险一金按实际工资、合同三年固定期限，对吗？", "Three months' probation at full pay, insurance on actual salary, three-year fixed term, right?", "Thử việc ba tháng đủ lương, bảo hiểm theo lương thực tế, hợp đồng ba năm có thời hạn, đúng không?", "detailed"], ["竞业限制管多大范围？有补偿吗？", "How wide is the non-compete? Is it compensated?", "Hạn chế cạnh tranh phạm vi bao rộng? Có bồi thường không?", "direct"], ["我原来的年假能接着算吗？", "Does my old leave carry on?", "Phép năm cũ của tôi có được tính tiếp không?", "colloquial"]],
          },
          {
            npc: ["关于试用期和社保，你还有疑问吗？", "Any questions on probation and social insurance?", "Về thử việc và bảo hiểm xã hội, bạn còn thắc mắc không?"],
            ok: ["都对。内部晋升试用期按规定是三个月、全额发放；年假按工龄延续。", "All correct. Internal promotion probation is three months at full pay as required; annual leave carries over with service.", "Đều đúng. Thử việc khi thăng chức nội bộ theo quy định là ba tháng, trả đủ; phép năm kế thừa theo thâm niên."],
            say: [["请确认试用期薪资、社保缴纳基数以及合同期限。", "Please confirm probation pay, the social-insurance base and the contract term.", "Xin xác nhận lương thử việc, mức nền đóng bảo hiểm và thời hạn hợp đồng.", "formal"], ["我想了解一下竞业限制的具体规定。", "I'd like the specifics of the non-compete.", "Tôi muốn tìm hiểu quy định cụ thể về hạn chế cạnh tranh.", "polite"], ["年假这块想跟您确认一下。", "I'd like to check the annual leave with you.", "Phần phép năm muốn xác nhận với chị.", "warm"]],
          },
        ],
      },
      {
        id: "e18",
        title: ["讨论岗位权限", "Define your authority", "Thảo luận quyền hạn vị trí"],
        bg: "rj_hr_room",
        npc: LIU,
        hot: H("rj_hr_room", "handbook", "contract", "checklist"),
        opts: [
          ["我想明确三项权限：五万元以内的费用审批、店长的绩效评分，以及门店商品组合的调整权。这三项直接关系到战略能不能落地。", "I'd like three powers defined: approving spend up to 50,000, rating store managers' performance, and adjusting each store's product mix. All three decide whether the strategy can actually land.", "Tôi muốn làm rõ ba quyền hạn: phê duyệt chi phí trong năm vạn, chấm điểm hiệu suất cửa hàng trưởng, và quyền điều chỉnh tổ hợp hàng hóa của cửa hàng. Ba điều này trực tiếp quyết định chiến lược có thực hiện được không.", true, ["Tie each power to the strategy (直接关系到…落地): authority asked for a reason, not for status.", "Gắn mỗi quyền hạn với chiến lược: xin quyền vì lý do, không vì địa vị."]],
          ["人事任免方面，我是有建议权还是决定权？", "On appointments and dismissals, do I have the right to recommend or to decide?", "Về bổ nhiệm và miễn nhiệm nhân sự, tôi có quyền đề xuất hay quyền quyết định?"],
          ["如果遇到紧急情况，我能不能先处理、后报备？", "In an emergency, may I act first and report afterwards?", "Nếu gặp tình huống khẩn cấp, tôi có thể xử lý trước, báo cáo sau không?"],
        ],
        wrong: [
          ["我要所有事情都由我一个人说了算。", "I want to decide everything single-handedly.", "Tôi muốn mọi việc đều do một mình tôi quyết."],
          ["权限无所谓，有事我都问张总。", "Authority doesn't matter; I'll ask 张总 about everything.", "Quyền hạn không quan trọng, có việc gì tôi đều hỏi 张总."],
        ],
        v: [
          { npc: ["关于这个岗位的权限，你有什么想确认的？", "Anything you'd like to confirm about this role's authority?", "Về quyền hạn của vị trí này, bạn có gì muốn xác nhận?"], ok: ["合理，这三项都会写进岗位说明书。人事任免你有建议权，紧急情况可以先处理后报备。", "Reasonable; all three go into the job description. On appointments you can recommend, and in emergencies you may act first and report after.", "Hợp lý, ba điều này đều sẽ ghi vào bản mô tả công việc. Về nhân sự bạn có quyền đề xuất, tình huống khẩn cấp có thể xử lý trước báo cáo sau."] },
          {
            npc: ["你需要哪些权限才能把战略做下去？", "What authority do you need to carry the strategy through?", "Bạn cần những quyền hạn nào để thực hiện chiến lược?"],
            ok: ["合理，这三项都会写进岗位说明书。人事任免你有建议权，紧急情况可以先处理后报备。", "Reasonable; all three go into the job description. On appointments you can recommend, and in emergencies you may act first and report after.", "Hợp lý, ba điều này đều sẽ ghi vào bản mô tả công việc. Về nhân sự bạn có quyền đề xuất, tình huống khẩn cấp có thể xử lý trước báo cáo sau."],
            say: [["五万以内批费用、给店长打绩效、调商品组合，这三个最关键。", "Approve up to 50,000, rate managers, adjust the mix: those three matter most.", "Duyệt chi trong năm vạn, chấm hiệu suất cửa hàng trưởng, chỉnh tổ hợp hàng, ba cái này then chốt nhất.", "detailed"], ["用人我能拍板，还是只能提建议？", "Can I decide on people, or only recommend?", "Dùng người tôi được quyết, hay chỉ được đề xuất?", "colloquial"], ["紧急的时候能先办后报吗？", "In emergencies, can I act first and report later?", "Lúc khẩn cấp có thể làm trước báo sau không?", "direct"]],
          },
          {
            npc: ["权限太大，总部会担心；太小，你做不了事。你怎么看？", "Too much authority worries HQ; too little and you can't get things done. Your view?", "Quyền quá lớn tổng bộ lo, quá nhỏ bạn làm không được việc. Bạn thấy sao?"],
            ok: ["合理，这三项都会写进岗位说明书。人事任免你有建议权，紧急情况可以先处理后报备。", "Reasonable; all three go into the job description. On appointments you can recommend, and in emergencies you may act first and report after.", "Hợp lý, ba điều này đều sẽ ghi vào bản mô tả công việc. Về nhân sự bạn có quyền đề xuất, tình huống khẩn cấp có thể xử lý trước báo cáo sau."],
            say: [["权限应与战略落地所需相匹配，我只申请三项关键权限。", "Authority should match what the strategy needs; I'm asking for just three key powers.", "Quyền hạn nên tương xứng với yêu cầu thực hiện chiến lược, tôi chỉ xin ba quyền then chốt.", "formal"], ["人事方面有建议权，我觉得就够了。", "A right to recommend on staffing is enough for me.", "Về nhân sự có quyền đề xuất, tôi thấy là đủ.", "polite"], ["只要紧急时能先处理，其他都按流程来。", "As long as I can act in emergencies, the rest follows procedure.", "Chỉ cần lúc khẩn cấp được xử lý trước, còn lại theo quy trình.", "warm"]],
          },
        ],
      },
      {
        id: "e19",
        title: ["面对最后的谈判分歧", "The last disagreement", "Đối mặt bất đồng đàm phán cuối cùng"],
        bg: "rj_hr_room",
        npc: LIU,
        hot: H("rj_hr_room", "rota", "contract", "offer"),
        recall: [{ when: "cand:pref=balance", npc: ["我知道你一直很重视工作和生活的平衡。但这个岗位每周要出差两天，还要兼管佛山两家店，你怎么看？", "I know you've always valued work-life balance. But this role means two days' travel a week, plus overseeing two Foshan stores. What do you think?", "Tôi biết bạn luôn coi trọng cân bằng công việc – cuộc sống. Nhưng vị trí này mỗi tuần đi công tác hai ngày, còn kiêm quản hai cửa hàng Phật Sơn, bạn thấy sao?"] }],
        opts: [
          ["我理解佛山店需要人管，但一下子从八家加到十家，战略的效果会被稀释。我建议佛山两家店半年后再并入，先让广州的方案跑起来。", "I understand Foshan needs oversight, but jumping from eight stores to ten will dilute the strategy. I suggest folding in the two Foshan stores after six months, once the Guangzhou plan is running.", "Tôi hiểu Phật Sơn cần người quản, nhưng đột ngột từ tám lên mười cửa hàng sẽ làm loãng hiệu quả chiến lược. Tôi đề nghị sáu tháng sau mới sáp nhập hai cửa hàng Phật Sơn, để phương án Quảng Châu chạy trước.", true, ["Agree with the need, object to the timing, offer a sequenced alternative: a classic senior counter.", "Đồng ý nhu cầu, phản đối thời điểm, đưa phương án theo trình tự: cách phản đề nghị kinh điển."]],
          ["每周出差两天我可以接受，但希望出差期间的交通和住宿按公司标准报销，并且周末不安排出差。", "Two travel days a week is fine, provided travel and lodging are reimbursed to company standard and no travel is scheduled at weekends.", "Đi công tác hai ngày mỗi tuần tôi chấp nhận, nhưng mong chi phí đi lại và ở được hoàn theo tiêu chuẩn công ty, và cuối tuần không xếp công tác."],
          ["如果范围扩大，我希望配一名区域助理，否则精力确实顾不过来。", "If the scope grows, I'd like a regional assistant; otherwise I really can't stretch that far.", "Nếu phạm vi mở rộng, tôi mong được bố trí một trợ lý khu vực, nếu không sức lực thật sự không lo xuể."],
        ],
        wrong: [
          ["加两家店？那我不干了。", "Two more stores? Then I quit.", "Thêm hai cửa hàng? Vậy tôi không làm nữa."],
          ["多少家店都行，出差多少天都没问题，不用写进合同。", "Any number of stores, any amount of travel; no need to write it down.", "Bao nhiêu cửa hàng cũng được, công tác bao nhiêu ngày cũng không sao, không cần ghi vào hợp đồng."],
        ],
        v: [
          { npc: ["最后一个问题：公司希望你同时兼管佛山两家店，每周出差两天。你能接受吗？", "One last issue: the company would like you also to oversee two Foshan stores, with two days' travel a week. Can you accept?", "Vấn đề cuối: công ty mong bạn đồng thời kiêm quản hai cửa hàng Phật Sơn, mỗi tuần công tác hai ngày. Bạn chấp nhận được không?"], ok: ["我向张总反映。佛山半年后并入、配一名助理，出差按标准报销，你看可以吗？", "I'll take it to 张总. Foshan joins after six months, you get an assistant, and travel is reimbursed to standard. Does that work?", "Tôi phản ánh với 张总. Phật Sơn sáp nhập sau sáu tháng, bố trí một trợ lý, công tác hoàn phí theo tiêu chuẩn, bạn thấy được không?"] },
          {
            npc: ["工作范围扩大是领导的意思，你有什么想法？", "The broader scope is management's wish. What do you think?", "Mở rộng phạm vi công việc là ý của lãnh đạo, bạn có suy nghĩ gì?"],
            ok: ["我向张总反映。佛山半年后并入、配一名助理，出差按标准报销，你看可以吗？", "I'll take it to 张总. Foshan joins after six months, you get an assistant, and travel is reimbursed to standard. Does that work?", "Tôi phản ánh với 张总. Phật Sơn sáp nhập sau sáu tháng, bố trí một trợ lý, công tác hoàn phí theo tiêu chuẩn, bạn thấy được không?"],
            say: [["佛山能不能半年后再并进来？先把广州做起来。", "Could Foshan join after six months? Let's get Guangzhou going first.", "Phật Sơn có thể sáu tháng sau mới sáp nhập không? Làm Quảng Châu trước đã.", "colloquial"], ["出差可以，报销按标准，周末别排。", "Travel's fine: standard reimbursement, no weekends.", "Công tác được, hoàn phí theo tiêu chuẩn, cuối tuần đừng xếp.", "direct"], ["范围大了的话，需要配一个区域助理。", "With a bigger scope I'd need a regional assistant.", "Phạm vi lớn rồi thì cần bố trí một trợ lý khu vực.", "detailed"]],
          },
          {
            npc: ["如果领导坚持现在就加两家店呢？", "What if management insists on adding the two stores now?", "Nếu lãnh đạo kiên quyết thêm hai cửa hàng ngay bây giờ thì sao?"],
            ok: ["我向张总反映。佛山半年后并入、配一名助理，出差按标准报销，你看可以吗？", "I'll take it to 张总. Foshan joins after six months, you get an assistant, and travel is reimbursed to standard. Does that work?", "Tôi phản ánh với 张总. Phật Sơn sáp nhập sau sáu tháng, bố trí một trợ lý, công tác hoàn phí theo tiêu chuẩn, bạn thấy được không?"],
            say: [["那我希望调整目标或时间表，避免战略效果被稀释。", "Then I'd ask to adjust the target or timeline so the strategy isn't diluted.", "Vậy tôi mong điều chỉnh mục tiêu hoặc lịch trình, tránh hiệu quả chiến lược bị loãng.", "formal"], ["可以接受，但请把出差和报销的标准写清楚。", "I can accept, but please spell out travel and reimbursement standards.", "Có thể chấp nhận, nhưng xin ghi rõ tiêu chuẩn công tác và hoàn phí.", "polite"], ["那就请给我配个助理，我会尽全力。", "Then please give me an assistant and I'll give it everything.", "Vậy xin bố trí cho tôi một trợ lý, tôi sẽ dốc hết sức.", "warm"]],
          },
        ],
      },
      {
        id: "e20",
        title: ["比较不同职业机会", "Compare two career options", "So sánh các cơ hội nghề nghiệp"],
        bg: "rj_home",
        npc: FRIEND,
        hot: H("rj_home", "laptop", "notes", "tea"),
        opts: [
          ["那家便利店给的钱多两成，但只是管单个片区的运营，没有团队，也没有战略权。星禾这边能完整地做一次区域战略，这个经验更值钱。", "The convenience chain pays 20% more, but it's just running one patch's operations, no team and no strategic authority. At 星禾 I'd get to run a full regional strategy; that experience is worth more.", "Chuỗi cửa hàng tiện lợi kia trả cao hơn hai phần mười, nhưng chỉ quản vận hành một khu, không có đội, cũng không có quyền chiến lược. Bên 星禾 được làm trọn một chiến lược khu vực, kinh nghiệm đó giá trị hơn.", true, ["Compare on more than pay (钱多 vs 团队、战略权、经验): a mature career trade-off.", "So sánh không chỉ lương (tiền nhiều vs đội, quyền chiến lược, kinh nghiệm): đánh đổi nghề nghiệp chín chắn."]],
          ["我列了一张表：薪资、成长空间、团队、稳定性和生活节奏，星禾在四项上更好。", "I drew up a table: pay, growth, team, stability and pace of life. 星禾 wins on four of them.", "Mình lập một bảng: lương, không gian phát triển, đội ngũ, ổn định và nhịp sống, 星禾 tốt hơn ở bốn mục."],
          ["钱多固然好，但我在星禾已经有了信任和人脉，换地方要从零开始。", "More money is nice, but at 星禾 I've built trust and relationships; moving means starting from zero.", "Tiền nhiều dĩ nhiên tốt, nhưng ở 星禾 mình đã có niềm tin và quan hệ, đổi chỗ phải bắt đầu từ con số không."],
        ],
        wrong: [
          ["哪家钱多就去哪家，别的都不重要。", "Go wherever pays more; nothing else matters.", "Chỗ nào nhiều tiền thì đi chỗ đó, khác không quan trọng."],
          ["两家都不去了，我想休息三年。", "Neither; I want three years off.", "Cả hai đều không đi, mình muốn nghỉ ba năm."],
        ],
        v: [
          { npc: ["听说另一家连锁便利店也给了你offer，工资还高两成？你怎么选？", "I hear another convenience chain made you an offer too, at 20% more? How will you choose?", "Nghe nói một chuỗi cửa hàng tiện lợi khác cũng đưa offer cho bạn, lương còn cao hơn hai phần mười? Bạn chọn thế nào?"], ok: ["你想得很清楚，不只是看钱。", "You've thought it through; it's not just about money.", "Bạn nghĩ rất rõ ràng, không chỉ nhìn tiền."] },
          {
            npc: ["两个offer摆在面前，你最纠结的是什么？", "Two offers in front of you: what's the hardest part?", "Hai offer trước mặt, bạn băn khoăn nhất điều gì?"],
            ok: ["你想得很清楚，不只是看钱。", "You've thought it through; it's not just about money.", "Bạn nghĩ rất rõ ràng, không chỉ nhìn tiền."],
            say: [["那边钱多，但没团队没战略权；星禾能完整做一次区域战略。", "They pay more but there's no team or strategic say; 星禾 lets me run a full regional strategy.", "Bên kia nhiều tiền, nhưng không đội, không quyền chiến lược; 星禾 cho mình làm trọn một chiến lược khu vực.", "detailed"], ["我做了张表，五项里星禾赢四项。", "I made a table; 星禾 wins four of five.", "Mình làm một bảng, năm mục 星禾 thắng bốn.", "direct"], ["在星禾大家都信任我，换地方得从头来。", "At 星禾 everyone trusts me; elsewhere I'd start over.", "Ở 星禾 mọi người tin mình, đổi chỗ phải làm lại từ đầu.", "colloquial"]],
          },
          {
            npc: ["多两成的工资，你真的不心动吗？", "Twenty percent more pay: you're really not tempted?", "Lương cao hơn hai phần mười, bạn thật sự không động lòng à?"],
            ok: ["你想得很清楚，不只是看钱。", "You've thought it through; it's not just about money.", "Bạn nghĩ rất rõ ràng, không chỉ nhìn tiền."],
            say: [["心动，但从长期看，完整的区域战略经验回报更高。", "Tempted, but long term, full regional-strategy experience pays more.", "Có động lòng, nhưng về lâu dài kinh nghiệm chiến lược khu vực trọn vẹn đáng giá hơn.", "formal"], ["综合比较下来，星禾还是更适合我。", "All things compared, 星禾 still suits me better.", "So sánh tổng thể, 星禾 vẫn hợp với mình hơn.", "polite"], ["心动啊，可是在星禾建立的信任是钱买不到的。", "Sure, but the trust I've built at 星禾 can't be bought.", "Động lòng chứ, nhưng niềm tin xây ở 星禾 thì tiền không mua được.", "warm"]],
          },
        ],
      },
      {
        id: "e21",
        title: ["做出职业决定", "Make your career decision", "Đưa ra quyết định nghề nghiệp"],
        bg: "rj_home",
        npc: FRIEND,
        hot: H("rj_home", "laptop", "calendar", "resume"),
        mem: { 0: { cand: { decision: "accept" } }, 1: { cand: { decision: "confirm" } }, 2: { cand: { decision: "negotiate" } } },
        opts: [
          ["我决定接受星禾的offer，今天就给刘总正式回复，同时礼貌地回绝另一家。", "I've decided to accept 星禾's offer. I'll reply formally to Ms Liu today and politely decline the other company.", "Mình quyết định nhận offer của 星禾, hôm nay trả lời chính thức chị Lưu, đồng thời lịch sự từ chối bên kia.", true, ["A decision plus two clean actions: formal acceptance and a courteous decline.", "Một quyết định kèm hai hành động gọn: nhận chính thức và từ chối lịch sự."]],
          ["我会接受，但要等合同里写清楚佛山的安排和助理的配置，再签字。", "I'll accept, but I'll sign only once the contract spells out the Foshan arrangement and the assistant.", "Mình sẽ nhận, nhưng đợi hợp đồng ghi rõ sắp xếp Phật Sơn và việc bố trí trợ lý rồi mới ký."],
          ["我会再跟刘总争取一下培训预算，谈妥了就接受。", "I'll push Ms Liu once more on a training budget, and accept once that's agreed.", "Mình sẽ tranh thủ thêm với chị Lưu về ngân sách đào tạo, bàn xong thì nhận."],
        ],
        replies: {
          0: ["果断！记得回绝的时候客气点，行业很小。", "Decisive! Be gracious when you decline; it's a small industry.", "Quyết đoán! Nhớ từ chối khéo một chút, ngành này nhỏ lắm."],
          1: ["稳妥，口头答应的不算，白纸黑字才算。", "Sensible: a verbal yes doesn't count; black and white does.", "Chắc chắn, đồng ý miệng không tính, giấy trắng mực đen mới tính."],
          2: ["可以争取，不过别拖太久，有效期只有五天。", "Worth asking, but don't drag it out; the offer's only valid five days.", "Có thể tranh thủ, nhưng đừng kéo dài, hiệu lực chỉ năm ngày thôi."],
        },
        wrong: [
          ["我决定两家都答应，到时候再说。", "I'll accept both and sort it out later.", "Mình quyết nhận cả hai, đến lúc đó tính."],
          ["我不回复，让他们自己猜。", "I won't reply; let them guess.", "Mình không trả lời, để họ tự đoán."],
        ],
        v: [
          { npc: ["想好了吗？你的决定是什么？", "Have you decided? What's your decision?", "Nghĩ kỹ chưa? Quyết định của bạn là gì?"], ok: ["恭喜你，区域副经理！", "Congratulations, deputy regional manager!", "Chúc mừng bạn, phó quản lý khu vực!"] },
          {
            npc: ["有效期快到了，今天得给个答复吧？", "The offer's about to expire; you need to answer today, right?", "Hiệu lực sắp hết, hôm nay phải trả lời rồi nhỉ?"],
            ok: ["恭喜你，区域副经理！", "Congratulations, deputy regional manager!", "Chúc mừng bạn, phó quản lý khu vực!"],
            say: [["接！今天就回刘总，也客气地回绝另一家。", "Accepting! I'll tell Ms Liu today and politely turn down the other.", "Nhận! Hôm nay trả lời chị Lưu, cũng từ chối khéo bên kia.", "warm"], ["接，但等合同把佛山和助理写清楚再签。", "Accepting, but I'll sign once the contract covers Foshan and the assistant.", "Nhận, nhưng đợi hợp đồng ghi rõ Phật Sơn và trợ lý mới ký.", "detailed"], ["我再争取一下培训预算，谈好就接。", "One more push on the training budget, then I accept.", "Mình tranh thủ thêm ngân sách đào tạo, bàn xong là nhận.", "colloquial"]],
          },
          {
            npc: ["最后怎么定的？说给我听听。", "So what did you settle on? Tell me.", "Cuối cùng chốt thế nào? Kể mình nghe."],
            ok: ["恭喜你，区域副经理！", "Congratulations, deputy regional manager!", "Chúc mừng bạn, phó quản lý khu vực!"],
            say: [["我正式接受星禾的录用，并会得体地回复另一家公司。", "I'm formally accepting 星禾's offer and will reply graciously to the other company.", "Mình chính thức nhận lời mời của 星禾, và sẽ trả lời bên kia một cách đúng mực.", "formal"], ["定了，前提是合同条款都写到位。", "Decided, provided the contract terms are all in place.", "Chốt rồi, với điều kiện các điều khoản hợp đồng ghi đầy đủ.", "direct"], ["基本定了，就差培训预算再确认一下。", "Pretty much decided; just the training budget to confirm.", "Gần như chốt rồi, chỉ còn xác nhận ngân sách đào tạo.", "polite"]],
          },
        ],
      },
      {
        id: "e22",
        title: ["完成入职准备", "Get ready for day one", "Hoàn tất chuẩn bị nhận việc"],
        bg: "rj_reception",
        npc: LIU,
        hot: H("rj_reception", "badge", "desk", "register"),
        recall: [{ when: "cand:decision=confirm", npc: ["合同已经按你的要求把佛山安排和助理写进去了，你也签好了。我们来确认一下入职的事。", "The contract now includes the Foshan arrangement and the assistant, as you asked, and you've signed it. Let's confirm onboarding.", "Hợp đồng đã ghi sắp xếp Phật Sơn và trợ lý theo yêu cầu của bạn, bạn cũng đã ký rồi. Chúng ta xác nhận việc nhận chức nhé."] }],
        opts: [
          ["下周一九点我先到总部报到，带好身份证、学历证明和离任交接表。上午参加管理层入职培训，下午跟张总开第一次区域会。", "I'll report to HQ at nine next Monday with my ID, degree certificate and handover form. Morning: leadership induction; afternoon: my first regional meeting with 张总.", "Thứ Hai tuần sau chín giờ tôi đến tổng bộ trình diện, mang theo căn cước, giấy chứng nhận học vấn và bảng bàn giao. Buổi sáng dự đào tạo nhận chức cho cấp quản lý, buổi chiều họp khu vực lần đầu với 张总.", true, ["Repeat the plan back (date, documents, agenda): the professional way to confirm logistics.", "Nhắc lại kế hoạch (ngày, giấy tờ, lịch): cách chuyên nghiệp để xác nhận hậu cần."]],
          ["我想在入职前一周先去八家店各走一遍，这样第一次开会就有具体的问题可以讨论。", "I'd like to walk through all eight stores in the week before I start, so the first meeting has concrete issues to discuss.", "Tôi muốn trong tuần trước khi nhận chức đi một vòng tám cửa hàng, như vậy buổi họp đầu có vấn đề cụ thể để thảo luận."],
          ["我原来门店的交接会在周五前完成，接任的副店长我已经带了一个月。", "My handover at my current store will be done by Friday; I've been coaching the incoming manager for a month.", "Việc bàn giao ở cửa hàng hiện tại sẽ xong trước thứ Sáu, người kế nhiệm tôi đã kèm một tháng rồi."],
        ],
        wrong: [
          ["入职的事不急，我想先休息一个月。", "No rush to start; I'd like a month off first.", "Nhận việc không vội, tôi muốn nghỉ một tháng trước."],
          ["报到那天我可能不来，到时候再说吧。", "I may not show up on reporting day; we'll see.", "Hôm trình diện có thể tôi không đến, đến lúc đó tính."],
        ],
        v: [
          { npc: ["欢迎加入区域管理团队！入职日期定在下周一，我们确认一下需要准备什么。", "Welcome to the regional leadership team! Your start date is next Monday; let's confirm what you need to prepare.", "Chào mừng gia nhập đội quản lý khu vực! Ngày nhận việc định vào thứ Hai tuần sau, chúng ta xác nhận cần chuẩn bị gì."], ok: ["完全正确。这是你的新工牌，欢迎上任！", "Exactly right. Here's your new staff badge. Welcome aboard!", "Hoàn toàn chính xác. Đây là thẻ nhân viên mới của bạn, chào mừng nhậm chức!"] },
          {
            npc: ["上任第一天，你打算怎么安排？", "How will you plan your first day?", "Ngày đầu nhậm chức, bạn định sắp xếp thế nào?"],
            ok: ["完全正确。这是你的新工牌，欢迎上任！", "Exactly right. Here's your new staff badge. Welcome aboard!", "Hoàn toàn chính xác. Đây là thẻ nhân viên mới của bạn, chào mừng nhậm chức!"],
            say: [["周一九点到总部，带证件和交接表，上午培训，下午跟张总开会。", "HQ at nine Monday with documents and handover form; training in the morning, meeting 张总 in the afternoon.", "Chín giờ thứ Hai đến tổng bộ, mang giấy tờ và bảng bàn giao, sáng đào tạo, chiều họp với 张总.", "detailed"], ["入职前我先把八家店都走一遍。", "Before starting, I'll walk all eight stores.", "Trước khi nhận việc tôi đi một vòng tám cửa hàng.", "direct"], ["原来店的交接周五前搞定，接班的人我带了一个月了。", "Handover's done by Friday; I've coached my successor for a month.", "Bàn giao cửa hàng cũ xong trước thứ Sáu, người kế nhiệm tôi kèm một tháng rồi.", "colloquial"]],
          },
          {
            npc: ["入职前还有什么需要我们配合的吗？", "Anything else we can help with before you start?", "Trước khi nhận việc còn gì cần chúng tôi phối hợp không?"],
            ok: ["完全正确。这是你的新工牌，欢迎上任！", "Exactly right. Here's your new staff badge. Welcome aboard!", "Hoàn toàn chính xác. Đây là thẻ nhân viên mới của bạn, chào mừng nhậm chức!"],
            say: [["我会按时报到并备齐材料，请确认入职培训和首次区域会议的安排。", "I'll report on time with all documents; please confirm the induction and first regional meeting.", "Tôi sẽ trình diện đúng giờ và mang đủ giấy tờ, xin xác nhận lịch đào tạo nhận chức và buổi họp khu vực đầu tiên.", "formal"], ["能不能帮我安排一下入职前走访八家店？", "Could you arrange for me to visit the eight stores before I start?", "Có thể giúp tôi sắp xếp đi thăm tám cửa hàng trước khi nhận việc không?", "polite"], ["不用了，交接已经准备好了，谢谢您一路的帮助！", "Nothing, thanks; the handover's ready. Thank you for all your help along the way!", "Không cần đâu, bàn giao đã chuẩn bị xong, cảm ơn chị đã giúp đỡ suốt chặng đường!", "warm"]],
          },
        ],
      },
    ],
  },
];
