import type { ArcSrc } from "@/data/story/author";
import { FRIEND, H, LIN, WANG, ZHOU } from "../world";

/** HSK 4 · 准备一场正式的面试: research the company, polish the resume, then the HR manager round. */
export const RJ_HSK4: ArcSrc[] = [
  {
    id: "arc1",
    title: ["面试前的准备", "Preparing for the Interview", "Chuẩn bị trước phỏng vấn"],
    summary: ["A current employee, 周同事, tells you what 星禾 is really like; then 小雅 helps you rehearse, fix your resume and run a mock interview.", "Nhân viên 周同事 kể 星禾 thực tế ra sao; rồi 小雅 giúp bạn tập giới thiệu, sửa CV và phỏng vấn thử."],
    events: [
      {
        id: "e1",
        title: ["研究公司背景", "Research the company", "Tìm hiểu công ty"],
        bg: "rj_chat",
        npc: ZHOU,
        hot: H("rj_chat", "bubble", "calendar", "input"),
        opts: [
          ["星禾主要做什么业务？在广州有多少家门店？", "What is Xinghe's main business? How many stores in Guangzhou?", "Tinh Hòa chủ yếu kinh doanh gì? Ở Quảng Châu có bao nhiêu cửa hàng?", true, ["Ask about 业务 (business) and 门店 (stores): facts you can quote in the interview.", "Hỏi về 业务 (mảng kinh doanh) và 门店 (cửa hàng): thông tin có thể dùng khi phỏng vấn."]],
          ["你们公司有自己的品牌吗？", "Does your company have its own brands?", "Công ty anh có thương hiệu riêng không?"],
          ["在星禾工作感觉怎么样？", "What's it like working at Xinghe?", "Làm ở Tinh Hòa cảm thấy thế nào?"],
        ],
        wrong: [
          ["星禾的老板喜欢什么颜色？", "What colour does Xinghe's boss like?", "Ông chủ Tinh Hòa thích màu gì?"],
          ["你可以帮我写面试答案吗？", "Can you write my interview answers for me?", "Anh viết giúp tôi câu trả lời phỏng vấn được không?"],
        ],
        v: [
          { npc: ["听说你要来面试？有什么想问我的？", "I hear you're interviewing with us. What do you want to ask?", "Nghe nói bạn sắp phỏng vấn? Muốn hỏi tôi gì?"], ok: ["我们有超市、便利店和生活馆，广州差不多六十家门店。", "We run supermarkets, convenience stores and lifestyle shops, about sixty stores in Guangzhou.", "Bọn tôi có siêu thị, cửa hàng tiện lợi và cửa hàng đời sống, ở Quảng Châu khoảng sáu mươi cửa hàng."] },
          {
            npc: ["想了解公司的话，问我就对了。", "If you want to know about the company, I'm the one to ask.", "Muốn biết về công ty thì hỏi tôi là đúng rồi."],
            ok: ["超市、便利店都有，还有一个自有品牌叫“禾选”。", "Supermarkets and convenience stores, plus an own brand called 禾选.", "Có cả siêu thị, cửa hàng tiện lợi, còn có thương hiệu riêng tên “禾选”."],
            say: [["公司的主要业务是什么？门店多吗？", "What's the company's main business? Many stores?", "Mảng kinh doanh chính là gì? Nhiều cửa hàng không?", "direct"], ["有没有自有品牌？", "Any own-label brands?", "Có thương hiệu riêng không?", "colloquial"], ["你在这儿工作开心吗？", "Are you happy working here?", "Anh làm ở đây có vui không?", "warm"]],
          },
          {
            npc: ["面试前多了解公司，会加分的。", "Knowing the company before the interview earns points.", "Tìm hiểu công ty trước khi phỏng vấn sẽ được cộng điểm."],
            ok: ["门店主要在广州、深圳和佛山，发展挺快的。", "Stores are mainly in Guangzhou, Shenzhen and Foshan, and it's growing fast.", "Cửa hàng chủ yếu ở Quảng Châu, Thâm Quyến và Phật Sơn, phát triển khá nhanh."],
            say: [["请问星禾的门店分布在哪些城市？", "Which cities are Xinghe's stores in?", "Xin hỏi cửa hàng Tinh Hòa phân bố ở những thành phố nào?", "polite"], ["公司都卖哪些品牌的东西？", "What brands does the company sell?", "Công ty bán hàng của những thương hiệu nào?", "direct"], ["公司的工作氛围怎么样？", "What's the working atmosphere like?", "Không khí làm việc ở công ty thế nào?", "polite"]],
          },
        ],
      },
      {
        id: "e2",
        title: ["了解岗位要求", "Read the requirements", "Tìm hiểu yêu cầu vị trí"],
        bg: "rj_portal",
        npc: ZHOU,
        hot: H("rj_portal", "req", "duty", "post"),
        opts: [
          ["要求沟通能力好、能接受轮班，这两点我都符合。", "They want good communication and shift flexibility; I meet both.", "Yêu cầu giao tiếp tốt, chấp nhận làm ca, hai điểm này tôi đều đáp ứng.", true, ["符合 (meet, match) is the word for mapping your skills to 任职要求.", "符合 (phù hợp, đáp ứng) là từ để đối chiếu kỹ năng với 任职要求."]],
          ["会用办公软件，这个我没问题。", "Office software: no problem for me.", "Biết dùng phần mềm văn phòng, cái này tôi không vấn đề."],
          ["有些要求我还差一点，比如门店经验。", "I'm a bit short on some, like store experience.", "Một số yêu cầu tôi còn thiếu chút, ví dụ kinh nghiệm cửa hàng."],
        ],
        wrong: [
          ["要求是每天必须吃三个苹果。", "The requirement is to eat three apples a day.", "Yêu cầu là mỗi ngày phải ăn ba quả táo."],
          ["我不看要求，直接去面试。", "I won't read the requirements, I'll just go.", "Tôi không đọc yêu cầu, cứ đi phỏng vấn thôi."],
        ],
        v: [
          { npc: ["你看看任职要求，哪些你已经有了？", "Look at the requirements: which do you already have?", "Bạn xem yêu cầu ứng viên, cái nào bạn có rồi?"], ok: ["对，面试的时候举例子说明。", "Right, back it up with examples in the interview.", "Đúng, khi phỏng vấn nhớ đưa ví dụ minh họa."] },
          {
            npc: ["培训生的要求不算高，你对照一下。", "The trainee requirements aren't high. Compare yourself.", "Yêu cầu thực tập sinh không cao, bạn đối chiếu xem."],
            ok: ["对，面试的时候举例子说明。", "Right, back it up with examples in the interview.", "Đúng, khi phỏng vấn nhớ đưa ví dụ minh họa."],
            say: [["沟通和轮班两条我都没问题。", "Communication and shifts: both fine for me.", "Giao tiếp và làm ca, hai điều tôi đều ổn.", "direct"], ["办公软件我用得挺熟的。", "I'm pretty good with office software.", "Phần mềm văn phòng tôi dùng khá thạo.", "colloquial"], ["门店经验这一条，我还不太够。", "Store experience is the one I'm short on.", "Kinh nghiệm cửa hàng thì tôi còn chưa đủ.", "polite"]],
          },
          {
            npc: ["哪几条要求你最有把握？", "Which requirements are you surest of?", "Yêu cầu nào bạn tự tin nhất?"],
            ok: ["对，面试的时候举例子说明。", "Right, back it up with examples in the interview.", "Đúng, khi phỏng vấn nhớ đưa ví dụ minh họa."],
            say: [["沟通能力和接受轮班，我都符合要求。", "Communication skills and shift work: I meet both.", "Kỹ năng giao tiếp và làm ca, tôi đều đáp ứng.", "formal"], ["Excel、PPT这些我都会。", "Excel, PowerPoint, I can do all that.", "Excel, PPT tôi đều biết.", "direct"], ["我的门店经验还比较少，得想想怎么说。", "My store experience is limited; I need to think how to put it.", "Kinh nghiệm cửa hàng của tôi còn ít, phải nghĩ cách nói.", "detailed"]],
          },
        ],
      },
      {
        id: "e3",
        title: ["准备自我介绍", "Rehearse your introduction", "Chuẩn bị giới thiệu bản thân"],
        bg: "rj_home",
        npc: FRIEND,
        hot: H("rj_home", "notes", "resume", "laptop"),
        opts: [
          ["我先说教育背景，再说经验和优点，最后说为什么想做零售。", "Education first, then experience and strengths, and finally why retail.", "Tôi nói học vấn trước, rồi kinh nghiệm và điểm mạnh, cuối cùng là vì sao muốn làm bán lẻ.", true, ["先…再…最后… gives a one-minute introduction a clear structure.", "先…再…最后… tạo khung rõ ràng cho phần giới thiệu một phút."]],
          ["我控制在一分钟以内，说重点。", "I'll keep it under a minute and stick to the point.", "Tôi giữ trong một phút, nói trọng tâm."],
          ["你听听我说得自然不自然。", "Listen and tell me if I sound natural.", "Bạn nghe xem tôi nói có tự nhiên không."],
        ],
        wrong: [
          ["我打算唱一首歌代替自我介绍。", "I'll sing a song instead of introducing myself.", "Tôi định hát một bài thay cho giới thiệu."],
          ["自我介绍越长越好，说半个小时。", "The longer the better: half an hour.", "Giới thiệu càng dài càng tốt, nói nửa tiếng."],
        ],
        v: [
          { npc: ["一分钟的自我介绍，你打算怎么说？", "How will you do a one-minute self-introduction?", "Giới thiệu một phút, bạn định nói thế nào?"], ok: ["很有条理！面试官最喜欢这样。", "Very well organised! Interviewers love that.", "Rất mạch lạc! Người phỏng vấn thích nhất kiểu này."] },
          {
            npc: ["来，练一下自我介绍，我给你计时。", "Come on, practise your introduction; I'll time you.", "Nào, tập giới thiệu đi, mình bấm giờ cho."],
            ok: ["不错，时间刚好，重点也清楚。", "Nice, right on time and the main points are clear.", "Tốt đấy, vừa đủ thời gian, trọng tâm cũng rõ."],
            say: [["我按教育、经验、优点、动机的顺序说。", "I'll go education, experience, strengths, motivation.", "Mình nói theo thứ tự học vấn, kinh nghiệm, điểm mạnh, động lực.", "detailed"], ["一分钟就够了，只说重点。", "A minute's enough; just the key points.", "Một phút là đủ, chỉ nói trọng tâm.", "direct"], ["你帮我听听，哪里不自然就告诉我。", "Listen for me and tell me what sounds unnatural.", "Bạn nghe giúp, chỗ nào không tự nhiên thì bảo mình.", "colloquial"]],
          },
          {
            npc: ["自我介绍准备好了吗？说给我听听。", "Is your introduction ready? Let me hear it.", "Chuẩn bị giới thiệu xong chưa? Nói mình nghe."],
            ok: ["比上次好多了，更像面试了。", "Much better than last time; it sounds like a real interview.", "Tốt hơn lần trước nhiều, giống phỏng vấn thật rồi."],
            say: [["先讲学历，然后讲经历和优点，最后讲动机。", "Degree first, then experience and strengths, motivation last.", "Nói học vấn trước, sau đó kinh nghiệm và điểm mạnh, cuối cùng là động lực.", "detailed"], ["我尽量说得短一点，不超过一分钟。", "I'll keep it short, no more than a minute.", "Mình cố nói ngắn, không quá một phút.", "polite"], ["你觉得我的语气自然吗？", "Does my tone sound natural to you?", "Bạn thấy giọng mình có tự nhiên không?", "warm"]],
          },
        ],
      },
      {
        id: "e4",
        title: ["修改中文简历", "Polish your Chinese resume", "Sửa CV tiếng Trung"],
        bg: "rj_home",
        npc: FRIEND,
        hot: H("rj_home", "resume", "laptop", "notes"),
        opts: [
          ["我把实习经历写得更具体了，加上了做过的事情和结果。", "I made my experience more specific, adding what I did and the results.", "Mình viết kinh nghiệm cụ thể hơn, thêm việc đã làm và kết quả.", true, ["In 实习经历, list what you did and the result: 负责… / 结果…", "Trong 实习经历, ghi việc đã làm và kết quả: 负责… / 结果…"]],
          ["教育背景要不要写成绩？", "Should I put my grades under education?", "Phần học vấn có nên ghi điểm không?"],
          ["个人优势这一段，我觉得太长了。", "I think the strengths section is too long.", "Đoạn điểm mạnh cá nhân, mình thấy dài quá."],
        ],
        wrong: [
          ["我在简历上写了我最喜欢的电视剧。", "I put my favourite TV drama on my resume.", "Mình ghi phim truyền hình yêu thích vào CV."],
          ["简历不用写电话，他们会猜。", "No need for a phone number; they'll guess.", "CV không cần ghi số điện thoại, họ sẽ đoán."],
        ],
        v: [
          { npc: ["你的简历我看了，有几个地方可以改。", "I read your resume; a few things could change.", "Mình xem CV của bạn rồi, có vài chỗ có thể sửa."], ok: ["对，这样面试官一看就明白。", "Yes, that way the interviewer gets it at a glance.", "Đúng, vậy người phỏng vấn nhìn là hiểu ngay."] },
          {
            npc: ["简历是第一印象，要写清楚。", "Your resume is the first impression; make it clear.", "CV là ấn tượng đầu tiên, phải viết rõ ràng."],
            ok: ["对，这样面试官一看就明白。", "Yes, that way the interviewer gets it at a glance.", "Đúng, vậy người phỏng vấn nhìn là hiểu ngay."],
            say: [["我在经历里加了具体做的事和结果。", "I added specific tasks and results to my experience.", "Mình thêm việc cụ thể và kết quả vào phần kinh nghiệm.", "detailed"], ["成绩好的话，写上会不会加分？", "If my grades are good, does adding them help?", "Điểm tốt thì ghi vào có được cộng điểm không?", "colloquial"], ["个人优势那段我想删短一点。", "I want to trim the strengths section.", "Đoạn điểm mạnh mình muốn rút ngắn.", "direct"]],
          },
          {
            npc: ["哪一部分你最想改？", "Which part do you most want to change?", "Bạn muốn sửa phần nào nhất?"],
            ok: ["对，这样面试官一看就明白。", "Yes, that way the interviewer gets it at a glance.", "Đúng, vậy người phỏng vấn nhìn là hiểu ngay."],
            say: [["实习经历，我想写出具体的成果。", "The experience section: I want concrete results.", "Phần kinh nghiệm, mình muốn ghi rõ thành quả.", "direct"], ["教育背景里要加课程或者成绩吗？", "Should education include courses or grades?", "Phần học vấn có nên thêm môn học hay điểm không?", "polite"], ["个人优势写得太多了，你帮我看看。", "I wrote too much under strengths; take a look.", "Phần điểm mạnh viết nhiều quá, bạn xem giúp.", "colloquial"]],
          },
        ],
      },
      {
        id: "e5",
        title: ["模拟面试", "Mock interview", "Phỏng vấn thử"],
        bg: "rj_home",
        npc: FRIEND,
        hot: H("rj_home", "laptop", "calendar", "notes"),
        opts: [
          ["谢谢你的建议，我回答的时候会多举例子。", "Thanks for the advice; I'll give more examples when I answer.", "Cảm ơn góp ý, khi trả lời mình sẽ đưa thêm ví dụ.", true, ["Taking feedback well (谢谢你的建议) is a soft skill interviewers notice too.", "Tiếp nhận góp ý tốt (谢谢你的建议) cũng là kỹ năng mềm mà người phỏng vấn để ý."]],
          ["我是不是说得太快了？", "Was I speaking too fast?", "Mình có nói nhanh quá không?"],
          ["再问我一个难一点的问题吧。", "Ask me a harder question.", "Hỏi mình một câu khó hơn đi."],
        ],
        wrong: [
          ["模拟面试太无聊了，我们去逛街吧。", "Mock interviews are boring; let's go shopping.", "Phỏng vấn thử chán quá, mình đi dạo phố đi."],
          ["你的问题太难了，我不回答了。", "Your question's too hard; I won't answer.", "Câu hỏi của bạn khó quá, mình không trả lời nữa."],
        ],
        v: [
          { npc: ["我当面试官！刚才你回答得不错，就是例子少了点。", "I'm the interviewer! Good answers, just a bit short on examples.", "Mình làm người phỏng vấn nhé! Bạn trả lời khá ổn, chỉ hơi ít ví dụ."], ok: ["好，再来一遍，你会更好。", "OK, once more and you'll be even better.", "Được, làm lại lần nữa, bạn sẽ tốt hơn."] },
          {
            npc: ["视频模拟一下吧。你觉得刚才哪里可以改进？", "Let's do a video mock. What could you improve from that?", "Mô phỏng qua video nhé. Bạn thấy vừa rồi chỗ nào cần cải thiện?"],
            ok: ["好，再来一遍，你会更好。", "OK, once more and you'll be even better.", "Được, làm lại lần nữa, bạn sẽ tốt hơn."],
            say: [["我应该多用具体的例子。", "I should use more concrete examples.", "Mình nên dùng nhiều ví dụ cụ thể hơn.", "direct"], ["我说话是不是有点快？", "Am I talking a little fast?", "Mình nói có hơi nhanh không?", "colloquial"], ["你可以问一个更难的问题吗？", "Could you ask a harder question?", "Bạn hỏi một câu khó hơn được không?", "polite"]],
          },
          {
            npc: ["说实话，你的回答有点像背书。", "Honestly, your answers sound a bit memorised.", "Nói thật, câu trả lời của bạn hơi giống học thuộc."],
            ok: ["好，再来一遍，你会更好。", "OK, once more and you'll be even better.", "Được, làm lại lần nữa, bạn sẽ tốt hơn."],
            say: [["有道理，我用自己的经历来说，会自然一些。", "Fair point; using my own experience will sound more natural.", "Có lý, mình dùng trải nghiệm của chính mình sẽ tự nhiên hơn.", "detailed"], ["那我放慢一点，你再听听。", "Then I'll slow down; listen again.", "Vậy mình nói chậm lại, bạn nghe lại nhé.", "colloquial"], ["换一个难题，我想多练练。", "Switch to a hard one; I want more practice.", "Đổi câu khó đi, mình muốn luyện thêm.", "direct"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["与招聘经理面谈", "Interviewing with the HR Manager", "Phỏng vấn với quản lý nhân sự"],
    summary: ["王经理 runs a structured round: your degree, your experience, strengths and a weakness, a customer complaint and your plans.", "王经理 phỏng vấn có cấu trúc: ngành học, kinh nghiệm, điểm mạnh và điểm yếu, một khiếu nại của khách và kế hoạch của bạn."],
    events: [
      {
        id: "e6",
        title: ["介绍教育背景", "Your education", "Giới thiệu học vấn"],
        bg: "rj_interview",
        npc: WANG,
        hot: H("rj_interview", "resume", "board", "notebook"),
        recall: [{ when: "cand:target=associate_first", npc: ["林小姐说您一开始看的是导购员，后来改投培训生。先说说您的专业吧。", "Ms Lin said you first looked at sales associate, then switched to trainee. Start with your major.", "Chị Lâm nói lúc đầu bạn xem vị trí bán hàng, sau đổi sang thực tập sinh. Trước tiên nói về ngành học nhé."] }],
        opts: [
          ["我学的专业和零售有关系，比如消费者行为和市场分析。", "My major relates to retail, for example consumer behaviour and market analysis.", "Ngành tôi học liên quan đến bán lẻ, ví dụ hành vi người tiêu dùng và phân tích thị trường.", true, ["Connect your degree to the job with 和…有关系 and one concrete course.", "Nối ngành học với công việc bằng 和…有关系 và một môn học cụ thể."]],
          ["大学的时候我参加过一个零售调研项目。", "At university I took part in a retail research project.", "Hồi đại học tôi tham gia một dự án khảo sát bán lẻ."],
          ["我的专业不完全一样，但学到的沟通能力很有用。", "My major isn't exactly the same, but the communication skills help a lot.", "Ngành tôi không hoàn toàn giống, nhưng kỹ năng giao tiếp học được rất hữu ích."],
        ],
        wrong: [
          ["我的专业是游泳，所以适合零售。", "My major is swimming, so I suit retail.", "Chuyên ngành của tôi là bơi lội, nên hợp với bán lẻ."],
          ["我不记得我学的是什么了。", "I can't remember what I studied.", "Tôi không nhớ mình học ngành gì."],
        ],
        v: [
          { npc: ["您的专业和零售运营有什么关系？", "How does your major relate to retail operations?", "Ngành học của bạn liên quan gì đến vận hành bán lẻ?"], ok: ["好，专业基础能帮您很快上手。", "Good, that foundation will help you get going fast.", "Tốt, nền tảng chuyên ngành sẽ giúp bạn bắt nhịp nhanh."] },
          {
            npc: ["我看了您的简历，说说您的学习背景。", "I've read your resume; tell me about your studies.", "Tôi xem CV rồi, nói về quá trình học của bạn."],
            ok: ["好，专业基础能帮您很快上手。", "Good, that foundation will help you get going fast.", "Tốt, nền tảng chuyên ngành sẽ giúp bạn bắt nhịp nhanh."],
            say: [["我的专业课里有消费者行为，和零售很相关。", "My courses included consumer behaviour, very relevant to retail.", "Môn chuyên ngành có hành vi người tiêu dùng, rất liên quan đến bán lẻ.", "detailed"], ["我在学校做过零售方面的调研。", "I did retail research at university.", "Tôi từng làm khảo sát về bán lẻ ở trường.", "direct"], ["专业不是零售，但沟通能力学得很扎实。", "Not a retail major, but I built solid communication skills.", "Ngành không phải bán lẻ, nhưng kỹ năng giao tiếp học rất vững.", "polite"]],
          },
          {
            npc: ["大学里学的东西，哪些能用到工作中？", "What from university can you use at work?", "Những gì học ở đại học có thể dùng trong công việc?"],
            ok: ["好，专业基础能帮您很快上手。", "Good, that foundation will help you get going fast.", "Tốt, nền tảng chuyên ngành sẽ giúp bạn bắt nhịp nhanh."],
            say: [["市场分析的方法可以用在门店销售上。", "Market analysis methods apply to store sales.", "Phương pháp phân tích thị trường có thể dùng cho bán hàng ở cửa hàng.", "formal"], ["我们做过一个调研项目，研究顾客为什么买东西。", "We did a project on why customers buy things.", "Bọn tôi làm một dự án tìm hiểu vì sao khách mua hàng.", "detailed"], ["主要是沟通和团队合作，这些都用得上。", "Mostly communication and teamwork; both are useful.", "Chủ yếu là giao tiếp và làm việc nhóm, đều dùng được.", "direct"]],
          },
        ],
      },
      {
        id: "e7",
        title: ["介绍以前的工作经验", "Your past experience", "Giới thiệu kinh nghiệm làm việc"],
        bg: "rj_interview",
        npc: WANG,
        hot: H("rj_interview", "resume", "card", "notebook"),
        mem: { 0: { cand: { experience: "parttime" } }, 1: { cand: { experience: "internship" } }, 2: { cand: { experience: "project", frontline: "limited" } } },
        opts: [
          ["我在超市做过一年兼职，负责收银和整理货架。", "I worked part-time at a supermarket for a year, on the till and shelves.", "Tôi làm thêm ở siêu thị một năm, phụ trách thu ngân và sắp xếp kệ hàng.", true, ["负责… (was responsible for) is the key verb for describing past duties.", "负责… (phụ trách) là động từ chính khi kể nhiệm vụ trước đây."]],
          ["我在一家电商公司实习过三个月，主要做数据整理。", "I interned at an e-commerce firm for three months, mainly sorting data.", "Tôi thực tập ở công ty thương mại điện tử ba tháng, chủ yếu sắp xếp dữ liệu."],
          ["我没有门店经验，不过做过一个学校的零售项目。", "I have no store experience, but I did a university retail project.", "Tôi chưa có kinh nghiệm cửa hàng, nhưng làm một dự án bán lẻ ở trường."],
        ],
        replies: {
          0: ["有门店一线经验，很好。", "Shop-floor experience: very good.", "Có kinh nghiệm tuyến đầu, rất tốt."],
          1: ["数据整理对运营很有用。不过门店一线您了解多少？", "Data work helps operations. But how much do you know about the shop floor?", "Xử lý dữ liệu rất có ích cho vận hành. Nhưng bạn hiểu tuyến đầu được bao nhiêu?"],
          2: ["谢谢您说实话。那您愿意先去门店轮岗吗？", "Thanks for being honest. Would you be willing to rotate through stores first?", "Cảm ơn bạn nói thật. Vậy bạn có sẵn lòng luân chuyển ở cửa hàng trước không?"],
        },
        wrong: [
          ["我以前的工作是当宇航员。", "I used to be an astronaut.", "Công việc trước đây của tôi là phi hành gia."],
          ["我在超市负责吃样品。", "At the supermarket I was in charge of eating samples.", "Ở siêu thị tôi phụ trách ăn hàng mẫu."],
        ],
        v: [
          { npc: ["说说您的实习或者兼职经历。", "Tell me about your internships or part-time work.", "Nói về kinh nghiệm thực tập hoặc làm thêm của bạn."], ok: ["好的，我了解了。", "OK, I see.", "Được, tôi hiểu rồi."] },
          {
            npc: ["您以前做过和零售相关的工作吗？", "Have you done any retail-related work before?", "Trước đây bạn làm việc gì liên quan đến bán lẻ chưa?"],
            ok: ["好的，我了解了。", "OK, I see.", "Được, tôi hiểu rồi."],
            say: [["做过，在超市兼职了一年，收银、理货都做。", "Yes, a year part-time at a supermarket, till and shelves.", "Có, làm thêm ở siêu thị một năm, cả thu ngân lẫn xếp hàng.", "detailed"], ["我在电商公司实习，负责整理销售数据。", "I interned at an e-commerce company, organising sales data.", "Tôi thực tập ở công ty TMĐT, phụ trách sắp xếp số liệu bán hàng.", "direct"], ["门店的工作没做过，只做过学校项目。", "No store work, only a university project.", "Chưa làm ở cửa hàng, chỉ làm dự án ở trường.", "polite"]],
          },
          {
            npc: ["您简历上的经历，能具体讲讲吗？", "Can you go into the experience on your resume?", "Kinh nghiệm trên CV, bạn kể cụ thể được không?"],
            ok: ["好的，我了解了。", "OK, I see.", "Được, tôi hiểu rồi."],
            say: [["我在超市兼职过，主要负责收银和货架。", "I worked part-time at a supermarket, mainly till and shelves.", "Tôi từng làm thêm ở siêu thị, chủ yếu thu ngân và kệ hàng.", "direct"], ["我有三个月的电商实习，做数据整理和报表。", "Three months interning in e-commerce, doing data and reports.", "Tôi có ba tháng thực tập TMĐT, làm dữ liệu và báo cáo.", "detailed"], ["说实话，我还没在门店工作过，只有学校的项目经验。", "Honestly, I haven't worked in a store yet; just a university project.", "Nói thật, tôi chưa làm ở cửa hàng, chỉ có kinh nghiệm dự án ở trường.", "formal"]],
          },
        ],
      },
      {
        id: "e8",
        title: ["你的优点和缺点是什么", "Strengths and weaknesses", "Điểm mạnh và điểm yếu"],
        bg: "rj_interview",
        npc: WANG,
        hot: H("rj_interview", "notebook", "board", "water"),
        mem: { 0: { cand: { weakness: "speaking" } }, 1: { cand: { weakness: "detail" } }, 2: { cand: { weakness: "pace" } } },
        opts: [
          ["我的缺点是在很多人面前讲话会紧张，现在我在多练习。", "My weakness is getting nervous speaking in front of groups; I'm practising more.", "Điểm yếu của tôi là căng thẳng khi nói trước đông người, giờ tôi đang luyện tập nhiều hơn.", true, ["A real weakness + what you're doing about it (现在我在…) sounds honest, not rehearsed.", "Điểm yếu thật + việc bạn đang làm để cải thiện (现在我在…) nghe chân thành, không học thuộc."]],
          ["我有时候太注意细节，现在会先分清楚重点。", "I sometimes focus too much on detail; now I sort priorities first.", "Đôi khi tôi quá chú ý tiểu tiết, giờ tôi phân rõ trọng tâm trước."],
          ["中文说得快的时候我会听漏，所以我会再确认一遍。", "When Chinese gets fast I miss things, so I always double-check.", "Khi tiếng Trung nói nhanh tôi hay nghe sót, nên tôi luôn xác nhận lại."],
        ],
        replies: {
          0: ["知道自己的问题，也在改进，这很好。", "You know your weak spot and you're working on it: good.", "Biết vấn đề của mình và đang cải thiện, rất tốt."],
          1: ["注意细节在门店也不是坏事，分清重点就好。", "Attention to detail isn't bad in a store; just keep priorities clear.", "Chú ý chi tiết ở cửa hàng không phải điều xấu, phân rõ trọng tâm là được."],
          2: ["会主动确认，这个习惯很专业。", "Checking back is a very professional habit.", "Chủ động xác nhận lại, thói quen này rất chuyên nghiệp."],
        },
        wrong: [
          ["我没有缺点，我是完美的。", "I have no weaknesses; I'm perfect.", "Tôi không có điểm yếu, tôi hoàn hảo."],
          ["我的缺点是太喜欢吃火锅。", "My weakness is liking hot pot too much.", "Điểm yếu của tôi là quá thích ăn lẩu."],
        ],
        v: [
          { npc: ["您觉得自己有什么缺点？", "What would you say your weaknesses are?", "Bạn thấy mình có điểm yếu gì?"], ok: ["好，谢谢您的坦诚。", "Good, thank you for being frank.", "Được, cảm ơn sự thẳng thắn của bạn."] },
          {
            npc: ["优点刚才说了，那缺点呢？要说真的。", "We covered strengths. And weaknesses? A real one.", "Điểm mạnh nói rồi, còn điểm yếu? Phải nói thật nhé."],
            ok: ["好，谢谢您的坦诚。", "Good, thank you for being frank.", "Được, cảm ơn sự thẳng thắn của bạn."],
            say: [["当众讲话我会紧张，所以我常常练习。", "Public speaking makes me nervous, so I practise often.", "Nói trước đông người tôi hay hồi hộp, nên tôi thường xuyên luyện.", "direct"], ["我容易太追求细节，现在会先抓重点。", "I can over-focus on detail; now I grab the key points first.", "Tôi dễ quá cầu toàn chi tiết, giờ tôi nắm trọng tâm trước.", "detailed"], ["别人说话太快，我可能听不全，会再问一下。", "If people talk too fast I may miss bits, so I ask again.", "Người khác nói quá nhanh tôi có thể nghe không hết, sẽ hỏi lại.", "colloquial"]],
          },
          {
            npc: ["每个人都有不足，您的是什么？", "Everyone has shortcomings. What are yours?", "Ai cũng có thiếu sót, của bạn là gì?"],
            ok: ["好，谢谢您的坦诚。", "Good, thank you for being frank.", "Được, cảm ơn sự thẳng thắn của bạn."],
            say: [["我公开演讲还不够好，正在报班练习。", "My public speaking isn't good enough yet; I'm taking a class.", "Kỹ năng thuyết trình chưa tốt, tôi đang học lớp để luyện.", "polite"], ["有时候我花太多时间在小事上，现在会先排优先级。", "I sometimes spend too long on small things; now I prioritise first.", "Đôi khi tôi tốn quá nhiều thời gian vào việc nhỏ, giờ tôi xếp ưu tiên trước.", "formal"], ["我的听力在语速快的时候还不够，所以会确认重点。", "My listening isn't there yet at fast speeds, so I confirm the key points.", "Khả năng nghe của tôi khi nói nhanh còn chưa đủ, nên tôi xác nhận lại ý chính.", "detailed"]],
          },
        ],
      },
      {
        id: "e9",
        title: ["如何处理客户投诉", "Handling a complaint", "Xử lý khiếu nại khách hàng"],
        bg: "rj_interview",
        npc: WANG,
        hot: H("rj_interview", "board", "notebook", "resume"),
        opts: [
          ["我会先听顾客说完，表示理解，再看看怎么帮他解决。", "I'd first hear the customer out, show I understand, then see how to solve it.", "Tôi sẽ nghe khách nói hết, thể hiện sự thông cảm, rồi xem cách giúp giải quyết.", true, ["先听…再… : listen first, then fix. Empathy (表示理解) before solutions.", "先听…再…: nghe trước, xử lý sau. Thông cảm (表示理解) trước khi đưa giải pháp."]],
          ["我会先道歉，然后问清楚问题在哪里。", "I'd apologise first, then find out exactly what went wrong.", "Tôi sẽ xin lỗi trước, rồi hỏi rõ vấn đề ở đâu."],
          ["如果我解决不了，我会马上请店长帮忙。", "If I can't solve it, I'll get the store manager straight away.", "Nếu tôi không giải quyết được, sẽ nhờ cửa hàng trưởng ngay."],
        ],
        wrong: [
          ["我会告诉顾客这不是我的问题。", "I'd tell the customer it's not my problem.", "Tôi sẽ nói với khách đây không phải lỗi của tôi."],
          ["我会假装没听见。", "I'd pretend I didn't hear.", "Tôi sẽ giả vờ không nghe thấy."],
        ],
        v: [
          { npc: ["如果一位顾客很生气地来投诉，您会怎么做？", "If a customer comes to complain, very angry, what would you do?", "Nếu một khách hàng rất tức giận đến khiếu nại, bạn sẽ làm gì?"], ok: ["冷静、有同理心，这正是门店需要的。", "Calm and empathetic: exactly what a store needs.", "Bình tĩnh, biết thông cảm, đúng là điều cửa hàng cần."] },
          {
            npc: ["顾客说买的东西有问题，大声抱怨，您怎么处理？", "A customer says the product is faulty and complains loudly. How do you handle it?", "Khách nói hàng mua bị lỗi, phàn nàn lớn tiếng, bạn xử lý thế nào?"],
            ok: ["冷静、有同理心，这正是门店需要的。", "Calm and empathetic: exactly what a store needs.", "Bình tĩnh, biết thông cảm, đúng là điều cửa hàng cần."],
            say: [["先让顾客把话说完，表示理解，再想办法。", "Let them finish, show understanding, then find a fix.", "Để khách nói hết, bày tỏ thông cảm, rồi tìm cách.", "detailed"], ["先说声对不起，再问具体是什么问题。", "Say sorry first, then ask what exactly is wrong.", "Xin lỗi trước, rồi hỏi cụ thể vấn đề là gì.", "direct"], ["我处理不了的话，会马上找店长。", "If I can't handle it, I'll get the manager at once.", "Nếu tôi không xử lý được, sẽ tìm cửa hàng trưởng ngay.", "polite"]],
          },
          {
            npc: ["遇到不开心的顾客，第一步做什么？", "With an unhappy customer, what's your first step?", "Gặp khách không vui, bước đầu tiên làm gì?"],
            ok: ["冷静、有同理心，这正是门店需要的。", "Calm and empathetic: exactly what a store needs.", "Bình tĩnh, biết thông cảm, đúng là điều cửa hàng cần."],
            say: [["第一步是认真听，让顾客感觉被重视。", "Step one: listen carefully so they feel taken seriously.", "Bước đầu là lắng nghe nghiêm túc để khách thấy được coi trọng.", "formal"], ["先道歉，安抚一下顾客的情绪。", "Apologise first and calm them down.", "Xin lỗi trước, xoa dịu cảm xúc của khách.", "warm"], ["问题大的话，我会请店长来处理。", "If it's serious, I'll ask the manager to deal with it.", "Nếu chuyện lớn, tôi sẽ mời cửa hàng trưởng xử lý.", "direct"]],
          },
        ],
      },
      {
        id: "e10",
        title: ["未来有什么计划", "Your future plans", "Kế hoạch tương lai"],
        bg: "rj_interview",
        npc: WANG,
        hot: H("rj_interview", "board", "card", "notebook"),
        mem: { 0: { cand: { goal: "store_manager" } }, 1: { cand: { goal: "analyst" } }, 2: { cand: { goal: "regional" } } },
        opts: [
          ["我希望先把门店的工作学好，三到五年后能当店长。", "I want to master store work first and become a store manager in three to five years.", "Tôi muốn học tốt công việc cửa hàng trước, ba đến năm năm sau làm cửa hàng trưởng.", true, ["A realistic short-term goal (先…) plus a 3–5 year goal sounds grounded.", "Mục tiêu ngắn hạn thực tế (先…) cộng mục tiêu 3–5 năm nghe rất vững vàng."]],
          ["我想以后做运营数据分析。", "Later I'd like to do operations data analysis.", "Sau này tôi muốn làm phân tích dữ liệu vận hành."],
          ["我的目标是将来负责一个区域的门店。", "My goal is to run a region's stores one day.", "Mục tiêu của tôi là sau này phụ trách cửa hàng của một khu vực."],
        ],
        replies: {
          0: ["目标很清楚，也很实际。", "A clear and realistic goal.", "Mục tiêu rõ ràng, cũng rất thực tế."],
          1: ["数据分析岗位在总部，先在门店打好基础会更有帮助。", "Analysis roles are at HQ; a store foundation first will help.", "Vị trí phân tích ở trụ sở, có nền tảng ở cửa hàng trước sẽ có ích hơn."],
          2: ["有野心是好事，不过要一步一步来。", "Ambition is good, but take it step by step.", "Có hoài bão là tốt, nhưng phải từng bước một."],
        },
        wrong: [
          ["我的计划是明年退休。", "My plan is to retire next year.", "Kế hoạch của tôi là năm sau nghỉ hưu."],
          ["我没有计划，看心情吧。", "No plan; depends on my mood.", "Tôi không có kế hoạch, tùy tâm trạng."],
        ],
        v: [
          { npc: ["您对未来几年有什么打算？", "What are your plans for the next few years?", "Bạn có dự định gì cho vài năm tới?"], ok: ["好的，今天的面试就到这里。", "Good, that's all for today's interview.", "Được, buổi phỏng vấn hôm nay đến đây."] },
          {
            npc: ["五年以后，您希望自己在做什么？", "Where do you see yourself in five years?", "Năm năm sau, bạn mong mình đang làm gì?"],
            ok: ["好的，今天的面试就到这里。", "Good, that's all for today's interview.", "Được, buổi phỏng vấn hôm nay đến đây."],
            say: [["先学好门店工作，几年后争取当店长。", "Learn the store work first, then aim for store manager in a few years.", "Học tốt việc cửa hàng trước, vài năm sau phấn đấu làm cửa hàng trưởng.", "detailed"], ["我对数据分析更有兴趣，想往这方面发展。", "I'm more into data analysis and want to grow that way.", "Tôi hứng thú với phân tích dữ liệu hơn, muốn phát triển theo hướng này.", "direct"], ["希望有一天能管理一个区域的门店。", "I hope to manage a region's stores one day.", "Mong có ngày được quản lý cửa hàng của một khu vực.", "polite"]],
          },
          {
            npc: ["在这个岗位上，您最想学到什么？", "What do you most want to learn in this role?", "Ở vị trí này, bạn muốn học được gì nhất?"],
            ok: ["好的，今天的面试就到这里。", "Good, that's all for today's interview.", "Được, buổi phỏng vấn hôm nay đến đây."],
            say: [["门店管理，这是我当店长的第一步。", "Store management: my first step toward store manager.", "Quản lý cửa hàng, đây là bước đầu để tôi làm cửa hàng trưởng.", "direct"], ["怎么用数据发现门店的问题。", "How to use data to spot problems in a store.", "Cách dùng dữ liệu để phát hiện vấn đề của cửa hàng.", "detailed"], ["多门店的运营方法，为以后管区域做准备。", "Multi-store operations, to prepare for running a region.", "Phương pháp vận hành nhiều cửa hàng, chuẩn bị cho việc quản lý khu vực sau này.", "formal"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["面试后的沟通", "Following Up After the Interview", "Liên lạc sau phỏng vấn"],
    summary: ["A polite follow-up to 林小姐, then the good news: you passed round one and can book the operations round.", "Nhắn hỏi thăm lịch sự với chị Lâm, rồi tin vui: bạn qua vòng một và có thể đặt lịch vòng vận hành."],
    events: [
      {
        id: "e11",
        title: ["询问面试结果", "Follow up politely", "Hỏi kết quả phỏng vấn"],
        bg: "rj_chat",
        npc: LIN,
        hot: H("rj_chat", "bubble", "input", "calendar"),
        opts: [
          ["林小姐您好，想问一下面试结果大概什么时候出来？", "Hello Ms Lin, may I ask roughly when the results will be out?", "Chào chị Lâm, cho tôi hỏi khoảng khi nào có kết quả phỏng vấn ạ?", true, ["想问一下 + 大概 softens a follow-up so it doesn't sound pushy.", "想问一下 + 大概 làm câu hỏi thăm mềm mại, không gây áp lực."]],
          ["打扰了，请问招聘流程现在到哪一步了？", "Sorry to bother you, what stage is the process at now?", "Làm phiền chị, xin hỏi quy trình tuyển giờ đến bước nào rồi ạ?"],
          ["谢谢上次的面试，我还是很希望加入星禾。", "Thanks for the interview; I'm still very keen to join Xinghe.", "Cảm ơn buổi phỏng vấn lần trước, tôi vẫn rất mong được gia nhập Tinh Hòa."],
        ],
        wrong: [
          ["为什么还不给我工作？快点！", "Why haven't you given me the job yet? Hurry up!", "Sao chưa cho tôi việc? Nhanh lên!"],
          ["林小姐，今天的天气怎么样？", "Ms Lin, how's the weather today?", "Chị Lâm, hôm nay thời tiết thế nào?"],
        ],
        v: [
          { npc: ["您好，有什么事吗？", "Hello, what can I do for you?", "Chào bạn, có việc gì không?"], ok: ["这周五之前会通知您，请耐心等一下。", "We'll let you know before Friday; please bear with us.", "Trước thứ Sáu tuần này sẽ báo bạn, chờ thêm chút nhé."] },
          {
            npc: ["您好，收到您的消息了。", "Hello, I got your message.", "Chào bạn, tôi nhận được tin nhắn rồi."],
            ok: ["这周五之前会通知您，请耐心等一下。", "We'll let you know before Friday; please bear with us.", "Trước thứ Sáu tuần này sẽ báo bạn, chờ thêm chút nhé."],
            say: [["想问问面试结果什么时候能知道？", "When can I find out the result?", "Cho hỏi khi nào biết kết quả phỏng vấn?", "polite"], ["不好意思打扰，流程进行到哪儿了？", "Sorry to trouble you, how far along is the process?", "Xin lỗi làm phiền, quy trình đến đâu rồi ạ?", "formal"], ["谢谢您安排面试，我对这个职位还是很有兴趣。", "Thanks for arranging the interview; I'm still very interested.", "Cảm ơn chị sắp xếp phỏng vấn, tôi vẫn rất quan tâm vị trí này.", "warm"]],
          },
          {
            npc: ["您好！最近面试的人比较多。", "Hello! We've had a lot of interviews lately.", "Chào bạn! Dạo này người phỏng vấn khá đông."],
            ok: ["这周五之前会通知您，请耐心等一下。", "We'll let you know before Friday; please bear with us.", "Trước thứ Sáu tuần này sẽ báo bạn, chờ thêm chút nhé."],
            say: [["明白，那大概什么时候会有结果？", "I see. Roughly when will there be a result?", "Tôi hiểu, vậy khoảng khi nào có kết quả ạ?", "direct"], ["辛苦了，请问下一步是什么？", "Thanks for your hard work. What's the next step?", "Chị vất vả rồi, xin hỏi bước tiếp theo là gì ạ?", "polite"], ["理解，我还是很期待加入你们。", "Understood; I'm still looking forward to joining you.", "Hiểu ạ, tôi vẫn rất mong được gia nhập.", "warm"]],
          },
        ],
      },
      {
        id: "e12",
        title: ["收到下一轮面试通知", "Book the next round", "Nhận thông báo vòng tiếp theo"],
        bg: "rj_chat",
        npc: LIN,
        hot: H("rj_chat", "invite", "calendar", "bubble"),
        opts: [
          ["太好了，谢谢！周三下午两点我可以，请问需要准备什么？", "Great, thanks! Wednesday at 2 p.m. works. What should I prepare?", "Tuyệt quá, cảm ơn! Chiều thứ Tư hai giờ tôi được, xin hỏi cần chuẩn bị gì ạ?", true, ["Confirm the time and ask what to prepare: two things HR loves to hear.", "Xác nhận giờ và hỏi cần chuẩn bị gì: hai điều nhân sự rất thích nghe."]],
          ["收到，周三两点准时到。", "Got it, Wednesday two o'clock, I'll be on time.", "Đã nhận, hai giờ thứ Tư tôi đến đúng giờ."],
          ["周三我有课，能改到周四吗？", "I have class on Wednesday. Could it be Thursday?", "Thứ Tư tôi có tiết học, đổi sang thứ Năm được không ạ?"],
        ],
        replies: {
          0: ["带一份简历就行，陈主管可能会问一些门店的问题。", "Just bring a resume; Ms Chen may ask some store questions.", "Mang một bản CV là được, chị Trần có thể hỏi vài câu về cửa hàng."],
          1: ["好的，到了前台说找陈主管就可以。", "OK, at reception just ask for Ms Chen.", "Được, đến lễ tân nói tìm chị Trần là được."],
          2: ["可以，那改到周四下午三点。", "Sure, let's move it to Thursday at 3 p.m.", "Được, vậy đổi sang ba giờ chiều thứ Năm."],
        },
        wrong: [
          ["我不想再面试了，直接给我发工资吧。", "No more interviews; just pay me.", "Tôi không muốn phỏng vấn nữa, trả lương luôn đi."],
          ["周三我要去看熊猫。", "On Wednesday I'm going to see pandas.", "Thứ Tư tôi đi xem gấu trúc."],
        ],
        v: [
          { npc: ["恭喜您通过了第一轮！下一轮是和零售运营主管面谈，周三下午两点可以吗？", "Congratulations, you passed round one! Next is the operations manager, Wednesday at 2 p.m.?", "Chúc mừng bạn qua vòng một! Vòng tiếp theo gặp trưởng nhóm vận hành, chiều thứ Tư hai giờ được không?"], ok: ["好的，到时候见。", "Great, see you then.", "Được, hẹn gặp lúc đó."] },
          {
            npc: ["好消息！您进入第二轮了。周三下午两点有空吗？", "Good news! You're through to round two. Free Wednesday at 2?", "Tin vui! Bạn vào vòng hai rồi. Chiều thứ Tư hai giờ rảnh không?"],
            ok: ["好的，到时候见。", "Great, see you then.", "Được, hẹn gặp lúc đó."],
            say: [["谢谢！周三两点没问题，我需要准备什么吗？", "Thanks! Wednesday at two is fine. Do I need to prepare anything?", "Cảm ơn! Hai giờ thứ Tư không vấn đề, tôi cần chuẩn bị gì không ạ?", "polite"], ["好的，我准时到。", "OK, I'll be on time.", "Vâng, tôi sẽ đến đúng giờ.", "direct"], ["不好意思，周三不太方便，周四行吗？", "Sorry, Wednesday's awkward. Would Thursday work?", "Xin lỗi, thứ Tư không tiện lắm, thứ Năm được không ạ?", "formal"]],
          },
          {
            npc: ["您好，第二轮面试安排在周三下午两点。", "Hello, round two is set for Wednesday at 2 p.m.", "Chào bạn, phỏng vấn vòng hai xếp vào chiều thứ Tư lúc hai giờ."],
            ok: ["好的，到时候见。", "Great, see you then.", "Được, hẹn gặp lúc đó."],
            say: [["太好了！请问面试需要带什么材料？", "Great! What documents should I bring?", "Tuyệt quá! Xin hỏi phỏng vấn cần mang tài liệu gì ạ?", "polite"], ["收到，谢谢林小姐。", "Received, thank you Ms Lin.", "Đã nhận, cảm ơn chị Lâm.", "warm"], ["周三下午我有课，可以换到周四吗？", "I have class Wednesday afternoon; can we switch to Thursday?", "Chiều thứ Tư tôi có tiết, đổi sang thứ Năm được không ạ?", "detailed"]],
          },
        ],
      },
    ],
  },
];
