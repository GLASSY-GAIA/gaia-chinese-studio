import type { ArcSrc } from "@/data/story/author";
import { CHEN, H, WANG, ZHANG } from "../world";

/**
 * HSK 7 · 理解职场沟通中的潜台词. Two years later: the trainee is now an assistant store manager and
 * sits the management-track interview for 门店店长. Questions carry subtext; answers need stance,
 * hedging and a clear line of reasoning.
 */
export const RJ_HSK7: ArcSrc[] = [
  {
    id: "arc1",
    title: ["不只是回答问题", "More than answering questions", "Không chỉ là trả lời câu hỏi"],
    summary: ["Two years on, now an assistant store manager, you face 张总 and 王经理 for the store-manager track. Every question has a second meaning.", "Hai năm sau, đã là cửa hàng phó, bạn gặp 张总 và 王经理 cho lộ trình cửa hàng trưởng. Câu hỏi nào cũng có hàm ý."],
    events: [
      {
        id: "e1",
        title: ["为什么选择零售行业", "Why retail?", "Vì sao chọn ngành bán lẻ"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "skyline", "table"),
        remember: { cand: { experience: "store2y" } },
        recall: [{ when: "cand:goal=analyst", npc: ["两年前你说想做数据分析，现在却来面店长。说实话，你为什么还留在零售一线？", "Two years ago you wanted to be an analyst; now you're interviewing for store manager. Honestly, why stay on the retail front line?", "Hai năm trước bạn nói muốn làm phân tích số liệu, giờ lại phỏng vấn cửa hàng trưởng. Nói thật, vì sao bạn vẫn ở tuyến đầu bán lẻ?"] }],
        opts: [
          ["这两年在门店轮岗，我发现零售的魅力在于每个决定都能马上在顾客身上得到验证，这种反馈很真实。", "Rotating through stores these two years, I found retail's appeal is that every decision is tested on customers right away; the feedback is real.", "Hai năm luân chuyển ở cửa hàng, tôi nhận ra sức hút của bán lẻ là mỗi quyết định đều được kiểm chứng ngay trên khách hàng; phản hồi rất thật.", true, ["Root the motive in lived experience (这两年…我发现…), not in slogans.", "Đặt động cơ vào trải nghiệm thật (hai năm qua… tôi nhận ra…), không phải khẩu hiệu."]],
          ["说实话，一开始是机会合适；做下来以后，才真正喜欢上和人打交道的工作。", "Honestly, at first the opportunity just fitted; only after doing it did I come to love working with people.", "Nói thật, ban đầu là vì cơ hội phù hợp; làm rồi mới thật sự thích công việc tiếp xúc với con người."],
          ["零售是离消费者最近的行业，看得懂门店，才看得懂生意。", "Retail is the industry closest to consumers; understand the store and you understand the business.", "Bán lẻ là ngành gần người tiêu dùng nhất; hiểu cửa hàng mới hiểu kinh doanh."],
        ],
        wrong: [
          ["因为零售工作很轻松，不需要动脑子。", "Because retail is easy and needs no thinking.", "Vì bán lẻ nhẹ nhàng, không cần động não."],
          ["其实我也不知道，别的行业不要我。", "I don't really know; no other industry would have me.", "Thật ra tôi cũng không biết, ngành khác không nhận tôi."],
        ],
        v: [
          { npc: ["你做了两年副店长，为什么还选择零售，而不是转行？", "Two years as assistant manager: why stay in retail rather than switch?", "Làm cửa hàng phó hai năm, vì sao vẫn chọn bán lẻ chứ không chuyển ngành?"], ok: ["有真实的体会，不是背出来的答案。", "Real experience, not a memorised answer.", "Có trải nghiệm thật, không phải câu trả lời học thuộc."] },
          {
            npc: ["很多年轻人做两年零售就走了，你凭什么留下来？", "Lots of young people leave retail after two years. What keeps you here?", "Nhiều người trẻ làm bán lẻ hai năm là đi, điều gì giữ bạn ở lại?"],
            ok: ["有真实的体会，不是背出来的答案。", "Real experience, not a memorised answer.", "Có trải nghiệm thật, không phải câu trả lời học thuộc."],
            say: [["门店的每个决定第二天就能看到结果，这种即时反馈让我上瘾。", "Every store decision shows results the next day; that instant feedback hooks me.", "Mỗi quyết định ở cửa hàng hôm sau đã thấy kết quả, phản hồi tức thì đó khiến tôi mê.", "detailed"], ["一开始是碰巧，后来是真喜欢跟顾客、同事打交道。", "Chance at first; then I genuinely came to enjoy dealing with customers and colleagues.", "Ban đầu là tình cờ, sau thì thật sự thích làm việc với khách và đồng nghiệp.", "colloquial"], ["想懂生意，就得先懂门店。", "To understand the business, first understand the store.", "Muốn hiểu kinh doanh thì phải hiểu cửa hàng trước.", "direct"]],
          },
          {
            npc: ["换个问法：零售行业到底吸引你什么？", "Put another way: what actually draws you to retail?", "Hỏi cách khác: rốt cuộc ngành bán lẻ hấp dẫn bạn ở điểm nào?"],
            ok: ["有真实的体会，不是背出来的答案。", "Real experience, not a memorised answer.", "Có trải nghiệm thật, không phải câu trả lời học thuộc."],
            say: [["吸引我的是决策和结果之间的距离很短，对错一目了然。", "What draws me is how short the gap is between decision and result; right or wrong is plain to see.", "Điều hấp dẫn tôi là khoảng cách giữa quyết định và kết quả rất ngắn, đúng sai rõ ràng.", "formal"], ["我喜欢人，零售每天都在跟人打交道。", "I like people, and retail is people every day.", "Tôi thích con người, bán lẻ ngày nào cũng làm việc với người.", "warm"], ["它离消费者最近，这是别的行业比不了的。", "It's closest to consumers; no other industry matches that.", "Nó gần người tiêu dùng nhất, ngành khác không sánh được.", "polite"]],
          },
        ],
      },
      {
        id: "e2",
        title: ["你怎么看待基层工作", "How do you see frontline work?", "Bạn nhìn nhận công việc cơ sở thế nào"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "map", "dashboard", "folder"),
        opts: [
          ["基层工作不是过渡，而是管理的基础。我当过收银、理过货，所以排班的时候更知道哪里会卡住。", "Frontline work isn't a stopover; it's the foundation of management. I've run the till and stocked shelves, so when I plan shifts I know where things jam.", "Công việc cơ sở không phải chặng chuyển tiếp mà là nền tảng của quản lý. Tôi từng thu ngân, xếp hàng, nên khi xếp ca biết chỗ nào sẽ tắc.", true, ["不是…而是… reframes the question; a concrete example (收银、理货→排班) proves it.", "不是…而是… đổi khung câu hỏi; ví dụ cụ thể chứng minh điều đó."]],
          ["没有一线经验的管理者，很难让员工信服。", "A manager without frontline experience struggles to win staff's trust.", "Người quản lý không có kinh nghiệm tuyến đầu khó khiến nhân viên phục."],
          ["我当了店长也会定期站收银台，这样才能听到顾客真实的声音。", "Even as store manager I'd work the till regularly; it's how you hear customers' real voice.", "Làm cửa hàng trưởng tôi vẫn định kỳ đứng quầy thu ngân, như vậy mới nghe được tiếng nói thật của khách."],
        ],
        wrong: [
          ["基层工作就是浪费时间，越快离开越好。", "Frontline work is a waste of time; leave as fast as you can.", "Công việc cơ sở là lãng phí thời gian, rời càng nhanh càng tốt."],
          ["当了店长以后，基层的事都跟我没关系了。", "Once I'm store manager, frontline matters are none of my business.", "Làm cửa hàng trưởng rồi thì chuyện cơ sở không liên quan đến tôi nữa."],
        ],
        v: [
          { npc: ["有人觉得基层工作只是跳板，你怎么看？", "Some see frontline work as just a springboard. Your view?", "Có người cho công việc cơ sở chỉ là bàn đạp, bạn thấy sao?"], ok: ["这个回答有分量，说明你没有看不起一线。", "That answer has weight: you don't look down on the front line.", "Câu trả lời có trọng lượng, cho thấy bạn không coi thường tuyến đầu."] },
          {
            npc: ["当了店长，你还会去收银台吗？", "As store manager, would you still go to the till?", "Làm cửa hàng trưởng rồi, bạn còn ra quầy thu ngân không?"],
            ok: ["这个回答有分量，说明你没有看不起一线。", "That answer has weight: you don't look down on the front line.", "Câu trả lời có trọng lượng, cho thấy bạn không coi thường tuyến đầu."],
            say: [["会。收银、理货我都做过，知道一线哪里最容易出问题。", "Yes. I've done till and stocking; I know where the front line breaks first.", "Có. Thu ngân, xếp hàng tôi đều làm rồi, biết tuyến đầu chỗ nào dễ có vấn đề nhất.", "detailed"], ["没站过一线的店长，员工不服。", "Staff don't respect a manager who's never worked the floor.", "Cửa hàng trưởng chưa đứng tuyến đầu thì nhân viên không phục.", "colloquial"], ["会定期去，那是听顾客声音最直接的地方。", "Regularly: it's the most direct place to hear customers.", "Có, định kỳ, đó là nơi nghe khách trực tiếp nhất.", "direct"]],
          },
          {
            npc: ["你觉得基层经历对管理有什么价值？", "What value does frontline experience bring to management?", "Theo bạn kinh nghiệm cơ sở có giá trị gì với quản lý?"],
            ok: ["这个回答有分量，说明你没有看不起一线。", "That answer has weight: you don't look down on the front line.", "Câu trả lời có trọng lượng, cho thấy bạn không coi thường tuyến đầu."],
            say: [["它是管理的地基，决定了排班、流程是不是落得了地。", "It's management's foundation: it decides whether rotas and processes actually work on the ground.", "Nó là nền móng của quản lý, quyết định việc xếp ca, quy trình có thực hiện được không.", "formal"], ["有了一线经验，说话才有人听。", "With frontline experience, people actually listen to you.", "Có kinh nghiệm tuyến đầu, nói mới có người nghe.", "warm"], ["它让我离顾客的真实需求更近。", "It keeps me closer to what customers really need.", "Nó giúp tôi gần nhu cầu thật của khách hơn.", "polite"]],
          },
        ],
      },
      {
        id: "e3",
        title: ["如何理解公司的企业文化", "Understanding the company culture", "Hiểu văn hóa doanh nghiệp"],
        bg: "rj_boardroom",
        npc: WANG,
        hot: H("rj_boardroom", "skyline", "table", "mic"),
        opts: [
          ["“顾客第一、数据说话”不只是口号。比如上次调整陈列，我们先看数据，再问顾客，最后才拍板。", "'Customer first, let data speak' isn't just a slogan. When we last changed a display, we looked at the data, asked customers, and only then decided.", "“Khách hàng trên hết, để số liệu lên tiếng” không chỉ là khẩu hiệu. Lần trước đổi trưng bày, chúng tôi xem số liệu, hỏi khách, cuối cùng mới quyết.", true, ["Quote the value, then show it in action (比如…先…再…最后…).", "Trích giá trị, rồi cho thấy nó trong hành động (ví dụ… trước… rồi… cuối cùng…)."]],
          ["我理解的文化是：问题可以讲，但要带着方案讲。", "The culture as I understand it: you can raise problems, but bring a solution.", "Văn hóa tôi hiểu là: có thể nêu vấn đề, nhưng phải kèm phương án."],
          ["文化体现在细节上，比如新员工第一天有没有人带。", "Culture shows in the details, like whether a new hire has a buddy on day one.", "Văn hóa thể hiện ở chi tiết, ví dụ nhân viên mới ngày đầu có người kèm không."],
        ],
        wrong: [
          ["企业文化就是墙上的标语，没有实际意义。", "Company culture is slogans on the wall, nothing more.", "Văn hóa doanh nghiệp là khẩu hiệu trên tường, không có ý nghĩa thực tế."],
          ["文化就是老板说什么就是什么。", "Culture is whatever the boss says.", "Văn hóa là sếp nói gì thì là nấy."],
        ],
        v: [
          { npc: ["你在星禾两年了，怎么理解我们的企业文化？", "Two years at 星禾: how do you understand our culture?", "Hai năm ở 星禾, bạn hiểu văn hóa doanh nghiệp của chúng tôi thế nào?"], ok: ["能讲出具体做法，说明你真的认同。", "You can name concrete practice; you really buy into it.", "Nêu được cách làm cụ thể, cho thấy bạn thật sự đồng tình."] },
          {
            npc: ["我们的价值观，在你的门店里是怎么体现的？", "How do our values show up in your store?", "Giá trị của chúng tôi thể hiện thế nào ở cửa hàng của bạn?"],
            ok: ["能讲出具体做法，说明你真的认同。", "You can name concrete practice; you really buy into it.", "Nêu được cách làm cụ thể, cho thấy bạn thật sự đồng tình."],
            say: [["调陈列前，我们先看销售数据，再听顾客意见，然后才决定。", "Before changing displays we check the sales data, then listen to customers, then decide.", "Trước khi đổi trưng bày, chúng tôi xem số liệu bán hàng, nghe ý kiến khách rồi mới quyết.", "detailed"], ["发现问题可以说，但得带个办法来。", "Spot a problem, say so, but bring a fix.", "Thấy vấn đề thì cứ nói, nhưng phải mang theo cách giải quyết.", "colloquial"], ["新人第一天就有师傅带，这就是文化。", "New hires get a mentor on day one; that's culture.", "Người mới ngày đầu đã có người kèm, đó chính là văn hóa.", "direct"]],
          },
          {
            npc: ["如果有人说“企业文化都是空话”，你怎么回应？", "If someone says 'company culture is all hot air', how do you respond?", "Nếu ai đó nói “văn hóa doanh nghiệp toàn lời suông”, bạn đáp thế nào?"],
            ok: ["能讲出具体做法，说明你真的认同。", "You can name concrete practice; you really buy into it.", "Nêu được cách làm cụ thể, cho thấy bạn thật sự đồng tình."],
            say: [["我会举例说明，数据说话在我们店是真实的决策流程。", "I'd give an example: letting data speak is our store's real decision process.", "Tôi sẽ đưa ví dụ: để số liệu lên tiếng là quy trình ra quyết định thật ở cửa hàng chúng tôi.", "formal"], ["空不空，看遇到问题时大家敢不敢说。", "Whether it's hot air shows when problems come up: do people dare speak?", "Có suông hay không, xem khi có vấn đề mọi người có dám nói không.", "warm"], ["我会请他看看我们怎么带新员工。", "I'd invite them to see how we onboard new staff.", "Tôi sẽ mời họ xem chúng tôi kèm nhân viên mới thế nào.", "polite"]],
          },
        ],
      },
      {
        id: "e4",
        title: ["你最大的职业风险是什么", "Your biggest career risk", "Rủi ro nghề nghiệp lớn nhất của bạn"],
        bg: "rj_boardroom",
        npc: WANG,
        hot: H("rj_boardroom", "folder", "table", "dashboard"),
        recall: [
          { when: "cand:weakness=pace", npc: ["两年前你说自己做事节奏偏慢。当了店长，节奏慢可是大问题。你最大的职业风险是什么？", "Two years ago you said you worked slowly. For a store manager, slowness is a real problem. What's your biggest career risk?", "Hai năm trước bạn nói mình làm việc chậm. Làm cửa hàng trưởng, chậm là vấn đề lớn. Rủi ro nghề nghiệp lớn nhất của bạn là gì?"] },
          { when: "cand:weakness=speaking", npc: ["你以前说过当众讲话会紧张。店长每天开早会，这一点现在怎么样？你最大的职业风险是什么？", "You once said public speaking made you nervous. A store manager runs a briefing every morning; how is that now? What's your biggest career risk?", "Bạn từng nói nói trước đám đông thì căng thẳng. Cửa hàng trưởng ngày nào cũng họp sáng, giờ thế nào rồi? Rủi ro nghề nghiệp lớn nhất của bạn là gì?"] },
        ],
        opts: [
          ["我最大的风险是习惯了执行，还没真正独立承担过一家店的盈亏。所以我主动申请代理过店长两个月，补这块短板。", "My biggest risk is being used to executing without ever owning a store's P&L. So I asked to act as store manager for two months to close that gap.", "Rủi ro lớn nhất của tôi là quen thực thi, chưa thực sự tự gánh lãi lỗ của một cửa hàng. Vì vậy tôi chủ động xin làm quyền cửa hàng trưởng hai tháng để bù điểm yếu này.", true, ["Name a real risk, then the action already taken (所以我主动…): honest and reassuring.", "Nêu rủi ro thật, rồi hành động đã làm (vì vậy tôi chủ động…): thật thà và trấn an."]],
          ["我有时候太想把每件事都做好，不太会放手给团队。现在我在练习授权。", "Sometimes I want everything perfect and don't delegate well. I'm practising delegation now.", "Đôi khi tôi muốn việc gì cũng làm thật tốt, chưa biết buông cho đội. Giờ tôi đang tập ủy quyền."],
          ["我的风险是对线上业务了解还不够，正在跟电商部门的同事学习。", "My risk is not knowing enough about online business; I'm learning from the e-commerce team.", "Rủi ro của tôi là hiểu chưa đủ về kinh doanh online, đang học từ đồng nghiệp bộ phận thương mại điện tử."],
        ],
        wrong: [
          ["我没有任何风险，我是完美的候选人。", "I have no risks at all; I'm the perfect candidate.", "Tôi không có rủi ro nào, tôi là ứng viên hoàn hảo."],
          ["最大的风险是你们不录用我。", "The biggest risk is you not hiring me.", "Rủi ro lớn nhất là các anh không tuyển tôi."],
        ],
        v: [
          { npc: ["坦白说，你觉得自己最大的职业风险是什么？", "Frankly, what's your biggest career risk?", "Nói thẳng, bạn thấy rủi ro nghề nghiệp lớn nhất của mình là gì?"], ok: ["敢说短板，也在补，这比完美的答案可信。", "You admit the gap and you're fixing it: more credible than a perfect answer.", "Dám nói điểm yếu và đang bù, đáng tin hơn câu trả lời hoàn hảo."] },
          {
            npc: ["如果让你当店长，哪方面最可能出问题？", "If you were store manager, where would things most likely go wrong?", "Nếu bạn làm cửa hàng trưởng, mặt nào dễ có vấn đề nhất?"],
            ok: ["敢说短板，也在补，这比完美的答案可信。", "You admit the gap and you're fixing it: more credible than a perfect answer.", "Dám nói điểm yếu và đang bù, đáng tin hơn câu trả lời hoàn hảo."],
            say: [["独立对一家店的盈亏负责，我经验还不够，所以申请了代理店长。", "Owning a store's P&L alone: I lack experience, so I applied to be acting manager.", "Tự chịu trách nhiệm lãi lỗ một cửa hàng tôi còn thiếu kinh nghiệm, nên đã xin làm quyền cửa hàng trưởng.", "detailed"], ["我不太会放手，正在学着把事情交给团队。", "I don't let go easily; I'm learning to hand things to the team.", "Tôi chưa biết buông, đang tập giao việc cho đội.", "colloquial"], ["线上这块我还弱，在跟电商同事学。", "Online is still my weak spot; I'm learning from e-commerce colleagues.", "Mảng online tôi còn yếu, đang học đồng nghiệp thương mại điện tử.", "direct"]],
          },
          {
            npc: ["有什么事情是你担心自己做不好的？", "Is there anything you worry you won't do well?", "Có việc gì bạn lo mình làm không tốt không?"],
            ok: ["敢说短板，也在补，这比完美的答案可信。", "You admit the gap and you're fixing it: more credible than a perfect answer.", "Dám nói điểm yếu và đang bù, đáng tin hơn câu trả lời hoàn hảo."],
            say: [["我担心盈亏管理经验不足，已经通过代理店长在弥补。", "I worry about limited P&L experience; acting as manager is how I'm making up for it.", "Tôi lo thiếu kinh nghiệm quản lý lãi lỗ, đã bù bằng việc làm quyền cửa hàng trưởng.", "formal"], ["我怕自己什么都想管，累了自己也耽误团队。", "I worry I'll try to control everything, wear myself out and hold the team back.", "Tôi sợ mình việc gì cũng muốn quản, mệt mình mà còn làm chậm đội.", "warm"], ["对线上运营的理解还不够深，我会继续补课。", "My grasp of online operations isn't deep yet; I'll keep studying.", "Hiểu biết về vận hành online chưa sâu, tôi sẽ tiếp tục học bù.", "polite"]],
          },
        ],
      },
      {
        id: "e5",
        title: ["如何面对不确定性", "Facing uncertainty", "Đối mặt với sự bất định"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "dashboard", "map", "projector"),
        opts: [
          ["我会把不确定的事分成可控和不可控两类：可控的先做好预案，不可控的设好观察指标，及时调整。", "I'd split uncertainty into what I control and what I don't: contingency plans for the first, watch-metrics for the second, and adjust quickly.", "Tôi chia sự bất định thành hai loại kiểm soát được và không kiểm soát được: loại đầu có phương án dự phòng, loại sau đặt chỉ số theo dõi, điều chỉnh kịp thời.", true, ["可控/不可控 is a mature frame; 预案 and 观察指标 make it actionable.", "可控/不可控 là khung trưởng thành; 预案 và 观察指标 làm nó khả thi."]],
          ["去年商场装修，客流掉了三成，我们靠社群团购撑过了那三个月。", "Last year the mall renovated and traffic fell 30%; community group-buying carried us through those three months.", "Năm ngoái trung tâm thương mại sửa chữa, lượng khách giảm ba phần mười, chúng tôi nhờ mua chung theo cộng đồng mà trụ qua ba tháng đó."],
          ["不确定的时候，先稳住团队，大家心里有底，执行才不会乱。", "In uncertain times, steady the team first; when people feel secure, execution doesn't fall apart.", "Lúc bất định, trước hết giữ vững đội ngũ; mọi người yên tâm thì thực thi mới không loạn."],
        ],
        wrong: [
          ["不确定的事情就别管它，等它自己过去。", "Ignore uncertainty and wait for it to pass.", "Chuyện bất định thì kệ nó, đợi nó tự qua."],
          ["我只做百分之百确定的事。", "I only do things that are 100% certain.", "Tôi chỉ làm việc chắc chắn trăm phần trăm."],
        ],
        v: [
          { npc: ["市场变化越来越快，你怎么面对不确定性？", "The market's changing faster and faster. How do you handle uncertainty?", "Thị trường thay đổi ngày càng nhanh, bạn đối mặt với bất định thế nào?"], ok: ["有方法，也有经历，我听明白了。", "A method and the experience behind it; understood.", "Có phương pháp, có trải nghiệm, tôi hiểu rồi."] },
          {
            npc: ["遇到计划之外的情况，你一般怎么处理？", "When something unplanned happens, what do you usually do?", "Gặp tình huống ngoài kế hoạch, bạn thường xử lý thế nào?"],
            ok: ["有方法，也有经历，我听明白了。", "A method and the experience behind it; understood.", "Có phương pháp, có trải nghiệm, tôi hiểu rồi."],
            say: [["先分清能控制的和不能控制的，前者做预案，后者盯指标。", "Separate what I can control from what I can't: plans for the first, metrics for the second.", "Trước tách cái kiểm soát được và không được, cái trước làm phương án, cái sau theo dõi chỉ số.", "detailed"], ["商场装修那次，客流少了三成，我们转做社群团购。", "When the mall renovated and traffic fell 30%, we pivoted to community group-buying.", "Lần trung tâm sửa chữa, khách giảm ba phần mười, chúng tôi chuyển sang mua chung cộng đồng.", "colloquial"], ["先稳住人心，再说别的。", "Steady people's nerves first; everything else after.", "Giữ vững lòng người trước, rồi tính chuyện khác.", "direct"]],
          },
          {
            npc: ["没有标准答案的时候，你靠什么做决定？", "When there's no right answer, what do you base decisions on?", "Khi không có đáp án chuẩn, bạn dựa vào gì để quyết định?"],
            ok: ["有方法，也有经历，我听明白了。", "A method and the experience behind it; understood.", "Có phương pháp, có trải nghiệm, tôi hiểu rồi."],
            say: [["靠一个框架：区分可控与不可控，设定调整的触发点。", "On a framework: split controllable from not, and set triggers for adjusting.", "Dựa vào một khung: phân biệt kiểm soát được và không, đặt điểm kích hoạt điều chỉnh.", "formal"], ["靠经验，比如装修期间我们怎么保住了销售。", "On experience, like how we held sales during the renovation.", "Dựa vào kinh nghiệm, ví dụ cách chúng tôi giữ doanh số trong lúc sửa chữa.", "polite"], ["靠团队，大家稳了，决定才执行得下去。", "On the team: when they're steady, decisions get carried out.", "Dựa vào đội ngũ, mọi người vững thì quyết định mới thực hiện được.", "warm"]],
          },
        ],
      },
      {
        id: "e6",
        title: ["你有什么问题想问我们", "Any questions for us?", "Bạn có câu hỏi gì cho chúng tôi"],
        bg: "rj_boardroom",
        npc: ZHANG,
        hot: H("rj_boardroom", "table", "folder", "skyline"),
        opts: [
          ["如果我成为店长，您希望我第一年最优先解决的是什么？", "If I become store manager, what would you want me to fix first in year one?", "Nếu tôi làm cửa hàng trưởng, anh mong năm đầu tôi ưu tiên giải quyết điều gì nhất?", true, ["Asking for the director's priority shows you think about his goals, not only yours.", "Hỏi ưu tiên của giám đốc cho thấy bạn nghĩ đến mục tiêu của ông, không chỉ của mình."]],
          ["公司对新店长的考核周期和支持机制是怎样的？", "What's the review cycle for new store managers, and what support is there?", "Chu kỳ đánh giá và cơ chế hỗ trợ cho cửa hàng trưởng mới thế nào?"],
          ["您觉得一个优秀的店长和一个普通店长，最大的差别在哪里？", "What do you see as the biggest difference between an excellent store manager and an average one?", "Theo anh, khác biệt lớn nhất giữa cửa hàng trưởng xuất sắc và bình thường là gì?"],
        ],
        wrong: [
          ["没有问题，我什么都知道了。", "No questions; I know everything.", "Không có câu hỏi, tôi biết hết rồi."],
          ["请问店长每天几点可以下班？", "What time can a store manager leave each day?", "Xin hỏi cửa hàng trưởng mỗi ngày mấy giờ được về?"],
        ],
        v: [
          { npc: ["好，今天差不多了。你有什么问题想问我们？", "Right, that's about it for today. Any questions for us?", "Được, hôm nay gần xong rồi. Bạn có câu hỏi gì cho chúng tôi?"], ok: ["好问题，说明你已经在想上任以后的事了。", "Good question: you're already thinking past the job offer.", "Câu hỏi hay, cho thấy bạn đã nghĩ chuyện sau khi nhậm chức."] },
          {
            npc: ["轮到你了，想了解什么都可以问。", "Your turn; ask whatever you'd like.", "Đến lượt bạn, muốn tìm hiểu gì cứ hỏi."],
            ok: ["好问题，说明你已经在想上任以后的事了。", "Good question: you're already thinking past the job offer.", "Câu hỏi hay, cho thấy bạn đã nghĩ chuyện sau khi nhậm chức."],
            say: [["第一年，您最希望新店长解决哪个问题？", "In year one, which problem do you most want a new manager to solve?", "Năm đầu, anh mong cửa hàng trưởng mới giải quyết vấn đề nào nhất?", "direct"], ["新店长多久考核一次？公司会给什么支持？", "How often are new managers reviewed? What support does the company give?", "Cửa hàng trưởng mới bao lâu đánh giá một lần? Công ty hỗ trợ gì?", "colloquial"], ["想听听您眼中好店长和普通店长的区别。", "I'd like to hear what separates a good manager from an average one, in your eyes.", "Muốn nghe anh nói khác biệt giữa cửa hàng trưởng giỏi và bình thường.", "warm"]],
          },
          {
            npc: ["最后，你想问我们什么？", "Finally, what would you like to ask us?", "Cuối cùng, bạn muốn hỏi chúng tôi điều gì?"],
            ok: ["好问题，说明你已经在想上任以后的事了。", "Good question: you're already thinking past the job offer.", "Câu hỏi hay, cho thấy bạn đã nghĩ chuyện sau khi nhậm chức."],
            say: [["请问您对新任店长第一年的核心期望是什么？", "What's your core expectation of a new manager in year one?", "Xin hỏi kỳ vọng cốt lõi của anh với cửa hàng trưởng mới trong năm đầu là gì?", "formal"], ["我想了解新店长的考核方式和配套支持。", "I'd like to know how new managers are assessed and supported.", "Tôi muốn tìm hiểu cách đánh giá và hỗ trợ đi kèm cho cửa hàng trưởng mới.", "detailed"], ["在您看来，优秀店长最关键的能力是什么？", "In your view, what's the key ability of an excellent manager?", "Theo anh, năng lực then chốt nhất của cửa hàng trưởng xuất sắc là gì?", "polite"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["管理理念与现实之间的冲突", "When principles meet reality", "Xung đột giữa lý niệm quản lý và thực tế"],
    summary: ["In the meeting room the panel tests your judgement under tension: experience versus efficiency, targets versus people, a boss who disagrees, an unreasonable request.", "Trong phòng họp, hội đồng thử phán đoán của bạn khi có căng thẳng: trải nghiệm hay hiệu quả, chỉ tiêu hay con người, cấp trên bất đồng, yêu cầu vô lý."],
    events: [
      {
        id: "e7",
        title: ["顾客体验还是运营效率", "Experience or efficiency?", "Trải nghiệm khách hay hiệu quả vận hành"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "planogram", "laptop", "board"),
        opts: [
          ["我不认为这是二选一。高峰时段优先效率，比如多开收银台；平时优先体验，比如导购主动服务。", "I don't see it as either-or. At peak times efficiency comes first, like opening more tills; off-peak, experience, like proactive floor service.", "Tôi không cho đây là chọn một trong hai. Giờ cao điểm ưu tiên hiệu quả, như mở thêm quầy thu ngân; lúc bình thường ưu tiên trải nghiệm, như nhân viên chủ động phục vụ.", true, ["Refuse the false choice (我不认为这是二选一), then split by time with examples.", "Bác bỏ lựa chọn giả (không phải chọn một), rồi phân theo thời điểm kèm ví dụ."]],
          ["效率是体验的一部分，排队太久本身就是坏体验。", "Efficiency is part of experience; queuing too long is itself a bad experience.", "Hiệu quả là một phần của trải nghiệm, xếp hàng quá lâu bản thân đã là trải nghiệm tệ."],
          ["要看门店定位：社区店重效率，旗舰店重体验。", "It depends on the store's positioning: community stores prize efficiency, flagships prize experience.", "Phải xem định vị cửa hàng: cửa hàng khu dân cư trọng hiệu quả, cửa hàng flagship trọng trải nghiệm."],
        ],
        wrong: [
          ["顾客体验不重要，省钱最重要。", "Customer experience doesn't matter; saving money does.", "Trải nghiệm khách không quan trọng, tiết kiệm tiền mới quan trọng."],
          ["效率不重要，每个顾客都要服务一个小时。", "Efficiency doesn't matter; serve every customer for an hour.", "Hiệu quả không quan trọng, mỗi khách phục vụ một tiếng."],
        ],
        v: [
          { npc: ["人手有限，顾客体验和运营效率只能保一个，你选哪个？", "Staff are limited; you can protect only experience or efficiency. Which?", "Nhân lực có hạn, chỉ giữ được trải nghiệm khách hoặc hiệu quả vận hành, bạn chọn cái nào?"], ok: ["没有被题目带着走，这点我欣赏。", "You didn't let the question box you in; I like that.", "Không bị câu hỏi dắt mũi, điểm này tôi đánh giá cao."] },
          {
            npc: ["总部要求减少人力成本，可顾客希望有人服务，你怎么平衡？", "HQ wants lower labour costs, but customers want service. How do you balance it?", "Tổng bộ yêu cầu giảm chi phí nhân lực, nhưng khách muốn có người phục vụ, bạn cân bằng thế nào?"],
            ok: ["没有被题目带着走，这点我欣赏。", "You didn't let the question box you in; I like that.", "Không bị câu hỏi dắt mũi, điểm này tôi đánh giá cao."],
            say: [["按时段分：高峰保效率，平峰保体验。", "Split by time: efficiency at peak, experience off-peak.", "Chia theo khung giờ: cao điểm giữ hiệu quả, thấp điểm giữ trải nghiệm.", "direct"], ["排长队本身就是差体验，所以提效率也是在提体验。", "Long queues are bad experience, so raising efficiency raises experience too.", "Xếp hàng dài vốn là trải nghiệm tệ, nên nâng hiệu quả cũng là nâng trải nghiệm.", "detailed"], ["看店的定位，社区店和旗舰店做法不一样。", "Depends on the store's role; community and flagship stores differ.", "Tùy định vị cửa hàng, cửa hàng khu dân cư và flagship làm khác nhau.", "colloquial"]],
          },
          {
            npc: ["体验和效率有矛盾的时候，你的原则是什么？", "When experience and efficiency clash, what's your principle?", "Khi trải nghiệm và hiệu quả mâu thuẫn, nguyên tắc của bạn là gì?"],
            ok: ["没有被题目带着走，这点我欣赏。", "You didn't let the question box you in; I like that.", "Không bị câu hỏi dắt mũi, điểm này tôi đánh giá cao."],
            say: [["我的原则是分时段、分场景地取舍，而不是一刀切。", "My principle: trade off by time and situation, not one rule for everything.", "Nguyên tắc của tôi là đánh đổi theo khung giờ và tình huống, không cào bằng.", "formal"], ["顾客最讨厌等，效率本身就是服务。", "Customers hate waiting most; efficiency is itself service.", "Khách ghét chờ nhất, hiệu quả chính là phục vụ.", "warm"], ["先明确门店定位，原则自然就清楚了。", "Pin down the store's positioning and the principle follows.", "Xác định rõ định vị cửa hàng, nguyên tắc tự khắc rõ.", "polite"]],
          },
        ],
      },
      {
        id: "e8",
        title: ["销售目标与员工压力", "Targets versus staff pressure", "Chỉ tiêu doanh số và áp lực nhân viên"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "laptop", "notes", "calc"),
        opts: [
          ["目标我会接，但会把它拆成每周、每个班组能做到的小目标，并且跟员工说清楚为什么。", "I'd accept the target, but break it into weekly, per-team goals people can reach, and explain the why.", "Chỉ tiêu tôi sẽ nhận, nhưng chia thành mục tiêu nhỏ mỗi tuần, mỗi tổ làm được, và nói rõ với nhân viên vì sao.", true, ["接 + 拆 + 说清楚为什么: accept, decompose, explain. Pressure drops when goals feel reachable.", "Nhận + chia nhỏ + giải thích: áp lực giảm khi mục tiêu trông khả thi."]],
          ["如果目标确实不合理，我会带着数据去跟上级沟通，而不是把压力全压到员工身上。", "If the target is genuinely unreasonable, I'd take data to my manager rather than push all the pressure onto staff.", "Nếu chỉ tiêu thật sự bất hợp lý, tôi sẽ mang số liệu trao đổi với cấp trên, chứ không dồn hết áp lực lên nhân viên."],
          ["压力大的时候，我会多关注员工的情绪，比如轮流安排休息。", "When pressure's high, I watch staff morale, for example by rotating breaks.", "Khi áp lực lớn, tôi chú ý cảm xúc nhân viên hơn, ví dụ sắp xếp nghỉ luân phiên."],
        ],
        wrong: [
          ["完不成目标就扣工资，员工自然会努力。", "Dock pay if targets are missed; staff will try harder.", "Không đạt chỉ tiêu thì trừ lương, nhân viên tự khắc cố gắng."],
          ["目标太高我就不管了，完成多少算多少。", "If the target's too high I'll ignore it; whatever we hit, we hit.", "Chỉ tiêu cao quá thì kệ, đạt bao nhiêu hay bấy nhiêu."],
        ],
        v: [
          { npc: ["总部给的销售目标比去年高百分之二十，员工已经很累了，你怎么办？", "HQ's target is 20% above last year and staff are already exhausted. What do you do?", "Tổng bộ giao chỉ tiêu cao hơn năm ngoái hai mươi phần trăm, nhân viên đã rất mệt, bạn làm sao?"], ok: ["既对上负责，也对下负责，这是店长该有的样子。", "Responsible upward and downward: that's what a store manager should be.", "Vừa có trách nhiệm với cấp trên, vừa với cấp dưới, đó là dáng dấp cửa hàng trưởng."] },
          {
            npc: ["员工跟你抱怨目标太高，你会怎么回应？", "Staff complain to you that the target's too high. How do you respond?", "Nhân viên than với bạn chỉ tiêu quá cao, bạn đáp thế nào?"],
            ok: ["既对上负责，也对下负责，这是店长该有的样子。", "Responsible upward and downward: that's what a store manager should be.", "Vừa có trách nhiệm với cấp trên, vừa với cấp dưới, đó là dáng dấp cửa hàng trưởng."],
            say: [["我会把大目标拆成每周的小目标，再讲清楚为什么要做。", "I'd break the big target into weekly ones and explain why it matters.", "Tôi sẽ chia mục tiêu lớn thành mục tiêu nhỏ theo tuần, rồi giải thích vì sao phải làm.", "detailed"], ["真不合理的话，我拿数据去找上面谈。", "If it's really unreasonable, I'll take the numbers upstairs.", "Nếu thật sự vô lý, tôi mang số liệu lên trên bàn.", "colloquial"], ["先听他们说完，再安排轮休。", "Hear them out, then set up rotating rest.", "Nghe họ nói hết trước, rồi sắp xếp nghỉ luân phiên.", "warm"]],
          },
          {
            npc: ["业绩和人，你更看重哪个？", "Results or people: which matters more to you?", "Thành tích và con người, bạn coi trọng cái nào hơn?"],
            ok: ["既对上负责，也对下负责，这是店长该有的样子。", "Responsible upward and downward: that's what a store manager should be.", "Vừa có trách nhiệm với cấp trên, vừa với cấp dưới, đó là dáng dấp cửa hàng trưởng."],
            say: [["两者都要：目标分解到可执行，同时说明目标的意义。", "Both: make the target executable, and explain what it's for.", "Cả hai: chia mục tiêu thành việc làm được, đồng thời nói rõ ý nghĩa.", "formal"], ["业绩靠人做出来，压垮了人，业绩也没了。", "Results come from people; crush the people and the results go too.", "Thành tích do con người làm ra, đè bẹp con người thì thành tích cũng mất.", "direct"], ["我会用数据跟上级争取合理的目标。", "I'd use data to argue for a reasonable target with my manager.", "Tôi sẽ dùng số liệu để tranh thủ chỉ tiêu hợp lý với cấp trên.", "polite"]],
          },
        ],
      },
      {
        id: "e9",
        title: ["如何处理上级的不同意见", "Disagreeing with your boss", "Xử lý bất đồng với cấp trên"],
        bg: "rj_case_room",
        npc: ZHANG,
        hot: H("rj_case_room", "board", "packet", "laptop"),
        opts: [
          ["我会先确认我是否理解了您的考虑，再用数据说明我的顾虑。如果您最后还是决定这么做，我会全力执行，并设好检查点。", "I'd first check I understand your reasoning, then lay out my concern with data. If you still decide to go ahead, I'll execute fully and set checkpoints.", "Tôi sẽ xác nhận mình hiểu cân nhắc của anh, rồi dùng số liệu nói rõ lo ngại. Nếu cuối cùng anh vẫn quyết làm, tôi sẽ dốc sức thực hiện và đặt các mốc kiểm tra.", true, ["Understand → voice with data → commit (全力执行) with checkpoints: disagree and commit.", "Hiểu → nêu bằng số liệu → cam kết thực hiện có mốc kiểm tra."]],
          ["我会私下找您谈，不会在员工面前反驳您。", "I'd raise it with you privately, never contradict you in front of staff.", "Tôi sẽ gặp riêng anh để trao đổi, không phản bác anh trước mặt nhân viên."],
          ["我会建议先在一家店试点，用结果来说话。", "I'd suggest piloting in one store and letting the results speak.", "Tôi sẽ đề xuất thí điểm ở một cửa hàng trước, để kết quả lên tiếng."],
        ],
        wrong: [
          ["上级说什么我都同意，从不提意见。", "I agree with whatever my boss says and never give input.", "Cấp trên nói gì tôi cũng đồng ý, không bao giờ góp ý."],
          ["我会在群里公开说上级错了。", "I'd announce in the group chat that the boss is wrong.", "Tôi sẽ nói công khai trong nhóm chat là cấp trên sai."],
        ],
        v: [
          { npc: ["如果我让你在所有门店推一个促销，你觉得不合适，你会怎么做？", "If I told you to roll out a promotion in every store and you thought it was wrong, what would you do?", "Nếu tôi bảo bạn đẩy một chương trình khuyến mãi ở mọi cửa hàng mà bạn thấy không hợp, bạn làm gì?"], ok: ["有立场，也懂分寸。", "You have a view and you know where the line is.", "Có lập trường, cũng biết chừng mực."] },
          {
            npc: ["你跟上级看法不一样的时候，一般怎么处理？", "When you see things differently from your manager, how do you usually handle it?", "Khi bạn và cấp trên khác quan điểm, thường xử lý thế nào?"],
            ok: ["有立场，也懂分寸。", "You have a view and you know where the line is.", "Có lập trường, cũng biết chừng mực."],
            say: [["先弄懂他的考虑，再拿数据说我的担心；定了就全力执行。", "Understand his reasons, then use data for my concerns; once decided, execute fully.", "Hiểu cân nhắc của anh ấy trước, rồi dùng số liệu nói lo ngại; đã quyết thì làm hết sức.", "detailed"], ["私下谈，不当着员工的面争。", "Talk privately; never argue in front of staff.", "Nói chuyện riêng, không tranh luận trước mặt nhân viên.", "direct"], ["先找一家店试一试，用结果说话。", "Try it in one store first and let results talk.", "Thử ở một cửa hàng trước, để kết quả nói.", "colloquial"]],
          },
          {
            npc: ["你觉得下属可以跟老板唱反调吗？", "Do you think a subordinate can push back on the boss?", "Bạn nghĩ cấp dưới có thể nói ngược ý sếp không?"],
            ok: ["有立场，也懂分寸。", "You have a view and you know where the line is.", "Có lập trường, cũng biết chừng mực."],
            say: [["可以，但要有依据、讲场合，决定之后要服从并执行。", "Yes, with evidence and in the right setting; once it's decided, comply and execute.", "Được, nhưng phải có căn cứ, đúng hoàn cảnh; quyết rồi thì phải tuân thủ và thực hiện.", "formal"], ["可以，不过要关起门来说。", "Yes, but behind closed doors.", "Được, nhưng phải đóng cửa lại mà nói.", "warm"], ["与其争论，不如试点比较。", "Rather than argue, pilot and compare.", "Thay vì tranh luận, chi bằng thí điểm so sánh.", "polite"]],
          },
        ],
      },
      {
        id: "e10",
        title: ["面对不合理的要求", "An unreasonable request", "Đối mặt với yêu cầu vô lý"],
        bg: "rj_case_room",
        npc: WANG,
        hot: H("rj_case_room", "packet", "notes", "clock"),
        opts: [
          ["我会先肯定他想解决库存的出发点，然后说明临期商品加价违反规定，也伤害顾客信任，再提出打折清货的替代方案。", "I'd acknowledge his aim of clearing stock, explain that marking up near-expiry goods breaks the rules and hurts customer trust, then propose discount clearance instead.", "Tôi sẽ ghi nhận xuất phát điểm muốn giải quyết tồn kho của anh ấy, rồi giải thích tăng giá hàng cận date là vi phạm quy định và tổn hại niềm tin của khách, sau đó đề xuất giảm giá thanh lý thay thế.", true, ["肯定出发点 → 说明底线 → 替代方案: say no without burning the relationship.", "Ghi nhận ý tốt → nêu giới hạn → phương án thay thế: từ chối mà không làm hỏng quan hệ."]],
          ["涉及合规的事，我会明确拒绝，同时向上级的上级报备。", "On compliance matters I'd refuse clearly and report it up the line.", "Chuyện liên quan tuân thủ, tôi sẽ từ chối rõ ràng, đồng thời báo cáo lên cấp cao hơn."],
          ["我会把顾虑写成邮件，留下书面记录，再当面沟通。", "I'd put my concerns in an email for a written record, then discuss face to face.", "Tôi sẽ viết lo ngại thành email để lưu văn bản, rồi trao đổi trực tiếp."],
        ],
        wrong: [
          ["上级让做就做，出了问题是他的责任。", "If the boss says so, do it; any trouble is his fault.", "Cấp trên bảo làm thì làm, có chuyện là trách nhiệm của anh ta."],
          ["我会偷偷改价格，不告诉任何人。", "I'd quietly change the prices and tell no one.", "Tôi sẽ lén đổi giá, không nói với ai."],
        ],
        v: [
          { npc: ["假设区域经理让你把临期商品的价格调高，好把损耗算到别的地方去，你怎么办？", "Suppose an area manager told you to raise prices on near-expiry goods to shift the loss elsewhere. What do you do?", "Giả sử quản lý khu vực bảo bạn tăng giá hàng cận date để chuyển khoản hao hụt đi chỗ khác, bạn làm sao?"], ok: ["守住了底线，也给了出路。", "You held the line and offered a way out.", "Giữ được giới hạn, cũng đưa ra lối thoát."] },
          {
            npc: ["上级的要求明显不合规，你会怎么拒绝？", "Your manager's request is clearly non-compliant. How do you say no?", "Yêu cầu của cấp trên rõ ràng không hợp quy định, bạn từ chối thế nào?"],
            ok: ["守住了底线，也给了出路。", "You held the line and offered a way out.", "Giữ được giới hạn, cũng đưa ra lối thoát."],
            say: [["先认可他想清库存，再讲清违规风险，最后给打折清货的方案。", "Acknowledge he wants stock cleared, explain the compliance risk, then offer discount clearance.", "Ghi nhận anh ấy muốn xả tồn, nói rõ rủi ro vi phạm, cuối cùng đưa phương án giảm giá thanh lý.", "detailed"], ["直接说不行，然后往上报。", "Say no outright, then report upward.", "Nói thẳng là không được, rồi báo lên trên.", "direct"], ["我先发邮件留个底，再当面聊。", "I'd email first to keep a record, then talk in person.", "Tôi gửi email trước để lưu lại, rồi nói trực tiếp.", "colloquial"]],
          },
          {
            npc: ["拒绝上级，你不怕影响自己的发展吗？", "Aren't you afraid that refusing your manager will hurt your career?", "Từ chối cấp trên, bạn không sợ ảnh hưởng sự nghiệp sao?"],
            ok: ["守住了底线，也给了出路。", "You held the line and offered a way out.", "Giữ được giới hạn, cũng đưa ra lối thoát."],
            say: [["合规是底线，我会给出合法的替代方案，让他的目标仍能实现。", "Compliance is the line; I'd offer a lawful alternative so his goal can still be met.", "Tuân thủ là giới hạn, tôi sẽ đưa phương án hợp pháp thay thế để mục tiêu của anh ấy vẫn đạt được.", "formal"], ["怕，但违规的事更怕，我会按程序上报。", "Yes, but breaking rules scares me more; I'd report through proper channels.", "Sợ chứ, nhưng chuyện vi phạm còn đáng sợ hơn, tôi sẽ báo cáo theo quy trình.", "warm"], ["有书面记录，沟通起来也更有底气。", "With a written record, I can discuss it with more confidence.", "Có văn bản lưu lại, trao đổi cũng tự tin hơn.", "polite"]],
          },
        ],
      },
      {
        id: "e11",
        title: ["解释自己的判断", "Explain your judgement", "Giải thích phán đoán của bạn"],
        bg: "rj_case_room",
        npc: ZHANG,
        hot: H("rj_case_room", "laptop", "board", "planogram"),
        opts: [
          ["我砍掉那个促销，是因为它带来的客流大部分只买特价品，毛利率反而下降了两个点。", "I cut that promotion because most of the traffic it brought bought only the deals, and gross margin actually fell two points.", "Tôi cắt chương trình khuyến mãi đó vì phần lớn khách nó kéo đến chỉ mua hàng giảm giá, biên lợi nhuận gộp ngược lại giảm hai điểm.", true, ["是因为… + a hard number: a judgement stands on evidence, not feelings.", "是因为… + con số cụ thể: phán đoán đứng trên bằng chứng, không phải cảm giác."]],
          ["当时我判断错了一半：客流确实涨了，但我低估了对利润的影响，后来及时调整了。", "I was half wrong at the time: traffic did rise, but I underestimated the profit hit, and adjusted in time.", "Lúc đó tôi đoán sai một nửa: khách đúng là tăng, nhưng tôi đánh giá thấp ảnh hưởng tới lợi nhuận, sau đó đã điều chỉnh kịp."],
          ["我的判断依据有三点：会员复购、毛利率和员工的反馈。", "My judgement rested on three things: member repeat rate, margin and staff feedback.", "Phán đoán của tôi dựa trên ba điểm: tỷ lệ mua lại của thành viên, biên lợi nhuận và phản hồi của nhân viên."],
        ],
        wrong: [
          ["我就是感觉不对，没有什么原因。", "It just felt wrong; there's no reason.", "Tôi chỉ cảm thấy không đúng, chẳng có lý do gì."],
          ["是同事让我这么做的，跟我没关系。", "A colleague told me to; it's nothing to do with me.", "Đồng nghiệp bảo tôi làm vậy, không liên quan đến tôi."],
        ],
        v: [
          { npc: ["你代理店长期间取消了一个大促，有人说你太保守。解释一下你的判断。", "As acting manager you cancelled a big promotion; some call you too cautious. Explain your judgement.", "Khi làm quyền cửa hàng trưởng bạn đã hủy một đợt khuyến mãi lớn, có người nói bạn quá bảo thủ. Giải thích phán đoán của bạn."], ok: ["有数据，有反思，说服力就够了。", "Data and reflection: that's persuasive enough.", "Có số liệu, có suy ngẫm, vậy là đủ thuyết phục."] },
          {
            npc: ["那个决定，现在回头看，你觉得对吗？", "Looking back now, was that decision right?", "Quyết định đó giờ nhìn lại, bạn thấy đúng không?"],
            ok: ["有数据，有反思，说服力就够了。", "Data and reflection: that's persuasive enough.", "Có số liệu, có suy ngẫm, vậy là đủ thuyết phục."],
            say: [["对，那个促销只吸引买特价的人，毛利掉了两个点。", "Yes: it only drew deal-hunters and margin fell two points.", "Đúng, khuyến mãi đó chỉ thu hút người mua hàng giảm giá, biên lãi giảm hai điểm.", "detailed"], ["对了一半，客流起来了，利润我估计得不够。", "Half right: traffic rose, but I misjudged profit.", "Đúng một nửa, khách tăng lên, còn lợi nhuận tôi ước tính chưa đủ.", "colloquial"], ["我当时看了复购、毛利和员工反馈三样。", "I looked at three things then: repeat rate, margin, staff feedback.", "Lúc đó tôi xem ba thứ: mua lại, biên lãi và phản hồi nhân viên.", "direct"]],
          },
          {
            npc: ["你怎么证明那不是拍脑袋的决定？", "How do you prove it wasn't a gut decision?", "Bạn chứng minh thế nào đó không phải quyết định cảm tính?"],
            ok: ["有数据，有反思，说服力就够了。", "Data and reflection: that's persuasive enough.", "Có số liệu, có suy ngẫm, vậy là đủ thuyết phục."],
            say: [["数据显示促销客群以特价为主，毛利率下降两个百分点。", "The data showed the promo crowd bought mainly deals; margin fell two percentage points.", "Số liệu cho thấy nhóm khách khuyến mãi chủ yếu mua hàng giảm giá, biên lợi nhuận giảm hai điểm phần trăm.", "formal"], ["我也承认有判断偏差，并且马上改了。", "I also admit part of my call was off, and I fixed it right away.", "Tôi cũng thừa nhận có sai lệch phán đoán, và đã sửa ngay.", "polite"], ["我有三个依据，每个都可以拿出数据。", "I had three grounds, each backed by data.", "Tôi có ba căn cứ, cái nào cũng đưa ra được số liệu.", "warm"]],
          },
        ],
      },
      {
        id: "e12",
        title: ["总结自己的管理理念", "Sum up your management philosophy", "Tóm tắt lý niệm quản lý của bạn"],
        bg: "rj_case_room",
        npc: ZHANG,
        hot: H("rj_case_room", "board", "notes", "packet"),
        opts: [
          ["我的管理理念可以概括为三句话：目标讲清楚，过程看数据，结果靠团队。", "My philosophy in three lines: make goals clear, run the process on data, deliver results through the team.", "Lý niệm quản lý của tôi gói trong ba câu: mục tiêu nói rõ, quá trình nhìn số liệu, kết quả dựa vào đội ngũ.", true, ["可以概括为… plus a parallel three-part line is memorable and executive-friendly.", "可以概括为… kèm ba vế song song dễ nhớ, hợp phong cách lãnh đạo."]],
          ["对顾客真诚，对员工公平，对数字诚实。", "Sincere with customers, fair to staff, honest with the numbers.", "Chân thành với khách, công bằng với nhân viên, trung thực với con số."],
          ["我相信好的店长是让团队不依赖自己也能运转。", "I believe a good store manager builds a team that runs without depending on them.", "Tôi tin cửa hàng trưởng giỏi là người khiến đội ngũ vận hành được mà không phụ thuộc vào mình."],
        ],
        wrong: [
          ["我的理念就是听话，别的不重要。", "My philosophy is obedience; nothing else matters.", "Lý niệm của tôi là nghe lời, cái khác không quan trọng."],
          ["管理理念没用，能赚钱就行。", "Philosophy's useless; making money is enough.", "Lý niệm quản lý vô dụng, kiếm được tiền là được."],
        ],
        v: [
          { npc: ["最后，用几句话总结一下你的管理理念。", "Finally, sum up your management philosophy in a few sentences.", "Cuối cùng, tóm tắt lý niệm quản lý của bạn trong vài câu."], ok: ["清楚、好记，团队也听得懂。结果下周通知你。", "Clear and memorable; a team would get it. You'll hear the result next week.", "Rõ ràng, dễ nhớ, đội ngũ cũng hiểu. Kết quả tuần sau thông báo."] },
          {
            npc: ["如果你的员工问你“店长，你是什么样的领导”，你会怎么说？", "If your staff asked, 'What kind of leader are you?', what would you say?", "Nếu nhân viên hỏi “cửa hàng trưởng là kiểu lãnh đạo thế nào”, bạn sẽ nói sao?"],
            ok: ["清楚、好记，团队也听得懂。结果下周通知你。", "Clear and memorable; a team would get it. You'll hear the result next week.", "Rõ ràng, dễ nhớ, đội ngũ cũng hiểu. Kết quả tuần sau thông báo."],
            say: [["目标我讲明白，过程我们看数据，成绩是大家一起的。", "I make goals clear, we run on data, and success belongs to all of us.", "Mục tiêu tôi nói rõ, quá trình chúng ta xem số liệu, thành tích là của mọi người.", "detailed"], ["对顾客真心，对你们公平，对数字老实。", "Genuine with customers, fair to you, honest with numbers.", "Thật lòng với khách, công bằng với các bạn, thật thà với con số.", "warm"], ["我希望我不在，店也照样转。", "I want the store to run just as well when I'm not here.", "Tôi mong khi tôi vắng, cửa hàng vẫn chạy như thường.", "colloquial"]],
          },
          {
            npc: ["一句话：你凭什么当好这个店长？", "In one sentence: why will you be a good store manager?", "Một câu thôi: dựa vào đâu bạn làm tốt cửa hàng trưởng?"],
            ok: ["清楚、好记，团队也听得懂。结果下周通知你。", "Clear and memorable; a team would get it. You'll hear the result next week.", "Rõ ràng, dễ nhớ, đội ngũ cũng hiểu. Kết quả tuần sau thông báo."],
            say: [["凭清晰的目标、数据驱动的过程和一支能打的团队。", "Clear goals, a data-driven process and a team that delivers.", "Dựa vào mục tiêu rõ ràng, quá trình dựa trên số liệu và một đội ngũ làm được việc.", "formal"], ["凭真诚、公平和诚实。", "Sincerity, fairness and honesty.", "Dựa vào chân thành, công bằng và trung thực.", "direct"], ["凭我能带出不依赖我的团队。", "Because I can build a team that doesn't depend on me.", "Vì tôi có thể dẫn dắt ra đội ngũ không phụ thuộc vào tôi.", "polite"]],
          },
        ],
      },
    ],
  },
];
