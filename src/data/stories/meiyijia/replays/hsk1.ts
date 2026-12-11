import type { ReplaySrc } from "@/data/story/author";

/** HSK 1 replay paraphrases: variants 2 and 3 of every event get their own short replies. */
export const MYJ_R1: ReplaySrc = {
  "arc1-e1": [
    { say: [["你好，好热啊！", "Hi, it's so hot!", "Chào bạn, nóng quá!", "colloquial"], ["你好，我买水。", "Hi, I'm buying water.", "Chào bạn, tôi mua nước.", "direct"], ["您好，谢谢！", "Hello, thanks!", "Chào anh/chị, cảm ơn!", "polite"]] },
    { say: [["好的，谢谢！", "OK, thanks!", "Vâng, cảm ơn!", "polite"], ["你好，我看看。", "Hi, I'll have a look.", "Chào bạn, tôi xem chút.", "direct"], ["嗯，我看一下。", "Mm, let me look.", "Ừm, để tôi xem.", "colloquial"]] },
  ],
  "arc1-e2": [
    { say: [["我找水。", "I'm looking for water.", "Tôi tìm nước.", "direct"], ["请问，有矿泉水吗？", "Excuse me, is there mineral water?", "Xin hỏi, có nước khoáng không?", "polite"], ["水呢？", "Where's the water?", "Nước đâu?", "colloquial"]] },
    { say: [["我要一瓶水。", "I want a bottle of water.", "Tôi muốn một chai nước.", "direct"], ["你好，水在哪儿？", "Hi, where's the water?", "Chào bạn, nước ở đâu?", "polite"], ["有矿泉水吗？", "Got mineral water?", "Có nước khoáng không?", "colloquial"]] },
  ],
  "arc1-e3": [
    { say: [["对，多少钱？", "Yes, how much?", "Đúng, bao nhiêu tiền?", "direct"], ["对，就这一瓶。", "Yes, just this one.", "Đúng, chỉ chai này.", "colloquial"], ["是的，谢谢！", "Yes, thanks!", "Vâng, cảm ơn!", "polite"]] },
    { say: [["对，这个几块钱？", "Yes, how many kuai is it?", "Đúng, cái này mấy tệ?", "colloquial"], ["我买这瓶水。", "I'm buying this water.", "Tôi mua chai nước này.", "direct"], ["请问，多少钱？", "Excuse me, how much?", "Xin hỏi, bao nhiêu tiền?", "polite"]] },
  ],
  "arc2-e1": [
    { say: [["那个是什么？", "What's that?", "Cái kia là gì?", "direct"], ["我看看，谢谢。", "I'll look, thanks.", "Tôi xem chút, cảm ơn.", "polite"], ["这是饼干吗？", "Are these biscuits?", "Đây là bánh quy à?", "colloquial"]] },
    { say: [["这是什么？", "What's this?", "Đây là gì?", "direct"], ["请问，薯片在哪儿？", "Excuse me, where are the chips?", "Xin hỏi, khoai tây chiên ở đâu?", "polite"], ["哪个是薯片？", "Which one is chips?", "Cái nào là khoai tây chiên?", "colloquial"]] },
  ],
  "arc2-e2": [
    { say: [["饼干。", "Biscuits.", "Bánh quy.", "direct"], ["要两包薯片，谢谢。", "Two bags of chips, thanks.", "Hai gói khoai tây chiên, cảm ơn.", "polite"], ["都要！", "Both!", "Lấy cả hai!", "colloquial"]] },
    { say: [["我要这个饼干。", "I'll have these biscuits.", "Tôi lấy bánh quy này.", "direct"], ["薯片，两包。", "Chips, two bags.", "Khoai tây chiên, hai gói.", "colloquial"], ["饼干和薯片，谢谢。", "Biscuits and chips, thanks.", "Bánh quy và khoai tây chiên, cảm ơn.", "polite"]] },
  ],
  "arc2-e3": [
    { say: [["不要，多少钱？", "No, how much?", "Không, bao nhiêu tiền?", "direct"], ["不用了，谢谢。", "No need, thanks.", "Không cần, cảm ơn.", "polite"], ["就这些吧。", "That's all.", "Vậy thôi.", "colloquial"]] },
    { say: [["没有了，一共多少？", "Nothing else. How much altogether?", "Hết rồi, tổng bao nhiêu?", "direct"], ["不要了，谢谢你。", "Nothing else, thank you.", "Không cần nữa, cảm ơn bạn.", "polite"], ["好了，结账吧。", "Done, let's pay.", "Xong rồi, tính tiền đi.", "colloquial"]] },
  ],
};
