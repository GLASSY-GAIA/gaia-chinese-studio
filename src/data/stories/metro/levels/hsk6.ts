import type { ArcSrc } from "@/data/story/author";
import { CHEN, H, SPEAKER, STAFF, SUPPORT, XIAOLI } from "../world";

/**
 * HSK 6 · 城市交通专家: a rainstorm shuts Shanghai's buses, a complaint in Hangzhou, a smart-mobility
 * conference in Shenzhen, and a morning-rush signal failure in Beijing.
 */
export const MD_HSK6: ArcSrc[] = [
  {
    id: "arc1",
    title: ["暴雨中的上海", "Shanghai in a Rainstorm", "Thượng Hải trong mưa bão"],
    summary: ["A red rainstorm warning: you compare routes with 小李, help 陈阿姨 when the buses stop, and argue about surge pricing on a packed platform.", "Cảnh báo mưa bão cấp đỏ: bạn so sánh tuyến đường với 小李, giúp 陈阿姨 khi xe buýt ngừng chạy, và tranh luận về giá tăng đột biến trên sân ga chật kín."],
    events: [
      {
        id: "e1",
        title: ["暴雨红色预警", "Red rainstorm warning", "Cảnh báo mưa đỏ"],
        bg: "rainy_hangzhou_street",
        npc: XIAOLI,
        hot: H("rainy_hangzhou_street", "umbrella", "puddle", "lamp", "store"),
        keys: ["预警", "积水", "停运", "出行", "延误", "当务之急"],
        opts: [
          ["气象台发了暴雨红色预警，路面积水很严重，当务之急是赶在地铁限流之前进站。", "The weather office issued a red rainstorm warning and the roads are flooding; the priority is to get into the metro before they limit entry.", "Đài khí tượng phát cảnh báo mưa bão cấp đỏ, đường ngập nặng, việc cấp bách là vào ga trước khi tàu bị hạn chế lượt.", true, ["当务之急 = the most urgent thing right now; a set phrase that sounds decisive.", "当务之急 = việc cấp bách trước mắt; thành ngữ nghe rất quyết đoán."]],
          ["公交已经部分停运了，我们只能靠地铁，延误也比困在路上强。", "Some buses have stopped; the metro's our only option, and a delay beats being stuck on the road.", "Xe buýt đã ngừng một phần, mình chỉ còn trông vào tàu điện, trễ còn hơn kẹt ngoài đường."],
          ["这种天气出行风险太大，要不我们在公司多待一个小时，等雨势小一点？", "Travelling in this is too risky. Shall we stay at the office an hour until the rain eases?", "Thời tiết này đi lại rủi ro quá, hay mình ở lại công ty thêm một tiếng, đợi mưa nhỏ bớt?"],
        ],
        wrong: [
          ["雨这么大，正好去公园野餐。", "Such heavy rain, perfect for a picnic in the park.", "Mưa to thế này, đúng lúc đi dã ngoại công viên."],
          ["预警的意思是地铁今天免费吧？", "A warning means the metro is free today, right?", "Cảnh báo nghĩa là hôm nay tàu điện miễn phí nhỉ?"],
        ],
        v: [
          {
            npc: ["你看手机了吗？暴雨红色预警！外面已经开始积水了。你在上海坐地铁也这么久了，我们怎么回去？", "Seen your phone? Red rainstorm warning! The streets are already flooding. You've been riding the Shanghai metro for ages now: how do we get home?", "Cậu xem điện thoại chưa? Cảnh báo mưa đỏ! Ngoài kia bắt đầu ngập rồi. Cậu đi tàu điện ở Thượng Hải lâu thế rồi, mình về kiểu gì?"],
            ok: ["说得对，别犹豫了。我把伞给你，我们走地下通道过去。", "Right, no more dithering. Take my umbrella; we'll use the underpass.", "Đúng, đừng do dự nữa. Mình đưa cậu ô, mình đi đường hầm qua."],
            more: [
              {
                npc: ["可是我刚看新闻，说有几条线路可能会延误，你觉得值得冒险吗？", "But the news says a few lines may be delayed. Is it worth the risk?", "Nhưng mình vừa xem tin, nói vài tuyến có thể bị trễ, cậu thấy có đáng mạo hiểm không?"],
                ok: ["有道理，地铁至少在地下，比在路上淋雨安全。", "Fair point; at least the metro is underground, safer than standing in the rain.", "Có lý, tàu điện ít ra là dưới đất, an toàn hơn đứng dầm mưa ngoài đường."],
                say: [["延误总比停运好，地面交通现在才是真正的风险。", "Delays are better than a shutdown; surface traffic is the real risk now.", "Trễ vẫn hơn ngừng chạy, giao thông mặt đất bây giờ mới là rủi ro thật.", "detailed"], ["值得，地铁比路上安全。", "Worth it; the metro is safer than the roads.", "Đáng, tàu điện an toàn hơn trên đường.", "direct"], ["慢一点没关系，总比困在水里强吧！", "Slow is fine; better than being stuck in water!", "Chậm chút không sao, còn hơn kẹt trong nước!", "colloquial"]],
                wrong: ["我们游泳回家吧。", "Let's swim home.", "Mình bơi về nhà đi."],
              },
            ],
          },
          {
            npc: ["天啊，雨下得像瀑布一样。新闻说部分公交停运了，你打算怎么走？", "Wow, it's like a waterfall. The news says some buses have stopped. How are you getting home?", "Trời ơi, mưa như thác đổ. Tin nói một số xe buýt ngừng chạy, cậu định đi thế nào?"],
            ok: ["我也这么想，打车现在估计排到一百号以后了。", "Same here; a car would mean being a hundredth in the queue.", "Mình cũng nghĩ vậy, gọi xe giờ chắc xếp hàng thứ một trăm mấy rồi."],
            say: [["公交靠不住了，只能坐地铁，就算延误也比在路上堵着强。", "Buses are unreliable now; only the metro is left, and even late it beats a traffic jam.", "Xe buýt không trông được nữa, chỉ còn tàu điện, có trễ cũng hơn tắc đường.", "detailed"], ["坐地铁，越快越好。", "The metro, the sooner the better.", "Đi tàu điện, càng nhanh càng tốt.", "direct"], ["当务之急是先进站，别的路上再说。", "The priority is to get into the station; we'll sort the rest on the way.", "Việc cấp bách là vào ga trước, chuyện khác tính sau.", "colloquial"]],
            more: [
              {
                npc: ["那我们要不要先跟领导说一声，明天可能会迟到？", "Should we tell the boss first that we might be late tomorrow?", "Vậy mình có nên báo sếp trước là mai có thể đến muộn không?"],
                ok: ["好主意，提前报备比较稳妥。", "Good idea; a heads-up in advance is safer.", "Ý hay, báo trước thì chắc chắn hơn."],
                say: [["可以先在群里说明天气情况，明早再看要不要远程办公。", "Let's explain the weather in the group chat now and decide tomorrow morning about working remotely.", "Có thể nói tình hình thời tiết trong nhóm trước, sáng mai xem có làm từ xa không.", "detailed"], ["要的，我现在就发消息。", "Yes, I'll message now.", "Có, mình nhắn ngay.", "direct"], ["您说得对，我写个简短的说明发给经理。", "You're right; I'll send the manager a short note.", "Cậu nói đúng, mình viết một tin ngắn gửi quản lý.", "polite"]],
                wrong: ["领导喜欢下雨，不用说。", "The boss likes rain, no need.", "Sếp thích mưa, không cần nói."],
              },
            ],
          },
          {
            npc: ["积水都到脚踝了！我手机一直在响，全是预警短信。", "The water's ankle-deep! My phone keeps buzzing with warning texts.", "Nước ngập tới mắt cá rồi! Điện thoại mình kêu liên tục, toàn tin cảnh báo."],
            ok: ["对，别站在路灯下面，走屋檐下。跟紧我。", "Right, keep away from the lampposts and walk under the eaves. Stay close.", "Đúng, đừng đứng dưới cột đèn, đi dưới mái hiên. Theo sát mình."],
            say: [["那更说明要尽快出行，等雨更大了，连地铁都可能限流。", "All the more reason to leave now; if it gets worse even the metro might limit entry.", "Càng phải đi ngay, mưa to hơn nữa thì tàu điện cũng có thể hạn chế lượt.", "detailed"], ["别等了，我们现在就去地铁站。", "Don't wait; let's head to the station now.", "Đừng đợi nữa, mình ra ga ngay.", "direct"], ["小心水坑！先进站再说。", "Mind the puddles! Get into the station first.", "Cẩn thận vũng nước! Vào ga rồi tính.", "colloquial"]],
            more: [
              {
                npc: ["对了，你上周说想买双雨靴，现在后悔了吧？", "By the way, last week you said you wanted rain boots. Regret it now?", "À, tuần trước cậu nói muốn mua đôi ủng, giờ hối hận chưa?"],
                ok: ["哈哈，回去马上下单！", "Ha, order them as soon as you're home!", "Haha, về nhà đặt ngay!"],
                say: [["太后悔了，明天一定买，再也不拖延了。", "Totally. I'll buy them tomorrow, no more putting it off.", "Hối hận lắm, mai nhất định mua, không chần chừ nữa.", "detailed"], ["后悔，非常后悔。", "Yes, very much.", "Hối hận, rất hối hận.", "direct"], ["别提了，鞋已经湿透了！", "Don't remind me, my shoes are soaked!", "Đừng nhắc nữa, giày ướt sũng rồi!", "colloquial"]],
                wrong: ["雨靴是一种地铁票。", "Rain boots are a kind of metro ticket.", "Ủng đi mưa là một loại vé tàu."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["比较三条路线", "Weighing three routes", "So sánh ba tuyến đường"],
        bg: "rainy_hangzhou_street",
        npc: XIAOLI,
        hot: H("rainy_hangzhou_street", "store", "tower", "umbrella", "plate"),
        keys: ["权衡", "动态调价", "排队", "可靠", "性价比", "积水"],
        prop: { type: "amap_route_planner", prompt: ["Compare the three routes home and pick the most reliable one in a rainstorm.", "So sánh ba tuyến về nhà và chọn tuyến đáng tin cậy nhất trong mưa bão."], ctx: { routes: "shanghai_storm" } },
        opts: [
          ["权衡下来还是{items}最可靠，打车有动态调价，还要排三十多位，走路又全是积水。", "On balance {items} is the most reliable: cars have surge pricing and a queue of thirty-plus, and walking means wading through floods.", "Cân nhắc kỹ thì {items} đáng tin nhất: gọi xe bị tăng giá, còn phải xếp hàng hơn ba mươi lượt, đi bộ thì toàn nước ngập.", true, ["权衡下来 = having weighed it up; give the reason for each rejected option.", "权衡下来 = cân nhắc xong; nêu lý do loại từng phương án."]],
          ["我选{items}，时间和费用都比较合理，性价比最高。", "I'll pick {items}; time and cost are both reasonable, best value overall.", "Mình chọn {items}, thời gian và chi phí đều hợp lý, đáng tiền nhất."],
          ["导航说{items}最稳，我们就听它的吧。", "The map says {items} is the safest bet, so let's go with it.", "Bản đồ nói {items} ổn nhất, mình nghe theo đi."],
        ],
        wrong: [
          ["动态调价的意思是车会自己开过来接我们。", "Surge pricing means the car drives itself to us.", "Tăng giá động nghĩa là xe tự lái tới đón mình."],
          ["我们就选最贵的，越贵越快。", "Let's just pick the most expensive; the pricier the faster.", "Mình cứ chọn cái đắt nhất, càng đắt càng nhanh."],
        ],
        v: [
          {
            npc: ["我打开高德地图了，三个方案你看看：地铁、打车、走路，各有利弊。", "I've opened Amap: three options, metro, DiDi or walking; each has pros and cons.", "Mình mở Amap rồi, ba phương án cậu xem: tàu điện, gọi xe, đi bộ, mỗi cái có lợi có hại."],
            ok: ["跟我想的一样。那就别犹豫了，出发！", "Just what I thought. No more hesitating, let's go!", "Giống mình nghĩ. Vậy đừng do dự nữa, xuất phát!"],
            more: [
              {
                npc: ["不过从这儿走到地铁站要十二分钟，路上也有积水，怎么办？", "But it's a twelve-minute walk to the station and there's water on the way. What then?", "Nhưng từ đây ra ga mất mười hai phút, trên đường cũng ngập, làm sao?"],
                ok: ["好，从商场里穿过去，能少淋一半的雨。", "OK, cutting through the mall halves the rain we'll get.", "Được, đi xuyên qua trung tâm thương mại, bớt được nửa đoạn dầm mưa."],
                say: [["我们可以从商场的地下通道走，绕一点但不会湿。", "We can take the mall's underground passage; a bit longer but dry.", "Mình đi đường hầm của trung tâm thương mại, vòng một chút nhưng không ướt.", "detailed"], ["走地下通道吧。", "Let's take the underpass.", "Đi đường hầm đi.", "direct"], ["十二分钟而已，跑快点就到了！", "It's only twelve minutes; we'll run!", "Có mười hai phút thôi, chạy nhanh là tới!", "colloquial"]],
                wrong: ["我们在积水里等出租车吧。", "Let's wait for a taxi in the flood.", "Mình đứng trong nước ngập đợi taxi đi."],
              },
            ],
          },
          {
            npc: ["打车显示要排第三十七位，而且价格是平时的一点八倍。你怎么看？", "The car queue shows 37th place, at 1.8 times the usual price. What do you think?", "Gọi xe báo xếp thứ ba mươi bảy, giá gấp một phẩy tám lần bình thường. Cậu thấy sao?"],
            ok: ["没错，这时候省钱又省心的只有地铁。", "Exactly; right now only the metro saves money and worry.", "Đúng vậy, lúc này vừa rẻ vừa yên tâm chỉ có tàu điện."],
            say: [["动态调价加上排队，打车既贵又不可靠，还是坐地铁吧。", "Surge pricing plus the queue makes a car both expensive and unreliable; let's take the metro.", "Tăng giá cộng xếp hàng, gọi xe vừa đắt vừa không chắc, đi tàu điện thôi.", "detailed"], ["太贵了，不打车。", "Too expensive; no car.", "Đắt quá, không gọi xe.", "direct"], ["一点八倍？算了算了，坐地铁！", "1.8 times? Forget it, metro!", "Gấp một phẩy tám? Thôi thôi, đi tàu!", "colloquial"]],
            more: [
              {
                npc: ["可要是地铁也延误了呢？我们是不是该留个后手？", "But what if the metro is delayed too? Should we keep a fallback?", "Nhưng nếu tàu cũng trễ thì sao? Mình có nên chừa đường lui không?"],
                ok: ["嗯，两手准备，这样最稳。", "Mm, a plan B, that's the safest.", "Ừ, chuẩn bị hai đường, vậy là chắc nhất."],
                say: [["可以先叫车排着队，进站以后要是地铁正常，再取消就行。", "We can join the car queue now and cancel once we're in and the metro looks normal.", "Có thể gọi xe xếp hàng trước, vào ga thấy tàu bình thường thì hủy.", "detailed"], ["那就先排着打车的队。", "Then keep a place in the car queue.", "Vậy cứ xếp hàng gọi xe trước.", "direct"], ["您考虑得很周到，我同意。", "Very thoughtful of you; I agree.", "Cậu nghĩ chu đáo thật, mình đồng ý.", "polite"]],
                wrong: ["后手就是把手机放在后面口袋。", "A fallback means putting your phone in your back pocket.", "Đường lui là để điện thoại ở túi sau."],
              },
            ],
          },
          {
            npc: ["你快选一个吧，雨越下越大了。我听你的。", "Pick one quickly; the rain's getting heavier. I'll follow you.", "Cậu chọn nhanh đi, mưa càng lúc càng to. Mình nghe cậu."],
            ok: ["好，听你的，我们走！", "OK, your call, let's go!", "Được, nghe cậu, đi thôi!"],
            say: [["我对比了时间、费用和风险，地铁在每一项上都占优势。", "I compared time, cost and risk; the metro wins on every count.", "Mình so thời gian, chi phí và rủi ro, tàu điện hơn ở mọi mặt.", "detailed"], ["选地铁，最可靠。", "The metro; it's the most reliable.", "Chọn tàu điện, chắc nhất.", "direct"], ["别纠结了，地铁走起！", "Stop agonising, metro it is!", "Đừng phân vân nữa, đi tàu thôi!", "colloquial"]],
            more: [
              {
                npc: ["你选路线的时候好冷静啊，以前也遇到过这种天气吗？", "You were so calm choosing a route. Had weather like this before?", "Cậu chọn đường bình tĩnh ghê, trước đây gặp thời tiết thế này rồi à?"],
                ok: ["厉害，你现在比我还像上海人了。", "Impressive, you're more Shanghainese than me now.", "Giỏi thật, giờ cậu còn giống người Thượng Hải hơn mình."],
                say: [["去年夏天遇到过一次台风，那次我学会了先看实时路况再做决定。", "Once, in a typhoon last summer; I learned to check live traffic before deciding.", "Hè năm ngoái gặp một trận bão, lần đó mình học được là xem tình hình đường trước rồi mới quyết.", "detailed"], ["遇到过，台风天。", "Yes, in a typhoon.", "Gặp rồi, hôm có bão.", "direct"], ["经验都是淋雨淋出来的，哈哈。", "Experience comes from getting soaked, ha.", "Kinh nghiệm đều do dầm mưa mà có, haha.", "colloquial"]],
                wrong: ["我以前在月亮上坐过地铁。", "I've ridden the metro on the moon.", "Mình từng đi tàu điện trên mặt trăng."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["帮陈阿姨回家", "Helping Auntie Chen home", "Giúp cô Trần về nhà"],
        bg: "metro_ticket_hall",
        npc: CHEN,
        hot: H("metro_ticket_hall", "map", "machine", "qr", "gate"),
        keys: ["停运", "绕行", "换乘", "乘车码", "陪同", "放心"],
        opts: [
          ["阿姨，公交停运了，不过地铁还在开。我帮您查好换乘路线，再陪您到站台，您放心。", "Auntie, the buses have stopped but the metro is running. I'll look up the transfers and walk you to the platform; don't worry.", "Cô ơi, xe buýt ngừng chạy rồi, nhưng tàu điện vẫn chạy. Cháu tra tuyến chuyển giúp cô rồi đưa cô xuống sân ga, cô yên tâm.", true, ["Lead with the facts, offer concrete help, end with 您放心 to reassure.", "Nói sự thật trước, đưa giúp đỡ cụ thể, kết bằng 您放心 để trấn an."]],
          ["阿姨，您坐1号线到徐家汇换9号线，三站就到了，我画给您看。", "Auntie, take Line 1 to Xujiahui and change to Line 9; three stops. I'll draw it for you.", "Cô ơi, cô đi tuyến 1 đến Từ Gia Hối đổi sang tuyến 9, ba ga là tới, cháu vẽ cho cô xem."],
          ["您别着急，我帮您在手机上打开乘车码，以后刷手机就能进站。", "Don't worry; I'll set up the ride code on your phone so you can scan in from now on.", "Cô đừng lo, cháu mở mã đi tàu trên điện thoại cho cô, sau này quẹt điện thoại là vào ga được."],
        ],
        wrong: [
          ["阿姨，您自己游回家吧，我很忙。", "Auntie, swim home yourself; I'm busy.", "Cô tự bơi về đi, cháu bận lắm."],
          ["公交停运的意思是公交车在休息吃饭。", "Buses being suspended means the buses are having lunch.", "Xe buýt ngừng chạy nghĩa là xe buýt đang nghỉ ăn cơm."],
        ],
        v: [
          {
            npc: ["小伙子……哎，是你啊！上次在人民广场帮我的那个！我的公交车停运了，我不会用这个机器……", "Young… oh, it's you! The one who helped me at People's Square! My bus has stopped and I can't work this machine…", "Cháu ơi… ơ, là cháu à! Đứa giúp cô ở Quảng trường Nhân Dân lần trước! Xe buýt của cô ngừng chạy rồi, cô không biết dùng cái máy này…"],
            ok: ["哎哟，真是好孩子。上次你还是刚来上海，现在都能照顾我了。", "Oh, what a kind soul. Last time you'd just arrived in Shanghai, and now you're looking after me.", "Ôi, đúng là đứa tốt bụng. Lần trước cháu mới đến Thượng Hải, giờ đã chăm được cả cô."],
            more: [
              {
                npc: ["换乘的地方人多，我腿不好，走不快，会不会耽误你回家？", "The transfer is crowded and my legs are bad; I'm slow. Won't I hold you up?", "Chỗ đổi tuyến đông người, chân cô không tốt, đi chậm, có làm cháu về muộn không?"],
                ok: ["那太谢谢你了，下次来我家吃饭，我给你做红烧肉。", "Thank you so much. Come for dinner next time; I'll make you braised pork.", "Cảm ơn cháu nhiều lắm, lần sau đến nhà cô ăn cơm, cô làm thịt kho cho."],
                say: [["不会的，我们坐电梯慢慢走，今天大家都晚，不差这几分钟。", "Not at all; we'll take the lift and go slowly. Everyone's late today, a few minutes won't matter.", "Không đâu cô, mình đi thang máy chậm thôi, hôm nay ai cũng muộn, không thiếu mấy phút này.", "detailed"], ["没关系，我陪您。", "No problem, I'll go with you.", "Không sao, cháu đi cùng cô.", "direct"], ["阿姨您太客气了，应该的。", "You're too kind, Auntie; it's what anyone would do.", "Cô khách sáo quá, việc nên làm mà.", "warm"]],
                wrong: ["那您跑步过去吧，跑快一点。", "Then jog over, a bit faster.", "Vậy cô chạy bộ qua đi, chạy nhanh lên."],
              },
            ],
          },
          {
            npc: ["孩子，你能帮帮我吗？广播说我那路公交车停了，我要回徐家汇，不知道该坐哪条线。", "Dear, could you help me? The announcement says my bus is off and I need to get to Xujiahui. Which line do I take?", "Cháu ơi, giúp cô được không? Loa nói tuyến xe buýt của cô ngừng rồi, cô phải về Từ Gia Hối, không biết đi tuyến nào."],
            ok: ["你讲得真清楚，比那个地图好懂多了。", "You explain so clearly, much easier than that map.", "Cháu giải thích rõ thật, dễ hiểu hơn cái bản đồ kia nhiều."],
            say: [["阿姨，您从这儿坐1号线，不用换乘，直接到徐家汇，我送您上车。", "Auntie, Line 1 from here goes straight to Xujiahui with no change; I'll see you onto the train.", "Cô ơi, từ đây đi tuyến 1, không cần đổi, tới thẳng Từ Gia Hối, cháu đưa cô lên tàu.", "detailed"], ["坐1号线，直达徐家汇。", "Line 1, straight to Xujiahui.", "Đi tuyến 1, thẳng đến Từ Gia Hối.", "direct"], ["您别急，我陪您一起找，肯定没问题。", "Don't rush; I'll find it with you, no problem at all.", "Cô đừng vội, cháu cùng cô tìm, chắc chắn không sao.", "warm"]],
            more: [
              {
                npc: ["那我这张老年卡还能用吗？我女儿说现在都用手机扫码了。", "Can I still use my senior card? My daughter says everyone scans phones now.", "Thẻ người già của cô còn dùng được không? Con gái cô nói giờ ai cũng quét điện thoại."],
                ok: ["哦，那就好，我还以为要学新东西了。", "Oh good, I thought I'd have to learn something new.", "Ồ, vậy thì tốt, cô cứ tưởng phải học cái mới."],
                say: [["老年卡照样能刷，闸机上有专门的感应区，您贴一下就行。", "The senior card still works; just tap it on the reader at the gate.", "Thẻ người già vẫn quẹt được, cổng có vùng cảm ứng riêng, cô áp vào là được.", "detailed"], ["能用的，直接刷卡。", "Yes, just tap it.", "Dùng được, cứ quẹt thẻ.", "direct"], ["能用的，阿姨。等不下雨了，我再教您用乘车码。", "Yes, Auntie. When it stops raining I'll teach you the ride code.", "Dùng được cô ạ. Hết mưa cháu dạy cô dùng mã đi tàu.", "warm"]],
                wrong: ["老年卡只能在公园用。", "Senior cards only work in parks.", "Thẻ người già chỉ dùng ở công viên."],
              },
            ],
          },
          {
            npc: ["哎呀，这么大的雨，公交又停了。我手机快没电了，乘车码也打不开……", "Oh dear, this rain, and the bus has stopped. My phone's nearly dead and the ride code won't open…", "Ôi, mưa to thế này, xe buýt lại ngừng. Điện thoại cô sắp hết pin, mã đi tàu cũng không mở được…"],
            ok: ["你想得真周到。我女儿要是知道，一定很感谢你。", "So thoughtful of you. My daughter will be very grateful when she hears.", "Cháu chu đáo quá. Con gái cô mà biết chắc cảm ơn cháu lắm."],
            say: [["没关系，我先给您买一张单程票，再把充电宝借给您，路上给女儿报个平安。", "No problem; I'll buy you a single ticket and lend you my power bank so you can tell your daughter you're safe.", "Không sao, cháu mua cho cô một vé lượt trước, rồi cho cô mượn sạc dự phòng, trên đường báo bình an cho con gái.", "detailed"], ["我帮您买票。", "I'll buy you a ticket.", "Cháu mua vé giúp cô.", "direct"], ["阿姨别担心，我手机有电，我来帮您。", "Don't worry, Auntie, my phone's charged; I'll handle it.", "Cô đừng lo, điện thoại cháu còn pin, để cháu giúp.", "warm"]],
            more: [
              {
                npc: ["你一个外国人在上海，自己回去没问题吧？要不要我女儿开车送你？", "You're a foreigner in Shanghai; can you get home alright? Shall my daughter drive you?", "Cháu là người nước ngoài ở Thượng Hải, tự về được chứ? Có cần con gái cô lái xe đưa không?"],
                ok: ["好，那你到家一定发个消息给我。", "Alright, but send me a message when you're home.", "Được, vậy về đến nhà nhất định nhắn cho cô nhé."],
                say: [["谢谢阿姨，不用麻烦了，我坐2号线直达，比开车快多了。", "Thanks, Auntie, no need; Line 2 takes me straight home, much faster than driving.", "Cảm ơn cô, không cần phiền đâu, cháu đi thẳng tuyến 2, nhanh hơn lái xe nhiều.", "detailed"], ["不用了，谢谢您。", "No need, thank you.", "Không cần đâu, cảm ơn cô.", "polite"], ["放心吧阿姨，我现在可是老上海了！", "Don't worry, Auntie, I'm an old Shanghai hand now!", "Cô yên tâm, giờ cháu là dân Thượng Hải lâu năm rồi!", "colloquial"]],
                wrong: ["我打算在车站住一个星期。", "I plan to live at the station for a week.", "Cháu định ở nhà ga một tuần."],
              },
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["站台上的争论", "A debate on the platform", "Tranh luận trên sân ga"],
        bg: "metro_platform_train",
        npc: XIAOLI,
        rush: true,
        hot: H("metro_platform_train", "screen", "doors", "line", "clock"),
        keys: ["动态调价", "供需", "公平", "公共交通", "调控", "一刀切"],
        opts: [
          ["动态调价从供需角度说得通，但极端天气下应该设上限，否则对没有别的选择的人不公平。", "Surge pricing makes sense in supply-and-demand terms, but in extreme weather there should be a cap; otherwise it's unfair to people with no alternative.", "Tăng giá động thì hợp lý xét về cung cầu, nhưng trong thời tiết cực đoan nên có mức trần, nếu không thì bất công với người không có lựa chọn khác.", true, ["Concede first (说得通), then 但 + your condition, then the consequence (否则).", "Nhượng bộ trước (说得通), rồi 但 + điều kiện, rồi hậu quả (否则)."]],
          ["我觉得关键在于公共交通要更有韧性，这样大家就不会都挤去打车了。", "I think the key is a more resilient public transport system, so people don't all pile onto ride-hailing.", "Mình nghĩ mấu chốt là giao thông công cộng phải bền bỉ hơn, như vậy mọi người sẽ không đổ xô đi gọi xe."],
          ["完全禁止调价是一刀切，司机冒雨出车也有风险，适度调价可以理解。", "Banning surges outright is too blunt; drivers take risks driving in the rain, so a moderate surge is understandable.", "Cấm hẳn tăng giá là cứng nhắc quá, tài xế chạy trong mưa cũng có rủi ro, tăng giá vừa phải thì hiểu được."],
        ],
        wrong: [
          ["动态调价就是车会跳舞。", "Surge pricing means the cars dance.", "Tăng giá động nghĩa là xe sẽ nhảy múa."],
          ["我觉得应该让地铁在天上飞。", "I think the metro should fly in the sky.", "Mình nghĩ nên cho tàu điện bay trên trời."],
        ],
        v: [
          {
            npc: ["你看新闻了吗？刚才有人打车被收了三倍价格，网上吵翻了。你觉得动态调价合理吗？", "See the news? Someone was charged triple for a car just now and the internet's in uproar. Is surge pricing fair?", "Cậu xem tin chưa? Vừa có người gọi xe bị tính gấp ba, trên mạng cãi nhau ầm ĩ. Cậu thấy tăng giá động có hợp lý không?"],
            ok: ["嗯，你这个观点挺平衡的，我同意设上限。", "Hm, that's a balanced view. I agree with a cap.", "Ừm, quan điểm của cậu khá cân bằng, mình đồng ý đặt mức trần."],
            more: [
              {
                npc: ["可是上限设多少呢？设低了司机不愿意出车，设高了又等于没设。", "But where's the cap? Too low and drivers stay home; too high and it's pointless.", "Nhưng mức trần đặt bao nhiêu? Thấp quá thì tài xế không chịu chạy, cao quá thì như không đặt."],
                ok: ["有意思，把补贴和调价结合起来，这个思路不错。", "Interesting, combining subsidies with surges. Nice idea.", "Hay đấy, kết hợp trợ cấp với tăng giá, hướng này không tệ."],
                say: [["可以参考平时价格的一点五倍，再由平台给冒雨出车的司机额外补贴。", "Maybe 1.5 times the normal price, with the platform paying drivers extra for working in the rain.", "Có thể tham khảo gấp một phẩy năm giá thường, rồi nền tảng trợ cấp thêm cho tài xế chạy trong mưa.", "detailed"], ["一点五倍比较合理。", "1.5 times seems fair.", "Gấp một phẩy năm là hợp lý.", "direct"], ["这个得让专家算，不过平台也该出点钱吧。", "Experts should work it out, but the platform should chip in too.", "Cái này phải để chuyên gia tính, nhưng nền tảng cũng nên bỏ chút tiền chứ.", "colloquial"]],
                wrong: ["上限就是车顶的高度。", "The cap is the height of the car roof.", "Mức trần là chiều cao nóc xe."],
              },
            ],
          },
          {
            npc: ["我觉得暴雨天打车贵是应该的，市场经济嘛，你不同意吗？", "I think cars should cost more in a storm; that's the market, isn't it? Don't you agree?", "Mình thấy ngày mưa bão gọi xe đắt là đương nhiên, kinh tế thị trường mà, cậu không đồng ý à?"],
            ok: ["好吧，你说服我了一半。有些人确实没得选。", "OK, you've half convinced me. Some people really have no choice.", "Thôi được, cậu thuyết phục mình được một nửa. Có người thật sự không có lựa chọn."],
            say: [["部分同意。市场调节没错，可是对老人和夜班工人来说，这时候打车是刚需，需要有底线。", "Partly. Market forces are fine, but for the elderly and night-shift workers a car is a necessity then; there has to be a floor of fairness.", "Đồng ý một phần. Thị trường điều tiết không sai, nhưng với người già và công nhân ca đêm, lúc đó gọi xe là nhu cầu thiết yếu, cần có giới hạn.", "detailed"], ["不完全同意，应该有上限。", "Not entirely; there should be a cap.", "Không hoàn toàn, nên có mức trần.", "direct"], ["市场是市场，可也不能趁火打劫吧！", "Market's the market, but you can't profiteer from a disaster!", "Thị trường là thị trường, nhưng cũng không được thừa nước đục thả câu chứ!", "colloquial"]],
            more: [
              {
                npc: ["那你觉得政府该管吗？还是让平台自己调控？", "So should the government step in, or let the platforms regulate themselves?", "Vậy cậu thấy chính phủ nên quản không? Hay để nền tảng tự điều tiết?"],
                ok: ["对，规则透明了，乘客心里就踏实了。", "Right; with transparent rules, riders can relax.", "Đúng, quy tắc minh bạch thì hành khách yên tâm."],
                say: [["我觉得政府定规则、平台负责执行比较好，关键是价格要透明。", "Government sets the rules and platforms carry them out; the key is transparent pricing.", "Mình nghĩ chính phủ đặt quy tắc, nền tảng thực hiện thì tốt hơn, mấu chốt là giá phải minh bạch.", "detailed"], ["两边都要管。", "Both should play a part.", "Cả hai bên đều phải quản.", "direct"], ["我个人倾向于政府出台指导意见。", "Personally I lean towards government guidelines.", "Cá nhân mình nghiêng về việc chính phủ ra văn bản hướng dẫn.", "formal"]],
                wrong: ["政府应该给每辆车发一把伞。", "The government should give every car an umbrella.", "Chính phủ nên phát cho mỗi xe một cái ô."],
              },
            ],
          },
          {
            npc: ["车又晚了三分钟。你说要是地铁更可靠，是不是就没人抱怨打车贵了？", "The train is three minutes late again. If the metro were more reliable, would anyone still complain about expensive cars?", "Tàu lại trễ ba phút. Cậu nói nếu tàu điện đáng tin hơn thì có ai còn than gọi xe đắt không?"],
            ok: ["没错，治本还是要靠公共交通。", "Exactly; the root fix has to be public transport.", "Đúng vậy, trị tận gốc vẫn phải dựa vào giao thông công cộng."],
            say: [["很有道理。公共交通越有韧性，网约车的需求高峰就越平缓，调价问题自然就小了。", "Good point. The more resilient public transport is, the flatter the ride-hailing peaks, and the surge issue shrinks.", "Rất có lý. Giao thông công cộng càng bền bỉ, đỉnh nhu cầu gọi xe càng thấp, vấn đề tăng giá tự nhiên nhỏ đi.", "detailed"], ["对，问题的根源在公共交通。", "Yes, the root is public transport.", "Đúng, gốc rễ là giao thông công cộng.", "direct"], ["我同意，与其吵调价，不如多投资地铁。", "Agreed; better to invest in the metro than argue about surges.", "Mình đồng ý, thay vì cãi chuyện tăng giá thì đầu tư thêm cho tàu điện.", "formal"]],
            more: [
              {
                npc: ["车来了！我们下周深圳那个交通大会，你可以把这个观点讲出来。", "Train's here! At next week's transport conference in Shenzhen, you could raise this point.", "Tàu tới rồi! Hội nghị giao thông ở Thâm Quyến tuần sau, cậu có thể nói quan điểm này."],
                ok: ["我帮你一起准备，先上车！", "I'll help you prepare. Get on first!", "Mình giúp cậu chuẩn bị, lên tàu trước!"],
                say: [["好主意，我回去整理一下今天的经历，做成一个案例。", "Good idea; I'll write up today as a case study.", "Ý hay, về nhà mình sắp xếp trải nghiệm hôm nay thành một ví dụ.", "detailed"], ["好，我试试。", "OK, I'll try.", "Được, mình thử.", "direct"], ["那我得好好准备一下，别在台上紧张。", "Then I'd better prepare properly so I don't get nervous on stage.", "Vậy mình phải chuẩn bị kỹ, kẻo lên sân khấu run.", "colloquial"]],
                wrong: ["大会是在地铁车厢里开吗？", "Is the conference held inside the train carriage?", "Hội nghị tổ chức trong toa tàu à?"],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["杭州的投诉", "A Complaint in Hangzhou", "Khiếu nại ở Hàng Châu"],
    summary: ["A driver cancels on you but you're charged, the car leaves the route at night, and a 4.6 km detour appears on the bill. You handle each call calmly and get it put right.", "Tài xế hủy chuyến nhưng bạn bị tính phí, xe đi chệch đường lúc đêm, hóa đơn có 4,6 km đi vòng. Bạn xử lý bình tĩnh từng cuộc gọi và đòi lại công bằng."],
    events: [
      {
        id: "e1",
        title: ["被收了取消费", "Charged for a cancellation", "Bị tính phí hủy chuyến"],
        bg: "rainy_hangzhou_street",
        npc: SUPPORT,
        hot: H("rainy_hangzhou_street", "plate", "store", "umbrella", "lamp"),
        keys: ["取消费", "核实", "申诉", "截图", "责任", "退还"],
        prop: { type: "didi_fare_dispute", prompt: ["Flag the charge that should not be yours.", "Đánh dấu khoản phí không phải do bạn chịu."], ctx: { fares: "hangzhou_cancel" } },
        opts: [
          ["你好，我想申诉一下{items}。司机到了之后主动要求我取消，按规定这不应该由我承担，我有聊天截图。", "Hello, I'd like to dispute the {items}. The driver asked me to cancel after arriving; by the rules I shouldn't bear it, and I have chat screenshots.", "Chào bạn, tôi muốn khiếu nại {items}. Tài xế đến rồi chủ động bảo tôi hủy, theo quy định tôi không phải chịu khoản này, tôi có ảnh chụp đoạn chat.", true, ["State the item, the facts, the rule, then the evidence: a complete complaint in one breath.", "Nêu khoản phí, sự việc, quy định, rồi bằng chứng: một khiếu nại trọn vẹn."]],
          ["这笔{items}不合理，是司机的责任，麻烦帮我核实一下。", "This {items} isn't fair; it was the driver's fault. Please look into it.", "Khoản {items} này không hợp lý, là lỗi tài xế, phiền bạn kiểm tra giúp."],
          ["我被收了{items}，可是我根本没上车，希望能退还。", "I was charged a {items} but never even got in. I'd like it refunded.", "Tôi bị tính {items}, nhưng tôi còn chưa lên xe, mong được hoàn lại."],
        ],
        wrong: [
          ["我想投诉今天的雨太大。", "I want to complain that today's rain is too heavy.", "Tôi muốn khiếu nại hôm nay mưa to quá."],
          ["取消费是我送给司机的礼物，不用退。", "The cancellation fee is my gift to the driver; no refund needed.", "Phí hủy là quà tôi tặng tài xế, không cần hoàn."],
        ],
        v: [
          {
            npc: ["您好，滴滴客服，工号三二七，请问有什么可以帮您？", "Hello, DiDi support, agent 327. How can I help?", "Xin chào, tổng đài DiDi, mã nhân viên 327, tôi có thể giúp gì ạ?"],
            ok: ["明白了，我这边先帮您核实行程记录和聊天内容，请稍等。", "Understood. I'll verify the trip record and the chat; one moment please.", "Tôi hiểu rồi, tôi kiểm tra nhật ký chuyến đi và nội dung chat trước, xin chờ một chút."],
            more: [
              {
                npc: ["核实完毕，记录显示司机确实发消息让您取消。请问您希望怎么处理？", "Verified: the record shows the driver did ask you to cancel. How would you like this resolved?", "Đã kiểm tra xong, nhật ký cho thấy tài xế đúng là nhắn bảo bạn hủy. Bạn muốn xử lý thế nào?"],
                ok: ["好的，取消费会在一到三个工作日内原路退还，司机这边我们也会做相应处理。", "Done: the fee will be refunded to your original payment in 1–3 working days, and we'll deal with the driver accordingly.", "Vâng, phí hủy sẽ hoàn về tài khoản gốc trong 1–3 ngày làm việc, phía tài xế chúng tôi cũng sẽ xử lý tương ứng."],
                say: [["我希望退还取消费，另外请提醒司机，雨天让乘客取消对乘客很不公平。", "I'd like the fee refunded, and please remind the driver that making riders cancel in the rain is unfair.", "Tôi muốn được hoàn phí hủy, ngoài ra nhờ nhắc tài xế, bắt khách hủy chuyến ngày mưa rất bất công với khách.", "detailed"], ["请退还取消费。", "Please refund the cancellation fee.", "Xin hoàn lại phí hủy.", "direct"], ["麻烦您帮我把费用退回来，谢谢。", "Could you refund the fee for me, please? Thanks.", "Phiền bạn hoàn phí giúp tôi, cảm ơn.", "polite"]],
                wrong: ["我希望司机给我唱首歌。", "I'd like the driver to sing me a song.", "Tôi muốn tài xế hát cho tôi một bài."],
              },
            ],
          },
          {
            npc: ["您好，这里是滴滴客服。我看到您刚才的订单有一笔取消费，请问是对这个有疑问吗？", "Hello, DiDi support. I see a cancellation fee on your last order; is that what you're calling about?", "Xin chào, tổng đài DiDi. Tôi thấy đơn vừa rồi của bạn có phí hủy, bạn có thắc mắc về khoản đó không?"],
            ok: ["好的，您可以在对话框里上传截图，我们收到后马上审核。", "Fine; upload the screenshots in the chat window and we'll review them at once.", "Vâng, bạn có thể tải ảnh chụp lên khung chat, chúng tôi nhận được sẽ xét duyệt ngay."],
            say: [["对，司机到了以后说不想去西湖那边，让我自己取消，结果扣了我八块，我有聊天记录为证。", "Yes. The driver arrived, said he didn't want to go to West Lake and told me to cancel; I was charged 8 yuan. I have the chat as proof.", "Đúng, tài xế đến rồi nói không muốn đi Tây Hồ, bảo tôi tự hủy, kết quả trừ tôi tám tệ, tôi có đoạn chat làm bằng chứng.", "detailed"], ["是的，这笔取消费不应该是我的。", "Yes, that fee shouldn't be mine.", "Đúng, phí hủy này không phải của tôi.", "direct"], ["是的，麻烦您核实一下，责任在司机。", "Yes. Please verify it; the driver was at fault.", "Vâng, phiền bạn kiểm tra, lỗi là do tài xế.", "polite"]],
            more: [
              {
                npc: ["截图已收到。另外想确认一下，您现在还需要叫车吗？外面雨很大。", "Screenshots received. Also, do you still need a car? It's pouring outside.", "Đã nhận ảnh. Ngoài ra muốn xác nhận, bạn còn cần gọi xe không? Ngoài trời mưa to lắm."],
                ok: ["好的，我帮您优先派单，并发一张五元的补偿券。", "OK, I'll prioritise your request and send a 5-yuan compensation coupon.", "Vâng, tôi ưu tiên điều xe cho bạn và gửi một phiếu bồi thường năm tệ."],
                say: [["需要的，如果能优先派车就太好了，我已经等了二十分钟。", "Yes; it'd be great if you could prioritise me. I've waited twenty minutes.", "Cần ạ, nếu được ưu tiên điều xe thì tốt quá, tôi đã đợi hai mươi phút rồi.", "detailed"], ["需要，谢谢。", "Yes, thanks.", "Cần, cảm ơn.", "direct"], ["要的要的，再淋下去我就成落汤鸡了！", "Yes please, any more rain and I'll be a drowned rat!", "Cần chứ cần chứ, dầm mưa nữa là tôi thành chuột lột mất!", "colloquial"]],
                wrong: ["不用了，我打算在雨里散步到天亮。", "No thanks, I'll stroll in the rain till dawn.", "Không cần, tôi định dạo trong mưa đến sáng."],
              },
            ],
          },
          {
            npc: ["您好，您的申诉已经转到我这里。请您简单描述一下当时的情况。", "Hello, your dispute has been passed to me. Please briefly describe what happened.", "Xin chào, khiếu nại của bạn đã chuyển đến tôi. Xin mô tả ngắn gọn tình huống lúc đó."],
            ok: ["感谢您这么清楚地说明情况。根据规定，这种情况取消费由司机承担。", "Thank you for explaining so clearly. Under our rules the driver bears the fee in this case.", "Cảm ơn bạn đã nói rõ ràng. Theo quy định, trường hợp này phí hủy do tài xế chịu."],
            say: [["司机七点零五到达，七点零八发消息说路太堵不去了，让我取消，所以这笔费用不该由我承担。", "The driver arrived at 7:05, messaged at 7:08 that traffic was too bad and told me to cancel, so the fee shouldn't be mine.", "Tài xế đến lúc bảy giờ năm phút, bảy giờ tám nhắn là đường tắc không đi, bảo tôi hủy, nên khoản phí này không phải tôi chịu.", "detailed"], ["司机让我取消的，不是我的责任。", "The driver told me to cancel; it's not my fault.", "Tài xế bảo tôi hủy, không phải lỗi của tôi.", "direct"], ["好的。简单说，是司机要求取消，我这儿有截图可以证明。", "Sure. In short, the driver asked for the cancellation, and I have screenshots to prove it.", "Vâng. Nói ngắn gọn là tài xế yêu cầu hủy, tôi có ảnh chụp chứng minh.", "polite"]],
            more: [
              {
                npc: ["处理结果会通过短信通知您。请问您对本次服务还有其他意见吗？", "You'll get the result by text. Any other feedback on this service?", "Kết quả xử lý sẽ báo qua tin nhắn. Bạn còn ý kiến gì khác về dịch vụ lần này không?"],
                ok: ["您的建议我们已经记录，会反馈给产品团队。", "We've noted your suggestion and will pass it to the product team.", "Chúng tôi đã ghi nhận đề xuất của bạn và sẽ phản hồi cho nhóm sản phẩm."],
                say: [["建议在应用里加一个“司机要求取消”的按钮，这样乘客就不用每次打电话了。", "Add a 'driver asked me to cancel' button in the app so riders don't have to call every time.", "Đề nghị thêm nút “tài xế yêu cầu hủy” trong ứng dụng, để khách không phải gọi điện mỗi lần.", "detailed"], ["没有了，谢谢。", "No, that's all, thanks.", "Không còn, cảm ơn.", "direct"], ["您处理得很专业，谢谢您。", "You handled it very professionally, thank you.", "Bạn xử lý rất chuyên nghiệp, cảm ơn bạn.", "polite"]],
                wrong: ["我的意见是应该把车涂成粉色。", "My feedback is to paint the cars pink.", "Ý kiến của tôi là nên sơn xe màu hồng."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["行程偏离路线", "The car leaves the route", "Xe đi chệch tuyến"],
        bg: "didi_car_interior",
        npc: SUPPORT,
        hot: H("didi_car_interior", "nav", "window", "belt", "receipt"),
        keys: ["偏离", "安全", "行程分享", "紧急联系人", "确认", "警惕"],
        opts: [
          ["我现在一切正常。司机说前面封路才绕行的，不过麻烦你们继续监控，我也会开着行程分享。", "I'm fine. The driver says the road ahead is closed so he detoured, but please keep monitoring; I'll keep trip sharing on too.", "Tôi hiện vẫn ổn. Tài xế nói phía trước cấm đường nên đi vòng, nhưng phiền các bạn tiếp tục theo dõi, tôi cũng sẽ bật chia sẻ hành trình.", true, ["Answer the safety question first, give the reason, then ask for continued monitoring: calm but alert.", "Trả lời câu hỏi an toàn trước, nêu lý do, rồi đề nghị tiếp tục theo dõi: bình tĩnh nhưng cảnh giác."]],
          ["我是安全的，路线偏离是因为前面有积水，司机跟我确认过了。", "I'm safe; we left the route because of flooding ahead, and the driver checked with me.", "Tôi an toàn, xe chệch tuyến vì phía trước bị ngập, tài xế đã xác nhận với tôi."],
          ["暂时没事，但我有点不放心，请帮我把行程发给紧急联系人。", "I'm OK for now but a little uneasy; please send the trip to my emergency contact.", "Tạm thời không sao, nhưng tôi hơi lo, xin gửi hành trình cho người liên hệ khẩn cấp của tôi."],
        ],
        wrong: [
          ["偏离路线没关系，我想去海边看日出。", "Leaving the route's fine; I want to see the sunrise at the beach.", "Chệch tuyến không sao, tôi muốn ra biển ngắm bình minh."],
          ["你们为什么打电话？我在睡觉。", "Why are you calling? I'm asleep.", "Sao các bạn gọi điện? Tôi đang ngủ."],
        ],
        v: [
          {
            npc: ["您好，这里是滴滴安全中心。系统检测到您的行程偏离了规划路线，请问您现在安全吗？", "Hello, DiDi Safety Centre. The system shows your trip has left the planned route. Are you safe?", "Xin chào, trung tâm an toàn DiDi. Hệ thống phát hiện chuyến đi của bạn chệch khỏi tuyến dự kiến, bạn hiện có an toàn không?"],
            ok: ["好的，我们会全程关注您的行程，有任何异常请随时点击一键报警。", "Fine; we'll watch your trip the whole way. If anything's wrong, tap the one-touch alarm.", "Vâng, chúng tôi sẽ theo dõi suốt chuyến, có bất thường gì xin bấm nút báo động một chạm."],
            more: [
              {
                npc: ["为了您的安全，我们建议您确认一下车牌号和司机信息是否和订单一致。", "For your safety, please check the plate and driver match the order.", "Vì an toàn, chúng tôi đề nghị bạn kiểm tra biển số và thông tin tài xế có khớp với đơn không."],
                ok: ["非常好，您的警惕性很高。祝您一路平安。", "Very good, you're very alert. Safe travels.", "Rất tốt, bạn rất cảnh giác. Chúc bạn thượng lộ bình an."],
                say: [["我上车前已经核对过了，车牌和照片都一致，司机也一直很客气。", "I checked before getting in: the plate and photo match, and the driver has been polite.", "Tôi đã đối chiếu trước khi lên xe, biển số và ảnh đều khớp, tài xế cũng rất lịch sự.", "detailed"], ["核对过了，一致。", "Checked, they match.", "Kiểm tra rồi, khớp.", "direct"], ["好的，谢谢提醒，我再看一眼。", "OK, thanks for the reminder; I'll look again.", "Vâng, cảm ơn đã nhắc, tôi xem lại lần nữa.", "polite"]],
                wrong: ["车牌号是我的生日。", "The plate number is my birthday.", "Biển số là ngày sinh của tôi."],
              },
            ],
          },
          {
            npc: ["您好，打扰了。我们发现车辆绕行了将近五公里，想跟您确认一下情况。", "Hello, sorry to bother you. The car has detoured nearly five kilometres; we'd like to check in.", "Xin chào, xin lỗi làm phiền. Chúng tôi thấy xe đi vòng gần năm cây số, muốn xác nhận tình hình với bạn."],
            ok: ["了解，绕行产生的费用如果有疑问，行程结束后可以在线申诉。", "Understood. If the detour affects the fare, you can dispute it online after the trip.", "Đã rõ, nếu có thắc mắc về phí đi vòng, sau chuyến đi có thể khiếu nại trực tuyến."],
            say: [["谢谢关心。我是安全的，司机说断桥那边积水封路了，不过我会一直开着行程分享。", "Thanks for checking. I'm safe; the driver says the road by Broken Bridge is flooded and closed, but I'll keep sharing my trip.", "Cảm ơn đã quan tâm. Tôi an toàn, tài xế nói chỗ Đoạn Kiều ngập nên cấm đường, nhưng tôi sẽ bật chia sẻ hành trình suốt.", "detailed"], ["我没事，是因为封路。", "I'm fine; the road was closed.", "Tôi không sao, do cấm đường.", "direct"], ["我暂时安全，但请你们继续关注，谢谢。", "I'm safe for now, but please keep watching, thank you.", "Tạm thời tôi an toàn, nhưng xin tiếp tục theo dõi, cảm ơn.", "polite"]],
            more: [
              {
                npc: ["请问您设置紧急联系人了吗？我们可以帮您自动发送行程信息。", "Have you set an emergency contact? We can send them your trip automatically.", "Bạn đã cài người liên hệ khẩn cấp chưa? Chúng tôi có thể tự động gửi thông tin hành trình."],
                ok: ["已为您开启自动分享，对方会收到实时位置。", "Auto-sharing is on; they'll see your live location.", "Đã bật chia sẻ tự động, người đó sẽ nhận được vị trí theo thời gian thực."],
                say: [["设置了，是我的同事小李，麻烦帮我开启自动分享。", "Yes, my colleague 小李; please turn on auto-sharing.", "Cài rồi, là đồng nghiệp 小李 của tôi, phiền bật chia sẻ tự động giúp.", "detailed"], ["设置了，请帮我发送。", "Yes, please send it.", "Cài rồi, xin gửi giúp tôi.", "direct"], ["有的，发吧，这样她也放心。", "Yes, send it; that'll put her mind at ease.", "Có, gửi đi, vậy cô ấy cũng yên tâm.", "colloquial"]],
                wrong: ["我的紧急联系人是一只猫。", "My emergency contact is a cat.", "Người liên hệ khẩn cấp của tôi là một con mèo."],
              },
            ],
          },
          {
            npc: ["您好，系统提示您的车辆长时间偏离路线。如果不方便说话，您可以只回答“是”或“不是”。您安全吗？", "Hello, the system shows your car off-route for a while. If you can't talk freely, just say yes or no. Are you safe?", "Xin chào, hệ thống báo xe của bạn chệch tuyến khá lâu. Nếu không tiện nói, bạn chỉ cần trả lời “có” hoặc “không”. Bạn có an toàn không?"],
            ok: ["收到。我们会保持关注，十分钟后再回访一次。", "Noted. We'll keep watching and call back in ten minutes.", "Đã nhận. Chúng tôi sẽ tiếp tục theo dõi, mười phút sau gọi lại một lần."],
            say: [["是，我安全。司机为了避开积水换了路，导航上能看到我们正在往目的地走。", "Yes, I'm safe. The driver changed route to avoid flooding; the map shows we're heading to my destination.", "Có, tôi an toàn. Tài xế đổi đường để tránh ngập, bản đồ cho thấy đang đi về điểm đến.", "detailed"], ["是，安全。", "Yes, safe.", "Có, an toàn.", "direct"], ["谢谢你们这么警惕，我没事，就是路有点绕。", "Thanks for being so alert; I'm fine, the route's just a bit roundabout.", "Cảm ơn các bạn cảnh giác như vậy, tôi không sao, chỉ là đường hơi vòng.", "polite"]],
            more: [
              {
                npc: ["好的。行程结束后，如果费用有异常，请记得及时反馈。", "OK. After the trip, if the fare looks wrong, please tell us promptly.", "Vâng. Sau chuyến đi, nếu phí có bất thường, nhớ phản hồi kịp thời."],
                ok: ["不客气，这是我们应该做的。", "You're welcome; it's our job.", "Không có gì, đó là việc chúng tôi nên làm."],
                say: [["好的，到家后我会仔细看行程单，有问题再联系你们。", "OK, I'll check the receipt carefully at home and contact you if needed.", "Vâng, về nhà tôi sẽ xem kỹ hóa đơn, có vấn đề sẽ liên hệ lại.", "detailed"], ["明白，谢谢。", "Understood, thanks.", "Hiểu rồi, cảm ơn.", "direct"], ["谢谢您，今晚辛苦了。", "Thank you; a long night for you.", "Cảm ơn bạn, tối nay vất vả rồi.", "warm"]],
                wrong: ["费用异常的话我就把车开走。", "If the fare's wrong, I'll drive off with the car.", "Nếu phí bất thường thì tôi lái xe đi luôn."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["绕路多收费", "Overcharged for a detour", "Bị tính thêm vì đi vòng"],
        bg: "rainy_hangzhou_street",
        npc: SUPPORT,
        hot: H("rainy_hangzhou_street", "plate", "tower", "store", "lamp"),
        keys: ["绕路", "多收", "合理", "差价", "申诉", "处理结果"],
        prop: { type: "didi_fare_dispute", prompt: ["Find the charge caused by the detour and appeal it.", "Tìm khoản phí do đi vòng và khiếu nại."], ctx: { fares: "hangzhou_detour", appeal: true } },
        opts: [
          ["我理解封路需要绕行，但{items}比平时多了将近一倍，能不能按原规划路线重新计算，退还差价？", "I understand the closure meant a detour, but the {items} is nearly double the usual. Could you recalculate on the planned route and refund the difference?", "Tôi hiểu cấm đường phải đi vòng, nhưng {items} gần gấp đôi bình thường. Có thể tính lại theo tuyến dự kiến và hoàn chênh lệch không?", true, ["Acknowledge the reason, quantify the problem, propose a concrete fix.", "Thừa nhận lý do, nêu con số cụ thể, đề xuất cách giải quyết rõ ràng."]],
          ["{items}明显多收了，我想申诉，希望能给个合理的说法。", "The {items} is clearly overcharged; I'd like to appeal and get a fair explanation.", "{items} rõ ràng bị tính thừa, tôi muốn khiếu nại, mong có lời giải thích hợp lý."],
          ["我对{items}有疑问，绕路不是我要求的，麻烦核实一下。", "I'm querying the {items}: I didn't ask for the detour. Please check.", "Tôi có thắc mắc về {items}, đi vòng không phải do tôi yêu cầu, phiền kiểm tra."],
        ],
        wrong: [
          ["我想多付一点，司机很帅。", "I'd like to pay extra; the driver is handsome.", "Tôi muốn trả thêm, tài xế đẹp trai."],
          ["绕路的意思是车在原地转圈。", "A detour means the car spins on the spot.", "Đi vòng nghĩa là xe xoay vòng tại chỗ."],
        ],
        v: [
          {
            npc: ["您好，滴滴客服。看到您对昨晚的订单提交了费用申诉，请问具体是哪一项有问题？", "Hello, DiDi support. You've appealed last night's fare; which item is the problem?", "Xin chào, tổng đài DiDi. Thấy bạn gửi khiếu nại phí cho đơn tối qua, cụ thể khoản nào có vấn đề?"],
            ok: ["您的要求合理。我这边按原规划路线重新计算，差价二十一元会原路退还。", "Your request is reasonable. Recalculating on the planned route, the 21-yuan difference will be refunded.", "Yêu cầu của bạn hợp lý. Tôi tính lại theo tuyến dự kiến, chênh lệch hai mươi mốt tệ sẽ hoàn về tài khoản gốc."],
            more: [
              {
                npc: ["另外，因为昨晚的封路是客观原因，司机这边不会受处罚。您能接受这个处理结果吗？", "Also, as the closure was beyond anyone's control, the driver won't be penalised. Can you accept this outcome?", "Ngoài ra, vì cấm đường tối qua là nguyên nhân khách quan, tài xế sẽ không bị phạt. Bạn chấp nhận kết quả xử lý này chứ?"],
                ok: ["谢谢您的理解，我们会把您的好评转达给司机。", "Thanks for understanding; we'll pass your kind words to the driver.", "Cảm ơn bạn đã thông cảm, chúng tôi sẽ chuyển lời khen của bạn tới tài xế."],
                say: [["可以接受。司机昨晚其实很负责，我只是觉得费用不该由乘客承担。", "I accept. The driver was actually very responsible; I just felt the rider shouldn't bear the cost.", "Tôi chấp nhận. Tài xế tối qua thực ra rất có trách nhiệm, tôi chỉ thấy khách không nên chịu khoản phí đó.", "detailed"], ["可以，没问题。", "Yes, that's fine.", "Được, không vấn đề.", "direct"], ["很合理，谢谢您这么快处理。", "Very fair; thanks for dealing with it so fast.", "Rất hợp lý, cảm ơn bạn xử lý nhanh như vậy.", "polite"]],
                wrong: ["我不接受，我要司机赔我一辆车。", "No, I want the driver to give me a car.", "Không, tôi muốn tài xế đền tôi một chiếc xe."],
              },
            ],
          },
          {
            npc: ["您好，关于您的费用申诉，系统显示车辆确实绕行了四点六公里。您是希望全额退款，还是退差价？", "Hello. About your appeal: the system confirms a 4.6 km detour. Do you want a full refund or just the difference?", "Xin chào, về khiếu nại phí của bạn, hệ thống cho thấy xe đúng là đi vòng bốn phẩy sáu cây số. Bạn muốn hoàn toàn bộ hay hoàn chênh lệch?"],
            ok: ["好的，差价已经提交退款，处理结果会在二十四小时内通知您。", "Fine; the refund of the difference is submitted, and you'll hear within 24 hours.", "Vâng, chênh lệch đã gửi yêu cầu hoàn, kết quả xử lý sẽ báo trong hai mươi bốn giờ."],
            say: [["退差价就可以了，毕竟我确实坐车到家了，全额退款不太合理。", "Just the difference; I did get home, so a full refund wouldn't be fair.", "Hoàn chênh lệch là được, dù sao tôi cũng đã về đến nhà, hoàn hết thì không hợp lý.", "detailed"], ["退差价吧。", "The difference, please.", "Hoàn chênh lệch đi.", "direct"], ["退差价就好，我只是想要个公平。", "The difference is fine; I just want it to be fair.", "Hoàn chênh lệch là được, tôi chỉ muốn công bằng.", "polite"]],
            more: [
              {
                npc: ["感谢您的理性沟通。请问还需要我帮您处理其他问题吗？", "Thank you for being so reasonable. Anything else I can help with?", "Cảm ơn bạn đã trao đổi lý trí. Bạn còn cần tôi xử lý vấn đề gì khác không?"],
                ok: ["我已经记下了，会作为改进建议提交。祝您生活愉快。", "Noted; I'll submit it as a suggestion. Have a good day.", "Tôi đã ghi lại, sẽ gửi như một đề xuất cải tiến. Chúc bạn vui vẻ."],
                say: [["没有了。不过建议封路的时候，系统能自动提醒乘客费用可能变化。", "No. But maybe the system could warn riders when a closure might change the fare.", "Không còn. Nhưng đề nghị khi cấm đường, hệ thống tự nhắc khách là phí có thể thay đổi.", "detailed"], ["没有了，谢谢。", "No, thanks.", "Không còn, cảm ơn.", "direct"], ["没有啦，您辛苦了！", "Nothing else, thanks for your work!", "Không còn đâu, bạn vất vả rồi!", "warm"]],
                wrong: ["请帮我预订一张去月球的机票。", "Please book me a flight to the moon.", "Xin đặt giúp tôi vé máy bay lên mặt trăng."],
              },
            ],
          },
          {
            npc: ["您好，我是负责费用审核的客服。请问您希望我们怎么处理这笔订单？", "Hello, I handle fare reviews. How would you like us to handle this order?", "Xin chào, tôi là nhân viên phụ trách xét duyệt phí. Bạn muốn chúng tôi xử lý đơn này thế nào?"],
            ok: ["明白。我们会参考同时段原路线的价格，把多收的部分退还给您。", "Understood. We'll use the price for the original route at that time and refund the extra.", "Hiểu rồi. Chúng tôi sẽ tham chiếu giá tuyến gốc cùng thời điểm và hoàn lại phần thu thừa."],
            say: [["我希望按原路线计费。绕行四点六公里不是我的选择，这部分费用应该退还。", "I'd like to be billed for the original route. The 4.6 km detour wasn't my choice, so that part should be refunded.", "Tôi muốn tính phí theo tuyến gốc. Đi vòng bốn phẩy sáu cây số không phải do tôi chọn, phần phí đó nên được hoàn.", "detailed"], ["按原路线算，退多收的钱。", "Bill the original route and refund the extra.", "Tính theo tuyến gốc, hoàn tiền thu thừa.", "direct"], ["麻烦按规划路线重新算一下，谢谢。", "Please recalculate on the planned route, thanks.", "Phiền tính lại theo tuyến dự kiến, cảm ơn.", "polite"]],
            more: [
              {
                npc: ["好的。我们也注意到您昨天还有一笔取消费申诉，已经一并处理完毕。", "OK. We also see yesterday's cancellation-fee appeal; that's been settled too.", "Vâng. Chúng tôi cũng thấy hôm qua bạn có khiếu nại phí hủy, đã xử lý xong cùng lúc."],
                ok: ["不客气，有问题随时联系我们。", "You're welcome; contact us any time.", "Không có gì, có vấn đề cứ liên hệ chúng tôi."],
                say: [["太好了，两件事都解决了。这次的处理效率比我想象的高。", "Great, both sorted. Faster than I expected.", "Tốt quá, cả hai việc đều giải quyết xong. Lần này xử lý nhanh hơn tôi tưởng.", "detailed"], ["好的，谢谢。", "OK, thank you.", "Vâng, cảm ơn.", "direct"], ["哇，效率真高，谢谢！", "Wow, efficient, thanks!", "Oa, nhanh thật, cảm ơn!", "colloquial"]],
                wrong: ["我还想投诉昨天的月亮太圆。", "I'd also like to complain the moon was too round yesterday.", "Tôi còn muốn khiếu nại hôm qua trăng tròn quá."],
              },
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["跟小李复盘", "Talking it over with 小李", "Ngồi nhìn lại với 小李"],
        bg: "shenzhen_office_exit",
        npc: XIAOLI,
        hot: H("shenzhen_office_exit", "exit", "coffee", "bus", "watch"),
        keys: ["维权", "理性", "证据", "评价", "体验", "反思"],
        opts: [
          ["这次让我明白，维权关键是保留证据、理性沟通，客服其实很愿意解决问题。", "This taught me that standing up for yourself is about keeping evidence and staying calm; support is actually keen to fix things.", "Lần này cho mình hiểu, bảo vệ quyền lợi quan trọng là giữ bằng chứng và trao đổi lý trí, tổng đài thật ra rất sẵn lòng giải quyết.", true, ["Draw a lesson (让我明白), name the two keys, end with a fair observation.", "Rút ra bài học (让我明白), nêu hai điểm mấu chốt, kết bằng một nhận xét công bằng."]],
          ["钱都退回来了。我给司机写了个好评，绕路不是他的错。", "The money's all back. I gave the driver a good review; the detour wasn't his fault.", "Tiền đã hoàn hết. Mình viết đánh giá tốt cho tài xế, đi vòng không phải lỗi anh ấy."],
          ["整体体验还不错，不过平台的规则如果能更透明，乘客就不用这么麻烦了。", "Overall not bad, but if the platform's rules were clearer riders wouldn't have so much hassle.", "Nhìn chung trải nghiệm khá ổn, nhưng nếu quy tắc nền tảng minh bạch hơn thì khách đỡ phiền."],
        ],
        wrong: [
          ["我决定以后只骑骆驼上班。", "I've decided to ride a camel to work from now on.", "Mình quyết định từ giờ cưỡi lạc đà đi làm."],
          ["客服说我可以免费坐一年飞机。", "Support said I can fly free for a year.", "Tổng đài nói mình được đi máy bay miễn phí một năm."],
        ],
        v: [
          {
            npc: ["听说你这两天跟滴滴客服打了好几个电话？最后怎么样了？", "I hear you've had several calls with DiDi support these two days. How did it end?", "Nghe nói hai hôm nay cậu gọi tổng đài DiDi mấy lần? Cuối cùng thế nào?"],
            ok: ["厉害！换成我，可能早就发火了。", "Impressive! I'd have lost my temper long ago.", "Giỏi thật! Là mình chắc nổi nóng từ lâu rồi."],
            more: [
              {
                npc: ["你要不要把这些经验写下来？下周在深圳的大会上正好可以讲。", "Why not write it up? It'd be perfect for next week's conference in Shenzhen.", "Cậu có muốn viết lại kinh nghiệm này không? Hội nghị ở Thâm Quyến tuần sau nói được luôn."],
                ok: ["我帮你看看稿子，到时候肯定很精彩。", "I'll look over your draft; it'll be great.", "Mình xem bản nháp giúp cậu, lúc đó chắc chắn rất hay."],
                say: [["好主意，我可以从乘客的角度谈谈平台规则和用户体验。", "Good idea; I can talk about platform rules and user experience from a rider's view.", "Ý hay, mình có thể nói về quy tắc nền tảng và trải nghiệm người dùng từ góc độ hành khách.", "detailed"], ["好，我写一下。", "OK, I'll write it.", "Được, mình viết.", "direct"], ["可以啊，就是不知道会不会太紧张。", "Sure, though I might be nervous.", "Được chứ, chỉ không biết có run quá không.", "colloquial"]],
                wrong: ["大会上我打算表演魔术。", "I plan to do magic tricks at the conference.", "Ở hội nghị mình định biểu diễn ảo thuật."],
              },
            ],
          },
          {
            npc: ["喝杯咖啡吧，你这几天辛苦了。投诉的事情都解决了吗？", "Have a coffee; you've had a rough few days. Is the complaint all sorted?", "Uống cốc cà phê đi, mấy hôm nay cậu vất vả rồi. Chuyện khiếu nại giải quyết xong chưa?"],
            ok: ["你这心态真好，就该这样。", "What a good attitude; that's how it should be.", "Tâm thái của cậu tốt thật, nên như vậy."],
            say: [["都解决了，差价和取消费都退了。我还给司机写了好评，他其实挺负责的。", "All sorted: the difference and the cancellation fee were refunded. I even reviewed the driver well; he was responsible.", "Xong hết rồi, chênh lệch và phí hủy đều được hoàn. Mình còn viết đánh giá tốt cho tài xế, anh ấy thật ra rất có trách nhiệm.", "detailed"], ["解决了，钱都退了。", "Sorted; all refunded.", "Xong rồi, tiền hoàn hết.", "direct"], ["搞定了！靠证据说话，一点都不难。", "Done! Let the evidence speak; not hard at all.", "Xong rồi! Để bằng chứng lên tiếng, chẳng khó gì.", "colloquial"]],
            more: [
              {
                npc: ["说实话，你觉得网约车和地铁，以后你会更依赖哪个？", "Honestly, which will you rely on more from now on, ride-hailing or the metro?", "Nói thật, sau này cậu sẽ dựa vào cái nào nhiều hơn, xe công nghệ hay tàu điện?"],
                ok: ["我也是这么想的，各有各的用处。", "Same here; each has its place.", "Mình cũng nghĩ vậy, mỗi cái có chỗ dùng riêng."],
                say: [["日常通勤肯定是地铁，又准时又便宜；网约车适合深夜或者带行李的时候。", "Daily commuting, the metro, punctual and cheap; ride-hailing for late nights or luggage.", "Đi làm hằng ngày chắc chắn là tàu điện, vừa đúng giờ vừa rẻ; xe công nghệ hợp lúc đêm khuya hoặc mang hành lý.", "detailed"], ["地铁为主，打车为辅。", "Metro mainly, cars as backup.", "Tàu điện là chính, gọi xe là phụ.", "direct"], ["当然是地铁啦，可以省下钱买咖啡！", "The metro, obviously, so I can save for coffee!", "Tất nhiên là tàu điện rồi, tiết kiệm tiền mua cà phê!", "colloquial"]],
                wrong: ["我以后只坐热气球。", "From now on, only hot-air balloons.", "Sau này mình chỉ đi khinh khí cầu."],
              },
            ],
          },
          {
            npc: ["这几天的事情，你最大的收获是什么？", "What's your biggest takeaway from these few days?", "Mấy hôm nay, thu hoạch lớn nhất của cậu là gì?"],
            ok: ["说得太好了，这比任何课本都有用。", "Well said; more useful than any textbook.", "Nói hay quá, còn hữu ích hơn bất kỳ sách giáo khoa nào."],
            say: [["最大的收获是学会了冷静地用中文维权：先讲事实，再讲规则，最后提出要求。", "Learning to stand up for myself calmly in Chinese: facts first, then rules, then the request.", "Thu hoạch lớn nhất là học được cách bình tĩnh bảo vệ quyền lợi bằng tiếng Trung: nói sự thật trước, rồi quy tắc, cuối cùng là yêu cầu.", "detailed"], ["要保留证据，理性沟通。", "Keep evidence, talk calmly.", "Phải giữ bằng chứng, trao đổi lý trí.", "direct"], ["别生气，有理不在声高嘛。", "Don't get angry; being right doesn't need volume.", "Đừng nổi nóng, có lý đâu cần nói to.", "colloquial"]],
            more: [
              {
                npc: ["那你会给这次的整体体验打几分？", "So what score would you give the whole experience?", "Vậy cậu chấm trải nghiệm lần này mấy điểm?"],
                ok: ["很客观的评价，客服看到了一定会改进。", "A fair rating; support will improve if they read it.", "Đánh giá rất khách quan, tổng đài đọc được chắc sẽ cải thiện."],
                say: [["我给四分。问题解决得很好，但如果一开始系统就能识别司机的责任，就更完美了。", "Four. They solved it well, but if the system spotted the driver's fault from the start, it'd be perfect.", "Mình cho bốn điểm. Giải quyết rất tốt, nhưng nếu ngay từ đầu hệ thống nhận ra lỗi tài xế thì hoàn hảo hơn.", "detailed"], ["四分吧。", "Four, I'd say.", "Bốn điểm.", "direct"], ["四分，留一分让他们进步！", "Four; one point left for them to earn!", "Bốn điểm, chừa một điểm để họ tiến bộ!", "colloquial"]],
                wrong: ["我给一百分，因为下雨很漂亮。", "A hundred, because the rain was pretty.", "Mình cho một trăm điểm, vì mưa rất đẹp."],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["深圳智慧交通大会", "Shenzhen Smart Mobility Summit", "Hội nghị giao thông thông minh Thâm Quyến"],
    summary: ["On stage with a transport expert: coverage gaps, the last mile, pricing algorithms and data privacy, and finally your own proposal.", "Trên sân khấu với chuyên gia giao thông: khoảng trống phủ sóng, chặng cuối, thuật toán định giá và quyền riêng tư dữ liệu, cuối cùng là đề xuất của chính bạn."],
    events: [
      {
        id: "e1",
        title: ["开场提问", "The opening question", "Câu hỏi mở màn"],
        bg: "tech_conference_stage",
        npc: SPEAKER,
        hot: H("tech_conference_stage", "screen", "chart", "mic", "podium"),
        keys: ["覆盖率", "通勤", "规划", "数据", "郊区", "瓶颈"],
        opts: [
          ["数据很亮眼，但我想追问一下：郊区的覆盖率怎么样？很多人的通勤瓶颈其实在地铁站到家的那几公里。", "Impressive figures, but may I press you on suburban coverage? For many people the commuting bottleneck is the few kilometres from station to home.", "Số liệu rất ấn tượng, nhưng tôi muốn hỏi thêm: tỷ lệ phủ ở ngoại ô thế nào? Nút thắt đi lại của nhiều người thật ra là vài cây số từ ga về nhà.", true, ["Acknowledge (数据很亮眼), then 追问 a follow-up, then explain why it matters.", "Ghi nhận (数据很亮眼), rồi 追问 hỏi tiếp, rồi giải thích vì sao quan trọng."]],
          ["请问在规划新线路的时候，你们是怎么平衡市中心和郊区的需求的？", "When planning new lines, how do you balance downtown and suburban demand?", "Xin hỏi khi quy hoạch tuyến mới, các ông cân bằng nhu cầu trung tâm và ngoại ô thế nào?"],
          ["您提到覆盖率达到百分之九十，这个数据是按人口算还是按面积算的？", "You said ninety percent coverage; is that by population or by area?", "Ông nói tỷ lệ phủ đạt chín mươi phần trăm, số liệu này tính theo dân số hay theo diện tích?"],
        ],
        wrong: [
          ["请问您的话筒是在哪里买的？", "Where did you buy your microphone?", "Xin hỏi micro của ông mua ở đâu?"],
          ["我觉得地铁应该改成游泳池。", "I think the metro should become a swimming pool.", "Tôi nghĩ tàu điện nên đổi thành bể bơi."],
        ],
        v: [
          {
            npc: ["深圳地铁站点五百米覆盖率已经超过百分之九十。下面是提问时间，那位朋友请讲。", "Over ninety percent of Shenzhen is within 500 m of a metro station. Questions now; yes, you, please.", "Tỷ lệ phủ ga tàu trong vòng 500 mét ở Thâm Quyến đã vượt chín mươi phần trăm. Giờ là phần hỏi đáp, mời bạn kia."],
            ok: ["问得很到位。郊区覆盖确实是我们的短板，我们正在用接驳公交和共享单车来补。", "Spot-on question. Suburban coverage is our weak spot; we're filling it with feeder buses and shared bikes.", "Hỏi rất trúng. Phủ sóng ngoại ô đúng là điểm yếu, chúng tôi đang bù bằng xe buýt trung chuyển và xe đạp chia sẻ."],
            more: [
              {
                npc: ["你在深圳生活，你觉得哪种接驳方式最实用？", "You live in Shenzhen; which feeder option is most practical for you?", "Bạn sống ở Thâm Quyến, bạn thấy cách trung chuyển nào thiết thực nhất?"],
                ok: ["很有价值的一线反馈，谢谢。", "Valuable feedback from the front line, thanks.", "Phản hồi thực tế rất có giá trị, cảm ơn."],
                say: [["共享单车最灵活，但下雨天就不行了，所以接驳公交的班次还需要更密一些。", "Shared bikes are the most flexible, but useless in rain, so feeder buses need to run more often.", "Xe đạp chia sẻ linh hoạt nhất, nhưng trời mưa thì không được, nên xe buýt trung chuyển cần dày chuyến hơn.", "detailed"], ["共享单车，但公交要更多。", "Shared bikes, but more buses too.", "Xe đạp chia sẻ, nhưng cần nhiều xe buýt hơn.", "direct"], ["从我个人的通勤经验来看，共享单车和公交需要互补。", "From my own commute, bikes and buses need to complement each other.", "Từ kinh nghiệm đi làm của tôi, xe đạp và xe buýt cần bổ sung cho nhau.", "formal"]],
                wrong: ["我最喜欢坐直升机上班。", "I prefer to take a helicopter to work.", "Tôi thích đi trực thăng đi làm nhất."],
              },
            ],
          },
          {
            npc: ["过去十年，我们的轨道交通里程翻了三倍。有没有问题？请大胆提。", "Our rail network has tripled in ten years. Any questions? Don't be shy.", "Mười năm qua, chiều dài đường sắt đô thị của chúng tôi tăng gấp ba. Có câu hỏi không? Cứ mạnh dạn."],
            ok: ["好问题。我们现在用手机信令数据分析通勤热点，优先规划需求最集中的区域。", "Good question. We now use mobile signalling data to map commuting hotspots and plan where demand is densest.", "Câu hỏi hay. Chúng tôi dùng dữ liệu tín hiệu điện thoại để phân tích điểm nóng đi lại, ưu tiên quy hoạch khu vực nhu cầu tập trung nhất."],
            say: [["里程翻倍确实了不起。我想问，新线路规划时，你们依据哪些数据判断郊区的真实需求？", "Tripling is remarkable. What data do you rely on to judge real suburban demand when planning lines?", "Tăng gấp ba quả thật đáng nể. Tôi muốn hỏi, khi quy hoạch tuyến mới, các ông dựa vào số liệu nào để đánh giá nhu cầu thật ở ngoại ô?", "formal"], ["郊区的覆盖率高吗？", "Is suburban coverage high?", "Tỷ lệ phủ ở ngoại ô có cao không?", "direct"], ["请问规划线路时，郊区的通勤需求是怎么考虑的？", "How do you factor in suburban commuting when planning lines?", "Xin hỏi khi quy hoạch tuyến, nhu cầu đi lại ở ngoại ô được tính đến thế nào?", "polite"]],
            more: [
              {
                npc: ["不过有人担心，用手机数据做规划会侵犯隐私。你怎么看？", "But some worry that planning with phone data invades privacy. Your view?", "Nhưng có người lo dùng dữ liệu điện thoại để quy hoạch sẽ xâm phạm quyền riêng tư. Bạn nghĩ sao?"],
                ok: ["匿名化和公开透明，这正是我们努力的方向。", "Anonymisation and transparency: exactly what we're working on.", "Ẩn danh hóa và công khai minh bạch, đó chính là hướng chúng tôi đang nỗ lực."],
                say: [["只要数据经过匿名化处理，并且公开使用规则，我觉得是可以接受的。", "As long as the data is anonymised and the rules for its use are public, I find it acceptable.", "Miễn là dữ liệu được ẩn danh hóa và công khai quy tắc sử dụng, tôi thấy chấp nhận được.", "detailed"], ["匿名的话可以接受。", "Anonymised, it's acceptable.", "Nếu ẩn danh thì chấp nhận được.", "direct"], ["我认为关键在于监管和透明度。", "I think the key is oversight and transparency.", "Tôi cho rằng mấu chốt là giám sát và minh bạch.", "formal"]],
                wrong: ["隐私就是不让别人看我的鞋子。", "Privacy means not letting people see my shoes.", "Quyền riêng tư là không cho người khác xem giày của tôi."],
              },
            ],
          },
          {
            npc: ["这张图显示了早高峰的客流分布。台下的朋友，有什么想法吗？", "This chart shows the morning-peak passenger distribution. Any thoughts from the floor?", "Biểu đồ này cho thấy phân bố lượng khách giờ cao điểm sáng. Các bạn bên dưới có ý kiến gì không?"],
            ok: ["你观察得很细致，这正是我们下一阶段要解决的问题。", "Sharp observation; that's exactly our next-phase problem.", "Bạn quan sát rất tỉ mỉ, đó chính là vấn đề giai đoạn tới chúng tôi phải giải quyết."],
            say: [["从图上看，郊区站点早上七点前后压力最大，可是那里的线路最少，这个瓶颈有什么解决方案？", "The chart shows suburban stations peaking around 7 a.m. but having the fewest lines. What's the solution to that bottleneck?", "Nhìn biểu đồ, các ga ngoại ô chịu áp lực lớn nhất khoảng bảy giờ sáng, nhưng ở đó lại ít tuyến nhất, nút thắt này có giải pháp gì?", "formal"], ["郊区早高峰太挤了。", "Suburban morning peaks are too crowded.", "Giờ cao điểm sáng ở ngoại ô đông quá.", "direct"], ["我注意到郊区站点特别红，那边的通勤是不是最困难？", "I notice the suburban stations are bright red; is commuting hardest there?", "Tôi để ý các ga ngoại ô đỏ rực, đi lại ở đó có phải khó nhất không?", "polite"]],
            more: [
              {
                npc: ["如果给你一笔预算改善郊区通勤，你会优先投在哪里？", "If you had a budget to improve suburban commuting, where would you put it first?", "Nếu cho bạn một khoản ngân sách cải thiện đi lại ngoại ô, bạn ưu tiên đầu tư vào đâu?"],
                ok: ["务实的选择，投入小、见效快。", "A pragmatic choice: low cost, quick results.", "Lựa chọn thực tế, đầu tư nhỏ, hiệu quả nhanh."],
                say: [["我会先加密接驳公交和设置专用道，比新建地铁线成本低，见效也快。", "First, more frequent feeder buses with dedicated lanes; cheaper than a new metro line and faster to show results.", "Tôi sẽ tăng chuyến xe buýt trung chuyển và làm làn riêng trước, rẻ hơn xây tuyến tàu mới và hiệu quả nhanh.", "detailed"], ["先投在接驳公交上。", "Feeder buses first.", "Đầu tư vào xe buýt trung chuyển trước.", "direct"], ["我建议优先改善最后一公里的接驳。", "I'd prioritise last-mile connections.", "Tôi đề nghị ưu tiên cải thiện trung chuyển chặng cuối.", "formal"]],
                wrong: ["我会买很多气球放在站台上。", "I'd buy lots of balloons for the platforms.", "Tôi sẽ mua thật nhiều bóng bay đặt trên sân ga."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["最后一公里", "The last mile", "Chặng cuối cùng"],
        bg: "tech_conference_stage",
        npc: SPEAKER,
        hot: H("tech_conference_stage", "chart", "screen", "audience", "badge"),
        keys: ["最后一公里", "互补", "竞争", "接驳", "效率", "整合"],
        opts: [
          ["我认为网约车和公共交通应该是互补关系，特别是在最后一公里，两者整合起来效率最高。", "I see ride-hailing and public transport as complementary, especially for the last mile, where integrating them is most efficient.", "Tôi cho rằng xe công nghệ và giao thông công cộng nên bổ sung cho nhau, nhất là ở chặng cuối, kết hợp hai bên là hiệu quả nhất.", true, ["我认为… + 特别是… narrows a general claim to where it matters most.", "我认为… + 特别是… thu hẹp nhận định chung về chỗ quan trọng nhất."]],
          ["长距离靠地铁，短距离接驳靠网约车，这样分工比互相竞争更合理。", "Metro for long distances, ride-hailing for short connections; that division of labour beats competing.", "Quãng dài dựa vào tàu điện, trung chuyển ngắn dựa vào xe công nghệ, phân công như vậy hợp lý hơn cạnh tranh."],
          ["如果一个应用里能同时买地铁票、叫车，换乘就方便多了。", "If one app let you buy metro tickets and hail a car, transfers would be far easier.", "Nếu một ứng dụng vừa mua vé tàu vừa gọi xe được thì chuyển tuyến tiện hơn nhiều."],
        ],
        wrong: [
          ["最后一公里的意思是马拉松快结束了。", "The last mile means the marathon's nearly over.", "Chặng cuối nghĩa là cuộc chạy marathon sắp xong."],
          ["我觉得应该取消所有的公共交通。", "I think all public transport should be abolished.", "Tôi nghĩ nên bỏ hết giao thông công cộng."],
        ],
        v: [
          {
            npc: ["有人说网约车抢走了地铁和公交的乘客，你同意吗？网约车和公共交通，到底是竞争还是互补？", "Some say ride-hailing steals riders from metros and buses. Agree? Competition or complement?", "Có người nói xe công nghệ cướp khách của tàu điện và xe buýt, bạn đồng ý không? Rốt cuộc là cạnh tranh hay bổ sung?"],
            ok: ["很好的观点。我们的数据也显示，地铁站周边的短途订单占了三成以上。", "Good point. Our data shows short trips around metro stations are over thirty percent of orders.", "Quan điểm hay. Số liệu của chúng tôi cũng cho thấy đơn ngắn quanh ga tàu chiếm hơn ba mươi phần trăm."],
            more: [
              {
                npc: ["那么平台和地铁公司之间应该怎么合作？谁来主导？", "So how should platforms and metro operators cooperate? Who leads?", "Vậy nền tảng và công ty tàu điện nên hợp tác thế nào? Ai chủ đạo?"],
                ok: ["这是一个很成熟的思路。", "A very mature way of thinking.", "Đây là một hướng suy nghĩ rất chín chắn."],
                say: [["我觉得应该由公共部门主导，制定数据共享的标准，平台负责提供灵活的运力。", "The public sector should lead and set data-sharing standards; platforms supply flexible capacity.", "Tôi nghĩ nên do khu vực công chủ đạo, đặt tiêu chuẩn chia sẻ dữ liệu, nền tảng cung cấp năng lực vận tải linh hoạt.", "detailed"], ["政府主导，平台配合。", "Government leads, platforms support.", "Chính phủ chủ đạo, nền tảng phối hợp.", "direct"], ["我认为应以公共利益为前提，双方共建标准。", "Public interest first, with both sides building standards together.", "Tôi cho rằng nên lấy lợi ích công làm tiền đề, hai bên cùng xây dựng tiêu chuẩn.", "formal"]],
                wrong: ["应该让熊猫来主导。", "Pandas should take the lead.", "Nên để gấu trúc chủ đạo."],
              },
            ],
          },
          {
            npc: ["我的观点是：网约车和公共交通，本质上是在竞争。台下有不同意见吗？", "My view: ride-hailing and public transport are fundamentally competitors. Any disagreement?", "Quan điểm của tôi: xe công nghệ và giao thông công cộng về bản chất là cạnh tranh. Bên dưới có ý kiến khác không?"],
            ok: ["你用自己的经历来反驳，很有说服力。", "Countering with your own experience is very persuasive.", "Bạn phản bác bằng trải nghiệm của mình, rất thuyết phục."],
            say: [["我有不同看法。以我自己为例，我下了地铁再叫车回家，两者是互补的，没有网约车我可能根本不会坐地铁。", "I see it differently. I take the metro and then a car home; they complement each other. Without ride-hailing I might not use the metro at all.", "Tôi có ý kiến khác. Lấy tôi làm ví dụ, xuống tàu rồi gọi xe về nhà, hai bên bổ sung cho nhau, không có xe công nghệ có lẽ tôi chẳng đi tàu.", "detailed"], ["我不同意，我觉得是互补的。", "I disagree; I think they're complementary.", "Tôi không đồng ý, tôi thấy là bổ sung.", "direct"], ["恕我直言，在最后一公里上，二者更像是合作伙伴。", "With respect, on the last mile they're more like partners.", "Xin nói thẳng, ở chặng cuối, hai bên giống đối tác hơn.", "formal"]],
            more: [
              {
                npc: ["可是在长距离上，网约车确实在跟地铁抢乘客，这一点你承认吗？", "But over long distances ride-hailing does take metro riders; do you accept that?", "Nhưng ở quãng dài, xe công nghệ đúng là giành khách với tàu điện, bạn có thừa nhận không?"],
                ok: ["承认问题，再提出方案，这是很好的辩论方式。", "Concede the point, then propose a fix: a fine way to debate.", "Thừa nhận vấn đề rồi đưa ra giải pháp, cách tranh luận rất hay."],
                say: [["承认。所以价格引导很重要，比如对和地铁平行的长途订单不提供补贴。", "Yes. That's why price signals matter, like no subsidies for long trips that run parallel to the metro.", "Thừa nhận. Vì vậy định hướng giá rất quan trọng, ví dụ không trợ giá cho đơn đường dài chạy song song tàu điện.", "detailed"], ["承认，但可以用价格引导。", "Yes, but prices can steer it.", "Thừa nhận, nhưng có thể dùng giá để định hướng.", "direct"], ["这一点我同意，确实存在一定的竞争。", "I agree there is some competition there.", "Điểm này tôi đồng ý, đúng là có một mức cạnh tranh.", "polite"]],
                wrong: ["我不承认，地铁其实是飞机。", "No, the metro is actually a plane.", "Tôi không thừa nhận, tàu điện thật ra là máy bay."],
              },
            ],
          },
          {
            npc: ["我们来做个小调查：你平时出行，地铁和网约车是怎么搭配的？谁愿意分享？", "A quick poll: how do you combine the metro and ride-hailing? Who'll share?", "Làm một khảo sát nhỏ: bình thường bạn kết hợp tàu điện và xe công nghệ thế nào? Ai muốn chia sẻ?"],
            ok: ["这就是典型的接驳模式，谢谢你的分享。", "That's the classic feeder pattern; thanks for sharing.", "Đó là mô hình trung chuyển điển hình, cảm ơn bạn chia sẻ."],
            say: [["我每天坐地铁到科技园，晚上加班太晚才叫车。我觉得两者互补，各管一段。", "I take the metro to the tech park every day and only call a car when I work very late. They complement each other, each covering a stretch.", "Tôi ngày nào cũng đi tàu đến khu công nghệ, tối tăng ca muộn mới gọi xe. Tôi thấy hai bên bổ sung, mỗi bên lo một đoạn.", "detailed"], ["白天地铁，晚上打车。", "Metro by day, car at night.", "Ban ngày tàu điện, buổi tối gọi xe.", "direct"], ["我两个都离不开，哈哈，地铁省钱，打车省时间。", "I can't do without either, ha: the metro saves money, cars save time.", "Tôi không thiếu được cái nào, haha, tàu điện tiết kiệm tiền, gọi xe tiết kiệm thời gian.", "colloquial"]],
            more: [
              {
                npc: ["你觉得一个“出行一体化”的应用，最需要哪个功能？", "What feature would an all-in-one mobility app need most?", "Bạn thấy một ứng dụng “đi lại tích hợp” cần nhất tính năng nào?"],
                ok: ["一票到底，这个想法很受欢迎。", "One ticket door to door; a popular idea.", "Một vé đi suốt, ý tưởng này rất được hoan nghênh."],
                say: [["我最希望能一次付款，从地铁到网约车自动结算，不用切换好几个应用。", "One payment that settles metro and ride-hailing automatically, without switching apps.", "Tôi mong nhất là thanh toán một lần, từ tàu điện đến xe công nghệ tự động kết toán, không phải chuyển mấy ứng dụng.", "detailed"], ["一次付款。", "Pay once.", "Thanh toán một lần.", "direct"], ["我认为实时换乘信息是最核心的功能。", "Real-time transfer information is the core feature, I think.", "Tôi cho rằng thông tin chuyển tuyến theo thời gian thực là tính năng cốt lõi nhất.", "formal"]],
                wrong: ["最需要的功能是能看电视剧。", "The key feature is watching TV dramas.", "Tính năng cần nhất là xem phim truyền hình."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["算法定价之争", "The pricing-algorithm debate", "Tranh luận về thuật toán định giá"],
        bg: "tech_conference_stage",
        npc: SPEAKER,
        mood: "explaining",
        hot: H("tech_conference_stage", "chart", "mic", "audience", "screen"),
        keys: ["算法", "透明", "大数据杀熟", "监管", "信任", "隐私"],
        opts: [
          ["我认为算法定价本身没有问题，问题在于不透明。如果规则公开、有第三方监管，用户才会信任。", "Algorithmic pricing isn't the problem in itself; opacity is. With public rules and third-party oversight, users would trust it.", "Tôi cho rằng định giá bằng thuật toán tự nó không có vấn đề, vấn đề là thiếu minh bạch. Nếu quy tắc công khai, có giám sát bên thứ ba thì người dùng mới tin.", true, ["Separate the tool from the problem (本身没有问题，问题在于…), then state the condition for trust.", "Tách công cụ khỏi vấn đề (本身没有问题，问题在于…), rồi nêu điều kiện để có lòng tin."]],
          ["同样的路线，老用户反而更贵，这种大数据杀熟必须严格监管。", "Loyal users paying more for the same route: that kind of data-driven price discrimination must be strictly regulated.", "Cùng một tuyến, khách quen lại đắt hơn, kiểu “dùng dữ liệu lớn chém khách quen” này phải giám sát nghiêm."],
          ["我希望平台在下单前就说明价格是怎么算出来的，这样才公平。", "I'd like platforms to explain how a price is calculated before you order; that's fair.", "Tôi mong nền tảng giải thích giá được tính thế nào trước khi đặt, như vậy mới công bằng."],
        ],
        wrong: [
          ["算法就是数学老师的名字。", "Algorithm is the maths teacher's name.", "Thuật toán là tên thầy giáo toán."],
          ["我觉得价格越神秘越好。", "I think the more mysterious the price, the better.", "Tôi nghĩ giá càng bí ẩn càng tốt."],
        ],
        v: [
          {
            npc: ["接下来是一个敏感话题：算法定价。有人说它提高了效率，也有人说它不公平。你的立场是什么？", "Now a sensitive topic: algorithmic pricing. Some say it boosts efficiency, others that it's unfair. Where do you stand?", "Tiếp theo là một chủ đề nhạy cảm: định giá bằng thuật toán. Có người nói nó nâng cao hiệu quả, có người nói bất công. Lập trường của bạn là gì?"],
            ok: ["你抓住了核心：透明度决定信任。", "You've hit the core: transparency decides trust.", "Bạn nắm đúng cốt lõi: minh bạch quyết định lòng tin."],
            more: [
              {
                npc: ["可是完全公开算法，企业会说这是商业机密。你怎么平衡？", "But fully disclosing the algorithm, companies will say, reveals trade secrets. How do you balance it?", "Nhưng công khai hoàn toàn thuật toán, doanh nghiệp sẽ nói đó là bí mật kinh doanh. Bạn cân bằng thế nào?"],
                ok: ["“规则公开，代码保密”，这个说法很精彩。", "'Public rules, private code': nicely put.", "“Quy tắc công khai, mã nguồn bảo mật”, nói hay lắm."],
                say: [["不需要公开代码，只需要公开影响价格的因素，比如距离、时间、供需，让监管部门能抽查。", "No need to publish code; just the factors behind the price, like distance, time and demand, so regulators can audit.", "Không cần công khai mã, chỉ cần công khai các yếu tố ảnh hưởng giá như quãng đường, thời gian, cung cầu, để cơ quan quản lý kiểm tra.", "detailed"], ["公开规则，不公开代码。", "Disclose rules, not code.", "Công khai quy tắc, không công khai mã.", "direct"], ["可以引入独立的第三方审计机制。", "An independent third-party audit mechanism could work.", "Có thể đưa vào cơ chế kiểm toán độc lập của bên thứ ba.", "formal"]],
                wrong: ["商业机密就是把钱藏在鞋子里。", "Trade secrets means hiding money in your shoe.", "Bí mật kinh doanh là giấu tiền trong giày."],
              },
            ],
          },
          {
            npc: ["有观众在网上提问：同一时间、同一路线，为什么我的价格比朋友贵？台上的嘉宾谁来回答？", "A viewer asks online: same time, same route, why is my fare higher than my friend's? Which guest will answer?", "Có khán giả hỏi trên mạng: cùng giờ, cùng tuyến, sao giá của tôi đắt hơn bạn? Khách mời nào trả lời?"],
            ok: ["说得好，我们会把这个建议带回去。", "Well said; we'll take that suggestion back with us.", "Nói hay lắm, chúng tôi sẽ mang đề xuất này về."],
            say: [["这可能涉及大数据杀熟。我建议平台在订单里列出价格构成，用户可以一目了然地比较。", "That may be data-driven price discrimination. Platforms should itemise the fare in each order so users can compare at a glance.", "Việc này có thể liên quan “chém khách quen bằng dữ liệu lớn”. Tôi đề nghị nền tảng liệt kê cơ cấu giá trong đơn để người dùng so sánh ngay.", "detailed"], ["价格应该透明。", "Prices should be transparent.", "Giá cả nên minh bạch.", "direct"], ["这种情况需要监管部门介入调查。", "Regulators should investigate cases like this.", "Trường hợp này cần cơ quan quản lý vào cuộc điều tra.", "formal"]],
            more: [
              {
                npc: ["那如果平台说，价格不同是因为车型和接驾距离不同呢？", "And if the platform says the difference is due to car type and pickup distance?", "Vậy nếu nền tảng nói giá khác vì loại xe và khoảng cách đón khác nhau thì sao?"],
                ok: ["没错，有证据的解释才有说服力。", "Exactly; only an explanation with evidence persuades.", "Đúng vậy, lời giải thích có bằng chứng mới thuyết phục."],
                say: [["那就应该把这些差异清楚地显示出来，有理由的差价用户可以接受，看不见的差价才让人不信任。", "Then show those differences clearly: users accept justified price gaps; it's the invisible ones that breed distrust.", "Vậy thì nên hiển thị rõ những khác biệt đó, chênh lệch có lý do thì người dùng chấp nhận, chênh lệch vô hình mới khiến người ta mất lòng tin.", "detailed"], ["那就要显示清楚。", "Then show it clearly.", "Vậy thì phải hiển thị rõ.", "direct"], ["这个理由合理，但需要数据支持。", "A fair reason, but it needs data behind it.", "Lý do này hợp lý, nhưng cần số liệu chứng minh.", "polite"]],
                wrong: ["那就说明朋友的手机更漂亮。", "Then it means the friend's phone is prettier.", "Vậy là điện thoại của bạn kia đẹp hơn."],
              },
            ],
          },
          {
            npc: ["算法让叫车更快了，可是也收集了大量个人数据。效率和隐私，你怎么取舍？", "Algorithms make hailing faster but collect a lot of personal data. Efficiency or privacy: how do you trade them off?", "Thuật toán giúp gọi xe nhanh hơn, nhưng cũng thu thập lượng lớn dữ liệu cá nhân. Hiệu quả và quyền riêng tư, bạn chọn thế nào?"],
            ok: ["不是二选一，而是设边界，这个回答很有水平。", "Not either-or but setting boundaries; a sophisticated answer.", "Không phải chọn một bỏ một mà là đặt giới hạn, câu trả lời rất có tầm."],
            say: [["我觉得不必二选一。平台只收集必要的数据，用完就删除，同时让用户自己决定分享多少。", "It needn't be either-or. Collect only necessary data, delete it after use, and let users decide how much to share.", "Tôi nghĩ không cần chọn một. Nền tảng chỉ thu thập dữ liệu cần thiết, dùng xong thì xóa, đồng thời để người dùng tự quyết chia sẻ bao nhiêu.", "detailed"], ["隐私更重要。", "Privacy matters more.", "Quyền riêng tư quan trọng hơn.", "direct"], ["我认为应遵循“最少必要”原则。", "I'd follow the 'minimum necessary' principle.", "Tôi cho rằng nên tuân theo nguyên tắc “tối thiểu cần thiết”.", "formal"]],
            more: [
              {
                npc: ["作为一名外国用户，你在中国使用这些应用，有没有觉得不安的时候？", "As a foreign user of these apps in China, have you ever felt uneasy?", "Là người dùng nước ngoài dùng các ứng dụng này ở Trung Quốc, bạn có lúc nào thấy bất an không?"],
                ok: ["谢谢你坦诚的分享，这对平台很有参考价值。", "Thanks for being candid; very useful for the platforms.", "Cảm ơn bạn chia sẻ thẳng thắn, rất có giá trị tham khảo cho các nền tảng."],
                say: [["刚开始会担心，因为要实名认证，后来发现安全功能很完善，比如行程分享和紧急联系人。", "At first, because of real-name verification, but then I found the safety features very thorough, like trip sharing and emergency contacts.", "Lúc đầu có lo, vì phải xác thực danh tính, sau thấy chức năng an toàn rất đầy đủ, như chia sẻ hành trình và người liên hệ khẩn cấp.", "detailed"], ["一开始有，现在习惯了。", "At first, yes; I'm used to it now.", "Lúc đầu có, giờ quen rồi.", "direct"], ["说实话有过，不过总体来说利大于弊。", "Honestly yes, but on balance the benefits win.", "Nói thật là có, nhưng nhìn chung lợi nhiều hơn hại.", "polite"]],
                wrong: ["我在中国只用纸条叫车。", "In China I hail cars with paper notes only.", "Ở Trung Quốc tôi chỉ gọi xe bằng giấy."],
              },
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["我的提案", "Your own proposal", "Đề xuất của bạn"],
        bg: "tech_conference_stage",
        npc: SPEAKER,
        hot: H("tech_conference_stage", "podium", "mic", "badge", "audience"),
        keys: ["提案", "可持续", "碳排放", "试点", "推广", "总结"],
        opts: [
          ["我的提案是在郊区地铁站试点“地铁+拼车”套票，既能减少碳排放，又能解决最后一公里，效果好再逐步推广。", "My proposal: pilot a 'metro + pooled ride' pass at suburban stations; it cuts emissions and solves the last mile, and we scale it up if it works.", "Đề xuất của tôi là thí điểm vé kết hợp “tàu điện + đi chung xe” ở các ga ngoại ô, vừa giảm phát thải carbon vừa giải quyết chặng cuối, hiệu quả tốt thì từng bước mở rộng.", true, ["Proposal, two benefits (既…又…), then a rollout plan (试点→推广): a pitch in one sentence.", "Đề xuất, hai lợi ích (既…又…), rồi kế hoạch triển khai (试点→推广): một bài thuyết trình trong một câu."]],
          ["我建议把地铁、公交和网约车整合成一个平台，一码通行，让绿色出行更方便。", "I propose merging metro, bus and ride-hailing into one platform with one code, to make green travel easier.", "Tôi đề nghị gộp tàu điện, xe buýt và xe công nghệ thành một nền tảng, một mã đi khắp nơi, để đi lại xanh thuận tiện hơn."],
          ["总结一下：公共交通是骨干，网约车是补充，规则透明是前提，这样城市交通才可持续。", "To sum up: public transport is the backbone, ride-hailing the supplement, transparent rules the precondition; that's how city transport stays sustainable.", "Tóm lại: giao thông công cộng là xương sống, xe công nghệ là bổ sung, quy tắc minh bạch là tiền đề, như vậy giao thông đô thị mới bền vững."],
        ],
        wrong: [
          ["我的提案是每个人都养一匹马上班。", "My proposal: everyone keeps a horse to ride to work.", "Đề xuất của tôi là mỗi người nuôi một con ngựa để đi làm."],
          ["我没有提案，我只是来吃午饭的。", "I have no proposal; I only came for lunch.", "Tôi không có đề xuất, tôi chỉ đến ăn trưa."],
        ],
        v: [
          {
            npc: ["最后五分钟，我们请一位观众上台分享提案。就是你，刚才问题问得很好的那位！", "In the last five minutes, we'll invite someone up to share a proposal. You, the one with the great questions!", "Năm phút cuối, chúng tôi mời một khán giả lên chia sẻ đề xuất. Chính là bạn, người vừa hỏi rất hay!"],
            ok: ["思路清晰，有数据意识，又有落地方案。掌声送给他！", "Clear, data-minded and practical. A round of applause!", "Tư duy rõ ràng, có ý thức số liệu, lại có phương án thực tế. Một tràng pháo tay nào!"],
            more: [
              {
                npc: ["很好。那你觉得这个试点最大的风险是什么？", "Very good. What's the biggest risk of this pilot?", "Rất tốt. Vậy bạn thấy rủi ro lớn nhất của thí điểm này là gì?"],
                ok: ["能主动看到风险，说明你考虑得很全面。", "Seeing the risks yourself shows you've thought it through.", "Chủ động thấy rủi ro, chứng tỏ bạn suy nghĩ rất toàn diện."],
                say: [["最大的风险是早晚高峰拼车需求太集中，司机不够，所以需要和公交接驳一起设计。", "Demand concentrating at the peaks with too few drivers, so it must be designed alongside feeder buses.", "Rủi ro lớn nhất là nhu cầu đi chung tập trung quá vào giờ cao điểm, thiếu tài xế, nên cần thiết kế cùng xe buýt trung chuyển.", "detailed"], ["高峰期司机不够。", "Too few drivers at peak times.", "Giờ cao điểm thiếu tài xế.", "direct"], ["我认为主要风险在于高峰运力不足。", "The main risk, I think, is peak-time capacity.", "Tôi cho rằng rủi ro chính là thiếu năng lực vận tải giờ cao điểm.", "formal"]],
                wrong: ["最大的风险是话筒太重。", "The biggest risk is that the mic is too heavy.", "Rủi ro lớn nhất là micro nặng quá."],
              },
            ],
          },
          {
            npc: ["今天的讨论很热烈。在结束前，能不能请你用一分钟总结一下你的观点？", "A lively discussion today. Before we close, could you sum up your view in one minute?", "Thảo luận hôm nay rất sôi nổi. Trước khi kết thúc, bạn tóm tắt quan điểm trong một phút được không?"],
            ok: ["一分钟，三个关键词，非常精彩。", "One minute, three keywords: excellent.", "Một phút, ba từ khóa, rất xuất sắc."],
            say: [["好的。我的观点有三点：公共交通是骨干，网约车做接驳补充，算法和价格必须透明，这样城市出行才可持续。", "Sure. Three points: public transport is the backbone, ride-hailing fills the gaps, and algorithms and prices must be transparent; that keeps city travel sustainable.", "Vâng. Quan điểm của tôi có ba điểm: giao thông công cộng là xương sống, xe công nghệ bổ sung trung chuyển, thuật toán và giá phải minh bạch, như vậy đi lại đô thị mới bền vững.", "detailed"], ["互补、透明、可持续。", "Complementary, transparent, sustainable.", "Bổ sung, minh bạch, bền vững.", "direct"], ["我的总结是：以公共交通为主体，以技术为手段，以公平为底线。", "My summary: public transport as the core, technology as the tool, fairness as the bottom line.", "Tóm lại: lấy giao thông công cộng làm chủ thể, công nghệ làm công cụ, công bằng làm giới hạn.", "formal"]],
            more: [
              {
                npc: ["如果明年再来这个大会，你希望看到哪些变化？", "If you come back to this conference next year, what changes would you like to see?", "Nếu năm sau lại đến hội nghị này, bạn mong thấy những thay đổi nào?"],
                ok: ["我们一起期待。谢谢你今天的精彩发言！", "We look forward to it together. Thanks for your great contribution!", "Chúng ta cùng chờ đón. Cảm ơn bạn đã phát biểu xuất sắc hôm nay!"],
                say: [["我希望看到试点的真实数据，比如碳排放减少了多少，郊区通勤时间缩短了多少。", "Real pilot data: how much emissions fell and how much suburban commutes shortened.", "Tôi mong thấy số liệu thật của thí điểm, ví dụ phát thải carbon giảm bao nhiêu, thời gian đi lại ngoại ô rút ngắn bao nhiêu.", "detailed"], ["希望看到试点的结果。", "The pilot's results.", "Mong thấy kết quả thí điểm.", "direct"], ["希望明年能坐着无人驾驶的车来开会，哈哈！", "I'd love to arrive in a self-driving car next year, ha!", "Mong năm sau được ngồi xe tự lái đến họp, haha!", "colloquial"]],
                wrong: ["我希望大会改在海底举行。", "I'd like the conference held under the sea.", "Tôi mong hội nghị chuyển xuống đáy biển tổ chức."],
              },
            ],
          },
          {
            npc: ["请你上台来。根据你这段时间在各个城市的出行经历，你有什么具体建议？", "Please come up. From your travels around different cities, what concrete suggestion do you have?", "Mời bạn lên đây. Từ trải nghiệm đi lại ở các thành phố thời gian qua, bạn có đề xuất cụ thể gì?"],
            ok: ["从亲身经历出发的建议，最有说服力。", "Suggestions grounded in real experience are the most convincing.", "Đề xuất xuất phát từ trải nghiệm thực tế là thuyết phục nhất."],
            say: [["在上海暴雨、杭州投诉、北京故障里，我发现信息不通是最大问题，所以我建议建立统一的实时出行信息平台。", "Through the Shanghai storm, the Hangzhou complaint and the Beijing outage, I found poor information was the biggest problem, so I propose a unified real-time travel information platform.", "Qua mưa bão Thượng Hải, khiếu nại Hàng Châu, sự cố Bắc Kinh, tôi thấy thông tin không thông suốt là vấn đề lớn nhất, nên tôi đề nghị xây dựng nền tảng thông tin đi lại thời gian thực thống nhất.", "detailed"], ["我建议做一个统一的出行信息平台。", "A unified travel information platform.", "Tôi đề nghị làm một nền tảng thông tin đi lại thống nhất.", "direct"], ["我的建议是：先在一个城市试点，再根据数据推广。", "Pilot in one city first, then scale based on the data.", "Đề xuất của tôi: thí điểm ở một thành phố trước, rồi mở rộng dựa trên số liệu.", "formal"]],
            more: [
              {
                npc: ["很好。最后，你想对还在学中文、准备来中国的朋友说什么？", "Lovely. Finally, what would you say to friends learning Chinese and planning to come to China?", "Rất tốt. Cuối cùng, bạn muốn nói gì với những người đang học tiếng Trung và chuẩn bị đến Trung Quốc?"],
                ok: ["说得太好了！大家把掌声送给这位城市出行专家！", "Beautifully said! A round of applause for our urban mobility expert!", "Nói hay quá! Mọi người dành tràng pháo tay cho chuyên gia đi lại đô thị này!"],
                say: [["别怕开口。从问路、买票开始，一步一步来，坐过的每一趟车都会变成你的中文。", "Don't be afraid to speak. Start with asking directions and buying tickets, step by step; every ride becomes part of your Chinese.", "Đừng ngại mở lời. Bắt đầu từ hỏi đường, mua vé, từng bước một, mỗi chuyến xe bạn đi đều sẽ thành tiếng Trung của bạn.", "detailed"], ["大胆说，多出门。", "Speak up and get out there.", "Mạnh dạn nói, ra ngoài nhiều vào.", "direct"], ["欢迎来中国，地铁会等你，滴滴司机会跟你聊天！", "Welcome to China: the metro will wait and the DiDi drivers will chat with you!", "Chào mừng đến Trung Quốc, tàu điện sẽ đợi bạn, tài xế DiDi sẽ trò chuyện với bạn!", "warm"]],
                wrong: ["我想说中文其实是法语。", "I'd say Chinese is actually French.", "Tôi muốn nói tiếng Trung thật ra là tiếng Pháp."],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc4",
    title: ["北京早高峰故障", "Beijing Rush-Hour Breakdown", "Sự cố giờ cao điểm Bắc Kinh"],
    summary: ["A signal failure strands thousands at a transfer hub. You get the facts from staff, coordinate with 小李 and the office, and guide 陈阿姨 to a shuttle bus.", "Sự cố tín hiệu khiến hàng nghìn người mắc kẹt ở ga chuyển tuyến. Bạn hỏi rõ nhân viên, phối hợp với 小李 và công ty, rồi đưa 陈阿姨 ra xe buýt trung chuyển."],
    events: [
      {
        id: "e1",
        title: ["信号故障", "A signal failure", "Sự cố tín hiệu"],
        bg: "beijing_transfer_hub",
        npc: STAFF,
        rush: true,
        hot: H("beijing_transfer_hub", "transfer", "map", "gate", "exitsign"),
        keys: ["信号故障", "抢修", "接驳公交", "延误证明", "预计", "恢复"],
        opts: [
          ["请问信号故障预计什么时候恢复？如果抢修时间长，接驳公交在哪儿坐？另外能开延误证明吗？", "When is the signal fault expected to be fixed? If repairs take long, where's the shuttle bus? And can I get a delay certificate?", "Xin hỏi sự cố tín hiệu dự kiến khi nào khôi phục? Nếu sửa lâu thì xe buýt trung chuyển đón ở đâu? Ngoài ra có cấp giấy chứng nhận trễ được không?", true, ["Three needs in one polite breath: timing, alternative, proof for work.", "Ba nhu cầu trong một câu lịch sự: thời gian, phương án thay thế, giấy tờ cho công ty."]],
          ["13号线什么时候能恢复？我九点要开会。", "When will Line 13 be back? I have a meeting at nine.", "Tuyến 13 khi nào khôi phục? Chín giờ tôi phải họp."],
          ["请问有没有临时的接驳公交？我想先出站换别的路线。", "Is there a temporary shuttle bus? I'd like to exit and take another route.", "Xin hỏi có xe buýt trung chuyển tạm không? Tôi muốn ra ga đổi tuyến khác trước."],
        ],
        wrong: [
          ["信号故障是因为我的手机没信号吗？", "Is the signal fault because my phone has no signal?", "Sự cố tín hiệu là vì điện thoại tôi mất sóng à?"],
          ["我可以帮你们开地铁吗？", "Can I help you drive the train?", "Tôi lái tàu giúp các anh được không?"],
        ],
        v: [
          {
            npc: ["各位乘客，13号线因信号故障暂停运营，正在抢修，请您选择其他交通方式！", "Passengers, Line 13 is suspended due to a signal fault; repairs are under way. Please use other transport!", "Thưa quý khách, tuyến 13 tạm ngừng do sự cố tín hiệu, đang khẩn trương sửa chữa, xin chọn phương tiện khác!"],
            ok: ["预计四十分钟左右。接驳公交在B口，延误证明扫这个二维码就能领。", "About forty minutes. Shuttle buses at exit B; scan this QR code for a delay certificate.", "Dự kiến khoảng bốn mươi phút. Xe trung chuyển ở cửa B, giấy chứng nhận trễ quét mã QR này là nhận được."],
            more: [
              {
                npc: ["您要去哪个方向？我帮您看看怎么换乘最快。", "Which direction are you going? I'll find the quickest transfer.", "Anh đi hướng nào? Tôi xem giúp đổi tuyến thế nào nhanh nhất."],
                ok: ["对，10号线现在正常，坐到国贸正好。", "Right, Line 10 is running normally; it takes you straight to Guomao.", "Đúng, tuyến 10 hiện bình thường, đi đến Quốc Mậu vừa đúng."],
                say: [["我去国贸，原来是13号线换10号线，现在是不是可以坐接驳公交到西二旗再换？", "Guomao. Normally Line 13 then 10; can I take the shuttle to Xi'erqi and change there?", "Tôi đi Quốc Mậu, bình thường là tuyến 13 đổi tuyến 10, giờ có thể đi xe trung chuyển đến Tây Nhị Kỳ rồi đổi không?", "detailed"], ["去国贸。", "Guomao.", "Đi Quốc Mậu.", "direct"], ["麻烦您了，我去国贸，怎么走最快？", "Sorry to trouble you; I'm going to Guomao. What's fastest?", "Phiền anh, tôi đi Quốc Mậu, đi thế nào nhanh nhất?", "polite"]],
                wrong: ["我要去火星。", "I'm going to Mars.", "Tôi muốn đi sao Hỏa."],
              },
            ],
          },
          {
            npc: ["请大家不要在通道里停留！13号线暂时停运，具体恢复时间等通知。", "Don't stop in the passages! Line 13 is temporarily suspended; we'll announce when it resumes.", "Xin đừng dừng lại trong lối đi! Tuyến 13 tạm ngừng, thời gian khôi phục cụ thể chờ thông báo."],
            ok: ["目前预计九点前恢复，但不能保证。赶时间的话建议坐接驳公交。", "We expect it back before nine, but no guarantees. If you're in a hurry, take the shuttle bus.", "Hiện dự kiến khôi phục trước chín giờ, nhưng không đảm bảo. Nếu vội thì nên đi xe trung chuyển."],
            say: [["请问大概要等多久？如果超过半小时，我就去坐接驳公交，这样来得及吗？", "Roughly how long? If over half an hour I'll take the shuttle; would that get me there in time?", "Xin hỏi phải đợi khoảng bao lâu? Nếu quá nửa tiếng tôi đi xe trung chuyển, như vậy có kịp không?", "detailed"], ["要等多久？", "How long's the wait?", "Phải đợi bao lâu?", "direct"], ["不好意思，请问预计什么时候恢复？", "Excuse me, when is it expected to resume?", "Xin lỗi, xin hỏi dự kiến khi nào khôi phục?", "polite"]],
            more: [
              {
                npc: ["如果您上班迟到，可以在应用里申请电子版延误证明。", "If you're late for work, you can request an e-delay certificate in the app.", "Nếu anh đi làm muộn, có thể xin giấy chứng nhận trễ bản điện tử trong ứng dụng."],
                ok: ["对，在“北京地铁”应用的“服务”里，填完马上就能下载。", "Yes, under 'Services' in the Beijing metro app; download it once filled in.", "Đúng, trong mục “Dịch vụ” của ứng dụng tàu điện Bắc Kinh, điền xong là tải được ngay."],
                say: [["太好了，请问是在官方应用里申请吗？需要填哪些信息？", "Great; is that in the official app? What information do I fill in?", "Tốt quá, xin hỏi xin trong ứng dụng chính thức à? Cần điền thông tin gì?", "detailed"], ["好，谢谢！", "OK, thanks!", "Vâng, cảm ơn!", "direct"], ["那太方便了，领导就不会说我了。", "Handy; my boss won't scold me then.", "Vậy tiện quá, sếp sẽ không mắng tôi.", "colloquial"]],
                wrong: ["延误证明可以换一杯奶茶吗？", "Can the delay certificate be swapped for bubble tea?", "Giấy chứng nhận trễ đổi được một cốc trà sữa không?"],
              },
            ],
          },
          {
            npc: ["请往这边走，往这边走！13号线故障，换乘通道暂时关闭了。", "This way, this way! Line 13 is down; the transfer passage is closed for now.", "Xin đi lối này, lối này! Tuyến 13 gặp sự cố, lối chuyển tuyến tạm đóng."],
            ok: ["接驳公交五分钟一班，就在B口外面，可以免费乘坐。", "Shuttles every five minutes just outside exit B, and they're free.", "Xe trung chuyển năm phút một chuyến, ngay ngoài cửa B, đi miễn phí."],
            say: [["换乘通道关了的话，我们应该从哪个出口出去坐接驳公交？要另外付钱吗？", "If the transfer passage is closed, which exit for the shuttle bus? Do we pay extra?", "Nếu lối chuyển tuyến đóng thì chúng tôi ra cửa nào để đi xe trung chuyển? Có phải trả thêm tiền không?", "detailed"], ["接驳公交在哪儿？", "Where's the shuttle bus?", "Xe trung chuyển ở đâu?", "direct"], ["请问有其他方式可以去国贸吗？", "Is there another way to Guomao, please?", "Xin hỏi có cách nào khác đi Quốc Mậu không?", "polite"]],
            more: [
              {
                npc: ["出站的时候刷卡不会扣费，系统已经做了处理。", "Tapping out won't charge you; the system has been adjusted.", "Khi ra ga quẹt thẻ sẽ không bị trừ tiền, hệ thống đã xử lý rồi."],
                ok: ["不客气，路上注意安全。", "You're welcome; take care on the way.", "Không có gì, đi đường cẩn thận."],
                say: [["明白了，这样处理很人性化，谢谢您。", "Understood; very considerate, thank you.", "Hiểu rồi, xử lý vậy rất chu đáo, cảm ơn anh.", "polite"], ["好的，那我出站了。", "OK, I'll exit then.", "Vâng, vậy tôi ra ga.", "direct"], ["那太好了，今天大家都不容易，您也辛苦了。", "Great; it's a hard day for everyone, you too.", "Vậy tốt quá, hôm nay ai cũng vất vả, anh cũng vất vả rồi.", "warm"]],
                wrong: ["那我在闸机上睡一会儿。", "Then I'll nap on the ticket gate.", "Vậy tôi ngủ một lúc trên cổng soát vé."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["和小李协调", "Coordinating with 小李", "Phối hợp với 小李"],
        bg: "beijing_transfer_hub",
        npc: XIAOLI,
        hot: H("beijing_transfer_hub", "phone", "escalator", "exitsign", "map"),
        keys: ["协调", "推迟", "远程", "同步", "汇报", "备选"],
        opts: [
          ["我们分工吧：你在群里跟经理汇报情况，建议会议推迟半小时；我来查备选路线，随时跟你同步。", "Let's split it: you update the manager in the group chat and suggest pushing the meeting back half an hour; I'll find an alternative route and keep you posted.", "Mình chia việc nhé: cậu báo cáo tình hình với quản lý trong nhóm, đề nghị lùi cuộc họp nửa tiếng; mình tra tuyến dự phòng, cập nhật cho cậu liên tục.", true, ["分工 + two clear tasks + 随时同步: classic workplace coordination.", "分工 + hai việc rõ ràng + 随时同步: phối hợp công việc điển hình."]],
          ["要不然会议改成远程吧，我们在咖啡店连线，不耽误事。", "Or make the meeting remote; we'll dial in from a café and lose nothing.", "Hay là chuyển cuộc họp sang trực tuyến, mình kết nối ở quán cà phê, không lỡ việc."],
          ["我先跟客户说一声，可能要晚到，你看看接驳公交要多久。", "I'll tell the client we may be late; you check how long the shuttle takes.", "Mình báo khách hàng trước là có thể đến muộn, cậu xem xe trung chuyển mất bao lâu."],
        ],
        wrong: [
          ["我们今天干脆不上班了，去爬长城吧。", "Let's skip work today and climb the Great Wall.", "Hôm nay mình nghỉ làm luôn, đi leo Vạn Lý Trường Thành đi."],
          ["协调的意思是我们一起唱歌。", "Coordinate means we sing together.", "Phối hợp nghĩa là mình cùng hát."],
        ],
        v: [
          {
            npc: ["喂，你也被困在换乘站了？九点半的客户会议怎么办？经理还不知道呢！", "Hey, you're stuck at the transfer station too? What about the 9:30 client meeting? The manager doesn't know yet!", "Alo, cậu cũng bị kẹt ở ga chuyển tuyến à? Cuộc họp khách hàng chín rưỡi tính sao? Quản lý còn chưa biết!"],
            ok: ["好，分工明确！我现在就发消息。", "Great, clear roles! I'll message now.", "Được, phân công rõ ràng! Mình nhắn ngay."],
            more: [
              {
                npc: ["经理回复了：客户十点前必须走，会议最多推迟二十分钟。来得及吗？", "The manager says the client must leave before ten; we can push back twenty minutes at most. Will we make it?", "Quản lý trả lời: khách phải đi trước mười giờ, cuộc họp lùi tối đa hai mươi phút. Có kịp không?"],
                ok: ["那就这么定了，你负责开场，我负责演示。", "Settled. You open, I'll do the demo.", "Vậy quyết thế nhé, cậu mở đầu, mình phụ trách trình bày."],
                say: [["接驳公交加10号线大概四十分钟，有点悬。我们先远程开场，路上用手机连线。", "Shuttle plus Line 10 is about forty minutes; tight. Let's open remotely and dial in on our phones en route.", "Xe trung chuyển cộng tuyến 10 khoảng bốn mươi phút, hơi căng. Mình mở đầu trực tuyến trước, trên đường kết nối bằng điện thoại.", "detailed"], ["有点悬，我们远程开始吧。", "Tight; let's start remotely.", "Hơi căng, mình bắt đầu trực tuyến đi.", "direct"], ["悬！先线上开，到了再线下接着谈。", "Tight! Start online and carry on in person when we arrive.", "Căng đấy! Mở online trước, đến nơi rồi nói tiếp trực tiếp.", "colloquial"]],
                wrong: ["来得及，我们可以骑恐龙过去。", "Sure, we can ride a dinosaur there.", "Kịp, mình cưỡi khủng long qua."],
              },
            ],
          },
          {
            npc: ["我在换乘大厅另一边，人太多过不去。我们怎么配合？", "I'm on the other side of the hall; too crowded to get across. How do we work together?", "Mình ở phía bên kia sảnh chuyển tuyến, đông quá không qua được. Mình phối hợp thế nào?"],
            ok: ["行，B口见。我先跟经理说。", "OK, see you at exit B. I'll tell the manager first.", "Được, gặp ở cửa B. Mình báo quản lý trước."],
            say: [["别过来了，我们在B口外面的接驳公交站会合。你先跟经理汇报，我来查路线。", "Don't cross; let's meet at the shuttle stop outside exit B. You update the manager, I'll check routes.", "Đừng qua nữa, mình gặp nhau ở trạm xe trung chuyển ngoài cửa B. Cậu báo quản lý trước, mình tra tuyến.", "detailed"], ["B口外面见。", "See you outside exit B.", "Gặp ngoài cửa B.", "direct"], ["你别挤了，我们分头行动，手机保持联系。", "Don't push through; split up and keep in touch by phone.", "Cậu đừng chen nữa, mình chia nhau hành động, giữ liên lạc qua điện thoại.", "colloquial"]],
            more: [
              {
                npc: ["经理问我们能不能先把演示文件发给客户，让他们先看？", "The manager asks if we can send the client the presentation first so they can look at it?", "Quản lý hỏi có thể gửi tài liệu thuyết trình cho khách xem trước không?"],
                ok: ["好，客户也会觉得我们很专业。", "Good; the client will find us very professional too.", "Được, khách cũng sẽ thấy mình rất chuyên nghiệp."],
                say: [["可以，文件在我手机里，我现在就发，再附一段说明，解释我们为什么会晚到。", "Yes, it's on my phone; I'll send it now with a note explaining why we're late.", "Được, tài liệu trong điện thoại mình, mình gửi ngay, kèm một đoạn giải thích vì sao mình đến muộn.", "detailed"], ["可以，我马上发。", "Sure, sending now.", "Được, mình gửi ngay.", "direct"], ["没问题，我加一句道歉，显得有诚意。", "No problem; I'll add an apology to show we're sincere.", "Không vấn đề, mình thêm câu xin lỗi cho thành ý.", "colloquial"]],
                wrong: ["我们把文件发给地铁司机吧。", "Let's send the file to the train driver.", "Mình gửi tài liệu cho lái tàu đi."],
              },
            ],
          },
          {
            npc: ["我刚问了，13号线至少还要四十分钟。我们是等，还是换方案？", "I just asked: Line 13 needs at least forty more minutes. Do we wait or switch plans?", "Mình vừa hỏi, tuyến 13 ít nhất còn bốn mươi phút. Mình đợi, hay đổi phương án?"],
            ok: ["同意，不能把希望都放在抢修上。", "Agreed; we can't pin everything on the repair.", "Đồng ý, không thể đặt hết hy vọng vào việc sửa chữa."],
            say: [["换方案。等四十分钟太被动了，坐接驳公交再换10号线，至少时间可控。", "Switch. Waiting forty minutes is too passive; shuttle then Line 10, at least the timing is under our control.", "Đổi phương án. Đợi bốn mươi phút bị động quá, đi xe trung chuyển rồi đổi tuyến 10, ít nhất thời gian kiểm soát được.", "detailed"], ["别等了，换方案。", "Don't wait; switch.", "Đừng đợi nữa, đổi phương án.", "direct"], ["等不起啊，走，坐接驳公交！", "Can't afford to wait. Come on, shuttle bus!", "Không đợi nổi đâu, đi, xe trung chuyển!", "colloquial"]],
            more: [
              {
                npc: ["那你给经理打个电话吧，你中文现在比我还会说，哈哈。", "Then you call the manager; your Chinese is better than mine now, ha.", "Vậy cậu gọi cho quản lý đi, giờ tiếng Trung cậu còn giỏi hơn mình, haha."],
                ok: ["听起来就像一个本地白领！", "You sound just like a local office worker!", "Nghe y như dân văn phòng bản địa!"],
                say: [["好。经理，13号线信号故障，我们改坐接驳公交，预计九点五十到，会议能不能推迟二十分钟？", "OK. 'Manager, Line 13 has a signal fault; we're taking the shuttle, ETA 9:50. Could the meeting be pushed back twenty minutes?'", "Được. “Quản lý ơi, tuyến 13 lỗi tín hiệu, chúng em đổi sang xe trung chuyển, dự kiến chín giờ năm mươi đến, cuộc họp lùi hai mươi phút được không ạ?”", "formal"], ["好，我来打。", "OK, I'll call.", "Được, để mình gọi.", "direct"], ["哪里哪里，我试试！", "Oh, not at all; I'll give it a go!", "Đâu có đâu có, mình thử xem!", "colloquial"]],
                wrong: ["我给经理打电话唱生日歌。", "I'll call the manager and sing happy birthday.", "Mình gọi quản lý hát chúc mừng sinh nhật."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["陈阿姨在北京", "Auntie Chen in Beijing", "Cô Trần ở Bắc Kinh"],
        bg: "shenzhen_office_exit",
        npc: CHEN,
        hot: H("shenzhen_office_exit", "bus", "exit", "watch", "tower"),
        keys: ["接驳", "人性化", "耐心", "替代", "照应", "体谅"],
        prop: { type: "amap_route_planner", prompt: ["Find Auntie Chen the gentlest way to Guomao while Line 13 is down.", "Tìm cho cô Trần cách nhẹ nhàng nhất đến Quốc Mậu khi tuyến 13 ngừng."], ctx: { routes: "beijing_outage" } },
        opts: [
          ["阿姨，地铁13号线停了，您{items}最合适：接驳公交免费，不用爬楼梯，我陪您坐到西二旗再换车。", "Auntie, Line 13 is down; the best option for you is to {items}: the shuttle is free, no stairs, and I'll ride with you to Xi'erqi to change.", "Cô ơi, tuyến 13 ngừng rồi, cô {items} là hợp nhất: xe trung chuyển miễn phí, không phải leo cầu thang, cháu đi cùng cô đến Tây Nhị Kỳ rồi đổi xe.", true, ["Recommend, then give the reasons that matter to her (free, no stairs), then offer company.", "Đề xuất, rồi nêu lý do quan trọng với cô (miễn phí, không cầu thang), rồi đề nghị đi cùng."]],
          ["阿姨别着急，{items}虽然慢一点，但最稳，我们一起排队。", "Don't worry, Auntie; {items} is a little slower but steadiest. Let's queue together.", "Cô đừng vội, {items} tuy chậm một chút nhưng chắc nhất, mình cùng xếp hàng."],
          ["我查了一下，{items}是现在最好的替代方案，您跟着我走就行。", "I've checked; {items} is the best alternative right now. Just follow me.", "Cháu tra rồi, {items} là phương án thay thế tốt nhất bây giờ, cô cứ đi theo cháu."],
        ],
        wrong: [
          ["阿姨，您走路去国贸吧，才三十公里。", "Auntie, walk to Guomao; it's only thirty kilometres.", "Cô đi bộ đến Quốc Mậu đi, có ba mươi cây số thôi."],
          ["地铁停了，所以今天北京放假。", "The metro's stopped, so Beijing has a day off.", "Tàu ngừng rồi, nên hôm nay Bắc Kinh nghỉ lễ."],
        ],
        v: [
          {
            npc: ["哎哟！孩子，真是你？我来北京看女儿，结果地铁坏了，人这么多，我都不知道往哪儿走了……", "Oh my! Is it really you, dear? I came to Beijing to see my daughter and the metro broke down; so many people, I don't know where to go…", "Ôi trời! Cháu ơi, đúng là cháu à? Cô lên Bắc Kinh thăm con gái, ai ngờ tàu hỏng, đông người quá, cô chẳng biết đi đâu…"],
            ok: ["哎，上海帮我，北京又帮我，你真是我的福星。", "Oh, you helped me in Shanghai and now in Beijing; you're my lucky star.", "Ôi, ở Thượng Hải giúp cô, lên Bắc Kinh lại giúp cô, cháu đúng là phúc tinh của cô."],
            more: [
              {
                npc: ["可是你不是要去开会吗？别为了我耽误工作。", "But aren't you off to a meeting? Don't let me hold up your work.", "Nhưng cháu chẳng phải đi họp sao? Đừng vì cô mà lỡ việc."],
                ok: ["你们年轻人真会想办法。那我们快走吧。", "You young people always find a way. Let's hurry then.", "Bọn trẻ các cháu thật biết nghĩ cách. Vậy mình đi nhanh thôi."],
                say: [["没关系，我们公司在国贸，正好顺路，我在车上也能远程开会。", "It's fine; my office is in Guomao, right on the way, and I can join the meeting remotely on the bus.", "Không sao, công ty cháu ở Quốc Mậu, vừa tiện đường, trên xe cháu cũng họp trực tuyến được.", "detailed"], ["顺路的，没关系。", "It's on my way; no problem.", "Tiện đường mà, không sao.", "direct"], ["阿姨您放心，工作我都安排好了。", "Don't worry, Auntie, I've sorted work out.", "Cô yên tâm, việc cháu sắp xếp xong rồi.", "warm"]],
                wrong: ["对，您自己想办法吧。", "Right, figure it out yourself.", "Đúng, cô tự nghĩ cách đi."],
              },
            ],
          },
          {
            npc: ["小伙子，请问……哎呀，是你！我女儿住国贸附近，地铁停了，我该怎么去？", "Young man, excuse me… oh, it's you! My daughter lives near Guomao and the metro's stopped. How do I get there?", "Cháu ơi, cho cô hỏi… ơ, là cháu! Con gái cô ở gần Quốc Mậu, tàu ngừng rồi, cô đi thế nào?"],
            ok: ["你想得真周到，比我女儿还细心。", "So thoughtful; even more careful than my daughter.", "Cháu chu đáo thật, còn cẩn thận hơn con gái cô."],
            say: [["阿姨，我刚在地图上比较过，打车现在要排很久还特别贵，坐接驳公交再换10号线最省力。", "Auntie, I just compared on the map: cars mean a long, expensive wait; the shuttle then Line 10 is the least effort.", "Cô ơi, cháu vừa so trên bản đồ, gọi xe giờ phải đợi lâu lại đắt, đi xe trung chuyển rồi đổi tuyến 10 là đỡ mệt nhất.", "detailed"], ["坐接驳公交，我陪您。", "The shuttle bus; I'll go with you.", "Đi xe trung chuyển, cháu đi cùng cô.", "direct"], ["巧了，我也去国贸！咱们一起走。", "What luck, I'm going to Guomao too! Let's go together.", "Trùng hợp ghê, cháu cũng đi Quốc Mậu! Mình đi cùng nhau.", "warm"]],
            more: [
              {
                npc: ["公交上人也很多吧？我站不了太久。", "The bus will be crowded too, won't it? I can't stand for long.", "Trên xe buýt cũng đông lắm nhỉ? Cô không đứng lâu được."],
                ok: ["好孩子，那我就放心了。", "Good child; then I can relax.", "Đứa nhỏ ngoan, vậy cô yên tâm rồi."],
                say: [["我们去队伍前面问问工作人员，老人可以优先上车，我再帮您找个座位。", "Let's ask the staff at the front; seniors can board first, and I'll find you a seat.", "Mình lên đầu hàng hỏi nhân viên, người già được ưu tiên lên xe, cháu tìm chỗ ngồi cho cô.", "detailed"], ["我帮您找座位。", "I'll find you a seat.", "Cháu tìm chỗ cho cô.", "direct"], ["您放心，大家都会体谅的，一定有人让座。", "Don't worry; people will understand, someone will give you a seat.", "Cô yên tâm, mọi người đều thông cảm, chắc chắn có người nhường chỗ.", "warm"]],
                wrong: ["那您坐在公交车顶上吧。", "Then sit on the bus roof.", "Vậy cô ngồi trên nóc xe buýt đi."],
              },
            ],
          },
          {
            npc: ["孩子，我手机上这个地图显示三种走法，我眼睛不好，看不清，你帮我挑一个？", "Dear, this map on my phone shows three ways; my eyes are poor and I can't read it. Could you pick one?", "Cháu ơi, bản đồ trên điện thoại cô hiện ba cách đi, mắt cô kém không nhìn rõ, cháu chọn giúp cô một cái?"],
            ok: ["你讲得清清楚楚，阿姨听明白了。", "You put it so clearly; I understand now.", "Cháu nói rõ ràng rành mạch, cô hiểu rồi."],
            say: [["阿姨，第一种是接驳公交，免费，三十分钟；第二种地铁要绕路；第三种打车太贵。我建议第一种。", "Auntie, the first is the shuttle, free, thirty minutes; the second, the metro, is roundabout; the third, a car, is too expensive. I'd pick the first.", "Cô ơi, cách thứ nhất là xe trung chuyển, miễn phí, ba mươi phút; cách thứ hai đi tàu phải vòng; cách thứ ba gọi xe đắt quá. Cháu đề nghị cách thứ nhất.", "detailed"], ["坐接驳公交最好。", "The shuttle bus is best.", "Đi xe trung chuyển là tốt nhất.", "direct"], ["我来帮您选，您跟着我就行。", "I'll choose for you; just follow me.", "Để cháu chọn giúp, cô cứ đi theo cháu.", "warm"]],
            more: [
              {
                npc: ["等到了，我请你和你同事吃北京烤鸭！你可不许推辞。", "When we get there I'll treat you and your colleague to Peking duck! No refusing.", "Đến nơi cô mời cháu và đồng nghiệp ăn vịt quay Bắc Kinh! Không được từ chối."],
                ok: ["这才对嘛！说定了。", "That's more like it! It's a deal.", "Thế mới phải chứ! Hứa rồi nhé."],
                say: [["那恭敬不如从命，不过今天得先开完会，周末我们再去，好吗？", "Then I'll gladly accept, but I must finish today's meeting first; how about the weekend?", "Vậy cháu xin vâng lời, nhưng hôm nay phải họp xong trước, cuối tuần mình đi được không cô?", "polite"], ["好，周末去。", "OK, at the weekend.", "Được, cuối tuần đi.", "direct"], ["太好了！我早就想吃正宗的烤鸭了。", "Wonderful! I've long wanted real Peking duck.", "Tuyệt quá! Cháu muốn ăn vịt quay chính gốc lâu rồi.", "colloquial"]],
                wrong: ["我不吃烤鸭，我只吃地铁票。", "I don't eat duck; I only eat metro tickets.", "Cháu không ăn vịt quay, cháu chỉ ăn vé tàu."],
              },
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["城市出行专家", "Urban mobility expert", "Chuyên gia đi lại đô thị"],
        bg: "tech_conference_stage",
        npc: SPEAKER,
        mood: "happy_delighted",
        hot: H("tech_conference_stage", "screen", "badge", "podium", "audience"),
        keys: ["应急", "预案", "复盘", "经验", "韧性", "体会"],
        opts: [
          ["那天的经历让我体会到，城市交通的韧性不只靠设备，更靠信息及时和人与人之间的互助。", "That day taught me that a city's transport resilience depends not only on equipment but on timely information and people helping each other.", "Trải nghiệm hôm đó cho tôi thấy, sức bền của giao thông đô thị không chỉ dựa vào thiết bị, mà còn dựa vào thông tin kịp thời và sự tương trợ giữa con người.", true, ["不只靠…更靠… builds to a stronger second point; a fitting close for a speech.", "不只靠…更靠… dẫn đến luận điểm thứ hai mạnh hơn; kết thúc phù hợp cho bài phát biểu."]],
          ["我建议每个大站都公开应急预案，故障时第一时间推送接驳信息。", "I propose every major station publishes its emergency plan and pushes shuttle info the moment a fault happens.", "Tôi đề nghị mỗi ga lớn công khai phương án ứng phó khẩn cấp, khi có sự cố thì ngay lập tức gửi thông tin trung chuyển."],
          ["复盘那天的情况，延误证明和免费接驳都做得很好，就是广播信息还不够清楚。", "Looking back, the delay certificates and free shuttles were great; only the announcements weren't clear enough.", "Nhìn lại hôm đó, giấy chứng nhận trễ và xe trung chuyển miễn phí làm rất tốt, chỉ là thông tin phát loa chưa đủ rõ."],
        ],
        wrong: [
          ["我觉得那天最好的事是地铁站里有很多鸽子。", "The best thing that day was all the pigeons in the station.", "Tôi thấy điều tốt nhất hôm đó là trong ga có nhiều chim bồ câu."],
          ["应急预案就是多带几个面包。", "An emergency plan means bringing a few extra loaves of bread.", "Phương án khẩn cấp là mang thêm vài ổ bánh mì."],
        ],
        v: [
          {
            npc: ["欢迎再次来到我们的论坛！听说你上周在北京亲历了13号线故障，能跟大家复盘一下吗？", "Welcome back to our forum! I hear you lived through the Line 13 failure in Beijing last week. Could you walk us through it?", "Chào mừng bạn trở lại diễn đàn! Nghe nói tuần trước bạn trực tiếp trải qua sự cố tuyến 13 ở Bắc Kinh, bạn nhìn lại cho mọi người nghe được không?"],
            ok: ["说得太好了。设备会坏，但人的温度不会。", "Beautifully put. Equipment breaks down; human warmth doesn't.", "Nói hay quá. Thiết bị có thể hỏng, nhưng hơi ấm con người thì không."],
            more: [
              {
                npc: ["从你第一次在上海问路，到今天站在这个台上，你觉得自己最大的变化是什么？", "From asking directions in Shanghai the first time to standing on this stage today, what's your biggest change?", "Từ lần đầu hỏi đường ở Thượng Hải đến hôm nay đứng trên sân khấu này, bạn thấy thay đổi lớn nhất của mình là gì?"],
                ok: ["恭喜你，你已经是一名真正的城市出行专家了！", "Congratulations, you're a true urban mobility expert now!", "Chúc mừng bạn, bạn đã là một chuyên gia đi lại đô thị thực thụ!"],
                say: [["以前我只会问“怎么走”，现在我能分析路线、为别人争取权益，还能在台上表达观点。", "I used to only ask 'how do I get there'; now I can analyse routes, stand up for others and speak my mind on stage.", "Trước đây tôi chỉ biết hỏi “đi thế nào”, giờ tôi có thể phân tích tuyến đường, bảo vệ quyền lợi cho người khác, còn phát biểu quan điểm trên sân khấu.", "detailed"], ["我敢开口了。", "I dare to speak now.", "Tôi dám mở lời rồi.", "direct"], ["最大的变化是：迷路的时候，我不慌了，还能帮别人。", "The biggest change: when I'm lost I don't panic, and I can help others.", "Thay đổi lớn nhất: khi lạc đường tôi không hoảng nữa, còn giúp được người khác.", "warm"]],
                wrong: ["最大的变化是我的头发变长了。", "The biggest change is my hair got longer.", "Thay đổi lớn nhất là tóc tôi dài ra."],
              },
            ],
          },
          {
            npc: ["这次论坛的主题是“城市交通的韧性”。作为亲历者，你有什么建议？", "This forum's theme is 'transport resilience'. As someone who lived through it, what do you suggest?", "Chủ đề diễn đàn lần này là “sức bền giao thông đô thị”. Là người trong cuộc, bạn có đề xuất gì?"],
            ok: ["具体、可操作，我们会转给北京地铁的同事。", "Concrete and actionable; we'll pass it on to colleagues at the Beijing metro.", "Cụ thể, khả thi, chúng tôi sẽ chuyển cho đồng nghiệp bên tàu điện Bắc Kinh."],
            say: [["我建议把应急预案做成多语言版本，故障时用短信和应用同时推送，外国乘客和老人也能第一时间知道怎么走。", "Make emergency plans multilingual and push them by text and app at once, so foreign riders and the elderly know right away what to do.", "Tôi đề nghị làm phương án khẩn cấp đa ngôn ngữ, khi có sự cố đồng thời gửi qua tin nhắn và ứng dụng, để khách nước ngoài và người già biết ngay cách đi.", "detailed"], ["信息要及时，要多语言。", "Timely, multilingual information.", "Thông tin phải kịp thời, phải đa ngôn ngữ.", "direct"], ["我认为应急信息的及时性和可及性同样重要。", "Timeliness and accessibility of emergency information matter equally.", "Tôi cho rằng tính kịp thời và khả năng tiếp cận thông tin khẩn cấp quan trọng như nhau.", "formal"]],
            more: [
              {
                npc: ["最后一个问题：如果用一个词形容中国的城市出行，你会选哪个词？", "Last question: one word for urban mobility in China. Which would you choose?", "Câu hỏi cuối: nếu dùng một từ để mô tả việc đi lại đô thị ở Trung Quốc, bạn chọn từ nào?"],
                ok: ["好一个词！谢谢你，掌声送给我们的城市出行专家！", "What a word! Thank you; applause for our urban mobility expert!", "Một từ thật hay! Cảm ơn bạn, pháo tay cho chuyên gia đi lại đô thị của chúng ta!"],
                say: [["我会选“连接”。地铁和网约车连接城市，一次次问路和帮忙，也把我和这里的人连在了一起。", "'Connection'. Metros and ride-hailing connect the city, and every question and favour connected me with the people here.", "Tôi chọn “kết nối”. Tàu điện và xe công nghệ kết nối thành phố, những lần hỏi đường và giúp đỡ cũng kết nối tôi với con người nơi đây.", "detailed"], ["“快”。", "'Fast'.", "“Nhanh”.", "direct"], ["“有人情味”，哈哈，尤其是王师傅！", "'Warm-hearted', ha, especially Master Wang!", "“Có tình người”, haha, nhất là bác tài Vương!", "colloquial"]],
                wrong: ["我选“西瓜”。", "I'd choose 'watermelon'.", "Tôi chọn “dưa hấu”."],
              },
            ],
          },
          {
            npc: ["我们给今天最佳发言颁个奖。获奖者，请上台说两句吧！", "We're giving an award for today's best contribution. Winner, please say a few words!", "Chúng tôi trao giải phát biểu hay nhất hôm nay. Người đoạt giải, mời lên nói vài lời!"],
            ok: ["谦虚又真诚，这个奖实至名归！", "Modest and sincere; the award is well deserved!", "Khiêm tốn lại chân thành, giải thưởng này thật xứng đáng!"],
            say: [["谢谢大家。这个奖属于每一个在路上帮过我的人：小李、王师傅、陈阿姨，还有那些耐心的工作人员。", "Thank you. This award belongs to everyone who helped me on the road: 小李, Master Wang, Auntie Chen, and all those patient staff.", "Cảm ơn mọi người. Giải này thuộc về những ai từng giúp tôi trên đường: 小李, bác tài Vương, cô Trần, và các nhân viên kiên nhẫn.", "detailed"], ["谢谢，我很荣幸。", "Thank you, I'm honoured.", "Cảm ơn, tôi rất vinh dự.", "polite"], ["没想到！感谢地铁，也感谢那场暴雨，哈哈。", "I didn't expect this! Thanks to the metro, and to that rainstorm, ha.", "Không ngờ! Cảm ơn tàu điện, cũng cảm ơn trận mưa bão đó, haha.", "colloquial"]],
            more: [
              {
                npc: ["接下来你还有什么计划？会继续在中国生活吗？", "What's next? Will you keep living in China?", "Tiếp theo bạn có kế hoạch gì? Sẽ tiếp tục sống ở Trung Quốc chứ?"],
                ok: ["祝你一路顺风，在每座城市都找到自己的路！", "Bon voyage; may you find your way in every city!", "Chúc bạn thượng lộ bình an, tìm được con đường của mình ở mọi thành phố!"],
                say: [["会的。我打算把这些经历整理成一份外国人出行指南，帮助更多刚来中国的人。", "Yes. I plan to turn these experiences into a mobility guide for newcomers to China.", "Có. Tôi định sắp xếp những trải nghiệm này thành một cẩm nang đi lại cho người nước ngoài, giúp nhiều người mới đến Trung Quốc hơn.", "detailed"], ["会，我很喜欢这里。", "Yes, I love it here.", "Có, tôi rất thích nơi này.", "direct"], ["当然！下一站，去更多城市坐地铁！", "Of course! Next stop: metros in more cities!", "Tất nhiên! Trạm tiếp theo, đi tàu điện ở nhiều thành phố hơn!", "colloquial"]],
                wrong: ["我打算去地铁站当一棵树。", "I plan to become a tree at the metro station.", "Tôi định làm một cái cây ở ga tàu."],
              },
            ],
          },
        ],
      },
    ],
  },
];
