import type { ArcSrc } from "@/data/story/author";
import { CHEN, H, LI, NEIGHBOR, WANG, WUYE, ZHANG } from "../world";

/** HSK 4 · 适应北京的租房生活: a better room in 中关村, the contract, and everyday problems. */
export const PKU_HSK4: ArcSrc[] = [
  {
    id: "arc1",
    title: ["租房合同风波", "The Rental Contract Confusion", "Sóng gió hợp đồng thuê nhà"],
    summary: ["Second semester: 小林 wants a private room (单间) in 中关村. Agent 张先生 shows one, an unlisted fee appears, 小王 helps read the contract, and move-in day ends with photos and keys.", "Học kỳ hai: 小林 muốn một phòng riêng ở Trung Quan Thôn. Môi giới 张先生 dẫn xem, xuất hiện khoản phí không báo trước, 小王 giúp đọc hợp đồng, và ngày nhận nhà kết thúc bằng ảnh chụp và chìa khóa."],
    events: [
      {
        id: "e1",
        title: ["找到更合适的房子", "Find a better place", "Tìm được chỗ phù hợp hơn"],
        bg: "pku_agency",
        npc: ZHANG,
        hot: H("pku_agency", "screen", "metro", "photo"),
        prop: { type: "beike_listing_browser", prompt: ["Filter for a private room (单间) in 中关村 or nearby on Line 4, and pick one to view.", "Lọc phòng riêng (单间) ở Trung Quan Thôn hoặc gần tuyến 4, rồi chọn một căn để xem."], pku: "studio" },
        opts: [
          ["我想找一个单间，交通便利一点的。", "I'm looking for a private room with good transport links.", "Tôi muốn tìm một phòng riêng, giao thông thuận tiện một chút.", true, ["交通便利 (good transport) and 生活设施 (amenities) are how listings describe a location.", "交通便利 (giao thông thuận tiện) và 生活设施 (tiện ích) là cách tin cho thuê mô tả vị trí."]],
          ["这个公寓附近的生活设施怎么样？", "What are the amenities like near this flat?", "Tiện ích quanh căn hộ này thế nào?"],
          ["房源信息上写的价格是最终价格吗？", "Is the price on the listing the final price?", "Giá ghi trên tin cho thuê có phải giá cuối không?"],
        ],
        wrong: [
          ["我想报名参加篮球比赛。", "I want to sign up for the basketball match.", "Tôi muốn đăng ký thi bóng rổ."],
          ["这道菜放了太多盐。", "This dish has too much salt.", "Món này cho nhiều muối quá."],
        ],
        v: [
          { npc: ["您好！我是张先生，中关村这边的房源我都熟。您想找什么样的？", "Hello! I'm Mr Zhang; I know every listing around Zhongguancun. What are you looking for?", "Chào bạn! Tôi là anh Trương, nhà quanh Trung Quan Thôn tôi rành hết. Bạn muốn tìm loại nào?"], ok: ["这套单间离四号线五分钟，楼下就是超市，看房随时可以。", "This room is five minutes from Line 4 with a supermarket downstairs; viewings anytime.", "Phòng này cách tuyến 4 năm phút, dưới nhà là siêu thị, xem nhà lúc nào cũng được."] },
          {
            npc: ["最近单间很抢手，您的要求是什么？", "Private rooms are in demand lately. What do you need?", "Dạo này phòng riêng đắt hàng lắm, bạn cần gì?"],
            ok: ["明白，我挑了三套离地铁近的给您。", "Got it, I've picked three near the metro for you.", "Hiểu rồi, tôi chọn ba căn gần tàu điện cho bạn."],
            say: [["要单间，离地铁近，生活方便。", "A private room, near the metro, convenient.", "Cần phòng riêng, gần tàu điện, sinh hoạt tiện.", "direct"], ["请问附近有超市和医院吗？", "Are there supermarkets and a clinic nearby?", "Cho hỏi gần đó có siêu thị và bệnh viện không?", "polite"], ["网上的价格，还会有别的费用吗？", "On top of the online price, are there other fees?", "Ngoài giá trên mạng còn phí nào khác không?", "detailed"]],
          },
          {
            npc: ["您在网上看到我们的房源信息了吧？", "You saw our listings online, right?", "Bạn thấy tin cho thuê của chúng tôi trên mạng rồi nhỉ?"],
            ok: ["对，这几套都能看，我先带您看最近的。", "Yes, all of these are available; I'll show you the closest first.", "Đúng, mấy căn này đều xem được, tôi dẫn bạn xem căn gần nhất trước."],
            say: [["看到了，我想租个交通方便的单间。", "Yes, I want a well-connected private room.", "Thấy rồi, tôi muốn thuê phòng riêng giao thông tiện.", "detailed"], ["那个公寓周围生活设施多吗？", "Are there many amenities around that flat?", "Quanh căn hộ đó có nhiều tiện ích không?", "direct"], ["上面的价格包括所有费用吗？", "Does that price include everything?", "Giá đó đã gồm mọi khoản chưa?", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["今天下午就能看房，您方便吗？", "We can view it this afternoon. Does that suit you?", "Chiều nay xem nhà được, bạn tiện không?"], ok: ["好，两点在小区门口见。", "Good, see you at the compound gate at two.", "Được, hai giờ gặp ở cổng khu."], say: [["方便，两点可以吗？", "Yes, is two OK?", "Tiện, hai giờ được không?", "polite"], ["下午可以，我想先看看实物。", "This afternoon works; I want to see it in person.", "Chiều được, tôi muốn xem tận mắt trước.", "detailed"]] },
            { npc: ["这套挺抢手，要不今天就去看？", "This one's popular; shall we see it today?", "Căn này đắt hàng, hay hôm nay đi xem luôn?"], ok: ["行，我马上联系房东。", "Fine, I'll contact the landlord now.", "Được, tôi liên hệ chủ nhà ngay."], say: [["好，今天去看看。", "OK, let's see it today.", "Được, hôm nay đi xem.", "direct"], ["可以，不过我不会马上决定。", "Sure, but I won't decide on the spot.", "Được, nhưng tôi sẽ không quyết ngay.", "polite"]] },
            { npc: ["您什么时候有空看房？", "When are you free for a viewing?", "Khi nào bạn rảnh đi xem nhà?"], ok: ["那就明天上午十点。", "Tomorrow at ten then.", "Vậy mười giờ sáng mai."], say: [["明天上午有空。", "Tomorrow morning.", "Sáng mai tôi rảnh.", "direct"], ["明天上午十点方便吗？", "Is ten tomorrow morning convenient?", "Mười giờ sáng mai có tiện không?", "polite"]] },
          ],
        ],
      },
      {
        id: "e2",
        title: ["意外的中介费", "An unexpected agency fee", "Phí môi giới bất ngờ"],
        bg: "pku_agency",
        npc: ZHANG,
        hot: H("pku_agency", "calc", "contract", "card"),
        opts: [
          ["这个服务费之前没说，收费标准是什么？", "This service fee wasn't mentioned before; what's the basis for it?", "Phí dịch vụ này trước đó không nói, tiêu chuẩn thu là gì?", true, ["收费标准 asks how a fee is calculated, without accusing anyone.", "收费标准 hỏi phí được tính thế nào, không buộc tội ai."]],
          ["额外费用能不能写清楚一点？", "Can the extra fees be written out clearly?", "Các khoản phí thêm có thể ghi rõ hơn không?"],
          ["中介费能不能协商一下？", "Can we negotiate the agency fee?", "Phí môi giới có thể thương lượng không?"],
        ],
        wrong: [
          ["我的护照放在宿舍了。", "My passport is in the dorm.", "Hộ chiếu của tôi để ở ký túc xá."],
          ["这首歌真好听。", "This song is lovely.", "Bài hát này hay thật."],
        ],
        v: [
          { npc: ["对了，签合同的时候还要交一个月房租的中介费，另外加五百服务费。", "Oh, when you sign there's a one-month agency fee, plus a 500 service fee.", "À, lúc ký hợp đồng còn phải đóng phí môi giới bằng một tháng tiền nhà, cộng thêm 500 phí dịch vụ."], ok: ["中介费是行业标准，服务费……这样吧，服务费我给您免了。", "The agency fee is standard; the service fee… tell you what, I'll waive it.", "Phí môi giới là chuẩn ngành; phí dịch vụ… thôi, tôi miễn cho bạn."] },
          {
            npc: ["除了中介费，还有一个服务费，五百块。", "Besides the agency fee, there's a service fee of 500.", "Ngoài phí môi giới còn phí dịch vụ 500 tệ."],
            ok: ["您说得对，费用应该透明。服务费不收了。", "You're right, fees should be transparent. No service fee then.", "Bạn nói đúng, phí phải minh bạch. Không thu phí dịch vụ nữa."],
            say: [["这个服务费是怎么算的？", "How is this service fee calculated?", "Phí dịch vụ này tính thế nào?", "direct"], ["麻烦您把额外费用都写在合同里。", "Please put all extra fees in the contract.", "Phiền anh ghi hết các khoản phí thêm vào hợp đồng.", "formal"], ["中介费还能再商量吗？", "Is the agency fee still negotiable?", "Phí môi giới còn thương lượng được không?", "polite"]],
          },
          {
            npc: ["签约时付中介费和服务费，一共四千六加五百。", "At signing you pay the agency and service fees, 4,600 plus 500.", "Lúc ký trả phí môi giới và phí dịch vụ, tổng 4.600 cộng 500."],
            ok: ["行，服务费取消，中介费按标准收。", "OK, the service fee is dropped; the agency fee at the standard rate.", "Được, bỏ phí dịch vụ, phí môi giới thu theo chuẩn."],
            say: [["五百的服务费，网上没写啊。", "The 500 service fee wasn't online.", "Phí dịch vụ 500 trên mạng đâu có ghi.", "colloquial"], ["收费应该透明，能给我看收费标准吗？", "Fees should be transparent; can I see the rate card?", "Thu phí phải minh bạch, cho tôi xem bảng giá được không?", "detailed"], ["我们协商一下，好吗？", "Let's negotiate, shall we?", "Mình thương lượng một chút nhé?", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["中介费一个月房租，这个真不能少。", "The agency fee is one month's rent; that really can't go lower.", "Phí môi giới một tháng tiền nhà, cái này thật không bớt được."], ok: ["好，我在合同里写清楚。", "OK, I'll write it clearly in the contract.", "Được, tôi ghi rõ trong hợp đồng."], say: [["那请写进合同，开正式收据。", "Then put it in the contract with an official receipt.", "Vậy ghi vào hợp đồng, xuất biên lai chính thức.", "polite"], ["可以，但是不能再有别的费用了。", "Fine, but no other fees.", "Được, nhưng không được có phí khác nữa.", "direct"]] },
            { npc: ["服务费免了，您看还有什么问题？", "Service fee waived. Anything else?", "Miễn phí dịch vụ rồi, bạn còn vấn đề gì không?"], ok: ["当然，都在这张表上。", "Of course, it's all on this sheet.", "Tất nhiên, đều ở trên tờ này."], say: [["我想看一下所有费用的清单。", "I'd like a list of every fee.", "Tôi muốn xem danh sách mọi khoản phí.", "detailed"], ["没有了，谢谢您。", "Nothing else, thanks.", "Không còn, cảm ơn anh.", "polite"]] },
            { npc: ["您还担心什么费用？", "What other fees worry you?", "Bạn còn lo khoản phí nào?"], ok: ["物业费房东出，供暖费另算，合同里都写了。", "The landlord pays the property fee; heating is separate; it's all in the contract.", "Phí quản lý chủ nhà trả, phí sưởi tính riêng, hợp đồng ghi hết."], say: [["物业费和供暖费谁付？", "Who pays the property and heating fees?", "Phí quản lý và phí sưởi ai trả?", "direct"], ["请问以后还会有别的收费吗？", "Will there be any other charges later?", "Cho hỏi sau này còn thu phí gì khác không?", "polite"]] },
          ],
        ],
      },
      {
        id: "e3",
        title: ["阅读租房合同", "Read the rental agreement", "Đọc hợp đồng thuê nhà"],
        bg: "pku_shared",
        npc: WANG,
        hot: H("pku_shared", "agreement", "sofa"),
        prop: { type: "lease_contract_inspector", prompt: ["Tap each clause and flag the one that is unfair to the tenant.", "Chạm vào từng điều khoản và đánh dấu điều không công bằng với người thuê."], pku: "basic" },
        opts: [
          ["提前退租的违约赔偿太高了，这条不合理。", "The penalty for ending early is too high; this clause is unfair.", "Tiền bồi thường khi trả nhà sớm quá cao, điều này không hợp lý.", true, ["违约 is breach; 赔偿 is compensation. Name the clause, then say why.", "违约 là vi phạm hợp đồng; 赔偿 là bồi thường. Nêu điều khoản rồi nói lý do."]],
          ["我想先看看合同，租期是一年吗？", "I'd like to read the contract first; is the term one year?", "Tôi muốn xem hợp đồng trước, thời hạn thuê là một năm à?"],
          ["双方责任写清楚了吗？损坏怎么赔偿？", "Are both parties' duties clear? How is damage compensated?", "Trách nhiệm hai bên đã ghi rõ chưa? Hư hỏng bồi thường thế nào?"],
        ],
        wrong: [
          ["我想学做饺子。", "I want to learn to make dumplings.", "Tôi muốn học làm sủi cảo."],
          ["你的新手机是什么颜色？", "What colour is your new phone?", "Điện thoại mới của anh màu gì?"],
        ],
        v: [
          { npc: ["合同条款要一条一条看。你觉得哪条有问题？", "Read the clauses one by one. Which one looks wrong to you?", "Điều khoản hợp đồng phải đọc từng điều. Em thấy điều nào có vấn đề?"], ok: ["对，押金不退还要再付三个月，太多了。让张先生改。", "Right, losing the deposit plus three more months is too much. Have Mr Zhang change it.", "Đúng, mất cọc lại trả thêm ba tháng là quá nhiều. Bảo anh Trương sửa."] },
          {
            npc: ["签字以前一定要看清楚，别只看房租。", "Read it carefully before signing, not just the rent.", "Trước khi ký phải đọc kỹ, đừng chỉ xem tiền nhà."],
            ok: ["没错，这条要改成一个月租金。", "Exactly; that clause should be one month's rent.", "Chính xác, điều này phải sửa thành một tháng tiền nhà."],
            say: [["提前退租要赔三个月房租？不合理。", "Three months' rent for leaving early? Unfair.", "Trả nhà sớm phải bồi thường ba tháng? Không hợp lý.", "colloquial"], ["租期多长？我想先看这一条。", "How long is the term? I'd like to read that first.", "Thời hạn bao lâu? Tôi muốn xem điều này trước.", "direct"], ["房屋损坏的话，谁负责？", "If something's damaged, who's responsible?", "Nếu nhà hư hỏng thì ai chịu trách nhiệm?", "polite"]],
          },
          {
            npc: ["这是张先生发来的合同，我们一起看。", "Here's the contract Mr Zhang sent; let's read it together.", "Đây là hợp đồng anh Trương gửi, mình cùng đọc."],
            ok: ["你看得很仔细！这一条必须改。", "You read carefully! That clause must change.", "Em đọc kỹ lắm! Điều đó phải sửa."],
            say: [["违约金这一条对租客太不公平了。", "The penalty clause is too unfair to the tenant.", "Điều tiền phạt quá bất công với người thuê.", "detailed"], ["租期和付款方式写在哪儿？", "Where are the term and payment terms?", "Thời hạn và cách thanh toán ghi ở đâu?", "direct"], ["双方的责任都写清楚了吗？", "Are both sides' responsibilities written clearly?", "Trách nhiệm hai bên ghi rõ chưa?", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["还有住宿登记这条，你知道要做什么吗？", "And the registration clause, do you know what to do?", "Còn điều đăng ký tạm trú, em biết phải làm gì không?"], ok: ["对，带护照和房东的房产证明去。", "Right, bring your passport and the landlord's ownership papers.", "Đúng, mang hộ chiếu và giấy tờ nhà của chủ nhà đi."], say: [["入住二十四小时内去派出所登记。", "Register at the police station within 24 hours.", "Trong 24 giờ phải đến đồn công an đăng ký.", "direct"], ["是去派出所办临时住宿登记吧？", "That's the temporary residence registration at the police station, right?", "Là đến đồn công an làm đăng ký tạm trú đúng không?", "polite"]] },
            { npc: ["自然损耗那条你看懂了吗？", "Did you understand the wear-and-tear clause?", "Điều hao mòn tự nhiên em hiểu không?"], ok: ["对，所以入住时要拍照。", "Right, so take photos on move-in day.", "Đúng, nên lúc vào ở phải chụp ảnh."], say: [["正常用旧了不用我赔。", "Normal wear isn't mine to pay.", "Dùng cũ bình thường thì tôi không phải đền.", "direct"], ["人为损坏我负责，自然损耗房东负责。", "Damage I cause is mine; normal wear is the landlord's.", "Hư do mình gây thì mình chịu, hao mòn tự nhiên chủ nhà chịu.", "detailed"]] },
            { npc: ["改好以后，你还要注意什么？", "Once it's fixed, what else should you watch for?", "Sửa xong rồi, em còn phải chú ý gì?"], ok: ["很好，这些都很重要。", "Good, those all matter.", "Tốt lắm, những điều đó đều quan trọng."], say: [["付款要转账，留下记录。", "Pay by transfer and keep records.", "Trả tiền phải chuyển khoản, giữ lại chứng từ.", "direct"], ["入住那天拍照，记录房屋现状。", "Take photos on move-in day to record the condition.", "Ngày vào ở chụp ảnh, ghi lại hiện trạng nhà.", "detailed"]] },
          ],
        ],
      },
      {
        id: "e4",
        title: ["签合同，正式入住", "Sign and move in", "Ký hợp đồng, chính thức vào ở"],
        bg: "pku_studio",
        npc: ZHANG,
        hot: H("pku_studio", "keys", "meter", "desk"),
        prop: { type: "move_in_photo_checklist", prompt: ["Before taking the keys, photograph the room's existing condition and both meters (at least 4 photos).", "Trước khi nhận chìa khóa, chụp hiện trạng phòng và hai đồng hồ (ít nhất 4 ảnh)."], pku: "capture" },
        remember: { cand: { pku_photos: "yes" } },
        opts: [
          ["我拍好了房屋现状的照片，我们一起确认一下吧。", "I've photographed the condition; let's confirm it together.", "Tôi chụp hiện trạng nhà xong rồi, mình cùng xác nhận nhé.", true, ["房屋现状 is the flat's existing condition; a shared confirmation protects both sides.", "房屋现状 là hiện trạng căn nhà; cùng xác nhận thì bảo vệ cả hai bên."]],
          ["押一付三我已经转账了，这是付款记录。", "I've transferred the deposit and three months; here's the record.", "Cọc một trả ba tôi đã chuyển khoản, đây là chứng từ."],
          ["签字以后合同就生效了吧？", "The contract takes effect once we sign, right?", "Ký xong thì hợp đồng có hiệu lực luôn đúng không?"],
        ],
        wrong: [
          ["我想买一张火车票。", "I want to buy a train ticket.", "Tôi muốn mua một vé tàu."],
          ["今天的作业太多了。", "There's too much homework today.", "Bài tập hôm nay nhiều quá."],
        ],
        v: [
          { npc: ["房东已经签字了。您签好字、交了押一付三，钥匙就给您。", "The landlord has signed. Once you sign and pay deposit-plus-three, the keys are yours.", "Chủ nhà ký rồi. Bạn ký và đóng cọc một trả ba là nhận chìa khóa."], ok: ["没问题，照片您留好，钥匙给您。合同从今天起生效。", "No problem, keep the photos. Here are the keys; the contract is in effect from today.", "Không vấn đề, bạn giữ ảnh. Chìa khóa đây, hợp đồng có hiệu lực từ hôm nay."] },
          {
            npc: ["今天签约，您先看一遍房间。", "We sign today; look over the room first.", "Hôm nay ký, bạn xem qua phòng trước."],
            ok: ["您做得很专业。钥匙两把，您收好。", "Very professional. Two keys; keep them safe.", "Bạn làm chuyên nghiệp lắm. Hai chìa, giữ cẩn thận."],
            say: [["桌子和地板的问题我都拍下来了。", "I've photographed the desk and floor issues.", "Vấn đề ở bàn và sàn tôi chụp lại hết rồi.", "detailed"], ["押金和三个月房租都转账了，有记录。", "Deposit and three months transferred, with records.", "Cọc và ba tháng tiền nhà đã chuyển khoản, có chứng từ.", "direct"], ["我签字以后，合同马上生效吗？", "Does it take effect right after I sign?", "Tôi ký xong thì hợp đồng có hiệu lực ngay không?", "polite"]],
          },
          {
            npc: ["合同、收据、钥匙都准备好了。", "Contract, receipt and keys are ready.", "Hợp đồng, biên lai, chìa khóa đều chuẩn bị xong."],
            ok: ["好，水表、电表的读数也写进交接单。", "Good, the water and power readings go on the handover sheet too.", "Được, chỉ số đồng hồ nước, điện cũng ghi vào biên bản bàn giao."],
            say: [["签字前我想把房间拍一遍。", "Before signing I'd like to photograph the room.", "Trước khi ký tôi muốn chụp lại cả phòng.", "polite"], ["我用转账付的，付款记录在这儿。", "I paid by transfer; the record's here.", "Tôi trả bằng chuyển khoản, chứng từ ở đây.", "direct"], ["合同什么时候生效？今天吗？", "When does it take effect? Today?", "Hợp đồng khi nào có hiệu lực? Hôm nay à?", "direct"]],
          },
        ],
        more: [
          [
            { npc: ["最后一件事：派出所登记您知道吧？", "One last thing: you know about the police registration?", "Việc cuối: bạn biết chuyện đăng ký ở đồn công an chứ?"], ok: ["对，房产证复印件我给您了。", "Right, I've given you a copy of the deed.", "Đúng, bản sao sổ nhà tôi đưa bạn rồi."], say: [["知道，我明天就去办。", "Yes, I'll do it tomorrow.", "Biết, mai tôi đi làm luôn.", "direct"], ["需要房东的材料吗？", "Do I need the landlord's documents?", "Có cần giấy tờ của chủ nhà không?", "polite"]] },
            { npc: ["钥匙给您。还有什么需要帮忙的？", "Here are the keys. Anything else?", "Chìa khóa đây. Còn cần giúp gì không?"], ok: ["随时联系我。", "Contact me anytime.", "Cứ liên hệ tôi bất cứ lúc nào."], say: [["暂时没有，有问题我给您打电话。", "Not now; I'll call if anything comes up.", "Tạm thời không, có gì tôi gọi anh.", "polite"], ["请把房东的电话给我。", "Please give me the landlord's number.", "Cho tôi số điện thoại chủ nhà.", "direct"]] },
            { npc: ["恭喜您正式入住！", "Congratulations on moving in!", "Chúc mừng bạn chính thức vào ở!"], ok: ["不客气，住得开心。", "You're welcome; enjoy it.", "Không có gì, ở vui nhé."], say: [["谢谢您，今天辛苦了。", "Thank you, you've worked hard today.", "Cảm ơn anh, hôm nay vất vả rồi.", "warm"], ["谢谢！照片我也发给房东一份。", "Thanks! I'll send the photos to the landlord too.", "Cảm ơn! Ảnh tôi cũng gửi chủ nhà một bản.", "detailed"]] },
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["房子里的各种麻烦", "Everyday Problems With My Apartment", "Đủ thứ rắc rối trong nhà"],
    summary: ["Winter in the compound near 北大: the heating fails, dishes pile up between 小陈 and 安娜, a utility bill looks wrong, and a birthday party brings a knock from downstairs.", "Mùa đông trong khu gần Bắc Đại: sưởi hỏng, bát đĩa chất đống giữa 小陈 và 安娜, hóa đơn điện nước có vẻ sai, và tiệc sinh nhật khiến hàng xóm tầng dưới gõ cửa."],
    events: [
      {
        id: "e1",
        title: ["暖气不热", "The heating isn't working", "Lò sưởi không nóng"],
        bg: "pku_property",
        npc: WUYE,
        hot: H("pku_property", "thermo", "notice", "form", "boiler"),
        opts: [
          ["您好，我想报修，我家暖气不热，室内温度只有十四度。", "Hello, I'd like to report a repair: my heating isn't warm, only 14 degrees inside.", "Chào anh, tôi muốn báo sửa, lò sưởi nhà tôi không nóng, trong nhà chỉ 14 độ.", true, ["报修 is the word for reporting a repair; give a number (室内温度) so it's taken seriously.", "报修 là báo sửa chữa; nêu con số (室内温度) để được xử lý nghiêm túc."]],
          ["整栋楼都开始供暖了吗？", "Has the whole building's heating started?", "Cả tòa nhà đã bắt đầu sưởi chưa?"],
          ["能派人来检查一下吗？", "Could you send someone to check?", "Có thể cử người đến kiểm tra không?"],
        ],
        wrong: [
          ["请问这附近有好吃的火锅吗？", "Is there good hot pot around here?", "Cho hỏi gần đây có lẩu ngon không?"],
          ["我下个月想去上海旅游。", "I want to visit Shanghai next month.", "Tháng sau tôi muốn đi du lịch Thượng Hải."],
        ],
        v: [
          { npc: ["物业办公室。您有什么事？", "Property office. How can I help?", "Văn phòng quản lý. Bạn cần gì?"], ok: ["供暖十一月十五号开始的，可能是管子里有空气。您填一下报修单，明天上午维修师傅去检查。", "Heating started on 15 November; there may be air in the pipes. Fill in the repair form; a technician will check tomorrow morning.", "Sưởi bắt đầu từ 15/11, có thể ống bị khí. Bạn điền phiếu báo sửa, sáng mai thợ đến kiểm tra."] },
          {
            npc: ["今天报修的人特别多，您家什么情况？", "Lots of repair reports today. What's going on at yours?", "Hôm nay nhiều người báo sửa lắm, nhà bạn sao?"],
            ok: ["十四度确实太低。登记好了，师傅下午去。", "Fourteen is definitely too low. Logged; the technician comes this afternoon.", "14 độ đúng là quá thấp. Đã ghi rồi, chiều thợ đến."],
            say: [["暖气不热，屋里才十四度。", "The heating's not warm; it's only 14 inside.", "Lò sưởi không nóng, trong nhà mới 14 độ.", "direct"], ["请问，楼里供暖正常吗？", "Is the building's heating normal?", "Cho hỏi, sưởi trong tòa nhà bình thường không?", "polite"], ["麻烦您派维修师傅来看看。", "Please send a technician to look.", "Phiền anh cử thợ đến xem.", "formal"]],
          },
          {
            npc: ["您好，是暖气的问题吧？这两天很多。", "Hi, the heating, right? We've had lots this week.", "Chào bạn, chuyện sưởi phải không? Mấy hôm nay nhiều lắm."],
            ok: ["好，我记下了。可能要放一下气，师傅一会儿就到。", "OK, noted. It may need bleeding; the technician will be there soon.", "Được, tôi ghi lại rồi. Có thể phải xả khí, thợ đến ngay."],
            say: [["对，暖气片是凉的，我想报修。", "Yes, the radiator's cold; I'd like to report it.", "Đúng, lò sưởi lạnh, tôi muốn báo sửa.", "direct"], ["别的住户也有这个问题吗？", "Do other residents have this problem too?", "Các hộ khác cũng bị vậy à?", "polite"], ["能不能今天就来检查？太冷了。", "Could someone check today? It's too cold.", "Hôm nay kiểm tra được không? Lạnh quá.", "colloquial"]],
          },
        ],
        more: [
          [
            { npc: ["请在报修单上写房间号和电话。", "Write your flat number and phone on the form.", "Ghi số phòng và điện thoại vào phiếu báo sửa."], ok: ["收到，修好了我们会回访。", "Got it; we'll follow up after the repair.", "Nhận rồi, sửa xong chúng tôi sẽ gọi hỏi lại."], say: [["三号楼五零二，电话写好了。", "Building 3, 502; phone's on it.", "Tòa 3, phòng 502, số điện thoại ghi rồi.", "direct"], ["写好了，师傅大概几点到？", "Done; around what time will the technician come?", "Xong rồi, khoảng mấy giờ thợ đến?", "polite"]] },
            { npc: ["维修是免费的，不过要有人在家。", "The repair is free, but someone must be home.", "Sửa miễn phí, nhưng phải có người ở nhà."], ok: ["好，那就下午两点到四点。", "OK, between two and four then.", "Được, vậy từ hai đến bốn giờ chiều."], say: [["下午我在家，没问题。", "I'm home in the afternoon; no problem.", "Chiều tôi ở nhà, không sao.", "direct"], ["我室友在家，可以吗？", "My roommate's home; is that OK?", "Bạn cùng nhà tôi ở nhà, được không?", "polite"]] },
            { npc: ["您先检查一下暖气阀门开了没有。", "First check whether the radiator valve is open.", "Bạn kiểm tra trước xem van lò sưởi mở chưa."], ok: ["那应该是管道的问题，师傅马上去。", "Then it's probably the pipes; the technician will come now.", "Vậy chắc là vấn đề đường ống, thợ đến ngay."], say: [["阀门是开着的，还是不热。", "The valve's open; still not warm.", "Van mở rồi mà vẫn không nóng.", "direct"], ["我看了，阀门没问题。", "I checked; the valve's fine.", "Tôi xem rồi, van không có vấn đề.", "polite"]] },
          ],
        ],
      },
      {
        id: "e2",
        title: ["室友之间的矛盾", "A disagreement about cleaning", "Mâu thuẫn giữa bạn cùng nhà"],
        bg: "pku_shared",
        npc: CHEN,
        mood: "skeptical",
        hot: H("pku_shared", "sink", "rota", "stove"),
        opts: [
          ["我们做一个值日表吧，公共区域每人轮流打扫一周。", "Let's make a rota: each of us cleans the shared areas for a week in turn.", "Mình lập bảng trực nhật nhé, khu dùng chung mỗi người thay phiên dọn một tuần.", true, ["Propose a fair system (轮流) instead of blaming: it keeps everyone's face.", "Đề xuất cách công bằng (轮流) thay vì đổ lỗi: giữ thể diện cho mọi người."]],
          ["每个人的生活习惯不一样，我们说说意见吧。", "Everyone's habits differ; let's share our views.", "Thói quen mỗi người khác nhau, mình nói ý kiến nhé."],
          ["用完厨房马上洗碗，这是每个人的责任。", "Wash up right after using the kitchen; that's everyone's responsibility.", "Dùng bếp xong rửa bát ngay, đó là trách nhiệm của mỗi người."],
        ],
        wrong: [
          ["我的自行车坏了。", "My bike is broken.", "Xe đạp của tôi hỏng rồi."],
          ["明天考试几点开始？", "What time does tomorrow's exam start?", "Mai thi mấy giờ bắt đầu?"],
        ],
        v: [
          { npc: ["水池里的碗又放了三天了！安娜说不是她的，我也没用。", "The dishes have sat in the sink for three days again! Anna says they're not hers, and I didn't use them.", "Bát trong bồn lại để ba ngày rồi! 安娜 nói không phải của cô ấy, mình cũng không dùng."], ok: ["这个主意好，谁也不吃亏。我去叫安娜。", "Good idea; nobody loses out. I'll get Anna.", "Ý hay, không ai thiệt. Mình đi gọi 安娜."] },
          {
            npc: ["厨房太脏了，我们得谈谈。", "The kitchen is too dirty; we need to talk.", "Bếp bẩn quá, mình phải nói chuyện."],
            ok: ["行，就这么定，写在值日表上。", "OK, agreed; put it on the rota.", "Được, cứ vậy, ghi vào bảng trực nhật."],
            say: [["我们轮流打扫，一人一周，怎么样？", "Let's take turns, a week each. How's that?", "Mình thay phiên dọn, mỗi người một tuần, được không?", "polite"], ["大家习惯不同，先听听每个人的意见。", "Our habits differ; let's hear everyone first.", "Thói quen mọi người khác nhau, nghe ý kiến từng người trước.", "detailed"], ["谁用谁洗，这样最公平。", "Whoever uses it washes it; that's fairest.", "Ai dùng nấy rửa, như vậy công bằng nhất.", "direct"]],
          },
          {
            npc: ["说实话，我有点生气。公共区域没人管。", "Honestly, I'm a bit annoyed. Nobody looks after the shared areas.", "Nói thật mình hơi bực. Khu chung chẳng ai lo."],
            ok: ["好，我同意。我们晚上一起开个会。", "OK, I agree. Let's meet tonight.", "Được, mình đồng ý. Tối nay họp một chút."],
            say: [["别生气，我们定个值日表吧。", "Don't be annoyed; let's set a rota.", "Đừng giận, mình lập bảng trực nhật đi.", "warm"], ["我们三个人坐下来说说意见吧。", "Let's sit down, the three of us, and talk.", "Ba đứa mình ngồi lại nói ý kiến đi.", "colloquial"], ["打扫卫生是大家的责任。", "Cleaning is everyone's responsibility.", "Dọn vệ sinh là trách nhiệm của mọi người.", "direct"]],
          },
        ],
        more: [
          [
            { npc: ["那这周谁先来？", "So who goes first this week?", "Vậy tuần này ai làm trước?"], ok: ["好，下周我，再下周安娜。", "OK, next week me, then Anna.", "Được, tuần sau mình, tuần sau nữa 安娜."], say: [["我先来吧，从今天开始。", "I'll go first, starting today.", "Mình làm trước, bắt đầu từ hôm nay.", "warm"], ["我这周有空，我先打扫。", "I'm free this week; I'll clean first.", "Tuần này mình rảnh, mình dọn trước.", "direct"]] },
            { npc: ["要是有人忘了怎么办？", "What if someone forgets?", "Nếu có người quên thì sao?"], ok: ["这个办法好，不伤感情。", "Good way; nobody gets hurt.", "Cách này hay, không mất lòng."], say: [["在群里提醒一下就行。", "Just a reminder in the group chat.", "Nhắc trong nhóm chat là được.", "colloquial"], ["忘了就多做一天，大家觉得呢？", "Forget, and you do an extra day. What do you think?", "Quên thì làm thêm một ngày, mọi người thấy sao?", "detailed"]] },
            { npc: ["值日表贴在哪儿？", "Where shall we stick the rota?", "Dán bảng trực nhật ở đâu?"], ok: ["好，大家都能看见。", "Good, everyone will see it.", "Được, ai cũng thấy."], say: [["贴在冰箱旁边吧。", "Next to the fridge.", "Dán cạnh tủ lạnh đi.", "colloquial"], ["贴在厨房门口，最明显。", "On the kitchen door; most visible.", "Dán ở cửa bếp, dễ thấy nhất.", "direct"]] },
          ],
        ],
      },
      {
        id: "e3",
        title: ["水电费怎么这么贵", "Why is the bill so high?", "Sao tiền điện nước đắt thế"],
        bg: "pku_shared",
        npc: LI,
        mood: "skeptical",
        hot: H("pku_shared", "meter", "agreement"),
        prop: { type: "utility_bill_calculator", prompt: ["Check each line of the bill (quantity × price) and tap the one that's wrong.", "Kiểm tra từng dòng hóa đơn (số lượng × đơn giá) và chạm vào dòng bị sai."], pku: "audit" },
        opts: [
          ["阿姨，供暖费好像算了两次，能给我看看费用明细吗？", "The heating fee seems to be counted twice; could I see the itemised breakdown?", "Cô ơi, phí sưởi hình như tính hai lần, cho cháu xem chi tiết được không ạ?", true, ["好像 + a request for 费用明细 points out an error without accusing.", "好像 + xin xem 费用明细 chỉ ra lỗi mà không buộc tội."]],
          ["这个月的用量和收费，我们核对一下吧。", "Let's check this month's usage and charges.", "Mình đối chiếu lượng dùng và tiền tháng này nhé."],
          ["账单上的电费是按民用电价收的吗？", "Is the electricity on the bill at the residential rate?", "Tiền điện trên hóa đơn có tính theo giá điện dân dụng không ạ?"],
        ],
        wrong: [
          ["我最喜欢的颜色是蓝色。", "My favourite colour is blue.", "Màu tôi thích nhất là xanh dương."],
          ["这家饭馆几点关门？", "What time does this restaurant close?", "Quán này mấy giờ đóng cửa?"],
        ],
        v: [
          { npc: ["这个月水电费加供暖一共六百六十七，你们三个人分摊。", "This month's utilities plus heating come to 667; the three of you split it.", "Tháng này điện nước cộng sưởi tổng 667, ba đứa chia nhau."], ok: ["哎呀，是我算错了，供暖应该是九十六。总数改成五百七十一。", "Oh dear, my mistake; heating should be 96. The total becomes 571.", "Ôi, cô tính sai rồi, phí sưởi phải là 96. Tổng sửa thành 571."] },
          {
            npc: ["账单在这儿，钱这周给我就行。", "The bill's here; pay me this week.", "Hóa đơn đây, tuần này đưa cô là được."],
            ok: ["你说得对，我核对了一下，确实多收了九十六。", "You're right; I checked, I overcharged by 96.", "Cháu nói đúng, cô đối chiếu rồi, đúng là thu thừa 96."],
            say: [["供暖费这一行好像不对。", "The heating line looks wrong.", "Dòng phí sưởi hình như không đúng.", "direct"], ["我们一起核对一下用量吧。", "Let's check the usage together.", "Mình cùng đối chiếu lượng dùng nhé.", "polite"], ["电价是多少？我想算一下。", "What's the electricity rate? I'd like to calculate it.", "Giá điện bao nhiêu? Cháu muốn tính thử.", "detailed"]],
          },
          {
            npc: ["冬天开暖气，费用当然高。", "With the heating on in winter, of course it's high.", "Mùa đông bật sưởi, tiền đương nhiên cao."],
            ok: ["嗯……你说得有道理，我看看。是多算了。", "Hmm… you have a point; let me see. Yes, it was over-counted.", "Ừm… cháu nói có lý, để cô xem. Đúng là tính thừa."],
            say: [["阿姨，八十平米一块二，应该是九十六吧？", "80 m² at 1.2 should be 96, right?", "Cô ơi, 80 mét vuông nhân 1,2 phải là 96 chứ ạ?", "detailed"], ["能给我们看看费用明细吗？", "Could you show us the breakdown?", "Cô cho tụi cháu xem chi tiết được không ạ?", "polite"], ["我们把账单再核对一遍吧。", "Let's go over the bill once more.", "Mình kiểm lại hóa đơn một lần nữa nhé.", "colloquial"]],
          },
        ],
        more: [
          [
            { npc: ["以后每个月我把明细发到群里，好吗？", "From now on I'll post the breakdown in the group each month, OK?", "Từ nay mỗi tháng cô gửi chi tiết vào nhóm, được không?"], ok: ["好，大家都清楚。", "Good, everyone will know.", "Được, ai cũng rõ."], say: [["太好了，谢谢阿姨。", "Great, thank you.", "Tốt quá, cảm ơn cô.", "warm"], ["好，最好附上水电表的照片。", "Yes, ideally with photos of the meters.", "Được, tốt nhất kèm ảnh đồng hồ điện nước.", "detailed"]] },
            { npc: ["多收的钱，下个月从房租里扣，行吗？", "I'll take the overcharge off next month's rent, OK?", "Tiền thu thừa trừ vào tiền nhà tháng sau, được không?"], ok: ["行，我记下了。", "Fine, noted.", "Được, cô ghi lại rồi."], say: [["可以，请在收据上写一下。", "OK, please note it on the receipt.", "Được ạ, cô ghi lên biên lai giúp.", "polite"], ["没问题，下个月扣就行。", "No problem, deduct it next month.", "Không sao, tháng sau trừ là được.", "direct"]] },
            { npc: ["谢谢你看得这么仔细。还有别的问题吗？", "Thanks for checking so carefully. Anything else?", "Cảm ơn cháu xem kỹ thế. Còn gì nữa không?"], ok: ["好，那就这样。", "OK, that's settled.", "Được, vậy nhé."], say: [["没有了，其他的都对。", "No, the rest is right.", "Không còn, những dòng khác đều đúng.", "direct"], ["电费我们三个人按房间分，可以吗？", "Can we split electricity by room?", "Tiền điện ba đứa chia theo phòng được không ạ?", "polite"]] },
          ],
        ],
      },
      {
        id: "e4",
        title: ["邻居投诉噪音", "A neighbour complains about noise", "Hàng xóm phàn nàn tiếng ồn"],
        bg: "pku_shared",
        npc: NEIGHBOR,
        mood: "strict",
        hot: H("pku_shared", "sofa", "rota"),
        opts: [
          ["真不好意思，打扰您休息了，我们马上安静下来。", "I'm so sorry for disturbing your rest; we'll quiet down right away.", "Thật xin lỗi đã làm phiền chú nghỉ ngơi, tụi cháu im lặng ngay.", true, ["打扰您休息了 + a concrete promise is a sincere apology.", "打扰您休息了 + một lời hứa cụ thể là lời xin lỗi chân thành."]],
          ["对不起，今天是室友的生日，我们没注意时间。", "Sorry, it's my roommate's birthday and we lost track of time.", "Xin lỗi chú, hôm nay sinh nhật bạn cùng nhà, tụi cháu không để ý giờ."],
          ["请问小区规定几点以后要安静？", "What time does the compound require quiet?", "Cho cháu hỏi khu này quy định mấy giờ phải yên lặng?"],
        ],
        wrong: [
          ["这件衬衫有大一点的吗？", "Is there a bigger size of this shirt?", "Áo sơ mi này có cỡ lớn hơn không?"],
          ["我在学书法。", "I'm learning calligraphy.", "Tôi đang học thư pháp."],
        ],
        v: [
          { npc: ["都十一点了！我明天六点要上班，你们声音太大了。", "It's eleven o'clock! I start work at six tomorrow; you're too loud.", "Mười một giờ rồi! Mai sáu giờ chú phải đi làm, các cháu ồn quá."], ok: ["知道就好。小区规定晚上十点以后要安静。", "As long as you know. Compound rules say quiet after ten.", "Biết là tốt. Khu quy định sau mười giờ tối phải yên lặng."] },
          {
            npc: ["我是楼下的。你们在开晚会吗？", "I live downstairs. Are you having a party?", "Chú ở tầng dưới. Các cháu đang mở tiệc à?"],
            ok: ["行，下次早点结束。", "OK, finish earlier next time.", "Được, lần sau kết thúc sớm."],
            say: [["对不起，吵到您了，我们马上小声点。", "Sorry we disturbed you; we'll keep it down now.", "Xin lỗi làm ồn chú, tụi cháu nhỏ tiếng ngay.", "polite"], ["是室友过生日，我们没注意，真抱歉。", "It's a roommate's birthday; we didn't notice, sorry.", "Bạn cùng nhà sinh nhật, tụi cháu không để ý, thật xin lỗi.", "detailed"], ["您说一下，晚上几点以后不能吵？", "Tell me, after what time must it be quiet?", "Chú cho cháu biết, mấy giờ tối thì không được ồn?", "polite"]],
          },
          {
            npc: ["你们这声音，整栋楼都听见了。", "The whole building can hear you.", "Tiếng của các cháu cả tòa nghe thấy."],
            ok: ["嗯，理解就好。注意点儿。", "Mm, good that you understand. Be careful.", "Ừ, hiểu là được. Chú ý nhé."],
            say: [["实在抱歉，打扰您了，我们这就关音乐。", "Really sorry; we'll turn the music off now.", "Thật xin lỗi đã làm phiền, tụi cháu tắt nhạc ngay.", "formal"], ["不好意思，生日聚会，我们没想到这么吵。", "Sorry, a birthday party; we didn't realise it was so loud.", "Xin lỗi, tiệc sinh nhật, tụi cháu không ngờ ồn thế.", "polite"], ["请问小区安静时间是几点？", "What are the compound's quiet hours?", "Cho cháu hỏi giờ yên lặng của khu là mấy giờ?", "direct"]],
          },
        ],
        more: [
          [
            { npc: ["上个月也有一次，我差点打物业电话投诉。", "It happened last month too; I nearly called the property office to complain.", "Tháng trước cũng một lần, chú suýt gọi quản lý để khiếu nại."], ok: ["好，我相信你们。", "OK, I'll trust you.", "Được, chú tin các cháu."], say: [["以后不会了，我们保证。", "It won't happen again, we promise.", "Sau này không thế nữa, tụi cháu hứa.", "direct"], ["对不起，以后聚会十点前结束。", "Sorry; from now on parties end before ten.", "Xin lỗi, từ nay tiệc kết thúc trước mười giờ.", "detailed"]] },
            { npc: ["我不是不让你们玩，就是要注意时间。", "I'm not saying don't have fun, just watch the time.", "Chú không cấm chơi, chỉ cần chú ý giờ giấc."], ok: ["好孩子，晚安。", "Good kids. Good night.", "Ngoan lắm, chúc ngủ ngon."], say: [["明白，谢谢您的理解。", "Understood, thanks for understanding.", "Cháu hiểu, cảm ơn chú đã thông cảm.", "polite"], ["您说得对，我们会注意的。", "You're right; we'll be careful.", "Chú nói đúng, tụi cháu sẽ chú ý.", "warm"]] },
            { npc: ["行了，早点休息吧。", "All right, get some rest.", "Thôi được, nghỉ sớm đi."], ok: ["不用不用，安静就行。", "No need, quiet is enough.", "Không cần đâu, yên lặng là được."], say: [["谢谢您！明天给您送点蛋糕。", "Thank you! We'll bring you some cake tomorrow.", "Cảm ơn chú! Mai tụi cháu mang ít bánh sang.", "warm"], ["好的，打扰了，晚安。", "OK, sorry for the trouble, good night.", "Vâng, làm phiền chú, chúc ngủ ngon.", "polite"]] },
          ],
        ],
      },
    ],
  },
];
