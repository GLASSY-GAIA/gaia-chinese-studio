import type { ReplaySrc } from "@/data/story/author";

/** HSK 5 replay paraphrases (广州菜市场). arc1-e3 indexes 0–1 still say "two of us"; arc2-e4 indexes 0–1 still ask for mild. */
export const GZM_R5: ReplaySrc = {
  "arc1-e1": [
    { say: [["一个人做饭，预算不多，什么菜便宜？", "Cooking for one on a small budget; what's cheap?", "Nấu một mình, ngân sách ít, rau gì rẻ?", "direct"], ["一百块以内，够买一顿吗？", "Is a hundred enough for one meal?", "Dưới một trăm, đủ mua một bữa không?", "colloquial"], ["想省点钱，您有什么推荐？", "I'd like to save a bit; what do you recommend?", "Muốn tiết kiệm chút, anh/chị gợi ý gì?", "polite"]] },
    { say: [["那现在哪些菜比较便宜？", "So which veg are cheaper right now?", "Vậy giờ rau nào rẻ hơn?", "direct"], ["我只带了一百块，够不够？", "I only brought a hundred, is that enough?", "Tôi chỉ mang một trăm, đủ không?", "colloquial"], ["有没有实惠一点的当季菜？", "Any good-value seasonal veg?", "Có rau đúng mùa nào hời không?", "polite"]] },
  ],
  "arc1-e2": [
    { say: [["这三种主要差在哪儿？", "What's the main difference between these three?", "Ba loại này khác nhau chủ yếu ở đâu?", "direct"], ["哪种肉最划算？", "Which meat is best value?", "Thịt nào lợi nhất?", "colloquial"], ["牛肉怎么贵这么多？", "Why is beef so much dearer?", "Sao thịt bò đắt hơn nhiều vậy?", "polite"]] },
    { say: [["那差别主要在哪里？", "So where's the main difference?", "Vậy khác nhau chủ yếu ở đâu?", "direct"], ["猪肉鸡肉牛肉，买哪个划得来？", "Pork, chicken or beef, which is worth it?", "Heo, gà hay bò, mua cái nào đáng?", "colloquial"], ["牛肉比猪肉贵，是因为口感吗？", "Is beef dearer than pork because of the texture?", "Bò đắt hơn heo là vì độ ngon à?", "detailed"]] },
  ],
  "arc1-e3": [
    { say: [["就我们两个，不用太多。", "Just the two of us, not too much.", "Chỉ hai chúng tôi, không cần nhiều.", "direct"], ["两个人，{qty}够不够？", "Two people, is {qty} enough?", "Hai người, {qty} đủ không?", "colloquial"], ["来一点点就好，半斤。", "Just a little, half a jin.", "Lấy ít thôi, nửa cân.", "polite"]] },
    { say: [["对，两个人吃，少买点。", "Right, two of us, buy less.", "Đúng, hai người ăn, mua ít thôi.", "colloquial"], ["我们俩吃，{qty}够吗？", "For the two of us, is {qty} enough?", "Hai chúng tôi ăn, {qty} đủ không?", "direct"], ["少来点，半斤就行。", "A bit less, half a jin will do.", "Bớt lại, nửa cân là được.", "polite"]] },
  ],
  "arc1-e4": [
    { say: [["有没有更划算的？", "Anything better value?", "Có gì lợi hơn không?", "direct"], ["有便宜点的能代替吗？", "Anything cheaper to swap in?", "Có gì rẻ hơn thay được không?", "colloquial"], ["春笋太贵了，换哪个好？", "Spring shoots are too dear; what to swap?", "Măng xuân đắt quá, đổi cái gì?", "polite"]] },
    { say: [["性价比高的有哪些？", "What's good value for money?", "Có gì đáng đồng tiền?", "direct"], ["有差不多又便宜的吗？", "Something similar but cheaper?", "Có gì tương tự mà rẻ không?", "colloquial"], ["是有点贵，能换个别的吗？", "It is a bit dear, could I swap?", "Hơi đắt thật, đổi cái khác được không?", "polite"]] },
  ],
  "arc1-e5": [
    { say: [["尽量别超过一百。", "Try not to go over a hundred.", "Cố đừng vượt một trăm.", "direct"], ["现在多少了？超了就少买一样。", "What's it up to? If over, I'll drop one.", "Giờ bao nhiêu rồi? Vượt thì bớt một món.", "colloquial"], ["麻烦帮我算算，别超预算。", "Please add it up so I stay in budget.", "Phiền tính giúp, đừng vượt ngân sách.", "polite"]] },
    { say: [["一百以内就好。", "Under a hundred is fine.", "Dưới một trăm là được.", "direct"], ["加起来多少？超了我就不要水果。", "What's the total? If over, no fruit.", "Cộng lại bao nhiêu? Vượt thì bỏ trái cây.", "colloquial"], ["您帮我算一下总数吧。", "Could you add up the total for me?", "Anh/chị tính tổng giúp tôi nhé.", "polite"]] },
  ],
  "arc1-e6": [
    { say: [["八十六，我扫微信。", "Eighty-six, I'll scan WeChat.", "Tám mươi sáu, tôi quét WeChat.", "direct"], ["支付宝行吗？", "Is Alipay OK?", "Alipay được không?", "colloquial"], ["我有袋子，不用塑料袋。", "I have a bag, no plastic needed.", "Tôi có túi, không cần túi nilon.", "polite"]] },
    { say: [["好，我扫码付八十六。", "OK, I'll scan and pay eighty-six.", "Được, tôi quét mã trả tám mươi sáu.", "direct"], ["能扫支付宝吗？", "Can I scan with Alipay?", "Quét Alipay được không?", "colloquial"], ["不用了，我带了环保袋。", "No thanks, I brought a reusable bag.", "Không cần, tôi mang túi tái sử dụng.", "polite"]] },
  ],
  "arc2-e1": [
    { say: [["是啊，最近好吗？", "Yep, how've you been?", "Đúng vậy, dạo này khoẻ không?", "warm"], ["您还记得我！", "You remember me!", "Anh/chị còn nhớ tôi!", "colloquial"], ["上次的菜好吃，又来了。", "Last time's veg was great, so I'm back.", "Rau lần trước ngon nên lại đến.", "direct"]] },
    { say: [["早！最近生意好吗？", "Morning! Business good lately?", "Chào! Dạo này buôn bán tốt không?", "warm"], ["哈哈，你记性真好！", "Haha, what a memory!", "Haha, trí nhớ tốt thật!", "colloquial"], ["对，你的菜好，所以又来了。", "Yes, your veg is good, so I came back.", "Đúng, rau của bạn ngon nên tôi lại đến.", "direct"]] },
  ],
  "arc2-e2": [
    { say: [["最近什么菜卖得好？", "What's selling well lately?", "Dạo này rau gì bán chạy?", "direct"], ["这个季节吃什么最好？", "What's best to eat this season?", "Mùa này ăn gì ngon nhất?", "colloquial"], ["大家最近都买什么？", "What's everyone buying lately?", "Dạo này mọi người mua gì?", "polite"]] },
    { say: [["有什么新到的好菜？", "Any good new arrivals?", "Có rau ngon nào mới về không?", "direct"], ["现在当季的是什么？", "What's in season now?", "Giờ đang mùa rau gì?", "colloquial"], ["街坊们最近爱买什么？", "What are the neighbours buying lately?", "Hàng xóm dạo này thích mua gì?", "polite"]] },
  ],
  "arc2-e3": [
    { say: [["这个平时怎么做？", "How is this usually cooked?", "Cái này thường nấu thế nào?", "direct"], ["莲藕能炒吗？", "Can lotus root be stir-fried?", "Củ sen xào được không?", "colloquial"], ["没做过，您教我吧。", "Never cooked it, teach me.", "Chưa làm bao giờ, chỉ tôi nhé.", "polite"]] },
    { say: [["那一般怎么做？", "So how is it normally done?", "Vậy thường làm thế nào?", "direct"], ["除了煲汤还能怎么吃？", "Apart from soup, how else to eat it?", "Ngoài nấu canh còn ăn thế nào?", "detailed"], ["想学，你说说看。", "I want to learn, tell me.", "Muốn học, bạn nói thử xem.", "colloquial"]] },
  ],
  "arc2-e4": [
    { say: [["我想吃清淡点的。", "I want something lighter.", "Tôi muốn ăn thanh đạm chút.", "direct"], ["家里人怕辣，有什么清淡的？", "My family can't take chilli; anything light?", "Nhà sợ cay, có gì thanh đạm?", "colloquial"], ["哪种菜适合白灼？", "Which veg suits blanching?", "Rau nào hợp để luộc?", "polite"]] },
    { say: [["对，做个清淡的菜。", "Right, something light.", "Đúng, làm món thanh đạm.", "direct"], ["不吃辣，推荐个清淡的吧。", "No chilli, recommend something light.", "Không ăn cay, gợi ý món thanh đạm nhé.", "colloquial"], ["有适合白灼的吗？", "Anything good for blanching?", "Có gì hợp để luộc không?", "polite"]] },
  ],
  "arc2-e5": [
    { say: [["多买点能便宜吗？", "Cheaper if I buy more?", "Mua nhiều có rẻ hơn không?", "direct"], ["老顾客，便宜点吧？", "Regular customer, a bit cheaper?", "Khách quen, bớt chút nhé?", "colloquial"], ["零头抹了好不好？", "Could you drop the odd change?", "Bỏ số lẻ được không?", "polite"]] },
    { say: [["多买一斤怎么算？", "What if I take another jin?", "Mua thêm một cân thì tính sao?", "direct"], ["我常来的，算便宜点？", "I come often, a better price?", "Tôi hay đến mà, tính rẻ chút?", "colloquial"], ["零头就算了吧？", "Forget the small change?", "Bỏ phần lẻ nhé?", "polite"]] },
  ],
  "arc2-e6": [
    { say: [["下次还来，你最懂菜了。", "I'll be back, you know your veg best.", "Lần sau lại đến, bạn hiểu rau nhất.", "warm"], ["谢谢！下次留点好的给我。", "Thanks! Save me something good next time.", "Cảm ơn! Lần sau để dành đồ ngon cho tôi.", "colloquial"], ["你教的做法我试试，下次跟你说。", "I'll try your recipe and tell you next time.", "Tôi thử cách bạn chỉ, lần sau kể bạn nghe.", "direct"]] },
    { say: [["很开心，下次再来！", "Really happy, I'll come again!", "Rất vui, lần sau lại đến!", "warm"], ["下次给我留最新鲜的哦。", "Keep the freshest for me next time.", "Lần sau để dành đồ tươi nhất cho tôi nhé.", "colloquial"], ["回去试试你说的做法。", "I'll try your method at home.", "Về nhà thử cách bạn nói.", "direct"]] },
  ],
};
