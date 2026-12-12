import type { ArcScenes } from "../author";
import { CHEN, LI, LIN, WANG, ZHANG, ZHAO } from "../world";

/**
 * HSK 6 · 供应商管理与复杂质量危机处理 (months 8–12). Strong Vietnamese sales bring a larger second
 * order and a second fan model; capacity, upstream motor and PCB suppliers, volume pricing and a
 * tighter technical agreement. Then motor-noise complaints, traced to unstable incoming motor lots,
 * contained, corrected and verified. Finally 林总's factory in Foshan is audited, scored against
 * Dongguan and qualified as a backup, and 小林 explains dual sourcing to 王总 openly.
 */
export const GD_HSK6: ArcScenes[] = [
  {
    id: "arc1",
    title: ["扩大生产规模", "Scaling up production", "Mở rộng quy mô sản xuất"],
    summary: ["The trial fans sold well. 小林 brings 王总 a much larger order and a second model, checks the line's real load with 张主管, the motor and PCB suppliers behind it with 李工, negotiates the volume price and writes measurable acceptance criteria into the agreement.", "Lô quạt thử bán rất chạy. 小林 mang tới cho 王总 một đơn lớn hơn nhiều cùng một mẫu thứ hai, kiểm tra tải thực của dây chuyền với 张主管, các nhà cung cấp động cơ và bo mạch phía sau với 李工, đàm phán giá theo số lượng và đưa tiêu chí nghiệm thu đo được vào thỏa thuận."],
    events: [
      {
        id: "e1",
        title: ["扩大采购规模与新增型号", "A larger purchase order", "Mở rộng quy mô mua và thêm mẫu mới"],
        bg: "dongguan_conference_room",
        npc: WANG,
        mood: "happy_delighted",
        hot: ["screen", "sample", "laptop"],
        vocab: ["扩大订单", "市场反馈", "采购需求", "销售表现", "产品系列"],
        note: ["Leading with sales data, then the ask, makes a bigger order sound like a plan rather than a hope.", "Mở đầu bằng số liệu bán hàng rồi mới đưa yêu cầu khiến đơn lớn hơn nghe như một kế hoạch chứ không phải mong muốn."],
        t: [
          [
            [
              ["小林，又见面了！听说那三百台风扇在胡志明市卖得不错？", "Xiao Lin, good to see you again! I hear those three hundred fans sold well in Ho Chi Minh City?", "Tiểu Lâm, lại gặp nhau rồi! Nghe nói ba trăm cái quạt đó bán ở TP.HCM khá chạy?"],
              ["三千台，再加一个新型号，这是对我们的信任。", "Three thousand plus a new model: that's real trust in us.", "Ba nghìn cái, thêm một mẫu mới, đó là sự tin tưởng dành cho chúng tôi."],
              [
                ["销售表现比预期好，一个月就卖完了。所以我们想扩大订单，这次采购三千台，再加一个落地扇型号。", "Sales beat expectations; they sold out in a month. So we want a bigger order: three thousand units, plus a floor-fan model.", "Doanh số tốt hơn dự kiến, một tháng là bán hết. Nên chúng tôi muốn tăng đơn: lần này mua ba nghìn cái, thêm một mẫu quạt đứng."],
                ["卖得还可以，我们想再订一些。", "They sold all right; we'd like to order some more.", "Bán cũng được, chúng tôi muốn đặt thêm một ít."],
              ],
            ],
            [
              ["王总上次就说过，越南市场有潜力。现在市场反馈怎么样？", "Mr Wang said last time that Vietnam had potential. What's the market feedback now?", "Lần trước Vương tổng đã nói thị trường Việt Nam có tiềm năng. Giờ phản hồi thị trường thế nào?"],
              ["好，产品系列扩大，我们的生产也要跟上。", "Good. If the range grows, our production has to keep up.", "Tốt, dòng sản phẩm mở rộng thì sản xuất của chúng tôi cũng phải theo kịp."],
              [
                ["市场反馈很好，客户说风扇安静、省电。很多门店希望我们把产品系列扩大到落地扇。", "Very good. Customers say the fan is quiet and economical, and many stores want us to extend the range to floor fans.", "Phản hồi rất tốt, khách nói quạt êm và tiết kiệm điện. Nhiều cửa hàng muốn chúng tôi mở rộng dòng sản phẩm sang quạt đứng."],
                ["反馈不错，就是包装还要再结实一点。", "Good, though the packaging should be a bit sturdier.", "Phản hồi khá tốt, chỉ là bao bì cần chắc hơn một chút."],
              ],
            ],
            [
              ["坐吧，喝杯茶。这次来东莞，你们有什么新的采购需求？", "Sit, have some tea. What new purchasing needs bring you to Dongguan this time?", "Ngồi đi, uống chén trà. Lần này tới Đông Quản, các anh/chị có nhu cầu mua mới gì?"],
              ["明白了。量大了，我们得重新排产。", "I see. With volume like that we'll need to reschedule.", "Hiểu rồi. Số lượng lớn thì chúng tôi phải xếp lịch sản xuất lại."],
              [
                ["根据上一批的销售表现，我们的采购需求扩大到三千台，同时增加一个新型号。", "Based on the last batch's sales, our need has grown to three thousand units, plus a new model.", "Dựa trên doanh số lô trước, nhu cầu mua của chúng tôi tăng lên ba nghìn cái, đồng thời thêm một mẫu mới."],
                ["我们想多订一点，型号可能也要加。", "We'd like to order more, maybe add a model.", "Chúng tôi muốn đặt nhiều hơn, có thể thêm mẫu."],
              ],
            ],
          ],
          [
            [
              ["三千台没问题。不过新型号要重新开模，你们能等多久？", "Three thousand is no problem. But the new model needs a new mould. How long can you wait?", "Ba nghìn cái không vấn đề. Nhưng mẫu mới phải làm khuôn mới, các anh/chị đợi được bao lâu?"],
              ["好，先把台扇排上，落地扇我们抓紧开模。", "Fine: desk fans first, and we'll hurry the floor-fan mould.", "Được, xếp quạt bàn trước, quạt đứng chúng tôi gấp rút làm khuôn."],
              [
                ["台扇三千台先生产，落地扇可以晚一个月，赶上旺季就行。", "Make the three thousand desk fans first; the floor fan can be a month later as long as it catches the peak season.", "Sản xuất ba nghìn quạt bàn trước, quạt đứng có thể trễ một tháng, kịp mùa cao điểm là được."],
                ["最好一起交货，我们回去再商量。", "Ideally together; we'll discuss it back home.", "Tốt nhất giao cùng lúc, chúng tôi về bàn lại."],
              ],
            ],
            [
              ["订单扩大了，你们对质量的要求会不会也更高？", "With a bigger order, will your quality requirements go up too?", "Đơn lớn hơn, yêu cầu chất lượng của các anh/chị có cao hơn không?"],
              ["应该的。量越大，标准越要写清楚。", "Quite right. The bigger the volume, the clearer the standard must be.", "Nên thế. Số lượng càng lớn, tiêu chuẩn càng phải ghi rõ."],
              [
                ["会的。三千台的话，我们希望把验收标准写进合同，每一批都按标准检验。", "Yes. At three thousand we'd like the acceptance criteria in the contract, every batch inspected to them.", "Có ạ. Với ba nghìn cái, chúng tôi muốn ghi tiêu chí nghiệm thu vào hợp đồng, mỗi lô đều kiểm theo đó."],
                ["标准跟上次一样就行。", "Same standard as last time is fine.", "Tiêu chuẩn như lần trước là được."],
              ],
            ],
            [
              ["你们老板放心让你来谈这么大的订单？", "Your boss is happy for you to negotiate an order this size?", "Sếp các anh/chị yên tâm để anh/chị tới bàn đơn lớn thế này à?"],
              ["哈哈，看得出来，你进步很快。", "Ha, I can tell. You've come a long way fast.", "Haha, nhìn là biết, anh/chị tiến bộ nhanh lắm."],
              [
                ["陈经理会最后确认，但采购需求和数据都是我整理的。", "Mr Chen gives final sign-off, but the purchasing needs and data are mine.", "Anh Trần sẽ xác nhận cuối, nhưng nhu cầu mua và số liệu đều do tôi tổng hợp."],
                ["陈经理在越南，我先跟您谈。", "Mr Chen is in Vietnam; I'll talk to you first.", "Anh Trần ở Việt Nam, tôi bàn với anh trước."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["评估设备利用率与排产负荷", "Evaluating production capacity", "Đánh giá hiệu suất thiết bị và tải sản xuất"],
        bg: "dongguan_assembly_workshop",
        npc: ZHANG,
        hot: ["kanban", "line", "machine"],
        vocab: ["产能评估", "设备利用率", "人员配置", "排产", "订单负荷"],
        note: ["Asking for utilisation and the other customers' load tests whether the promised capacity is real.", "Hỏi hiệu suất thiết bị và tải đơn của khách khác là cách kiểm tra công suất hứa có thật không."],
        t: [
          [
            [
              ["三千台，我们算过了，一条线大概十天。您还想了解什么？", "Three thousand: we reckon about ten days on one line. What else would you like to know?", "Ba nghìn cái, chúng tôi tính rồi, một dây chuyền khoảng mười ngày. Anh/chị còn muốn biết gì?"],
              ["注塑机现在用到百分之八十五，剩下的够你们用。", "The moulding machines run at 85% now; the rest is enough for you.", "Máy ép nhựa đang chạy tám mươi lăm phần trăm, phần còn lại đủ cho các anh/chị."],
              [
                ["我想做一个产能评估：现在设备利用率是多少？别的客户的订单负荷大不大？", "I'd like a capacity assessment: what's equipment utilisation now, and how heavy is the other customers' load?", "Tôi muốn đánh giá công suất: hiệu suất thiết bị hiện là bao nhiêu? Tải đơn của khách khác có nặng không?"],
                ["十天可以，工人够吗？", "Ten days is fine. Enough workers?", "Mười ngày được, công nhân có đủ không?"],
              ],
            ],
            [
              ["这是下个季度的排产表。旺季的时候，我们七条线都很满。", "Here's next quarter's schedule. In peak season all seven lines are full.", "Đây là lịch sản xuất quý sau. Mùa cao điểm, bảy dây chuyền đều rất kín."],
              ["人员配置我们会提前招临时工。", "On staffing, we'll hire temps in advance.", "Về bố trí nhân sự chúng tôi sẽ tuyển công nhân thời vụ trước."],
              [
                ["订单负荷这么高，旺季的人员配置够不够？会不会影响我们的排产？", "With that load, is peak-season staffing enough? Could it hit our slot?", "Tải đơn cao thế, bố trí nhân sự mùa cao điểm có đủ không? Có ảnh hưởng lịch sản xuất của chúng tôi không?"],
                ["满的话，我们能不能早一点下单？", "If it's full, can we order earlier?", "Nếu kín thì chúng tôi đặt sớm hơn được không?"],
              ],
            ],
            [
              ["您上次看过我们的生产线。这次量大了三倍，您最担心哪方面？", "You've seen our line before. The volume's up threefold; what worries you most?", "Lần trước anh/chị đã xem dây chuyền của chúng tôi. Lần này số lượng gấp ba, anh/chị lo nhất mặt nào?"],
              ["数据我下午整理好发给您。", "I'll compile the data and send it this afternoon.", "Chiều nay tôi tổng hợp số liệu gửi anh/chị."],
              [
                ["我最担心设备利用率太高，没有余量。能给我看一下最近三个月的数据吗？", "That utilisation is too high to leave headroom. Could I see the last three months' figures?", "Tôi lo nhất là hiệu suất thiết bị quá cao, không còn dư. Cho tôi xem số liệu ba tháng gần nhất được không?"],
                ["我担心质量，量大了容易出问题。", "Quality: problems come with volume.", "Tôi lo chất lượng, số lượng lớn dễ có vấn đề."],
              ],
            ],
          ],
          [
            [
              ["如果别的客户突然加单，我们优先保证谁？这个您想过吗？", "If another customer suddenly adds orders, whose do we protect first? Have you thought about that?", "Nếu khách khác đột nhiên thêm đơn, chúng tôi ưu tiên ai? Anh/chị đã nghĩ tới chưa?"],
              ["可以，锁定排产要先付一部分定金。", "Fine; locking the slot needs part of the deposit up front.", "Được, chốt lịch sản xuất thì phải trả trước một phần tiền cọc."],
              [
                ["想过。我们希望在合同里锁定排产时间，这样别的订单不会挤掉我们。", "Yes. We'd like the slot locked in the contract so no other order can bump us.", "Nghĩ rồi. Chúng tôi muốn chốt thời gian sản xuất trong hợp đồng, như vậy đơn khác không chen được."],
                ["我们是老客户，应该先做我们的吧。", "We're a regular customer; surely we come first.", "Chúng tôi là khách quen, chắc phải làm cho chúng tôi trước chứ."],
              ],
            ],
            [
              ["设备利用率高，好处是成本低，坏处是没弹性。您怎么看？", "High utilisation means low cost but no slack. What's your view?", "Hiệu suất thiết bị cao thì chi phí thấp, nhưng không linh hoạt. Anh/chị thấy sao?"],
              ["有道理，留两天缓冲比较稳。", "Makes sense. Two days of buffer is safer.", "Có lý, chừa hai ngày dự phòng thì chắc hơn."],
              [
                ["我觉得要留余量。交期宁可多两天，也不要因为设备满了而延误。", "Leave headroom. I'd rather two extra days on the lead time than a delay because the machines are maxed.", "Tôi nghĩ phải chừa dư. Thời hạn giao thà thêm hai ngày, còn hơn bị trễ vì thiết bị kín."],
                ["成本低比较重要。", "Low cost matters more.", "Chi phí thấp quan trọng hơn."],
              ],
            ],
            [
              ["产能评估报告，您希望什么时候拿到？", "When do you want the capacity report?", "Anh/chị muốn nhận báo cáo đánh giá công suất khi nào?"],
              ["没问题，周五前发您邮箱。", "No problem, in your inbox before Friday.", "Không vấn đề, trước thứ sáu gửi vào email anh/chị."],
              [
                ["这周五以前吧，我要跟陈经理一起确认排产。", "Before this Friday. I need to confirm the schedule with Mr Chen.", "Trước thứ sáu tuần này nhé, tôi phải cùng anh Trần xác nhận lịch sản xuất."],
                ["越快越好。", "The sooner the better.", "Càng nhanh càng tốt."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["排查上游电机供应链瓶颈", "Reviewing component suppliers", "Rà soát điểm nghẽn chuỗi cung ứng động cơ"],
        bg: "shenzhen_rd_electronics_hub",
        npc: LI,
        mood: "technical",
        hot: ["pcb", "parts", "cabinet"],
        vocab: ["上游供应商", "核心零部件", "供应链", "瓶颈", "采购周期", "库存"],
        note: ["Asking where the bottleneck is, not just whether there is one, gets a concrete answer.", "Hỏi điểm nghẽn ở đâu, chứ không chỉ hỏi có hay không, sẽ nhận được câu trả lời cụ thể."],
        t: [
          [
            [
              ["这家深圳工厂给我们做电路板。三千台的话，核心零部件都要提前备。", "This Shenzhen plant makes our circuit boards. For three thousand units the core parts all have to be stocked early.", "Nhà máy Thâm Quyến này làm bo mạch cho chúng tôi. Ba nghìn cái thì linh kiện cốt lõi đều phải chuẩn bị trước."],
              ["电机。电机厂的采购周期是二十五天，比电路板长一倍。", "The motor. The motor plant's lead time is 25 days, twice the boards'.", "Động cơ. Chu kỳ mua của nhà máy động cơ là hai mươi lăm ngày, gấp đôi bo mạch."],
              [
                ["在整条供应链里，哪个上游供应商最可能成为瓶颈？", "Which upstream supplier in the chain is the likeliest bottleneck?", "Trong cả chuỗi cung ứng, nhà cung cấp đầu nguồn nào dễ thành điểm nghẽn nhất?"],
                ["电路板要多长时间？", "How long do the boards take?", "Bo mạch mất bao lâu?"],
              ],
            ],
            [
              ["电机和电路板是我们最重要的两个核心零部件，都是外面采购的。", "The motor and the board are our two key parts, and both are bought in.", "Động cơ và bo mạch là hai linh kiện cốt lõi quan trọng nhất, đều mua ngoài."],
              ["电机厂只有一家，这确实是风险。", "There's only one motor supplier: that is a real risk.", "Nhà máy động cơ chỉ có một, đó đúng là rủi ro."],
              [
                ["那上游供应商有几家？如果一家出问题，有没有备用的？", "How many upstream suppliers then? If one fails, is there a backup?", "Vậy nhà cung cấp đầu nguồn có mấy nhà? Nếu một nhà có vấn đề, có nhà dự phòng không?"],
                ["它们的质量都稳定吗？", "Is their quality stable?", "Chất lượng của họ có ổn định không?"],
              ],
            ],
            [
              ["您看这个仓库，这些都是电路板的库存，大概够两千台。", "Look at this store: all board stock, enough for about two thousand units.", "Anh/chị xem kho này, đều là bo mạch tồn kho, đủ khoảng hai nghìn cái."],
              ["对，剩下一千台的料，下周就得下单。", "Right; the material for the other thousand must be ordered next week.", "Đúng, vật tư cho một nghìn cái còn lại tuần sau phải đặt."],
              [
                ["库存够两千台，那还差一千台。按采购周期算，什么时候必须下单？", "Two thousand in stock leaves a thousand short. By the lead time, when must they be ordered?", "Tồn kho đủ hai nghìn, vậy còn thiếu một nghìn. Theo chu kỳ mua, khi nào phải đặt?"],
                ["两千台够了吧？", "Two thousand is enough, isn't it?", "Hai nghìn chắc đủ rồi nhỉ?"],
              ],
            ],
          ],
          [
            [
              ["电机采购周期长，你觉得我们应该怎么办？", "The motor lead time is long. What do you think we should do?", "Chu kỳ mua động cơ dài, anh/chị thấy chúng tôi nên làm gì?"],
              ["好主意，我回去跟王总说，先付电机厂一部分定金。", "Good idea. I'll tell Mr Wang to pay the motor plant part of a deposit.", "Ý hay, tôi về nói với Vương tổng trả trước cho nhà máy động cơ một phần cọc."],
              [
                ["合同签了以后马上给电机厂下单，再保持五百台的安全库存。", "Order motors the moment the contract's signed, and keep five hundred units of safety stock.", "Ký hợp đồng xong đặt nhà máy động cơ ngay, rồi giữ năm trăm cái tồn kho an toàn."],
                ["让电机厂快一点。", "Tell the motor plant to hurry.", "Bảo nhà máy động cơ nhanh lên."],
              ],
            ],
            [
              ["有的客户不关心上游，只看成品。你为什么要来深圳看？", "Some customers ignore upstream and only look at finished goods. Why come to Shenzhen?", "Có khách không quan tâm đầu nguồn, chỉ xem thành phẩm. Sao anh/chị lại tới Thâm Quyến xem?"],
              ["说得对，成品的问题，很多是从这里开始的。", "Quite right: many finished-goods problems start here.", "Nói đúng, nhiều vấn đề của thành phẩm bắt đầu từ đây."],
              [
                ["因为成品的交期和质量都取决于核心零部件，供应链上任何一个瓶颈都会影响我们。", "Because lead time and quality both depend on the core parts; any bottleneck in the chain affects us.", "Vì thời hạn giao và chất lượng thành phẩm đều phụ thuộc linh kiện cốt lõi, bất kỳ điểm nghẽn nào trong chuỗi cũng ảnh hưởng chúng tôi."],
                ["陈经理让我来的。", "Mr Chen sent me.", "Anh Trần bảo tôi tới."],
              ],
            ],
            [
              ["我这边可以每周给你发一次零部件库存表。需要吗？", "I can send you a parts stock sheet weekly. Want it?", "Bên tôi có thể mỗi tuần gửi anh/chị bảng tồn kho linh kiện. Cần không?"],
              ["行，每周一早上发。", "OK, every Monday morning.", "Được, sáng thứ hai hàng tuần gửi."],
              [
                ["太需要了，尤其是电机和电路板，这样我能提前发现瓶颈。", "Very much, especially motors and boards, so I can see a bottleneck coming.", "Rất cần, nhất là động cơ và bo mạch, như vậy tôi phát hiện điểm nghẽn sớm."],
                ["可以，有空就发。", "Sure, whenever you have time.", "Được, rảnh thì gửi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["谈判批量折扣与成本结构", "Negotiating the new price", "Đàm phán chiết khấu số lượng và cơ cấu chi phí"],
        bg: "dongguan_conference_room",
        npc: WANG,
        mood: "negotiating",
        hot: ["quote", "contract", "screen"],
        vocab: ["批量折扣", "议价", "成本结构", "利润空间", "报价条件", "竞争力"],
        note: ["Putting the volume, unit price and total in one breath shows you have done the arithmetic.", "Nói số lượng, đơn giá và tổng tiền trong một câu cho thấy bạn đã tự tính kỹ."],
        prop: { type: "quotation_moq_negotiator", prompt: ["Pick the quantity for the second order on the tier sheet and read the unit price and total.", "Chọn số lượng cho đơn thứ hai trên bảng giá bậc thang và đọc đơn giá và tổng tiền."], goal: { mode: "volume" } },
        t: [
          [
            [
              ["这是新的阶梯报价。三千台的批量折扣已经算进去了，您看看。", "Here's the new tiered quote, with the three-thousand-unit volume discount built in. Have a look.", "Đây là báo giá bậc thang mới. Chiết khấu số lượng cho ba nghìn cái đã tính vào rồi, anh/chị xem."],
              ["对，按三千台的报价条件算的。", "Yes, on the three-thousand-unit terms.", "Đúng, tính theo điều kiện báo giá ba nghìn cái."],
              [
                ["我们算了一下：{dish}。", "We worked it out: {dish}.", "Chúng tôi tính rồi: {dish}."],
                ["我看了，价格还是有点高。", "I've looked; it's still a bit high.", "Tôi xem rồi, giá vẫn hơi cao."],
              ],
            ],
            [
              ["量大了，价格可以谈。您先说说，这次打算订多少？", "With volume, price is negotiable. First, how many are you ordering this time?", "Số lượng lớn thì giá có thể bàn. Anh/chị nói trước, lần này định đặt bao nhiêu?"],
              ["行，就按这个档位来谈。", "Fine, we'll negotiate on that tier.", "Được, cứ bàn theo bậc này."],
              [
                ["我们这次订三千台，按这个档位单价是五十四块，总价十六万两千块。", "Three thousand units this time; at that tier the unit price is fifty-four, a total of 162,000.", "Lần này chúng tôi đặt ba nghìn cái, theo bậc này đơn giá năm mươi tư đồng, tổng cộng một trăm sáu mươi hai nghìn đồng."],
                ["越多越便宜吧？", "More means cheaper, right?", "Càng nhiều càng rẻ chứ?"],
              ],
            ],
            [
              ["报价单上有四个档位。您选哪个？", "There are four tiers on the sheet. Which one?", "Trên báo giá có bốn bậc. Anh/chị chọn bậc nào?"],
              ["好，数字清楚，我们接着谈条件。", "Good, the numbers are clear; on to the terms.", "Tốt, con số rõ ràng, chúng ta bàn tiếp điều kiện."],
              [
                ["选三千台那一档：每台五十四，一共十六万两千。", "The three-thousand tier: fifty-four each, 162,000 in all.", "Chọn bậc ba nghìn cái: mỗi cái năm mươi tư, tổng cộng một trăm sáu mươi hai nghìn."],
                ["选最便宜的那个。", "The cheapest one.", "Chọn cái rẻ nhất."],
              ],
            ],
          ],
          [
            [
              ["五十四块已经是很低的价格了，我们的利润空间不大。", "Fifty-four is already very low; our margin is thin.", "Năm mươi tư đồng đã rất thấp rồi, biên lợi nhuận của chúng tôi không lớn."],
              ["这样可以。付款条件改一下，价格不动。", "That works: change the payment terms, keep the price.", "Như vậy được. Đổi điều kiện thanh toán, giá giữ nguyên."],
              [
                ["我理解您的成本结构。价格不变的话，能不能把定金降到百分之二十？", "I understand your cost structure. If the price stays, could the deposit drop to twenty percent?", "Tôi hiểu cơ cấu chi phí của anh. Nếu giá không đổi, có thể giảm tiền cọc xuống hai mươi phần trăm không?"],
                ["再便宜两块吧。", "Two yuan cheaper, please.", "Rẻ thêm hai đồng đi."],
              ],
            ],
            [
              ["您也知道，佛山那边有工厂报价更低。我们的竞争力在质量。", "As you know, Foshan plants quote lower. Our edge is quality.", "Anh/chị cũng biết, bên Phật Sơn có nhà máy báo giá thấp hơn. Sức cạnh tranh của chúng tôi là chất lượng."],
              ["有道理，我们也希望长期做。", "Fair. We want this long-term too.", "Có lý, chúng tôi cũng muốn làm lâu dài."],
              [
                ["我们看重的正是质量和交付，所以才继续跟您合作。议价的目的是长期都有竞争力。", "Quality and delivery are exactly why we stay with you. We negotiate so both of us stay competitive long-term.", "Chúng tôi coi trọng chính chất lượng và giao hàng, nên mới tiếp tục hợp tác với anh. Mặc cả là để lâu dài đều có sức cạnh tranh."],
                ["那我们去佛山看看。", "Then we'll look at Foshan.", "Vậy chúng tôi đi Phật Sơn xem."],
              ],
            ],
            [
              ["如果明年订单还会增加，报价条件我们可以再优化。", "If orders grow again next year, we can improve the terms further.", "Nếu năm sau đơn còn tăng, điều kiện báo giá chúng tôi có thể tối ưu thêm."],
              ["好，那就这么说定了。", "Good, it's a deal.", "Tốt, vậy cứ thế chốt."],
              [
                ["那我们在合同里加一条：年采购量超过一万台，单价再降两块。", "Then let's add a clause: above ten thousand a year, the unit price drops another two.", "Vậy chúng ta thêm một điều vào hợp đồng: mua cả năm trên mười nghìn cái, đơn giá giảm thêm hai đồng."],
                ["明年再说吧。", "Let's talk next year.", "Năm sau tính."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["修订技术协议与验收标准", "Revising the production agreement", "Sửa thỏa thuận kỹ thuật và tiêu chí nghiệm thu"],
        bg: "dongguan_conference_room",
        npc: ZHAO,
        mood: "analytical",
        hot: ["contract", "screen", "sample"],
        vocab: ["技术协议", "验收标准", "交付期限", "合同条款", "明确", "修订"],
        note: ["Numbers (decibels, minutes, days) turn a vague promise into an acceptance criterion.", "Con số (decibel, phút, ngày) biến lời hứa mơ hồ thành tiêu chí nghiệm thu."],
        t: [
          [
            [
              ["技术协议上写的是“噪音小、质量好”。您觉得这样够吗？", "The technical agreement says 'quiet, good quality'. Is that enough?", "Thỏa thuận kỹ thuật ghi “ít ồn, chất lượng tốt”. Anh/chị thấy vậy đủ chưa?"],
              ["同意。能测量的标准，双方都不会有争议。", "Agreed. Measurable standards leave nothing to argue about.", "Đồng ý. Tiêu chuẩn đo được thì hai bên không tranh cãi."],
              [
                ["不够明确。我建议修订成可以测量的验收标准，比如噪音不超过四十八分贝。", "Not specific enough. I suggest measurable acceptance criteria, e.g. noise no more than 48 decibels.", "Chưa đủ rõ. Tôi đề nghị sửa thành tiêu chí nghiệm thu đo được, ví dụ độ ồn không quá bốn mươi tám decibel."],
                ["够了，大家都明白。", "Enough, everyone understands.", "Đủ rồi, mọi người đều hiểu."],
              ],
            ],
            [
              ["这批量大，验收标准要重新定。您希望加哪些条款？", "With this volume we must redo the acceptance criteria. Which clauses do you want?", "Lô này lớn, tiêu chí nghiệm thu phải định lại. Anh/chị muốn thêm điều khoản nào?"],
              ["这些都能测，我写进去。", "All measurable; I'll write them in.", "Những cái này đều đo được, tôi ghi vào."],
              [
                ["噪音、风量、按钮寿命，每一项都写明测试方法和合格数值。", "Noise, airflow and button life, each with its test method and pass value.", "Độ ồn, lưu lượng gió, tuổi thọ nút bấm, mỗi mục ghi rõ phương pháp thử và giá trị đạt."],
                ["跟上次差不多，加一点就行。", "About like last time, with a bit added.", "Gần như lần trước, thêm chút là được."],
              ],
            ],
            [
              ["合同条款里，交付期限只写了“尽快”。您要改吗？", "The clauses only give the delivery deadline as 'asap'. Change it?", "Trong điều khoản hợp đồng, thời hạn giao chỉ ghi “càng sớm càng tốt”. Anh/chị có muốn sửa không?"],
              ["明确了也好，我们内部也好安排。", "Clear dates help us plan internally too.", "Rõ ràng cũng tốt, nội bộ chúng tôi dễ sắp xếp."],
              [
                ["要改。交付期限要写具体日期，分两个节点：十月十号台扇，十一月十号落地扇。", "Yes. Specific dates in two milestones: desk fans 10 October, floor fans 10 November.", "Phải sửa. Thời hạn giao phải ghi ngày cụ thể, chia hai mốc: mười tháng mười quạt bàn, mười tháng mười một quạt đứng."],
                ["“尽快”也可以吧。", "'Asap' is fine too.", "“Càng sớm” cũng được mà."],
              ],
            ],
          ],
          [
            [
              ["如果验收不合格，协议里怎么处理？", "If a batch fails acceptance, what does the agreement say?", "Nếu nghiệm thu không đạt, thỏa thuận xử lý thế nào?"],
              ["合理。返工的费用我们承担。", "Fair. Rework costs are on us.", "Hợp lý. Chi phí làm lại chúng tôi chịu."],
              [
                ["不合格的批次由工厂返工，费用工厂承担，交付期限不变。", "Failed batches are reworked by the factory at its cost, with the deadline unchanged.", "Lô không đạt do nhà máy làm lại, nhà máy chịu phí, thời hạn giao không đổi."],
                ["不合格就退货。", "If it fails, we return it.", "Không đạt thì trả hàng."],
              ],
            ],
            [
              ["修订后的版本，我今天下午发给您。您那边谁来确认？", "I'll send the revised version this afternoon. Who signs off on your side?", "Bản sửa tôi gửi anh/chị chiều nay. Bên anh/chị ai xác nhận?"],
              ["好，那我抄送给陈经理。", "Good, I'll copy Mr Chen.", "Được, vậy tôi cc anh Trần."],
              [
                ["技术部分我来确认，商务条款最后由陈经理签字。", "I'll confirm the technical part; Mr Chen signs the commercial terms.", "Phần kỹ thuật tôi xác nhận, điều khoản thương mại do anh Trần ký cuối."],
                ["发给我就行。", "Just send it to me.", "Gửi cho tôi là được."],
              ],
            ],
            [
              ["这样修订，我们质检部的压力也大了。", "Revising it like this puts more pressure on our QC team too.", "Sửa như vậy, áp lực của bộ phận kiểm tra chất lượng chúng tôi cũng lớn hơn."],
              ["说得对，标准清楚，大家都轻松。", "True: a clear standard makes life easier for all.", "Nói đúng, tiêu chuẩn rõ thì ai cũng nhẹ."],
              [
                ["压力大一点，但标准明确以后，验收的时候就不用争论了。", "A bit more, but once it's clear there's nothing to argue at acceptance.", "Áp lực hơn chút, nhưng tiêu chuẩn rõ rồi thì lúc nghiệm thu không cần tranh luận."],
                ["没办法，量大了。", "Can't be helped with this volume.", "Không cách nào, số lượng lớn rồi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e6",
        title: ["签订协议启动第二批生产", "Confirming the larger order", "Ký thỏa thuận, khởi động lô thứ hai"],
        bg: "dongguan_conference_room",
        npc: CHEN,
        mood: "happy_delighted",
        hot: ["contract", "tea", "laptop"],
        vocab: ["达成一致", "确认订单", "签订协议", "执行", "责任分工"],
        note: ["After signing, naming who does what turns the contract into a plan.", "Sau khi ký, nói rõ ai làm gì biến hợp đồng thành kế hoạch."],
        t: [
          [
            [
              ["协议签好了。小林，这次你谈得很好。接下来怎么执行？", "The agreement's signed. Xiao Lin, you negotiated well. How do we execute now?", "Ký thỏa thuận rồi. Tiểu Lâm, lần này em đàm phán rất tốt. Tiếp theo thực hiện thế nào?"],
              ["好，责任分工清楚，就不会互相等。", "Good: clear roles mean nobody waits on anybody.", "Tốt, phân công rõ thì không ai phải chờ ai."],
              [
                ["我做了一张责任分工表：张主管负责排产，赵经理负责检验，阿明负责物流，我每周汇总。", "I've made a responsibility chart: Supervisor Zhang on scheduling, Manager Zhao on inspection, A Ming on freight, and I consolidate weekly.", "Em làm một bảng phân công: chị Trương lo lịch sản xuất, anh Triệu lo kiểm tra, A Minh lo vận chuyển, em tổng hợp hằng tuần."],
                ["等工厂生产就行了。", "We just wait for the factory to produce.", "Cứ đợi nhà máy sản xuất là được."],
              ],
            ],
            [
              ["双方终于达成一致了。你觉得这次谈判最关键的是哪一点？", "Both sides finally agree. What was the key point of this negotiation?", "Cuối cùng hai bên đã thống nhất. Em thấy điểm then chốt nhất lần này là gì?"],
              ["对，标准明确了，合作才能长久。", "Yes: clear standards are what make partnerships last.", "Đúng, tiêu chuẩn rõ thì hợp tác mới lâu dài."],
              [
                ["是把验收标准和交付期限写明确，这样以后执行的时候不会有争议。", "Writing the acceptance criteria and deadlines precisely, so there's nothing to dispute later.", "Là ghi rõ tiêu chí nghiệm thu và thời hạn giao, như vậy sau này thực hiện không có tranh cãi."],
                ["是价格，我们便宜了一点。", "The price; we got it a bit lower.", "Là giá, chúng ta được rẻ hơn chút."],
              ],
            ],
            [
              ["订单确认了。我下周回越南，这边的执行就交给你了。", "The order's confirmed. I'm back to Vietnam next week; execution here is yours.", "Đơn đã xác nhận. Tuần sau anh về Việt Nam, việc thực hiện ở đây giao cho em."],
              ["好，有你在我放心。", "Good, I'm comfortable with you on it.", "Được, có em anh yên tâm."],
              [
                ["没问题。每个节点完成后我都会给您发确认，有风险提前报告。", "No problem. I'll confirm each milestone and flag risks early.", "Không vấn đề. Mỗi mốc hoàn thành em đều gửi anh xác nhận, có rủi ro báo trước."],
                ["好的，有问题我打电话给您。", "OK, I'll call you if there's a problem.", "Vâng, có vấn đề em gọi anh."],
              ],
            ],
          ],
          [
            [
              ["王总刚才说，想请你们吃个饭庆祝一下。你去吗？", "Mr Wang just said he'd like to take you to dinner to celebrate. Going?", "Vương tổng vừa nói muốn mời mọi người ăn một bữa ăn mừng. Em đi không?"],
              ["对，生意也是人情。", "Right, business is relationships too.", "Đúng, làm ăn cũng là tình người."],
              [
                ["去吧，正好跟张主管和赵经理认识得更深一点，以后沟通更方便。", "Yes, a good chance to get to know Supervisor Zhang and Manager Zhao better; it'll smooth things later.", "Đi ạ, nhân tiện thân hơn với chị Trương và anh Triệu, sau này trao đổi tiện hơn."],
                ["我有点累，您去吧。", "I'm a bit tired; you go.", "Em hơi mệt, anh đi đi."],
              ],
            ],
            [
              ["第二批生产下周一启动。你最想盯紧的是什么？", "The second batch starts Monday. What do you most want to watch?", "Lô thứ hai thứ hai tuần sau khởi động. Em muốn theo sát nhất cái gì?"],
              ["对，电机是这次最大的风险。", "Yes, the motors are the biggest risk this time.", "Đúng, động cơ là rủi ro lớn nhất lần này."],
              [
                ["电机的到货时间和来料质量，那是整条供应链的瓶颈。", "Motor arrival and incoming quality: that's the bottleneck of the whole chain.", "Thời gian động cơ về và chất lượng đầu vào, đó là điểm nghẽn cả chuỗi cung ứng."],
                ["包装，上次有几箱破了。", "Packaging; a few cartons broke last time.", "Bao bì, lần trước có mấy thùng bị vỡ."],
              ],
            ],
            [
              ["协议签了，可是执行才是真正的开始。你有信心吗？", "Signing is easy; execution is the real start. Confident?", "Ký thỏa thuận rồi, nhưng thực hiện mới là khởi đầu thật. Em có tự tin không?"],
              ["好，这就是项目管理的样子。", "Good, that's what project management looks like.", "Tốt, quản lý dự án là như thế."],
              [
                ["有信心。每个人的责任分工都清楚，我会按节点跟进。", "I am. Everyone's role is clear and I'll follow up milestone by milestone.", "Có ạ. Phân công của mỗi người đều rõ, em sẽ theo dõi từng mốc."],
                ["有一点紧张，但是我会努力。", "A bit nervous, but I'll try hard.", "Hơi hồi hộp, nhưng em sẽ cố gắng."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["严重的质量问题", "A serious quality issue", "Sự cố chất lượng nghiêm trọng"],
    summary: ["Vietnamese customers report a humming motor and weak airflow. 小林 alerts 王总, tests returned units against the first batch, traces the cause to unstable incoming motor lots, quarantines the suspect stock, demands a written corrective plan and verifies the new batch before deliveries resume.", "Khách Việt báo động cơ kêu ù và gió yếu. 小林 báo cho 王总, đối chiếu hàng trả về với lô đầu, truy ra nguyên nhân là các lô động cơ đầu vào không ổn định, cách ly hàng nghi ngờ, yêu cầu kế hoạch khắc phục bằng văn bản và kiểm chứng lô mới trước khi giao lại."],
    events: [
      {
        id: "e1",
        title: ["越南市场出现异常噪音投诉", "Unusual customer complaints", "Khiếu nại tiếng ồn bất thường ở Việt Nam"],
        bg: "hcmc_trading_office",
        npc: WANG,
        call: true,
        mood: "concerned",
        hot: ["laptop", "board", "sample"],
        vocab: ["客户投诉", "异常噪音", "性能不稳定", "故障", "反馈记录"],
        note: ["Facts first (how many, since when, which batch), feelings later: that is how you open a quality call.", "Sự thật trước (bao nhiêu, từ khi nào, lô nào), cảm xúc sau: đó là cách mở đầu cuộc gọi về chất lượng."],
        t: [
          [
            [
              ["小林，你在电话里说有急事？什么情况？", "Xiao Lin, you said on the phone it was urgent? What's happened?", "Tiểu Lâm, em nói qua điện thoại có việc gấp? Chuyện gì vậy?"],
              ["十五台不是小事。把反馈记录发给我，我马上安排。", "Fifteen is no small thing. Send me the records and I'll act now.", "Mười lăm cái không phải chuyện nhỏ. Gửi tôi biên bản phản hồi, tôi sắp xếp ngay."],
              [
                ["这两周我们收到十五个客户投诉，都是电机有异常噪音，风力也不稳定，全部是第二批的货。", "In two weeks we've had fifteen complaints, all an abnormal motor noise and unsteady airflow, all from the second batch.", "Hai tuần nay chúng tôi nhận mười lăm khiếu nại, đều là động cơ kêu bất thường, gió cũng không ổn định, toàn bộ là hàng lô thứ hai."],
                ["有些风扇坏了，客户不高兴。", "Some fans broke; customers are unhappy.", "Có mấy cái quạt hỏng, khách không vui."],
              ],
            ],
            [
              ["我听陈经理说，越南那边有客户投诉？", "Mr Chen tells me there are complaints in Vietnam?", "Tôi nghe anh Trần nói bên Việt Nam có khách khiếu nại?"],
              ["明白，这是故障，不是个别情况。我们马上查。", "Understood: a fault, not a one-off. We'll investigate now.", "Hiểu rồi, đây là lỗi, không phải cá biệt. Chúng tôi kiểm tra ngay."],
              [
                ["对。故障主要是异常噪音和性能不稳定，我已经整理好反馈记录，有视频和批次号。", "Yes. Mainly an abnormal noise and unstable performance. I've compiled the records with videos and batch numbers.", "Vâng. Lỗi chủ yếu là tiếng ồn bất thường và hiệu suất không ổn định, tôi đã tổng hợp biên bản phản hồi, có video và số lô."],
                ["是的，客户说风扇声音很大。", "Yes, customers say the fans are loud.", "Vâng, khách nói quạt kêu to."],
              ],
            ],
            [
              ["你那边声音有点紧张啊，出什么事了？", "You sound tense. What's up?", "Giọng em nghe hơi căng thẳng, có chuyện gì vậy?"],
              ["好，你把数据发过来，今天就开会。", "OK, send the data and we'll meet today.", "Được, gửi số liệu qua, hôm nay họp luôn."],
              [
                ["王总，第二批风扇在越南出现了客户投诉：电机有异常噪音，部分风力不稳定。反馈记录我马上发您。", "Mr Wang, the second-batch fans are drawing complaints in Vietnam: abnormal motor noise, some unstable airflow. I'll send the records now.", "Vương tổng, quạt lô thứ hai ở Việt Nam bị khách khiếu nại: động cơ kêu bất thường, một số gió không ổn định. Biên bản phản hồi tôi gửi anh ngay."],
                ["风扇有问题，您快看看吧。", "The fans have a problem; please look quickly.", "Quạt có vấn đề, anh xem nhanh giúp."],
              ],
            ],
          ],
          [
            [
              ["故障率大概是多少？现在有多少台在市场上？", "Roughly what failure rate? How many units are on the market?", "Tỷ lệ lỗi khoảng bao nhiêu? Hiện có bao nhiêu cái trên thị trường?"],
              ["百分之一，不算高，但必须查清楚。", "One percent isn't high, but it has to be explained.", "Một phần trăm không cao, nhưng phải tra cho rõ."],
              [
                ["已经卖出一千五百台，投诉十五台，大概百分之一。我建议先寄十台退货回工厂检测。", "Fifteen hundred sold, fifteen complaints, about one percent. I suggest sending ten returns back for testing.", "Đã bán một nghìn năm trăm cái, khiếu nại mười lăm, khoảng một phần trăm. Tôi đề nghị gửi mười cái trả về nhà máy kiểm tra."],
                ["不太清楚，我再问问。", "Not sure, I'll ask.", "Không rõ lắm, tôi hỏi lại."],
              ],
            ],
            [
              ["这件事你们打算怎么跟客户解释？", "How are you going to explain this to customers?", "Việc này các em định giải thích với khách thế nào?"],
              ["这样处理很专业，我们全力配合。", "Very professional. We'll back you fully.", "Xử lý như vậy rất chuyên nghiệp, chúng tôi hỗ trợ hết sức."],
              [
                ["先给投诉的客户换新的，再告诉门店我们正在调查，查清原因以后正式说明。", "Replace the complaining customers' units, tell stores we're investigating, then explain formally once we know the cause.", "Trước tiên đổi mới cho khách khiếu nại, rồi báo cửa hàng chúng tôi đang điều tra, rõ nguyên nhân rồi giải thích chính thức."],
                ["先不说，等查清楚再说。", "Say nothing until it's clear.", "Tạm chưa nói, đợi rõ rồi tính."],
              ],
            ],
            [
              ["我下周可以安排李工和赵经理一起查。你能来东莞吗？", "I can have Engineer Li and Manager Zhao investigate next week. Can you come to Dongguan?", "Tuần sau tôi có thể sắp xếp anh Lý và anh Triệu cùng kiểm tra. Em tới Đông Quản được không?"],
              ["好，周二见。", "Good, see you Tuesday.", "Được, thứ ba gặp."],
              [
                ["可以，我周二到，退回来的样品我会一起带过去对照检测。", "Yes, I'll arrive Tuesday and bring the returned samples for comparison testing.", "Được, thứ ba tôi tới, mẫu trả về tôi mang theo để đối chiếu kiểm tra."],
                ["我要问一下陈经理。", "I'll have to ask Mr Chen.", "Tôi phải hỏi anh Trần."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["赴东莞对照检测退回样品", "Investigating at the factory", "Tới Đông Quản đối chiếu kiểm tra mẫu trả về"],
        bg: "dongguan_qc_testing_lab",
        npc: ZHAO,
        mood: "analytical",
        hot: ["tester", "meter", "sample"],
        vocab: ["调查", "检测", "批次", "对照", "故障率", "异常情况"],
        note: ["Comparing against a known-good batch is what isolates the problem window.", "So sánh với một lô biết là tốt chính là cách khoanh vùng thời gian xảy ra lỗi."],
        t: [
          [
            [
              ["退回来的十台都在这儿了。您想怎么检测？", "All ten returns are here. How do you want to test them?", "Mười cái trả về đều ở đây. Anh/chị muốn kiểm tra thế nào?"],
              ["好，用分贝仪对照测，数据最清楚。", "Good, a side-by-side decibel test gives the clearest data.", "Được, dùng máy đo decibel đối chiếu, số liệu rõ nhất."],
              [
                ["拿第一批留的样品做对照，同样的档位测噪音和风量，看看异常情况从哪个批次开始。", "Use the retained first-batch samples as a control: same setting, measure noise and airflow, see which batch the anomaly starts in.", "Lấy mẫu lưu của lô đầu làm đối chứng, cùng số đo độ ồn và lưu lượng gió, xem bất thường bắt đầu từ lô nào."],
                ["全部打开听一听。", "Switch them all on and listen.", "Bật hết lên nghe thử."],
              ],
            ],
            [
              ["我们先测了三台：都在五十分贝以上。第一批的样品只有四十四。", "We've tested three: all above 50 dB. The first-batch sample is only 44.", "Chúng tôi đã đo ba cái: đều trên năm mươi decibel. Mẫu lô đầu chỉ bốn mươi tư."],
              ["对，问题不在全部，在某几个批次。", "Right; not all of them, just certain batches.", "Đúng, vấn đề không phải tất cả, mà ở mấy lô nhất định."],
              [
                ["差别这么大。能查一下这十台的生产日期和电机批次吗？对照一下就知道范围了。", "Big gap. Can you look up these ten's build dates and motor lots? That will show the scope.", "Chênh lệch lớn thế. Tra giúp ngày sản xuất và lô động cơ của mười cái này được không? Đối chiếu là biết phạm vi."],
                ["那就是质量不好。", "So the quality is bad.", "Vậy là chất lượng kém."],
              ],
            ],
            [
              ["这次调查，您希望得到什么结果？", "What do you want out of this investigation?", "Lần điều tra này, anh/chị muốn kết quả gì?"],
              ["明白，我们按这个方向检测。", "Understood; we'll test along those lines.", "Hiểu rồi, chúng tôi kiểm tra theo hướng đó."],
              [
                ["三件事：故障率是多少，受影响的是哪几个批次，异常情况的原因是什么。", "Three things: the failure rate, which batches are affected, and the cause of the anomaly.", "Ba việc: tỷ lệ lỗi bao nhiêu, những lô nào bị ảnh hưởng, nguyên nhân bất thường là gì."],
                ["希望很快解决。", "A quick fix.", "Mong giải quyết nhanh."],
              ],
            ],
          ],
          [
            [
              ["结果出来了：问题机都是八月中旬生产的。其他时间的没问题。", "Results: all the faulty units were built in mid-August. Other periods are fine.", "Có kết quả rồi: máy lỗi đều sản xuất giữa tháng tám. Thời gian khác không vấn đề."],
              ["对，那几天正好换了两批电机。", "Yes, two new motor lots came in those days.", "Đúng, mấy ngày đó vừa đổi hai lô động cơ."],
              [
                ["那八月中旬有没有什么变化？比如换了电机批次或者换了工人？", "Did anything change mid-August, like a new motor lot or new workers?", "Vậy giữa tháng tám có thay đổi gì không? Ví dụ đổi lô động cơ hay đổi công nhân?"],
                ["好，那其他的不用管了。", "Fine, then forget the rest.", "Được, vậy mấy cái khác không cần quan tâm."],
              ],
            ],
            [
              ["按这个范围算，故障率大概是百分之三。比您在越南统计的高。", "On that window the failure rate is about 3%, higher than your Vietnam figure.", "Theo phạm vi này, tỷ lệ lỗi khoảng ba phần trăm. Cao hơn số anh/chị thống kê ở Việt Nam."],
              ["是的，越南的数据只是开始。", "Yes, the Vietnam numbers are just the start.", "Đúng, số liệu ở Việt Nam mới là bắt đầu."],
              [
                ["有道理，很多客户还没开始用。我们要假设还会有更多投诉，提前准备。", "Makes sense; many customers haven't used theirs yet. We should assume more complaints and prepare.", "Có lý, nhiều khách chưa bắt đầu dùng. Chúng ta phải giả định sẽ có thêm khiếu nại và chuẩn bị trước."],
                ["才百分之三，还好。", "Only three percent, not bad.", "Mới ba phần trăm, cũng ổn."],
              ],
            ],
            [
              ["检测数据我整理成表了。下一步您想先做什么？", "I've tabulated the test data. What first?", "Số liệu kiểm tra tôi đã làm thành bảng. Bước tiếp anh/chị muốn làm gì trước?"],
              ["好，我叫李工一起来追溯。", "Good, I'll get Engineer Li in to trace it.", "Được, tôi gọi anh Lý cùng truy xuất."],
              [
                ["先找根本原因。只换坏的风扇不够，要知道为什么那几天的产品会异常。", "Find the root cause. Swapping bad fans isn't enough; we need to know why those days' output went wrong.", "Tìm nguyên nhân gốc trước. Chỉ đổi quạt hỏng là không đủ, phải biết tại sao hàng mấy ngày đó bất thường."],
                ["先把坏的换掉。", "Replace the bad ones first.", "Đổi cái hỏng trước."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["追溯来料检验与电机波动", "Identifying the root cause", "Truy xuất kiểm tra đầu vào và dao động động cơ"],
        bg: "dongguan_qc_testing_lab",
        npc: LI,
        mood: "technical",
        hot: ["meter", "report", "chart"],
        vocab: ["根本原因", "来料检验", "供应商质量", "波动", "工艺控制", "追溯"],
        note: ["A root cause names the step that failed, not just the part that is bad.", "Nguyên nhân gốc chỉ ra bước nào bị hỏng, không chỉ linh kiện nào xấu."],
        prop: { type: "qc_root_cause_matrix", prompt: ["Trace the complaints: match each motor lot's noise to the 48 dB limit and choose the root cause the data supports.", "Truy xuất khiếu nại: so độ ồn từng lô động cơ với giới hạn 48 dB và chọn nguyên nhân gốc mà số liệu chứng minh."], goal: { mode: "trace" } },
        t: [
          [
            [
              ["四个电机批次的数据都在这张表上了。您看，根本原因是什么？", "All four motor lots are on this sheet. So, what's the root cause?", "Số liệu bốn lô động cơ đều trên bảng này. Anh/chị xem, nguyên nhân gốc là gì?"],
              ["对，来料检验只看外观，没测噪音。这是我们的漏洞。", "Yes. Incoming inspection only checked appearance, never noise. That's our gap.", "Đúng, kiểm tra đầu vào chỉ xem ngoại quan, không đo độ ồn. Đó là lỗ hổng của chúng tôi."],
              [
                ["根本原因是{dish}。", "The root cause: {dish}.", "Nguyên nhân gốc là {dish}."],
                ["应该是工人的问题吧。", "Probably the workers.", "Chắc là do công nhân."],
              ],
            ],
            [
              ["工人、来料、运输、设计，四个方向我们都查了。您追溯到哪儿了？", "Workers, incoming parts, freight, design: we checked all four. Where does your trace lead?", "Công nhân, đầu vào, vận chuyển, thiết kế, bốn hướng chúng tôi đều kiểm. Anh/chị truy tới đâu rồi?"],
              ["数据很清楚，就是电机供应商质量的问题。", "The data's clear: it's the motor supplier's quality.", "Số liệu rất rõ, chính là chất lượng nhà cung cấp động cơ."],
              [
                ["投诉全部集中在M-0815和M-0819两批电机，问题出在来料检验，没有测噪音。", "Every complaint traces to motor lots M-0815 and M-0819; the failure is at goods-in, which never tested noise.", "Khiếu nại đều tập trung ở hai lô động cơ M-0815 và M-0819, vấn đề nằm ở kiểm tra đầu vào, không đo độ ồn."],
                ["可能是海运受潮了。", "Maybe it got damp at sea.", "Có thể bị ẩm khi đi biển."],
              ],
            ],
            [
              ["您把投诉的批次号和电机批次对一下，结论是什么？", "Match the complaint batch numbers to the motor lots. Conclusion?", "Anh/chị đối chiếu số lô khiếu nại với lô động cơ xem, kết luận là gì?"],
              ["结论跟我们一致，我马上写进报告。", "Same as ours; I'll put it in the report.", "Kết luận giống chúng tôi, tôi ghi vào báo cáo ngay."],
              [
                ["对上了：超标的两批电机都没经过噪音测试，是来料批次不稳定造成的。", "They match: both over-limit motor lots skipped noise testing; unstable incoming lots caused it.", "Khớp rồi: hai lô động cơ vượt chuẩn đều không qua đo độ ồn, do lô đầu vào không ổn định gây ra."],
                ["我觉得是设计不好。", "I think the design is poor.", "Tôi thấy thiết kế không tốt."],
              ],
            ],
          ],
          [
            [
              ["那您觉得工艺控制上应该改什么？", "What should change in process control, then?", "Vậy anh/chị thấy kiểm soát quy trình nên sửa gì?"],
              ["同意，抽测比例我们定百分之五。", "Agreed; we'll set the sampling rate at 5%.", "Đồng ý, tỷ lệ đo mẫu chúng tôi định năm phần trăm."],
              [
                ["来料检验要加噪音测试，每批电机抽测，波动超过标准就整批退回。", "Add a noise test to incoming inspection, sample every motor lot, and reject the whole lot if it drifts out of spec.", "Kiểm tra đầu vào phải thêm đo độ ồn, mỗi lô động cơ đo mẫu, dao động vượt tiêu chuẩn thì trả cả lô."],
                ["以后多注意一点。", "Be more careful from now on.", "Sau này chú ý hơn chút."],
              ],
            ],
            [
              ["电机厂说他们换了一种轴承，没通知我们。这个您怎么看？", "The motor plant says they changed bearings without telling us. Your view?", "Nhà máy động cơ nói họ đổi một loại vòng bi, không báo chúng tôi. Anh/chị thấy sao?"],
              ["对，变更不通知，是供应商质量管理的大问题。", "Right; unannounced changes are a big supplier-quality failure.", "Đúng, thay đổi không thông báo là vấn đề lớn trong quản lý chất lượng nhà cung cấp."],
              [
                ["这就是波动的来源。以后零部件有任何变更，供应商都必须提前书面通知。", "That's the source of the drift. Any future part change must be notified in writing in advance.", "Đó chính là nguồn gốc dao động. Sau này linh kiện có bất kỳ thay đổi nào, nhà cung cấp đều phải thông báo bằng văn bản trước."],
                ["换就换吧，便宜就行。", "If they changed it, fine, as long as it's cheap.", "Đổi thì đổi, rẻ là được."],
              ],
            ],
            [
              ["追溯到这里，您还有什么想确认的？", "With the trace this far, anything else to confirm?", "Truy xuất tới đây, anh/chị còn muốn xác nhận gì không?"],
              ["好问题。这两批一共一千二，我们去仓库查。", "Good question. Those two lots are twelve hundred units; let's check the warehouse.", "Câu hỏi hay. Hai lô này tổng cộng một nghìn hai, chúng ta xuống kho kiểm."],
              [
                ["这两批电机还有多少装在没发的风扇里？要马上追溯到库存。", "How many of those two lots sit in unshipped fans? Trace it into stock right away.", "Hai lô động cơ này còn bao nhiêu nằm trong quạt chưa gửi? Phải truy ngay tới tồn kho."],
                ["没有了，问题解决了。", "No, problem solved.", "Không còn, vấn đề giải quyết rồi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["隔离库存与批次追溯控制", "Containing the problem", "Cách ly tồn kho và kiểm soát truy xuất lô"],
        bg: "dongguan_warehouse_loading",
        npc: ZHAO,
        mood: "concerned",
        hot: ["racks", "cartons", "list"],
        vocab: ["隔离", "库存", "批次追溯", "风险控制", "暂停出货", "影响范围"],
        note: ["Containment comes before correction: stop the bad stock moving, then fix the cause.", "Ngăn chặn trước khắc phục: chặn hàng lỗi lưu thông trước, rồi mới sửa nguyên nhân."],
        prop: { type: "qc_root_cause_matrix", prompt: ["Quarantine the stock: mark only the motor lots over the 48 dB limit and read the total units held back.", "Cách ly tồn kho: chỉ đánh dấu những lô động cơ vượt giới hạn 48 dB và đọc tổng số máy bị giữ lại."], goal: { mode: "quarantine" } },
        t: [
          [
            [
              ["仓库里一共两千一百台。按批次追溯，哪些要隔离？", "Twenty-one hundred units in the warehouse. By batch trace, which go into quarantine?", "Trong kho tổng cộng hai nghìn một trăm cái. Theo truy xuất lô, những cái nào phải cách ly?"],
              ["好，我让人贴红色标签，单独放。", "Good, I'll have them red-tagged and set apart.", "Được, tôi cho người dán nhãn đỏ, để riêng."],
              [
                ["要隔离的是{dish}。", "Quarantine {dish}.", "Phải cách ly {dish}."],
                ["全部都隔离吧，安全一点。", "Quarantine everything to be safe.", "Cách ly hết cho an toàn."],
              ],
            ],
            [
              ["风险控制第一步就是隔离。您确定一下范围。", "Step one of risk control is quarantine. Confirm the scope.", "Bước đầu kiểm soát rủi ro là cách ly. Anh/chị xác định phạm vi đi."],
              ["范围清楚，其他批次可以照常发。", "Scope's clear; other lots can ship as normal.", "Phạm vi rõ rồi, các lô khác giao bình thường."],
              [
                ["只隔离超标的M-0815和M-0819，七百加五百，一共一千二百台。", "Only the over-limit M-0815 and M-0819: seven hundred plus five hundred, twelve hundred units.", "Chỉ cách ly hai lô vượt chuẩn M-0815 và M-0819, bảy trăm cộng năm trăm, tổng cộng một nghìn hai trăm cái."],
                ["先隔离一半看看。", "Quarantine half and see.", "Cách ly một nửa xem trước."],
              ],
            ],
            [
              ["装箱单上每箱都有电机批次号。影响范围多大？", "Every carton's list has the motor lot. How wide is the impact?", "Trên phiếu đóng gói mỗi thùng đều có số lô động cơ. Phạm vi ảnh hưởng lớn cỡ nào?"],
              ["数字对了，我登记到隔离记录里。", "Numbers match; I'll log it in the quarantine record.", "Con số đúng, tôi ghi vào biên bản cách ly."],
              [
                ["两个批次，一千二百台。M-0822的噪音合格，可以照常出货。", "Two lots, twelve hundred units. M-0822 passes on noise and can ship as normal.", "Hai lô, một nghìn hai trăm cái. Lô M-0822 độ ồn đạt, có thể giao bình thường."],
                ["不太大，几十台吧。", "Not big, a few dozen.", "Không lớn, vài chục cái."],
              ],
            ],
          ],
          [
            [
              ["下周有一个柜子要发越南，里面有两百台是M-0815的。暂停出货吗？", "A container leaves for Vietnam next week with two hundred M-0815 units in it. Suspend the shipment?", "Tuần sau có một container đi Việt Nam, trong đó hai trăm cái lô M-0815. Tạm dừng giao không?"],
              ["好，换货的事我今天安排。", "OK, I'll arrange the swap today.", "Được, việc đổi hàng tôi sắp xếp hôm nay."],
              [
                ["这两百台要暂停出货，换成M-0822批次的，柜子不要延误。", "Hold those two hundred and swap in M-0822 units so the container isn't delayed.", "Hai trăm cái này phải tạm dừng giao, đổi sang lô M-0822, container không được trễ."],
                ["先发吧，客户等着呢。", "Ship them; the customer's waiting.", "Cứ gửi đi, khách đang đợi."],
              ],
            ],
            [
              ["隔离的一千二百台怎么处理？换电机还是报废？", "What about the twelve hundred quarantined: new motors or scrap?", "Một nghìn hai trăm cái cách ly xử lý thế nào? Thay động cơ hay hủy?"],
              ["对，换电机比报废省很多。", "Right, a motor swap saves a lot over scrapping.", "Đúng, thay động cơ tiết kiệm hơn hủy rất nhiều."],
              [
                ["换合格的电机再全检，费用按协议由工厂承担，检验数据发给我们。", "Refit good motors and 100%-inspect, at the factory's cost per the agreement, with the data sent to us.", "Thay động cơ đạt chuẩn rồi kiểm toàn bộ, chi phí theo thỏa thuận nhà máy chịu, số liệu kiểm gửi cho chúng tôi."],
                ["都报废吧，省事。", "Scrap them all, simpler.", "Hủy hết đi, đỡ việc."],
              ],
            ],
            [
              ["陈经理刚才来电话，问对越南的交货有多大影响。您怎么回复？", "Mr Chen just called asking how much Vietnam delivery is affected. What will you tell him?", "Anh Trần vừa gọi, hỏi ảnh hưởng tới việc giao cho Việt Nam lớn cỡ nào. Anh/chị trả lời sao?"],
              ["这样汇报，他心里就有数了。", "Reported like that, he'll know where things stand.", "Báo cáo như vậy anh ấy sẽ nắm được tình hình."],
              [
                ["影响范围是一千二百台，下周的柜子换货后照常走，总交期大概推迟五天。", "Twelve hundred units affected; next week's container goes as planned after the swap; overall about five days late.", "Phạm vi ảnh hưởng là một nghìn hai trăm cái, container tuần sau đổi hàng xong vẫn đi bình thường, tổng thời hạn giao trễ khoảng năm ngày."],
                ["我说问题不大。", "I'll say it's no big deal.", "Tôi nói không vấn đề lớn."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["要求出具书面整改与预防报告", "Agreeing on corrective actions", "Yêu cầu báo cáo khắc phục và phòng ngừa bằng văn bản"],
        bg: "dongguan_conference_room",
        npc: WANG,
        mood: "concerned",
        hot: ["screen", "contract", "laptop"],
        vocab: ["整改措施", "纠正措施", "预防措施", "供应商审核", "改善计划", "责任人"],
        note: ["Every action needs an owner and a deadline, or it stays a promise.", "Mỗi hành động phải có người chịu trách nhiệm và hạn chót, nếu không chỉ là lời hứa."],
        t: [
          [
            [
              ["这次是我们管理上的问题，我向你们道歉。你们希望我们怎么整改？", "This was a management failure on our side, and I apologise. How do you want us to put it right?", "Lần này là vấn đề quản lý của chúng tôi, tôi xin lỗi. Các anh/chị muốn chúng tôi khắc phục thế nào?"],
              ["合理。一周内交书面报告，每一条写清楚责任人。", "Fair. A written report within a week, every item with an owner.", "Hợp lý. Trong một tuần nộp báo cáo bằng văn bản, mỗi mục ghi rõ người chịu trách nhiệm."],
              [
                ["我们需要一份书面的改善计划：纠正措施、预防措施，每一条都有责任人和完成日期。", "We need a written improvement plan: corrective and preventive actions, each with an owner and a completion date.", "Chúng tôi cần một kế hoạch cải tiến bằng văn bản: biện pháp khắc phục, biện pháp phòng ngừa, mỗi điều đều có người chịu trách nhiệm và ngày hoàn thành."],
                ["以后注意就行了。", "Just be careful in future.", "Sau này chú ý là được."],
              ],
            ],
            [
              ["电机厂那边，我们已经停止合作那两批的货了。你还担心什么？", "We've stopped taking those two lots from the motor plant. What else worries you?", "Bên nhà máy động cơ, chúng tôi đã dừng nhận hai lô đó. Anh/chị còn lo gì nữa?"],
              ["好，下周我们一起去审核。", "Good, we'll audit them together next week.", "Được, tuần sau chúng ta cùng đi đánh giá."],
              [
                ["我担心同样的问题再发生。我们想跟您一起去电机厂做一次供应商审核。", "That it happens again. We'd like to join you on a supplier audit of the motor plant.", "Tôi lo vấn đề tương tự xảy ra lần nữa. Chúng tôi muốn cùng anh đi đánh giá nhà cung cấp ở nhà máy động cơ."],
                ["没什么了，换掉就好。", "Nothing, just replace them.", "Không có gì, thay là xong."],
              ],
            ],
            [
              ["赵经理写了一份整改措施的草稿。你看看缺什么？", "Manager Zhao drafted the corrective actions. What's missing?", "Anh Triệu viết bản nháp biện pháp khắc phục. Anh/chị xem còn thiếu gì?"],
              ["说得对，光改这一批不够。", "Right, fixing this batch alone isn't enough.", "Nói đúng, chỉ sửa lô này là không đủ."],
              [
                ["纠正措施写得很清楚，但缺预防措施：来料检验加噪音测试，供应商变更要提前通知。", "The corrective actions are clear, but preventive ones are missing: noise testing at goods-in, advance notice of supplier changes.", "Biện pháp khắc phục ghi rất rõ, nhưng thiếu biện pháp phòng ngừa: kiểm tra đầu vào thêm đo độ ồn, nhà cung cấp thay đổi phải báo trước."],
                ["写得很好，没问题。", "Well written, no issues.", "Viết rất tốt, không vấn đề."],
              ],
            ],
          ],
          [
            [
              ["改善计划里的责任人，你希望写谁？", "Who should the plan name as owners?", "Người chịu trách nhiệm trong kế hoạch cải tiến, anh/chị muốn ghi ai?"],
              ["清楚。每个人知道自己负责什么。", "Clear: everyone knows what's theirs.", "Rõ ràng. Mỗi người biết mình phụ trách gì."],
              [
                ["来料检验写赵经理，电机供应商审核写李工，培训写张主管，我负责每周跟进。", "Incoming inspection: Manager Zhao; motor supplier audit: Engineer Li; training: Supervisor Zhang; I follow up weekly.", "Kiểm tra đầu vào ghi anh Triệu, đánh giá nhà cung cấp động cơ ghi anh Lý, đào tạo ghi chị Trương, tôi phụ trách theo dõi hằng tuần."],
                ["写工厂就行。", "Just put 'the factory'.", "Ghi nhà máy là được."],
              ],
            ],
            [
              ["这些整改措施要花钱。费用你们愿意分担吗？", "These actions cost money. Will you share the cost?", "Những biện pháp này tốn tiền. Các anh/chị có sẵn sàng chia chi phí không?"],
              ["好，我们按协议办。", "Fine, we'll go by the agreement.", "Được, chúng tôi làm theo thỏa thuận."],
              [
                ["按协议，质量问题的费用由工厂承担。不过新的测试设备，我们可以一起讨论。", "Per the agreement, quality costs fall on the factory. But we can discuss new test equipment together.", "Theo thỏa thuận, chi phí vấn đề chất lượng do nhà máy chịu. Nhưng thiết bị kiểm tra mới thì chúng ta có thể cùng bàn."],
                ["我们不出钱。", "We're not paying.", "Chúng tôi không trả tiền."],
              ],
            ],
            [
              ["什么时候能恢复正常出货？越南那边等着呢。", "When can normal shipments resume? Vietnam is waiting.", "Khi nào có thể giao hàng bình thường lại? Bên Việt Nam đang đợi."],
              ["稳妥。复测报告出来我第一时间发你。", "Sensible. I'll send the retest report the moment it's ready.", "Chắc chắn. Có báo cáo đo lại tôi gửi anh/chị ngay."],
              [
                ["新批次电机复测合格、检验报告确认以后，才能恢复出货。", "Only once the new motor lot passes retesting and the inspection report is confirmed.", "Chỉ khi lô động cơ mới đo lại đạt và báo cáo kiểm tra được xác nhận, mới giao hàng lại."],
                ["越快越好，下周就发吧。", "Asap; ship next week.", "Càng nhanh càng tốt, tuần sau gửi luôn."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e6",
        title: ["复测验证新批次质量稳定性", "Verifying the improvements", "Đo lại, kiểm chứng độ ổn định lô mới"],
        bg: "dongguan_qc_testing_lab",
        npc: ZHAO,
        mood: "explaining",
        hot: ["report", "meter", "tester"],
        vocab: ["验证", "复测", "改善效果", "检验报告", "质量稳定性", "持续跟进"],
        note: ["One good batch proves the fix works; three in a row prove it is stable.", "Một lô tốt chứng minh cách sửa hiệu quả; ba lô liên tiếp mới chứng minh ổn định."],
        t: [
          [
            [
              ["新批次电机的复测做完了，这是检验报告。平均四十三分贝。", "The new motor lot's retest is done; here's the report. Average 43 dB.", "Đo lại lô động cơ mới xong rồi, đây là báo cáo kiểm tra. Trung bình bốn mươi ba decibel."],
              ["对，我们会连续三批都做同样的测试。", "Yes, we'll run the same test on three lots in a row.", "Đúng, chúng tôi sẽ làm cùng bài kiểm tra cho ba lô liên tiếp."],
              [
                ["改善效果很明显。不过一批还不够，要看后面几批的质量稳定性。", "A clear improvement. But one lot isn't enough; we need to see stability over the next few.", "Hiệu quả cải tiến rất rõ. Nhưng một lô chưa đủ, phải xem độ ổn định chất lượng mấy lô sau."],
                ["好了，可以发货了。", "Great, ship it.", "Tốt rồi, giao hàng được rồi."],
              ],
            ],
            [
              ["来料检验加了噪音测试以后，这两周没有一批超标。", "Since noise testing went into goods-in, not one lot in two weeks has exceeded the limit.", "Từ khi kiểm tra đầu vào thêm đo độ ồn, hai tuần nay không lô nào vượt chuẩn."],
              ["可以，原始数据我发您邮箱。", "Sure, I'll email you the raw data.", "Được, số liệu gốc tôi gửi email cho anh/chị."],
              [
                ["这说明预防措施有效。能把每批的原始数据也给我吗？我想自己验证一下。", "So the prevention works. Could I have each lot's raw data too? I'd like to verify it myself.", "Điều đó cho thấy biện pháp phòng ngừa hiệu quả. Cho tôi số liệu gốc từng lô được không? Tôi muốn tự kiểm chứng."],
                ["太好了，问题解决了。", "Great, problem solved.", "Tuyệt, vấn đề giải quyết rồi."],
              ],
            ],
            [
              ["隔离的一千二百台换了电机，全检合格率百分之九十九点六。您看可以放行吗？", "The twelve hundred quarantined units have new motors; 100% inspection pass rate 99.6%. Release them?", "Một nghìn hai trăm cái cách ly đã thay động cơ, kiểm toàn bộ tỷ lệ đạt chín mươi chín phẩy sáu phần trăm. Anh/chị thấy cho xuất được chưa?"],
              ["好，五台我们单独返工。", "Good, we'll rework those five separately.", "Được, năm cái đó chúng tôi làm lại riêng."],
              [
                ["复测结果符合验收标准，可以放行。不合格的那五台请单独返工，再复测一次。", "The retest meets the criteria; release them. Please rework the five failures separately and retest.", "Kết quả đo lại đạt tiêu chí nghiệm thu, có thể cho xuất. Năm cái không đạt xin làm lại riêng, đo lại một lần nữa."],
                ["那五台也一起发吧。", "Send those five as well.", "Năm cái đó gửi luôn đi."],
              ],
            ],
          ],
          [
            [
              ["这次的8D报告可以关闭了吗？", "Can we close this 8D report now?", "Báo cáo 8D lần này có thể đóng được chưa?"],
              ["同意，三个月以后再一起回顾。", "Agreed; we'll review it together in three months.", "Đồng ý, ba tháng sau cùng xem lại."],
              [
                ["可以关闭，但是要持续跟进三个月，每月看一次投诉和来料数据。", "Yes, but with three months' follow-up, checking complaints and goods-in data monthly.", "Có thể đóng, nhưng phải theo dõi tiếp ba tháng, mỗi tháng xem số liệu khiếu nại và đầu vào một lần."],
                ["关了吧，大家都辛苦了。", "Close it; everyone's worked hard.", "Đóng đi, mọi người vất vả rồi."],
              ],
            ],
            [
              ["经过这件事，您对我们的质量管理有什么看法？", "After all this, what do you think of our quality management?", "Qua việc này, anh/chị thấy quản lý chất lượng của chúng tôi thế nào?"],
              ["谢谢，坏事有时候也能变成好事。", "Thanks. Sometimes a bad thing turns good.", "Cảm ơn, chuyện xấu đôi khi cũng thành chuyện tốt."],
              [
                ["出了问题不可怕，重要的是你们处理得快，也愿意透明地分享数据。", "Problems happen; what counts is that you moved fast and shared the data openly.", "Có vấn đề không đáng sợ, quan trọng là các anh xử lý nhanh và sẵn sàng chia sẻ số liệu minh bạch."],
                ["还行吧，希望不要再出问题。", "OK, I hope it doesn't happen again.", "Cũng được, mong đừng có vấn đề nữa."],
              ],
            ],
            [
              ["下一批可以正常出货了。您要跟越南客户说什么？", "The next batch can ship normally. What will you tell the Vietnamese customers?", "Lô tiếp theo có thể giao bình thường rồi. Anh/chị sẽ nói gì với khách Việt Nam?"],
              ["好，有数据支持，客户会更放心。", "Good; with data behind it, they'll feel safer.", "Tốt, có số liệu chứng minh, khách sẽ yên tâm hơn."],
              [
                ["我会告诉门店原因已经找到，整改已经验证，同时附上检验报告。", "That the cause is found and the fix verified, with the inspection report attached.", "Tôi sẽ báo cửa hàng là đã tìm ra nguyên nhân, khắc phục đã được kiểm chứng, đồng thời đính kèm báo cáo kiểm tra."],
                ["就说没问题了。", "Just say it's fine now.", "Cứ nói không còn vấn đề."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["考察佛山的另一家工厂", "Evaluating a second factory in Foshan", "Khảo sát nhà máy thứ hai ở Phật Sơn"],
    summary: ["One supplier is one point of failure. 小林 shortlists 林总's factory in Foshan, visits, audits its capacity and quality system, compares the two quotations line by line, scores both suppliers for 陈经理 and explains dual sourcing to 王总 openly.", "Một nhà cung cấp là một điểm rủi ro duy nhất. 小林 chọn nhà máy của 林总 ở Phật Sơn, tới thăm, đánh giá công suất và hệ thống chất lượng, so sánh hai báo giá từng dòng, chấm điểm hai nhà cung cấp cho 陈经理 và giải thích minh bạch việc dùng hai nguồn với 王总."],
    events: [
      {
        id: "e1",
        title: ["开发佛山备选供应商", "Searching for an alternative supplier", "Phát triển nhà cung cấp dự phòng ở Phật Sơn"],
        bg: "hcmc_trading_office",
        npc: CHEN,
        hot: ["map", "laptop", "board"],
        vocab: ["备选供应商", "供应商开发", "采购渠道", "供应风险", "筛选"],
        note: ["Framing a backup supplier as risk management, not disloyalty, matters in a long relationship.", "Coi nhà cung cấp dự phòng là quản lý rủi ro, không phải phản bội, rất quan trọng trong quan hệ lâu dài."],
        t: [
          [
            [
              ["这次电机的事提醒我们：只有一家供应商，风险太大。你怎么看？", "The motor episode reminds us: one supplier is too risky. What do you think?", "Chuyện động cơ lần này nhắc chúng ta: chỉ có một nhà cung cấp thì rủi ro quá lớn. Em thấy sao?"],
              ["对，佛山离东莞也近，方便管理。", "Right, and Foshan is close to Dongguan, easy to manage.", "Đúng, Phật Sơn cũng gần Đông Quản, tiện quản lý."],
              [
                ["我同意。我们应该开发一个备选供应商，降低供应风险。佛山的家电工厂很多，可以先筛选。", "I agree. We should develop a backup supplier to cut supply risk. Foshan has plenty of appliance plants to screen.", "Em đồng ý. Chúng ta nên phát triển một nhà cung cấp dự phòng để giảm rủi ro cung ứng. Phật Sơn có nhiều nhà máy đồ gia dụng, có thể sàng lọc trước."],
                ["王总那边挺好的，不用换吧。", "Mr Wang's fine; no need to switch.", "Bên Vương tổng khá tốt, không cần đổi đâu."],
              ],
            ],
            [
              ["供应商开发这件事，我想交给你。你打算从哪些采购渠道找？", "I want you to own supplier development. Which sourcing channels will you use?", "Việc phát triển nhà cung cấp anh muốn giao cho em. Em định tìm qua kênh mua hàng nào?"],
              ["好，广交会那边我也有熟人。", "Good, I know people at the Canton Fair too.", "Được, bên Hội chợ Quảng Châu anh cũng có người quen."],
              [
                ["三个渠道：广交会的参展名单、行业协会，还有王总以外的老客户推荐。", "Three: the Canton Fair exhibitor list, the industry association, and referrals from contacts outside Mr Wang's circle.", "Ba kênh: danh sách đơn vị tham gia Hội chợ Quảng Châu, hiệp hội ngành, và giới thiệu từ khách quen ngoài Vương tổng."],
                ["在网上搜一下。", "Search online.", "Tìm trên mạng."],
              ],
            ],
            [
              ["你已经找到十二家工厂了？筛选的标准是什么？", "You've found twelve factories already? What are the screening criteria?", "Em đã tìm được mười hai nhà máy rồi à? Tiêu chuẩn sàng lọc là gì?"],
              ["标准很清楚。下周我们去看林总的工厂。", "Clear criteria. Next week we visit Lin Zong's factory.", "Tiêu chuẩn rất rõ. Tuần sau chúng ta đi xem nhà máy của Lâm tổng."],
              [
                ["有出口经验、能做小家电、有质量体系认证，最后剩下三家，佛山林总的工厂排第一。", "Export experience, small appliances, a certified quality system. Three are left, with Lin Zong's plant in Foshan first.", "Có kinh nghiệm xuất khẩu, làm được đồ gia dụng nhỏ, có chứng nhận hệ thống chất lượng, cuối cùng còn ba nhà, nhà máy của Lâm tổng ở Phật Sơn đứng đầu."],
                ["我选了价格最低的几家。", "I picked the cheapest.", "Em chọn mấy nhà giá thấp nhất."],
              ],
            ],
          ],
          [
            [
              ["要不要先告诉王总我们在找备选供应商？", "Should we tell Mr Wang first that we're looking for a backup?", "Có nên báo Vương tổng trước là mình đang tìm nhà cung cấp dự phòng không?"],
              ["嗯，等结果出来，我们一起跟他谈。", "Yes, once we have results we'll talk to him together.", "Ừ, có kết quả rồi chúng ta cùng nói với anh ấy."],
              [
                ["我觉得应该透明，但最好等考察完、有结论以后再正式说。", "We should be transparent, but ideally tell him formally once the audit is done and we've concluded.", "Em nghĩ nên minh bạch, nhưng tốt nhất đợi khảo sát xong, có kết luận rồi mới nói chính thức."],
                ["不用告诉他。", "No need to tell him.", "Không cần báo anh ấy."],
              ],
            ],
            [
              ["备选供应商的目标是什么？你说说看。", "What's the goal of a backup supplier? Tell me.", "Mục tiêu của nhà cung cấp dự phòng là gì? Em nói xem."],
              ["说得好，是保险，不是替代。", "Well put: insurance, not replacement.", "Nói hay, là bảo hiểm, không phải thay thế."],
              [
                ["不是换掉王总，而是万一东莞出问题，我们还有第二条供应渠道。", "Not to replace Mr Wang, but to have a second channel if Dongguan has trouble.", "Không phải thay Vương tổng, mà là nếu Đông Quản có vấn đề, chúng ta vẫn còn kênh cung ứng thứ hai."],
                ["让王总降价。", "To make Mr Wang lower his price.", "Để Vương tổng giảm giá."],
              ],
            ],
            [
              ["去佛山，你需要我一起去吗？", "Do you need me to come to Foshan?", "Đi Phật Sơn, em có cần anh đi cùng không?"],
              ["好，我在越南等你的报告。", "Fine, I'll wait for your report in Vietnam.", "Được, anh ở Việt Nam đợi báo cáo của em."],
              [
                ["我先自己去做初步考察，有结果再请您一起做最后判断。", "I'll do the first audit myself and bring you in for the final judgement.", "Em tự đi khảo sát sơ bộ trước, có kết quả rồi mời anh cùng đánh giá cuối."],
                ["您跟我一起去吧，我一个人不行。", "Please come; I can't do it alone.", "Anh đi cùng em đi, em một mình không được."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["实地考察林总的佛山工厂", "Visiting the Foshan factory", "Khảo sát thực địa nhà máy của 林总"],
        bg: "foshan_alternative_factory",
        npc: LIN,
        mood: "welcoming",
        hot: ["sign", "line", "robot"],
        vocab: ["实地考察", "生产布局", "主营业务", "合作意向", "采购需求"],
        note: ["State your purpose and needs early so the host can tailor the tour.", "Nói rõ mục đích và nhu cầu sớm để chủ nhà sắp xếp chuyến tham quan phù hợp."],
        t: [
          [
            [
              ["欢迎来佛山！我是林总。听说你们在东莞已经有合作工厂了？", "Welcome to Foshan! I'm Lin Zong. I hear you already work with a plant in Dongguan?", "Chào mừng tới Phật Sơn! Tôi là Lâm tổng. Nghe nói các anh/chị đã có nhà máy hợp tác ở Đông Quản?"],
              ["明白，我们很欢迎这种坦诚的合作意向。", "Understood. We welcome that kind of frank interest.", "Hiểu rồi, chúng tôi rất hoan nghênh ý định hợp tác thẳng thắn như vậy."],
              [
                ["是的，我们不是要替换，而是想开发一个备选供应商。今天来实地考察，也介绍一下我们的采购需求。", "Yes. We're not replacing them; we want a backup supplier. Today is an on-site audit, and a chance to share our needs.", "Đúng vậy, chúng tôi không thay thế, mà muốn phát triển một nhà cung cấp dự phòng. Hôm nay tới khảo sát thực địa, cũng giới thiệu nhu cầu mua của chúng tôi."],
                ["对，但是他们有一些质量问题。", "Yes, but they've had some quality problems.", "Đúng, nhưng họ có một số vấn đề chất lượng."],
              ],
            ],
            [
              ["我们厂的主营业务是电风扇和空气净化器。你们主要想采购什么？", "Our core business is fans and air purifiers. What do you mainly want to buy?", "Nghiệp vụ chính của nhà máy chúng tôi là quạt điện và máy lọc không khí. Các anh/chị chủ yếu muốn mua gì?"],
              ["台扇正好是我们的强项。", "Desk fans are exactly our strength.", "Quạt bàn đúng là thế mạnh của chúng tôi."],
              [
                ["我们的采购需求主要是小型台扇，一年大概一万台，以后可能会有净化器。", "Mainly compact desk fans, about ten thousand a year, perhaps purifiers later.", "Nhu cầu mua của chúng tôi chủ yếu là quạt bàn nhỏ, mỗi năm khoảng mười nghìn cái, sau này có thể có máy lọc."],
                ["什么都想看看。", "We'd like to see everything.", "Cái gì cũng muốn xem."],
              ],
            ],
            [
              ["先带你们看看我们的生产布局吧。你们最想先看哪里？", "Let me show you our layout. Where would you like to start?", "Để tôi dẫn các anh/chị xem bố trí sản xuất. Các anh/chị muốn xem chỗ nào trước?"],
              ["好，先看自动化线，再去检测室。", "Fine: the automated line, then the test lab.", "Được, xem dây chuyền tự động trước, rồi tới phòng kiểm tra."],
              [
                ["想先看总装线和检测区，这两个地方最能看出质量管理的水平。", "The assembly line and test area first; they show the quality management level best.", "Muốn xem dây chuyền lắp ráp và khu kiểm tra trước, hai chỗ này thể hiện rõ nhất trình độ quản lý chất lượng."],
                ["随便，您安排吧。", "Anywhere, you decide.", "Tùy, anh sắp xếp đi."],
              ],
            ],
          ],
          [
            [
              ["跟东莞那家比，我们的生产布局有什么不一样？", "How does our layout differ from the Dongguan plant?", "So với nhà ở Đông Quản, bố trí sản xuất của chúng tôi khác gì?"],
              ["观察得很仔细。", "Very observant.", "Quan sát rất kỹ."],
              [
                ["你们的自动化程度更高，机械臂多，工人少；东莞那边人工装配多，但灵活一些。", "You're more automated, more robot arms, fewer workers; Dongguan uses more hand assembly but is more flexible.", "Mức tự động hóa của các anh cao hơn, nhiều cánh tay robot, ít công nhân; bên Đông Quản lắp ráp thủ công nhiều hơn nhưng linh hoạt hơn."],
                ["差不多，都是工厂。", "About the same; both are factories.", "Gần giống nhau, đều là nhà máy."],
              ],
            ],
            [
              ["你们如果有合作意向，第一步想怎么开始？", "If you're interested, how would you start?", "Nếu có ý định hợp tác, bước đầu các anh/chị muốn bắt đầu thế nào?"],
              ["可以，我们准备报价和样品。", "Fine, we'll prepare a quote and samples.", "Được, chúng tôi chuẩn bị báo giá và mẫu."],
              [
                ["先请您报一个价，寄样品给我们测试，再根据结果评估。", "A quote first, then samples for us to test, and we'll assess from the results.", "Trước tiên nhờ anh báo giá, gửi mẫu cho chúng tôi kiểm tra, rồi đánh giá theo kết quả."],
                ["马上下一个订单试试。", "Place an order right away to try.", "Đặt luôn một đơn thử."],
              ],
            ],
            [
              ["今天看下来，您印象怎么样？", "How's your impression after today?", "Hôm nay xem xong, anh/chị ấn tượng thế nào?"],
              ["欢迎随时来，我们准备好资料。", "Come any time; we'll have the documents ready.", "Hoan nghênh tới bất cứ lúc nào, chúng tôi chuẩn bị tài liệu."],
              [
                ["设备和布局都很好。下次我想看一下你们的质量体系文件和出口记录。", "Equipment and layout are good. Next time I'd like to see your quality system documents and export records.", "Thiết bị và bố trí đều rất tốt. Lần sau tôi muốn xem tài liệu hệ thống chất lượng và hồ sơ xuất khẩu của các anh."],
                ["很好，我们会跟你们合作的。", "Great, we'll work with you.", "Rất tốt, chúng tôi sẽ hợp tác với các anh."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["评估佛山工厂产能与质量体系", "Comparing factory capabilities", "Đánh giá công suất và hệ thống chất lượng ở Phật Sơn"],
        bg: "foshan_alternative_factory",
        npc: LIN,
        mood: "explaining",
        hot: ["certs", "press", "line"],
        vocab: ["生产能力", "设备水平", "员工规模", "质量体系", "出口经验"],
        note: ["Certificates are a start; asking for real records shows you know the difference.", "Chứng chỉ chỉ là khởi đầu; hỏi hồ sơ thực tế cho thấy bạn biết sự khác biệt."],
        t: [
          [
            [
              ["这是我们的质量体系证书，还有三年的出口记录。您想先看哪一部分？", "Here are our quality system certificates and three years of export records. Which first?", "Đây là chứng chỉ hệ thống chất lượng và hồ sơ xuất khẩu ba năm của chúng tôi. Anh/chị muốn xem phần nào trước?"],
              ["没问题，我们东南亚的客户不少。", "No problem; we have quite a few Southeast Asian clients.", "Không vấn đề, khách Đông Nam Á của chúng tôi khá nhiều."],
              [
                ["先看出口经验，特别是出口东南亚的记录，还有客户的退货率。", "Export experience first, especially to Southeast Asia, and the customer return rate.", "Xem kinh nghiệm xuất khẩu trước, nhất là hồ sơ xuất sang Đông Nam Á, và tỷ lệ trả hàng của khách."],
                ["证书有就行，不用看了。", "If you have certificates, that's enough.", "Có chứng chỉ là được, không cần xem."],
              ],
            ],
            [
              ["我们月产能八万台，员工三百人，三条自动化生产线。", "Monthly capacity eighty thousand, three hundred staff, three automated lines.", "Công suất tháng của chúng tôi tám mươi nghìn cái, ba trăm nhân viên, ba dây chuyền tự động."],
              ["淡季百分之六十，旺季差不多满。", "Sixty percent off-peak, nearly full in peak season.", "Mùa thấp điểm sáu mươi phần trăm, mùa cao điểm gần như kín."],
              [
                ["员工规模不大，但生产能力很强。旺季的时候，设备利用率大概是多少？", "Not a big workforce but strong capacity. What's utilisation in peak season?", "Quy mô nhân viên không lớn nhưng năng lực sản xuất rất mạnh. Mùa cao điểm hiệu suất thiết bị khoảng bao nhiêu?"],
                ["很大，没问题。", "Very big, no problem.", "Rất lớn, không vấn đề."],
              ],
            ],
            [
              ["您看这台冲压机，是去年新买的。我们的设备水平在佛山算比较好的。", "This press is new last year. Our equipment is among Foshan's better.", "Anh/chị xem máy dập này, năm ngoái mới mua. Trình độ thiết bị của chúng tôi ở Phật Sơn thuộc loại khá."],
              ["有，每天开机前都记录。", "Yes, logged before every start-up.", "Có, mỗi ngày trước khi chạy máy đều ghi."],
              [
                ["设备水平确实不错。设备的保养记录可以给我看一下吗？", "Good equipment indeed. May I see its maintenance log?", "Trình độ thiết bị đúng là tốt. Cho tôi xem hồ sơ bảo dưỡng thiết bị được không?"],
                ["很新，很好。", "Very new, very good.", "Rất mới, rất tốt."],
              ],
            ],
          ],
          [
            [
              ["您还有什么想了解的？", "What else would you like to know?", "Anh/chị còn muốn tìm hiểu gì không?"],
              ["电机我们自己做一半，另一半外购，来料都测噪音。", "We make half our motors and buy half, with noise tests at goods-in.", "Động cơ chúng tôi tự làm một nửa, nửa còn lại mua ngoài, đầu vào đều đo độ ồn."],
              [
                ["电机是自己生产还是外购？来料检验有没有噪音测试？", "Are motors made in-house or bought? Does goods-in test noise?", "Động cơ tự sản xuất hay mua ngoài? Kiểm tra đầu vào có đo độ ồn không?"],
                ["没有了，今天就到这儿吧。", "Nothing, let's stop here.", "Không còn, hôm nay tới đây thôi."],
              ],
            ],
            [
              ["跟您之前的供应商比，我们的优势在哪儿？", "Compared with your existing supplier, where's our edge?", "So với nhà cung cấp trước đây của anh/chị, ưu thế của chúng tôi ở đâu?"],
              ["说得很客观，我们会继续改进。", "Very fair; we'll keep improving.", "Nói rất khách quan, chúng tôi sẽ tiếp tục cải tiến."],
              [
                ["产能和自动化是你们的优势；不过东莞的工程支持更快，这点你们还需要证明。", "Capacity and automation are yours; Dongguan's engineering support is faster, which you still need to prove.", "Công suất và tự động hóa là ưu thế của các anh; nhưng hỗ trợ kỹ thuật ở Đông Quản nhanh hơn, điểm này các anh còn phải chứng minh."],
                ["你们都比他们好。", "You're better in every way.", "Các anh đều hơn họ."],
              ],
            ],
            [
              ["评估完了，您下一步怎么安排？", "Audit done. What's next?", "Đánh giá xong rồi, bước tiếp anh/chị sắp xếp thế nào?"],
              ["好，我让销售马上准备报价单。", "Good, I'll have sales prepare the quote now.", "Được, tôi bảo bên bán hàng chuẩn bị báo giá ngay."],
              [
                ["请您按三千台报一个价，包装和售后条件写清楚，我要跟东莞的报价做比较。", "Please quote for three thousand units with packaging and after-sales terms spelled out; I'll compare it with Dongguan's.", "Nhờ anh báo giá theo ba nghìn cái, ghi rõ điều kiện bao bì và hậu mãi, tôi sẽ so sánh với báo giá Đông Quản."],
                ["回去再说吧。", "We'll talk later.", "Về rồi tính."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["对比东莞与佛山两家报价单", "Comparing quotations", "So sánh báo giá Đông Quản và Phật Sơn"],
        bg: "foshan_alternative_factory",
        npc: LIN,
        mood: "negotiating",
        hot: ["cartons", "fan", "purifier"],
        vocab: ["报价差异", "成本优势", "服务条件", "综合评价", "比较分析"],
        note: ["The headline price is rarely the real price: add the extras before you compare.", "Giá niêm yết hiếm khi là giá thật: cộng các khoản phụ rồi hãy so sánh."],
        prop: { type: "supplier_scorecard_auditor", prompt: ["Put the two quotations side by side: add Foshan's packaging charge and read the real price gap.", "Đặt hai báo giá cạnh nhau: cộng phí bao bì của Phật Sơn và đọc mức chênh giá thật."], goal: { mode: "compare" } },
        t: [
          [
            [
              ["我们的单价是五十块，比东莞便宜四块。成本优势很明显吧？", "Our unit price is fifty, four less than Dongguan. A clear cost advantage, no?", "Đơn giá của chúng tôi là năm mươi đồng, rẻ hơn Đông Quản bốn đồng. Ưu thế chi phí rõ ràng chứ?"],
              ["您算得很仔细。包装我们可以再谈。", "You've done the sums carefully. We can talk about packaging.", "Anh/chị tính rất kỹ. Bao bì chúng ta có thể bàn thêm."],
              [
                ["算下来，{dish}。", "Worked out: {dish}.", "Tính ra thì {dish}."],
                ["对，便宜四块，很好。", "Yes, four cheaper, great.", "Đúng, rẻ bốn đồng, tốt lắm."],
              ],
            ],
            [
              ["两张报价单您都比较过了吧？报价差异有多大？", "You've compared both quotes? How big is the gap?", "Hai bản báo giá anh/chị đều so sánh rồi chứ? Chênh lệch báo giá lớn cỡ nào?"],
              ["没错，包装是另算的。", "That's right, packaging is extra.", "Không sai, bao bì tính riêng."],
              [
                ["单价便宜四块，可是包装另外收两块五，算下来每台只便宜一块五。", "Four cheaper per unit, but packaging is another 2.50, so really only 1.50 cheaper each.", "Đơn giá rẻ bốn đồng, nhưng bao bì thu thêm hai đồng rưỡi, tính ra mỗi cái chỉ rẻ một đồng rưỡi."],
                ["差四块钱。", "Four yuan.", "Chênh bốn đồng."],
              ],
            ],
            [
              ["做比较分析的时候，很多采购只看单价。您是怎么算的？", "When comparing, many buyers only look at unit price. How did you calculate?", "Khi phân tích so sánh, nhiều người mua chỉ xem đơn giá. Anh/chị tính thế nào?"],
              ["专业。那我们在服务条件上努力。", "Professional. We'll work on our service terms then.", "Chuyên nghiệp. Vậy chúng tôi cố gắng ở điều kiện dịch vụ."],
              [
                ["五十加两块五包装是五十二块五，比东莞的五十四只低一块五。", "Fifty plus 2.50 packaging is 52.50, only 1.50 below Dongguan's fifty-four.", "Năm mươi cộng hai đồng rưỡi bao bì là năm mươi hai đồng rưỡi, chỉ thấp hơn năm mươi tư của Đông Quản một đồng rưỡi."],
                ["我也只看单价。", "I only look at unit price too.", "Tôi cũng chỉ xem đơn giá."],
              ],
            ],
          ],
          [
            [
              ["除了价格，服务条件你们还看什么？", "Besides price, what service terms do you look at?", "Ngoài giá, điều kiện dịch vụ các anh/chị còn xem gì?"],
              ["我们可以考虑派工程师去东莞附近驻点。", "We could consider stationing an engineer near Dongguan.", "Chúng tôi có thể cân nhắc cử kỹ sư túc trực gần Đông Quản."],
              [
                ["售后。东莞的工程师能当天到现场，你们只能远程支持，出了问题会慢很多。", "After-sales. Dongguan's engineer is on site the same day; you only offer remote support, which is much slower when something goes wrong.", "Hậu mãi. Kỹ sư Đông Quản tới hiện trường trong ngày, các anh chỉ hỗ trợ từ xa, có vấn đề sẽ chậm hơn nhiều."],
                ["其他的都一样。", "Everything else is the same.", "Còn lại đều giống nhau."],
              ],
            ],
            [
              ["一块五的差别，对三千台来说也有四千五百块呢。", "One-fifty a unit is still forty-five hundred over three thousand units.", "Chênh một đồng rưỡi, với ba nghìn cái cũng là bốn nghìn năm trăm đồng đấy."],
              ["明白，你们要的是综合评价。", "I see; you want the overall picture.", "Hiểu rồi, các anh/chị cần đánh giá tổng hợp."],
              [
                ["是的，但还要考虑良品率。东莞百分之九十八点五，你们九十六点八，返工成本也要算进去。", "True, but factor in yield: Dongguan 98.5%, you 96.8%. Rework costs count too.", "Đúng, nhưng còn phải xét tỷ lệ hàng đạt. Đông Quản chín mươi tám phẩy năm phần trăm, các anh chín mươi sáu phẩy tám, chi phí làm lại cũng phải tính vào."],
                ["对，便宜就好。", "Right, cheap is good.", "Đúng, rẻ là tốt."],
              ],
            ],
            [
              ["您的比较分析什么时候有结论？", "When will your comparison reach a conclusion?", "Phân tích so sánh của anh/chị khi nào có kết luận?"],
              ["好，等您的好消息。", "Good, we'll wait for good news.", "Được, đợi tin tốt của anh/chị."],
              [
                ["我下周给陈经理做综合评价汇报，价格、质量、产能、交付四项打分，结果会通知您。", "Next week I present an overall evaluation to Mr Chen, scoring price, quality, capacity and delivery; I'll let you know the result.", "Tuần sau tôi báo cáo đánh giá tổng hợp cho anh Trần, chấm điểm bốn mục giá, chất lượng, công suất, giao hàng, kết quả sẽ báo anh."],
                ["很快就有。", "Soon.", "Sắp có rồi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["向陈经理汇报供应商综合评分", "A supplier evaluation meeting", "Báo cáo 陈经理 điểm đánh giá tổng hợp nhà cung cấp"],
        bg: "hcmc_trading_office",
        npc: CHEN,
        mood: "analytical",
        hot: ["board", "laptop", "map"],
        vocab: ["供应商评估", "评分标准", "交付能力", "合作风险", "综合判断"],
        note: ["Give the score, then the judgement it supports: numbers alone do not decide.", "Đưa ra điểm số rồi đến nhận định mà nó hỗ trợ: con số tự nó không quyết định."],
        prop: { type: "supplier_scorecard_auditor", prompt: ["Score both suppliers on the four weighted criteria and read the final scores for 陈经理.", "Chấm điểm hai nhà cung cấp theo bốn tiêu chí có trọng số và đọc điểm cuối cho 陈经理."], goal: { mode: "report" } },
        t: [
          [
            [
              ["佛山那边的供应商评估做完了？结果怎么样？", "The Foshan supplier evaluation's done? How did it come out?", "Đánh giá nhà cung cấp bên Phật Sơn xong rồi à? Kết quả thế nào?"],
              ["分数很接近，所以佛山可以做备选。", "Close scores, so Foshan makes a good backup.", "Điểm rất sát nhau, nên Phật Sơn có thể làm dự phòng."],
              [
                ["综合评分是{dish}，佛山可以做备选。", "Overall scores: {dish}; Foshan can be the backup.", "Điểm tổng hợp là {dish}, Phật Sơn có thể làm dự phòng."],
                ["佛山便宜，我们换佛山吧。", "Foshan's cheaper; let's switch.", "Phật Sơn rẻ hơn, mình đổi sang Phật Sơn đi."],
              ],
            ],
            [
              ["评分标准是怎么定的？给我讲讲结果。", "How did you set the criteria? Walk me through the result.", "Tiêu chuẩn chấm điểm định thế nào? Nói anh nghe kết quả."],
              ["权重合理，结论也清楚。", "Sensible weights and a clear conclusion.", "Trọng số hợp lý, kết luận cũng rõ."],
              [
                ["价格、质量各占三成，产能、交付各占两成。东莞八点二分，佛山八分，所以东莞做主力，佛山做备选。", "Price and quality thirty percent each, capacity and delivery twenty each. Dongguan 8.2, Foshan 8.0: Dongguan main, Foshan backup.", "Giá và chất lượng mỗi mục ba phần, công suất và giao hàng mỗi mục hai phần. Đông Quản tám phẩy hai, Phật Sơn tám điểm, nên Đông Quản làm chủ lực, Phật Sơn dự phòng."],
                ["我觉得两家都差不多。", "Both are about the same.", "Em thấy hai nhà gần như nhau."],
              ],
            ],
            [
              ["两家工厂打完分了吧？你的综合判断是什么？", "You've scored both? What's your overall judgement?", "Hai nhà máy chấm điểm xong rồi chứ? Nhận định tổng hợp của em là gì?"],
              ["好，数据支持你的结论。", "Good, the data backs your conclusion.", "Tốt, số liệu ủng hộ kết luận của em."],
              [
                ["我的判断是：东莞八点二分略高，继续做主力；佛山八分，价格和产能有优势，适合做备选。", "My judgement: Dongguan edges it at 8.2 and stays main; Foshan at 8.0, strong on price and capacity, suits a backup.", "Nhận định của em: Đông Quản tám phẩy hai nhỉnh hơn, tiếp tục làm chủ lực; Phật Sơn tám điểm, có ưu thế giá và công suất, hợp làm dự phòng."],
                ["还没打完，我再看看。", "Not finished; I'll keep looking.", "Chưa chấm xong, em xem thêm."],
              ],
            ],
          ],
          [
            [
              ["佛山价格分高，为什么总分还是低？", "Foshan scores higher on price, so why is its total lower?", "Phật Sơn điểm giá cao, sao tổng điểm vẫn thấp hơn?"],
              ["明白，质量和交付我们权重给得高。", "I see; we weight quality and delivery heavily.", "Hiểu rồi, chất lượng và giao hàng mình cho trọng số cao."],
              [
                ["因为质量和交付能力加起来占百分之五十，佛山这两项都只有七分。", "Quality and delivery together are fifty percent, and Foshan scores only seven on each.", "Vì chất lượng và năng lực giao hàng cộng lại chiếm năm mươi phần trăm, Phật Sơn hai mục này đều chỉ bảy điểm."],
                ["我也不知道，表格算的。", "No idea, the spreadsheet did it.", "Em cũng không biết, bảng tính tính ra."],
              ],
            ],
            [
              ["用两家供应商，合作风险在哪里？", "With two suppliers, where's the partnership risk?", "Dùng hai nhà cung cấp, rủi ro hợp tác ở đâu?"],
              ["对，管理成本会上升，但风险分散了。", "Right: more management overhead, but spread risk.", "Đúng, chi phí quản lý sẽ tăng, nhưng rủi ro được phân tán."],
              [
                ["王总可能会担心订单减少；两家的标准也要统一，不然质量会不一样。", "Mr Wang may fear losing orders, and both must share one standard or quality will diverge.", "Vương tổng có thể lo đơn giảm; tiêu chuẩn hai nhà cũng phải thống nhất, nếu không chất lượng sẽ khác nhau."],
                ["没有风险，两家都好。", "No risk; both are good.", "Không rủi ro, cả hai đều tốt."],
              ],
            ],
            [
              ["那你的建议是：订单怎么分？", "So your recommendation: how do we split orders?", "Vậy đề xuất của em là: chia đơn thế nào?"],
              ["好，就按你的方案执行。", "Good, we'll go with your plan.", "Được, cứ làm theo phương án của em."],
              [
                ["东莞继续做主力，占百分之八十；佛山先做百分之二十的台扇，半年后再评估。", "Dongguan stays main supplier at eighty percent; Foshan starts with twenty percent of desk fans, reviewed in six months.", "Đông Quản tiếp tục làm chủ lực, chiếm tám mươi phần trăm; Phật Sơn làm trước hai mươi phần trăm quạt bàn, nửa năm sau đánh giá lại."],
                ["一家一半吧。", "Half each.", "Mỗi nhà một nửa."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e6",
        title: ["与王总沟通供应链韧性策略", "Maintaining both relationships", "Trao đổi với 王总 về chiến lược chuỗi cung ứng bền vững"],
        bg: "dongguan_conference_room",
        npc: WANG,
        mood: "concerned",
        hot: ["tea", "contract", "screen"],
        vocab: ["长期合作", "供应链韧性", "合作关系", "透明度", "风险分散"],
        note: ["Telling a partner yourself, before they hear it elsewhere, protects the relationship.", "Tự nói với đối tác trước khi họ nghe từ người khác là cách giữ gìn quan hệ."],
        t: [
          [
            [
              ["小林，我听说你们去佛山看工厂了。是对我们不满意吗？", "Xiao Lin, I hear you visited a factory in Foshan. Are you unhappy with us?", "Tiểu Lâm, tôi nghe nói các em đi Phật Sơn xem nhà máy. Không hài lòng với chúng tôi à?"],
              ["谢谢你直接告诉我。这样的透明度，我尊重。", "Thanks for telling me straight. I respect that transparency.", "Cảm ơn em nói thẳng với tôi. Sự minh bạch như vậy tôi tôn trọng."],
              [
                ["不是。您仍然是我们的主要供应商。去佛山是为了供应链韧性，万一出问题，我们有备选。", "No. You remain our main supplier. Foshan is about supply-chain resilience, a backup in case something goes wrong.", "Không ạ. Anh vẫn là nhà cung cấp chính của chúng tôi. Đi Phật Sơn là vì sức bền chuỗi cung ứng, lỡ có vấn đề thì có phương án dự phòng."],
                ["我们只是去看看，没什么。", "We just had a look, nothing more.", "Chúng tôi chỉ đi xem thôi, không có gì."],
              ],
            ],
            [
              ["说实话，听到你们找了佛山的工厂，我心里不太舒服。", "Honestly, hearing you found a Foshan plant didn't sit well with me.", "Nói thật, nghe các em tìm nhà máy ở Phật Sơn, trong lòng tôi không thoải mái lắm."],
              ["你这么说，我就放心了。", "Put like that, I'm reassured.", "Em nói vậy tôi yên tâm rồi."],
              [
                ["我理解。所以我想当面跟您说清楚：八成订单还是给您，佛山只是风险分散。", "I understand, which is why I wanted to tell you face to face: eighty percent of orders stay with you; Foshan just spreads the risk.", "Em hiểu. Nên em muốn trực tiếp nói rõ với anh: tám phần đơn vẫn giao cho anh, Phật Sơn chỉ để phân tán rủi ro."],
                ["这是公司的决定，我也没办法。", "It's company policy; nothing I can do.", "Đây là quyết định của công ty, em cũng không làm gì được."],
              ],
            ],
            [
              ["电机的事以后，你们对我们的合作关系还有信心吗？", "After the motor problem, do you still have faith in our relationship?", "Sau chuyện động cơ, các em còn tin vào quan hệ hợp tác của chúng ta không?"],
              ["好，我们一起把这个合作做长。", "Good, let's make this partnership last together.", "Được, chúng ta cùng làm cho hợp tác này lâu dài."],
              [
                ["有信心。你们处理问题的速度和透明度，让我们更愿意长期合作。我们也开发了佛山做备选，这个我想直接告诉您。", "Yes. Your speed and transparency in handling it make us keener on long-term work. We've also qualified Foshan as a backup, and I wanted to tell you directly.", "Có ạ. Tốc độ và sự minh bạch khi các anh xử lý vấn đề khiến chúng tôi càng muốn hợp tác lâu dài. Chúng tôi cũng đã phát triển Phật Sơn làm dự phòng, việc này em muốn nói thẳng với anh."],
                ["还可以，看下一批吧。", "So-so; let's see the next batch.", "Cũng được, xem lô sau đã."],
              ],
            ],
          ],
          [
            [
              ["那我们怎么做，才能拿到更多订单？", "So what do we do to win more orders?", "Vậy chúng tôi làm thế nào mới được nhiều đơn hơn?"],
              ["明白，用数据说话。", "Understood: let the numbers speak.", "Hiểu rồi, để số liệu lên tiếng."],
              [
                ["保持质量稳定、交付准时，每季度我们一起看评分。分数好，订单自然会增加。", "Keep quality stable and deliveries on time, and we review the scores together every quarter. Good scores bring more orders.", "Giữ chất lượng ổn định, giao hàng đúng hạn, mỗi quý chúng ta cùng xem điểm. Điểm tốt thì đơn tự nhiên tăng."],
                ["价格再低一点就行。", "Just be a bit cheaper.", "Giá thấp thêm chút là được."],
              ],
            ],
            [
              ["你觉得，好的合作关系最重要的是什么？", "What matters most in a good partnership, do you think?", "Theo em, điều quan trọng nhất trong quan hệ hợp tác tốt là gì?"],
              ["说得好，这也是我做生意的原则。", "Well said; that's my business principle too.", "Nói hay, đó cũng là nguyên tắc làm ăn của tôi."],
              [
                ["是透明度和互相负责。有问题早说，有变化先沟通。", "Transparency and mutual accountability: raise problems early, discuss changes first.", "Là minh bạch và cùng chịu trách nhiệm. Có vấn đề nói sớm, có thay đổi trao đổi trước."],
                ["是价格合适。", "A fair price.", "Là giá phù hợp."],
              ],
            ],
            [
              ["明年你们还打算增加新产品吗？", "Are you planning new products next year?", "Năm sau các em còn định thêm sản phẩm mới không?"],
              ["好！那我们研发部门也要早点准备。", "Great! Our R&D team had better get ready early.", "Tốt! Vậy bộ phận nghiên cứu phát triển của chúng tôi cũng phải chuẩn bị sớm."],
              [
                ["打算开发一个适合越南公寓的新系列，风扇和加湿器，希望跟您一起做长期合作。", "We plan a new range for Vietnamese apartments, fans and humidifiers, and hope to develop it with you long-term.", "Có định phát triển một dòng mới hợp với căn hộ Việt Nam, quạt và máy tạo ẩm, mong được hợp tác lâu dài cùng anh."],
                ["还不确定。", "Not sure yet.", "Chưa chắc."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
