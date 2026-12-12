import type { ArcSrc } from "@/data/story/author";
import { ANNA, H, LEGAL, LI, OFFICE, WANG, ZHANG } from "../world";

/** HSK 6 · 北京租房市场与住房选择: a lease dispute, the economics of renting near 北大, and a better system for new students. */
export const PKU_HSK6: ArcSrc[] = [
  {
    id: "arc1",
    title: ["一场复杂的租赁纠纷", "A Legal Dispute Over an Apartment Lease", "Một vụ tranh chấp thuê nhà phức tạp"],
    summary: ["Now a graduate student, 小林 holds a two-year lease. 李阿姨 wants it ended early to sell the flat. Read the contract, get legal advice at 北大, negotiate a written settlement, and complete the handover.", "Giờ là nghiên cứu sinh, 小林 có hợp đồng hai năm. Cô Lý muốn chấm dứt sớm để bán nhà. Đọc hợp đồng, nhờ tư vấn pháp lý ở Bắc Đại, thương lượng thỏa thuận bằng văn bản và hoàn tất bàn giao."],
    events: [
      {
        id: "e1",
        title: ["房东突然要求提前解约", "The landlord wants to end the lease", "Chủ nhà đột ngột đòi chấm dứt hợp đồng"],
        bg: "pku_shared",
        npc: LI,
        mood: "apologetic",
        hot: H("pku_shared", "agreement", "sofa"),
        prop: { type: "lease_contract_inspector", prompt: ["Read the lease and flag the clause that contradicts the rest of the contract.", "Đọc hợp đồng và đánh dấu điều khoản mâu thuẫn với phần còn lại."], pku: "terminate" },
        opts: [
          ["阿姨，我理解您的难处，但合同期限还有一年，单方面解除需要承担违约责任。", "I understand your situation, but there's a year left on the lease; ending it unilaterally carries liability for breach.", "Cô ơi, cháu hiểu khó khăn của cô, nhưng hợp đồng còn một năm, đơn phương chấm dứt phải chịu trách nhiệm vi phạm.", true, ["Acknowledge first (我理解…), then cite the contract: firm without being rude.", "Thừa nhận trước (我理解…), rồi dẫn hợp đồng: cứng rắn mà không thô lỗ."]],
          ["那条手写的补充条款和违约条款矛盾，合同效力上恐怕站不住。", "That handwritten add-on contradicts the breach clause; it probably won't hold up.", "Điều khoản bổ sung viết tay đó mâu thuẫn với điều khoản vi phạm, về hiệu lực e là không đứng vững."],
          ["如果您确实要卖房，我们可以协商解除，但条件要谈清楚。", "If you really must sell, we can agree to end it, but the terms need to be clear.", "Nếu cô thật sự phải bán nhà, mình có thể thỏa thuận chấm dứt, nhưng điều kiện phải bàn rõ."],
        ],
        wrong: [
          ["这家餐厅的烤鸭皮特别脆。", "This restaurant's roast duck skin is really crispy.", "Da vịt quay quán này giòn lắm."],
          ["我在准备下个月的马拉松。", "I'm training for next month's marathon.", "Tôi đang chuẩn bị cho giải marathon tháng sau."],
        ],
        v: [
          { npc: ["小林，咱们也是老熟人了，阿姨不好意思，我儿子要结婚，这套房子得卖了。你下个月能搬走吗？合同上写了我可以随时收回。", "Xiao Lin, we go back a long way, and I'm sorry, but my son's getting married and I have to sell the flat. Can you move out next month? The contract says I can take it back anytime.", "小林 à, cô cháu mình quen biết lâu rồi, cô ngại quá, con trai cô sắp cưới, căn này phải bán. Tháng sau cháu dọn được không? Hợp đồng ghi cô có thể lấy lại bất cứ lúc nào."], ok: ["……你说得也对。那我们好好谈谈，看怎么协商解除。", "…You have a point. Then let's talk properly about ending it by agreement.", "…Cháu nói cũng đúng. Vậy mình nói chuyện đàng hoàng xem thỏa thuận chấm dứt thế nào."] },
          {
            npc: ["房子我已经找到买家了，月底就要交房。", "I've found a buyer; the flat has to be handed over at month-end.", "Cô tìm được người mua rồi, cuối tháng phải giao nhà."],
            ok: ["行，那你说说你的条件。", "OK, tell me your terms.", "Được, cháu nói điều kiện của cháu đi."],
            say: [["合同还有一年，您单方面解约要承担违约责任。", "There's a year left; ending it alone means liability for breach.", "Hợp đồng còn một năm, cô đơn phương chấm dứt phải chịu trách nhiệm vi phạm.", "formal"], ["补充条款跟违约条款是矛盾的。", "The add-on clause contradicts the breach clause.", "Điều khoản bổ sung mâu thuẫn với điều khoản vi phạm.", "direct"], ["可以协商解除，但要给我合理的时间和补偿。", "We can agree to end it, but I need reasonable time and compensation.", "Có thể thỏa thuận chấm dứt, nhưng phải cho cháu thời gian và bồi thường hợp lý.", "detailed"]],
          },
          {
            npc: ["我也不想这样，可家里实在没办法。", "I don't want this either, but the family has no choice.", "Cô cũng không muốn thế, nhưng nhà thật sự hết cách."],
            ok: ["你这么讲道理，我们就好商量。", "Since you're being reasonable, we can work it out.", "Cháu biết lý lẽ như vậy thì mình dễ bàn."],
            say: [["我能理解，但合同是双方签的，要按合同来。", "I understand, but we both signed; it goes by the contract.", "Cháu hiểu, nhưng hợp đồng hai bên đã ký, phải theo hợp đồng.", "polite"], ["“随时收回”这一条，法律上恐怕没有效力。", "That 'take it back anytime' line probably has no legal force.", "Điều 'lấy lại bất cứ lúc nào' e là về pháp lý không có hiệu lực.", "formal"], ["我们坐下来谈谈协商解除的条件吧。", "Let's sit down and talk about terms for ending it.", "Mình ngồi xuống bàn điều kiện chấm dứt nhé.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["那你想怎么样？", "So what do you want?", "Vậy cháu muốn thế nào?"], ok: ["你先去问问，我们周末再谈。", "Go and ask; we'll talk again at the weekend.", "Cháu đi hỏi trước, cuối tuần mình bàn tiếp."], say: [["我想先咨询一下学校的法律援助，再给您答复。", "I'd like legal-aid advice at school first, then I'll reply.", "Cháu muốn hỏi trợ giúp pháp lý của trường trước rồi trả lời cô.", "formal"], ["给我几天时间，我了解一下自己的权利。", "Give me a few days to understand my rights.", "Cho cháu vài ngày tìm hiểu quyền của mình.", "polite"]] },
            { npc: ["你不会去告我吧？", "You're not going to sue me, are you?", "Cháu sẽ không kiện cô chứ?"], ok: ["好，那我就放心了。", "Good, that's a relief.", "Được, vậy cô yên tâm."], say: [["不会，我只想有个公平的解决办法。", "No, I just want a fair solution.", "Không đâu, cháu chỉ muốn cách giải quyết công bằng.", "warm"], ["我希望协商解决，不想走到那一步。", "I'd like to settle it by agreement, not go that far.", "Cháu mong thương lượng giải quyết, không muốn đi đến bước đó.", "polite"]] },
            { npc: ["买家催得很急，你能不能快点决定？", "The buyer is pushing hard; can you decide quickly?", "Người mua giục gấp lắm, cháu quyết nhanh được không?"], ok: ["好吧，三天就三天。", "All right, three days it is.", "Thôi được, ba ngày thì ba ngày."], say: [["三天内我给您书面答复。", "I'll reply in writing within three days.", "Trong ba ngày cháu trả lời cô bằng văn bản.", "direct"], ["我理解您着急，但这件事不能太仓促。", "I understand the rush, but this can't be hurried.", "Cháu hiểu cô gấp, nhưng việc này không thể vội.", "polite"]] },
          ],
        ],
      },
      {
        id: "e2",
        title: ["了解租客的合法权益", "Understand tenant rights", "Hiểu quyền lợi hợp pháp của người thuê"],
        bg: "pku_legal",
        npc: LEGAL,
        hot: H("pku_legal", "book", "contract", "sign"),
        opts: [
          ["周老师，房东要提前解约，我想知道按照合同约定我有哪些权利和义务。", "The landlord wants to end the lease early; I'd like to know my rights and obligations under the contract.", "Thầy Chu, chủ nhà muốn chấm dứt sớm, em muốn biết theo hợp đồng em có những quyền và nghĩa vụ gì.", true, ["权利义务 is the pair you ask about in a legal consultation; frame it on 合同约定.", "权利义务 là cặp từ hỏi khi tư vấn pháp lý; đặt trên cơ sở 合同约定."]],
          ["房东“随时收回”的补充条款有法律依据吗？", "Is there a legal basis for the landlord's 'take it back anytime' clause?", "Điều khoản bổ sung 'lấy lại bất cứ lúc nào' của chủ nhà có căn cứ pháp lý không?"],
          ["房子卖了以后，租赁关系还继续有效吗？", "After a sale, does the tenancy continue?", "Sau khi bán nhà, quan hệ thuê nhà có còn hiệu lực không?"],
        ],
        wrong: [
          ["我的论文题目是关于古代诗歌的。", "My thesis is about classical poetry.", "Đề tài luận văn của em về thơ cổ."],
          ["周末我想去香山看红叶。", "I want to see the red leaves at Fragrant Hills this weekend.", "Cuối tuần em muốn đi Hương Sơn ngắm lá đỏ."],
        ],
        v: [
          { npc: ["请坐。这是免费的法律咨询。你把合同给我看看，说说情况。", "Have a seat. This consultation is free. Show me the contract and tell me what happened.", "Mời ngồi. Tư vấn pháp lý ở đây miễn phí. Em đưa hợp đồng thầy xem, kể tình hình đi."], ok: ["合同约定很清楚：任何一方单方面解除，都要付一个月租金的违约金。另外，买卖不破租赁，房子卖了，租赁关系原则上继续有效。", "The contract is clear: whoever ends it unilaterally pays one month's rent as a penalty. And under the 'sale doesn't break a lease' rule, the tenancy in principle continues after a sale.", "Hợp đồng ghi rất rõ: bên nào đơn phương chấm dứt đều trả một tháng tiền nhà tiền phạt. Ngoài ra, theo nguyên tắc 'mua bán không phá vỡ hợp đồng thuê', nhà bán rồi quan hệ thuê về nguyên tắc vẫn tiếp tục."] },
          {
            npc: ["你遇到了什么问题？", "What problem have you run into?", "Em gặp vấn đề gì?"],
            ok: ["你的合法权益是受保护的，关键是合同里怎么写。", "Your lawful rights are protected; what matters is what the contract says.", "Quyền lợi hợp pháp của em được bảo vệ, mấu chốt là hợp đồng ghi thế nào."],
            say: [["房东要提前解约，我想了解自己的权利义务。", "The landlord wants out early; I want to understand my rights and duties.", "Chủ nhà muốn chấm dứt sớm, em muốn hiểu quyền và nghĩa vụ của mình.", "direct"], ["合同里有一条手写的补充条款，有效吗？", "There's a handwritten add-on clause; is it valid?", "Hợp đồng có một điều bổ sung viết tay, có hiệu lực không?", "polite"], ["房东卖房，我的租赁关系会怎么样？", "If the landlord sells, what happens to my tenancy?", "Chủ nhà bán nhà thì quan hệ thuê của em sẽ ra sao?", "detailed"]],
          },
          {
            npc: ["很多同学都是等到出了事才来咨询。你的情况怎么样？", "Many students only come once things go wrong. What's your situation?", "Nhiều bạn đợi có chuyện mới đến tư vấn. Tình hình của em thế nào?"],
            ok: ["你的问题问得很准。我们一条一条看法律依据。", "You've asked precisely the right questions. Let's go through the legal basis point by point.", "Câu hỏi của em rất trúng. Mình xem căn cứ pháp lý từng điều."],
            say: [["房东想解约，我想知道法律上怎么规定。", "The landlord wants to end it; I want to know what the law says.", "Chủ nhà muốn chấm dứt, em muốn biết pháp luật quy định thế nào.", "polite"], ["房东说合同写了随时收回，这合法吗？", "The landlord says the contract allows taking it back anytime; is that legal?", "Chủ nhà nói hợp đồng ghi lấy lại bất cứ lúc nào, vậy có hợp pháp không?", "direct"], ["卖房以后，买家能直接让我搬走吗？", "After the sale, can the buyer make me leave right away?", "Bán nhà rồi người mua có thể bắt em dọn đi ngay không?", "detailed"]],
          },
        ],
        more: [
          [
            { npc: ["那条补充条款和违约条款冲突，而且排除了你的主要权利，效力有问题。你打算怎么处理？", "That add-on conflicts with the breach clause and strips your main rights; its validity is doubtful. How will you handle it?", "Điều bổ sung đó xung đột với điều khoản vi phạm và loại bỏ quyền chính của em, hiệu lực có vấn đề. Em định xử lý thế nào?"], ok: ["很好，有理有节。记住，所有约定都要书面化。", "Good: principled and measured. Remember, put every agreement in writing.", "Tốt, có lý có chừng mực. Nhớ là mọi thỏa thuận đều phải bằng văn bản."], say: [["我想先协商，争取合理的补偿和搬家时间。", "I'll negotiate first for fair compensation and time to move.", "Em muốn thương lượng trước, đòi bồi thường và thời gian chuyển nhà hợp lý.", "detailed"], ["我不想打官司，希望双方协商解决。", "I don't want to go to court; I'd like us to settle it.", "Em không muốn kiện tụng, mong hai bên thương lượng giải quyết.", "polite"]] },
            { npc: ["你可以要求哪些补偿，你想过吗？", "Have you thought about what compensation you can ask for?", "Em đã nghĩ mình có thể đòi những khoản bồi thường nào chưa?"], ok: ["思路很清楚。把这些写成方案带去谈。", "Clear thinking. Write it up as a proposal to take to the talks.", "Suy nghĩ rất rõ. Viết thành phương án mang đi đàm phán."], say: [["违约金、搬迁费用，还有押金全额退还。", "The penalty, moving costs, and the full deposit back.", "Tiền phạt, chi phí chuyển nhà, và hoàn đủ tiền cọc.", "direct"], ["一个月租金的违约金，再加搬家的实际费用。", "One month's rent as penalty, plus actual moving costs.", "Tiền phạt một tháng tiền nhà, cộng chi phí chuyển nhà thực tế.", "detailed"]] },
            { npc: ["谈判的时候，最要注意什么？", "In the negotiation, what matters most?", "Khi đàm phán, điều gì cần chú ý nhất?"], ok: ["对。情绪稳定，证据齐全。", "Right: stay calm, have your evidence ready.", "Đúng. Giữ bình tĩnh, bằng chứng đầy đủ."], say: [["以合同为依据，结果要写成书面协议。", "Base it on the contract and put the result in writing.", "Lấy hợp đồng làm căn cứ, kết quả phải thành thỏa thuận văn bản.", "formal"], ["别着急答应，每一条都确认清楚。", "Don't agree too fast; confirm every point.", "Đừng vội đồng ý, xác nhận rõ từng điều.", "direct"]] },
          ],
        ],
      },
      {
        id: "e3",
        title: ["协商解决租赁问题", "Negotiate a settlement", "Thương lượng giải quyết vấn đề thuê nhà"],
        bg: "pku_legal",
        npc: LI,
        mood: "skeptical",
        hot: H("pku_legal", "contract", "form", "lamp"),
        opts: [
          ["我的和解方案是：两个月后搬走，您承担搬迁费用和一个月租金的经济补偿，押金全额退还，我们签书面协议。", "My settlement proposal: I move out in two months; you cover moving costs plus one month's rent in compensation, the full deposit comes back, and we sign a written agreement.", "Phương án hòa giải của cháu: hai tháng sau cháu dọn đi; cô chịu chi phí chuyển nhà và bồi thường một tháng tiền nhà, hoàn đủ cọc, mình ký thỏa thuận văn bản.", true, ["A full proposal in one breath (时间 + 费用 + 押金 + 书面) signals you've prepared.", "Đưa trọn phương án một lần (thời gian + chi phí + cọc + văn bản) cho thấy mình đã chuẩn bị."]],
          ["时间上我可以让步，但经济补偿不能少，这关系到双方利益的平衡。", "I can give on timing, but not on compensation; it's about balancing both sides' interests.", "Về thời gian cháu có thể nhượng bộ, nhưng bồi thường không thể ít, đây là cân bằng lợi ích hai bên."],
          ["我们把谈判条件一条一条写下来，确认无误再签字。", "Let's write each term down and sign once we've checked it.", "Mình ghi từng điều kiện ra, xác nhận không sai rồi ký."],
        ],
        wrong: [
          ["这本小说我已经看了三遍了。", "I've read this novel three times.", "Cuốn tiểu thuyết này tôi đọc ba lần rồi."],
          ["明天降温，记得多穿点。", "It's getting colder tomorrow; wrap up.", "Mai trời trở lạnh, nhớ mặc thêm áo."],
        ],
        v: [
          { npc: ["周老师也在，我们就把话说开吧。你提个条件。", "Teacher Zhou is here too, so let's be frank. Name your terms.", "Thầy Chu cũng ở đây, mình nói thẳng đi. Cháu ra điều kiện."], ok: ["两个月可以，搬家费我出，补偿……一个月就一个月。写协议吧。", "Two months is fine, I'll pay the moving costs, and compensation… one month, fine. Let's write it up.", "Hai tháng được, tiền chuyển nhà cô trả, bồi thường… một tháng thì một tháng. Viết thỏa thuận đi."] },
          {
            npc: ["我最多给你五百块搬家费，别的就算了吧。", "I'll give you 500 for moving at most; forget the rest.", "Cô cho cháu tối đa 500 tiền chuyển nhà, còn lại thôi nhé."],
            ok: ["……好吧，按合同来，我认。", "…All right, by the contract; I accept.", "…Thôi được, theo hợp đồng, cô chịu."],
            say: [["按合同，单方面解约要付一个月租金，这是底线。", "Under the contract, ending it alone costs one month's rent; that's the minimum.", "Theo hợp đồng, đơn phương chấm dứt phải trả một tháng tiền nhà, đó là mức tối thiểu.", "formal"], ["搬家的时间我可以配合，补偿得按合同。", "I can work with the timing; compensation follows the contract.", "Thời gian chuyển cháu có thể phối hợp, bồi thường phải theo hợp đồng.", "detailed"], ["我们把条件写清楚，再一起签字。", "Let's write the terms out, then sign together.", "Mình ghi rõ điều kiện rồi cùng ký.", "polite"]],
          },
          {
            npc: ["一个月房租的补偿？太多了吧。", "A month's rent in compensation? Isn't that too much?", "Bồi thường một tháng tiền nhà? Nhiều quá không?"],
            ok: ["你这么说，我也没什么好反驳的。就这么定。", "Put like that, I can't argue. Agreed.", "Cháu nói vậy thì cô cũng không cãi được. Cứ thế đi."],
            say: [["这是合同里写的违约金，不是我多要的。", "That's the penalty in the contract, not extra I'm asking.", "Đó là tiền phạt ghi trong hợp đồng, không phải cháu đòi thêm.", "direct"], ["您提前卖房，我的损失也是实实在在的。", "With you selling early, my losses are real too.", "Cô bán nhà sớm, thiệt hại của cháu cũng là thật.", "detailed"], ["我们照顾双方利益，书面协议写清楚。", "Let's look after both interests and write it clearly.", "Mình cân nhắc lợi ích hai bên, thỏa thuận văn bản ghi rõ.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["协议里押金什么时候退？", "When does the agreement say the deposit is returned?", "Trong thỏa thuận, cọc khi nào hoàn?"], ok: ["行，写上。", "Fine, put it in.", "Được, ghi vào."], say: [["交接验收以后七天内，转账退还。", "Within seven days of the handover inspection, by transfer.", "Trong bảy ngày sau khi nghiệm thu bàn giao, hoàn bằng chuyển khoản.", "detailed"], ["交钥匙当天退，比较简单。", "On key-handover day; simpler.", "Hoàn ngay hôm giao chìa, đơn giản hơn.", "direct"]] },
            { npc: ["这样大家都能接受。谢谢你没有为难我。", "Everyone can accept this. Thank you for not making it hard for me.", "Như vậy ai cũng chấp nhận được. Cảm ơn cháu không làm khó cô."], ok: ["好，周老师帮我们看看协议。", "Good, Teacher Zhou will check the agreement for us.", "Được, thầy Chu xem giúp thỏa thuận."], say: [["也谢谢您，能协商解决最好。", "Thank you too; settling it by agreement is best.", "Cũng cảm ơn cô, thương lượng giải quyết là tốt nhất.", "warm"], ["我们都退了一步，这个结果挺好。", "We both gave a little; it's a good result.", "Hai bên đều nhường một bước, kết quả này tốt.", "polite"]] },
            { npc: ["协议一式两份，你检查一下。", "Two copies of the agreement; please check them.", "Thỏa thuận làm hai bản, cháu kiểm tra đi."], ok: ["那就签吧。", "Then let's sign.", "Vậy ký nhé."], say: [["金额、日期、签名都没问题。", "Amounts, dates and signatures are all fine.", "Số tiền, ngày tháng, chữ ký đều không vấn đề.", "direct"], ["请把补偿金额也用大写写一遍。", "Please write the compensation amount in words too.", "Phiền cô viết thêm số tiền bồi thường bằng chữ.", "formal"]] },
          ],
        ],
      },
      {
        id: "e4",
        title: ["办理退房交接", "Complete the handover", "Làm thủ tục bàn giao trả nhà"],
        bg: "pku_shared",
        npc: LI,
        hot: H("pku_shared", "meter", "fridge", "agreement"),
        opts: [
          ["阿姨，我们按验收记录一项一项核对，水电表读数也拍照，结清费用后签书面确认。", "Let's check each item against the inspection record, photograph the meter readings, settle the bills, and then sign a written confirmation.", "Cô ơi, mình đối chiếu từng mục theo biên bản nghiệm thu, chụp chỉ số đồng hồ điện nước, thanh toán xong thì ký xác nhận văn bản.", true, ["A handover is a checklist: 验收记录 → 读数 → 结清费用 → 书面确认.", "Bàn giao là một danh sách: 验收记录 → 读数 → 结清费用 → 书面确认."]],
          ["我已经履行了协议里的义务，今天把钥匙和门禁卡都交给您。", "I've fulfilled my obligations under the agreement; today I hand over the keys and access card.", "Cháu đã thực hiện nghĩa vụ trong thỏa thuận, hôm nay giao chìa khóa và thẻ ra vào cho cô."],
          ["交接以后如果还有问题，按协议里的纠纷处理办法来。", "If anything comes up after the handover, we follow the agreement's dispute procedure.", "Sau bàn giao nếu còn vấn đề, làm theo cách xử lý tranh chấp trong thỏa thuận."],
        ],
        wrong: [
          ["我最近迷上了做咖啡拉花。", "I've got into latte art lately.", "Dạo này tôi mê vẽ hình trên cà phê."],
          ["这个周末学校有篮球决赛。", "There's a basketball final at school this weekend.", "Cuối tuần này trường có chung kết bóng rổ."],
        ],
        v: [
          { npc: ["今天交房，你都准备好了吗？", "It's handover day. Are you ready?", "Hôm nay giao nhà, cháu chuẩn bị xong chưa?"], ok: ["你做事真细致。电费我按读数算好了，押金和补偿下午一起转给你。", "You're really meticulous. I've worked out electricity from the readings; the deposit and compensation go out this afternoon.", "Cháu làm việc kỹ thật. Tiền điện cô tính theo chỉ số rồi, cọc và bồi thường chiều nay chuyển luôn."] },
          {
            npc: ["房子看着挺干净的，我们开始吧。", "The flat looks clean; let's start.", "Nhà trông sạch sẽ, mình bắt đầu nhé."],
            ok: ["好，书面确认我们一人一份。", "Good, one written confirmation each.", "Được, xác nhận văn bản mỗi người một bản."],
            say: [["我们照着验收记录一项一项看。", "Let's go item by item from the inspection record.", "Mình theo biên bản nghiệm thu xem từng mục.", "direct"], ["钥匙、门禁卡都在这儿，我的义务都履行了。", "Keys and access card are here; I've met my obligations.", "Chìa khóa, thẻ ra vào đều ở đây, nghĩa vụ của cháu đã hoàn thành.", "detailed"], ["以后有问题，就按协议处理。", "Any later issue, we follow the agreement.", "Sau này có vấn đề thì xử lý theo thỏa thuận.", "polite"]],
          },
          {
            npc: ["水电费还剩多少没交？", "How much is left on the utilities?", "Tiền điện nước còn thiếu bao nhiêu?"],
            ok: ["没错，结清了。我们签字吧。", "Right, all settled. Let's sign.", "Đúng, thanh toán xong. Mình ký nhé."],
            say: [["我拍了今天的读数，算到今天为止。", "I photographed today's readings; it's calculated up to today.", "Cháu chụp chỉ số hôm nay, tính đến hôm nay.", "detailed"], ["一共一百二十三块，我现在转给您，费用就结清了。", "123 in total; I'll transfer it now, and we're settled.", "Tổng 123 tệ, cháu chuyển ngay, vậy là thanh toán xong.", "direct"], ["结清以后，我们签一个书面确认。", "Once settled, let's sign a written confirmation.", "Thanh toán xong mình ký một bản xác nhận.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["这一年多，谢谢你把房子照顾得这么好。", "Thank you for looking after the flat so well for over a year.", "Hơn một năm qua, cảm ơn cháu đã giữ nhà tốt như vậy."], ok: ["以后在北京有事，就给阿姨打电话。", "If you need anything in Beijing, call me.", "Sau này ở Bắc Kinh có gì cứ gọi cô."], say: [["也谢谢您，这段时间住得很开心。", "Thank you too; I've been happy here.", "Cũng cảm ơn cô, thời gian qua cháu ở rất vui.", "warm"], ["虽然有点波折，但我们处理得很好。", "There were bumps, but we handled them well.", "Tuy có trắc trở nhưng mình xử lý rất tốt.", "detailed"]] },
            { npc: ["你以后打算住哪儿？", "Where will you live next?", "Sau này cháu định ở đâu?"], ok: ["那挺好，祝你顺利。", "That's good; all the best.", "Vậy tốt, chúc cháu thuận lợi."], say: [["先住学校宿舍，正好申请到了名额。", "The campus dorm for now; I got a place.", "Tạm ở ký túc xá trường, vừa xin được suất.", "direct"], ["还在比较，可能去海淀黄庄附近。", "Still comparing; maybe near Haidian Huangzhuang.", "Vẫn đang so sánh, có thể gần Hải Điến Hoàng Trang.", "detailed"]] },
            { npc: ["交接都完了。还有什么要补充的吗？", "The handover's done. Anything to add?", "Bàn giao xong rồi. Còn gì cần bổ sung không?"], ok: ["对，一定要注销。你想得真周到。", "Right, you must cancel it. Very thoughtful.", "Đúng, nhất định phải hủy. Cháu chu đáo thật."], say: [["我会去派出所更新住宿登记。", "I'll update my registration at the police station.", "Cháu sẽ đến đồn công an cập nhật đăng ký tạm trú.", "direct"], ["没有了，住宿登记我自己去改。", "No; I'll change the registration myself.", "Không ạ, đăng ký tạm trú cháu tự đi đổi.", "polite"]] },
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["在北大附近租房，真的划算吗？", "Is Renting Near Peking University Worth It?", "Thuê nhà gần Bắc Đại có thật sự đáng?"],
    summary: ["A year later, 小林 looks at the bigger picture with 小王 and 张先生: how 海淀's neighbourhoods compare, why rents near 北大 run high, the hidden cost of cheap flats, and a forum debate on living on or off campus.", "Một năm sau, 小林 nhìn bức tranh lớn cùng 小王 và 张先生: các khu ở Hải Điến so với nhau thế nào, vì sao giá gần Bắc Đại cao, chi phí ẩn của nhà rẻ, và tranh luận ở diễn đàn về ở trong hay ngoài trường."],
    events: [
      {
        id: "e1",
        title: ["比较海淀区的不同区域", "Compare Haidian neighbourhoods", "So sánh các khu ở Hải Điến"],
        bg: "pku_campus",
        npc: WANG,
        hot: H("pku_campus", "map", "board", "gate"),
        prop: { type: "haidian_neighborhood_matrix", prompt: ["Weight rent against commute time, then rank the six areas by total monthly cost.", "Cân giá thuê với thời gian đi lại, rồi xếp hạng sáu khu theo tổng chi phí mỗi tháng."], pku: "full" },
        opts: [
          ["综合评估下来，海淀黄庄租金水平最高，但交通可达性最好；回龙观便宜，配套设施和居住环境差一些。", "Overall, Haidian Huangzhuang has the highest rents but the best access; Huilongguan is cheap but weaker on amenities and environment.", "Đánh giá tổng thể, Hải Điến Hoàng Trang giá thuê cao nhất nhưng tiếp cận giao thông tốt nhất; Hồi Long Quán rẻ nhưng tiện ích và môi trường sống kém hơn.", true, ["A comparison names the dimension each time: 租金水平, 交通可达性, 配套设施, 居住环境.", "So sánh thì nêu rõ tiêu chí mỗi lần: 租金水平, 交通可达性, 配套设施, 居住环境."]],
          ["区域差异主要在通勤时间，时间成本算进去，排名就变了。", "The regional difference is mainly commute time; count the time cost and the ranking changes.", "Khác biệt khu vực chủ yếu ở thời gian đi lại; tính cả chi phí thời gian thì thứ hạng thay đổi."],
          ["五道口适合合租的学生，中关村更适合工作的人。", "Wudaokou suits students sharing; Zhongguancun suits people working.", "Ngũ Đạo Khẩu hợp với sinh viên ở ghép, Trung Quan Thôn hợp với người đi làm."],
        ],
        wrong: [
          ["这家火锅店的毛肚很新鲜。", "This hot-pot place's tripe is very fresh.", "Lá sách ở quán lẩu này rất tươi."],
          ["我打算学一门新的乐器。", "I plan to learn a new instrument.", "Tôi định học một nhạc cụ mới."],
        ],
        v: [
          { npc: ["学弟学妹总问我住哪儿好。你住过好几个地方了，你来做个比较吧。", "The new students always ask me where to live. You've lived in several places; you do the comparison.", "Đàn em cứ hỏi anh ở đâu tốt. Em ở mấy chỗ rồi, em so sánh đi."], ok: ["分析得很透彻，我要把这张表发到群里。", "A thorough analysis; I'll post this table in the group.", "Phân tích rất thấu đáo, anh sẽ gửi bảng này vào nhóm."] },
          {
            npc: ["光看房租，回龙观最便宜。可是真的划算吗？", "On rent alone, Huilongguan is cheapest. But is it really worth it?", "Chỉ xem tiền nhà thì Hồi Long Quán rẻ nhất. Nhưng có thật sự đáng không?"],
            ok: ["没错，数字一算就清楚了。", "Exactly; the numbers make it clear.", "Chính xác, tính ra số là rõ."],
            say: [["加上通勤时间和隐性成本，就不一定了。", "Add commute and hidden costs, and it's not so clear.", "Cộng thời gian đi lại và chi phí ẩn thì chưa chắc.", "direct"], ["不同区域的差异，要综合评估才能看出来。", "Regional differences only show with an overall assessment.", "Khác biệt giữa các khu phải đánh giá tổng thể mới thấy.", "detailed"], ["要看个人需求，学生和上班族不一样。", "It depends on needs; students and workers differ.", "Phải xem nhu cầu cá nhân, sinh viên và người đi làm khác nhau.", "polite"]],
          },
          {
            npc: ["如果只能推荐一个区域，你推荐哪儿？", "If you could recommend only one area, which?", "Nếu chỉ được gợi ý một khu, em chọn đâu?"],
            ok: ["有道理，这个推荐很实际。", "Makes sense; a practical recommendation.", "Có lý, gợi ý này rất thực tế."],
            say: [["五道口，租金适中，交通方便，学生多。", "Wudaokou: moderate rent, easy transport, lots of students.", "Ngũ Đạo Khẩu: giá vừa phải, giao thông tiện, nhiều sinh viên.", "direct"], ["要看预算，不过综合来看圆明园性价比不错。", "Depends on budget, but overall Yuanmingyuan is good value.", "Tùy ngân sách, nhưng tổng thể Viên Minh Viên khá đáng tiền.", "detailed"], ["我不想一概而论，每个人的需求不同。", "I won't generalise; everyone's needs differ.", "Em không muốn vơ đũa cả nắm, nhu cầu mỗi người khác nhau.", "formal"]],
          },
        ],
        more: [
          [
            { npc: ["配套设施你最看重什么？", "Which amenities matter most to you?", "Về tiện ích em coi trọng gì nhất?"], ok: ["这些确实影响生活质量。", "Those really affect quality of life.", "Những thứ đó đúng là ảnh hưởng chất lượng sống."], say: [["超市、医院和二十四小时便利店。", "Supermarkets, a clinic and a 24-hour shop.", "Siêu thị, bệnh viện và cửa hàng 24 giờ.", "direct"], ["离地铁近，周围有吃饭的地方。", "Near the metro, with places to eat around.", "Gần tàu điện, xung quanh có chỗ ăn.", "colloquial"]] },
            { npc: ["你觉得这张表还缺什么？", "What's still missing from this table?", "Em thấy bảng này còn thiếu gì?"], ok: ["好主意，下次加上。", "Good idea; we'll add that.", "Ý hay, lần sau thêm vào."], say: [["还应该加上噪音和安全。", "Noise and safety should be added.", "Nên thêm tiếng ồn và an ninh.", "direct"], ["冬天的供暖情况也很重要。", "Winter heating matters too.", "Tình hình sưởi mùa đông cũng rất quan trọng.", "detailed"]] },
            { npc: ["这些数据准不准？", "Is this data accurate?", "Số liệu này có chính xác không?"], ok: ["对，说明一下数据来源。", "Right, state where the data comes from.", "Đúng, ghi rõ nguồn số liệu."], say: [["是大概的数字，只能参考。", "Rough figures; for reference only.", "Là số ước tính, chỉ để tham khảo.", "direct"], ["我们会写明是示例数据，每年都会变。", "We'll say they're sample figures that change each year.", "Mình sẽ ghi rõ là số liệu mẫu, mỗi năm đều thay đổi.", "detailed"]] },
          ],
        ],
      },
      {
        id: "e2",
        title: ["为什么北大附近的房租这么贵", "Why is rent so high near PKU?", "Vì sao tiền nhà gần Bắc Đại đắt thế"],
        bg: "pku_forum",
        npc: WANG,
        hot: H("pku_forum", "screen", "guide", "podium"),
        opts: [
          ["一方面高校和科技公司带来大量市场需求，另一方面住房供给有限，所以形成了租金溢价。", "On one hand universities and tech firms create huge demand; on the other, housing supply is limited, hence a rent premium.", "Một mặt các trường và công ty công nghệ tạo nhu cầu lớn, mặt khác nguồn cung nhà ở hạn chế, nên hình thành giá thuê cao hơn mức thường.", true, ["一方面…另一方面… structures an argument from two sides; 租金溢价 is the rent premium.", "一方面…另一方面… lập luận từ hai mặt; 租金溢价 là phần giá thuê cao hơn."]],
          ["就业机会多，人口流动大，房租自然居高不下。", "Many jobs and lots of people moving mean rents stay high.", "Nhiều cơ hội việc làm, dân di chuyển nhiều, tiền nhà tự nhiên cao mãi."],
          ["还有季节性波动，每年六七月毕业季租金都会上涨。", "There's seasonal fluctuation too: rents rise every June and July.", "Còn có biến động theo mùa, tháng Sáu tháng Bảy mỗi năm giá thuê đều tăng."],
        ],
        wrong: [
          ["我的猫最近不爱吃东西。", "My cat hasn't been eating lately.", "Dạo này mèo của tôi biếng ăn."],
          ["下周的话剧票还有吗？", "Are there tickets left for next week's play?", "Vé kịch tuần sau còn không?"],
        ],
        v: [
          { npc: ["论坛有人问：同样的房子，为什么北大附近比别的地方贵三成？你怎么看？", "Someone on the forum asks: why does the same flat cost 30% more near PKU? What do you think?", "Trên diễn đàn có người hỏi: cùng loại nhà, sao gần Bắc Đại đắt hơn ba mươi phần trăm? Em thấy sao?"], ok: ["分析得很有条理，可以直接发帖了。", "Very well organised; you could post it as is.", "Phân tích rất mạch lạc, đăng bài luôn được."] },
          {
            npc: ["你觉得房租贵，主要是供给的问题还是需求的问题？", "Is it mainly a supply problem or a demand problem?", "Em thấy tiền nhà đắt chủ yếu là do cung hay do cầu?"],
            ok: ["说得对，不能只看一个因素。", "Right, you can't look at one factor only.", "Nói đúng, không thể chỉ xem một yếu tố."],
            say: [["两方面都有：需求大，供给少。", "Both: high demand, low supply.", "Cả hai: cầu lớn, cung ít.", "direct"], ["中关村的就业机会吸引了大量人口流动。", "Zhongguancun's jobs draw a lot of people in.", "Cơ hội việc làm ở Trung Quan Thôn thu hút lượng lớn người đến.", "detailed"], ["还要考虑季节性波动，比如毕业季。", "Seasonal swings too, like graduation season.", "Còn phải tính biến động theo mùa, như mùa tốt nghiệp.", "polite"]],
          },
          {
            npc: ["有人说房租贵是因为中介炒高了，你同意吗？", "Some say agents push rents up. Do you agree?", "Có người nói tiền nhà đắt vì môi giới đẩy giá, em đồng ý không?"],
            ok: ["这个回答很客观。", "That's an objective answer.", "Câu trả lời này rất khách quan."],
            say: [["中介有影响，但根本是供需关系。", "Agents play a part, but the root is supply and demand.", "Môi giới có ảnh hưởng, nhưng gốc rễ là quan hệ cung cầu.", "direct"], ["不完全同意，住房供给有限才是主要原因。", "Not entirely; limited housing supply is the main reason.", "Không hoàn toàn đồng ý, nguồn cung nhà ở hạn chế mới là nguyên nhân chính.", "formal"], ["要看数据，比如淡季和旺季的租金差别。", "Look at data, like off-peak versus peak rents.", "Phải xem số liệu, ví dụ chênh lệch giá mùa thấp và mùa cao.", "detailed"]],
          },
        ],
        more: [
          [
            { npc: ["那对学生来说，有什么应对的办法？", "So what can students do about it?", "Vậy với sinh viên, có cách đối phó nào?"], ok: ["很实用的建议。", "Very practical advice.", "Lời khuyên rất thực tế."], say: [["避开毕业季，提前两三个月找房。", "Avoid graduation season; search two or three months early.", "Tránh mùa tốt nghiệp, tìm nhà trước hai ba tháng.", "direct"], ["合租分摊成本，或者住得远一点但靠近地铁。", "Share costs, or live further out but near the metro.", "Ở ghép chia chi phí, hoặc ở xa hơn nhưng gần tàu điện.", "detailed"]] },
            { npc: ["你觉得未来几年房租会怎么变化？", "How do you think rents will change in the next few years?", "Em nghĩ vài năm tới tiền nhà sẽ thay đổi thế nào?"], ok: ["谨慎的判断，很好。", "A careful judgement; good.", "Nhận định thận trọng, tốt lắm."], say: [["很难说，要看住房供给有没有增加。", "Hard to say; it depends on whether supply grows.", "Khó nói, phải xem nguồn cung nhà có tăng không.", "polite"], ["短期内恐怕还会维持在高位。", "In the short term it will probably stay high.", "Ngắn hạn e là vẫn duy trì ở mức cao.", "formal"]] },
            { npc: ["你能用一句话总结吗？", "Can you sum it up in one sentence?", "Em tóm tắt trong một câu được không?"], ok: ["总结得好！", "Well summarised!", "Tóm tắt hay lắm!"], say: [["需求集中、供给有限，就有溢价。", "Concentrated demand, limited supply: a premium.", "Cầu tập trung, cung hạn chế thì có phần giá cao hơn.", "direct"], ["位置决定价格，时间决定机会。", "Location sets the price; timing sets the chance.", "Vị trí quyết định giá, thời điểm quyết định cơ hội.", "formal"]] },
          ],
        ],
      },
      {
        id: "e3",
        title: ["低价房源背后的隐性成本", "The hidden costs of cheap housing", "Chi phí ẩn sau nhà giá rẻ"],
        bg: "pku_agency",
        npc: ZHANG,
        hot: H("pku_agency", "metro", "screen", "calc"),
        opts: [
          ["这套房子便宜，但冬天保温差，通勤负担重，加上机会成本，长期支出其实更高。", "This flat is cheap, but with poor winter insulation, a heavy commute and the opportunity cost, the long-run spending is actually higher.", "Căn này rẻ, nhưng mùa đông cách nhiệt kém, đi lại vất vả, cộng thêm chi phí cơ hội, chi tiêu dài hạn thật ra còn cao hơn.", true, ["List the hidden costs, then conclude with 其实: the turn from appearance to reality.", "Liệt kê chi phí ẩn, rồi kết luận bằng 其实: chuyển từ bề ngoài sang thực tế."]],
          ["我们看的是综合性价比，不只是月租。", "We look at overall value, not just monthly rent.", "Chúng tôi xem giá trị tổng thể, không chỉ tiền thuê tháng."],
          ["居住质量也很重要，每天通勤三个小时，学习时间就少了。", "Living quality matters too; three hours of commuting a day means less study time.", "Chất lượng sống cũng quan trọng, mỗi ngày đi lại ba tiếng thì thời gian học ít đi."],
        ],
        wrong: [
          ["这件羽绒服是哪个牌子的？", "What brand is this down jacket?", "Áo phao này hiệu gì?"],
          ["我昨天包了二十个饺子。", "I made twenty dumplings yesterday.", "Hôm qua tôi gói hai mươi cái sủi cảo."],
        ],
        v: [
          { npc: ["我们新收了一批郊区房源，一居室才两千出头。给你的学弟学妹推荐推荐？", "We've just taken on suburban listings; one-beds for just over 2,000. Recommend them to your juniors?", "Chúng tôi mới nhận một loạt nhà ngoại ô, căn một phòng chỉ hơn 2.000. Giới thiệu cho đàn em của bạn nhé?"], ok: ["您说得在理。那我把保温和通勤的信息也写进房源说明。", "You make a fair point. I'll add the insulation and commute details to the listings.", "Bạn nói có lý. Vậy tôi ghi thêm thông tin cách nhiệt và đi lại vào mô tả nhà."] },
          {
            npc: ["两千多一个月，学生肯定喜欢。", "Just over 2,000 a month; students will love it.", "Hơn 2.000 một tháng, sinh viên chắc chắn thích."],
            ok: ["行，我们把隐性成本也算给客户看。", "OK, we'll show clients the hidden costs too.", "Được, chúng tôi tính cả chi phí ẩn cho khách xem."],
            say: [["便宜是便宜，可隐性成本您算过吗？", "Cheap, yes, but have you counted the hidden costs?", "Rẻ thì rẻ, nhưng chi phí ẩn anh tính chưa?", "colloquial"], ["我们更关心综合性价比。", "We care more about overall value.", "Chúng tôi quan tâm giá trị tổng thể hơn.", "direct"], ["通勤太久会影响居住质量和学习。", "Long commutes hurt living quality and study.", "Đi lại quá lâu ảnh hưởng chất lượng sống và học tập.", "detailed"]],
          },
          {
            npc: ["其实很多学生只看价格，不太在乎别的。", "Honestly, many students only look at price.", "Thật ra nhiều sinh viên chỉ nhìn giá, không quan tâm mấy cái khác."],
            ok: ["你这样一算，我也得重新想想怎么介绍了。", "Worked out like that, I need to rethink how I present them.", "Bạn tính vậy thì tôi cũng phải nghĩ lại cách giới thiệu."],
            say: [["那是因为没人帮他们算长期支出。", "That's because no one helps them work out long-run costs.", "Đó là vì không ai giúp họ tính chi tiêu dài hạn.", "direct"], ["每天三小时的机会成本，一个月就很可观。", "Three hours a day of opportunity cost adds up a lot in a month.", "Chi phí cơ hội ba tiếng mỗi ngày, một tháng là con số đáng kể.", "detailed"], ["冬天保温差，暖气费和生病的风险都会增加。", "Poor insulation raises heating costs and the risk of illness.", "Cách nhiệt kém thì tiền sưởi và nguy cơ ốm đều tăng.", "formal"]],
          },
        ],
        more: [
          [
            { npc: ["那你觉得什么样的学生适合住郊区？", "Then which students suit the suburbs?", "Vậy bạn thấy sinh viên nào hợp ở ngoại ô?"], ok: ["对，因人而异。", "Right, it depends on the person.", "Đúng, tùy người."], say: [["课少、预算很紧，又不怕通勤的。", "Few classes, a tight budget, and fine with commuting.", "Ít tiết, ngân sách eo hẹp, lại không ngại đi lại.", "detailed"], ["在郊区实习的学生就很合适。", "Students interning out there suit it well.", "Sinh viên thực tập ở ngoại ô thì rất hợp.", "direct"]] },
            { npc: ["你这么讲，我生意可不好做了。", "Talk like that and my business suffers.", "Bạn nói vậy thì tôi khó làm ăn đấy."], ok: ["哈哈，有道理。", "Ha, fair enough.", "Haha, có lý."], say: [["信息透明了，客户才会长期信任您。", "Transparency is what earns long-term trust.", "Thông tin minh bạch thì khách mới tin anh lâu dài.", "polite"], ["说清楚隐性成本，口碑反而更好。", "Being upfront about hidden costs builds a better name.", "Nói rõ chi phí ẩn thì danh tiếng ngược lại còn tốt hơn.", "direct"]] },
            { npc: ["你能帮我写一个对比说明吗？", "Can you write me a comparison note?", "Bạn viết giúp tôi một bản so sánh được không?"], ok: ["太好了，谢谢。", "Great, thanks.", "Tốt quá, cảm ơn."], say: [["可以，我列出月租、通勤和隐性成本。", "Sure, I'll list rent, commute and hidden costs.", "Được, tôi liệt kê tiền thuê, đi lại và chi phí ẩn.", "detailed"], ["没问题，下周发给您。", "No problem; you'll have it next week.", "Không vấn đề, tuần sau gửi anh.", "direct"]] },
          ],
        ],
      },
      {
        id: "e4",
        title: ["大学生应该住校内还是校外", "On campus or off campus?", "Sinh viên nên ở trong hay ngoài trường"],
        bg: "pku_forum",
        npc: WANG,
        hot: H("pku_forum", "poster", "mic", "box"),
        opts: [
          ["校内宿舍安全省钱，但住宿名额有限；校外租房有居住自主权，但要遵守管理规定，比如住宿登记，关键看个人需求。", "Dorms are safe and cheap but places are limited; renting off campus gives autonomy but comes with rules like registration. It depends on individual needs.", "Ký túc xá an toàn tiết kiệm nhưng suất có hạn; thuê ngoài có quyền tự chủ nhưng phải tuân thủ quy định như đăng ký tạm trú, mấu chốt là nhu cầu cá nhân.", true, ["A balanced debate answer: pros and cons of each side, then 关键看… for your conclusion.", "Câu trả lời tranh luận cân bằng: ưu nhược mỗi bên, rồi 关键看… để kết luận."]],
          ["我支持住校外，居住自主权对研究生很重要。", "I favour off-campus; autonomy matters a lot for graduate students.", "Tôi ủng hộ ở ngoài, quyền tự chủ chỗ ở rất quan trọng với nghiên cứu sinh."],
          ["新生最好先住校内，熟悉了再考虑校外租房。", "New students should start on campus, then consider renting once settled.", "Tân sinh viên nên ở trong trường trước, quen rồi hãy tính thuê ngoài."],
        ],
        wrong: [
          ["我喜欢在雨天听爵士乐。", "I like listening to jazz on rainy days.", "Tôi thích nghe jazz vào ngày mưa."],
          ["这个手机套餐流量不够用。", "This phone plan doesn't have enough data.", "Gói điện thoại này không đủ dung lượng."],
        ],
        v: [
          { npc: ["今天论坛的辩题是“大学生应该住校内还是校外”。你先发言吧。", "Today's forum motion is 'Should students live on or off campus?' You speak first.", "Đề tranh luận hôm nay là 'Sinh viên nên ở trong hay ngoài trường'. Em phát biểu trước đi."], ok: ["观点平衡，论据也很具体。大家鼓掌！", "Balanced, with concrete arguments. A round of applause!", "Quan điểm cân bằng, luận cứ cụ thể. Mọi người vỗ tay!"] },
          {
            npc: ["有同学说住校外太麻烦，你怎么回应？", "Someone says living off campus is too much hassle. Your response?", "Có bạn nói ở ngoài phiền phức quá, em đáp lại thế nào?"],
            ok: ["回应得很有力。", "A strong response.", "Đáp lại rất thuyết phục."],
            say: [["麻烦是有，但换来的是自主权。", "There's hassle, but you gain autonomy.", "Phiền thì có, nhưng đổi lại là quyền tự chủ.", "direct"], ["做好住宿登记和合同，其实没那么难。", "With registration and a proper contract, it's not that hard.", "Làm tốt đăng ký tạm trú và hợp đồng thì thật ra không khó thế.", "detailed"], ["我觉得要看个人需求，不能一概而论。", "I think it depends on needs; you can't generalise.", "Tôi thấy phải xem nhu cầu cá nhân, không thể vơ đũa cả nắm.", "polite"]],
          },
          {
            npc: ["学校的住宿名额不够，这是事实。怎么办？", "There aren't enough dorm places; that's a fact. What now?", "Suất ký túc xá không đủ, đó là sự thật. Làm sao đây?"],
            ok: ["这个建议可以写进论坛总结。", "That suggestion can go in the forum summary.", "Đề xuất này có thể đưa vào tổng kết diễn đàn."],
            say: [["优先给新生，老生可以校外租房。", "Prioritise new students; returning ones can rent outside.", "Ưu tiên tân sinh viên, sinh viên cũ có thể thuê ngoài.", "direct"], ["学校可以提供校外租房的指导和信息。", "The school could provide guidance on renting outside.", "Trường có thể cung cấp hướng dẫn và thông tin thuê ngoài.", "detailed"], ["管理规定要清楚，留学生登记要有人帮。", "Rules should be clear, and international students need help registering.", "Quy định phải rõ, du học sinh đăng ký cần có người giúp.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["你自己最后选择了哪种？为什么？", "What did you choose in the end, and why?", "Cuối cùng em chọn cách nào? Vì sao?"], ok: ["真实的经历最有说服力。", "Real experience is the most persuasive.", "Trải nghiệm thật là thuyết phục nhất."], say: [["两种都住过，现在住校内，为了专心写论文。", "I've done both; now I'm on campus to focus on my thesis.", "Em ở cả hai rồi, giờ ở trong trường để tập trung viết luận văn.", "detailed"], ["我选校外，因为可以自己做饭，生活更自由。", "Off campus: I can cook and live more freely.", "Em chọn ở ngoài, vì tự nấu ăn được, sống tự do hơn.", "direct"]] },
            { npc: ["留学生在校外住，最容易忽略什么？", "What do international students living off campus most often overlook?", "Du học sinh ở ngoài trường dễ bỏ sót điều gì nhất?"], ok: ["对，这个一定要提醒大家。", "Right, everyone must be reminded.", "Đúng, nhất định phải nhắc mọi người."], say: [["入住二十四小时内要去派出所登记。", "Registering at the police station within 24 hours.", "Đăng ký ở đồn công an trong 24 giờ sau khi vào ở.", "direct"], ["搬家以后要更新住宿登记，很多人忘了。", "Updating registration after moving; many forget.", "Chuyển nhà xong phải cập nhật đăng ký tạm trú, nhiều người quên.", "detailed"]] },
            { npc: ["最后，给大家一句话的建议？", "Finally, one line of advice for everyone?", "Cuối cùng, một câu khuyên cho mọi người?"], ok: ["谢谢你的分享！", "Thanks for sharing!", "Cảm ơn em đã chia sẻ!"], say: [["先想清楚自己需要什么，再做选择。", "Know what you need first, then choose.", "Nghĩ rõ mình cần gì trước rồi hãy chọn.", "direct"], ["不管住哪儿，都要守规矩、留记录。", "Wherever you live, follow the rules and keep records.", "Ở đâu cũng phải giữ quy định, lưu hồ sơ.", "formal"]] },
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["改善留学生租房体验", "Building a Better Rental Experience for International Students", "Cải thiện trải nghiệm thuê nhà cho du học sinh"],
    summary: ["Back at orientation, now on the other side of the desk: interview new students, write a bilingual renting guide, lead a roundtable with agents and landlords, and launch a peer-verified housing network.", "Trở lại ngày đón tân sinh viên, giờ ở phía bên kia bàn: phỏng vấn sinh viên mới, viết cẩm nang thuê nhà song ngữ, dẫn bàn tròn với môi giới và chủ nhà, và ra mắt mạng lưới nhà ở được sinh viên kiểm chứng."],
    events: [
      {
        id: "e1",
        title: ["了解新生的租房困难", "Hear new students' problems", "Tìm hiểu khó khăn thuê nhà của tân sinh viên"],
        bg: "pku_campus",
        npc: OFFICE,
        hot: H("pku_campus", "desk", "handbook", "board"),
        opts: [
          ["孙老师，我想做一个需求调研，了解新生在语言障碍、押金和住宿登记方面的常见问题。", "I'd like to run a needs survey on new students' common problems with language, deposits and registration.", "Cô Tôn, em muốn làm một khảo sát nhu cầu, tìm hiểu các vấn đề thường gặp của tân sinh viên về rào cản ngôn ngữ, tiền cọc và đăng ký tạm trú.", true, ["需求调研 and 常见问题 frame a project formally for a university office.", "需求调研 và 常见问题 trình bày dự án một cách trang trọng với văn phòng trường."]],
          ["很多问题其实是信息不对称造成的，新生不知道去哪儿找可靠的租房信息。", "Many problems come from information asymmetry: new students don't know where to find reliable listings.", "Nhiều vấn đề thật ra do bất cân xứng thông tin, tân sinh viên không biết tìm tin thuê nhà đáng tin ở đâu."],
          ["我可以用中文和我的母语帮新生解释合同和住宿登记。", "I can explain contracts and registration to new students in Chinese and my native language.", "Em có thể giải thích hợp đồng và đăng ký tạm trú cho tân sinh viên bằng tiếng Trung và tiếng mẹ đẻ của em."],
        ],
        wrong: [
          ["这个周末去爬香山怎么样？", "How about hiking Fragrant Hills this weekend?", "Cuối tuần này leo Hương Sơn thế nào?"],
          ["我最近在追一部古装剧。", "I'm binge-watching a costume drama.", "Dạo này em đang cày một bộ phim cổ trang."],
        ],
        v: [
          { npc: ["小林，好久不见！听说你租房经验很丰富，今年迎新你能帮忙吗？", "Xiao Lin, long time no see! I hear you're experienced with renting. Can you help at orientation this year?", "小林, lâu rồi không gặp! Nghe nói em giàu kinh nghiệm thuê nhà, năm nay đón tân sinh viên em giúp được không?"], ok: ["太好了！我把问卷发到新生群里，结果出来我们一起分析。", "Wonderful! I'll send the questionnaire to the new students' group and we'll analyse the results together.", "Tuyệt quá! Cô gửi bảng hỏi vào nhóm tân sinh viên, có kết quả mình cùng phân tích."] },
          {
            npc: ["每年都有新生租房被骗，你觉得问题出在哪儿？", "Every year new students get scammed. Where's the problem, do you think?", "Năm nào cũng có tân sinh viên bị lừa khi thuê nhà, em thấy vấn đề ở đâu?"],
            ok: ["你说到点子上了。我们从调研开始吧。", "You've hit the nail on the head. Let's start with a survey.", "Em nói trúng rồi. Mình bắt đầu từ khảo sát."],
            say: [["信息不对称，他们不知道哪些信息可靠。", "Information asymmetry; they don't know what's reliable.", "Bất cân xứng thông tin, họ không biết tin nào đáng tin.", "direct"], ["语言障碍很大，合同条款看不懂。", "The language barrier is big; they can't read the clauses.", "Rào cản ngôn ngữ lớn, đọc không hiểu điều khoản hợp đồng.", "detailed"], ["我们可以先做个需求调研，看看常见问题。", "We could run a needs survey first to see the common issues.", "Mình có thể làm khảo sát nhu cầu trước, xem các vấn đề thường gặp.", "polite"]],
          },
          {
            npc: ["你当年刚来的时候，最难的是什么？", "When you first arrived, what was hardest?", "Hồi mới đến, điều gì khó nhất với em?"],
            ok: ["这些经验对新生太有用了。", "That experience is so useful for new students.", "Những kinh nghiệm này rất có ích cho tân sinh viên."],
            say: [["住宿登记的流程，我完全不懂。", "The registration process; I had no idea.", "Quy trình đăng ký tạm trú, em hoàn toàn không biết.", "direct"], ["押一付三一下子要付很多钱，压力很大。", "Deposit-plus-three meant paying a lot at once; a lot of pressure.", "Cọc một trả ba phải trả nhiều tiền một lúc, áp lực lắm.", "detailed"], ["不知道去哪儿找真实的租房信息。", "Not knowing where to find real listings.", "Không biết tìm tin thuê nhà thật ở đâu.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["问卷要问哪几个方面？", "Which areas should the questionnaire cover?", "Bảng hỏi nên hỏi những mặt nào?"], ok: ["很全面，就按这个设计。", "Comprehensive; let's design it like that.", "Rất toàn diện, thiết kế theo vậy."], say: [["预算、找房渠道、合同理解和住宿登记。", "Budget, search channels, contract understanding and registration.", "Ngân sách, kênh tìm nhà, hiểu hợp đồng và đăng ký tạm trú.", "detailed"], ["遇到过什么问题，希望学校提供什么帮助。", "Problems met, and what help they want from the school.", "Đã gặp vấn đề gì, mong trường hỗ trợ gì.", "direct"]] },
            { npc: ["这位新同学刚到，还没找到住的地方。你能先帮帮他吗？", "This new student just arrived and has nowhere to live yet. Could you help first?", "Bạn mới này vừa đến, chưa tìm được chỗ ở. Em giúp bạn ấy trước được không?"], ok: ["你真热心。", "You're so kind.", "Em nhiệt tình quá."], say: [["当然，我先带他去看看信息栏。", "Of course, I'll show him the notice board first.", "Tất nhiên, em dẫn bạn ấy xem bảng tin trước.", "warm"], ["没问题，我把可靠的平台推荐给他。", "No problem; I'll recommend reliable platforms.", "Không vấn đề, em giới thiệu các nền tảng đáng tin cho bạn ấy.", "direct"]] },
            { npc: ["调研结果出来以后，你打算做什么？", "Once the results are in, what will you do?", "Có kết quả khảo sát rồi em định làm gì?"], ok: ["好想法，办公室支持你。", "Great idea; the office supports you.", "Ý tưởng hay, văn phòng ủng hộ em."], say: [["整理成一本双语的租房指南。", "Turn it into a bilingual renting guide.", "Tổng hợp thành một cuốn cẩm nang thuê nhà song ngữ.", "direct"], ["根据常见问题，做一个实用的指南和讲座。", "Make a practical guide and a talk based on the common issues.", "Dựa vào vấn đề thường gặp, làm cẩm nang và buổi nói chuyện thực tế.", "detailed"]] },
          ],
        ],
      },
      {
        id: "e2",
        title: ["制作留学生租房指南", "Design a renting guide", "Soạn cẩm nang thuê nhà cho du học sinh"],
        bg: "pku_forum",
        npc: ANNA,
        hot: H("pku_forum", "guide", "screen", "poster"),
        opts: [
          ["指南分三部分：核实房源、合同注意事项和风险提示，每部分都附上实用建议。", "The guide has three parts: verifying listings, contract checkpoints and risk warnings, each with practical tips.", "Cẩm nang chia ba phần: xác minh nhà, lưu ý hợp đồng và cảnh báo rủi ro, mỗi phần kèm lời khuyên thực tế.", true, ["Give the structure first (分三部分), then what each part contains.", "Nêu cấu trúc trước (分三部分), rồi nội dung từng phần."]],
          ["我们把信息整理成清单，新生一看就知道下一步做什么。", "Let's turn the information into checklists so new students know the next step at a glance.", "Mình sắp xếp thông tin thành danh sách, tân sinh viên nhìn là biết bước tiếp theo."],
          ["中英文对照，再加一页常见骗局的风险提示。", "Chinese and English side by side, plus a page warning about common scams.", "Đối chiếu Trung–Anh, thêm một trang cảnh báo các chiêu lừa thường gặp."],
        ],
        wrong: [
          ["我的耳机好像坏了。", "My earphones seem broken.", "Tai nghe của mình hình như hỏng rồi."],
          ["食堂新开了一个麻辣烫窗口。", "The canteen opened a new malatang counter.", "Căng tin mới mở quầy malatang."],
        ],
        v: [
          { npc: ["调研结果出来了！最多人提到的是看不懂合同和不会核实房源。指南怎么设计？", "The survey's in! Most people mention not understanding contracts and not knowing how to verify listings. How should we design the guide?", "Kết quả khảo sát có rồi! Nhiều người nhắc nhất là đọc không hiểu hợp đồng và không biết xác minh nhà. Thiết kế cẩm nang thế nào?"], ok: ["结构很清楚！我负责英文部分，你负责中文和其他语言。", "Clear structure! I'll handle the English; you take Chinese and the other languages.", "Cấu trúc rõ ràng! Mình lo phần tiếng Anh, cậu lo tiếng Trung và các ngôn ngữ khác."] },
          {
            npc: ["指南不能太长，不然没人看。", "The guide can't be too long or nobody reads it.", "Cẩm nang không được dài quá, không thì chẳng ai đọc."],
            ok: ["同意，简洁实用最重要。", "Agreed; concise and practical matters most.", "Đồng ý, ngắn gọn thực tế là quan trọng nhất."],
            say: [["每部分一页，用清单的形式。", "One page per part, as checklists.", "Mỗi phần một trang, dạng danh sách.", "direct"], ["重点放在核实房源和合同条款上。", "Focus on verifying listings and contract clauses.", "Trọng tâm là xác minh nhà và điều khoản hợp đồng.", "detailed"], ["加一些真实案例，比看规定好懂。", "Add real cases; easier than reading rules.", "Thêm vài trường hợp thật, dễ hiểu hơn đọc quy định.", "colloquial"]],
          },
          {
            npc: ["你觉得最重要的一条风险提示是什么？", "What's the single most important risk warning?", "Cậu thấy cảnh báo rủi ro quan trọng nhất là gì?"],
            ok: ["这条放在封面上！", "That goes on the cover!", "Điều này đặt trên bìa!"],
            say: [["没看房、没核实之前，千万别交定金。", "Never pay a holding deposit before viewing and verifying.", "Chưa xem nhà, chưa xác minh thì tuyệt đối đừng đặt cọc.", "direct"], ["价格明显低于市场的，一定要谨慎。", "Be very careful with prices clearly below market.", "Giá thấp rõ rệt so với thị trường thì nhất định phải cẩn thận.", "polite"], ["所有约定都要书面化，付款要留记录。", "Everything in writing; keep payment records.", "Mọi thỏa thuận phải bằng văn bản, thanh toán phải lưu chứng từ.", "detailed"]],
          },
        ],
        more: [
          [
            { npc: ["要不要把平台的名字写进去？", "Should we name the platforms?", "Có nên ghi tên các nền tảng không?"], ok: ["好，这样更客观。", "Good, that's more objective.", "Được, như vậy khách quan hơn."], say: [["可以写，但只说怎么用，不做推荐。", "Yes, but just how to use them, no endorsements.", "Có thể ghi, nhưng chỉ nói cách dùng, không quảng cáo.", "detailed"], ["写上常用的几个，提醒大家看实名认证。", "Name the common ones and remind people to check verification.", "Ghi vài cái hay dùng, nhắc mọi người xem xác thực.", "direct"]] },
            { npc: ["指南印出来以后放在哪儿？", "Where do we put the printed guides?", "In cẩm nang rồi để ở đâu?"], ok: ["太好了，我去联系。", "Great, I'll get in touch.", "Tuyệt, mình đi liên hệ."], say: [["迎新咨询台和留学生办公室。", "The orientation desk and the international office.", "Bàn tư vấn đón tân sinh viên và văn phòng du học sinh.", "direct"], ["做个电子版，二维码贴在宿舍楼里。", "Make a digital version and put QR codes in the dorms.", "Làm bản điện tử, dán mã QR ở ký túc xá.", "detailed"]] },
            { npc: ["我们请周老师帮忙审核法律部分吧？", "Shall we ask Teacher Zhou to review the legal part?", "Mình nhờ thầy Chu duyệt phần pháp lý nhé?"], ok: ["我明天去约他。", "I'll book him tomorrow.", "Mai mình đi hẹn thầy."], say: [["好主意，法律部分一定要准确。", "Good idea; the legal part must be accurate.", "Ý hay, phần pháp lý nhất định phải chính xác.", "polite"], ["对，最好再加一句“仅供参考”。", "Yes, and add 'for reference only'.", "Đúng, tốt nhất thêm câu 'chỉ để tham khảo'.", "direct"]] },
          ],
        ],
      },
      {
        id: "e3",
        title: ["与中介和房东交流", "Meet agents and landlords", "Trao đổi với môi giới và chủ nhà"],
        bg: "pku_forum",
        npc: ZHANG,
        mood: "skeptical",
        hot: H("pku_forum", "podium", "screen", "mic"),
        opts: [
          ["我们希望中介做到信息披露和收费明细透明，并用标准化的双语说明解释合同，降低沟通成本。", "We hope agents will disclose information, itemise fees transparently, and explain contracts with standard bilingual notes to lower communication costs.", "Chúng tôi mong môi giới công khai thông tin, minh bạch chi tiết phí, và giải thích hợp đồng bằng hướng dẫn song ngữ chuẩn hóa để giảm chi phí giao tiếp.", true, ["A roundtable proposal: state the goal (透明), the means (标准化), and the benefit (降低沟通成本).", "Đề xuất ở bàn tròn: nêu mục tiêu (透明), cách làm (标准化) và lợi ích (降低沟通成本)."]],
          ["这样做对中介也有好处，服务规范了，纠纷少了，口碑更好。", "It benefits agents too: standard service, fewer disputes, a better reputation.", "Làm vậy cũng có lợi cho môi giới: dịch vụ chuẩn, ít tranh chấp, danh tiếng tốt hơn."],
          ["我们可以先在几家门店试点，三个月后看效果。", "We could pilot it at a few branches and review after three months.", "Chúng ta có thể thí điểm ở vài văn phòng, ba tháng sau xem hiệu quả."],
        ],
        wrong: [
          ["我最近在学做川菜。", "I've been learning Sichuan cooking.", "Dạo này tôi học nấu món Tứ Xuyên."],
          ["今晚的月亮特别圆。", "The moon is very round tonight.", "Trăng tối nay tròn lắm."],
        ],
        v: [
          { npc: ["说实话，我们中介压力也很大。你们留学生有什么具体要求？", "Honestly, agents are under a lot of pressure too. What exactly do you international students want?", "Nói thật, môi giới chúng tôi áp lực cũng lớn. Du học sinh các bạn có yêu cầu cụ thể gì?"], ok: ["收费明细我们可以做，双语说明……如果学校帮忙翻译，我愿意试试。", "We can itemise fees; bilingual notes… if the school helps translate, I'm willing to try.", "Chi tiết phí thì chúng tôi làm được, hướng dẫn song ngữ… nếu trường giúp dịch, tôi sẵn lòng thử."] },
          {
            npc: ["双语合同？成本谁来出？", "Bilingual contracts? Who pays for that?", "Hợp đồng song ngữ? Chi phí ai chịu?"],
            ok: ["这么说也有道理，可以先试试。", "Put that way it makes sense; we can try.", "Nói vậy cũng có lý, có thể thử trước."],
            say: [["不用每份都翻译，做一份标准化的说明就行。", "No need to translate each one; one standard explainer is enough.", "Không cần dịch từng bản, làm một bản hướng dẫn chuẩn hóa là được.", "direct"], ["纠纷少了，您的沟通成本也降低了。", "Fewer disputes lowers your communication costs too.", "Ít tranh chấp thì chi phí giao tiếp của anh cũng giảm.", "detailed"], ["我们愿意帮忙翻译，先在几家门店试点。", "We'll help translate; pilot it at a few branches first.", "Chúng tôi sẵn lòng giúp dịch, thí điểm ở vài văn phòng trước.", "polite"]],
          },
          {
            npc: ["收费明细我们一直都有，只是学生没注意。", "We've always had itemised fees; students just don't notice.", "Chi tiết phí chúng tôi lúc nào cũng có, chỉ là sinh viên không để ý."],
            ok: ["好吧，这个建议我接受。", "All right, I accept that suggestion.", "Thôi được, đề xuất này tôi chấp nhận."],
            say: [["那能不能在签约前主动说明？", "Then could you explain it proactively before signing?", "Vậy trước khi ký có thể chủ động giải thích không?", "polite"], ["信息披露要主动，不能等学生来问。", "Disclosure should be proactive, not wait for questions.", "Công khai thông tin phải chủ động, không đợi sinh viên hỏi.", "direct"], ["我们建议做一张统一的收费明细表。", "We suggest a single standard fee sheet.", "Chúng tôi đề xuất làm một bảng chi tiết phí thống nhất.", "formal"]],
          },
        ],
        more: [
          [
            { npc: ["李阿姨刚才说，房东也希望租客更守规矩。你怎么回应？", "Auntie Li just said landlords want tenants to follow the rules more. Your response?", "Cô Lý vừa nói chủ nhà cũng mong người thuê tuân thủ hơn. Bạn đáp lại thế nào?"], ok: ["这样双方都有责任，很公平。", "Then both sides have duties; very fair.", "Như vậy hai bên đều có trách nhiệm, rất công bằng."], say: [["我们会在指南里写清楚租客的义务。", "We'll spell out tenants' duties in the guide.", "Chúng tôi sẽ ghi rõ nghĩa vụ người thuê trong cẩm nang.", "direct"], ["规范是双向的，租客也要遵守合同和小区规定。", "Standards go both ways; tenants must follow the contract and compound rules.", "Quy chuẩn là hai chiều, người thuê cũng phải tuân thủ hợp đồng và quy định khu.", "formal"]] },
            { npc: ["那今天的讨论，能达成什么共识？", "So what consensus can we reach today?", "Vậy thảo luận hôm nay đạt được đồng thuận gì?"], ok: ["可以，我签名支持。", "OK, I'll sign in support.", "Được, tôi ký ủng hộ."], say: [["收费明细标准化，再试点双语说明。", "Standardise fee sheets, then pilot bilingual notes.", "Chuẩn hóa bảng phí, rồi thí điểm hướng dẫn song ngữ.", "direct"], ["我们写一份会议纪要，大家确认后执行。", "We'll write minutes and act once everyone confirms.", "Chúng ta viết biên bản, mọi người xác nhận rồi thực hiện.", "detailed"]] },
            { npc: ["我还是担心学生们不看说明。", "I still worry students won't read the notes.", "Tôi vẫn lo sinh viên không đọc hướng dẫn."], ok: ["这个办法不错。", "That's a good approach.", "Cách này hay đấy."], say: [["签约时花五分钟当面讲一遍就行。", "Five minutes explaining it in person at signing is enough.", "Lúc ký dành năm phút giải thích trực tiếp là được.", "direct"], ["我们会在迎新时专门培训新生。", "We'll train new students at orientation.", "Chúng tôi sẽ hướng dẫn riêng cho tân sinh viên lúc đón tiếp.", "polite"]] },
          ],
        ],
      },
      {
        id: "e4",
        title: ["建立可靠的租房信息渠道", "Build a reliable rental network", "Xây kênh thông tin thuê nhà đáng tin cậy"],
        bg: "pku_forum",
        npc: OFFICE,
        mood: "happy_delighted",
        hot: H("pku_forum", "box", "guide", "screen"),
        opts: [
          ["我们建立一个学生互相核实的信息共享平台，整合可信渠道，设置反馈机制，长期建设下去。", "We'll build a peer-verified information-sharing platform, bring trusted channels together, add a feedback mechanism, and keep building it.", "Chúng em xây một nền tảng chia sẻ thông tin do sinh viên cùng kiểm chứng, tích hợp các kênh đáng tin, có cơ chế phản hồi và xây dựng lâu dài.", true, ["Name the parts of the system: 信息共享, 资源整合, 反馈机制, 长期建设.", "Nêu các phần của hệ thống: 信息共享, 资源整合, 反馈机制, 长期建设."]],
          ["每条房源都要有学生实地看过，有问题可以举报，形成社区互助。", "Each listing is checked in person by a student; problems can be reported, building mutual help.", "Mỗi tin nhà đều có sinh viên xem tận nơi, có vấn đề thì báo cáo, tạo thành cộng đồng tương trợ."],
          ["回头看这一年，我从找第一间房到帮别人找房，成长了很多。", "Looking back on this year, from finding my first room to helping others, I've grown a lot.", "Nhìn lại một năm qua, từ tìm căn phòng đầu tiên đến giúp người khác tìm nhà, em trưởng thành rất nhiều."],
        ],
        wrong: [
          ["我打算明年去云南旅行。", "I plan to travel to Yunnan next year.", "Em định năm sau đi du lịch Vân Nam."],
          ["这台打印机又卡纸了。", "This printer has jammed again.", "Máy in này lại kẹt giấy rồi."],
        ],
        v: [
          { npc: ["指南发出去以后反响很好！下一步，你有什么计划？", "The guide's been well received! What's your plan for the next step?", "Cẩm nang phát ra phản hồi rất tốt! Bước tiếp theo em có kế hoạch gì?"], ok: ["这个计划很有价值。学校会支持你们，把它做成长期项目。", "This plan is valuable. The school will support you and make it a long-term project.", "Kế hoạch này rất có giá trị. Trường sẽ hỗ trợ các em, biến nó thành dự án lâu dài."] },
          {
            npc: ["怎么保证平台上的信息可信？", "How do you make sure the platform's information is reliable?", "Làm sao bảo đảm thông tin trên nền tảng đáng tin?"],
            ok: ["机制设计得很周到。", "A well-designed mechanism.", "Cơ chế thiết kế rất chu đáo."],
            say: [["学生实地核实，再加上举报和反馈机制。", "Students verify on site, plus reporting and feedback.", "Sinh viên xác minh tận nơi, cộng thêm cơ chế báo cáo và phản hồi.", "detailed"], ["只收录核实过的房源，定期更新。", "Only verified listings, updated regularly.", "Chỉ đăng nhà đã xác minh, cập nhật định kỳ.", "direct"], ["靠社区互助，大家一起维护。", "Through mutual help; everyone maintains it.", "Dựa vào cộng đồng tương trợ, mọi người cùng duy trì.", "colloquial"]],
          },
          {
            npc: ["这一年，你觉得自己最大的变化是什么？", "What's been your biggest change this year?", "Một năm qua, em thấy thay đổi lớn nhất của mình là gì?"],
            ok: ["听到你这么说，老师真为你骄傲。", "Hearing that, I'm truly proud of you.", "Nghe em nói vậy, cô thật tự hào về em."],
            say: [["从需要帮助的人，变成了能帮助别人的人。", "From someone needing help to someone who can help others.", "Từ người cần giúp đỡ, trở thành người có thể giúp người khác.", "warm"], ["我学会了用中文讲道理、解决问题。", "I've learned to reason and solve problems in Chinese.", "Em học được cách dùng tiếng Trung để lý lẽ và giải quyết vấn đề.", "detailed"], ["我更有信心了，也更了解北京的生活。", "More confident, and I understand Beijing life better.", "Em tự tin hơn, cũng hiểu cuộc sống Bắc Kinh hơn.", "direct"]],
          },
        ],
        more: [
          [
            { npc: ["你毕业以后，这个平台谁来接手？", "After you graduate, who takes over the platform?", "Em tốt nghiệp rồi, ai tiếp quản nền tảng?"], ok: ["想得很长远。", "Very forward-looking.", "Nghĩ rất xa."], say: [["我们会培养新的志愿者，一届传一届。", "We'll train new volunteers, year after year.", "Chúng em sẽ đào tạo tình nguyện viên mới, khóa này truyền khóa sau.", "detailed"], ["交给学生会，留学生办公室来监督。", "Hand it to the student union, with your office overseeing it.", "Giao cho hội sinh viên, văn phòng du học sinh giám sát.", "direct"]] },
            { npc: ["有什么想对明年的新生说的吗？", "Anything to say to next year's new students?", "Em có điều gì muốn nói với tân sinh viên năm sau không?"], ok: ["说得真好。", "Beautifully said.", "Nói hay quá."], say: [["别怕问问题，北京的人都很热心。", "Don't be afraid to ask; people in Beijing are kind.", "Đừng ngại hỏi, người Bắc Kinh nhiệt tình lắm.", "warm"], ["遇到困难，记得我们的平台和指南。", "When it's hard, remember our platform and guide.", "Gặp khó khăn, nhớ đến nền tảng và cẩm nang của chúng ta.", "direct"]] },
            { npc: ["最后，你想感谢谁？", "Finally, who would you like to thank?", "Cuối cùng, em muốn cảm ơn ai?"], ok: ["谢谢你，小林。", "Thank you, Xiao Lin.", "Cảm ơn em, 小林."], say: [["小王、安娜、小陈，还有李阿姨和您。", "Xiao Wang, Anna, Xiao Chen, Auntie Li, and you.", "小王, 安娜, 小陈, cả cô Lý và cô nữa.", "warm"], ["感谢每一个在北京帮助过我的人。", "Everyone who helped me in Beijing.", "Cảm ơn tất cả những ai đã giúp em ở Bắc Kinh.", "formal"]] },
          ],
        ],
      },
    ],
  },
];
