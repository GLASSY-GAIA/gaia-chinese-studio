import type { ArcScenes } from "../author";
import { CHEN, HUANG, LIU, WANG, ZHANG } from "../world";

/**
 * HSK 3 · 第一次参观广东工厂 (month 1). 陈经理 takes 小林 from Ho Chi Minh City to Guangzhou and on to
 * Dongguan to meet 王总, a household-appliance supplier. Short, useful sentences: travel, greetings,
 * business cards, products, prices, a first walk through the workshop and the warehouse.
 */
export const GD_HSK3: ArcScenes[] = [
  {
    id: "arc1",
    title: ["第一次去广东", "Traveling to Guangdong", "Lần đầu đi Quảng Đông"],
    summary: ["Ho Chi Minh City → Guangzhou → Dongguan. 陈经理 gives 小林 a first business trip: meet supplier 王总 and look for electric fans and desk lamps for Vietnamese apartments.", "TP.HCM → Quảng Châu → Đông Quản. 陈经理 giao cho 小林 chuyến công tác đầu tiên: gặp nhà cung cấp 王总 và tìm quạt điện, đèn bàn cho căn hộ ở Việt Nam."],
    events: [
      {
        id: "e1",
        title: ["新的出差任务", "A new business assignment", "Nhiệm vụ công tác mới"],
        bg: "hcmc_trading_office",
        npc: CHEN,
        hot: ["map", "catalog", "laptop"],
        vocab: ["公司", "经理", "工作", "工厂", "中国", "广东", "产品", "客户"],
        note: ["没问题，我想去 accepts the task warmly; adding a question shows you're keen.", "没问题，我想去 nhận việc một cách vui vẻ; hỏi thêm cho thấy bạn hăng hái."],
        t: [
          [
            [
              ["小林，下个星期我要去广东看一家工厂，你跟我一起去吧。", "Xiao Lin, next week I'm going to Guangdong to see a factory. Come with me.", "Tiểu Lâm, tuần sau anh đi Quảng Đông xem một nhà máy, em đi cùng anh nhé."],
              ["好！这家工厂的老板是王总，他们做电风扇和台灯。", "Great! The factory's owner is Mr Wang; they make electric fans and desk lamps.", "Tốt! Chủ nhà máy là Vương tổng, họ làm quạt điện và đèn bàn."],
              [
                ["没问题，我很想去！是什么工厂？", "No problem, I'd love to go! What kind of factory is it?", "Không vấn đề gì, em rất muốn đi! Là nhà máy gì ạ?"],
                ["好的，经理。我们去中国哪个城市？", "Sure, manager. Which city in China are we going to?", "Vâng ạ. Mình đi thành phố nào ở Trung Quốc ạ?"],
              ],
            ],
            [
              ["公司想买一些中国的产品。这次出差，我想带你去。", "The company wants to buy some Chinese products. I'd like to take you on this trip.", "Công ty muốn mua một số sản phẩm của Trung Quốc. Chuyến công tác này anh muốn dẫn em đi."],
              ["我们去广东东莞，看看电风扇和台灯。", "We're going to Dongguan in Guangdong, to look at electric fans and desk lamps.", "Mình đi Đông Quản, Quảng Đông, xem quạt điện và đèn bàn."],
              [
                ["谢谢经理！我们要买什么产品？", "Thank you! What products are we buying?", "Cảm ơn anh! Mình định mua sản phẩm gì ạ?"],
                ["太好了，我一定好好工作。", "Wonderful, I'll work hard.", "Tuyệt quá, em nhất định sẽ làm tốt."],
              ],
            ],
            [
              ["我们的客户想要好用又便宜的电风扇。你愿意跟我去广东吗？", "Our customers want fans that work well and are cheap. Would you come to Guangdong with me?", "Khách của mình muốn quạt vừa tốt vừa rẻ. Em có muốn đi Quảng Đông với anh không?"],
              ["好，那你先看看这本产品目录。", "Good. Then have a look at this product catalog first.", "Được, vậy em xem trước cuốn catalogue này."],
              [
                ["愿意！我想去看看中国的工厂。", "Yes! I want to see a Chinese factory.", "Có ạ! Em muốn đi xem nhà máy ở Trung Quốc."],
                ["当然愿意，我们什么时候出发？", "Of course. When do we leave?", "Tất nhiên rồi ạ, khi nào mình xuất phát?"],
              ],
            ],
          ],
          [
            [
              ["我们的客户住在胡志明市的小公寓，你觉得他们需要什么样的电风扇？", "Our customers live in small Ho Chi Minh City apartments. What kind of fan do you think they need?", "Khách mình sống trong căn hộ nhỏ ở TP.HCM, em nghĩ họ cần loại quạt thế nào?"],
              ["对，小一点、声音小一点，这就是我们的要求。", "Right: smaller and quieter. That's our requirement.", "Đúng, nhỏ hơn, êm hơn, đó là yêu cầu của mình."],
              [
                ["小一点的，不要太贵，声音也要小。", "A smaller one, not too expensive, and quiet too.", "Loại nhỏ một chút, đừng đắt quá, tiếng cũng phải nhỏ."],
                ["我觉得要放在桌子上的小电风扇。", "I think small desk fans.", "Em nghĩ là quạt nhỏ để trên bàn."],
              ],
            ],
            [
              ["越南天气很热，房间又小。你说，客户最喜欢什么样的电风扇？", "Vietnam is hot and the rooms are small. What fan would customers like most?", "Việt Nam trời nóng, phòng lại nhỏ. Em nói xem, khách thích quạt kiểu gì nhất?"],
              ["说得好，这些都写在笔记本上。", "Well said. Write all of that in your notebook.", "Nói hay lắm, ghi hết vào sổ đi."],
              [
                ["我觉得他们喜欢小的、安静的电风扇。", "I think they like small, quiet fans.", "Em nghĩ họ thích quạt nhỏ và êm."],
                ["客户喜欢便宜、好看、声音小的。", "Customers like cheap, nice-looking and quiet ones.", "Khách thích loại rẻ, đẹp, tiếng nhỏ."],
              ],
            ],
            [
              ["去工厂以前，我们要先想好客户要什么。你有什么想法？", "Before we go to the factory, we should know what customers want. Any ideas?", "Trước khi đến nhà máy, mình phải nghĩ kỹ khách cần gì. Em có ý gì không?"],
              ["很好，你想得很清楚。", "Very good, you've thought it through.", "Tốt lắm, em nghĩ rất rõ ràng."],
              [
                ["电风扇要小，台灯要亮，价格不能太高。", "Fans should be small, lamps bright, and prices not too high.", "Quạt phải nhỏ, đèn phải sáng, giá không được cao quá."],
                ["客户的房间不大，所以产品要小一点。", "Customers' rooms aren't big, so the products should be smaller.", "Phòng của khách không lớn nên sản phẩm phải nhỏ một chút."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["准备出差行李和资料", "Preparing for the trip", "Chuẩn bị hành lý và tài liệu"],
        bg: "hcmc_trading_office",
        npc: CHEN,
        hot: ["passport", "suitcase", "laptop"],
        vocab: ["护照", "机票", "酒店", "名片", "行李", "准备", "出差"],
        note: ["都准备好了 + a list shows you've really checked.", "都准备好了 kèm danh sách cho thấy bạn đã kiểm tra thật."],
        t: [
          [
            [
              ["明天就出发了。护照、机票都准备好了吗？", "We leave tomorrow. Are your passport and plane ticket ready?", "Mai xuất phát rồi. Hộ chiếu, vé máy bay chuẩn bị xong chưa?"],
              ["好，酒店我已经订了，在东莞。", "Good. I've booked the hotel, in Dongguan.", "Tốt, khách sạn anh đặt rồi, ở Đông Quản."],
              [
                ["都准备好了，护照和机票在包里。", "All ready, passport and ticket are in my bag.", "Chuẩn bị xong hết rồi ạ, hộ chiếu với vé ở trong túi."],
                ["准备好了，酒店订了吗？", "Ready. Has the hotel been booked?", "Xong rồi ạ, khách sạn đặt chưa anh?"],
              ],
            ],
            [
              ["出差的东西别忘了。你的行李准备得怎么样？", "Don't forget your travel things. How's your packing going?", "Đừng quên đồ đi công tác. Hành lý của em chuẩn bị sao rồi?"],
              ["不错，名片也要多带一点。", "Nice. Bring plenty of business cards too.", "Được đấy, danh thiếp cũng nhớ mang nhiều một chút."],
              [
                ["行李准备好了，护照也带了。", "My luggage is ready and I've got my passport.", "Hành lý xong rồi, hộ chiếu cũng mang rồi ạ."],
                ["差不多了，还要带笔记本电脑。", "Almost, I still need my laptop.", "Gần xong rồi, còn phải mang laptop nữa."],
              ],
            ],
            [
              ["我们检查一下：机票、护照、行李……还有什么？", "Let's check: ticket, passport, luggage... what else?", "Mình kiểm tra lại nhé: vé, hộ chiếu, hành lý… còn gì nữa?"],
              ["对，名片很重要，在中国见面要换名片。", "Right, business cards matter: you exchange them when you meet in China.", "Đúng, danh thiếp rất quan trọng, gặp mặt ở Trung Quốc phải trao đổi danh thiếp."],
              [
                ["还有名片和产品资料。", "Business cards and the product documents.", "Còn danh thiếp và tài liệu sản phẩm."],
                ["名片！我带了一盒名片。", "Business cards! I've brought a box.", "Danh thiếp! Em mang một hộp rồi."],
              ],
            ],
          ],
          [
            [
              ["到了工厂，我们要问很多问题。资料你准备了吗？", "At the factory we'll ask lots of questions. Have you prepared the documents?", "Đến nhà máy mình sẽ hỏi nhiều câu. Tài liệu em chuẩn bị chưa?"],
              ["很好，有问题先写下来。", "Good. Write your questions down first.", "Tốt, có câu hỏi thì viết ra trước."],
              [
                ["准备了，我写了产品需求和问题。", "Yes, I've written the product needs and questions.", "Rồi ạ, em đã viết yêu cầu sản phẩm và câu hỏi."],
                ["准备了，都在电脑里。", "Yes, it's all on my laptop.", "Rồi ạ, tất cả trong máy tính."],
              ],
            ],
            [
              ["产品的要求，你写在哪儿了？", "Where did you write down the product requirements?", "Yêu cầu sản phẩm em ghi ở đâu?"],
              ["好，到时候给王总看。", "Good, we'll show Mr Wang then.", "Được, lúc đó cho Vương tổng xem."],
              [
                ["写在笔记本上了，电脑里也有。", "In my notebook, and on my laptop too.", "Em ghi trong sổ, trong máy tính cũng có."],
                ["我做了一个表，有尺寸和颜色。", "I made a table with sizes and colours.", "Em làm một bảng, có kích thước và màu sắc."],
              ],
            ],
            [
              ["你第一次出差，紧张吗？", "It's your first business trip. Nervous?", "Lần đầu em đi công tác, có hồi hộp không?"],
              ["别紧张，多听多问就好。", "Don't be nervous. Just listen and ask a lot.", "Đừng lo, nghe nhiều hỏi nhiều là được."],
              [
                ["有一点，但是我准备得很好。", "A little, but I've prepared well.", "Hơi hơi, nhưng em chuẩn bị kỹ rồi."],
                ["不紧张，我很想学习。", "Not nervous. I really want to learn.", "Không ạ, em rất muốn học hỏi."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["抵达广州白云机场", "Arriving in Guangzhou", "Đến sân bay Bạch Vân Quảng Châu"],
        bg: "guangzhou_airport_hsr",
        npc: CHEN,
        hot: ["board", "hsr", "taxi"],
        vocab: ["机场", "火车站", "广州", "东莞", "地址", "出租车", "怎么走"],
        note: ["请问去东莞怎么走 is the standard way to ask for directions.", "请问去东莞怎么走 là cách hỏi đường chuẩn."],
        t: [
          [
            [
              ["到广州了！这里很多人说广东话。我们怎么去东莞？", "We're in Guangzhou! Lots of people here speak Cantonese. How do we get to Dongguan?", "Đến Quảng Châu rồi! Ở đây nhiều người nói tiếng Quảng Đông. Mình đi Đông Quản thế nào?"],
              ["对，坐高铁很快，一个小时左右。", "Right, the high-speed train is fast, about an hour.", "Đúng, đi tàu cao tốc nhanh lắm, khoảng một tiếng."],
              [
                ["我们坐高铁去吧，那边有高铁的牌子。", "Let's take the high-speed train; there's a sign over there.", "Mình đi tàu cao tốc đi, đằng kia có biển chỉ dẫn."],
                ["坐出租车也可以，我有工厂的地址。", "A taxi works too; I have the factory's address.", "Đi taxi cũng được, em có địa chỉ nhà máy."],
              ],
            ],
            [
              ["机场好大啊。去东莞，坐火车还是坐出租车？", "The airport is huge. To Dongguan: train or taxi?", "Sân bay to quá. Đi Đông Quản thì đi tàu hay taxi?"],
              ["好，那我们跟着牌子走。", "OK, let's follow the signs.", "Được, mình đi theo biển chỉ dẫn."],
              [
                ["坐火车吧，高铁又快又便宜。", "The train: high-speed rail is fast and cheap.", "Đi tàu đi, tàu cao tốc vừa nhanh vừa rẻ."],
                ["我问一下怎么去火车站。", "I'll ask how to get to the train station.", "Để em hỏi đường ra ga tàu."],
              ],
            ],
            [
              ["你听，这里的人说话我不太懂，是广东话。我们去哪儿坐车？", "Listen, I can't understand the people here: it's Cantonese. Where do we catch a ride?", "Em nghe xem, người ở đây nói anh không hiểu lắm, là tiếng Quảng Đông. Mình ra đâu bắt xe?"],
              ["没关系，他们也会说普通话。", "No problem, they speak Mandarin too.", "Không sao, họ cũng biết nói tiếng phổ thông."],
              [
                ["我用普通话问一下：请问去东莞怎么走？", "I'll ask in Mandarin: excuse me, how do we get to Dongguan?", "Để em hỏi bằng tiếng phổ thông: cho hỏi đi Đông Quản thế nào?"],
                ["那边写着高铁，我们去那儿吧。", "That says high-speed rail. Let's go there.", "Đằng kia ghi tàu cao tốc, mình qua đó đi."],
              ],
            ],
          ],
          [
            [
              ["到了东莞，我们先去酒店。你有酒店地址吗？", "In Dongguan we go to the hotel first. Do you have the address?", "Đến Đông Quản mình về khách sạn trước. Em có địa chỉ khách sạn không?"],
              ["好，到了东莞站再坐出租车。", "Good, we'll take a taxi from Dongguan station.", "Được, tới ga Đông Quản thì đi taxi tiếp."],
              [
                ["有，地址在我手机里。", "Yes, it's on my phone.", "Có ạ, địa chỉ trong điện thoại em."],
                ["有，我写在纸上了，可以给司机看。", "Yes, I wrote it on paper to show the driver.", "Có, em ghi ra giấy rồi, có thể đưa tài xế xem."],
              ],
            ],
            [
              ["酒店离东莞站远不远？", "Is the hotel far from Dongguan station?", "Khách sạn có xa ga Đông Quản không?"],
              ["那很方便，明天去工厂也不远。", "That's convenient; the factory won't be far tomorrow either.", "Thế thì tiện, mai đi nhà máy cũng không xa."],
              [
                ["不远，坐出租车十五分钟。", "Not far, fifteen minutes by taxi.", "Không xa, đi taxi mười lăm phút."],
                ["很近，就在工业区附近。", "Very close, near the industrial park.", "Rất gần, ngay gần khu công nghiệp."],
              ],
            ],
            [
              ["高铁票买好了。你知道我们几点到东莞吗？", "The train tickets are bought. Do you know what time we reach Dongguan?", "Vé tàu mua xong rồi. Em biết mấy giờ mình tới Đông Quản không?"],
              ["好，正好可以早点休息。", "Good, we can rest early.", "Tốt, vừa đúng có thể nghỉ sớm."],
              [
                ["下午四点左右到。", "Around four in the afternoon.", "Khoảng bốn giờ chiều tới."],
                ["一个小时以后就到了。", "In about an hour.", "Một tiếng nữa là tới."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["前往东莞工业区", "Traveling to Dongguan", "Đến khu công nghiệp Đông Quản"],
        bg: "guangzhou_airport_hsr",
        npc: CHEN,
        hot: ["window", "gate", "machine"],
        vocab: ["远", "近", "工厂", "附近", "城市", "路上", "地方"],
        note: ["这里的工厂真多 shares what you see; a follow-up question keeps the chat going.", "这里的工厂真多 chia sẻ điều bạn thấy; hỏi thêm giúp câu chuyện tiếp tục."],
        t: [
          [
            [
              ["你看窗外，路上都是工厂和仓库。", "Look out of the window: factories and warehouses all along the way.", "Em nhìn ra ngoài cửa sổ xem, dọc đường toàn nhà máy với kho hàng."],
              ["对，东莞是做家电的地方，很多工厂在这儿。", "Yes, Dongguan is where appliances are made; lots of factories are here.", "Đúng, Đông Quản là nơi làm đồ điện gia dụng, nhiều nhà máy ở đây."],
              [
                ["这里的工厂真多！都是做什么的？", "So many factories! What do they all make?", "Ở đây nhiều nhà máy thật! Đều làm gì vậy anh?"],
                ["这些工厂离城市远吗？", "Are these factories far from the city?", "Mấy nhà máy này có xa thành phố không?"],
              ],
            ],
            [
              ["东莞到了。这个城市很多地方都是工业区。", "Here's Dongguan. A lot of this city is industrial parks.", "Đến Đông Quản rồi. Thành phố này chỗ nào cũng là khu công nghiệp."],
              ["王总的工厂就在一个工业区里。", "Mr Wang's factory is in one of the industrial parks.", "Nhà máy của Vương tổng nằm trong một khu công nghiệp."],
              [
                ["工业区好大，王总的工厂在哪儿？", "The industrial parks are huge. Where is Mr Wang's factory?", "Khu công nghiệp to quá, nhà máy Vương tổng ở đâu ạ?"],
                ["我第一次看到这么多工厂。", "I've never seen so many factories.", "Lần đầu em thấy nhiều nhà máy như vậy."],
              ],
            ],
            [
              ["路上你看到了什么？", "What have you seen on the way?", "Trên đường em thấy gì?"],
              ["对，这就是广东的制造业。", "Right, that's Guangdong manufacturing.", "Đúng, đó là ngành sản xuất của Quảng Đông."],
              [
                ["很多工厂，还有很多大卡车。", "Lots of factories, and lots of big trucks.", "Rất nhiều nhà máy, còn nhiều xe tải lớn nữa."],
                ["很多仓库，有的工厂很大。", "Lots of warehouses; some factories are huge.", "Nhiều kho hàng, có nhà máy rất to."],
              ],
            ],
          ],
          [
            [
              ["王总的工厂离酒店不远，开车二十分钟。", "Mr Wang's factory isn't far from the hotel, twenty minutes by car.", "Nhà máy Vương tổng không xa khách sạn, lái xe hai mươi phút."],
              ["好，明天早上八点半在酒店门口见。", "Good, see you at the hotel entrance at 8:30 tomorrow.", "Được, tám rưỡi sáng mai gặp ở cửa khách sạn."],
              [
                ["那很近。我们明天几点出发？", "That's close. What time do we leave tomorrow?", "Vậy gần. Mai mấy giờ mình xuất phát ạ?"],
                ["太好了，明天不用起得太早。", "Great, we won't need to get up too early.", "Tốt quá, mai không cần dậy sớm quá."],
              ],
            ],
            [
              ["酒店附近有饭馆，晚上我们去吃点东西。", "There are restaurants near the hotel; let's eat something tonight.", "Gần khách sạn có quán ăn, tối mình đi ăn chút gì."],
              ["行，吃完早点休息。", "OK, rest early after dinner.", "Được, ăn xong nghỉ sớm."],
              [
                ["好啊，我想试试广东菜。", "Sure, I want to try Cantonese food.", "Vâng, em muốn thử món Quảng Đông."],
                ["好的，我有点饿了。", "OK, I'm a bit hungry.", "Vâng, em hơi đói rồi."],
              ],
            ],
            [
              ["东莞这个地方你喜欢吗？", "Do you like Dongguan?", "Em có thích Đông Quản không?"],
              ["以后你会常常来这儿的。", "You'll come here often from now on.", "Sau này em sẽ hay đến đây đấy."],
              [
                ["喜欢，这个城市很忙，也很有意思。", "I do, it's a busy city and really interesting.", "Thích ạ, thành phố này bận rộn mà thú vị."],
                ["喜欢，比我想的大。", "I do, it's bigger than I thought.", "Thích ạ, to hơn em nghĩ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["入住东莞商务酒店", "Checking into the hotel", "Nhận phòng khách sạn ở Đông Quản"],
        bg: "dongguan_business_hotel",
        npc: CHEN,
        hot: ["counter", "card", "wifi", "breakfast"],
        vocab: ["酒店", "房间", "预订", "早餐", "网络", "明天", "休息"],
        note: ["早餐几点开始 is a practical question every traveller asks at check-in.", "早餐几点开始 là câu hỏi thực tế ai cũng hỏi khi nhận phòng."],
        t: [
          [
            [
              ["房间订好了，这是你的房卡。你还要问前台什么？", "The rooms are booked; here's your key card. Anything to ask the front desk?", "Phòng đặt xong rồi, đây là thẻ phòng của em. Em còn muốn hỏi lễ tân gì không?"],
              ["早餐七点开始，网络密码在房卡上。", "Breakfast starts at seven; the Wi-Fi password is on the key card.", "Bữa sáng bắt đầu lúc bảy giờ, mật khẩu wifi ghi trên thẻ phòng."],
              [
                ["我想问早餐几点开始，还有网络密码。", "I'd like to ask when breakfast starts, and the Wi-Fi password.", "Em muốn hỏi mấy giờ có bữa sáng, với mật khẩu wifi."],
                ["请问房间里有网络吗？", "Is there internet in the room?", "Cho hỏi trong phòng có mạng không?"],
              ],
            ],
            [
              ["我们的预订是两个房间，三个晚上。你看对不对？", "Our booking is two rooms, three nights. Is that right?", "Mình đặt hai phòng, ba đêm. Em xem có đúng không?"],
              ["好，早餐在二楼。", "Good, breakfast is on the second floor.", "Được, bữa sáng ở tầng hai."],
              [
                ["对，两个房间，三个晚上。早餐有吗？", "Right, two rooms, three nights. Is breakfast included?", "Đúng ạ, hai phòng ba đêm. Có bữa sáng không ạ?"],
                ["没错。房间里有网络吗？", "Correct. Is there internet in the rooms?", "Đúng rồi. Trong phòng có mạng không?"],
              ],
            ],
            [
              ["酒店不错吧？明天要早点起来。", "Nice hotel, right? We need to get up early tomorrow.", "Khách sạn được đấy chứ? Mai phải dậy sớm."],
              ["七点吃早餐，八点半出发。", "Breakfast at seven, leave at eight thirty.", "Bảy giờ ăn sáng, tám rưỡi xuất phát."],
              [
                ["很好。我们几点吃早餐？", "Very nice. What time do we have breakfast?", "Tốt lắm ạ. Mấy giờ mình ăn sáng?"],
                ["不错，房间很干净。早餐几点？", "Nice, the room is clean. When's breakfast?", "Được ạ, phòng sạch lắm. Mấy giờ ăn sáng?"],
              ],
            ],
          ],
          [
            [
              ["晚上休息以前，你再看看王总工厂的产品目录。", "Before you sleep tonight, look through Mr Wang's catalog again.", "Tối trước khi ngủ, em xem lại catalogue của nhà máy Vương tổng."],
              ["好，明天你可以先问这个。", "Good, you can ask that first tomorrow.", "Được, mai em có thể hỏi câu đó trước."],
              [
                ["好的。我想明天问问电风扇的价格。", "OK. I'd like to ask about fan prices tomorrow.", "Vâng. Mai em muốn hỏi giá quạt điện."],
                ["我已经看了，有很多种电风扇。", "I've looked: there are many kinds of fans.", "Em xem rồi, có rất nhiều loại quạt."],
              ],
            ],
            [
              ["明天见王总，你想先问什么？", "Meeting Mr Wang tomorrow: what do you want to ask first?", "Mai gặp Vương tổng, em muốn hỏi gì trước?"],
              ["很好，问题不用多，问清楚就行。", "Very good. You don't need many questions, just clear ones.", "Tốt lắm, câu hỏi không cần nhiều, hỏi rõ là được."],
              [
                ["我想先问他们主要做什么产品。", "First what products they mainly make.", "Em muốn hỏi trước họ làm sản phẩm gì là chính."],
                ["我想问小电风扇多少钱。", "How much the small fans are.", "Em muốn hỏi quạt nhỏ bao nhiêu tiền."],
              ],
            ],
            [
              ["今天坐了一天的飞机和高铁，累了吧？", "A whole day of planes and trains: tired?", "Hôm nay đi máy bay với tàu cả ngày, mệt rồi nhỉ?"],
              ["那早点休息，明天见。", "Then get some rest. See you tomorrow.", "Vậy nghỉ sớm đi, mai gặp."],
              [
                ["有点累，看完目录我就休息。", "A bit; I'll rest after I read the catalog.", "Hơi mệt, xem xong catalogue em sẽ nghỉ."],
                ["还好，我很期待明天。", "I'm OK, I'm looking forward to tomorrow.", "Cũng ổn ạ, em rất mong đến mai."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["第一次见供应商", "Meeting the supplier", "Lần đầu gặp nhà cung cấp"],
    summary: ["At the Dongguan appliance factory: registering at the gate, meeting sales rep 刘小姐 and owner 王总, swapping business cards, and a first talk about products and prices.", "Tại nhà máy đồ gia dụng ở Đông Quản: đăng ký ở cổng, gặp đại diện bán hàng 刘小姐 và chủ 王总, trao danh thiếp, lần đầu nói về sản phẩm và giá."],
    events: [
      {
        id: "e1",
        title: ["到达东莞家电工厂", "Arriving at the factory", "Đến nhà máy đồ gia dụng Đông Quản"],
        bg: "dongguan_factory_showroom",
        npc: LIU,
        hot: ["sign", "certs", "table"],
        vocab: ["欢迎", "公司", "工厂", "入口", "接待", "认识", "见面"],
        mood: "welcoming",
        note: ["很高兴认识您 is the polite first-meeting phrase; add your name and company.", "很高兴认识您 là câu lịch sự khi gặp lần đầu; thêm tên và công ty."],
        t: [
          [
            [
              ["欢迎欢迎！我是销售代表刘小姐。请问您是越南公司的小林吧？", "Welcome! I'm Ms Liu, sales representative. You must be Xiao Lin from the Vietnamese company?", "Chào mừng! Tôi là Lưu, đại diện bán hàng. Anh/chị là Tiểu Lâm của công ty Việt Nam phải không?"],
              ["很高兴认识您！王总马上就到，请先在展厅坐一下。", "Nice to meet you! Mr Wang will be here shortly; please have a seat in the showroom.", "Rất vui được gặp! Vương tổng đến ngay, mời ngồi ở phòng trưng bày một chút."],
              [
                ["是的，我是小林。很高兴认识您！", "Yes, I'm Xiao Lin. Very nice to meet you!", "Vâng, tôi là Tiểu Lâm. Rất vui được gặp chị!"],
                ["对，我们和陈经理一起来的。", "Yes, we came with Manager Chen.", "Đúng ạ, chúng tôi đi cùng trưởng phòng Trần."],
              ],
            ],
            [
              ["您好！门口登记好了吗？我是刘小姐，今天负责接待你们。", "Hello! Did you register at the entrance? I'm Ms Liu, looking after you today.", "Xin chào! Đăng ký ở cổng xong chưa ạ? Tôi là Lưu, hôm nay phụ trách tiếp đón."],
              ["好的，这是参观证，请戴上。", "Good, here are your visitor badges; please wear them.", "Được, đây là thẻ tham quan, mời đeo vào."],
              [
                ["登记好了。刘小姐您好，我是小林。", "We've registered. Hello Ms Liu, I'm Xiao Lin.", "Đăng ký xong rồi. Chào chị Lưu, tôi là Tiểu Lâm."],
                ["登记了，谢谢您来接我们。", "Yes, thank you for meeting us.", "Đăng ký rồi, cảm ơn chị đã ra đón."],
              ],
            ],
            [
              ["欢迎来到我们工厂！这里是展厅，路上辛苦了吧？", "Welcome to our factory! This is the showroom. Long journey?", "Chào mừng đến nhà máy chúng tôi! Đây là phòng trưng bày. Đi đường vất vả không?"],
              ["那就好。我先给您倒杯茶。", "Good. Let me pour you some tea.", "Thế thì tốt. Tôi rót trà mời anh/chị trước nhé."],
              [
                ["不辛苦，谢谢！很高兴和您见面。", "Not at all, thank you! Glad to meet you.", "Không vất vả ạ, cảm ơn! Rất vui được gặp chị."],
                ["还好，酒店离工厂很近。", "Fine, the hotel is close to the factory.", "Cũng ổn, khách sạn gần nhà máy lắm."],
              ],
            ],
          ],
          [
            [
              ["我们的展厅有很多产品。您想先看什么？", "There are lots of products in our showroom. What would you like to see first?", "Phòng trưng bày có nhiều sản phẩm. Anh/chị muốn xem gì trước?"],
              ["好的，电风扇在这边。", "Sure, the fans are over here.", "Được, quạt điện ở bên này."],
              [
                ["我想先看看电风扇。", "I'd like to see the fans first.", "Tôi muốn xem quạt điện trước."],
                ["请问台灯在哪儿？", "Where are the desk lamps?", "Cho hỏi đèn bàn ở đâu ạ?"],
              ],
            ],
            [
              ["这些是我们工厂的证书。您有什么问题可以问我。", "These are our factory's certificates. Ask me anything.", "Đây là các giấy chứng nhận của nhà máy. Có gì cứ hỏi tôi."],
              ["我们工厂做了十五年了。", "Our factory has been running for fifteen years.", "Nhà máy chúng tôi làm được mười lăm năm rồi."],
              [
                ["谢谢。你们工厂做了多少年了？", "Thanks. How many years has your factory been running?", "Cảm ơn. Nhà máy làm được bao nhiêu năm rồi ạ?"],
                ["好的，我们想多了解你们的工厂。", "Sure, we'd like to know more about your factory.", "Vâng, chúng tôi muốn hiểu thêm về nhà máy."],
              ],
            ],
            [
              ["陈经理在和王总打电话，您先跟我看看展厅吧。", "Manager Chen is on the phone with Mr Wang; look around the showroom with me first.", "Trưởng phòng Trần đang gọi cho Vương tổng, anh/chị xem phòng trưng bày với tôi trước nhé."],
              ["这边请，我给您介绍。", "This way, let me show you.", "Mời đi lối này, tôi giới thiệu."],
              [
                ["好的，麻烦您了。", "Sure, thank you for your trouble.", "Vâng, phiền chị ạ."],
                ["好啊，这些产品都是你们做的吗？", "Sure. Did you make all these products?", "Vâng, những sản phẩm này đều do nhà máy làm à?"],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["介绍公司与业务", "Introducing their company", "Giới thiệu công ty và hoạt động"],
        bg: "dongguan_factory_showroom",
        npc: WANG,
        hot: ["certs", "catalog", "sign"],
        vocab: ["介绍", "公司", "越南", "合作", "名片", "认识", "客户"],
        mood: "welcoming",
        note: ["我们来自越南，主要采购家用电器 introduces the company in one clear line.", "我们来自越南，主要采购家用电器 giới thiệu công ty trong một câu rõ ràng."],
        t: [
          [
            [
              ["你好你好，我是王总。这是我的名片。你们公司主要做什么？", "Hello, I'm Wang, the boss. Here's my card. What does your company mainly do?", "Chào cháu, tôi là Vương tổng. Đây là danh thiếp của tôi. Công ty các cháu chủ yếu làm gì?"],
              ["好，越南市场我们很感兴趣，希望以后有机会合作。", "Good, we're very interested in the Vietnamese market. I hope we can work together.", "Tốt, thị trường Việt Nam chúng tôi rất quan tâm, mong sau này có cơ hội hợp tác."],
              [
                ["王总好，这是我的名片。我们来自越南，主要采购家用电器。", "Hello Mr Wang, here's my card. We're from Vietnam and mainly buy household appliances.", "Chào Vương tổng, đây là danh thiếp của tôi. Chúng tôi đến từ Việt Nam, chủ yếu thu mua đồ gia dụng."],
                ["我们是越南的贸易公司，客户很多是商店。", "We're a Vietnamese trading company; many of our customers are shops.", "Chúng tôi là công ty thương mại ở Việt Nam, nhiều khách hàng là cửa hàng."],
              ],
            ],
            [
              ["欢迎你们！我先介绍一下，我们工厂做电风扇、台灯和电水壶。你们呢？", "Welcome! Let me introduce us: we make fans, desk lamps and kettles. And you?", "Chào mừng! Tôi giới thiệu trước, nhà máy làm quạt, đèn bàn và ấm điện. Còn các cháu?"],
              ["很好，那我们的产品很适合你们。", "Great, then our products suit you well.", "Tốt lắm, vậy sản phẩm của chúng tôi rất hợp với các cháu."],
              [
                ["我们公司在胡志明市，主要卖家用电器。", "Our company is in Ho Chi Minh City and mainly sells household appliances.", "Công ty chúng tôi ở TP.HCM, chủ yếu bán đồ gia dụng."],
                ["我们是做家电贸易的，很高兴认识您。", "We trade in appliances. Very nice to meet you.", "Chúng tôi làm thương mại đồ điện, rất vui được biết ông."],
              ],
            ],
            [
              ["陈经理跟我说过你们。小林，你给我介绍一下你们公司吧。", "Manager Chen told me about you. Xiao Lin, tell me about your company.", "Trưởng phòng Trần có kể về các cháu. Tiểu Lâm, cháu giới thiệu công ty đi."],
              ["介绍得很清楚。客户需要什么，我们都可以谈。", "Very clear. Whatever your customers need, we can talk.", "Giới thiệu rõ ràng lắm. Khách cần gì, chúng ta đều bàn được."],
              [
                ["我们公司在越南，客户是商店和超市，主要买小家电。", "We're in Vietnam; our customers are shops and supermarkets, mostly buying small appliances.", "Công ty ở Việt Nam, khách là cửa hàng và siêu thị, chủ yếu mua đồ điện nhỏ."],
                ["我们是贸易公司，这是我的名片。", "We're a trading company; here's my card.", "Chúng tôi là công ty thương mại, đây là danh thiếp của tôi."],
              ],
            ],
          ],
          [
            [
              ["你们这次来，最想了解什么产品？", "What products do you most want to learn about this time?", "Lần này các cháu đến, muốn tìm hiểu sản phẩm nào nhất?"],
              ["没问题，一会儿我带你们看。", "No problem, I'll show you in a moment.", "Không vấn đề, lát nữa tôi dẫn đi xem."],
              [
                ["我们最想了解小电风扇和台灯。", "Most of all small fans and desk lamps.", "Chúng tôi muốn tìm hiểu nhất là quạt nhỏ và đèn bàn."],
                ["电风扇，越南天气很热，客户很需要。", "Fans: Vietnam is hot and customers really need them.", "Quạt điện, Việt Nam nóng, khách rất cần."],
              ],
            ],
            [
              ["你们的客户喜欢什么样的产品？", "What kind of products do your customers like?", "Khách của các cháu thích sản phẩm thế nào?"],
              ["明白了，我们有几款很合适。", "I see, we have a few models that fit.", "Hiểu rồi, chúng tôi có mấy mẫu rất hợp."],
              [
                ["他们喜欢小一点、好用、不太贵的。", "They like smaller, practical, not-too-expensive ones.", "Họ thích loại nhỏ, dễ dùng, không đắt lắm."],
                ["客户住在小公寓，所以要小的产品。", "Customers live in small apartments, so small products.", "Khách sống ở căn hộ nhỏ nên cần sản phẩm nhỏ."],
              ],
            ],
            [
              ["陈经理说你是他的新助手。你在公司做什么工作？", "Manager Chen says you're his new assistant. What do you do at the company?", "Trưởng phòng Trần nói cháu là trợ lý mới. Cháu làm công việc gì ở công ty?"],
              ["年轻人好好学，以后我们常见面。", "Learn well, young one. We'll meet often.", "Người trẻ chịu khó học nhé, sau này gặp nhau thường xuyên."],
              [
                ["我帮陈经理找产品，也跟工厂联系。", "I help Manager Chen find products and keep in touch with factories.", "Tôi giúp trưởng phòng Trần tìm sản phẩm, cũng liên hệ với nhà máy."],
                ["我做采购，刚开始工作。", "I'm in purchasing; I've just started.", "Tôi làm thu mua, mới bắt đầu đi làm."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["了解工厂主打产品", "Talking about products", "Tìm hiểu sản phẩm chủ lực"],
        bg: "dongguan_factory_showroom",
        npc: WANG,
        hot: ["fan", "lamp", "kettle"],
        vocab: ["产品", "电风扇", "台灯", "电水壶", "销售", "喜欢", "种类"],
        mood: "explaining",
        note: ["哪种卖得最好 asks for real sales data, a buyer's best first question.", "哪种卖得最好 hỏi về số liệu bán thật, câu hỏi đầu tiên tốt nhất của người mua."],
        t: [
          [
            [
              ["这是我们的主打产品：电风扇、台灯、电水壶。你们喜欢哪种？", "These are our main products: fans, desk lamps and kettles. Which do you like?", "Đây là sản phẩm chủ lực: quạt, đèn bàn, ấm điện. Các cháu thích loại nào?"],
              ["这款小电风扇卖得最好，很多客户买。", "This small fan sells best; lots of customers buy it.", "Mẫu quạt nhỏ này bán chạy nhất, rất nhiều khách mua."],
              [
                ["我喜欢这个小电风扇。哪种卖得最好？", "I like this small fan. Which sells best?", "Tôi thích cái quạt nhỏ này. Loại nào bán chạy nhất ạ?"],
                ["台灯也很好看，有几种颜色？", "The lamps look nice too. How many colours?", "Đèn bàn cũng đẹp, có mấy màu ạ?"],
              ],
            ],
            [
              ["电风扇我们有十几个种类，大的小的都有。", "We have a dozen kinds of fans, big and small.", "Quạt chúng tôi có hơn chục loại, to nhỏ đều có."],
              ["小的这款很适合公寓。", "This small one suits apartments.", "Mẫu nhỏ này rất hợp căn hộ."],
              [
                ["我们想看小的，放在桌子上的。", "We'd like to see small ones, for desks.", "Chúng tôi muốn xem loại nhỏ, để trên bàn."],
                ["这么多种类！哪个最适合小房间？", "So many! Which suits small rooms best?", "Nhiều loại thế! Loại nào hợp phòng nhỏ nhất ạ?"],
              ],
            ],
            [
              ["你试试这个台灯，开一下。怎么样？", "Try this lamp, switch it on. How is it?", "Cháu thử cái đèn này, bật lên xem. Thế nào?"],
              ["对，这款在国内销售也很好。", "Right, it sells well in China too.", "Đúng, mẫu này bán trong nước cũng rất tốt."],
              [
                ["很亮，也很轻。客户一定喜欢。", "Very bright and light. Customers will love it.", "Rất sáng, cũng nhẹ. Khách chắc chắn thích."],
                ["不错！这个台灯卖得好吗？", "Not bad! Does this lamp sell well?", "Được đấy! Đèn này bán chạy không ạ?"],
              ],
            ],
          ],
          [
            [
              ["电水壶在越南好卖吗？", "Do electric kettles sell well in Vietnam?", "Ấm điện ở Việt Nam có dễ bán không?"],
              ["好，那下次可以一起看看。", "OK, we can look at them together next time.", "Được, lần sau mình cùng xem."],
              [
                ["也不错，但是我们这次先看电风扇。", "Not bad, but this time we'll look at fans first.", "Cũng được, nhưng lần này chúng tôi xem quạt trước."],
                ["很多人用，以后我们可能也买。", "Lots of people use them; we might buy later.", "Nhiều người dùng, sau này có thể chúng tôi cũng mua."],
              ],
            ],
            [
              ["这几款产品，你最喜欢哪一个？", "Of these models, which do you like best?", "Mấy mẫu này cháu thích cái nào nhất?"],
              ["眼光不错！这款也是我最喜欢的。", "Good eye! That's my favourite too.", "Mắt nhìn tốt đấy! Mẫu này cũng là mẫu tôi thích nhất."],
              [
                ["我最喜欢白色的小电风扇。", "The small white fan.", "Tôi thích nhất cái quạt nhỏ màu trắng."],
                ["我喜欢这个台灯，又小又亮。", "This lamp: small and bright.", "Tôi thích cái đèn này, vừa nhỏ vừa sáng."],
              ],
            ],
            [
              ["你们可以拍照，也可以拿一本产品目录。", "You can take photos, and take a catalog too.", "Các cháu có thể chụp ảnh, cũng có thể lấy một cuốn catalogue."],
              ["拿吧，目录里有所有型号。", "Take one, all the models are in it.", "Cứ lấy, trong catalogue có tất cả các mẫu."],
              [
                ["谢谢，我拿一本目录。", "Thanks, I'll take a catalog.", "Cảm ơn, tôi lấy một cuốn catalogue."],
                ["好的，我拍几张照片给公司看。", "OK, I'll take a few photos for the company.", "Vâng, tôi chụp mấy tấm gửi công ty xem."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["询问价格与订单数量", "Asking about prices", "Hỏi giá và số lượng đặt hàng"],
        bg: "dongguan_conference_room",
        npc: WANG,
        hot: ["quote", "sample", "tea"],
        vocab: ["价格", "多少钱", "数量", "便宜", "贵", "多少", "订单"],
        note: ["多少钱一台 + a quantity question is how buyers ask: price depends on volume.", "多少钱一台 kèm câu hỏi số lượng: giá phụ thuộc vào số lượng."],
        t: [
          [
            [
              ["来，喝杯茶。电风扇的价格，你们想先了解哪个型号？", "Have some tea. On fan prices, which model do you want to know about first?", "Nào, uống trà đi. Về giá quạt, các cháu muốn hỏi mẫu nào trước?"],
              ["这款六十多块一台，数量多一点可以便宜一点。", "This one is about sixty yuan each; a bit cheaper if you order more.", "Mẫu này hơn sáu mươi tệ một cái, đặt nhiều thì rẻ hơn."],
              [
                ["这个小电风扇，多少钱一台？", "How much is this small fan per unit?", "Cái quạt nhỏ này bao nhiêu tiền một cái ạ?"],
                ["白色这款多少钱？买多少台便宜一点？", "How much is the white one? How many for a discount?", "Mẫu trắng này bao nhiêu? Mua bao nhiêu thì rẻ hơn?"],
              ],
            ],
            [
              ["价格要看型号和数量。你们一次大概要多少台？", "Price depends on model and quantity. How many units at a time, roughly?", "Giá tùy mẫu và số lượng. Mỗi lần các cháu cần khoảng bao nhiêu cái?"],
              ["好，那我们先按小订单给你们报个价。", "OK, we'll quote you for a small order first.", "Được, vậy chúng tôi báo giá đơn nhỏ trước."],
              [
                ["我们刚开始，数量不太多，几百台可以吗？", "We're just starting; not many. Is a few hundred OK?", "Chúng tôi mới bắt đầu, số lượng không nhiều, vài trăm cái được không ạ?"],
                ["还不知道，先问问小订单多少钱。", "Not sure yet; first, how much for a small order?", "Chưa biết ạ, hỏi trước đơn nhỏ thì bao nhiêu."],
              ],
            ],
            [
              ["这个样品你们觉得怎么样？价格方面有什么问题吗？", "What do you think of this sample? Any questions on price?", "Mẫu này các cháu thấy thế nào? Về giá có câu hỏi gì không?"],
              ["一千台以上价格会便宜不少。", "Over a thousand units the price drops quite a bit.", "Trên một nghìn cái thì giá rẻ hơn khá nhiều."],
              [
                ["样品很好。买得多，价格会便宜吗？", "The sample is good. Is it cheaper if we buy more?", "Mẫu tốt lắm. Mua nhiều thì giá có rẻ hơn không ạ?"],
                ["有点贵，订单大一点可以便宜吗？", "A bit pricey; cheaper with a bigger order?", "Hơi đắt, đơn lớn hơn có rẻ hơn không ạ?"],
              ],
            ],
          ],
          [
            [
              ["小订单也可以做，但是价格会贵一点。你们能接受吗？", "We can do small orders, but the price is a bit higher. Is that acceptable?", "Đơn nhỏ cũng làm được, nhưng giá đắt hơn một chút. Các cháu chấp nhận được không?"],
              ["好，那我让刘小姐给你们做报价单。", "Fine, I'll have Ms Liu prepare a quotation for you.", "Được, tôi bảo cô Lưu làm bảng báo giá cho các cháu."],
              [
                ["可以，我们回去跟公司商量一下。", "Yes, we'll discuss it back at the company.", "Được ạ, chúng tôi về bàn với công ty."],
                ["贵一点没关系，质量要好。", "A bit more is fine, as long as the quality is good.", "Đắt hơn chút không sao, chất lượng phải tốt."],
              ],
            ],
            [
              ["价格我们写在报价单上，你们回去看看。", "We'll put the prices on a quotation for you to review back home.", "Giá chúng tôi ghi trong bảng báo giá, các cháu về xem."],
              ["没问题，有问题随时问刘小姐。", "No problem; ask Ms Liu anytime.", "Không sao, có gì cứ hỏi cô Lưu."],
              [
                ["好的，谢谢王总！我们看完再联系您。", "Great, thank you! We'll contact you after reviewing it.", "Vâng, cảm ơn Vương tổng! Xem xong chúng tôi liên hệ ông."],
                ["谢谢，报价单可以发邮件吗？", "Thanks. Can the quotation be emailed?", "Cảm ơn, bảng báo giá gửi email được không ạ?"],
              ],
            ],
            [
              ["你们觉得我们的价格贵不贵？", "Do you think our prices are expensive?", "Các cháu thấy giá của chúng tôi có đắt không?"],
              ["哈哈，做生意就是要多比较。", "Ha, comparing is part of business.", "Haha, làm ăn thì phải so sánh nhiều."],
              [
                ["不太贵，但是我们要比较一下。", "Not too bad, but we need to compare.", "Không đắt lắm, nhưng chúng tôi cần so sánh."],
                ["还可以，如果数量多一点更好。", "Reasonable; better with bigger volumes.", "Cũng được, nếu số lượng nhiều hơn thì tốt hơn."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["第一次参观生产车间", "A first look inside the factory", "Lần đầu tham quan xưởng sản xuất"],
    summary: ["Safety badges, the marked aisle and a whole fan put together on the line: 黄师傅 assembles the motor, blades, housing and base, 张主管 shows the power-on test and the warehouse, and 王总 sees the visitors off.", "Thẻ an toàn, lối đi có vạch kẻ và cả chiếc quạt được lắp trên dây chuyền: 黄师傅 lắp động cơ, cánh, vỏ và đế, 张主管 cho xem thử điện và kho hàng, 王总 tiễn khách."],
    events: [
      {
        id: "e1",
        title: ["穿戴安全装备进入车间", "Entering the workshop", "Mặc đồ bảo hộ vào xưởng"],
        bg: "dongguan_assembly_workshop",
        npc: LIU,
        hot: ["banner", "aisle", "line"],
        vocab: ["车间", "工人", "安全", "工作", "机器", "生产", "这里"],
        note: ["这里可以拍照吗 shows respect for the factory's photo rules.", "这里可以拍照吗 thể hiện sự tôn trọng quy định chụp ảnh của nhà máy."],
        t: [
          [
            [
              ["进车间以前，请戴好参观证，走黄线里面。机器很多，要注意安全。", "Before entering, wear your badge and walk inside the yellow lines. Lots of machines: be careful.", "Trước khi vào xưởng, đeo thẻ tham quan, đi trong vạch vàng. Nhiều máy móc, chú ý an toàn."],
              ["对，有的地方不能拍照，我会告诉您。", "Right, some areas are no-photo; I'll tell you.", "Đúng, có chỗ không được chụp ảnh, tôi sẽ báo."],
              [
                ["好的，我们走黄线里面。这里可以拍照吗？", "OK, we'll stay inside the yellow lines. Can we take photos here?", "Vâng, chúng tôi đi trong vạch vàng. Ở đây chụp ảnh được không?"],
                ["明白了，安全第一。", "Understood, safety first.", "Hiểu rồi, an toàn là trên hết."],
              ],
            ],
            [
              ["这是我们的组装车间。请跟着我，不要碰机器。", "This is our assembly workshop. Please follow me and don't touch the machines.", "Đây là xưởng lắp ráp. Mời đi theo tôi, đừng chạm vào máy."],
              ["每天有一百多个工人在这里工作。", "Over a hundred workers work here every day.", "Mỗi ngày có hơn một trăm công nhân làm việc ở đây."],
              [
                ["好的。这里有多少工人？", "OK. How many workers are there here?", "Vâng. Ở đây có bao nhiêu công nhân ạ?"],
                ["知道了，我跟着您走。", "Got it, I'll follow you.", "Biết rồi, tôi đi theo chị."],
              ],
            ],
            [
              ["车间里声音比较大，有问题可以大声问。先戴上参观证吧。", "It's quite loud in the workshop; ask loudly if you have questions. Put your badge on first.", "Trong xưởng khá ồn, có gì cứ hỏi to. Đeo thẻ tham quan vào trước đã."],
              ["没问题，这边请。", "Sure, this way.", "Không sao, mời đi lối này."],
              [
                ["戴好了。我们可以进去看看生产吗？", "Done. Can we go in and watch production?", "Đeo rồi. Chúng tôi vào xem sản xuất được không?"],
                ["好的，这里的机器真大！", "OK. These machines are huge!", "Vâng, máy ở đây to thật!"],
              ],
            ],
          ],
          [
            [
              ["这条是电风扇的生产线。你看，工人们分工很清楚。", "This is the fan assembly line. See how clearly the work is divided.", "Đây là dây chuyền quạt điện. Anh/chị xem, công nhân phân công rất rõ."],
              ["对，一个工人只做一步。", "Right, each worker does one step.", "Đúng, mỗi công nhân chỉ làm một bước."],
              [
                ["每个工人做不同的工作吗？", "Does each worker do a different job?", "Mỗi công nhân làm việc khác nhau à?"],
                ["生产线好长，一天生产多少台？", "Long line! How many a day?", "Dây chuyền dài thật, một ngày sản xuất bao nhiêu cái?"],
              ],
            ],
            [
              ["那台大机器是注塑机，做风扇的外壳。", "That big machine is the injection-moulding machine; it makes fan housings.", "Cái máy to kia là máy ép nhựa, làm vỏ quạt."],
              ["一会儿黄师傅给你们看看。", "黄师傅 will show you shortly.", "Lát nữa thầy Hoàng cho các anh/chị xem."],
              [
                ["外壳也是你们自己生产的吗？", "Do you make the housings yourselves too?", "Vỏ cũng do nhà máy tự sản xuất à?"],
                ["这台机器很厉害，我想看看。", "Impressive machine. I'd like to see it work.", "Máy này giỏi thật, tôi muốn xem."],
              ],
            ],
            [
              ["车间里每个地方都有安全标志。您看到了吗？", "Every area here has safety signs. Did you notice?", "Trong xưởng chỗ nào cũng có biển an toàn. Anh/chị thấy chưa?"],
              ["对，安全通道一定不能放东西。", "Right, nothing may ever block the safety aisle.", "Đúng, lối đi an toàn tuyệt đối không được để đồ."],
              [
                ["看到了，地上的黄线是安全通道吧？", "Yes. The yellow lines on the floor are the safety aisle, right?", "Thấy rồi, vạch vàng dưới sàn là lối đi an toàn phải không?"],
                ["看到了，“安全第一”很重要。", "Yes, 'Safety first' matters.", "Thấy rồi, 'an toàn là trên hết' rất quan trọng."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["观看电风扇组装流程", "Watching electric fan assembly", "Xem quy trình lắp ráp quạt"],
        bg: "dongguan_assembly_workshop",
        npc: HUANG,
        hot: ["motor", "blades", "housing", "base"],
        vocab: ["电机", "风扇叶片", "外壳", "底座", "安装", "零件"],
        mood: "explaining",
        prop: { type: "fan_component_inspector", prompt: ["Watch 黄师傅 and tap the four parts in the order he fits them: base, motor, blades, housing.", "Xem thầy Hoàng lắp và bấm bốn bộ phận theo đúng thứ tự: đế, động cơ, cánh quạt, vỏ."], goal: { mode: "parts" } },
        note: ["先……再……最后 tells a process step by step.", "先……再……最后 kể một quy trình từng bước."],
        t: [
          [
            [
              ["我给你们装一台。你们看好了，零件是一个一个装上去的。顺序记住了吗？", "I'll put one together. Watch: the parts go on one by one. Did you catch the order?", "Tôi lắp một cái cho xem. Nhìn kỹ nhé, linh kiện lắp từng cái một. Nhớ thứ tự chưa?"],
              ["对了！先装底座，最后装外壳。", "That's right! Base first, housing last.", "Đúng rồi! Lắp đế trước, vỏ lắp sau cùng."],
              [
                ["记住了，顺序是{dish}。", "Got it: the order is {dish}.", "Nhớ rồi, thứ tự là {dish}."],
                ["先装电机，再装外壳吧？", "Motor first, then the housing?", "Lắp động cơ trước rồi lắp vỏ à?"],
              ],
            ],
            [
              ["这是电机，这是风扇叶片。你知道先装哪个零件吗？", "This is the motor, these are the blades. Know which part goes on first?", "Đây là động cơ, đây là cánh quạt. Biết lắp linh kiện nào trước không?"],
              ["没错，底座要先放稳。", "Exactly, the base has to sit steady first.", "Đúng vậy, đế phải đặt vững trước."],
              [
                ["先装底座，再装电机和风扇叶片，最后装外壳。", "Base first, then the motor and blades, housing last.", "Lắp đế trước, rồi động cơ và cánh quạt, cuối cùng là vỏ."],
                ["我猜先装底座，对吗？", "I guess the base first, right?", "Tôi đoán là lắp đế trước, đúng không?"],
              ],
            ],
            [
              ["一台电风扇有很多零件，我装得很快，你们看清楚了吗？", "A fan has lots of parts and I'm quick. Did you see clearly?", "Một cái quạt nhiều linh kiện, tôi lắp nhanh, các cháu nhìn rõ không?"],
              ["好眼力！干了二十年，手就快了。", "Sharp eyes! Twenty years on the job makes you quick.", "Tinh mắt đấy! Làm hai mươi năm thì tay nhanh thôi."],
              [
                ["看清楚了：底座、电机、叶片，最后是外壳。", "Yes: base, motor, blades, then the housing.", "Rõ rồi: đế, động cơ, cánh, cuối cùng là vỏ."],
                ["您装得真快！最后一个是外壳吧？", "You're so fast! The last one is the housing, right?", "Thầy lắp nhanh thật! Cái cuối là vỏ phải không ạ?"],
              ],
            ],
          ],
          [
            [
              ["装一台要三分钟。哪个零件最重要，你知道吗？", "One takes three minutes. Know which part matters most?", "Lắp một cái mất ba phút. Cháu biết linh kiện nào quan trọng nhất không?"],
              ["对，电机不好，风扇就不转。", "Right, a bad motor and the fan won't turn.", "Đúng, động cơ không tốt thì quạt không quay."],
              [
                ["是电机吧？电风扇靠它转。", "The motor? The fan turns because of it.", "Là động cơ ạ? Quạt nhờ nó mà quay."],
                ["我觉得是电机，对吗？", "I think the motor. Right?", "Cháu nghĩ là động cơ, đúng không ạ?"],
              ],
            ],
            [
              ["这些零件都是我们自己做的，只有电机是买的。", "We make all these parts ourselves; only the motor is bought in.", "Mấy linh kiện này đều tự làm, chỉ có động cơ là mua ngoài."],
              ["是别的工厂做的，质量我们都检查。", "Another factory makes them; we check the quality.", "Nhà máy khác làm, chất lượng chúng tôi đều kiểm tra."],
              [
                ["电机是哪儿买的？", "Where do you buy the motors?", "Động cơ mua ở đâu ạ?"],
                ["原来电机是买的，我记下来。", "So motors are bought in; I'll note that.", "Hóa ra động cơ là mua ngoài, cháu ghi lại."],
              ],
            ],
            [
              ["你要不要试试装一个风扇叶片？小心一点。", "Want to try fitting a blade? Careful.", "Cháu có muốn thử lắp cánh quạt không? Cẩn thận nhé."],
              ["不错不错，第一次就装得很好。", "Not bad at all, well fitted on your first try.", "Được lắm, lần đầu mà lắp tốt đấy."],
              [
                ["好啊！是这样装上去吗？", "Sure! Like this?", "Vâng! Lắp thế này phải không ạ?"],
                ["我试试，谢谢黄师傅！", "I'll try, thank you!", "Cháu thử ạ, cảm ơn thầy Hoàng!"],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["观看成品通电测试", "Seeing a product test", "Xem thử điện thành phẩm"],
        bg: "dongguan_qc_testing_lab",
        npc: ZHANG,
        hot: ["sample", "tester", "meter"],
        vocab: ["测试", "检查", "开", "关", "声音", "正常", "工作"],
        note: ["声音正常吗 asks the one thing a fan buyer cares about most.", "声音正常吗 hỏi điều người mua quạt quan tâm nhất."],
        t: [
          [
            [
              ["每台电风扇包装以前都要测试。我开一下，你听听声音。", "Every fan is tested before packing. I'll switch it on; listen to the sound.", "Mỗi cái quạt trước khi đóng gói đều phải thử. Tôi bật lên, anh/chị nghe tiếng."],
              ["对，声音正常，转得也很稳。", "Yes, the sound is normal and it turns smoothly.", "Đúng, tiếng bình thường, quay cũng rất êm."],
              [
                ["声音很小。这是正常的吗？", "It's very quiet. Is that normal?", "Tiếng rất nhỏ. Thế là bình thường à?"],
                ["转得很快，风很大！", "It spins fast, lots of wind!", "Quay nhanh, gió mạnh quá!"],
              ],
            ],
            [
              ["测试的时候，我们检查开关、风力和声音。", "In the test we check the switch, airflow and sound.", "Khi thử, chúng tôi kiểm tra công tắc, sức gió và tiếng."],
              ["对，三个档都要试。", "Yes, all three speeds are tested.", "Đúng, ba số đều phải thử."],
              [
                ["开关也要检查吗？开、关都试？", "The switch too? On and off both?", "Công tắc cũng kiểm tra à? Bật tắt đều thử?"],
                ["每一台都测试吗？", "Is every single one tested?", "Cái nào cũng thử à?"],
              ],
            ],
            [
              ["这台已经测试好了，工作正常。你想自己开开看吗？", "This one's tested and works fine. Want to switch it on yourself?", "Cái này thử xong rồi, hoạt động bình thường. Anh/chị muốn tự bật thử không?"],
              ["对，这台是合格的。", "Right, this one passes.", "Đúng, cái này đạt."],
              [
                ["好！开了……声音正常，风也很大。", "Sure! On... sound's normal, good airflow.", "Vâng! Bật rồi… tiếng bình thường, gió cũng mạnh."],
                ["好啊，我开一下，再关一下。", "OK, I'll switch it on and off.", "Vâng, tôi bật rồi tắt thử."],
              ],
            ],
          ],
          [
            [
              ["如果声音不正常，这台就不能包装，要拿回去检查。", "If the sound isn't normal, it can't be packed; it goes back for checking.", "Nếu tiếng không bình thường thì không được đóng gói, phải mang về kiểm tra."],
              ["对，有问题的都放在这个红箱子里。", "Right, problem units go in this red bin.", "Đúng, cái nào có vấn đề đều để vào thùng đỏ này."],
              [
                ["明白了，有问题的不能出工厂。", "I see, faulty ones never leave the factory.", "Hiểu rồi, hàng có vấn đề không được ra khỏi nhà máy."],
                ["那有问题的放在哪儿？", "Where do the faulty ones go?", "Vậy cái có vấn đề để đâu ạ?"],
              ],
            ],
            [
              ["一天测试好几百台，很忙的。", "We test several hundred a day. Very busy.", "Một ngày thử mấy trăm cái, bận lắm."],
              ["是的，我们有十个人做测试。", "Yes, ten people do testing.", "Đúng, có mười người làm kiểm thử."],
              [
                ["这么多！测试的人多吗？", "That many! Are there many testers?", "Nhiều thế! Người làm kiểm thử có đông không?"],
                ["辛苦了，测试很重要。", "Hard work. Testing matters.", "Vất vả quá, kiểm thử rất quan trọng."],
              ],
            ],
            [
              ["你们越南的客户最关心什么？", "What do your Vietnamese customers care about most?", "Khách Việt Nam quan tâm điều gì nhất?"],
              ["好，那我们测试的时候会多注意。", "OK, we'll pay extra attention in testing.", "Được, khi thử chúng tôi sẽ chú ý hơn."],
              [
                ["声音要小，晚上睡觉也能开。", "It must be quiet enough to run at night while sleeping.", "Tiếng phải nhỏ, buổi tối ngủ cũng bật được."],
                ["他们要风大、声音小。", "Strong wind and low noise.", "Họ cần gió mạnh mà tiếng nhỏ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["参观成品仓库", "Visiting the warehouse", "Tham quan kho thành phẩm"],
        bg: "dongguan_warehouse_loading",
        npc: ZHANG,
        hot: ["cartons", "racks", "forklift"],
        vocab: ["仓库", "纸箱", "包装", "货物", "准备", "发货"],
        note: ["一个纸箱放几台 asks the packing detail that matters for shipping.", "一个纸箱放几台 hỏi chi tiết đóng gói quan trọng cho vận chuyển."],
        t: [
          [
            [
              ["这里是成品仓库。包装好的电风扇都放在这些纸箱里。", "This is the finished-goods warehouse. Packed fans go in these cartons.", "Đây là kho thành phẩm. Quạt đóng gói xong đều để trong mấy thùng carton này."],
              ["六台一箱，外面有型号和数量。", "Six per carton; model and quantity are on the outside.", "Sáu cái một thùng, bên ngoài có mẫu mã và số lượng."],
              [
                ["一个纸箱放几台？", "How many units per carton?", "Một thùng để mấy cái ạ?"],
                ["纸箱上写着什么？", "What's written on the cartons?", "Trên thùng ghi gì vậy ạ?"],
              ],
            ],
            [
              ["这些货物明天发货，有的去马来西亚，有的去泰国。", "These goods ship tomorrow, some to Malaysia, some to Thailand.", "Hàng này mai gửi đi, có cái đi Malaysia, có cái đi Thái Lan."],
              ["对，以后你们的货也从这里出去。", "Yes, your goods will go out from here one day too.", "Đúng, sau này hàng của các anh/chị cũng xuất từ đây."],
              [
                ["你们的产品卖到很多国家啊！", "Your products sell to lots of countries!", "Sản phẩm của nhà máy bán sang nhiều nước quá!"],
                ["发去越南也是从这里吗？", "Do shipments to Vietnam go from here too?", "Gửi đi Việt Nam cũng từ đây à?"],
              ],
            ],
            [
              ["仓库里的东西都准备发货了。你看包装怎么样？", "Everything here is ready to ship. What do you think of the packaging?", "Hàng trong kho đều sắp gửi đi. Anh/chị thấy bao bì thế nào?"],
              ["谢谢，包装我们很注意。", "Thanks, we're careful with packaging.", "Cảm ơn, bao bì chúng tôi rất chú ý."],
              [
                ["纸箱很结实，包装很好。", "The cartons are sturdy; good packaging.", "Thùng rất chắc, đóng gói tốt."],
                ["包装不错，里面有泡沫吗？", "Nice packaging. Is there foam inside?", "Bao bì được đấy, bên trong có xốp không?"],
              ],
            ],
          ],
          [
            [
              ["叉车一次可以搬很多箱。你们以后一次要多少货？", "A forklift moves many cartons at once. How much will you order at a time?", "Xe nâng một lần chuyển được nhiều thùng. Sau này mỗi lần các anh/chị cần bao nhiêu hàng?"],
              ["好，先少一点也没问题。", "OK, starting small is fine.", "Được, ít trước cũng không sao."],
              [
                ["我们要先回去问问陈经理。", "We'll need to ask Manager Chen back home first.", "Chúng tôi phải về hỏi trưởng phòng Trần trước."],
                ["刚开始不会很多，可能几百台。", "Not many at first, maybe a few hundred.", "Lúc đầu không nhiều đâu, có thể vài trăm cái."],
              ],
            ],
            [
              ["仓库很大吧？这里可以放两万台电风扇。", "Big warehouse, isn't it? It holds twenty thousand fans.", "Kho to nhỉ? Ở đây chứa được hai vạn cái quạt."],
              ["对，夏天以前最忙。", "Yes, it's busiest before summer.", "Đúng, trước mùa hè là bận nhất."],
              [
                ["两万台！夏天一定很忙。", "Twenty thousand! Summer must be busy.", "Hai vạn cái! Mùa hè chắc bận lắm."],
                ["真大！货物多的时候放得下吗？", "Huge! Does it all fit at peak times?", "To thật! Lúc nhiều hàng có để vừa không?"],
              ],
            ],
            [
              ["发货以前我们还要再检查一次数量。", "Before shipping we check the quantity once more.", "Trước khi gửi hàng chúng tôi còn kiểm số lượng một lần nữa."],
              ["对，数量错了客户会不高兴。", "Yes, customers get upset if the count is wrong.", "Đúng, sai số lượng là khách không vui."],
              [
                ["这样很好，数量不能错。", "That's good; the count must be right.", "Như vậy tốt lắm, số lượng không được sai."],
                ["检查两次，真仔细。", "Checking twice, very careful.", "Kiểm tra hai lần, cẩn thận thật."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["结束首次工厂参观", "Ending the first visit", "Kết thúc chuyến tham quan đầu tiên"],
        bg: "dongguan_factory_showroom",
        npc: WANG,
        hot: ["shelf", "catalog", "certs"],
        vocab: ["谢谢", "参观", "照片", "下次", "再见", "合作"],
        mood: "happy_delighted",
        note: ["谢谢……希望以后有机会合作 closes a first visit politely and keeps the door open.", "谢谢……希望以后有机会合作 khép lại chuyến thăm lịch sự và mở đường hợp tác."],
        t: [
          [
            [
              ["今天参观得怎么样？有什么问题都可以问。", "How was today's visit? Ask me anything.", "Hôm nay tham quan thế nào? Có gì cứ hỏi."],
              ["我也很高兴。下次来，我们谈得更具体一点。", "I'm glad too. Next time we'll go into more detail.", "Tôi cũng rất vui. Lần sau đến, mình bàn cụ thể hơn."],
              [
                ["谢谢王总！今天学到很多，希望以后有机会合作。", "Thank you! I learned a lot today; I hope we can work together.", "Cảm ơn Vương tổng! Hôm nay học được nhiều, mong sau này có cơ hội hợp tác."],
                ["参观很有意思，您的工厂很大。", "The visit was fascinating; your factory is big.", "Chuyến tham quan rất thú vị, nhà máy của ông rất lớn."],
              ],
            ],
            [
              ["来，我们一起拍张照片吧！", "Come, let's take a photo together!", "Nào, chúng ta chụp chung một tấm ảnh!"],
              ["好，大家看这边，一、二、三！", "Good, everyone look here: one, two, three!", "Được, mọi người nhìn bên này, một, hai, ba!"],
              [
                ["好啊！谢谢您今天带我们参观。", "Sure! Thanks for showing us around today.", "Vâng! Cảm ơn ông hôm nay dẫn chúng tôi tham quan."],
                ["太好了，我站在陈经理旁边。", "Great, I'll stand next to Manager Chen.", "Tuyệt quá, tôi đứng cạnh trưởng phòng Trần."],
              ],
            ],
            [
              ["你们明天回越南了吧？目录和资料都带上了吗？", "You go back to Vietnam tomorrow, right? Got the catalog and documents?", "Mai các cháu về Việt Nam rồi nhỉ? Catalogue và tài liệu mang theo chưa?"],
              ["好，回去有问题就找刘小姐。", "Good. Any questions back home, ask Ms Liu.", "Được, về có gì thì tìm cô Lưu."],
              [
                ["都带上了，谢谢！下次见。", "All packed, thank you! See you next time.", "Mang hết rồi, cảm ơn ông! Hẹn lần sau."],
                ["带了，我还写了很多笔记。", "Yes, and I took lots of notes.", "Mang rồi ạ, tôi còn ghi rất nhiều."],
              ],
            ],
          ],
          [
            [
              ["回去以后，你们打算怎么做？", "What's your plan once you're back?", "Về rồi các cháu định làm gì tiếp?"],
              ["好，我们等你们的消息。", "Good, we'll wait to hear from you.", "Được, chúng tôi chờ tin các cháu."],
              [
                ["我们先看报价单，再给您发产品要求。", "We'll study the quotation first, then send you our requirements.", "Chúng tôi xem bảng báo giá trước, rồi gửi yêu cầu sản phẩm cho ông."],
                ["回去跟公司商量，下个月再联系。", "Discuss with the company and get back to you next month.", "Về bàn với công ty, tháng sau liên hệ lại."],
              ],
            ],
            [
              ["这是我们的新目录，送给你们。", "Here's our new catalog, for you.", "Đây là catalogue mới, tặng các cháu."],
              ["不客气，欢迎再来东莞！", "You're welcome. Come back to Dongguan anytime!", "Không có gì, chào mừng quay lại Đông Quản!"],
              [
                ["谢谢！我们一定好好看。", "Thank you! We'll read it carefully.", "Cảm ơn ông! Chúng tôi nhất định xem kỹ."],
                ["太好了，新产品也在里面吗？", "Great. Are the new products in it?", "Tuyệt quá, sản phẩm mới cũng có trong đó à?"],
              ],
            ],
            [
              ["小林，今天你问的问题都很好。", "Xiao Lin, your questions today were all good.", "Tiểu Lâm, hôm nay cháu hỏi câu nào cũng hay."],
              ["哈哈，年轻人有礼貌，我喜欢。下次见！", "Ha, a polite young person. I like that. See you next time!", "Haha, người trẻ lễ phép, tôi thích. Hẹn lần sau!"],
              [
                ["谢谢王总，我还要多学习。再见！", "Thank you, I still have a lot to learn. Goodbye!", "Cảm ơn Vương tổng, cháu còn phải học nhiều. Tạm biệt!"],
                ["是您介绍得清楚。再见！", "It's because you explained clearly. Goodbye!", "Là do ông giới thiệu rõ ràng. Tạm biệt!"],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
