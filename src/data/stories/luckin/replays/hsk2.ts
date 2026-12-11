import type { ReplaySrc } from "@/data/story/author";

/** HSK 2 replay paraphrases (瑞幸). arc1-e1 and arc1-e3 keep the memory order of their replies. */
export const LK_R2: ReplaySrc = {
  "arc1-e1": [
    { say: [["我想要{drink}。", "I'd like {drink}.", "Mình muốn {drink}.", "direct"], ["我还是喝美式，不甜。", "I'll stick to Americano, not sweet.", "Mình vẫn uống Americano, không ngọt.", "colloquial"], ["好啊，我也试试生椰拿铁。", "Sure, I'll try the coconut latte too.", "Được, mình cũng thử latte dừa.", "polite"]] },
    { say: [["我喜欢{drink}。", "I like {drink}.", "Mình thích {drink}.", "direct"], ["苦的，美式就好。", "Bitter; an Americano is fine.", "Đắng, Americano là được.", "colloquial"], ["生椰拿铁甜吗？我想试。", "Is the coconut latte sweet? I want to try.", "Latte dừa ngọt không? Mình muốn thử.", "polite"]] },
  ],
  "arc1-e2": [
    { say: [["大杯，谢谢。", "Large, thanks.", "Ly lớn, cảm ơn.", "polite"], ["小杯就行。", "Small is fine.", "Ly nhỏ là được.", "colloquial"], ["我要小杯的。", "I'll have a small.", "Tôi lấy ly nhỏ.", "direct"]] },
    { say: [["对，要大杯。", "Yes, large.", "Đúng, ly lớn.", "direct"], ["不用，小杯吧。", "No, a small.", "Không, ly nhỏ đi.", "colloquial"], ["小杯就好，谢谢。", "Small is fine, thanks.", "Ly nhỏ là được, cảm ơn.", "polite"]] },
  ],
  "arc1-e3": [
    { say: [["要，少糖。", "Yes, less sugar.", "Có, ít đường.", "direct"], ["不用，正常的。", "No, regular.", "Không, bình thường.", "colloquial"], ["不要糖，谢谢。", "No sugar, thanks.", "Không đường, cảm ơn.", "polite"]] },
    { say: [["少一点糖吧。", "A bit less sugar.", "Ít đường chút nhé.", "colloquial"], ["正常甜就行。", "Normal sweetness is fine.", "Ngọt bình thường là được.", "direct"], ["我不喜欢甜，不加糖。", "I don't like sweet, no sugar.", "Tôi không thích ngọt, không đường.", "polite"]] },
  ],
  "arc1-e4": [
    { say: [["对，{drink}，没错。", "Yes, {drink}, correct.", "Đúng, {drink}, không sai.", "direct"], ["对，就一杯。", "Right, just one.", "Đúng, chỉ một ly.", "colloquial"], ["我看看……对，谢谢。", "Let me see… yes, thanks.", "Để tôi xem… đúng, cảm ơn.", "polite"]] },
    { say: [["不要了，就{drink}。", "Nothing else, just {drink}.", "Không cần nữa, chỉ {drink}.", "direct"], ["就这一杯，谢谢。", "Just this cup, thanks.", "Chỉ ly này, cảm ơn.", "polite"], ["不用了，就这些。", "No, that's all.", "Không cần, vậy thôi.", "colloquial"]] },
  ],
  "arc2-e1": [
    { say: [["多少钱一杯？", "How much a cup?", "Bao nhiêu một ly?", "direct"], ["二十九，有点贵。", "Twenty-nine, a bit dear.", "Hai mươi chín, hơi đắt.", "colloquial"], ["还好，不太贵。", "It's OK, not too dear.", "Cũng được, không đắt lắm.", "polite"]] },
    { say: [["看了，这杯多少钱？", "I looked; how much is this cup?", "Xem rồi, ly này bao nhiêu?", "direct"], ["有点贵吧？", "Bit expensive, right?", "Hơi đắt nhỉ?", "colloquial"], ["不太贵，还可以。", "Not too dear, it's OK.", "Không đắt lắm, được.", "polite"]] },
  ],
  "arc2-e2": [
    { say: [["我用这张券。", "I'll use this coupon.", "Tôi dùng phiếu này.", "direct"], ["能用券吗？", "Can I use a coupon?", "Dùng phiếu được không?", "polite"], ["有券就便宜多了！", "With a coupon it's much cheaper!", "Có phiếu rẻ hơn nhiều!", "colloquial"]] },
    { say: [["要，用这张。", "Yes, this one.", "Có, dùng phiếu này.", "direct"], ["请问，可以用券吗？", "Excuse me, can I use a coupon?", "Xin hỏi, dùng phiếu được không?", "polite"], ["用了券，好便宜！", "With the coupon, so cheap!", "Dùng phiếu rồi, rẻ quá!", "colloquial"]] },
  ],
  "arc2-e3": [
    { say: [["还没好，等一下。", "Not ready yet, wait a bit.", "Chưa xong, đợi chút.", "direct"], ["快好了吗？", "Almost ready?", "Sắp xong chưa?", "colloquial"], ["我的是A042，也在等。", "Mine's A042, also waiting.", "Của tôi là A042, cũng đang đợi.", "polite"]] },
    { say: [["我也等了一会儿。", "I've waited a while too.", "Tôi cũng đợi một lúc rồi.", "direct"], ["真的吗？快了吧？", "Really? Soon, right?", "Thật à? Sắp rồi nhỉ?", "colloquial"], ["我等A042，还没好。", "I'm waiting for A042, not ready yet.", "Tôi đợi A042, chưa xong.", "polite"]] },
  ],
  "arc2-e4": [
    { say: [["A042，是我的。", "A042, it's mine.", "A042, là của tôi.", "direct"], ["我是A042号。", "I'm number A042.", "Tôi số A042.", "polite"], ["A042，这杯是我的！", "A042, this cup's mine!", "A042, ly này của tôi!", "colloquial"]] },
    { say: [["我的在那儿，A042。", "Mine's there, A042.", "Của tôi ở kia, A042.", "direct"], ["您好，A042是我的。", "Hello, A042 is mine.", "Chào anh/chị, A042 là của tôi.", "polite"], ["右边那杯，A042，我的。", "The one on the right, A042, mine.", "Ly bên phải, A042, của tôi.", "colloquial"]] },
  ],
};
