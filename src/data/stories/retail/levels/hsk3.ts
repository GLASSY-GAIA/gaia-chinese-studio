import type { ArcSrc } from "@/data/story/author";
import { FRIEND, H, LIN } from "../world";

/** HSK 3 · 第一次参加中国公司的面试: find a retail job, apply, and get through a first interview. */
export const RJ_HSK3: ArcSrc[] = [
  {
    id: "arc1",
    title: ["找到一份零售工作", "Finding a Retail Job", "Tìm một công việc bán lẻ"],
    summary: ["Your friend 小雅 spots a trainee job at 星禾零售集团 in Guangzhou. Read the ad, compare roles, message HR and send your resume.", "Bạn 小雅 thấy tin tuyển thực tập sinh ở 星禾零售集团 tại Quảng Châu. Đọc tin, so sánh vị trí, nhắn nhân sự và gửi hồ sơ."],
    events: [
      {
        id: "e1",
        title: ["看到招聘信息", "Spot the job ad", "Thấy tin tuyển dụng"],
        bg: "rj_portal",
        npc: FRIEND,
        hot: H("rj_portal", "post", "salary", "brochure"),
        remember: { cand: { city: "广州", language: "hsk" } },
        opts: [
          ["这是哪家公司？在哪个城市？", "Which company is it? Which city?", "Công ty nào vậy? Ở thành phố nào?", true, ["Ask the two basics first: 哪家公司 (which company) and 哪个城市 (which city).", "Hỏi hai điều cơ bản trước: 哪家公司 (công ty nào) và 哪个城市 (thành phố nào)."]],
          ["工资多少？我看看。", "What's the pay? Let me see.", "Lương bao nhiêu? Để tôi xem."],
          ["星禾零售集团？在广州吗？", "Xinghe Retail Group? Is it in Guangzhou?", "Tập đoàn bán lẻ Tinh Hòa à? Ở Quảng Châu à?"],
        ],
        wrong: [
          ["这家公司的菜很好吃。", "This company's food is delicious.", "Đồ ăn của công ty này ngon lắm."],
          ["我明天要去北京旅游。", "I'm going to Beijing on holiday tomorrow.", "Mai tôi đi du lịch Bắc Kinh."],
        ],
        v: [
          { npc: ["你看，这个零售运营培训生的工作怎么样？", "Look, how about this retail operations trainee job?", "Xem này, việc thực tập sinh vận hành bán lẻ này thế nào?"], ok: ["星禾零售集团，在广州，工资六到八千。", "Xinghe Retail Group, in Guangzhou, six to eight thousand a month.", "Tập đoàn Tinh Hòa, ở Quảng Châu, lương sáu đến tám nghìn."] },
          {
            npc: ["我在网上看到一个招聘信息，挺适合你的。", "I saw a job ad online that suits you.", "Mình thấy một tin tuyển dụng trên mạng, khá hợp với bạn."],
            ok: ["是广州的星禾零售集团，招培训生。", "It's Xinghe Retail Group in Guangzhou, hiring trainees.", "Là Tập đoàn Tinh Hòa ở Quảng Châu, tuyển thực tập sinh."],
            say: [["哪个公司招人？在哪儿？", "Which company is hiring? Where?", "Công ty nào tuyển? Ở đâu?", "direct"], ["工资是多少啊？", "How much does it pay?", "Lương bao nhiêu vậy?", "colloquial"], ["是在广州的星禾吗？", "Is it Xinghe in Guangzhou?", "Có phải Tinh Hòa ở Quảng Châu không?", "polite"]],
          },
          {
            npc: ["快来看！星禾在招人。", "Come and look! Xinghe is hiring.", "Lại xem nhanh! Tinh Hòa đang tuyển người."],
            ok: ["对，广州天河，薪资范围六千到八千。", "Yes, Tianhe in Guangzhou, the salary range is 6,000 to 8,000.", "Đúng, Thiên Hà Quảng Châu, khoảng lương sáu đến tám nghìn."],
            say: [["招什么职位？在哪个城市？", "What role? Which city?", "Tuyển vị trí gì? Ở thành phố nào?", "direct"], ["薪资范围写了吗？", "Does it give a salary range?", "Có ghi khoảng lương không?", "polite"], ["星禾？是广州那家零售公司吧？", "Xinghe? That retail company in Guangzhou, right?", "Tinh Hòa? Là công ty bán lẻ ở Quảng Châu đúng không?", "colloquial"]],
          },
        ],
      },
      {
        id: "e2",
        title: ["了解工作内容", "Read the duties", "Tìm hiểu nội dung công việc"],
        bg: "rj_portal",
        npc: FRIEND,
        hot: H("rj_portal", "duty", "req", "post"),
        opts: [
          ["主要是帮顾客、检查商品，还有支持门店运营。", "Mainly helping customers, checking stock and supporting store operations.", "Chủ yếu là giúp khách, kiểm tra hàng và hỗ trợ vận hành cửa hàng.", true, ["主要是… lists the main duties; 还有 adds one more.", "主要是… liệt kê nhiệm vụ chính; 还有 thêm một ý."]],
          ["要服务顾客，也要检查商品。", "You serve customers and check goods too.", "Phải phục vụ khách, cũng phải kiểm tra hàng."],
          ["好像还要整理销售数据。", "It seems you also organise sales data.", "Hình như còn phải sắp xếp dữ liệu bán hàng."],
        ],
        wrong: [
          ["主要是开车送快递。", "It's mainly driving parcels around.", "Chủ yếu là lái xe giao hàng."],
          ["工作内容是每天睡觉。", "The job is sleeping every day.", "Nội dung công việc là ngủ mỗi ngày."],
        ],
        v: [
          { npc: ["岗位职责写了什么？你帮我看看。", "What do the duties say? Read them for me.", "Mô tả công việc ghi gì? Bạn xem giúp mình."], ok: ["听起来不难，可以学到很多。", "Doesn't sound hard, and you'd learn a lot.", "Nghe không khó, học được nhiều."] },
          {
            npc: ["培训生每天做什么工作？", "What does a trainee do every day?", "Thực tập sinh mỗi ngày làm gì?"],
            ok: ["对，先在门店学，再慢慢做管理。", "Right: learn in the store first, then move into management.", "Đúng, học ở cửa hàng trước, rồi dần làm quản lý."],
            say: [["帮顾客、查商品、支持门店运营，大概这些。", "Help customers, check stock, support store operations, roughly that.", "Giúp khách, kiểm hàng, hỗ trợ vận hành, đại khái vậy.", "detailed"], ["服务顾客和检查商品。", "Serve customers and check goods.", "Phục vụ khách và kiểm tra hàng.", "direct"], ["还要整理一些销售数据吧。", "And sort out some sales data, I guess.", "Chắc còn phải sắp xếp ít số liệu bán hàng.", "colloquial"]],
          },
          {
            npc: ["这个工作具体要做什么呢？", "So what exactly does the job involve?", "Công việc này cụ thể làm gì nhỉ?"],
            ok: ["嗯，又能接触顾客，又能学运营。", "Mm, you get customers and you learn operations.", "Ừ, vừa tiếp xúc khách, vừa học vận hành."],
            say: [["主要职责是服务顾客和支持门店运营。", "The main duties are serving customers and supporting store operations.", "Nhiệm vụ chính là phục vụ khách và hỗ trợ vận hành cửa hàng.", "formal"], ["帮顾客，也要检查货架上的商品。", "Help customers and check the goods on the shelves.", "Giúp khách, cũng kiểm tra hàng trên kệ.", "direct"], ["上面说还要整理销售数据。", "It says you also organise sales data.", "Trên đó nói còn phải sắp xếp số liệu bán hàng.", "polite"]],
          },
        ],
      },
      {
        id: "e3",
        title: ["选择合适的职位", "Choose the right role", "Chọn vị trí phù hợp"],
        bg: "rj_portal",
        npc: FRIEND,
        hot: H("rj_portal", "post", "req", "apply"),
        mem: { 0: { cand: { target: "trainee", goal: "store_manager" } }, 1: { cand: { target: "trainee" } }, 2: { cand: { target: "associate_first" } } },
        opts: [
          ["我想申请培训生，因为我想学门店管理。", "I want to apply for the trainee role because I want to learn store management.", "Tôi muốn ứng tuyển thực tập sinh vì muốn học quản lý cửa hàng.", true, ["因为… gives your reason; interviewers will ask for it later.", "因为… nêu lý do; sau này người phỏng vấn sẽ hỏi lại."]],
          ["培训生的机会更多，我选培训生。", "The trainee role has more opportunities; I'll pick that.", "Thực tập sinh có nhiều cơ hội hơn, tôi chọn vị trí đó."],
          ["我先看看导购员吧，要求没那么高。", "I'll look at sales associate first; the requirements are lower.", "Tôi xem vị trí bán hàng trước, yêu cầu không cao bằng."],
        ],
        replies: {
          0: ["好啊，你以后可以当店长！", "Great, you could be a store manager one day!", "Hay đấy, sau này bạn có thể làm cửa hàng trưởng!"],
          1: ["对，培训生有轮岗，能学的更多。", "Right, trainees rotate, so you learn more.", "Đúng, thực tập sinh được luân chuyển, học được nhiều hơn."],
          2: ["导购员也不错，不过培训生的发展更好哦。", "Sales associate is fine too, but the trainee role has better prospects.", "Bán hàng cũng được, nhưng thực tập sinh phát triển tốt hơn đấy."],
        },
        wrong: [
          ["我想申请当老板。", "I want to apply to be the boss.", "Tôi muốn ứng tuyển làm ông chủ."],
          ["导购员和培训生都是水果。", "Sales associates and trainees are both fruit.", "Bán hàng và thực tập sinh đều là trái cây."],
        ],
        v: [
          { npc: ["导购员和零售运营培训生，你想申请哪个？", "Sales associate or retail operations trainee: which do you want?", "Nhân viên bán hàng hay thực tập sinh vận hành, bạn muốn ứng tuyển cái nào?"], ok: ["好，那就投这个。", "OK, apply for that one.", "Được, nộp cái đó."] },
          {
            npc: ["这两个职位，你觉得哪个更适合你？", "Which of these two roles suits you better?", "Hai vị trí này, bạn thấy cái nào hợp hơn?"],
            ok: ["好，那就投这个。", "OK, apply for that one.", "Được, nộp cái đó."],
            say: [["培训生，我想学怎么管理门店。", "The trainee one; I want to learn how to run a store.", "Thực tập sinh, tôi muốn học cách quản lý cửa hàng.", "detailed"], ["我选培训生，机会多一点。", "Trainee: a few more opportunities.", "Tôi chọn thực tập sinh, nhiều cơ hội hơn.", "direct"], ["导购员要求低，我先看那个。", "Sales associate asks for less; I'll look at that first.", "Bán hàng yêu cầu thấp, tôi xem cái đó trước.", "colloquial"]],
          },
          {
            npc: ["你要选哪个？说说为什么。", "Which will you pick? Tell me why.", "Bạn chọn cái nào? Nói lý do xem."],
            ok: ["好，那就投这个。", "OK, apply for that one.", "Được, nộp cái đó."],
            say: [["我想做培训生，以后想管理一家门店。", "I'd like to be a trainee; one day I want to run a store.", "Tôi muốn làm thực tập sinh, sau này muốn quản lý một cửa hàng.", "detailed"], ["培训生吧，发展空间大。", "Trainee, I think: more room to grow.", "Thực tập sinh đi, không gian phát triển lớn.", "colloquial"], ["导购员好像更容易一点。", "Sales associate looks a bit easier.", "Bán hàng có vẻ dễ hơn một chút.", "polite"]],
          },
        ],
      },
      {
        id: "e4",
        title: ["联系招聘人员", "Message the recruiter", "Liên hệ nhân viên tuyển dụng"],
        bg: "rj_chat",
        npc: LIN,
        hot: H("rj_chat", "bubble", "input", "resume"),
        recall: [{ when: "cand:target=associate_first", npc: ["您好！我看到您之前浏览过导购员。导购员已经招满了，培训生还有名额，您想了解吗？", "Hello! I see you looked at the sales associate job. That one's filled, but trainee places are still open. Interested?", "Chào bạn! Tôi thấy bạn từng xem vị trí bán hàng. Vị trí đó đã đủ người, thực tập sinh vẫn còn chỗ, bạn muốn tìm hiểu không?"] }],
        opts: [
          ["您好，请问零售运营培训生的职位还在招聘吗？", "Hello, is the retail operations trainee position still open?", "Chào chị, xin hỏi vị trí thực tập sinh vận hành bán lẻ còn tuyển không ạ?", true, ["您好 + 请问 is the safe opening for a first message to HR.", "您好 + 请问 là cách mở đầu an toàn khi nhắn nhân sự lần đầu."]],
          ["您好，我想申请培训生，现在还可以吗？", "Hello, I'd like to apply for the trainee role. Is it still possible?", "Chào chị, tôi muốn ứng tuyển thực tập sinh, giờ còn được không ạ?"],
          ["请问这个职位还有名额吗？", "Are there still places for this role?", "Xin hỏi vị trí này còn chỉ tiêu không ạ?"],
        ],
        wrong: [
          ["喂，你们公司卖不卖手机？", "Hey, does your company sell phones?", "Này, công ty các anh có bán điện thoại không?"],
          ["您好，我想订一张火车票。", "Hello, I'd like to book a train ticket.", "Chào chị, tôi muốn đặt một vé tàu."],
        ],
        v: [
          { npc: ["您好，我是星禾零售集团的招聘专员林小姐。", "Hello, I'm Ms Lin, recruiter at Xinghe Retail Group.", "Chào bạn, tôi là chị Lâm, chuyên viên tuyển dụng của Tập đoàn Tinh Hòa."], ok: ["还在招的，欢迎投递简历。", "Yes, we're still hiring. You're welcome to send your resume.", "Vẫn đang tuyển, mời bạn nộp hồ sơ."] },
          {
            npc: ["您好，有什么可以帮您？", "Hello, how can I help?", "Chào bạn, tôi có thể giúp gì?"],
            ok: ["在招的，您可以直接在网上申请。", "Yes, you can apply online directly.", "Đang tuyển, bạn có thể nộp trực tuyến luôn."],
            say: [["您好，培训生这个职位还招人吗？", "Hello, are you still hiring for the trainee role?", "Chào chị, vị trí thực tập sinh còn tuyển người không ạ?", "polite"], ["您好，我想申请零售运营培训生，可以吗？", "Hello, may I apply for the retail operations trainee role?", "Chào chị, tôi muốn ứng tuyển thực tập sinh vận hành, được không ạ?", "polite"], ["打扰一下，这个职位现在还有名额吗？", "Sorry to bother you, are there places left for this role?", "Làm phiền chị, vị trí này giờ còn chỉ tiêu không ạ?", "formal"]],
          },
          {
            npc: ["您好，感谢关注星禾零售集团。", "Hello, thanks for your interest in Xinghe Retail Group.", "Chào bạn, cảm ơn đã quan tâm Tập đoàn Tinh Hòa."],
            ok: ["还有名额，请把简历发给我。", "There are still places. Please send me your resume.", "Vẫn còn chỉ tiêu, gửi hồ sơ cho tôi nhé."],
            say: [["请问培训生还在招聘吗？", "Is the trainee role still being recruited?", "Xin hỏi thực tập sinh còn tuyển không ạ?", "polite"], ["我对培训生很感兴趣，现在还能申请吗？", "I'm very interested in the trainee role. Can I still apply?", "Tôi rất quan tâm vị trí thực tập sinh, giờ còn nộp được không ạ?", "detailed"], ["这个职位还有吗？", "Is this job still available?", "Vị trí này còn không ạ?", "direct"]],
          },
        ],
      },
      {
        id: "e5",
        title: ["发送个人简历", "Send your resume", "Gửi sơ yếu lý lịch"],
        bg: "rj_chat",
        npc: LIN,
        hot: H("rj_chat", "resume", "input", "invite"),
        opts: [
          ["好的，我的简历已经发给您了，电话和邮箱都在上面。", "Sure, I've sent you my resume; my phone and email are on it.", "Vâng, tôi đã gửi hồ sơ cho chị, số điện thoại và email đều ở trên.", true, ["已经…了 tells HR the action is done.", "已经…了 báo với nhân sự là việc đã xong."]],
          ["发了，请您查收一下。", "Sent. Please check it.", "Đã gửi, chị kiểm tra giúp nhé."],
          ["我的电话写对了，学历也写清楚了。", "My phone number is correct and my education is clearly written.", "Số điện thoại tôi ghi đúng rồi, học vấn cũng ghi rõ rồi."],
        ],
        wrong: [
          ["我的简历被狗吃了。", "My dog ate my resume.", "Con chó ăn mất hồ sơ của tôi rồi."],
          ["请您给我发一份菜单。", "Please send me a menu.", "Chị gửi cho tôi một thực đơn nhé."],
        ],
        v: [
          { npc: ["请把简历发给我，再确认一下联系方式和学历。", "Please send your resume and double-check your contact details and education.", "Gửi hồ sơ cho tôi và kiểm tra lại thông tin liên lạc, học vấn nhé."], ok: ["收到了，我们会在三天内联系您。", "Got it. We'll be in touch within three days.", "Đã nhận, chúng tôi sẽ liên hệ trong ba ngày."] },
          {
            npc: ["简历发了吗？电话号码要写对哦。", "Have you sent the resume? Make sure the phone number is right.", "Gửi hồ sơ chưa? Số điện thoại phải ghi đúng nhé."],
            ok: ["好的，我收到了，谢谢。", "OK, received, thank you.", "Vâng, tôi nhận được rồi, cảm ơn."],
            say: [["已经发了，联系方式都写在上面了。", "Already sent; my contact details are on it.", "Gửi rồi ạ, thông tin liên lạc đều ghi ở trên.", "detailed"], ["发过去了，麻烦您看一下。", "Sent over; please take a look.", "Gửi qua rồi, phiền chị xem giúp.", "polite"], ["电话和学历我都检查过了。", "I've checked the phone number and education.", "Số điện thoại và học vấn tôi đều kiểm tra rồi.", "direct"]],
          },
          {
            npc: ["您可以直接在这里上传简历。", "You can upload your resume right here.", "Bạn có thể tải hồ sơ lên ngay đây."],
            ok: ["没问题，信息很完整。", "No problem, the information is complete.", "Không vấn đề, thông tin rất đầy đủ."],
            say: [["我上传好了，邮箱和电话都在。", "Uploaded; email and phone are both there.", "Tôi tải lên rồi, email và số điện thoại đều có.", "direct"], ["上传了，请您查收。", "Uploaded. Please check it.", "Tải lên rồi, chị kiểm tra giúp ạ.", "polite"], ["学历和联系方式我都确认过了。", "I've confirmed my education and contact details.", "Học vấn và thông tin liên lạc tôi đều xác nhận rồi.", "formal"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["第一次面试", "Attending Your First Interview", "Buổi phỏng vấn đầu tiên"],
    summary: ["Check in at 星禾 HQ, introduce yourself to 林小姐, explain why retail, name two strengths and ask about shifts.", "Đăng ký ở lễ tân trụ sở 星禾, giới thiệu bản thân với chị Lâm, nói vì sao chọn bán lẻ, nêu hai điểm mạnh và hỏi về ca làm."],
    events: [
      {
        id: "e6",
        title: ["到公司参加面试", "Arrive for the interview", "Đến công ty phỏng vấn"],
        bg: "rj_reception",
        npc: LIN,
        hot: H("rj_reception", "badge", "register", "desk"),
        opts: [
          ["您好，我来参加面试，我姓陈，叫陈明。", "Hello, I'm here for an interview. My surname is Chen, Chen Ming.", "Chào chị, tôi đến phỏng vấn, tôi họ Trần, tên Trần Minh.", true, ["我来参加面试 is exactly what you say at reception; 我姓… then 叫… gives your name the polite way.", "我来参加面试 là câu nói ở quầy lễ tân; 我姓… rồi 叫… là cách giới thiệu tên lịch sự."]],
          ["您好，我约了十点的面试。", "Hello, I have an interview at ten.", "Chào chị, tôi có hẹn phỏng vấn lúc mười giờ."],
          ["您好，我是来面试培训生的。", "Hello, I'm here to interview for the trainee role.", "Chào chị, tôi đến phỏng vấn vị trí thực tập sinh."],
        ],
        wrong: [
          ["您好，我来买一杯咖啡。", "Hello, I'm here to buy a coffee.", "Chào chị, tôi đến mua một cốc cà phê."],
          ["我不知道我为什么在这里。", "I don't know why I'm here.", "Tôi không biết vì sao tôi ở đây."],
        ],
        v: [
          { npc: ["您好，请问您找哪位？", "Hello, who are you here to see?", "Chào bạn, bạn tìm ai ạ?"], ok: ["请在这里登记，这是您的访客牌。", "Please sign in here. Here's your visitor badge.", "Mời bạn đăng ký ở đây, đây là thẻ khách của bạn."] },
          {
            npc: ["您好，欢迎来到星禾。请问有预约吗？", "Hello, welcome to Xinghe. Do you have an appointment?", "Chào bạn, chào mừng đến Tinh Hòa. Bạn có hẹn trước không?"],
            ok: ["好的，先做个访客登记吧。", "Sure, please do the visitor registration first.", "Vâng, trước tiên đăng ký khách nhé."],
            say: [["我来参加面试，我姓陈。", "I'm here for an interview; my surname is Chen.", "Tôi đến phỏng vấn, tôi họ Trần.", "direct"], ["有的，我预约了十点面试。", "Yes, I booked a ten o'clock interview.", "Có ạ, tôi hẹn phỏng vấn lúc mười giờ.", "polite"], ["我是来面试零售运营培训生的。", "I'm here to interview for retail operations trainee.", "Tôi đến phỏng vấn thực tập sinh vận hành bán lẻ.", "detailed"]],
          },
          {
            npc: ["上午好！您是来面试的吗？", "Good morning! Are you here for an interview?", "Chào buổi sáng! Bạn đến phỏng vấn phải không?"],
            ok: ["请戴好访客牌，面试官马上来。", "Please wear your visitor badge; the interviewer will be right here.", "Đeo thẻ khách nhé, người phỏng vấn đến ngay."],
            say: [["对，我叫陈明，来参加面试。", "Yes, I'm Chen Ming, here for an interview.", "Vâng, tôi tên Trần Minh, đến phỏng vấn.", "direct"], ["是的，我约的是十点。", "Yes, mine is at ten.", "Vâng, tôi hẹn lúc mười giờ.", "polite"], ["是的，面试培训生这个职位。", "Yes, for the trainee position.", "Vâng, phỏng vấn vị trí thực tập sinh.", "detailed"]],
          },
        ],
      },
      {
        id: "e7",
        title: ["简单自我介绍", "Introduce yourself", "Giới thiệu bản thân ngắn gọn"],
        bg: "rj_interview",
        npc: LIN,
        hot: H("rj_interview", "resume", "notebook", "card"),
        mem: { 0: { cand: { education: "marketing" } }, 1: { cand: { education: "business" } }, 2: { cand: { education: "chinese" } } },
        opts: [
          ["我叫陈明，大学学的是市场营销，我对零售很感兴趣。", "I'm Chen Ming; I studied marketing at university and I'm very interested in retail.", "Tôi là Trần Minh, đại học học marketing, tôi rất quan tâm đến bán lẻ.", true, ["Name → studies → interest: three short facts make a clear self-introduction.", "Tên → ngành học → sở thích: ba ý ngắn là một lời giới thiệu rõ ràng."]],
          ["我叫陈明，学的是工商管理，老家在越南。", "I'm Chen Ming; I studied business administration and I'm from Vietnam.", "Tôi là Trần Minh, học quản trị kinh doanh, quê ở Việt Nam."],
          ["我叫陈明，是汉语专业的留学生，想在中国工作。", "I'm Chen Ming, an international student of Chinese, and I want to work in China.", "Tôi là Trần Minh, du học sinh ngành Hán ngữ, muốn làm việc ở Trung Quốc."],
        ],
        replies: {
          0: ["学市场营销的，和零售很有关系。", "Marketing: very relevant to retail.", "Học marketing, rất liên quan đến bán lẻ."],
          1: ["工商管理的基础对运营有帮助。", "A business administration background helps with operations.", "Nền tảng quản trị kinh doanh có ích cho vận hành."],
          2: ["您的中文说得不错，留学生我们也很欢迎。", "Your Chinese is good; we welcome international students too.", "Tiếng Trung của bạn khá tốt, chúng tôi cũng rất hoan nghênh du học sinh."],
        },
        wrong: [
          ["我叫陈明，我最喜欢的动物是熊猫。", "I'm Chen Ming and my favourite animal is the panda.", "Tôi là Trần Minh, con vật tôi thích nhất là gấu trúc."],
          ["我不想说我的名字。", "I don't want to say my name.", "Tôi không muốn nói tên mình."],
        ],
        v: [
          { npc: ["请先简单介绍一下自己。", "Please briefly introduce yourself first.", "Mời bạn giới thiệu ngắn gọn về bản thân trước."], ok: ["好的，谢谢您的介绍。", "Good, thank you for the introduction.", "Được, cảm ơn phần giới thiệu."] },
          {
            npc: ["我们开始吧。您先自我介绍一下。", "Let's begin. Please introduce yourself.", "Chúng ta bắt đầu nhé. Bạn tự giới thiệu đi."],
            ok: ["好的，谢谢您的介绍。", "Good, thank you for the introduction.", "Được, cảm ơn phần giới thiệu."],
            say: [["我是陈明，学市场营销，对零售行业很感兴趣。", "I'm Chen Ming, a marketing graduate, very interested in retail.", "Tôi là Trần Minh, học marketing, rất quan tâm ngành bán lẻ.", "detailed"], ["我叫陈明，工商管理专业毕业，来自越南。", "I'm Chen Ming, business administration graduate, from Vietnam.", "Tôi là Trần Minh, tốt nghiệp quản trị kinh doanh, đến từ Việt Nam.", "direct"], ["我是陈明，在中国读汉语专业，希望留在中国工作。", "I'm Chen Ming, studying Chinese in China, hoping to work here.", "Tôi là Trần Minh, học Hán ngữ ở Trung Quốc, mong được làm việc ở đây.", "polite"]],
          },
          {
            npc: ["能用一两分钟介绍一下您自己吗？", "Could you introduce yourself in a minute or two?", "Bạn giới thiệu về mình trong một hai phút được không?"],
            ok: ["好的，谢谢您的介绍。", "Good, thank you for the introduction.", "Được, cảm ơn phần giới thiệu."],
            say: [["好的。我叫陈明，读的是市场营销，很喜欢零售。", "Sure. I'm Chen Ming, I studied marketing and I love retail.", "Vâng. Tôi là Trần Minh, học marketing, rất thích bán lẻ.", "polite"], ["我叫陈明，学工商管理，是越南人。", "I'm Chen Ming, I study business administration, and I'm Vietnamese.", "Tôi là Trần Minh, học quản trị kinh doanh, là người Việt Nam.", "direct"], ["我叫陈明，汉语专业，想在中国的公司工作。", "I'm Chen Ming, a Chinese major, hoping to work for a Chinese company.", "Tôi là Trần Minh, ngành Hán ngữ, muốn làm ở công ty Trung Quốc.", "detailed"]],
          },
        ],
      },
      {
        id: "e8",
        title: ["为什么想来我们公司", "Why our company?", "Vì sao muốn vào công ty chúng tôi"],
        bg: "rj_interview",
        npc: LIN,
        hot: H("rj_interview", "board", "resume", "card"),
        opts: [
          ["我喜欢零售行业，也想在门店学习怎么运营。", "I like retail and want to learn how a store is run.", "Tôi thích ngành bán lẻ và muốn học cách vận hành ở cửa hàng.", true, ["Link the company to what you want to learn, not just to the salary.", "Gắn công ty với điều bạn muốn học, đừng chỉ nói về lương."]],
          ["星禾的门店很多，我觉得能学到很多东西。", "Xinghe has many stores; I think I can learn a lot.", "Tinh Hòa có nhiều cửa hàng, tôi thấy sẽ học được nhiều."],
          ["我常去星禾买东西，觉得服务很好。", "I often shop at Xinghe and think the service is good.", "Tôi hay mua đồ ở Tinh Hòa, thấy dịch vụ rất tốt."],
        ],
        wrong: [
          ["因为你们公司离我家的电影院很近。", "Because your company is near the cinema by my home.", "Vì công ty các chị gần rạp phim cạnh nhà tôi."],
          ["我不知道，我朋友让我来的。", "I don't know, my friend told me to come.", "Tôi không biết, bạn tôi bảo tôi đến."],
        ],
        v: [
          { npc: ["您为什么想来星禾工作？", "Why do you want to work at Xinghe?", "Vì sao bạn muốn làm ở Tinh Hòa?"], ok: ["想学东西，这个态度很好。", "Wanting to learn: that's a good attitude.", "Muốn học hỏi, thái độ rất tốt."] },
          {
            npc: ["零售工作很辛苦，您为什么选择我们？", "Retail work is tough. Why choose us?", "Làm bán lẻ vất vả, sao bạn chọn chúng tôi?"],
            ok: ["嗯，理由很清楚。", "Mm, a clear reason.", "Ừ, lý do rất rõ ràng."],
            say: [["我对零售有兴趣，想从门店开始学运营。", "I'm interested in retail and want to learn operations starting in a store.", "Tôi quan tâm bán lẻ, muốn học vận hành từ cửa hàng.", "detailed"], ["你们门店多，学习机会也多。", "You have lots of stores, so lots to learn.", "Các chị có nhiều cửa hàng, cơ hội học cũng nhiều.", "direct"], ["我是星禾的顾客，很喜欢你们的服务。", "I'm a Xinghe customer and really like your service.", "Tôi là khách của Tinh Hòa, rất thích dịch vụ của các chị.", "warm"]],
          },
          {
            npc: ["说说看，星禾哪里吸引您？", "Tell me, what attracts you to Xinghe?", "Nói xem, Tinh Hòa hấp dẫn bạn ở điểm nào?"],
            ok: ["谢谢，很高兴您了解我们。", "Thank you, glad you know us.", "Cảm ơn, rất vui vì bạn hiểu chúng tôi."],
            say: [["我想在一个好的零售公司学门店运营。", "I want to learn store operations at a good retail company.", "Tôi muốn học vận hành cửa hàng ở một công ty bán lẻ tốt.", "polite"], ["星禾在广州有很多门店，发展机会多。", "Xinghe has many stores in Guangzhou, so there's room to grow.", "Tinh Hòa có nhiều cửa hàng ở Quảng Châu, cơ hội phát triển nhiều.", "detailed"], ["我经常在你们店里买东西，服务挺好的。", "I often shop in your stores; the service is pretty good.", "Tôi hay mua đồ ở cửa hàng các chị, dịch vụ khá tốt.", "colloquial"]],
          },
        ],
      },
      {
        id: "e9",
        title: ["介绍自己的优点", "Your strengths", "Giới thiệu điểm mạnh"],
        bg: "rj_interview",
        npc: LIN,
        hot: H("rj_interview", "notebook", "board", "water"),
        mem: { 0: { cand: { strength: "responsible" } }, 1: { cand: { strength: "analytical" } }, 2: { cand: { strength: "friendly" } } },
        opts: [
          ["我做事很负责，也很努力。", "I'm responsible and hard-working.", "Tôi làm việc có trách nhiệm, cũng rất chăm chỉ.", true, ["Two strengths, plainly said, is enough at HSK 3. Later rounds will ask for examples.", "Hai điểm mạnh, nói đơn giản là đủ ở HSK 3. Các vòng sau sẽ hỏi ví dụ."]],
          ["我很细心，喜欢看数据。", "I'm careful and I like working with data.", "Tôi rất cẩn thận, thích xem số liệu."],
          ["我很热情，喜欢和顾客聊天。", "I'm warm and enjoy talking with customers.", "Tôi nhiệt tình, thích nói chuyện với khách."],
        ],
        replies: {
          0: ["负责很重要，门店的事情很多。", "Responsibility matters; a store has a lot going on.", "Trách nhiệm rất quan trọng, ở cửa hàng nhiều việc lắm."],
          1: ["喜欢数据？以后的面试可能会问您例子。", "You like data? Later rounds may ask you for examples.", "Thích số liệu à? Các vòng sau có thể hỏi bạn ví dụ đấy."],
          2: ["热情很好，顾客会喜欢。", "Warmth is great; customers will like it.", "Nhiệt tình là tốt, khách sẽ thích."],
        },
        wrong: [
          ["我的优点是每天睡十二个小时。", "My strength is sleeping twelve hours a day.", "Điểm mạnh của tôi là ngủ mười hai tiếng mỗi ngày."],
          ["我没有优点，也不想工作。", "I have no strengths and don't want to work.", "Tôi không có điểm mạnh, cũng không muốn làm việc."],
        ],
        v: [
          { npc: ["您觉得自己有什么优点？说两个吧。", "What are your strengths? Give me two.", "Bạn thấy mình có điểm mạnh gì? Nói hai cái nhé."], ok: ["好的，我记下来了。", "Good, I've noted that.", "Được, tôi ghi lại rồi."] },
          {
            npc: ["用两个词形容一下您自己。", "Describe yourself in two words.", "Dùng hai từ để miêu tả bản thân."],
            ok: ["好的，我记下来了。", "Good, I've noted that.", "Được, tôi ghi lại rồi."],
            say: [["负责和努力。", "Responsible and hard-working.", "Trách nhiệm và chăm chỉ.", "direct"], ["细心，而且对数据敏感。", "Careful, and good with numbers.", "Cẩn thận, và nhạy với số liệu.", "detailed"], ["热情，喜欢跟人打交道。", "Warm, I like dealing with people.", "Nhiệt tình, thích giao tiếp với người.", "colloquial"]],
          },
          {
            npc: ["您最大的两个优点是什么？", "What are your two biggest strengths?", "Hai điểm mạnh lớn nhất của bạn là gì?"],
            ok: ["好的，我记下来了。", "Good, I've noted that.", "Được, tôi ghi lại rồi."],
            say: [["我认为我很负责，也肯努力。", "I think I'm responsible and willing to work hard.", "Tôi nghĩ mình có trách nhiệm và chịu khó.", "polite"], ["我做事细心，喜欢分析数字。", "I'm careful and like analysing numbers.", "Tôi làm việc cẩn thận, thích phân tích con số.", "direct"], ["我性格热情，跟顾客沟通没问题。", "I'm outgoing; talking to customers is no problem.", "Tính tôi nhiệt tình, giao tiếp với khách không thành vấn đề.", "warm"]],
          },
        ],
      },
      {
        id: "e10",
        title: ["询问工作时间", "Ask about working hours", "Hỏi về giờ làm việc"],
        bg: "rj_interview",
        npc: LIN,
        hot: H("rj_interview", "board", "notebook", "card"),
        mem: { 0: { cand: { pref: "flexible" } }, 1: { cand: { pref: "balance" } }, 2: { cand: { pref: "shifts_ok" } } },
        opts: [
          ["请问上班时间是怎么安排的？在哪个门店？", "How are the working hours arranged? Which store is it?", "Xin hỏi giờ làm sắp xếp thế nào? Ở cửa hàng nào ạ?", true, ["Asking about hours is normal at the end of an interview; 请问 keeps it polite.", "Hỏi giờ làm là bình thường khi kết thúc phỏng vấn; 请问 giữ lịch sự."]],
          ["一个星期休息几天？要经常加班吗？", "How many days off a week? Is there a lot of overtime?", "Một tuần nghỉ mấy ngày? Có phải tăng ca thường xuyên không?"],
          ["需要轮班吗？早班晚班我都可以。", "Are there shifts? I'm fine with early or late.", "Có làm ca không? Ca sáng ca tối tôi đều được."],
        ],
        replies: {
          0: ["一般在天河的门店，时间按排班表安排。", "Usually at the Tianhe store, hours follow the rota.", "Thường ở cửa hàng Thiên Hà, giờ làm theo bảng phân ca."],
          1: ["做五休二，加班不多，有的话会有补贴。", "Five days on, two off; little overtime, and it's paid when it happens.", "Làm năm nghỉ hai, ít tăng ca, nếu có thì có phụ cấp."],
          2: ["要轮班的，早班和晚班轮着上。", "Yes, early and late shifts rotate.", "Có làm ca, ca sáng và ca tối luân phiên."],
        },
        wrong: [
          ["请问公司有游泳池吗？", "Does the company have a swimming pool?", "Xin hỏi công ty có hồ bơi không?"],
          ["我只想晚上十二点上班。", "I only want to start work at midnight.", "Tôi chỉ muốn đi làm lúc mười hai giờ đêm."],
        ],
        v: [
          { npc: ["好，您有什么问题想问我吗？", "Right, any questions for me?", "Được rồi, bạn có câu hỏi gì cho tôi không?"], ok: ["好的，今天就到这里，等我们通知。", "OK, that's all for today. Wait for our notice.", "Được, hôm nay đến đây thôi, chờ thông báo nhé."] },
          {
            npc: ["今天差不多了，您还想了解什么？", "We're about done. Anything else you'd like to know?", "Hôm nay gần xong rồi, bạn còn muốn biết gì không?"],
            ok: ["好的，今天就到这里，等我们通知。", "OK, that's all for today. Wait for our notice.", "Được, hôm nay đến đây thôi, chờ thông báo nhé."],
            say: [["上班时间怎么安排？会在哪个店？", "How are hours arranged? Which store would it be?", "Giờ làm sắp xếp ra sao? Sẽ ở cửa hàng nào?", "direct"], ["每周休息几天？加班多不多？", "How many days off a week? Much overtime?", "Mỗi tuần nghỉ mấy ngày? Tăng ca nhiều không?", "colloquial"], ["请问要轮班吗？我早晚班都能上。", "Is it shift work? I can do early or late.", "Xin hỏi có làm ca không? Ca sáng tối tôi đều làm được.", "polite"]],
          },
          {
            npc: ["最后，您有什么想问的？", "Finally, anything you'd like to ask?", "Cuối cùng, bạn có gì muốn hỏi không?"],
            ok: ["好的，今天就到这里，等我们通知。", "OK, that's all for today. Wait for our notice.", "Được, hôm nay đến đây thôi, chờ thông báo nhé."],
            say: [["请问工作地点和上班时间是怎样的？", "Where would I work, and what are the hours?", "Xin hỏi địa điểm và giờ làm thế nào ạ?", "polite"], ["我想了解一下休息日和加班的情况。", "I'd like to know about days off and overtime.", "Tôi muốn tìm hiểu về ngày nghỉ và tăng ca.", "detailed"], ["是轮班制吗？我可以上早班也可以上晚班。", "Is it shift-based? I can do early or late.", "Có phải chế độ ca không? Tôi làm ca sáng hay tối đều được.", "direct"]],
          },
        ],
      },
    ],
  },
];
