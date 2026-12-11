import type { ArcSrc } from "@/data/story/author";
import { CHEN, H, LI } from "../world";

/** HSK 5 · 展示零售行业的实际工作能力: the operations round, a store visit and a data assessment. */
export const RJ_HSK5: ArcSrc[] = [
  {
    id: "arc1",
    title: ["业务部门面试", "Interviewing with the Retail Operations Manager", "Phỏng vấn với bộ phận vận hành"],
    summary: ["陈主管 wants practical answers: daily store running, lifting sales, complaints, stock-outs, teamwork and one real success story.", "陈主管 muốn câu trả lời thực tế: vận hành hằng ngày, tăng doanh số, khiếu nại, hết hàng, phối hợp nhóm và một câu chuyện thành công thật."],
    events: [
      {
        id: "e1",
        title: ["了解门店运营", "Daily store operations", "Tìm hiểu vận hành cửa hàng"],
        bg: "rj_interview",
        npc: CHEN,
        hot: H("rj_interview", "board", "notebook", "resume"),
        recall: [{ when: "cand:frontline=limited", npc: ["王经理说您门店经验不多。培训生前半年都在门店轮岗，开店、理货、收银都要做，您能接受吗？", "Mr Wang said you've little store experience. Trainees spend six months rotating through stores: opening, stocking, the till. Is that OK with you?", "Anh Vương nói bạn ít kinh nghiệm cửa hàng. Thực tập sinh nửa năm đầu luân chuyển ở cửa hàng: mở cửa, xếp hàng, thu ngân đều làm, bạn chấp nhận được không?"] }],
        opts: [
          ["我理解门店每天要开店检查、补货、服务顾客，晚上还要盘点和交接。", "As I understand it, every day there's the opening check, restocking, serving customers, then counts and handover at night.", "Tôi hiểu mỗi ngày cửa hàng phải kiểm tra mở cửa, bổ sung hàng, phục vụ khách, tối còn kiểm kê và bàn giao.", true, ["Walk through the day in order (开店→补货→服务→盘点): it shows you understand the rhythm.", "Kể theo trình tự trong ngày (mở cửa→bổ sung hàng→phục vụ→kiểm kê): cho thấy bạn hiểu nhịp làm việc."]],
          ["我愿意先在门店轮岗，从最基础的工作做起。", "I'm happy to rotate through stores first and start from the basics.", "Tôi sẵn lòng luân chuyển ở cửa hàng trước, bắt đầu từ việc cơ bản nhất."],
          ["想请教一下，一家门店一天的重点工作是什么？", "May I ask, what are a store's key tasks each day?", "Cho tôi hỏi, việc trọng tâm một ngày của cửa hàng là gì?"],
        ],
        wrong: [
          ["门店运营就是每天开门关门，没什么难的。", "Store operations is just opening and closing; nothing to it.", "Vận hành cửa hàng chỉ là mở cửa đóng cửa, chẳng có gì khó."],
          ["我希望一直在办公室，不去门店。", "I'd like to stay in the office and never go to stores.", "Tôi mong luôn ở văn phòng, không xuống cửa hàng."],
        ],
        v: [
          { npc: ["您对门店的日常运营了解多少？", "How much do you know about daily store operations?", "Bạn hiểu bao nhiêu về vận hành hằng ngày của cửa hàng?"], ok: ["对，门店的工作很细，基础打好了，以后做管理才有底气。", "Right, store work is detailed; get the basics down and you'll manage with confidence later.", "Đúng, việc ở cửa hàng rất tỉ mỉ, nền tảng vững thì sau làm quản lý mới tự tin."] },
          {
            npc: ["星禾在广州有六十多家店，您觉得一家门店每天在忙什么？", "Xinghe has over sixty stores in Guangzhou. What do you think a store is busy with each day?", "Tinh Hòa có hơn sáu mươi cửa hàng ở Quảng Châu, bạn nghĩ một cửa hàng mỗi ngày bận gì?"],
            ok: ["对，门店的工作很细，基础打好了，以后做管理才有底气。", "Right, store work is detailed; get the basics down and you'll manage with confidence later.", "Đúng, việc ở cửa hàng rất tỉ mỉ, nền tảng vững thì sau làm quản lý mới tự tin."],
            say: [["开店检查、补货、接待顾客，关门前盘点交接。", "Opening checks, restocking, serving customers, then counts and handover before closing.", "Kiểm tra mở cửa, bổ sung hàng, tiếp khách, trước khi đóng cửa thì kiểm kê bàn giao.", "detailed"], ["我可以先去门店轮岗，什么都学。", "I can rotate through stores first and learn everything.", "Tôi có thể luân chuyển cửa hàng trước, học mọi thứ.", "direct"], ["您能说说门店每天最重要的是哪几件事吗？", "Could you tell me the most important daily tasks?", "Chị có thể nói những việc quan trọng nhất mỗi ngày không?", "polite"]],
          },
          {
            npc: ["培训生一开始在门店，您知道要做哪些事吗？", "Trainees start in a store. Do you know what you'd do?", "Thực tập sinh ban đầu ở cửa hàng, bạn biết phải làm những việc gì không?"],
            ok: ["对，门店的工作很细，基础打好了，以后做管理才有底气。", "Right, store work is detailed; get the basics down and you'll manage with confidence later.", "Đúng, việc ở cửa hàng rất tỉ mỉ, nền tảng vững thì sau làm quản lý mới tự tin."],
            say: [["从早上的开店检查到晚上的盘点，每个环节都要跟。", "From the morning opening check to the evening count, every step.", "Từ kiểm tra mở cửa buổi sáng đến kiểm kê buổi tối, mỗi khâu đều phải theo.", "formal"], ["没问题，基础工作我都愿意做。", "No problem, I'm willing to do all the basic work.", "Không vấn đề, việc cơ bản tôi đều sẵn lòng làm.", "warm"], ["想了解一下，培训生在门店主要负责哪块？", "I'd like to know which part trainees mainly handle in store.", "Tôi muốn tìm hiểu, thực tập sinh ở cửa hàng chủ yếu phụ trách mảng nào?", "polite"]],
          },
        ],
      },
      {
        id: "e2",
        title: ["如何提高销售额", "Raising sales", "Làm sao tăng doanh số"],
        bg: "rj_interview",
        npc: CHEN,
        hot: H("rj_interview", "board", "notebook", "water"),
        mem: { 2: { cand: { claim: "overpromise" } } },
        opts: [
          ["我会从客流、陈列、促销和服务四个方面看，先找出最弱的一环。", "I'd look at traffic, display, promotions and service, and find the weakest link first.", "Tôi sẽ xem bốn mặt: lượng khách, trưng bày, khuyến mãi và dịch vụ, tìm khâu yếu nhất trước.", true, ["A framework (四个方面) then a priority (最弱的一环) beats a list of random ideas.", "Một khung (bốn mặt) rồi một ưu tiên (khâu yếu nhất) tốt hơn liệt kê ý tưởng rời rạc."]],
          ["把热卖商品放在显眼的位置，再配合促销活动。", "Put best-sellers in prominent spots and back them with promotions.", "Đặt hàng bán chạy ở vị trí dễ thấy, kết hợp chương trình khuyến mãi."],
          ["我有信心三个月让销售额翻一倍。", "I'm confident I can double sales in three months.", "Tôi tự tin ba tháng sẽ tăng gấp đôi doanh số."],
        ],
        replies: {
          0: ["思路很清楚，先诊断再开方。", "Very clear: diagnose before prescribing.", "Hướng suy nghĩ rất rõ, chẩn đoán trước rồi mới kê đơn."],
          1: ["陈列和促销确实有用，不过也要看毛利。", "Display and promotions do help, but watch the margin.", "Trưng bày và khuyến mãi đúng là có tác dụng, nhưng cũng phải xem biên lợi nhuận."],
          2: ["翻一倍？这个说法我先记下，后面我们用数据看看。", "Double? I'll note that claim; later we'll check it against the data.", "Gấp đôi? Câu này tôi ghi lại, lát nữa mình xem bằng số liệu."],
        },
        wrong: [
          ["提高销售额最好的办法是把所有商品都涨价一倍。", "The best way to raise sales is to double every price.", "Cách tăng doanh số tốt nhất là tăng giá mọi mặt hàng gấp đôi."],
          ["让员工每天在门口唱歌就行了。", "Just have staff sing at the door every day.", "Chỉ cần cho nhân viên hát ở cửa mỗi ngày là được."],
        ],
        v: [
          { npc: ["如果让您提高一家门店的销售额，您会从哪里入手？", "If you had to raise a store's sales, where would you start?", "Nếu giao bạn tăng doanh số một cửa hàng, bạn bắt đầu từ đâu?"], ok: ["好，我们待会儿看数据。", "OK, we'll look at the data later.", "Được, lát nữa xem số liệu."] },
          {
            npc: ["销售额上不去，一般是什么原因？您怎么改？", "When sales won't grow, what's usually the cause? How would you fix it?", "Doanh số không lên, thường do nguyên nhân gì? Bạn sửa thế nào?"],
            ok: ["好，我们待会儿看数据。", "OK, we'll look at the data later.", "Được, lát nữa xem số liệu."],
            say: [["我会把客流、陈列、促销、服务都过一遍，找到短板。", "I'd go through traffic, display, promotions and service to find the weak spot.", "Tôi sẽ rà qua lượng khách, trưng bày, khuyến mãi, dịch vụ để tìm điểm yếu.", "detailed"], ["热卖品放到显眼的地方，再搞点促销。", "Move best-sellers somewhere visible and run some promotions.", "Đưa hàng bán chạy ra chỗ dễ thấy, rồi làm ít khuyến mãi.", "colloquial"], ["给我三个月，销售额能翻一番。", "Give me three months and sales will double.", "Cho tôi ba tháng, doanh số có thể gấp đôi.", "direct"]],
          },
          {
            npc: ["说说您提高销售额的思路。", "Tell me how you'd think about lifting sales.", "Nói về hướng tăng doanh số của bạn."],
            ok: ["好，我们待会儿看数据。", "OK, we'll look at the data later.", "Được, lát nữa xem số liệu."],
            say: [["先分析客流、转化和客单价，哪个最低就先改哪个。", "Analyse traffic, conversion and basket size first; fix the lowest one first.", "Phân tích lượng khách, chuyển đổi và giá trị đơn trước, cái nào thấp nhất thì sửa trước.", "formal"], ["调整商品陈列，把促销做得更显眼。", "Rework the displays and make promotions stand out more.", "Điều chỉnh trưng bày, làm khuyến mãi nổi bật hơn.", "direct"], ["我保证三个月内销售额翻倍。", "I guarantee sales will double within three months.", "Tôi đảm bảo trong ba tháng doanh số tăng gấp đôi.", "polite"]],
          },
        ],
      },
      {
        id: "e3",
        title: ["如何处理顾客投诉", "A complaint on the floor", "Xử lý khiếu nại tại cửa hàng"],
        bg: "rj_interview",
        npc: CHEN,
        hot: H("rj_interview", "board", "notebook", "card"),
        opts: [
          ["先把顾客请到服务台，听清楚问题，按退换货政策处理，最后记录下来。", "Bring the customer to the service desk, get the facts, apply the returns policy, then log it.", "Mời khách đến quầy dịch vụ, nghe rõ vấn đề, xử lý theo chính sách đổi trả, cuối cùng ghi lại.", true, ["Moving the talk to the 服务台 calms things and keeps other shoppers out of it.", "Đưa câu chuyện về 服务台 giúp hạ nhiệt và không ảnh hưởng khách khác."]],
          ["先安抚顾客，确认是商品问题还是服务问题。", "Calm the customer and work out whether it's the product or the service.", "Xoa dịu khách, xác định là lỗi sản phẩm hay lỗi dịch vụ."],
          ["处理完以后，我会跟同事一起看看怎么避免再发生。", "Afterwards I'd look with colleagues at how to stop it happening again.", "Xử lý xong, tôi sẽ cùng đồng nghiệp xem cách tránh tái diễn."],
        ],
        wrong: [
          ["我会让顾客去别的超市买。", "I'd tell the customer to shop at another supermarket.", "Tôi sẽ bảo khách sang siêu thị khác mua."],
          ["投诉的顾客都是想占便宜，不用理。", "Complainers just want freebies; ignore them.", "Khách khiếu nại đều muốn hời, không cần để ý."],
        ],
        v: [
          { npc: ["一位顾客在卖场里大声投诉买到的牛奶过期了，您怎么办？", "A customer is loudly complaining on the floor that the milk they bought is out of date. What do you do?", "Một khách hàng phàn nàn lớn tiếng trong khu bán hàng rằng sữa mua bị hết hạn, bạn làm gì?"], ok: ["流程很完整，还想到了预防。", "A complete process, and you thought about prevention too.", "Quy trình rất đầy đủ, còn nghĩ đến phòng ngừa."] },
          {
            npc: ["顾客说买的面包发霉了，很生气。您第一步做什么？", "A customer says the bread they bought is mouldy and is angry. What's your first step?", "Khách nói bánh mì mua bị mốc, rất tức giận. Bước đầu bạn làm gì?"],
            ok: ["流程很完整，还想到了预防。", "A complete process, and you thought about prevention too.", "Quy trình rất đầy đủ, còn nghĩ đến phòng ngừa."],
            say: [["请顾客到服务台，了解情况，按政策退换，再登记。", "Invite them to the service desk, get the details, exchange per policy, then log it.", "Mời khách ra quầy dịch vụ, tìm hiểu, đổi trả theo chính sách, rồi ghi nhận.", "detailed"], ["先让顾客冷静下来，再判断是哪方面的问题。", "Calm them down first, then work out what kind of problem it is.", "Để khách bình tĩnh trước, rồi xác định vấn đề thuộc mảng nào.", "warm"], ["事后和同事复盘，看看哪里出了问题。", "Review it with colleagues afterwards to see what went wrong.", "Sau đó cùng đồng nghiệp xem lại chỗ nào có vấn đề.", "direct"]],
          },
          {
            npc: ["投诉处理不好，会影响整个门店。您会怎么做？", "A badly handled complaint affects the whole store. What would you do?", "Xử lý khiếu nại không tốt sẽ ảnh hưởng cả cửa hàng. Bạn sẽ làm gì?"],
            ok: ["流程很完整，还想到了预防。", "A complete process, and you thought about prevention too.", "Quy trình rất đầy đủ, còn nghĩ đến phòng ngừa."],
            say: [["把顾客带到服务台单独处理，按退换货规定来，最后做记录。", "Take them to the service desk, follow the returns rules, and record it.", "Đưa khách ra quầy dịch vụ xử lý riêng, theo quy định đổi trả, rồi ghi chép.", "formal"], ["先道歉安抚，再搞清楚是商品还是服务的问题。", "Apologise and soothe, then pin down whether it's product or service.", "Xin lỗi và xoa dịu trước, rồi làm rõ là lỗi hàng hay dịch vụ.", "polite"], ["之后我会检查货架，防止同样的问题再出现。", "Afterwards I'd check the shelves so it doesn't happen again.", "Sau đó tôi sẽ kiểm tra kệ để vấn đề tương tự không lặp lại.", "detailed"]],
          },
        ],
      },
      {
        id: "e4",
        title: ["商品卖完了怎么办", "Out of stock", "Hàng bán hết thì làm sao"],
        bg: "rj_interview",
        npc: CHEN,
        hot: H("rj_interview", "board", "notebook", "water"),
        opts: [
          ["先跟顾客道歉，推荐类似的商品，然后马上查库存，联系补货。", "Apologise, suggest a similar product, then check stock and arrange a restock at once.", "Xin lỗi khách, giới thiệu sản phẩm tương tự, rồi kiểm tra tồn kho và liên hệ bổ sung hàng ngay.", true, ["Two tracks at once: the customer now (推荐类似商品) and the shelf next (补货).", "Hai việc song song: khách hàng ngay lúc này (giới thiệu hàng tương tự) và kệ hàng tiếp theo (bổ sung hàng)."]],
          ["可以帮顾客登记，到货了打电话通知他。", "I could take the customer's details and call when it arrives.", "Có thể ghi thông tin khách, hàng về thì gọi báo."],
          ["我会看看是不是订货量太少，下次调整。", "I'd check whether we ordered too little and adjust next time.", "Tôi sẽ xem có phải đặt hàng quá ít không, lần sau điều chỉnh."],
        ],
        wrong: [
          ["卖完了就说明不受欢迎，不用再进货。", "Sold out means it's unpopular; don't reorder.", "Bán hết chứng tỏ không ai thích, không cần nhập nữa."],
          ["我会让顾客明年再来。", "I'd ask the customer to come back next year.", "Tôi sẽ bảo khách năm sau quay lại."],
        ],
        v: [
          { npc: ["周末一款热卖的饮料缺货了，顾客问起来，您怎么处理？", "A popular drink is out of stock at the weekend and customers ask. How do you handle it?", "Cuối tuần một loại đồ uống bán chạy hết hàng, khách hỏi, bạn xử lý thế nào?"], ok: ["不错，顾客和库存两头都照顾到了。", "Good: you looked after both the customer and the stock.", "Tốt, chăm lo được cả khách lẫn tồn kho."] },
          {
            npc: ["顾客专门来买的商品卖完了，有点失望。您会怎么说、怎么做？", "The item a customer came for is sold out and they're disappointed. What do you say and do?", "Món khách đến mua đã hết, khách hơi thất vọng. Bạn sẽ nói gì, làm gì?"],
            ok: ["不错，顾客和库存两头都照顾到了。", "Good: you looked after both the customer and the stock.", "Tốt, chăm lo được cả khách lẫn tồn kho."],
            say: [["道个歉，推荐差不多的商品，同时去查库存、安排补货。", "Apologise, suggest something similar, and check stock and restock meanwhile.", "Xin lỗi, gợi ý món tương tự, đồng thời kiểm kho, sắp xếp bổ sung.", "detailed"], ["帮他留个电话，到货第一时间通知。", "Take their number and tell them the moment it arrives.", "Xin số điện thoại, hàng về báo ngay.", "warm"], ["回头看看订货数据，是不是备货不够。", "Then check the ordering data to see if stock was too low.", "Sau đó xem số liệu đặt hàng, có phải dự trữ không đủ.", "direct"]],
          },
          {
            npc: ["缺货在门店很常见，您有什么办法？", "Stock-outs are common in stores. What would you do about them?", "Hết hàng ở cửa hàng rất thường gặp, bạn có cách gì?"],
            ok: ["不错，顾客和库存两头都照顾到了。", "Good: you looked after both the customer and the stock.", "Tốt, chăm lo được cả khách lẫn tồn kho."],
            say: [["当下先推荐替代品，再马上联系补货。", "Offer an alternative now, then arrange a restock right away.", "Trước mắt gợi ý hàng thay thế, rồi liên hệ bổ sung ngay.", "direct"], ["给顾客做到货登记，回来就通知。", "Register the customer for an arrival alert.", "Ghi danh cho khách, hàng về thì báo.", "polite"], ["分析一下销量，下次订货量要调高。", "Look at the sales volume and raise the next order.", "Phân tích lượng bán, lần sau tăng lượng đặt hàng.", "formal"]],
          },
        ],
      },
      {
        id: "e5",
        title: ["如何与同事合作", "Working with colleagues", "Phối hợp với đồng nghiệp"],
        bg: "rj_interview",
        npc: CHEN,
        hot: H("rj_interview", "board", "card", "notebook"),
        opts: [
          ["高峰的时候我会主动去收银台帮忙，平时和导购、主管保持沟通。", "At peak times I'd help at the tills; otherwise I'd keep in touch with sales staff and supervisors.", "Giờ cao điểm tôi sẽ chủ động giúp ở quầy thu ngân, bình thường giữ liên lạc với nhân viên bán hàng và giám sát.", true, ["主动 (take the initiative) is the word managers listen for in teamwork answers.", "主动 (chủ động) là từ quản lý mong nghe trong câu trả lời về làm việc nhóm."]],
          ["每天开个短会，大家分好工就不会乱。", "A short daily huddle and clear roles keep things from getting messy.", "Mỗi ngày họp ngắn, phân công rõ thì không bị rối."],
          ["遇到意见不同，我会先听听同事的想法。", "If we disagree, I'd listen to my colleague's view first.", "Khi bất đồng, tôi sẽ nghe ý kiến đồng nghiệp trước."],
        ],
        wrong: [
          ["我只做自己的事，别人的事不管。", "I only do my own job; others' work isn't my business.", "Tôi chỉ làm việc của mình, việc người khác không quản."],
          ["同事做错了，我会在顾客面前批评他。", "If a colleague gets it wrong, I'd criticise them in front of customers.", "Đồng nghiệp làm sai, tôi sẽ phê bình trước mặt khách."],
        ],
        v: [
          { npc: ["门店里收银、导购、主管要配合，您怎么跟大家合作？", "In a store, tills, sales staff and supervisors must coordinate. How would you work with them?", "Ở cửa hàng, thu ngân, bán hàng, giám sát phải phối hợp, bạn làm việc với mọi người thế nào?"], ok: ["主动、沟通、尊重，团队就会顺。", "Initiative, communication, respect: the team will run smoothly.", "Chủ động, giao tiếp, tôn trọng, đội nhóm sẽ trơn tru."] },
          {
            npc: ["周末收银台排长队，导购那边也忙，您会怎么做？", "At the weekend the tills have long queues and sales staff are busy too. What do you do?", "Cuối tuần quầy thu ngân xếp hàng dài, bên bán hàng cũng bận, bạn làm gì?"],
            ok: ["主动、沟通、尊重，团队就会顺。", "Initiative, communication, respect: the team will run smoothly.", "Chủ động, giao tiếp, tôn trọng, đội nhóm sẽ trơn tru."],
            say: [["我先去收银台帮忙，再跟主管说一下情况。", "I'd go help at the tills, then update the supervisor.", "Tôi ra quầy thu ngân giúp trước, rồi báo tình hình với giám sát.", "direct"], ["开班前分好工，高峰时谁去哪儿都清楚。", "Assign roles before the shift so everyone knows where to go at peak.", "Phân công trước ca, giờ cao điểm ai đi đâu đều rõ.", "detailed"], ["大家意见不一样时，我先听再商量。", "When views differ, I listen first, then we discuss.", "Khi mọi người ý kiến khác nhau, tôi nghe trước rồi bàn.", "polite"]],
          },
          {
            npc: ["您觉得好的团队合作是什么样的？", "What does good teamwork look like to you?", "Bạn nghĩ làm việc nhóm tốt là như thế nào?"],
            ok: ["主动、沟通、尊重，团队就会顺。", "Initiative, communication, respect: the team will run smoothly.", "Chủ động, giao tiếp, tôn trọng, đội nhóm sẽ trơn tru."],
            say: [["哪里忙就主动去哪里，不分你的我的。", "Go wherever it's busy, without 'yours' and 'mine'.", "Chỗ nào bận thì chủ động đến, không phân của anh của tôi.", "colloquial"], ["分工清楚，信息及时共享。", "Clear roles and timely information sharing.", "Phân công rõ ràng, chia sẻ thông tin kịp thời.", "formal"], ["尊重同事的想法，有分歧好好沟通。", "Respect colleagues' ideas and talk differences through.", "Tôn trọng ý kiến đồng nghiệp, có bất đồng thì trao đổi tử tế.", "warm"]],
          },
        ],
      },
      {
        id: "e6",
        title: ["介绍一个成功案例", "A success story", "Kể một ví dụ thành công"],
        bg: "rj_interview",
        npc: CHEN,
        hot: H("rj_interview", "board", "resume", "notebook"),
        recall: [
          { when: "cand:strength=analytical", npc: ["您之前说自己擅长数据分析。那请用一个有数据的例子说说您解决过什么问题。", "You said earlier you're good with data. Give me an example with numbers of a problem you solved.", "Lúc trước bạn nói giỏi phân tích dữ liệu. Vậy hãy kể một ví dụ có số liệu về vấn đề bạn từng giải quyết."] },
          { when: "cand:claim=overpromise", npc: ["您说过三个月能让销售额翻倍。那先讲讲您真正做成过的一件事吧。", "You said you could double sales in three months. First tell me about something you've actually achieved.", "Bạn từng nói ba tháng có thể gấp đôi doanh số. Vậy trước tiên kể một việc bạn thực sự làm được đi."] },
        ],
        opts: [
          ["兼职的时候我发现零食区常缺货，就建议每天下午补一次，缺货投诉少了一半。", "When I worked part-time I noticed snacks often ran out, so I suggested a daily afternoon restock; stock-out complaints halved.", "Khi làm thêm tôi thấy khu đồ ăn vặt hay hết hàng, đề xuất mỗi chiều bổ sung một lần, khiếu nại hết hàng giảm một nửa.", true, ["Situation → action → number (少了一半): the shape of a convincing example.", "Tình huống → hành động → con số (giảm một nửa): khung của một ví dụ thuyết phục."]],
          ["实习时我整理了三个月的销售数据，帮团队发现了周末的销售高峰。", "In my internship I organised three months of sales data and helped the team spot the weekend peak.", "Khi thực tập tôi sắp xếp ba tháng số liệu bán hàng, giúp nhóm phát hiện đỉnh doanh số cuối tuần."],
          ["学校项目里我负责问卷，收了三百份，结果被老师当作范例。", "In a university project I ran the survey, got 300 responses, and the teacher used it as a model.", "Trong dự án ở trường tôi phụ trách khảo sát, thu ba trăm phiếu, kết quả được thầy dùng làm mẫu."],
        ],
        wrong: [
          ["我成功地在一天内看完了一部电视剧。", "I successfully binge-watched a whole TV series in a day.", "Tôi đã thành công xem hết một bộ phim trong một ngày."],
          ["我没有成功过，所以没有例子。", "I've never succeeded, so no examples.", "Tôi chưa từng thành công, nên không có ví dụ."],
        ],
        v: [
          { npc: ["请讲一个您解决问题、而且有结果的例子。", "Tell me about a problem you solved, with a result.", "Hãy kể một ví dụ bạn giải quyết vấn đề và có kết quả."], ok: ["有过程、有数字，很有说服力。", "Process and numbers: very convincing.", "Có quá trình, có con số, rất thuyết phục."] },
          {
            npc: ["您做过的事情里，哪件最有成就感？", "Of the things you've done, which are you proudest of?", "Trong những việc bạn từng làm, việc nào khiến bạn tự hào nhất?"],
            ok: ["有过程、有数字，很有说服力。", "Process and numbers: very convincing.", "Có quá trình, có con số, rất thuyết phục."],
            say: [["我建议下午加一次补货，零食缺货的投诉少了一半。", "I suggested an extra afternoon restock and snack stock-out complaints halved.", "Tôi đề xuất bổ sung thêm một lần buổi chiều, khiếu nại hết đồ ăn vặt giảm một nửa.", "detailed"], ["我用实习数据找到了周末高峰，团队据此调了排班。", "I found the weekend peak in internship data, and the team changed its rota.", "Tôi dùng số liệu thực tập tìm ra đỉnh cuối tuần, nhóm dựa vào đó đổi lịch ca.", "formal"], ["我做的问卷调研收了三百份，成了课程范例。", "My survey got 300 responses and became the course model.", "Khảo sát tôi làm thu được ba trăm phiếu, trở thành mẫu của môn học.", "direct"]],
          },
          {
            npc: ["用一个具体的例子，说明您的能力。", "Show your ability with one concrete example.", "Dùng một ví dụ cụ thể để chứng minh năng lực của bạn."],
            ok: ["有过程、有数字，很有说服力。", "Process and numbers: very convincing.", "Có quá trình, có con số, rất thuyết phục."],
            say: [["在超市时我改了补货时间，缺货投诉降了百分之五十。", "At the supermarket I changed the restock time; stock-out complaints fell 50%.", "Ở siêu thị tôi đổi giờ bổ sung hàng, khiếu nại hết hàng giảm năm mươi phần trăm.", "formal"], ["实习的时候，我从数据里看出周末是高峰，帮团队提前备货。", "In my internship I saw from the data that weekends peaked, so the team stocked up ahead.", "Khi thực tập, tôi nhìn số liệu thấy cuối tuần là cao điểm, giúp nhóm chuẩn bị hàng trước.", "detailed"], ["我带同学做了三百份问卷，分析了顾客习惯。", "I led classmates in a 300-response survey on shopper habits.", "Tôi dẫn các bạn làm ba trăm phiếu khảo sát, phân tích thói quen khách hàng.", "direct"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["门店实地考察", "Visiting a Retail Store", "Khảo sát thực tế cửa hàng"],
    summary: ["李店长 shows you round a branch: displays, a role-play customer, a price mismatch at the till, a return, and your one improvement idea.", "李店长 dẫn bạn đi một chi nhánh: trưng bày, đóng vai tiếp khách, giá ở quầy thu ngân lệch, một ca đổi trả và một đề xuất cải tiến của bạn."],
    events: [
      {
        id: "e7",
        title: ["参观门店", "Tour the store", "Tham quan cửa hàng"],
        bg: "rj_store_floor",
        npc: LI,
        hot: H("rj_store_floor", "shelf", "stock", "cart"),
        recall: [{ when: "cand:frontline=limited", npc: ["听说你门店经验不多，没关系，今天多看多问。以后轮岗的时候，你会在每个区都待一段时间。", "I hear you've not much store experience. That's fine: look and ask a lot today. On rotation you'll spend time in every section.", "Nghe nói bạn ít kinh nghiệm cửa hàng, không sao, hôm nay xem nhiều hỏi nhiều. Sau này luân chuyển bạn sẽ ở mỗi khu một thời gian."] }],
        opts: [
          ["李店长，生鲜区为什么放在门店的最里面？", "Why is the fresh section at the very back of the store?", "Anh Lý, sao khu đồ tươi sống lại đặt ở trong cùng cửa hàng?", true, ["Asking 为什么 about the layout shows you're thinking like operations, not a visitor.", "Hỏi 为什么 về bố cục cho thấy bạn nghĩ như người vận hành, không phải khách tham quan."]],
          ["库存区一般多久盘点一次？", "How often is the stockroom counted?", "Kho hàng thường bao lâu kiểm kê một lần?"],
          ["每天什么时候客流最多？", "When is foot traffic highest each day?", "Mỗi ngày lúc nào khách đông nhất?"],
        ],
        wrong: [
          ["这家店的空调是什么牌子的？", "What brand is this store's air-con?", "Điều hòa của cửa hàng này hiệu gì?"],
          ["我们能不能先去吃午饭？", "Can we go for lunch first?", "Mình đi ăn trưa trước được không?"],
        ],
        v: [
          { npc: ["欢迎！这是我们天河的门店，我带你转一圈。", "Welcome! This is our Tianhe store; I'll show you around.", "Chào mừng! Đây là cửa hàng Thiên Hà, tôi dẫn bạn đi một vòng."], ok: ["问得好，这些都跟顾客动线和效率有关。", "Good question: it's all about customer flow and efficiency.", "Hỏi hay, những cái này đều liên quan đến luồng đi của khách và hiệu suất."] },
          {
            npc: ["前面是卖场，后面是库存区，有什么想问的随时问。", "Sales floor in front, stockroom behind. Ask anything, any time.", "Phía trước là khu bán hàng, phía sau là kho, muốn hỏi gì cứ hỏi."],
            ok: ["问得好，这些都跟顾客动线和效率有关。", "Good question: it's all about customer flow and efficiency.", "Hỏi hay, những cái này đều liên quan đến luồng đi của khách và hiệu suất."],
            say: [["为什么生鲜区在最里面？是为了让顾客多走几步吗？", "Why is fresh food at the back? To make shoppers walk further?", "Sao khu tươi sống ở trong cùng? Để khách đi thêm vài bước à?", "detailed"], ["库存多长时间盘一次？", "How often do you count the stock?", "Bao lâu kiểm kho một lần?", "colloquial"], ["一天里客人最多是什么时候？", "When are customers busiest in a day?", "Trong ngày lúc nào khách đông nhất?", "direct"]],
          },
          {
            npc: ["我们这家店一天大概有两千个顾客。", "This store gets about two thousand customers a day.", "Cửa hàng này mỗi ngày khoảng hai nghìn khách."],
            ok: ["问得好，这些都跟顾客动线和效率有关。", "Good question: it's all about customer flow and efficiency.", "Hỏi hay, những cái này đều liên quan đến luồng đi của khách và hiệu suất."],
            say: [["请问生鲜区放在后面有什么考虑？", "What's the thinking behind putting fresh food at the back?", "Xin hỏi đặt khu tươi sống phía sau có tính toán gì?", "polite"], ["库存区的盘点频率是怎么定的？", "How is the stockroom count frequency set?", "Tần suất kiểm kê kho được định thế nào?", "formal"], ["这么多顾客，高峰一般在几点？", "With that many, when's the usual peak?", "Đông khách vậy, cao điểm thường mấy giờ?", "colloquial"]],
          },
        ],
      },
      {
        id: "e8",
        title: ["观察商品陈列", "Study the displays", "Quan sát trưng bày hàng"],
        bg: "rj_store_floor",
        npc: LI,
        hot: H("rj_store_floor", "endcap", "shelf", "price_tag"),
        opts: [
          ["促销堆头放在主通道上，顾客一进门就能看到，很容易冲动购买。", "The promo end display sits on the main aisle, seen right at the door, which drives impulse buys.", "Kệ khuyến mãi đặt ở lối đi chính, khách vào là thấy ngay, rất dễ mua theo cảm hứng.", true, ["Name the placement (主通道), the effect (一进门就看到) and the behaviour (冲动购买).", "Nêu vị trí (lối đi chính), tác dụng (vào là thấy) và hành vi (mua theo cảm hứng)."]],
          ["和视线一样高的货架，放的都是利润高的商品吧？", "The eye-level shelves hold the high-margin products, right?", "Kệ ngang tầm mắt đặt toàn hàng lợi nhuận cao phải không?"],
          ["电子价签很清楚，价格改了也不容易出错。", "The electronic labels are clear, and price changes are less error-prone.", "Nhãn giá điện tử rất rõ, đổi giá cũng ít sai sót."],
        ],
        wrong: [
          ["商品放得越乱，顾客越喜欢找。", "The messier the shelves, the more customers enjoy searching.", "Hàng càng lộn xộn, khách càng thích tìm."],
          ["这个货架的颜色像我家的冰箱。", "This shelf is the colour of my fridge.", "Cái kệ này màu giống tủ lạnh nhà tôi."],
        ],
        v: [
          { npc: ["你看这个促销区，觉得陈列有什么讲究？", "Look at this promo area. What do you notice about the display?", "Bạn nhìn khu khuyến mãi này, thấy trưng bày có gì tinh tế?"], ok: ["观察得不错，陈列就是无声的导购。", "Good eye: displays are a silent salesperson.", "Quan sát tốt, trưng bày chính là người bán hàng thầm lặng."] },
          {
            npc: ["同样的商品，放的位置不一样，卖得也不一样。为什么？", "Same product, different spot, different sales. Why?", "Cùng một món hàng, đặt chỗ khác nhau thì bán cũng khác. Vì sao?"],
            ok: ["观察得不错，陈列就是无声的导购。", "Good eye: displays are a silent salesperson.", "Quan sát tốt, trưng bày chính là người bán hàng thầm lặng."],
            say: [["主通道的堆头最显眼，顾客容易顺手拿。", "Main-aisle displays stand out, so shoppers grab things on the way.", "Kệ ở lối chính nổi bật nhất, khách dễ tiện tay lấy.", "detailed"], ["视线高度的位置是黄金位，放高利润的商品。", "Eye level is the golden spot for high-margin goods.", "Vị trí ngang tầm mắt là vị trí vàng, đặt hàng lợi nhuận cao.", "formal"], ["价签清楚，顾客看得明白，才敢买。", "Clear labels mean shoppers understand the price and feel safe buying.", "Nhãn giá rõ ràng, khách hiểu mới dám mua.", "direct"]],
          },
          {
            npc: ["这里的陈列，你会给几分？说说理由。", "What score would you give this display? Why?", "Trưng bày ở đây bạn chấm mấy điểm? Nói lý do."],
            ok: ["观察得不错，陈列就是无声的导购。", "Good eye: displays are a silent salesperson.", "Quan sát tốt, trưng bày chính là người bán hàng thầm lặng."],
            say: [["八分。堆头位置好，一进门就看得到。", "Eight. The end display is well placed, visible from the door.", "Tám điểm. Kệ khuyến mãi đặt tốt, vào cửa là thấy.", "direct"], ["高利润商品都在眼睛的高度，安排得很用心。", "High-margin items are all at eye level: carefully planned.", "Hàng lợi nhuận cao đều ở tầm mắt, sắp xếp rất có tâm.", "polite"], ["电子价签统一清楚，减少了价格错误。", "Uniform, clear electronic labels cut pricing errors.", "Nhãn điện tử thống nhất rõ ràng, giảm sai sót về giá.", "formal"]],
          },
        ],
      },
      {
        id: "e9",
        title: ["模拟接待顾客", "Role-play: help a customer", "Đóng vai tiếp khách"],
        bg: "rj_service_desk",
        npc: LI,
        hot: H("rj_service_desk", "product", "member", "desk"),
        opts: [
          ["您好，请问是自己用还是送人？我帮您推荐一款合适的。", "Hello, is it for yourself or a gift? Let me suggest a good one.", "Chào chị, chị mua dùng hay để tặng? Để em gợi ý một loại phù hợp.", true, ["Ask about the need first (自己用还是送人) before recommending anything.", "Hỏi nhu cầu trước (tự dùng hay tặng) rồi mới gợi ý."]],
          ["这款现在会员价更便宜，您有会员卡吗？", "This one is cheaper at member price now. Do you have a member card?", "Mẫu này giá thành viên đang rẻ hơn, chị có thẻ thành viên không?"],
          ["您的预算大概是多少？我按预算给您挑。", "What's your rough budget? I'll pick within it.", "Ngân sách của chị khoảng bao nhiêu? Em chọn theo ngân sách."],
        ],
        wrong: [
          ["这个最贵，您买这个就对了。", "This is the most expensive; just buy it.", "Cái này đắt nhất, chị mua cái này là đúng."],
          ["您自己看吧，我在忙。", "Look for yourself, I'm busy.", "Chị tự xem đi, em đang bận."],
        ],
        v: [
          { npc: ["我来演顾客：“我想买个保温杯，不知道选哪个。”", "I'll be the customer: 'I want a vacuum flask but don't know which.'", "Tôi đóng vai khách nhé: “Tôi muốn mua bình giữ nhiệt mà không biết chọn cái nào.”"], ok: ["（顾客）好呀，那你帮我看看。不错，先问需求是对的。", "(Customer) Sure, help me look. Good: asking the need first is right.", "(Khách) Được, em xem giúp nhé. Tốt, hỏi nhu cầu trước là đúng."] },
          {
            npc: ["（顾客）你好，我想给我妈买一个保温杯。", "(Customer) Hi, I want to buy a vacuum flask for my mum.", "(Khách) Chào em, chị muốn mua bình giữ nhiệt cho mẹ."],
            ok: ["（顾客）那就这个吧。演得很自然！", "(Customer) This one then. Very natural role-play!", "(Khách) Vậy lấy cái này. Đóng vai rất tự nhiên!"],
            say: [["送给妈妈的话，这款轻一点，也好清洗，我给您介绍一下。", "For your mum, this one's lighter and easy to clean; let me show you.", "Tặng mẹ thì mẫu này nhẹ hơn, dễ rửa, em giới thiệu chị nhé.", "warm"], ["您是会员吗？这款会员买更划算。", "Are you a member? This one's a better deal for members.", "Chị là thành viên không? Mẫu này thành viên mua lợi hơn.", "polite"], ["您想花多少钱左右？我帮您挑。", "About how much do you want to spend? I'll choose for you.", "Chị muốn chi khoảng bao nhiêu? Em chọn giúp.", "direct"]],
          },
          {
            npc: ["（顾客）这么多款，看得我头都晕了。", "(Customer) So many kinds, my head's spinning.", "(Khách) Nhiều mẫu quá, chị nhìn chóng mặt rồi."],
            ok: ["（顾客）那就这个吧。演得很自然！", "(Customer) This one then. Very natural role-play!", "(Khách) Vậy lấy cái này. Đóng vai rất tự nhiên!"],
            say: [["别着急，您先说说是自己用还是送人？", "No rush. Is it for you or a gift?", "Chị đừng vội, chị dùng hay để tặng ạ?", "warm"], ["我先帮您看看会员价，有几款在打折。", "Let me check member prices; a few are on offer.", "Em xem giá thành viên giúp chị, có vài mẫu đang giảm.", "detailed"], ["您说个预算，我直接帮您挑两款。", "Give me a budget and I'll pick two for you.", "Chị nói ngân sách, em chọn luôn hai mẫu.", "colloquial"]],
          },
        ],
      },
      {
        id: "e10",
        title: ["处理价格问题", "A price mismatch", "Xử lý chênh lệch giá"],
        bg: "rj_checkout",
        npc: LI,
        hot: H("rj_checkout", "price_tag", "scanner", "pos"),
        opts: [
          ["先按价签上的价格给顾客结账，然后通知同事把价签和系统价格核对一下。", "Charge the customer the shelf-label price first, then have a colleague reconcile the label and the system price.", "Trước tiên tính tiền theo giá trên nhãn cho khách, rồi báo đồng nghiệp đối chiếu nhãn với giá hệ thống.", true, ["Customer first (按价签结账), then fix the cause (核对价签和系统). Many retailers honour the lower label price.", "Khách trước (tính theo nhãn), rồi sửa gốc rễ (đối chiếu nhãn và hệ thống). Nhiều nhà bán lẻ chấp nhận giá thấp trên nhãn."]],
          ["我会去货架拍照确认价签，再请示店长。", "I'd photograph the shelf label to confirm it, then check with the manager.", "Tôi sẽ ra kệ chụp ảnh nhãn để xác nhận, rồi xin ý kiến cửa hàng trưởng."],
          ["跟顾客解释清楚，把多收的钱退给他。", "Explain to the customer and refund the overcharge.", "Giải thích rõ với khách, hoàn lại phần thu dư."],
        ],
        wrong: [
          ["系统的价格一定是对的，顾客看错了。", "The system price must be right; the customer misread.", "Giá hệ thống chắc chắn đúng, khách nhìn nhầm."],
          ["让顾客自己去找供应商。", "Tell the customer to take it up with the supplier.", "Bảo khách tự đi tìm nhà cung cấp."],
        ],
        v: [
          { npc: ["顾客说货架上写的是十九块九，结账扫出来是二十五块，你怎么办？", "A customer says the shelf says 19.90 but the till scanned 25. What do you do?", "Khách nói trên kệ ghi mười chín tệ chín, quét ra hai mươi lăm tệ, bạn làm gì?"], ok: ["对，先照顾好顾客，再找原因。", "Right: look after the customer, then find the cause.", "Đúng, chăm sóc khách trước, rồi tìm nguyên nhân."] },
          {
            npc: ["价签和收银机的价格不一样，顾客有点不高兴。", "The label and the till disagree, and the customer's unhappy.", "Giá nhãn và máy tính tiền không khớp, khách hơi không vui."],
            ok: ["对，先照顾好顾客，再找原因。", "Right: look after the customer, then find the cause.", "Đúng, chăm sóc khách trước, rồi tìm nguyên nhân."],
            say: [["按价签价格先结，再让同事查系统哪里没改。", "Charge the label price, then get a colleague to find what wasn't updated.", "Tính theo giá nhãn trước, rồi nhờ đồng nghiệp kiểm tra hệ thống chỗ nào chưa sửa.", "detailed"], ["我去货架核实一下，同时报告店长。", "I'll verify at the shelf and report to the manager.", "Tôi ra kệ xác minh, đồng thời báo cửa hàng trưởng.", "direct"], ["向顾客道歉，差价退给他。", "Apologise and refund the difference.", "Xin lỗi khách, hoàn lại tiền chênh.", "polite"]],
          },
          {
            npc: ["这种价格错误，门店里常有。你会怎么处理？", "Pricing errors like this happen a lot. How would you handle it?", "Lỗi giá kiểu này ở cửa hàng hay có. Bạn xử lý thế nào?"],
            ok: ["对，先照顾好顾客，再找原因。", "Right: look after the customer, then find the cause.", "Đúng, chăm sóc khách trước, rồi tìm nguyên nhân."],
            say: [["以价签为准给顾客结账，事后核对电子价签和系统。", "Go by the label for the customer, then reconcile the e-labels with the system.", "Lấy giá nhãn làm chuẩn tính tiền cho khách, sau đó đối chiếu nhãn điện tử với hệ thống.", "formal"], ["先拍照确认，再找店长决定。", "Photograph it to confirm, then let the manager decide.", "Chụp ảnh xác nhận trước, rồi để cửa hàng trưởng quyết định.", "colloquial"], ["解释原因，把多扣的钱还给顾客。", "Explain why and give back the extra charge.", "Giải thích lý do, trả lại tiền trừ dư cho khách.", "direct"]],
          },
        ],
      },
      {
        id: "e11",
        title: ["处理顾客退换货", "A return request", "Xử lý đổi trả hàng"],
        bg: "rj_service_desk",
        npc: LI,
        hot: H("rj_service_desk", "policy", "receipt", "product"),
        opts: [
          ["我先看一下小票和商品，按照七天无理由退换的规定给您办理。", "Let me see the receipt and the item; I'll process it under the seven-day no-reason return rule.", "Em xem hóa đơn và sản phẩm trước, làm thủ tục theo quy định đổi trả không cần lý do trong bảy ngày.", true, ["Check the 小票 and quote the policy sign (退换货政策): fair, clear, no argument.", "Kiểm tra 小票 và dẫn chính sách đổi trả: công bằng, rõ ràng, không tranh cãi."]],
          ["不好意思，这个商品已经开封，按规定不能退，可以帮您换一个。", "Sorry, it's opened so it can't be refunded under the rules, but I can exchange it.", "Xin lỗi, hàng đã mở nên theo quy định không trả được, em có thể đổi cái khác cho chị."],
          ["没有小票也没关系，我用会员记录帮您查一下。", "No receipt is fine; I'll look it up in your member record.", "Không có hóa đơn cũng không sao, em tra lịch sử thành viên giúp chị."],
        ],
        wrong: [
          ["退货？不行，买了就是你的。", "Return it? No, once bought it's yours.", "Trả hàng? Không được, mua rồi là của chị."],
          ["你去网上退吧，这里不管。", "Return it online; we don't deal with that here.", "Chị trả trên mạng đi, ở đây không quản."],
        ],
        v: [
          { npc: ["（顾客）我昨天买的这个电水壶，不想要了，能退吗？", "(Customer) I bought this kettle yesterday and don't want it. Can I return it?", "(Khách) Hôm qua tôi mua ấm đun nước này, giờ không muốn nữa, trả được không?"], ok: ["（顾客）好的，谢谢。处理得有礼貌，也守规定。", "(Customer) OK, thanks. Polite and within the rules.", "(Khách) Được, cảm ơn. Xử lý lịch sự mà vẫn đúng quy định."] },
          {
            npc: ["（顾客）这个吹风机我用了一次，不太好用，想退。", "(Customer) I used this hairdryer once; it's not great. I want to return it.", "(Khách) Máy sấy này tôi dùng một lần, không tốt lắm, muốn trả."],
            ok: ["（顾客）好的，谢谢。处理得有礼貌，也守规定。", "(Customer) OK, thanks. Polite and within the rules.", "(Khách) Được, cảm ơn. Xử lý lịch sự mà vẫn đúng quy định."],
            say: [["请给我看一下小票，七天内可以按规定退换。", "Please show me the receipt; within seven days it can be returned per policy.", "Chị cho em xem hóa đơn, trong bảy ngày có thể đổi trả theo quy định.", "polite"], ["用过的话不能退，不过有质量问题可以换新的。", "Used items can't be refunded, but a faulty one can be exchanged.", "Đã dùng thì không trả được, nhưng có lỗi chất lượng thì đổi cái mới.", "detailed"], ["小票丢了？我查一下您的会员记录。", "Lost the receipt? I'll check your member record.", "Mất hóa đơn rồi à? Em tra lịch sử thành viên của chị.", "warm"]],
          },
          {
            npc: ["（顾客）我要退这个，小票找不到了。", "(Customer) I want to return this, but I can't find the receipt.", "(Khách) Tôi muốn trả cái này, không tìm thấy hóa đơn."],
            ok: ["（顾客）好的，谢谢。处理得有礼貌，也守规定。", "(Customer) OK, thanks. Polite and within the rules.", "(Khách) Được, cảm ơn. Xử lý lịch sự mà vẫn đúng quy định."],
            say: [["我们按退换货政策来，我先检查一下商品。", "We'll follow the returns policy; let me check the item first.", "Mình làm theo chính sách đổi trả, em kiểm tra sản phẩm trước.", "formal"], ["开封的商品只能换，不能退，您看可以吗？", "Opened items can only be exchanged, not refunded. Is that OK?", "Hàng đã mở chỉ đổi, không trả, chị thấy được không?", "polite"], ["没关系，会员系统里能查到购买记录。", "No problem, the member system shows your purchases.", "Không sao, hệ thống thành viên tra được lịch sử mua.", "direct"]],
          },
        ],
      },
      {
        id: "e12",
        title: ["总结门店观察", "Sum up your observations", "Tổng kết quan sát cửa hàng"],
        bg: "rj_manager_office",
        npc: LI,
        hot: H("rj_manager_office", "layout", "rota", "kpi"),
        opts: [
          ["我觉得晚上六点到八点收银排队比较长，可以在这个时段多安排一个收银员。", "Queues at the tills are long from 6 to 8 p.m.; we could add a cashier for that slot.", "Tôi thấy từ sáu đến tám giờ tối xếp hàng thu ngân khá dài, có thể xếp thêm một thu ngân khung giờ này.", true, ["One observation, one practical fix, tied to a time slot: easy for a manager to say yes to.", "Một quan sát, một giải pháp thực tế, gắn với khung giờ: dễ để quản lý đồng ý."]],
          ["促销堆头的价签有两个看不清，应该换一下。", "Two labels on the promo display are hard to read; they should be replaced.", "Hai nhãn giá ở kệ khuyến mãi khó đọc, nên thay."],
          ["服务台的退换货流程可以写得更简单，顾客更容易懂。", "The returns process at the service desk could be written more simply for customers.", "Quy trình đổi trả ở quầy dịch vụ có thể viết đơn giản hơn để khách dễ hiểu."],
        ],
        wrong: [
          ["我觉得这家店什么都不用改，完美。", "Nothing needs changing here; it's perfect.", "Tôi thấy cửa hàng này không cần sửa gì, hoàn hảo."],
          ["应该把所有员工都换掉。", "You should replace all the staff.", "Nên thay hết nhân viên."],
        ],
        v: [
          { npc: ["今天看下来，你觉得我们店有什么可以改进的？", "After today, what could our store improve?", "Hôm nay xem rồi, bạn thấy cửa hàng mình có gì có thể cải thiện?"], ok: ["很实际，我们下周就可以试试。", "Very practical; we could try it next week.", "Rất thực tế, tuần sau mình có thể thử."] },
          {
            npc: ["说一个你觉得最值得改的地方。", "Name the one thing most worth changing.", "Nói một chỗ bạn thấy đáng sửa nhất."],
            ok: ["很实际，我们下周就可以试试。", "Very practical; we could try it next week.", "Rất thực tế, tuần sau mình có thể thử."],
            say: [["晚高峰收银排队长，建议加一个收银员。", "Evening-peak queues are long; I'd add a cashier.", "Giờ cao điểm tối xếp hàng thu ngân dài, đề nghị thêm một thu ngân.", "direct"], ["堆头上有几个价签模糊了，换掉会更清楚。", "Some labels on the end display are blurry; new ones would be clearer.", "Vài nhãn giá ở kệ khuyến mãi bị mờ, thay sẽ rõ hơn.", "detailed"], ["退换货的说明可以再简单一点。", "The returns instructions could be simpler.", "Hướng dẫn đổi trả có thể đơn giản hơn chút.", "polite"]],
          },
          {
            npc: ["站在店长的角度，你会先改什么？", "As a store manager, what would you change first?", "Ở góc độ cửa hàng trưởng, bạn sẽ sửa gì trước?"],
            ok: ["很实际，我们下周就可以试试。", "Very practical; we could try it next week.", "Rất thực tế, tuần sau mình có thể thử."],
            say: [["我会先调整晚上的排班，缩短收银排队。", "I'd fix the evening rota first to cut till queues.", "Tôi sẽ điều chỉnh lịch ca buổi tối trước, giảm xếp hàng thu ngân.", "formal"], ["先把看不清的价签换了，这个最快。", "Replace the unreadable labels first; that's quickest.", "Thay nhãn giá mờ trước, việc này nhanh nhất.", "colloquial"], ["把退换货政策写得更简单明了。", "Make the returns policy simpler and clearer.", "Viết chính sách đổi trả đơn giản rõ ràng hơn.", "direct"]],
          },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["参加综合能力评估", "Completing an Assessment", "Tham gia đánh giá năng lực"],
    summary: ["Back at HQ, 陈主管 hands you a sales report: find the top category, explain a sales dip, propose two fixes and defend them.", "Về trụ sở, 陈主管 đưa báo cáo doanh số: tìm ngành hàng dẫn đầu, giải thích doanh số giảm, đề xuất hai giải pháp và bảo vệ chúng."],
    events: [
      {
        id: "e13",
        title: ["阅读销售数据", "Read the sales report", "Đọc số liệu bán hàng"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "laptop", "packet", "calc"),
        opts: [
          ["生鲜卖得最好，四十一万，占了差不多四成。", "Fresh food sells best, 410,000 yuan, nearly 40%.", "Đồ tươi sống bán chạy nhất, bốn mươi mốt vạn, chiếm gần bốn phần mười.", true, ["Give the category, the figure and the share: 生鲜 · 41万 · 四成.", "Nêu ngành hàng, con số và tỷ trọng: đồ tươi · 41 vạn · bốn phần mười."]],
          ["第一是生鲜，第二是零食饮料。", "Fresh food first, snacks and drinks second.", "Đứng đầu là đồ tươi, thứ hai là đồ ăn vặt và đồ uống."],
          ["个护美妆最少，只有十二万。", "Personal care is lowest, only 120,000.", "Chăm sóc cá nhân thấp nhất, chỉ mười hai vạn."],
        ],
        wrong: [
          ["日用品最多，因为我喜欢日用品。", "Household sells most because I like household goods.", "Đồ gia dụng nhiều nhất vì tôi thích đồ gia dụng."],
          ["这个报告我看不懂，跳过吧。", "I can't read this report; let's skip it.", "Báo cáo này tôi không hiểu, bỏ qua đi."],
        ],
        v: [
          { npc: ["这是一家店上个月的销售报表，哪个品类表现最好？", "This is a store's sales report for last month. Which category did best?", "Đây là báo cáo doanh số tháng trước của một cửa hàng, ngành hàng nào tốt nhất?"], ok: ["对，数据读得很准。", "Right, you read the data accurately.", "Đúng, đọc số liệu rất chính xác."] },
          {
            npc: ["看一下品类销售，告诉我你的发现。", "Look at the category sales and tell me what you find.", "Xem doanh số theo ngành hàng, cho tôi biết bạn phát hiện gì."],
            ok: ["对，数据读得很准。", "Right, you read the data accurately.", "Đúng, đọc số liệu rất chính xác."],
            say: [["生鲜第一，四十一万，接近总额的百分之四十。", "Fresh is top at 410,000, close to 40% of the total.", "Đồ tươi đứng đầu, bốn mươi mốt vạn, gần bốn mươi phần trăm tổng.", "detailed"], ["排前两位的是生鲜和零食饮料。", "The top two are fresh food and snacks & drinks.", "Hai vị trí đầu là đồ tươi và đồ ăn vặt, đồ uống.", "direct"], ["个护美妆卖得最少，才十二万。", "Personal care sold least, just 120,000.", "Chăm sóc cá nhân bán ít nhất, mới mười hai vạn.", "colloquial"]],
          },
          {
            npc: ["从这张表里，你最先注意到什么？", "What do you notice first in this table?", "Từ bảng này, bạn chú ý điều gì đầu tiên?"],
            ok: ["对，数据读得很准。", "Right, you read the data accurately.", "Đúng, đọc số liệu rất chính xác."],
            say: [["生鲜的销售额最高，是这家店的主力品类。", "Fresh has the highest sales: the store's core category.", "Đồ tươi doanh số cao nhất, là ngành hàng chủ lực của cửa hàng.", "formal"], ["生鲜和零食饮料加起来超过一半了。", "Fresh plus snacks & drinks is over half.", "Đồ tươi cộng đồ ăn vặt đồ uống đã hơn một nửa.", "detailed"], ["个护美妆比较弱，可能有提升空间。", "Personal care is weak; maybe room to grow.", "Chăm sóc cá nhân khá yếu, có thể còn dư địa tăng.", "polite"]],
          },
        ],
      },
      {
        id: "e14",
        title: ["分析销售下降的原因", "Why did sales fall?", "Phân tích vì sao doanh số giảm"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "laptop", "board", "notes"),
        opts: [
          ["我会先拆开看：是客流少了、转化率低了，还是客单价下降了。", "I'd break it down: fewer shoppers, lower conversion, or a smaller basket.", "Tôi sẽ tách ra xem: lượng khách giảm, tỷ lệ chuyển đổi thấp, hay giá trị đơn giảm.", true, ["销售额 = 客流量 × 转化率 × 客单价: split the drop into its three parts.", "Doanh số = lượng khách × tỷ lệ chuyển đổi × giá trị đơn: tách mức giảm thành ba phần."]],
          ["番禺店的转化率只有百分之二十二，比别的店低很多。", "The Panyu store's conversion is only 22%, much lower than the others.", "Tỷ lệ chuyển đổi cửa hàng Phiên Ngung chỉ 22%, thấp hơn nhiều cửa hàng khác."],
          ["投诉也多了，可能是服务出了问题。", "Complaints are up too; maybe service has slipped.", "Khiếu nại cũng tăng, có thể dịch vụ có vấn đề."],
        ],
        wrong: [
          ["销售下降是因为月亮的位置变了。", "Sales fell because the moon moved.", "Doanh số giảm vì vị trí mặt trăng thay đổi."],
          ["一定是员工偷懒，扣他们工资就好了。", "Staff must be slacking; just dock their pay.", "Chắc chắn nhân viên lười, trừ lương là xong."],
        ],
        v: [
          { npc: ["番禺社区店这个月销售额下降了百分之十四，你会看哪些指标？", "The Panyu community store's sales fell 14% this month. Which metrics would you check?", "Cửa hàng khu dân cư Phiên Ngung tháng này doanh số giảm 14%, bạn sẽ xem những chỉ số nào?"], ok: ["对，先拆指标，不要急着下结论。", "Right: break down the metrics, don't jump to conclusions.", "Đúng, tách chỉ số trước, đừng vội kết luận."] },
          {
            npc: ["销售额掉了，你第一反应是查什么？", "Sales dropped. What's the first thing you check?", "Doanh số tụt, phản xạ đầu tiên của bạn là kiểm tra gì?"],
            ok: ["对，先拆指标，不要急着下结论。", "Right: break down the metrics, don't jump to conclusions.", "Đúng, tách chỉ số trước, đừng vội kết luận."],
            say: [["分三块看：客流、转化、客单价。", "Three parts: traffic, conversion, basket size.", "Xem ba mảng: lượng khách, chuyển đổi, giá trị đơn.", "direct"], ["转化率才百分之二十二，明显偏低。", "Conversion is only 22%, clearly low.", "Chuyển đổi chỉ 22%, rõ ràng là thấp.", "detailed"], ["投诉有十七件，服务可能是个原因。", "Seventeen complaints; service could be a cause.", "Có mười bảy khiếu nại, dịch vụ có thể là một nguyên nhân.", "polite"]],
          },
          {
            npc: ["这些数字背后，可能是什么原因？", "What could be behind these numbers?", "Đằng sau những con số này có thể là nguyên nhân gì?"],
            ok: ["对，先拆指标，不要急着下结论。", "Right: break down the metrics, don't jump to conclusions.", "Đúng, tách chỉ số trước, đừng vội kết luận."],
            say: [["我会把销售额拆成客流量、转化率和客单价来分析。", "I'd split sales into traffic, conversion and basket size.", "Tôi sẽ tách doanh số thành lượng khách, tỷ lệ chuyển đổi và giá trị đơn để phân tích.", "formal"], ["进店的人不少，但买的人少，转化有问题。", "Plenty come in but few buy: conversion's the problem.", "Người vào không ít nhưng người mua ít, chuyển đổi có vấn đề.", "colloquial"], ["投诉增加说明服务体验变差了。", "Rising complaints mean the service experience got worse.", "Khiếu nại tăng cho thấy trải nghiệm dịch vụ kém đi.", "direct"]],
          },
        ],
      },
      {
        id: "e15",
        title: ["提出改善建议", "Propose two fixes", "Đề xuất cải thiện"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "board", "planogram", "notes"),
        opts: [
          ["第一，培训导购主动服务，提高转化率；第二，减少排队时间，降低投诉。", "One: train sales staff in proactive service to lift conversion. Two: cut queue times to reduce complaints.", "Thứ nhất, đào tạo nhân viên bán hàng phục vụ chủ động để tăng chuyển đổi; thứ hai, giảm thời gian xếp hàng để giảm khiếu nại.", true, ["第一…第二… with a target metric for each idea makes a recommendation easy to follow.", "第一…第二… kèm chỉ số mục tiêu cho mỗi ý giúp đề xuất dễ theo dõi."]],
          ["重新调整陈列，把社区居民常买的东西放在前面。", "Rework the layout and put what local residents buy most at the front.", "Sắp xếp lại trưng bày, đưa hàng cư dân hay mua ra phía trước."],
          ["做一个会员活动，让老顾客多回来。", "Run a member campaign to bring regulars back more often.", "Làm một chương trình thành viên để khách quen quay lại nhiều hơn."],
        ],
        wrong: [
          ["把门店关了，问题就没有了。", "Close the store and the problem disappears.", "Đóng cửa hàng là hết vấn đề."],
          ["所有商品打一折，销售额肯定上去。", "Sell everything at 90% off; sales will surely rise.", "Giảm giá mọi thứ còn một phần mười, doanh số chắc chắn tăng."],
        ],
        v: [
          { npc: ["好，那给我两个具体的改善建议。", "Good, now give me two concrete improvements.", "Được, giờ cho tôi hai đề xuất cải thiện cụ thể."], ok: ["建议可以落地，也对上了问题。", "Actionable, and it matches the problem.", "Đề xuất làm được, cũng đúng vấn đề."] },
          {
            npc: ["如果只能做两件事，你选哪两件？", "If you could only do two things, which two?", "Nếu chỉ được làm hai việc, bạn chọn hai việc nào?"],
            ok: ["建议可以落地，也对上了问题。", "Actionable, and it matches the problem.", "Đề xuất làm được, cũng đúng vấn đề."],
            say: [["培训导购提升转化，再优化收银减少排队。", "Train staff to lift conversion, then streamline the tills to cut queues.", "Đào tạo nhân viên tăng chuyển đổi, rồi tối ưu thu ngân giảm xếp hàng.", "detailed"], ["按社区顾客的习惯调整陈列。", "Rearrange displays around local shoppers' habits.", "Điều chỉnh trưng bày theo thói quen khách khu dân cư.", "direct"], ["搞个会员活动，把老顾客拉回来。", "Run a member promotion to win regulars back.", "Làm chương trình thành viên kéo khách quen quay lại.", "colloquial"]],
          },
          {
            npc: ["你的方案是什么？要能落地。", "What's your plan? It has to be actionable.", "Phương án của bạn là gì? Phải làm được."],
            ok: ["建议可以落地，也对上了问题。", "Actionable, and it matches the problem.", "Đề xuất làm được, cũng đúng vấn đề."],
            say: [["一是服务培训提转化率，二是缩短排队降投诉。", "First, service training for conversion; second, shorter queues for fewer complaints.", "Một là đào tạo dịch vụ tăng chuyển đổi, hai là rút ngắn xếp hàng giảm khiếu nại.", "formal"], ["把居民常买的米面粮油放到入口附近。", "Put rice, flour and oil that residents buy near the entrance.", "Đưa gạo, mì, dầu ăn cư dân hay mua ra gần lối vào.", "detailed"], ["给会员发优惠券，提高复购。", "Send members coupons to boost repeat purchases.", "Gửi phiếu giảm giá cho thành viên để tăng mua lại.", "polite"]],
          },
        ],
      },
      {
        id: "e16",
        title: ["回答追问", "Handle the follow-up", "Trả lời câu hỏi vặn"],
        bg: "rj_case_room",
        npc: CHEN,
        hot: H("rj_case_room", "laptop", "clock", "board"),
        recall: [{ when: "cand:claim=overpromise", npc: ["你上次说三个月能让销售额翻倍。看了番禺店的数据，你还这么认为吗？", "Last time you said you'd double sales in three months. Having seen Panyu's data, do you still think so?", "Lần trước bạn nói ba tháng có thể gấp đôi doanh số. Xem số liệu Phiên Ngung rồi, bạn vẫn nghĩ vậy chứ?"] }],
        opts: [
          ["您说得对，这个假设需要验证。我们可以先在一家店试一个月，看数据再决定。", "You're right, that assumption needs testing. We could pilot it in one store for a month and decide on the data.", "Chị nói đúng, giả định này cần kiểm chứng. Có thể thử ở một cửa hàng một tháng, xem số liệu rồi quyết.", true, ["Admit the gap (您说得对), then offer a test (先试一个月): you stay credible.", "Thừa nhận chỗ thiếu (chị nói đúng), rồi đề xuất thử nghiệm (thử một tháng): giữ được uy tín."]],
          ["我的判断主要是看转化率，不过人手的数据我还没有，需要补充。", "I based it mainly on conversion, but I don't have staffing data yet; I'd need it.", "Tôi chủ yếu dựa vào tỷ lệ chuyển đổi, nhưng chưa có số liệu nhân sự, cần bổ sung."],
          ["我说的太绝对了，更实际的目标是三个月提高百分之十左右。", "I was too absolute; a realistic goal is about 10% in three months.", "Tôi nói quá tuyệt đối, mục tiêu thực tế hơn là tăng khoảng 10% trong ba tháng."],
        ],
        wrong: [
          ["我说的一定对，不用再看数据。", "I'm definitely right; no need for more data.", "Tôi nói chắc chắn đúng, không cần xem số liệu nữa."],
          ["如果您不同意，那您自己做吧。", "If you disagree, do it yourself.", "Nếu chị không đồng ý thì chị tự làm đi."],
        ],
        v: [
          { npc: ["你说转化率低是因为服务，但番禺店的人手比别的店少，会不会是人不够？", "You say low conversion is a service issue, but Panyu has fewer staff. Couldn't it be understaffing?", "Bạn nói chuyển đổi thấp là do dịch vụ, nhưng Phiên Ngung ít nhân viên hơn, có khi nào là thiếu người?"], ok: ["很好，能接受质疑，也有办法验证。", "Good: you take the challenge and have a way to test it.", "Tốt, chấp nhận chất vấn và có cách kiểm chứng."] },
          {
            npc: ["我不太同意你的判断，你的依据是什么？", "I don't quite agree with your judgement. What's it based on?", "Tôi không hoàn toàn đồng ý với nhận định của bạn, căn cứ là gì?"],
            ok: ["很好，能接受质疑，也有办法验证。", "Good: you take the challenge and have a way to test it.", "Tốt, chấp nhận chất vấn và có cách kiểm chứng."],
            say: [["有道理，我们可以先拿一家店试点一个月，用数据说话。", "Fair; we could pilot in one store for a month and let the data speak.", "Có lý, có thể thí điểm một cửa hàng một tháng, để số liệu lên tiếng.", "detailed"], ["主要依据是转化率，人手方面我还要补数据。", "Mainly conversion; I still need data on staffing.", "Căn cứ chính là chuyển đổi, về nhân sự tôi còn phải bổ sung số liệu.", "direct"], ["我之前说得太满了，三个月提升一成更现实。", "I overstated it before; 10% in three months is more realistic.", "Lúc trước tôi nói quá, ba tháng tăng một phần mười thực tế hơn.", "polite"]],
          },
          {
            npc: ["如果你的方案没有效果，怎么办？", "What if your plan doesn't work?", "Nếu phương án của bạn không hiệu quả thì sao?"],
            ok: ["很好，能接受质疑，也有办法验证。", "Good: you take the challenge and have a way to test it.", "Tốt, chấp nhận chất vấn và có cách kiểm chứng."],
            say: [["所以我建议先小范围试一个月，效果不好就及时调整。", "That's why I'd test small for a month and adjust quickly if it fails.", "Vì thế tôi đề nghị thử phạm vi nhỏ một tháng, không hiệu quả thì điều chỉnh kịp.", "formal"], ["那我会回头看人手和排班数据，重新找原因。", "Then I'd go back to staffing and rota data to find the cause again.", "Thì tôi sẽ xem lại số liệu nhân sự và lịch ca, tìm lại nguyên nhân.", "detailed"], ["我会把目标定得更实际，先提高百分之十。", "I'd set a more realistic target: first a 10% rise.", "Tôi sẽ đặt mục tiêu thực tế hơn, trước tiên tăng 10%.", "direct"]],
          },
        ],
      },
    ],
  },
];
