import type { ArcSrc } from "@/data/story/author";
import { AIRPORT, H, STAFF, SUPPORT, WANG, XIAOLI, ZHANG } from "../world";

/** HSK 4 · 独立出行与日常问题: a two-transfer Beijing trip, a rainy Hangzhou pickup, an early flight from Guangzhou. */
export const MD_HSK4: ArcSrc[] = [
  {
    id: "arc1",
    title: ["北京地铁换乘挑战", "A Complicated Metro Transfer in Beijing", "Thử thách chuyển tuyến ở Bắc Kinh"],
    summary: ["Weekday afternoon: plan Beijing South to Sanlitun, exit the gates by mistake, sit through a tunnel delay and meet 小张 at the right exit.", "Chiều ngày thường: lên lộ trình từ ga Nam Bắc Kinh đến Tam Lý Đồn, lỡ đi ra cửa soát vé, chờ tàu dừng trong hầm và gặp 小张 đúng cửa ra."],
    events: [
      {
        id: "e1",
        title: ["规划路线", "Planning the route", "Lên lộ trình"],
        bg: "beijing_transfer_hub",
        npc: ZHANG,
        hot: H("beijing_transfer_hub", "map", "transfer", "phone", "exitsign"),
        keys: ["换乘", "路线", "预计", "交通", "方便", "效率"],
        prop: { type: "amap_route_planner", prompt: ["Compare the routes on the map app and pick one.", "So sánh các lộ trình trên ứng dụng bản đồ và chọn một."], ctx: { routes: "beijing_sanlitun" } },
        opts: [
          ["我在高德上比了一下，决定{items}，预计五十分钟到。", "I compared on Amap and decided to {items}; about fifty minutes.", "Mình so trên Amap rồi, quyết định {items}, dự kiến năm mươi phút tới.", true, ["预计 + time is how apps (and people) give an ETA.", "预计 + thời gian là cách ứng dụng (và mọi người) báo giờ đến dự kiến."]],
          ["地铁要换乘两次，不过不堵车，效率高。", "The metro needs two transfers, but there's no traffic, so it's efficient.", "Tàu điện phải đổi tuyến hai lần, nhưng không kẹt xe, hiệu quả hơn."],
          ["二环太堵了，打车不太方便。", "The 2nd Ring is jammed; a car isn't very convenient.", "Vành đai 2 kẹt quá, gọi xe không tiện lắm."],
        ],
        wrong: [
          ["我想先去长城爬山，晚上再说。", "I'll climb the Great Wall first and see tonight.", "Mình muốn leo Vạn Lý Trường Thành trước, tối tính sau."],
          ["高德地图是一种饮料吗？", "Is Amap a kind of drink?", "Amap là một loại đồ uống à?"],
        ],
        v: [
          {
            npc: ["喂，你到北京南站了？上次在成都是我帮你叫的车，这次你自己来三里屯，要多久？", "Hey, you're at Beijing South? Last time in Chengdu I booked your ride; this time you're getting to Sanlitun on your own. How long will it take?", "Alo, cậu đến ga Nam Bắc Kinh rồi à? Lần trước ở Thành Đô là tớ gọi xe giúp, lần này cậu tự đến Tam Lý Đồn, mất bao lâu?"],
            ok: ["行，这个时间地铁最靠谱。我在三里屯等你！", "Good, at this hour the metro's the most reliable. I'll wait for you at Sanlitun!", "Được, giờ này tàu điện đáng tin nhất. Mình đợi cậu ở Tam Lý Đồn!"],
            more: [
              {
                npc: ["换乘的时候注意看指示牌，别走错了。你在哪儿换？", "Watch the signs when you transfer. Where do you change?", "Lúc đổi tuyến nhớ xem biển, đừng đi nhầm. Cậu đổi ở đâu?"],
                ok: ["对，团结湖下车，从A口出来，我在那儿接你。", "Right, get off at Tuanjiehu, come out of Exit A, I'll meet you there.", "Đúng, xuống ở Đoàn Kết Hồ, ra cửa A, mình đón cậu ở đó."],
                say: [["先在宋家庄换10号线，再在呼家楼换6号线。", "First change to Line 10 at Songjiazhuang, then Line 6 at Hujialou.", "Đổi sang tuyến 10 ở Tống Gia Trang, rồi đổi tuyến 6 ở Hô Gia Lâu.", "detailed"], ["高德说换两次，我跟着导航走。", "Amap says two changes; I'll follow the navigation.", "Amap bảo đổi hai lần, mình đi theo chỉ đường.", "direct"], ["我也不太确定，你帮我看看？", "I'm not sure; can you check for me?", "Mình cũng không chắc lắm, cậu xem giúp mình?", "colloquial"]],
                wrong: ["我在饭店换衣服。", "I change clothes at the restaurant.", "Mình thay quần áo ở nhà hàng."],
              },
            ],
          },
          {
            npc: ["你下火车了吗？打车还是坐地铁？", "Off the train? Car or metro?", "Cậu xuống tàu chưa? Gọi xe hay đi tàu điện?"],
            ok: ["对，下午二环堵得不行，地铁预计时间更准。", "Right, the 2nd Ring is a total jam in the afternoon; the metro ETA is more reliable.", "Đúng, chiều vành đai 2 kẹt kinh khủng, giờ dự kiến của tàu chính xác hơn."],
            say: [["高德上看了，我{items}，大概五十分钟。", "I checked Amap; I'll {items}, about fifty minutes.", "Mình xem Amap rồi, mình {items}, khoảng năm mươi phút.", "detailed"], ["地铁换两次，但是比较准时。", "The metro's two changes but more punctual.", "Tàu điện đổi hai lần nhưng đúng giờ hơn.", "direct"], ["打车太堵了，算了吧。", "A car would be stuck in traffic. Forget it.", "Gọi xe kẹt lắm, thôi vậy.", "colloquial"]],
            more: [
              {
                npc: ["好，路上有什么情况给我发微信。", "OK, message me on WeChat if anything happens.", "Được, trên đường có gì thì nhắn WeChat cho mình."],
                ok: ["没问题，我们在三里屯吃火锅！", "No problem; hot pot in Sanlitun!", "Không vấn đề, mình ăn lẩu ở Tam Lý Đồn!"],
                say: [["好，到了换乘站我告诉你。", "OK, I'll tell you when I reach the transfer station.", "Được, đến ga đổi tuyến mình báo cậu.", "direct"], ["放心吧，我会随时跟你联系。", "Don't worry, I'll keep in touch.", "Yên tâm, mình sẽ liên lạc thường xuyên.", "warm"], ["行，要是延误了我马上说。", "Sure, if there's a delay I'll say right away.", "Được, nếu trễ mình báo ngay.", "colloquial"]],
                wrong: ["我不用手机，我写信给你。", "I don't use phones; I'll write you a letter.", "Mình không dùng điện thoại, mình viết thư cho cậu."],
              },
            ],
          },
          {
            npc: ["北京南站到三里屯不近，你打算怎么走？", "Beijing South to Sanlitun isn't close. How are you going?", "Từ ga Nam Bắc Kinh đến Tam Lý Đồn không gần, cậu định đi thế nào?"],
            ok: ["有道理，现在下午四点，地上交通很差，地铁效率最高。", "Makes sense. It's 4 p.m., road traffic is bad; the metro is most efficient.", "Có lý, giờ bốn giờ chiều, giao thông trên đường tệ lắm, tàu điện hiệu quả nhất."],
            say: [["我比较了几条路线，选了{items}。", "I compared a few routes and chose to {items}.", "Mình so vài lộ trình, chọn {items}.", "detailed"], ["地铁虽然换乘两次，但很方便。", "The metro has two changes, but it's convenient.", "Tàu điện tuy đổi hai lần nhưng rất tiện.", "polite"], ["打车预计一个多小时，不划算。", "A car would be over an hour. Not worth it.", "Gọi xe dự kiến hơn một tiếng, không đáng.", "direct"]],
            more: [
              {
                npc: ["你行李多不多？换乘的时候楼梯挺多的。", "Much luggage? There are lots of stairs when you transfer.", "Hành lý cậu nhiều không? Đổi tuyến cầu thang nhiều lắm."],
                ok: ["那就好，扶梯一般都有，跟着人流走就行。", "That's fine then; there are usually escalators, just follow the crowd.", "Vậy thì ổn, thường có thang cuốn, cứ đi theo dòng người là được."],
                say: [["就一个小背包，没问题。", "Just a small backpack, no problem.", "Chỉ một ba lô nhỏ, không sao.", "direct"], ["不多，我有一个小行李箱，可以坐扶梯。", "Not much, one small suitcase; I can take the escalator.", "Không nhiều, một va li nhỏ, đi thang cuốn được.", "detailed"], ["还好，我轻装出行！", "It's fine, I'm travelling light!", "Ổn mà, mình đi gọn nhẹ!", "colloquial"]],
                wrong: ["我带了一张床。", "I brought a bed.", "Mình mang theo một cái giường."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["错过换乘", "Missing the transfer", "Lỡ chỗ chuyển tuyến"],
        bg: "beijing_transfer_hub",
        npc: STAFF,
        mood: "surprised",
        hot: H("beijing_transfer_hub", "gate", "transfer", "exitsign", "escalator"),
        keys: ["出站", "进站", "通道", "工作人员", "刷卡", "重新进入"],
        opts: [
          ["不好意思，我本来要换乘，结果不小心出站了，能重新进去吗？", "Sorry, I meant to transfer but exited by mistake. Can I go back in?", "Xin lỗi, tôi định đổi tuyến nhưng lỡ ra khỏi ga, vào lại được không ạ?", true, ["本来…结果… = meant to…but ended up…; perfect for explaining a mistake.", "本来…结果… = định… nhưng rốt cuộc…; rất hợp để giải thích một sơ suất."]],
          ["请问换乘通道在哪儿？我好像走错了。", "Where's the transfer passage? I think I went the wrong way.", "Xin hỏi lối chuyển tuyến ở đâu? Hình như tôi đi nhầm."],
          ["我刚刷卡出站了，还要再付一次钱吗？", "I just tapped out. Do I have to pay again?", "Tôi vừa quẹt thẻ ra ga, có phải trả tiền lần nữa không?"],
        ],
        wrong: [
          ["我想在闸机这儿买张电影票。", "I'd like to buy a cinema ticket at the gate.", "Tôi muốn mua vé xem phim ở cửa soát vé."],
          ["请问这里能停车吗？我的车在外面。", "Can I park here? My car's outside.", "Xin hỏi ở đây đỗ xe được không? Xe tôi ở ngoài."],
        ],
        v: [
          {
            npc: ["你好，看你在闸机这边转了好几圈了，怎么了？", "Hi, you've been circling the gates a few times. What's up?", "Chào bạn, thấy bạn đi vòng quanh cửa soát vé mấy lần rồi, sao vậy?"],
            ok: ["没事，很多人都会走错。我帮你开一下边门，你从这边进去，不用重新刷卡。", "No problem, lots of people do that. I'll open the side gate; go in here, no need to tap again.", "Không sao, nhiều người đi nhầm lắm. Tôi mở cửa phụ cho bạn, vào lối này, không cần quẹt lại."],
            more: [
              {
                npc: ["进去以后跟着橙色的“换乘6号线”走，别再出站了啊。", "Once inside, follow the orange 'Transfer to Line 6' signs, and don't exit again!", "Vào trong rồi đi theo biển màu cam “Đổi tuyến 6”, đừng ra ga nữa nhé."],
                ok: ["不客气，下次看清楚“换乘”和“出站”两个牌子就好了。", "You're welcome. Next time just tell 'Transfer' and 'Exit' apart.", "Không có gì, lần sau phân biệt rõ hai biển “Đổi tuyến” và “Ra ga” là được."],
                say: [["明白了，跟着橙色的牌子走。太感谢您了！", "Got it, follow the orange signs. Thank you so much!", "Hiểu rồi, đi theo biển màu cam. Cảm ơn anh nhiều lắm!", "polite"], ["好的，换乘6号线，我记住了。", "OK, transfer to Line 6, noted.", "Vâng, đổi sang tuyến 6, tôi nhớ rồi.", "direct"], ["哈哈，我刚才看到“出”字就走了。", "Ha, I just saw the word 出 and went.", "Haha, lúc nãy thấy chữ “出” là tôi đi luôn.", "colloquial"]],
                wrong: ["我要出去买一辆自行车。", "I'm going out to buy a bicycle.", "Tôi ra ngoài mua một chiếc xe đạp."],
              },
            ],
          },
          {
            npc: ["这位乘客，你要出站还是要换乘？", "Passenger, are you exiting or transferring?", "Hành khách ơi, bạn ra ga hay đổi tuyến?"],
            ok: ["哦，你刷卡出来了。没关系，我给你登记一下，从工作人员通道重新进入。", "Oh, you tapped out. That's OK; I'll note it down and you can go back in through the staff passage.", "À, bạn quẹt ra rồi. Không sao, tôi ghi lại, bạn vào lại qua lối nhân viên."],
            say: [["我要换乘，可是不小心出站了。", "I want to transfer, but I exited by mistake.", "Tôi muốn đổi tuyến, nhưng lỡ ra ga rồi.", "detailed"], ["换乘。请问我还能进去吗？", "Transfer. Can I still go back in?", "Đổi tuyến. Xin hỏi tôi còn vào được không?", "polite"], ["哎，我走错了，换乘通道在哪儿？", "Ah, I went the wrong way. Where's the transfer passage?", "Ôi, tôi đi nhầm, lối chuyển tuyến ở đâu?", "colloquial"]],
            more: [
              {
                npc: ["你刚才是几点出站的？我看一下记录。", "What time did you tap out? Let me check the record.", "Lúc nãy bạn ra ga lúc mấy giờ? Tôi xem lại dữ liệu."],
                ok: ["好，查到了，在十五分钟内，不用多付钱。请走这边。", "Found it; it's within fifteen minutes, so no extra charge. This way, please.", "Được, tra được rồi, trong vòng mười lăm phút, không phải trả thêm. Mời đi lối này."],
                say: [["大概三点二十，就两分钟前。", "About 3:20, just two minutes ago.", "Khoảng ba giờ hai mươi, mới hai phút trước.", "detailed"], ["刚刚，两分钟前。", "Just now, two minutes ago.", "Vừa nãy, hai phút trước.", "direct"], ["我用的是乘车码，您可以查一下吗？", "I used the ride QR code; could you check it?", "Tôi dùng mã QR đi tàu, anh kiểm tra giúp được không?", "polite"]],
                wrong: ["我昨天晚上十点出生的。", "I was born at ten last night.", "Tôi sinh lúc mười giờ tối qua."],
              },
            ],
          },
          {
            npc: ["需要帮忙吗？这里是出站口，换乘在里面。", "Need help? This is the exit; transfers are inside.", "Cần giúp không? Đây là cửa ra, đổi tuyến ở bên trong."],
            ok: ["别着急，你走工作人员通道进去，往左拐就是换乘通道。", "Don't worry. Go in through the staff passage and turn left for the transfer passage.", "Đừng vội, bạn vào qua lối nhân viên, rẽ trái là lối chuyển tuyến."],
            say: [["是的，我本来要换乘，结果走出来了。", "Yes, I meant to transfer but walked out.", "Vâng, tôi định đổi tuyến mà lại đi ra ngoài.", "detailed"], ["麻烦您，我怎么重新进站？", "Excuse me, how do I get back in?", "Phiền anh, làm sao tôi vào ga lại?", "polite"], ["我还要再刷一次卡吗？", "Do I tap again?", "Tôi có phải quẹt thẻ lần nữa không?", "direct"]],
            more: [
              {
                npc: ["从这边走，扶梯下去就是6号线。还有别的问题吗？", "This way; down the escalator is Line 6. Any other questions?", "Đi lối này, xuống thang cuốn là tuyến 6. Còn hỏi gì nữa không?"],
                ok: ["往东坝北方向，坐四站到团结湖。一路顺利！", "Towards Dongbabei, four stops to Tuanjiehu. Safe trip!", "Hướng Đông Bá Bắc, đi bốn trạm đến Đoàn Kết Hồ. Thượng lộ bình an!"],
                say: [["请问去三里屯坐哪个方向？", "Which direction for Sanlitun?", "Xin hỏi đến Tam Lý Đồn đi hướng nào?", "polite"], ["没有了，谢谢您！", "No, thank you!", "Không ạ, cảm ơn anh!", "direct"], ["三里屯在几号线啊？我有点晕了。", "Which line is Sanlitun on? I'm a bit lost.", "Tam Lý Đồn ở tuyến mấy vậy? Tôi hơi rối rồi.", "colloquial"]],
                wrong: ["您知道哪儿卖烤鸭吗？我想买十只。", "Know where to buy roast duck? I want ten.", "Anh biết ở đâu bán vịt quay không? Tôi muốn mua mười con."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["地铁临时延误", "A sudden metro delay", "Tàu điện bất ngờ bị trễ"],
        bg: "metro_platform_train",
        npc: ZHANG,
        mood: "surprised",
        hot: H("metro_platform_train", "screen", "doors", "clock", "seat"),
        keys: ["延误", "临时", "通知", "广播", "恢复", "耐心"],
        opts: [
          ["车停在隧道里了，广播说临时延误，我可能晚到十分钟。", "The train's stopped in the tunnel; the announcement says a temporary delay. I might be ten minutes late.", "Tàu dừng trong hầm rồi, loa nói tạm thời bị trễ, mình có thể đến muộn mười phút.", true, ["广播说… reports what the announcement said; 临时延误 = temporary delay.", "广播说… thuật lại lời loa phát thanh; 临时延误 = trễ tạm thời."]],
          ["广播让大家耐心等待，说很快恢复。", "The announcement asks everyone to wait patiently; it'll resume soon.", "Loa bảo mọi người kiên nhẫn chờ, sắp chạy lại."],
          ["地铁延误了，还没通知什么时候恢复。", "The metro's delayed; no word yet on when it resumes.", "Tàu bị trễ, chưa thông báo khi nào chạy lại."],
        ],
        wrong: [
          ["我在家里看电视，不想出门了。", "I'm watching TV at home and don't want to go out.", "Mình đang xem TV ở nhà, không muốn ra ngoài nữa."],
          ["列车开得太快了，我想下车跑步。", "The train is too fast; I want to get off and run.", "Tàu chạy nhanh quá, mình muốn xuống chạy bộ."],
        ],
        v: [
          {
            npc: ["喂？你到哪儿了？我已经到三里屯了。", "Hello? Where are you? I'm already at Sanlitun.", "Alo? Cậu đến đâu rồi? Mình đến Tam Lý Đồn rồi."],
            ok: ["啊？没事没事，北京地铁一般几分钟就恢复，你耐心等一下。", "What? Don't worry, Beijing's metro usually resumes in minutes. Be patient.", "Hả? Không sao không sao, tàu Bắc Kinh thường vài phút là chạy lại, cậu kiên nhẫn chút."],
            more: [
              {
                npc: ["要不我先去点菜？你想吃什么？", "Shall I go order first? What do you want to eat?", "Hay mình đi gọi món trước? Cậu muốn ăn gì?"],
                ok: ["好，我先点，你到了直接上楼。", "OK, I'll order; come straight upstairs when you get here.", "Được, mình gọi trước, cậu đến thì lên lầu luôn."],
                say: [["好啊，你先点吧，我不挑。", "Sure, go ahead and order, I'm not fussy.", "Được, cậu gọi trước đi, mình không kén.", "colloquial"], ["麻烦你先点，别点太辣的。", "Please order first; nothing too spicy.", "Phiền cậu gọi trước, đừng gọi món cay quá.", "polite"], ["你先点几个菜，我一恢复就过来。", "Order a few dishes; I'll come as soon as it moves.", "Cậu gọi vài món trước, tàu chạy lại là mình tới ngay.", "detailed"]],
                wrong: ["我想吃地铁。", "I want to eat the metro.", "Mình muốn ăn tàu điện."],
              },
            ],
          },
          {
            npc: ["我看新闻说6号线有问题，你没事吧？", "The news says something's wrong on Line 6. Are you OK?", "Mình xem tin thấy tuyến 6 có vấn đề, cậu không sao chứ?"],
            ok: ["那就好，安全第一。我在出口那家咖啡店等你。", "Good, safety first. I'll wait in the café by the exit.", "Vậy thì tốt, an toàn là trên hết. Mình đợi cậu ở quán cà phê cạnh cửa ra."],
            say: [["没事，车停在隧道里，广播说临时延误。", "I'm fine. The train's stopped in the tunnel; they say it's a temporary delay.", "Không sao, tàu dừng trong hầm, loa nói trễ tạm thời.", "detailed"], ["没事，就是要等一会儿。", "I'm fine, just have to wait a bit.", "Không sao, chỉ phải chờ một lúc.", "direct"], ["还好，广播让大家耐心等，很快恢复。", "It's OK; they're asking us to be patient, it'll resume soon.", "Ổn, loa bảo mọi người kiên nhẫn, sắp chạy lại.", "polite"]],
            more: [
              {
                npc: ["车动了吗？", "Is it moving?", "Tàu chạy chưa?"],
                ok: ["太好了！我把位置发给你，C口出来就能看到我。", "Great! I'll send you my location; you'll see me coming out of Exit C.", "Tốt quá! Mình gửi vị trí cho cậu, ra cửa C là thấy mình."],
                say: [["动了，广播说已经恢复运营了。", "Yes, they say service has resumed.", "Chạy rồi, loa nói đã hoạt động lại.", "detailed"], ["动了，再坐两站就到。", "Yes, two more stops.", "Chạy rồi, thêm hai trạm nữa là tới.", "direct"], ["终于动了！十分钟后见！", "Finally moving! See you in ten!", "Cuối cùng cũng chạy! Mười phút nữa gặp!", "colloquial"]],
                wrong: ["我的车是红色的。", "My car is red.", "Xe của mình màu đỏ."],
              },
            ],
          },
          {
            npc: ["怎么还没到？说好四点半的。", "Why aren't you here yet? We said half past four.", "Sao chưa đến? Hẹn bốn rưỡi mà."],
            ok: ["原来是这样，那没办法。别着急，我等你。", "Oh, I see. Can't be helped. Don't worry, I'll wait.", "Ra là vậy, đành chịu. Đừng vội, mình đợi."],
            say: [["不好意思，地铁临时延误了，我被困在隧道里。", "Sorry, there's a temporary delay; I'm stuck in the tunnel.", "Xin lỗi, tàu bị trễ đột xuất, mình bị kẹt trong hầm.", "polite"], ["地铁延误了，还没恢复。", "The metro's delayed; still not running.", "Tàu bị trễ, vẫn chưa chạy lại.", "direct"], ["广播刚通知说前方信号故障，要等几分钟。", "They just announced a signal fault ahead; a few minutes' wait.", "Loa vừa thông báo phía trước lỗi tín hiệu, phải chờ vài phút.", "detailed"]],
            more: [
              {
                npc: ["车厢里人多吗？你别太着急。", "Is the carriage crowded? Don't stress.", "Trong toa đông không? Cậu đừng sốt ruột quá."],
                ok: ["那就好，我们晚点见。", "Good, see you a bit later.", "Vậy thì tốt, lát gặp nhé."],
                say: [["还好，大家都很耐心。", "It's fine, everyone's patient.", "Cũng ổn, mọi người đều kiên nhẫn.", "direct"], ["有点挤，不过空调很凉快。", "A bit crowded, but the air-con's cool.", "Hơi chật, nhưng điều hòa mát lắm.", "detailed"], ["没事，我在听歌呢。", "No worries, I'm listening to music.", "Không sao, mình đang nghe nhạc.", "colloquial"]],
                wrong: ["车厢里有一只大象。", "There's an elephant in the carriage.", "Trong toa có một con voi."],
              },
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["终于到了三里屯", "Finally reaching Sanlitun", "Cuối cùng cũng đến Tam Lý Đồn"],
        bg: "shenzhen_office_exit",
        npc: ZHANG,
        hot: H("shenzhen_office_exit", "exit", "tower", "coffee", "bus"),
        keys: ["出口", "附近", "商场", "建议", "下次", "提前"],
        opts: [
          ["终于到了！下次我得提前出发，选不用换乘这么多的路线。", "Finally here! Next time I'll set off earlier and pick a route with fewer changes.", "Cuối cùng cũng đến! Lần sau mình phải đi sớm hơn, chọn lộ trình ít đổi tuyến hơn.", true, ["下次…得提前… = next time I must… earlier; a natural lesson-learned line.", "下次…得提前… = lần sau phải… sớm hơn; câu rút kinh nghiệm tự nhiên."]],
          ["你有什么建议？下次怎么走最快？", "Any suggestions? What's fastest next time?", "Cậu có gợi ý gì? Lần sau đi thế nào nhanh nhất?"],
          ["不好意思让你等了这么久！", "Sorry to keep you waiting so long!", "Xin lỗi để cậu đợi lâu thế!"],
        ],
        wrong: [
          ["我们去看熊猫吧，坐飞机去成都。", "Let's go see pandas: fly to Chengdu.", "Mình đi xem gấu trúc đi, bay đến Thành Đô."],
          ["这个出口是我家的厨房。", "This exit is my kitchen.", "Cửa ra này là bếp nhà mình."],
        ],
        v: [
          {
            npc: ["这儿这儿！你终于到了，路上挺折腾吧？", "Over here! You made it. Rough trip?", "Đây đây! Cậu đến rồi, đi đường vất vả lắm nhỉ?"],
            ok: ["我建议你下次在东大桥下车，从B口出来，走路五分钟，比团结湖近。", "Next time get off at Dongdaqiao, Exit B, a five-minute walk; closer than Tuanjiehu.", "Mình gợi ý lần sau xuống ở Đông Đại Kiều, ra cửa B, đi bộ năm phút, gần hơn Đoàn Kết Hồ."],
            more: [
              {
                npc: ["走吧，附近有个新开的商场，楼上有家云南菜不错。", "Come on, there's a new mall nearby with a good Yunnan place upstairs.", "Đi thôi, gần đây có trung tâm thương mại mới mở, trên lầu có quán món Vân Nam ngon."],
                ok: ["走！吃完我们去逛逛，三里屯晚上很热闹。", "Let's go! After dinner we'll wander; Sanlitun is lively at night.", "Đi! Ăn xong mình đi dạo, tối Tam Lý Đồn náo nhiệt lắm."],
                say: [["好啊，我饿坏了！", "Great, I'm starving!", "Hay quá, mình đói lả rồi!", "colloquial"], ["好，离这儿远吗？", "OK, is it far from here?", "Được, có xa đây không?", "direct"], ["太好了，我一直想吃云南菜。", "Brilliant, I've always wanted to try Yunnan food.", "Tuyệt, mình luôn muốn ăn món Vân Nam.", "warm"]],
                wrong: ["我刚吃了十碗饭，不饿。", "I just ate ten bowls of rice; not hungry.", "Mình vừa ăn mười bát cơm, không đói."],
              },
            ],
          },
          {
            npc: ["你从哪个出口出来的？我在A口等了半天！", "Which exit did you come out of? I've been waiting ages at Exit A!", "Cậu ra cửa nào thế? Mình đợi ở cửa A mãi!"],
            ok: ["没事没事，三里屯的出口确实容易搞混。下次提前说好出口就行。", "No worries, Sanlitun's exits really are confusing. Next time we'll agree on the exit in advance.", "Không sao không sao, cửa ra ở Tam Lý Đồn đúng là dễ nhầm. Lần sau hẹn trước cửa nào là được."],
            say: [["我从C口出来了，不好意思！", "I came out of Exit C, sorry!", "Mình ra cửa C, xin lỗi nhé!", "polite"], ["C口。我走错出口了。", "Exit C. I took the wrong exit.", "Cửa C. Mình ra nhầm cửa.", "direct"], ["导航让我走C口，我就跟着走了。", "The navigation told me Exit C, so I followed it.", "Chỉ đường bảo ra cửa C, mình cứ thế đi theo.", "detailed"]],
            more: [
              {
                npc: ["下次来，你还坐地铁吗？", "Next time, will you still take the metro?", "Lần sau đến, cậu vẫn đi tàu điện chứ?"],
                ok: ["对，提前看好出口，就不会走冤枉路了。", "Right, check the exit in advance and you won't walk in circles.", "Đúng, xem trước cửa ra thì sẽ không đi lòng vòng."],
                say: [["坐，不过我会提前查好路线和出口。", "Yes, but I'll check the route and exit beforehand.", "Đi chứ, nhưng mình sẽ tra trước lộ trình và cửa ra.", "detailed"], ["还坐地铁，比打车准时。", "Still the metro; more punctual than a car.", "Vẫn đi tàu, đúng giờ hơn gọi xe.", "direct"], ["坐啊，你给我推荐一下最好的线路呗。", "Sure, recommend me the best line.", "Đi chứ, cậu gợi ý mình tuyến tốt nhất đi.", "colloquial"]],
                wrong: ["下次我骑马来。", "Next time I'll come on horseback.", "Lần sau mình cưỡi ngựa đến."],
              },
            ],
          },
          {
            npc: ["欢迎来到三里屯！感觉怎么样？北京地铁难不难？", "Welcome to Sanlitun! How was it? Is the Beijing metro hard?", "Chào mừng đến Tam Lý Đồn! Cảm giác thế nào? Tàu Bắc Kinh có khó không?"],
            ok: ["我建议你下次用高德的“少换乘”模式，会轻松很多。", "Next time try Amap's 'fewer transfers' mode; much easier.", "Lần sau cậu dùng chế độ “ít đổi tuyến” của Amap, sẽ nhẹ nhàng hơn nhiều."],
            say: [["有点难，换乘太多了，你有什么建议？", "A bit hard, too many transfers. Any advice?", "Hơi khó, đổi tuyến nhiều quá, cậu có gợi ý gì không?", "polite"], ["不难，就是路线有点复杂。", "Not hard, just a complicated route.", "Không khó, chỉ là lộ trình hơi rắc rối.", "direct"], ["累死了，下次我要提前一个小时出发。", "Exhausting; next time I'll leave an hour earlier.", "Mệt chết mất, lần sau mình phải đi sớm một tiếng.", "colloquial"]],
            more: [
              {
                npc: ["附近好吃的多，你想吃什么？我请客！", "Lots of good food around here. What do you fancy? My treat!", "Quanh đây nhiều đồ ngon, cậu muốn ăn gì? Mình mời!"],
                ok: ["没问题，就去那家，走路两分钟。", "No problem, that place; two minutes' walk.", "Không vấn đề, đi quán đó, đi bộ hai phút."],
                say: [["我想吃北京烤鸭！", "I'd like Peking duck!", "Mình muốn ăn vịt quay Bắc Kinh!", "direct"], ["你选吧，附近哪家最有名？", "You choose. Which is the most famous place around?", "Cậu chọn đi, quanh đây quán nào nổi tiếng nhất?", "polite"], ["谢谢！我想试试北京的炸酱面。", "Thanks! I'd like to try Beijing zhajiang noodles.", "Cảm ơn! Mình muốn thử mì tương đen Bắc Kinh.", "detailed"]],
                wrong: ["我想吃一张地铁票。", "I want to eat a metro ticket.", "Mình muốn ăn một vé tàu."],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["司机找不到我", "A DiDi Driver Cannot Find Me", "Tài xế không tìm thấy tôi"],
    summary: ["A rainy Friday evening in Hangzhou: surge prices, the wrong side of a huge office park, a reroute in the storm and an umbrella left on the back seat.", "Tối thứ Sáu mưa ở Hàng Châu: giá tăng, đứng nhầm phía khu văn phòng rộng, xe đổi đường trong bão và chiếc ô bỏ quên ở ghế sau."],
    events: [
      {
        id: "e1",
        title: ["下班高峰打车", "Booking during rush hour", "Gọi xe giờ tan tầm"],
        bg: "rainy_hangzhou_street",
        npc: XIAOLI,
        rush: true,
        hot: H("rainy_hangzhou_street", "store", "umbrella", "lamp", "tower"),
        keys: ["下班高峰", "预估价格", "等待时间", "接单", "附近", "上车地点"],
        prop: { type: "didi_ride_app", prompt: ["Compare the waits and fares, then pin a pickup point.", "So sánh thời gian chờ và giá, rồi ghim điểm đón."], ctx: { pickups: "hangzhou_rush" } },
        opts: [
          ["我把上车地点改到{items}了，等待时间短一点。", "I moved the pickup to {items}; the wait is shorter.", "Mình đổi điểm đón sang {items} rồi, thời gian chờ ngắn hơn.", true, ["改到… = move it to…; 等待时间 = waiting time.", "改到… = đổi sang…; 等待时间 = thời gian chờ."]],
          ["预估价格四十多，比平时贵了一倍。", "The estimate is over forty, double the usual.", "Giá dự kiến hơn bốn mươi, đắt gấp đôi bình thường."],
          ["附近没有司机接单，怎么办？", "No nearby driver is taking the order. What now?", "Gần đây không có tài xế nhận chuyến, làm sao bây giờ?"],
        ],
        wrong: [
          ["我们去游泳吧，反正已经湿了。", "Let's go swimming; we're wet anyway.", "Mình đi bơi đi, dù sao cũng ướt rồi."],
          ["我想给司机买一个生日蛋糕。", "I want to buy the driver a birthday cake.", "Mình muốn mua bánh sinh nhật cho tài xế."],
        ],
        v: [
          {
            npc: ["下这么大雨，又是下班高峰，打车估计要等很久。", "Pouring rain at rush hour; a car will take ages.", "Mưa to thế này, lại giờ tan tầm, gọi xe chắc phải đợi lâu."],
            ok: ["聪明！写字楼门口人太多，司机根本开不进来。", "Smart! The lobby is packed; drivers can't even get in.", "Thông minh! Cửa tòa nhà đông quá, tài xế không vào được."],
            more: [
              {
                npc: ["接单了吗？现在动态调价，价格可能会更高。", "Has anyone taken it? With surge pricing it might get pricier.", "Có ai nhận chưa? Giờ đang tăng giá, có khi còn đắt hơn."],
                ok: ["王师傅？好巧！你在成都也坐过他的车吧？", "Master Wang? What a coincidence! Didn't you ride with him in Chengdu?", "Bác Vương à? Trùng hợp thế! Cậu từng đi xe bác ấy ở Thành Đô mà nhỉ?"],
                say: [["接单了！是王师傅，预计九分钟到。", "Taken! It's Master Wang, about nine minutes.", "Có người nhận rồi! Là bác Vương, khoảng chín phút nữa đến.", "detailed"], ["接了，贵就贵吧，下雨天没办法。", "Taken. Pricey, but that's rainy days.", "Nhận rồi, đắt thì đắt, trời mưa đành chịu.", "colloquial"], ["刚接单，我们去便利店门口等吧。", "Just taken. Let's wait outside the convenience store.", "Vừa nhận, mình ra trước cửa hàng tiện lợi đợi đi.", "direct"]],
                wrong: ["我们走路回家吧，只要三个小时。", "Let's walk home; it's only three hours.", "Mình đi bộ về đi, chỉ mất ba tiếng."],
              },
            ],
          },
          {
            npc: ["你也要打车吗？我看了一下，前面排了二十多个人。", "Getting a car too? I checked: over twenty people ahead.", "Cậu cũng gọi xe à? Mình xem rồi, phía trước có hơn hai mươi người xếp hàng."],
            ok: ["对，人少的地方好接单，司机也好找。", "Right: fewer people means a quicker pickup and easier for the driver.", "Đúng, chỗ vắng dễ có người nhận, tài xế cũng dễ tìm."],
            say: [["我选了{items}上车，那边人少。", "I picked {items} to get in; fewer people there.", "Mình chọn lên xe ở {items}, bên đó vắng.", "detailed"], ["预估价格好贵啊，四十多块！", "The estimate's so expensive, over forty!", "Giá dự kiến đắt quá, hơn bốn mươi tệ!", "colloquial"], ["我叫了，但是还没有司机接单。", "I've booked, but no driver yet.", "Mình gọi rồi nhưng chưa có tài xế nhận.", "direct"]],
            more: [
              {
                npc: ["你要不要跟我拼车？我们顺路。", "Want to share a ride with me? We're going the same way.", "Cậu có muốn đi chung với mình không? Mình cùng đường."],
                ok: ["好，那我们一起走，车费平分。", "OK, let's go together and split the fare.", "Được, vậy mình đi cùng, chia đôi tiền xe."],
                say: [["好啊，一起走更便宜。", "Sure, it's cheaper together.", "Được thôi, đi chung rẻ hơn.", "colloquial"], ["太好了，谢谢你！车费我们一人一半。", "Great, thanks! We'll split it half and half.", "Tốt quá, cảm ơn cậu! Tiền xe mỗi người một nửa.", "polite"], ["可以，我先到，你后下车。", "OK, I get off first, then you.", "Được, mình xuống trước, cậu xuống sau.", "direct"]],
                wrong: ["我不跟你说话了。", "I'm not talking to you anymore.", "Mình không nói chuyện với cậu nữa."],
              },
            ],
          },
          {
            npc: ["雨太大了！你叫到车了吗？", "This rain is crazy! Got a car?", "Mưa to quá! Cậu gọi được xe chưa?"],
            ok: ["好办法。高峰期就是这样，上车地点选好很重要。", "Good idea. That's rush hour; choosing the pickup point matters.", "Cách hay. Giờ cao điểm là vậy, chọn điểm đón rất quan trọng."],
            say: [["我在叫，上车地点改成了{items}。", "I'm booking; I changed the pickup to {items}.", "Mình đang gọi, đổi điểm đón thành {items}.", "detailed"], ["还没有，等待时间要十八分钟。", "Not yet; the wait is eighteen minutes.", "Chưa, thời gian chờ mất mười tám phút.", "direct"], ["哎，下班高峰，没人接单啊。", "Ugh, rush hour; nobody's accepting.", "Ôi, giờ tan tầm, chẳng ai nhận chuyến.", "colloquial"]],
            more: [
              {
                npc: ["有人接了吗？我的已经来了，先走啦！", "Anyone taken it? Mine's here, I'm off!", "Có ai nhận chưa? Xe mình đến rồi, mình đi trước nhé!"],
                ok: ["那就好，路上小心，到家发个消息！", "Good, be careful on the way, message me when you're home!", "Vậy thì tốt, đi đường cẩn thận, về nhà nhắn mình nhé!"],
                say: [["接了，王师傅九分钟到。你先走吧！", "Taken, Master Wang in nine minutes. You go!", "Nhận rồi, bác Vương chín phút nữa đến. Cậu đi trước đi!", "detailed"], ["刚接单，你路上小心！", "Just taken. Take care!", "Vừa nhận, cậu đi cẩn thận!", "warm"], ["好，明天见！", "OK, see you tomorrow!", "Được, mai gặp!", "direct"]],
                wrong: ["你的车是我的。", "Your car is mine.", "Xe cậu là của mình."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["上车地点搞错了", "Confusing pickup locations", "Nhầm điểm đón"],
        bg: "rainy_hangzhou_street",
        npc: WANG,
        hot: H("rainy_hangzhou_street", "store", "plate", "lamp", "puddle"),
        keys: ["对面", "出口", "便利店", "定位", "附近", "确认"],
        opts: [
          ["师傅，我在东门的便利店门口，您的定位好像在对面。", "Master, I'm outside the convenience store at the east gate; your location seems to be opposite.", "Bác ơi, cháu ở trước cửa hàng tiện lợi cổng Đông, định vị của bác hình như ở phía đối diện.", true, ["好像在对面 = seems to be opposite; softens the correction.", "好像在对面 = hình như ở đối diện; làm lời đính chính nhẹ nhàng hơn."]],
          ["我确认一下，您在南门还是东门？", "Let me confirm: are you at the south gate or the east gate?", "Cháu xác nhận một chút, bác ở cổng Nam hay cổng Đông?"],
          ["我从这个出口出去，往您那边走吧。", "I'll go out this exit and walk towards you.", "Cháu ra lối này, đi về phía bác nhé."],
        ],
        wrong: [
          ["师傅，您能帮我买杯奶茶吗？", "Master, could you buy me a milk tea?", "Bác ơi, bác mua giúp cháu ly trà sữa được không?"],
          ["我在北京，您快来吧。", "I'm in Beijing, come quickly.", "Cháu ở Bắc Kinh, bác đến nhanh nhé."],
        ],
        v: [
          {
            npc: ["喂，是你叫的车吧？我到了，你在哪儿呢？这个园区好大啊！", "Hello, you booked? I'm here. Where are you? This park is huge!", "Alo, cháu gọi xe phải không? Bác đến rồi, cháu ở đâu? Khu này rộng quá!"],
            ok: ["哎呀，导航带我到南门了。你别动，我绕过来，五分钟。", "Oh, the navigation took me to the south gate. Stay put; I'll drive round, five minutes.", "Ôi, chỉ đường đưa bác đến cổng Nam. Cháu đứng yên đó, bác vòng qua, năm phút."],
            more: [
              {
                npc: ["我到东门了，便利店旁边有好几辆车，你看哪辆是我的？", "I'm at the east gate. There are several cars by the store; which is mine?", "Bác đến cổng Đông rồi, cạnh cửa hàng có mấy chiếc xe, cháu xem chiếc nào là của bác?"],
                ok: ["对对对，就是我！快上车，别淋湿了。", "Yes, that's me! Get in quick, don't get soaked.", "Đúng đúng, là bác! Lên xe nhanh, kẻo ướt."],
                say: [["我看到了，车牌浙A开头，打着双闪的那辆。", "I see it, the plate starting 浙A, with hazards on.", "Cháu thấy rồi, biển số bắt đầu 浙A, đang bật đèn khẩn cấp.", "detailed"], ["我看到您了，我过来！", "I see you, coming over!", "Cháu thấy bác rồi, cháu qua!", "direct"], ["是白色那辆吗？我向您招手。", "The white one? I'm waving at you.", "Là chiếc trắng à? Cháu đang vẫy bác.", "polite"]],
                wrong: ["我看到了一条鱼在开车。", "I see a fish driving.", "Cháu thấy một con cá đang lái xe."],
              },
            ],
          },
          {
            npc: ["我在南门等了五分钟了，你还没出来吗？", "I've waited five minutes at the south gate. Not out yet?", "Bác đợi ở cổng Nam năm phút rồi, cháu chưa ra à?"],
            ok: ["东门啊？好好，我掉头过去，你在便利店门口等着。", "East gate? OK, I'll turn round; wait outside the convenience store.", "Cổng Đông à? Được được, bác quay đầu qua, cháu đợi trước cửa hàng tiện lợi."],
            say: [["不好意思，师傅，我在东门，定位可能错了。", "Sorry, master, I'm at the east gate; the location must be wrong.", "Xin lỗi bác, cháu ở cổng Đông, chắc định vị sai.", "polite"], ["我在东门便利店这儿。", "I'm here by the store at the east gate.", "Cháu ở chỗ cửa hàng tiện lợi cổng Đông.", "direct"], ["南门？我在对面呢，园区另一头。", "South gate? I'm opposite, the other end of the park.", "Cổng Nam? Cháu ở phía đối diện, đầu kia khu này.", "detailed"]],
            more: [
              {
                npc: ["要不你走到路口？那边好停车。", "Or walk to the intersection? Easier to stop there.", "Hay cháu đi ra ngã tư? Bên đó dễ đỗ."],
                ok: ["没事，你就在便利店等，我马上到。", "No, wait at the store, I'll be right there.", "Không sao, cháu cứ đợi ở cửa hàng, bác đến ngay."],
                say: [["雨太大了，我没带伞，可以在便利店等吗？", "It's pouring and I've no umbrella. Can I wait at the store?", "Mưa to quá, cháu không mang ô, đợi ở cửa hàng được không ạ?", "detailed"], ["好的，我走到路口等您。", "OK, I'll walk to the intersection.", "Vâng, cháu ra ngã tư đợi bác.", "polite"], ["行，我过去。", "Fine, I'll go.", "Được, cháu qua đó.", "direct"]],
                wrong: ["我要在路口唱歌。", "I'm going to sing at the intersection.", "Cháu muốn hát ở ngã tư."],
              },
            ],
          },
          {
            npc: ["喂，你好，滴滴的。你是在写字楼出口吗？我没看到人。", "Hello, DiDi here. Are you at the office exit? I don't see anyone.", "Alo, chào cháu, DiDi đây. Cháu ở cửa ra tòa nhà à? Bác không thấy ai."],
            ok: ["哦，明白了，东门便利店。我开个导航，三分钟到。", "Oh, got it: the east-gate convenience store. Let me navigate; three minutes.", "À, hiểu rồi, cửa hàng tiện lợi cổng Đông. Bác bật chỉ đường, ba phút tới."],
            say: [["我在东门，便利店门口，不在写字楼出口。", "I'm at the east gate, outside the store, not the office exit.", "Cháu ở cổng Đông, trước cửa hàng tiện lợi, không phải cửa ra tòa nhà.", "detailed"], ["师傅，您能确认一下定位吗？我在东门。", "Master, could you confirm the location? I'm at the east gate.", "Bác ơi, bác xác nhận định vị giúp cháu được không? Cháu ở cổng Đông.", "polite"], ["我在对面，便利店这边！", "I'm opposite, by the store!", "Cháu ở đối diện, phía cửa hàng tiện lợi!", "colloquial"]],
            more: [
              {
                npc: ["好，我看到便利店了。你穿什么颜色的衣服？", "OK, I see the store. What colour are you wearing?", "Được, bác thấy cửa hàng rồi. Cháu mặc áo màu gì?"],
                ok: ["看到你了！我停在你左边。", "I see you! I'm stopping on your left.", "Thấy cháu rồi! Bác đỗ bên trái cháu."],
                say: [["我穿黑色外套，拿着手机。", "A black jacket, holding my phone.", "Cháu mặc áo khoác đen, cầm điện thoại.", "direct"], ["黑色外套，背着一个蓝色的包。", "Black jacket, a blue bag on my back.", "Áo khoác đen, đeo một cái túi màu xanh.", "detailed"], ["我在向您招手呢！", "I'm waving at you!", "Cháu đang vẫy bác đây!", "colloquial"]],
                wrong: ["我穿的是一辆车。", "I'm wearing a car.", "Cháu đang mặc một chiếc xe."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["司机换了一条路", "An unexpected route change", "Tài xế đổi đường"],
        bg: "didi_car_interior",
        npc: WANG,
        hot: H("didi_car_interior", "nav", "window", "wheel", "belt"),
        keys: ["暴雨", "堵车", "绕路", "路线", "节省时间", "预计到达"],
        opts: [
          ["师傅，导航显示换路线了，预计到达时间是几点？", "Master, the navigation shows a new route. What's the new ETA?", "Bác ơi, chỉ đường báo đổi lộ trình, dự kiến mấy giờ đến ạ?", true, ["预计到达 = expected arrival; ask for it when the route changes.", "预计到达 = dự kiến đến nơi; nên hỏi khi lộ trình thay đổi."]],
          ["绕路的话会多收钱吗？", "If we take a detour, will it cost more?", "Nếu đi vòng thì có tính thêm tiền không?"],
          ["您觉得这条路能节省时间吗？", "Do you think this road saves time?", "Bác thấy đường này có tiết kiệm thời gian không?"],
        ],
        wrong: [
          ["师傅，我们停下来钓鱼吧。", "Master, let's stop and go fishing.", "Bác ơi, mình dừng lại câu cá đi."],
          ["暴雨很好喝。", "The rainstorm is tasty to drink.", "Mưa bão uống ngon lắm."],
        ],
        v: [
          {
            npc: ["前面暴雨积水，堵死了。我换条路，绕一点，但是快。", "There's flooding ahead, totally jammed. I'll take another road, a bit longer but faster.", "Phía trước mưa ngập, kẹt cứng. Bác đổi đường, vòng một chút nhưng nhanh."],
            ok: ["七点二十左右，比原来那条路节省十几分钟。", "About 7:20, ten-odd minutes faster than the original road.", "Khoảng bảy giờ hai mươi, nhanh hơn đường cũ mười mấy phút."],
            more: [
              {
                npc: ["这条路多两公里，车费可能多几块，你放心，我不会乱收的。", "This road is two km longer, a few yuan more; don't worry, I won't overcharge.", "Đường này dài thêm hai cây, tiền xe có thể thêm vài tệ, cháu yên tâm, bác không tính bừa đâu."],
                ok: ["哈哈，是啊，开了十年车，杭州的路都在我脑子里。", "Ha, yes, ten years driving; all of Hangzhou's roads are in my head.", "Haha, đúng vậy, lái mười năm rồi, đường Hàng Châu đều nằm trong đầu bác."],
                say: [["没关系，多几块钱能早到就好。", "That's fine; a few more yuan to arrive earlier is worth it.", "Không sao, thêm vài tệ mà đến sớm là được.", "detailed"], ["好的，我相信您。", "OK, I trust you.", "Vâng, cháu tin bác.", "polite"], ["您对杭州的路真熟啊！", "You really know Hangzhou's roads!", "Bác rành đường Hàng Châu thật!", "warm"]],
                wrong: ["我想多付一百块，给您买伞。", "I'll pay a hundred extra to buy you an umbrella.", "Cháu muốn trả thêm một trăm tệ mua ô cho bác."],
              },
            ],
          },
          {
            npc: ["这雨下得太大了，高架都堵了。", "This rain's so heavy, even the elevated road is jammed.", "Mưa to quá, đường trên cao cũng kẹt rồi."],
            ok: ["我走小路，绕一下，预计七点二十到，能节省不少时间。", "I'll take back streets, a small detour; about 7:20, saves a good bit of time.", "Bác đi đường nhỏ, vòng một chút, dự kiến bảy giờ hai mươi tới, tiết kiệm khá nhiều thời gian."],
            say: [["那我们换条路线吧？大概几点能到？", "Shall we switch routes? Roughly when do we arrive?", "Vậy mình đổi lộ trình đi? Khoảng mấy giờ tới ạ?", "polite"], ["绕路会不会更贵？", "Will a detour cost more?", "Đi vòng có đắt hơn không?", "direct"], ["您看哪条路能节省时间就走哪条。", "Take whichever road saves time.", "Bác thấy đường nào tiết kiệm thời gian thì đi đường đó.", "detailed"]],
            more: [
              {
                npc: ["你看导航上，红色都是堵车的地方。", "Look at the navigation: red is where it's jammed.", "Cháu xem chỉ đường, chỗ màu đỏ là chỗ kẹt xe."],
                ok: ["对，所以我们从这儿拐，避开了。", "Right, so we turn here and avoid it.", "Đúng, nên mình rẽ ở đây, tránh được."],
                say: [["哇，前面一大片都是红的！", "Wow, the whole stretch ahead is red!", "Oa, cả đoạn phía trước toàn màu đỏ!", "colloquial"], ["原来新路线是绿色的，不堵。", "Oh, the new route's green, no jam.", "Ra là lộ trình mới màu xanh, không kẹt.", "detailed"], ["我看到了，换路是对的。", "I see. Switching was right.", "Cháu thấy rồi, đổi đường là đúng.", "direct"]],
                wrong: ["红色是西瓜的意思。", "Red means watermelon.", "Màu đỏ nghĩa là dưa hấu."],
              },
            ],
          },
          {
            npc: ["坐稳了啊，我们得绕一下，前面路口淹水了。", "Hold on, we have to detour; the intersection ahead is flooded.", "Ngồi vững nhé, mình phải đi vòng, ngã tư phía trước ngập rồi."],
            ok: ["别担心，不会多绕，导航算过了，还能节省时间。", "Don't worry, it's not much longer; the navigation says it even saves time.", "Đừng lo, không vòng nhiều đâu, chỉ đường tính rồi, còn tiết kiệm thời gian."],
            say: [["好的，那预计几点能到？", "OK, so what's the ETA?", "Vâng, vậy dự kiến mấy giờ tới ạ?", "polite"], ["绕路的话多远？", "How much further is the detour?", "Đi vòng xa thêm bao nhiêu?", "direct"], ["淹水了？那安全第一，您慢慢开。", "Flooded? Safety first; take it slow.", "Ngập à? An toàn là trên hết, bác cứ đi chậm.", "warm"]],
            more: [
              {
                npc: ["你急不急？家里有人等你吧？", "Are you in a hurry? Someone waiting at home?", "Cháu có vội không? Ở nhà có ai đợi không?"],
                ok: ["那就好，安全到家最重要。", "Good, getting home safe is what matters.", "Vậy thì tốt, về nhà an toàn là quan trọng nhất."],
                say: [["不急，我一个人住。", "No rush, I live alone.", "Không vội, cháu ở một mình.", "direct"], ["不太急，我跟室友说了会晚点。", "Not really, I told my flatmate I'd be late.", "Không vội lắm, cháu báo bạn cùng phòng sẽ về muộn.", "detailed"], ["不着急，您慢慢开就行。", "No hurry, take your time.", "Không vội, bác cứ từ từ.", "polite"]],
                wrong: ["我家有一百只猫在等饭。", "A hundred cats are waiting for dinner at my place.", "Nhà cháu có một trăm con mèo đang đợi cơm."],
              },
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["忘记拿东西了", "Reporting a forgotten item", "Quên đồ trên xe"],
        bg: "rainy_hangzhou_street",
        npc: SUPPORT,
        mood: "surprised",
        hot: H("rainy_hangzhou_street", "umbrella", "plate", "store", "puddle"),
        keys: ["忘记", "落在车上", "联系", "归还", "失物", "麻烦"],
        opts: [
          ["你好，我刚才下车的时候把雨伞落在车上了，能帮我联系司机吗？", "Hello, I left my umbrella in the car just now. Could you contact the driver?", "Chào chị, lúc nãy xuống xe tôi để quên ô trên xe, chị liên hệ tài xế giúp được không?", true, ["落在车上 = left (something) in the car; the key phrase for lost items.", "落在车上 = để quên trên xe; cụm từ chính khi báo mất đồ."]],
          ["麻烦你，我想申请归还失物。", "Excuse me, I'd like to request the return of a lost item.", "Phiền chị, tôi muốn yêu cầu trả lại đồ thất lạc."],
          ["我忘记拿雨伞了，是一把蓝色的伞。", "I forgot my umbrella, a blue one.", "Tôi quên lấy ô, một cái ô màu xanh."],
        ],
        wrong: [
          ["你好，我想换一个新手机号。", "Hello, I'd like a new phone number.", "Chào chị, tôi muốn đổi số điện thoại mới."],
          ["请问雨伞多少钱一斤？", "How much is an umbrella per jin?", "Xin hỏi ô bao nhiêu tiền một cân?"],
        ],
        v: [
          {
            npc: ["您好，滴滴客服，请问有什么可以帮您？", "Hello, DiDi customer service. How can I help?", "Xin chào, tổng đài DiDi xin nghe, tôi có thể giúp gì ạ?"],
            ok: ["好的，我看到您的订单了，是王师傅的车。我现在帮您联系司机。", "OK, I see your order, Master Wang's car. I'll contact the driver now.", "Vâng, tôi thấy đơn của anh/chị rồi, là xe của bác Vương. Tôi liên hệ tài xế ngay."],
            more: [
              {
                npc: ["司机说找到了。归还的话，他可以送过来，需要付一点空驶费，您看可以吗？", "The driver found it. He can bring it back for a small empty-run fee. Is that OK?", "Tài xế nói tìm thấy rồi. Nếu trả lại, bác ấy có thể mang đến, cần trả chút phí chạy xe không, anh/chị thấy được không?"],
                ok: ["好的，司机大概二十分钟到，请您保持电话畅通。", "OK, the driver will be there in about twenty minutes; keep your phone on.", "Vâng, tài xế khoảng hai mươi phút nữa đến, anh/chị giữ máy nhé."],
                say: [["可以，麻烦送到我下车的地方。", "Fine, please bring it to where I got out.", "Được, phiền mang đến chỗ tôi xuống xe.", "polite"], ["多少钱？", "How much?", "Bao nhiêu tiền?", "direct"], ["没问题，这把伞对我很重要，谢谢！", "No problem, this umbrella matters to me. Thank you!", "Không vấn đề, chiếc ô này quan trọng với tôi, cảm ơn!", "warm"]],
                wrong: ["不用了，我把车买下来吧。", "Never mind, I'll just buy the car.", "Thôi khỏi, tôi mua luôn cái xe."],
              },
            ],
          },
          {
            npc: ["您好，这里是滴滴客服。您的问题是关于哪一个订单？", "Hello, DiDi support. Which order is this about?", "Xin chào, đây là tổng đài DiDi. Vấn đề của anh/chị liên quan đến đơn nào ạ?"],
            ok: ["明白，物品落在车上了。我帮您联系司机确认一下。", "Understood, an item left in the car. I'll contact the driver to check.", "Đã rõ, đồ để quên trên xe. Tôi liên hệ tài xế để xác nhận."],
            say: [["刚才七点二十的那单，我的雨伞落在车上了。", "The 7:20 trip just now; I left my umbrella in the car.", "Chuyến bảy giờ hai mươi lúc nãy, tôi để quên ô trên xe.", "detailed"], ["最近的一单，我忘记拿东西了。", "The latest trip; I forgot something.", "Chuyến gần nhất, tôi quên lấy đồ.", "direct"], ["麻烦您查一下最近那单，我有失物。", "Please check the latest order; I lost something.", "Phiền chị kiểm tra đơn gần nhất, tôi có đồ thất lạc.", "polite"]],
            more: [
              {
                npc: ["请问雨伞是什么颜色的？放在哪个位置？", "What colour is the umbrella, and where was it?", "Xin hỏi ô màu gì? Để ở vị trí nào ạ?"],
                ok: ["好的，已经记录。司机确认后会给您打电话。", "OK, noted. The driver will call you once he confirms.", "Vâng, đã ghi lại. Tài xế xác nhận xong sẽ gọi cho anh/chị."],
                say: [["蓝色的，放在后座右边。", "Blue, on the right of the back seat.", "Màu xanh, để bên phải ghế sau.", "direct"], ["一把蓝色的折叠伞，应该在后座下面。", "A blue folding umbrella, probably under the back seat.", "Một cái ô gấp màu xanh, chắc ở dưới ghế sau.", "detailed"], ["蓝色的，麻烦您了！", "Blue. Thanks so much!", "Màu xanh, phiền chị nhé!", "polite"]],
                wrong: ["它是一只小狗。", "It's a puppy.", "Nó là một con chó con."],
              },
            ],
          },
          {
            npc: ["您好，请问是要反馈失物吗？", "Hello, are you reporting a lost item?", "Xin chào, anh/chị muốn báo đồ thất lạc ạ?"],
            ok: ["没关系，很多乘客雨天都会忘记拿伞。我们马上联系司机。", "No problem, lots of riders forget umbrellas on rainy days. We'll contact the driver now.", "Không sao, ngày mưa nhiều khách quên ô lắm. Chúng tôi liên hệ tài xế ngay."],
            say: [["对，我把伞落在车上了，麻烦联系一下司机。", "Yes, I left my umbrella in the car. Please contact the driver.", "Vâng, tôi để quên ô trên xe, phiền liên hệ tài xế giúp.", "polite"], ["是的，我忘记拿雨伞了。", "Yes, I forgot my umbrella.", "Vâng, tôi quên lấy ô.", "direct"], ["对，雨太大，下车太急，伞没拿。", "Yes, it was pouring and I rushed out without it.", "Vâng, mưa to quá, xuống xe vội nên quên ô.", "detailed"]],
            more: [
              {
                npc: ["司机说伞在车上。您希望怎么归还？", "The driver says it's in the car. How would you like it returned?", "Tài xế nói ô ở trên xe. Anh/chị muốn nhận lại thế nào?"],
                ok: ["好的，已经帮您安排。祝您生活愉快！", "OK, it's arranged. Have a nice day!", "Vâng, đã sắp xếp cho anh/chị. Chúc anh/chị vui vẻ!"],
                say: [["明天我在公司，能送到公司吗？", "I'm at the office tomorrow. Can it be sent there?", "Mai tôi ở công ty, gửi đến công ty được không?", "detailed"], ["送到我家吧，地址和刚才一样。", "To my home; same address as before.", "Gửi về nhà tôi, địa chỉ như lúc nãy.", "direct"], ["麻烦您安排一下，什么时候都可以。", "Please arrange it; any time is fine.", "Phiền chị sắp xếp giúp, lúc nào cũng được.", "polite"]],
                wrong: ["把伞送到月亮上吧。", "Send the umbrella to the moon.", "Gửi ô lên mặt trăng đi."],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["去机场赶飞机", "Traveling to the Airport", "Ra sân bay kịp chuyến bay"],
    summary: ["Early morning in Guangzhou: metro or DiDi with heavy bags, a driver cancels at the last minute, and you find your check-in island at Baiyun.", "Sáng sớm ở Quảng Châu: tàu điện hay DiDi khi mang hành lý nặng, tài xế hủy chuyến phút chót, và bạn tìm đúng quầy làm thủ tục ở Bạch Vân."],
    events: [
      {
        id: "e1",
        title: ["坐地铁还是打车", "Metro or DiDi?", "Đi tàu hay gọi xe?"],
        bg: "chengdu_didi_pickup",
        npc: ZHANG,
        hot: H("chengdu_didi_pickup", "phone", "pin", "door", "plate"),
        keys: ["航班", "机场", "行李", "出发", "费用", "准时"],
        prop: { type: "amap_route_planner", prompt: ["Compare the metro and a DiDi to the airport, then choose.", "So sánh tàu điện và DiDi ra sân bay, rồi chọn."], ctx: { routes: "guangzhou_airport" } },
        opts: [
          ["我航班八点半，行李又多，所以决定{items}。", "My flight is at 8:30 and I've lots of luggage, so I've decided to {items}.", "Chuyến bay của mình tám rưỡi, hành lý lại nhiều, nên mình quyết định {items}.", true, ["…所以决定… gives your reason, then the decision.", "…所以决定… nêu lý do rồi đến quyết định."]],
          ["打车费用高一点，但是能准时到机场。", "A car costs more but gets me to the airport on time.", "Gọi xe đắt hơn chút nhưng đến sân bay đúng giờ."],
          ["地铁便宜，可是带两个行李箱换乘太累了。", "The metro's cheap, but transferring with two suitcases is exhausting.", "Tàu điện rẻ, nhưng mang hai va li đổi tuyến mệt lắm."],
        ],
        wrong: [
          ["我想游泳去机场。", "I want to swim to the airport.", "Mình muốn bơi ra sân bay."],
          ["我的航班是一份炒饭。", "My flight is a plate of fried rice.", "Chuyến bay của mình là một đĩa cơm chiên."],
        ],
        v: [
          {
            npc: ["喂，这么早？你几点的航班？打算怎么去机场？", "Hey, so early? What time's your flight? How are you getting to the airport?", "Alo, sớm thế? Chuyến bay mấy giờ? Định ra sân bay thế nào?"],
            ok: ["有道理，早上路上不堵，打车四十分钟。要是坐地铁，记得机场线首班车六点。", "Makes sense; no traffic early, forty minutes by car. If you take the metro, the first airport train is at six.", "Có lý, sáng sớm không kẹt, gọi xe bốn mươi phút. Nếu đi tàu thì nhớ chuyến đầu tuyến sân bay là sáu giờ."],
            more: [
              {
                npc: ["国内航班提前一个半小时到就够了。你几点出发？", "For domestic flights, arriving 90 minutes early is enough. When are you leaving?", "Bay nội địa đến trước một tiếng rưỡi là đủ. Mấy giờ cậu xuất phát?"],
                ok: ["六点出发正好，到了还能吃个早饭。", "Leaving at six is just right; you can even grab breakfast there.", "Sáu giờ xuất phát là vừa, đến nơi còn ăn được bữa sáng."],
                say: [["六点出发，七点前到机场。", "Leave at six, at the airport before seven.", "Sáu giờ xuất phát, trước bảy giờ đến sân bay.", "direct"], ["我想六点就出发，早一点比较放心。", "I'll leave at six; earlier is safer.", "Mình định sáu giờ đi, sớm chút cho yên tâm.", "detailed"], ["六点吧，我怕来不及。", "Six, I think; I'm afraid of being late.", "Sáu giờ đi, mình sợ không kịp.", "colloquial"]],
                wrong: ["我下个月出发去机场。", "I'll set off for the airport next month.", "Tháng sau mình mới ra sân bay."],
              },
            ],
          },
          {
            npc: ["你今天飞上海？机场挺远的，地铁要一个小时。", "Flying to Shanghai today? The airport's far; an hour by metro.", "Hôm nay cậu bay Thượng Hải à? Sân bay xa lắm, đi tàu mất một tiếng."],
            ok: ["嗯，两个大箱子的话，还是打车舒服，费用贵一点也值。", "Yeah, with two big suitcases a car's more comfortable; worth the extra cost.", "Ừ, hai va li to thì gọi xe thoải mái hơn, đắt hơn chút cũng đáng."],
            say: [["我看了一下，打算{items}。", "I checked and plan to {items}.", "Mình xem rồi, định {items}.", "direct"], ["我行李多，打车费用高但是准时。", "I've lots of luggage; a car costs more but it's punctual.", "Mình nhiều hành lý, gọi xe đắt nhưng đúng giờ.", "detailed"], ["地铁便宜，可是换乘太麻烦了。", "The metro's cheap but the transfers are a hassle.", "Tàu rẻ, nhưng đổi tuyến phiền quá.", "colloquial"]],
            more: [
              {
                npc: ["那你现在就叫车吧，早上司机少。", "Then book now; there aren't many drivers this early.", "Vậy cậu gọi xe luôn đi, sáng sớm ít tài xế."],
                ok: ["好，到了机场给我发个消息，一路顺风！", "OK, message me at the airport. Have a good trip!", "Được, đến sân bay nhắn mình nhé, thượng lộ bình an!"],
                say: [["好，我马上预约。", "OK, I'll book right away.", "Được, mình đặt ngay.", "direct"], ["对，我现在就叫，谢谢提醒！", "Right, booking now. Thanks for the reminder!", "Đúng, mình gọi ngay, cảm ơn đã nhắc!", "polite"], ["我先预约，五点五十出发。", "I'll pre-book for 5:50.", "Mình đặt trước, năm giờ năm mươi xuất phát.", "detailed"]],
                wrong: ["我先睡三个小时再说。", "I'll sleep three hours first.", "Mình ngủ ba tiếng đã rồi tính."],
              },
            ],
          },
          {
            npc: ["早！你行李收拾好了吗？去机场你怎么走？", "Morning! Bags packed? How are you getting to the airport?", "Chào buổi sáng! Cậu dọn hành lý xong chưa? Ra sân bay đi thế nào?"],
            ok: ["行，你自己算好时间就行，别误了航班。", "OK, just plan your time and don't miss the flight.", "Được, cậu tự tính giờ là được, đừng lỡ chuyến bay."],
            say: [["收拾好了。我比了一下，决定{items}。", "Packed. I compared and decided to {items}.", "Xong rồi. Mình so rồi, quyết định {items}.", "detailed"], ["好了，我想打车，准时一点。", "Done; I'll take a car to be on time.", "Xong, mình gọi xe cho đúng giờ.", "direct"], ["好了，不过我还在想坐地铁还是打车。", "Done, but I'm still deciding between metro and car.", "Xong rồi, nhưng mình vẫn đang nghĩ đi tàu hay gọi xe.", "colloquial"]],
            more: [
              {
                npc: ["身份证带了吧？可别忘了！", "Got your ID? Don't forget it!", "Mang căn cước chưa? Đừng quên đấy!"],
                ok: ["那就好，护照最重要。到了告诉我！", "Good, the passport's what counts. Tell me when you're there!", "Vậy thì tốt, hộ chiếu là quan trọng nhất. Đến nơi báo mình!"],
                say: [["带了，我用护照。", "Yes, I use my passport.", "Mang rồi, mình dùng hộ chiếu.", "direct"], ["放心，护照在包里。", "Don't worry, the passport's in my bag.", "Yên tâm, hộ chiếu trong túi.", "warm"], ["我是外国人，用护照办值机。", "I'm a foreigner; I check in with my passport.", "Mình là người nước ngoài, làm thủ tục bằng hộ chiếu.", "detailed"]],
                wrong: ["我带了一只鸡。", "I brought a chicken.", "Mình mang theo một con gà."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["司机取消订单", "A DiDi driver cancels", "Tài xế hủy chuyến"],
        bg: "chengdu_didi_pickup",
        npc: SUPPORT,
        mood: "surprised",
        hot: H("chengdu_didi_pickup", "phone", "pin", "plate", "door"),
        keys: ["取消订单", "重新预约", "接单", "紧急", "赶飞机", "来不及"],
        opts: [
          ["司机刚取消订单了，我要赶飞机，很紧急，能帮我优先派车吗？", "The driver just cancelled. I'm rushing for a flight; it's urgent. Can you prioritise a car?", "Tài xế vừa hủy chuyến, tôi đang vội ra sân bay, rất gấp, chị ưu tiên điều xe giúp được không?", true, ["赶飞机 = rushing to catch a flight; it signals urgency instantly.", "赶飞机 = vội cho kịp chuyến bay; nói là người nghe hiểu ngay sự gấp gáp."]],
          ["我重新预约了，可是一直没人接单。", "I re-booked but nobody's accepting.", "Tôi đặt lại rồi nhưng mãi không ai nhận."],
          ["再不来车我就来不及了。", "If no car comes soon I won't make it.", "Không có xe đến nhanh là tôi không kịp mất."],
        ],
        wrong: [
          ["我想取消我的生日。", "I'd like to cancel my birthday.", "Tôi muốn hủy sinh nhật của mình."],
          ["你好，我想点一杯咖啡外卖。", "Hello, I'd like a coffee delivered.", "Chào chị, tôi muốn đặt giao một ly cà phê."],
        ],
        v: [
          {
            npc: ["您好，滴滴客服。系统显示您的订单被司机取消了。", "Hello, DiDi support. The system shows the driver cancelled your order.", "Xin chào, tổng đài DiDi. Hệ thống báo tài xế đã hủy đơn của anh/chị."],
            ok: ["非常抱歉。我已经给您标记为紧急订单，附近的司机会优先接单。", "We're very sorry. I've marked it urgent; nearby drivers will get it first.", "Rất xin lỗi. Tôi đã đánh dấu đơn khẩn cấp, tài xế gần đó sẽ được ưu tiên nhận."],
            more: [
              {
                npc: ["已经有司机接单了，预计四分钟到。取消的那位司机我们会处理。", "A driver has accepted; about four minutes. We'll deal with the driver who cancelled.", "Đã có tài xế nhận, dự kiến bốn phút đến. Tài xế hủy chuyến chúng tôi sẽ xử lý."],
                ok: ["不客气，祝您旅途愉快，别误了航班。", "You're welcome. Have a good trip, don't miss your flight.", "Không có gì, chúc anh/chị đi vui vẻ, đừng lỡ chuyến bay."],
                say: [["太好了，谢谢您帮忙！", "Great, thanks for your help!", "Tốt quá, cảm ơn chị đã giúp!", "polite"], ["好，四分钟，来得及。", "OK, four minutes; I'll make it.", "Được, bốn phút, kịp.", "direct"], ["终于！我刚才真的很着急。", "Finally! I was really panicking.", "Cuối cùng! Lúc nãy tôi lo thật sự.", "colloquial"]],
                wrong: ["我不要车了，我飞过去。", "I don't need a car; I'll fly there myself.", "Tôi không cần xe nữa, tôi tự bay đến."],
              },
            ],
          },
          {
            npc: ["您好，请问遇到什么问题了？", "Hello, what's the problem?", "Xin chào, anh/chị gặp vấn đề gì ạ?"],
            ok: ["明白了，赶飞机确实很急。我这边帮您加急派单。", "Understood, a flight is urgent. I'll rush the dispatch for you.", "Đã hiểu, vội ra sân bay đúng là gấp. Bên tôi điều xe gấp cho anh/chị."],
            say: [["司机取消订单了，我八点半的飞机，来不及了！", "The driver cancelled; my flight's at 8:30, I'll miss it!", "Tài xế hủy chuyến rồi, máy bay tám rưỡi, tôi không kịp mất!", "detailed"], ["我的订单被取消了，很紧急。", "My order was cancelled; it's urgent.", "Đơn của tôi bị hủy, rất gấp.", "direct"], ["麻烦您，司机取消了，我在赶飞机。", "Please help; the driver cancelled and I'm catching a flight.", "Phiền chị, tài xế hủy rồi, tôi đang vội ra sân bay.", "polite"]],
            more: [
              {
                npc: ["要不要同时用“预约”和“快车”两种方式叫车？这样接单更快。", "Want to request both pre-booked and Express at once? It's faster.", "Có muốn gọi cùng lúc hai kiểu “đặt trước” và “xe nhanh” không? Như vậy nhận nhanh hơn."],
                ok: ["好的，已经帮您同时呼叫。有司机接单会马上通知您。", "OK, both requests are out. You'll be notified as soon as one accepts.", "Vâng, đã gọi cùng lúc cho anh/chị. Có tài xế nhận sẽ báo ngay."],
                say: [["好，两个一起叫吧。", "OK, request both.", "Được, gọi cả hai đi.", "direct"], ["可以，贵一点也没关系，能准时就行。", "Yes, more expensive is fine as long as I'm on time.", "Được, đắt hơn cũng không sao, miễn đúng giờ.", "detailed"], ["麻烦您帮我操作一下。", "Could you set it up for me?", "Phiền chị thao tác giúp tôi.", "polite"]],
                wrong: ["我想叫一架飞机来接我。", "I'd like a plane to pick me up.", "Tôi muốn gọi một chiếc máy bay đến đón."],
              },
            ],
          },
          {
            npc: ["您好，这边看到您连续两单都被取消了。", "Hello, I see two of your orders in a row were cancelled.", "Xin chào, bên tôi thấy anh/chị liên tiếp bị hủy hai đơn."],
            ok: ["非常理解您的心情。我马上帮您重新派车，优先处理。", "I completely understand. I'll re-dispatch right away, top priority.", "Rất hiểu tâm trạng của anh/chị. Tôi điều xe lại ngay, ưu tiên xử lý."],
            say: [["对，我要赶飞机，再这样就来不及了。", "Yes, I'm catching a flight; at this rate I'll miss it.", "Đúng vậy, tôi đang vội bay, cứ thế này thì không kịp.", "detailed"], ["是的，请帮我重新预约，很紧急。", "Yes, please re-book for me; it's urgent.", "Vâng, phiền chị đặt lại giúp, rất gấp.", "polite"], ["对啊，怎么回事？", "Yes! What's going on?", "Đúng vậy, sao lại thế?", "colloquial"]],
            more: [
              {
                npc: ["新的司机接单了，三分钟到。上车点是小区门口，对吗？", "A new driver accepted, three minutes. Pickup is the estate gate, right?", "Tài xế mới đã nhận, ba phút nữa tới. Điểm đón là cổng khu nhà, đúng không ạ?"],
                ok: ["好的，已经通知司机。祝您一路平安！", "OK, the driver's been told. Safe travels!", "Vâng, đã báo tài xế. Chúc anh/chị thượng lộ bình an!"],
                say: [["对，我在门口，带着两个行李箱。", "Yes, I'm at the gate with two suitcases.", "Đúng, tôi ở cổng, mang hai va li.", "detailed"], ["对，谢谢！", "Yes, thanks!", "Đúng, cảm ơn!", "direct"], ["对的，麻烦司机帮我放一下行李。", "Yes; please ask the driver to help with my bags.", "Đúng ạ, phiền tài xế giúp tôi xếp hành lý.", "polite"]],
                wrong: ["我在海里等。", "I'm waiting in the sea.", "Tôi đợi ở dưới biển."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["机场办理手续", "Airport check-in", "Làm thủ tục ở sân bay"],
        bg: "guangzhou_airport_terminal",
        npc: AIRPORT,
        hot: H("guangzhou_airport_terminal", "counter", "board", "suitcase", "pass"),
        keys: ["航空公司", "值机柜台", "登机牌", "航站楼", "安检"],
        opts: [
          ["您好，我坐八点半去上海的航班，请问是在这个值机柜台办理吗？", "Hello, I'm on the 8:30 flight to Shanghai. Do I check in at this counter?", "Chào chị, tôi bay chuyến tám rưỡi đi Thượng Hải, xin hỏi làm thủ tục ở quầy này phải không?", true, ["办理 + 值机 = check in; 是在…吗 confirms the place.", "办理 + 值机 = làm thủ tục; 是在…吗 xác nhận địa điểm."]],
          ["请问我要托运一个行李箱，在哪儿办？", "I need to check one suitcase. Where do I do that?", "Xin hỏi tôi muốn ký gửi một va li, làm ở đâu ạ?"],
          ["这是我的护照，我想要靠窗的座位。", "Here's my passport; I'd like a window seat.", "Đây là hộ chiếu của tôi, tôi muốn ghế cạnh cửa sổ."],
        ],
        wrong: [
          ["我想在这儿吃一碗馄饨。", "I'd like a bowl of wontons here.", "Tôi muốn ăn một bát hoành thánh ở đây."],
          ["请问去火车站怎么走？", "How do I get to the railway station?", "Xin hỏi đến ga tàu hỏa đi thế nào?"],
        ],
        v: [
          {
            npc: ["您好，请出示一下您的证件。请问您乘坐哪个航班？", "Hello, your ID, please. Which flight are you on?", "Xin chào, xin cho xem giấy tờ. Anh/chị đi chuyến bay nào ạ?"],
            ok: ["是的，就是这里。请问有需要托运的行李吗？", "Yes, right here. Any luggage to check in?", "Vâng, đúng ở đây. Anh/chị có hành lý cần ký gửi không ạ?"],
            more: [
              {
                npc: ["好的，这是您的登机牌，登机口B12，七点五十开始登机。安检在左手边。", "Here's your boarding pass, gate B12, boarding from 7:50. Security is on your left.", "Đây là thẻ lên máy bay của anh/chị, cửa B12, bảy giờ năm mươi bắt đầu lên máy bay. Kiểm tra an ninh ở bên tay trái."],
                ok: ["不客气，祝您旅途愉快！", "You're welcome. Have a pleasant trip!", "Không có gì, chúc anh/chị chuyến đi vui vẻ!"],
                say: [["B12，七点五十，好的，谢谢您！", "B12, 7:50, OK, thank you!", "B12, bảy giờ năm mươi, vâng, cảm ơn chị!", "polite"], ["安检在左边，明白了。", "Security on the left, got it.", "An ninh bên trái, hiểu rồi.", "direct"], ["请问从安检到B12远吗？", "Is it far from security to B12?", "Xin hỏi từ an ninh đến B12 có xa không?", "detailed"]],
                wrong: ["我想把登机牌吃掉。", "I'd like to eat the boarding pass.", "Tôi muốn ăn thẻ lên máy bay."],
              },
            ],
          },
          {
            npc: ["您好，这里是东方航空的值机柜台，请问您坐哪家航空公司？", "Hello, this is China Eastern's check-in. Which airline are you flying?", "Xin chào, đây là quầy làm thủ tục China Eastern, anh/chị bay hãng nào ạ?"],
            ok: ["对，没错，就在这儿办理。请把护照给我。", "Yes, right here. Your passport, please.", "Vâng, đúng rồi, làm ở đây. Xin đưa tôi hộ chiếu."],
            say: [["东方航空，八点半去上海。", "China Eastern, 8:30 to Shanghai.", "China Eastern, tám rưỡi đi Thượng Hải.", "direct"], ["我坐东航的航班，是在这里值机吗？", "I'm on China Eastern. Is this the check-in?", "Tôi bay China Eastern, làm thủ tục ở đây phải không?", "polite"], ["是东航的，不过我不确定是不是这个航站楼。", "China Eastern, but I'm not sure it's this terminal.", "China Eastern, nhưng tôi không chắc có phải nhà ga này không.", "detailed"]],
            more: [
              {
                npc: ["您的行李箱超重两公斤，可以拿出一点东西放到手提包里吗？", "Your suitcase is two kilos over. Could you move a few things into your hand luggage?", "Va li của anh/chị quá cân hai ký, có thể lấy bớt đồ cho vào túi xách tay không ạ?"],
                ok: ["好的，现在没问题了。登机牌给您，请尽快过安检。", "OK, that's fine now. Here's your boarding pass; please go through security soon.", "Vâng, giờ ổn rồi. Thẻ lên máy bay đây, xin qua kiểm tra an ninh sớm."],
                say: [["好的，我拿出两本书。", "OK, I'll take out two books.", "Vâng, tôi lấy ra hai quyển sách.", "direct"], ["不好意思，我马上整理一下。", "Sorry, I'll repack right away.", "Xin lỗi, tôi sắp xếp lại ngay.", "polite"], ["可以，我把外套和鞋子拿出来。", "Sure, I'll take out my coat and shoes.", "Được, tôi lấy áo khoác và giày ra.", "detailed"]],
                wrong: ["我把行李箱送给您吧。", "I'll just give you the suitcase.", "Tôi tặng chị luôn cái va li."],
              },
            ],
          },
          {
            npc: ["您好，需要帮助吗？您好像在找值机柜台。", "Hello, need help? You seem to be looking for check-in.", "Xin chào, cần giúp không ạ? Anh/chị hình như đang tìm quầy làm thủ tục."],
            ok: ["东航在二号航站楼的C区，往前走到底，右手边就是。", "China Eastern is in T2, zone C: straight to the end, on your right.", "China Eastern ở nhà ga 2 khu C, đi thẳng đến cuối, bên tay phải là đến."],
            say: [["对，我坐东航去上海，在哪个值机柜台？", "Yes, I'm on China Eastern to Shanghai. Which counter?", "Vâng, tôi bay China Eastern đi Thượng Hải, quầy làm thủ tục nào ạ?", "polite"], ["我找东方航空的柜台。", "I'm looking for the China Eastern counter.", "Tôi tìm quầy China Eastern.", "direct"], ["对，航班信息屏上写的是C区，可是我找不到。", "Yes, the flight board says zone C, but I can't find it.", "Vâng, màn hình chuyến bay ghi khu C nhưng tôi tìm không ra.", "detailed"]],
            more: [
              {
                npc: ["您也可以用自助值机机器，比较快，不用排队。", "You can also use a self-service kiosk; faster, no queue.", "Anh/chị cũng có thể dùng máy làm thủ tục tự động, nhanh hơn, không phải xếp hàng."],
                ok: ["可以的，自助值机以后再去柜台托运行李就行。", "Yes; check in at the kiosk, then drop your bag at the counter.", "Được ạ, làm thủ tục tự động xong rồi ra quầy ký gửi hành lý là được."],
                say: [["我有行李要托运，也可以用吗？", "I have a bag to check; can I still use it?", "Tôi có hành lý ký gửi, vẫn dùng được không?", "detailed"], ["好的，我试试自助值机。", "OK, I'll try the kiosk.", "Vâng, tôi thử làm tự động.", "direct"], ["外国护照也能用吗？", "Does it work with a foreign passport?", "Hộ chiếu nước ngoài cũng dùng được à?", "polite"]],
                wrong: ["我想用机器买一碗面。", "I want to buy a bowl of noodles from the machine.", "Tôi muốn mua một bát mì bằng máy."],
              },
            ],
          },
        ],
      },
    ],
  },
];
