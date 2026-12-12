import type { ReplaySrc } from "@/data/story/author";

/** HSK 2 replay paraphrases. */
export const HDL_R2: ReplaySrc = {
  "arc1-e1": [
    {
      npc: ["锅底想要什么？可以点一个鸳鸯锅，两种汤。", "Which broth would you like? You can get a twin pot with two broths.", "Muốn nước lẩu gì ạ? Có thể gọi nồi uyên ương, hai loại nước."],
      ok: ["好，鸳鸯锅马上给您上。", "OK, your twin pot is coming right up.", "Vâng, nồi uyên ương lên ngay."],
      say: [["来一个鸳鸯锅吧。", "Let's have a twin pot.", "Cho một nồi uyên ương đi.", "colloquial"], ["一半番茄，一半麻辣。", "Half tomato, half mala.", "Nửa cà chua, nửa cay tê.", "direct"], ["能要两种锅底吗？", "Can we get two broths?", "Lấy hai loại nước lẩu được không?", "polite"]],
    },
    {
      npc: ["您好，先选锅底。辣的、不辣的都有。", "Hi, choose a broth first. We have spicy and mild ones.", "Xin chào, chọn nước lẩu trước nhé. Có cả cay và không cay."],
      ok: ["没问题，一个鸳鸯锅。", "No problem, one twin pot.", "Không vấn đề, một nồi uyên ương."],
      say: [["请给我们一个鸳鸯锅。", "A twin pot for us, please.", "Làm ơn cho chúng tôi một nồi uyên ương.", "polite"], ["鸳鸯锅：番茄和麻辣。", "Twin pot: tomato and mala.", "Nồi uyên ương: cà chua và cay tê.", "direct"], ["有没有辣的和不辣的一起？", "Is there one with both spicy and mild?", "Có loại vừa cay vừa không cay không?", "colloquial"]],
    },
  ],
  "arc1-e2": [
    {
      npc: ["您看看平板，肉和菜都在这里。", "Have a look at the tablet. The meat and veg are all here.", "Anh/chị xem máy tính bảng, thịt và rau đều ở đây."],
      ok: ["好的，我帮您下单。", "OK, I'll put the order in for you.", "Vâng, tôi đặt món cho anh/chị."],
      say: [["给我们来{dish}。", "Get us {dish}.", "Cho chúng tôi {dish}.", "colloquial"], ["牛肉要两份，青菜要一份。", "Two portions of beef, one of greens.", "Bò hai phần, rau một phần.", "direct"], ["我们点这些：{dish}。", "We'll order these: {dish}.", "Chúng tôi gọi mấy món này: {dish}.", "detailed"]],
    },
    {
      npc: ["想吃什么肉？要不要青菜？", "What meat would you like? Any greens?", "Muốn ăn thịt gì? Có lấy rau không?"],
      ok: ["好嘞，菜马上来。", "Right, the food is on its way.", "Được rồi, món sắp lên."],
      say: [["我们要这些：{dish}。", "We'd like these: {dish}.", "Chúng tôi lấy mấy món này: {dish}.", "direct"], ["来两份牛肉，一份青菜，谢谢。", "Two beef and one greens, thanks.", "Cho hai phần bò, một phần rau, cảm ơn.", "polite"], ["就点{dish}吧。", "Let's just get {dish}.", "Gọi {dish} thôi.", "colloquial"]],
    },
  ],
  "arc1-e3": [
    {
      npc: ["这个菜可以点一份，也可以点半份。", "You can order this dish as a full or a half portion.", "Món này có thể gọi một phần, cũng có thể gọi nửa phần."],
      ok: ["半份是一份的一半，两个人点半份多试几样。", "A half portion is half of a full one. With two people, get halves and try more dishes.", "Nửa phần là một nửa của một phần, hai người gọi nửa phần để thử được nhiều món."],
      say: [["一份是多少？", "How much is a portion?", "Một phần là bao nhiêu?", "direct"], ["半份大吗？", "Is a half portion big?", "Nửa phần có nhiều không?", "colloquial"], ["我们两个人，够吃吗？", "There are two of us. Is it enough?", "Chúng tôi hai người, ăn có đủ không?", "detailed"]],
    },
    {
      npc: ["这里写着：一份，半份。", "It says here: full portion, half portion.", "Ở đây ghi: một phần, nửa phần."],
      ok: ["一份大概八片，不多不少。", "A portion is about eight slices, not too much, not too little.", "Một phần khoảng tám lát, không nhiều không ít."],
      say: [["请问，一份有几片？", "Excuse me, how many slices in a portion?", "Xin hỏi, một phần có mấy lát?", "polite"], ["一份大不大？", "Is a portion big?", "Một phần có lớn không?", "colloquial"], ["点两份够不够？", "Are two portions enough?", "Gọi hai phần có đủ không?", "direct"]],
    },
  ],
  "arc1-e4": [
    {
      npc: ["好了，您的菜都在这里，还要别的吗？", "OK, your dishes are all here. Anything else?", "Xong rồi, món của anh/chị đều ở đây, còn muốn gì khác không?"],
      ok: ["好的，下单了，请稍等！", "OK, it's ordered. Please wait a moment!", "Vâng, đặt món rồi, xin đợi một chút!"],
      say: [["不要了，就这些。", "Nothing else, that's all.", "Không cần nữa, vậy thôi.", "direct"], ["没有了，谢谢！", "That's all, thanks!", "Hết rồi, cảm ơn!", "polite"], ["加一杯酸梅汤吧。", "Add a sour plum drink.", "Thêm một ly nước ô mai đi.", "colloquial"]],
    },
    {
      npc: ["您点的都对吗？我现在下单了。", "Is everything you ordered right? I'll send the order now.", "Món anh/chị gọi đúng hết chưa? Tôi gửi đơn bây giờ nhé."],
      ok: ["好嘞，马上就来！", "Right, coming right up!", "Được rồi, có ngay!"],
      say: [["都对，就这些。", "All correct, that's everything.", "Đúng hết, vậy thôi.", "direct"], ["对的，谢谢你。", "Yes, thank you.", "Đúng rồi, cảm ơn bạn.", "polite"], ["对，再要一杯酸梅汤。", "Yes, and one sour plum drink.", "Đúng, thêm một ly nước ô mai.", "detailed"]],
    },
  ],
  "arc2-e1": [
    {
      npc: ["蘸料要自己调，您知道在哪儿吗？", "You mix the sauce yourself. Do you know where it is?", "Nước chấm phải tự pha, anh/chị biết ở đâu không?"],
      ok: ["就在那边，红色的牌子那里。", "Right over there, by the red sign.", "Ở ngay bên kia, chỗ tấm biển đỏ."],
      say: [["不知道，在哪里？", "No, where is it?", "Không biết, ở đâu vậy?", "direct"], ["请问蘸料台怎么走？", "Excuse me, how do I get to the sauce station?", "Xin hỏi đến quầy nước chấm đi thế nào?", "polite"], ["调料在哪边？", "Which way are the condiments?", "Gia vị ở phía nào?", "colloquial"]],
    },
    {
      npc: ["要调蘸料吗？碗在蘸料台上。", "Want to mix some sauce? The bowls are at the sauce station.", "Muốn pha nước chấm không? Chén ở trên quầy nước chấm."],
      ok: ["往左走，看到很多小碗就是。", "Go left. Where you see lots of little bowls, that's it.", "Đi sang trái, thấy nhiều chén nhỏ là đúng chỗ."],
      say: [["要！蘸料台在哪儿？", "Yes! Where's the sauce station?", "Có! Quầy nước chấm ở đâu?", "colloquial"], ["好的，请问在哪边？", "OK, excuse me, which way is it?", "Vâng, xin hỏi ở phía nào?", "polite"], ["我去拿蘸料，在哪里？", "I'll go get sauce. Where is it?", "Tôi đi lấy nước chấm, ở đâu?", "detailed"]],
    },
  ],
  "arc2-e2": [
    {
      npc: ["上次没调蘸料吧？这些调料我给您介绍一下。", "You didn't mix a sauce last time, did you? Let me tell you about these condiments.", "Lần trước chưa pha nước chấm nhỉ? Để tôi giới thiệu các gia vị này."],
      ok: ["这个是芝麻酱，很多人都喜欢。", "This is sesame paste. Lots of people love it.", "Đây là sốt mè, nhiều người thích lắm."],
      say: [["这叫什么？", "What's this called?", "Cái này gọi là gì?", "direct"], ["这个辣吗？", "Is this one spicy?", "Cái này cay không?", "direct"], ["香菜我不要。", "No coriander for me.", "Tôi không lấy ngò.", "colloquial"]],
    },
    {
      npc: ["想吃辣的还是不辣的？我帮您看看。", "Spicy or not spicy? I'll help you pick.", "Muốn ăn cay hay không cay? Để tôi xem giúp."],
      ok: ["不辣的话，芝麻酱加蒜泥就很好。", "If you want it mild, sesame paste with garlic is great.", "Nếu không cay thì sốt mè với tỏi là ngon."],
      say: [["请问，这是什么？", "Excuse me, what's this?", "Xin hỏi, đây là gì?", "polite"], ["哪个不辣？", "Which ones aren't spicy?", "Cái nào không cay?", "direct"], ["我不吃香菜，谢谢。", "I don't eat coriander, thanks.", "Tôi không ăn ngò, cảm ơn.", "polite"]],
    },
  ],
  "arc2-e3": [
    {
      npc: ["碗在这里，您慢慢调。", "Here's a bowl. Take your time mixing.", "Chén ở đây, anh/chị cứ từ từ pha."],
      ok: ["这碗不错，蘸肉很好吃。", "That's a good bowl. Great with the meat.", "Chén này ngon đấy, chấm thịt rất hợp."],
      say: [["多放点蒜，香菜不要。", "Plenty of garlic, no coriander.", "Nhiều tỏi, không lấy ngò.", "colloquial"], ["我加了{sauce}。", "I added {sauce}.", "Tôi đã thêm {sauce}.", "direct"], ["{sauce}，这样可以吗？", "{sauce}. Is this OK?", "{sauce}, như vậy được không?", "polite"]],
    },
    {
      npc: ["调好了吗？放了什么？", "All mixed? What did you put in?", "Pha xong chưa? Đã cho gì vào?"],
      ok: ["很好！这样蘸肉最香。", "Great! That's the tastiest way to dip meat.", "Tốt lắm! Chấm thịt như vậy thơm nhất."],
      say: [["蒜要一点，香菜不要。", "A bit of garlic, no coriander.", "Tỏi một chút, ngò thì không.", "direct"], ["放了{sauce}。", "I put in {sauce}.", "Đã cho {sauce}.", "direct"], ["我调的是{sauce}，好吃吗？", "Mine is {sauce}. Does it taste good?", "Tôi pha {sauce}, có ngon không?", "detailed"]],
    },
  ],
  "arc2-e4": [
    {
      npc: ["您好，有什么需要吗？", "Hi, is there anything you need?", "Xin chào, anh/chị cần gì không?"],
      ok: ["好的，请稍等！", "Sure, one moment!", "Vâng, xin đợi một chút!"],
      say: [["请给我一杯水。", "A glass of water, please.", "Làm ơn cho tôi một ly nước.", "polite"], ["能换个干净的碗吗？", "Could I get a clean bowl?", "Đổi cho tôi cái chén sạch được không?", "polite"], ["服务员，来杯水！", "Waiter, a glass of water!", "Anh ơi, cho ly nước!", "colloquial"]],
    },
    {
      npc: ["要加点什么吗？水还是饮料？", "Need anything? Water or a drink?", "Cần thêm gì không? Nước hay đồ uống?"],
      ok: ["马上来！", "Coming right up!", "Có ngay!"],
      say: [["水就好，谢谢。", "Water is fine, thanks.", "Nước là được, cảm ơn.", "polite"], ["麻烦再拿一个碗。", "One more bowl, please.", "Phiền lấy thêm một cái chén.", "polite"], ["要一杯水。", "A glass of water.", "Một ly nước.", "direct"]],
    },
  ],
};
