import type { ArcScenes } from "../author";
import { AMING, CHEN, HUANG, LIU, WANG, ZHANG, ZHAO } from "../world";

/**
 * HSK 5 · 跟进正式生产订单与首次出货 (months 4–7). The 300-unit trial order goes into production:
 * purchase order, capacity and lead time, 定金 / 尾款, a milestone tracker, a late motor batch and a
 * re-sequenced plan; a mid-production discrepancy, loose buttons traced to operator steps, a
 * re-inspection; then final inspection, a missing Vietnamese manual, freight with 阿明, export
 * documents and the first container to Ho Chi Minh City.
 */
export const GD_HSK5: ArcScenes[] = [
  {
    id: "arc1",
    title: ["第一笔正式订单", "Starting the first production order", "Đơn hàng chính thức đầu tiên"],
    summary: ["The trial order becomes real: a purchase order checked against the approved sample, 张主管's capacity, the contract's 定金 and 尾款, a milestone tracker, and a motor batch that arrives a week late.", "Đơn thử thành đơn thật: đơn đặt hàng đối chiếu với mẫu đã duyệt, công suất của 张主管, tiền cọc và tiền còn lại trong hợp đồng, bảng theo dõi tiến độ, và một lô động cơ về trễ một tuần."],
    events: [
      {
        id: "e1",
        title: ["发送正式采购订单", "Receiving the purchase order", "Gửi đơn đặt hàng chính thức"],
        bg: "hcmc_trading_office",
        npc: CHEN,
        hot: ["sample", "laptop", "board"],
        vocab: ["采购订单", "型号", "数量", "规格", "交货要求", "确认"],
        note: ["我逐项核对了… shows the checking method, not just the result.", "我逐项核对了… cho thấy cách kiểm, không chỉ kết quả."],
        t: [
          [
            [
              ["之前封样的那台风扇还在你桌上吧？采购订单发出去以前，你再跟样品记录核对一遍。", "The sealed sample from before is still on your desk, right? Before the purchase order goes out, check it against the sample record once more.", "Cái quạt niêm phong lần trước vẫn trên bàn em chứ? Trước khi gửi đơn đặt hàng, em đối chiếu lại với biên bản mẫu một lần nữa."],
              ["好，没问题就发给刘小姐，抄送王总。", "Good. If it's all fine, send it to Ms Liu and copy Mr Wang.", "Tốt, không vấn đề thì gửi cho cô Lưu, cc Vương tổng."],
              [
                ["我逐项核对了：型号、数量、规格和交货要求都跟样品记录一致。", "I've checked item by item: model, quantity, specs and delivery terms all match the sample record.", "Em đã đối chiếu từng mục: mẫu mã, số lượng, quy cách và yêu cầu giao hàng đều khớp với biên bản mẫu."],
                ["核对好了，只有颜色要再确认一下。", "Checked; only the colour needs reconfirming.", "Đối chiếu xong rồi, chỉ có màu cần xác nhận lại."],
              ],
            ],
            [
              ["这是我们的第一笔正式订单，三百台。订单上最容易出错的是什么？", "This is our first real order, three hundred units. What's most likely to go wrong on it?", "Đây là đơn chính thức đầu tiên, ba trăm cái. Trên đơn dễ sai nhất là gì?"],
              ["对，规格写错了，工厂就照错的做。", "Right, a wrong spec and the factory builds it wrong.", "Đúng, quy cách ghi sai thì nhà máy làm theo cái sai."],
              [
                ["规格最容易错，比如电源线长度和按钮。", "The specs, like cord length and the buttons.", "Quy cách dễ sai nhất, ví dụ độ dài dây nguồn và nút bấm."],
                ["型号和数量，我已经检查了两遍。", "Model and quantity; I've checked them twice.", "Mẫu mã và số lượng, em đã kiểm tra hai lần."],
              ],
            ],
            [
              ["订单上的交货要求你写了什么？", "What did you put as delivery requirements on the order?", "Yêu cầu giao hàng trên đơn em ghi gì?"],
              ["清楚。日期和条件都要确认。", "Clear. Dates and terms both need confirming.", "Rõ ràng. Ngày và điều kiện đều phải xác nhận."],
              [
                ["六十天内在深圳港交货，按封样标准检验。", "Delivery at Shenzhen port within sixty days, inspected to the sealed sample.", "Giao tại cảng Thâm Quyến trong sáu mươi ngày, kiểm theo mẫu niêm phong."],
                ["我写了交货日期、包装要求和检验标准。", "Delivery date, packaging and inspection standard.", "Em ghi ngày giao, yêu cầu bao bì và tiêu chuẩn kiểm tra."],
              ],
            ],
          ],
          [
            [
              ["王总回复了：订单确认。你下一步要跟进什么？", "Mr Wang replied: order confirmed. What do you follow up next?", "Vương tổng trả lời rồi: xác nhận đơn. Bước tiếp em phải theo dõi gì?"],
              ["好，这个项目以后你多负责一点。", "Good. You'll take more charge of this project from now on.", "Tốt, dự án này sau này em phụ trách nhiều hơn."],
              [
                ["跟进生产计划，先问工厂的产能和交期。", "The production plan: first the factory's capacity and lead time.", "Theo dõi kế hoạch sản xuất, trước tiên hỏi công suất và thời hạn giao của nhà máy."],
                ["我要问合同和付款，然后跟进进度。", "The contract and payment, then progress.", "Em phải hỏi hợp đồng và thanh toán, rồi theo dõi tiến độ."],
              ],
            ],
            [
              ["订单发出去了，你紧张吗？", "The order's gone out. Nervous?", "Đơn gửi đi rồi, em có hồi hộp không?"],
              ["有准备就不怕。", "Being prepared means nothing to fear.", "Có chuẩn bị thì không sợ."],
              [
                ["有一点，但是每一项我都确认过了。", "A bit, but I've confirmed every item.", "Hơi chút, nhưng từng mục em đều xác nhận rồi."],
                ["不紧张，样品和订单都对得上。", "No: the sample and the order match.", "Không ạ, mẫu và đơn khớp nhau."],
              ],
            ],
            [
              ["以后工厂有问题，会先找你。你准备好了吗？", "From now on the factory will come to you first with problems. Ready?", "Sau này nhà máy có vấn đề sẽ tìm em trước. Em sẵn sàng chưa?"],
              ["好，有大问题再跟我商量。", "Good, bring the big ones to me.", "Được, vấn đề lớn thì bàn với anh."],
              [
                ["准备好了，我每周给您发一次进度。", "Ready. I'll send you a progress update weekly.", "Sẵn sàng rồi ạ, mỗi tuần em gửi anh tiến độ một lần."],
                ["准备好了，有问题我会马上处理。", "Ready; I'll handle problems right away.", "Sẵn sàng rồi, có vấn đề em xử lý ngay."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["确认工厂产能与交期", "Discussing production capacity", "Xác nhận công suất và thời hạn giao"],
        bg: "dongguan_assembly_workshop",
        npc: ZHANG,
        hot: ["kanban", "line", "machine"],
        vocab: ["产能", "生产计划", "生产进度", "工人", "设备", "交期"],
        note: ["Asking whether other orders could squeeze your line is a buyer's real risk question.", "Hỏi đơn khác có chen vào dây chuyền không là câu hỏi rủi ro thực tế của người mua."],
        t: [
          [
            [
              ["我们这条线每天产能三百台。你们的三百台，排在下个月十号开始。交期没问题吧？", "This line makes three hundred a day. Your three hundred start on the 10th next month. Lead time OK?", "Dây chuyền này công suất ba trăm cái một ngày. Ba trăm cái của các anh/chị xếp bắt đầu ngày mười tháng sau. Thời hạn giao không vấn đề chứ?"],
              ["放心，你们的订单已经锁定在生产计划里了。", "Don't worry, your order is locked into the plan.", "Yên tâm, đơn của các anh/chị đã chốt trong kế hoạch sản xuất."],
              [
                ["交期没问题。如果别的订单多了，会不会影响我们的进度？", "Fine. If other orders pile up, could it affect our progress?", "Thời hạn giao không vấn đề. Nếu đơn khác nhiều lên, có ảnh hưởng tiến độ của chúng tôi không?"],
                ["可以。工人和设备都够吗？", "OK. Are there enough workers and machines?", "Được. Công nhân và thiết bị có đủ không?"],
              ],
            ],
            [
              ["这是我们这个月的生产计划。您看，七条线都排满了。", "Here's this month's plan. All seven lines are fully booked.", "Đây là kế hoạch sản xuất tháng này. Anh/chị xem, bảy dây chuyền đều kín lịch."],
              ["对，第三条线专门留给你们两天。", "Yes, line three is reserved for you for two days.", "Đúng, dây chuyền số ba để riêng cho các anh/chị hai ngày."],
              [
                ["都排满了，那我们的订单排在哪条线？", "All full. Which line is our order on?", "Kín hết rồi, vậy đơn của chúng tôi xếp ở dây chuyền nào?"],
                ["这么忙，我们的交期能保证吗？", "So busy. Can our lead time be guaranteed?", "Bận thế, thời hạn giao của chúng tôi có đảm bảo không?"],
              ],
            ],
            [
              ["三百台对我们来说是小单，一天就能做完。可是前面的物料要准备十天。", "Three hundred is a small job for us, one day's work. But materials take ten days.", "Ba trăm cái với chúng tôi là đơn nhỏ, một ngày làm xong. Nhưng vật tư phải chuẩn bị mười ngày."],
              ["对，主要等电机。", "Right, mainly waiting for the motors.", "Đúng, chủ yếu là chờ động cơ."],
              [
                ["明白，所以交期主要看物料准备，对吗？", "I see, so lead time mostly depends on materials, right?", "Hiểu rồi, vậy thời hạn giao chủ yếu phụ thuộc chuẩn bị vật tư, đúng không?"],
                ["物料里面哪个时间最长？", "Which material takes longest?", "Trong vật tư cái nào lâu nhất?"],
              ],
            ],
          ],
          [
            [
              ["生产进度我们每天更新。您想用什么方式了解？", "We update progress daily. How would you like to follow it?", "Tiến độ sản xuất chúng tôi cập nhật mỗi ngày. Anh/chị muốn theo dõi bằng cách nào?"],
              ["好，我每天下午五点发。", "OK, I'll send it at 5 pm every day.", "Được, mỗi ngày năm giờ chiều tôi gửi."],
              [
                ["每天发一张进度照片到微信群就可以。", "A daily progress photo in the WeChat group is enough.", "Mỗi ngày gửi một ảnh tiến độ vào nhóm WeChat là được."],
                ["请每天下班前告诉我生产进度。", "Please tell me the progress before close each day.", "Nhờ chị mỗi ngày trước khi tan ca báo tiến độ cho tôi."],
              ],
            ],
            [
              ["设备方面，注塑机上个月刚保养过。你还有什么担心的？", "The moulding machine was serviced last month. Any other worries?", "Về thiết bị, máy ép nhựa tháng trước mới bảo dưỡng. Anh/chị còn lo gì không?"],
              ["工人都培训过，按钮的问题会特别注意。", "The workers are trained; we'll watch the buttons closely.", "Công nhân đều đã được đào tạo, vấn đề nút bấm sẽ đặc biệt chú ý."],
              [
                ["我担心新工人，按钮的装配要注意。", "New workers; the button assembly needs care.", "Tôi lo công nhân mới, lắp nút bấm phải chú ý."],
                ["没有了，只希望进度准时。", "None, just on-time progress.", "Không còn ạ, chỉ mong tiến độ đúng hạn."],
              ],
            ],
            [
              ["如果交期要提前，我们可以加班。不过要加一点费用。", "If you need it sooner we can do overtime, for a small fee.", "Nếu cần giao sớm hơn chúng tôi có thể tăng ca, nhưng thêm chút phí."],
              ["好，先按原计划。", "OK, original plan for now.", "Được, cứ theo kế hoạch cũ."],
              [
                ["暂时不用，按原来的交期就行。", "Not for now; the original date is fine.", "Tạm thời không cần, cứ theo thời hạn cũ là được."],
                ["先不加班，有变化我再通知您。", "No overtime yet; I'll tell you if anything changes.", "Chưa cần tăng ca, có thay đổi tôi báo chị."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["确认合同与定金尾款条款", "Confirming payment terms", "Chốt hợp đồng và điều khoản cọc"],
        bg: "dongguan_conference_room",
        npc: WANG,
        hot: ["contract", "quote", "tea"],
        vocab: ["付款方式", "定金", "尾款", "费用", "合同", "交货条件"],
        mood: "negotiating",
        prop: { type: "quotation_moq_negotiator", prompt: ["Set the deposit: the factory asks for 50% or 100%; propose the usual split for a first order.", "Đặt mức cọc: nhà máy đòi 50% hoặc 100%; đề xuất cách chia thông thường cho đơn đầu."], goal: { mode: "terms" } },
        note: ["我们建议… makes a counter-proposal without rejecting the other side's.", "我们建议… đưa ra đề xuất ngược mà không bác bỏ đề xuất của bên kia."],
        t: [
          [
            [
              ["合同其他都没问题了，就剩付款方式。我们一般要百分之五十的定金。你们怎么看？", "Everything else in the contract is fine; just payment left. We usually ask a 50% deposit. Your view?", "Hợp đồng các phần khác đều ổn, chỉ còn phương thức thanh toán. Chúng tôi thường lấy cọc 50%. Các cháu thấy sao?"],
              ["三七开也行，第一次合作，大家都放心。", "A 30/70 split works too; both sides feel safe on a first deal.", "Chia ba bảy cũng được, lần đầu hợp tác, hai bên đều yên tâm."],
              [
                ["我们建议{dish}。", "We suggest {dish}.", "Chúng cháu đề nghị {dish}."],
                ["百分之五十有点高，能不能少一点？", "50% is a bit high. Could it be less?", "50% hơi cao, ít hơn được không ạ?"],
              ],
            ],
            [
              ["付款我们有两种：全款，或者定金加尾款。你们选哪个？", "We offer two options: full payment, or deposit plus balance. Which?", "Thanh toán có hai cách: trả đủ, hoặc cọc cộng phần còn lại. Các cháu chọn cách nào?"],
              ["可以，尾款在出货以前付清。", "Fine, the balance is paid in full before shipping.", "Được, phần còn lại trả hết trước khi xuất hàng."],
              [
                ["定金加尾款：百分之三十定金，百分之七十尾款。", "Deposit plus balance: 30% deposit, 70% balance.", "Cọc cộng phần còn lại: cọc 30%, còn lại 70%."],
                ["我们想付定金，看到检验报告再付尾款。", "Deposit now, balance after we see the inspection report.", "Chúng cháu muốn trả cọc, xem báo cáo kiểm tra rồi trả phần còn lại."],
              ],
            ],
            [
              ["交货条件写的是深圳港船上交货。运费、报关费用，你们清楚吗？", "Delivery is FOB Shenzhen. Are you clear on freight and customs fees?", "Điều kiện giao là giao lên tàu tại cảng Thâm Quyến. Cước và phí khai hải quan các cháu rõ chưa?"],
              ["对，出口报关我们来做。", "Right, we handle export clearance.", "Đúng, khai hải quan xuất khẩu do chúng tôi làm."],
              [
                ["清楚，船上交货以前的费用是工厂的，海运费是我们的。", "Yes: costs up to loading are yours, sea freight is ours.", "Rõ ạ, chi phí trước khi lên tàu là của nhà máy, cước biển là của chúng cháu."],
                ["清楚，出口报关是你们负责吧？", "Yes. Export clearance is on you, right?", "Rõ ạ, khai hải quan xuất khẩu do nhà máy phụ trách phải không?"],
              ],
            ],
          ],
          [
            [
              ["尾款什么时候付？合同上要写清楚日期。", "When is the balance paid? The contract needs a clear date.", "Phần còn lại trả khi nào? Hợp đồng phải ghi rõ ngày."],
              ["好，七天，写进合同。", "Good, seven days. Into the contract.", "Được, bảy ngày, ghi vào hợp đồng."],
              [
                ["出货检验合格以后七天内付清。", "In full within seven days of passing the pre-shipment inspection.", "Trả hết trong bảy ngày sau khi kiểm hàng trước xuất đạt."],
                ["看到质检报告以后马上付。", "Right after we see the QC report.", "Xem báo cáo kiểm tra xong là trả ngay."],
              ],
            ],
            [
              ["越南语说明书和包装的费用，你们觉得谁来出？", "Who should pay for the Vietnamese manuals and packaging?", "Chi phí sách hướng dẫn và bao bì tiếng Việt, các cháu thấy ai chịu?"],
              ["行，那这一块就按报价单。", "OK, that part follows the quotation.", "Được, phần đó cứ theo bảng báo giá."],
              [
                ["报价单上包括包装费，所以应该是工厂出。", "The quotation includes packaging, so the factory.", "Báo giá đã gồm phí bao bì nên nhà máy chịu ạ."],
                ["说明书的翻译我们提供，印刷费请工厂出。", "We provide the translation; please cover printing.", "Bản dịch chúng cháu cung cấp, phí in nhờ nhà máy chịu."],
              ],
            ],
            [
              ["合同就这样定了。你签还是陈经理签？", "That settles the contract. Will you sign, or Manager Chen?", "Hợp đồng chốt như vậy. Cháu ký hay trưởng phòng Trần ký?"],
              ["好，年轻人做事很认真。", "Good, a conscientious young person.", "Tốt, người trẻ làm việc rất nghiêm túc."],
              [
                ["陈经理签字，我负责跟进执行。", "Manager Chen signs; I'll follow up on execution.", "Trưởng phòng Trần ký, cháu phụ trách theo dõi thực hiện."],
                ["我先把合同发给陈经理确认，今天签好。", "I'll send it to Manager Chen to confirm and sign today.", "Cháu gửi hợp đồng cho trưởng phòng Trần xác nhận, hôm nay ký xong."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["建立生产进度跟踪表", "Reviewing the production schedule", "Lập bảng theo dõi tiến độ sản xuất"],
        bg: "dongguan_assembly_workshop",
        npc: ZHANG,
        hot: ["kanban", "line", "panel"],
        vocab: ["进度表", "物料准备", "生产阶段", "预计完成", "跟进", "安排"],
        prop: { type: "production_gantt_tracker", prompt: ["Put 张主管's five stages in order on the tracker and read off the total days.", "Xếp năm giai đoạn của 张主管 theo thứ tự trên bảng và đọc tổng số ngày."], goal: { mode: "plan" } },
        note: ["我把进度表做好了 + the stages: a clear status line a supplier can confirm.", "我把进度表做好了 kèm các giai đoạn: dòng trạng thái rõ ràng để nhà cung cấp xác nhận."],
        t: [
          [
            [
              ["这是我们的排产表。你要自己做一个跟踪表吧？各个生产阶段怎么排？", "Here's our schedule. You'll want your own tracker. How do the stages line up?", "Đây là lịch sản xuất của chúng tôi. Anh/chị muốn tự làm một bảng theo dõi nhỉ? Các giai đoạn xếp thế nào?"],
              ["对，预计下个月二十五号完成。", "Right, expected completion on the 25th next month.", "Đúng, dự kiến ngày hai mươi lăm tháng sau hoàn thành."],
              [
                ["我把进度表做好了：{dish}。", "I've built the tracker: {dish}.", "Tôi làm xong bảng tiến độ rồi: {dish}."],
                ["先组装，再准备物料，对吗？", "Assembly first, then materials?", "Lắp ráp trước rồi chuẩn bị vật tư, đúng không?"],
              ],
            ],
            [
              ["五个阶段：物料准备、组装、测试、包装、出货检验。哪个最长？", "Five stages: materials, assembly, testing, packing, pre-shipment inspection. Which is longest?", "Năm giai đoạn: vật tư, lắp ráp, kiểm thử, đóng gói, kiểm trước xuất. Giai đoạn nào lâu nhất?"],
              ["对，十天，所以物料要盯紧。", "Right, ten days, so watch materials closely.", "Đúng, mười ngày, nên vật tư phải theo sát."],
              [
                ["物料准备最长，要十天，一共二十五天。", "Materials, ten days; twenty-five in total.", "Chuẩn bị vật tư lâu nhất, mười ngày, tổng cộng hai mươi lăm ngày."],
                ["应该是物料准备，因为要等电机。", "Materials, because of the motors.", "Chắc là chuẩn bị vật tư, vì phải chờ động cơ."],
              ],
            ],
            [
              ["你的跟踪表上，每个阶段要写什么？", "What goes on your tracker for each stage?", "Trên bảng theo dõi của anh/chị, mỗi giai đoạn ghi gì?"],
              ["很专业，我们也按这个表汇报。", "Very professional; we'll report against this table too.", "Rất chuyên nghiệp, chúng tôi cũng báo cáo theo bảng này."],
              [
                ["开始日期、预计完成日期，还有负责人。", "Start date, expected completion and the owner.", "Ngày bắt đầu, ngày dự kiến xong và người phụ trách."],
                ["每个阶段的时间和完成情况。", "Each stage's timing and status.", "Thời gian và tình trạng hoàn thành của từng giai đoạn."],
              ],
            ],
          ],
          [
            [
              ["跟进的时候，你最想先知道什么？", "When you follow up, what do you want to know first?", "Khi theo dõi, anh/chị muốn biết điều gì trước?"],
              ["好，物料一到我就通知你。", "OK, I'll tell you the moment materials arrive.", "Được, vật tư về là tôi báo ngay."],
              [
                ["电机什么时候到，因为它最关键。", "When the motors arrive; they're the key.", "Khi nào động cơ về, vì nó quan trọng nhất."],
                ["物料准备是不是按时完成。", "Whether materials are ready on time.", "Chuẩn bị vật tư có xong đúng hạn không."],
              ],
            ],
            [
              ["如果某个阶段晚了，你希望我们怎么通知你？", "If a stage slips, how should we tell you?", "Nếu giai đoạn nào trễ, anh/chị muốn chúng tôi báo thế nào?"],
              ["明白，当天就说。", "Understood, the same day.", "Hiểu rồi, báo ngay trong ngày."],
              [
                ["当天打电话，再发邮件说明原因。", "Call the same day, then email the reason.", "Gọi điện ngay trong ngày, rồi gửi email nêu lý do."],
                ["马上在微信上告诉我，不要等。", "Tell me on WeChat right away; don't wait.", "Báo tôi trên WeChat ngay, đừng chờ."],
              ],
            ],
            [
              ["出货检验那两天，你要来工厂吗？", "Will you come to the factory for the two inspection days?", "Hai ngày kiểm trước xuất, anh/chị có đến nhà máy không?"],
              ["好，我安排时间。", "OK, I'll set the time.", "Được, tôi sắp xếp thời gian."],
              [
                ["要来，我想亲自参加最终检验。", "Yes, I want to attend the final inspection myself.", "Có, tôi muốn tự tham gia kiểm tra cuối."],
                ["会来，请提前三天告诉我日期。", "Yes; please give me three days' notice.", "Sẽ đến, nhờ báo trước ba ngày."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["零部件到货延误", "A delay in component supply", "Linh kiện về trễ"],
        bg: "hcmc_trading_office",
        npc: LIU,
        call: true,
        hot: ["laptop", "board", "sample"],
        vocab: ["供应商", "零部件", "缺货", "延误", "替代材料", "影响"],
        mood: "concerned",
        note: ["会影响……吗？有没有替代…… asks for impact and options in one breath.", "会影响……吗？有没有替代…… hỏi tác động và phương án trong một câu."],
        t: [
          [
            [
              ["小林，不好意思，电机供应商那边缺货，这批电机要延误一个星期。", "Xiao Lin, sorry: the motor supplier is out of stock, so this batch will be a week late.", "Tiểu Lâm, xin lỗi, bên nhà cung cấp động cơ hết hàng, lô động cơ này trễ một tuần."],
              ["李工在找，有一家的电机参数一样，正在测试。", "李工 is looking; one supplier has identical specs and it's being tested.", "Kỹ sư Lý đang tìm, có một nhà có động cơ thông số giống hệt, đang thử nghiệm."],
              [
                ["延误一个星期会影响交期吗？有没有替代的电机？", "Will a week's delay hit the delivery date? Is there a substitute motor?", "Trễ một tuần có ảnh hưởng thời hạn giao không? Có động cơ thay thế không?"],
                ["为什么会缺货？什么时候能到？", "Why the shortage? When will they arrive?", "Sao lại hết hàng? Khi nào về được?"],
              ],
            ],
            [
              ["电机到货延误了，我们也很着急。您看怎么办？", "The motors are delayed and we're worried too. What do you suggest?", "Động cơ về trễ, chúng tôi cũng sốt ruột. Anh/chị thấy làm sao?"],
              ["好，我马上让李工准备测试数据。", "OK, I'll have 李工 prepare test data now.", "Được, tôi bảo kỹ sư Lý chuẩn bị số liệu thử ngay."],
              [
                ["替代材料可以考虑，但是一定要先测试。", "A substitute is possible, but it must be tested first.", "Có thể cân nhắc vật liệu thay thế, nhưng nhất định phải thử trước."],
                ["请先告诉我对交期的影响有多大。", "First tell me how big the impact on delivery is.", "Nhờ chị báo trước ảnh hưởng tới thời hạn giao lớn cỡ nào."],
              ],
            ],
            [
              ["坏消息：电机缺货，要晚七天。其他零部件都到了。", "Bad news: motors are short, seven days late. All other parts are in.", "Tin xấu: động cơ thiếu hàng, trễ bảy ngày. Các linh kiện khác đều về rồi."],
              ["对，张主管说可以先做别的。", "Right, 张主管 says other work can go first.", "Đúng, quản đốc Trương nói có thể làm việc khác trước."],
              [
                ["其他零部件到了，那能不能先做不需要电机的部分？", "If the rest is in, can you start on the parts that don't need motors?", "Linh kiện khác về rồi, vậy làm trước những phần không cần động cơ được không?"],
                ["七天太长了，我们要想办法。", "Seven days is too long; we need a plan.", "Bảy ngày lâu quá, mình phải nghĩ cách."],
              ],
            ],
          ],
          [
            [
              ["李工说替代电机的噪音是四十四分贝。你们要看测试报告吗？", "李工 says the substitute motor runs at 44 dB. Do you want the test report?", "Kỹ sư Lý nói động cơ thay thế độ ồn 44 dB. Anh/chị có muốn xem báo cáo thử không?"],
              ["好，今天下午发给你。", "OK, this afternoon.", "Được, chiều nay gửi."],
              [
                ["要，还要寿命测试的结果。", "Yes, plus the life-test results.", "Có, cả kết quả thử tuổi thọ nữa."],
                ["要，没看到报告我们不能批准。", "Yes; we can't approve without it.", "Có, chưa xem báo cáo chúng tôi không duyệt được."],
              ],
            ],
            [
              ["这件事要不要告诉陈经理？", "Should Manager Chen be told about this?", "Việc này có cần báo trưởng phòng Trần không?"],
              ["好，有什么需要我配合的告诉我。", "OK, tell me whatever you need from me.", "Được, cần tôi phối hợp gì cứ nói."],
              [
                ["要，我先了解清楚，再写个情况说明给他。", "Yes; I'll get the facts, then write him a summary.", "Có, tôi tìm hiểu rõ trước rồi viết bản tường trình cho anh ấy."],
                ["我会通知他，但是我先想好解决方案。", "I will, once I've a solution ready.", "Tôi sẽ báo, nhưng nghĩ xong phương án trước."],
              ],
            ],
            [
              ["以后电机我们会多备一点库存。您觉得呢？", "We'll keep more motors in stock from now on. What do you think?", "Sau này động cơ chúng tôi sẽ dự trữ nhiều hơn. Anh/chị thấy sao?"],
              ["好，我跟王总说。", "OK, I'll tell Mr Wang.", "Được, tôi nói với Vương tổng."],
              [
                ["很好，关键零部件最好有两家供应商。", "Good; key parts ideally have two suppliers.", "Tốt lắm, linh kiện quan trọng tốt nhất có hai nhà cung cấp."],
                ["对，有库存就不怕延误。", "Yes, stock protects against delays.", "Đúng, có tồn kho thì không sợ trễ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e6",
        title: ["调整排产保障交期", "Adjusting the production plan", "Điều chỉnh lịch sản xuất để giữ hạn giao"],
        bg: "dongguan_assembly_workshop",
        npc: ZHANG,
        hot: ["kanban", "housing", "base"],
        vocab: ["调整", "协调", "重新安排", "进度", "解决方案", "通知"],
        mood: "concerned",
        prop: { type: "production_gantt_tracker", prompt: ["The motors are 7 days late. Choose a re-sequenced plan that protects delivery without skipping a quality step.", "Động cơ trễ 7 ngày. Chọn cách xếp lại lịch giữ được hạn giao mà không bỏ bước chất lượng nào."], goal: { mode: "shortage" } },
        note: ["我建议… then the consequence (只晚两天): a solution with its cost.", "我建议… rồi hệ quả (chỉ trễ hai ngày): phương án kèm cái giá của nó."],
        t: [
          [
            [
              ["电机晚七天，排产要重新安排。你有什么解决方案？", "The motors are seven days late; the schedule needs re-planning. What's your solution?", "Động cơ trễ bảy ngày, lịch sản xuất phải xếp lại. Anh/chị có phương án gì?"],
              ["这个方案好，我协调一下工人，明天开始。", "Good plan. I'll coordinate the workers; we start tomorrow.", "Phương án này hay, tôi điều phối công nhân, mai bắt đầu."],
              [
                ["我建议{dish}。", "I suggest: {dish}.", "Tôi đề xuất {dish}."],
                ["我们跳过测试，直接包装，可以吗？", "Could we skip testing and pack straight away?", "Mình bỏ qua kiểm thử, đóng gói luôn được không?"],
              ],
            ],
            [
              ["外壳和底座已经做好了，就等电机。你说先做什么？", "Housings and bases are done; we're just waiting for motors. What should go first?", "Vỏ và đế làm xong rồi, chỉ chờ động cơ. Anh/chị nói làm gì trước?"],
              ["对，等电机一到，一天就能总装完。", "Right, once the motors land, final assembly takes a day.", "Đúng, động cơ về là một ngày lắp tổng xong."],
              [
                ["先把外壳和底座装好，包装也先印出来。", "Pre-assemble housings and bases, and print the packaging now.", "Lắp sẵn vỏ và đế, bao bì cũng in trước."],
                ["先做不用电机的部分，节省时间。", "Do the motor-free work first to save time.", "Làm trước phần không cần động cơ để tiết kiệm thời gian."],
              ],
            ],
            [
              ["我们有三个办法：等、重新安排、或者少做一步测试。你选哪个？", "Three options: wait, re-sequence, or drop a test step. Which?", "Có ba cách: chờ, xếp lại, hoặc bỏ một bước kiểm thử. Anh/chị chọn cách nào?"],
              ["明白，测试一步都不能少。", "Understood, not one test step gets dropped.", "Hiểu rồi, kiểm thử không được bỏ bước nào."],
              [
                ["重新安排，测试绝对不能少。", "Re-sequence. Testing can never be cut.", "Xếp lại lịch, kiểm thử tuyệt đối không được bớt."],
                ["重新安排进度，只晚两天可以接受。", "Re-sequence; two days late is acceptable.", "Xếp lại tiến độ, chỉ trễ hai ngày thì chấp nhận được."],
              ],
            ],
          ],
          [
            [
              ["新的进度，你要通知谁？", "Whom do you need to notify about the new schedule?", "Tiến độ mới anh/chị phải báo cho ai?"],
              ["好，大家知道了才好配合。", "Good, everyone can coordinate once they know.", "Tốt, mọi người biết thì mới phối hợp được."],
              [
                ["通知陈经理和阿明，阿明要改订船的时间。", "Manager Chen and 阿明; 阿明 has to rebook the ship.", "Báo trưởng phòng Trần và A Minh, A Minh phải đổi lịch đặt tàu."],
                ["先通知陈经理，再告诉越南的仓库。", "Manager Chen first, then the Vietnam warehouse.", "Báo trưởng phòng Trần trước, rồi báo kho bên Việt Nam."],
              ],
            ],
            [
              ["晚两天，越南那边会有问题吗？", "Two days late: any problem on the Vietnam side?", "Trễ hai ngày, phía Việt Nam có vấn đề gì không?"],
              ["那就好，我们一起盯紧。", "Good, let's keep a close eye together.", "Vậy tốt, mình cùng theo sát."],
              [
                ["问题不大，我们原来留了五天时间。", "Not really; we'd built in five days of slack.", "Không lớn, ban đầu chúng tôi có để dư năm ngày."],
                ["没问题，客户的活动在下个月。", "None; the customer's promotion is next month.", "Không sao, chương trình của khách vào tháng sau."],
              ],
            ],
            [
              ["谢谢你理解，这次协调得很快。", "Thanks for understanding; this was coordinated quickly.", "Cảm ơn anh/chị thông cảm, lần này phối hợp rất nhanh."],
              ["说得对，合作就是这样。", "Exactly, that's what partnership is.", "Nói đúng, hợp tác là vậy."],
              [
                ["是大家一起想办法，谢谢张主管。", "We solved it together; thank you.", "Là mọi người cùng nghĩ cách, cảm ơn quản đốc Trương."],
                ["问题早说，就有时间解决。", "Raise problems early and there's time to fix them.", "Vấn đề nói sớm thì có thời gian giải quyết."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["生产跟进与质量检查", "Quality inspection and factory follow-up", "Theo dõi sản xuất và kiểm tra chất lượng"],
    summary: ["Mid-production photos don't quite match the sample, so 小林 goes to Dongguan, measures the line, finds loose buttons on several units, traces them with 赵经理 to inconsistent operator steps, re-inspects and agrees the final inspection plan.", "Ảnh sản xuất giữa kỳ không khớp hẳn với mẫu, 小林 xuống Đông Quản đo trên dây chuyền, phát hiện nhiều nút lỏng, cùng 赵经理 truy ra thao tác công nhân không đồng nhất, tái kiểm và chốt phương án kiểm tra cuối."],
    events: [
      {
        id: "e1",
        title: ["核对生产线中期照片视频", "The first production update", "Đối chiếu ảnh và video giữa kỳ"],
        bg: "hcmc_trading_office",
        npc: LIU,
        call: true,
        hot: ["laptop", "sample", "board"],
        vocab: ["生产照片", "视频", "设计", "变化", "核对", "确认"],
        mood: "explaining",
        note: ["…跟封样不太一样，是有变化吗？ points to the gap and asks, without accusing.", "…跟封样不太一样，是有变化吗？ chỉ ra chỗ lệch và hỏi, không buộc tội."],
        t: [
          [
            [
              ["生产照片和视频我都发过去了，组装已经完成一半。您看还可以吧？", "I've sent the production photos and video; assembly is half done. Looks all right?", "Ảnh và video sản xuất tôi gửi rồi, lắp ráp xong một nửa. Anh/chị thấy được chứ?"],
              ["您看得真仔细。我马上去车间核对。", "Sharp eyes. I'll go and check on the floor now.", "Anh/chị nhìn kỹ thật. Tôi xuống xưởng đối chiếu ngay."],
              [
                ["照片里控制面板的颜色跟封样不太一样，是设计有变化吗？", "In the photos the control panel colour differs from the sealed sample. Has the design changed?", "Trong ảnh màu bảng điều khiển hơi khác mẫu niêm phong, thiết kế có thay đổi à?"],
                ["进度不错，但是我想要更清楚的照片。", "Good progress, but I'd like clearer photos.", "Tiến độ tốt, nhưng tôi muốn ảnh rõ hơn."],
              ],
            ],
            [
              ["这是今天的视频，第三条线在组装您的订单。", "Here's today's video: line three is assembling your order.", "Đây là video hôm nay, dây chuyền số ba đang lắp đơn của anh/chị."],
              ["好的，我请张主管拍一张面板的近照。", "OK, I'll ask 张主管 for a close-up of the panel.", "Được, tôi nhờ quản đốc Trương chụp cận bảng điều khiển."],
              [
                ["谢谢。面板上的字好像变了，能核对一下吗？", "Thanks. The lettering on the panel looks different; can you check?", "Cảm ơn. Chữ trên bảng điều khiển hình như khác, kiểm tra lại được không?"],
                ["视频很清楚，按钮的位置跟样品一样吗？", "Clear video. Are the buttons where they are on the sample?", "Video rõ lắm, vị trí nút có giống mẫu không?"],
              ],
            ],
            [
              ["中期照片都在群里了。您有问题吗？", "The mid-production photos are in the group. Any questions?", "Ảnh giữa kỳ đều ở trong nhóm rồi. Anh/chị có câu hỏi gì không?"],
              ["我确认一下，可能是换了一批面板贴纸。", "Let me confirm; they may have switched panel-sticker batches.", "Để tôi xác nhận, có thể đã đổi một lô nhãn dán bảng điều khiển."],
              [
                ["有一个：面板是深灰色的，封样是浅灰色的。", "One: the panel is dark grey, the sealed sample light grey.", "Có một câu: bảng điều khiển màu xám đậm, mẫu niêm phong màu xám nhạt."],
                ["第四张照片的面板颜色不对，请确认。", "The panel colour in photo four looks wrong; please confirm.", "Màu bảng điều khiển ở ảnh thứ tư không đúng, nhờ chị xác nhận."],
              ],
            ],
          ],
          [
            [
              ["确认了：是贴纸供应商发错了颜色，已经换回来了。", "Confirmed: the sticker supplier sent the wrong colour; it's been switched back.", "Xác nhận rồi: nhà cung cấp nhãn gửi nhầm màu, đã đổi lại rồi."],
              ["好，我们会先检查已经装好的。", "OK, we'll check the ones already assembled first.", "Được, chúng tôi sẽ kiểm những cái đã lắp xong trước."],
              [
                ["谢谢。已经装好的那些怎么处理？", "Thanks. What about the units already assembled?", "Cảm ơn. Những cái đã lắp rồi xử lý thế nào?"],
                ["好的，下次换材料请先通知我们。", "OK; please tell us before changing materials next time.", "Được, lần sau đổi vật liệu nhờ báo chúng tôi trước."],
              ],
            ],
            [
              ["您下周要来工厂吗？我们可以安排现场看。", "Are you coming to the factory next week? We can arrange an on-site look.", "Tuần sau anh/chị có đến nhà máy không? Chúng tôi có thể sắp xếp xem tại chỗ."],
              ["好，我订好会议室。", "OK, I'll book the meeting room.", "Được, tôi đặt phòng họp."],
              [
                ["要来，我想亲自检查尺寸和颜色。", "Yes, I want to check size and colour myself.", "Có, tôi muốn tự kiểm tra kích thước và màu."],
                ["来，周二上午可以吗？", "Yes. Tuesday morning OK?", "Có, sáng thứ Ba được không?"],
              ],
            ],
            [
              ["以后照片我们会拍得更清楚，每个角度都拍。", "From now on we'll take clearer photos, from every angle.", "Sau này ảnh chúng tôi sẽ chụp rõ hơn, góc nào cũng chụp."],
              ["好的，照这个做。", "OK, will do.", "Được, làm như vậy."],
              [
                ["谢谢，最好旁边放一台封样对比。", "Thanks; ideally with the sealed sample beside it for comparison.", "Cảm ơn, tốt nhất để mẫu niêm phong bên cạnh để so."],
                ["好，面板和按钮请拍近一点。", "Good; close-ups of the panel and buttons please.", "Được, bảng điều khiển và nút bấm nhờ chụp gần hơn."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["赴东莞工厂现场巡检", "Returning to the factory", "Xuống nhà máy Đông Quản kiểm tra tại chỗ"],
        bg: "dongguan_assembly_workshop",
        npc: ZHANG,
        hot: ["housing", "panel", "line"],
        vocab: ["现场", "生产进度", "尺寸", "颜色", "包装", "检查"],
        note: ["Reporting measured numbers (公差内) is what makes an on-site check credible.", "Báo con số đo được (trong dung sai) làm cho việc kiểm tại chỗ đáng tin."],
        t: [
          [
            [
              ["欢迎您到现场来！生产进度百分之七十了。您想先检查什么？", "Welcome to the floor! We're seventy percent through. What do you want to check first?", "Chào mừng anh/chị xuống hiện trường! Tiến độ được 70% rồi. Anh/chị muốn kiểm gì trước?"],
              ["好，尺寸都在公差内，颜色也换回来了。", "Good: sizes within tolerance and the colour switched back.", "Tốt, kích thước đều trong dung sai, màu cũng đổi lại rồi."],
              [
                ["我先量尺寸，再对比颜色。外壳宽度是二十二厘米，没问题。", "Size first, then colour. Housing width is 22 cm: fine.", "Tôi đo kích thước trước rồi so màu. Chiều rộng vỏ 22 cm, không vấn đề."],
                ["先看面板的颜色，上次照片里有问题。", "The panel colour first; the photos showed an issue.", "Xem màu bảng điều khiển trước, lần trước trong ảnh có vấn đề."],
              ],
            ],
            [
              ["这是今天下线的产品。您可以随便抽几台检查。", "These came off the line today. Pick any few to check.", "Đây là sản phẩm hôm nay xuống chuyền. Anh/chị cứ chọn vài cái kiểm tra."],
              ["请随便拿，我们不怕检查。", "Take any; we're not afraid of checks.", "Cứ lấy tự nhiên, chúng tôi không sợ kiểm tra."],
              [
                ["好，我从不同的箱子里各拿一台。", "OK, one from each of several cartons.", "Được, tôi lấy mỗi thùng một cái."],
                ["我想看看颜色和包装是不是都对。", "I want to see if colour and packaging are right.", "Tôi muốn xem màu và bao bì có đúng hết không."],
              ],
            ],
            [
              ["您带了封样来吧？我们可以放在一起比。", "You brought the sealed sample? We can compare them side by side.", "Anh/chị mang mẫu niêm phong theo chứ? Mình để cạnh nhau so sánh."],
              ["对，跟封样一比就清楚了。", "Right, side by side with the sample it's obvious.", "Đúng, so với mẫu niêm phong là rõ ngay."],
              [
                ["带了。颜色一样了，尺寸也对。", "Yes. The colour matches now and the size is right.", "Mang rồi. Màu giống rồi, kích thước cũng đúng."],
                ["带了，包装上的越南语也要对比。", "Yes; let's compare the Vietnamese on the box too.", "Mang rồi, chữ tiếng Việt trên bao bì cũng phải so."],
              ],
            ],
          ],
          [
            [
              ["包装区在那边，彩盒已经印好了。您要看吗？", "The packing area's over there; the colour boxes are printed. Want to see?", "Khu đóng gói ở đằng kia, hộp màu in xong rồi. Anh/chị muốn xem không?"],
              ["好，有错我们马上改。", "OK, we'll fix any mistakes at once.", "Được, có sai chúng tôi sửa ngay."],
              [
                ["要，我检查一下越南语有没有错字。", "Yes, I'll check the Vietnamese for typos.", "Có, tôi kiểm xem tiếng Việt có lỗi chính tả không."],
                ["要看，条形码也要扫一下。", "Yes, and scan the barcodes too.", "Có, mã vạch cũng phải quét thử."],
              ],
            ],
            [
              ["今天的检查，您满意吗？", "Are you satisfied with today's check?", "Kiểm tra hôm nay anh/chị hài lòng không?"],
              ["谢谢，我们会继续保持。", "Thanks, we'll keep it up.", "Cảm ơn, chúng tôi sẽ tiếp tục giữ vững."],
              [
                ["尺寸和颜色都没问题，进度也正常。", "Size and colour are fine, and progress is normal.", "Kích thước và màu đều ổn, tiến độ cũng bình thường."],
                ["大部分满意，我再看看按钮。", "Mostly; let me look at the buttons too.", "Phần lớn hài lòng, để tôi xem thêm nút bấm."],
              ],
            ],
            [
              ["你们越南的仓库什么时候准备收货？", "When will your Vietnam warehouse be ready to receive?", "Kho bên Việt Nam khi nào sẵn sàng nhận hàng?"],
              ["好，我们按这个时间安排出货。", "OK, we'll plan shipping around that.", "Được, chúng tôi sắp xếp xuất hàng theo thời gian đó."],
              [
                ["月底以前都可以，阿明在安排。", "Any time before month-end; 阿明 is arranging it.", "Trước cuối tháng lúc nào cũng được, A Minh đang sắp xếp."],
                ["下个月初，仓库已经留了位置。", "Early next month; space is reserved.", "Đầu tháng sau, kho đã để sẵn chỗ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["发现批量按钮装配缺陷", "Discovering an assembly defect", "Phát hiện lỗi lắp nút hàng loạt"],
        bg: "dongguan_assembly_workshop",
        npc: HUANG,
        hot: ["panel", "line", "aisle"],
        vocab: ["装配", "松动", "缺陷", "异常", "样品", "差异"],
        mood: "concerned",
        note: ["Give the count (三十台里有四台) and the comparison (跟封样比): evidence, not impressions.", "Nêu con số (bốn trên ba mươi cái) và phép so (so với mẫu niêm phong): bằng chứng, không phải cảm giác."],
        t: [
          [
            [
              ["你在按什么？这些都检查过了啊。", "What are you pressing? These have all been checked.", "Cháu đang bấm gì thế? Mấy cái này kiểm rồi mà."],
              ["真的？我看看……是松了。这是装配缺陷。", "Really? Let me see... yes, loose. That's an assembly defect.", "Thật à? Để tôi xem… đúng là lỏng. Đây là lỗi lắp ráp."],
              [
                ["黄师傅，三十台里有四台按钮松动，跟封样比差异很明显。", "Out of thirty, four have loose buttons; against the sealed sample the difference is clear.", "Thầy Hoàng, ba mươi cái có bốn cái nút lỏng, so với mẫu niêm phong khác biệt rất rõ."],
                ["有几台的按钮好像有点松。", "A few buttons seem a bit loose.", "Có mấy cái nút hình như hơi lỏng."],
              ],
            ],
            [
              ["这批的装配有什么异常吗？你说说看。", "Anything unusual about this batch's assembly? Tell me.", "Lô này lắp ráp có gì bất thường à? Cháu nói xem."],
              ["四台……这不是偶然。我们得查原因。", "Four... that's no accident. We have to find the cause.", "Bốn cái… không phải ngẫu nhiên. Phải tìm nguyên nhân."],
              [
                ["我抽了三十台，有四台按钮松动，跟样品不一样。", "I sampled thirty; four have loose buttons, unlike the sample.", "Cháu lấy ba mươi cái, bốn cái nút lỏng, không giống mẫu."],
                ["按钮的问题又出现了，有四台。", "The button problem is back: four units.", "Lỗi nút bấm lại xuất hiện, có bốn cái."],
              ],
            ],
            [
              ["封样的按钮很紧。生产出来的你觉得一样吗？", "The sealed sample's buttons are firm. Are the production ones the same?", "Nút của mẫu niêm phong rất chặt. Hàng sản xuất ra cháu thấy có giống không?"],
              ["是我们的问题，这几台先拿出来。", "It's on us. Pull these out first.", "Là lỗi của chúng tôi, mấy cái này lấy ra trước."],
              [
                ["不一样，有四台按下去会晃，这是缺陷。", "No: four wobble when pressed. That's a defect.", "Không giống, có bốn cái bấm xuống bị lắc, đây là khuyết tật."],
                ["大部分一样，但是有几台有差异。", "Most are, but a few differ.", "Phần lớn giống, nhưng có mấy cái khác."],
              ],
            ],
          ],
          [
            [
              ["这四台先放到不合格品区。剩下的怎么办？", "These four go to the reject area. What about the rest?", "Bốn cái này để khu hàng không đạt trước. Số còn lại thì sao?"],
              ["对，这批全检，一个都不能放过。", "Right, check this whole batch; let nothing through.", "Đúng, lô này kiểm toàn bộ, không bỏ sót cái nào."],
              [
                ["这一批要全检按钮，不能只抽检了。", "Check every button in this batch; sampling isn't enough now.", "Lô này phải kiểm toàn bộ nút, không chỉ kiểm xác suất nữa."],
                ["剩下的也要检查，我们一起看。", "Check the rest too; let's do it together.", "Số còn lại cũng phải kiểm, mình cùng xem."],
              ],
            ],
            [
              ["你觉得是零件的问题还是工人的问题？", "Do you think it's the parts or the workers?", "Cháu nghĩ là do linh kiện hay do công nhân?"],
              ["有道理，请赵经理来查记录。", "Fair point. Let's get Manager Zhao to check the records.", "Có lý, mời trưởng phòng Triệu đến xem hồ sơ."],
              [
                ["还不知道，要看检查记录才能判断。", "Not sure yet; we need the check records to judge.", "Chưa biết ạ, phải xem hồ sơ kiểm tra mới phán đoán được."],
                ["零件一样，可能是装配的方法不一样。", "Same parts; maybe the method differs.", "Linh kiện như nhau, có thể cách lắp khác nhau."],
              ],
            ],
            [
              ["你发现得早，要是到了越南就麻烦了。", "You caught it early; in Vietnam it would've been a mess.", "Cháu phát hiện sớm, đến Việt Nam rồi thì phiền lắm."],
              ["好，我们一起把问题解决。", "Right, let's solve it together.", "Được, mình cùng giải quyết vấn đề."],
              [
                ["是啊，所以现场检查很重要。", "Yes, that's why on-site checks matter.", "Đúng vậy, nên kiểm tra tại chỗ rất quan trọng."],
                ["我们现在发现，还有时间改。", "Finding it now leaves time to fix it.", "Mình phát hiện bây giờ thì còn thời gian sửa."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["分析操作流程根本原因", "Discussing the root cause", "Phân tích nguyên nhân gốc trong quy trình"],
        bg: "dongguan_qc_testing_lab",
        npc: ZHAO,
        hot: ["report", "chart", "tester"],
        vocab: ["根本原因", "操作流程", "培训", "检查记录", "预防", "改进"],
        mood: "analytical",
        note: ["根本原因是… + 预防 shifts from blame to a fix that sticks.", "根本原因是… kèm 预防 chuyển từ đổ lỗi sang cách sửa bền vững."],
        t: [
          [
            [
              ["检查记录我们看了。四台松动的都是晚班装的。你觉得根本原因是什么？", "We've read the check records. All four loose units were built on the night shift. What's the root cause, in your view?", "Chúng tôi xem hồ sơ kiểm tra rồi. Bốn cái lỏng đều do ca tối lắp. Theo anh/chị nguyên nhân gốc là gì?"],
              ["对。我们会重新培训，再在操作流程里加一步按压检查。", "Yes. We'll retrain, and add a press check to the procedure.", "Đúng. Chúng tôi sẽ đào tạo lại, thêm một bước bấm kiểm tra vào quy trình thao tác."],
              [
                ["根本原因是晚班的操作流程不一样，没有按标准压紧卡扣。", "The root cause: the night shift's procedure differs; they don't press the clips to standard.", "Nguyên nhân gốc là quy trình thao tác của ca tối khác, không ép khóa gài theo tiêu chuẩn."],
                ["是不是晚班的工人太累了？", "Maybe the night-shift workers are too tired?", "Có phải công nhân ca tối mệt quá không?"],
              ],
            ],
            [
              ["白班和晚班用的零件一样，设备也一样。差别在哪里？", "Day and night shifts use the same parts and machines. Where's the difference?", "Ca ngày và ca tối dùng linh kiện như nhau, thiết bị cũng như nhau. Khác ở đâu?"],
              ["对，晚班有两个新工人没培训完。", "Right: two night-shift workers hadn't finished training.", "Đúng, ca tối có hai công nhân mới chưa đào tạo xong."],
              [
                ["差别在人和操作方法，可能晚班的培训不够。", "The people and method; maybe the night shift lacks training.", "Khác ở người và cách thao tác, có thể ca tối đào tạo chưa đủ."],
                ["是操作流程的问题，不是零件的问题。", "It's the procedure, not the parts.", "Là vấn đề quy trình thao tác, không phải linh kiện."],
              ],
            ],
            [
              ["这是两个班的检查记录。您看出什么了？", "Here are both shifts' check records. What do you see?", "Đây là hồ sơ kiểm tra của hai ca. Anh/chị thấy gì?"],
              ["您分析得对，问题就在这一步。", "You've analysed it right; that's the step.", "Anh/chị phân tích đúng, vấn đề nằm ở bước này."],
              [
                ["晚班的记录少了按压检查这一项。", "The night-shift record lacks the press-check item.", "Hồ sơ ca tối thiếu mục bấm kiểm tra."],
                ["白班每台都按了，晚班没有记录。", "Day shift pressed every unit; night shift has no record.", "Ca ngày cái nào cũng bấm, ca tối không có ghi chép."],
              ],
            ],
          ],
          [
            [
              ["改进措施我们想了两条：培训和加检查。您还有建议吗？", "We have two measures: training and an extra check. Any other suggestions?", "Biện pháp cải tiến chúng tôi nghĩ hai điều: đào tạo và thêm kiểm tra. Anh/chị còn đề xuất gì không?"],
              ["很好，我加进去。", "Very good, I'll add it.", "Rất tốt, tôi thêm vào."],
              [
                ["建议把按压力度写进作业指导书，用来预防。", "Write the press force into the work instructions, to prevent recurrence.", "Đề xuất ghi lực ép vào hướng dẫn thao tác để phòng ngừa."],
                ["每个班都要有记录，我们每周看一次。", "Every shift keeps a record; we review weekly.", "Ca nào cũng phải có ghi chép, mỗi tuần chúng tôi xem một lần."],
              ],
            ],
            [
              ["培训明天就做。您要不要参加？", "Training is tomorrow. Do you want to attend?", "Mai đào tạo luôn. Anh/chị có muốn tham gia không?"],
              ["欢迎，工人也能听听客户的要求。", "You're welcome; the workers can hear the customer's needs.", "Hoan nghênh, công nhân cũng được nghe yêu cầu của khách."],
              [
                ["要参加，我想看看新的操作流程。", "Yes, I'd like to see the new procedure.", "Có, tôi muốn xem quy trình thao tác mới."],
                ["我参加，也可以讲讲越南客户为什么在乎按钮。", "Yes, and I can explain why Vietnamese customers care about buttons.", "Tôi tham gia, cũng có thể nói vì sao khách Việt quan tâm nút bấm."],
              ],
            ],
            [
              ["这个问题，您会怎么跟陈经理汇报？", "How will you report this to Manager Chen?", "Vấn đề này anh/chị sẽ báo cáo trưởng phòng Trần thế nào?"],
              ["谢谢您客观地说明。", "Thank you for presenting it fairly.", "Cảm ơn anh/chị trình bày khách quan."],
              [
                ["我会说清楚原因、改进措施和预防办法。", "The cause, the corrective steps and the prevention.", "Tôi sẽ nói rõ nguyên nhân, biện pháp cải tiến và cách phòng ngừa."],
                ["问题找到了，工厂处理得很快。", "We found the problem and the factory acted fast.", "Đã tìm ra vấn đề, nhà máy xử lý rất nhanh."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["复检整改后的产品", "Rechecking the corrected products", "Tái kiểm sản phẩm sau khắc phục"],
        bg: "dongguan_qc_testing_lab",
        npc: ZHAO,
        hot: ["sample", "report", "bin"],
        vocab: ["整改", "复检", "纠正措施", "确认", "合格", "结果"],
        mood: "happy_delighted",
        note: ["复检结果… + 可以确认 closes the loop on a corrective action.", "复检结果… kèm 可以确认 khép lại vòng xử lý khắc phục."],
        t: [
          [
            [
              ["整改以后，我们全检了三百台。您来复检一下？", "After the fix we checked all 300. Will you re-inspect?", "Khắc phục xong chúng tôi đã kiểm toàn bộ ba trăm cái. Anh/chị tái kiểm nhé?"],
              ["好，那纠正措施就算完成了。", "Good, then the corrective action is closed.", "Tốt, vậy biện pháp khắc phục coi như hoàn thành."],
              [
                ["复检结果：我抽了五十台，按钮都很紧，全部合格，可以确认。", "Re-inspection: I sampled fifty; all buttons firm, all pass. Confirmed.", "Kết quả tái kiểm: tôi lấy năm mươi cái, nút đều chặt, tất cả đạt, có thể xác nhận."],
                ["我再抽几台看看。", "Let me sample a few more.", "Để tôi lấy thêm vài cái xem."],
              ],
            ],
            [
              ["四台返工的也修好了。您要单独看看吗？", "The four reworked units are fixed too. Want to see them separately?", "Bốn cái làm lại cũng sửa xong rồi. Anh/chị có muốn xem riêng không?"],
              ["好，返工记录也给您一份。", "OK, here's a copy of the rework record too.", "Được, hồ sơ làm lại cũng gửi anh/chị một bản."],
              [
                ["要看，返工的那四台我每台都检查。", "Yes, I'll check each of the four reworked units.", "Có, bốn cái làm lại tôi kiểm từng cái."],
                ["看一下，再对比封样。", "Yes, and compare them with the sealed sample.", "Xem một chút, rồi so với mẫu niêm phong."],
              ],
            ],
            [
              ["新流程用了三天，晚班的记录也齐了。结果怎么样？", "The new procedure has run three days; the night-shift records are complete. How's the result?", "Quy trình mới chạy được ba ngày, hồ sơ ca tối cũng đủ rồi. Kết quả thế nào?"],
              ["太好了，这次的整改有效。", "Excellent, the fix worked.", "Tuyệt quá, lần khắc phục này có hiệu quả."],
              [
                ["结果很好，复检没有发现松动。", "Very good; the re-inspection found no looseness.", "Kết quả rất tốt, tái kiểm không phát hiện lỏng."],
                ["记录很完整，产品也合格。", "Complete records and conforming products.", "Hồ sơ đầy đủ, sản phẩm cũng đạt."],
              ],
            ],
          ],
          [
            [
              ["复检报告我们今天签字。您要写什么意见？", "We'll sign the re-inspection report today. What comment will you add?", "Báo cáo tái kiểm hôm nay chúng tôi ký. Anh/chị ghi ý kiến gì?"],
              ["好，我们会坚持下去。", "Good, we'll stick with it.", "Được, chúng tôi sẽ duy trì."],
              [
                ["整改合格，同意继续生产，新流程要长期执行。", "Fix accepted; production may continue; the new procedure stays.", "Khắc phục đạt, đồng ý tiếp tục sản xuất, quy trình mới phải duy trì lâu dài."],
                ["同意，结果合格。", "Agreed; the result passes.", "Đồng ý, kết quả đạt."],
              ],
            ],
            [
              ["这次的问题会影响交期吗？", "Will this issue affect delivery?", "Lần này vấn đề có ảnh hưởng thời hạn giao không?"],
              ["那就好，我们按时出货。", "Good, we'll ship on time.", "Vậy tốt, chúng tôi xuất hàng đúng hạn."],
              [
                ["不会，我们只用了两天。", "No, it only took two days.", "Không, chúng ta chỉ mất hai ngày."],
                ["影响不大，还在计划的时间里。", "Barely; still within the plan.", "Ảnh hưởng không lớn, vẫn trong thời gian kế hoạch."],
              ],
            ],
            [
              ["您这次学到了什么？", "What did you learn this time?", "Lần này anh/chị học được gì?"],
              ["说得对，有记录才能追溯。", "Right, records make tracing possible.", "Nói đúng, có ghi chép mới truy được."],
              [
                ["检查记录很重要，没有记录就找不到原因。", "Check records matter; without them you can't find causes.", "Hồ sơ kiểm tra rất quan trọng, không có ghi chép thì không tìm được nguyên nhân."],
                ["复检要看结果，也要看流程。", "Re-inspection checks results and the process.", "Tái kiểm phải xem kết quả, cũng phải xem quy trình."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e6",
        title: ["确定出货前最终检验方案", "Preparing for final inspection", "Chốt phương án kiểm tra cuối trước khi xuất"],
        bg: "dongguan_conference_room",
        npc: ZHAO,
        hot: ["screen", "laptop", "contract"],
        vocab: ["出货检验", "检验标准", "抽样", "批次", "文件", "安排"],
        mood: "analytical",
        note: ["按……标准抽样 names the method, so both sides agree what 'pass' means.", "按……标准抽样 nêu phương pháp để hai bên thống nhất thế nào là 'đạt'."],
        t: [
          [
            [
              ["出货检验我们按AQL标准。三百台一个批次，您希望抽样多少台？", "We inspect to AQL. For one batch of 300, how many would you like sampled?", "Kiểm trước xuất chúng tôi theo tiêu chuẩn AQL. Một lô ba trăm cái, anh/chị muốn lấy mẫu bao nhiêu cái?"],
              ["好，五十台，按钮全检。我写进文件里。", "OK: fifty, buttons 100%. I'll put it in the document.", "Được, năm mươi cái, nút kiểm toàn bộ. Tôi ghi vào văn bản."],
              [
                ["按AQL二点五，抽样五十台，按钮那一项全检。", "AQL 2.5, sample fifty, and check every button.", "Theo AQL 2,5, lấy mẫu năm mươi cái, riêng nút bấm kiểm toàn bộ."],
                ["抽样多一点比较放心，三十台够吗？", "A larger sample is safer. Are thirty enough?", "Lấy mẫu nhiều hơn thì yên tâm, ba mươi cái đủ không?"],
              ],
            ],
            [
              ["检验标准分外观、功能、安全和包装。哪一项要特别注意？", "Standards cover appearance, function, safety and packaging. Which needs extra attention?", "Tiêu chuẩn kiểm tra gồm ngoại hình, chức năng, an toàn và bao bì. Hạng mục nào cần đặc biệt chú ý?"],
              ["好，按钮和说明书都加进检查表。", "OK, buttons and manuals go on the checklist.", "Được, nút bấm và sách hướng dẫn đều thêm vào bảng kiểm."],
              [
                ["按钮的装配和越南语说明书要特别注意。", "Button assembly and the Vietnamese manual.", "Lắp nút bấm và sách hướng dẫn tiếng Việt cần đặc biệt chú ý."],
                ["功能和安全最重要，包装也要看。", "Function and safety most; packaging too.", "Chức năng và an toàn quan trọng nhất, bao bì cũng phải xem."],
              ],
            ],
            [
              ["检验那天要准备哪些文件？", "Which documents should be ready on inspection day?", "Ngày kiểm tra phải chuẩn bị những văn bản nào?"],
              ["都准备好，那天直接签。", "All ready; we sign on the day.", "Chuẩn bị đủ, hôm đó ký luôn."],
              [
                ["检验标准、封样记录、复检报告和装箱单。", "The standard, the sealed-sample record, the re-inspection report and the packing list.", "Tiêu chuẩn kiểm tra, biên bản mẫu niêm phong, báo cáo tái kiểm và phiếu đóng gói."],
                ["检验表和这批的生产记录。", "The inspection form and this batch's production records.", "Biểu mẫu kiểm tra và hồ sơ sản xuất của lô này."],
              ],
            ],
          ],
          [
            [
              ["如果抽样里发现一台不合格，您希望怎么处理？", "If one sampled unit fails, how would you like it handled?", "Nếu trong mẫu phát hiện một cái không đạt, anh/chị muốn xử lý thế nào?"],
              ["明白，这个写进检验方案。", "Understood, that goes into the plan.", "Hiểu rồi, điều này ghi vào phương án kiểm tra."],
              [
                ["在标准里可以接受，但是那台要换掉，再看原因。", "Within AQL it's acceptable, but replace it and check why.", "Trong tiêu chuẩn thì chấp nhận được, nhưng cái đó phải thay và xem nguyên nhân."],
                ["超过标准就整批返工。", "Above the limit, the whole batch is reworked.", "Vượt tiêu chuẩn thì làm lại cả lô."],
              ],
            ],
            [
              ["检验安排在下周三，您能来吗？", "Inspection is next Wednesday. Can you come?", "Kiểm tra xếp vào thứ Tư tuần sau, anh/chị đến được không?"],
              ["好，我们九点开始。", "Good, we start at nine.", "Được, chín giờ bắt đầu."],
              [
                ["能来，我周二晚上到东莞。", "Yes, I'll reach Dongguan Tuesday night.", "Được, tối thứ Ba tôi đến Đông Quản."],
                ["可以，阿明也会线上参加。", "Yes, and 阿明 will join online.", "Được, A Minh cũng sẽ tham gia trực tuyến."],
              ],
            ],
            [
              ["这个方案，您需要陈经理批准吗？", "Does this plan need Manager Chen's approval?", "Phương án này có cần trưởng phòng Trần phê duyệt không?"],
              ["好，等您的确认。", "OK, awaiting your confirmation.", "Được, chờ anh/chị xác nhận."],
              [
                ["我先发给他看，今天下班前回复您。", "I'll send it to him and reply before close today.", "Tôi gửi anh ấy xem trước, trước khi tan làm hôm nay trả lời chị."],
                ["不用，这个项目我负责，我可以确认。", "No, I lead this project and can confirm.", "Không cần, dự án này tôi phụ trách, tôi xác nhận được."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["第一次发货到越南", "Preparing the first shipment to Vietnam", "Lô hàng đầu tiên sang Việt Nam"],
    summary: ["Final inspection with 赵经理, a missing Vietnamese manual caught before the cartons are sealed, freight and documents with 阿明, the container leaving Shenzhen and the first receiving inspection in Ho Chi Minh City.", "Kiểm tra cuối với 赵经理, phát hiện thiếu sách hướng dẫn tiếng Việt trước khi dán thùng, vận chuyển và chứng từ với 阿明, container rời Thâm Quyến và lần nhận hàng đầu tiên ở TP.HCM."],
    events: [
      {
        id: "e1",
        title: ["参与出货最终检验", "Final product inspection", "Tham gia kiểm tra cuối trước khi xuất"],
        bg: "dongguan_qc_testing_lab",
        npc: ZHAO,
        hot: ["bin", "report", "chart"],
        vocab: ["最终检验", "外观", "标签", "功能", "合格率", "不合格品"],
        note: ["Stating the 合格率 and what happened to the 不合格品 is a complete inspection verdict.", "Nêu tỷ lệ đạt và cách xử lý hàng không đạt là một kết luận kiểm tra đầy đủ."],
        t: [
          [
            [
              ["五十台抽样做完了。外观、标签、功能都检查了。结果您来说吧。", "The fifty-unit sample is done: appearance, labels and function. You give the result.", "Lấy mẫu năm mươi cái xong rồi. Ngoại hình, nhãn, chức năng đều kiểm. Kết quả anh/chị nói nhé."],
              ["对，在标准以内，这批可以出货。", "Right, within the standard; this batch can ship.", "Đúng, trong tiêu chuẩn, lô này có thể xuất."],
              [
                ["五十台里有一台标签贴歪，合格率百分之九十八，那台不合格品换掉。", "One of fifty has a crooked label: 98% pass rate; that reject gets replaced.", "Năm mươi cái có một cái dán nhãn lệch, tỷ lệ đạt 98%, cái không đạt đó thay đi."],
                ["都很好，只有一台标签有问题。", "All good, just one label issue.", "Đều tốt, chỉ một cái nhãn có vấn đề."],
              ],
            ],
            [
              ["最终检验的结果出来了。您同意出货吗？", "The final inspection results are in. Do you agree to ship?", "Có kết quả kiểm tra cuối rồi. Anh/chị đồng ý xuất hàng không?"],
              ["好，不合格品我们留下处理。", "OK, we'll keep and handle the reject.", "Được, hàng không đạt chúng tôi giữ lại xử lý."],
              [
                ["同意，合格率达到标准，不合格品不能装箱。", "Agreed: the pass rate meets the standard; rejects aren't packed.", "Đồng ý, tỷ lệ đạt đạt tiêu chuẩn, hàng không đạt không được đóng thùng."],
                ["同意，但是那台标签贴歪的要换。", "Agreed, but replace the one with the crooked label.", "Đồng ý, nhưng cái dán nhãn lệch phải thay."],
              ],
            ],
            [
              ["功能测试全部通过。外观上您还有意见吗？", "All function tests passed. Any comments on appearance?", "Kiểm thử chức năng đều đạt. Về ngoại hình anh/chị còn ý kiến gì không?"],
              ["看得真仔细，我们马上换。", "Sharp eyes; we'll replace it now.", "Nhìn kỹ thật, chúng tôi thay ngay."],
              [
                ["有一台外壳有划痕，放进不合格品箱。", "One housing is scratched; into the reject bin.", "Có một cái vỏ bị xước, để vào thùng hàng không đạt."],
                ["外观可以，标签要再看一遍。", "Appearance fine; labels need another look.", "Ngoại hình được, nhãn phải xem lại một lượt."],
              ],
            ],
          ],
          [
            [
              ["检验报告您签字吧。签完就安排装箱。", "Please sign the inspection report. Packing starts once it's signed.", "Anh/chị ký báo cáo kiểm tra nhé. Ký xong là sắp xếp đóng thùng."],
              ["好，报告复印一份给您。", "Good, here's a copy for you.", "Được, photo một bản báo cáo cho anh/chị."],
              [
                ["好，我签。尾款看到报告就付。", "OK, I'll sign. The balance gets paid once we see the report.", "Được, tôi ký. Xem báo cáo xong sẽ trả phần còn lại."],
                ["签好了，谢谢赵经理。", "Signed, thank you.", "Ký xong rồi, cảm ơn trưởng phòng Triệu."],
              ],
            ],
            [
              ["您觉得这次的质量跟样品比怎么样？", "How does this quality compare with the sample?", "Anh/chị thấy chất lượng lần này so với mẫu thế nào?"],
              ["谢谢，我们会保持。", "Thanks, we'll keep it that way.", "Cảm ơn, chúng tôi sẽ giữ vững."],
              [
                ["基本一样，整改以后按钮的问题没有了。", "Basically identical; no button issues since the fix.", "Về cơ bản giống, sau khắc phục không còn lỗi nút bấm."],
                ["跟封样一样，我们很满意。", "Same as the sealed sample; we're very satisfied.", "Giống mẫu niêm phong, chúng tôi rất hài lòng."],
              ],
            ],
            [
              ["装箱以前，您还要看包装吗？", "Do you want to see the packaging before packing?", "Trước khi đóng thùng anh/chị còn muốn xem bao bì không?"],
              ["好，张主管在仓库等您。", "OK, 张主管 is waiting for you in the warehouse.", "Được, quản đốc Trương đang chờ anh/chị ở kho."],
              [
                ["要看，我去仓库检查外箱和说明书。", "Yes, I'll check the cartons and manuals in the warehouse.", "Có, tôi xuống kho kiểm thùng ngoài và sách hướng dẫn."],
                ["要，包装是最后一步，不能大意。", "Yes; packaging is the last step, no slacking.", "Có, bao bì là bước cuối, không được lơ là."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["检查外箱唛头与越南语说明书", "Checking the packaging", "Kiểm tra mã thùng và sách hướng dẫn tiếng Việt"],
        bg: "dongguan_warehouse_loading",
        npc: ZHANG,
        hot: ["cartons", "list", "racks"],
        vocab: ["外箱", "内包装", "说明书", "标签", "数量", "包装要求"],
        mood: "surprised",
        note: ["Stop before sealing: 先别封箱 + the reason prevents a costly recall.", "Dừng trước khi dán: 先别封箱 kèm lý do tránh phải thu hồi tốn kém."],
        t: [
          [
            [
              ["外箱都打好了，六台一箱，跌落测试也做了。可以封箱了吧？", "The cartons are made up, six per box, drop-tested. Can we seal them?", "Thùng ngoài đóng xong, sáu cái một thùng, thử rơi cũng làm rồi. Dán thùng được chưa?"],
              ["哎呀，真的少了！幸好您发现了，我们马上补。", "Oh no, it really is missing! Lucky you spotted it; we'll add them now.", "Ôi, đúng là thiếu thật! May anh/chị phát hiện, chúng tôi bổ sung ngay."],
              [
                ["先别封箱！我开了一箱，里面没有越南语说明书。", "Don't seal yet! I opened one: there's no Vietnamese manual inside.", "Khoan dán thùng! Tôi mở một thùng, bên trong không có sách hướng dẫn tiếng Việt."],
                ["外箱很好，可以封了。", "The cartons are fine; go ahead.", "Thùng ngoài tốt rồi, dán được."],
              ],
            ],
            [
              ["内包装是泡沫加塑料袋。您检查一下数量和标签？", "Inner packaging is foam plus a plastic bag. Will you check the count and labels?", "Bao bì trong là xốp cộng túi nhựa. Anh/chị kiểm số lượng và nhãn nhé?"],
              ["说明书？我去问包装组……他们漏放了。", "The manual? Let me ask the packing team... they left it out.", "Sách hướng dẫn? Để tôi hỏi tổ đóng gói… họ để sót rồi."],
              [
                ["数量和标签都对，可是越南语说明书没有放进去。", "Count and labels are right, but the Vietnamese manual isn't in.", "Số lượng và nhãn đều đúng, nhưng sách hướng dẫn tiếng Việt chưa cho vào."],
                ["标签没问题，说明书在哪儿？", "Labels fine. Where's the manual?", "Nhãn không vấn đề, sách hướng dẫn đâu?"],
              ],
            ],
            [
              ["您看，外箱上的唛头都按您的要求印了。", "See, the shipping marks are printed as you asked.", "Anh/chị xem, mã ký hiệu trên thùng đều in theo yêu cầu."],
              ["对不起，是我们的疏忽。全部开箱补放。", "Sorry, our oversight. We'll open every box and add them.", "Xin lỗi, là sơ suất của chúng tôi. Mở hết thùng bổ sung."],
              [
                ["唛头对了，但是包装要求里的越南语说明书少了。", "The marks are right, but the required Vietnamese manual is missing.", "Mã ký hiệu đúng rồi, nhưng sách hướng dẫn tiếng Việt trong yêu cầu bao bì bị thiếu."],
                ["很好，不过我想开一箱看看里面。", "Good, but I'd like to open one and look inside.", "Tốt, nhưng tôi muốn mở một thùng xem bên trong."],
              ],
            ],
          ],
          [
            [
              ["补放说明书要半天。会不会影响装柜？", "Adding the manuals takes half a day. Will it affect container loading?", "Bổ sung sách hướng dẫn mất nửa ngày. Có ảnh hưởng đóng container không?"],
              ["好，我们加两个人，今天做完。", "OK, we'll add two people and finish today.", "Được, chúng tôi thêm hai người, hôm nay làm xong."],
              [
                ["不会，装柜是后天，今天补完就行。", "No, loading is the day after tomorrow; finish today.", "Không, đóng container là ngày kia, hôm nay bổ sung xong là được."],
                ["我问一下阿明，应该来得及。", "I'll ask 阿明; it should be fine.", "Tôi hỏi A Minh, chắc kịp."],
              ],
            ],
            [
              ["以后包装检查，您建议加什么？", "What do you suggest adding to packaging checks?", "Sau này kiểm bao bì anh/chị đề xuất thêm gì?"],
              ["好主意，我们做一张清单。", "Good idea, we'll make a checklist.", "Ý hay, chúng tôi làm một bảng danh mục."],
              [
                ["封箱前每箱开一个看看，说明书、标签、配件都对一下。", "Open one per carton before sealing: manual, labels, accessories.", "Trước khi dán mỗi thùng mở một cái xem, đối chiếu sách hướng dẫn, nhãn, phụ kiện."],
                ["做一张包装检查表，每一项都打勾。", "A packaging checklist, ticking every item.", "Làm một bảng kiểm bao bì, mục nào cũng đánh dấu."],
              ],
            ],
            [
              ["五十箱，三百台。数量您再点一下？", "Fifty cartons, three hundred units. Will you count again?", "Năm mươi thùng, ba trăm cái. Anh/chị đếm lại nhé?"],
              ["好，数量对了我们就封箱。", "Good, once the count's right we seal.", "Được, số lượng đúng thì chúng tôi dán thùng."],
              [
                ["我点过了，五十箱，每箱六台，没错。", "Counted: fifty cartons, six each. Correct.", "Tôi đếm rồi, năm mươi thùng, mỗi thùng sáu cái, đúng."],
                ["好，我按装箱单再点一遍。", "OK, I'll recount against the packing list.", "Được, tôi đếm lại theo phiếu đóng gói."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["协调货代与国际运输", "Arranging international logistics", "Phối hợp công ty giao nhận và vận chuyển quốc tế"],
        bg: "dongguan_warehouse_loading",
        npc: AMING,
        call: true,
        hot: ["container", "forklift", "cartons"],
        vocab: ["国际物流", "运输方式", "货代", "装运", "预计到达", "运输时间"],
        note: ["预计……到 asks for an ETA you can promise the warehouse.", "预计……到 hỏi ngày dự kiến đến để hứa với kho."],
        t: [
          [
            [
              ["小林，货代问运输方式：海运便宜，七天；陆运快，三天，但是贵很多。你觉得呢？", "Xiao Lin, the forwarder asks about the mode: sea is cheap, seven days; road is fast, three days, but much dearer. Your call?", "Tiểu Lâm, bên giao nhận hỏi phương thức vận chuyển: đường biển rẻ, bảy ngày; đường bộ nhanh, ba ngày nhưng đắt hơn nhiều. Cậu thấy sao?"],
              ["好，我订周五深圳的船。", "OK, I'll book Friday's sailing from Shenzhen.", "Được, mình đặt tàu thứ Sáu từ Thâm Quyến."],
              [
                ["海运吧，三百台不着急，预计下周五到胡志明市就行。", "Sea. Three hundred units aren't urgent; arriving in HCMC next Friday is fine.", "Đường biển đi, ba trăm cái không gấp, dự kiến thứ Sáu tuần sau đến TP.HCM là được."],
                ["陆运太贵了，选海运。", "Road's too expensive; sea.", "Đường bộ đắt quá, chọn đường biển."],
              ],
            ],
            [
              ["装运时间要定了。工厂哪天能把货送到港口？", "We need to fix the shipping date. When can the factory get goods to port?", "Phải chốt ngày giao hàng lên tàu. Hôm nào nhà máy đưa hàng ra cảng được?"],
              ["好，那周五的船来得及。", "Good, Friday's ship works then.", "Được, vậy kịp tàu thứ Sáu."],
              [
                ["后天装柜，周四可以到深圳港。", "Loading the day after tomorrow; at Shenzhen port Thursday.", "Ngày kia đóng container, thứ Năm đến cảng Thâm Quyến."],
                ["我跟张主管确认，应该是周四。", "I'll confirm with 张主管; probably Thursday.", "Mình xác nhận với quản đốc Trương, chắc là thứ Năm."],
              ],
            ],
            [
              ["国际物流这边我来安排。你在工厂要帮我确认什么？", "I'll arrange the international freight. What should you confirm for me at the factory?", "Bên vận chuyển quốc tế mình sắp xếp. Cậu ở nhà máy giúp mình xác nhận gì?"],
              ["对，货代要这些数字订舱位。", "Right, the forwarder needs those figures to book space.", "Đúng, bên giao nhận cần mấy số đó để đặt chỗ."],
              [
                ["我确认箱数、重量和体积，然后发给你。", "Carton count, weight and volume, then I'll send them.", "Mình xác nhận số thùng, trọng lượng và thể tích rồi gửi cậu."],
                ["装柜的时间和箱数，我今天发你。", "Loading time and carton count; you'll have them today.", "Thời gian đóng container và số thùng, hôm nay mình gửi."],
              ],
            ],
          ],
          [
            [
              ["五十箱用不了一个整柜，货代建议拼箱。你同意吗？", "Fifty cartons won't fill a container; the forwarder suggests consolidating. Agree?", "Năm mươi thùng không đầy một container, bên giao nhận đề xuất ghép hàng. Cậu đồng ý không?"],
              ["行，我去订。", "OK, I'll book it.", "Được, mình đi đặt."],
              [
                ["同意，拼箱便宜，运输时间多一两天没关系。", "Yes, consolidation is cheaper; a day or two more is fine.", "Đồng ý, ghép hàng rẻ hơn, thêm một hai ngày cũng không sao."],
                ["可以，但是要注意包装别压坏。", "Fine, but watch that nothing gets crushed.", "Được, nhưng phải chú ý bao bì đừng bị đè hỏng."],
              ],
            ],
            [
              ["越南那边清关，你觉得要准备多久？", "How long do you think Vietnamese customs clearance needs?", "Thông quan bên Việt Nam cậu nghĩ cần chuẩn bị bao lâu?"],
              ["好，单据我们这周就核对。", "OK, we'll check documents this week.", "Được, chứng từ tuần này mình đối chiếu."],
              [
                ["单据都对的话，两三天就能清关。", "With correct documents, two or three days.", "Chứng từ đúng hết thì hai ba ngày là thông quan."],
                ["要看单据，最好提前一周准备。", "Depends on documents; prepare a week ahead.", "Tùy chứng từ, tốt nhất chuẩn bị trước một tuần."],
              ],
            ],
            [
              ["到港以后，谁去仓库收货？", "After arrival, who receives at the warehouse?", "Hàng về cảng rồi ai ra kho nhận?"],
              ["好，到时候我们一起验收。", "Good, we'll inspect together then.", "Được, lúc đó mình cùng kiểm nhận."],
              [
                ["我回去以后跟你一起去，顺便做验收。", "I'll go with you when I'm back and do the receiving check.", "Mình về rồi đi cùng cậu, tiện thể kiểm nhận luôn."],
                ["仓库的人收，我们去检查。", "Warehouse staff receive; we inspect.", "Người của kho nhận, mình đi kiểm tra."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["核对商业发票与装箱单", "Preparing export documents", "Đối chiếu hóa đơn thương mại và phiếu đóng gói"],
        bg: "hcmc_trading_office",
        npc: AMING,
        hot: ["laptop", "map", "board"],
        vocab: ["商业发票", "装箱单", "报关", "清关", "单据", "核对"],
        mood: "analytical",
        prop: { type: "incoterm_export_doc_checker", prompt: ["Check the trial shipment's documents against the order (300 fans, 6 per carton, FOB Shenzhen): find the one that does not match.", "Đối chiếu chứng từ lô hàng thử với đơn (300 quạt, 6 cái/thùng, FOB Thâm Quyến): tìm chứng từ không khớp."], goal: { mode: "docs" } },
        note: ["…对不上 names a mismatch plainly; customs will catch it if you don't.", "…对不上 nói thẳng chỗ không khớp; hải quan sẽ phát hiện nếu bạn bỏ qua."],
        t: [
          [
            [
              ["工厂发来了单据：商业发票、装箱单、提单、原产地证书。清关以前我们要核对一遍。你看有问题吗？", "The factory sent the documents: invoice, packing list, B/L, certificate of origin. We check them before clearance. Any problems?", "Nhà máy gửi chứng từ rồi: hóa đơn thương mại, phiếu đóng gói, vận đơn, giấy chứng nhận xuất xứ. Trước khi thông quan phải đối chiếu một lượt. Cậu thấy có vấn đề gì không?"],
              ["好眼力！数量对不上，海关一定会扣货。我让工厂马上改。", "Good eye! A mismatch like that and customs would hold the goods. I'll get the factory to fix it now.", "Tinh mắt đấy! Số lượng không khớp là hải quan chắc chắn giữ hàng. Mình bảo nhà máy sửa ngay."],
              [
                ["有问题：{dish}。", "Yes, there's a problem: {dish}.", "Có vấn đề: {dish}."],
                ["都没问题，可以报关了。", "No problems; we can declare.", "Không vấn đề gì, khai báo được rồi."],
              ],
            ],
            [
              ["报关用的单据都在这儿。你先看哪一份？", "All the declaration documents are here. Which first?", "Chứng từ khai báo đều ở đây. Cậu xem bản nào trước?"],
              ["对，装箱单要跟发票一致。", "Right, the packing list must match the invoice.", "Đúng, phiếu đóng gói phải khớp với hóa đơn."],
              [
                ["先看装箱单：四十九箱，二百九十四台，跟发票不一致。", "The packing list first: 49 cartons, 294 units; it doesn't match the invoice.", "Xem phiếu đóng gói trước: 49 thùng, 294 cái, không khớp hóa đơn."],
                ["先核对商业发票和装箱单的数量。", "First the quantities on the invoice and packing list.", "Đối chiếu số lượng trên hóa đơn và phiếu đóng gói trước."],
              ],
            ],
            [
              ["原产地证书是Form E，海关编码是8414.51。这两个你确认了吗？", "The CO is Form E and the HS code is 8414.51. Have you confirmed those two?", "Giấy chứng nhận xuất xứ là Form E, mã HS là 8414.51. Hai cái này cậu xác nhận chưa?"],
              ["对，装箱单也得改，别的没问题。", "Right, the packing list needs fixing; the rest is fine.", "Đúng, phiếu đóng gói phải sửa, còn lại không vấn đề."],
              [
                ["这两个对，可是装箱单少了一箱，只写了二百九十四台。", "Those two are right, but the packing list is one carton short: 294 units.", "Hai cái đó đúng, nhưng phiếu đóng gói thiếu một thùng, chỉ ghi 294 cái."],
                ["确认了，Form E可以减关税。", "Confirmed; Form E cuts the duty.", "Xác nhận rồi, Form E giúp giảm thuế."],
              ],
            ],
          ],
          [
            [
              ["改好的装箱单来了：五十箱，三百台。还要核对什么？", "The corrected packing list is in: 50 cartons, 300 units. What else to check?", "Phiếu đóng gói sửa rồi: 50 thùng, 300 cái. Còn phải đối chiếu gì nữa?"],
              ["好，单据齐了就交给报关行。", "Good, once complete it goes to the customs broker.", "Được, chứng từ đủ thì giao cho đại lý hải quan."],
              [
                ["再看一下提单上的箱数和收货人。", "The B/L's carton count and consignee.", "Xem thêm số thùng và người nhận trên vận đơn."],
                ["毛重和净重也要跟发票对一下。", "Gross and net weight against the invoice too.", "Trọng lượng cả bì và tịnh cũng phải đối với hóa đơn."],
              ],
            ],
            [
              ["这次是FOB深圳，海运费是我们付。你知道为什么不选CIF吗？", "This is FOB Shenzhen; we pay the sea freight. Know why we didn't choose CIF?", "Lần này là FOB Thâm Quyến, cước biển mình trả. Cậu biết vì sao không chọn CIF không?"],
              ["对，自己订舱更可控。", "Right, booking ourselves gives more control.", "Đúng, tự đặt chỗ thì chủ động hơn."],
              [
                ["我们自己的货代更便宜，时间也好控制。", "Our own forwarder is cheaper and timing is easier to control.", "Bên giao nhận của mình rẻ hơn, thời gian cũng dễ kiểm soát."],
                ["FOB的话，运输我们自己安排。", "With FOB we arrange transport ourselves.", "FOB thì vận chuyển mình tự sắp xếp."],
              ],
            ],
            [
              ["这次单据的问题，你会怎么跟工厂说？", "How will you raise this document issue with the factory?", "Lỗi chứng từ lần này cậu sẽ nói với nhà máy thế nào?"],
              ["对，以后少出错。", "Right, fewer errors from now on.", "Đúng, sau này ít sai hơn."],
              [
                ["请他们出单据以前跟装箱记录核对一下。", "Ask them to check documents against the packing records before issuing.", "Nhờ họ đối chiếu với hồ sơ đóng thùng trước khi xuất chứng từ."],
                ["我会客气地提醒，给他们一张核对表。", "A polite reminder, plus a checklist.", "Mình sẽ nhắc khéo, gửi họ một bảng đối chiếu."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["货物装柜出货", "The shipment leaves China", "Đóng container và xuất hàng"],
        bg: "dongguan_warehouse_loading",
        npc: LIU,
        hot: ["container", "cartons", "list"],
        vocab: ["装货", "发运", "出货", "物流信息", "跟踪", "通知"],
        mood: "happy_delighted",
        note: ["…我马上通知… shows you close the loop with your own side.", "…我马上通知… cho thấy bạn khép vòng thông tin với phía mình."],
        t: [
          [
            [
              ["装货完成了，五十箱都上柜了！这是封条号码。下午就发运。", "Loading's done: all fifty cartons are in the container! Here's the seal number. It ships this afternoon.", "Đóng hàng xong rồi, năm mươi thùng đều lên container! Đây là số niêm phong. Chiều nay xuất đi."],
              ["我们也很开心！物流信息我每天发给您。", "We're happy too! I'll send you tracking info daily.", "Chúng tôi cũng rất vui! Thông tin vận chuyển ngày nào tôi cũng gửi."],
              [
                ["太好了！我马上通知胡志明市的仓库准备收货。", "Great! I'll tell the Ho Chi Minh City warehouse to get ready to receive.", "Tuyệt quá! Tôi báo ngay kho TP.HCM chuẩn bị nhận hàng."],
                ["谢谢，封条号码我拍下来了。", "Thanks, I've photographed the seal number.", "Cảm ơn, số niêm phong tôi chụp lại rồi."],
              ],
            ],
            [
              ["出货了！提单明天出来。您还需要什么？", "It's shipped! The B/L comes out tomorrow. Anything else you need?", "Xuất hàng rồi! Vận đơn mai có. Anh/chị còn cần gì không?"],
              ["好，我扫描好发给阿明。", "OK, I'll scan them for 阿明.", "Được, tôi scan gửi A Minh."],
              [
                ["请把提单和全套单据发给阿明，他要清关。", "Please send the B/L and the full set to 阿明 for clearance.", "Nhờ gửi vận đơn và bộ chứng từ đầy đủ cho A Minh để thông quan."],
                ["物流信息怎么跟踪？", "How do we track it?", "Theo dõi vận chuyển thế nào?"],
              ],
            ],
            [
              ["第一批货就这样出发了。心情怎么样？", "The first shipment's off. How do you feel?", "Lô hàng đầu tiên lên đường rồi. Tâm trạng thế nào?"],
              ["是啊，大家都努力了。", "Yes, everyone worked hard.", "Đúng vậy, mọi người đều cố gắng."],
              [
                ["很激动！从样品到出货，花了好几个月。", "Thrilled! Months from sample to shipment.", "Rất xúc động! Từ mẫu đến xuất hàng mất mấy tháng."],
                ["很开心，也有点紧张，希望顺利到达。", "Happy, a bit nervous; hope it arrives smoothly.", "Rất vui, cũng hơi hồi hộp, mong hàng đến suôn sẻ."],
              ],
            ],
          ],
          [
            [
              ["预计十天到胡志明市。到了以后，请告诉我们验收结果。", "About ten days to Ho Chi Minh City. Please tell us the receiving results.", "Dự kiến mười ngày đến TP.HCM. Đến rồi nhờ báo chúng tôi kết quả kiểm nhận."],
              ["谢谢，有问题我们一起解决。", "Thanks, we'll solve any problems together.", "Cảm ơn, có vấn đề mình cùng giải quyết."],
              [
                ["一定，验收完我写一份报告发给您。", "Definitely; I'll send a report after receiving.", "Chắc chắn, kiểm nhận xong tôi viết báo cáo gửi chị."],
                ["好的，有任何问题我都会反馈。", "Sure, I'll report any issue.", "Vâng, có vấn đề gì tôi đều phản hồi."],
              ],
            ],
            [
              ["王总说，等你们卖得好，再一起吃饭庆祝。", "Mr Wang says we'll celebrate over dinner once it sells well.", "Vương tổng nói đợi bán tốt rồi cùng ăn mừng."],
              ["哈哈，好，一言为定。", "Ha, it's a deal.", "Haha, được, nhất ngôn cửu đỉnh."],
              [
                ["好啊，希望下次是第二批订单的时候。", "Sure, hopefully with the second order.", "Vâng, mong lần sau là lúc đặt lô thứ hai."],
                ["谢谢王总，我们一定努力卖。", "Thanks to Mr Wang; we'll sell hard.", "Cảm ơn Vương tổng, chúng tôi nhất định cố gắng bán."],
              ],
            ],
            [
              ["跟踪号码我放在邮件里了。", "The tracking number is in the email.", "Mã theo dõi tôi để trong email rồi."],
              ["不客气，路上顺利！", "You're welcome; safe travels to it!", "Không có gì, chúc hàng đi suôn sẻ!"],
              [
                ["收到了，我每天都会看一下。", "Got it; I'll check daily.", "Nhận được rồi, ngày nào tôi cũng xem."],
                ["谢谢刘小姐，这几个月辛苦了。", "Thanks, Ms Liu; these months were hard work.", "Cảm ơn chị Lưu, mấy tháng nay vất vả rồi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e6",
        title: ["越南到货验收与包装改进总结", "Receiving feedback from Vietnam", "Kiểm nhận tại Việt Nam và tổng kết cải tiến bao bì"],
        bg: "hcmc_trading_office",
        npc: AMING,
        hot: ["sample", "board", "map"],
        vocab: ["到货", "验收", "包装破损", "反馈", "改进", "总结"],
        note: ["总结一下 + one improvement: a short, actionable wrap-up.", "总结一下 kèm một cải tiến: phần tổng kết ngắn, làm được ngay."],
        t: [
          [
            [
              ["货到了，清关很顺利。验收结果：三百台都好，就是有三箱外箱压坏了，里面一台的外壳有裂缝。", "The goods are in and clearance went smoothly. Receiving result: all 300 fine, except three crushed cartons and one cracked housing inside.", "Hàng về rồi, thông quan rất suôn sẻ. Kết quả kiểm nhận: ba trăm cái đều tốt, chỉ có ba thùng bị đè méo, bên trong một cái vỏ bị nứt."],
              ["好，我把照片整理一下，一起发给刘小姐。", "OK, I'll sort the photos and send them to Ms Liu with it.", "Được, mình sắp xếp ảnh rồi gửi cùng cho chị Lưu."],
              [
                ["总结一下：包装破损主要在角上，下次内包装要加厚泡沫。", "To sum up: the damage is mostly at the corners; next time, thicker inner foam.", "Tổng kết lại: bao bì hỏng chủ yếu ở góc, lần sau bao bì trong phải dùng xốp dày hơn."],
                ["只有一台坏了，问题不大。", "Only one broke; not a big deal.", "Chỉ hỏng một cái, không vấn đề lớn."],
              ],
            ],
            [
              ["验收做完了。你想怎么给工厂反馈？", "Receiving's done. How do you want to give the factory feedback?", "Kiểm nhận xong rồi. Cậu muốn phản hồi nhà máy thế nào?"],
              ["这样写很好，工厂容易改。", "Good; that's easy for the factory to act on.", "Viết vậy tốt lắm, nhà máy dễ sửa."],
              [
                ["写清楚数量、照片和原因，再提一个改进办法。", "Clear numbers, photos and cause, plus one improvement.", "Ghi rõ số lượng, ảnh và nguyên nhân, rồi đề xuất một cách cải tiến."],
                ["先感谢，再说包装破损的问题。", "Thank them first, then raise the packaging damage.", "Cảm ơn trước, rồi nói vấn đề bao bì hỏng."],
              ],
            ],
            [
              ["客户已经开始卖了，第一周卖了八十台！", "The customer's started selling: eighty units in week one!", "Khách bắt đầu bán rồi, tuần đầu bán được tám mươi cái!"],
              ["对，市场反馈好，下一批可以大一点。", "Right, good market feedback; the next batch can be bigger.", "Đúng, phản hồi thị trường tốt, lô sau có thể lớn hơn."],
              [
                ["太好了！这说明我们选的型号是对的。", "Great! It shows we picked the right model.", "Tuyệt quá! Chứng tỏ mẫu mình chọn là đúng."],
                ["真快！我们要准备第二批了吧。", "That's fast! Time to plan batch two.", "Nhanh thật! Mình phải chuẩn bị lô thứ hai rồi."],
              ],
            ],
          ],
          [
            [
              ["坏的那台怎么处理？", "What do we do with the broken one?", "Cái bị hỏng xử lý thế nào?"],
              ["行，我写进总结。", "OK, I'll put it in the wrap-up.", "Được, mình ghi vào tổng kết."],
              [
                ["请工厂下一批补一台，或者从尾款里扣。", "Have the factory add one to the next batch, or deduct it from the balance.", "Nhờ nhà máy bù một cái trong lô sau, hoặc trừ vào phần còn lại."],
                ["拍照留证据，跟工厂商量补发。", "Photograph it as evidence and agree a replacement.", "Chụp ảnh làm bằng chứng, bàn với nhà máy gửi bù."],
              ],
            ],
            [
              ["这次第一次出口，你最大的收获是什么？", "On this first export, what's your biggest takeaway?", "Lần xuất khẩu đầu tiên này, điều cậu thu hoạch lớn nhất là gì?"],
              ["说得好，细节决定成败。", "Well said: details decide everything.", "Nói hay lắm, chi tiết quyết định thành bại."],
              [
                ["每一步都要核对：样品、生产、包装、单据。", "Check every step: sample, production, packaging, documents.", "Bước nào cũng phải đối chiếu: mẫu, sản xuất, bao bì, chứng từ."],
                ["小问题不早发现，就会变成大问题。", "Small problems caught late become big ones.", "Vấn đề nhỏ không phát hiện sớm sẽ thành vấn đề lớn."],
              ],
            ],
            [
              ["总结报告你什么时候给陈经理？", "When will you give Manager Chen the wrap-up report?", "Báo cáo tổng kết khi nào cậu gửi trưởng phòng Trần?"],
              ["好，我把物流部分补上。", "OK, I'll add the logistics section.", "Được, mình bổ sung phần vận chuyển."],
              [
                ["明天上午，我会加上包装改进的建议。", "Tomorrow morning, with the packaging recommendations.", "Sáng mai, mình sẽ thêm đề xuất cải tiến bao bì."],
                ["今天写完，你帮我看看物流那部分。", "Today; could you review the logistics part?", "Hôm nay viết xong, cậu xem giúp phần vận chuyển nhé."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
