import type { ArcSrc } from "@/data/story/author";
import { MIXUE_NPCS as N, MX } from "../catalog";

/** HSK 1 · 我的第一支蜜雪冰淇淋 Buying your first ice cream. Short lines, pinyin on, slow speech. */
export const MX_HSK1: ArcSrc[] = [
  {
    id: "arc1",
    title: ["发现蜜雪冰城", "Discovering Mixue", "Khám phá Mixue"],
    summary: ["A hot afternoon on the university street: your friend spots the red-and-white Mixue shop and the Snow King outside.", "Một buổi chiều nóng trên phố làng đại học: bạn của bạn thấy cửa hàng Mixue đỏ trắng và chú Vua Tuyết trước cửa."],
    events: [
      {
        id: "e1",
        title: ["看到蜜雪冰城", "Spot Mixue", "Nhìn thấy Mixue"],
        bg: "mx_outside",
        npc: N.friend,
        hot: MX("mx_outside", "sign", "snow_king", "door", "rider"),
        opts: [
          ["好啊，我想吃冰淇淋！", "Sure, I want ice cream!", "Được đó, tôi muốn ăn kem!", true, ["好啊 is the easy, friendly yes between friends.", "好啊 là cách đồng ý thân thiện giữa bạn bè."]],
          ["好，我们去吧。", "OK, let's go.", "Ừ, mình đi thôi."],
          ["我想喝饮料。", "I want a drink.", "Tôi muốn uống gì đó."],
        ],
        wrong: [
          ["我不认识你。", "I don't know you.", "Tôi không quen bạn."],
          ["今天星期一。", "Today is Monday.", "Hôm nay là thứ Hai."],
          ["我是老师。", "I'm a teacher.", "Tôi là giáo viên."],
        ],
        v: [
          { npc: ["你看，那是蜜雪冰城！你想吃冰淇淋吗？", "Look, that's Mixue! Do you want ice cream?", "Nhìn kìa, Mixue đó! Bạn muốn ăn kem không?"], ok: ["太好了！门口还有雪王，走吧！", "Great! There's the Snow King at the door too. Let's go!", "Tuyệt! Trước cửa còn có Vua Tuyết nữa, đi thôi!"] },
          {
            npc: ["好热啊！我们去蜜雪冰城吧？", "It's so hot! Shall we go to Mixue?", "Nóng quá! Mình đi Mixue nhé?"],
            ok: ["走！那个店不贵。", "Let's go! That shop isn't expensive.", "Đi! Tiệm đó không đắt đâu."],
            say: [
              ["好啊，走吧！", "Sure, let's go!", "Được, đi thôi!", "colloquial"],
              ["好的，我也很热。", "OK, I'm hot too.", "Ừ, tôi cũng nóng.", "direct"],
              ["去吧，我要喝水。", "Let's go, I want something to drink.", "Đi đi, tôi muốn uống nước.", "direct"],
            ],
          },
          {
            npc: ["那个红色的店是什么？", "What's that red shop?", "Cái tiệm màu đỏ kia là gì vậy?"],
            ok: ["是蜜雪冰城，卖冰淇淋和饮料。", "It's Mixue. It sells ice cream and drinks.", "Là Mixue, bán kem và đồ uống."],
            say: [
              ["是蜜雪冰城！我们去看看。", "It's Mixue! Let's take a look.", "Là Mixue! Mình vào xem đi.", "warm"],
              ["那是冰淇淋店吗？", "Is that an ice cream shop?", "Đó là tiệm kem à?", "direct"],
              ["我想去那个店。", "I want to go to that shop.", "Tôi muốn đến tiệm đó.", "direct"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["走进店里", "Walk inside", "Bước vào tiệm"],
        bg: "mx_inside",
        npc: N.staff,
        hot: MX("mx_inside", "menu", "softserve", "cups", "lemons"),
        opts: [
          ["你好！", "Hello!", "Xin chào!", true, ["A simple 你好 back is all the greeting needs.", "Chỉ cần đáp 你好 là đủ."]],
          ["你好，这个是什么？", "Hi, what is this?", "Chào bạn, cái này là gì?"],
          ["你好，我看看。", "Hi, I'll have a look.", "Chào bạn, tôi xem một chút."],
        ],
        wrong: [
          ["再见！", "Goodbye!", "Tạm biệt!"],
          ["不客气。", "You're welcome.", "Không có gì."],
          ["我很好，谢谢你的饭。", "I'm fine, thanks for the meal.", "Tôi khỏe, cảm ơn bữa cơm."],
        ],
        v: [
          { npc: ["你好！欢迎光临蜜雪冰城！", "Hi! Welcome to Mixue!", "Xin chào! Chào mừng đến Mixue!"], ok: ["你好！冰淇淋和饮料都在菜单上。", "Hi! The ice cream and drinks are all on the menu.", "Chào bạn! Kem và đồ uống đều có trên thực đơn."] },
          {
            npc: ["欢迎！要吃点什么？", "Welcome! What would you like?", "Chào mừng! Bạn muốn ăn gì?"],
            ok: ["慢慢看，不着急。", "Take your time, no rush.", "Cứ từ từ xem, không vội."],
            say: [
              ["你好，我先看看。", "Hi, let me look first.", "Chào bạn, tôi xem trước đã.", "polite"],
              ["那个是冰淇淋吗？", "Is that ice cream?", "Cái kia là kem à?", "direct"],
              ["有什么好吃的？", "What's good here?", "Có món gì ngon?", "direct"],
            ],
          },
          {
            npc: ["你好，看看菜单吧。", "Hi, have a look at the menu.", "Chào bạn, xem thực đơn đi."],
            ok: ["这个是冰淇淋，那个是柠檬水。", "This is ice cream, that's lemonade.", "Cái này là kem, cái kia là nước chanh."],
            say: [
              ["好的，谢谢！", "OK, thanks!", "Vâng, cảm ơn!", "polite"],
              ["这个是什么？", "What's this one?", "Cái này là gì?", "direct"],
              ["那个是什么？", "What's that one?", "Cái kia là gì?", "direct"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["看看有什么", "See what there is", "Xem có gì"],
        bg: "mx_inside",
        npc: N.friend,
        hot: MX("mx_inside", "menu", "softserve", "lemons", "ice"),
        mem: { 0: { mixue: { favoriteCategory: "icecream" } }, 1: { mixue: { favoriteCategory: "lemonade" } } },
        replies: {
          0: ["我也喜欢冰淇淋！甜筒很好吃。", "I like ice cream too! The cones are tasty.", "Tôi cũng thích kem! Kem ốc quế ngon lắm."],
          1: ["柠檬水很好喝，冰冰的！", "The lemonade is nice, nice and cold!", "Nước chanh ngon lắm, mát lạnh!"],
        },
        opts: [
          ["我喜欢冰淇淋。", "I like ice cream.", "Tôi thích kem.", true, ["喜欢 + noun: the simplest way to say what you like.", "喜欢 + danh từ: cách đơn giản nhất để nói điều mình thích."]],
          ["我想喝柠檬水。", "I want lemonade.", "Tôi muốn uống nước chanh."],
          ["冰淇淋好吃吗？", "Is the ice cream good?", "Kem có ngon không?"],
        ],
        wrong: [
          ["我不喜欢吃饭。", "I don't like eating.", "Tôi không thích ăn cơm."],
          ["我在家。", "I'm at home.", "Tôi đang ở nhà."],
          ["我有一个哥哥。", "I have an older brother.", "Tôi có một anh trai."],
        ],
        v: [
          { npc: ["你喜欢冰淇淋还是饮料？", "Do you like ice cream or drinks?", "Bạn thích kem hay đồ uống?"], ok: ["好，那我们点吧！", "OK, let's order then!", "Được, vậy mình gọi thôi!"] },
          {
            npc: ["菜单上有很多！你想吃什么？", "There's lots on the menu! What do you want?", "Thực đơn nhiều món lắm! Bạn muốn ăn gì?"],
            ok: ["好，我们去点单。", "OK, let's go and order.", "Ừ, mình đi gọi món."],
            say: [
              ["冰淇淋！我喜欢甜的。", "Ice cream! I like sweet things.", "Kem! Tôi thích đồ ngọt.", "warm"],
              ["柠檬水，我很渴。", "Lemonade, I'm thirsty.", "Nước chanh, tôi khát quá.", "direct"],
              ["哪个好吃？", "Which one is good?", "Cái nào ngon?", "direct"],
            ],
          },
          {
            npc: ["这个好吃，那个好喝。你要哪个？", "This one's tasty, that one's refreshing. Which do you want?", "Cái này ngon, cái kia uống ngon. Bạn muốn cái nào?"],
            ok: ["我们一起点吧。", "Let's order together.", "Mình cùng gọi nhé."],
            say: [
              ["我要这个冰淇淋。", "I want this ice cream.", "Tôi muốn cây kem này.", "direct"],
              ["我要那个柠檬水。", "I want that lemonade.", "Tôi muốn ly nước chanh kia.", "direct"],
              ["你喜欢哪个？", "Which one do you like?", "Bạn thích cái nào?", "warm"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["买一支冰淇淋", "Buying an Ice Cream", "Mua một cây kem"],
    summary: ["Order one cone at the counter, ask how much it is, and collect it at the pickup counter.", "Gọi một cây kem ở quầy, hỏi giá rồi nhận kem ở quầy lấy đồ."],
    events: [
      {
        id: "e1",
        title: ["我要冰淇淋", "I want an ice cream", "Tôi muốn kem"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "menu", "cone", "register"),
        prop: { type: "mixue_order", prompt: ["Tap 甜筒 (cone) on the menu and add it to the order.", "Chạm vào 甜筒 (kem ốc quế) trên thực đơn và thêm vào đơn."], mixue: { step: "product", product: "cone" } },
        opts: [
          ["我要一个甜筒。", "I'd like a cone.", "Cho tôi một cây kem ốc quế.", true, ["我要 + number + measure word + thing: the core ordering pattern.", "我要 + số + lượng từ + món: mẫu câu gọi món cơ bản."]],
          ["我要一支冰淇淋。", "One ice cream, please.", "Cho tôi một cây kem."],
          ["你好，我要这个。", "Hi, I'll have this.", "Chào bạn, tôi lấy cái này."],
        ],
        wrong: [
          ["我要一本书。", "I'd like a book.", "Cho tôi một quyển sách."],
          ["我要回家。", "I want to go home.", "Tôi muốn về nhà."],
          ["我要一张票。", "I'd like a ticket.", "Cho tôi một vé."],
        ],
        v: [
          { npc: ["你好，要点什么？", "Hi, what would you like?", "Chào bạn, bạn gọi gì?"], ok: ["好的，一个甜筒。", "OK, one cone.", "Được, một cây kem ốc quế."] },
          {
            npc: ["你好！吃什么？", "Hi! What'll it be?", "Chào bạn! Ăn gì nào?"],
            ok: ["没问题，马上好。", "No problem, coming right up.", "Không vấn đề, có ngay."],
            say: [
              ["一个甜筒，谢谢。", "One cone, thanks.", "Một cây kem ốc quế, cảm ơn.", "polite"],
              ["我要冰淇淋。", "I want ice cream.", "Tôi muốn kem.", "direct"],
              ["给我一个这个。", "One of these, please.", "Cho tôi một cái này.", "direct"],
            ],
          },
          {
            npc: ["欢迎光临，要冰淇淋吗？", "Welcome, ice cream?", "Chào mừng, ăn kem không?"],
            ok: ["好，一支冰淇淋。", "OK, one ice cream.", "Được, một cây kem."],
            say: [
              ["对，要一个甜筒。", "Yes, one cone.", "Đúng, một cây kem ốc quế.", "direct"],
              ["要，一支就好。", "Yes, just one.", "Có, một cây thôi.", "direct"],
              ["是的，请给我一个。", "Yes, one please.", "Vâng, cho tôi một cây.", "polite"],
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["多少钱", "How much?", "Bao nhiêu tiền?"],
        bg: "mx_counter",
        npc: N.staff,
        hot: MX("mx_counter", "price", "cone", "qr"),
        opts: [
          ["多少钱？", "How much is it?", "Bao nhiêu tiền?", true, ["多少钱 works for any price question.", "多少钱 dùng được cho mọi câu hỏi giá."]],
          ["这个几块钱？", "How many kuai is this?", "Cái này mấy tệ?"],
          ["请问，甜筒多少钱？", "Excuse me, how much is the cone?", "Xin hỏi, kem ốc quế bao nhiêu tiền?"],
        ],
        wrong: [
          ["现在几点？", "What time is it?", "Bây giờ mấy giờ?"],
          ["你几岁？", "How old are you?", "Bạn mấy tuổi?"],
          ["我叫小明。", "My name is Xiaoming.", "Tôi tên là Tiểu Minh."],
        ],
        v: [
          { npc: ["好的，一个甜筒。", "OK, one cone.", "Được, một cây kem ốc quế."], ok: ["两块钱。", "Two kuai.", "Hai tệ."] },
          {
            npc: ["甜筒，对吗？", "A cone, right?", "Kem ốc quế, đúng không?"],
            ok: ["对，两块钱，很便宜。", "Right, two kuai, very cheap.", "Đúng, hai tệ, rẻ lắm."],
            say: [
              ["对。几块钱？", "Yes. How many kuai?", "Đúng. Mấy tệ?", "direct"],
              ["对，多少钱一个？", "Yes, how much each?", "Đúng, bao nhiêu một cái?", "direct"],
              ["是的，请问多少钱？", "Yes, how much, please?", "Vâng, xin hỏi bao nhiêu tiền?", "polite"],
            ],
          },
          {
            npc: ["还要别的吗？", "Anything else?", "Còn gì nữa không?"],
            ok: ["一共两块。", "Two kuai in total.", "Tổng cộng hai tệ."],
            say: [
              ["不要了，多少钱？", "No, how much?", "Không cần nữa, bao nhiêu tiền?", "direct"],
              ["就这个。几块？", "Just this. How many kuai?", "Chỉ cái này. Mấy tệ?", "colloquial"],
              ["不用了，谢谢。多少钱？", "No thanks. How much?", "Không cần, cảm ơn. Bao nhiêu?", "polite"],
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["拿到冰淇淋", "Get your ice cream", "Nhận kem"],
        bg: "mx_pickup",
        npc: N.staff,
        hot: MX("mx_pickup", "cone", "screen", "label"),
        remember: { mixue: { ordered: ["cone"], favoriteIceCreamFlavor: "原味甜筒" } },
        opts: [
          ["谢谢！再见！", "Thanks! Bye!", "Cảm ơn! Tạm biệt!", true, ["谢谢 + 再见 closes any shop visit politely.", "谢谢 + 再见 kết thúc lần mua hàng một cách lịch sự."]],
          ["谢谢你！", "Thank you!", "Cảm ơn bạn!"],
          ["好的，谢谢。", "OK, thanks.", "Vâng, cảm ơn."],
        ],
        wrong: [
          ["对不起，我不要。", "Sorry, I don't want it.", "Xin lỗi, tôi không lấy."],
          ["你好，我是学生。", "Hi, I'm a student.", "Chào, tôi là sinh viên."],
          ["我不喜欢你。", "I don't like you.", "Tôi không thích bạn."],
        ],
        v: [
          { npc: ["你的甜筒好了，拿好！", "Your cone's ready, here you go!", "Kem của bạn xong rồi, cầm nhé!"], ok: ["不客气，再见！", "You're welcome, bye!", "Không có gì, tạm biệt!"] },
          {
            npc: ["甜筒好了！", "Cone's ready!", "Kem xong rồi!"],
            ok: ["慢走！", "Take care!", "Đi cẩn thận nhé!"],
            say: [
              ["谢谢，好好吃！", "Thanks, looks yummy!", "Cảm ơn, trông ngon quá!", "warm"],
              ["谢谢，拜拜！", "Thanks, bye-bye!", "Cảm ơn, bai bai!", "colloquial"],
              ["好，谢谢您。", "OK, thank you.", "Vâng, cảm ơn anh/chị.", "polite"],
            ],
          },
          {
            npc: ["给你，小心别化了。", "Here you go, don't let it melt.", "Của bạn đây, cẩn thận kẻo chảy."],
            ok: ["哈哈，再见！", "Haha, bye!", "Haha, tạm biệt!"],
            say: [
              ["我会小心的，谢谢！", "I'll be careful, thanks!", "Tôi sẽ cẩn thận, cảm ơn!", "polite"],
              ["我马上吃！谢谢。", "I'll eat it right away! Thanks.", "Tôi ăn ngay đây! Cảm ơn.", "warm"],
              ["知道了，再见。", "Got it, bye.", "Biết rồi, tạm biệt.", "direct"],
            ],
          },
        ],
      },
    ],
  },
];
