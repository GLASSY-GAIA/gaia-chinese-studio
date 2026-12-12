import type { ArcSrc } from "@/data/story/author";
import { H, STAFF, SUPPORT, WANG, XIAOLI, ZHANG } from "../world";

/** HSK 5 · 复杂出行与社交情境: the last train after a concert, a fare dispute, a road accident, a phone lost on the metro. */
export const MD_HSK5: ArcSrc[] = [
  {
    id: "arc1",
    title: ["赶末班地铁", "The Last Metro Train", "Đuổi chuyến tàu cuối"],
    summary: ["Saturday night in Shanghai: the concert runs late, the station limits entry, you split a pooled DiDi with 小张 and share the trip so everyone knows you're home.", "Tối thứ Bảy ở Thượng Hải: concert kết thúc muộn, ga hạn chế lượt vào, bạn đi chung DiDi với 小张 và chia sẻ hành trình để mọi người biết bạn đã về nhà."],
    events: [
      {
        id: "e1",
        title: ["演唱会结束了", "The concert ends late", "Buổi hòa nhạc kết thúc"],
        bg: "night_concert_station",
        npc: ZHANG,
        hot: H("night_concert_station", "venue", "lasttrain", "lightstick", "barrier"),
        keys: ["散场", "末班车", "客流量", "运营时间", "赶不上", "备选方案"],
        opts: [
          ["末班车是十一点四十，现在散场客流量这么大，恐怕赶不上，我们得有个备选方案。", "The last train is 11:40; with crowds this big leaving, we may miss it. We need a back-up plan.", "Chuyến cuối là mười một giờ bốn mươi, giờ tan show đông thế này e là không kịp, mình phải có phương án dự phòng.", true, ["恐怕 softens a prediction; 备选方案 = plan B.", "恐怕 làm nhẹ lời dự đoán; 备选方案 = phương án dự phòng."]],
          ["我查了运营时间，2号线末班车还有二十分钟。", "I checked the operating hours: Line 2's last train is in twenty minutes.", "Mình tra giờ hoạt động rồi, chuyến cuối tuyến 2 còn hai mươi phút."],
          ["人这么多，要是赶不上末班车，我们就打车吧。", "So many people; if we miss the last train, let's get a car.", "Đông thế này, nếu lỡ chuyến cuối thì mình gọi xe đi."],
        ],
        wrong: [
          ["我们再听三个小时吧，地铁通宵开。", "Let's stay three more hours; the metro runs all night.", "Mình nghe thêm ba tiếng đi, tàu chạy thâu đêm mà."],
          ["演唱会的票能当地铁票用吗？我想坐飞机回家。", "Can the concert ticket be a metro ticket? I want to fly home.", "Vé concert dùng làm vé tàu được không? Mình muốn bay về nhà."],
        ],
        v: [
          {
            npc: ["太好听了！不过都十一点十分了，散场人好多。上次在北京是你自己找的路，这次我们怎么回去？", "That was amazing! But it's 11:10 and everyone's leaving. You found your own way in Beijing last time, so how do we get back now?", "Hay quá! Nhưng đã mười một giờ mười rồi, tan show đông lắm. Lần trước ở Bắc Kinh cậu tự tìm đường, lần này mình về thế nào?"],
            ok: ["同意。先去地铁站看看，要是限流就马上叫车，两手准备。", "Agreed. Let's check the station first; if they're limiting entry we book a car at once. Prepare both ways.", "Đồng ý. Ra ga xem trước, nếu hạn chế lượt vào thì gọi xe ngay, chuẩn bị cả hai."],
            more: [
              {
                npc: ["你说我们是先排队，还是现在就叫车？叫车估计也要排很久。", "Do we queue first or book a car now? A car will probably mean a long wait too.", "Cậu nói mình xếp hàng trước, hay gọi xe ngay? Gọi xe chắc cũng phải đợi lâu."],
                ok: ["有道理，反正叫了也可以取消，先占个位置。", "Good thinking; we can always cancel. Hold a place in the queue.", "Có lý, dù sao gọi rồi cũng hủy được, giữ chỗ trước đã."],
                say: [["我建议边排队边叫车，哪个先来就用哪个。", "I'd queue and book at the same time; use whichever comes first.", "Mình đề nghị vừa xếp hàng vừa gọi xe, cái nào đến trước thì dùng.", "detailed"], ["先叫车吧，排队的人太多了。", "Book first; the queue's too long.", "Gọi xe trước đi, hàng dài quá.", "direct"], ["两个一起来，保险一点。", "Do both, to be safe.", "Làm cả hai cho chắc.", "colloquial"]],
                wrong: ["我们去吃早饭吧。", "Let's go have breakfast.", "Mình đi ăn sáng đi."],
              },
            ],
          },
          {
            npc: ["哇，这么多人都往地铁站走！末班车几点？", "Wow, everyone's heading to the metro! When's the last train?", "Oa, ai cũng đi về phía ga! Chuyến cuối mấy giờ?"],
            ok: ["那时间很紧啊。你说得对，先想好备选方案。", "That's tight. You're right, let's work out a back-up plan first.", "Thời gian sát quá. Cậu nói đúng, nghĩ trước phương án dự phòng."],
            say: [["十一点四十，客流量这么大，可能赶不上。", "11:40; with this crowd we might not make it.", "Mười một giờ bốn mươi, đông thế này có khi không kịp.", "detailed"], ["运营时间到十一点四十，还有半小时。", "Service runs till 11:40, half an hour left.", "Giờ hoạt động đến mười một giờ bốn mươi, còn nửa tiếng.", "direct"], ["十一点四十，赶不上就打车呗。", "11:40. If we miss it, we grab a car.", "Mười một giờ bốn mươi, không kịp thì gọi xe thôi.", "colloquial"]],
            more: [
              {
                npc: ["要不要先在旁边吃点东西，等人少一点再走？", "Shall we eat something nearby and leave when it's quieter?", "Hay mình ăn gì đó gần đây, đợi vắng bớt rồi đi?"],
                ok: ["也对，时间不等人。走吧！", "True, time won't wait. Let's go!", "Cũng đúng, thời gian không chờ ai. Đi thôi!"],
                say: [["不行，吃完就没地铁了，打车会很贵。", "No, after eating there'll be no metro and a car will cost a fortune.", "Không được, ăn xong là hết tàu, gọi xe sẽ đắt lắm.", "detailed"], ["还是先走吧，末班车要紧。", "Let's go first; the last train matters.", "Đi trước đã, chuyến cuối quan trọng hơn.", "direct"], ["我饿了，可是更怕回不去，哈哈。", "I'm hungry, but more scared of getting stranded, ha.", "Mình đói, nhưng sợ không về được hơn, haha.", "colloquial"]],
                wrong: ["我们在这儿睡到明天吧。", "Let's sleep here till tomorrow.", "Mình ngủ ở đây đến mai đi."],
              },
            ],
          },
          {
            npc: ["散场了散场了！你明天要上班吗？我们得赶紧回去。", "It's over! Working tomorrow? We'd better hurry home.", "Tan rồi tan rồi! Mai cậu đi làm không? Mình phải về nhanh."],
            ok: ["我也觉得，先往地铁站走，路上随时看情况。", "I agree. Head for the station and keep an eye on things.", "Mình cũng nghĩ vậy, đi về phía ga trước, trên đường tùy tình hình."],
            say: [["要上，所以末班车一定要赶上，不行就打车。", "Yes, so we must catch the last train, or else take a car.", "Có, nên phải kịp chuyến cuối, không thì gọi xe.", "detailed"], ["上班。我们看看末班车的时间吧。", "Yes. Let's check the last train time.", "Có. Mình xem giờ chuyến cuối đi.", "direct"], ["要上班啊，客流量这么大，恐怕要排很久。", "I do. With crowds like this, we'll queue for ages.", "Có chứ, đông thế này e là phải xếp hàng lâu.", "polite"]],
            more: [
              {
                npc: ["你看，大屏幕上写着“末班车 23:40”，我们还有二十五分钟。", "Look, the screen says 'Last train 23:40'. Twenty-five minutes.", "Cậu xem, màn hình ghi “Chuyến cuối 23:40”, còn hai mươi lăm phút."],
                ok: ["好，走快点，别挤散了，拉着我的包。", "OK, walk fast and don't get separated; hold onto my bag.", "Được, đi nhanh lên, đừng lạc nhau, nắm túi mình."],
                say: [["二十五分钟，排队加安检，应该还来得及。", "Twenty-five minutes; with the queue and security, we should still make it.", "Hai lăm phút, xếp hàng với kiểm tra an ninh chắc vẫn kịp.", "detailed"], ["那我们快走！", "Then let's hurry!", "Vậy mình đi nhanh!", "direct"], ["希望别限流啊！", "Hope they don't limit entry!", "Mong là không hạn chế lượt vào!", "colloquial"]],
                wrong: ["大屏幕上在放电影。", "The big screen is showing a film.", "Màn hình lớn đang chiếu phim."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["地铁站排起长队", "A huge queue at the station", "Ga tàu xếp hàng dài"],
        bg: "night_concert_station",
        npc: STAFF,
        rush: true,
        hot: H("night_concert_station", "sign", "barrier", "xray", "lasttrain"),
        keys: ["人流", "排队", "限流", "安检", "秩序", "疏导"],
        opts: [
          ["请问现在限流的话，大概要排多久？我们赶得上末班车吗？", "With entry limited, roughly how long is the queue? Will we catch the last train?", "Xin hỏi giờ hạn chế lượt vào thì phải xếp hàng khoảng bao lâu? Chúng tôi có kịp chuyến cuối không?", true, ["…的话 = if/in that case; ask how long, then the real worry.", "…的话 = nếu…; hỏi mất bao lâu, rồi đến điều thật sự lo."]],
          ["人流太大了，有没有别的入口可以进站？", "The crowd's huge; is there another entrance?", "Đông người quá, có lối vào khác để vào ga không?"],
          ["安检排队的人这么多，你们会加开通道吗？", "The security queue is so long; will you open more lanes?", "Hàng kiểm tra an ninh dài thế, các anh có mở thêm lối không?"],
        ],
        wrong: [
          ["我可以跳过栏杆直接进去吗？", "Can I jump the barrier and go straight in?", "Tôi nhảy qua lan can vào thẳng được không?"],
          ["请问这里能买演唱会的票吗？", "Can I buy concert tickets here?", "Xin hỏi ở đây mua vé concert được không?"],
        ],
        v: [
          {
            npc: ["各位乘客，现在客流量较大，车站实行限流，请大家有序排队，不要拥挤！", "Passengers, the crowd is very large; the station is limiting entry. Queue in order, no pushing!", "Thưa quý khách, lượng khách hiện rất lớn, nhà ga đang hạn chế lượt vào, xin xếp hàng trật tự, không chen lấn!"],
            ok: ["正常的话二十分钟左右能进站。末班车我们会适当延后，请放心。", "Normally about twenty minutes to get in. We'll hold the last train a little; don't worry.", "Bình thường khoảng hai mươi phút là vào được ga. Chuyến cuối chúng tôi sẽ lùi giờ một chút, xin yên tâm."],
            more: [
              {
                npc: ["请把包放到安检机上，水和饮料要拿出来。", "Put your bag on the scanner; take out water and drinks.", "Xin đặt túi lên máy soi, nước và đồ uống phải lấy ra."],
                ok: ["荧光棒可以带。谢谢配合，往前走，注意秩序。", "Glow sticks are fine. Thanks; move along in order.", "Que phát sáng mang được. Cảm ơn hợp tác, đi tiếp, giữ trật tự."],
                say: [["好的。荧光棒可以带进去吗？", "OK. Can I bring glow sticks in?", "Vâng. Que phát sáng mang vào được không?", "polite"], ["好，水我拿出来了。", "OK, water's out.", "Được, tôi lấy nước ra rồi.", "direct"], ["我包里只有一瓶水和一个充电宝，充电宝需要拿出来吗？", "Only a bottle of water and a power bank. Does the power bank come out?", "Túi tôi chỉ có một chai nước và một cục sạc dự phòng, cục sạc có phải lấy ra không?", "detailed"]],
                wrong: ["我的包里有一只熊猫。", "There's a panda in my bag.", "Trong túi tôi có một con gấu trúc."],
              },
            ],
          },
          {
            npc: ["这边排队，这边排队！现在限流，请大家耐心等候。", "Queue here, here! Entry is limited; please wait patiently.", "Xếp hàng bên này, bên này! Đang hạn chế lượt vào, xin kiên nhẫn chờ."],
            ok: ["我们会分批疏导，十五到二十分钟。安检那边加开了两个通道。", "We let people in in batches: fifteen to twenty minutes. Two extra security lanes are open.", "Chúng tôi điều tiết theo đợt, mười lăm đến hai mươi phút. Bên an ninh đã mở thêm hai lối."],
            say: [["请问大概要等多久？我们怕赶不上末班车。", "Roughly how long? We're afraid of missing the last train.", "Xin hỏi phải đợi khoảng bao lâu? Chúng tôi sợ lỡ chuyến cuối.", "polite"], ["要排多久？", "How long's the wait?", "Phải xếp bao lâu?", "direct"], ["限流是因为演唱会吗？要排多长时间？", "Is it limited because of the concert? How long will it take?", "Hạn chế là vì concert à? Phải xếp bao lâu?", "detailed"]],
            more: [
              {
                npc: ["如果末班车赶不上，车站外面有临时的出租车点。", "If you miss the last train, there's a temporary taxi rank outside.", "Nếu lỡ chuyến cuối, ngoài ga có điểm taxi tạm thời."],
                ok: ["往西广场走，那边人少，好叫车。", "Head to the West Plaza; fewer people, easier to get a car.", "Đi về Quảng trường Tây, bên đó vắng, dễ gọi xe."],
                say: [["好的，临时出租车点在哪个方向？", "OK, which way is the temporary taxi rank?", "Vâng, điểm taxi tạm ở hướng nào ạ?", "polite"], ["明白，谢谢提醒。", "Got it, thanks for the tip.", "Hiểu rồi, cảm ơn đã nhắc.", "direct"], ["那我们先排着，不行再去打车。", "Then we'll queue for now and grab a car if needed.", "Vậy chúng tôi xếp hàng trước, không được thì đi gọi xe.", "detailed"]],
                wrong: ["我们想在站台上开派对。", "We want to throw a party on the platform.", "Chúng tôi muốn mở tiệc trên sân ga."],
              },
            ],
          },
          {
            npc: ["请不要往前挤！注意安全，按秩序排队！", "Please don't push forward! Stay safe, queue in order!", "Xin đừng chen lên trước! Chú ý an toàn, xếp hàng trật tự!"],
            ok: ["车站已经通知了，末班车会等散场的乘客，大家不要着急。", "The station has been told: the last train will wait for concert-goers. No need to rush.", "Nhà ga đã thông báo, chuyến cuối sẽ đợi khách tan show, mọi người đừng vội."],
            say: [["请问限流要多长时间？末班车会等吗？", "How long will the limit last? Will the last train wait?", "Xin hỏi hạn chế bao lâu? Chuyến cuối có đợi không?", "polite"], ["我们赶得上末班车吗？", "Will we catch the last train?", "Chúng tôi có kịp chuyến cuối không?", "direct"], ["人太多了，有别的入口吗？我们赶时间。", "Too many people. Is there another entrance? We're in a hurry.", "Đông quá, có lối vào khác không? Chúng tôi đang vội.", "colloquial"]],
            more: [
              {
                npc: ["进站以后直接去2号线站台，别在通道里停留。", "Once in, go straight to the Line 2 platform; don't stop in the passages.", "Vào ga rồi đi thẳng xuống sân ga tuyến 2, đừng dừng lại trong lối đi."],
                ok: ["对，跟着工作人员走就行。", "Right, just follow the staff.", "Đúng, cứ đi theo nhân viên là được."],
                say: [["好的，2号线，我们不停留。", "OK, Line 2, we won't stop.", "Vâng, tuyến 2, chúng tôi không dừng.", "direct"], ["谢谢，你们今晚辛苦了！", "Thanks, you're working hard tonight!", "Cảm ơn, tối nay các anh vất vả rồi!", "warm"], ["往静安寺方向，是右边的站台吧？", "Towards Jing'an Temple is the right-hand platform, yes?", "Hướng chùa Tĩnh An là sân ga bên phải đúng không?", "detailed"]],
                wrong: ["我们在通道里跳舞吧。", "Let's dance in the passage.", "Mình nhảy trong lối đi đi."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["拼车回家", "Splitting the DiDi fare", "Đi chung xe về nhà"],
        bg: "night_concert_station",
        npc: ZHANG,
        hot: H("night_concert_station", "venue", "barrier", "lasttrain", "lightstick"),
        keys: ["拼车", "分摊", "费用", "车型", "接送", "集合地点"],
        prop: { type: "didi_ride_app", prompt: ["Pick the pooled ride and a meeting point away from the crowd.", "Chọn xe đi chung và một điểm hẹn tránh đám đông."], ctx: { pickups: "shanghai_night" } },
        opts: [
          ["我叫了拼车，集合地点在{items}，费用我们三个人分摊。", "I booked a pooled ride, meeting at {items}; the three of us split the cost.", "Mình gọi xe đi chung rồi, điểm hẹn ở {items}, ba người chia tiền.", true, ["分摊 = share a cost; 集合地点 = meeting point.", "分摊 = chia tiền; 集合地点 = điểm tập trung."]],
          ["车型选五座的就够了，拼车便宜很多。", "A five-seater is enough; pooling is much cheaper.", "Chọn xe năm chỗ là đủ, đi chung rẻ hơn nhiều."],
          ["司机先送你，再接送我，顺路。", "The driver drops you first, then me; it's on the way.", "Tài xế đưa cậu trước rồi đến mình, tiện đường."],
        ],
        wrong: [
          ["我们分摊一个演唱会吧。", "Let's split a concert.", "Mình chia tiền một buổi concert đi."],
          ["我叫了一辆公交车来接我们。", "I've called a bus to pick us up.", "Mình gọi một chiếc xe buýt đến đón."],
        ],
        v: [
          {
            npc: ["地铁错过了！我们三个人一起拼个车吧？", "We missed the metro! Shall the three of us share a car?", "Lỡ tàu rồi! Ba đứa mình đi chung một xe nhé?"],
            ok: ["好主意，离开人群好接单。到了我在群里发收款码。", "Good idea; away from the crowd it's easier to get a driver. I'll post a payment code in the group later.", "Ý hay, tránh xa đám đông dễ có xe. Về đến mình gửi mã thu tiền vào nhóm."],
            more: [
              {
                npc: ["那费用怎么分？按路程还是平分？我住得最远。", "How do we split it: by distance or evenly? I live furthest.", "Vậy chia tiền thế nào? Theo quãng đường hay chia đều? Mình ở xa nhất."],
                ok: ["行，那就这么定了，公平！", "OK, settled. Fair!", "Được, vậy chốt thế, công bằng!"],
                say: [["按路程分摊吧，这样比较公平。", "Split by distance; that's fairer.", "Chia theo quãng đường đi, như vậy công bằng hơn.", "detailed"], ["平分吧，别算那么清楚。", "Split evenly, no need to be exact.", "Chia đều đi, đừng tính chi li.", "colloquial"], ["你远一点，多出五块，其他平分，怎么样？", "You're further, so pay five more and split the rest evenly. OK?", "Cậu xa hơn, trả thêm năm tệ, còn lại chia đều, được không?", "polite"]],
                wrong: ["我们按身高分摊吧。", "Let's split by height.", "Mình chia theo chiều cao đi."],
              },
            ],
          },
          {
            npc: ["你叫车了吗？快车好贵，要六十多！", "Did you book? Express is so pricey, over sixty!", "Cậu gọi xe chưa? Xe nhanh đắt quá, hơn sáu mươi!"],
            ok: ["拼车才三十八，三个人分下来一人十几块，划算。", "Pooled is only 38, a dozen-odd each for three. Good deal.", "Đi chung chỉ ba mươi tám, ba người mỗi người mười mấy tệ, đáng."],
            say: [["我叫了拼车，在{items}集合。", "I booked a pooled ride; meet at {items}.", "Mình gọi xe đi chung, tập trung ở {items}.", "direct"], ["选拼车吧，费用大家分摊。", "Let's pick pooling and share the cost.", "Chọn đi chung đi, chi phí mọi người chia nhau.", "polite"], ["拼车，车型选普通的就够了。", "Pooling; a standard car is enough.", "Đi chung, chọn loại xe thường là đủ.", "detailed"]],
            more: [
              {
                npc: ["拼车会不会绕很远？我不想太晚到家。", "Will the pool take a big detour? I don't want to get home too late.", "Đi chung có vòng xa không? Mình không muốn về quá muộn."],
                ok: ["那就放心了，我们走吧。", "That's reassuring. Let's go.", "Vậy yên tâm rồi, đi thôi."],
                say: [["系统说顺路，最多多十分钟。", "The app says it's on the way, ten minutes extra at most.", "Hệ thống nói tiện đường, nhiều nhất thêm mười phút.", "detailed"], ["不会，我们三个人方向一样。", "No, we're all going the same way.", "Không đâu, ba đứa mình cùng hướng.", "direct"], ["放心，一个小时之内肯定到家。", "Don't worry, home within an hour for sure.", "Yên tâm, chắc chắn về nhà trong vòng một tiếng.", "warm"]],
                wrong: ["会绕到北京再回来。", "It'll go round via Beijing and back.", "Sẽ vòng qua Bắc Kinh rồi quay lại."],
              },
            ],
          },
          {
            npc: ["这么多人在路边等车，我们怎么办？", "So many people waiting for cars at the kerb. What do we do?", "Đông người đứng đợi xe ven đường thế, mình làm sao?"],
            ok: ["聪明，离开散场的人群才好接单。", "Clever; you have to leave the crowd to get picked up.", "Thông minh, phải tránh đám tan show mới có xe nhận."],
            say: [["我们去{items}拼车吧，那边人少。", "Let's pool from {items}; fewer people there.", "Mình ra {items} đi chung xe đi, bên đó vắng.", "detailed"], ["拼车吧，费用三个人分摊。", "Let's pool; split three ways.", "Đi chung đi, ba người chia tiền.", "direct"], ["走远一点再叫车，好接单。", "Walk a bit further and book; easier to get matched.", "Đi xa chút rồi gọi xe, dễ có người nhận.", "colloquial"]],
            more: [
              {
                npc: ["司机接单了！他说集合地点那边不好停车，让我们去路口。", "A driver accepted! He says the meeting point is hard to stop at; go to the intersection.", "Tài xế nhận rồi! Bác ấy bảo điểm hẹn khó đỗ, bảo mình ra ngã tư."],
                ok: ["好，跟着我，别走散了。", "OK, follow me, don't get separated.", "Được, đi theo mình, đừng lạc."],
                say: [["行，我们马上去路口。", "OK, heading to the intersection now.", "Được, mình ra ngã tư ngay.", "direct"], ["好的，你跟司机说我们三个人，两分钟到。", "OK, tell the driver three of us, two minutes.", "Được, cậu nói với tài xế là ba người, hai phút tới.", "detailed"], ["没问题，大家拿好东西！", "No problem, everyone grab your stuff!", "Không vấn đề, mọi người cầm đồ!", "colloquial"]],
                wrong: ["我们去路口买冰淇淋吧。", "Let's buy ice cream at the intersection.", "Mình ra ngã tư mua kem đi."],
              },
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["安全到家", "Getting home safely", "Về nhà an toàn"],
        bg: "didi_car_interior",
        npc: ZHANG,
        hot: H("didi_car_interior", "nav", "window", "receipt", "belt"),
        keys: ["行程分享", "实时位置", "安全", "报平安", "顺路", "到家"],
        opts: [
          ["我把行程分享到群里了，大家能看到实时位置，到家我再报平安。", "I've shared the trip to the group; everyone can see my live location, and I'll check in when I'm home.", "Mình chia sẻ hành trình vào nhóm rồi, mọi người xem được vị trí thời gian thực, về đến nhà mình báo bình an.", true, ["报平安 = let people know you're safe; a very Chinese courtesy.", "报平安 = báo bình an; phép lịch sự rất Trung Quốc."]],
          ["放心，我开了行程分享，很安全。", "Don't worry, I turned on trip sharing; it's safe.", "Yên tâm, mình bật chia sẻ hành trình rồi, an toàn lắm."],
          ["我们顺路，你先到家要说一声哦。", "We're on the same route; let me know when you're home first.", "Mình cùng đường, cậu về trước nhớ báo một tiếng nhé."],
        ],
        wrong: [
          ["我把手机关机了，谁也找不到我。", "I've switched my phone off; nobody can find me.", "Mình tắt điện thoại rồi, không ai tìm được mình."],
          ["我们在车上做饭吧。", "Let's cook in the car.", "Mình nấu cơm trong xe đi."],
        ],
        v: [
          {
            npc: ["喂，你上车了吧？这么晚了，路上注意安全。", "Hey, you're in the car? It's late; stay safe.", "Alo, cậu lên xe rồi chứ? Muộn thế này, đi cẩn thận nhé."],
            ok: ["好，那我看着你的位置，到了在群里说一声。", "OK, I'll watch your location; say something in the group when you're there.", "Được, mình theo dõi vị trí cậu, đến nơi báo vào nhóm một tiếng."],
            more: [
              {
                npc: ["我看你的位置好像停了一会儿，没事吧？", "Your location seemed to stop for a bit. Everything OK?", "Mình thấy vị trí cậu hình như dừng một lúc, không sao chứ?"],
                ok: ["没事就好！明天见，晚安！", "Glad all's fine! See you tomorrow, night!", "Không sao là tốt! Mai gặp, ngủ ngon!"],
                say: [["没事，刚才是红灯，现在快到了。", "All fine, just a red light; almost there.", "Không sao, lúc nãy đèn đỏ, giờ sắp tới rồi.", "detailed"], ["没事，放心吧。", "I'm fine, don't worry.", "Không sao, yên tâm đi.", "warm"], ["拼车的另一个乘客刚下车，所以停了一下。", "The other pool rider just got out, so we stopped briefly.", "Hành khách đi chung kia vừa xuống, nên dừng một chút.", "polite"]],
                wrong: ["我在月亮上停车了。", "I've parked on the moon.", "Mình đỗ xe trên mặt trăng."],
              },
            ],
          },
          {
            npc: ["我先到家了！你还有多久？", "I'm home first! How long for you?", "Mình về đến nhà rồi! Cậu còn bao lâu?"],
            ok: ["好的，你一到家就在群里报平安，不然我们睡不着！", "OK, check in the group the moment you're home, or we won't sleep!", "Được, về đến nhà báo bình an trong nhóm ngay nhé, không thì tụi mình không ngủ được!"],
            say: [["还有十分钟，行程分享你能看到吧？", "Ten more minutes. You can see the shared trip, right?", "Còn mười phút, cậu xem được chia sẻ hành trình chứ?", "polite"], ["十分钟，快到了。", "Ten minutes, nearly there.", "Mười phút, sắp tới rồi.", "direct"], ["导航说还有十分钟，我的实时位置一直开着。", "The nav says ten more; my live location's on the whole time.", "Chỉ đường nói còn mười phút, vị trí thời gian thực của mình vẫn bật.", "detailed"]],
            more: [
              {
                npc: ["到家了吗？群里大家都在等你消息呢。", "Home yet? Everyone in the group's waiting to hear.", "Về nhà chưa? Cả nhóm đang đợi tin cậu đấy."],
                ok: ["太好了，安全到家就好。晚安！", "Great, home safe is all that matters. Night!", "Tốt quá, về an toàn là được. Ngủ ngon!"],
                say: [["到了到了，报个平安！谢谢大家！", "Home, home! All safe! Thanks, everyone!", "Đến rồi đến rồi, báo bình an! Cảm ơn mọi người!", "warm"], ["到家了，晚安。", "Home. Goodnight.", "Về rồi, ngủ ngon.", "direct"], ["刚进门，今晚真的太开心了。", "Just got in; tonight was so much fun.", "Vừa vào cửa, tối nay vui thật sự.", "detailed"]],
                wrong: ["我还在演唱会唱歌。", "I'm still singing at the concert.", "Mình vẫn đang hát ở concert."],
              },
            ],
          },
          {
            npc: ["今天玩得太开心了！你那边怎么样，司机靠谱吗？", "Today was so fun! How's it going your end, is the driver OK?", "Hôm nay vui quá! Bên cậu thế nào, tài xế ổn không?"],
            ok: ["那就好，安全最重要。有事马上打电话给我。", "Good, safety comes first. Call me right away if anything happens.", "Vậy thì tốt, an toàn là quan trọng nhất. Có gì gọi mình ngay."],
            say: [["挺好的，我开了行程分享，你可以看实时位置。", "Fine; I've turned on trip sharing, so you can see my live location.", "Ổn lắm, mình bật chia sẻ hành trình rồi, cậu xem được vị trí thời gian thực.", "detailed"], ["很靠谱，开得很稳。", "Very reliable, smooth driving.", "Rất ổn, lái rất êm.", "direct"], ["还行，我们顺路，很快就到家了。", "Not bad; we're on the way, home soon.", "Cũng được, tiện đường, sắp về đến nhà.", "colloquial"]],
            more: [
              {
                npc: ["下次演唱会我们提前订好酒店吧，省得这么折腾。", "Next concert let's book a hotel in advance and skip all this hassle.", "Lần concert sau mình đặt khách sạn trước đi, khỏi phải vất vả thế này."],
                ok: ["哈哈，就这么说定了！", "Ha, it's a deal!", "Haha, chốt vậy nhé!"],
                say: [["好主意，或者早点走，坐末班车。", "Good idea, or leave earlier and catch the last train.", "Ý hay, hoặc về sớm, đi chuyến tàu cuối.", "detailed"], ["好啊，我同意。", "Sure, I agree.", "Được, mình đồng ý.", "direct"], ["行，下次我来订！", "Deal, I'll book next time!", "Được, lần sau mình đặt!", "colloquial"]],
                wrong: ["下次我们住在地铁里。", "Next time we'll live in the metro.", "Lần sau mình ở luôn trong ga tàu."],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["滴滴车费争议", "A Dispute Over the DiDi Fare", "Tranh chấp tiền xe DiDi"],
    summary: ["A weekday evening in Shenzhen: the bill is far above the estimate. Read the breakdown, ask 王师傅 about the highway toll, file an appeal with screenshots and judge the refund.", "Tối ngày thường ở Thâm Quyến: hóa đơn cao hơn nhiều so với dự kiến. Đọc chi tiết cước, hỏi 王师傅 về phí cao tốc, khiếu nại kèm ảnh chụp màn hình và đánh giá khoản hoàn tiền."],
    events: [
      {
        id: "e1",
        title: ["意外的高额车费", "The unexpected charge", "Tiền xe cao bất ngờ"],
        bg: "didi_car_interior",
        npc: WANG,
        mood: "surprised",
        hot: H("didi_car_interior", "receipt", "nav", "window", "wheel"),
        keys: ["实际费用", "预估金额", "额外收费", "费用明细", "差价", "订单"],
        prop: { type: "didi_fare_dispute", prompt: ["Open the fare breakdown and flag the charge that looks wrong.", "Mở chi tiết cước và đánh dấu khoản có vẻ sai."], ctx: { fares: "shenzhen_toll" } },
        opts: [
          ["师傅，预估金额是四十八，实际费用变成八十三了，费用明细里多了一笔{items}。", "Master, the estimate was 48 but the actual fare is 83; the breakdown has an extra {items}.", "Bác ơi, giá dự kiến là bốn mươi tám, thực tế thành tám mươi ba, chi tiết cước có thêm một khoản {items}.", true, ["Give both numbers (预估 vs 实际) and point to the line: facts first, no accusation.", "Nêu cả hai con số (dự kiến và thực tế) rồi chỉ vào dòng cước: đưa dữ kiện trước, không buộc tội."]],
          ["这个订单的差价有点大，能帮我看看吗？", "The difference on this order is large. Could you take a look?", "Đơn này chênh lệch hơi nhiều, bác xem giúp cháu được không?"],
          ["怎么会有额外收费？我没要求走别的路。", "Why is there an extra charge? I didn't ask for another route.", "Sao lại có phí phát sinh? Cháu không yêu cầu đi đường khác."],
        ],
        wrong: [
          ["太便宜了，我再多给您一百吧。", "That's too cheap; let me give you a hundred more.", "Rẻ quá, cháu đưa thêm bác một trăm nhé."],
          ["师傅，您的车是什么颜色的？", "Master, what colour is your car?", "Bác ơi, xe bác màu gì?"],
        ],
        v: [
          {
            npc: ["到了，南山科技园。车费已经自动扣了，你看一下。", "Here we are, Nanshan Science Park. The fare's been charged; have a look.", "Đến rồi, khu công nghệ Nam Sơn. Tiền xe tự trừ rồi, cháu xem nhé."],
            ok: ["哦，高速费啊，我来跟你解释一下。", "Ah, the highway toll. Let me explain.", "À, phí cao tốc à, để bác giải thích."],
            more: [
              {
                npc: ["刚才滨海大道堵死了，我问过你走不走高速，你说可以的嘛。", "Binhai Avenue was gridlocked; I asked if we could take the expressway and you said yes.", "Lúc nãy đại lộ Tân Hải kẹt cứng, bác hỏi cháu có đi cao tốc không, cháu bảo được mà."],
                ok: ["没关系，你可以在App上看看明细，有问题可以找客服核对。", "No problem; check the breakdown in the app, and support can verify if there's an issue.", "Không sao, cháu xem chi tiết trên app, có vấn đề thì tìm tổng đài đối chiếu."],
                say: [["我记得您说过要走高速，但没说要二十五块。", "I remember you mentioned the expressway, but not that it was 25 yuan.", "Cháu nhớ bác có nói đi cao tốc, nhưng không nói là hai mươi lăm tệ.", "detailed"], ["对，我同意了。可是远途费是什么？", "Right, I agreed. But what's the long-distance fee?", "Đúng, cháu đồng ý rồi. Nhưng phí đường dài là gì ạ?", "polite"], ["好吧，那我回去再看看明细。", "OK, I'll check the breakdown later.", "Thôi được, cháu về xem lại chi tiết.", "colloquial"]],
                wrong: ["我说的是走高铁。", "I said take the high-speed train.", "Cháu nói là đi tàu cao tốc."],
              },
            ],
          },
          {
            npc: ["好嘞，到了！你手机上扣款成功了吧？", "Righto, here! The payment went through on your phone?", "Được rồi, đến nơi! Điện thoại cháu trừ tiền thành công rồi chứ?"],
            ok: ["是吗？我看看……这个高速费确实是走了一段高速，我跟你说说。", "Really? Let me see… the toll is from the stretch of expressway; let me explain.", "Vậy à? Để bác xem… phí cao tốc này đúng là có đi một đoạn cao tốc, để bác nói."],
            say: [["扣了，可是实际费用比预估金额多了三十五块。", "Yes, but the actual fare is 35 more than the estimate.", "Trừ rồi, nhưng thực tế nhiều hơn dự kiến ba mươi lăm tệ.", "detailed"], ["师傅，费用明细里有一笔{items}，我没看懂。", "Master, there's a {items} in the breakdown I don't understand.", "Bác ơi, chi tiết cước có một khoản {items}, cháu không hiểu.", "polite"], ["差价怎么这么大？", "Why is the difference so big?", "Sao chênh lệch nhiều thế?", "direct"]],
            more: [
              {
                npc: ["高速费是按实际收的，有收费记录。远途费是平台算的，我也不清楚。", "The toll is charged at cost, there's a record. The long-distance fee is the platform's calculation; I'm not sure about it.", "Phí cao tốc tính theo thực tế, có biên lai. Phí đường dài là nền tảng tính, bác cũng không rõ."],
                ok: ["你去问问客服，他们能查清楚。我没意见。", "Ask support; they can sort it out. I don't mind.", "Cháu hỏi tổng đài, họ tra được rõ. Bác không có ý kiến gì."],
                say: [["好，高速费我理解，远途费我去问一下客服。", "OK, I understand the toll; I'll ask support about the long-distance fee.", "Được, phí cao tốc cháu hiểu, phí đường dài cháu sẽ hỏi tổng đài.", "detailed"], ["明白了，谢谢您解释。", "I see, thanks for explaining.", "Cháu hiểu rồi, cảm ơn bác đã giải thích.", "polite"], ["那我核对一下收费标准再说。", "Then I'll check the pricing rules first.", "Vậy cháu đối chiếu biểu phí rồi tính.", "direct"]],
                wrong: ["那我们一起去吃饭吧。", "Then let's go eat together.", "Vậy mình đi ăn cơm cùng nhau đi."],
              },
            ],
          },
          {
            npc: ["到了啊。哎，你怎么一直看手机，有什么问题吗？", "We're here. Hey, why are you staring at your phone? Something wrong?", "Đến rồi đấy. Ơ, sao cháu cứ nhìn điện thoại mãi, có vấn đề gì à?"],
            ok: ["别急别急，我们一起看看费用明细。", "Don't worry, let's look at the breakdown together.", "Đừng vội đừng vội, mình cùng xem chi tiết cước."],
            say: [["师傅，实际费用八十三，预估才四十八，多了一笔{items}。", "Master, the actual fare is 83 against an estimate of 48; there's an extra {items}.", "Bác ơi, thực tế tám mươi ba, dự kiến có bốn mươi tám, thêm một khoản {items}.", "detailed"], ["这个订单好像多收钱了。", "This order seems overcharged.", "Đơn này hình như tính thừa tiền.", "direct"], ["不好意思，我想问一下额外收费是怎么回事。", "Sorry, I'd like to ask about the extra charge.", "Xin lỗi, cháu muốn hỏi khoản phí phát sinh là sao.", "polite"]],
            more: [
              {
                npc: ["你看，这里写着高速费二十五，是过路收费站扣的。", "See, it says toll 25; that's from the toll gate.", "Cháu xem, đây ghi phí cao tốc hai mươi lăm, là trạm thu phí trừ."],
                ok: ["对，你可以核对，没问题的。", "Right, you can check it; it's legit.", "Đúng, cháu đối chiếu đi, không có vấn đề gì."],
                say: [["这个有收费记录吗？我想核对一下。", "Is there a toll record? I'd like to check it.", "Có biên lai thu phí không ạ? Cháu muốn đối chiếu.", "polite"], ["高速费我知道了，远途费呢？", "The toll I get. What about the long-distance fee?", "Phí cao tốc cháu biết rồi, còn phí đường dài?", "direct"], ["那预估金额为什么没有算进去？", "Then why wasn't it in the estimate?", "Vậy sao giá dự kiến không tính vào?", "detailed"]],
                wrong: ["收费站是卖水果的吗？", "Does the toll gate sell fruit?", "Trạm thu phí bán trái cây à?"],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["与司机沟通", "Discussing the fare with the driver", "Trao đổi với tài xế"],
        bg: "didi_car_interior",
        npc: WANG,
        hot: H("didi_car_interior", "receipt", "nav", "wheel", "window"),
        keys: ["高速费", "过路费", "路线调整", "解释", "收费标准", "核对"],
        opts: [
          ["王师傅，我不是怀疑您，只是想核对一下：路线调整的时候，高速费的收费标准是怎么算的？", "Master Wang, I'm not doubting you, I just want to check: when the route changed, how was the toll calculated?", "Bác Vương, cháu không nghi ngờ bác, chỉ muốn đối chiếu: lúc đổi lộ trình, phí cao tốc tính theo tiêu chuẩn nào ạ?", true, ["我不是…只是… defuses tension before a pointed question.", "我不是…只是… làm dịu không khí trước một câu hỏi thẳng."]],
          ["您能解释一下为什么要走收费的路吗？", "Could you explain why we took a toll road?", "Bác giải thích giúp vì sao phải đi đường thu phí được không?"],
          ["过路费应该是乘客付吗？我想了解一下。", "Is the rider supposed to pay road tolls? I'd like to understand.", "Phí cầu đường do hành khách trả à? Cháu muốn tìm hiểu."],
        ],
        wrong: [
          ["您是骗子！我要报警！", "You're a con man! I'm calling the police!", "Bác là kẻ lừa đảo! Cháu báo công an!"],
          ["师傅，您喜欢什么颜色？", "Master, what colour do you like?", "Bác ơi, bác thích màu gì?"],
        ],
        v: [
          {
            npc: ["你还在看那个费用啊？有什么不明白的，你直接问。", "Still looking at the fare? Ask me straight if anything's unclear.", "Cháu vẫn đang xem tiền xe à? Có gì không hiểu cứ hỏi thẳng."],
            ok: ["你问得很客气，我也实话实说：高速费是按收费站实际扣的，平台规定由乘客承担。", "You ask politely, so I'll be straight: the toll is what the gate charged, and platform rules say the rider pays.", "Cháu hỏi lịch sự, bác cũng nói thật: phí cao tốc là trạm thu phí trừ thực tế, quy định nền tảng là hành khách chịu."],
            more: [
              {
                npc: ["不过那个远途费，我也觉得有点奇怪，三十公里以内一般不收。", "But that long-distance fee looks odd to me too; it's usually not charged under thirty km.", "Nhưng khoản phí đường dài kia bác cũng thấy lạ, dưới ba mươi cây thường không thu."],
                ok: ["对，我这边也会在App里说明，配合你核实。", "Right, I'll add a note in the app too and help you verify.", "Đúng, bên bác cũng sẽ ghi chú trong app, phối hợp với cháu xác minh."],
                say: [["谢谢您坦白，那远途费我向平台反馈。", "Thanks for being frank; I'll report the long-distance fee to the platform.", "Cảm ơn bác thẳng thắn, phí đường dài cháu sẽ phản ánh với nền tảng.", "polite"], ["那这部分我去申诉。", "Then I'll appeal that part.", "Vậy phần đó cháu đi khiếu nại.", "direct"], ["好，高速费我认，远途费我觉得不合理。", "OK, I accept the toll, but the long-distance fee seems unreasonable.", "Được, phí cao tốc cháu nhận, phí đường dài cháu thấy không hợp lý.", "detailed"]],
                wrong: ["那您把车送给我吧。", "Then give me your car.", "Vậy bác tặng cháu cái xe đi."],
              },
            ],
          },
          {
            npc: ["小伙子，你是不是觉得我多收你钱了？", "Young man, do you think I overcharged you?", "Cháu à, cháu nghĩ bác tính thừa tiền cháu phải không?"],
            ok: ["行，你这样问我就好解释了。路线调整是因为前面封路，高速费有电子记录。", "Fine, asked like that it's easy to explain. We changed route because the road ahead was closed; the toll has an electronic record.", "Được, cháu hỏi thế thì dễ giải thích. Đổi lộ trình vì phía trước cấm đường, phí cao tốc có hóa đơn điện tử."],
            say: [["不是的，我只是想核对一下收费标准。", "No, I just want to check the pricing rules.", "Không phải ạ, cháu chỉ muốn đối chiếu biểu phí.", "polite"], ["没有，我就是想知道为什么要走高速。", "No, I just want to know why we took the expressway.", "Không ạ, cháu chỉ muốn biết vì sao đi cao tốc.", "direct"], ["我没这么想，就是费用明细有几项我看不懂。", "I don't think that; there are just items in the breakdown I don't understand.", "Cháu không nghĩ vậy, chỉ là có vài mục trong chi tiết cước cháu không hiểu.", "detailed"]],
            more: [
              {
                npc: ["要是你觉得哪里不合理，可以去平台申诉，我不会有意见的。", "If you find anything unreasonable, appeal on the platform; I won't mind.", "Nếu cháu thấy chỗ nào không hợp lý thì khiếu nại lên nền tảng, bác không có ý kiến đâu."],
                ok: ["好，大家把事情说清楚，就没矛盾了。", "Good, once it's all clear there's no conflict.", "Được, nói rõ ràng thì sẽ không có mâu thuẫn."],
                say: [["谢谢您理解，我只申诉远途费那一项。", "Thanks for understanding; I'll only appeal the long-distance item.", "Cảm ơn bác hiểu cho, cháu chỉ khiếu nại khoản phí đường dài.", "polite"], ["好的，我会客观说明情况。", "OK, I'll describe it objectively.", "Vâng, cháu sẽ trình bày khách quan.", "direct"], ["您解释得很清楚，高速费我没问题。", "You explained it clearly; I'm fine with the toll.", "Bác giải thích rất rõ, phí cao tốc cháu không có vấn đề gì.", "warm"]],
                wrong: ["我要申诉您的发型。", "I want to appeal your haircut.", "Cháu muốn khiếu nại kiểu tóc của bác."],
              },
            ],
          },
          {
            npc: ["这个费用你要是有疑问，我们现在就说清楚。", "If you have doubts about the fare, let's clear it up now.", "Cháu có thắc mắc gì về tiền xe thì mình nói rõ luôn."],
            ok: ["你看导航记录，这里原路线封路了，我才走的高速，过路费是实际发生的。", "Look at the nav log: the original road was closed here, so I took the expressway; the toll was really incurred.", "Cháu xem lịch sử chỉ đường, đường cũ ở đây bị cấm nên bác mới đi cao tốc, phí cầu đường là phát sinh thực tế."],
            say: [["好的，请您解释一下路线调整和高速费。", "OK, please explain the route change and the toll.", "Vâng, bác giải thích giúp việc đổi lộ trình và phí cao tốc.", "polite"], ["为什么预估里没有过路费？", "Why wasn't the road toll in the estimate?", "Sao giá dự kiến không có phí cầu đường?", "direct"], ["我想核对一下，按收费标准高速费应该是多少？", "I'd like to check: by the rules, how much should the toll be?", "Cháu muốn đối chiếu, theo biểu phí thì phí cao tốc phải là bao nhiêu?", "detailed"]],
            more: [
              {
                npc: ["你还有什么问题吗？没有的话我要接下一单了。", "Any other questions? If not, I'll take the next order.", "Cháu còn hỏi gì không? Không thì bác nhận đơn tiếp đây."],
                ok: ["没事，下次坐我的车，我提前跟你说清楚。", "No problem. Next time you ride with me, I'll explain upfront.", "Không sao, lần sau đi xe bác, bác nói rõ trước với cháu."],
                say: [["没有了，耽误您时间了，谢谢！", "No, sorry for taking your time. Thanks!", "Không ạ, làm mất thời gian bác rồi, cảm ơn!", "polite"], ["没了，远途费我去问客服。", "No; I'll ask support about the long-distance fee.", "Hết rồi, phí đường dài cháu hỏi tổng đài.", "direct"], ["没有了，下次走高速前麻烦先说一声。", "No; next time, please mention it before taking the expressway.", "Không ạ, lần sau trước khi đi cao tốc phiền bác báo trước.", "detailed"]],
                wrong: ["有，我想学开飞机。", "Yes, I'd like to learn to fly a plane.", "Có, cháu muốn học lái máy bay."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["向平台反馈", "Submitting a complaint", "Phản ánh với nền tảng"],
        bg: "shenzhen_office_exit",
        npc: SUPPORT,
        hot: H("shenzhen_office_exit", "tower", "exit", "watch", "bus"),
        keys: ["客服", "申诉", "反馈", "截图", "审核", "退款"],
        prop: { type: "didi_fare_dispute", prompt: ["Attach the screenshot, flag the charge and submit the appeal.", "Đính kèm ảnh chụp màn hình, đánh dấu khoản phí và gửi khiếu nại."], ctx: { fares: "shenzhen_toll", appeal: true } },
        opts: [
          ["我已经在App里提交了申诉，附上了费用明细的截图，主要是对{items}有疑问。", "I've filed an appeal in the app with a screenshot of the breakdown; my question is mainly about the {items}.", "Tôi đã gửi khiếu nại trong app, kèm ảnh chụp chi tiết cước, chủ yếu thắc mắc về khoản {items}.", true, ["主要是对…有疑问 = my question is mainly about…; keeps the complaint focused.", "主要是对…有疑问 = chủ yếu thắc mắc về…; giữ khiếu nại tập trung."]],
          ["请问申诉审核需要多长时间？", "How long does the appeal review take?", "Xin hỏi xét duyệt khiếu nại mất bao lâu?"],
          ["如果核实是多收了，可以退款吗？", "If it's confirmed as an overcharge, can I get a refund?", "Nếu xác minh là thu thừa thì có được hoàn tiền không?"],
        ],
        wrong: [
          ["我想投诉今天的天气。", "I'd like to complain about today's weather.", "Tôi muốn khiếu nại thời tiết hôm nay."],
          ["请问你们卖不卖二手车？", "Do you sell second-hand cars?", "Các chị có bán xe cũ không?"],
        ],
        v: [
          {
            npc: ["您好，滴滴客服。看到您有一个费用申诉，请问具体是什么问题？", "Hello, DiDi support. I see a fare appeal from you. What exactly is the issue?", "Xin chào, tổng đài DiDi. Tôi thấy anh/chị có một khiếu nại về cước, cụ thể là vấn đề gì ạ?"],
            ok: ["收到，截图很清楚。高速费有收费记录，远途费我们需要进一步审核。", "Received; the screenshot's clear. The toll has a record; the long-distance fee needs further review.", "Đã nhận, ảnh chụp rất rõ. Phí cao tốc có biên lai, phí đường dài chúng tôi cần xem xét thêm."],
            more: [
              {
                npc: ["审核一般在二十四小时内完成，结果会通过短信和App通知您。", "Reviews usually finish within 24 hours; you'll be notified by SMS and in the app.", "Xét duyệt thường hoàn tất trong hai mươi bốn giờ, kết quả sẽ báo qua tin nhắn và app."],
                ok: ["可以的，您在申诉页面写“请求客服回电”就行。", "Yes, just write 'request a call-back' on the appeal page.", "Được ạ, anh/chị ghi “yêu cầu gọi lại” trên trang khiếu nại là được."],
                say: [["好的，如果有结果，能不能电话通知我？", "OK; could you call me when there's a result?", "Vâng, có kết quả thì gọi điện báo tôi được không?", "polite"], ["明白，我等通知。", "Understood, I'll wait.", "Hiểu rồi, tôi chờ thông báo.", "direct"], ["二十四小时可以接受，我需要补充什么材料吗？", "24 hours is fine. Do I need to add any documents?", "Hai mươi bốn giờ chấp nhận được, tôi có cần bổ sung tài liệu gì không?", "detailed"]],
                wrong: ["二十四年太短了。", "Twenty-four years is too short.", "Hai mươi bốn năm ngắn quá."],
              },
            ],
          },
          {
            npc: ["您好，请问您是要反馈刚才那笔订单吗？", "Hello, are you reporting the order from just now?", "Xin chào, anh/chị muốn phản ánh đơn vừa rồi ạ?"],
            ok: ["好的，申诉已经收到。我们会核实收费记录和行程轨迹。", "OK, appeal received. We'll verify the toll record and the trip route.", "Vâng, đã nhận khiếu nại. Chúng tôi sẽ xác minh biên lai và lộ trình."],
            say: [["是的，我上传了截图，{items}这一项有问题。", "Yes, I uploaded a screenshot; the {items} line is the problem.", "Vâng, tôi tải ảnh lên rồi, khoản {items} có vấn đề.", "detailed"], ["对，预估四十八，实际八十三。", "Yes, estimate 48, actual 83.", "Đúng, dự kiến bốn mươi tám, thực tế tám mươi ba.", "direct"], ["是的，麻烦您帮我审核一下。", "Yes, please review it for me.", "Vâng, phiền chị xem xét giúp.", "polite"]],
            more: [
              {
                npc: ["请问您和司机沟通过了吗？司机是什么态度？", "Did you talk to the driver? What was his attitude?", "Anh/chị đã trao đổi với tài xế chưa? Thái độ tài xế thế nào?"],
                ok: ["好的，我们记录下来了，这对审核很有帮助。", "OK, noted; that helps the review a lot.", "Vâng, chúng tôi ghi lại rồi, điều này giúp ích nhiều cho việc xét duyệt."],
                say: [["沟通过了，司机态度很好，他也觉得远途费不对。", "Yes; he was very reasonable and also thinks the long-distance fee is wrong.", "Trao đổi rồi, tài xế rất tốt, bác ấy cũng thấy phí đường dài không đúng.", "detailed"], ["说过了，司机很配合。", "Yes, he was cooperative.", "Nói rồi, tài xế rất hợp tác.", "direct"], ["我们聊过，问题不在司机，是平台的计费。", "We talked; the issue isn't the driver, it's the platform's billing.", "Chúng tôi nói chuyện rồi, vấn đề không ở tài xế mà ở cách tính cước của nền tảng.", "polite"]],
                wrong: ["司机请我吃了火锅。", "The driver treated me to hot pot.", "Tài xế mời tôi ăn lẩu."],
              },
            ],
          },
          {
            npc: ["您好，这里是滴滴客服，有什么可以帮您？", "Hello, DiDi support here. How can I help?", "Xin chào, tổng đài DiDi đây, tôi giúp được gì ạ?"],
            ok: ["明白了，我看到您的截图了。我们会在一个工作日内给您审核结果。", "Understood, I see your screenshot. You'll have the review result within one working day.", "Đã rõ, tôi thấy ảnh chụp của anh/chị rồi. Trong một ngày làm việc chúng tôi sẽ có kết quả."],
            say: [["我想对一笔订单申诉，我觉得{items}不合理。", "I want to appeal an order; the {items} seems unreasonable.", "Tôi muốn khiếu nại một đơn, tôi thấy khoản {items} không hợp lý.", "detailed"], ["我要申诉，截图已经上传了。", "I'm appealing; the screenshot's uploaded.", "Tôi muốn khiếu nại, ảnh chụp đã tải lên.", "direct"], ["您好，想反馈一下车费的问题，麻烦您。", "Hello, I'd like to report a fare problem, please.", "Xin chào, tôi muốn phản ánh vấn đề tiền xe, phiền chị.", "polite"]],
            more: [
              {
                npc: ["如果审核通过，退款会原路退回到您的支付账户。", "If the review succeeds, the refund goes back to your original payment account.", "Nếu xét duyệt được chấp nhận, tiền hoàn sẽ trả về tài khoản thanh toán ban đầu."],
                ok: ["是的，微信支付的话一般一到三天到账。", "Yes, with WeChat Pay it usually arrives in one to three days.", "Vâng, WeChat Pay thường một đến ba ngày là nhận được."],
                say: [["我用的是微信支付，也是原路退回吗？", "I paid with WeChat Pay; does it go back there too?", "Tôi trả bằng WeChat Pay, cũng hoàn về đó à?", "polite"], ["好的，明白了。", "OK, understood.", "Vâng, tôi hiểu rồi.", "direct"], ["退款大概多久能到账？", "Roughly how long until the refund arrives?", "Khoảng bao lâu tiền hoàn về tài khoản?", "detailed"]],
                wrong: ["请把退款换成一辆自行车。", "Please convert the refund into a bicycle.", "Xin đổi tiền hoàn thành một chiếc xe đạp."],
              },
            ],
          },
        ],
      },
      {
        id: "e4",
        title: ["问题得到解决", "Receiving a resolution", "Vấn đề được giải quyết"],
        bg: "shenzhen_office_exit",
        npc: SUPPORT,
        hot: H("shenzhen_office_exit", "tower", "watch", "coffee", "exit"),
        keys: ["处理结果", "核实", "退款", "补偿", "合理", "服务体验"],
        opts: [
          ["谢谢你们核实。高速费我接受，远途费退款我觉得很合理。", "Thanks for verifying. I accept the toll, and refunding the long-distance fee seems fair.", "Cảm ơn đã xác minh. Phí cao tốc tôi chấp nhận, hoàn phí đường dài tôi thấy rất hợp lý.", true, ["Accept what's fair, name what was fixed: a balanced close.", "Chấp nhận phần hợp lý, nêu rõ phần đã được sửa: kết thúc cân bằng."]],
          ["处理结果我满意，服务体验也不错。", "I'm satisfied with the result, and the service was good.", "Tôi hài lòng với kết quả, trải nghiệm dịch vụ cũng tốt."],
          ["退款我收到了，那张优惠券是补偿吗？", "I got the refund. Is that coupon compensation?", "Tôi nhận được tiền hoàn rồi, phiếu giảm giá kia là bồi thường à?"],
        ],
        wrong: [
          ["我要求你们赔我一辆车。", "I demand you compensate me with a car.", "Tôi yêu cầu các chị đền tôi một chiếc xe."],
          ["我想换一个新名字。", "I'd like to change my name.", "Tôi muốn đổi tên mới."],
        ],
        v: [
          {
            npc: ["您好，关于您的申诉，处理结果出来了：远途费属于系统误收，已为您退款六元；高速费核实无误。另外送您一张五元优惠券作为补偿。", "Hello, your appeal result: the long-distance fee was charged by system error and 6 yuan has been refunded; the toll was verified as correct. We've also given you a 5-yuan coupon as compensation.", "Xin chào, về khiếu nại của anh/chị, đã có kết quả: phí đường dài do hệ thống thu nhầm, đã hoàn sáu tệ; phí cao tốc xác minh không sai. Ngoài ra tặng anh/chị một phiếu giảm giá năm tệ để bù đắp."],
            ok: ["感谢您的理解。请您对这次服务体验做个评价，帮我们改进。", "Thank you for understanding. Please rate this service experience to help us improve.", "Cảm ơn anh/chị đã thông cảm. Mời anh/chị đánh giá trải nghiệm dịch vụ lần này để chúng tôi cải thiện."],
            more: [
              {
                npc: ["请问您对这次的处理还有其他建议吗？", "Any other suggestions about how this was handled?", "Anh/chị còn góp ý gì khác cho lần xử lý này không ạ?"],
                ok: ["非常好的建议，我们会反馈给产品团队。", "An excellent suggestion; we'll pass it to the product team.", "Góp ý rất hay, chúng tôi sẽ chuyển cho đội sản phẩm."],
                say: [["建议预估金额里提前标出可能的高速费。", "I'd suggest flagging possible tolls in the estimate.", "Tôi đề nghị ghi trước phí cao tốc có thể phát sinh trong giá dự kiến.", "detailed"], ["没有了，处理得很快。", "No, it was handled quickly.", "Không, xử lý rất nhanh.", "direct"], ["希望司机走高速前在App里提醒乘客。", "I'd like drivers to notify riders in the app before using the expressway.", "Mong tài xế nhắc hành khách trong app trước khi đi cao tốc.", "polite"]],
                wrong: ["建议你们改卖奶茶。", "I suggest you switch to selling milk tea.", "Đề nghị các chị chuyển sang bán trà sữa."],
              },
            ],
          },
          {
            npc: ["您好，您的申诉已经处理完了，我跟您说一下结果。", "Hello, your appeal is done; let me tell you the result.", "Xin chào, khiếu nại của anh/chị đã xử lý xong, tôi báo kết quả."],
            ok: ["是的，远途费六元退回，高速费合理收取，另外补偿您一张优惠券。", "Yes: the 6-yuan long-distance fee is refunded, the toll stands, plus a coupon as compensation.", "Vâng, phí đường dài sáu tệ được hoàn, phí cao tốc thu hợp lý, ngoài ra bù cho anh/chị một phiếu giảm giá."],
            say: [["好的，请问核实以后，哪部分可以退款？", "OK, after verification, which part is refunded?", "Vâng, sau khi xác minh thì phần nào được hoàn ạ?", "polite"], ["结果怎么样？", "What's the result?", "Kết quả thế nào?", "direct"], ["好，我想知道远途费和高速费分别怎么处理的。", "OK, I'd like to know how the long-distance fee and the toll were each handled.", "Được, tôi muốn biết phí đường dài và phí cao tốc được xử lý ra sao.", "detailed"]],
            more: [
              {
                npc: ["您对这个处理结果满意吗？", "Are you satisfied with this result?", "Anh/chị có hài lòng với kết quả này không?"],
                ok: ["谢谢您的认可，祝您出行愉快！", "Thank you; have pleasant trips!", "Cảm ơn anh/chị, chúc anh/chị đi lại vui vẻ!"],
                say: [["满意，我觉得很合理，谢谢。", "Yes, it's reasonable, thanks.", "Hài lòng, tôi thấy rất hợp lý, cảm ơn.", "polite"], ["基本满意。", "Mostly satisfied.", "Cơ bản là hài lòng.", "direct"], ["满意，特别是你们处理得很及时。", "Yes, especially how promptly you handled it.", "Hài lòng, nhất là các chị xử lý rất kịp thời.", "warm"]],
                wrong: ["我不满意，我要一百张优惠券。", "Not satisfied; I want a hundred coupons.", "Không hài lòng, tôi muốn một trăm phiếu giảm giá."],
              },
            ],
          },
          {
            npc: ["您好，我们已经核实了您的订单，请问现在方便听一下结果吗？", "Hello, we've verified your order. Is now a good time to hear the result?", "Xin chào, chúng tôi đã xác minh đơn của anh/chị, giờ tiện nghe kết quả không ạ?"],
            ok: ["远途费是误收，退款六元；高速费有收费记录，正常收取。给您造成不便，送您一张优惠券。", "The long-distance fee was an error, 6 yuan refunded; the toll has a record and stands. For the trouble, here's a coupon.", "Phí đường dài thu nhầm, hoàn sáu tệ; phí cao tốc có biên lai, thu bình thường. Xin lỗi vì bất tiện, tặng anh/chị một phiếu giảm giá."],
            say: [["方便，请说。", "Yes, go ahead.", "Tiện ạ, chị nói đi.", "direct"], ["方便的，谢谢你们这么快就处理了。", "Sure; thanks for handling it so fast.", "Tiện ạ, cảm ơn các chị xử lý nhanh như vậy.", "polite"], ["可以，我主要想知道远途费的处理结果。", "Yes; I mainly want the outcome on the long-distance fee.", "Được, tôi chủ yếu muốn biết kết quả phí đường dài.", "detailed"]],
            more: [
              {
                npc: ["稍后您会收到评价邀请，麻烦您给这次服务打个分。", "You'll get a rating request shortly; please score this service.", "Lát nữa anh/chị sẽ nhận được lời mời đánh giá, phiền chấm điểm dịch vụ lần này."],
                ok: ["谢谢您！有问题随时联系我们。", "Thank you! Contact us any time.", "Cảm ơn anh/chị! Có vấn đề cứ liên hệ chúng tôi."],
                say: [["好的，我会客观评价的。", "OK, I'll rate it fairly.", "Vâng, tôi sẽ đánh giá khách quan.", "polite"], ["没问题。", "No problem.", "Không vấn đề.", "direct"], ["好，司机也很配合，我会一起写进评价里。", "Sure; the driver cooperated too, I'll mention that in the review.", "Được, tài xế cũng rất hợp tác, tôi sẽ ghi vào đánh giá.", "detailed"]],
                wrong: ["我给自己打一百分。", "I'll give myself a hundred points.", "Tôi tự chấm mình một trăm điểm."],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["路上发生意外", "An Unexpected Road Accident", "Sự cố trên đường"],
    summary: ["A weekday afternoon in Chengdu: an accident blocks the road on the way to a client meeting. Call 小李, rearrange the meeting and decide whether to switch to the metro.", "Chiều ngày thường ở Thành Đô: tai nạn chặn đường khi bạn đang đến gặp khách hàng. Gọi 小李, sắp xếp lại cuộc họp và quyết định có chuyển sang tàu điện không."],
    events: [
      {
        id: "e1",
        title: ["交通突然堵塞", "Traffic comes to a complete stop", "Giao thông bỗng tắc nghẽn"],
        bg: "didi_car_interior",
        npc: WANG,
        mood: "surprised",
        hot: H("didi_car_interior", "nav", "window", "wheel", "belt"),
        keys: ["交通事故", "路段", "拥堵", "导航", "绕行", "通行"],
        opts: [
          ["师傅，导航显示前面路段发生了交通事故，有没有办法绕行？", "Master, the nav shows an accident on the stretch ahead. Is there a way round?", "Bác ơi, chỉ đường báo đoạn phía trước có tai nạn giao thông, có cách nào đi vòng không ạ?", true, ["有没有办法… = is there any way to…; practical and polite.", "有没有办法… = có cách nào…; thực tế và lịch sự."]],
          ["拥堵这么严重，大概什么时候能恢复通行？", "The jam's so bad; when will traffic flow again?", "Tắc nghiêm trọng thế, khoảng khi nào lưu thông lại?"],
          ["我们现在被堵在中间，前后都走不了吧？", "We're stuck in the middle; can't go forward or back, right?", "Mình bị kẹt ở giữa, trước sau đều không đi được nhỉ?"],
        ],
        wrong: [
          ["太好了，我们下车野餐吧。", "Great, let's get out and have a picnic.", "Tuyệt quá, mình xuống xe đi picnic đi."],
          ["师傅，您会唱川剧吗？", "Master, can you sing Sichuan opera?", "Bác ơi, bác biết hát kịch Tứ Xuyên không?"],
        ],
        v: [
          {
            npc: ["糟了，前面出事故了，两辆车撞了，整个路段都堵死了。", "Uh-oh, an accident ahead: two cars collided and the whole stretch is gridlocked.", "Chết rồi, phía trước có tai nạn, hai xe đâm nhau, cả đoạn đường kẹt cứng."],
            ok: ["我看看……下个路口可以右转绕行，不过也要多十几分钟。", "Let me see… we can turn right at the next junction and go round, but it's ten-odd minutes extra.", "Để bác xem… ngã tư tới có thể rẽ phải đi vòng, nhưng cũng mất thêm mười mấy phút."],
            more: [
              {
                npc: ["你几点开会？要不要先跟公司说一声？", "When's your meeting? Want to let the office know?", "Mấy giờ cháu họp? Có muốn báo công ty trước không?"],
                ok: ["对，先打个电话，免得客户等。", "Right, call first so the client isn't left waiting.", "Đúng, gọi điện trước, kẻo khách hàng phải đợi."],
                say: [["三点开会，我现在给同事打电话。", "Three o'clock; I'll call my colleague now.", "Ba giờ họp, cháu gọi cho đồng nghiệp ngay.", "direct"], ["三点，我得赶紧通知一下客户。", "Three; I'd better notify the client quickly.", "Ba giờ, cháu phải báo khách hàng gấp.", "detailed"], ["好主意，谢谢您提醒。", "Good idea, thanks for the reminder.", "Ý hay, cảm ơn bác nhắc.", "polite"]],
                wrong: ["我的会议在明年。", "My meeting is next year.", "Cuộc họp của cháu vào năm sau."],
              },
            ],
          },
          {
            npc: ["哎呀，怎么一动不动了？", "Oh no, why aren't we moving at all?", "Ôi, sao đứng im thế này?"],
            ok: ["是，警察已经在处理了，估计半个小时才能恢复通行。", "Yes, the police are dealing with it; probably half an hour before traffic moves.", "Đúng, công an đang xử lý rồi, chắc nửa tiếng mới lưu thông lại."],
            say: [["师傅，导航上说前面发生了交通事故。", "Master, the nav says there's an accident ahead.", "Bác ơi, chỉ đường nói phía trước có tai nạn giao thông.", "detailed"], ["前面是不是出事故了？", "Has there been an accident ahead?", "Phía trước có tai nạn phải không?", "direct"], ["这个路段拥堵得好厉害啊。", "This stretch is badly jammed.", "Đoạn này tắc kinh khủng.", "colloquial"]],
            more: [
              {
                npc: ["要不要我试试绕行？但是绕过去的路也不一定好走。", "Shall I try a detour? The other way isn't guaranteed to be better.", "Có muốn bác thử đi vòng không? Nhưng đường vòng cũng chưa chắc dễ đi."],
                ok: ["行，我看着办，有情况随时跟你说。", "OK, I'll play it by ear and update you.", "Được, bác liệu mà làm, có gì báo cháu ngay."],
                say: [["您比我熟悉路况，您决定吧。", "You know the roads better; your call.", "Bác rành đường hơn cháu, bác quyết đi.", "polite"], ["试试吧，总比在这儿等好。", "Let's try; better than waiting here.", "Thử đi, còn hơn đợi ở đây.", "colloquial"], ["如果绕行能早十分钟，就绕吧。", "If the detour saves ten minutes, let's do it.", "Nếu đi vòng sớm được mười phút thì cứ vòng.", "detailed"]],
                wrong: ["我们飞过去吧。", "Let's fly over.", "Mình bay qua đi."],
              },
            ],
          },
          {
            npc: ["前面红灯怎么这么长……不对，好像是出事了。", "This red light's so long… no, wait, something's happened.", "Đèn đỏ gì mà lâu thế… không đúng, hình như có chuyện rồi."],
            ok: ["对，我听交通广播说，前面路口两车追尾，正在处理。", "Right, the traffic radio says two cars rear-ended at the junction ahead; it's being cleared.", "Đúng, bác nghe đài giao thông nói ngã tư phía trước hai xe đâm đuôi, đang xử lý."],
            say: [["导航显示前面有交通事故，路段全红了。", "The nav shows an accident ahead; the whole stretch is red.", "Chỉ đường báo phía trước có tai nạn, cả đoạn đỏ hết rồi.", "detailed"], ["是事故吗？要堵多久？", "An accident? How long will it be jammed?", "Tai nạn à? Kẹt bao lâu?", "direct"], ["师傅，前面好像发生事故了，有办法绕行吗？", "Master, there seems to be an accident; can we go round?", "Bác ơi, phía trước hình như có tai nạn, có cách đi vòng không?", "polite"]],
            more: [
              {
                npc: ["没人受伤就好。你别急，我看看导航。", "As long as no one's hurt. Don't worry, let me check the nav.", "Không ai bị thương là tốt. Cháu đừng vội, để bác xem chỉ đường."],
                ok: ["导航说绕行要多走两公里，但能节省时间。", "The nav says the detour adds two km but saves time.", "Chỉ đường nói đi vòng thêm hai cây nhưng tiết kiệm thời gian."],
                say: [["是啊，希望大家都平安。", "Yes, I hope everyone's OK.", "Đúng vậy, mong mọi người bình an.", "warm"], ["好，麻烦您了。", "OK, thank you.", "Vâng, phiền bác.", "polite"], ["我也看看高德，比较一下哪条路快。", "I'll check Amap too and compare which way is faster.", "Cháu cũng xem Amap, so sánh đường nào nhanh.", "detailed"]],
                wrong: ["我想看看车里有没有熊猫。", "I want to see if there's a panda in the car.", "Cháu muốn xem trong xe có gấu trúc không."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["会议可能要迟到了", "A meeting is at risk", "Cuộc họp có thể bị muộn"],
        bg: "didi_car_interior",
        npc: XIAOLI,
        hot: H("didi_car_interior", "nav", "window", "receipt", "belt"),
        keys: ["预计到达", "会议安排", "耽误", "临时调整", "线上参加", "通知"],
        opts: [
          ["小李，路上出了交通事故，我预计到达要晚二十分钟，能不能临时调整一下，我先线上参加？", "Xiao Li, there's been an accident; I'll arrive about twenty minutes late. Could we adjust and let me join online first?", "Tiểu Lý, trên đường có tai nạn, mình dự kiến đến muộn hai mươi phút, có thể điều chỉnh tạm, mình vào họp online trước được không?", true, ["State the cause, the delay, then propose a fix: a complete professional message.", "Nêu nguyên nhân, mức trễ, rồi đề xuất cách giải quyết: một tin nhắn công việc trọn vẹn."]],
          ["不好意思，路上耽误了，你能先通知客户吗？", "Sorry, I've been held up; could you let the client know first?", "Xin lỗi, bị chậm trên đường, cậu báo khách hàng trước giúp mình được không?"],
          ["会议安排能不能往后推一点？", "Can we push the meeting back a bit?", "Lịch họp có thể lùi lại chút không?"],
        ],
        wrong: [
          ["小李，今天的会议取消吧，我去看熊猫了。", "Xiao Li, cancel today's meeting; I've gone to see pandas.", "Tiểu Lý, hủy họp hôm nay đi, mình đi xem gấu trúc rồi."],
          ["我在车上睡着了，什么事？", "I fell asleep in the car. What's up?", "Mình ngủ quên trên xe, có chuyện gì?"],
        ],
        v: [
          {
            npc: ["喂，你到哪儿了？客户已经到会议室了。", "Hello, where are you? The client's already in the meeting room.", "Alo, cậu đến đâu rồi? Khách hàng đã ở phòng họp rồi."],
            ok: ["没问题，我马上发会议链接给你，你先线上讲方案，我在这边配合。", "No problem; I'll send you the meeting link now. You present online first and I'll back you up here.", "Không vấn đề, mình gửi link họp cho cậu ngay, cậu trình bày online trước, mình ở đây phối hợp."],
            more: [
              {
                npc: ["客户问能不能改成三点四十开始，你那时候能到吗？", "The client asks if we can start at 3:40. Can you make it by then?", "Khách hàng hỏi có thể bắt đầu lúc ba giờ bốn mươi không, lúc đó cậu đến kịp không?"],
                ok: ["好，我跟客户说，三点四十，你到了直接上十六楼。", "OK, I'll tell the client 3:40; go straight up to the 16th floor when you arrive.", "Được, mình báo khách hàng ba giờ bốn mươi, cậu đến thì lên thẳng tầng mười sáu."],
                say: [["应该可以，导航说三点半左右到。", "Should be fine; the nav says around 3:30.", "Chắc được, chỉ đường nói khoảng ba rưỡi tới.", "detailed"], ["可以，三点四十没问题。", "Yes, 3:40 is fine.", "Được, ba giờ bốn mươi không vấn đề.", "direct"], ["我尽量，万一还堵，我继续线上参加。", "I'll try; if it's still jammed, I'll stay online.", "Mình cố gắng, lỡ vẫn kẹt thì mình tiếp tục họp online.", "polite"]],
                wrong: ["我三点四十要去游泳。", "I'm going swimming at 3:40.", "Ba giờ bốn mươi mình đi bơi."],
              },
            ],
          },
          {
            npc: ["你还在路上吗？会议三点开始，还有十分钟。", "Still on the way? The meeting starts at three, ten minutes from now.", "Cậu vẫn trên đường à? Ba giờ họp, còn mười phút."],
            ok: ["行，我把会议安排临时调整一下，你先线上参加，到了再进会议室。", "OK, I'll adjust the schedule: join online first, then come into the room when you arrive.", "Được, mình điều chỉnh tạm lịch họp, cậu họp online trước, đến rồi vào phòng họp."],
            say: [["前面出了事故，我被堵住了，预计晚二十分钟。", "There's an accident ahead; I'm stuck, about twenty minutes late.", "Phía trước có tai nạn, mình bị kẹt, dự kiến muộn hai mươi phút.", "detailed"], ["对不起，路上耽误了，我能先线上参加吗？", "Sorry, I've been held up. Can I join online first?", "Xin lỗi, bị chậm trên đường, mình họp online trước được không?", "polite"], ["我被堵在路上了，你先帮我顶一下！", "I'm stuck in traffic; cover for me!", "Mình kẹt xe rồi, cậu đỡ giúp mình một chút!", "colloquial"]],
            more: [
              {
                npc: ["你的PPT在我这儿，要不我先开始讲第一部分？", "I have your slides. Shall I start with part one?", "PPT của cậu mình có, hay mình bắt đầu phần một trước?"],
                ok: ["没问题，你放心，我们一起把这个客户拿下！", "No problem; don't worry, we'll win this client together!", "Không vấn đề, cậu yên tâm, mình cùng chốt khách hàng này!"],
                say: [["太好了，你先讲背景，数据部分我来。", "Perfect, you do the background and I'll take the data part.", "Tuyệt quá, cậu nói phần bối cảnh, phần số liệu để mình.", "detailed"], ["好，谢谢你帮忙！", "OK, thanks for helping!", "Được, cảm ơn cậu giúp!", "polite"], ["行，你讲第一部分，我马上连线。", "Sure, you take part one, I'll dial in now.", "Được, cậu nói phần một, mình vào họp ngay.", "direct"]],
                wrong: ["PPT是一种水果吗？", "Is PPT a kind of fruit?", "PPT là một loại trái cây à?"],
              },
            ],
          },
          {
            npc: ["喂？客户刚问你什么时候到，我怎么回？", "Hello? The client just asked when you'll arrive. What do I say?", "Alo? Khách hàng vừa hỏi khi nào cậu đến, mình trả lời sao?"],
            ok: ["好，我这就通知客户，他们应该能理解。", "OK, I'll tell the client now; they'll understand.", "Được, mình báo khách hàng ngay, họ chắc sẽ hiểu."],
            say: [["你跟他们说路上出了交通事故，我预计晚二十分钟，先线上参加。", "Tell them there was an accident; I'll be about twenty minutes late and join online first.", "Cậu nói trên đường có tai nạn, mình dự kiến muộn hai mươi phút, họp online trước.", "detailed"], ["就说我被耽误了，二十分钟后到。", "Say I've been held up; twenty minutes.", "Cứ nói mình bị chậm, hai mươi phút nữa đến.", "direct"], ["麻烦你帮我通知一下，说我很抱歉。", "Please let them know, and say I'm very sorry.", "Phiền cậu báo giúp, nói mình rất xin lỗi.", "polite"]],
            more: [
              {
                npc: ["客户说没关系，让你注意安全。会议链接我发你微信了。", "The client says no problem, stay safe. I've sent the meeting link on WeChat.", "Khách hàng nói không sao, bảo cậu chú ý an toàn. Link họp mình gửi WeChat rồi."],
                ok: ["好，大家等你。", "OK, everyone's waiting for you.", "Được, mọi người đợi cậu."],
                say: [["收到了，我现在就进会议。", "Got it, joining now.", "Nhận rồi, mình vào họp ngay.", "direct"], ["太好了，替我谢谢客户的理解。", "Great; thank the client for understanding.", "Tốt quá, thay mình cảm ơn khách hàng đã thông cảm.", "polite"], ["收到，我戴上耳机，两分钟后上线。", "Got it; headphones on, online in two minutes.", "Nhận rồi, mình đeo tai nghe, hai phút nữa vào.", "detailed"]],
                wrong: ["我不会用手机。", "I don't know how to use a phone.", "Mình không biết dùng điện thoại."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["临时改变计划", "Deciding what to do", "Thay đổi kế hoạch tạm thời"],
        bg: "didi_car_interior",
        npc: WANG,
        hot: H("didi_car_interior", "nav", "window", "receipt", "wheel"),
        keys: ["转乘", "路况", "选择", "效率", "节省时间", "临时决定"],
        opts: [
          ["从路况看，转乘地铁效率更高。我临时决定在这儿下车，谢谢您的建议！", "Judging by the traffic, switching to the metro is more efficient. I've decided on the spot to get out here. Thanks for the suggestion!", "Nhìn tình hình giao thông, chuyển sang tàu điện hiệu quả hơn. Cháu quyết định xuống ở đây luôn, cảm ơn bác đã gợi ý!", true, ["从…看 = judging from…; it shows you reasoned, not just reacted.", "从…看 = xét theo…; cho thấy bạn suy xét chứ không chỉ phản ứng."]],
          ["坐地铁的话能节省多少时间？", "How much time would the metro save?", "Đi tàu điện thì tiết kiệm được bao nhiêu thời gian?"],
          ["我想听听您的看法，这两个选择哪个好？", "I'd like your view: which of the two options is better?", "Cháu muốn nghe ý bác, hai lựa chọn này cái nào tốt hơn?"],
        ],
        wrong: [
          ["我决定在车上住一晚。", "I've decided to spend the night in the car.", "Cháu quyết định ngủ lại trên xe một đêm."],
          ["师傅，我们去机场吧。", "Master, let's go to the airport.", "Bác ơi, mình ra sân bay đi."],
        ],
        v: [
          {
            npc: ["我跟你说，旁边一百米就是地铁站，坐两站就到你公司，比在这儿干等快多了。", "Look, the metro station is a hundred metres away; two stops to your office. Much faster than sitting here.", "Bác nói này, cạnh đây một trăm mét là ga tàu, đi hai trạm là đến công ty cháu, nhanh hơn ngồi chờ ở đây nhiều."],
            ok: ["好嘞，车费我先结束行程，不会多收你的。快去吧！", "Righto, I'll end the trip now; I won't overcharge you. Go!", "Được rồi, bác kết thúc chuyến luôn, không tính thừa cháu đâu. Đi nhanh đi!"],
            more: [
              {
                npc: ["下车的时候小心后面的电动车，从右边下。", "Watch for e-bikes when you get out; use the right side.", "Xuống xe cẩn thận xe điện phía sau, xuống bên phải nhé."],
                ok: ["客气啥，祝你开会顺利！", "No need for thanks; good luck with the meeting!", "Khách sáo gì, chúc cháu họp suôn sẻ!"],
                say: [["好的，谢谢王师傅，您帮了大忙！", "OK, thank you, Master Wang, you've been a huge help!", "Vâng, cảm ơn bác Vương, bác giúp cháu nhiều quá!", "warm"], ["知道了，从右边下。", "Got it, right side.", "Biết rồi, xuống bên phải.", "direct"], ["好，我给您五星好评，再见！", "OK, five stars from me, bye!", "Được, cháu đánh giá bác năm sao, tạm biệt!", "polite"]],
                wrong: ["我从车顶上下去。", "I'll get out through the roof.", "Cháu xuống qua nóc xe."],
              },
            ],
          },
          {
            npc: ["这么堵下去不是办法。你是继续坐车，还是去坐地铁？", "We can't just sit in this jam. Stay in the car or take the metro?", "Kẹt thế này không phải cách. Cháu tiếp tục đi xe hay đi tàu điện?"],
            ok: ["我觉得你选对了。地铁不受路况影响，时间可控。", "I think you've chosen right. The metro isn't affected by traffic; you can control the timing.", "Bác thấy cháu chọn đúng rồi. Tàu điện không bị ảnh hưởng bởi giao thông, thời gian kiểm soát được."],
            say: [["从路况看，坐地铁更快，我决定转乘。", "Given the traffic, the metro's faster; I'll switch.", "Xét tình hình giao thông, đi tàu nhanh hơn, cháu quyết định chuyển.", "detailed"], ["我去坐地铁，能节省时间。", "I'll take the metro; it saves time.", "Cháu đi tàu điện, tiết kiệm thời gian.", "direct"], ["您觉得呢？我有点想换地铁。", "What do you think? I'm leaning towards the metro.", "Bác thấy sao? Cháu hơi muốn đổi sang tàu.", "polite"]],
            more: [
              {
                npc: ["那我就在这儿给你结束行程，前面那个口就是地铁站。", "Then I'll end the trip here; that entrance ahead is the station.", "Vậy bác kết thúc chuyến ở đây, lối phía trước là ga tàu."],
                ok: ["不用谢，这种临时决定做得好！", "No thanks needed; good call on the spot!", "Không cần cảm ơn, quyết định nhanh vậy là tốt!"],
                say: [["谢谢您这么灵活，太感谢了！", "Thanks for being so flexible!", "Cảm ơn bác linh hoạt như vậy, cảm ơn nhiều lắm!", "polite"], ["好，我走了！", "OK, I'm off!", "Được, cháu đi đây!", "direct"], ["车费只算到这里，对吧？", "The fare only counts up to here, right?", "Tiền xe chỉ tính đến đây, đúng không ạ?", "detailed"]],
                wrong: ["那我在这儿下车游泳。", "Then I'll get out here and swim.", "Vậy cháu xuống đây đi bơi."],
              },
            ],
          },
          {
            npc: ["我有个建议，你听听：前面就是地铁站，你要不要下车转乘？", "I've a suggestion: the metro station's right ahead. Want to get out and switch?", "Bác có một gợi ý, cháu nghe thử: phía trước là ga tàu, cháu có muốn xuống chuyển sang tàu không?"],
            ok: ["你这个选择很有效率，我支持！", "That's an efficient choice; I'm all for it!", "Lựa chọn của cháu rất hiệu quả, bác ủng hộ!"],
            say: [["好主意，坐地铁大概能节省二十分钟。", "Good idea; the metro would save about twenty minutes.", "Ý hay, đi tàu chắc tiết kiệm được hai mươi phút.", "detailed"], ["行，我临时决定下车。", "Fine, I'll get out right now.", "Được, cháu quyết định xuống luôn.", "direct"], ["您说得对，路况这么差，还是地铁靠谱。", "You're right; with traffic this bad, the metro's more reliable.", "Bác nói đúng, giao thông tệ thế này, đi tàu đáng tin hơn.", "polite"]],
            more: [
              {
                npc: ["下次去开会，高峰期还是直接坐地铁吧，打车风险太大。", "Next time you've a meeting at rush hour, just take the metro; a car's too risky.", "Lần sau đi họp, giờ cao điểm cứ đi tàu thẳng, gọi xe rủi ro quá."],
                ok: ["哈哈，好，有空再坐我的车聊天！", "Ha, good, ride with me and chat again sometime!", "Haha, được, rảnh lại đi xe bác nói chuyện nhé!"],
                say: [["您说得对，我记住了。", "You're right, I'll remember.", "Bác nói đúng, cháu nhớ rồi.", "polite"], ["有道理，下次提前规划。", "Makes sense; I'll plan ahead next time.", "Có lý, lần sau cháu lên kế hoạch trước.", "direct"], ["一个开车的人这么推荐地铁，哈哈，太实在了。", "A driver recommending the metro, ha, that's honest.", "Tài xế mà lại khuyên đi tàu, haha, thật thà quá.", "colloquial"]],
                wrong: ["下次我骑大象去开会。", "Next time I'll ride an elephant to the meeting.", "Lần sau cháu cưỡi voi đi họp."],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arc4",
    title: ["手机丢在地铁上了", "A Lost Phone on the Metro", "Để quên điện thoại trên tàu"],
    summary: ["A weekday evening in Beijing: your phone is gone at the exit gate. Retrace the ride, report it at the lost-and-found with a borrowed phone, and prove it's yours.", "Tối ngày thường ở Bắc Kinh: ra đến cửa soát vé thì mất điện thoại. Nhớ lại chuyến đi, mượn máy báo phòng đồ thất lạc, và chứng minh đó là của bạn."],
    events: [
      {
        id: "e1",
        title: ["发现手机不见了", "Discovering the missing phone", "Phát hiện mất điện thoại"],
        bg: "beijing_transfer_hub",
        npc: STAFF,
        mood: "surprised",
        hot: H("beijing_transfer_hub", "gate", "phone", "map", "escalator"),
        keys: ["丢失", "遗失", "回想", "乘车记录", "随身物品", "怀疑"],
        opts: [
          ["您好，我的手机好像遗失在车上了。我回想了一下，应该是坐着的时候从口袋里滑出去的。", "Hello, I think I left my phone on the train. Thinking back, it must have slipped out of my pocket while I was sitting.", "Chào chị, điện thoại của tôi hình như để quên trên tàu. Tôi nhớ lại, chắc là lúc ngồi nó trượt khỏi túi.", true, ["回想了一下 shows you've retraced your steps: staff can act on it.", "回想了一下 cho thấy bạn đã nhớ lại: nhân viên có thể dựa vào đó xử lý."]],
          ["我怀疑手机丢在10号线上了，怎么办？", "I suspect I lost my phone on Line 10. What should I do?", "Tôi nghi là mất điện thoại trên tuyến 10, phải làm sao?"],
          ["我的随身物品都在，就是手机不见了。", "All my belongings are here except my phone.", "Đồ mang theo đều còn, chỉ mất điện thoại."],
        ],
        wrong: [
          ["我想买一部新手机，这里卖吗？", "I want a new phone; do you sell them here?", "Tôi muốn mua điện thoại mới, ở đây có bán không?"],
          ["我的手机在家里睡觉。", "My phone is sleeping at home.", "Điện thoại tôi đang ngủ ở nhà."],
        ],
        v: [
          {
            npc: ["你好，你怎么站在闸机这儿不走？需要帮忙吗？", "Hi, why are you standing at the gate? Need help?", "Chào bạn, sao bạn đứng mãi ở cửa soát vé? Cần giúp không?"],
            ok: ["别急，坐的是哪条线、哪个方向、第几节车厢？我们可以联系前方车站。", "Don't panic. Which line, which direction, which carriage? We can contact the stations ahead.", "Đừng vội, bạn đi tuyến nào, hướng nào, toa thứ mấy? Chúng tôi có thể liên hệ ga phía trước."],
            more: [
              {
                npc: ["你大概是几点下车的？我们可以根据时间查是哪一趟车。", "Roughly when did you get off? We can work out which train from the time.", "Bạn xuống tàu khoảng mấy giờ? Chúng tôi có thể dựa vào giờ để tra là chuyến nào."],
                ok: ["好，我马上让下一站的同事上车找一下。你别走开，去失物招领处等消息。", "OK, I'll have colleagues at the next station board and look. Don't wander off; wait at the lost-and-found.", "Được, tôi báo đồng nghiệp ga tới lên tàu tìm ngay. Bạn đừng đi đâu, ra phòng đồ thất lạc đợi tin."],
                say: [["五分钟前，七点十二分左右，10号线往北。", "Five minutes ago, about 7:12, Line 10 northbound.", "Năm phút trước, khoảng bảy giờ mười hai, tuyến 10 hướng bắc.", "detailed"], ["刚刚，就是上一趟车。", "Just now, the last train.", "Vừa nãy, chính là chuyến vừa rồi.", "direct"], ["我的乘车记录上有时间，您看一下可以吗？", "My ride record has the time; could you take a look?", "Lịch sử đi tàu của tôi có giờ, chị xem giúp được không?", "polite"]],
                wrong: ["我是昨天去年下车的。", "I got off yesterday last year.", "Tôi xuống tàu hôm qua năm ngoái."],
              },
            ],
          },
          {
            npc: ["同学，你在找什么？脸色不太好啊。", "Hey there, what are you looking for? You look pale.", "Bạn ơi, bạn tìm gì thế? Sắc mặt không tốt lắm."],
            ok: ["别慌，这种情况每天都有，找回的机会很大。先说说你坐的哪趟车。", "Don't panic; it happens every day and the chances of recovery are good. Tell me which train.", "Đừng hoảng, chuyện này ngày nào cũng có, khả năng tìm lại rất cao. Nói tôi nghe bạn đi chuyến nào."],
            say: [["我的手机丢失了，我回想了一下，可能落在座位上了。", "My phone's gone; thinking back, it's probably on the seat.", "Tôi mất điện thoại, nhớ lại thì có lẽ để quên trên ghế.", "detailed"], ["手机不见了，我怀疑在车上。", "My phone's gone; I think it's on the train.", "Mất điện thoại rồi, tôi nghi là ở trên tàu.", "direct"], ["不好意思，我好像把手机遗失在地铁上了。", "Sorry, I think I lost my phone on the metro.", "Xin lỗi, hình như tôi làm mất điện thoại trên tàu.", "polite"]],
            more: [
              {
                npc: ["你还记得坐在哪节车厢吗？", "Do you remember which carriage you were in?", "Bạn còn nhớ ngồi ở toa nào không?"],
                ok: ["很好，信息越具体越好找。我这就联系。", "Good; the more specific, the easier to find. I'll call it in now.", "Tốt, thông tin càng cụ thể càng dễ tìm. Tôi liên hệ ngay."],
                say: [["应该是第三节车厢，靠近门的座位。", "The third carriage, I think, a seat near the door.", "Chắc là toa thứ ba, ghế gần cửa.", "detailed"], ["第三节。", "The third.", "Toa thứ ba.", "direct"], ["我记得车厢里有个很大的广告屏，大概是中间。", "There was a big ad screen; about the middle.", "Tôi nhớ trong toa có màn hình quảng cáo to, khoảng giữa tàu.", "colloquial"]],
                wrong: ["我坐在司机的头上。", "I sat on the driver's head.", "Tôi ngồi trên đầu tài xế."],
              },
            ],
          },
          {
            npc: ["这位乘客，请不要在闸机口停留，后面有人要出站。", "Passenger, please don't stand at the gate; people behind you need to exit.", "Hành khách ơi, xin đừng đứng ở cửa soát vé, phía sau có người cần ra."],
            ok: ["哦，是这样。你先到旁边来，我帮你联系车站。", "Oh, I see. Step aside; I'll contact the stations for you.", "À, ra vậy. Bạn ra bên cạnh đã, tôi liên hệ nhà ga giúp."],
            say: [["对不起！我的手机丢了，我在回想放在哪儿了。", "Sorry! My phone's gone; I'm trying to remember where I put it.", "Xin lỗi! Điện thoại tôi mất rồi, tôi đang nhớ xem để đâu.", "detailed"], ["不好意思，我手机好像落在车上了。", "Sorry, I think I left my phone on the train.", "Xin lỗi, điện thoại tôi hình như để quên trên tàu.", "polite"], ["抱歉，手机不见了，能帮我一下吗？", "Sorry, my phone's missing. Can you help?", "Xin lỗi, mất điện thoại rồi, giúp tôi được không?", "direct"]],
            more: [
              {
                npc: ["你身上还有别的随身物品丢了吗？钱包、交通卡？", "Anything else missing? Wallet, transport card?", "Bạn còn mất đồ gì khác không? Ví, thẻ giao thông?"],
                ok: ["那就好。手机里有乘车码吧？出站记录我们可以查。", "Good. The ride code was on your phone, right? We can look up the exit record.", "Vậy thì tốt. Mã đi tàu nằm trong điện thoại nhỉ? Lịch sử ra ga chúng tôi tra được."],
                say: [["没有，钱包和钥匙都在。", "No, wallet and keys are here.", "Không, ví và chìa khóa vẫn còn.", "direct"], ["只有手机，我是用手机乘车码进站的。", "Just the phone; I entered with the ride code on it.", "Chỉ có điện thoại, tôi vào ga bằng mã QR trên điện thoại.", "detailed"], ["还好，别的东西都在。", "Luckily everything else is here.", "May quá, đồ khác vẫn còn.", "colloquial"]],
                wrong: ["我的猫也丢了，在车上开车。", "My cat's gone too; it's driving the train.", "Mèo tôi cũng mất, đang lái tàu."],
              },
            ],
          },
        ],
      },
      {
        id: "e2",
        title: ["联系失物招领处", "Contacting the lost-and-found office", "Liên hệ phòng đồ thất lạc"],
        bg: "metro_lost_and_found",
        npc: STAFF,
        hot: H("metro_lost_and_found", "sign", "form", "phone", "desk"),
        keys: ["失物招领", "外观", "型号", "颜色", "乘坐方向", "工作人员"],
        prop: { type: "lost_found_form", prompt: ["Fill in the lost-item form: what, colour, line, direction and time.", "Điền phiếu báo mất: đồ gì, màu gì, tuyến, hướng và thời gian."], ctx: { line: "l10" } },
        opts: [
          ["我丢的是{items}，我已经把型号、乘坐方向和时间都填在表上了。", "I lost {items}; I've filled in the model, direction and time on the form.", "Tôi mất {items}, tôi đã điền mẫu máy, hướng đi và thời gian vào phiếu rồi.", true, ["Describe from general to specific: item, look, where, when.", "Mô tả từ chung đến cụ thể: đồ gì, trông thế nào, ở đâu, khi nào."]],
          ["手机外观有什么特点要写吗？有一个熊猫手机壳。", "Should I note anything about its appearance? It has a panda case.", "Đặc điểm bên ngoài có cần ghi không? Nó có ốp hình gấu trúc."],
          ["我借了别人的手机打过去，没人接。", "I called it from someone else's phone; no one answered.", "Tôi mượn máy người khác gọi vào, không ai nghe."],
        ],
        wrong: [
          ["我想在失物招领处工作。", "I want to work at the lost-and-found.", "Tôi muốn làm việc ở phòng đồ thất lạc."],
          ["我丢的是我的好心情。", "What I lost is my good mood.", "Thứ tôi mất là tâm trạng vui vẻ."],
        ],
        v: [
          {
            npc: ["你好，这里是失物招领处。请把遗失物品的信息填在这张表上。", "Hello, this is lost-and-found. Please fill in the lost item's details on this form.", "Xin chào, đây là phòng đồ thất lạc. Xin điền thông tin đồ thất lạc vào phiếu này."],
            ok: ["很清楚。我已经通知了终点站的工作人员，他们会在车上找。", "Very clear. I've told the staff at the terminus; they'll search the train.", "Rất rõ ràng. Tôi đã báo nhân viên ở ga cuối, họ sẽ tìm trên tàu."],
            more: [
              {
                npc: ["手机有密码吗？锁屏上有没有什么能证明是你的？", "Does the phone have a passcode? Anything on the lock screen to prove it's yours?", "Điện thoại có mật khẩu không? Màn hình khóa có gì chứng minh là của bạn không?"],
                ok: ["好，找到以后你过来解锁给我们看一下就行。", "OK, once it's found, come and unlock it for us.", "Được, tìm được rồi bạn đến mở khóa cho chúng tôi xem là được."],
                say: [["有密码，锁屏是我和家人在下龙湾的照片。", "Yes, a passcode; the lock screen is a photo of my family in Ha Long Bay.", "Có mật khẩu, màn hình khóa là ảnh tôi với gia đình ở vịnh Hạ Long.", "detailed"], ["有，我可以当面解锁。", "Yes, I can unlock it in front of you.", "Có, tôi có thể mở khóa trước mặt.", "direct"], ["有的，壁纸是一只猫。", "Yes, the wallpaper is a cat.", "Có, hình nền là một con mèo.", "colloquial"]],
                wrong: ["我的密码是我的生日，一月三十二号。", "My passcode is my birthday, January 32nd.", "Mật khẩu là sinh nhật tôi, ngày ba mươi hai tháng một."],
              },
            ],
          },
          {
            npc: ["你是刚才打电话说手机丢了的那位吧？请说一下手机的外观。", "You're the one who called about a lost phone? Please describe it.", "Bạn là người vừa gọi báo mất điện thoại phải không? Xin mô tả bên ngoài điện thoại."],
            ok: ["好，型号和颜色都对上了，我们登记一下，有消息马上通知你。", "OK, the model and colour are noted; we'll register it and tell you as soon as there's news.", "Được, mẫu máy và màu đã ghi, chúng tôi đăng ký lại, có tin báo bạn ngay."],
            say: [["是{items}，我在表上写了乘坐方向和时间。", "{items}; I've written the direction and time on the form.", "Là {items}, tôi ghi hướng đi và thời gian trên phiếu rồi.", "detailed"], ["对，手机有熊猫手机壳。", "Yes, it has a panda case.", "Vâng, điện thoại có ốp gấu trúc.", "direct"], ["是我，麻烦您了，我借了路人的手机。", "That's me; sorry for the trouble, I borrowed a passer-by's phone.", "Là tôi, phiền chị quá, tôi mượn máy của người qua đường.", "polite"]],
            more: [
              {
                npc: ["请留一个联系方式，找到了我们好通知你。", "Please leave a contact so we can tell you when it's found.", "Xin để lại thông tin liên lạc, tìm được chúng tôi báo bạn."],
                ok: ["没问题，同事的电话也可以。请在这里签字。", "No problem, a colleague's number works. Sign here, please.", "Không vấn đề, số đồng nghiệp cũng được. Xin ký vào đây."],
                say: [["我的手机丢了，可以留同事的电话吗？", "My phone's lost; can I leave a colleague's number?", "Điện thoại tôi mất rồi, để lại số đồng nghiệp được không?", "polite"], ["我留邮箱吧。", "I'll leave my email.", "Tôi để lại email nhé.", "direct"], ["我留个同事小李的号码，她今晚都在。", "I'll leave my colleague Xiao Li's number; she's around all evening.", "Tôi để lại số đồng nghiệp Tiểu Lý, tối nay cô ấy luôn có mặt.", "detailed"]],
                wrong: ["我留一张自行车票。", "I'll leave a bicycle ticket.", "Tôi để lại một vé xe đạp."],
              },
            ],
          },
          {
            npc: ["请问是什么物品？在哪条线、往哪个方向丢的？", "What item? Which line and direction?", "Xin hỏi là đồ gì? Mất ở tuyến nào, hướng nào?"],
            ok: ["好的，十分钟前那趟车，我们查一下监控和车上的情况。", "OK, the train ten minutes ago; we'll check the CCTV and the train.", "Vâng, chuyến mười phút trước, chúng tôi xem camera và tình hình trên tàu."],
            say: [["{items}，十分钟前在10号线往北的车上。", "{items}, on Line 10 northbound ten minutes ago.", "{items}, mười phút trước trên tuyến 10 hướng bắc.", "detailed"], ["手机，10号线。", "A phone, Line 10.", "Điện thoại, tuyến 10.", "direct"], ["是手机，外观是黑色的，麻烦您帮我找一下。", "A phone, black; please help me find it.", "Là điện thoại, màu đen, phiền chị tìm giúp.", "polite"]],
            more: [
              {
                npc: ["一般半小时内会有结果，你可以在这儿坐一会儿。", "There's usually news within half an hour; have a seat here.", "Thường trong nửa tiếng sẽ có kết quả, bạn ngồi đây một lúc."],
                ok: ["可以，我把座机号写给你，有问题打这个号码。", "Sure, here's the landline number; call it if needed.", "Được, tôi ghi số máy bàn cho bạn, có gì gọi số này."],
                say: [["好的，谢谢您，我在这儿等。", "OK, thank you, I'll wait here.", "Vâng, cảm ơn chị, tôi đợi ở đây.", "polite"], ["行，我等着。", "Sure, I'll wait.", "Được, tôi đợi.", "direct"], ["如果我先离开，可以打电话问结果吗？", "If I leave first, can I call to ask?", "Nếu tôi đi trước, có thể gọi hỏi kết quả không?", "detailed"]],
                wrong: ["我坐在这儿睡一个月。", "I'll sit here and sleep for a month.", "Tôi ngồi đây ngủ một tháng."],
              },
            ],
          },
        ],
      },
      {
        id: "e3",
        title: ["找回手机", "Recovering the phone", "Tìm lại điện thoại"],
        bg: "metro_lost_and_found",
        npc: STAFF,
        hot: H("metro_lost_and_found", "phone", "desk", "id", "form"),
        keys: ["认领", "核实", "服务台", "确认", "保管", "感谢"],
        opts: [
          ["我来认领手机。这是我的护照，我可以当面解锁，方便你们核实。", "I'm here to claim the phone. Here's my passport, and I can unlock it in front of you so you can verify.", "Tôi đến nhận lại điện thoại. Đây là hộ chiếu của tôi, tôi có thể mở khóa trước mặt để các chị xác minh.", true, ["方便你们… = so that it's convenient for you to…; a considerate touch.", "方便你们… = để các anh chị tiện…; một chi tiết chu đáo."]],
          ["确认是我的，壁纸是下龙湾的照片。", "It's definitely mine; the wallpaper's a Ha Long Bay photo.", "Xác nhận là của tôi, hình nền là ảnh vịnh Hạ Long."],
          ["谢谢你们帮我保管，真的太感谢了！", "Thank you for keeping it safe; I'm so grateful!", "Cảm ơn các chị giữ giúp, thật sự cảm ơn rất nhiều!"],
        ],
        wrong: [
          ["这不是我的手机，不过我也要。", "This isn't my phone, but I'll take it anyway.", "Đây không phải điện thoại của tôi, nhưng tôi cũng lấy."],
          ["我要认领那个蓝色的雨伞和那个背包。", "I'll claim that blue umbrella and that backpack.", "Tôi nhận cái ô xanh với cái ba lô kia."],
        ],
        v: [
          {
            npc: ["好消息！终点站的同事在第三节车厢找到了一部手机，现在在服务台。", "Good news! Staff at the terminus found a phone in carriage three; it's at the counter now.", "Tin vui! Đồng nghiệp ở ga cuối tìm thấy một điện thoại ở toa thứ ba, giờ đang ở quầy dịch vụ."],
            ok: ["好，请解锁一下……没问题，确认是你的。请在认领表上签字。", "OK, unlock it please… all good, confirmed yours. Sign the claim form.", "Được, xin mở khóa… không vấn đề, xác nhận là của bạn. Xin ký vào phiếu nhận."],
            more: [
              {
                npc: ["下次坐车把手机放在包里，别放在外衣口袋，容易滑出来。", "Next time keep your phone in your bag, not your coat pocket; it slips out easily.", "Lần sau đi tàu để điện thoại trong túi, đừng để túi áo khoác, dễ trượt ra."],
                ok: ["不客气，这是我们应该做的。路上小心！", "You're welcome; it's our job. Take care!", "Không có gì, đây là việc chúng tôi nên làm. Đi đường cẩn thận!"],
                say: [["好的，我记住了。你们的服务真的太好了！", "OK, noted. Your service is excellent!", "Vâng, tôi nhớ rồi. Dịch vụ của các chị thật tuyệt!", "warm"], ["明白，谢谢提醒。", "Understood, thanks for the tip.", "Hiểu rồi, cảm ơn đã nhắc.", "direct"], ["我回去会在网上给你们写一封感谢信。", "I'll write you a thank-you note online when I get home.", "Về nhà tôi sẽ viết thư cảm ơn các chị trên mạng.", "detailed"]],
                wrong: ["下次我把手机放在火车头上。", "Next time I'll put my phone on the locomotive.", "Lần sau tôi để điện thoại trên đầu tàu."],
              },
            ],
          },
          {
            npc: ["你好，你的手机找到了！不过认领前我们需要核实一下。", "Hi, your phone's been found! But we need to verify before you claim it.", "Chào bạn, tìm thấy điện thoại rồi! Nhưng trước khi nhận chúng tôi cần xác minh."],
            ok: ["好，信息都对上了，手机你拿好。我们保管得很仔细，你检查一下。", "OK, everything matches. Here's your phone; we kept it carefully, check it over.", "Được, thông tin đều khớp, bạn cầm điện thoại. Chúng tôi giữ rất cẩn thận, bạn kiểm tra xem."],
            say: [["没问题，我可以当面解锁，这是我的护照。", "No problem; I can unlock it here. Here's my passport.", "Không vấn đề, tôi mở khóa trước mặt được, đây là hộ chiếu.", "detailed"], ["好的，需要什么证件？", "OK, what ID do you need?", "Vâng, cần giấy tờ gì ạ?", "polite"], ["太好了！怎么核实？", "Great! How do you verify?", "Tuyệt quá! Xác minh thế nào?", "direct"]],
            more: [
              {
                npc: ["手机完好吗？有没有什么问题？", "Is the phone intact? Any problems?", "Điện thoại còn nguyên chứ? Có vấn đề gì không?"],
                ok: ["那就好，欢迎以后继续坐北京地铁！", "Good, hope you keep riding the Beijing metro!", "Vậy thì tốt, mong bạn tiếp tục đi tàu Bắc Kinh!"],
                say: [["完好无损，什么都没少，谢谢！", "Perfectly fine, nothing missing. Thanks!", "Còn nguyên vẹn, không thiếu gì, cảm ơn!", "polite"], ["没问题。", "No problems.", "Không vấn đề.", "direct"], ["都好，还有二十条未读消息，大家都在找我，哈哈。", "All fine; twenty unread messages, everyone's looking for me, ha.", "Ổn cả, còn hai mươi tin nhắn chưa đọc, mọi người đều đang tìm tôi, haha.", "colloquial"]],
                wrong: ["手机变成一只鸟了。", "The phone turned into a bird.", "Điện thoại biến thành con chim rồi."],
              },
            ],
          },
          {
            npc: ["请到服务台这边来。这部手机是你的吗？", "Come over to the counter, please. Is this phone yours?", "Mời đến quầy dịch vụ bên này. Điện thoại này là của bạn à?"],
            ok: ["好的，核实通过。签个字就可以拿走了。", "OK, verified. Sign and you can take it.", "Vâng, xác minh xong. Ký một chữ là mang đi được."],
            say: [["是的！我可以解锁给您看，护照也在这儿。", "Yes! I can unlock it for you; here's my passport too.", "Đúng rồi! Tôi mở khóa cho chị xem, hộ chiếu cũng đây.", "detailed"], ["对，就是这部，熊猫手机壳。", "Yes, this one, the panda case.", "Đúng, chính nó, ốp gấu trúc.", "direct"], ["是我的，太感谢你们了！", "It's mine, thank you so much!", "Là của tôi, cảm ơn các chị nhiều lắm!", "warm"]],
            more: [
              {
                npc: ["是一位乘客捡到交给工作人员的。你要不要留言感谢一下？", "A passenger found it and handed it in. Want to leave a thank-you note?", "Là một hành khách nhặt được giao cho nhân viên. Bạn có muốn để lại lời cảm ơn không?"],
                ok: ["好，我会转达的。北京人还是很热心的吧？", "OK, I'll pass it on. Beijingers are warm-hearted, right?", "Được, tôi sẽ chuyển lời. Người Bắc Kinh nhiệt tình nhỉ?"],
                say: [["当然，麻烦您转告他：非常感谢，好人一生平安！", "Of course; please tell them: thank you so much, may good things come to you!", "Tất nhiên, phiền chị chuyển lời: cảm ơn rất nhiều, người tốt cả đời bình an!", "warm"], ["要，谢谢那位乘客。", "Yes, thanks to that passenger.", "Có, cảm ơn hành khách đó.", "direct"], ["我想写一张感谢卡，可以放在这儿吗？", "I'd like to write a thank-you card; can I leave it here?", "Tôi muốn viết một tấm thiệp cảm ơn, để ở đây được không?", "polite"]],
                wrong: ["不用了，我要把手机送给他。", "No need, I'll just give him the phone.", "Không cần, tôi tặng luôn điện thoại cho người đó."],
              },
            ],
          },
        ],
      },
    ],
  },
];
