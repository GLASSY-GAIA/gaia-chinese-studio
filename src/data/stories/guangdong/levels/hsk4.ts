import type { ArcScenes } from "../author";
import { CHEN, LI, LIU, WANG, ZHANG, ZHAO } from "../world";

/**
 * HSK 4 · 深入了解工厂运作与试订单 (months 2–3). Back in Dongguan with a list of requirements:
 * three fan models compared, components explained by 李工, a first talk about 起订量 and the 报价单,
 * a cord that is too short, loose buttons on the revised sample, and an approved second revision
 * carried home to Ho Chi Minh City.
 */
export const GD_HSK4: ArcScenes[] = [
  {
    id: "arc1",
    title: ["再次参观工厂", "Returning for a deeper visit", "Quay lại nhà máy tìm hiểu sâu hơn"],
    summary: ["Several weeks later. 小林 turns the HSK 3 catalog into requirements for compact apartment fans, returns to Dongguan, compares three models with 刘小姐, asks 李工 about components and walks the line with 张主管.", "Vài tuần sau. 小林 biến catalogue lần trước thành yêu cầu cho quạt mini căn hộ, quay lại Đông Quản, so sánh ba mẫu với 刘小姐, hỏi 李工 về linh kiện và đi xem dây chuyền với 张主管."],
    events: [
      {
        id: "e1",
        title: ["整理越南市场产品需求", "Preparing the product requirements", "Soạn yêu cầu sản phẩm cho thị trường Việt Nam"],
        bg: "hcmc_trading_office",
        npc: CHEN,
        hot: ["catalog", "board", "laptop"],
        vocab: ["需求", "型号", "尺寸", "功率", "颜色", "包装", "资料"],
        note: ["Listing 尺寸、功率、颜色和包装 turns impressions into a requirement the factory can quote.", "Liệt kê kích thước, công suất, màu và bao bì biến ấn tượng thành yêu cầu nhà máy báo giá được."],
        t: [
          [
            [
              ["上次从东莞带回来的目录，你整理好了吗？我们要给王总发产品需求。", "Have you sorted the catalogs we brought back from Dongguan last time? We need to send Mr Wang our requirements.", "Mấy cuốn catalogue lần trước mang từ Đông Quản về, em sắp xếp xong chưa? Mình phải gửi yêu cầu sản phẩm cho Vương tổng."],
              ["很清楚。再加一条：包装要有越南语。", "Very clear. Add one more line: the packaging needs Vietnamese.", "Rất rõ ràng. Thêm một dòng: bao bì phải có tiếng Việt."],
              [
                ["整理好了。我列了尺寸、功率、颜色和包装四个问题。", "Done. I've listed four points: size, wattage, colour and packaging.", "Xong rồi ạ. Em liệt kê bốn vấn đề: kích thước, công suất, màu sắc và bao bì."],
                ["整理好了，我选了三个适合公寓的型号。", "Done. I've picked three models that suit apartments.", "Xong rồi ạ, em chọn ba mẫu hợp với căn hộ."],
              ],
            ],
            [
              ["王总在等我们的需求。资料准备得怎么样了？", "Mr Wang is waiting for our requirements. How are the documents coming along?", "Vương tổng đang chờ yêu cầu của mình. Tài liệu chuẩn bị đến đâu rồi?"],
              ["好，功率别太大，公寓的电费也很重要。", "Good. Keep the wattage low; apartment electricity bills matter too.", "Tốt, công suất đừng lớn quá, tiền điện ở căn hộ cũng quan trọng."],
              [
                ["差不多了。型号、尺寸和功率都写清楚了。", "Nearly. Model, size and wattage are all spelled out.", "Gần xong rồi ạ. Mẫu, kích thước và công suất đều ghi rõ."],
                ["我做了一张表，每个型号的颜色和包装都有。", "I made a table with every model's colours and packaging.", "Em làm một bảng, màu và bao bì của từng mẫu đều có."],
              ],
            ],
            [
              ["之前客户说电风扇太大、太吵。这次的需求，你打算怎么写？", "Customers said earlier that the fans were too big and noisy. How will you write the requirements this time?", "Trước đây khách nói quạt to và ồn quá. Lần này em định viết yêu cầu thế nào?"],
              ["对，把客户的话变成具体的要求。", "Right: turn what customers say into concrete requirements.", "Đúng, biến lời khách thành yêu cầu cụ thể."],
              [
                ["尺寸要小，噪音要低，颜色要浅一点。", "Small size, low noise, and lighter colours.", "Kích thước nhỏ, độ ồn thấp, màu nhạt hơn một chút."],
                ["我写了：十二寸、四十瓦以下、白色或者浅灰色。", "I wrote: 12 inches, under 40 W, white or light grey.", "Em ghi: 12 inch, dưới 40 W, màu trắng hoặc xám nhạt."],
              ],
            ],
          ],
          [
            [
              ["这次去东莞，你想重点看哪些型号？", "On this trip to Dongguan, which models do you want to focus on?", "Chuyến Đông Quản lần này em muốn tập trung xem những mẫu nào?"],
              ["好，到时候请刘小姐准备样品。", "Good, we'll ask Ms Liu to prepare samples.", "Được, lúc đó nhờ cô Lưu chuẩn bị mẫu."],
              [
                ["我想重点看三款十二寸的小电风扇。", "Three 12-inch compact fans.", "Em muốn tập trung xem ba mẫu quạt nhỏ 12 inch."],
                ["主要看小型号，再问问能不能定制颜色。", "Mainly the small models, and ask about custom colours.", "Chủ yếu xem mẫu nhỏ, rồi hỏi có đặt màu riêng được không."],
              ],
            ],
            [
              ["包装方面，你觉得越南客户需要什么？", "On packaging, what do you think Vietnamese customers need?", "Về bao bì, em thấy khách Việt cần gì?"],
              ["说得对，这些都写进资料里。", "Right, put all that in the documents.", "Đúng, ghi hết vào tài liệu."],
              [
                ["要有越南语说明书，纸箱也要结实。", "A Vietnamese manual, and sturdy cartons.", "Phải có sách hướng dẫn tiếng Việt, thùng cũng phải chắc."],
                ["包装要小一点，商店好放。", "Smaller boxes, easier for shops to stock.", "Hộp nhỏ hơn một chút để cửa hàng dễ xếp."],
              ],
            ],
            [
              ["这份需求表做得不错。你自己觉得还缺什么？", "This requirements sheet is good. What do you think is still missing?", "Bảng yêu cầu này làm tốt đấy. Em thấy còn thiếu gì?"],
              ["好问题，这个要问工程师。", "Good question; that's one for the engineer.", "Câu hỏi hay, cái này phải hỏi kỹ sư."],
              [
                ["还缺电源线的长度，越南的插座常常比较远。", "The cord length: sockets in Vietnam are often far away.", "Còn thiếu độ dài dây nguồn, ở Việt Nam ổ cắm hay ở xa."],
                ["我想再问问噪音的标准。", "I'd like to ask about the noise standard too.", "Em muốn hỏi thêm về tiêu chuẩn độ ồn."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["重返东莞工厂", "Returning to Dongguan", "Quay lại nhà máy Đông Quản"],
        bg: "dongguan_factory_showroom",
        npc: LIU,
        hot: ["fan", "table", "catalog"],
        vocab: ["再次", "上次", "样品", "准备", "安排", "欢迎"],
        mood: "welcoming",
        note: ["又见面了 + thanks for preparing the sample: warm and businesslike.", "又见面了 kèm lời cảm ơn vì đã chuẩn bị mẫu: vừa ấm áp vừa chuyên nghiệp."],
        t: [
          [
            [
              ["小林，又见面了！上次你们走以后，我们按你们的需求准备了一个新样品。", "Xiao Lin, good to see you again! After you left last time, we prepared a new sample to your requirements.", "Tiểu Lâm, lại gặp nhau rồi! Lần trước các anh/chị về xong, chúng tôi đã chuẩn bị một mẫu mới theo yêu cầu."],
              ["不客气，样品就在展示台上，您看看。", "You're welcome, the sample is on the display table. Take a look.", "Không có gì, mẫu ở trên bàn trưng bày, anh/chị xem thử."],
              [
                ["刘小姐好，又见面了！谢谢你们准备样品。", "Hello Ms Liu, good to see you again! Thanks for preparing the sample.", "Chào chị Lưu, lại gặp nhau rồi! Cảm ơn nhà máy đã chuẩn bị mẫu."],
                ["太好了，我们很想看看新样品。", "Great, we're keen to see the new sample.", "Tuyệt quá, chúng tôi rất muốn xem mẫu mới."],
              ],
            ],
            [
              ["欢迎再次来东莞！今天的安排是：上午看样品，下午去车间。", "Welcome back to Dongguan! Today: samples in the morning, the workshop in the afternoon.", "Chào mừng quay lại Đông Quản! Lịch hôm nay: buổi sáng xem mẫu, buổi chiều xuống xưởng."],
              ["可以，李工下午有时间。", "Sure, 李工 is free this afternoon.", "Được, chiều nay kỹ sư Lý rảnh."],
              [
                ["安排得很好。下午可以见一下工程师吗？", "Good plan. Can we meet an engineer in the afternoon?", "Sắp xếp tốt lắm. Buổi chiều gặp kỹ sư được không ạ?"],
                ["好的，样品准备好了吗？", "OK. Is the sample ready?", "Vâng, mẫu chuẩn bị xong chưa ạ?"],
              ],
            ],
            [
              ["上次您说要小一点的电风扇，我们准备了十二寸的样品。", "Last time you wanted a smaller fan, so we prepared a 12-inch sample.", "Lần trước anh/chị nói cần quạt nhỏ hơn, chúng tôi đã chuẩn bị mẫu 12 inch."],
              ["对，就是按你们的需求表做的。", "Yes, made from your requirements sheet.", "Đúng, làm theo bảng yêu cầu của các anh/chị."],
              [
                ["谢谢，你们准备得真快！这就是新样品吗？", "Thank you, that was quick! Is this the new sample?", "Cảm ơn, chuẩn bị nhanh thật! Đây là mẫu mới à?"],
                ["十二寸正好，我们想马上看看。", "12 inches is just right; we'd like to see it now.", "12 inch là vừa đúng, chúng tôi muốn xem ngay."],
              ],
            ],
          ],
          [
            [
              ["您先看外观。颜色是浅灰色，您觉得怎么样？", "Look at the appearance first. It's light grey. What do you think?", "Anh/chị xem ngoại hình trước. Màu xám nhạt, thấy thế nào?"],
              ["好的，我们也可以做白色。", "OK, we can also do white.", "Được, chúng tôi cũng làm được màu trắng."],
              [
                ["浅灰色不错，但是我们也想看看白色的。", "Light grey is nice, but we'd like to see white too.", "Xám nhạt được đấy, nhưng chúng tôi cũng muốn xem màu trắng."],
                ["颜色很好，客户应该喜欢。", "Lovely colour; customers should like it.", "Màu đẹp, khách chắc sẽ thích."],
              ],
            ],
            [
              ["这个样品是上个星期刚做好的。您想先测试什么？", "This sample was finished just last week. What would you like to test first?", "Mẫu này mới làm xong tuần trước. Anh/chị muốn thử gì trước?"],
              ["没问题，我拿到测试区。", "No problem, I'll take it to the test area.", "Không sao, tôi mang sang khu thử."],
              [
                ["先听听噪音，再看看风力。", "Noise first, then airflow.", "Nghe độ ồn trước, rồi xem sức gió."],
                ["我想先试试三个档。", "I'd like to try the three speeds first.", "Tôi muốn thử ba số trước."],
              ],
            ],
            [
              ["这次你们待几天？我好安排时间。", "How many days are you staying? So I can plan.", "Lần này các anh/chị ở mấy ngày? Để tôi sắp xếp thời gian."],
              ["好，那后天我们安排会议。", "OK, we'll set up a meeting the day after tomorrow.", "Được, vậy ngày kia chúng tôi sắp xếp họp."],
              [
                ["我们待三天，后天想跟王总谈一谈。", "Three days. We'd like to talk to Mr Wang the day after tomorrow.", "Chúng tôi ở ba ngày, ngày kia muốn nói chuyện với Vương tổng."],
                ["三天，时间不多，我们安排紧一点。", "Three days, not much time; let's keep it tight.", "Ba ngày, không nhiều thời gian, mình sắp xếp chặt một chút."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["比较三款电风扇型号", "Comparing three fan models", "So sánh ba mẫu quạt"],
        bg: "dongguan_factory_showroom",
        npc: LIU,
        hot: ["fan", "lamp", "humidifier"],
        vocab: ["型号", "外观", "尺寸", "材质", "适合", "比较", "定制"],
        mood: "explaining",
        note: ["比较下来 introduces a comparison's conclusion; then give one reason.", "比较下来 mở đầu kết luận sau khi so sánh; rồi nêu một lý do."],
        t: [
          [
            [
              ["这三款都是十二寸的。A款便宜，B款安静，C款可以定制颜色。您觉得哪款最适合越南的公寓？", "All three are 12-inch. A is cheap, B is quiet, C can be colour-customised. Which suits Vietnamese apartments best?", "Ba mẫu đều 12 inch. Mẫu A rẻ, mẫu B êm, mẫu C đặt màu riêng được. Mẫu nào hợp căn hộ ở Việt Nam nhất?"],
              ["B款的电机比较好，所以声音小。", "B has the better motor, so it's quieter.", "Mẫu B động cơ tốt hơn nên tiếng nhỏ."],
              [
                ["比较下来，B款最适合，公寓里安静最重要。", "Comparing them, B fits best: quiet matters most in an apartment.", "So sánh xong thì mẫu B hợp nhất, trong căn hộ yên tĩnh là quan trọng nhất."],
                ["我觉得B款好，但是能不能也定制颜色？", "I like B, but can it be colour-customised too?", "Tôi thấy mẫu B tốt, nhưng có đặt màu riêng được không?"],
              ],
            ],
            [
              ["这三个型号外观差不多，材质不一样。您比较一下？", "The three models look alike but use different materials. Want to compare?", "Ba mẫu này ngoại hình gần giống nhau nhưng chất liệu khác. Anh/chị so sánh thử?"],
              ["对，C款的外壳是加厚的。", "Right, C's housing is thicker.", "Đúng, vỏ mẫu C là loại dày."],
              [
                ["C款的外壳摸起来更结实，材质更好吧？", "C's housing feels sturdier; better material?", "Vỏ mẫu C sờ chắc hơn, chất liệu tốt hơn phải không?"],
                ["A款有点轻，我担心不耐用。", "A feels light; I'm worried about durability.", "Mẫu A hơi nhẹ, tôi lo không bền."],
              ],
            ],
            [
              ["陈经理喜欢A款，因为便宜。您的意见呢？", "Manager Chen likes A because it's cheap. Your opinion?", "Trưởng phòng Trần thích mẫu A vì rẻ. Ý anh/chị thì sao?"],
              ["有道理，我把B款的资料给您。", "Makes sense; let me give you B's specs.", "Có lý, tôi đưa anh/chị tài liệu mẫu B."],
              [
                ["便宜很重要，但是B款安静，更适合客户。", "Price matters, but B is quiet and suits customers better.", "Rẻ quan trọng, nhưng mẫu B êm, hợp khách hơn."],
                ["我想先比较三款的噪音，再决定。", "I'd compare the noise of all three first, then decide.", "Tôi muốn so độ ồn ba mẫu trước rồi mới quyết."],
              ],
            ],
          ],
          [
            [
              ["如果定制颜色，要多加一点钱，时间也长一个星期。", "Custom colours cost a bit more and add a week.", "Nếu đặt màu riêng thì thêm chút tiền, thời gian cũng lâu thêm một tuần."],
              ["白色和浅灰色是常用色，不用加钱。", "White and light grey are standard colours; no extra charge.", "Trắng và xám nhạt là màu thông dụng, không mất thêm tiền."],
              [
                ["多加多少钱？白色也要加钱吗？", "How much more? Does white cost extra too?", "Thêm bao nhiêu tiền? Màu trắng cũng phải thêm à?"],
                ["一个星期可以接受，价格我们再谈。", "A week is acceptable; we'll discuss price.", "Một tuần thì chấp nhận được, giá mình bàn sau."],
              ],
            ],
            [
              ["您看，B款的尺寸比A款小一点。", "See, B is slightly smaller than A.", "Anh/chị xem, mẫu B nhỏ hơn mẫu A một chút."],
              ["对，放在床头也可以。", "Yes, it fits on a bedside table too.", "Đúng, để đầu giường cũng được."],
              [
                ["小一点更好，放在书桌上不占地方。", "Smaller is better; it won't take up desk space.", "Nhỏ hơn càng tốt, để trên bàn không chiếm chỗ."],
                ["这个尺寸很适合小房间。", "This size suits small rooms.", "Kích thước này rất hợp phòng nhỏ."],
              ],
            ],
            [
              ["今天先比较到这里？还是您要再看看台灯和加湿器？", "Shall we stop the comparison here? Or look at the lamps and humidifiers too?", "Hôm nay so sánh đến đây nhé? Hay anh/chị muốn xem thêm đèn bàn và máy tạo ẩm?"],
              ["好，我把台灯的目录也给您。", "OK, I'll give you the lamp catalog too.", "Được, tôi đưa thêm catalogue đèn bàn."],
              [
                ["这次先看电风扇，台灯下次再说。", "Fans this time; lamps another time.", "Lần này xem quạt trước, đèn bàn để lần sau."],
                ["加湿器我们以后可能需要，先记下来。", "We may need humidifiers later; let's note it.", "Máy tạo ẩm sau này có thể cần, ghi lại trước."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["请教李工核心零部件", "Learning about components", "Hỏi kỹ sư Lý về linh kiện cốt lõi"],
        bg: "dongguan_assembly_workshop",
        npc: LI,
        hot: ["motor", "panel", "blades"],
        vocab: ["电机", "控制面板", "电源线", "零部件", "性能", "耐用", "噪音"],
        mood: "explaining",
        prop: { type: "fan_component_inspector", prompt: ["Open the exploded fan and find the part that decides noise and durability.", "Mở hình tách rời của quạt và tìm bộ phận quyết định độ ồn và độ bền."], goal: { mode: "noise" } },
        note: ["…最重要，它决定… names the key factor and why, in one sentence.", "…最重要，它决定… nêu yếu tố then chốt và lý do trong một câu."],
        t: [
          [
            [
              ["一台电风扇有很多零部件。你说，哪个零件对噪音和耐用影响最大？", "A fan has many components. Which part affects noise and durability most?", "Một cái quạt có nhiều linh kiện. Cháu nói xem, bộ phận nào ảnh hưởng độ ồn và độ bền nhiều nhất?"],
              ["对！电机好，性能就稳定，用五年也没问题。", "Right! A good motor means stable performance; five years of use is no problem.", "Đúng! Động cơ tốt thì hiệu năng ổn định, dùng năm năm cũng không sao."],
              [
                ["{dish}最重要，它决定噪音和耐用，对吧？", "{dish} matters most; it decides noise and durability, right?", "{dish} quan trọng nhất, nó quyết định độ ồn và độ bền, đúng không ạ?"],
                ["是风扇叶片吗？叶片决定风大不大。", "The blades? They decide how strong the wind is.", "Là cánh quạt ạ? Cánh quyết định gió mạnh hay không."],
              ],
            ],
            [
              ["电机、叶片、控制面板、电源线……你觉得最贵的是哪个？", "Motor, blades, control panel, cord... Which do you think is the most expensive?", "Động cơ, cánh, bảng điều khiển, dây nguồn… Cháu nghĩ cái nào đắt nhất?"],
              ["没错，电机的成本占一半。", "Exactly, the motor is half the cost.", "Đúng vậy, động cơ chiếm một nửa giá thành."],
              [
                ["应该是电机吧，它是最核心的零部件。", "The motor, surely: it's the core component.", "Chắc là động cơ, nó là linh kiện cốt lõi nhất."],
                ["我猜是电机，因为它让风扇转。", "I'd guess the motor, because it makes the fan spin.", "Cháu đoán là động cơ, vì nó làm quạt quay."],
              ],
            ],
            [
              ["很多客户只看外观。可是一台电风扇好不好，主要看哪里？", "Many customers only look at the outside. But what really makes a fan good?", "Nhiều khách chỉ nhìn bề ngoài. Nhưng quạt tốt hay không chủ yếu nhìn vào đâu?"],
              ["说得好，你学得很快。", "Well put; you learn fast.", "Nói hay lắm, cháu học nhanh thật."],
              [
                ["主要看电机，电机决定性能和噪音。", "Mainly the motor: it decides performance and noise.", "Chủ yếu là động cơ, động cơ quyết định hiệu năng và độ ồn."],
                ["看里面的零部件，特别是电机。", "The components inside, especially the motor.", "Nhìn linh kiện bên trong, nhất là động cơ."],
              ],
            ],
          ],
          [
            [
              ["控制面板和电源线也很重要。你们对电源线有什么要求？", "The control panel and cord matter too. Any requirements for the cord?", "Bảng điều khiển và dây nguồn cũng quan trọng. Các cháu có yêu cầu gì về dây nguồn?"],
              ["一米八没问题，但是成本会高一点。", "1.8 m is fine, but the cost goes up a little.", "1,8 m không vấn đề, nhưng giá thành sẽ cao hơn chút."],
              [
                ["电源线要长一点，最好一米八。", "A longer cord, ideally 1.8 m.", "Dây nguồn phải dài hơn, tốt nhất là 1,8 m."],
                ["越南的插座比较远，电源线不能太短。", "Sockets in Vietnam are far; the cord can't be too short.", "Ổ cắm ở Việt Nam thường xa, dây không được quá ngắn."],
              ],
            ],
            [
              ["按钮我们用的是普通开关。你们觉得耐用吗？", "We use standard switches for the buttons. Do you think they're durable?", "Nút bấm chúng tôi dùng công tắc thường. Các cháu thấy có bền không?"],
              ["好，我们会测试按钮能按多少次。", "OK, we'll test how many presses the buttons survive.", "Được, chúng tôi sẽ thử nút bấm được bao nhiêu lần."],
              [
                ["客户每天都按，按钮一定要耐用。", "Customers press them every day; the buttons must be durable.", "Khách ngày nào cũng bấm, nút nhất định phải bền."],
                ["能不能给我们看看按钮的测试？", "Could you show us the button test?", "Cho chúng cháu xem phần thử nút bấm được không?"],
              ],
            ],
            [
              ["这个电机的噪音是四十五分贝。你们的要求是多少？", "This motor runs at 45 dB. What's your requirement?", "Động cơ này độ ồn 45 dB. Yêu cầu của các cháu là bao nhiêu?"],
              ["四十八以下，我们可以做到。", "Under 48, we can do that.", "Dưới 48 thì chúng tôi làm được."],
              [
                ["四十八分贝以下就可以，晚上也能用。", "Under 48 dB is fine; usable at night.", "Dưới 48 dB là được, buổi tối cũng dùng được."],
                ["越低越好，最好不超过四十八。", "The lower the better, ideally not over 48.", "Càng thấp càng tốt, tốt nhất không quá 48."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["了解生产线与生产周期", "Understanding production steps", "Tìm hiểu dây chuyền và chu kỳ sản xuất"],
        bg: "dongguan_assembly_workshop",
        npc: ZHANG,
        hot: ["line", "kanban", "machine"],
        vocab: ["生产线", "组装", "加工", "检验", "包装", "生产周期"],
        note: ["生产周期大概多久 is the key planning question before any order.", "生产周期大概多久 là câu hỏi lập kế hoạch then chốt trước mọi đơn hàng."],
        t: [
          [
            [
              ["我们的生产线分四步：备料、组装、测试、包装。您还想了解什么？", "Our line has four steps: materials, assembly, testing, packing. What else would you like to know?", "Dây chuyền của chúng tôi có bốn bước: chuẩn bị vật tư, lắp ráp, kiểm thử, đóng gói. Anh/chị muốn biết gì nữa?"],
              ["一批一千台，大概二十五天。", "A batch of a thousand takes about twenty-five days.", "Một lô một nghìn cái mất khoảng hai mươi lăm ngày."],
              [
                ["一批货的生产周期大概多久？", "Roughly how long is the lead time for one batch?", "Chu kỳ sản xuất một lô hàng khoảng bao lâu ạ?"],
                ["每天大概可以生产多少台？", "About how many can you make a day?", "Mỗi ngày sản xuất được khoảng bao nhiêu cái?"],
              ],
            ],
            [
              ["外壳在这里加工，然后送到生产线组装。", "Housings are processed here, then sent to the line for assembly.", "Vỏ được gia công ở đây rồi đưa lên dây chuyền lắp ráp."],
              ["每天三百台左右，旺季可以加班。", "About three hundred a day; overtime in peak season.", "Khoảng ba trăm cái một ngày, mùa cao điểm có thể tăng ca."],
              [
                ["明白了。一天能组装多少台？", "I see. How many can you assemble a day?", "Hiểu rồi. Một ngày lắp được bao nhiêu cái?"],
                ["加工和组装都在同一个车间吗？", "Are processing and assembly in the same workshop?", "Gia công và lắp ráp đều ở cùng một xưởng à?"],
              ],
            ],
            [
              ["您看这块生产看板，每条线每天的产量都写在上面。", "See this production board: every line's daily output is on it.", "Anh/chị xem bảng sản xuất này, sản lượng mỗi ngày của từng dây chuyền đều ghi trên đó."],
              ["二十五天左右，包括检验和包装。", "About twenty-five days, inspection and packing included.", "Khoảng hai mươi lăm ngày, gồm cả kiểm tra và đóng gói."],
              [
                ["很清楚。从下单到包装要多久？", "Very clear. How long from order to packing?", "Rõ lắm. Từ lúc đặt đến lúc đóng gói mất bao lâu?"],
                ["看板很方便。我们的订单要做几天？", "Handy board. How many days would our order take?", "Bảng tiện thật. Đơn của chúng tôi làm mấy ngày?"],
              ],
            ],
          ],
          [
            [
              ["检验在包装以前做，每一台都要通电测试。", "Inspection happens before packing; every unit is power-tested.", "Kiểm tra làm trước khi đóng gói, cái nào cũng phải thử điện."],
              ["对，测试不合格的会返工。", "Yes, units that fail are reworked.", "Đúng, cái nào không đạt thì làm lại."],
              [
                ["每台都测试，那我们就放心了。", "Every unit tested; that reassures us.", "Cái nào cũng thử, vậy chúng tôi yên tâm rồi."],
                ["不合格的怎么办？", "What happens to the ones that fail?", "Cái không đạt thì làm sao ạ?"],
              ],
            ],
            [
              ["如果你们的订单在七月，我们六月初就要开始备料。", "If your order is for July, we start preparing materials in early June.", "Nếu đơn của các anh/chị vào tháng Bảy, đầu tháng Sáu chúng tôi phải chuẩn bị vật tư."],
              ["对，越早下单越好安排。", "Yes, the earlier you order, the easier to schedule.", "Đúng, đặt càng sớm càng dễ sắp xếp."],
              [
                ["明白，我们要提前一个月下单。", "Understood: we order a month ahead.", "Hiểu rồi, chúng tôi phải đặt trước một tháng."],
                ["那我们五月底确认订单可以吗？", "So could we confirm the order by the end of May?", "Vậy cuối tháng Năm xác nhận đơn được không?"],
              ],
            ],
            [
              ["今天的生产线参观就到这里。还有问题吗？", "That's the end of the line tour. Any more questions?", "Tham quan dây chuyền hôm nay đến đây. Còn câu hỏi gì không?"],
              ["好，我让刘小姐发给您。", "OK, I'll have Ms Liu send it to you.", "Được, tôi bảo cô Lưu gửi cho anh/chị."],
              [
                ["没有了。能不能把生产周期写给我们？", "None. Could you write down the lead times for us?", "Hết rồi ạ. Có thể ghi chu kỳ sản xuất cho chúng tôi không?"],
                ["谢谢张主管，今天学到了很多。", "Thank you, I learned a lot today.", "Cảm ơn quản đốc Trương, hôm nay học được nhiều lắm."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["讨论试订单", "Discussing a trial order", "Bàn về đơn hàng thử"],
    summary: ["In the factory meeting room: the Vietnamese market for 王总, a trial order below the standard 起订量, 刘小姐's 报价单, a custom colour and a longer cord with 李工, and a first sample whose cord is still too short.", "Trong phòng họp nhà máy: giới thiệu thị trường Việt Nam với 王总, đơn thử dưới số lượng tối thiểu, bảng báo giá của 刘小姐, màu riêng và dây dài hơn với 李工, và mẫu đầu tiên dây vẫn còn ngắn."],
    events: [
      {
        id: "e1",
        title: ["介绍越南目标市场", "Introducing the Vietnamese market", "Giới thiệu thị trường mục tiêu Việt Nam"],
        bg: "dongguan_conference_room",
        npc: WANG,
        hot: ["screen", "laptop", "tea"],
        vocab: ["市场", "消费者", "客户", "需求", "售价", "目标"],
        note: ["我们的目标消费者是… frames the market before talking numbers.", "我们的目标消费者是… đặt khung thị trường trước khi nói con số."],
        t: [
          [
            [
              ["上次你说越南的公寓比较小。今天给我讲讲，你们的目标消费者是谁？", "Last time you said Vietnamese apartments are small. Today tell me: who are your target consumers?", "Lần trước cháu nói căn hộ ở Việt Nam khá nhỏ. Hôm nay kể tôi nghe, người tiêu dùng mục tiêu của các cháu là ai?"],
              ["年轻人市场很大，我们很有兴趣。", "The young people's market is big; we're very interested.", "Thị trường người trẻ rất lớn, chúng tôi rất quan tâm."],
              [
                ["我们的目标消费者是住在城市公寓里的年轻人。", "Our target consumers are young people living in city apartments.", "Người tiêu dùng mục tiêu là người trẻ sống ở căn hộ thành phố."],
                ["主要是胡志明市和河内的年轻家庭。", "Mainly young families in Ho Chi Minh City and Hanoi.", "Chủ yếu là gia đình trẻ ở TP.HCM và Hà Nội."],
              ],
            ],
            [
              ["越南市场我了解得不多。你们的客户一般在哪儿买电风扇？", "I don't know much about the Vietnamese market. Where do your customers usually buy fans?", "Thị trường Việt Nam tôi không rành lắm. Khách của các cháu thường mua quạt ở đâu?"],
              ["网上卖得多，包装就要结实。", "If a lot sells online, the packaging has to be sturdy.", "Bán online nhiều thì bao bì phải chắc."],
              [
                ["在电器商店和网上，网上越来越多。", "In appliance shops and online, more and more online.", "Ở cửa hàng điện máy và trên mạng, trên mạng ngày càng nhiều."],
                ["超市和网店都有，年轻人喜欢网上买。", "Supermarkets and online shops; young people prefer online.", "Siêu thị và cửa hàng online đều có, người trẻ thích mua online."],
              ],
            ],
            [
              ["你们打算卖多少钱一台？售价定了吗？", "What will you sell them for? Have you set a retail price?", "Các cháu định bán bao nhiêu một cái? Giá bán định chưa?"],
              ["这个价格不错，我们的成本没问题。", "That's a good price; our cost works with it.", "Giá đó được đấy, giá thành của chúng tôi không thành vấn đề."],
              [
                ["目标售价是四十万越南盾左右，大概一百二十块人民币。", "Target retail around 400,000 dong, about 120 yuan.", "Giá bán mục tiêu khoảng 400 nghìn đồng, tầm 120 tệ."],
                ["售价不能超过一百二十块人民币，客户才会买。", "Retail can't top 120 yuan, or customers won't buy.", "Giá bán không được quá 120 tệ thì khách mới mua."],
              ],
            ],
          ],
          [
            [
              ["越南消费者最在乎什么？价格还是质量？", "What do Vietnamese consumers care about most, price or quality?", "Người tiêu dùng Việt quan tâm gì nhất, giá hay chất lượng?"],
              ["明白了，又便宜又安静，这是我们的目标。", "I see: cheap and quiet, that's our target.", "Hiểu rồi, vừa rẻ vừa êm, đó là mục tiêu của chúng ta."],
              [
                ["两个都在乎，但是安静是最大的需求。", "Both, but quietness is the biggest need.", "Cả hai, nhưng êm là nhu cầu lớn nhất."],
                ["价格很重要，可是质量不好他们不会再买。", "Price matters, but with poor quality they won't buy again.", "Giá quan trọng, nhưng chất lượng kém thì họ không mua lại."],
              ],
            ],
            [
              ["如果试订单卖得好，你们下次会订多少？", "If the trial order sells well, how much would you order next time?", "Nếu đơn thử bán tốt, lần sau các cháu đặt bao nhiêu?"],
              ["好，有目标，我们就好安排。", "Good, with a target we can plan.", "Tốt, có mục tiêu thì chúng tôi dễ sắp xếp."],
              [
                ["卖得好的话，第二批可能有三千台。", "If it sells well, the second batch could be three thousand.", "Nếu bán tốt, lô thứ hai có thể ba nghìn cái."],
                ["要看市场反馈，我们的目标是一年一万台。", "It depends on feedback; our goal is ten thousand a year.", "Tùy phản hồi thị trường, mục tiêu là một vạn cái một năm."],
              ],
            ],
            [
              ["你们公司的客户主要是哪些？", "Who are your company's main customers?", "Khách hàng chính của công ty các cháu là ai?"],
              ["有连锁店就好，以后订单会稳定。", "Chain stores are good; orders will be steady.", "Có chuỗi cửa hàng thì tốt, sau này đơn hàng sẽ ổn định."],
              [
                ["主要是电器连锁店和几家网店。", "Mainly appliance chains and a few online shops.", "Chủ yếu là chuỗi điện máy và vài cửa hàng online."],
                ["我们有二十多家商店客户。", "We have over twenty shop customers.", "Chúng tôi có hơn hai mươi cửa hàng là khách."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["沟通起订量与试订单", "Asking about minimum order quantity", "Trao đổi về số lượng tối thiểu và đơn thử"],
        bg: "dongguan_conference_room",
        npc: WANG,
        hot: ["quote", "sample", "tea"],
        vocab: ["起订量", "试订单", "批量", "数量", "生产", "接受"],
        mood: "negotiating",
        huh: ["不好意思，车间那边机器声音传过来了，没听清，你刚才说试订单的起订量是多少台？", "Sorry, the machine noise from the workshop carries in here and I missed it. What quantity did you say for the trial order?", "Xin lỗi, tiếng máy bên xưởng vọng sang, tôi nghe không rõ, cháu vừa nói đơn thử số lượng bao nhiêu cái?"],
        prop: { type: "quotation_moq_negotiator", prompt: ["Our standard 起订量 is 1,000. Propose a smaller trial order: pick the quantity and accept the trial price.", "Số lượng tối thiểu chuẩn là 1.000. Đề xuất đơn thử nhỏ hơn: chọn số lượng và chấp nhận giá đơn thử."], goal: { mode: "trial" } },
        note: ["我们希望先下一笔试订单 is the standard way to ask for a trial below the MOQ.", "我们希望先下一笔试订单 là cách chuẩn để xin đơn thử dưới mức tối thiểu."],
        t: [
          [
            [
              ["我们的起订量是一千台。你们刚开始，数量是不是有点多？", "Our MOQ is a thousand units. You're just starting: is that a bit much?", "Số lượng tối thiểu của chúng tôi là một nghìn cái. Các cháu mới bắt đầu, có phải hơi nhiều không?"],
              ["三百台可以，但是单价要高一点，六十五块。", "Three hundred is possible, but the unit price is higher: 65 yuan.", "Ba trăm cái thì được, nhưng đơn giá cao hơn, 65 tệ."],
              [
                ["我们希望先下{dish}，单价高一点也可以接受。", "We'd like to start with {dish}; a slightly higher unit price is acceptable.", "Chúng cháu muốn đặt trước {dish}, đơn giá cao hơn chút cũng chấp nhận được."],
                ["一千台太多了，能不能少一点？", "A thousand is too many. Could it be fewer?", "Một nghìn cái nhiều quá, ít hơn được không ạ?"],
              ],
            ],
            [
              ["批量生产最少一千台。你们打算订多少？", "Mass production is a thousand minimum. How many do you plan to order?", "Sản xuất hàng loạt tối thiểu một nghìn cái. Các cháu định đặt bao nhiêu?"],
              ["好，试订单三百台，我们接受。", "OK, a 300-unit trial order. We accept.", "Được, đơn thử ba trăm cái, chúng tôi đồng ý."],
              [
                ["我们想先做一笔三百台的试订单，卖得好再加。", "We'd like a 300-unit trial first, more if it sells.", "Chúng cháu muốn làm đơn thử ba trăm cái trước, bán tốt sẽ đặt thêm."],
                ["先订三百台试试市场，可以吗？", "Could we order three hundred first to test the market?", "Đặt ba trăm cái trước để thử thị trường, được không ạ?"],
              ],
            ],
            [
              ["一千台是我们的标准。少于一千台，成本就高了。你们怎么想？", "A thousand is our standard; below that our costs rise. What do you think?", "Một nghìn cái là tiêu chuẩn của chúng tôi. Ít hơn thì giá thành cao. Các cháu nghĩ sao?"],
              ["你们很实在。三百台，就这么定。", "You're straightforward. Three hundred it is.", "Các cháu thật thà đấy. Ba trăm cái, cứ quyết vậy."],
              [
                ["我们明白。三百台的话，单价贵一点我们能接受。", "We understand. For three hundred, we can accept a higher unit price.", "Chúng cháu hiểu. Nếu ba trăm cái, đơn giá đắt hơn chút chúng cháu chấp nhận."],
                ["试订单三百台，下次一定订得更多。", "Three hundred for the trial; next time definitely more.", "Đơn thử ba trăm cái, lần sau chắc chắn đặt nhiều hơn."],
              ],
            ],
          ],
          [
            [
              ["试订单做完以后，你们什么时候能确定第二批？", "After the trial, when can you confirm a second batch?", "Làm xong đơn thử, khi nào các cháu xác định được lô thứ hai?"],
              ["好，两个月我们等得起。", "Fine, we can wait two months.", "Được, hai tháng thì chúng tôi chờ được."],
              [
                ["到货以后卖一个月，大概两个月能确定。", "We sell for a month after arrival, so about two months.", "Hàng về bán một tháng, khoảng hai tháng là xác định được."],
                ["看销售情况，最快两个月。", "Depends on sales, two months at the earliest.", "Tùy tình hình bán, nhanh nhất hai tháng."],
              ],
            ],
            [
              ["三百台我们也会认真生产。你们还有什么担心？", "We'll make three hundred just as carefully. Anything else worrying you?", "Ba trăm cái chúng tôi cũng sản xuất cẩn thận. Các cháu còn lo gì không?"],
              ["放心，样品通过了才开始生产。", "Don't worry: production starts only once the sample is approved.", "Yên tâm, mẫu đạt rồi mới bắt đầu sản xuất."],
              [
                ["我们担心质量跟样品不一样。", "We worry the quality won't match the sample.", "Chúng cháu lo chất lượng không giống mẫu."],
                ["主要是交货时间，不能太晚。", "Mainly delivery time; it can't be too late.", "Chủ yếu là thời gian giao hàng, không được muộn quá."],
              ],
            ],
            [
              ["小订单也是订单。你回去怎么跟陈经理说？", "A small order is still an order. What will you tell Manager Chen?", "Đơn nhỏ cũng là đơn. Về cháu nói với trưởng phòng Trần thế nào?"],
              ["哈哈，好，等你们好消息。", "Ha, good. We look forward to good news.", "Haha, được, chờ tin tốt của các cháu."],
              [
                ["我会说：王总接受了三百台的试订单。", "I'll say you accepted a 300-unit trial order.", "Cháu sẽ nói: Vương tổng đã đồng ý đơn thử ba trăm cái."],
                ["我会说试订单谈好了，价格六十五块。", "That the trial order is agreed at 65 yuan.", "Cháu sẽ nói đơn thử bàn xong rồi, giá 65 tệ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["分析报价单与预算", "Discussing the quotation", "Phân tích bảng báo giá và ngân sách"],
        bg: "dongguan_conference_room",
        npc: LIU,
        hot: ["quote", "laptop", "screen"],
        vocab: ["报价", "单价", "总价", "成本", "预算", "报价单"],
        prop: { type: "quotation_moq_negotiator", prompt: ["Read 刘小姐's 报价单: pick the 1,000-unit tier and see how much cheaper it is than the trial price.", "Đọc bảng báo giá của 刘小姐: chọn bậc 1.000 chiếc và xem rẻ hơn giá đơn thử bao nhiêu."], goal: { mode: "quote" } },
        note: ["报价单上写着… quotes the document back: precise and polite.", "报价单上写着… dẫn lại chứng từ: chính xác và lịch sự."],
        t: [
          [
            [
              ["这是我们的报价单：试订单、一千台、三千台、五千台，价格都不一样。您看清楚了吗？", "Here's our quotation: trial, 1,000, 3,000 and 5,000 units all have different prices. Is it clear?", "Đây là bảng báo giá: đơn thử, 1.000, 3.000 và 5.000 cái, giá đều khác nhau. Anh/chị xem rõ chưa?"],
              ["对，数量越多，单价越低。", "Right: the more units, the lower the unit price.", "Đúng, số lượng càng nhiều, đơn giá càng thấp."],
              [
                ["看清楚了，报价单上写着{dish}。", "Yes, the quotation says {dish}.", "Rõ rồi, bảng báo giá ghi {dish}."],
                ["五千台的价格最低，可是数量太多了。", "5,000 is cheapest, but far too many.", "Giá 5.000 cái thấp nhất, nhưng số lượng nhiều quá."],
              ],
            ],
            [
              ["单价包括彩盒包装，是深圳港船上交货的价格。有问题吗？", "The unit price includes the colour box, FOB Shenzhen. Any questions?", "Đơn giá đã gồm hộp màu, giá giao lên tàu ở cảng Thâm Quyến. Có câu hỏi gì không?"],
              ["对，包装费已经在里面了。", "Yes, packaging is already included.", "Đúng, phí bao bì đã tính trong đó."],
              [
                ["这个价格包含包装费吗？我想确认一下。", "Does this price include packaging? I'd like to confirm.", "Giá này đã gồm phí bao bì chưa? Tôi muốn xác nhận."],
                ["明白了。样品需要另外收费吗？", "I see. Are samples charged separately?", "Hiểu rồi. Hàng mẫu có tính tiền riêng không?"],
              ],
            ],
            [
              ["试订单三百台，总价是一万九千五百块。在你们的预算里吗？", "Trial of 300: 19,500 yuan in total. Within your budget?", "Đơn thử ba trăm cái, tổng giá một vạn chín nghìn năm trăm tệ. Có trong ngân sách không?"],
              ["好，正式订单的时候价格会更低。", "Good, the formal orders will be cheaper.", "Được, đến đơn chính thức giá sẽ thấp hơn."],
              [
                ["在预算里。以后订一千台，单价是五十八块吧？", "Within budget. At 1,000 later, the unit price is 58, right?", "Trong ngân sách. Sau này đặt một nghìn cái thì đơn giá 58 tệ phải không?"],
                ["可以接受，我们的成本没问题。", "Acceptable; our costs work.", "Chấp nhận được, giá thành của chúng tôi không vấn đề."],
              ],
            ],
          ],
          [
            [
              ["陈经理说想要阶梯价格。您觉得这张报价单还要改哪里？", "Manager Chen wants tiered pricing. What else should change on this quotation?", "Trưởng phòng Trần nói muốn giá bậc thang. Anh/chị thấy bảng báo giá còn phải sửa chỗ nào?"],
              ["好，我加上一行越南语包装的费用。", "OK, I'll add a line for the Vietnamese packaging cost.", "Được, tôi thêm một dòng phí bao bì tiếng Việt."],
              [
                ["请把越南语包装的成本也写上。", "Please add the cost of Vietnamese packaging.", "Nhờ chị ghi thêm giá thành bao bì tiếng Việt."],
                ["阶梯价格很清楚，只要加上交货期。", "The tiers are clear; just add delivery times.", "Giá bậc thang rõ rồi, chỉ cần thêm thời gian giao hàng."],
              ],
            ],
            [
              ["报价有效期是三十天。您什么时候能回复？", "The quotation is valid for thirty days. When can you reply?", "Báo giá có hiệu lực ba mươi ngày. Khi nào anh/chị trả lời được?"],
              ["好，一个星期内回复就行。", "Fine, a reply within a week works.", "Được, trả lời trong một tuần là được."],
              [
                ["回越南以后一个星期内回复您。", "Within a week of getting back to Vietnam.", "Về Việt Nam rồi trong một tuần sẽ trả lời chị."],
                ["我们要先算一下预算，下周回复。", "We need to work out the budget; next week.", "Chúng tôi phải tính ngân sách trước, tuần sau trả lời."],
              ],
            ],
            [
              ["您觉得我们的报价跟别的工厂比，怎么样？", "How does our quotation compare with other factories?", "Anh/chị thấy báo giá của chúng tôi so với nhà máy khác thế nào?"],
              ["谢谢，我们的质量也有保证。", "Thanks; our quality is guaranteed too.", "Cảm ơn, chất lượng của chúng tôi cũng được đảm bảo."],
              [
                ["价格差不多，但是你们的样品质量更好。", "Prices are similar, but your sample quality is better.", "Giá gần như nhau, nhưng chất lượng mẫu của các chị tốt hơn."],
                ["有一点贵，不过服务很好。", "A bit pricier, but the service is very good.", "Hơi đắt một chút, nhưng dịch vụ rất tốt."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["协商颜色与电源线修改", "Negotiating the specifications", "Thương lượng về màu và dây nguồn"],
        bg: "dongguan_conference_room",
        npc: LI,
        hot: ["sample", "screen", "laptop"],
        vocab: ["规格", "颜色", "长度", "修改", "要求", "成本"],
        note: ["我们的要求是… + a concrete number makes a spec change easy to quote.", "我们的要求是… kèm con số cụ thể giúp việc sửa quy cách dễ báo giá."],
        t: [
          [
            [
              ["你们要改规格？颜色和电源线，具体有什么要求？", "You want to change the specs? What exactly do you need for the colour and the cord?", "Các cháu muốn sửa quy cách? Màu và dây nguồn cụ thể yêu cầu thế nào?"],
              ["一米八加一点成本，每台多一块钱左右。", "1.8 m adds a little cost, about a yuan per unit.", "1,8 m thêm chút giá thành, mỗi cái khoảng một tệ."],
              [
                ["我们的要求是浅蓝色，电源线一米八。", "We need light blue and a 1.8 m cord.", "Yêu cầu của chúng cháu là màu xanh nhạt, dây nguồn 1,8 m."],
                ["颜色改成浅蓝色，电源线长一点。", "Change the colour to light blue and lengthen the cord.", "Đổi màu thành xanh nhạt, dây nguồn dài hơn."],
              ],
            ],
            [
              ["改颜色要做新的外壳，改电源线比较简单。你们最重要的是哪个？", "A new colour needs new housings; the cord is simpler. Which matters most?", "Đổi màu phải làm vỏ mới, đổi dây nguồn thì đơn giản hơn. Cái nào quan trọng nhất với các cháu?"],
              ["好，那先改电源线，颜色下一批再定。", "OK, cord first; colour can wait for the next batch.", "Được, sửa dây trước, màu để lô sau tính."],
              [
                ["电源线最重要，颜色可以晚一点改。", "The cord matters most; the colour can come later.", "Dây nguồn quan trọng nhất, màu có thể sửa sau."],
                ["两个都要，但是电源线先改。", "Both, but the cord first.", "Cả hai, nhưng sửa dây nguồn trước."],
              ],
            ],
            [
              ["现在的电源线是一米二。要改多长？", "The current cord is 1.2 m. How long should it be?", "Dây nguồn hiện tại là 1,2 m. Muốn sửa dài bao nhiêu?"],
              ["一米八可以，下个星期做新样品。", "1.8 m is fine; a new sample next week.", "1,8 m được, tuần sau làm mẫu mới."],
              [
                ["一米二太短了，要改成一米八。", "1.2 m is too short; make it 1.8 m.", "1,2 m ngắn quá, phải sửa thành 1,8 m."],
                ["至少一米八，越南的房间插座不多。", "At least 1.8 m; Vietnamese rooms have few sockets.", "Ít nhất 1,8 m, phòng ở Việt Nam ít ổ cắm."],
              ],
            ],
          ],
          [
            [
              ["修改以后成本会高一点。你们能接受吗？", "After the change, the cost goes up a bit. Can you accept that?", "Sửa xong giá thành sẽ cao hơn chút. Các cháu chấp nhận được không?"],
              ["好，我跟刘小姐说，改一下报价。", "OK, I'll tell Ms Liu to update the quote.", "Được, tôi nói cô Lưu sửa báo giá."],
              [
                ["一块钱可以接受，请改一下报价单。", "One yuan is fine; please update the quotation.", "Một tệ thì chấp nhận được, nhờ sửa lại bảng báo giá."],
                ["可以，只要交货时间不变。", "Yes, as long as delivery time stays the same.", "Được, miễn là thời gian giao hàng không đổi."],
              ],
            ],
            [
              ["浅蓝色我们要先调颜色，大概要一个星期。", "We'd need to mix the light blue first, about a week.", "Màu xanh nhạt chúng tôi phải pha màu trước, khoảng một tuần."],
              ["好，我寄颜色板给你们看。", "OK, I'll send you a colour board.", "Được, tôi gửi bảng màu cho các cháu xem."],
              [
                ["可以，请先给我们看颜色样板。", "Fine, please show us a colour swatch first.", "Được, nhờ cho chúng cháu xem mẫu màu trước."],
                ["一个星期没问题，颜色要跟图片一样。", "A week is fine; the colour must match the picture.", "Một tuần không sao, màu phải giống hình."],
              ],
            ],
            [
              ["这些修改，我会写进规格书。你们还有别的要求吗？", "I'll put these changes in the spec sheet. Any other requirements?", "Những chỗ sửa này tôi sẽ ghi vào bản quy cách. Các cháu còn yêu cầu gì khác không?"],
              ["好，规格书写好了发给你。", "OK, I'll send the spec sheet when it's done.", "Được, viết xong bản quy cách sẽ gửi cháu."],
              [
                ["没有了，请把修改的规格发给我们确认。", "None; please send the revised specs for us to confirm.", "Hết rồi ạ, nhờ gửi quy cách đã sửa để chúng cháu xác nhận."],
                ["说明书要加越南语，其他没有了。", "The manual needs Vietnamese; nothing else.", "Sách hướng dẫn phải thêm tiếng Việt, ngoài ra không còn gì."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["测试首版样品发现问题", "Reviewing the sample", "Thử mẫu đầu tiên và phát hiện vấn đề"],
        bg: "dongguan_qc_testing_lab",
        npc: LI,
        hot: ["sample", "meter", "tester"],
        vocab: ["样品", "外观", "风力", "功能", "长度", "调整"],
        mood: "concerned",
        note: ["…不错，可是… praises first, then names the problem: a tactful way to raise an issue.", "…不错，可是… khen trước rồi nêu vấn đề: cách góp ý tế nhị."],
        t: [
          [
            [
              ["这是第一版样品。风力、噪音你都测了，觉得怎么样？", "This is the first sample. You've tested airflow and noise. What do you think?", "Đây là mẫu bản đầu tiên. Sức gió, độ ồn cháu đều thử rồi, thấy thế nào?"],
              ["你说得对，电源线确实还是一米二，我们再调整。", "You're right, the cord is still 1.2 m. We'll adjust it.", "Cháu nói đúng, dây nguồn đúng là vẫn 1,2 m, chúng tôi chỉnh lại."],
              [
                ["风力和噪音都不错，可是电源线还是太短。", "Airflow and noise are fine, but the cord is still too short.", "Sức gió và độ ồn đều tốt, nhưng dây nguồn vẫn ngắn quá."],
                ["外观很好，但是电源线好像没改。", "Looks good, but the cord doesn't seem changed.", "Ngoại hình đẹp, nhưng dây nguồn hình như chưa sửa."],
              ],
            ],
            [
              ["你量一下电源线的长度。符合要求吗？", "Measure the cord. Does it meet the requirement?", "Cháu đo độ dài dây nguồn xem. Có đạt yêu cầu không?"],
              ["抱歉，这一版是按旧图纸做的。我们马上调整。", "Sorry, this one was built from the old drawing. We'll adjust right away.", "Xin lỗi, bản này làm theo bản vẽ cũ. Chúng tôi chỉnh ngay."],
              [
                ["不符合，只有一米二，我们要一米八。", "No, only 1.2 m; we need 1.8.", "Không đạt, chỉ có 1,2 m, chúng cháu cần 1,8 m."],
                ["量了，还差六十厘米。", "Measured: sixty centimetres short.", "Đo rồi, còn thiếu sáu mươi phân."],
              ],
            ],
            [
              ["功能测试都通过了。你还有什么意见？", "All functional tests passed. Any other comments?", "Kiểm thử chức năng đều đạt. Cháu còn ý kiến gì không?"],
              ["好，这个问题我记下了，下一版一定改好。", "OK, noted. The next version will definitely fix it.", "Được, vấn đề này tôi ghi lại, bản sau nhất định sửa xong."],
              [
                ["功能没问题，只是电源线的长度要调整。", "Functions are fine; only the cord length needs adjusting.", "Chức năng không vấn đề, chỉ có độ dài dây nguồn cần chỉnh."],
                ["风力很好，就是电源线不够长。", "Great airflow; the cord just isn't long enough.", "Gió mạnh lắm, chỉ là dây nguồn chưa đủ dài."],
              ],
            ],
          ],
          [
            [
              ["改好电源线要五天。你们能等吗？", "Fixing the cord takes five days. Can you wait?", "Sửa dây nguồn mất năm ngày. Các cháu chờ được không?"],
              ["好，改好了我拍视频给你们。", "OK, I'll send you a video once it's done.", "Được, sửa xong tôi quay video gửi các cháu."],
              [
                ["可以等，改好了请寄到越南。", "We can wait; please send it to Vietnam when it's ready.", "Chờ được, sửa xong nhờ gửi sang Việt Nam."],
                ["五天可以，我们下周再来看。", "Five days is fine; we'll come back next week.", "Năm ngày được, tuần sau chúng cháu quay lại xem."],
              ],
            ],
            [
              ["除了电源线，外观你们满意吗？", "Apart from the cord, are you happy with the look?", "Ngoài dây nguồn, ngoại hình các cháu hài lòng không?"],
              ["那就好，外观就这样定了。", "Good, the appearance is settled then.", "Vậy tốt, ngoại hình cứ chốt như vậy."],
              [
                ["满意，颜色和尺寸都很好。", "Yes, colour and size are both good.", "Hài lòng ạ, màu và kích thước đều tốt."],
                ["很满意，客户一定喜欢这个外观。", "Very; customers will love this look.", "Rất hài lòng, khách chắc chắn thích kiểu dáng này."],
              ],
            ],
            [
              ["下一版样品，你们想再测什么？", "What else do you want to test on the next sample?", "Mẫu bản sau các cháu muốn thử thêm gì?"],
              ["好，按钮我们也会测试一千次。", "OK, we'll test the buttons a thousand times too.", "Được, nút bấm chúng tôi cũng sẽ thử một nghìn lần."],
              [
                ["我们想再测一下按钮，看看耐不耐用。", "The buttons, to see if they're durable.", "Chúng cháu muốn thử thêm nút bấm, xem có bền không."],
                ["电源线和按钮都要再检查。", "Both the cord and the buttons again.", "Dây nguồn và nút bấm đều phải kiểm lại."],
              ],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["试订单前的质量问题", "Quality problems before the first order", "Vấn đề chất lượng trước đơn đầu tiên"],
    summary: ["The revised sample has the longer cord but loose buttons. 小林 reports it to 李工, learns 抽检 and 全检 from QC manager 赵经理, approves the second revision with 陈经理 and carries it home to write the assessment report.", "Mẫu chỉnh sửa có dây dài hơn nhưng nút bấm lỏng. 小林 báo với 李工, học kiểm tra xác suất và toàn bộ từ trưởng QC 赵经理, cùng 陈经理 duyệt bản chỉnh sửa lần hai và mang về viết báo cáo."],
    events: [
      {
        id: "e1",
        title: ["复测修改后的样品", "Testing the revised sample", "Thử lại mẫu đã chỉnh sửa"],
        bg: "dongguan_qc_testing_lab",
        npc: LIU,
        hot: ["sample", "tester", "chart"],
        vocab: ["修改", "重新", "按钮", "松动", "检查", "符合"],
        prop: { type: "fan_component_inspector", prompt: ["Measure the cord against 1.8 m, then press each button: find the loose ones.", "Đo dây nguồn so với 1,8 m, rồi bấm từng nút: tìm nút bị lỏng."], goal: { mode: "buttons" } },
        note: ["我检查好了：… then the facts, good and bad, in one sentence.", "我检查好了：… rồi nêu sự thật, tốt và xấu, trong một câu."],
        t: [
          [
            [
              ["修改后的样品到了！电源线已经改长了，您重新检查一下？", "The revised sample is here! The cord is longer now. Will you check it again?", "Mẫu đã sửa đến rồi! Dây nguồn đã làm dài hơn, anh/chị kiểm tra lại nhé?"],
              ["啊？按钮松动？我马上请李工过来看。", "What? Loose buttons? I'll get 李工 over right away.", "Hả? Nút bị lỏng? Tôi gọi kỹ sư Lý sang xem ngay."],
              [
                ["我检查好了：{dish}。", "I've checked: {dish}.", "Tôi kiểm tra xong rồi: {dish}."],
                ["电源线没问题了，谢谢！", "The cord's fine now, thanks!", "Dây nguồn ổn rồi, cảm ơn chị!"],
              ],
            ],
            [
              ["这次的样品符合你们的要求了吧？", "This sample meets your requirements now, right?", "Lần này mẫu đạt yêu cầu rồi chứ?"],
              ["不好意思，按钮的问题我们没发现。我去找李工。", "Sorry, we missed the button problem. I'll go find 李工.", "Xin lỗi, vấn đề nút bấm chúng tôi chưa phát hiện. Tôi đi tìm kỹ sư Lý."],
              [
                ["电源线符合要求了，可是有两个按钮松动。", "The cord meets it now, but two buttons are loose.", "Dây nguồn đạt rồi, nhưng có hai nút bị lỏng."],
                ["长度对了，但是二档按钮按下去有点松。", "Length's right, but the speed-2 button feels loose.", "Độ dài đúng rồi, nhưng nút số 2 bấm xuống hơi lỏng."],
              ],
            ],
            [
              ["您按一按控制面板，感觉怎么样？", "Press the control panel. How does it feel?", "Anh/chị bấm thử bảng điều khiển, cảm giác thế nào?"],
              ["真的吗？我也试试……是有点松。", "Really? Let me try... yes, a bit loose.", "Thật à? Để tôi thử… đúng là hơi lỏng."],
              [
                ["二档和定时按钮松动，按下去会晃。", "Speed 2 and the timer are loose; they wobble.", "Nút số 2 và hẹn giờ bị lỏng, bấm xuống bị lắc."],
                ["有的按钮很紧，有的很松，不一样。", "Some buttons are firm, some loose: inconsistent.", "Có nút chặt, có nút lỏng, không đều nhau."],
              ],
            ],
          ],
          [
            [
              ["按钮松动会有什么问题？", "What problems could loose buttons cause?", "Nút lỏng sẽ gây vấn đề gì?"],
              ["明白了，这个一定要改。", "I see, that must be fixed.", "Hiểu rồi, cái này nhất định phải sửa."],
              [
                ["用久了会坏，客户会退货。", "They'll break over time and customers will return them.", "Dùng lâu sẽ hỏng, khách sẽ trả hàng."],
                ["客户会觉得质量不好。", "Customers will think the quality is poor.", "Khách sẽ thấy chất lượng kém."],
              ],
            ],
            [
              ["电源线改好了，按钮又有问题。您是不是很失望？", "The cord's fixed and now the buttons have a problem. Disappointed?", "Dây nguồn sửa xong thì nút lại có vấn đề. Anh/chị có thất vọng không?"],
              ["谢谢您理解，我们一定改好。", "Thank you for understanding. We'll get it right.", "Cảm ơn anh/chị thông cảm, chúng tôi nhất định sửa tốt."],
              [
                ["有一点，但是发现问题比出货以后好。", "A little, but finding it now beats finding it after shipping.", "Hơi chút, nhưng phát hiện bây giờ còn hơn sau khi xuất hàng."],
                ["没关系，样品就是要发现问题。", "It's fine; that's what samples are for.", "Không sao, hàng mẫu là để phát hiện vấn đề."],
              ],
            ],
            [
              ["您要不要把问题拍下来？", "Do you want to film the problem?", "Anh/chị có muốn quay lại vấn đề không?"],
              ["好，有视频李工看得更清楚。", "Good, 李工 will see it more clearly on video.", "Được, có video kỹ sư Lý xem rõ hơn."],
              [
                ["要，我拍个视频发给陈经理。", "Yes, I'll film it and send it to Manager Chen.", "Có, tôi quay video gửi trưởng phòng Trần."],
                ["好，我拍照片，也写进检查记录。", "Yes, photos, and I'll note it in the check record.", "Vâng, tôi chụp ảnh, ghi vào biên bản kiểm tra luôn."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e2",
        title: ["向李工反馈按钮松动问题", "Reporting the problem", "Báo kỹ sư Lý về lỗi nút lỏng"],
        bg: "dongguan_qc_testing_lab",
        npc: LI,
        hot: ["sample", "report", "tester"],
        vocab: ["发现", "问题", "反馈", "检查", "原因", "改进"],
        mood: "concerned",
        note: ["我们发现了一个问题 + show it: report facts first, ask for the cause next.", "我们发现了một vấn đề rồi chỉ ra: báo sự thật trước, hỏi nguyên nhân sau."],
        t: [
          [
            [
              ["刘小姐说按钮有问题？你给我看看。", "Ms Liu says there's a button problem? Show me.", "Cô Lưu nói nút bấm có vấn đề? Cháu cho tôi xem."],
              ["我看到了，是控制面板里面的卡扣没装好。", "I see it: the clips inside the control panel weren't fitted properly.", "Tôi thấy rồi, là khóa gài bên trong bảng điều khiển lắp chưa chuẩn."],
              [
                ["我们发现了一个问题：二档和定时按钮松动，您按一下。", "We found a problem: speed 2 and timer are loose. Press them.", "Chúng cháu phát hiện một vấn đề: nút số 2 và hẹn giờ bị lỏng, chú bấm thử."],
                ["这两个按钮按下去会晃，是什么原因？", "These two buttons wobble. What's the cause?", "Hai nút này bấm xuống bị lắc, nguyên nhân là gì ạ?"],
              ],
            ],
            [
              ["按钮哪里不对？你说具体一点。", "What's wrong with the buttons? Be specific.", "Nút bấm sai chỗ nào? Cháu nói cụ thể hơn."],
              ["明白了，问题在控制面板的装配。", "I see, the problem is in the control-panel assembly.", "Hiểu rồi, vấn đề nằm ở khâu lắp bảng điều khiển."],
              [
                ["二档和定时这两个按钮松动，其他的没问题。", "Speed 2 and timer are loose; the others are fine.", "Hai nút số 2 và hẹn giờ bị lỏng, các nút khác không sao."],
                ["按钮按下去以后不能马上回来。", "The buttons don't spring back right away.", "Nút bấm xuống xong không bật lại ngay."],
              ],
            ],
            [
              ["样品你们测试过了？发现了什么？", "You've tested the sample? What did you find?", "Mẫu các cháu thử rồi à? Phát hiện gì?"],
              ["谢谢你们的反馈，我拆开检查一下原因。", "Thanks for the feedback. I'll open it up and check the cause.", "Cảm ơn các cháu phản hồi, tôi tháo ra kiểm tra nguyên nhân."],
              [
                ["电源线符合要求，但是两个按钮松动。", "The cord meets the spec, but two buttons are loose.", "Dây nguồn đạt yêu cầu, nhưng hai nút bị lỏng."],
                ["我们拍了视频，按钮的问题很明显。", "We filmed it; the button issue is obvious.", "Chúng cháu quay video rồi, vấn đề nút bấm rất rõ."],
              ],
            ],
          ],
          [
            [
              ["原因找到了：卡扣装得不到位。你们觉得怎么改进比较好？", "Found the cause: the clips weren't seated fully. How should we improve it?", "Tìm ra nguyên nhân rồi: khóa gài lắp chưa đúng vị trí. Các cháu thấy cải tiến thế nào thì tốt?"],
              ["好，我们改模具，再加一道检查。", "OK, we'll modify the mould and add a check step.", "Được, chúng tôi sửa khuôn, thêm một bước kiểm tra."],
              [
                ["装配以后能不能每台都按一下检查？", "Could every unit get a press check after assembly?", "Lắp xong có thể bấm kiểm tra từng cái không ạ?"],
                ["卡扣能不能做得更紧一点？", "Could the clips be made tighter?", "Khóa gài có làm chặt hơn được không ạ?"],
              ],
            ],
            [
              ["这个问题我们改进以后，再做一版样品给你们。", "Once we've improved this, we'll make another sample for you.", "Vấn đề này chúng tôi cải tiến xong sẽ làm thêm một bản mẫu cho các cháu."],
              ["好，赵经理也会一起检查。", "Good, Manager Zhao will check it too.", "Được, trưởng phòng Triệu cũng sẽ kiểm cùng."],
              [
                ["谢谢！新样品出来请通知我们。", "Thanks! Please let us know when it's ready.", "Cảm ơn chú! Mẫu mới ra nhờ báo chúng cháu."],
                ["好的，这次我们想一起看质量检查。", "OK, this time we'd like to watch the quality check.", "Vâng, lần này chúng cháu muốn cùng xem kiểm tra chất lượng."],
              ],
            ],
            [
              ["你们反馈得很及时。以后有问题都这样直接说。", "Your feedback was timely. Always tell us straight like this.", "Các cháu phản hồi rất kịp thời. Sau này có vấn đề cứ nói thẳng như vậy."],
              ["好，有问题早发现，大家都省事。", "Good, catching problems early saves everyone trouble.", "Được, phát hiện sớm thì ai cũng đỡ việc."],
              [
                ["好的，我们也会把检查记录发给您。", "Sure, we'll send you our check records too.", "Vâng, chúng cháu cũng sẽ gửi biên bản kiểm tra cho chú."],
                ["谢谢李工，您解释得很清楚。", "Thank you, you explained it clearly.", "Cảm ơn kỹ sư Lý, chú giải thích rất rõ."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e3",
        title: ["了解抽检与全检标准", "Understanding quality inspection", "Tìm hiểu tiêu chuẩn kiểm tra xác suất và toàn bộ"],
        bg: "dongguan_qc_testing_lab",
        npc: ZHAO,
        hot: ["chart", "bin", "report"],
        vocab: ["质量", "检验", "抽检", "全检", "标准", "合格"],
        mood: "explaining",
        note: ["抽检和全检有什么区别 asks for the difference: a clean way to learn two terms at once.", "抽检和全检有什么区别 hỏi điểm khác nhau: cách gọn để học hai thuật ngữ."],
        t: [
          [
            [
              ["我是质量经理赵经理。我们的检验分两种：抽检和全检。你们了解吗？", "I'm Zhao, the quality manager. We inspect two ways: sampling and 100%. Familiar with them?", "Tôi là trưởng phòng chất lượng Triệu. Chúng tôi kiểm tra theo hai cách: xác suất và toàn bộ. Anh/chị có biết không?"],
              ["抽检是检查一部分，全检是每一台都检查。", "Sampling checks a portion; 100% checks every unit.", "Kiểm xác suất là kiểm một phần, kiểm toàn bộ là kiểm từng cái."],
              [
                ["不太了解。抽检和全检有什么区别？", "Not really. What's the difference between them?", "Không rõ lắm. Kiểm xác suất và kiểm toàn bộ khác nhau thế nào?"],
                ["听说过，抽检是不是只检查一部分？", "I've heard of them. Does sampling check only part?", "Có nghe qua, kiểm xác suất có phải chỉ kiểm một phần không?"],
              ],
            ],
            [
              ["外观、电气安全、装配，我们都有标准。你们最关心哪个？", "We have standards for appearance, electrical safety and assembly. Which concerns you most?", "Ngoại hình, an toàn điện, lắp ráp chúng tôi đều có tiêu chuẩn. Anh/chị quan tâm cái nào nhất?"],
              ["好，按钮这次我们会全检。", "OK, this time we'll check every button.", "Được, lần này nút bấm chúng tôi sẽ kiểm toàn bộ."],
              [
                ["我们最关心装配，因为上次按钮松动。", "Assembly, because of the loose buttons last time.", "Chúng tôi quan tâm nhất là lắp ráp, vì lần trước nút bị lỏng."],
                ["电气安全和按钮都很重要。", "Electrical safety and the buttons both matter.", "An toàn điện và nút bấm đều quan trọng."],
              ],
            ],
            [
              ["这张表是我们的检验标准。合格的放这边，不合格的放红箱子。", "This chart is our inspection standard. Passes go here, rejects in the red bin.", "Bảng này là tiêu chuẩn kiểm tra. Hàng đạt để bên này, không đạt để thùng đỏ."],
              ["一批三百台，我们抽检三十二台。", "For a batch of 300, we sample 32 units.", "Một lô ba trăm cái, chúng tôi kiểm xác suất ba mươi hai cái."],
              [
                ["很清楚。一批货要抽检多少台？", "Very clear. How many units do you sample per batch?", "Rất rõ. Một lô hàng kiểm xác suất bao nhiêu cái?"],
                ["红箱子里的东西怎么处理？", "What happens to what's in the red bin?", "Hàng trong thùng đỏ xử lý thế nào?"],
              ],
            ],
          ],
          [
            [
              ["什么时候用全检，你觉得呢？", "When do you think 100% inspection should be used?", "Theo anh/chị khi nào thì dùng kiểm toàn bộ?"],
              ["对，有问题的地方就全检。", "Right, where there's been a problem, check everything.", "Đúng, chỗ nào từng có vấn đề thì kiểm toàn bộ."],
              [
                ["以前有问题的地方，比如按钮，应该全检。", "Where there was a problem before, like the buttons.", "Những chỗ trước đây có vấn đề, như nút bấm, nên kiểm toàn bộ."],
                ["安全的项目应该全检吧？", "Safety items should be 100% checked, right?", "Hạng mục an toàn nên kiểm toàn bộ phải không?"],
              ],
            ],
            [
              ["检验合格以后，我们会给每批货一份质检报告。", "Once a batch passes, we give it a QC report.", "Kiểm đạt xong, mỗi lô hàng chúng tôi sẽ có một bản báo cáo kiểm tra."],
              ["可以，出货前发给你们。", "Sure, we'll send it before shipping.", "Được, trước khi xuất sẽ gửi cho các anh/chị."],
              [
                ["太好了，报告可以发给我们吗？", "Great. Can you send us the reports?", "Tuyệt quá, báo cáo gửi cho chúng tôi được không?"],
                ["报告里有抽检的数量吗？", "Does the report show the sample size?", "Trong báo cáo có số lượng kiểm xác suất không?"],
              ],
            ],
            [
              ["你们越南有没有自己的质量标准？", "Does Vietnam have its own quality standards for these?", "Việt Nam có tiêu chuẩn chất lượng riêng không?"],
              ["好，你发给我，我对照一下。", "OK, send it over and I'll compare.", "Được, anh/chị gửi tôi, tôi đối chiếu."],
              [
                ["有，电器要符合越南的安全标准。", "Yes, appliances must meet Vietnamese safety standards.", "Có, đồ điện phải đạt tiêu chuẩn an toàn của Việt Nam."],
                ["有，我回去把标准发给您。", "Yes, I'll send you the standard when I'm back.", "Có, về tôi gửi tiêu chuẩn cho chị."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e4",
        title: ["确认二版样品达标", "Agreeing on a revised sample", "Xác nhận mẫu bản hai đạt chuẩn"],
        bg: "dongguan_qc_testing_lab",
        npc: CHEN,
        hot: ["sample", "meter", "chart"],
        vocab: ["重新生产", "调整", "确认", "通过", "标准", "满意"],
        mood: "happy_delighted",
        note: ["符合标准，可以确认 is the formal sign-off sentence.", "符合标准，可以确认 là câu duyệt chính thức."],
        t: [
          [
            [
              ["二版样品重新生产好了。你测了按钮和电源线，结果怎么样？", "The second revision is made. You tested the buttons and cord. Results?", "Mẫu bản hai làm lại xong rồi. Em thử nút và dây nguồn rồi, kết quả thế nào?"],
              ["好，那我们就确认这一版。", "Good, then we approve this version.", "Tốt, vậy mình duyệt bản này."],
              [
                ["按钮很紧，电源线一米八，都符合标准，可以确认。", "Buttons are firm, the cord is 1.8 m: all within spec. We can approve.", "Nút rất chắc, dây nguồn 1,8 m, đều đạt tiêu chuẩn, có thể duyệt ạ."],
                ["这次都通过了，我很满意。", "Everything passed this time. I'm satisfied.", "Lần này đạt hết rồi, em rất hài lòng."],
              ],
            ],
            [
              ["李工说他们调整了卡扣。你按一千次了吗？", "李工 says they adjusted the clips. Have you pressed it a thousand times?", "Kỹ sư Lý nói họ chỉnh khóa gài rồi. Em bấm một nghìn lần chưa?"],
              ["很好，有数据，我们就放心了。", "Good; with data we can be confident.", "Tốt, có số liệu thì mình yên tâm."],
              [
                ["测试机按了一千次，按钮还是很紧。", "The test rig pressed it a thousand times; still firm.", "Máy thử bấm một nghìn lần, nút vẫn rất chắc."],
                ["按了一千次，没有松动，通过了。", "A thousand presses, no looseness: passed.", "Bấm một nghìn lần, không lỏng, đạt rồi ạ."],
              ],
            ],
            [
              ["这一版你满意吗？我们要给王总一个确认。", "Are you satisfied with this version? We need to confirm to Mr Wang.", "Bản này em hài lòng không? Mình phải xác nhận với Vương tổng."],
              ["好，你写确认邮件，我签字。", "OK, you write the confirmation email and I'll sign.", "Được, em viết email xác nhận, anh ký."],
              [
                ["满意，按钮和电源线都调整好了。", "Yes, the buttons and cord are both fixed.", "Hài lòng ạ, nút và dây nguồn đều chỉnh xong."],
                ["很满意，我觉得可以通过。", "Very; I think it can pass.", "Rất hài lòng, em thấy có thể duyệt."],
              ],
            ],
          ],
          [
            [
              ["样品确认以后，这一台要封样。你知道为什么吗？", "Once approved, this unit is sealed as the golden sample. Know why?", "Duyệt mẫu xong, cái này phải niêm phong làm mẫu chuẩn. Em biết vì sao không?"],
              ["对，以后有争议就看封样。", "Right, in any dispute we refer to the sealed sample.", "Đúng, sau này có tranh chấp thì xem mẫu niêm phong."],
              [
                ["以后生产要跟这台一样，可以对照检查。", "Production must match it, so we can compare against it.", "Sau này sản xuất phải giống cái này, có thể đối chiếu kiểm tra."],
                ["是为了以后检验有一个标准吧？", "So future inspections have a standard?", "Là để sau này kiểm tra có một chuẩn phải không ạ?"],
              ],
            ],
            [
              ["这次你发现了按钮的问题，做得很好。", "You caught the button problem this time. Well done.", "Lần này em phát hiện ra lỗi nút bấm, làm tốt lắm."],
              ["不错，继续保持。", "Good, keep it up.", "Được lắm, cứ giữ vững nhé."],
              [
                ["谢谢经理，我会更仔细地检查。", "Thank you, I'll check even more carefully.", "Cảm ơn anh, em sẽ kiểm tra cẩn thận hơn nữa."],
                ["是赵经理教我抽检和全检的。", "Manager Zhao taught me sampling and 100% checks.", "Là trưởng phòng Triệu dạy em kiểm xác suất và toàn bộ."],
              ],
            ],
            [
              ["下一步是什么，你清楚吗？", "Are you clear on the next step?", "Em có rõ bước tiếp theo là gì không?"],
              ["对，回去以后写报告。", "Right, write the report when we're back.", "Đúng, về rồi viết báo cáo."],
              [
                ["带样品回越南，写考察报告给公司。", "Bring the sample to Vietnam and write the assessment report.", "Mang mẫu về Việt Nam, viết báo cáo khảo sát cho công ty."],
                ["先封样，再准备试订单的合同。", "Seal the sample, then prepare the trial order contract.", "Niêm phong mẫu trước, rồi chuẩn bị hợp đồng đơn thử."],
              ],
            ],
          ],
        ],
      },
      {
        id: "e5",
        title: ["带回样品并提交考察报告", "Returning to Vietnam", "Mang mẫu về và nộp báo cáo khảo sát"],
        bg: "hcmc_trading_office",
        npc: CHEN,
        hot: ["sample", "board", "laptop"],
        vocab: ["带回", "报告", "确认", "测试", "下一步", "计划"],
        note: ["我的结论是… then the next step: the shape of a short business report.", "我的结论是… rồi bước tiếp theo: khung của một báo cáo ngắn."],
        t: [
          [
            [
              ["样品带回来了，报告写好了吗？给我讲讲你的结论。", "The sample is back. Is the report done? Tell me your conclusion.", "Mẫu mang về rồi, báo cáo viết xong chưa? Nói anh nghe kết luận của em."],
              ["很好，报告写得很清楚。下一步准备试订单。", "Very good, a clear report. Next step: the trial order.", "Tốt lắm, báo cáo viết rất rõ. Bước tiếp theo là chuẩn bị đơn thử."],
              [
                ["我的结论是：王总的工厂可以合作，下一步先下试订单。", "My conclusion: we can work with Mr Wang's factory; next, a trial order.", "Kết luận của em là: có thể hợp tác với nhà máy Vương tổng, bước tiếp theo là đặt đơn thử."],
                ["报告写好了，样品测试都通过了。", "The report's done; the sample passed every test.", "Báo cáo xong rồi ạ, mẫu thử đều đạt."],
              ],
            ],
            [
              ["这次考察，你觉得工厂有什么优点和问题？", "From this visit, what are the factory's strengths and problems?", "Chuyến khảo sát này em thấy nhà máy có ưu điểm và vấn đề gì?"],
              ["说得客观，这就是好报告。", "Objective. That's a good report.", "Nói khách quan, đó là báo cáo tốt."],
              [
                ["优点是质量检查很认真，问题是装配要多注意。", "Strength: careful QC. Problem: assembly needs attention.", "Ưu điểm là kiểm tra chất lượng rất kỹ, vấn đề là khâu lắp ráp phải chú ý hơn."],
                ["工厂反应很快，但是第一版样品有问题。", "They respond fast, though the first sample had issues.", "Nhà máy phản ứng nhanh, nhưng mẫu bản đầu có vấn đề."],
              ],
            ],
            [
              ["王总在等我们确认。你的计划是什么？", "Mr Wang is waiting for us to confirm. What's your plan?", "Vương tổng đang chờ mình xác nhận. Kế hoạch của em là gì?"],
              ["好，按这个计划做。", "Good, go with that plan.", "Được, cứ làm theo kế hoạch này."],
              [
                ["下周确认试订单，下个月开始生产。", "Confirm the trial next week, start production next month.", "Tuần sau xác nhận đơn thử, tháng sau bắt đầu sản xuất."],
                ["先让客户测试样品，再确认订单。", "Let customers test the sample first, then confirm.", "Cho khách thử mẫu trước rồi xác nhận đơn."],
              ],
            ],
          ],
          [
            [
              ["样品放在办公室，客户来了可以看看。你觉得他们会喜欢吗？", "Let's keep the sample in the office for customers to see. Will they like it?", "Để mẫu ở văn phòng, khách đến có thể xem. Em nghĩ họ có thích không?"],
              ["希望如此。项目看板也更新一下。", "Hope so. Update the project board too.", "Mong là vậy. Cập nhật luôn bảng dự án nhé."],
              [
                ["会的，小、安静，电源线也够长。", "They will: small, quiet and the cord is long enough.", "Sẽ thích ạ, nhỏ, êm, dây nguồn cũng đủ dài."],
                ["我觉得会，我先给几个老客户看看。", "I think so; I'll show a few regular customers first.", "Em nghĩ là có, em cho vài khách quen xem trước."],
              ],
            ],
            [
              ["这次出差，你学到最多的是什么？", "What did you learn most on this trip?", "Chuyến công tác này em học được nhiều nhất là gì?"],
              ["对，样品是采购的第一道关。", "Right, the sample is purchasing's first checkpoint.", "Đúng, hàng mẫu là cửa ải đầu tiên của thu mua."],
              [
                ["测试样品要很仔细，问题要早发现。", "Test samples carefully and catch problems early.", "Thử mẫu phải rất cẩn thận, vấn đề phải phát hiện sớm."],
                ["学到了抽检、全检，还有怎么反馈问题。", "Sampling, 100% checks, and how to report problems.", "Học được kiểm xác suất, toàn bộ, và cách phản hồi vấn đề."],
              ],
            ],
            [
              ["试订单的合同，你来准备吧。", "You prepare the trial order contract.", "Hợp đồng đơn thử em chuẩn bị nhé."],
              ["好，有问题随时问我。", "Good, ask me anytime.", "Được, có gì cứ hỏi anh."],
              [
                ["好的，我按报价单和样品确认写合同。", "OK, I'll write it from the quotation and sample approval.", "Vâng, em viết hợp đồng theo bảng báo giá và biên bản duyệt mẫu."],
                ["没问题，周五以前给您。", "No problem, you'll have it by Friday.", "Không vấn đề, trước thứ Sáu em gửi anh."],
              ],
            ],
          ],
        ],
      },
    ],
  },
];
