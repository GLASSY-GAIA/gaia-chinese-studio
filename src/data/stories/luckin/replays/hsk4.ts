import type { ReplaySrc } from "@/data/story/author";

/** HSK 4 replay paraphrases (瑞幸). arc1-e3 index 1 still picks the cheapest single cup. */
export const LK_R4: ReplaySrc = {
  "arc1-e1": [
    { say: [["打几折？现在多少钱？", "What's the discount? How much now?", "Giảm mấy phần? Giờ bao nhiêu?", "direct"], ["这个活动哪天结束？", "When does this offer end?", "Chương trình này ngày nào kết thúc?", "colloquial"], ["请问只有App上能用吗？", "Is it only usable in the app?", "Xin hỏi chỉ dùng được trên app à?", "polite"]] },
    { say: [["原价多少，打完折多少？", "What's the full price and the discounted price?", "Giá gốc bao nhiêu, giảm rồi bao nhiêu?", "detailed"], ["限时到什么时候？", "Until when is it limited?", "Giới hạn đến khi nào?", "direct"], ["门店也能用这个折扣吗？", "Can the discount be used in store too?", "Tại cửa hàng có dùng được giảm giá này không?", "polite"]] },
  ],
  "arc1-e2": [
    { say: [["厚乳拿铁能用这张券吗？", "Can this coupon be used on the thick-milk latte?", "Latte sữa đặc dùng phiếu này được không?", "direct"], ["这张券哪天过期？", "When does this coupon expire?", "Phiếu này ngày nào hết hạn?", "colloquial"], ["指定商品有哪些？", "Which items qualify?", "Những món nào được áp dụng?", "polite"]] },
    { say: [["这张券有什么限制？", "What are the limits on this coupon?", "Phiếu này có giới hạn gì?", "direct"], ["有效期到哪天？", "Valid until when?", "Hạn dùng đến ngày nào?", "colloquial"], ["我的饮料在指定商品里吗？", "Is my drink one of the qualifying items?", "Đồ uống của tôi có trong danh sách áp dụng không?", "polite"]] },
  ],
  "arc1-e3": [
    { say: [["买两杯用满减最划算。", "Two cups with the spend-and-save is best value.", "Mua hai ly dùng giảm khi đủ tiền là lợi nhất.", "direct"], ["只买一杯就用九块九的券。", "Just one cup with the 9.9 coupon.", "Chỉ mua một ly thì dùng phiếu 9.9.", "colloquial"], ["套餐太多了，我们喝不完。", "The bundle's too much; we can't finish it.", "Combo nhiều quá, mình uống không hết.", "polite"]] },
    { say: [["算下来，两杯一起买省钱。", "Adding it up, buying two together saves money.", "Tính ra, mua hai ly cùng tiết kiệm hơn.", "direct"], ["一杯的话，新人券最便宜。", "For one cup, the new-user coupon is cheapest.", "Một ly thì phiếu người mới rẻ nhất.", "colloquial"], ["套餐看着省，可是喝不了那么多。", "The bundle looks cheap, but we can't drink that much.", "Combo trông rẻ, nhưng uống không nổi nhiều vậy.", "detailed"]] },
  ],
  "arc1-e4": [
    { say: [["为什么用不了？时间不对吗？", "Why won't it work? Wrong time?", "Sao không dùng được? Sai giờ à?", "direct"], ["不在活动时间，那下午再来。", "Outside the offer hours; I'll come back this afternoon.", "Ngoài giờ khuyến mãi, chiều quay lại vậy.", "colloquial"], ["还有别的优惠可以用吗？", "Is there another discount I can use?", "Còn ưu đãi nào khác dùng được không?", "polite"]] },
    { say: [["是不是现在还没到活动时间？", "Is it not yet the offer hours?", "Có phải chưa đến giờ khuyến mãi?", "direct"], ["那我下午两点以后再买。", "Then I'll buy after 2 pm.", "Vậy sau hai giờ chiều tôi mua.", "colloquial"], ["请问有没有其他能用的券？", "Is there any other coupon I can use?", "Xin hỏi có phiếu nào khác dùng được không?", "polite"]] },
  ],
  "arc1-e5": [
    { say: [["这张最省，实付{total}块，对吗？", "This one saves most, {total} to pay, right?", "Phiếu này lợi nhất, trả {total} tệ, đúng không?", "direct"], ["原价、折扣、实付，我都核对过了。", "Full price, discount, amount due: all checked.", "Giá gốc, giảm giá, thực trả, tôi đối chiếu cả rồi.", "detailed"], ["好，用这张，付了。", "OK, using this one, paid.", "Được, dùng phiếu này, trả rồi.", "colloquial"]] },
    { say: [["实付{total}块，没问题。", "{total} to pay, that's fine.", "Thực trả {total} tệ, không vấn đề.", "direct"], ["我确认了，金额都对。", "I've confirmed, the amounts are right.", "Tôi xác nhận rồi, số tiền đều đúng.", "polite"], ["付吧，就这张券。", "Let's pay, with this coupon.", "Trả đi, dùng phiếu này.", "colloquial"]] },
  ],
  "arc2-e1": [
    { say: [["我点的是冰的，这杯是热的。", "I ordered iced, this one's hot.", "Tôi gọi đá, ly này nóng.", "direct"], ["这杯好像不是我的，我要冰拿铁。", "This doesn't seem mine; I wanted an iced latte.", "Ly này hình như không phải của tôi, tôi cần latte đá.", "colloquial"], ["麻烦您看看，这杯是热的。", "Could you check? This one's hot.", "Phiền anh/chị xem, ly này nóng.", "polite"]] },
    { say: [["等一下，我点的冰的，这杯热的。", "Wait, I ordered iced, this is hot.", "Khoan, tôi gọi đá, ly này nóng.", "direct"], ["这不是我点的，我要冰的。", "This isn't what I ordered, I wanted iced.", "Đây không phải món tôi gọi, tôi cần đá.", "colloquial"], ["不好意思，好像做成热的了。", "Sorry, it seems it was made hot.", "Xin lỗi, hình như làm thành nóng rồi.", "polite"]] },
  ],
  "arc2-e2": [
    { say: [["订单上是冰的，应该按这个做。", "The order says iced; it should follow that.", "Đơn ghi đá, nên làm theo đơn.", "direct"], ["杯贴写的是热的，可能打错了。", "The label says hot; maybe it was misprinted.", "Nhãn ly ghi nóng, có lẽ in nhầm.", "colloquial"], ["您看，这是App里的订单。", "Look, here's the order in the app.", "Anh/chị xem, đây là đơn trong app.", "polite"]] },
    { say: [["我确定，订单写着冰的。", "I'm sure, the order says iced.", "Tôi chắc chắn, đơn ghi đá.", "direct"], ["对，杯贴错了，应该是冰的。", "Right, the label is wrong, it should be iced.", "Đúng, nhãn sai, đáng lẽ là đá.", "colloquial"], ["我有截图，您看一下。", "I have a screenshot, please look.", "Tôi có ảnh chụp, anh/chị xem.", "polite"]] },
  ],
  "arc2-e3": [
    { say: [["能重新做一杯冰的吗？", "Could you remake it iced?", "Làm lại một ly đá được không?", "direct"], ["我赶时间，加点冰行吗？", "I'm in a hurry, could you just add ice?", "Tôi vội, thêm đá được không?", "colloquial"], ["您看怎么处理方便？", "However is easiest for you?", "Anh/chị xử lý sao cho tiện?", "polite"]] },
    { say: [["我还要，麻烦做杯冰的。", "I still want it; please make an iced one.", "Tôi vẫn lấy, phiền làm ly đá.", "polite"], ["加冰就行，我急。", "Just add ice, I'm in a rush.", "Thêm đá là được, tôi đang gấp.", "colloquial"], ["你们看着处理吧。", "Handle it however you see fit.", "Các bạn xem xử lý nhé.", "direct"]] },
  ],
  "arc2-e4": [
    { say: [["大概还要多久？", "About how much longer?", "Khoảng bao lâu nữa?", "direct"], ["不急，慢慢做。", "No rush, take your time.", "Không vội, cứ từ từ.", "warm"], ["前面排了几杯啊？", "How many cups are queued ahead?", "Phía trước xếp mấy ly rồi?", "colloquial"]] },
    { say: [["对，冰拿铁，要多久？", "Yes, iced latte; how long?", "Đúng, latte đá, bao lâu?", "direct"], ["没关系，你们慢慢来。", "That's fine, no hurry.", "Không sao, các bạn cứ từ từ.", "warm"], ["我前面还有人吗？", "Anyone ahead of me?", "Trước tôi còn ai không?", "colloquial"]] },
  ],
  "arc2-e5": [
    { say: [["对了，冰的，谢谢这么快。", "Right, iced; thanks for being quick.", "Đúng rồi, đá, cảm ơn nhanh vậy.", "warm"], ["好了，杯贴也改了。", "Done, the label's fixed too.", "Xong, nhãn cũng sửa rồi.", "direct"], ["下次我先看杯贴。", "Next time I'll check the label first.", "Lần sau tôi xem nhãn trước.", "colloquial"]] },
    { say: [["没事，处理得很快。", "No worries, that was quick.", "Không sao, xử lý nhanh lắm.", "warm"], ["这次是冰的，没问题了。", "It's iced this time, all good.", "Lần này là đá, ổn rồi.", "direct"], ["以后拿到我会先检查。", "I'll check it first from now on.", "Sau này nhận ly tôi sẽ kiểm tra trước.", "polite"]] },
  ],
};
