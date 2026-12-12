import type { ArcSrc } from "@/data/story/author";
import { CHEN, H, STAFF, WANG, XIAOLI, ZHANG } from "../world";

/** HSK 3 · 基础城市交通: first metro ride in Shanghai, the Shenzhen commute, a first DiDi in Chengdu. */
export const MD_HSK3: ArcSrc[] = [
  {
    id: "arc1",
    title: ["第一次坐上海地铁", "My First Metro Journey in Shanghai", "Lần đầu đi tàu điện ngầm ở Thượng Hải"],
    summary: ["Weekday morning near People's Square: find the entrance, buy a ticket, pick the right platform, and ride back when you miss your stop.", "Sáng ngày thường gần Quảng trường Nhân Dân: tìm lối vào, mua vé, chọn đúng sân ga, và quay lại khi lỡ trạm."],
    events: [
      {
        id: "e1",
        title: ["找地铁站", "Finding the metro station", "Tìm ga tàu điện"],
        bg: "shanghai_metro_entrance",
        npc: STAFF,
        hot: H("shanghai_metro_entrance", "sign", "entrance", "arrow", "crossing"),
        keys: ["地铁站", "附近", "往前走", "左边", "右边", "路口", "入口"],
        opts: [
          ["您好，请问附近有地铁站吗？", "Hello, is there a metro station nearby?", "Chào anh, xin hỏi gần đây có ga tàu điện không ạ?", true, ["请问 + 附近有…吗 is the standard way to ask for something nearby.", "请问 + 附近有…吗 là cách hỏi chuẩn khi tìm thứ gì gần đây."]],
          ["不好意思，地铁站入口在哪儿？", "Excuse me, where's the metro entrance?", "Xin lỗi, lối vào ga tàu ở đâu ạ?"],
          ["请问去人民广场站怎么走？", "How do I get to People's Square station?", "Xin hỏi đến ga Quảng trường Nhân Dân đi thế nào ạ?"],
        ],
        wrong: [
          ["我想买一杯咖啡。", "I'd like to buy a coffee.", "Tôi muốn mua một ly cà phê."],
          ["今天天气很热，我想去游泳。", "It's hot today; I want to go swimming.", "Hôm nay nóng quá, tôi muốn đi bơi."],
        ],
        v: [
          {
            npc: ["你好！你是不是在找地铁站？", "Hi! Are you looking for the metro station?", "Chào bạn! Bạn đang tìm ga tàu điện phải không?"],
            ok: ["有，往前走一百米，到路口往左边看，入口就在那儿。", "Yes: walk straight on 100 metres, look left at the intersection, and the entrance is right there.", "Có, đi thẳng một trăm mét, đến ngã tư nhìn sang trái, lối vào ở ngay đó."],
            more: [
              {
                npc: ["地铁站有好几个入口，你要坐几号线？", "The station has several entrances. Which line are you taking?", "Ga có mấy lối vào, bạn đi tuyến số mấy?"],
                ok: ["一号线就从这个入口下去，右边就是售票机。", "For Line 1 go down this entrance; the ticket machines are on the right.", "Tuyến 1 thì xuống lối này, máy bán vé ở bên phải."],
                say: [["我坐一号线，去人民广场。", "Line 1, to People's Square.", "Tôi đi tuyến 1, đến Quảng trường Nhân Dân.", "direct"], ["一号线。谢谢您！", "Line 1. Thank you!", "Tuyến 1. Cảm ơn anh!", "polite"], ["我也不太清楚，好像是一号线。", "I'm not quite sure, Line 1 I think.", "Tôi cũng không rõ lắm, hình như là tuyến 1.", "detailed"]],
                wrong: ["我坐飞机。", "I'm taking a plane.", "Tôi đi máy bay."],
              },
            ],
          },
          {
            npc: ["需要帮忙吗？你看起来在找路。", "Need a hand? You look like you're finding your way.", "Cần giúp không? Trông bạn như đang tìm đường."],
            ok: ["很近！过了这个路口，右边就是地铁站入口。", "Very close! Cross this intersection and the entrance is on the right.", "Gần lắm! Qua ngã tư này, lối vào ga ở bên phải."],
            say: [["对，请问最近的地铁站在哪儿？", "Yes, where's the nearest metro station?", "Vâng, ga tàu gần nhất ở đâu ạ?", "polite"], ["我找地铁站入口，在附近吗？", "I'm looking for the metro entrance. Is it nearby?", "Tôi tìm lối vào ga tàu, có gần đây không?", "direct"], ["我要去人民广场站，往哪边走？", "I'm going to People's Square station. Which way?", "Tôi muốn đến ga Quảng trường Nhân Dân, đi hướng nào ạ?", "detailed"]],
            more: [
              {
                npc: ["往前走就行。你第一次来上海吗？", "Just walk straight on. First time in Shanghai?", "Cứ đi thẳng là được. Bạn lần đầu đến Thượng Hải à?"],
                ok: ["欢迎欢迎！坐地铁很方便，有问题就问工作人员。", "Welcome! The metro's easy; ask the staff if you need anything.", "Chào mừng! Đi tàu điện tiện lắm, có gì cứ hỏi nhân viên."],
                say: [["对，我是外国人，刚来上海工作。", "Yes, I'm from abroad; I've just come to Shanghai for work.", "Vâng, tôi là người nước ngoài, mới đến Thượng Hải làm việc.", "detailed"], ["是的，第一次。", "Yes, first time.", "Vâng, lần đầu.", "direct"], ["对啊，第一次坐上海地铁。", "Yeah, my first ride on the Shanghai metro.", "Đúng vậy, lần đầu đi tàu điện Thượng Hải.", "colloquial"]],
                wrong: ["我不喜欢吃米饭。", "I don't like rice.", "Tôi không thích ăn cơm."],
              },
            ],
          },
          {
            npc: ["你好，你要去哪儿？", "Hello, where are you headed?", "Chào bạn, bạn muốn đi đâu?"],
            ok: ["人民广场站？往前走，第二个路口左边就是入口。", "People's Square station? Straight on; the entrance is on the left at the second intersection.", "Ga Quảng trường Nhân Dân à? Đi thẳng, ngã tư thứ hai bên trái là lối vào."],
            say: [["我去地铁站，请问往哪儿走？", "To the metro station. Which way, please?", "Tôi đến ga tàu điện, xin hỏi đi lối nào ạ?", "polite"], ["附近的地铁站，远吗？", "The nearby metro station. Is it far?", "Ga tàu gần đây, có xa không?", "direct"], ["我想坐地铁去人民广场，入口在哪儿呀？", "I want to take the metro to People's Square. Where's the entrance?", "Tôi muốn đi tàu đến Quảng trường Nhân Dân, lối vào ở đâu vậy?", "colloquial"]],
            more: [
              {
                npc: ["走路五分钟就到。你看到那个红色的指示牌了吗？", "It's a five-minute walk. Do you see that red sign?", "Đi bộ năm phút là tới. Bạn thấy cái biển chỉ dẫn màu đỏ kia không?"],
                ok: ["对，跟着指示牌走，不会错的。", "Right, follow the signs and you can't go wrong.", "Đúng rồi, cứ đi theo biển chỉ dẫn là không sai đâu."],
                say: [["看到了，在路口右边。谢谢！", "I see it, on the right at the intersection. Thanks!", "Thấy rồi, ở bên phải ngã tư. Cảm ơn!", "polite"], ["看到了，我往那边走。", "Got it, I'll head that way.", "Thấy rồi, tôi đi hướng đó.", "direct"], ["哦，那个啊，看到了看到了。", "Oh, that one, yes, I see it.", "À, cái đó à, thấy rồi thấy rồi.", "colloquial"]],
                wrong: ["我看到了一只猫。", "I saw a cat.", "Tôi thấy một con mèo."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["买地铁票", "Buying a metro ticket", "Mua vé tàu điện"],
        bg: "metro_ticket_hall",
        npc: STAFF,
        hot: H("metro_ticket_hall", "machine", "qr", "fares", "gate"),
        keys: ["票", "票价", "单程票", "机器", "现金", "扫码", "支付"],
        prop: { type: "metro_ticket_machine", prompt: ["Pick your destination on the ticket machine, then choose a single ticket or the ride QR code.", "Chọn ga đến trên máy bán vé, rồi chọn vé một lượt hoặc mã QR đi tàu."], ctx: { city: "Shanghai" } },
        opts: [
          ["我要买一张去{items}的单程票，票价多少？", "I'd like a single ticket to {items}. How much is it?", "Tôi muốn mua một vé một lượt đến {items}, giá vé bao nhiêu ạ?", true, ["一张…的单程票 names the ticket; 票价多少 asks the fare.", "一张…的单程票 gọi tên loại vé; 票价多少 hỏi giá vé."]],
          ["这个机器可以用现金吗？", "Does this machine take cash?", "Máy này trả tiền mặt được không ạ?"],
          ["我能扫码支付吗？", "Can I pay by scanning a code?", "Tôi quét mã thanh toán được không?"],
        ],
        wrong: [
          ["我要一碗牛肉面。", "One bowl of beef noodles, please.", "Cho tôi một bát mì bò."],
          ["这件衣服多少钱？", "How much is this piece of clothing?", "Cái áo này bao nhiêu tiền?"],
        ],
        v: [
          {
            npc: ["你好，买票吗？先在屏幕上选目的地。", "Hi, buying a ticket? Choose your destination on the screen first.", "Chào bạn, mua vé à? Chọn ga đến trên màn hình trước nhé."],
            ok: ["三块。可以付现金，也可以用支付宝或者微信的乘车码，扫码就能进站。", "Three yuan. You can pay cash, or use the Alipay or WeChat ride QR code and just scan in.", "Ba tệ. Trả tiền mặt cũng được, hoặc dùng mã đi tàu của Alipay hay WeChat, quét là vào ga."],
            more: [
              {
                npc: ["下次你可以直接用乘车码，不用排队买票。你会用吗？", "Next time just use the ride QR code, no queuing for tickets. Do you know how?", "Lần sau bạn dùng thẳng mã QR đi tàu, khỏi xếp hàng mua vé. Bạn biết dùng không?"],
                ok: ["很简单：打开支付宝，搜“乘车码”，在闸机上扫一下就行。", "Easy: open Alipay, search 乘车码, and scan it at the gate.", "Đơn giản lắm: mở Alipay, tìm “乘车码”, quét ở cửa soát vé là xong."],
                say: [["不太会，您能教我一下吗？", "Not really. Could you show me?", "Không rành lắm, anh chỉ tôi một chút được không?", "polite"], ["不会，怎么用？", "No, how does it work?", "Không biết, dùng thế nào?", "direct"], ["我有微信，在哪儿找乘车码啊？", "I have WeChat. Where do I find the ride code?", "Tôi có WeChat, tìm mã đi tàu ở đâu vậy?", "colloquial"]],
                wrong: ["我会用筷子。", "I can use chopsticks.", "Tôi biết dùng đũa."],
              },
            ],
          },
          {
            npc: ["这台机器有点难用，我帮你看看。你去哪一站？", "This machine is a bit tricky. Let me help. Which stop?", "Máy này hơi khó dùng, để tôi xem giúp. Bạn đi ga nào?"],
            ok: ["好，选好了，可以付现金，也可以扫码支付。", "OK, selected. You can pay cash or scan to pay.", "Được, chọn xong rồi, trả tiền mặt hoặc quét mã đều được."],
            say: [["我去{items}，买一张单程票。", "I'm going to {items}; one single ticket.", "Tôi đến {items}, mua một vé một lượt.", "direct"], ["我想用现金买票，可以吗？", "I'd like to pay cash for the ticket. Is that OK?", "Tôi muốn trả tiền mặt mua vé, được không ạ?", "polite"], ["能扫码吗？我没带现金。", "Can I scan? I didn't bring cash.", "Quét mã được không? Tôi không mang tiền mặt.", "colloquial"]],
            more: [
              {
                npc: ["票拿好，进站的时候在闸机上刷一下。", "Keep the ticket; tap it on the gate going in.", "Cầm vé nhé, lúc vào ga quẹt ở cửa soát vé."],
                ok: ["不客气！出站的时候单程票要放进闸机里。", "You're welcome! When you exit, put the single ticket into the gate.", "Không có gì! Lúc ra ga phải bỏ vé một lượt vào cửa soát vé."],
                say: [["好的，谢谢您的帮助！", "OK, thank you for your help!", "Vâng, cảm ơn anh đã giúp!", "polite"], ["明白了，刷一下就进去。", "Got it: tap and go in.", "Hiểu rồi, quẹt một cái là vào.", "direct"], ["出站的时候也要刷票吗？", "Do I use the ticket to exit too?", "Lúc ra ga cũng phải quẹt vé à?", "detailed"]],
                wrong: ["我把票吃了。", "I ate the ticket.", "Tôi ăn mất vé rồi."],
              },
            ],
          },
          {
            npc: ["第一次买票吗？屏幕上点你要去的站就行。", "First time buying a ticket? Just tap your stop on the screen.", "Lần đầu mua vé à? Bấm vào ga bạn muốn đến trên màn hình là được."],
            ok: ["对，就这样。三块钱，用现金或者手机支付都可以。", "That's it. Three yuan, cash or phone payment.", "Đúng rồi. Ba tệ, tiền mặt hay thanh toán điện thoại đều được."],
            say: [["我点了{items}，这样对吗？", "I tapped {items}. Is that right?", "Tôi bấm {items} rồi, đúng không ạ?", "polite"], ["机器收不收现金？", "Does the machine take cash?", "Máy có nhận tiền mặt không?", "direct"], ["用手机扫码支付就行吧？", "I can just scan with my phone, right?", "Quét mã bằng điện thoại là được nhỉ?", "colloquial"]],
            more: [
              {
                npc: ["好了，票出来了。你知道往哪边走吗？", "Done, here's your ticket. Do you know which way to go?", "Xong rồi, vé ra rồi. Bạn biết đi hướng nào không?"],
                ok: ["过了闸机往右走，看站台上的方向牌。", "Go through the gate, turn right, and check the direction signs on the platform.", "Qua cửa soát vé rẽ phải, xem biển chỉ hướng trên sân ga."],
                say: [["不知道，请问一号线在哪边？", "No. Which way is Line 1?", "Không biết, xin hỏi tuyến 1 ở phía nào ạ?", "polite"], ["往哪边？", "Which way?", "Đi hướng nào?", "direct"], ["我先过闸机，再看指示牌，对吧？", "I go through the gate first, then follow the signs, right?", "Tôi qua cửa soát vé trước, rồi xem biển chỉ dẫn, đúng không?", "detailed"]],
                wrong: ["我知道怎么做饭。", "I know how to cook.", "Tôi biết nấu ăn."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["找对站台", "Finding the right platform", "Tìm đúng sân ga"],
        bg: "metro_platform_train",
        npc: CHEN,
        hot: H("metro_platform_train", "screen", "map", "doors", "line"),
        keys: ["站台", "方向", "下一站", "终点站", "换乘", "上车", "下车"],
        opts: [
          ["阿姨，请问去人民广场是这个方向吗？", "Excuse me, auntie, is this the direction for People's Square?", "Cô ơi, cho cháu hỏi đi Quảng trường Nhân Dân là hướng này phải không ạ?", true, ["阿姨 is the friendly way to address an older woman.", "阿姨 là cách gọi thân thiện với phụ nữ lớn tuổi."]],
          ["阿姨，下一站是人民广场吗？", "Auntie, is the next stop People's Square?", "Cô ơi, trạm tới có phải Quảng trường Nhân Dân không ạ?"],
          ["这趟车的终点站是哪儿？", "Where does this train terminate?", "Ga cuối của chuyến này là ở đâu ạ?"],
        ],
        wrong: [
          ["阿姨，您吃饭了吗？我饿了。", "Auntie, have you eaten? I'm hungry.", "Cô ơi, cô ăn cơm chưa? Cháu đói rồi."],
          ["这个站台可以买衣服吗？", "Can I buy clothes on this platform?", "Ở sân ga này mua quần áo được không?"],
        ],
        v: [
          {
            npc: ["小伙子，你看着有点着急，要去哪儿呀？", "Young one, you look a bit worried. Where are you off to?", "Cháu ơi, trông cháu hơi vội, cháu đi đâu đấy?"],
            ok: ["对的对的，就是这个方向，下一站就到，不用换乘。", "Yes, yes, this direction. It's the next stop, no transfer.", "Đúng rồi đúng rồi, đúng hướng này, trạm tới là đến, không cần đổi tuyến."],
            more: [
              {
                npc: ["车来了！上车的时候小心，先下后上哦。", "Here comes the train! Careful getting on: let people off first.", "Tàu đến rồi! Lên tàu cẩn thận, để người xuống trước rồi mới lên nhé."],
                ok: ["不客气！到了人民广场记得下车哦。", "You're welcome! Remember to get off at People's Square.", "Không có gì! Đến Quảng trường Nhân Dân nhớ xuống nhé."],
                say: [["好的，谢谢阿姨！", "OK, thank you, auntie!", "Vâng, cảm ơn cô!", "polite"], ["知道了，先下后上。", "Got it: off first, then on.", "Biết rồi, xuống trước lên sau.", "direct"], ["谢谢您，阿姨，您人真好！", "Thank you, auntie, you're so kind!", "Cảm ơn cô, cô tốt bụng quá!", "warm"]],
                wrong: ["我要下车买水果。", "I'm getting off to buy fruit.", "Tôi muốn xuống mua trái cây."],
              },
            ],
          },
          {
            npc: ["你在看线路图啊？上海地铁线路多，容易看花眼。", "Looking at the route map? Shanghai has so many lines, it makes your head spin.", "Cháu xem bản đồ tuyến à? Tàu điện Thượng Hải nhiều tuyến, dễ hoa mắt lắm."],
            ok: ["你要坐反方向，去对面站台上车。", "You need the opposite direction; board on the other platform.", "Cháu phải đi ngược hướng, sang sân ga đối diện lên tàu."],
            say: [["是啊，阿姨，人民广场是哪个方向？", "It does! Auntie, which direction is People's Square?", "Đúng vậy cô ạ, Quảng trường Nhân Dân là hướng nào?", "polite"], ["我要去人民广场，在这儿上车对吗？", "I'm going to People's Square. Do I get on here?", "Cháu đi Quảng trường Nhân Dân, lên tàu ở đây đúng không ạ?", "detailed"], ["阿姨，这边的终点站是哪儿啊？", "Auntie, where's the last stop this way?", "Cô ơi, ga cuối phía này là ở đâu ạ?", "colloquial"]],
            more: [
              {
                npc: ["从那边的楼梯过去，不用出站。", "Cross over by those stairs; you don't need to exit.", "Đi qua cầu thang bên kia, không cần ra ga."],
                ok: ["对，跟着“往人民广场方向”的牌子走就行。", "Right, follow the 'towards People's Square' signs.", "Đúng, cứ đi theo biển “hướng Quảng trường Nhân Dân” là được."],
                say: [["明白了，从楼梯走到对面。谢谢您！", "Got it, take the stairs to the other side. Thank you!", "Hiểu rồi, đi cầu thang sang bên kia. Cảm ơn cô!", "polite"], ["不用出站，对吧？", "No need to exit, right?", "Không cần ra ga, đúng không ạ?", "direct"], ["好嘞，我马上过去！", "Righto, heading over now!", "Dạ được, cháu qua ngay!", "colloquial"]],
                wrong: ["我坐出租车去对面。", "I'll take a taxi to the other side.", "Tôi đi taxi sang bên kia."],
              },
            ],
          },
          {
            npc: ["你也坐一号线吗？我去徐家汇。", "Are you on Line 1 too? I'm going to Xujiahui.", "Cháu cũng đi tuyến 1 à? Cô đi Từ Gia Hối."],
            ok: ["人民广场跟我同一个方向，你跟我一起上车吧。", "People's Square is the same direction as me. Get on with me.", "Quảng trường Nhân Dân cùng hướng với cô, cháu lên tàu cùng cô nhé."],
            say: [["对，我去人民广场，是这个方向吗？", "Yes, I'm going to People's Square. Is it this direction?", "Vâng, cháu đi Quảng trường Nhân Dân, hướng này phải không ạ?", "polite"], ["人民广场是下一站吗？", "Is People's Square the next stop?", "Quảng trường Nhân Dân là trạm tới à?", "direct"], ["阿姨，我要不要换乘啊？", "Auntie, do I need to change lines?", "Cô ơi, cháu có cần đổi tuyến không ạ?", "colloquial"]],
            more: [
              {
                npc: ["你是哪里人呀？中文说得不错嘛。", "Where are you from? Your Chinese is pretty good.", "Cháu người ở đâu? Tiếng Trung nói khá đấy."],
                ok: ["原来是外国朋友呀！欢迎来上海，有空去外滩走走。", "A friend from abroad! Welcome to Shanghai. Go for a walk on the Bund sometime.", "Bạn nước ngoài à! Chào mừng đến Thượng Hải, rảnh thì ra Bến Thượng Hải dạo nhé."],
                say: [["我是外国人，在这儿工作。谢谢阿姨！", "I'm from abroad and I work here. Thank you, auntie!", "Cháu là người nước ngoài, làm việc ở đây. Cảm ơn cô!", "polite"], ["我从国外来。", "I'm from abroad.", "Cháu đến từ nước ngoài.", "direct"], ["哪里哪里，我还在学呢！我是外国人。", "Oh, not at all, I'm still learning! I'm from abroad.", "Đâu có ạ, cháu vẫn đang học! Cháu là người nước ngoài.", "warm"]],
                wrong: ["我是地铁站。", "I am a metro station.", "Tôi là ga tàu điện."],
              },
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["坐过站了", "Missing my stop", "Đi quá trạm"],
        bg: "metro_platform_train",
        npc: STAFF,
        mood: "surprised",
        hot: H("metro_platform_train", "screen", "map", "seat", "clock"),
        keys: ["坐过站", "回来", "重新", "下一站", "路线", "时间"],
        opts: [
          ["不好意思，我坐过站了，怎么回人民广场？", "Sorry, I missed my stop. How do I get back to People's Square?", "Xin lỗi, tôi đi quá trạm rồi, quay lại Quảng trường Nhân Dân thế nào ạ?", true, ["坐过站 = to ride past your stop; very common in daily speech.", "坐过站 = đi quá trạm; rất hay dùng hằng ngày."]],
          ["请问我要重新买票吗？", "Do I need to buy a new ticket?", "Xin hỏi tôi có phải mua vé lại không?"],
          ["回去要多长时间？", "How long does it take to go back?", "Quay lại mất bao lâu ạ?"],
        ],
        wrong: [
          ["我想在这儿睡一觉。", "I'd like to take a nap here.", "Tôi muốn ngủ một giấc ở đây."],
          ["请问这里有游泳池吗？", "Is there a swimming pool here?", "Ở đây có hồ bơi không?"],
        ],
        v: [
          {
            npc: ["你好，看你在找什么，需要帮忙吗？", "Hi, you seem to be looking for something. Need help?", "Chào bạn, thấy bạn đang tìm gì đó, cần giúp không?"],
            ok: ["没关系，不用出站，到对面坐反方向，一站就回去了。", "No problem. Don't exit; take the opposite direction from the other side, it's one stop back.", "Không sao, không cần ra ga, sang đối diện đi ngược chiều, một trạm là về."],
            more: [
              {
                npc: ["不用重新买票，在站里换方向就行。下次别光看手机啦！", "No new ticket; just switch direction inside. And don't just stare at your phone next time!", "Không cần mua lại vé, đổi hướng trong ga là được. Lần sau đừng mải nhìn điện thoại nữa nhé!"],
                ok: ["哈哈，很多人都这样，听到广播就准备下车。", "Ha, lots of people do that. Get ready when you hear the announcement.", "Haha, nhiều người cũng vậy, nghe loa thông báo thì chuẩn bị xuống."],
                say: [["哈哈，好的，下次我会注意的。", "Ha, OK, I'll pay attention next time.", "Haha, vâng, lần sau tôi sẽ chú ý.", "polite"], ["知道了，谢谢！", "Got it, thanks!", "Biết rồi, cảm ơn!", "direct"], ["是啊，我刚才在回微信，没听到广播。", "Yeah, I was replying on WeChat and missed the announcement.", "Đúng vậy, lúc nãy tôi đang trả lời WeChat, không nghe loa.", "detailed"]],
                wrong: ["下次我坐船。", "Next time I'll take a boat.", "Lần sau tôi đi thuyền."],
              },
            ],
          },
          {
            npc: ["怎么了？你好像下错站了。", "What's up? Looks like you got off at the wrong stop.", "Sao vậy? Hình như bạn xuống nhầm trạm rồi."],
            ok: ["没事，下一班车三分钟后到，坐一站就回去了。", "No worries, the next train's in three minutes; one stop back.", "Không sao, chuyến sau ba phút nữa đến, đi một trạm là về."],
            say: [["对，我坐过站了，人民广场怎么回去？", "Yes, I missed my stop. How do I get back to People's Square?", "Vâng, tôi đi quá trạm, về Quảng trường Nhân Dân thế nào?", "direct"], ["不好意思，回去要不要重新买票？", "Sorry, do I need a new ticket to go back?", "Xin lỗi, quay lại có phải mua vé mới không ạ?", "polite"], ["我刚才看手机，忘了下车，回去要多久？", "I was on my phone and forgot to get off. How long to go back?", "Tôi mải xem điện thoại quên xuống, quay lại mất bao lâu?", "detailed"]],
            more: [
              {
                npc: ["对面站台，看屏幕上写着“往莘庄方向”的那边。", "The opposite platform: the side whose screen says 'towards Xinzhuang'.", "Sân ga đối diện, phía có màn hình ghi “hướng Tân Trang”."],
                ok: ["对，就是那边。祝你一路顺利！", "Yes, that side. Have a good trip!", "Đúng, phía đó. Chúc bạn đi suôn sẻ!"],
                say: [["是对面那个站台吗？谢谢！", "That platform opposite? Thanks!", "Là sân ga đối diện kia à? Cảm ơn!", "polite"], ["往莘庄方向，好的。", "Towards Xinzhuang, OK.", "Hướng Tân Trang, được.", "direct"], ["明白，我过去等下一班。", "Got it, I'll go over and wait for the next one.", "Hiểu rồi, tôi qua đó đợi chuyến sau.", "detailed"]],
                wrong: ["我要去机场坐飞机。", "I'm going to the airport to fly.", "Tôi ra sân bay đi máy bay."],
              },
            ],
          },
          {
            npc: ["你好，这里是新闸路站。你要去哪儿？", "Hello, this is Xinzha Road station. Where do you need to go?", "Chào bạn, đây là ga Tân Áp Lộ. Bạn cần đi đâu?"],
            ok: ["人民广场就是上一站。在这个站台对面坐车回去，两分钟。", "People's Square is the previous stop. Ride back from the opposite platform, two minutes.", "Quảng trường Nhân Dân là trạm trước. Sang đối diện đi ngược lại, hai phút."],
            say: [["我要去人民广场，坐过了一站。", "I need People's Square; I went one stop too far.", "Tôi cần đến Quảng trường Nhân Dân, đi quá một trạm.", "detailed"], ["请问人民广场怎么回去？", "How do I get back to People's Square, please?", "Xin hỏi về Quảng trường Nhân Dân thế nào ạ?", "polite"], ["哎呀，我坐过站了！要再买票吗？", "Oops, I missed my stop! Do I buy another ticket?", "Ôi, tôi đi quá trạm rồi! Có phải mua vé nữa không?", "colloquial"]],
            more: [
              {
                npc: ["不用出站，也不用多付钱。你还有别的问题吗？", "No need to exit or pay extra. Anything else?", "Không cần ra ga, cũng không trả thêm tiền. Bạn còn hỏi gì nữa không?"],
                ok: ["不客气，路上注意安全。", "You're welcome. Have a safe trip.", "Không có gì, đi đường cẩn thận."],
                say: [["没有了，太谢谢您了！", "No, thank you so much!", "Không ạ, cảm ơn anh nhiều lắm!", "polite"], ["没了，谢谢。", "That's all, thanks.", "Hết rồi, cảm ơn.", "direct"], ["那我就不用重新刷卡了，对吧？", "So I don't need to tap in again, right?", "Vậy tôi không cần quẹt thẻ lại, đúng không?", "detailed"]],
                wrong: ["我还想买一张电影票。", "I'd also like a cinema ticket.", "Tôi còn muốn mua một vé xem phim."],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["上班路上", "Morning Commute", "Trên đường đi làm"],
    summary: ["Monday morning in Shenzhen: you woke up late, the station is packed, and 小李 is on the same train.", "Sáng thứ Hai ở Thâm Quyến: bạn dậy muộn, ga chật kín người, và 小李 đi cùng chuyến tàu."],
    events: [
      {
        id: "e1",
        title: ["早高峰", "The morning rush", "Giờ cao điểm buổi sáng"],
        bg: "metro_platform_train",
        npc: STAFF,
        rush: true,
        hot: H("metro_platform_train", "screen", "doors", "line", "clock"),
        keys: ["早高峰", "拥挤", "迟到", "赶时间", "排队", "上班"],
        opts: [
          ["不好意思，我赶时间，下一班车什么时候到？", "Sorry, I'm in a hurry. When's the next train?", "Xin lỗi, tôi đang vội, chuyến sau khi nào đến?", true, ["赶时间 = in a hurry; a polite way to explain why you ask.", "赶时间 = đang vội; cách lịch sự để giải thích vì sao bạn hỏi."]],
          ["请问在哪儿排队上车？", "Where do I queue to board?", "Xin hỏi xếp hàng lên tàu ở đâu ạ?"],
          ["人太多了，我上班要迟到了。", "There are so many people; I'll be late for work.", "Đông người quá, tôi sắp muộn làm rồi."],
        ],
        wrong: [
          ["我想在站台上跑步。", "I want to go jogging on the platform.", "Tôi muốn chạy bộ trên sân ga."],
          ["请问这里卖早饭吗？我要两个包子。", "Do you sell breakfast? Two buns, please.", "Ở đây có bán đồ ăn sáng không? Cho tôi hai cái bánh bao."],
        ],
        v: [
          {
            npc: ["早高峰人多，请大家排好队，往里走！", "Rush hour, lots of people: queue up and move inside, please!", "Giờ cao điểm đông người, mọi người xếp hàng, đi vào trong nhé!"],
            ok: ["两分钟一班，别着急。在黄线后面排队，先下后上。", "One every two minutes, don't worry. Queue behind the yellow line, off first then on.", "Hai phút một chuyến, đừng vội. Xếp hàng sau vạch vàng, xuống trước lên sau."],
            more: [
              {
                npc: ["这班太挤了，要不要等下一班？", "This one's packed. Want to wait for the next?", "Chuyến này chật quá, bạn có muốn đợi chuyến sau không?"],
                ok: ["好，下一班人会少一点，站在这儿就行。", "Good, the next one will be a bit emptier. Stand right here.", "Được, chuyến sau sẽ vắng hơn chút, đứng đây là được."],
                say: [["好吧，我等下一班。", "OK, I'll wait for the next one.", "Thôi được, tôi đợi chuyến sau.", "colloquial"], ["等下一班吧，谢谢您。", "I'll wait for the next one, thank you.", "Đợi chuyến sau vậy, cảm ơn anh.", "polite"], ["我九点上班，等一班来得及吗？", "I start at nine. Do I have time to wait one?", "Chín giờ tôi vào làm, đợi một chuyến có kịp không?", "detailed"]],
                wrong: ["我要坐在地上休息。", "I'll sit on the floor and rest.", "Tôi muốn ngồi xuống đất nghỉ."],
              },
            ],
          },
          {
            npc: ["请不要挤，车门快关了！", "Please don't push, the doors are closing!", "Xin đừng chen, cửa sắp đóng rồi!"],
            ok: ["下一班马上就到，排在这里，下一班一定能上。", "The next one's coming right away. Queue here and you'll get on.", "Chuyến sau đến ngay, xếp ở đây, chuyến sau chắc chắn lên được."],
            say: [["我赶时间，下一班车几分钟到？", "I'm in a hurry. How many minutes till the next train?", "Tôi đang vội, mấy phút nữa có chuyến sau?", "direct"], ["不好意思，我应该在哪儿排队？", "Sorry, where should I queue?", "Xin lỗi, tôi nên xếp hàng ở đâu ạ?", "polite"], ["哎，这么挤，我要迟到了！", "Ugh, so crowded, I'm going to be late!", "Ôi, chật thế này, tôi sắp muộn rồi!", "colloquial"]],
            more: [
              {
                npc: ["你在哪一站下？下车的时候提前往门口走。", "Where do you get off? Move to the door before your stop.", "Bạn xuống trạm nào? Gần đến thì đi ra cửa trước nhé."],
                ok: ["车公庙站人多，提前一站往门口走。", "Lots get off at Chegongmiao; move to the door a stop early.", "Ga Xa Công Miếu đông, đi ra cửa trước một trạm."],
                say: [["我在车公庙下，谢谢提醒！", "I get off at Chegongmiao. Thanks for the tip!", "Tôi xuống ở Xa Công Miếu, cảm ơn đã nhắc!", "polite"], ["车公庙。", "Chegongmiao.", "Xa Công Miếu.", "direct"], ["车公庙站，我上班的公司就在那儿。", "Chegongmiao; my office is right there.", "Ga Xa Công Miếu, công ty tôi ở ngay đó.", "detailed"]],
                wrong: ["我在月亮上下车。", "I get off on the moon.", "Tôi xuống trên mặt trăng."],
              },
            ],
          },
          {
            npc: ["这位乘客，请在黄线后面排队。", "Passenger, please queue behind the yellow line.", "Hành khách vui lòng xếp hàng sau vạch vàng."],
            ok: ["没关系，早高峰车很多，两三分钟就有一班。", "That's OK, there are plenty of trains at rush hour, one every two or three minutes.", "Không sao, giờ cao điểm nhiều tàu, hai ba phút có một chuyến."],
            say: [["好的，对不起！下一班车快到了吗？", "OK, sorry! Is the next train coming soon?", "Vâng, xin lỗi! Chuyến sau sắp đến chưa ạ?", "polite"], ["我在这儿排队，对吗？", "I queue here, right?", "Tôi xếp hàng ở đây, đúng không?", "direct"], ["我起晚了，上班快迟到了。", "I overslept and I'm about to be late for work.", "Tôi dậy muộn, sắp muộn làm rồi.", "detailed"]],
            more: [
              {
                npc: ["车来了，请先下后上，往车厢里面走。", "Train's here: let people off, then move inside the carriage.", "Tàu đến rồi, xuống trước lên sau, đi vào trong toa nhé."],
                ok: ["谢谢配合！注意脚下安全。", "Thanks for your cooperation! Mind your step.", "Cảm ơn đã hợp tác! Chú ý bước chân."],
                say: [["好的，我往里面走。", "OK, I'll move in.", "Vâng, tôi đi vào trong.", "polite"], ["知道，先下后上。", "Sure, off first.", "Biết rồi, xuống trước lên sau.", "direct"], ["里面还有位子吗？我往里挤挤。", "Is there room inside? I'll squeeze in.", "Bên trong còn chỗ không? Tôi chen vào chút.", "colloquial"]],
                wrong: ["我要在门口拍照。", "I want to take photos at the door.", "Tôi muốn chụp ảnh ở cửa."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["地铁上遇见同事", "Meeting a colleague on the metro", "Gặp đồng nghiệp trên tàu"],
        bg: "metro_platform_train",
        npc: XIAOLI,
        hot: H("metro_platform_train", "doors", "seat", "map", "screen"),
        keys: ["同事", "每天", "方便", "堵车", "开车", "习惯"],
        opts: [
          ["小李！这么巧，你每天都坐地铁吗？", "Xiao Li! What a coincidence. Do you take the metro every day?", "Tiểu Lý! Trùng hợp thế, ngày nào cậu cũng đi tàu à?", true, ["这么巧 = what a coincidence; a natural way to greet someone you bump into.", "这么巧 = trùng hợp thế; cách chào tự nhiên khi tình cờ gặp ai đó."]],
          ["早！你也坐这趟车啊？", "Morning! You're on this train too?", "Chào buổi sáng! Cậu cũng đi chuyến này à?"],
          ["小李，你平时不开车吗？", "Xiao Li, don't you usually drive?", "Tiểu Lý, bình thường cậu không lái xe à?"],
        ],
        wrong: [
          ["你好，请问你叫什么名字？我们认识吗？", "Hello, what's your name? Do we know each other?", "Chào bạn, bạn tên gì? Chúng ta quen nhau à?"],
          ["小李，你的猫会开车吗？", "Xiao Li, can your cat drive?", "Tiểu Lý, con mèo của cậu biết lái xe không?"],
        ],
        v: [
          {
            npc: ["咦？你也在这趟车上！早上好！", "Huh? You're on this train too! Good morning!", "Ơ? Cậu cũng ở chuyến này! Chào buổi sáng!"],
            ok: ["对啊，我每天坐地铁，比开车方便多了，早上堵车太厉害。", "Yep, metro every day. Much easier than driving; the morning traffic is terrible.", "Ừ, ngày nào tớ cũng đi tàu, tiện hơn lái xe nhiều, sáng kẹt xe kinh lắm."],
            more: [
              {
                npc: ["你呢？刚来深圳，习惯坐地铁了吗？", "And you? New to Shenzhen. Used to the metro yet?", "Còn cậu? Mới đến Thâm Quyến, quen đi tàu chưa?"],
                ok: ["慢慢就习惯了。下次一起走吧，我教你哪节车厢人少。", "You'll get used to it. Let's go together next time; I'll show you which carriage is emptier.", "Từ từ sẽ quen. Lần sau đi cùng nhé, tớ chỉ cậu toa nào vắng."],
                say: [["还在习惯，早高峰人太多了。", "Still getting used to it. Rush hour is so crowded.", "Vẫn đang quen dần, giờ cao điểm đông quá.", "detailed"], ["习惯了，挺方便的。", "I'm used to it; it's convenient.", "Quen rồi, khá tiện.", "direct"], ["还行吧，就是今天起晚了。", "It's OK, I just woke up late today.", "Cũng ổn, chỉ là hôm nay dậy muộn.", "colloquial"]],
                wrong: ["我习惯每天吃三个西瓜。", "I'm used to eating three watermelons a day.", "Tôi quen ăn ba quả dưa hấu mỗi ngày."],
              },
            ],
          },
          {
            npc: ["嘿，早啊！今天怎么这么晚？", "Hey, morning! Why so late today?", "Này, chào buổi sáng! Sao hôm nay muộn thế?"],
            ok: ["我也差不多。我不开车，深圳早上太堵了，坐地铁最快。", "Same for me. I don't drive; Shenzhen's mornings are jammed, the metro's fastest.", "Tớ cũng vậy. Tớ không lái xe, sáng Thâm Quyến kẹt lắm, đi tàu nhanh nhất."],
            say: [["起晚了！你每天都坐这趟吗？", "Overslept! Do you take this train every day?", "Dậy muộn! Ngày nào cậu cũng đi chuyến này à?", "colloquial"], ["我起晚了。你平时开车上班吗？", "I overslept. Do you usually drive to work?", "Tôi dậy muộn. Bình thường cậu lái xe đi làm à?", "detailed"], ["别说了，闹钟没响。你也晚了吧？", "Don't ask, my alarm didn't go off. You're late too?", "Đừng nhắc nữa, đồng hồ báo thức không kêu. Cậu cũng muộn à?", "colloquial"]],
            more: [
              {
                npc: ["地铁上人多，不过有空调，还能看看手机。", "It's crowded, but there's air-con and you can read your phone.", "Trên tàu đông, nhưng có điều hòa, còn xem được điện thoại."],
                ok: ["是吧！开车又要找停车位，又要等红灯，太累了。", "Right! Driving means hunting for parking and red lights. Exhausting.", "Đúng không! Lái xe lại phải tìm chỗ đỗ, chờ đèn đỏ, mệt lắm."],
                say: [["对，比开车轻松。", "Yes, more relaxing than driving.", "Ừ, nhẹ nhàng hơn lái xe.", "direct"], ["我觉得坐地铁又快又方便。", "I find the metro fast and convenient.", "Tớ thấy đi tàu vừa nhanh vừa tiện.", "detailed"], ["是啊，还不用担心堵车。", "Yeah, and no worrying about traffic.", "Ừ, lại khỏi lo kẹt xe.", "colloquial"]],
                wrong: ["地铁上可以做饭吗？", "Can you cook on the metro?", "Trên tàu nấu cơm được không?"],
              },
            ],
          },
          {
            npc: ["哈，真巧！你住这附近吗？", "Ha, what luck! Do you live near here?", "Ha, trùng hợp thật! Cậu sống gần đây à?"],
            ok: ["我住得远一点，以前开车，后来受不了堵车，现在每天坐地铁。", "I live a bit further out. I used to drive, couldn't stand the traffic, now it's the metro every day.", "Tớ ở xa hơn chút, trước lái xe, sau chịu không nổi kẹt xe, giờ ngày nào cũng đi tàu."],
            say: [["对，就在前面两站。你呢，每天坐地铁吗？", "Yes, two stops back. And you, metro every day?", "Ừ, cách hai trạm thôi. Còn cậu, ngày nào cũng đi tàu à?", "detailed"], ["是，我住福田。你也是？", "Yes, I live in Futian. You too?", "Ừ, tớ ở Phúc Điền. Cậu cũng thế à?", "direct"], ["嗯，你平时怎么不开车呀？", "Mm. How come you don't usually drive?", "Ừ, sao bình thường cậu không lái xe?", "colloquial"]],
            more: [
              {
                npc: ["你看，地铁上能看到好多同事，大家都习惯这样上班。", "See, lots of colleagues ride the metro. Everyone's used to commuting this way.", "Cậu xem, trên tàu gặp nhiều đồng nghiệp lắm, ai cũng quen đi làm thế này."],
                ok: ["是啊，深圳地铁很方便，以后你就是老司机了！", "Yep, the Shenzhen metro is handy. Soon you'll be a pro!", "Đúng vậy, tàu Thâm Quyến tiện lắm, sau này cậu thành dân lão luyện thôi!"],
                say: [["我也想养成这个习惯。", "I want to make it a habit too.", "Tớ cũng muốn tập thói quen này.", "direct"], ["对，我觉得很方便，也便宜。", "Yes, it's convenient and cheap too.", "Ừ, tớ thấy tiện mà còn rẻ.", "detailed"], ["以后我们一起坐呗！", "Let's ride together from now on!", "Sau này mình đi cùng nhau nhé!", "colloquial"]],
                wrong: ["我们一起去爬山吧，现在就去。", "Let's go hiking together, right now.", "Mình đi leo núi đi, đi ngay bây giờ."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["终于到了", "Arriving at the office", "Cuối cùng cũng đến"],
        bg: "shenzhen_office_exit",
        npc: XIAOLI,
        hot: H("shenzhen_office_exit", "tower", "exit", "watch", "coffee"),
        keys: ["公司", "办公室", "刚刚", "马上", "迟到", "抱歉"],
        opts: [
          ["我得给经理发个消息，说我马上到。", "I need to message the manager that I'll be there in a minute.", "Tớ phải nhắn quản lý là tớ đến ngay.", true, ["马上到 = arriving in a moment; the standard 'on my way' message.", "马上到 = sắp đến ngay; câu nhắn “đang tới” chuẩn."]],
          ["还有五分钟，我们快点走吧。", "Five minutes left, let's walk faster.", "Còn năm phút, mình đi nhanh lên."],
          ["抱歉，我刚刚有点慢。", "Sorry, I was a bit slow just now.", "Xin lỗi, lúc nãy tớ hơi chậm."],
        ],
        wrong: [
          ["我们去看电影吧，不上班了。", "Let's go to the cinema and skip work.", "Mình đi xem phim đi, nghỉ làm luôn."],
          ["我要在这儿等公交车去机场。", "I'll wait here for a bus to the airport.", "Tôi đợi xe buýt ở đây ra sân bay."],
        ],
        v: [
          {
            npc: ["到了！从C出口出去，公司就在对面。现在八点五十八。", "We're here! Out of Exit C, the office is across the road. It's 8:58.", "Đến rồi! Ra cửa C, công ty ở ngay đối diện. Giờ là tám giờ năm mươi tám."],
            ok: ["好主意，说一声就行，经理人很好的。", "Good idea; just let them know, the manager's nice.", "Ý hay, báo một tiếng là được, quản lý dễ tính lắm."],
            more: [
              {
                npc: ["你要发什么？我帮你看看中文对不对。", "What will you write? I'll check your Chinese.", "Cậu định nhắn gì? Để tớ xem tiếng Trung đúng không."],
                ok: ["很好！简单清楚，经理肯定没问题。", "Great! Simple and clear; the manager will be fine with it.", "Tốt lắm! Ngắn gọn rõ ràng, quản lý chắc chắn không sao."],
                say: [["王经理，抱歉，我可能晚到两分钟，马上到！", "Manager Wang, sorry, I might be two minutes late. Almost there!", "Quản lý Vương, xin lỗi, tôi có thể muộn hai phút, đến ngay ạ!", "polite"], ["经理，我马上到公司。", "Manager, I'll be at the office in a moment.", "Quản lý, tôi sắp đến công ty.", "direct"], ["不好意思，地铁人太多，我晚一点到。", "Sorry, the metro was packed; I'll be a little late.", "Xin lỗi, tàu đông quá, tôi đến muộn một chút.", "detailed"]],
                wrong: ["经理，我今天不想上班。", "Manager, I don't feel like working today.", "Quản lý, hôm nay tôi không muốn đi làm."],
              },
            ],
          },
          {
            npc: ["快快快，只有两分钟了！", "Quick, quick, only two minutes left!", "Nhanh nhanh, chỉ còn hai phút!"],
            ok: ["没事，我们走快一点，九点能到办公室。", "Don't worry, if we walk fast we'll make the office by nine.", "Không sao, mình đi nhanh chút, chín giờ kịp vào văn phòng."],
            say: [["我先给经理发个消息说马上到。", "I'll message the manager first that I'm nearly there.", "Tớ nhắn quản lý trước là sắp đến.", "detailed"], ["好，快走吧！", "OK, let's go!", "Được, đi nhanh thôi!", "colloquial"], ["抱歉，都怪我刚刚走太慢。", "Sorry, it's my fault for walking slowly.", "Xin lỗi, tại tớ lúc nãy đi chậm quá.", "polite"]],
            more: [
              {
                npc: ["终于到了！电梯在那边，我们坐电梯上十二楼。", "Finally! The lifts are over there; we're going up to the 12th floor.", "Cuối cùng cũng đến! Thang máy ở bên kia, mình lên tầng mười hai."],
                ok: ["九点整，刚刚好！明天见，地铁上见！", "Nine on the dot, just right! See you tomorrow, on the metro!", "Đúng chín giờ, vừa kịp! Mai gặp nhé, gặp trên tàu!"],
                say: [["太好了，没迟到！", "Great, not late!", "Tốt quá, không muộn!", "direct"], ["谢谢你等我，小李！", "Thanks for waiting for me, Xiao Li!", "Cảm ơn cậu đã đợi tớ, Tiểu Lý!", "warm"], ["明天我早点出门，坐早一班车。", "Tomorrow I'll leave earlier and take an earlier train.", "Mai tớ ra khỏi nhà sớm, đi chuyến sớm hơn.", "detailed"]],
                wrong: ["我们走楼梯去一百楼吧。", "Let's take the stairs to the 100th floor.", "Mình đi thang bộ lên tầng một trăm đi."],
              },
            ],
          },
          {
            npc: ["出站了！你几点要到办公室？", "We're out! What time do you need to be at the office?", "Ra ga rồi! Mấy giờ cậu phải có mặt ở văn phòng?"],
            ok: ["九点开会？那你快给经理发个消息，说一下情况。", "Meeting at nine? Then message the manager quickly and explain.", "Chín giờ họp à? Vậy cậu nhắn quản lý nhanh, nói tình hình."],
            say: [["九点，我可能要迟到一两分钟。", "Nine; I might be a minute or two late.", "Chín giờ, tớ có thể muộn một hai phút.", "detailed"], ["九点。我马上跟经理说一声。", "Nine. I'll let the manager know right away.", "Chín giờ. Tớ báo quản lý ngay.", "direct"], ["九点开会，哎呀，来不及了！", "Meeting at nine, ugh, I won't make it!", "Chín giờ họp, ôi, không kịp mất!", "colloquial"]],
            more: [
              {
                npc: ["你跟经理说了吗？他怎么说？", "Did you tell the manager? What did he say?", "Cậu báo quản lý chưa? Anh ấy nói sao?"],
                ok: ["你看，提前说一声就好了。走，我们进去吧！", "See, a quick heads-up does it. Come on, let's go in!", "Thấy chưa, báo trước một tiếng là ổn. Đi, mình vào thôi!"],
                say: [["他说没关系，让我别着急。", "He said it's fine and not to rush.", "Anh ấy bảo không sao, đừng vội.", "detailed"], ["说了，他说没事。", "Yes, he said no problem.", "Báo rồi, anh ấy bảo không sao.", "direct"], ["他回了个“OK”，哈哈。", "He replied 'OK', ha.", "Anh ấy trả lời “OK”, haha.", "colloquial"]],
                wrong: ["他说明天放假一个月。", "He said tomorrow starts a month off.", "Anh ấy nói mai nghỉ một tháng."],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["第一次叫滴滴", "My First DiDi Ride", "Lần đầu gọi DiDi"],
    summary: ["Saturday afternoon in Chengdu: 小张 helps you book, 王师傅 calls to find you, and you ride to the mall chatting about hot pot and pandas.", "Chiều thứ Bảy ở Thành Đô: 小张 giúp bạn đặt xe, 王师傅 gọi điện tìm bạn, và bạn đến trung tâm thương mại vừa đi vừa nói chuyện lẩu và gấu trúc."],
    events: [
      {
        id: "e1",
        title: ["使用滴滴", "Booking a DiDi", "Đặt xe DiDi"],
        bg: "chengdu_didi_pickup",
        npc: ZHANG,
        hot: H("chengdu_didi_pickup", "pin", "phone", "mall", "door"),
        keys: ["滴滴", "打车", "目的地", "上车点", "价格", "便宜"],
        prop: { type: "didi_ride_app", prompt: ["Enter the destination, compare the fares and pin a pickup point.", "Nhập điểm đến, so sánh giá và ghim điểm đón."], ctx: { pickups: "chengdu_mall" } },
        opts: [
          ["我选好了，在{items}上车，快车比较快。", "Done: pickup at {items}, and Express is quicker.", "Mình chọn xong rồi, lên xe ở {items}, xe nhanh thì nhanh hơn.", true, ["在…上车 = get in at…; name the landmark so the driver finds you.", "在…上车 = lên xe ở…; nói rõ địa điểm để tài xế tìm thấy."]],
          ["拼车便宜，我们选拼车吧？", "Pool is cheaper; shall we pick Pool?", "Đi chung rẻ hơn, mình chọn đi chung nhé?"],
          ["目的地要写太古里吗？", "Do I type Taikoo Li as the destination?", "Điểm đến ghi Taikoo Li à?"],
        ],
        wrong: [
          ["我想下载一个游戏。", "I want to download a game.", "Mình muốn tải một trò chơi."],
          ["我们走路去北京吧。", "Let's walk to Beijing.", "Mình đi bộ đến Bắc Kinh đi."],
        ],
        v: [
          {
            npc: ["你第一次用滴滴吧？先输目的地，再看价格。", "First time on DiDi, right? Enter the destination, then check the price.", "Lần đầu dùng DiDi đúng không? Nhập điểm đến trước, rồi xem giá."],
            ok: ["对，上车点要选人少的地方，司机好找。", "Right, choose a pickup spot that's not crowded so the driver can find you.", "Đúng, điểm đón nên chọn chỗ vắng, tài xế dễ tìm."],
            more: [
              {
                npc: ["好，已经有司机接单了！车牌号是川A·D2815，王师傅。", "Done, a driver accepted! Plate 川A·D2815, Master Wang.", "Xong, có tài xế nhận chuyến rồi! Biển số 川A·D2815, bác Vương."],
                ok: ["三分钟就到，我们去门口等吧。", "Three minutes away; let's wait at the door.", "Ba phút nữa đến, mình ra cửa đợi đi."],
                say: [["车牌号是多少？我记一下。", "What's the plate number? Let me note it.", "Biển số bao nhiêu? Để mình ghi lại.", "direct"], ["太好了，司机多久到？", "Great, how long till the driver arrives?", "Tốt quá, bao lâu tài xế đến?", "polite"], ["哇，这么快就有人接单了！", "Wow, someone took it so fast!", "Oa, nhanh vậy đã có người nhận chuyến!", "colloquial"]],
                wrong: ["我要先去洗个澡。", "I'll go take a shower first.", "Mình đi tắm cái đã."],
              },
            ],
          },
          {
            npc: ["打开滴滴，在“您要去哪儿”那里输太古里。", "Open DiDi and type Taikoo Li in 'Where to?'.", "Mở DiDi, gõ Taikoo Li vào ô “Bạn muốn đi đâu”."],
            ok: ["对，现在打车不贵，二十几块。", "Yes, it's not expensive now, twenty-something yuan.", "Đúng, giờ gọi xe không đắt, hai mươi mấy tệ."],
            say: [["输好了，上车点选{items}。", "Done; pickup at {items}.", "Nhập xong rồi, điểm đón chọn {items}.", "direct"], ["拼车比快车便宜吗？", "Is Pool cheaper than Express?", "Đi chung rẻ hơn xe nhanh à?", "polite"], ["目的地写好了，价格怎么看？", "Destination's in. How do I see the price?", "Ghi điểm đến rồi, xem giá ở đâu?", "detailed"]],
            more: [
              {
                npc: ["选快车吧，我们赶时间。点“确认呼叫”。", "Take Express, we're in a hurry. Tap 'Confirm'.", "Chọn xe nhanh đi, mình đang vội. Bấm “Xác nhận gọi xe”."],
                ok: ["好了！王师傅接单了，我们等一下。", "Done! Master Wang accepted; let's wait a moment.", "Xong! Bác Vương nhận chuyến rồi, mình đợi chút."],
                say: [["好，点了！", "OK, tapped!", "Được, bấm rồi!", "colloquial"], ["快车贵一点，不过快，就选它。", "Express costs a bit more but it's faster; let's go with it.", "Xe nhanh đắt hơn chút nhưng nhanh, chọn nó.", "detailed"], ["确认了，接下来要做什么？", "Confirmed. What's next?", "Xác nhận rồi, tiếp theo làm gì?", "direct"]],
                wrong: ["我们点一份外卖吧。", "Let's order takeaway.", "Mình gọi đồ ăn ngoài đi."],
              },
            ],
          },
          {
            npc: ["太古里离这儿有点远，我们打车吧。我教你用滴滴！", "Taikoo Li's a bit far; let's get a car. I'll show you DiDi!", "Taikoo Li hơi xa, mình gọi xe đi. Mình chỉ cậu dùng DiDi!"],
            ok: ["学得真快！就是这样，很简单吧？", "You learn fast! That's it, easy, right?", "Học nhanh thật! Đúng vậy, đơn giản nhỉ?"],
            say: [["我在{items}等车，你看可以吗？", "I'll wait at {items}. Does that work?", "Mình đợi xe ở {items}, cậu thấy được không?", "polite"], ["我们拼车吧，便宜一点。", "Let's Pool, it's a bit cheaper.", "Mình đi chung đi, rẻ hơn chút.", "colloquial"], ["目的地输太古里，对吗？", "The destination is Taikoo Li, right?", "Điểm đến nhập Taikoo Li, đúng không?", "direct"]],
            more: [
              {
                npc: ["叫好了。司机到了会打电话给你，记得接。", "Booked. The driver will call when he's here; remember to answer.", "Gọi xong rồi. Tài xế đến sẽ gọi cho cậu, nhớ nghe máy."],
                ok: ["别怕，你就说你在哪儿，穿什么衣服。", "Don't worry; just say where you are and what you're wearing.", "Đừng lo, cứ nói cậu đang ở đâu, mặc áo gì."],
                say: [["好，我怕我听不懂司机说话。", "OK, I'm afraid I won't understand the driver.", "Được, mình sợ không nghe hiểu tài xế nói.", "detailed"], ["知道了，我会接的。", "Got it, I'll pick up.", "Biết rồi, mình sẽ nghe máy.", "direct"], ["好嘞，手机开着声音呢。", "Righto, my phone's on loud.", "Được thôi, điện thoại đang bật chuông mà.", "colloquial"]],
                wrong: ["我的手机是苹果做的，可以吃。", "My phone's made of apples; you can eat it.", "Điện thoại mình làm bằng táo, ăn được."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["找到司机", "Finding the driver", "Tìm tài xế"],
        bg: "chengdu_didi_pickup",
        npc: WANG,
        hot: H("chengdu_didi_pickup", "plate", "pin", "door", "panda"),
        keys: ["司机", "车牌", "到了", "门口", "等一下", "旁边"],
        opts: [
          ["师傅您好，我在商场门口，熊猫雕像旁边。", "Hello, master, I'm at the mall entrance, next to the panda statue.", "Chào bác, cháu ở cửa trung tâm thương mại, cạnh tượng gấu trúc.", true, ["师傅 is how you address a driver; give a landmark plus 旁边.", "师傅 là cách gọi tài xế; nói một địa điểm kèm 旁边 (bên cạnh)."]],
          ["您到了吗？我穿红色的衣服。", "Are you here? I'm wearing red.", "Bác đến chưa ạ? Cháu mặc áo đỏ."],
          ["师傅，请等一下，我马上过来。", "Master, please wait a moment, I'm coming right over.", "Bác ơi, đợi cháu một chút, cháu qua ngay."],
        ],
        wrong: [
          ["喂，你好，我要订一个蛋糕。", "Hello, I'd like to order a cake.", "Alo, chào anh, tôi muốn đặt một cái bánh kem."],
          ["师傅，我在国外，您过来吧。", "Master, I'm abroad, come over.", "Bác ơi, cháu đang ở nước ngoài, bác qua đi."],
        ],
        v: [
          {
            npc: ["喂，你好，我是滴滴司机，我到了，你在哪儿？", "Hello, I'm your DiDi driver. I'm here. Where are you?", "Alo, chào cháu, bác là tài xế DiDi, bác đến rồi, cháu ở đâu?"],
            ok: ["看到了看到了！我就在你前面，白色的车，车牌尾号2815。", "I see you! I'm right in front, white car, plate ending 2815.", "Thấy rồi thấy rồi! Bác ở ngay trước mặt, xe trắng, biển số đuôi 2815."],
            more: [
              {
                npc: ["你看到我的车了吗？我开着双闪。", "Can you see my car? I've got the hazards on.", "Cháu thấy xe bác chưa? Bác bật đèn khẩn cấp đấy."],
                ok: ["对，就是我！上车吧，后面有位子。", "Yep, that's me! Hop in, there's room in the back.", "Đúng, là bác! Lên xe đi, đằng sau còn chỗ."],
                say: [["看到了，车牌是川A·D2815吧？", "I see it. Plate 川A·D2815, right?", "Thấy rồi, biển số 川A·D2815 phải không ạ?", "polite"], ["看到了，我过来了！", "I see it, coming!", "Thấy rồi, cháu qua đây!", "direct"], ["是那辆白色的吗？我在您右边。", "The white one? I'm on your right.", "Là chiếc màu trắng à? Cháu ở bên phải bác.", "detailed"]],
                wrong: ["我看到了一架飞机。", "I see a plane.", "Cháu thấy một chiếc máy bay."],
              },
            ],
          },
          {
            npc: ["喂？我到上车点了，没看到人呢。", "Hello? I'm at the pickup point, but I don't see anyone.", "Alo? Bác đến điểm đón rồi, không thấy ai cả."],
            ok: ["哦，熊猫旁边啊，我掉个头，等一下就到。", "Oh, by the panda; I'll turn around, be there in a sec.", "À, cạnh gấu trúc à, bác quay đầu xe, đợi chút là tới."],
            say: [["师傅，我在熊猫雕像旁边，商场门口。", "Master, I'm by the panda statue, at the mall entrance.", "Bác ơi, cháu ở cạnh tượng gấu trúc, cửa trung tâm thương mại.", "detailed"], ["不好意思，我穿红衣服，您看到了吗？", "Sorry, I'm in red. Can you see me?", "Xin lỗi, cháu mặc áo đỏ, bác thấy không ạ?", "polite"], ["您等一下，我马上过去！", "Hold on, I'm coming right away!", "Bác đợi chút, cháu qua ngay!", "direct"]],
            more: [
              {
                npc: ["好，我停在门口旁边了，白色大众。", "OK, I've stopped next to the entrance, a white Volkswagen.", "Được, bác đỗ cạnh cửa rồi, xe Volkswagen trắng."],
                ok: ["没事没事，上车吧，空调开着呢。", "No worries, get in, the air-con's on.", "Không sao không sao, lên xe đi, điều hòa đang bật."],
                say: [["看到了！不好意思让您等了。", "I see it! Sorry to keep you waiting.", "Thấy rồi! Xin lỗi để bác đợi.", "polite"], ["好的，车牌尾号2815，对吧？", "OK, plate ending 2815, right?", "Được, biển số đuôi 2815, đúng không?", "direct"], ["来了来了！", "Coming, coming!", "Đến đây đến đây!", "colloquial"]],
                wrong: ["我在家里睡觉呢。", "I'm sleeping at home.", "Cháu đang ngủ ở nhà."],
              },
            ],
          },
          {
            npc: ["你好，滴滴的。你在商场哪个门？", "Hi, DiDi here. Which door of the mall are you at?", "Chào cháu, DiDi đây. Cháu ở cửa nào của trung tâm thương mại?"],
            ok: ["正门，熊猫旁边，好嘞，我一分钟到。", "Main door by the panda, righto, one minute.", "Cửa chính cạnh gấu trúc, được rồi, một phút nữa bác đến."],
            say: [["正门，有个大熊猫的旁边。", "The main door, next to a big panda.", "Cửa chính, bên cạnh một con gấu trúc lớn.", "detailed"], ["我在正门口，穿红衣服。", "At the main entrance, in red.", "Cháu ở cửa chính, mặc áo đỏ.", "direct"], ["师傅，麻烦您到正门来一下。", "Master, could you come to the main door, please?", "Bác ơi, phiền bác đến cửa chính giúp cháu.", "polite"]],
            more: [
              {
                npc: ["我到了，你看到我了吗？我在按喇叭。", "I'm here. Can you see me? I'm honking.", "Bác đến rồi, cháu thấy bác chưa? Bác đang bấm còi."],
                ok: ["好，上车吧！小心头。", "Good, hop in! Mind your head.", "Được, lên xe đi! Cẩn thận đầu."],
                say: [["看到了，我先核对一下车牌，川A·D2815。", "I see you. Let me check the plate first: 川A·D2815.", "Thấy rồi, cháu kiểm tra biển số trước: 川A·D2815.", "detailed"], ["听到了，我来了！", "I hear you, coming!", "Nghe rồi, cháu đến đây!", "direct"], ["谢谢师傅，我马上到！", "Thanks, master, I'm almost there!", "Cảm ơn bác, cháu đến ngay!", "polite"]],
                wrong: ["我在听音乐，不想上车。", "I'm listening to music; I don't want to get in.", "Cháu đang nghe nhạc, không muốn lên xe."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["去商场", "The ride to the mall", "Đến trung tâm thương mại"],
        bg: "didi_car_interior",
        npc: WANG,
        hot: H("didi_car_interior", "nav", "window", "belt", "wheel"),
        keys: ["师傅", "路上", "快一点", "慢一点", "商场", "堵车"],
        opts: [
          ["师傅，走高架吧，快一点。", "Master, let's take the elevated road; it's quicker.", "Bác ơi, đi đường trên cao đi, nhanh hơn.", true, ["走… names the road you prefer; 吧 makes it a suggestion.", "走… chỉ con đường bạn muốn; 吧 biến câu thành lời đề nghị."]],
          ["我不着急，走普通路就行。", "I'm not in a hurry; the ordinary road is fine.", "Cháu không vội, đi đường thường là được."],
          ["您看哪条路不堵车就走哪条。", "Whichever road isn't jammed, take that.", "Bác thấy đường nào không kẹt thì đi đường đó."],
        ],
        wrong: [
          ["师傅，我们去火星吧。", "Master, let's go to Mars.", "Bác ơi, mình đi sao Hỏa đi."],
          ["师傅，您能给我做个菜吗？", "Master, could you cook me a dish?", "Bác ơi, bác nấu cho cháu một món được không?"],
        ],
        v: [
          {
            npc: ["系好安全带啊。去太古里，你想走高架还是普通路？", "Buckle up. To Taikoo Li: elevated road or ordinary road?", "Thắt dây an toàn nhé. Đến Taikoo Li, cháu muốn đi đường trên cao hay đường thường?"],
            ok: ["要得！高架现在不堵，十五分钟就到。", "Can do! The elevated road's clear now, fifteen minutes.", "Được luôn! Đường trên cao giờ không kẹt, mười lăm phút là tới."],
            more: [
              {
                npc: ["你是第一次来成都吗？吃火锅了没有？", "First time in Chengdu? Had hot pot yet?", "Cháu lần đầu đến Thành Đô à? Ăn lẩu chưa?"],
                ok: ["那必须去！我给你推荐一家，本地人都去那儿。", "You must! I'll recommend a place where the locals go.", "Thế thì nhất định phải đi! Bác giới thiệu cho một quán, dân địa phương đều đến đó."],
                say: [["还没有，您有推荐的火锅店吗？", "Not yet. Any hot pot place you'd recommend?", "Chưa ạ, bác có quán lẩu nào giới thiệu không?", "polite"], ["还没吃，我怕太辣。", "Not yet; I'm scared it's too spicy.", "Chưa ăn, cháu sợ cay quá.", "direct"], ["吃了！又麻又辣，太好吃了！", "I have! Numbing and spicy, delicious!", "Ăn rồi! Vừa tê vừa cay, ngon lắm!", "colloquial"]],
                wrong: ["我第一次开飞机。", "It's my first time flying a plane.", "Lần đầu cháu lái máy bay."],
              },
            ],
          },
          {
            npc: ["今天周六，路上车多。你赶时间不？", "It's Saturday, lots of cars. Are you in a hurry?", "Hôm nay thứ Bảy, đường đông xe. Cháu có vội không?"],
            ok: ["好，那我走普通路，慢一点，但是可以看看风景。", "OK, I'll take the ordinary road, slower, but you get the views.", "Được, vậy bác đi đường thường, chậm chút nhưng ngắm được cảnh."],
            say: [["不着急，您慢一点开就行。", "No rush; drive slowly, that's fine.", "Không vội, bác cứ đi chậm thôi.", "polite"], ["有点急，能走高架吗？", "A bit. Can we take the elevated road?", "Hơi vội, đi đường trên cao được không ạ?", "direct"], ["哪条路不堵就走哪条吧。", "Whichever road isn't jammed.", "Đường nào không kẹt thì đi đường đó.", "colloquial"]],
            more: [
              {
                npc: ["成都好玩的地方多得很，你去过大熊猫基地没有？", "Chengdu has loads to see. Been to the panda base?", "Thành Đô nhiều chỗ chơi lắm, cháu đến căn cứ gấu trúc chưa?"],
                ok: ["要早上去，熊猫早上最活泼，下午都在睡觉。", "Go in the morning: pandas are liveliest then; in the afternoon they sleep.", "Phải đi buổi sáng, gấu trúc sáng hoạt bát nhất, chiều toàn ngủ."],
                say: [["还没去，什么时候去最好？", "Not yet. When's the best time to go?", "Chưa đi, lúc nào đi tốt nhất ạ?", "direct"], ["没去过，我很想看熊猫！", "No, I'd love to see the pandas!", "Chưa đi, cháu rất muốn xem gấu trúc!", "warm"], ["下个周末我想跟朋友一起去。", "I want to go with a friend next weekend.", "Cuối tuần sau cháu muốn đi với bạn.", "detailed"]],
                wrong: ["我去过月亮。", "I've been to the moon.", "Cháu đến mặt trăng rồi."],
              },
            ],
          },
          {
            npc: ["前面有点堵车，我们走哪条路？", "It's a bit jammed ahead. Which way shall we go?", "Phía trước hơi kẹt, mình đi đường nào?"],
            ok: ["行，听你的，我们换条路，应该快一点。", "Fine, your call. We'll switch roads; should be quicker.", "Được, nghe cháu, mình đổi đường, chắc nhanh hơn."],
            say: [["师傅，您觉得走高架快一点吗？", "Master, do you think the elevated road is quicker?", "Bác ơi, bác thấy đi đường trên cao có nhanh hơn không?", "polite"], ["换条路吧，我想快一点到。", "Let's switch; I'd like to get there sooner.", "Đổi đường đi, cháu muốn đến sớm.", "direct"], ["我不急，堵就堵一会儿吧。", "I'm not in a rush; a bit of traffic is fine.", "Cháu không vội, kẹt thì kẹt một lúc.", "colloquial"]],
            more: [
              {
                npc: ["你中文说得好，在成都上班吗？", "Your Chinese is good. Do you work in Chengdu?", "Cháu nói tiếng Trung giỏi, làm ở Thành Đô à?"],
                ok: ["是吗！欢迎欢迎，成都人最好客了。", "Is that so! Welcome; Chengdu people love guests.", "Vậy à! Chào mừng, người Thành Đô hiếu khách lắm."],
                say: [["我在深圳工作，周末来成都玩。", "I work in Shenzhen and came to Chengdu for the weekend.", "Cháu làm ở Thâm Quyến, cuối tuần đến Thành Đô chơi.", "detailed"], ["我是外国人，来这儿玩。", "I'm from abroad, here on a trip.", "Cháu là người nước ngoài, đến đây chơi.", "direct"], ["哪里哪里，还在学习呢。", "Oh no, I'm still learning.", "Đâu có, cháu vẫn đang học.", "warm"]],
                wrong: ["我在汽车里上班。", "I work inside the car.", "Cháu làm việc trong xe ô tô."],
              },
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["付款和评价", "Paying and rating the driver", "Thanh toán và đánh giá"],
        bg: "didi_car_interior",
        npc: WANG,
        hot: H("didi_car_interior", "receipt", "nav", "window", "umbrella"),
        keys: ["到了", "付款", "评价", "五星", "谢谢", "再见"],
        opts: [
          ["谢谢师傅！车费是在手机上自动付款吗？", "Thanks, master! Is the fare paid automatically in the app?", "Cảm ơn bác! Tiền xe tự động trả trên điện thoại ạ?", true, ["自动付款 = automatic payment; worth confirming before you get out.", "自动付款 = tự động thanh toán; nên hỏi lại trước khi xuống xe."]],
          ["到了吗？我在手机上付款就行吧？", "Are we here? I just pay on my phone, right?", "Đến rồi ạ? Cháu trả trên điện thoại là được nhỉ?"],
          ["师傅，我给您五星好评！", "Master, I'll give you a five-star rating!", "Bác ơi, cháu đánh giá bác năm sao!"],
        ],
        wrong: [
          ["师傅，我们再开一个小时吧。", "Master, let's drive another hour.", "Bác ơi, mình chạy thêm một tiếng nữa đi."],
          ["我想要一张飞机票。", "I want a plane ticket.", "Cháu muốn một vé máy bay."],
        ],
        v: [
          {
            npc: ["到了，太古里！东西别忘了拿。", "Here we are, Taikoo Li! Don't forget your things.", "Đến rồi, Taikoo Li! Đừng quên đồ nhé."],
            ok: ["对，下车以后自动扣款，二十三块。", "Yes, it's charged automatically after you get out, 23 yuan.", "Đúng, xuống xe xong tự trừ tiền, hai mươi ba tệ."],
            more: [
              {
                npc: ["要是觉得我开得还行，给个评价嘛。", "If you thought my driving was OK, leave a rating.", "Nếu thấy bác lái ổn thì đánh giá cho bác nhé."],
                ok: ["哈哈，谢谢！玩得开心，再见！", "Ha, thanks! Have fun, bye!", "Haha, cảm ơn! Chơi vui nhé, tạm biệt!"],
                say: [["当然，五星好评！谢谢您，再见！", "Of course, five stars! Thank you, bye!", "Tất nhiên, năm sao! Cảm ơn bác, tạm biệt!", "warm"], ["好的，我现在就评价。", "OK, I'll rate you now.", "Vâng, cháu đánh giá ngay.", "direct"], ["您开得又快又稳，一定五星！", "You drove fast and smooth, definitely five stars!", "Bác lái vừa nhanh vừa êm, chắc chắn năm sao!", "detailed"]],
                wrong: ["我给您一个西瓜吧。", "I'll give you a watermelon.", "Cháu tặng bác một quả dưa hấu."],
              },
            ],
          },
          {
            npc: ["好，到商场门口了。", "OK, we're at the mall entrance.", "Được rồi, đến cửa trung tâm thương mại."],
            ok: ["不用给现金，手机上自动付了。", "No cash needed; it's paid on your phone automatically.", "Không cần tiền mặt, trên điện thoại tự trả rồi."],
            say: [["谢谢师傅！要在手机上付款吗？", "Thanks, master! Do I pay on my phone?", "Cảm ơn bác! Có phải trả trên điện thoại không ạ?", "polite"], ["到了！钱是自动付的吧？", "We're here! The money's paid automatically, right?", "Đến rồi! Tiền tự động trả nhỉ?", "colloquial"], ["我要给您现金吗？", "Should I give you cash?", "Cháu có cần đưa bác tiền mặt không?", "direct"]],
            more: [
              {
                npc: ["下车注意后面的电动车哦。", "Watch out for e-bikes behind you when you get out.", "Xuống xe chú ý xe điện phía sau nhé."],
                ok: ["客气啥！有空再来成都耍！", "No need for thanks! Come back to Chengdu for fun!", "Khách sáo gì! Rảnh lại đến Thành Đô chơi!"],
                say: [["好的，谢谢您提醒！再见！", "OK, thanks for the warning! Bye!", "Vâng, cảm ơn bác nhắc! Tạm biệt!", "polite"], ["知道了，再见师傅！", "Got it, bye, master!", "Biết rồi, tạm biệt bác!", "direct"], ["谢谢！我给您五星，再见！", "Thanks! Five stars for you. Bye!", "Cảm ơn! Cháu cho bác năm sao, tạm biệt!", "warm"]],
                wrong: ["我要坐在车顶上。", "I'm going to sit on the car roof.", "Cháu muốn ngồi trên nóc xe."],
              },
            ],
          },
          {
            npc: ["太古里到了。手机上看一下，钱扣了没？", "Taikoo Li. Check your phone: has it charged you?", "Đến Taikoo Li rồi. Xem điện thoại xem trừ tiền chưa?"],
            ok: ["扣了就好。好玩的话，记得给个五星哈！", "Good, it's charged. If you enjoyed it, remember five stars!", "Trừ rồi là được. Thấy vui thì nhớ cho năm sao nhé!"],
            say: [["扣了，二十三块。谢谢您！", "It's charged, 23 yuan. Thank you!", "Trừ rồi, hai mươi ba tệ. Cảm ơn bác!", "polite"], ["好了，已经付款了。", "Done, it's paid.", "Xong rồi, đã thanh toán.", "direct"], ["付了付了，我马上给您好评！", "Paid! I'll rate you right away!", "Trả rồi trả rồi, cháu đánh giá tốt cho bác ngay!", "colloquial"]],
            more: [
              {
                npc: ["好嘞，那我走了。下次来成都还叫我的车！", "Righto, I'm off. Call my car next time you're in Chengdu!", "Được rồi, bác đi đây. Lần sau đến Thành Đô lại gọi xe bác nhé!"],
                ok: ["拜拜！注意安全！", "Bye-bye! Stay safe!", "Tạm biệt! Đi cẩn thận!"],
                say: [["一定！谢谢王师傅，再见！", "Definitely! Thank you, Master Wang, bye!", "Nhất định! Cảm ơn bác Vương, tạm biệt!", "warm"], ["好的，再见！", "OK, bye!", "Vâng, tạm biệt!", "direct"], ["谢谢您的推荐，我会去吃火锅的！", "Thanks for the tips; I'll go have hot pot!", "Cảm ơn bác giới thiệu, cháu sẽ đi ăn lẩu!", "detailed"]],
                wrong: ["下次我开您的车回老家。", "Next time I'll drive your car back to my hometown.", "Lần sau cháu lái xe bác về quê."],
              },
            ],
          },
        ],
      },
    ],
  },
];
