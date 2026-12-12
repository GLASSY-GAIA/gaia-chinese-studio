import type { ArcScenes } from "../author";
import { AMING, CHEN, HUANG, LI, LIU, WANG, ZHANG, ZHAO } from "../world";

/**
 * HSK 7 · 主导跨国新产品开发与战略合作项目 (months 13–18). 小林 leads a compact fan + humidifier
 * collection from market research to signed-off drawings, negotiates the long-term partnership
 * (volume, pricing, warranty, IP, the quality agreement), and steers a pre-launch chip shortage
 * through validated substitutes and split shipments, ending back in the Dongguan workshop with 王总.
 */
export const GD_HSK7: ArcScenes[] = [
  {
    id: "arc1",
    title: ["为越南市场开发新产品", "Developing a new product for the Vietnamese market", "Phát triển sản phẩm mới cho thị trường Việt Nam"],
    summary: ["陈经理 hands 小林 a whole project: a compact fan and humidifier collection for young apartment dwellers. Research becomes a specification, 李工 tests feasibility in Shenzhen, a prototype's water tank proves hard to clean, 王总 is persuaded to redesign it, and the drawings are signed off for mass production.", "陈经理 giao cho 小林 cả một dự án: bộ quạt và máy tạo ẩm nhỏ gọn cho người trẻ sống ở căn hộ. Nghiên cứu thành bản đặc tả, 李工 đánh giá tính khả thi ở Thâm Quyến, bình nước của mẫu thử khó vệ sinh, 王总 được thuyết phục thiết kế lại, và bản vẽ được duyệt để sản xuất hàng loạt."],
    events: [
      {
        id: "e1",
        title: ["担任跨国采购项目负责人", "Receiving the new project", "Đảm nhận vai trò trưởng dự án"],
        bg: "hcmc_trading_office",
        npc: CHEN,
        mood: "happy_delighted",
        hot: ["board", "sample", "laptop"],
        vocab: ["产品开发", "市场定位", "项目负责人", "目标客户", "产品系列", "项目周期"],
        note: ["Accepting a promotion by naming the first steps shows you already think like the owner.", "Nhận việc mới bằng cách nêu ngay các bước đầu cho thấy bạn đã suy nghĩ như người chịu trách nhiệm."],
        t: [
          [
            [
              ["还记得你刚来公司的时候吗？连名片都不太会递。现在公司决定让你做新产品开发的项目负责人。", "Remember when you joined? You could barely hand over a business card. Now the company wants you as project lead for new product development.", "Còn nhớ hồi em mới vào công ty không? Đến đưa danh thiếp còn lúng túng. Giờ công ty quyết định để em làm trưởng dự án phát triển sản phẩm mới."],
              ["很好，你已经想到项目周期了。", "Good, you're already thinking about the timeline.", "Rất tốt, em đã nghĩ tới chu kỳ dự án rồi."],
              [
                ["谢谢您的信任！我想先明确市场定位和目标客户，再定项目周期。", "Thank you for the trust! I'd like to pin down positioning and target customers first, then set the timeline.", "Cảm ơn anh đã tin tưởng! Em muốn xác định định vị thị trường và khách hàng mục tiêu trước, rồi mới định chu kỳ dự án."],
                ["我怕我做不好。", "I'm afraid I won't do it well.", "Em sợ em làm không tốt."],
              ],
            ],
            [
              ["之前的风扇卖得很好，我们想做一个新的产品系列：小型风扇加加湿器。你来负责。", "The earlier fans did well, so we want a new range: a compact fan plus a humidifier. You're in charge.", "Quạt trước bán rất tốt, chúng ta muốn làm một dòng sản phẩm mới: quạt nhỏ cộng máy tạo ẩm. Em phụ trách."],
              ["对，先把人想清楚，产品才做得对。", "Right: get the people right and the product follows.", "Đúng, nghĩ rõ về người dùng trước thì sản phẩm mới làm đúng."],
              [
                ["好的。目标客户是住公寓的年轻人吧？我先做调研，确定产品定位。", "Sure. The targets are young apartment dwellers, right? I'll research first and settle the positioning.", "Vâng. Khách hàng mục tiêu là người trẻ sống ở căn hộ đúng không ạ? Em làm khảo sát trước, xác định định vị sản phẩm."],
                ["好的，我马上去找工厂。", "OK, I'll go find factories now.", "Vâng, em đi tìm nhà máy ngay."],
              ],
            ],
            [
              ["以前都是我带着你谈，这次的产品开发，我想让你独立负责。有信心吗？", "I used to lead every meeting with you beside me. This time I want you to run product development alone. Confident?", "Trước đây đều là anh dẫn em đi đàm phán, lần phát triển sản phẩm này anh muốn em tự phụ trách. Có tự tin không?"],
              ["好，我只看关键节点。", "Good, I'll only review the key milestones.", "Được, anh chỉ xem các mốc quan trọng."],
              [
                ["有信心。我会先做一个项目计划：市场定位、目标客户、项目周期，下周给您看。", "Yes. I'll draft a project plan first: positioning, target customers, timeline, for you next week.", "Có ạ. Em sẽ làm kế hoạch dự án trước: định vị thị trường, khách hàng mục tiêu, chu kỳ dự án, tuần sau gửi anh xem."],
                ["有一点，您能多帮我吗？", "A bit. Could you help me a lot?", "Có chút ạ, anh giúp em nhiều được không?"],
              ],
            ],
          ],
          [
            [
              ["项目周期你打算定多长？", "How long a timeline are you planning?", "Chu kỳ dự án em định bao lâu?"],
              ["六个月很紧，但是可以试试。", "Six months is tight, but worth trying.", "Sáu tháng rất gấp, nhưng có thể thử."],
              [
                ["六个月：两个月开发和样机，两个月改进定型，两个月量产交货，赶上明年旺季。", "Six months: two for development and prototypes, two to refine and freeze, two for mass production and delivery, in time for next peak season.", "Sáu tháng: hai tháng phát triển và mẫu thử, hai tháng cải tiến chốt thiết kế, hai tháng sản xuất hàng loạt và giao hàng, kịp mùa cao điểm năm sau."],
                ["越快越好，三个月吧。", "As fast as possible: three months.", "Càng nhanh càng tốt, ba tháng đi."],
              ],
            ],
            [
              ["这个产品系列，你觉得我们的竞争点在哪儿？", "Where's our competitive edge with this range?", "Dòng sản phẩm này, em thấy điểm cạnh tranh của mình ở đâu?"],
              ["说得好，这就是市场定位。", "Well said: that's the positioning.", "Nói hay, đó chính là định vị thị trường."],
              [
                ["小、安静、好清洁，适合越南的小公寓，价格比进口品牌低。", "Small, quiet, easy to clean, made for small Vietnamese apartments, cheaper than imported brands.", "Nhỏ, êm, dễ vệ sinh, hợp căn hộ nhỏ ở Việt Nam, giá thấp hơn hàng nhập khẩu."],
                ["我们的价格最便宜。", "We're the cheapest.", "Giá của mình rẻ nhất."],
              ],
            ],
            [
              ["做项目负责人，最难的是什么，你想过吗？", "What's hardest about leading a project, have you thought?", "Làm trưởng dự án, khó nhất là gì, em nghĩ tới chưa?"],
              ["对，这就是项目负责人的工作。", "Yes, that's the project lead's job.", "Đúng, đó là công việc của trưởng dự án."],
              [
                ["是协调。工厂、工程师、物流和客户的要求都不一样，我要让大家朝一个目标走。", "Coordination. The factory, engineers, freight and customers all want different things; I have to point everyone at one goal.", "Là điều phối. Nhà máy, kỹ sư, vận chuyển và khách hàng yêu cầu đều khác nhau, em phải giúp mọi người cùng hướng tới một mục tiêu."],
                ["是语言，有些技术词我还不会。", "The language; I don't know some technical words.", "Là ngôn ngữ, có vài từ kỹ thuật em chưa biết."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["将市场调研转化为产品规格书", "Translating market needs into requirements", "Biến khảo sát thị trường thành bản đặc tả sản phẩm"],
        bg: "guangzhou_canton_fair",
        npc: LIU,
        mood: "explaining",
        hot: ["booth", "humidifier", "brochure"],
        vocab: ["市场调研", "用户需求", "消费偏好", "产品定位", "需求分析", "规格说明"],
        note: ["Turning 'users want' into a number is what makes research usable by engineers.", "Biến “người dùng muốn” thành con số là điều khiến khảo sát có ích cho kỹ sư."],
        t: [
          [
            [
              ["广交会人好多吧？我们展位上这台新加湿器，很多越南客户都来问。你的市场调研结果怎么样？", "Busy at the Canton Fair, isn't it? Lots of Vietnamese buyers asked about this new humidifier on our stand. How did your market research go?", "Hội chợ Quảng Châu đông nhỉ? Máy tạo ẩm mới ở gian hàng chúng tôi có nhiều khách Việt tới hỏi. Kết quả khảo sát thị trường của anh/chị thế nào?"],
              ["这些需求很具体，李工一定喜欢。", "Very specific needs; Engineer Li will love that.", "Những nhu cầu này rất cụ thể, anh Lý chắc chắn thích."],
              [
                ["我们调研了三百个用户。需求分析下来有三点：体积小、噪音低于三十五分贝、水箱容易清洗。", "We surveyed three hundred users. The analysis gives three points: small size, under 35 dB, and an easy-to-clean tank.", "Chúng tôi khảo sát ba trăm người dùng. Phân tích nhu cầu ra ba điểm: kích thước nhỏ, độ ồn dưới ba mươi lăm decibel, bình nước dễ rửa."],
                ["用户都说喜欢好看的。", "Users all say they like nice-looking ones.", "Người dùng đều nói thích cái đẹp."],
              ],
            ],
            [
              ["王总让我问你：规格说明什么时候能给我们？", "Mr Wang asked me: when can you give us the specification?", "Vương tổng bảo tôi hỏi: khi nào anh/chị gửi bản đặc tả cho chúng tôi?"],
              ["好，有数字我们就好报价了。", "Good; with numbers we can quote.", "Tốt, có con số thì chúng tôi dễ báo giá."],
              [
                ["这周就给。用户需求我都换成了具体数字，比如尺寸、噪音和水箱容量。", "This week. I've turned every user need into a figure: size, noise and tank capacity.", "Ngay tuần này. Nhu cầu người dùng tôi đã đổi thành con số cụ thể, như kích thước, độ ồn và dung tích bình nước."],
                ["等我回越南再写。", "I'll write it after I'm back in Vietnam.", "Đợi tôi về Việt Nam rồi viết."],
              ],
            ],
            [
              ["越南年轻人的消费偏好跟中国有什么不一样？", "How do young Vietnamese consumers' preferences differ from China's?", "Sở thích tiêu dùng của người trẻ Việt Nam khác Trung Quốc thế nào?"],
              ["有意思，这些细节很重要。", "Interesting; those details matter.", "Thú vị, những chi tiết này rất quan trọng."],
              [
                ["他们更在意节省空间和颜色，喜欢浅色；而且天气潮湿，加湿器要能当香薰机用。", "They care more about saving space and colour, preferring light shades; and as it's humid, the humidifier should double as an aroma diffuser.", "Họ để ý tiết kiệm không gian và màu sắc hơn, thích màu nhạt; hơn nữa thời tiết ẩm, máy tạo ẩm phải dùng được như máy xông tinh dầu."],
                ["差不多，都喜欢便宜的。", "About the same; everyone likes cheap.", "Gần giống, đều thích rẻ."],
              ],
            ],
          ],
          [
            [
              ["这些需求里，哪个最不能妥协？", "Of these needs, which is non-negotiable?", "Trong các nhu cầu này, cái nào không thể nhượng bộ?"],
              ["明白，我会特别标出来。", "Understood, I'll flag it specially.", "Hiểu rồi, tôi sẽ đánh dấu đặc biệt."],
              [
                ["容易清洁。调研里百分之六十的差评都是水箱难洗，这是产品定位的核心。", "Easy cleaning. Sixty percent of bad reviews in the research were about hard-to-wash tanks; it's core to the positioning.", "Dễ vệ sinh. Trong khảo sát sáu mươi phần trăm đánh giá xấu đều do bình nước khó rửa, đó là cốt lõi của định vị sản phẩm."],
                ["都很重要。", "They're all important.", "Đều quan trọng."],
              ],
            ],
            [
              ["要不要顺便看看我们展位上的其他新品？", "Fancy a look at our other new products on the stand?", "Có muốn xem luôn các sản phẩm mới khác ở gian hàng không?"],
              ["好，这本宣传册你带回去。", "Sure, take this brochure with you.", "Được, quyển tài liệu giới thiệu này anh/chị mang về."],
              [
                ["好啊，我特别想看空气净化器，明年可能会加到我们的产品系列里。", "Yes, I'd especially like to see the air purifier; it may join our range next year.", "Được chứ, tôi đặc biệt muốn xem máy lọc không khí, năm sau có thể thêm vào dòng sản phẩm của chúng tôi."],
                ["今天太累了，下次吧。", "Too tired today, next time.", "Hôm nay mệt quá, lần sau nhé."],
              ],
            ],
            [
              ["规格说明写完以后，先发给谁？", "Once the spec is written, who gets it first?", "Viết xong bản đặc tả, gửi cho ai trước?"],
              ["对，李工那边最先要看。", "Right, Engineer Li needs it first.", "Đúng, bên anh Lý cần xem trước nhất."],
              [
                ["先发给李工做技术评估，再抄送您和王总。", "To Engineer Li for technical review, copying you and Mr Wang.", "Gửi anh Lý đánh giá kỹ thuật trước, rồi cc chị và Vương tổng."],
                ["发给王总就行。", "Just to Mr Wang.", "Gửi Vương tổng là được."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["与李工王总评估技术可行性", "Discussing technical feasibility", "Đánh giá tính khả thi kỹ thuật với 李工"],
        bg: "shenzhen_rd_electronics_hub",
        npc: LI,
        mood: "technical",
        hot: ["drawing", "pcb", "printer"],
        vocab: ["技术可行性", "结构设计", "研发周期", "制造难度", "成本核算", "技术方案"],
        note: ["Asking for options with costs lets you decide instead of just accepting a verdict.", "Hỏi các phương án kèm chi phí giúp bạn tự quyết định thay vì chỉ chấp nhận kết luận."],
        t: [
          [
            [
              ["规格说明我看了。三十五分贝的加湿器，技术上可以，但是制造难度不小。", "I've read the spec. A 35 dB humidifier is technically possible, but hard to manufacture.", "Bản đặc tả tôi xem rồi. Máy tạo ẩm ba mươi lăm decibel về kỹ thuật thì được, nhưng độ khó chế tạo không nhỏ."],
              ["好，我准备两个技术方案，附上成本核算。", "OK, I'll prepare two technical options with costings.", "Được, tôi chuẩn bị hai phương án kỹ thuật, kèm hạch toán chi phí."],
              [
                ["难在哪里？能不能给我两个技术方案，分别说明成本和研发周期？", "Where's the difficulty? Could you give me two technical options, each with cost and development time?", "Khó ở chỗ nào? Anh cho tôi hai phương án kỹ thuật, nói rõ chi phí và chu kỳ nghiên cứu phát triển từng cái được không?"],
                ["那就不要三十五分贝了。", "Then drop the 35 dB.", "Vậy bỏ ba mươi lăm decibel đi."],
              ],
            ],
            [
              ["深圳这边的电路板厂说，新的超声波模块可以做到很安静，就是贵一点。", "The Shenzhen board makers say a new ultrasonic module can be very quiet, just pricier.", "Nhà máy bo mạch ở Thâm Quyến nói mô-đun siêu âm mới có thể rất êm, chỉ đắt hơn chút."],
              ["六块左右，我把成本核算发给你。", "About six yuan; I'll send you the costing.", "Khoảng sáu đồng, tôi gửi anh/chị bảng hạch toán chi phí."],
              [
                ["贵多少？做成本核算的时候，我想知道每台增加多少。", "How much more? For the costing I need the extra per unit.", "Đắt hơn bao nhiêu? Khi hạch toán chi phí tôi muốn biết mỗi cái tăng bao nhiêu."],
                ["贵一点没关系，用最好的。", "Pricier is fine; use the best.", "Đắt hơn chút không sao, dùng cái tốt nhất."],
              ],
            ],
            [
              ["结构设计上，你们要的“可拆卸水箱”会让模具复杂很多。", "Structurally, the detachable tank you want makes the mould much more complex.", "Về thiết kế kết cấu, “bình nước tháo rời” các anh/chị muốn sẽ làm khuôn phức tạp hơn nhiều."],
              ["大概多两周，我再确认。", "About two weeks more; I'll confirm.", "Khoảng thêm hai tuần, tôi xác nhận lại."],
              [
                ["复杂多少？对研发周期的影响是几周？", "How much more? How many weeks does it add?", "Phức tạp hơn bao nhiêu? Ảnh hưởng chu kỳ nghiên cứu phát triển mấy tuần?"],
                ["那就不要拆了。", "Then make it non-detachable.", "Vậy thì không cần tháo rời."],
              ],
            ],
          ],
          [
            [
              ["王总担心成本太高，客户不接受。你怎么说服他？", "Mr Wang fears the cost's too high for buyers. How will you convince him?", "Vương tổng lo chi phí quá cao, khách không chấp nhận. Anh/chị thuyết phục anh ấy thế nào?"],
              ["有数据，王总会听的。", "With data, Mr Wang will listen.", "Có số liệu, Vương tổng sẽ nghe."],
              [
                ["用调研数据说：用户愿意多付五万越南盾买安静、好清洁的产品，增加的成本完全能覆盖。", "With the research: users will pay fifty thousand dong more for quiet and easy cleaning, which more than covers the cost.", "Dùng số liệu khảo sát: người dùng sẵn sàng trả thêm năm mươi nghìn đồng để có sản phẩm êm, dễ vệ sinh, chi phí tăng hoàn toàn bù được."],
                ["就说客户要求的。", "Just say the customer demands it.", "Cứ nói khách yêu cầu."],
              ],
            ],
            [
              ["中山那边有家厂做小电机很专业。你要不要考虑？", "A Zhongshan plant is very good at small motors. Want to consider it?", "Ở Trung Sơn có một nhà máy làm động cơ nhỏ rất chuyên nghiệp. Anh/chị có muốn cân nhắc không?"],
              ["好，我把他们的资料发你。", "Fine, I'll send you their details.", "Được, tôi gửi anh/chị tài liệu của họ."],
              [
                ["可以考虑，但是要先做来料检验和噪音测试，不能重复上次电机的问题。", "Worth considering, but only after goods-in and noise testing; we can't repeat last time's motor problem.", "Có thể cân nhắc, nhưng phải kiểm tra đầu vào và đo độ ồn trước, không được lặp lại vấn đề động cơ lần trước."],
                ["好，换他们的。", "OK, switch to them.", "Được, đổi sang họ."],
              ],
            ],
            [
              ["两个方案你选哪个？", "Which of the two options?", "Hai phương án anh/chị chọn cái nào?"],
              ["好，我开始画结构图。", "Good, I'll start the structural drawings.", "Được, tôi bắt đầu vẽ bản kết cấu."],
              [
                ["选方案二：超声波模块加可拆卸水箱。成本高六块，但完全符合用户需求。", "Option two: the ultrasonic module plus a detachable tank. Six yuan more, but it meets the user needs fully.", "Chọn phương án hai: mô-đun siêu âm cộng bình nước tháo rời. Chi phí cao hơn sáu đồng, nhưng hoàn toàn đáp ứng nhu cầu người dùng."],
                ["选便宜的那个。", "The cheaper one.", "Chọn cái rẻ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["测试首轮工程样机", "Reviewing prototypes", "Thử nghiệm mẫu kỹ thuật vòng đầu"],
        bg: "shenzhen_rd_electronics_hub",
        npc: LI,
        mood: "explaining",
        hot: ["prototype", "microscope", "bench"],
        vocab: ["原型", "样机", "功能测试", "用户体验", "清洁难度", "设计缺陷"],
        note: ["Testing like a user (fill, empty, wash) finds what a lab test misses.", "Thử như người dùng thật (đổ nước, đổ ra, rửa) phát hiện điều mà phòng thí nghiệm bỏ sót."],
        t: [
          [
            [
              ["首轮样机做好了。功能测试全部通过，噪音三十三分贝。您试试？", "The first prototypes are ready. Every function test passed; 33 dB. Want to try?", "Mẫu thử vòng đầu làm xong rồi. Kiểm tra chức năng đều đạt, độ ồn ba mươi ba decibel. Anh/chị thử không?"],
              ["您说得对，这是设计缺陷。", "You're right; it's a design flaw.", "Anh/chị nói đúng, đây là lỗi thiết kế."],
              [
                ["噪音很好。但是我按用户的方式清洗水箱，手伸不进去，角落洗不到，清洁难度太大。", "The noise is great. But washing the tank like a user, my hand won't fit and the corners can't be reached; it's too hard to clean.", "Độ ồn rất tốt. Nhưng tôi rửa bình theo cách người dùng, tay không cho vào được, góc không rửa tới, quá khó vệ sinh."],
                ["很好，可以量产了。", "Great, ready for mass production.", "Rất tốt, sản xuất hàng loạt được rồi."],
              ],
            ],
            [
              ["这是原型机。用户体验方面，您最关心什么？", "Here's the prototype. On user experience, what concerns you most?", "Đây là máy mẫu. Về trải nghiệm người dùng, anh/chị quan tâm nhất điều gì?"],
              ["确实，水箱口太小了。", "True, the tank opening's too small.", "Đúng là miệng bình quá nhỏ."],
              [
                ["清洁。我刚才试了，水箱口太小，用一周就会有水垢，这是设计缺陷。", "Cleaning. I just tried it: the tank mouth is too small, and scale will build up within a week. That's a design flaw.", "Vệ sinh. Tôi vừa thử, miệng bình quá nhỏ, dùng một tuần là đóng cặn, đây là lỗi thiết kế."],
                ["颜色好看就行。", "As long as the colour's nice.", "Màu đẹp là được."],
              ],
            ],
            [
              ["样机的功能测试我们做了一百个小时，没有问题。", "We ran a hundred hours of function tests on the prototype, no issues.", "Mẫu thử chúng tôi kiểm tra chức năng một trăm giờ, không có vấn đề."],
              ["这个角度我们没测过，谢谢提醒。", "We never tested that angle; thanks.", "Góc độ này chúng tôi chưa thử, cảm ơn đã nhắc."],
              [
                ["功能没问题，但用户体验还要测：加水、倒水、清洗。清洗这一步现在很难。", "Function's fine, but user experience needs testing: filling, emptying, washing. Washing is hard right now.", "Chức năng không vấn đề, nhưng trải nghiệm người dùng còn phải thử: đổ nước, đổ ra, rửa. Bước rửa hiện rất khó."],
                ["一百个小时，很好。", "A hundred hours, great.", "Một trăm giờ, rất tốt."],
              ],
            ],
          ],
          [
            [
              ["如果改成可拆卸的，要重新开模，大概多三周。您能接受吗？", "Making it detachable means a new mould, about three more weeks. Acceptable?", "Nếu đổi thành tháo rời phải làm khuôn lại, khoảng thêm ba tuần. Anh/chị chấp nhận được không?"],
              ["明白，我先出改进方案，跟王总一起定。", "Understood; I'll draft a fix and decide it with Mr Wang.", "Hiểu rồi, tôi đưa ra phương án cải tiến trước, cùng Vương tổng quyết định."],
              [
                ["可以接受。上市前多三周，比上市后客户投诉好得多。我会跟王总说明。", "Yes. Three weeks before launch beats complaints after it. I'll explain to Mr Wang.", "Chấp nhận được. Trước khi ra thị trường thêm ba tuần còn hơn nhiều so với khách khiếu nại sau đó. Tôi sẽ giải thích với Vương tổng."],
                ["三周太长了，算了吧。", "Three weeks is too long; forget it.", "Ba tuần dài quá, thôi bỏ đi."],
              ],
            ],
            [
              ["除了水箱，还有别的设计缺陷吗？", "Apart from the tank, any other design flaws?", "Ngoài bình nước, còn lỗi thiết kế nào khác không?"],
              ["好，一起改。", "OK, we'll fix both.", "Được, sửa luôn cả hai."],
              [
                ["指示灯晚上太亮，住小公寓的人会睡不着，最好能调暗。", "The indicator light's too bright at night; people in small flats won't sleep. It should dim.", "Đèn báo ban đêm quá sáng, người ở căn hộ nhỏ sẽ khó ngủ, tốt nhất chỉnh tối được."],
                ["没有了，其他都很好。", "No, everything else is fine.", "Không còn, còn lại đều tốt."],
              ],
            ],
            [
              ["样机您要带一台回越南吗？", "Want to take a prototype back to Vietnam?", "Anh/chị có muốn mang một máy mẫu về Việt Nam không?"],
              ["可以，我准备两台。", "Sure, I'll prepare two.", "Được, tôi chuẩn bị hai máy."],
              [
                ["要，我想找十个用户在家里试用两周，收集真实的用户体验。", "Yes, I want ten users to try it at home for two weeks and collect real experience.", "Có, tôi muốn tìm mười người dùng thử ở nhà hai tuần, thu thập trải nghiệm thực tế."],
                ["不用了，照片就行。", "No need, photos are enough.", "Không cần, ảnh là được."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["协商可拆卸易清洁结构优化", "Negotiating product improvements", "Thương lượng tối ưu kết cấu tháo rời dễ vệ sinh"],
        bg: "dongguan_conference_room",
        npc: WANG,
        mood: "negotiating",
        hot: ["sample", "screen", "laptop"],
        vocab: ["设计优化", "结构调整", "核心需求", "使用便利性", "必要性", "改进方案"],
        note: ["Persuade with the customer's evidence, not your own preference.", "Thuyết phục bằng bằng chứng từ khách hàng, không phải sở thích của mình."],
        t: [
          [
            [
              ["李工说要重新开模，又多三周，成本也高。小林，这个结构调整真的有必要吗？", "Engineer Li says a new mould, three more weeks and higher cost. Xiao Lin, is this structural change really necessary?", "Anh Lý nói phải làm khuôn lại, thêm ba tuần, chi phí cũng cao. Tiểu Lâm, thay đổi kết cấu này có thật sự cần thiết không?"],
              ["数据这么清楚，我同意改。", "With data that clear, I agree to the change.", "Số liệu rõ như vậy, tôi đồng ý sửa."],
              [
                ["有必要。容易清洁是用户的核心需求，调研里百分之六十的差评都跟这个有关，不改的话上市后投诉会很多。", "It is. Easy cleaning is the core user need; sixty percent of negative reviews relate to it. Without the change, complaints will pour in after launch.", "Có cần thiết. Dễ vệ sinh là nhu cầu cốt lõi của người dùng, trong khảo sát sáu mươi phần trăm đánh giá xấu liên quan tới điều này, không sửa thì ra thị trường sẽ bị khiếu nại nhiều."],
                ["这是我们老板的要求。", "It's what our boss wants.", "Đây là yêu cầu của sếp tôi."],
              ],
            ],
            [
              ["我做了二十年家电，加湿器的水箱一直是这样设计的。", "I've made appliances for twenty years; humidifier tanks have always been designed this way.", "Tôi làm đồ gia dụng hai mươi năm, bình nước máy tạo ẩm trước giờ đều thiết kế như vậy."],
              ["你说得有道理，市场在变。", "You have a point; the market's changing.", "Em nói có lý, thị trường đang thay đổi."],
              [
                ["我理解，以前用户能接受。但越南年轻用户更看重使用便利性，十个试用的人里有八个提到难洗。", "I understand; users used to accept it. But young Vietnamese users value convenience more: eight of ten testers mentioned hard washing.", "Em hiểu, trước đây người dùng chấp nhận được. Nhưng người dùng trẻ Việt Nam coi trọng sự tiện lợi hơn, mười người dùng thử có tám người nhắc khó rửa."],
                ["那是以前，现在不一样了。", "That was then; it's different now.", "Đó là trước kia, giờ khác rồi."],
              ],
            ],
            [
              ["改进方案的成本，谁来承担？", "Who bears the cost of the improvement?", "Chi phí phương án cải tiến, ai chịu?"],
              ["这个分法很公平。", "That's a fair split.", "Cách chia này rất công bằng."],
              [
                ["我建议模具费我们承担一半，单价不变。设计优化以后，我们的销量也会更好，对双方都有利。", "I propose we pay half the mould cost and the unit price stays. The improved design will sell better, which helps us both.", "Em đề xuất phí khuôn chúng tôi chịu một nửa, đơn giá không đổi. Sau khi tối ưu thiết kế, doanh số của chúng tôi cũng tốt hơn, có lợi cho cả hai bên."],
                ["当然是你们承担。", "You, of course.", "Đương nhiên là các anh chịu."],
              ],
            ],
          ],
          [
            [
              ["三周的时间，你们的上市计划会不会受影响？", "Will three weeks hurt your launch plan?", "Ba tuần thời gian, kế hoạch ra mắt của các em có bị ảnh hưởng không?"],
              ["好，那我们把时间抢回来。", "Good, then let's win the time back.", "Được, vậy chúng ta giành lại thời gian."],
              [
                ["有影响，但可以控制：包装设计和认证同时做，总的上市时间只晚一周。", "Some, but manageable: running packaging design and certification in parallel, launch slips only a week.", "Có ảnh hưởng, nhưng kiểm soát được: thiết kế bao bì và chứng nhận làm song song, tổng thời gian ra mắt chỉ trễ một tuần."],
                ["会晚三周，没办法。", "Three weeks late, nothing to do.", "Sẽ trễ ba tuần, không còn cách."],
              ],
            ],
            [
              ["那指示灯的问题呢？也一起改？", "And the indicator light? Fix that too?", "Còn vấn đề đèn báo? Sửa luôn không?"],
              ["这个简单，不用开模。", "That one's easy, no new mould.", "Cái này đơn giản, không cần làm khuôn."],
              [
                ["一起改，加一个夜间模式，这个只是电路板的小调整。", "Yes, add a night mode; it's only a small board change.", "Sửa luôn, thêm chế độ ban đêm, cái này chỉ là chỉnh nhỏ trên bo mạch."],
                ["那个不重要，不改了。", "That's minor, leave it.", "Cái đó không quan trọng, không sửa."],
              ],
            ],
            [
              ["说服我的不是你的话，是你的数据。你是怎么做到的？", "It was your data that convinced me, not your words. How did you do it?", "Thuyết phục tôi không phải lời em nói, mà là số liệu của em. Em làm thế nào vậy?"],
              ["这就是专业。", "That's professionalism.", "Đó chính là chuyên nghiệp."],
              [
                ["我从上次电机的问题学到：先有证据，再提要求，大家才容易达成一致。", "The motor problem taught me: evidence first, then requests, and agreement comes easily.", "Em học được từ vấn đề động cơ lần trước: có bằng chứng trước, rồi mới đưa yêu cầu, mọi người mới dễ thống nhất."],
                ["陈经理教我的。", "Mr Chen taught me.", "Anh Trần dạy em."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e6",
        title: ["签署技术图纸与定型文件", "Finalizing the product specification", "Ký bản vẽ kỹ thuật và hồ sơ chốt mẫu"],
        bg: "dongguan_assembly_workshop",
        npc: HUANG,
        mood: "explaining",
        hot: ["machine", "kanban", "panel"],
        vocab: ["技术图纸", "规格确认", "最终版本", "批准", "定型", "量产准备"],
        note: ["Signing only the version you checked protects both sides later.", "Chỉ ký đúng phiên bản bạn đã kiểm tra là bảo vệ cả hai bên về sau."],
        t: [
          [
            [
              ["新模具试好了，这是试模出来的水箱。技术图纸的最终版本在这儿，您签了字我们就定型。", "The new mould's trialled; here's a tank off it. The final drawings are here; once you sign we freeze the design.", "Khuôn mới thử xong rồi, đây là bình nước ra từ lần thử khuôn. Bản vẽ kỹ thuật phiên bản cuối ở đây, anh/chị ký là chúng tôi chốt mẫu."],
              ["细心！我马上拿图纸来对。", "Careful work! I'll fetch the drawings to compare.", "Cẩn thận thật! Tôi lấy bản vẽ ra đối chiếu ngay."],
              [
                ["签字之前，我想先做规格确认：用卡尺量一下水箱口，跟图纸上的尺寸对一对。", "Before signing I want to confirm the spec: measure the tank mouth with calipers against the drawing.", "Trước khi ký, tôi muốn xác nhận quy cách: dùng thước kẹp đo miệng bình, đối chiếu với kích thước trên bản vẽ."],
                ["好，我现在就签。", "OK, I'll sign now.", "Được, tôi ký ngay."],
              ],
            ],
            [
              ["黄师傅干了三十年注塑，这套模具是我亲手调的。您看这个水箱，手能伸进去了吧？", "I've done thirty years of moulding and tuned this mould myself. Look at the tank: a hand fits now, right?", "Thợ Hoàng làm ép nhựa ba mươi năm, bộ khuôn này tôi tự tay chỉnh. Anh/chị xem bình nước này, tay cho vào được rồi chứ?"],
              ["对，标准跟图纸一致。", "Yes, identical to the drawing.", "Đúng, tiêu chuẩn giống bản vẽ."],
              [
                ["伸得进去了，角落也是圆的，很好洗。表面的纹路跟最终版本的图纸一样吗？", "It fits, and the corners are rounded, easy to wash. Does the surface texture match the final drawing?", "Cho vào được rồi, góc cũng bo tròn, rất dễ rửa. Vân bề mặt có giống bản vẽ phiên bản cuối không?"],
                ["很好，黄师傅辛苦了。", "Great, thanks for your hard work.", "Rất tốt, thợ Hoàng vất vả rồi."],
              ],
            ],
            [
              ["量产准备就差您的批准了：图纸、包装、测试方法三份文件。", "Mass-production readiness only needs your approval now: drawings, packaging, test methods.", "Chuẩn bị sản xuất hàng loạt chỉ còn thiếu sự phê duyệt của anh/chị: ba tài liệu bản vẽ, bao bì, phương pháp thử."],
              ["没问题，我们按版本号管理。", "No problem, we manage it by version number.", "Không vấn đề, chúng tôi quản lý theo số phiên bản."],
              [
                ["三份我都看过了，可以批准。请在每份上写版本号，以后改动都要重新确认。", "I've checked all three and approve. Please put a version number on each; any later change needs re-approval.", "Ba tài liệu tôi đều xem rồi, có thể phê duyệt. Xin ghi số phiên bản trên mỗi tài liệu, sau này thay đổi đều phải xác nhận lại."],
                ["您决定就行。", "Whatever you decide.", "Anh quyết là được."],
              ],
            ],
          ],
          [
            [
              ["定型以后，图纸就不能随便改了。您还有最后要确认的吗？", "Once frozen, the drawings can't change casually. Anything last to confirm?", "Chốt mẫu rồi thì bản vẽ không được tùy tiện sửa. Anh/chị còn gì cần xác nhận cuối không?"],
              ["好，三台封样，一家一台。", "Good: three sealed samples, one each.", "Được, ba máy niêm phong mẫu, mỗi bên một máy."],
              [
                ["请做三台封样，工厂、质检和我们各留一台，以后验收就按封样。", "Please seal three samples, one each for the factory, QC and us; acceptance will follow them.", "Nhờ làm ba máy niêm phong mẫu, nhà máy, bộ phận kiểm tra chất lượng và chúng tôi mỗi bên giữ một máy, sau này nghiệm thu theo mẫu niêm phong."],
                ["没有了，开始生产吧。", "Nothing, start production.", "Không còn, bắt đầu sản xuất đi."],
              ],
            ],
            [
              ["您这么年轻，做事比很多老采购还仔细。", "So young, and more careful than many veteran buyers.", "Anh/chị trẻ vậy mà làm việc còn cẩn thận hơn nhiều người mua lâu năm."],
              ["哈哈，好习惯。", "Ha, a good habit.", "Haha, thói quen tốt."],
              [
                ["谢谢黄师傅。我是在您的车间里学会看零件的，每一步都怕出错。", "Thank you. I learned to read parts in your workshop, and I worry about every step.", "Cảm ơn thợ Hoàng. Tôi học cách xem linh kiện ngay trong xưởng của ông, bước nào cũng sợ sai."],
                ["没有，我只是运气好。", "No, I'm just lucky.", "Không đâu, tôi chỉ may mắn."],
              ],
            ],
            [
              ["量产准备的下一步是什么？", "What's the next step toward mass production?", "Bước tiếp theo chuẩn bị sản xuất hàng loạt là gì?"],
              ["对，小批量能把问题提前暴露出来。", "Right, a pilot run exposes problems early.", "Đúng, lô nhỏ giúp lộ vấn đề sớm."],
              [
                ["先试产两百台，看良品率和装配时间，没问题再全面量产。", "A pilot run of two hundred first, checking yield and assembly time, then full production.", "Sản xuất thử hai trăm cái trước, xem tỷ lệ hàng đạt và thời gian lắp ráp, không vấn đề thì sản xuất đại trà."],
                ["直接生产一万台。", "Make ten thousand straight away.", "Sản xuất luôn mười nghìn cái."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["谈判长期供应合作", "Negotiating a long-term supplier partnership", "Đàm phán hợp tác cung ứng dài hạn"],
    summary: ["A formal executive meeting in Dongguan. 小林 reviews eighteen months of delivery and quality data with 王总, balances an annual forecast against flexibility, negotiates tiered prices and warranty, settles who owns the new designs, co-writes the quality agreement with 赵经理 and closes the strategic partnership.", "Cuộc họp lãnh đạo chính thức ở Đông Quản. 小林 cùng 王总 xem lại số liệu giao hàng và chất lượng mười tám tháng, cân bằng dự báo năm với sự linh hoạt, đàm phán giá bậc thang và bảo hành, chốt quyền sở hữu thiết kế mới, cùng 赵经理 viết thỏa thuận chất lượng và ký kết đối tác chiến lược."],
    events: [
      {
        id: "e1",
        title: ["复盘历史交付与质量指标", "Reviewing previous cooperation", "Tổng kết số liệu giao hàng và chất lượng"],
        bg: "dongguan_conference_room",
        npc: WANG,
        hot: ["screen", "laptop", "tea"],
        vocab: ["合作表现", "交付记录", "质量指标", "客户反馈", "历史数据", "合作评估"],
        note: ["Opening with the partner's improvements makes the hard numbers easier to hear.", "Mở đầu bằng những tiến bộ của đối tác giúp các con số khó nghe dễ tiếp nhận hơn."],
        t: [
          [
            [
              ["今天是正式会议。小林，你先给大家做一个合作评估吧。", "This is a formal meeting. Xiao Lin, start us off with a partnership review.", "Hôm nay là cuộc họp chính thức. Tiểu Lâm, em làm đánh giá hợp tác cho mọi người trước nhé."],
              ["数据很客观，我们也看到了自己的不足。", "Objective data; we see our weak spots too.", "Số liệu rất khách quan, chúng tôi cũng thấy được thiếu sót của mình."],
              [
                ["好的。根据十八个月的历史数据：准时交付率百分之九十六，不良率从百分之三降到百分之零点八，客户反馈也越来越好。", "Sure. Eighteen months of data: 96% on-time delivery, defects down from 3% to 0.8%, and customer feedback keeps improving.", "Vâng. Theo số liệu mười tám tháng: tỷ lệ giao đúng hạn chín mươi sáu phần trăm, tỷ lệ lỗi giảm từ ba phần trăm xuống không phẩy tám phần trăm, phản hồi khách hàng cũng ngày càng tốt."],
                ["我们合作得很好，谢谢大家。", "We've worked well together, thanks all.", "Chúng ta hợp tác rất tốt, cảm ơn mọi người."],
              ],
            ],
            [
              ["这一年半，你觉得我们的合作表现怎么样？说实话。", "Over these eighteen months, how have we performed? Be honest.", "Một năm rưỡi nay, em thấy biểu hiện hợp tác của chúng ta thế nào? Nói thật đi."],
              ["好，有好有坏，这才是真实的评估。", "Good and bad; that's an honest review.", "Được, có tốt có xấu, đó mới là đánh giá thật."],
              [
                ["总体很好。质量指标进步很大，但是交付记录里有两次延误，都跟上游零部件有关。", "Very good overall. Quality has improved a lot, but the delivery record shows two delays, both upstream parts.", "Nhìn chung rất tốt. Chỉ số chất lượng tiến bộ nhiều, nhưng hồ sơ giao hàng có hai lần trễ, đều liên quan linh kiện đầu nguồn."],
                ["都很好，没有问题。", "All good, no problems.", "Đều tốt, không có vấn đề."],
              ],
            ],
            [
              ["屏幕上是你准备的数据吧？给我们讲讲。", "That's your data on the screen? Talk us through it.", "Trên màn hình là số liệu em chuẩn bị chứ? Nói cho chúng tôi nghe."],
              ["这张表做得清楚，以后每季度都这样复盘。", "Clear table; let's review like this every quarter.", "Bảng này làm rõ ràng, sau này mỗi quý đều tổng kết như vậy."],
              [
                ["左边是交付记录，右边是质量指标和客户反馈。最大的变化是电机问题以后，退货率下降了四分之三。", "Left, delivery records; right, quality and customer feedback. The biggest change: since the motor problem, returns are down three-quarters.", "Bên trái là hồ sơ giao hàng, bên phải là chỉ số chất lượng và phản hồi khách hàng. Thay đổi lớn nhất là sau vấn đề động cơ, tỷ lệ trả hàng giảm ba phần tư."],
                ["这是一些数字，您看看。", "Some numbers, have a look.", "Đây là vài con số, anh xem."],
              ],
            ],
          ],
          [
            [
              ["根据这些数据，你们对我们有什么新的期望？", "Given this data, what do you now expect from us?", "Dựa vào số liệu này, các em có kỳ vọng mới gì với chúng tôi?"],
              ["目标很具体，我们可以做到。", "Concrete targets; we can hit them.", "Mục tiêu rất cụ thể, chúng tôi làm được."],
              [
                ["准时交付率提高到百分之九十八，不良率控制在百分之零点五以内。", "On-time delivery up to 98% and defects held under 0.5%.", "Tỷ lệ giao đúng hạn tăng lên chín mươi tám phần trăm, tỷ lệ lỗi kiểm soát dưới không phẩy năm phần trăm."],
                ["越来越好就行。", "Just keep improving.", "Ngày càng tốt là được."],
              ],
            ],
            [
              ["那两次延误，你们那边损失大吗？", "Those two delays: did they cost you much?", "Hai lần trễ đó, bên các em thiệt hại có lớn không?"],
              ["谢谢理解，我们会更早预警。", "Thanks for understanding; we'll warn earlier.", "Cảm ơn đã thông cảm, chúng tôi sẽ cảnh báo sớm hơn."],
              [
                ["有一次错过了促销，但你们提前通知了，我们来得及调整，损失不大。", "One missed a promotion, but you warned us early and we adjusted in time, so not much.", "Có một lần lỡ đợt khuyến mãi, nhưng các anh báo trước, chúng tôi kịp điều chỉnh, thiệt hại không lớn."],
                ["很大，我们很不满意。", "Big; we were very unhappy.", "Rất lớn, chúng tôi rất không hài lòng."],
              ],
            ],
            [
              ["这个合作评估，你们会写进正式报告吗？", "Will this review go into a formal report?", "Đánh giá hợp tác này các em có ghi vào báo cáo chính thức không?"],
              ["好，双方都签字更有意义。", "Good, signed by both means more.", "Được, hai bên cùng ký thì có ý nghĩa hơn."],
              [
                ["会。我建议这份报告双方都确认，作为长期合作谈判的基础。", "Yes. I suggest both sides confirm it as the basis for the long-term talks.", "Có ạ. Em đề nghị báo cáo này hai bên cùng xác nhận, làm cơ sở cho đàm phán hợp tác dài hạn."],
                ["不用，我们自己看就行。", "No, it's just for us.", "Không cần, chúng tôi tự xem là được."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["协商年度采购预测与产能锁定", "Discussing annual purchasing volume", "Thương lượng dự báo mua năm và giữ công suất"],
        bg: "dongguan_assembly_workshop",
        npc: ZHANG,
        mood: "analytical",
        hot: ["kanban", "line", "machine"],
        vocab: ["年度采购量", "需求预测", "产能规划", "订单承诺", "市场波动", "供货安排"],
        note: ["Separating a firm commitment from a forecast protects both the factory's planning and your flexibility.", "Tách cam kết chắc chắn khỏi dự báo giúp bảo vệ kế hoạch của nhà máy và sự linh hoạt của bạn."],
        t: [
          [
            [
              ["王总让我做明年的产能规划。你们的年度采购量能给个数吗？", "Mr Wang wants next year's capacity plan from me. Can you give an annual volume?", "Vương tổng bảo tôi làm quy hoạch công suất năm sau. Các anh/chị cho được con số mua năm không?"],
              ["这样我们好排，你们也有弹性。", "That's plannable for us and flexible for you.", "Như vậy chúng tôi dễ xếp, các anh/chị cũng linh hoạt."],
              [
                ["需求预测是三万台。其中两万台是订单承诺，另外一万台根据市场波动每季度确认。", "The forecast is thirty thousand: twenty thousand committed, the other ten confirmed quarterly with the market.", "Dự báo nhu cầu là ba mươi nghìn cái. Trong đó hai mươi nghìn là cam kết đặt hàng, mười nghìn còn lại xác nhận hằng quý theo biến động thị trường."],
                ["三万台，你们准备好就行。", "Thirty thousand; just be ready.", "Ba mươi nghìn, các chị chuẩn bị là được."],
              ],
            ],
            [
              ["三万台的话，我们要给你们锁定一条线。可是如果你们不订，这条线就空着。", "At thirty thousand we'd lock a line for you. But if you don't order, it sits idle.", "Ba mươi nghìn thì chúng tôi phải giữ riêng một dây chuyền. Nhưng nếu các anh/chị không đặt, dây chuyền đó để trống."],
              ["公平，这样风险两边分担。", "Fair: the risk is shared.", "Công bằng, như vậy rủi ro hai bên cùng chịu."],
              [
                ["我理解。所以我们承诺两万台不变，剩下的一万台提前六十天确认，不会让线空着。", "I understand, so twenty thousand is firm and the rest confirmed sixty days ahead; the line won't sit idle.", "Tôi hiểu. Nên chúng tôi cam kết hai mươi nghìn không đổi, mười nghìn còn lại xác nhận trước sáu mươi ngày, không để dây chuyền trống."],
                ["那就不锁了吧。", "Then don't lock it.", "Vậy thì không giữ nữa."],
              ],
            ],
            [
              ["您看看这个排产表。旺季的三个月最紧，供货安排您有什么想法？", "Look at this schedule. The three peak months are tightest. Thoughts on supply arrangements?", "Anh/chị xem lịch sản xuất này. Ba tháng cao điểm căng nhất, về sắp xếp cung ứng anh/chị có ý gì?"],
              ["好主意，淡季的产能正好能用上。", "Good idea; it uses the off-peak capacity.", "Ý hay, công suất mùa thấp điểm vừa dùng được."],
              [
                ["我们可以在淡季提前生产一部分，放在你们仓库，旺季前分批发，这样不跟别的客户抢产能。", "We can build some off-peak, store it in your warehouse and ship in batches before the peak, so we don't fight other customers for capacity.", "Chúng tôi có thể sản xuất trước một phần vào mùa thấp điểm, để ở kho các chị, trước cao điểm gửi theo đợt, như vậy không tranh công suất với khách khác."],
                ["旺季多加班吧。", "Overtime in the peak.", "Mùa cao điểm tăng ca nhiều vào."],
              ],
            ],
          ],
          [
            [
              ["如果市场突然变好，你们要多一万台，我们能不能做出来，要看提前多久说。", "If the market suddenly booms and you want ten thousand more, whether we can make it depends how early you tell us.", "Nếu thị trường đột nhiên tốt lên, các anh/chị muốn thêm mười nghìn cái, chúng tôi làm kịp hay không phụ thuộc báo trước bao lâu."],
              ["每月一次，可以。", "Monthly works.", "Mỗi tháng một lần, được."],
              [
                ["我们每个月更新一次需求预测，有变化至少提前四十五天通知。", "We'll update the forecast monthly and give at least forty-five days' notice of changes.", "Chúng tôi cập nhật dự báo nhu cầu mỗi tháng một lần, có thay đổi báo trước ít nhất bốn mươi lăm ngày."],
                ["到时候再说。", "We'll see when it happens.", "Tới lúc đó rồi tính."],
              ],
            ],
            [
              ["提前生产放在我们仓库，仓储费怎么算？", "If we build early and store it here, who pays storage?", "Sản xuất trước để ở kho chúng tôi, phí lưu kho tính thế nào?"],
              ["一个月免费，合理。", "One month free: reasonable.", "Một tháng miễn phí, hợp lý."],
              [
                ["第一个月免费，超过一个月按托盘算，写进供货安排里。", "First month free, then per pallet, written into the supply arrangement.", "Tháng đầu miễn phí, quá một tháng tính theo pallet, ghi vào sắp xếp cung ứng."],
                ["你们承担吧。", "You cover it.", "Các chị chịu đi."],
              ],
            ],
            [
              ["您比去年更懂我们车间的难处了。", "You understand our workshop's constraints better than last year.", "Anh/chị hiểu khó khăn của xưởng chúng tôi hơn năm ngoái rồi."],
              ["哈哈，这才是长期合作。", "Ha, that's long-term partnership.", "Haha, đó mới là hợp tác lâu dài."],
              [
                ["您的产能规划做得好，我们的供货才稳定。所以我们也要给您准确的预测。", "Your capacity planning keeps our supply stable, so we owe you accurate forecasts.", "Quy hoạch công suất của chị tốt thì cung ứng của chúng tôi mới ổn định. Nên chúng tôi cũng phải cho chị dự báo chính xác."],
                ["是啊，我来了很多次了。", "Yes, I've been here many times.", "Đúng vậy, tôi tới nhiều lần rồi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["谈判阶梯价格与质保责任", "Negotiating commercial terms", "Đàm phán giá bậc thang và trách nhiệm bảo hành"],
        bg: "dongguan_conference_room",
        npc: LIU,
        mood: "negotiating",
        hot: ["quote", "contract", "laptop"],
        vocab: ["商务谈判", "付款条件", "价格机制", "质保责任", "履约义务", "灵活性"],
        note: ["Linking price to something measurable (volume, raw-material index) avoids a fight every year.", "Gắn giá với thứ đo được (số lượng, chỉ số nguyên liệu) giúp tránh tranh cãi mỗi năm."],
        t: [
          [
            [
              ["王总说，商务谈判这部分由我跟您谈。价格机制您有什么建议？", "Mr Wang says I'll handle the commercial side with you. Any proposal on the pricing mechanism?", "Vương tổng nói phần đàm phán thương mại do tôi bàn với anh/chị. Về cơ chế giá anh/chị có đề xuất gì?"],
              ["这个机制有灵活性，我们可以接受。", "That mechanism is flexible; we can accept it.", "Cơ chế này có tính linh hoạt, chúng tôi chấp nhận được."],
              [
                ["我建议阶梯价格：两万台以内一个价，超过两万台降百分之三；铜价波动超过百分之十，双方再调整。", "Tiered pricing: one price up to twenty thousand, three percent off beyond; if copper moves more than ten percent, we both readjust.", "Tôi đề xuất giá bậc thang: dưới hai mươi nghìn cái một giá, trên hai mươi nghìn giảm ba phần trăm; giá đồng biến động quá mười phần trăm thì hai bên điều chỉnh lại."],
                ["价格固定不变吧。", "Fix the price permanently.", "Giá cố định không đổi đi."],
              ],
            ],
            [
              ["付款条件方面，我们希望定金还是百分之三十。", "On payment, we'd like the deposit to stay at thirty percent.", "Về điều kiện thanh toán, chúng tôi muốn cọc vẫn là ba mươi phần trăm."],
              ["好，长期客户可以这样。", "Fine, for a long-term customer.", "Được, khách hàng lâu dài có thể như vậy."],
              [
                ["合作这么久了，我们建议定金降到百分之二十，尾款在到港后三十天内付清。", "After this long, we propose a twenty percent deposit, with the balance within thirty days of arrival.", "Hợp tác lâu như vậy rồi, chúng tôi đề nghị cọc giảm xuống hai mươi phần trăm, phần còn lại trả hết trong ba mươi ngày sau khi hàng tới cảng."],
                ["我们不想付定金了。", "We'd rather pay no deposit.", "Chúng tôi không muốn trả cọc nữa."],
              ],
            ],
            [
              ["质保责任这一条，您想怎么写？", "How do you want the warranty clause written?", "Điều khoản trách nhiệm bảo hành anh/chị muốn ghi thế nào?"],
              ["很清楚，我们的履约义务也明确了。", "Very clear; our obligations are defined too.", "Rất rõ, nghĩa vụ thực hiện của chúng tôi cũng rõ ràng."],
              [
                ["整机质保两年。因为质量问题退回的，工厂承担更换和运费；人为损坏的不在质保范围内。", "Two-year warranty on the whole unit. Quality returns: the factory covers replacement and freight; user damage is excluded.", "Bảo hành toàn máy hai năm. Hàng trả về do lỗi chất lượng, nhà máy chịu đổi mới và phí vận chuyển; hư hỏng do người dùng không thuộc phạm vi bảo hành."],
                ["坏了就换。", "Broken means replaced.", "Hỏng thì đổi."],
              ],
            ],
          ],
          [
            [
              ["如果我们交货晚了，您希望怎么处理？", "If we deliver late, how should it be handled?", "Nếu chúng tôi giao trễ, anh/chị muốn xử lý thế nào?"],
              ["合理，有上限我们也放心。", "Reasonable; a cap reassures us.", "Hợp lý, có giới hạn chúng tôi cũng yên tâm."],
              [
                ["每晚一周扣货款的百分之一，最多百分之五。如果是我们的原因，就不扣。", "One percent per week late, capped at five; none if the cause is ours.", "Mỗi tuần trễ trừ một phần trăm tiền hàng, tối đa năm phần trăm. Nếu do phía chúng tôi thì không trừ."],
                ["晚了就取消订单。", "Late means cancelled.", "Trễ thì hủy đơn."],
              ],
            ],
            [
              ["这些条款对我们来说有点严。", "These terms are a bit strict for us.", "Những điều khoản này với chúng tôi hơi khắt khe."],
              ["这样就公平了。", "That's fair then.", "Như vậy thì công bằng."],
              [
                ["我理解。所以我们也加一条：如果我们改需求造成损失，由我们承担，履约义务是双向的。", "I understand, so we add one: losses from our changed requirements are ours. Obligations run both ways.", "Tôi hiểu. Nên chúng tôi thêm một điều: nếu chúng tôi đổi nhu cầu gây thiệt hại thì chúng tôi chịu, nghĩa vụ thực hiện là hai chiều."],
                ["这是标准条款。", "They're standard terms.", "Đây là điều khoản tiêu chuẩn."],
              ],
            ],
            [
              ["价格机制、付款条件、质保都谈完了。您还要确认什么？", "Pricing, payment and warranty are done. Anything else to confirm?", "Cơ chế giá, điều kiện thanh toán, bảo hành đều bàn xong. Anh/chị còn muốn xác nhận gì?"],
              ["好，我整理成条款发给双方法务。", "Good, I'll draft clauses for both legal teams.", "Được, tôi soạn thành điều khoản gửi bộ phận pháp lý hai bên."],
              [
                ["汇率。我们建议用人民币结算，汇率风险双方各承担一半。", "Currency. We suggest settling in RMB, splitting the exchange-rate risk half and half.", "Tỷ giá. Chúng tôi đề nghị thanh toán bằng nhân dân tệ, rủi ro tỷ giá mỗi bên chịu một nửa."],
                ["没有了，签吧。", "Nothing, let's sign.", "Không còn, ký đi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["明确知识产权与定制设计归属", "Discussing intellectual property", "Làm rõ quyền sở hữu trí tuệ và thiết kế riêng"],
        bg: "dongguan_conference_room",
        npc: WANG,
        mood: "concerned",
        hot: ["contract", "sample", "screen"],
        vocab: ["知识产权", "设计版权", "品牌授权", "保密协议", "定制设计", "使用范围"],
        note: ["Separate what is jointly made from what each side brought in: that is how IP talks stay friendly.", "Tách cái cùng làm ra với cái mỗi bên tự mang vào: đó là cách giữ đàm phán sở hữu trí tuệ thân thiện."],
        t: [
          [
            [
              ["新加湿器的模具是我们开的，图纸是我们画的。设计版权应该归谁？", "We made the new humidifier's mould and drew the drawings. Who owns the design rights?", "Khuôn máy tạo ẩm mới do chúng tôi làm, bản vẽ do chúng tôi vẽ. Bản quyền thiết kế nên thuộc về ai?"],
              ["这样分很清楚，我们同意。", "A clear division; we agree.", "Chia như vậy rất rõ, chúng tôi đồng ý."],
              [
                ["定制设计是根据我们的调研和规格做的，外观和品牌归我们；你们原有的技术，知识产权还是你们的。", "The custom design came from our research and spec, so the look and brand are ours; your existing technology stays your IP.", "Thiết kế riêng làm theo khảo sát và đặc tả của chúng tôi, ngoại hình và thương hiệu thuộc chúng tôi; công nghệ vốn có của anh, quyền sở hữu trí tuệ vẫn là của anh."],
                ["当然是我们的。", "Ours, of course.", "Đương nhiên là của chúng tôi."],
              ],
            ],
            [
              ["如果别的客户也想买这款加湿器，我们能卖吗？", "If another customer wants this humidifier, can we sell it?", "Nếu khách khác cũng muốn mua mẫu máy tạo ẩm này, chúng tôi bán được không?"],
              ["可以理解，越南以外的市场我们再谈。", "Understood; we'll discuss markets outside Vietnam.", "Hiểu được, thị trường ngoài Việt Nam chúng ta bàn sau."],
              [
                ["这款的外观和品牌是我们的定制设计，不能卖给别人。用你们原有结构做的其他型号，没问题。", "This model's look and brand are our custom design, so no. Other models on your existing structure are fine.", "Ngoại hình và thương hiệu mẫu này là thiết kế riêng của chúng tôi, không được bán cho người khác. Các mẫu khác dùng kết cấu vốn có của anh thì không vấn đề."],
                ["可以，你们随便卖。", "Sure, sell freely.", "Được, các anh cứ bán thoải mái."],
              ],
            ],
            [
              ["你们的品牌印在我们的产品上，品牌授权怎么写？", "With your brand on our product, how do we write the brand licence?", "Thương hiệu của các em in trên sản phẩm của chúng tôi, ủy quyền thương hiệu ghi thế nào?"],
              ["明白，使用范围写清楚就好。", "Understood; just define the scope.", "Hiểu rồi, ghi rõ phạm vi sử dụng là được."],
              [
                ["品牌授权只限于为我们生产这个系列，使用范围不包括别的客户，合作结束后自动终止。", "The licence covers only producing this range for us, excludes other customers, and ends with the partnership.", "Ủy quyền thương hiệu chỉ giới hạn trong việc sản xuất dòng này cho chúng tôi, phạm vi sử dụng không bao gồm khách khác, hợp tác kết thúc thì tự động chấm dứt."],
                ["随便用。", "Use it as you like.", "Dùng tùy ý."],
              ],
            ],
          ],
          [
            [
              ["保密协议我们签过一份了，还要再签吗？", "We signed an NDA before. Need another?", "Thỏa thuận bảo mật chúng ta ký một bản rồi, còn phải ký nữa à?"],
              ["好，新项目新协议。", "Fine: new project, new agreement.", "Được, dự án mới thỏa thuận mới."],
              [
                ["要更新。上次的只包括报价，这次要加上图纸、调研数据和新品上市时间。", "It needs updating. The old one only covered prices; now drawings, research data and launch dates must be in.", "Phải cập nhật. Bản trước chỉ bao gồm báo giá, lần này phải thêm bản vẽ, số liệu khảo sát và thời gian ra mắt sản phẩm mới."],
                ["不用了，大家都信任。", "No need, we trust each other.", "Không cần, mọi người đều tin nhau."],
              ],
            ],
            [
              ["模具的费用是我们出了一半，模具归谁？", "We paid half the mould. Who owns it?", "Phí khuôn chúng tôi trả một nửa, khuôn thuộc về ai?"],
              ["这个方案公平。", "That's a fair solution.", "Phương án này công bằng."],
              [
                ["模具放在你们工厂，所有权双方共有，只能用来生产我们的产品。", "It stays in your factory, jointly owned, used only for our products.", "Khuôn để ở nhà máy anh, quyền sở hữu hai bên cùng có, chỉ được dùng để sản xuất sản phẩm của chúng tôi."],
                ["我们带回越南。", "We'll take it to Vietnam.", "Chúng tôi mang về Việt Nam."],
              ],
            ],
            [
              ["知识产权这么复杂，你在哪儿学的？", "IP is so complex; where did you learn it?", "Sở hữu trí tuệ phức tạp vậy, em học ở đâu?"],
              ["学得快，又肯问，难得。", "Quick to learn and willing to ask: rare.", "Học nhanh lại chịu hỏi, hiếm có."],
              [
                ["我请教了公司的法务，也看了很多合作案例。最重要的是事先说清楚，以后就不会有争议。", "I asked our legal team and read many cases. The key is to be clear up front so nothing is disputed later.", "Em hỏi bộ phận pháp lý công ty, cũng xem nhiều trường hợp hợp tác. Quan trọng nhất là nói rõ trước, sau này sẽ không tranh chấp."],
                ["我也不太懂，随便说的。", "I don't really know; I was guessing.", "Em cũng không hiểu lắm, nói bừa thôi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["签订正式质量保证协议", "Establishing a quality agreement", "Ký thỏa thuận đảm bảo chất lượng chính thức"],
        bg: "dongguan_qc_testing_lab",
        npc: ZHAO,
        mood: "analytical",
        hot: ["chart", "report", "rack"],
        vocab: ["质量协议", "缺陷分类", "产品追溯", "验收标准", "纠正措施", "质量责任"],
        note: ["Different defect classes need different limits: one number for everything is either too strict or too loose.", "Mỗi loại lỗi cần giới hạn khác nhau: một con số cho tất cả hoặc quá chặt hoặc quá lỏng."],
        t: [
          [
            [
              ["质量协议的草稿我写好了。缺陷分类这部分，您看怎么定？", "I've drafted the quality agreement. How should we define defect classes?", "Bản nháp thỏa thuận chất lượng tôi viết xong rồi. Phần phân loại lỗi, anh/chị thấy định thế nào?"],
              ["专业。我们按这个写进验收标准。", "Professional. We'll put that in the acceptance criteria.", "Chuyên nghiệp. Chúng tôi ghi như vậy vào tiêu chí nghiệm thu."],
              [
                ["分三类：致命缺陷，比如漏电，零容忍；严重缺陷，比如噪音超标，按百分之零点六五；轻微缺陷，比如划痕，按百分之二点五。", "Three classes: critical, like leakage, zero tolerance; major, like excess noise, AQL 0.65; minor, like scratches, AQL 2.5.", "Chia ba loại: lỗi nghiêm trọng chết người, như rò điện, không chấp nhận; lỗi nặng, như độ ồn vượt chuẩn, theo không phẩy sáu lăm phần trăm; lỗi nhẹ, như trầy xước, theo hai phẩy năm phần trăm."],
                ["有缺陷就不合格。", "Any defect fails.", "Có lỗi là không đạt."],
              ],
            ],
            [
              ["上次电机的事以后，产品追溯我们做得更细了。您还希望加什么？", "Since the motor issue, our traceability is finer. What else would you add?", "Sau chuyện động cơ lần trước, truy xuất sản phẩm chúng tôi làm kỹ hơn rồi. Anh/chị còn muốn thêm gì?"],
              ["可以，扫码就能查到。", "Sure, a scan will show it.", "Được, quét mã là tra được."],
              [
                ["每台产品要能追溯到电机批次、生产日期和检验员，客户投诉时，二十四小时内查到来源。", "Every unit traceable to motor lot, build date and inspector, so a complaint's source is found within 24 hours.", "Mỗi sản phẩm phải truy xuất được tới lô động cơ, ngày sản xuất và người kiểm tra, khi khách khiếu nại thì trong hai mươi bốn giờ tìm ra nguồn gốc."],
                ["现在这样就够了。", "It's enough as is.", "Hiện tại vậy là đủ."],
              ],
            ],
            [
              ["质量责任这一章，最难写的是什么？", "What's hardest to write in the quality-responsibility chapter?", "Chương trách nhiệm chất lượng, khó viết nhất là gì?"],
              ["对，分清楚了，以后就不会推来推去。", "Right; once it's divided, nobody passes the buck.", "Đúng, phân rõ rồi thì sau này không đùn đẩy."],
              [
                ["是上游供应商的问题算谁的。我建议：工厂对整机负责，再向零部件供应商追责。", "Whose fault upstream problems are. I suggest the factory answers for the whole unit and then claims against its parts suppliers.", "Là lỗi của nhà cung cấp đầu nguồn tính cho ai. Tôi đề xuất: nhà máy chịu trách nhiệm toàn máy, rồi truy trách nhiệm nhà cung cấp linh kiện."],
                ["都不难。", "None of it's hard.", "Đều không khó."],
              ],
            ],
          ],
          [
            [
              ["如果抽检不合格，纠正措施的时限定多久？", "If a sampling inspection fails, what deadline for corrective action?", "Nếu kiểm mẫu không đạt, thời hạn biện pháp khắc phục định bao lâu?"],
              ["四十八小时，我们做得到。", "Forty-eight hours, we can manage.", "Bốn mươi tám giờ, chúng tôi làm được."],
              [
                ["四十八小时内给出初步原因，七天内提交书面纠正措施和预防措施。", "A preliminary cause within 48 hours, written corrective and preventive actions within seven days.", "Trong bốn mươi tám giờ đưa ra nguyên nhân sơ bộ, trong bảy ngày nộp biện pháp khắc phục và phòng ngừa bằng văn bản."],
                ["越快越好。", "As fast as possible.", "Càng nhanh càng tốt."],
              ],
            ],
            [
              ["您希望多久做一次质量回顾？", "How often do you want a quality review?", "Anh/chị muốn bao lâu tổng kết chất lượng một lần?"],
              ["好，季度回顾写进协议。", "Good, quarterly reviews go into the agreement.", "Được, tổng kết hằng quý ghi vào thỏa thuận."],
              [
                ["每季度一次，看不良率、客户投诉和纠正措施的完成情况。", "Quarterly: defect rate, complaints and completion of corrective actions.", "Mỗi quý một lần, xem tỷ lệ lỗi, khiếu nại của khách và tình hình hoàn thành biện pháp khắc phục."],
                ["有问题再说。", "Only when there's a problem.", "Có vấn đề rồi tính."],
              ],
            ],
            [
              ["从按钮松动到电机噪音，再到今天的质量协议，您觉得变化大吗？", "From loose buttons to motor noise to today's quality agreement: big change, do you think?", "Từ nút bấm lỏng tới động cơ kêu, rồi tới thỏa thuận chất lượng hôm nay, anh/chị thấy thay đổi có lớn không?"],
              ["是啊，我们都在进步。", "Yes, we've both grown.", "Đúng vậy, chúng ta đều tiến bộ."],
              [
                ["很大。以前是出了问题再处理，现在是用协议提前预防，双方的质量责任都很清楚。", "Huge. We used to react to problems; now the agreement prevents them, and both sides' responsibilities are clear.", "Rất lớn. Trước đây có vấn đề mới xử lý, giờ dùng thỏa thuận để phòng ngừa trước, trách nhiệm chất lượng hai bên đều rất rõ."],
                ["还好，差不多。", "Not really, about the same.", "Cũng bình thường, gần như nhau."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e6",
        title: ["正式确立战略供应商伙伴关系", "Reaching a long-term agreement", "Chính thức xác lập quan hệ nhà cung cấp chiến lược"],
        bg: "dongguan_conference_room",
        npc: WANG,
        mood: "happy_delighted",
        hot: ["contract", "tea", "window"],
        vocab: ["长期合作", "战略供应商", "达成共识", "正式协议", "执行计划", "合作框架"],
        note: ["Closing with an execution plan and minutes turns a handshake into commitments.", "Kết thúc bằng kế hoạch thực hiện và biên bản biến cái bắt tay thành cam kết."],
        t: [
          [
            [
              ["所有条款都达成共识了。今天签了正式协议，你们就是我们的战略客户，我们也是你们的战略供应商。", "Every clause is agreed. Once we sign today, you're our strategic customer and we're your strategic supplier.", "Mọi điều khoản đều đã thống nhất. Hôm nay ký thỏa thuận chính thức, các em là khách hàng chiến lược của chúng tôi, chúng tôi cũng là nhà cung cấp chiến lược của các em."],
              ["好，一份纪要，一个计划，这才算真正开始。", "Good: minutes and a plan; that's the real start.", "Tốt, một biên bản, một kế hoạch, như vậy mới thật sự bắt đầu."],
              [
                ["谢谢王总。签完以后，我会发会议纪要，再附上第一季度的执行计划，每项都有负责人。", "Thank you, Mr Wang. After signing I'll send the minutes with a first-quarter execution plan, every item with an owner.", "Cảm ơn Vương tổng. Ký xong em sẽ gửi biên bản cuộc họp, kèm kế hoạch thực hiện quý một, mỗi mục đều có người phụ trách."],
                ["太好了，我们去吃饭吧。", "Great, let's go eat.", "Tuyệt quá, chúng ta đi ăn thôi."],
              ],
            ],
            [
              ["陈经理说这次的合作框架主要是你谈下来的。你有什么想说的？", "Mr Chen says you negotiated most of this framework. Anything to say?", "Anh Trần nói khung hợp tác lần này chủ yếu do em đàm phán. Em có gì muốn nói không?"],
              ["说得好，这就是战略合作。", "Well said; that's what strategic partnership is.", "Nói hay, đó chính là hợp tác chiến lược."],
              [
                ["这个合作框架是双方一起做出来的。我们的目标一样：给越南客户好产品，让两家公司都长期发展。", "We built this framework together, with one goal: good products for Vietnamese customers and long-term growth for both companies.", "Khung hợp tác này do hai bên cùng làm ra. Mục tiêu của chúng ta giống nhau: đem sản phẩm tốt cho khách Việt Nam, để hai công ty cùng phát triển lâu dài."],
                ["是陈经理教得好。", "Mr Chen taught me well.", "Là anh Trần dạy giỏi."],
              ],
            ],
            [
              ["战略供应商这几个字，对你们来说意味着什么？", "What does 'strategic supplier' mean to you?", "Mấy chữ nhà cung cấp chiến lược, với các em có ý nghĩa gì?"],
              ["对，这是信任，也是责任。", "Yes: trust, and responsibility.", "Đúng, đó là tin tưởng, cũng là trách nhiệm."],
              [
                ["意味着新产品我们先找您开发，有问题一起解决，不只是买和卖的关系。", "That we come to you first for new products and solve problems together; it's more than buying and selling.", "Có nghĩa là sản phẩm mới chúng tôi tìm anh phát triển trước, có vấn đề cùng giải quyết, không chỉ là quan hệ mua bán."],
                ["意味着价格更便宜。", "Lower prices.", "Có nghĩa là giá rẻ hơn."],
              ],
            ],
          ],
          [
            [
              ["正式协议签完了。你接下来最担心什么？", "The formal agreement is signed. What worries you next?", "Thỏa thuận chính thức ký xong rồi. Tiếp theo em lo nhất điều gì?"],
              ["好，有备选方案，我们心里也踏实。", "Good, a contingency plan settles us too.", "Tốt, có phương án dự phòng, chúng tôi cũng yên tâm."],
              [
                ["量产前的零部件供应。芯片的市场最近不稳定，我想先准备好备选方案。", "Parts supply before mass production. The chip market's unstable lately; I want contingencies ready.", "Cung ứng linh kiện trước khi sản xuất hàng loạt. Thị trường chip gần đây không ổn định, em muốn chuẩn bị sẵn phương án dự phòng."],
                ["没什么担心的了。", "Nothing to worry about now.", "Không còn gì phải lo."],
              ],
            ],
            [
              ["会议纪要发出去以前，要给谁确认？", "Before the minutes go out, who confirms them?", "Trước khi gửi biên bản cuộc họp, phải để ai xác nhận?"],
              ["这样很稳妥。", "Very sound.", "Như vậy rất chắc chắn."],
              [
                ["先请您和陈经理确认，再发给双方所有负责人，四十八小时内没有意见就算生效。", "You and Mr Chen first, then all owners on both sides; no objection within 48 hours and it takes effect.", "Trước tiên nhờ anh và anh Trần xác nhận, rồi gửi tất cả người phụ trách hai bên, trong bốn mươi tám giờ không ý kiến thì có hiệu lực."],
                ["直接发就行。", "Just send it.", "Gửi luôn là được."],
              ],
            ],
            [
              ["来，喝杯茶。以后合作，有什么事直接找我。", "Here, have some tea. From now on, come straight to me with anything.", "Nào, uống chén trà. Sau này hợp tác có việc gì cứ tìm thẳng tôi."],
              ["好！合作愉快。", "Great! Here's to working together.", "Tốt! Hợp tác vui vẻ."],
              [
                ["谢谢王总。我会按执行计划一步一步来，有问题第一时间跟您沟通。", "Thank you, Mr Wang. I'll follow the plan step by step and raise any problem with you at once.", "Cảm ơn Vương tổng. Em sẽ làm từng bước theo kế hoạch thực hiện, có vấn đề sẽ trao đổi với anh ngay."],
                ["好的，谢谢。", "OK, thanks.", "Vâng, cảm ơn."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["处理跨境生产危机", "Managing a cross-border production crisis", "Xử lý khủng hoảng sản xuất xuyên biên giới"],
    summary: ["Weeks before launch a control chip runs short. 小林 assesses the impact, insists on lab validation of a substitute, runs a cross-border coordination meeting, splits production and shipments with 阿明, tells Vietnamese retailers the truth without overpromising, watches the recovery and ends back in the Dongguan workshop with 王总.", "Vài tuần trước khi ra mắt, chip điều khiển bị thiếu. 小林 đánh giá ảnh hưởng, đòi kiểm định linh kiện thay thế trong phòng thí nghiệm, chủ trì họp điều phối xuyên biên giới, chia đợt sản xuất và giao hàng cùng 阿明, nói thật với nhà bán lẻ Việt Nam mà không hứa quá, theo dõi việc phục hồi, và kết thúc ở xưởng Đông Quản cùng 王总."],
    events: [
      {
        id: "e1",
        title: ["量产前突发核心芯片短缺", "A sudden component shortage", "Đột ngột thiếu chip cốt lõi trước sản xuất hàng loạt"],
        bg: "hcmc_trading_office",
        npc: LIU,
        call: true,
        mood: "concerned",
        hot: ["board", "laptop", "sample"],
        vocab: ["供应短缺", "关键零部件", "交付风险", "影响评估", "替代方案", "紧急协调"],
        note: ["In a crisis, ask for scope and options before blame.", "Trong khủng hoảng, hỏi phạm vi và phương án trước khi tìm lỗi."],
        t: [
          [
            [
              ["小林，出事了。加湿器的控制芯片供应短缺，芯片厂说至少晚四周。", "Xiao Lin, bad news. The humidifier's control chip is short; the chip maker says at least four weeks late.", "Tiểu Lâm, có chuyện rồi. Chip điều khiển của máy tạo ẩm bị thiếu hàng, nhà máy chip nói trễ ít nhất bốn tuần."],
              ["好，我今天下午把影响评估发给你。", "OK, I'll send the impact assessment this afternoon.", "Được, chiều nay tôi gửi đánh giá ảnh hưởng cho anh/chị."],
              [
                ["先别急。请帮我做一个影响评估：现在有多少芯片、能做多少台，还有没有替代方案？", "Let's stay calm. Please do an impact assessment: how many chips are on hand, how many units they cover, and are there alternatives?", "Đừng vội. Nhờ chị làm giúp đánh giá ảnh hưởng: hiện có bao nhiêu chip, làm được bao nhiêu cái, còn phương án thay thế không?"],
                ["怎么又出问题了！", "Not another problem!", "Sao lại có vấn đề nữa!"],
              ],
            ],
            [
              ["李工刚确认，关键零部件里只有芯片有问题，别的都到齐了。", "Engineer Li just confirmed: of the key parts only the chip is a problem; everything else has arrived.", "Anh Lý vừa xác nhận, trong linh kiện then chốt chỉ có chip là có vấn đề, những cái khác đều về đủ."],
              ["有，两种。李工正在比较。", "Yes, two. Engineer Li is comparing them.", "Có, hai loại. Anh Lý đang so sánh."],
              [
                ["那交付风险主要在芯片。有没有别的芯片可以做替代方案？", "Then the delivery risk is all in the chip. Is there another chip we could substitute?", "Vậy rủi ro giao hàng chủ yếu ở chip. Có chip nào khác làm phương án thay thế không?"],
                ["那就等芯片吧。", "Then we wait for the chip.", "Vậy thì đợi chip."],
              ],
            ],
            [
              ["现有的芯片只够做百分之六十。您那边的上市时间会受影响吗？", "The chips on hand cover only sixty percent. Will your launch be affected?", "Chip hiện có chỉ đủ làm sáu mươi phần trăm. Thời gian ra mắt bên anh/chị có bị ảnh hưởng không?"],
              ["好，我马上通知大家。", "OK, I'll notify everyone now.", "Được, tôi báo mọi người ngay."],
              [
                ["会有交付风险。我们今天下午开一个紧急协调会，李工、张主管、赵经理和阿明都要参加。", "There's a delivery risk. Let's hold an urgent coordination meeting this afternoon with Engineer Li, Supervisor Zhang, Manager Zhao and A Ming.", "Sẽ có rủi ro giao hàng. Chiều nay chúng ta họp điều phối khẩn, anh Lý, chị Trương, anh Triệu và A Minh đều phải tham gia."],
                ["应该没关系。", "It should be fine.", "Chắc không sao."],
              ],
            ],
          ],
          [
            [
              ["王总问，要不要先告诉越南的客户？", "Mr Wang asks: should we tell the Vietnamese customers now?", "Vương tổng hỏi có nên báo khách Việt Nam trước không?"],
              ["明白，有方案再说，更负责。", "Understood: tell them with a plan; more responsible.", "Hiểu rồi, có phương án rồi nói, có trách nhiệm hơn."],
              [
                ["先做完影响评估，四十八小时内定方案，再带着方案跟客户沟通。", "Finish the assessment, settle a plan within 48 hours, then talk to customers with that plan.", "Làm xong đánh giá ảnh hưởng trước, trong bốn mươi tám giờ chốt phương án, rồi mang phương án đi trao đổi với khách."],
                ["不要告诉他们。", "Don't tell them.", "Đừng nói với họ."],
              ],
            ],
            [
              ["芯片厂说如果加价百分之二十，可以早两周。", "The chip maker says twenty percent more gets it two weeks sooner.", "Nhà máy chip nói nếu tăng giá hai mươi phần trăm, có thể sớm hai tuần."],
              ["好，我先问清楚条件。", "OK, I'll clarify the terms first.", "Được, tôi hỏi rõ điều kiện trước."],
              [
                ["可以作为备选，但要先确认他们能书面保证交期，再跟替代方案比较成本。", "Keep it as an option, but they must guarantee the date in writing, and then we compare cost with the substitute.", "Có thể làm phương án dự phòng, nhưng phải xác nhận họ bảo đảm thời hạn bằng văn bản, rồi so chi phí với phương án thay thế."],
                ["加价就加吧，快就行。", "Pay it; speed's what matters.", "Tăng giá thì tăng, nhanh là được."],
              ],
            ],
            [
              ["您听起来很冷静。我们这边都慌了。", "You sound very calm. We're all panicking here.", "Anh/chị nghe rất bình tĩnh. Bên chúng tôi đều cuống cả lên."],
              ["好，有你协调，我们放心多了。", "Good, with you coordinating we feel much better.", "Được, có anh/chị điều phối chúng tôi yên tâm hơn nhiều."],
              [
                ["慌也没有用。我们以前解决过电机的问题，这次按同样的方法：先评估，再定方案。", "Panic won't help. We solved the motor problem before; same method now: assess, then decide.", "Cuống cũng vô ích. Trước đây chúng ta đã giải quyết vấn đề động cơ, lần này làm cùng cách: đánh giá trước, rồi định phương án."],
                ["我也很紧张。", "I'm nervous too.", "Tôi cũng rất căng thẳng."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["严格验证替代元器件兼容性", "Evaluating alternative components", "Kiểm định nghiêm ngặt linh kiện thay thế"],
        bg: "shenzhen_rd_electronics_hub",
        npc: LI,
        mood: "technical",
        hot: ["parts", "pcb", "microscope"],
        vocab: ["替代方案", "兼容性", "性能差异", "供应来源", "技术验证", "批准流程"],
        note: ["A substitute is only approved after validation, however urgent the schedule.", "Linh kiện thay thế chỉ được duyệt sau kiểm định, dù lịch có gấp đến đâu."],
        prop: { type: "production_gantt_tracker", prompt: ["Choose a substitute chip for the tracker: one is in stock but unvalidated, one needs a 5-day lab test.", "Chọn chip thay thế trên bảng tiến độ: một loại có sẵn nhưng chưa kiểm định, một loại cần 5 ngày thử nghiệm."], goal: { mode: "substitute" } },
        t: [
          [
            [
              ["两种替代芯片都在这儿。A款马上有货，B款要做五天验证。您选哪个？", "Both substitute chips are here. A is in stock now; B needs five days of validation. Which?", "Hai loại chip thay thế đều ở đây. Loại A có hàng ngay, loại B phải kiểm định năm ngày. Anh/chị chọn loại nào?"],
              ["对，五天验证换来的是放心。", "Right; five days buys peace of mind.", "Đúng, năm ngày kiểm định đổi lấy sự yên tâm."],
              [
                ["我们选{dish}。", "We'll go with {dish}.", "Chúng tôi chọn {dish}."],
                ["A款吧，马上有货。", "A, it's in stock.", "Loại A đi, có hàng ngay."],
              ],
            ],
            [
              ["A款便宜，B款贵一点，但兼容性更好。时间这么紧，您怎么定？", "A's cheaper, B costs a bit more but is more compatible. With time this tight, what's your call?", "Loại A rẻ, loại B đắt hơn chút nhưng tương thích tốt hơn. Thời gian gấp vậy, anh/chị quyết thế nào?"],
              ["稳妥，我马上开始做实验。", "Sound. I'll start the lab work now.", "Chắc chắn, tôi bắt đầu thí nghiệm ngay."],
              [
                ["选B款芯片，先做五天实验室验证，通过了再批准量产。", "Chip B, after five days of lab validation; we approve production only once it passes.", "Chọn chip loại B, làm kiểm định phòng thí nghiệm năm ngày trước, đạt rồi mới duyệt sản xuất."],
                ["哪个快就用哪个。", "Whichever's faster.", "Cái nào nhanh dùng cái đó."],
              ],
            ],
            [
              ["您看这两款的参数，性能差异不大。直接用A款可以省五天。", "Look at the specs: little performance difference. Using A directly saves five days.", "Anh/chị xem thông số hai loại, khác biệt hiệu năng không lớn. Dùng thẳng loại A tiết kiệm năm ngày."],
              ["您说得对，不能拿量产冒险。", "You're right; we can't gamble production.", "Anh/chị nói đúng, không thể đem sản xuất hàng loạt ra mạo hiểm."],
              [
                ["参数接近不等于没问题。A款没有验证过，我还是选B款，五天验证不能省。", "Close specs don't mean no problems. A was never validated, so B it is; the five days can't be skipped.", "Thông số gần nhau không có nghĩa là không vấn đề. Loại A chưa kiểm định, tôi vẫn chọn loại B, năm ngày kiểm định không bỏ được."],
                ["好，那就用A款。", "OK, use A.", "Được, vậy dùng loại A."],
              ],
            ],
          ],
          [
            [
              ["验证的时候，您最想看哪几个数据？", "What data do you most want from the validation?", "Khi kiểm định, anh/chị muốn xem nhất những số liệu nào?"],
              ["这些我都会测，报告每天更新。", "I'll test all of them and update the report daily.", "Những cái này tôi đều đo, báo cáo cập nhật mỗi ngày."],
              [
                ["噪音、湿度控制的准确度，还有连续工作七十二小时的稳定性。", "Noise, humidity-control accuracy and stability over seventy-two hours' continuous running.", "Độ ồn, độ chính xác điều khiển độ ẩm, và độ ổn định khi chạy liên tục bảy mươi hai giờ."],
                ["能开机就行。", "As long as it turns on.", "Bật lên được là được."],
              ],
            ],
            [
              ["B款的供应来源在马来西亚，会不会又有风险？", "B is sourced from Malaysia. Another risk?", "Nguồn cung loại B ở Malaysia, có lại rủi ro không?"],
              ["对，两个来源就不怕了。", "Right; two sources and we're covered.", "Đúng, có hai nguồn thì không sợ."],
              [
                ["有可能。所以原来的芯片恢复以后，我们两个来源都保留，做双供应。", "Possibly. So once the original chip is back, we keep both sources: dual supply.", "Có thể. Nên khi chip cũ có hàng lại, chúng ta giữ cả hai nguồn, làm cung ứng kép."],
                ["应该没问题。", "Should be fine.", "Chắc không vấn đề."],
              ],
            ],
            [
              ["王总有点急，问能不能边验证边生产。", "Mr Wang's impatient; he asks if we can produce while validating.", "Vương tổng hơi sốt ruột, hỏi có thể vừa kiểm định vừa sản xuất không."],
              ["明白，按批准流程走。", "Understood; we follow the approval process.", "Hiểu rồi, đi theo quy trình phê duyệt."],
              [
                ["可以先做不用芯片的部分，比如外壳和水箱，但芯片要等技术验证通过、批准流程走完再装。", "We can build the chip-free parts, like housings and tanks, but the chip waits until validation passes and approval is done.", "Có thể làm trước phần không dùng chip, như vỏ và bình nước, nhưng chip phải đợi kiểm định kỹ thuật đạt và hoàn tất quy trình phê duyệt rồi mới lắp."],
                ["可以，一起做吧。", "Yes, do both together.", "Được, làm cùng lúc đi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["主持中越跨部门紧急协调会", "Coordinating a cross-functional meeting", "Chủ trì họp điều phối khẩn liên phòng ban Trung–Việt"],
        bg: "dongguan_conference_room",
        npc: ZHANG,
        mood: "concerned",
        hot: ["screen", "clock", "laptop"],
        vocab: ["跨部门协调", "会议纪要", "责任分工", "优先级", "进度安排", "决策机制"],
        note: ["A chair sets priorities and decision rules first; the details follow.", "Người chủ trì đặt thứ tự ưu tiên và cách ra quyết định trước; chi tiết theo sau."],
        t: [
          [
            [
              ["人都到齐了，越南那边阿明和陈经理也在视频上。小林，你来主持吧。", "Everyone's here; A Ming and Mr Chen are on video from Vietnam. Xiao Lin, you chair.", "Mọi người đến đủ rồi, bên Việt Nam A Minh và anh Trần cũng đang trên video. Tiểu Lâm, anh/chị chủ trì đi."],
              ["好，优先级清楚，大家就知道先做什么。", "Good: clear priorities and everyone knows what's first.", "Được, thứ tự ưu tiên rõ thì mọi người biết làm gì trước."],
              [
                ["谢谢大家。今天定三件事的优先级：第一，芯片验证；第二，调整进度安排；第三，客户沟通。", "Thanks, all. Today we set three priorities: first, chip validation; second, the schedule; third, customer communication.", "Cảm ơn mọi người. Hôm nay định thứ tự ưu tiên ba việc: một, kiểm định chip; hai, điều chỉnh tiến độ; ba, trao đổi với khách hàng."],
                ["大家有什么想法？随便说。", "Any thoughts? Say anything.", "Mọi người có ý gì? Cứ nói thoải mái."],
              ],
            ],
            [
              ["跨部门协调最怕的就是开会开很久，最后没有结论。", "The worst thing in cross-department coordination is a long meeting with no conclusion.", "Điều sợ nhất khi điều phối liên phòng ban là họp rất lâu mà cuối cùng không có kết luận."],
              ["这个决策机制好，不会拖。", "Good decision rule; nothing will drag.", "Cơ chế ra quyết định này tốt, sẽ không dây dưa."],
              [
                ["所以先定决策机制：技术问题李工决定，质量问题赵经理决定，有冲突的我来最后决定，会议四十分钟。", "So the decision rule first: Engineer Li decides technical issues, Manager Zhao quality ones, I settle conflicts; forty minutes.", "Nên định cơ chế ra quyết định trước: vấn đề kỹ thuật anh Lý quyết, vấn đề chất lượng anh Triệu quyết, có xung đột thì tôi quyết cuối cùng, họp bốn mươi phút."],
                ["没关系，慢慢讨论。", "Never mind, let's discuss at leisure.", "Không sao, từ từ bàn."],
              ],
            ],
            [
              ["生产这边我需要知道：芯片什么时候能装？进度安排我好重新排。", "On the production side I need to know when the chips can go in, so I can redo the schedule.", "Bên sản xuất tôi cần biết khi nào lắp chip được, để xếp lại tiến độ."],
              ["明白了，我按这个重排。", "Got it, I'll reschedule on that basis.", "Hiểu rồi, tôi xếp lại theo đó."],
              [
                ["B款芯片五天验证，最早第六天装。前五天请先做外壳和水箱，责任分工我会写进会议纪要。", "Chip B validates in five days, so the earliest fitting is day six. Please build housings and tanks first; I'll put the assignments in the minutes.", "Chip loại B kiểm định năm ngày, sớm nhất ngày thứ sáu lắp. Năm ngày đầu xin làm vỏ và bình nước trước, phân công trách nhiệm tôi sẽ ghi vào biên bản cuộc họp."],
                ["还不知道，等等看。", "Not sure yet; let's wait.", "Chưa biết, đợi xem."],
              ],
            ],
          ],
          [
            [
              ["阿明在视频里问：如果一部分货晚了，海运怎么安排？", "A Ming asks on video: if part of the goods is late, how do we arrange the sea freight?", "A Minh hỏi trên video: nếu một phần hàng trễ, vận chuyển đường biển sắp xếp thế nào?"],
              ["好，物流那部分交给阿明。", "Fine, freight goes to A Ming.", "Được, phần vận chuyển giao cho A Minh."],
              [
                ["这是会后的重点：请阿明比较一次发和分批发的成本，明天中午前给我。", "That's the follow-up: A Ming, compare one shipment versus split shipments and send me the costs by noon tomorrow.", "Đó là trọng tâm sau họp: nhờ A Minh so sánh chi phí giao một lần và giao theo đợt, trước trưa mai gửi tôi."],
                ["到时候再说吧。", "Let's see when we get there.", "Tới lúc đó rồi tính."],
              ],
            ],
            [
              ["会议纪要谁来写？", "Who writes the minutes?", "Biên bản cuộc họp ai viết?"],
              ["好，中越两种语言，大家都看得懂。", "Good: in both Chinese and Vietnamese so everyone can read it.", "Được, hai thứ tiếng Trung Việt, mọi người đều đọc hiểu."],
              [
                ["我来写，中越双语，今天下班前发出，每项写清负责人和截止时间。", "I'll write it in Chinese and Vietnamese and send it before close today, with an owner and deadline on each item.", "Tôi viết, song ngữ Trung Việt, trước giờ tan ca hôm nay gửi đi, mỗi mục ghi rõ người phụ trách và hạn chót."],
                ["谁有空谁写。", "Whoever's free.", "Ai rảnh thì viết."],
              ],
            ],
            [
              ["四十分钟到了。还有别的事吗？", "Forty minutes are up. Anything else?", "Hết bốn mươi phút rồi. Còn việc gì khác không?"],
              ["好，散会，大家分头行动。", "Right, meeting closed; everyone get moving.", "Được, giải tán, mọi người chia nhau hành động."],
              [
                ["最后确认一下：每天下午五点，各部门在群里更新进度，有变化马上提出来。", "Last confirmation: every day at 5 pm each team updates the group, and raises changes right away.", "Xác nhận lần cuối: mỗi ngày năm giờ chiều, các bộ phận cập nhật tiến độ trong nhóm, có thay đổi thì nêu ngay."],
                ["没有了，辛苦大家。", "No, thanks everyone.", "Không còn, mọi người vất vả rồi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["制定分批生产与分批出货方案", "Revising the production schedule", "Lập phương án sản xuất và giao hàng theo đợt"],
        bg: "hcmc_trading_office",
        npc: AMING,
        call: true,
        mood: "analytical",
        hot: ["laptop", "board", "map"],
        vocab: ["分批生产", "分批发货", "排产调整", "物流成本", "交付计划", "资源分配"],
        note: ["Paying a little more freight to protect the launch date is a trade-off worth stating out loud.", "Trả thêm chút cước để giữ ngày ra mắt là sự đánh đổi đáng nói rõ."],
        prop: { type: "incoterm_export_doc_checker", prompt: ["Pick the shipment plan: one late shipment, two batches or three, weighing freight cost against the launch date.", "Chọn phương án giao hàng: một lần trễ, hai đợt hay ba đợt, cân nhắc cước phí với ngày ra mắt."], goal: { mode: "split" } },
        t: [
          [
            [
              ["三个方案的物流成本我都算好了。你决定吧，我好订舱。", "I've costed the freight for all three plans. Your call, so I can book space.", "Cước vận chuyển ba phương án mình tính xong rồi. Bạn quyết đi, mình còn đặt chỗ tàu."],
              ["好，两批的单据我都准备两套。", "OK, I'll prepare two sets of documents.", "Được, chứng từ hai đợt mình chuẩn bị hai bộ."],
              [
                ["我们决定{dish}。", "We'll go with {dish}.", "Chúng ta quyết định {dish}."],
                ["等芯片都到了一次发吧，省钱。", "Wait for all the chips and ship once; cheaper.", "Đợi chip về đủ rồi gửi một lần đi, tiết kiệm."],
              ],
            ],
            [
              ["分批发货的话，每一批都要单独报关、单独的装箱单。你想好了吗？", "Split shipments mean separate customs entries and packing lists per batch. Have you thought it through?", "Giao theo đợt thì mỗi đợt đều phải khai hải quan riêng, phiếu đóng gói riêng. Bạn nghĩ kỹ chưa?"],
              ["明白，那我按两批订舱。", "Got it; I'll book two sailings.", "Hiểu rồi, vậy mình đặt chỗ theo hai đợt."],
              [
                ["想好了：分两批，先发百分之六十赶上市，三周后再发百分之四十，多花六千块运费。", "Yes: two batches, sixty percent now to make the launch, forty percent three weeks later, six thousand more in freight.", "Nghĩ kỹ rồi: chia hai đợt, gửi trước sáu mươi phần trăm cho kịp ra mắt, ba tuần sau gửi bốn mươi phần trăm, tốn thêm sáu nghìn tệ cước."],
                ["分三批吧，每周一批。", "Three batches, one a week.", "Chia ba đợt đi, mỗi tuần một đợt."],
              ],
            ],
            [
              ["一次发要晚四周；分两批多六千运费；分三批多一万四。你怎么选？", "One shipment is four weeks late; two batches cost six thousand more; three cost fourteen thousand. Which?", "Gửi một lần trễ bốn tuần; chia hai đợt thêm sáu nghìn cước; chia ba đợt thêm mười bốn nghìn. Bạn chọn sao?"],
              ["合理，我今天就订舱。", "Sensible; I'll book today.", "Hợp lý, hôm nay mình đặt chỗ luôn."],
              [
                ["两批最合适：不耽误上市，运费只多六千。三批的话钱多花了，时间也没快多少。", "Two is best: the launch is safe and it's only six thousand more. Three costs more without being much faster.", "Hai đợt hợp lý nhất: không lỡ ra mắt, cước chỉ thêm sáu nghìn. Ba đợt thì tốn tiền hơn mà thời gian cũng không nhanh hơn bao nhiêu."],
                ["最便宜的那个。", "The cheapest.", "Cái rẻ nhất."],
              ],
            ],
          ],
          [
            [
              ["第一批的商业发票和装箱单，数量要写多少？", "What quantities go on the first batch's commercial invoice and packing list?", "Hóa đơn thương mại và phiếu đóng gói đợt một ghi số lượng bao nhiêu?"],
              ["好，两批数字加起来要等于合同数量。", "Right, the two batches must add up to the contract total.", "Đúng, số hai đợt cộng lại phải bằng số lượng hợp đồng."],
              [
                ["第一批六千台，第二批四千台。两份单据上都写清楚“分批发货，第一批/共两批”。", "Six thousand in the first, four thousand in the second, each document marked 'partial shipment, 1 of 2'.", "Đợt một sáu nghìn cái, đợt hai bốn nghìn cái. Hai bộ chứng từ đều ghi rõ “giao theo đợt, đợt một/tổng hai đợt”."],
                ["写一万台就行。", "Just put ten thousand.", "Ghi mười nghìn cái là được."],
              ],
            ],
            [
              ["多出来的六千运费，谁来出？", "Who pays the extra six thousand?", "Sáu nghìn cước tăng thêm ai trả?"],
              ["这样分很公平。", "That's a fair split.", "Chia như vậy rất công bằng."],
              [
                ["芯片短缺不是任何一方的错，我建议双方各出一半，写进会议纪要。", "The shortage isn't anyone's fault; I suggest we split it and record it in the minutes.", "Thiếu chip không phải lỗi của bên nào, mình đề nghị hai bên mỗi bên trả một nửa, ghi vào biên bản cuộc họp."],
                ["让工厂出。", "Make the factory pay.", "Bắt nhà máy trả."],
              ],
            ],
            [
              ["越南这边的仓库，资源分配要怎么调？", "How do we rebalance resources at the Vietnam warehouse?", "Kho bên Việt Nam, phân bổ nguồn lực điều chỉnh thế nào?"],
              ["好，我跟仓库说。", "OK, I'll tell the warehouse.", "Được, mình báo kho."],
              [
                ["第一批先供应大城市的门店，第二批到了再补其他地区，交付计划我今晚更新。", "The first batch supplies big-city stores; the second fills in other regions. I'll update the delivery plan tonight.", "Đợt một cung cấp cho cửa hàng ở thành phố lớn trước, đợt hai về rồi bổ sung các khu vực khác, kế hoạch giao hàng tối nay mình cập nhật."],
                ["平均分就行。", "Split it evenly.", "Chia đều là được."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["撰写透明客观的客户风险披露报告", "Communicating with the Vietnamese customer", "Viết báo cáo minh bạch về rủi ro cho khách hàng"],
        bg: "hcmc_trading_office",
        npc: CHEN,
        mood: "analytical",
        hot: ["laptop", "board", "window"],
        vocab: ["客户沟通", "情况说明", "风险披露", "恢复计划", "预计时间", "责任承诺"],
        note: ["Promise only what you control; give a range for the rest.", "Chỉ hứa điều bạn kiểm soát được; phần còn lại đưa ra một khoảng."],
        t: [
          [
            [
              ["零售商那边要一份情况说明。你打算怎么写？", "The retailers want a situation report. How will you write it?", "Bên nhà bán lẻ cần một bản giải trình tình hình. Em định viết thế nào?"],
              ["很好，诚实比好听更重要。", "Very good; honesty beats sounding nice.", "Rất tốt, trung thực quan trọng hơn nghe hay."],
              [
                ["实事求是：芯片短缺的原因、对上市的影响、我们的恢复计划。预计时间写一个范围，不过度承诺。", "Stick to the facts: the cause of the shortage, the effect on launch, our recovery plan. A date range, no overpromising.", "Theo đúng sự thật: nguyên nhân thiếu chip, ảnh hưởng tới ra mắt, kế hoạch phục hồi của chúng ta. Thời gian dự kiến ghi một khoảng, không hứa quá."],
                ["就说一切正常，按时上市。", "Say everything's normal and on time.", "Cứ nói mọi thứ bình thường, ra mắt đúng hạn."],
              ],
            ],
            [
              ["零售商最关心的是什么，你想过吗？", "Have you thought about what retailers care about most?", "Nhà bán lẻ quan tâm nhất điều gì, em nghĩ tới chưa?"],
              ["对，给他们能安排工作的信息。", "Right, give them information they can plan with.", "Đúng, cho họ thông tin để họ sắp xếp công việc."],
              [
                ["他们最关心货什么时候到、到多少。所以风险披露要写清楚：第一批六成按时，第二批三周后。", "When the goods arrive and how many. So the risk disclosure must say: sixty percent on time, the rest three weeks later.", "Họ quan tâm nhất hàng khi nào tới, tới bao nhiêu. Nên phần công bố rủi ro phải ghi rõ: đợt một sáu phần đúng hạn, đợt hai ba tuần sau."],
                ["他们关心价格。", "The price.", "Họ quan tâm giá."],
              ],
            ],
            [
              ["有的同事说，先别告诉客户，等货到了再说。你同意吗？", "Some colleagues say don't tell customers until the goods arrive. Agree?", "Có đồng nghiệp nói tạm đừng báo khách, đợi hàng tới rồi nói. Em có đồng ý không?"],
              ["你说服我了。", "You've convinced me.", "Em thuyết phục được anh rồi."],
              [
                ["不同意。早一点客户沟通，他们能调整促销计划；等到最后才说，会失去信任。", "No. Telling them early lets them adjust promotions; leaving it to the end loses their trust.", "Không đồng ý. Trao đổi với khách sớm, họ có thể điều chỉnh kế hoạch khuyến mãi; đợi tới cuối mới nói sẽ mất lòng tin."],
                ["同意，少一事不如多一事。", "Agreed, the less fuss the better.", "Đồng ý, bớt một chuyện hay một chuyện."],
              ],
            ],
          ],
          [
            [
              ["报告里的责任承诺，你写了什么？", "What commitments did you put in the report?", "Phần cam kết trách nhiệm trong báo cáo em viết gì?"],
              ["好，这些都是我们能做到的。", "Good, all within our control.", "Tốt, những điều này đều là việc chúng ta làm được."],
              [
                ["每周五给他们更新一次进度；如果第二批再晚，提前十天通知，并给促销补贴。", "A progress update every Friday; if the second batch slips again, ten days' notice and a promotion subsidy.", "Mỗi thứ sáu cập nhật tiến độ cho họ một lần; nếu đợt hai lại trễ, báo trước mười ngày và hỗ trợ chi phí khuyến mãi."],
                ["保证不会再有问题。", "A guarantee there'll be no more problems.", "Bảo đảm sẽ không còn vấn đề."],
              ],
            ],
            [
              ["如果零售商生气，要求赔偿，你怎么回应？", "If a retailer is angry and demands compensation, how do you respond?", "Nếu nhà bán lẻ nổi giận, đòi bồi thường, em phản hồi thế nào?"],
              ["冷静、专业，这样处理最好。", "Calm and professional; that's the best way.", "Bình tĩnh, chuyên nghiệp, xử lý như vậy là tốt nhất."],
              [
                ["先理解他们的损失，再按合同条款谈；能补偿的我们补偿，但不答应做不到的事。", "Acknowledge their loss, then go by the contract; compensate what we can, but promise nothing we can't deliver.", "Trước hết thấu hiểu thiệt hại của họ, rồi bàn theo điều khoản hợp đồng; bồi thường được thì bồi thường, nhưng không hứa điều làm không được."],
                ["跟他们说不是我们的问题。", "Tell them it's not our fault.", "Nói với họ không phải lỗi của mình."],
              ],
            ],
            [
              ["报告我看完了，可以发。你觉得这次最大的收获是什么？", "I've read the report; send it. What's your biggest takeaway this time?", "Báo cáo anh đọc xong rồi, gửi được. Em thấy lần này thu hoạch lớn nhất là gì?"],
              ["你已经是一个合格的项目负责人了。", "You're a proper project lead now.", "Em đã là một trưởng dự án đủ tiêu chuẩn rồi."],
              [
                ["坏消息也要早说、说清楚。客户能接受晚到，但很难接受不诚实。", "Bad news needs to come early and clearly. Customers can accept lateness, but not dishonesty.", "Tin xấu cũng phải nói sớm, nói rõ. Khách chấp nhận được hàng tới trễ, nhưng khó chấp nhận sự thiếu trung thực."],
                ["写报告很累。", "Writing reports is tiring.", "Viết báo cáo rất mệt."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e6",
        title: ["每日跟踪复产进度与检验数据", "Monitoring the recovery", "Theo dõi hằng ngày tiến độ phục hồi và số liệu kiểm tra"],
        bg: "dongguan_qc_testing_lab",
        npc: ZHAO,
        mood: "explaining",
        hot: ["report", "tester", "chart"],
        vocab: ["恢复生产", "验证通过", "持续监控", "进度跟踪", "生产稳定性"],
        note: ["After a fix, watch the trend over days, not a single good result.", "Sau khi khắc phục, hãy theo dõi xu hướng qua nhiều ngày, không chỉ một kết quả tốt."],
        t: [
          [
            [
              ["好消息：B款芯片验证通过了，七十二小时测试没有一台异常。今天恢复生产。", "Good news: chip B passed validation, with no anomaly in seventy-two hours. Production resumes today.", "Tin tốt: chip loại B kiểm định đạt, thử bảy mươi hai giờ không máy nào bất thường. Hôm nay sản xuất lại."],
              ["没问题，每天下午发给你。", "No problem, every afternoon.", "Không vấn đề, mỗi chiều gửi anh/chị."],
              [
                ["太好了！恢复生产以后的前一周，请每天发检验数据给我，我要持续监控生产稳定性。", "Excellent! For the first week back, please send me the inspection data daily; I want to monitor stability.", "Tuyệt quá! Tuần đầu sau khi sản xuất lại, nhờ anh mỗi ngày gửi số liệu kiểm tra cho tôi, tôi muốn theo dõi liên tục độ ổn định sản xuất."],
                ["好，那就没事了。", "Good, all clear then.", "Được, vậy là xong chuyện."],
              ],
            ],
            [
              ["这是复产第三天的数据，合格率百分之九十九点二。", "Day three of recovery: pass rate 99.2%.", "Đây là số liệu ngày thứ ba sản xuất lại, tỷ lệ đạt chín mươi chín phẩy hai phần trăm."],
              ["对，看趋势比看一天更有意义。", "Right, the trend tells more than one day.", "Đúng, xem xu hướng có ý nghĩa hơn xem một ngày."],
              [
                ["比第一天高了一点。如果连续五天都稳定在百分之九十九以上，我们就可以确认生产稳定性。", "A bit up on day one. If it holds above 99% for five days running, we can confirm stability.", "Cao hơn ngày đầu một chút. Nếu năm ngày liên tục ổn định trên chín mươi chín phần trăm, chúng ta có thể xác nhận độ ổn định sản xuất."],
                ["很好，不用再看了。", "Great, no need to keep checking.", "Rất tốt, không cần xem nữa."],
              ],
            ],
            [
              ["进度跟踪表上，第一批已经完成百分之八十了。", "On the tracker, the first batch is eighty percent done.", "Trên bảng theo dõi tiến độ, đợt một đã hoàn thành tám mươi phần trăm."],
              ["好，我让阿明确认订舱。", "OK, I'll have A Ming confirm the booking.", "Được, tôi bảo A Minh xác nhận đặt chỗ."],
              [
                ["按这个速度，后天能完成，比计划早一天。我通知阿明，船期不变。", "At this pace it'll finish the day after tomorrow, a day early. I'll tell A Ming the sailing stands.", "Theo tốc độ này, ngày kia xong, sớm hơn kế hoạch một ngày. Tôi báo A Minh lịch tàu không đổi."],
                ["还要多久？", "How much longer?", "Còn bao lâu nữa?"],
              ],
            ],
          ],
          [
            [
              ["有一台测试的时候湿度显示偏高，我们单独拿出来了。要不要停线？", "One unit read humidity high in testing; we pulled it. Stop the line?", "Có một máy khi thử độ ẩm hiển thị cao, chúng tôi đã lấy riêng ra. Có cần dừng dây chuyền không?"],
              ["明白，不慌，先查。", "Understood: no panic, investigate first.", "Hiểu rồi, không hoảng, kiểm tra trước."],
              [
                ["一台不用停线，先分析原因。如果同一个问题再出现两台，就停下来检查。", "One unit doesn't stop the line; analyse it first. If the same fault shows on two more, we stop and check.", "Một máy thì không cần dừng dây chuyền, phân tích nguyên nhân trước. Nếu cùng vấn đề xuất hiện thêm hai máy thì dừng lại kiểm tra."],
                ["马上全部停下来！", "Stop everything now!", "Dừng hết ngay!"],
              ],
            ],
            [
              ["持续监控要做到什么时候？", "How long does the monitoring go on?", "Theo dõi liên tục phải làm tới khi nào?"],
              ["好，到货以后再关闭。", "Fine, closed after arrival.", "Được, hàng tới rồi mới đóng."],
              [
                ["到第二批出货、越南到货验收合格以后，才算结束。", "Until the second batch ships and passes receiving inspection in Vietnam.", "Tới khi đợt hai xuất hàng, hàng tới Việt Nam nghiệm thu đạt thì mới kết thúc."],
                ["第一批发了就可以了。", "Once the first batch ships.", "Đợt một gửi đi là được."],
              ],
            ],
            [
              ["这次的危机处理得这么顺，您觉得为什么？", "Why do you think this crisis went so smoothly?", "Lần khủng hoảng này xử lý trơn tru vậy, anh/chị thấy vì sao?"],
              ["对，有协议、有数据，大家就不乱。", "Yes: with agreements and data, nobody panics.", "Đúng, có thỏa thuận, có số liệu, mọi người sẽ không rối."],
              [
                ["因为质量协议里的流程大家都熟悉了，验证、监控、沟通都有标准，不用临时想办法。", "Because everyone knew the quality agreement's procedures; validation, monitoring and communication all had standards, no improvising.", "Vì quy trình trong thỏa thuận chất lượng mọi người đều quen rồi, kiểm định, theo dõi, trao đổi đều có tiêu chuẩn, không cần nghĩ cách tạm thời."],
                ["运气好吧。", "Luck, probably.", "Chắc là may."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e7",
        title: ["最终交付、项目复盘与东莞庆功合影", "Final shipment, project review & grand finale", "Giao hàng cuối, tổng kết dự án và chụp ảnh mừng công ở Đông Quản"],
        bg: "dongguan_assembly_workshop",
        npc: WANG,
        mood: "happy_delighted",
        hot: ["line", "kanban", "banner"],
        vocab: ["项目复盘", "风险管理", "经验总结", "改进机制", "最终交付", "持续优化"],
        note: ["A good review names what to keep doing, not only what went wrong.", "Một buổi tổng kết tốt nêu ra điều nên tiếp tục làm, không chỉ điều đã sai."],
        t: [
          [
            [
              ["越南那边说第二批也验收合格了！最终交付完成。小林，你给我们做个项目复盘吧。", "Vietnam says the second batch passed receiving inspection too! Final delivery's done. Xiao Lin, give us a project review.", "Bên Việt Nam nói đợt hai cũng nghiệm thu đạt rồi! Giao hàng cuối cùng hoàn tất. Tiểu Lâm, em tổng kết dự án cho chúng tôi nhé."],
              ["好，这些经验我们也要写进工厂的流程。", "Good; we'll write those lessons into the factory's procedures too.", "Tốt, những kinh nghiệm này chúng tôi cũng phải ghi vào quy trình của nhà máy."],
              [
                ["做得好的：调研变成规格、替代芯片先验证、坏消息早沟通。要改进的：关键零部件要有两个来源，风险管理要更早开始。", "What went well: research turned into specs, the substitute chip validated first, bad news shared early. To improve: two sources for key parts, and risk management starting earlier.", "Làm tốt: khảo sát thành đặc tả, chip thay thế kiểm định trước, tin xấu trao đổi sớm. Cần cải tiến: linh kiện then chốt phải có hai nguồn, quản lý rủi ro phải bắt đầu sớm hơn."],
                ["一切都很顺利，没什么要改的。", "Everything went smoothly; nothing to change.", "Mọi thứ đều suôn sẻ, không có gì phải sửa."],
              ],
            ],
            [
              ["新品在越南上市一个月，卖了八千台。这个项目的经验总结，你会怎么写？", "A month after launch in Vietnam, eight thousand sold. How will you sum up the lessons?", "Sản phẩm mới ra mắt ở Việt Nam một tháng, bán được tám nghìn cái. Phần tổng kết kinh nghiệm dự án này em sẽ viết thế nào?"],
              ["说得好，这就是持续优化。", "Well said; that's continuous improvement.", "Nói hay, đó chính là tối ưu liên tục."],
              [
                ["我会写三条：用户需求要变成数字，替代方案要先验证，危机里要透明沟通。再建立一个每季度复盘的改进机制。", "Three points: turn user needs into numbers, validate alternatives first, communicate openly in a crisis. Plus a quarterly review as our improvement mechanism.", "Em sẽ viết ba điều: nhu cầu người dùng phải thành con số, phương án thay thế phải kiểm định trước, trong khủng hoảng phải trao đổi minh bạch. Rồi xây dựng cơ chế cải tiến tổng kết hằng quý."],
                ["卖得好就行，不用写了。", "It sells well; no need to write anything.", "Bán chạy là được, không cần viết."],
              ],
            ],
            [
              ["今天大家都在车间，张主管、李工、赵经理、黄师傅都来了。项目复盘你先说吧。", "Everyone's in the workshop today: Supervisor Zhang, Engineer Li, Manager Zhao, Master Huang. You start the review.", "Hôm nay mọi người đều ở xưởng, chị Trương, anh Lý, anh Triệu, thợ Hoàng đều tới. Em tổng kết dự án trước đi."],
              ["好！数据和人，两个都记住了。", "Great! Both the data and the people remembered.", "Tốt! Cả số liệu và con người đều được nhớ tới."],
              [
                ["谢谢大家。我们按时完成了最终交付，不良率零点四。最重要的经验是：风险管理靠的是每个人每天的认真。", "Thank you all. We made final delivery on time with a 0.4% defect rate. The biggest lesson: risk management rests on everyone's daily care.", "Cảm ơn mọi người. Chúng ta hoàn thành giao hàng cuối đúng hạn, tỷ lệ lỗi không phẩy bốn. Kinh nghiệm quan trọng nhất là: quản lý rủi ro dựa vào sự nghiêm túc mỗi ngày của từng người."],
                ["谢谢大家，我们去拍照吧。", "Thanks all, let's take photos.", "Cảm ơn mọi người, chúng ta đi chụp ảnh thôi."],
              ],
            ],
          ],
          [
            [
              ["还记得你第一次来我们工厂的时候吗？那时候你对生产流程还不太了解。没想到现在，你已经能独立负责这么大的项目了。", "Remember the first time you came to our factory? Back then you didn't really understand production. Who'd have thought you'd now run a project this big on your own.", "Còn nhớ lần đầu em tới nhà máy chúng tôi không? Lúc đó em còn chưa hiểu lắm về quy trình sản xuất. Không ngờ bây giờ em đã có thể tự phụ trách một dự án lớn như vậy."],
              ["说得好！来，大家一起拍张照。", "Well said! Come on, everyone, a photo together.", "Nói hay lắm! Nào, mọi người cùng chụp một tấm ảnh."],
              [
                ["我以前以为采购就是找产品、谈价格、下订单。现在我明白了，真正做好采购，需要了解生产、质量、供应链，也需要理解合作伙伴的实际情况。", "I used to think purchasing was finding products, negotiating prices and placing orders. Now I understand that doing it well means understanding production, quality and the supply chain, and understanding your partners' real situation too.", "Trước đây em nghĩ mua hàng chỉ là tìm sản phẩm, đàm phán giá, đặt hàng. Giờ em hiểu rồi, làm tốt việc mua hàng cần hiểu sản xuất, chất lượng, chuỗi cung ứng, và cũng cần thấu hiểu tình hình thực tế của đối tác."],
                ["谢谢王总，都是大家帮我。", "Thank you, Mr Wang; everyone helped me.", "Cảm ơn Vương tổng, đều là mọi người giúp em."],
              ],
            ],
            [
              ["当年那个拿着笔记本问“这是什么”的年轻人，现在给我们讲风险管理了。你自己觉得变化在哪儿？", "That young person with a notebook asking 'what's this?' now lectures us on risk management. Where do you see the change?", "Người trẻ năm đó cầm sổ tay hỏi “cái này là gì”, giờ lại giảng cho chúng tôi về quản lý rủi ro. Em tự thấy thay đổi ở đâu?"],
              ["对，这才是长期合作的意义。", "Yes, that's what a long partnership means.", "Đúng, đó mới là ý nghĩa của hợp tác lâu dài."],
              [
                ["以前我只看价格和订单。现在我知道，好的采购要懂车间、懂质量、懂供应链，更要站在合作伙伴的角度想问题。", "I used to see only price and orders. Now I know good purchasing means understanding the workshop, quality and the supply chain, and seeing things from the partner's side.", "Trước đây em chỉ nhìn giá và đơn hàng. Giờ em biết, mua hàng giỏi phải hiểu xưởng, hiểu chất lượng, hiểu chuỗi cung ứng, hơn nữa phải đứng ở góc độ đối tác mà suy nghĩ."],
                ["我的中文进步了很多。", "My Chinese improved a lot.", "Tiếng Trung của em tiến bộ nhiều."],
              ],
            ],
            [
              ["这个车间你来过很多次了。今天站在这里，有什么想对我们说的？", "You've been in this workshop many times. Standing here today, what would you like to tell us?", "Xưởng này em đã tới nhiều lần. Hôm nay đứng ở đây, em có gì muốn nói với chúng tôi?"],
              ["好！下一个项目，我们继续一起做。", "Great! Next project, we do it together again.", "Tốt! Dự án sau chúng ta tiếp tục cùng làm."],
              [
                ["我想说谢谢。从电机、零件到质量协议，都是在这里学的。我明白了采购不只是下订单，而是跟合作伙伴一起把产品做好。", "Thank you. From motors and parts to the quality agreement, I learned it all here. Purchasing isn't just placing orders; it's making a good product together with partners.", "Em muốn nói lời cảm ơn. Từ động cơ, linh kiện tới thỏa thuận chất lượng, đều học ở đây. Em hiểu mua hàng không chỉ là đặt đơn, mà là cùng đối tác làm ra sản phẩm tốt."],
                ["没什么，下次再来。", "Nothing much; see you next time.", "Không có gì, lần sau lại tới."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
