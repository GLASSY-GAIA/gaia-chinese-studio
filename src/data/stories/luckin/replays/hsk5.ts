import type { ReplaySrc } from "@/data/story/author";

/** HSK 5 replay paraphrases (瑞幸). arc2-e4 and arc2-e5 keep the memory order of their replies. */
export const LK_R5: ReplaySrc = {
  "arc1-e1": [
    { say: [["九点开会，用App先下单，到了直接拿。", "Meeting at nine; order ahead in the app and just pick it up.", "Chín giờ họp, đặt trước trên app, đến lấy luôn.", "direct"], ["来不及排了，你的我一起点，还是冰美式？", "No time to queue; I'll order yours too. Iced Americano still?", "Không kịp xếp hàng, mình gọi luôn của bạn, vẫn Americano đá?", "colloquial"], ["队太长，扫码点更快。", "The queue's too long; scanning to order is faster.", "Hàng dài quá, quét mã gọi nhanh hơn.", "polite"]] },
    { say: [["别排了，手机下单，到了就取。", "Skip the queue; order on the phone and collect on arrival.", "Đừng xếp hàng, đặt bằng điện thoại, đến là lấy.", "direct"], ["你的也一起点了，冰美式对吧？", "I'll order yours too; iced Americano, right?", "Gọi luôn của bạn, Americano đá nhỉ?", "colloquial"], ["扫码点单吧，省得排队。", "Let's scan to order and skip the queue.", "Quét mã gọi món đi, khỏi xếp hàng.", "polite"]] },
  ],
  "arc1-e2": [
    { say: [["试试{drink}，清爽一点，做少糖的。", "Try {drink}, it's refreshing; I'll get it less sweet.", "Thử {drink} đi, thanh mát, làm ít đường.", "direct"], ["橙C美式酸甜，不腻。", "The orange-C Americano is sweet-sour, not cloying.", "Americano cam chua ngọt, không ngấy.", "colloquial"], ["不想喝咖啡的话，茉莉花茶不错。", "If you don't want coffee, jasmine tea's good.", "Không muốn cà phê thì trà hoa nhài ngon.", "polite"]] },
    { say: [["那就{drink}吧，提神又不太苦。", "Then {drink}: it wakes you up and isn't too bitter.", "Vậy {drink} đi, tỉnh táo mà không đắng lắm.", "direct"], ["换个橙C美式，酸酸甜甜的。", "Switch to the orange-C Americano, sweet and sour.", "Đổi Americano cam, chua chua ngọt ngọt.", "colloquial"], ["要不喝茉莉花茶？不甜也不苦。", "How about jasmine tea? Not sweet, not bitter.", "Hay uống trà hoa nhài? Không ngọt cũng không đắng.", "polite"]] },
  ],
  "arc1-e3": [
    { say: [["A057还要多久？我九点开会。", "How long for A057? I have a nine o'clock meeting.", "A057 còn bao lâu? Chín giờ tôi họp.", "direct"], ["知道人多，就想问个大概时间。", "I know it's busy; just want a rough time.", "Biết là đông, chỉ muốn hỏi khoảng bao lâu.", "polite"], ["来不及的话，能改成外卖送上楼吗？", "If it's too late, could you switch it to delivery upstairs?", "Nếu không kịp, đổi thành giao lên lầu được không?", "colloquial"]] },
    { say: [["A057，大概要等多久？", "A057, roughly how long?", "A057, khoảng đợi bao lâu?", "direct"], ["理解，就想知道大概几分钟。", "I understand; I'd just like to know roughly how many minutes.", "Hiểu mà, chỉ muốn biết khoảng mấy phút.", "polite"], ["实在来不及，能送到楼上吗？", "If it really won't make it, can you deliver upstairs?", "Thật không kịp thì giao lên lầu được không?", "colloquial"]] },
  ],
  "arc1-e4": [
    { say: [["已经在做了，改不了，没做的话能取消重下。", "It's being made, can't change; if not, cancel and reorder.", "Đang làm rồi, không đổi được; chưa làm thì huỷ đặt lại.", "detailed"], ["显示“制作中”，一般不能退。", "It says 'in progress', usually no refunds.", "Báo 'đang làm', thường không hoàn được.", "direct"], ["这次先喝这个，下次再换？", "Have this one now and switch next time?", "Lần này uống ly này, lần sau đổi nhé?", "colloquial"]] },
    { say: [["做了就改不了，还没做可以取消。", "Once started it can't change; before that you can cancel.", "Làm rồi thì không đổi được, chưa làm thì huỷ được.", "direct"], ["App上写着制作中，退不了了。", "The app says in progress; no refund now.", "App ghi đang làm, không hoàn được nữa.", "colloquial"], ["下次再试吧，这杯先喝着。", "Try it next time; drink this one for now.", "Lần sau thử nhé, giờ uống ly này đã.", "warm"]] },
  ],
  "arc1-e5": [
    { say: [["你的冰美式不加糖，我的拿铁。地铁太挤了。", "Your iced Americano, no sugar; my latte. The metro was packed.", "Americano đá không đường của bạn, latte của mình. Tàu điện đông kinh.", "detailed"], ["给你，杯贴我看过了。", "Here, I checked the labels.", "Đây, nhãn ly mình xem rồi.", "direct"], ["还好提前点了，不然要迟到。", "Good thing I ordered ahead or I'd be late.", "May mà đặt trước, không thì trễ.", "colloquial"]] },
    { say: [["冰美式是你的，拿铁是我的。", "The iced Americano's yours, the latte's mine.", "Americano đá của bạn, latte của mình.", "direct"], ["拿好，没拿错，我对过杯贴。", "Here you go; no mix-up, I checked the labels.", "Cầm đi, không nhầm, mình đối nhãn rồi.", "polite"], ["幸好下单早，赶上了。", "Lucky I ordered early; made it.", "May đặt sớm, kịp rồi.", "colloquial"]] },
  ],
  "arc1-e6": [
    { say: [["一天一杯，下午喝茶，不然睡不着。", "One a day; tea in the afternoon or I can't sleep.", "Một ngày một ly, chiều uống trà, không thì mất ngủ.", "direct"], ["我靠咖啡续命，一天两三杯。", "Coffee keeps me alive; two or three a day.", "Mình sống nhờ cà phê, một ngày hai ba ly.", "colloquial"], ["以前只喝茶，来上海才喝咖啡。", "I only drank tea before; started coffee in Shanghai.", "Trước chỉ uống trà, đến Thượng Hải mới uống cà phê.", "polite"]] },
    { say: [["我早上喝咖啡，下午换成茶。", "Coffee in the morning, tea in the afternoon.", "Sáng uống cà phê, chiều đổi sang trà.", "direct"], ["对啊，没咖啡我一天都不行。", "Yep, I can't get through the day without coffee.", "Đúng vậy, không có cà phê là cả ngày không ổn.", "colloquial"], ["我也是来了上海以后才开始喝的。", "I only started after coming to Shanghai too.", "Mình cũng đến Thượng Hải mới bắt đầu uống.", "warm"]] },
  ],
  "arc2-e1": [
    { say: [["瑞幸出新品了，桂花拿铁，秋季限定。", "Luckin has a new one: osmanthus latte, autumn only.", "Luckin ra món mới, latte hoa quế, chỉ mùa thu.", "direct"], ["季节限定，秋天过了就没了。", "Seasonal; gone after autumn.", "Giới hạn theo mùa, hết thu là không còn.", "colloquial"], ["新品一般贵点，你要试试吗？", "New drinks are usually pricier; want to try?", "Món mới thường đắt hơn, bạn muốn thử không?", "polite"]] },
    { say: [["看到了，秋季限定的桂花拿铁。", "Yes, the autumn-only osmanthus latte.", "Thấy rồi, latte hoa quế giới hạn mùa thu.", "direct"], ["这款只有秋天有。", "This one's only in autumn.", "Món này chỉ có mùa thu.", "colloquial"], ["新品会贵一点，想尝尝吗？", "The new one's a bit pricier; fancy a taste?", "Món mới đắt hơn chút, muốn nếm không?", "polite"]] },
  ],
  "arc2-e2": [
    { say: [["“回味微甜”是偏甜还是偏苦？", "'Slightly sweet finish': is it more sweet or bitter?", "'Hậu vị hơi ngọt' là thiên ngọt hay thiên đắng?", "direct"], ["桂花酱是另外加的吗？", "Is the osmanthus syrup added separately?", "Sốt hoa quế là cho riêng à?", "colloquial"], ["跟普通拿铁比，香味哪里不一样？", "Compared with a plain latte, how does the aroma differ?", "So với latte thường, mùi thơm khác ở đâu?", "polite"]] },
    { say: [["它是甜一点还是苦一点？", "Is it sweeter or more bitter?", "Nó ngọt hơn hay đắng hơn?", "direct"], ["里面除了桂花酱还有什么？", "Besides osmanthus syrup, what's in it?", "Ngoài sốt hoa quế còn có gì?", "colloquial"], ["香在哪儿？跟拿铁有什么不同？", "Where's the fragrance from? How's it different from a latte?", "Thơm ở đâu? Khác latte chỗ nào?", "polite"]] },
  ],
  "arc2-e3": [
    { say: [["怕不好喝就点小杯，或者我们换着喝。", "If you're worried, get a small or we'll share.", "Sợ không ngon thì gọi ly nhỏ, hoặc mình đổi uống.", "direct"], ["生椰拿铁喝那么多了，换换口味吧。", "You've had so many coconut lattes; try something new.", "Uống latte dừa nhiều rồi, đổi vị đi.", "colloquial"], ["就这一季，错过要等一年。", "It's only this season; miss it and wait a year.", "Chỉ mùa này, lỡ là đợi một năm.", "polite"]] },
    { say: [["点个小杯试试，不好喝也不亏。", "Get a small to try; no loss if you don't like it.", "Gọi ly nhỏ thử, không ngon cũng không thiệt.", "direct"], ["偶尔换一下也挺好的。", "A change now and then is nice.", "Thỉnh thoảng đổi cũng hay.", "colloquial"], ["限定的，不试就没机会了。", "It's limited; no chance if you don't try.", "Giới hạn mà, không thử là hết cơ hội.", "polite"]] },
  ],
  "arc2-e4": [
    { say: [["很香，不太甜，后面有点苦，回味长。", "Fragrant, not too sweet, a bit bitter after, long finish.", "Thơm, không ngọt lắm, sau hơi đắng, hậu vị dài.", "detailed"], ["桂花味很明显，跟咖啡很搭。", "Strong osmanthus taste, goes well with coffee.", "Vị hoa quế rõ, hợp với cà phê.", "direct"], ["有点腻，下次我要少糖。", "A bit cloying; less sugar next time.", "Hơi ngấy, lần sau tôi gọi ít đường.", "colloquial"]] },
    { say: [["先是咖啡，然后是桂花香，不太甜。", "Coffee first, then osmanthus, not too sweet.", "Trước là cà phê, sau là hương quế, không ngọt lắm.", "detailed"], ["桂花和咖啡挺配的。", "Osmanthus and coffee go well together.", "Hoa quế với cà phê khá hợp.", "direct"], ["比我想的甜，下次少糖。", "Sweeter than I thought; less sugar next time.", "Ngọt hơn tôi nghĩ, lần sau ít đường.", "colloquial"]] },
  ],
  "arc2-e5": [
    { say: [["桂花味太浓了，下次还是美式吧。", "The osmanthus is too strong; Americano next time.", "Vị hoa quế đậm quá, lần sau vẫn Americano.", "direct"], ["不是不好喝，就是不太适合我。", "It's not bad, just not for me.", "Không phải không ngon, chỉ là không hợp tôi.", "polite"], ["下次少糖、换燕麦奶试试。", "Next time I'll try less sugar and oat milk.", "Lần sau thử ít đường, đổi sữa yến mạch.", "colloquial"]] },
    { say: [["太浓了，我还是喜欢美式。", "Too strong; I still prefer Americano.", "Đậm quá, tôi vẫn thích Americano.", "direct"], ["我喜欢清淡的，这个不太合适。", "I like lighter flavours; this isn't quite right.", "Tôi thích vị nhẹ, cái này không hợp lắm.", "polite"], ["会点，不过要少糖加燕麦奶。", "I would, but with less sugar and oat milk.", "Sẽ gọi, nhưng ít đường và sữa yến mạch.", "colloquial"]] },
  ],
  "arc2-e6": [
    { say: [["我常点{drink}，不甜不腻。", "My usual is {drink}; not sweet, not cloying.", "Tôi hay gọi {drink}, không ngọt không ngấy.", "direct"], ["试了一圈，还是这杯最好。", "After trying them all, this one's still the best.", "Thử một vòng, vẫn ly này ngon nhất.", "colloquial"], ["我口味很固定，每次都一样。", "My taste is fixed; same every time.", "Khẩu vị tôi cố định, lần nào cũng vậy.", "polite"]] },
    { say: [["只选一杯的话，就{drink}。", "If just one, {drink}.", "Nếu chỉ chọn một ly, thì {drink}.", "direct"], ["以后就它了，不换了。", "That's my drink from now on.", "Từ giờ là nó, không đổi nữa.", "colloquial"], ["我每次都点一样的，省心。", "I order the same every time; it's easy.", "Lần nào tôi cũng gọi giống nhau, đỡ nghĩ.", "polite"]] },
  ],
};
