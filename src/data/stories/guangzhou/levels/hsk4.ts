import type { ArcSrc } from "@/data/story/author";
import { G, MEAT, VEG } from "../zones";

/** HSK 4 · 熟悉广州菜市场 Getting familiar with Guangzhou markets: a Cantonese soup meal, then shopping problems. */
export const GZM_HSK4: ArcSrc[] = [
  {
    id: "arc1",
    title: ["给家人准备一顿粤菜", "Preparing a Cantonese Meal for Family", "Nấu một bữa cơm Quảng Đông cho gia đình"],
    summary: ["Plan a soup (煲汤) with the vegetable seller, pair winter melon, corn and ribs, have the ribs chopped, and check your list.", "Lên kế hoạch nấu canh (煲汤) với cô bán rau, kết hợp bí đao, ngô và sườn, nhờ chặt sườn, rồi kiểm tra danh sách."],
    events: [
      {
        id: "e1",
        title: ["计划今天的菜单", "Plan today's menu", "Lên thực đơn hôm nay"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("winter_melon", "corn", "radish"),
        remember: { goal: "冬瓜玉米排骨汤" },
        opts: [
          ["我想煲一锅汤，需要买些什么？", "I want to make a pot of soup. What should I buy?", "Tôi muốn nấu một nồi canh, cần mua những gì?", true, ["煲汤 = slow-simmer a soup, the heart of Cantonese home cooking.", "煲汤 = hầm canh, linh hồn của bữa cơm gia đình Quảng Đông."]],
          ["今天煲什么汤比较好？", "What soup would be good today?", "Hôm nay nấu canh gì thì ngon?"],
          ["我第一次煲汤，你可以推荐一下吗？", "It's my first time making soup. Could you recommend something?", "Lần đầu tôi nấu canh, bạn gợi ý giúp được không?"],
        ],
        wrong: [
          ["我想煲一部电影。", "I want to simmer a film.", "Tôi muốn hầm một bộ phim."],
          ["汤太热了，我去游泳。", "The soup's too hot, I'm going swimming.", "Canh nóng quá, tôi đi bơi."],
          ["我只喝可乐，不喝汤，帮我选汤料。", "I only drink cola, not soup. Choose soup ingredients for me.", "Tôi chỉ uống cô-ca, không ăn canh, chọn đồ nấu canh giúp tôi."],
        ],
        v: [
          { npc: ["又见面了！今天想做什么菜？", "Good to see you again! What are you cooking today?", "Lại gặp rồi! Hôm nay định nấu gì?"], ok: ["天热，冬瓜玉米排骨汤最好，冬瓜和玉米在我这儿买。", "It's hot, so winter melon, corn and rib soup is best. Get the melon and corn from me.", "Trời nóng, canh bí đao ngô sườn là ngon nhất, bí và ngô mua ở chỗ tôi."] },
          { npc: ["一家人吃饭吗？", "Cooking for the family?", "Nấu cho cả nhà à?"], ok: ["广州人吃饭一定要有汤，冬瓜汤清热。", "In Guangzhou a meal needs soup. Winter-melon soup is cooling.", "Người Quảng Châu ăn cơm phải có canh, canh bí đao giải nhiệt."] },
          { npc: ["你好，买菜做饭啊？", "Hi, shopping for dinner?", "Chào bạn, đi chợ nấu cơm à?"], ok: ["煲汤简单：冬瓜、玉米，再去买点排骨。", "Soup is easy: winter melon, corn, then go and get some ribs.", "Nấu canh đơn giản: bí đao, ngô, rồi đi mua ít sườn."] },
        ],
      },
      {
        id: "e2",
        title: ["选择煲汤食材", "Pick the soup ingredients", "Chọn đồ nấu canh"],
        bg: "gzm_meat",
        npc: MEAT,
        hot: G("ribs", "pork_bones", "c1@corn"),
        recall: [{ when: "goal", npc: ["你要煲{goal}是吧？排骨我给你挑好的。", "You're making {goal}, right? I'll pick good ribs for you.", "Bạn nấu {goal} phải không? Sườn để tôi chọn cho."] }],
        opts: [
          ["冬瓜、玉米和排骨，这些食材适合一起煮吗？", "Winter melon, corn and ribs: do these go well together?", "Bí đao, ngô và sườn, mấy thứ này nấu chung được không?", true, ["适合 + verb = be suitable for. 适合一起煮 = good to cook together.", "适合 + động từ = phù hợp để… 适合一起煮 = hợp nấu chung."]],
          ["煲汤用排骨好还是猪骨好？", "For soup, ribs or pork bones?", "Nấu canh dùng sườn hay xương heo thì tốt?"],
          ["排骨配冬瓜，味道怎么样？", "How do ribs taste with winter melon?", "Sườn với bí đao thì vị thế nào?"],
        ],
        wrong: [
          ["排骨适合一起去看电影吗？", "Are ribs good to go to the cinema with?", "Sườn có hợp đi xem phim cùng không?"],
          ["我想用冬瓜做蛋糕。", "I want to make a cake with winter melon.", "Tôi muốn làm bánh kem bằng bí đao."],
          ["这些食材不能吃。", "These ingredients can't be eaten.", "Mấy thứ này không ăn được."],
        ],
        v: [
          { npc: ["要排骨啊？做什么？", "Ribs? What for?", "Lấy sườn à? Nấu gì?"], ok: ["很适合！排骨出味，冬瓜清甜。", "Perfect! The ribs give flavour and the melon a light sweetness.", "Rất hợp! Sườn ra vị, bí đao ngọt thanh."] },
          { npc: ["煲汤还是红烧？", "Soup or braising?", "Nấu canh hay kho?"], ok: ["煲汤用排骨最好，肉多又有骨头。", "Ribs are best for soup: plenty of meat and bone.", "Nấu canh dùng sườn là tốt nhất, nhiều thịt lại có xương."] },
          { npc: ["这排骨今天刚到。", "These ribs just came in today.", "Sườn này hôm nay mới về."], ok: ["一起煲两个小时，很香。", "Simmer them together two hours; it smells wonderful.", "Hầm chung hai tiếng, thơm lắm."] },
        ],
      },
      {
        id: "e3",
        title: ["挑选新鲜蔬菜", "Pick fresh vegetables", "Chọn rau tươi"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("winter_melon", "corn", "choy_sum"),
        recall: [
          { when: "dislike:苦瓜", npc: ["我记得你不吃苦瓜，今天给你留了菜心。", "I remember you don't eat bitter melon. I kept some choy sum for you.", "Tôi nhớ bạn không ăn mướp đắng, hôm nay để dành cải ngồng cho bạn."] },
          { when: "goal", npc: ["煲汤的冬瓜和玉米我都给你准备好了。", "I've got the winter melon and corn ready for your soup.", "Bí đao và ngô nấu canh tôi chuẩn bị sẵn cho bạn rồi."] },
        ],
        opts: [
          ["这个菜今天新鲜吗？", "Is this vegetable fresh today?", "Rau này hôm nay tươi không?", true],
          ["冬瓜要怎么挑？", "How do you choose a winter melon?", "Chọn bí đao thế nào?"],
          ["这根玉米甜不甜？", "Is this corn sweet?", "Bắp ngô này ngọt không?"],
        ],
        wrong: [
          ["这个菜昨天去哪儿了？", "Where did this vegetable go yesterday?", "Hôm qua rau này đi đâu?"],
          ["新鲜的我不要，给我旧的。", "I don't want fresh, give me old ones.", "Rau tươi tôi không lấy, cho tôi rau cũ."],
          ["我想挑一个男朋友。", "I want to pick a boyfriend.", "Tôi muốn chọn một người bạn trai."],
        ],
        v: [
          { npc: ["冬瓜要整个还是一块？", "Whole winter melon or a piece?", "Lấy nguyên quả bí hay một miếng?"], ok: ["新鲜！你看切口，很白很水。", "Fresh! Look at the cut, white and juicy.", "Tươi! Nhìn vết cắt xem, trắng và mọng nước."] },
          { npc: ["玉米今天很甜。", "The corn is really sweet today.", "Ngô hôm nay ngọt lắm."], ok: ["选皮绿绿的、拿起来重的。", "Choose ones with green skin that feel heavy.", "Chọn quả vỏ xanh, cầm lên thấy nặng."] },
          { npc: ["看中哪个了？", "Seen one you like?", "Ưng cái nào chưa?"], ok: ["放心，早上五点刚进的货。", "Don't worry, it came in at five this morning.", "Yên tâm, năm giờ sáng mới nhập hàng."] },
        ],
      },
      {
        id: "e4",
        title: ["购买排骨", "Buy the ribs", "Mua sườn"],
        bg: "gzm_meat",
        npc: MEAT,
        hot: G("ribs", "block", "prep"),
        remember: { buy: ["ribs"] },
        opts: [
          ["哪种排骨比较适合煲汤？麻烦帮我剁成小块。", "Which ribs are best for soup? Please chop them small.", "Loại sườn nào hợp nấu canh? Phiền chặt nhỏ giúp tôi.", true, ["麻烦 + verb = would you mind … : polite and very common at the butcher's.", "麻烦 + động từ = phiền bạn…: lịch sự, rất hay dùng ở sạp thịt."]],
          ["我要一斤排骨，煲汤用的。", "One jin of ribs, for soup.", "Cho một cân sườn, để nấu canh."],
          ["这些排骨可以帮我剁小一点吗？", "Could you chop these ribs a bit smaller?", "Chặt sườn nhỏ hơn chút giúp tôi được không?"],
        ],
        wrong: [
          ["麻烦帮我剁一下西瓜皮鞋。", "Please chop my watermelon leather shoes.", "Phiền chặt giúp đôi giày da dưa hấu."],
          ["排骨不要骨头，也不要肉。", "Ribs with no bone and no meat.", "Sườn không xương, không thịt."],
          ["我喜欢看排骨跳舞。", "I like watching ribs dance.", "Tôi thích xem sườn nhảy múa."],
        ],
        v: [
          { npc: ["排骨要哪种？", "Which ribs?", "Lấy loại sườn nào?"], ok: ["煲汤用这种，骨头多一点，我给你剁好。", "For soup take these, a bit more bone. I'll chop them.", "Nấu canh dùng loại này, nhiều xương hơn chút, tôi chặt sẵn cho."] },
          { npc: ["二十八一斤，要多少？", "Twenty-eight a jin. How much?", "Hai mươi tám tệ một cân, lấy bao nhiêu?"], ok: ["好，剁成小块，方便煲。", "OK, chopped small, easy for the pot.", "Được, chặt miếng nhỏ, dễ hầm."] },
          { npc: ["要不要剁？", "Want them chopped?", "Có chặt không?"], ok: ["没问题，大小一样，熟得快。", "No problem, all the same size so they cook evenly.", "Không vấn đề, miếng đều nhau, chín nhanh."] },
        ],
      },
      {
        id: "e5",
        title: ["核对购物清单", "Check the shopping list", "Kiểm tra danh sách mua"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("winter_melon", "corn", "g12@scallion"),
        opts: [
          ["我还差两样东西没买。", "I've still got two things left to buy.", "Tôi còn thiếu hai thứ chưa mua.", true, ["差 = be short of. 还差两样 = still two items short.", "差 = thiếu. 还差两样 = còn thiếu hai thứ."]],
          ["我看看清单……还要玉米和葱。", "Let me check the list… I still need corn and spring onions.", "Để tôi xem danh sách… còn cần ngô và hành."],
          ["冬瓜买了，玉米还没买。", "I've got the melon but not the corn yet.", "Bí đao mua rồi, ngô chưa mua."],
        ],
        wrong: [
          ["我差两岁就二十了。", "I'm two years short of twenty.", "Tôi còn hai tuổi nữa là hai mươi."],
          ["清单我吃掉了。", "I ate the list.", "Tôi ăn mất danh sách rồi."],
          ["东西都买完了，再买十斤冬瓜。", "I've bought everything, ten more jin of melon.", "Mua đủ hết rồi, mua thêm mười cân bí."],
        ],
        v: [
          { npc: ["都买齐了吗？", "Got everything?", "Mua đủ chưa?"], ok: ["玉米在这儿，葱送你一把。", "Corn's here, and have a bunch of spring onions on me.", "Ngô đây, tặng bạn một bó hành."] },
          { npc: ["还要什么？我帮你看看。", "What else? I'll help you check.", "Còn gì nữa? Để tôi xem giúp."], ok: ["两样都有，一起称。", "I've got both, I'll weigh them together.", "Hai thứ đều có, cân chung luôn."] },
          { npc: ["排骨买好了？", "Got the ribs?", "Mua sườn chưa?"], ok: ["好，冬瓜、玉米都齐了。", "Good, melon and corn, all set.", "Được, bí đao, ngô đủ cả rồi."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["买东西遇到问题", "Handling Shopping Problems", "Xử lý sự cố khi mua"],
    summary: ["The scale shows more than you asked for and the vendor bagged the wrong greens. Ask politely to re-weigh, exchange and confirm.", "Cân cho nhiều hơn bạn yêu cầu và người bán bỏ nhầm rau. Lịch sự nhờ cân lại, đổi hàng và xác nhận."],
    events: [
      {
        id: "e1",
        title: ["发现重量不对", "Spot the wrong weight", "Phát hiện cân sai"],
        bg: "gzm_scale",
        npc: VEG,
        mood: "surprised",
        hot: G("pan@choy_sum", "weight", "jin_chart"),
        opts: [
          ["我刚才要的是半斤，好像称多了一点。", "I asked for half a jin; I think that's a bit over.", "Lúc nãy tôi lấy nửa cân, hình như cân dư một chút.", true, ["好像 (it seems) softens a complaint: you note it, you don't accuse.", "好像 (hình như) làm câu phàn nàn nhẹ đi: bạn chỉ ra, không buộc tội."]],
          ["这是六两，我只要五两。", "That's six liang; I only want five.", "Đây là sáu lạng, tôi chỉ cần năm lạng."],
          ["不好意思，我要的是半斤。", "Sorry, I asked for half a jin.", "Xin lỗi, tôi lấy nửa cân thôi."],
        ],
        wrong: [
          ["你的秤是假的，我要报警！", "Your scale is fake, I'm calling the police!", "Cân của bạn là giả, tôi gọi công an!"],
          ["多了更好，不用给钱吧。", "More is better; I needn't pay, right?", "Dư càng tốt, khỏi trả tiền nhé."],
          ["六两和半斤一样。", "Six liang and half a jin are the same.", "Sáu lạng với nửa cân như nhau."],
        ],
        v: [
          { npc: ["好了，六两，三块六。", "There, six liang, three sixty.", "Xong, sáu lạng, ba tệ sáu."], ok: ["哎呀，不好意思，多了一点。", "Oh, sorry, a little over.", "Ôi, xin lỗi, dư một chút."] },
          { npc: ["称好了，你看。", "Weighed, look.", "Cân xong rồi, xem đi."], ok: ["对对，你要半斤，我看错了。", "Right, right, you wanted half a jin. My mistake.", "Đúng rồi, bạn lấy nửa cân, tôi nhìn nhầm."] },
          { npc: ["多一点可以吗？", "A bit over OK?", "Dư một chút được không?"], ok: ["好，那我拿掉一点。", "OK, I'll take some off.", "Được, vậy tôi bớt ra một ít."] },
        ],
      },
      {
        id: "e2",
        title: ["重新称重", "Re-weigh it", "Cân lại"],
        bg: "gzm_scale",
        npc: VEG,
        hot: G("pan@choy_sum", "scale", "weight"),
        prop: { type: "jin_scale", prompt: ["The scale shows 6 两. Take some off until it reads 半斤 (5 两).", "Cân đang hiện 6 lạng. Bớt ra cho đến khi còn 半斤 (5 lạng)."], item: "choy_sum", target: 5, start: 6 },
        opts: [
          ["能不能重新称一下？", "Could you weigh it again?", "Cân lại giúp được không?", true, ["能不能 + verb is a polite request: can you …?", "能不能 + động từ là lời nhờ lịch sự: … được không?"]],
          ["麻烦再称一次，现在是{qty}吗？", "Please weigh it once more. Is it {qty} now?", "Phiền cân lại lần nữa, giờ là {qty} chưa?"],
          ["拿掉一点，再称一下吧。", "Take a little off and weigh it again.", "Bớt một chút rồi cân lại nhé."],
        ],
        wrong: [
          ["能不能重新称一下我？", "Could you weigh me again?", "Cân lại tôi được không?"],
          ["不用称了，我要十斤。", "Don't weigh it, I want ten jin.", "Không cần cân, tôi lấy mười cân."],
          ["你的秤会唱歌吗？", "Can your scale sing?", "Cân của bạn biết hát không?"],
        ],
        v: [
          { npc: ["那我再称一下。", "Let me weigh it again then.", "Vậy để tôi cân lại."], ok: ["好了，五两，刚好半斤，三块。", "There, five liang, exactly half a jin, three kuai.", "Xong, năm lạng, vừa nửa cân, ba tệ."] },
          { npc: ["你看秤，我拿掉一点。", "Watch the scale, I'll take some off.", "Nhìn cân đi, tôi bớt ra một ít."], ok: ["半斤，没错吧？", "Half a jin, right?", "Nửa cân, đúng chưa?"] },
          { npc: ["不好意思，我重新称。", "Sorry, I'll weigh it again.", "Xin lỗi, tôi cân lại."], ok: ["这次准了，五两。", "Accurate this time, five liang.", "Lần này chuẩn rồi, năm lạng."] },
        ],
      },
      {
        id: "e3",
        title: ["发现买错了", "Wrong vegetable", "Phát hiện mua nhầm"],
        bg: "gzm_veg",
        npc: VEG,
        mood: "surprised",
        hot: G("choy_sum", "water_spinach", "lettuce"),
        opts: [
          ["我想买的不是这一种。", "This isn't the kind I wanted.", "Loại tôi muốn mua không phải loại này.", true],
          ["这是生菜，我要的是菜心。", "This is lettuce; I wanted choy sum.", "Đây là xà lách, tôi muốn cải ngồng."],
          ["好像拿错了，我要那个。", "I think you picked up the wrong one. I want that one.", "Hình như lấy nhầm rồi, tôi muốn cái kia."],
        ],
        wrong: [
          ["我想买的不是这一个城市。", "The one I wanted isn't this city.", "Cái tôi muốn mua không phải thành phố này."],
          ["错了没关系，你再送我十斤。", "Never mind the mistake, give me ten jin free.", "Nhầm không sao, tặng thêm tôi mười cân."],
          ["菜心和生菜都是水果。", "Choy sum and lettuce are both fruit.", "Cải ngồng và xà lách đều là trái cây."],
        ],
        v: [
          { npc: ["生菜给你装好了。", "Your lettuce is bagged.", "Xà lách bỏ túi xong rồi."], ok: ["哦，你要菜心？不好意思！", "Oh, you wanted choy sum? Sorry!", "Ồ, bạn lấy cải ngồng à? Xin lỗi!"] },
          { npc: ["空心菜，对吧？", "Water spinach, right?", "Rau muống phải không?"], ok: ["哎，我听错了，马上换。", "Ah, I misheard. I'll swap it now.", "Ơ, tôi nghe nhầm, đổi ngay."] },
          { npc: ["好了，拿好。", "There you go.", "Xong rồi, cầm lấy."], ok: ["是吗？我看看……真的拿错了。", "Really? Let me see… I did get the wrong one.", "Vậy à? Để xem… đúng là lấy nhầm."] },
        ],
      },
      {
        id: "e4",
        title: ["询问能不能换", "Ask to exchange", "Hỏi có đổi được không"],
        bg: "gzm_veg",
        npc: VEG,
        hot: G("choy_sum", "lettuce", "napa"),
        opts: [
          ["可以帮我换一下吗？", "Could you swap it for me?", "Đổi giúp tôi được không?", true],
          ["麻烦换成菜心，谢谢。", "Please change it to choy sum, thanks.", "Phiền đổi sang cải ngồng, cảm ơn."],
          ["能换的话，我要一样的分量。", "If you can swap it, the same amount, please.", "Nếu đổi được, cho tôi cùng số lượng."],
        ],
        wrong: [
          ["可以帮我换一下工作吗？", "Could you change my job for me?", "Đổi việc giúp tôi được không?"],
          ["不用换，我扔掉吧。", "No need to swap, I'll throw it away.", "Không cần đổi, tôi vứt đi."],
          ["换的话我要换你的手机。", "If we swap, I want your phone.", "Đổi thì tôi muốn đổi điện thoại của bạn."],
        ],
        v: [
          { npc: ["你要换成什么？", "What do you want instead?", "Bạn muốn đổi sang gì?"], ok: ["可以，可以，菜心给你。", "Sure, sure, here's the choy sum.", "Được chứ, cải ngồng đây."] },
          { npc: ["还没称吧？", "Not weighed yet, right?", "Chưa cân phải không?"], ok: ["没问题，换好了。", "No problem, swapped.", "Không vấn đề, đổi xong rồi."] },
          { npc: ["这个没问题，换吧。", "That's fine, let's swap.", "Cái này không sao, đổi đi."], ok: ["一样半斤，价钱也一样。", "Same half jin, same price.", "Cũng nửa cân, giá như nhau."] },
        ],
      },
      {
        id: "e5",
        title: ["确认处理结果", "Confirm the result", "Xác nhận kết quả"],
        bg: "gzm_scale",
        npc: VEG,
        hot: G("pan@choy_sum", "weight", "unit_price"),
        remember: { buy: ["choy_sum"] },
        opts: [
          ["麻烦再确认一下重量。", "Please double-check the weight.", "Phiền xác nhận lại trọng lượng.", true, ["确认一下 = confirm. Polite and neutral: nobody loses face.", "确认一下 = xác nhận. Lịch sự, trung tính: không ai mất mặt."]],
          ["现在是半斤，三块，对吗？", "It's half a jin now, three kuai, right?", "Giờ là nửa cân, ba tệ, đúng không?"],
          ["好，重量没问题了，谢谢你。", "Good, the weight's fine now. Thank you.", "Được, trọng lượng ổn rồi, cảm ơn bạn."],
        ],
        wrong: [
          ["麻烦确认一下我的生日。", "Please confirm my birthday.", "Phiền xác nhận ngày sinh của tôi."],
          ["我不看秤，你说多少就多少，再加五斤。", "I won't look; whatever you say, plus five jin.", "Tôi không xem cân, bạn nói bao nhiêu thì bấy nhiêu, thêm năm cân."],
          ["重量太轻了，我很生气。", "The weight is too light, I'm furious.", "Nhẹ quá, tôi rất tức."],
        ],
        v: [
          { npc: ["你自己看秤。", "Look at the scale yourself.", "Bạn tự nhìn cân đi."], ok: ["五两，三块，没错。", "Five liang, three kuai, correct.", "Năm lạng, ba tệ, không sai."] },
          { npc: ["这次没问题了吧？", "All good this time?", "Lần này ổn rồi chứ?"], ok: ["对，刚好。下次再来啊！", "Yes, spot on. Come again!", "Đúng, vừa khít. Lần sau lại đến nhé!"] },
          { npc: ["不好意思刚才弄错了。", "Sorry about the mix-up.", "Xin lỗi vừa rồi nhầm lẫn."], ok: ["没事，半斤，给你。", "No worries, half a jin, here you go.", "Không sao, nửa cân, của bạn đây."] },
        ],
      },
    ],
  },
];
