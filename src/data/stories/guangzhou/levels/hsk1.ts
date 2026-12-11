import type { ArcSrc } from "@/data/story/author";
import { FRUIT, G, VEG } from "../zones";

/** HSK 1 · 买水果和蔬菜 Buying fruit and vegetables. Picture-supported, pinyin on, slow vendors. */
export const GZM_HSK1: ArcSrc[] = [
  {
    id: "arc1",
    title: ["买水果", "Buying Fruit", "Mua trái cây"],
    summary: ["A sunny morning at the neighbourhood market: say hello to the fruit seller, learn the names and buy some bananas.", "Một buổi sáng nắng ở chợ gần nhà: chào cô bán trái cây, học tên các loại quả và mua chuối."],
    events: [
      {
        id: "e1",
        title: ["走进菜市场", "Walk into the market", "Bước vào chợ"],
        bg: "gzm_fruit",
        npc: FRUIT,
        hot: G("banana", "apple", "orange"),
        opts: [
          ["你好！", "Hello!", "Xin chào!", true, ["你好 is all you need. Stallholders greet you first and expect a short, friendly reply.", "Chỉ cần 你好. Người bán chào trước và chờ bạn đáp ngắn gọn, vui vẻ."]],
          ["您好！", "Hello! (polite)", "Chào cô! (lịch sự)"],
          ["你好，我买水果。", "Hi, I'm buying fruit.", "Chào cô, tôi mua trái cây."],
        ],
        wrong: [
          ["再见！", "Goodbye!", "Tạm biệt!"],
          ["不客气。", "You're welcome.", "Không có gì."],
          ["我是学生。", "I'm a student.", "Tôi là học sinh."],
        ],
        v: [
          { npc: ["早上好！来看看水果吧！", "Morning! Come and have a look at the fruit!", "Chào buổi sáng! Lại xem trái cây đi!"], ok: ["你好你好！今天的水果很好。", "Hello, hello! The fruit is good today.", "Chào bạn! Trái cây hôm nay ngon lắm."] },
          { npc: ["你好！要买水果吗？", "Hi! Buying fruit?", "Chào bạn! Mua trái cây không?"], ok: ["来，慢慢看。", "Come, take your time.", "Nào, cứ từ từ xem."] },
          { npc: ["靓女靓仔，早上好！", "Morning, love!", "Chào buổi sáng nhé!"], ok: ["好，好！这边都很新鲜。", "Good, good! Everything here is fresh.", "Được! Bên này đều tươi cả."] },
        ],
      },
      {
        id: "e2",
        title: ["认识水果", "Know your fruit", "Nhận biết trái cây"],
        bg: "gzm_fruit",
        npc: FRUIT,
        hot: G("banana", "apple", "orange"),
        prop: { type: "store_explore", prompt: ["Walk to the fruit stalls and tap 香蕉, 苹果 and 橙子 to hear their names.", "Đi đến khu trái cây và chạm vào 香蕉, 苹果, 橙子 để nghe tên."], zone: "gzm_entrance", targets: ["banana", "apple", "orange"] },
        opts: [
          ["这个是什么？", "What's this?", "Cái này là gì?", true, ["Point and ask 这个是什么: the most useful question at a market.", "Chỉ tay và hỏi 这个是什么: câu hỏi hữu ích nhất ở chợ."]],
          ["这是苹果吗？", "Is this an apple?", "Đây là táo à?"],
          ["那个是橙子吗？", "Is that an orange?", "Cái kia là cam à?"],
        ],
        wrong: [
          ["我不认识你。", "I don't know you.", "Tôi không quen bạn."],
          ["今天星期三。", "Today is Wednesday.", "Hôm nay thứ Tư."],
          ["我要去学校。", "I'm going to school.", "Tôi phải đi học."],
        ],
        v: [
          { npc: ["这些都是今天的水果。", "This is all today's fruit.", "Đây đều là trái cây hôm nay."], ok: ["这是香蕉，那是苹果。", "This is a banana, that's an apple.", "Đây là chuối, kia là táo."] },
          { npc: ["你看，有很多水果。", "Look, lots of fruit.", "Nhìn xem, nhiều trái cây lắm."], ok: ["这个是橙子，很甜。", "This is an orange. Very sweet.", "Đây là cam, ngọt lắm."] },
          { npc: ["想认识一下吗？", "Want to know what they are?", "Muốn biết đây là gì không?"], ok: ["这个是苹果，那个是香蕉。", "This one's an apple, that one's a banana.", "Cái này là táo, cái kia là chuối."] },
        ],
      },
      {
        id: "e3",
        title: ["买香蕉", "Buy bananas", "Mua chuối"],
        bg: "gzm_fruit",
        npc: FRUIT,
        hot: G("banana", "sample", "grape"),
        remember: { buy: ["banana"] },
        opts: [
          ["我要香蕉。", "I'd like bananas.", "Tôi muốn mua chuối.", true, ["我要 + thing: simple and perfectly polite at a stall.", "我要 + món: đơn giản và hoàn toàn lịch sự ở sạp."]],
          ["我要两个香蕉，多少钱？", "Two bananas, please. How much?", "Tôi lấy hai quả chuối, bao nhiêu tiền?", false, ["个 is the everyday measure word: 两个 = two (not 二个).", "个 là lượng từ thông dụng: 两个 = hai (không nói 二个)."]],
          ["香蕉多少钱？谢谢！", "How much are the bananas? Thanks!", "Chuối bao nhiêu tiền? Cảm ơn!"],
        ],
        wrong: [
          ["我不喜欢水果。", "I don't like fruit.", "Tôi không thích trái cây."],
          ["香蕉是红色的。", "Bananas are red.", "Chuối màu đỏ."],
          ["我叫大卫。", "My name is David.", "Tôi tên là David."],
        ],
        v: [
          { npc: ["你要什么？", "What would you like?", "Bạn muốn gì?"], ok: ["好，四块一斤，给你挑好的。", "OK, four kuai a jin. I'll pick good ones for you.", "Được, bốn tệ một cân, chọn quả ngon cho bạn."] },
          { npc: ["香蕉很好吃，要吗？", "The bananas are tasty. Want some?", "Chuối ngon lắm, lấy không?"], ok: ["好的，一共四块，谢谢！", "Sure, four kuai in total. Thanks!", "Được, tổng cộng bốn tệ, cảm ơn!"] },
          { npc: ["要买点什么？", "What will you have?", "Mua gì nào?"], ok: ["没问题，扫这里就行。", "No problem. Just scan here.", "Không vấn đề, quét ở đây là được."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["买青菜", "Buying Greens", "Mua rau xanh"],
    summary: ["Find the vegetable stalls, name the greens, then buy one jin (500 g) of cabbage and pay.", "Tìm khu rau, gọi tên các loại rau, rồi mua một cân (500 g) cải thảo và trả tiền."],
    events: [
      {
        id: "e1",
        title: ["找到蔬菜摊", "Find the vegetable stall", "Tìm sạp rau"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("choy_sum", "napa", "lettuce"),
        prop: { type: "store_explore", prompt: ["Find the vegetable stalls (蔬菜区). Tap 白菜 or 菜心.", "Tìm khu rau (蔬菜区). Chạm vào 白菜 hoặc 菜心."], zone: "gzm_entrance", targets: ["napa", "choy_sum"] },
        opts: [
          ["青菜在哪里？", "Where are the greens?", "Rau xanh ở đâu?", true, ["在哪里 = where is. Put the thing first: 青菜在哪里？", "在哪里 = ở đâu. Đặt đồ vật lên trước: 青菜在哪里？"]],
          ["请问，这里有青菜吗？", "Excuse me, are there greens here?", "Xin hỏi, ở đây có rau xanh không?"],
          ["我要买青菜。", "I want to buy greens.", "Tôi muốn mua rau xanh."],
        ],
        wrong: [
          ["我不吃饭。", "I'm not eating.", "Tôi không ăn cơm."],
          ["他是我哥哥。", "He's my older brother.", "Anh ấy là anh trai tôi."],
          ["现在几点？", "What time is it?", "Bây giờ mấy giờ?"],
        ],
        v: [
          { npc: ["你好，要买菜吗？", "Hi, buying vegetables?", "Chào bạn, mua rau à?"], ok: ["在这儿！这些都是青菜。", "Right here! These are all greens.", "Ở đây! Đây đều là rau xanh."] },
          { npc: ["找什么？", "Looking for something?", "Tìm gì thế?"], ok: ["青菜在我这儿，来看看。", "The greens are with me. Come and look.", "Rau xanh ở sạp tôi, lại xem đi."] },
          { npc: ["早上好！买菜啊？", "Morning! Buying vegetables?", "Chào buổi sáng! Đi chợ à?"], ok: ["这边，这边。", "This way, this way.", "Bên này, bên này."] },
        ],
      },
      {
        id: "e2",
        title: ["选择青菜", "Choose your greens", "Chọn rau"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("napa", "choy_sum", "lettuce"),
        opts: [
          ["我要白菜。", "I'd like Chinese cabbage.", "Tôi muốn cải thảo.", true],
          ["这个是菜心吗？", "Is this choy sum?", "Đây là cải ngồng à?"],
          ["我要这个。", "I'll have this one.", "Tôi lấy cái này.", false, ["Can't remember the name? Point and say 这个.", "Quên tên? Chỉ tay và nói 这个."]],
        ],
        wrong: [
          ["我不要钱。", "I don't want money.", "Tôi không cần tiền."],
          ["明天见！", "See you tomorrow!", "Mai gặp!"],
          ["我喜欢看书。", "I like reading.", "Tôi thích đọc sách."],
        ],
        v: [
          { npc: ["你要哪个？", "Which one do you want?", "Bạn muốn loại nào?"], ok: ["好，白菜很新鲜。", "Good, the cabbage is very fresh.", "Được, cải thảo tươi lắm."] },
          { npc: ["白菜、菜心、生菜都有。", "We've got cabbage, choy sum and lettuce.", "Có cải thảo, cải ngồng, xà lách."], ok: ["好的，我帮你拿。", "OK, I'll get it for you.", "Được, để tôi lấy cho."] },
          { npc: ["今天想吃什么菜？", "What greens do you fancy today?", "Hôm nay muốn ăn rau gì?"], ok: ["没问题。", "No problem.", "Không vấn đề."] },
        ],
      },
      {
        id: "e3",
        title: ["买一斤青菜", "Buy one jin of greens", "Mua một cân rau"],
        bg: "gzm_scale",
        npc: VEG,
        hot: G("pan@napa", "scale", "weight"),
        prop: { type: "jin_scale", prompt: ["Put the cabbage on the scale and pick 一斤 (1 jin = 500 g, not 1 kg!).", "Đặt cải lên cân và chọn 一斤 (1 cân = 500 g, không phải 1 kg!)."], item: "napa", target: 10 },
        remember: { buy: ["napa"] },
        opts: [
          ["我要一斤。", "One jin, please.", "Cho tôi một cân.", true, ["一斤 = 500 g. Market prices are per 斤, not per kilo.", "一斤 = 500 g. Giá ở chợ tính theo 斤, không theo kg."]],
          ["这个多少钱？", "How much is this?", "Cái này bao nhiêu tiền?"],
          ["好，谢谢！", "OK, thanks!", "Được, cảm ơn!"],
        ],
        wrong: [
          ["我要一公里。", "I want one kilometre.", "Tôi muốn một cây số."],
          ["太好看了。", "So pretty.", "Đẹp quá."],
          ["我没有手。", "I have no hands.", "Tôi không có tay."],
        ],
        v: [
          { npc: ["要多少？", "How much do you want?", "Lấy bao nhiêu?"], ok: ["一斤，三块钱。", "One jin, three kuai.", "Một cân, ba tệ."] },
          { npc: ["白菜三块一斤，要几斤？", "Cabbage is three a jin. How many jin?", "Cải thảo ba tệ một cân, lấy mấy cân?"], ok: ["好，一斤，三块。", "Right, one jin, three kuai.", "Được, một cân, ba tệ."] },
          { npc: ["我帮你称一下。", "Let me weigh it for you.", "Để tôi cân cho."], ok: ["刚好一斤，三块钱，谢谢！", "Exactly one jin, three kuai, thanks!", "Vừa đúng một cân, ba tệ, cảm ơn!"] },
        ],
      },
    ],
  },
];
