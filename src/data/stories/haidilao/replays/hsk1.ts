import type { ReplaySrc } from "@/data/story/author";

/** HSK 1 replay paraphrases: short everyday wordings of the same replies (see withReplays). */
export const HDL_R1: ReplaySrc = {
  "arc1-e1": [
    { say: [["您好！晚上好！", "Hello! Good evening!", "Chào anh/chị! Chào buổi tối!", "polite"], ["嗨，你好！", "Hi there!", "Chào nhé!", "colloquial"], ["你好，我们来吃火锅。", "Hi, we're here for hotpot.", "Xin chào, chúng tôi đến ăn lẩu.", "detailed"]] },
    {
      npc: ["欢迎光临！外面冷吧？快进来！", "Welcome! Cold outside, isn't it? Come on in!", "Chào mừng! Ngoài trời lạnh nhỉ? Mau vào đi!"],
      ok: ["里面请，前台在这边！", "This way, please. Reception is over here!", "Mời vào, lễ tân ở bên này!"],
      say: [["你好！是啊，很冷！", "Hi! Yes, it's cold!", "Xin chào! Đúng vậy, lạnh lắm!", "warm"], ["晚上好！", "Good evening!", "Chào buổi tối!", "direct"], ["你好，谢谢！", "Hi, thank you!", "Xin chào, cảm ơn!", "polite"]],
    },
  ],
  "arc1-e2": [
    { say: [["我们两个人。", "There are two of us.", "Chúng tôi hai người.", "direct"], ["就我一个人。", "It's just me.", "Chỉ mình tôi thôi.", "colloquial"], ["三位，谢谢。", "Three, please.", "Ba người, cảm ơn.", "polite"]] },
    {
      npc: ["您好！一共几位？", "Hello! How many in total?", "Xin chào! Tổng cộng mấy người ạ?"],
      ok: ["好的，请稍等。", "OK, one moment please.", "Vâng, xin đợi một lát."],
      say: [["两位。", "Two.", "Hai người.", "direct"], ["一位。", "One.", "Một người.", "direct"], ["三个人，谢谢！", "Three people, thanks!", "Ba người, cảm ơn!", "polite"]],
    },
  ],
  "arc1-e3": [
    { say: [["好，谢谢你。", "OK, thank you.", "Được, cảm ơn bạn.", "polite"], ["我们坐哪儿？", "Where do we sit?", "Chúng tôi ngồi đâu?", "colloquial"], ["没问题，我们等一下。", "No problem, we'll wait a bit.", "Không sao, chúng tôi đợi một chút.", "warm"]] },
    {
      npc: ["这是您的号码，前面还有五桌。", "Here's your number. There are five tables ahead of you.", "Đây là số của anh/chị, phía trước còn năm bàn."],
      ok: ["好的，那边可以坐着等。", "OK, you can sit over there while you wait.", "Vâng, có thể ngồi đợi ở bên kia."],
      say: [["好，谢谢！", "OK, thanks!", "Được, cảm ơn!", "polite"], ["要等多久？", "How long is the wait?", "Phải đợi bao lâu?", "direct"], ["五桌？好，我们等。", "Five tables? OK, we'll wait.", "Năm bàn à? Được, chúng tôi đợi.", "colloquial"]],
    },
  ],
  "arc2-e2": [
    { say: [["番茄锅有吗？", "Is there tomato broth?", "Lẩu cà chua có không?", "colloquial"], ["我不吃辣。", "I don't eat spicy food.", "Tôi không ăn cay.", "direct"], ["来一个番茄锅，不辣的。", "One tomato broth, the mild one.", "Cho một nồi cà chua, loại không cay.", "colloquial"]] },
    {
      npc: ["您好，先点锅底吧。辣的还是不辣的？", "Hi, let's order the broth first. Spicy or not?", "Xin chào, gọi nước lẩu trước nhé. Cay hay không cay?"],
      ok: ["好，一个番茄锅，不辣。", "OK, one tomato broth, not spicy.", "Vâng, một nồi cà chua, không cay."],
      say: [["请问，有番茄锅吗？", "Excuse me, is there tomato broth?", "Xin hỏi, có lẩu cà chua không?", "polite"], ["不辣的，谢谢。", "The mild one, thanks.", "Loại không cay, cảm ơn.", "polite"], ["番茄锅，不要辣的。", "Tomato broth, not the spicy one.", "Lẩu cà chua, không lấy loại cay.", "direct"]],
    },
  ],
  "arc2-e1": [
    { say: [["来一份{dish}。", "One {dish}, please.", "Cho một phần {dish}.", "colloquial"], ["我想要{dish}。", "I'd like {dish}.", "Tôi muốn {dish}.", "direct"], ["这个吧，谢谢。", "This one, thanks.", "Món này đi, cảm ơn.", "colloquial"]] },
    {
      npc: ["肉在这一页。您想吃哪个？", "The meat is on this page. Which would you like?", "Thịt ở trang này. Anh/chị muốn ăn món nào?"],
      ok: ["好的，下单了！", "OK, it's ordered!", "Vâng, đặt món rồi!"],
      say: [["要这个：{dish}。", "This one: {dish}.", "Lấy món này: {dish}.", "direct"], ["请给我{dish}。", "{dish}, please.", "Làm ơn cho tôi {dish}.", "polite"], ["就这个，谢谢！", "Just this one, thanks!", "Món này thôi, cảm ơn!", "polite"]],
    },
  ],
  "arc2-e3": [
    { say: [["来一份牛肉。", "One beef, please.", "Cho một phần bò.", "colloquial"], ["我还要青菜。", "I'd also like greens.", "Tôi muốn thêm rau xanh.", "direct"], ["牛肉、青菜，还有面条。", "Beef, greens, and noodles too.", "Bò, rau, và cả mì nữa.", "detailed"]] },
    {
      npc: ["肉和菜都在这里。还要点什么？", "Meat and veg are all here. What else would you like?", "Thịt và rau đều ở đây. Còn gọi gì nữa?"],
      ok: ["好嘞，马上给您上！", "Right, bringing it right away!", "Được rồi, mang lên ngay!"],
      say: [["牛肉，谢谢。", "Beef, thanks.", "Thịt bò, cảm ơn.", "polite"], ["给我一份青菜。", "Give me a plate of greens.", "Cho tôi một đĩa rau.", "direct"], ["牛肉、青菜、面条都要。", "We'll have beef, greens and noodles.", "Lấy cả bò, rau và mì.", "colloquial"]],
    },
  ],
};
