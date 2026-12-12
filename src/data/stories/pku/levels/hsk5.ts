import type { ArcSrc } from "@/data/story/author";
import { ANNA, CHEN, H, LI } from "../world";

/** HSK 5 · 租房纠纷与独立生活: a deposit dispute settled with evidence, then the graduation-season rush. */
export const PKU_HSK5: ArcSrc[] = [
  {
    id: "arc1",
    title: ["房东不退押金", "The Landlord Refuses to Return My Deposit", "Chủ nhà không trả cọc"],
    summary: ["An internship means moving out of the 中关村 room. 李阿姨 lists damage at the inspection; the move-in photos and receipts become the evidence for a fair deduction.", "Đi thực tập nên phải trả phòng ở Trung Quan Thôn. Cô Lý liệt kê hư hỏng khi kiểm tra; ảnh lúc vào ở và biên lai trở thành bằng chứng để trừ tiền công bằng."],
    events: [
      {
        id: "e1",
        title: ["准备退租", "Prepare to move out", "Chuẩn bị trả nhà"],
        bg: "pku_studio",
        npc: LI,
        hot: H("pku_studio", "door", "keys", "meter"),
        opts: [
          ["阿姨，合同写的是提前一个月通知，我现在正式通知您，下个月底搬离。", "The contract says one month's notice; I'm formally telling you now that I'll move out at the end of next month.", "Cô ơi, hợp đồng ghi báo trước một tháng, giờ cháu chính thức báo cô cuối tháng sau cháu dọn đi.", true, ["Quote the contract (合同写的是…) and give a clear date: it makes the notice formal.", "Trích hợp đồng (合同写的是…) và nêu rõ ngày: lời báo trở nên chính thức."]],
          ["租赁期限还没到，但是我找到了实习，想跟您商量退租的事。", "The lease isn't up yet, but I've got an internship and want to discuss ending it.", "Hợp đồng chưa hết hạn, nhưng cháu có chỗ thực tập, muốn bàn với cô chuyện trả nhà."],
          ["我们约个时间做房屋检查和交接吧。", "Let's set a time for the inspection and handover.", "Mình hẹn thời gian kiểm tra nhà và bàn giao nhé."],
        ],
        wrong: [
          ["我打算周末去颐和园划船。", "I'm going boating at the Summer Palace this weekend.", "Cuối tuần tôi định đi chèo thuyền ở Di Hòa Viên."],
          ["这部电影的结局太感人了。", "The film's ending was so moving.", "Kết phim cảm động quá."],
        ],
        v: [
          { npc: ["你在这儿住得好好的，又要搬走？合同不是到八月底吗？", "You've been settled here so nicely, and you're moving again? Doesn't the contract run to the end of August?", "Cháu ở đây đang ổn, lại muốn dọn đi à? Hợp đồng chẳng phải đến cuối tháng Tám sao?"], ok: ["行，按合同来。月底前一天上午我来检查房子，没问题押金就退。", "Fine, by the contract. I'll inspect the morning before month-end; if all's well, the deposit comes back.", "Được, theo hợp đồng. Sáng trước ngày cuối tháng cô đến kiểm tra, không vấn đề thì trả cọc."] },
          {
            npc: ["听说你找到实习了？要搬到哪儿去？", "I hear you've found an internship? Where are you moving?", "Nghe nói cháu có chỗ thực tập? Chuyển đi đâu?"],
            ok: ["你提前一个月说了，符合合同。我们定个交接时间。", "You gave a month's notice; that matches the contract. Let's set a handover time.", "Cháu báo trước một tháng, đúng hợp đồng. Mình định giờ bàn giao."],
            say: [["在亦庄，所以我按合同提前一个月通知您。", "Yizhuang, so I'm giving the month's notice in the contract.", "Ở Diệc Trang, nên cháu báo trước một tháng theo hợp đồng.", "detailed"], ["我想提前退租，跟您商量一下。", "I'd like to end the lease early and discuss it with you.", "Cháu muốn trả nhà sớm, bàn với cô một chút.", "polite"], ["我们什么时候做房屋检查？", "When shall we do the inspection?", "Khi nào mình kiểm tra nhà ạ?", "direct"]],
          },
          {
            npc: ["有什么事吗？是不是房子又有问题了？", "What's up? Another problem with the flat?", "Có chuyện gì? Nhà lại có vấn đề à?"],
            ok: ["好，我们三十号上午交接，水电表也一起看。", "OK, handover on the 30th in the morning; we'll check the meters too.", "Được, sáng ngày 30 bàn giao, xem cả đồng hồ điện nước."],
            say: [["不是，我是来通知您我下个月底搬离。", "No, I'm here to tell you I'll move out at the end of next month.", "Không ạ, cháu đến báo cô cuối tháng sau cháu dọn đi.", "formal"], ["房子挺好，就是我要去实习，得搬走。", "The flat's fine; I'm off to an internship and have to move.", "Nhà tốt lắm, chỉ là cháu đi thực tập nên phải chuyển.", "colloquial"], ["想跟您约一下交接的时间。", "I'd like to arrange the handover with you.", "Cháu muốn hẹn cô thời gian bàn giao.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["交接那天你要把房间打扫干净，钥匙两把都要还。", "On handover day, clean the room and return both keys.", "Hôm bàn giao cháu dọn sạch phòng, trả đủ hai chìa."], ok: ["好，那就这么说。", "OK, agreed.", "Được, vậy nhé."], say: [["没问题，水电费我也会结清。", "No problem; I'll settle the utilities too.", "Không vấn đề, tiền điện nước cháu cũng thanh toán hết.", "detailed"], ["好的，钥匙和门禁卡都还给您。", "Sure, I'll return the keys and the access card.", "Vâng, chìa khóa và thẻ ra vào cháu trả cô.", "polite"]] },
            { npc: ["新租客下个月来看房，你方便开门吗？", "A new tenant will view next month; can you let them in?", "Tháng sau có người mới đến xem, cháu mở cửa được không?"], ok: ["那太好了，谢谢。", "That's great, thanks.", "Tốt quá, cảm ơn cháu."], say: [["方便，提前一天告诉我就行。", "Sure, just tell me a day ahead.", "Được ạ, báo trước một ngày là được.", "direct"], ["可以，周末我一般在家。", "Yes, I'm usually home at weekends.", "Được, cuối tuần cháu thường ở nhà.", "polite"]] },
            { npc: ["你住得挺爱惜的，不过检查还是要按规矩来。", "You've looked after it, but the inspection follows the rules.", "Cháu giữ nhà cẩn thận, nhưng kiểm tra vẫn phải theo quy định."], ok: ["你这么说我就放心了。", "Glad to hear that.", "Cháu nói vậy cô yên tâm."], say: [["当然，我们按合同来。", "Of course, by the contract.", "Tất nhiên, mình làm theo hợp đồng.", "direct"], ["应该的，入住记录我都留着。", "Naturally; I've kept the move-in records.", "Đương nhiên, hồ sơ lúc vào ở cháu vẫn giữ.", "detailed"]] },
          ],
        ],
      },
      {
        id: "e2",
        title: ["房东发现房屋损坏", "The landlord finds damage", "Chủ nhà phát hiện hư hỏng"],
        bg: "pku_studio",
        npc: LI,
        mood: "skeptical",
        hot: H("pku_studio", "desk", "bed", "radiator"),
        prop: { type: "move_in_photo_checklist", prompt: ["Match each damage claim with your move-in photo. Claims with no photo go to negotiation.", "Ghép từng khiếu nại hư hỏng với ảnh lúc vào ở. Khiếu nại không có ảnh thì đem ra thương lượng."], pku: "evidence" },
        recall: [{ when: "cand:pku_photos=yes", npc: ["书桌有划痕，地板也有痕迹。你说入住那天就有？拿出证据来。", "The desk is scratched and the floor is marked. You say it was there on move-in day? Show me the evidence.", "Bàn bị xước, sàn cũng có vết. Cháu nói ngày vào đã có? Đưa bằng chứng ra."] }],
        opts: [
          ["这是入住那天拍的照片，划痕那时候就有了，不是我造成的。", "These photos were taken on move-in day; the scratches were already there, not caused by me.", "Đây là ảnh chụp ngày vào ở, vết xước lúc đó đã có, không phải do cháu.", true, ["Lead with the evidence (入住记录), then state responsibility (责任归属) calmly.", "Đưa bằng chứng (入住记录) trước, rồi bình tĩnh nói về trách nhiệm (责任归属)."]],
          ["地板上的痕迹是正常使用的自然损耗，按合同不应该由租客赔。", "The floor marks are normal wear; under the contract the tenant shouldn't pay.", "Vết trên sàn là hao mòn tự nhiên khi dùng bình thường, theo hợp đồng người thuê không phải đền."],
          ["窗帘的洞确实是我不小心弄的，这部分维修费用我承担。", "The hole in the curtain really was my accident; I'll cover that repair.", "Lỗ trên rèm đúng là cháu vô ý làm, phần sửa này cháu chịu."],
        ],
        wrong: [
          ["听说明天有沙尘暴。", "I hear there's a sandstorm tomorrow.", "Nghe nói mai có bão cát."],
          ["我想报名学太极拳。", "I want to sign up for tai chi.", "Tôi muốn đăng ký học thái cực quyền."],
        ],
        v: [
          { npc: ["你看，书桌有划痕，地板也有痕迹，还有墙上和窗帘。维修费用要从押金里扣。", "Look: scratches on the desk, marks on the floor, plus the wall and curtain. The repair costs come out of the deposit.", "Xem này: bàn bị xước, sàn có vết, còn tường và rèm nữa. Tiền sửa phải trừ vào cọc."], ok: ["……照片上的日期是九月一号。好吧，这几处不算你的。", "…The photos are dated 1 September. All right, those don't count against you.", "…Ảnh ghi ngày 1 tháng 9. Thôi được, mấy chỗ này không tính cho cháu."] },
          {
            npc: ["房子交给你的时候是好好的，现在怎么成这样了？", "The flat was fine when I handed it over; how did it get like this?", "Lúc giao nhà cho cháu còn tốt, sao giờ thành ra thế này?"],
            ok: ["嗯，证据很清楚。那就只算窗帘。", "Mm, the evidence is clear. Then only the curtain counts.", "Ừm, bằng chứng rõ ràng. Vậy chỉ tính cái rèm."],
            say: [["您看入住记录，书桌那时候就有划痕。", "Look at the move-in record; the desk was already scratched.", "Cô xem hồ sơ lúc vào, bàn lúc đó đã xước rồi.", "polite"], ["地板是用了一年的自然损耗，不是损坏。", "The floor is a year's normal wear, not damage.", "Sàn là hao mòn tự nhiên sau một năm, không phải hư hỏng.", "direct"], ["窗帘是我弄坏的，我来赔。", "I damaged the curtain; I'll pay for it.", "Rèm là cháu làm hỏng, cháu đền.", "direct"]],
          },
          {
            npc: ["这些损坏，你说说怎么办吧。", "So what are you going to do about this damage?", "Mấy chỗ hư này, cháu nói xem tính sao."],
            ok: ["行，有照片就好说。我们只算窗帘吧。", "OK, with photos it's easy. Let's just count the curtain.", "Được, có ảnh thì dễ nói. Mình chỉ tính rèm thôi."],
            say: [["我们先看证据，责任归属就清楚了。", "Let's look at the evidence first; then who's responsible is clear.", "Mình xem bằng chứng trước, trách nhiệm sẽ rõ.", "formal"], ["按合同，自然损耗是房东负责的。", "Under the contract, normal wear is the landlord's.", "Theo hợp đồng, hao mòn tự nhiên do chủ nhà chịu.", "detailed"], ["窗帘的维修费用，我愿意承担。", "I'm willing to cover the curtain repair.", "Tiền sửa rèm cháu sẵn lòng chịu.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["墙上的污渍你也有照片？", "You have a photo of the wall stain too?", "Vết bẩn trên tường cháu cũng có ảnh à?"], ok: ["你还真细心。", "You really are thorough.", "Cháu cẩn thận thật đấy."], say: [["有，入住第一天就拍了。", "Yes, taken on the first day.", "Có ạ, chụp ngay ngày đầu tiên.", "direct"], ["有，您看照片上的日期。", "Yes, look at the date on the photo.", "Có, cô xem ngày trên ảnh.", "polite"]] },
            { npc: ["那窗帘你打算怎么赔？", "So how will you pay for the curtain?", "Vậy cái rèm cháu định đền thế nào?"], ok: ["行，你先拿收据来。", "OK, bring a receipt first.", "Được, cháu mang hóa đơn tới trước."], say: [["按实际维修费用，有凭证就行。", "At the actual repair cost, with a receipt.", "Theo chi phí sửa thực tế, có chứng từ là được.", "detailed"], ["我可以自己买一条新的换上。", "I can buy a new one and put it up.", "Cháu có thể tự mua cái mới thay vào.", "direct"]] },
            { npc: ["我也不是想为难你，就是要说清楚。", "I'm not trying to make it hard for you; it just needs to be clear.", "Cô cũng không muốn làm khó cháu, chỉ là phải nói rõ."], ok: ["好，那我们算一下押金。", "OK, let's work out the deposit.", "Được, vậy mình tính tiền cọc."], say: [["我明白，说清楚对双方都好。", "I understand; clarity is good for both of us.", "Cháu hiểu, nói rõ thì tốt cho cả hai.", "warm"], ["理解，那我们按证据来。", "Understood; let's go by the evidence.", "Cháu hiểu, mình làm theo bằng chứng.", "direct"]] },
          ],
        ],
      },
      {
        id: "e3",
        title: ["协商退还押金", "Negotiate the deposit return", "Thương lượng hoàn cọc"],
        bg: "pku_studio",
        npc: LI,
        mood: "strict",
        hot: H("pku_studio", "keys", "door", "desk"),
        opts: [
          ["窗帘的维修费我认，但是请您提供维修凭证，其他的押金全部退还。", "I accept the curtain repair, but please provide a receipt; the rest of the deposit comes back in full.", "Tiền sửa rèm cháu nhận, nhưng xin cô đưa chứng từ sửa chữa, phần cọc còn lại trả đủ.", true, ["Concede what's fair, then ask for 维修凭证: a reasonable deduction (合理范围) needs proof.", "Nhận phần hợp lý, rồi xin 维修凭证: khoản trừ hợp lý (合理范围) cần chứng từ."]],
          ["扣三百块不在合理范围内，换一条窗帘一百五就够了。", "A 300 deduction isn't reasonable; a new curtain costs 150.", "Trừ 300 không hợp lý, thay rèm mới 150 là đủ."],
          ["我们协商一致以后，写一个书面的扣除说明吧。", "Once we agree, let's write the deductions down.", "Sau khi thống nhất, mình viết giấy xác nhận khoản trừ nhé."],
        ],
        wrong: [
          ["这家书店的咖啡很好喝。", "This bookshop's coffee is good.", "Cà phê của hiệu sách này ngon."],
          ["我昨天把雨伞忘在地铁上了。", "I left my umbrella on the metro yesterday.", "Hôm qua tôi để quên ô trên tàu điện."],
        ],
        v: [
          { npc: ["窗帘我要扣三百，加上清洁费二百，一共扣五百，剩下的退给你。", "I'll take 300 for the curtain plus 200 cleaning, 500 in total; the rest goes back to you.", "Cô trừ 300 tiền rèm cộng 200 phí dọn, tổng trừ 500, còn lại trả cháu."], ok: ["好吧，有凭证就按凭证扣。清洁费也不扣了，房间确实挺干净。", "All right, I'll deduct what the receipt shows. No cleaning fee either; the room is clean.", "Thôi được, có chứng từ thì trừ theo chứng từ. Phí dọn cũng không trừ, phòng đúng là sạch."] },
          {
            npc: ["押金三千九，我扣五百，你看行不行？", "Deposit 3,900, I deduct 500. OK with you?", "Cọc 3.900, cô trừ 500, cháu thấy được không?"],
            ok: ["你说得有道理，那就扣一百五，三千七百五退给你。", "Fair point; then 150 off, and 3,750 back to you.", "Cháu nói có lý, vậy trừ 150, trả cháu 3.750."],
            say: [["窗帘我赔，但想看看维修凭证。", "I'll pay for the curtain, but I'd like to see the receipt.", "Rèm cháu đền, nhưng muốn xem chứng từ sửa.", "polite"], ["五百太多了，合理的话应该一百五左右。", "500 is too much; around 150 is reasonable.", "500 nhiều quá, hợp lý thì khoảng 150.", "direct"], ["扣多少我们写下来，双方签字。", "Let's write down the deduction and both sign.", "Trừ bao nhiêu mình ghi ra, hai bên ký.", "detailed"]],
          },
          {
            npc: ["我也有损失，房子空着一个月没人租。", "I lose out too; the flat sits empty for a month.", "Cô cũng thiệt, nhà bỏ trống một tháng không ai thuê."],
            ok: ["行，按你说的，写下来签字。", "OK, as you say; write it down and sign.", "Được, theo lời cháu, ghi ra rồi ký."],
            say: [["我按合同提前通知了，空房的损失不应该从押金扣。", "I gave notice per the contract; an empty month shouldn't come out of the deposit.", "Cháu đã báo trước theo hợp đồng, thiệt hại nhà trống không nên trừ vào cọc.", "formal"], ["我理解，不过扣除要在合理范围内。", "I understand, but deductions must be reasonable.", "Cháu hiểu, nhưng khoản trừ phải trong phạm vi hợp lý.", "polite"], ["我们协商一致，写个书面说明吧。", "Let's agree and put it in writing.", "Mình thống nhất rồi viết giấy xác nhận nhé.", "direct"]],
          },
        ],
        more: [
          [
            { npc: ["押金什么时候退给你？转账可以吗？", "When should I return the deposit? Transfer OK?", "Cọc khi nào trả cháu? Chuyển khoản được không?"], ok: ["好，交钥匙那天就转。", "OK, I'll transfer on the day you hand over the keys.", "Được, hôm giao chìa khóa cô chuyển luôn."], say: [["交钥匙当天转账就行。", "A transfer on key-handover day is fine.", "Chuyển khoản ngay hôm giao chìa là được.", "direct"], ["合同写七天内退还，您看哪天方便？", "The contract says within seven days; which day suits you?", "Hợp đồng ghi trong bảy ngày, cô thấy hôm nào tiện?", "polite"]] },
            { npc: ["我把扣除说明写好了，你看一下。", "I've written the deduction note; take a look.", "Cô viết giấy xác nhận trừ tiền rồi, cháu xem đi."], ok: ["那签字吧，一人一份。", "Then sign; one copy each.", "Vậy ký đi, mỗi người một bản."], say: [["金额对，我没有问题。", "The amount's right; no problem.", "Số tiền đúng, cháu không có vấn đề.", "direct"], ["请再写上退款日期。", "Please add the refund date.", "Cô ghi thêm ngày hoàn tiền giúp cháu.", "polite"]] },
            { npc: ["说实话，你是我遇到的最讲道理的租客。", "Honestly, you're the most reasonable tenant I've had.", "Nói thật, cháu là người thuê biết lý lẽ nhất cô từng gặp."], ok: ["以后有朋友找房子，介绍给我。", "If friends need a place, send them my way.", "Sau này bạn bè tìm nhà thì giới thiệu cho cô."], say: [["谢谢阿姨，跟您协商很顺利。", "Thank you; negotiating with you went smoothly.", "Cảm ơn cô, thương lượng với cô rất suôn sẻ.", "warm"], ["您也很讲理，谢谢您。", "You're reasonable too; thank you.", "Cô cũng rất biết lý, cảm ơn cô.", "polite"]] },
          ],
        ],
      },
      {
        id: "e4",
        title: ["总结租房经验", "Learn from the experience", "Rút kinh nghiệm thuê nhà"],
        bg: "pku_campus",
        npc: ANNA,
        hot: H("pku_campus", "board", "handbook", "desk"),
        opts: [
          ["最重要的是事先确认费用，所有约定都要有书面记录。", "Most important: confirm costs in advance and put every agreement in writing.", "Quan trọng nhất là xác nhận chi phí trước, mọi thỏa thuận đều phải có văn bản.", true, ["事先确认 and 书面记录 are the two habits that prevent most disputes.", "事先确认 và 书面记录 là hai thói quen ngăn phần lớn tranh chấp."]],
          ["入住那天一定要拍照，这样才能避免纠纷。", "Always take photos on move-in day; that's how you avoid disputes.", "Ngày vào ở nhất định phải chụp ảnh, như vậy mới tránh tranh chấp."],
          ["风险防范很简单：转账付款，保存收据。", "Risk prevention is simple: pay by transfer, keep the receipts.", "Phòng rủi ro rất đơn giản: thanh toán chuyển khoản, giữ biên lai."],
        ],
        wrong: [
          ["我最近在学弹吉他。", "I've been learning guitar lately.", "Dạo này tôi đang học đàn ghi-ta."],
          ["食堂今天有饺子。", "The canteen has dumplings today.", "Căng tin hôm nay có sủi cảo."],
        ],
        v: [
          { npc: ["听说你的押金退回来了！新来的留学生都想听听你的租房经验。", "I hear you got your deposit back! The new international students want to hear your renting tips.", "Nghe nói cậu lấy lại được cọc rồi! Du học sinh mới đều muốn nghe kinh nghiệm thuê nhà của cậu."], ok: ["说得太好了，我要把这些写进注意事项。", "Well said; I'll put those in the checklist of things to watch.", "Nói hay quá, mình sẽ ghi vào danh sách lưu ý."] },
          {
            npc: ["如果让你给新生三条建议，你会说什么？", "If you gave new students three tips, what would they be?", "Nếu cho tân sinh viên ba lời khuyên, cậu sẽ nói gì?"],
            ok: ["这三条很实用，我们做成海报吧。", "Those are practical; let's make a poster.", "Ba điều này rất thực tế, mình làm thành poster nhé."],
            say: [["第一，事先确认所有费用，写在合同里。", "First, confirm all costs in advance and put them in the contract.", "Thứ nhất, xác nhận trước mọi chi phí, ghi vào hợp đồng.", "detailed"], ["入住时拍照，退租时就不怕纠纷。", "Photos at move-in, and you won't fear disputes at move-out.", "Vào ở thì chụp ảnh, trả nhà sẽ không sợ tranh chấp.", "direct"], ["钱都转账，收据一定要留好。", "Transfer every payment; keep the receipts.", "Tiền nào cũng chuyển khoản, biên lai nhất định giữ.", "colloquial"]],
          },
          {
            npc: ["这次你学到了什么？", "What did you learn this time?", "Lần này cậu học được gì?"],
            ok: ["对，有证据，说话就有底气。", "Right: with evidence you speak with confidence.", "Đúng, có bằng chứng thì nói chuyện có tự tin."],
            say: [["什么都要有书面记录，口头说的不算。", "Everything in writing; spoken promises don't count.", "Cái gì cũng phải có văn bản, nói miệng không tính.", "direct"], ["拍照记录真的能避免很多纠纷。", "Photo records really avoid many disputes.", "Chụp ảnh ghi lại thật sự tránh được nhiều tranh chấp.", "detailed"], ["要注意风险防范，别怕麻烦。", "Mind the risks; don't mind the hassle.", "Phải chú ý phòng rủi ro, đừng ngại phiền.", "colloquial"]],
          },
        ],
        more: [
          [
            { npc: ["下周新生见面会，你愿意来分享吗？", "There's a new-student meetup next week; will you come and share?", "Tuần sau có buổi gặp tân sinh viên, cậu đến chia sẻ không?"], ok: ["太好了，我帮你报名。", "Great, I'll sign you up.", "Tuyệt, mình đăng ký giúp cậu."], say: [["愿意，我准备几个真实的例子。", "Yes, I'll prepare a few real examples.", "Có, mình chuẩn bị vài ví dụ thật.", "detailed"], ["当然，能帮到别人我很高兴。", "Of course; I'm glad to help.", "Tất nhiên, giúp được người khác mình vui lắm.", "warm"]] },
            { npc: ["我下个月也要找房子了，有点紧张。", "I need a place next month too; I'm a bit nervous.", "Tháng sau mình cũng phải tìm nhà, hơi lo."], ok: ["有你在我就放心了。", "With you around I'm not worried.", "Có cậu là mình yên tâm."], say: [["别担心，我陪你一起看房。", "Don't worry, I'll come to viewings with you.", "Đừng lo, mình đi xem nhà cùng cậu.", "warm"], ["先做个预算，我帮你查房源。", "Make a budget first; I'll help search.", "Lập ngân sách trước, mình giúp cậu tìm nhà.", "direct"]] },
            { npc: ["你觉得留学生租房最大的困难是什么？", "What's the biggest difficulty for international students renting?", "Cậu thấy khó khăn lớn nhất khi du học sinh thuê nhà là gì?"], ok: ["是啊，所以经验分享很重要。", "Yes, so sharing experience really matters.", "Đúng vậy, nên chia sẻ kinh nghiệm rất quan trọng."], say: [["语言和信息，很多规定看不懂。", "Language and information; lots of rules are hard to follow.", "Ngôn ngữ và thông tin, nhiều quy định đọc không hiểu.", "direct"], ["不了解当地的习惯，容易吃亏。", "Not knowing local practice, it's easy to lose out.", "Không hiểu thói quen địa phương thì dễ bị thiệt.", "detailed"]] },
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["毕业季租房竞争", "Finding an Apartment During Peak Rental Season", "Cạnh tranh thuê nhà mùa tốt nghiệp"],
    summary: ["Late June in 海淀: graduates flood the market. 小林 helps 安娜 through scarce listings, a too-good-to-be-true ad, a commute-versus-rent trade-off, and a roommate agreement with 小陈.", "Cuối tháng Sáu ở Hải Điến: sinh viên tốt nghiệp đổ ra thị trường. 小林 giúp 安娜 qua đợt khan nhà, một tin quá tốt để là thật, bài toán đi lại và giá thuê, và thỏa thuận ở ghép với 小陈."],
    events: [
      {
        id: "e1",
        title: ["租房市场突然变热", "The market heats up", "Thị trường thuê nhà nóng lên"],
        bg: "pku_guestroom",
        npc: ANNA,
        mood: "surprised",
        hot: H("pku_guestroom", "laptop", "phone", "notes"),
        opts: [
          ["现在是毕业季，租房旺季，房源紧张，租金自然上涨。", "It's graduation season, peak renting time; listings are scarce, so rents rise.", "Giờ là mùa tốt nghiệp, mùa cao điểm thuê nhà, nhà khan hiếm nên giá tăng.", true, ["Explain with cause and effect: 毕业季 → 房源紧张 → 租金上涨.", "Giải thích theo nhân quả: 毕业季 → 房源紧张 → 租金上涨."]],
          ["供需关系变了，好的地理位置一出来就被租走。", "Supply and demand changed; good locations go as soon as they appear.", "Cung cầu thay đổi, vị trí tốt vừa đăng đã có người thuê."],
          ["我们早点行动，看到合适的马上约看房。", "Let's move early and book a viewing as soon as we see a good one.", "Mình hành động sớm, thấy hợp là hẹn xem ngay."],
        ],
        wrong: [
          ["我的电脑需要升级系统。", "My computer needs a system update.", "Máy tính của tôi cần cập nhật hệ thống."],
          ["这个周末有个音乐节。", "There's a music festival this weekend.", "Cuối tuần này có lễ hội âm nhạc."],
        ],
        v: [
          { npc: ["怎么回事？上个月三千八的房子，现在要四千五了！", "What's going on? A flat that was 3,800 last month is now 4,500!", "Sao thế này? Căn tháng trước 3.800 giờ thành 4.500!"], ok: ["原来是这样。那我们得快一点了。", "So that's it. Then we'd better hurry.", "Ra vậy. Vậy mình phải nhanh lên."] },
          {
            npc: ["魏公村、五道口、中关村，好房子全没了。", "Weigongcun, Wudaokou, Zhongguancun: all the good flats are gone.", "Ngụy Công Thôn, Ngũ Đạo Khẩu, Trung Quan Thôn, nhà tốt hết sạch."],
            ok: ["你说得对，我们分头找。", "You're right; let's split up and search.", "Cậu nói đúng, mình chia nhau tìm."],
            say: [["六月毕业的人多，房源当然紧张。", "Lots of people graduate in June, so listings are tight.", "Tháng Sáu nhiều người tốt nghiệp, nhà đương nhiên khan.", "detailed"], ["需求大、供给少，价格就上去了。", "High demand, low supply, so prices go up.", "Cầu cao cung ít, giá liền tăng.", "direct"], ["我们要快，看到合适的就去看。", "We need to be quick; see a good one, go view it.", "Mình phải nhanh, thấy hợp là đi xem.", "colloquial"]],
          },
          {
            npc: ["为什么六月找房子这么难？", "Why is finding a flat so hard in June?", "Sao tháng Sáu tìm nhà khó thế?"],
            ok: ["明白了，我今天晚上就开始约。", "Got it; I'll start booking tonight.", "Hiểu rồi, tối nay mình bắt đầu hẹn."],
            say: [["六月是租房旺季，毕业生都在找。", "June is peak season; every graduate is looking.", "Tháng Sáu là mùa cao điểm, sinh viên tốt nghiệp đều đang tìm.", "direct"], ["好位置的房源少，大家都在抢。", "Few listings in good spots; everyone's competing.", "Nhà ở vị trí tốt ít, mọi người tranh nhau.", "colloquial"], ["我们得早点联系中介。", "We should contact agents early.", "Mình phải liên hệ môi giới sớm.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["我的预算只有四千，还能找到吗？", "My budget is only 4,000. Can I still find something?", "Ngân sách mình chỉ 4.000, còn tìm được không?"], ok: ["好主意，我们一起看看。", "Good idea; let's look together.", "Ý hay, mình cùng xem."], say: [["可以，看看圆明园或者合租。", "Yes, try Yuanmingyuan or sharing.", "Được, xem Viên Minh Viên hoặc ở ghép.", "direct"], ["离学校远一点，就有机会。", "A bit further from school, you have a chance.", "Xa trường hơn một chút thì có cơ hội.", "detailed"]] },
            { npc: ["有的中介说今天不交定金明天就没了。", "Some agents say pay a holding deposit today or it's gone tomorrow.", "Có môi giới nói hôm nay không đặt cọc thì mai mất."], ok: ["嗯，我不会急着交钱。", "Mm, I won't rush to pay.", "Ừ, mình sẽ không vội đưa tiền."], say: [["别急，先看房再说。", "Don't rush; see it first.", "Đừng vội, xem nhà trước đã.", "colloquial"], ["交定金前一定要核实信息。", "Verify before paying any holding deposit.", "Trước khi đặt cọc nhất định phải xác minh.", "direct"]] },
            { npc: ["你觉得我该找中介还是找房东直租？", "Should I use an agent or rent straight from a landlord?", "Cậu thấy mình nên tìm môi giới hay thuê thẳng chủ nhà?"], ok: ["对，各有好处。", "Right, each has its pluses.", "Đúng, mỗi bên có cái lợi."], say: [["直租省中介费，但要核实房东身份。", "Direct saves the fee, but verify the landlord.", "Thuê thẳng tiết kiệm phí môi giới nhưng phải xác minh chủ nhà.", "detailed"], ["中介快，可是要问清楚收费。", "Agents are fast, but ask about fees.", "Môi giới nhanh, nhưng phải hỏi rõ phí.", "direct"]] },
          ],
        ],
      },
      {
        id: "e2",
        title: ["价格低得不太正常", "A suspiciously cheap listing", "Giá rẻ bất thường"],
        bg: "pku_guestroom",
        npc: ANNA,
        hot: H("pku_guestroom", "laptop", "phone"),
        prop: { type: "beike_listing_browser", prompt: ["Inspect the listings and flag the fake one before 安娜 pays a holding deposit.", "Kiểm tra các tin và đánh dấu tin giả trước khi 安娜 đặt cọc."], pku: "scam" },
        opts: [
          ["这很可能是虚假房源，价格太低了，先核实信息，千万别交定金。", "This is probably a fake listing; the price is too low. Verify first, and don't pay any holding deposit.", "Đây rất có thể là tin giả, giá quá thấp. Xác minh trước, tuyệt đối đừng đặt cọc.", true, ["千万别 is a strong 'whatever you do, don't'. Give the reason (价格太低) and the step (核实信息).", "千万别 là 'tuyệt đối đừng'. Nêu lý do (价格太低) và bước làm (核实信息)."]],
          ["低价诱惑最危险，看房以前就要钱，交易风险太大。", "Low-price bait is the most dangerous; asking for money before a viewing is too risky.", "Giá rẻ dụ dỗ là nguy hiểm nhất, đòi tiền trước khi xem nhà thì rủi ro quá lớn."],
          ["我们谨慎一点，让他发房产证和本人身份证明。", "Let's be careful: ask him for the deed and proof of identity.", "Mình cẩn thận chút, bảo anh ta gửi sổ nhà và giấy tờ tùy thân."],
        ],
        wrong: [
          ["我觉得这家奶茶太甜了。", "I think this milk tea is too sweet.", "Mình thấy trà sữa quán này ngọt quá."],
          ["明天我要去银行办卡。", "Tomorrow I'm opening a bank card.", "Mai mình đi ngân hàng làm thẻ."],
        ],
        v: [
          { npc: ["快看！中关村一居室，一千八一个月！中介说交两千定金就给我留着。", "Look! A Zhongguancun one-bed, 1,800 a month! The agent says pay a 2,000 holding deposit and he'll keep it for me.", "Xem nhanh! Căn một phòng ở Trung Quan Thôn, 1.800 một tháng! Môi giới nói đặt cọc 2.000 là giữ cho mình."], ok: ["天哪，我差点就转账了。还好问了你。", "Oh my, I almost transferred it. Good thing I asked you.", "Trời ơi, mình suýt chuyển khoản rồi. May mà hỏi cậu."] },
          {
            npc: ["这个房子太便宜了，我想今天就交定金。", "This flat is so cheap; I want to pay the holding deposit today.", "Căn này rẻ quá, mình muốn đặt cọc ngay hôm nay."],
            ok: ["你说得对，我太着急了。", "You're right; I was too hasty.", "Cậu nói đúng, mình vội quá."],
            say: [["等一下，这么便宜，可能是假的。", "Wait, this cheap, it's probably fake.", "Khoan, rẻ thế chắc là giả.", "colloquial"], ["没看房就交钱，风险太大了。", "Paying before a viewing is too risky.", "Chưa xem nhà đã đưa tiền thì rủi ro quá lớn.", "direct"], ["先核实房东和房子的信息吧。", "Verify the landlord and the flat first.", "Xác minh thông tin chủ nhà và căn nhà trước đã.", "polite"]],
          },
          {
            npc: ["照片好漂亮，像酒店一样。你帮我看看？", "The photos are gorgeous, like a hotel. Can you check?", "Ảnh đẹp quá, như khách sạn. Cậu xem giúp mình?"],
            ok: ["好，我先不交钱，让他发证明。", "OK, I won't pay yet; I'll ask for proof.", "Được, mình chưa đưa tiền, bảo anh ta gửi giấy tờ."],
            say: [["就是因为像酒店，才可疑。", "It looks like a hotel; that's exactly why it's suspicious.", "Chính vì giống khách sạn nên mới đáng ngờ.", "direct"], ["价格只有附近的三分之一，不正常。", "A third of the rent nearby; that's not normal.", "Giá chỉ bằng một phần ba khu xung quanh, không bình thường.", "detailed"], ["我们谨慎一点，让他提供房产证。", "Let's be careful and ask for the deed.", "Mình cẩn thận chút, bảo anh ta đưa sổ nhà.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["我问他要房产证，他就不回消息了。", "I asked for the deed and he stopped replying.", "Mình hỏi sổ nhà là anh ta không trả lời nữa."], ok: ["好，我去举报。", "OK, I'll report it.", "Được, mình đi báo cáo."], say: [["那就是骗子，在平台上举报他。", "Then he's a scammer; report him on the platform.", "Vậy là lừa đảo, báo cáo anh ta trên nền tảng.", "direct"], ["还好没交钱，把聊天记录保存好。", "Lucky you didn't pay; save the chat log.", "May chưa đưa tiền, lưu lại tin nhắn.", "detailed"]] },
            { npc: ["以后怎么判断房源是真的？", "How do I tell a real listing from now on?", "Sau này làm sao biết tin là thật?"], ok: ["记住了，我写在手机里。", "Got it; I'll note it on my phone.", "Nhớ rồi, mình ghi vào điện thoại."], say: [["价格正常、能实地看房、有房产证明。", "Normal price, an in-person viewing, ownership papers.", "Giá bình thường, xem tận nơi được, có giấy tờ nhà.", "detailed"], ["用大平台，看实名认证的房源。", "Use the big platforms and verified listings.", "Dùng nền tảng lớn, xem tin đã xác thực.", "direct"]] },
            { npc: ["那我们还是看那两个正常的吧。", "Let's look at the two normal ones then.", "Vậy mình xem hai căn bình thường kia đi."], ok: ["行，明天一起去。", "OK, tomorrow together.", "Được, mai đi cùng."], say: [["对，我帮你比较一下。", "Yes, I'll help you compare.", "Đúng, mình giúp cậu so sánh.", "warm"], ["好，先约五道口那套。", "Sure, book the Wudaokou one first.", "Được, hẹn căn Ngũ Đạo Khẩu trước.", "direct"]] },
          ],
        ],
      },
      {
        id: "e3",
        title: ["距离与价格之间的取舍", "Distance versus price", "Đánh đổi giữa khoảng cách và giá"],
        bg: "pku_campus",
        npc: ANNA,
        hot: H("pku_campus", "map", "board", "bike"),
        prop: { type: "haidian_neighborhood_matrix", prompt: ["Compare the two areas: rent plus fares, hidden costs and commute time. Pick the better value.", "So sánh hai khu: tiền nhà cộng tiền đi lại, chi phí ẩn và thời gian đi lại. Chọn chỗ đáng tiền hơn."], pku: "commute" },
        opts: [
          ["综合考虑通勤时间和交通成本，近一点的其实性价比更高。", "Taking commute time and fares together, the closer one is actually better value.", "Xét tổng thể thời gian và chi phí đi lại, căn gần hơn thật ra đáng tiền hơn.", true, ["综合考虑 introduces a weighed judgement; 性价比 is value for money.", "综合考虑 mở đầu một nhận định cân nhắc; 性价比 là đáng đồng tiền."]],
          ["便宜的那套每天通勤两个小时，生活成本反而更高。", "The cheap one means two hours of commuting a day; the real cost is higher.", "Căn rẻ mỗi ngày đi lại hai tiếng, chi phí sinh hoạt ngược lại còn cao hơn."],
          ["这是一个取舍：省钱还是省时间，看你更需要哪个。", "It's a trade-off: save money or save time, depending on what you need more.", "Đây là đánh đổi: tiết kiệm tiền hay thời gian, tùy cậu cần cái nào hơn."],
        ],
        wrong: [
          ["我们班下周要去博物馆参观。", "Our class is visiting a museum next week.", "Lớp mình tuần sau đi tham quan bảo tàng."],
          ["这双鞋穿着很舒服。", "These shoes are comfortable.", "Đôi giày này đi rất êm."],
        ],
        v: [
          { npc: ["五道口那套四千，回龙观那套两千四。我想租便宜的，你觉得呢？", "The Wudaokou one is 4,000, the Huilongguan one 2,400. I'd like the cheap one; what do you think?", "Căn Ngũ Đạo Khẩu 4.000, căn Hồi Long Quán 2.400. Mình muốn thuê căn rẻ, cậu thấy sao?"], ok: ["这么一算，差别没有那么大。我再想想。", "Worked out like that, the gap isn't that big. I'll think again.", "Tính vậy thì chênh lệch không lớn lắm. Mình nghĩ thêm."] },
          {
            npc: ["便宜一千六呢，一年就是将近两万块！", "It's 1,600 cheaper; that's nearly 20,000 a year!", "Rẻ hơn 1.600, một năm gần hai vạn!"],
            ok: ["嗯，时间也是钱。我选近的。", "Mm, time is money too. I'll pick the near one.", "Ừ, thời gian cũng là tiền. Mình chọn căn gần."],
            say: [["加上交通费和时间，其实差不多。", "Add fares and time, and it's about the same.", "Cộng tiền đi lại và thời gian thì thật ra gần bằng.", "direct"], ["回龙观冬天保温差，隐形开支也多。", "Huilongguan flats are poorly insulated; more hidden spending.", "Hồi Long Quán mùa đông cách nhiệt kém, chi phí ẩn nhiều.", "detailed"], ["你更需要钱还是时间？这是关键。", "Do you need money or time more? That's the key.", "Cậu cần tiền hay thời gian hơn? Đó là mấu chốt.", "polite"]],
          },
          {
            npc: ["每天坐一个小时地铁，我可以在车上看书嘛。", "An hour on the metro each day; I can read on the train.", "Mỗi ngày đi tàu một tiếng, mình đọc sách trên tàu mà."],
            ok: ["好吧，你说服我了。性价比更重要。", "All right, you've convinced me. Value matters more.", "Thôi được, cậu thuyết phục mình rồi. Đáng tiền quan trọng hơn."],
            say: [["高峰期太挤了，很难看书。", "Rush hour is packed; hard to read.", "Giờ cao điểm chật lắm, khó đọc sách.", "colloquial"], ["算上通勤时间，近的性价比更高。", "Counting commute time, the near one is better value.", "Tính cả thời gian đi lại, căn gần đáng tiền hơn.", "direct"], ["我们综合考虑一下再决定。", "Let's weigh everything and then decide.", "Mình cân nhắc tổng thể rồi quyết.", "polite"]],
          },
        ],
        more: [
          [
            { npc: ["那五道口那套要合租，你介意吗？", "The Wudaokou one is shared; do you mind?", "Căn Ngũ Đạo Khẩu là ở ghép, cậu có ngại không?"], ok: ["那就这么定了！", "Then it's decided!", "Vậy quyết thế nhé!"], say: [["不介意，小陈也想找室友。", "Not at all; Xiao Chen is looking for roommates too.", "Không ngại, 小陈 cũng đang tìm bạn ở ghép.", "detailed"], ["合租挺好，我们一起住吧。", "Sharing's nice; let's live together.", "Ở ghép tốt mà, mình ở chung đi.", "warm"]] },
            { npc: ["你说得对，可是押一付三我一下子拿不出这么多。", "You're right, but I can't pay deposit-plus-three all at once.", "Cậu nói đúng, nhưng cọc một trả ba mình không đưa ngay được nhiều thế."], ok: ["好，我去问问。", "OK, I'll ask.", "Được, mình đi hỏi."], say: [["可以问房东能不能押一付一。", "Ask the landlord about deposit-plus-one.", "Hỏi chủ nhà xem cọc một trả một được không.", "polite"], ["自如有月付，可以去看看。", "Ziroom has monthly payment; take a look.", "Ziroom có trả theo tháng, đi xem thử.", "direct"]] },
            { npc: ["好，我决定了。下一步做什么？", "OK, I've decided. What's next?", "Được, mình quyết rồi. Bước tiếp theo là gì?"], ok: ["你考虑得真周到。", "You think of everything.", "Cậu chu đáo thật."], say: [["约房东看房，再看合同。", "Book a viewing, then read the contract.", "Hẹn chủ nhà xem nhà, rồi xem hợp đồng.", "direct"], ["先核实房源，再谈合同条款。", "Verify the listing, then discuss the terms.", "Xác minh nhà trước, rồi bàn điều khoản.", "detailed"]] },
          ],
        ],
      },
      {
        id: "e4",
        title: ["决定合租", "Decide to share", "Quyết định ở ghép"],
        bg: "pku_shared",
        npc: CHEN,
        hot: H("pku_shared", "agreement", "meter", "rota"),
        prop: { type: "utility_bill_calculator", prompt: ["Choose how to split the bills (equally or by room size) for the roommate agreement.", "Chọn cách chia hóa đơn (chia đều hay theo diện tích phòng) cho thỏa thuận ở ghép."], pku: "split" },
        opts: [
          ["房租按房间面积分摊，水电网费三个人平均分，写进合租协议。", "Rent split by room size, utilities split three ways equally, written into the agreement.", "Tiền nhà chia theo diện tích phòng, điện nước mạng ba người chia đều, ghi vào thỏa thuận ở ghép.", true, ["分摊 is 'split costs'; naming the method for each cost avoids later arguments.", "分摊 là 'chia chi phí'; nêu cách chia cho từng khoản tránh cãi nhau sau này."]],
          ["公共设施大家共同承担，坏了一起修。", "We share responsibility for shared facilities and fix them together.", "Tiện ích chung mọi người cùng chịu, hỏng thì cùng sửa."],
          ["生活规则也要写：朋友来过夜要提前说。", "Write house rules too: say in advance if a friend stays over.", "Quy tắc sinh hoạt cũng phải ghi: bạn đến ngủ lại phải báo trước."],
        ],
        wrong: [
          ["这个手机壳是在网上买的。", "I bought this phone case online.", "Ốp điện thoại này mua trên mạng."],
          ["下午我要去游泳。", "I'm going swimming this afternoon.", "Chiều nay mình đi bơi."],
        ],
        v: [
          { npc: ["安娜也同意合租了。我们写个合租协议吧，费用怎么分摊？", "Anna's agreed to share too. Let's write a roommate agreement; how do we split costs?", "安娜 cũng đồng ý ở ghép rồi. Mình viết thỏa thuận ở ghép đi, chi phí chia thế nào?"], ok: ["公平！我的房间最大，多付一点也应该。", "Fair! My room's biggest, so I should pay a bit more.", "Công bằng! Phòng mình to nhất, trả nhiều hơn chút là phải."] },
          {
            npc: ["上次就是因为没说清楚，才有矛盾。这次写下来。", "Last time we argued because nothing was clear. This time let's write it down.", "Lần trước vì không nói rõ nên mới mâu thuẫn. Lần này ghi ra."],
            ok: ["行，室友关系好，住着才舒服。", "OK, good roommate relations make living comfortable.", "Được, quan hệ bạn cùng nhà tốt thì ở mới thoải mái."],
            say: [["房租按面积，水电平均，大家觉得呢？", "Rent by area, utilities evenly. What does everyone think?", "Tiền nhà theo diện tích, điện nước chia đều, mọi người thấy sao?", "polite"], ["冰箱、洗衣机这些，坏了一起出钱修。", "Fridge, washer and so on: if they break, we all pay.", "Tủ lạnh, máy giặt mấy thứ đó hỏng thì cùng góp tiền sửa.", "colloquial"], ["我们把生活规则也写进去，比如安静时间。", "Let's add house rules too, like quiet hours.", "Mình ghi cả quy tắc sinh hoạt, ví dụ giờ yên lặng.", "detailed"]],
          },
          {
            npc: ["合租协议要包括哪些内容？", "What should the agreement cover?", "Thỏa thuận ở ghép phải gồm những gì?"],
            ok: ["很全面！我来打印，大家签字。", "Very thorough! I'll print it and we'll all sign.", "Đầy đủ lắm! Mình in ra, mọi người ký."],
            say: [["费用分摊、公共设施和生活规则。", "Cost splits, shared facilities and house rules.", "Chia chi phí, tiện ích chung và quy tắc sinh hoạt.", "direct"], ["钱怎么分，东西坏了谁修，客人能不能过夜。", "How money is split, who fixes things, whether guests stay over.", "Tiền chia sao, đồ hỏng ai sửa, khách có được ngủ lại không.", "colloquial"], ["每个人的责任都写清楚，共同承担。", "Write everyone's duties clearly and share them.", "Ghi rõ trách nhiệm từng người, cùng nhau gánh vác.", "detailed"]],
          },
        ],
        more: [
          [
            { npc: ["客人来过夜，最多几天？", "Guests staying over: how many nights at most?", "Khách đến ngủ lại tối đa mấy đêm?"], ok: ["好，写上。", "OK, put it in.", "Được, ghi vào."], say: [["最多三天，要提前在群里说。", "Three at most, announced in the group first.", "Tối đa ba đêm, phải báo trước trong nhóm.", "detailed"], ["两三天可以，太久就要商量。", "Two or three is fine; longer needs discussion.", "Hai ba đêm được, lâu hơn thì phải bàn.", "colloquial"]] },
            { npc: ["如果有人提前搬走怎么办？", "What if someone moves out early?", "Nếu có người dọn đi sớm thì sao?"], ok: ["这条很重要，写进去。", "That's important; put it in.", "Điều này quan trọng, ghi vào."], say: [["提前一个月说，自己找人转租。", "Give a month's notice and find a subletter.", "Báo trước một tháng, tự tìm người thuê lại.", "detailed"], ["要提前通知，不能让别人多付钱。", "Give notice; others shouldn't pay more.", "Phải báo trước, không được để người khác trả thêm.", "direct"]] },
            { npc: ["好了，大家签字吧！", "Done, everyone sign!", "Xong rồi, mọi người ký đi!"], ok: ["合作愉快！", "Here's to a good partnership!", "Hợp tác vui vẻ!"], say: [["签好了，每人留一份。", "Signed; a copy each.", "Ký rồi, mỗi người giữ một bản.", "direct"], ["我签了，以后多多关照！", "Signed; let's look out for each other!", "Mình ký rồi, sau này mong được giúp đỡ!", "warm"]] },
          ],
        ],
      },
    ],
  },
];
