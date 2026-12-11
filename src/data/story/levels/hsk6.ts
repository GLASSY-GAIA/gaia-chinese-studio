import type { ArcSrc } from "../author";

/** HSK 6 · Complex social and practical interactions. */
export const HSK6: ArcSrc[] = [
  {
    id: "arc1",
    title: ["抢买单", "Polite Bill-Fighting", "Giành trả tiền"],
    summary: ["Insist gracefully on treating a Chinese friend who tries to pay first.", "Khéo léo giành mời người bạn Trung Quốc định trả tiền trước."],
    events: [
      {
        id: "e1",
        title: ["朋友偷偷买单", "Your friend sneaks off to pay", "Bạn lén đi trả tiền"],
        bg: "checkout_counter",
        npc: "local_friend_anu",
        hot: ["scanner:扫码", "receipt:账单", "card:手机"],
        opts: [
          ["哎，说好了这顿我请的，你可不能跟我抢！", "Hey, we agreed this meal's on me. You can't fight me for it!", "Này, đã nói bữa này tôi mời mà, cậu không được giành đâu nhé!", true, ["Bill-fighting is a ritual of friendship. Insist warmly two or three times.", "Giành trả tiền là nghi thức của tình bạn. Hãy nài nỉ thân tình hai ba lần."]],
          ["那好吧，谢谢你请客。", "Alright then, thanks for treating me.", "Thôi được, cảm ơn cậu đã mời."],
          ["我们还是AA吧。", "Let's just split it.", "Thôi mình chia đều đi."],
        ],
        v: [
          { npc: ["我已经跟服务员说了，这顿算我的。", "I've already told the server this meal's on me.", "Mình đã nói với nhân viên rồi, bữa này để mình."], ok: ["行行行，你都这么说了，下次我请回来！", "Fine, fine, if you put it like that. I'll treat you next time!", "Được rồi được rồi, cậu đã nói vậy thì lần sau mình mời lại!"] },
          { npc: ["你是客人，哪有让客人付钱的道理？", "You're the guest. Since when does a guest pay?", "Cậu là khách, làm gì có chuyện để khách trả tiền?"], ok: ["好吧好吧，拗不过你，下回可不许跟我抢。", "OK, OK, I can't win against you. But next time no fighting me.", "Thôi được, không cãi lại cậu, lần sau không được giành với mình đâu."] },
          { npc: ["别动别动，我扫码了啊！", "Don't move, I'm scanning!", "Đứng yên, mình quét mã rồi đây!"], ok: ["你呀，真够意思！那这次就听你的。", "You really are a true friend! This time we'll do it your way.", "Cậu đúng là tốt bụng! Lần này nghe cậu vậy."] },
        ],
      },
      {
        id: "e2",
        title: ["给台阶下", "Letting your friend save face", "Cho bạn đường lui"],
        bg: "checkout_counter",
        npc: "local_friend_anu",
        hot: ["receipt:账单", "gift:伴手礼", "sign:海底捞"],
        opts: [
          ["这样吧，今天我来，下次你带我去吃你们老家的火锅，怎么样？", "How about this: I pay today, and next time you take me for hot pot from your hometown?", "Thế này nhé, hôm nay mình trả, lần sau cậu dẫn mình đi ăn lẩu quê cậu, được không?", true, ["Offering a 'next time' lets the other person accept without losing face.", "Đề nghị 'lần sau' giúp người kia nhận lời mà không mất mặt."]],
          ["你不让我付，我就生气了。", "If you don't let me pay, I'll be upset.", "Cậu không cho mình trả là mình giận đấy."],
          ["那就一人一半吧。", "Then let's go halves.", "Vậy mỗi người một nửa đi."],
        ],
        v: [
          { npc: ["你每次都这样，让我多不好意思啊。", "You do this every time. It makes me feel so bad.", "Lần nào cậu cũng thế, làm mình ngại quá."], ok: ["一言为定！到时候你可别反悔。", "It's a deal! Don't go back on it.", "Nhất ngôn cửu đỉnh! Đến lúc đó đừng có nuốt lời."] },
          { npc: ["我是地主，你来我的城市，怎么能让你花钱？", "I'm the host here. You came to my city, how could I let you spend money?", "Mình là chủ nhà, cậu đến thành phố của mình, sao để cậu tốn tiền được?"], ok: ["好，就这么说定了，我先记下了！", "OK, it's settled. I'm writing that down!", "Được, quyết thế nhé, mình ghi nhớ đấy!"] },
          { npc: ["算了算了，咱俩别在收银台吵了，人家看着呢。", "Forget it, let's not argue at the counter, people are watching.", "Thôi thôi, hai đứa đừng cãi ở quầy thu ngân nữa, người ta nhìn kìa."], ok: ["哈哈，你说得对，那就听你的安排。", "Haha, you're right, we'll do it your way.", "Ha ha, cậu nói đúng, vậy nghe theo cậu."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["网红吃法", "Secret Viral Menu Hacks", "Cách ăn viral trên mạng"],
    summary: ["Ask the server to help with Xiaohongshu hacks: tomato-beef soup rice and gluten puffs stuffed with shrimp paste.", "Nhờ nhân viên làm theo mẹo trên Xiaohongshu: cơm chan canh cà chua bò và mì căn nhồi chả tôm."],
    events: [
      {
        id: "e1",
        title: ["番茄牛肉捞饭", "Tomato-beef soup rice", "Cơm chan canh cà chua bò"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["pot:番茄锅", "plate_l:捞派滑牛肉", "item:米饭"],
        opts: [
          ["我在小红书上看到一个番茄牛肉捞饭的吃法，你们能帮忙做吗？", "I saw a tomato-beef soup rice hack on Xiaohongshu. Could you help make it?", "Tôi thấy trên Xiaohongshu cách ăn cơm chan canh cà chua bò, các bạn làm giúp được không?", true],
          ["来一碗米饭，再把番茄汤浇上去。", "A bowl of rice, with tomato broth poured over.", "Cho một bát cơm, rồi chan canh cà chua lên."],
          ["这个网红吃法真的好吃吗？", "Is this viral way of eating actually good?", "Cách ăn nổi trên mạng này có ngon thật không?"],
        ],
        v: [
          { npc: ["您是不是刷到什么新吃法了？好多客人都来问。", "Did you see some new hack online? Loads of customers ask about them.", "Anh/chị lướt thấy cách ăn mới nào phải không? Nhiều khách hỏi lắm."], ok: ["小意思！米饭加滑牛肉，再浇一勺番茄汤，撒点葱花，绝了。", "Easy! Rice with tender beef, a ladle of tomato broth and some scallion. Perfect.", "Chuyện nhỏ! Cơm thêm bò mềm, chan một muôi canh cà chua, rắc hành, tuyệt cú mèo."] },
          { npc: ["番茄锅快煮浓了，正是做捞饭的好时候。", "The tomato broth is getting thick, just the right time for soup rice.", "Nồi cà chua sắp sánh rồi, đúng lúc làm cơm chan."], ok: ["交给我吧，保证跟视频里一模一样。", "Leave it to me, it'll look exactly like the video.", "Cứ để tôi, đảm bảo y hệt trong video."] },
          { npc: ["吃得差不多了，要不要来点主食？", "You're nearly done. How about something to fill up on?", "Ăn gần xong rồi, có muốn thêm món chính không?"], ok: ["好嘞，这可是我们店的隐藏菜单。", "You got it, this is our secret menu.", "Có ngay, đây là thực đơn ẩn của quán đấy."] },
        ],
      },
      {
        id: "e2",
        title: ["油面筋塞虾滑", "Gluten puffs stuffed with shrimp", "Mì căn nhồi chả tôm"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["plate_l:油面筋", "plate_r:招牌虾滑", "pot:番茄锅"],
        opts: [
          ["能不能帮我把虾滑塞进油面筋里？听说吸满汤汁特别香。", "Could you stuff the shrimp paste into the gluten puffs? I hear they soak up the broth beautifully.", "Nhồi chả tôm vào mì căn giúp tôi được không? Nghe nói ngấm nước lẩu thơm lắm.", true],
          ["油面筋要煮多久？", "How long do gluten puffs cook?", "Mì căn nấu bao lâu?"],
          ["我自己塞会不会弄得很乱？", "Will it get messy if I stuff them myself?", "Tôi tự nhồi có bị bừa bộn không?"],
        ],
        v: [
          { npc: ["油面筋和虾滑都上了，您想怎么吃？", "The gluten puffs and shrimp paste are here. How would you like them?", "Mì căn và chả tôm lên rồi, anh/chị muốn ăn thế nào?"], ok: ["这个我拿手！塞满了下锅煮三分钟，一口爆汁。", "That's my specialty! Stuff them, three minutes in the pot, and they burst with broth.", "Món này tôi sở trường! Nhồi đầy, thả nồi ba phút, cắn một miếng ngập nước."] },
          { npc: ["最近好多人点油面筋配虾滑，您也想试试？", "Lots of people order gluten puffs with shrimp paste lately. Want to try?", "Gần đây nhiều người gọi mì căn với chả tôm, anh/chị cũng muốn thử?"], ok: ["包在我身上，戴上手套马上弄。", "Leave it to me, I'll pop on gloves and do it now.", "Cứ để tôi, đeo găng tay làm ngay."] },
          { npc: ["您这桌点的都是网红套餐啊！", "Your table ordered all the viral favourites!", "Bàn anh/chị gọi toàn món nổi trên mạng nhỉ!"], ok: ["不会的，我来帮您，您负责拍照就行。", "No mess, I'll help. You just take the photos.", "Không đâu, để tôi giúp, anh/chị chỉ cần chụp ảnh thôi."] },
        ],
      },
    ],
  },
  {
    id: "arc3",
    title: ["老少皆宜", "Multi-Generational Table Balance", "Cân bằng bữa ăn nhiều thế hệ"],
    summary: ["Balance a fiery mala broth for yourself with gentle chicken broth and soft dishes for elderly guests.", "Cân bằng lẩu cay cho mình với lẩu gà thanh và món mềm cho người lớn tuổi."],
    events: [
      {
        id: "e1",
        title: ["照顾老人口味", "Something gentle for grandparents", "Món nhẹ cho ông bà"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["tablet:点餐平板", "pot:猪肚鸡锅", "plate_l:巴沙鱼片"],
        prop: { type: "ordering_tablet", prompt: ["Build a twin-pot order: one spicy, one gentle, plus soft dishes", "Gọi nồi đôi: một cay, một thanh, thêm món mềm"], n: 3, cat: "broths" },
        opts: [
          ["我们家里有老人，麻烦锅底一半清油麻辣，一半猪肚鸡，再来{dish}。", "We have elderly family with us, so half mala and half pork-tripe chicken broth, plus {dish}.", "Nhà có người già, phiền nước lẩu một nửa cay tê, một nửa gà bao tử heo, thêm {dish}.", true],
          ["有没有适合老人吃的、软一点的菜？", "Any softer dishes suitable for the elderly?", "Có món nào mềm, hợp với người già không?", true],
          ["给我们来{dish}。", "Bring us {dish}.", "Cho chúng tôi {dish}."],
        ],
        v: [
          { npc: ["今天一家人来聚餐呀？老人家能吃辣吗？", "A family get-together today? Can the elders handle spice?", "Hôm nay cả nhà đi ăn ạ? Ông bà ăn cay được không?"], ok: ["考虑得真周到，巴沙鱼和冻豆腐都很软，老人家爱吃。", "Very considerate. Basa fish and frozen tofu are soft, elders love them.", "Chu đáo thật, cá basa và đậu hũ đông đều mềm, người già thích lắm."] },
          { npc: ["一桌有老有小，锅底可得好好选。", "With young and old at one table, the broth needs choosing carefully.", "Bàn có già có trẻ, nước lẩu phải chọn kỹ."], ok: ["好的，猪肚鸡汤先给爷爷奶奶盛一碗。", "Sure, I'll ladle a bowl of the chicken broth for the grandparents first.", "Vâng, tôi múc trước một bát canh gà cho ông bà."] },
          { npc: ["清油麻辣挺冲的，老人可能受不了。", "The mala broth is pretty fierce, the elders might not take it.", "Lẩu cay tê khá nồng, người già có thể không chịu nổi."], ok: ["明白，辣的放您这边，清淡的放老人那边。", "Got it, spicy on your side, mild on the grandparents' side.", "Hiểu rồi, phần cay để phía anh/chị, phần thanh để phía ông bà."] },
        ],
      },
      {
        id: "e2",
        title: ["敬长辈", "Serving the elders", "Mời người lớn"],
        bg: "dining_booth",
        npc: "local_friend_anu",
        hot: ["pot:猪肚鸡锅", "plate_r:冻豆腐", "drink:豆浆"],
        opts: [
          ["奶奶，这个鱼片很嫩，我先给您夹一块。", "Grandma, this fish is very tender. Let me serve you a piece first.", "Bà ơi, cá này mềm lắm, cháu gắp cho bà một miếng trước.", true, ["Serving elders first (with 公筷 serving chopsticks) shows respect.", "Gắp cho người lớn trước (bằng đũa chung 公筷) thể hiện sự kính trọng."]],
          ["爷爷，您尝尝这个汤，不辣的。", "Grandpa, try this soup, it's not spicy.", "Ông ơi, ông nếm canh này, không cay đâu."],
          ["大家随便吃吧。", "Everyone help yourselves.", "Mọi người cứ ăn tự nhiên."],
        ],
        v: [
          { npc: ["我奶奶牙口不太好，你帮我看看哪些菜软一点。", "My grandma's teeth aren't great. Help me see which dishes are softer.", "Răng bà mình không tốt lắm, giúp mình xem món nào mềm."], ok: ["哎呀，你比我还会照顾老人，我奶奶可高兴了。", "Wow, you look after elders better than I do. Grandma's delighted.", "Chà, cậu chăm người già còn giỏi hơn mình, bà mình vui lắm."] },
          { npc: ["我爷爷说你的中文说得真好！", "My grandpa says your Chinese is really good!", "Ông mình khen tiếng Trung của cậu giỏi thật!"], ok: ["他们说你懂规矩，下次还要请你来家里吃饭。", "They say you know your manners. They want to invite you home for dinner next time.", "Ông bà bảo cậu hiểu phép tắc, lần sau còn muốn mời cậu về nhà ăn cơm."] },
          { npc: ["老人家吃饭讲究先后，你懂这个吧？", "Elders care about the order of serving. You know about that, right?", "Người già ăn uống coi trọng thứ tự, cậu biết chuyện này chứ?"], ok: ["对对，就是这样，你真上道。", "Yes, exactly. You've really got the hang of it.", "Đúng rồi, chính là vậy, cậu hiểu chuyện thật."] },
        ],
      },
    ],
  },
  {
    id: "arc4",
    title: ["委婉换桌", "Tactful Table Relocation", "Khéo léo xin đổi bàn"],
    summary: ["Ask to move away from a cold air-conditioning draft without making staff lose face.", "Xin chuyển khỏi chỗ gió điều hoà lạnh mà không làm nhân viên mất mặt."],
    events: [
      {
        id: "e1",
        title: ["空调太冷", "The AC is too cold", "Điều hoà lạnh quá"],
        bg: "dining_booth",
        npc: "server_xiaochen",
        hot: ["lantern:灯笼", "pot:番茄锅", "item:空调"],
        opts: [
          ["不好意思，这边空调正好对着吹，有点凉，不知道方不方便换个位置？", "Sorry, the AC is blowing right at us and it's a bit chilly. Would it be possible to move?", "Xin lỗi, điều hoà thổi thẳng vào đây, hơi lạnh, không biết có tiện đổi chỗ không?", true, ["Blame the AC, not the staff, and end with 方不方便: nobody loses face.", "Đổ cho điều hoà chứ không phải nhân viên, kết bằng 方不方便: không ai mất mặt."]],
          ["这里太冷了，给我们换桌。", "It's too cold here. Move us to another table.", "Ở đây lạnh quá, đổi bàn cho chúng tôi."],
          ["空调能调高一点吗？", "Could you turn the AC up a bit?", "Chỉnh điều hoà cao hơn chút được không?"],
        ],
        v: [
          { npc: ["您好，用餐还愉快吗？", "Hi, are you enjoying your meal?", "Xin chào, bữa ăn vui vẻ chứ ạ?"], ok: ["是我们没注意，马上给您换到里面暖和一点的位置。", "That's our oversight. I'll move you inside where it's warmer right away.", "Là chúng tôi không để ý, tôi chuyển anh/chị vào trong chỗ ấm hơn ngay."] },
          { npc: ["我看您一直在搓手，是不是冷？", "I see you keep rubbing your hands. Are you cold?", "Tôi thấy anh/chị cứ xoa tay, có phải lạnh không?"], ok: ["当然方便，锅和菜我们帮您一起端过去。", "Of course, we'll carry the pot and dishes over for you.", "Tất nhiên được, nồi và món chúng tôi bưng qua giúp."] },
          { npc: ["需要给您拿条毯子吗？", "Shall I bring you a blanket?", "Có cần tôi lấy chăn cho anh/chị không?"], ok: ["没问题，靠窗那桌刚收拾好，您看可以吗？", "No problem. The window table has just been cleared, will that do?", "Không vấn đề, bàn cạnh cửa sổ vừa dọn xong, anh/chị thấy được không?"] },
        ],
      },
      {
        id: "e2",
        title: ["谢谢理解", "Thanks for understanding", "Cảm ơn đã thông cảm"],
        bg: "dining_booth",
        npc: "manager_zhou",
        hot: ["pot:番茄锅", "plate_r:红糖糍粑", "lantern:灯笼"],
        opts: [
          ["给你们添麻烦了，这个位置舒服多了，真的很感谢。", "Sorry for the trouble. This seat is much more comfortable, thank you so much.", "Làm phiền các bạn rồi, chỗ này dễ chịu hơn nhiều, thật sự cảm ơn.", true],
          ["没事，你们服务一直很好。", "It's fine, your service has been great all along.", "Không sao, phục vụ của các bạn vẫn luôn tốt."],
          ["早点换就好了。", "Should've moved earlier.", "Phải chi đổi sớm hơn."],
        ],
        v: [
          { npc: ["刚才让您受凉了，送您一份红糖糍粑暖暖身子。", "Sorry you got cold. Here are some brown-sugar rice cakes to warm you up.", "Vừa rồi để anh/chị bị lạnh, tặng anh/chị phần bánh nếp đường nâu cho ấm người."], ok: ["您太客气了，有什么不满意一定要告诉我们。", "You're too kind. If anything's not right, please tell us.", "Anh/chị khách sáo quá, có gì chưa hài lòng nhất định phải nói nhé."] },
          { npc: ["换了位置之后，还觉得冷吗？", "Still feeling cold after moving?", "Đổi chỗ rồi còn thấy lạnh không ạ?"], ok: ["那就好，我们以后也会注意空调的风向。", "Good. We'll watch the AC direction from now on too.", "Vậy thì tốt, sau này chúng tôi cũng sẽ chú ý hướng gió điều hoà."] },
          { npc: ["真不好意思，一开始就应该给您安排好的。", "Really sorry, we should have seated you properly from the start.", "Thật ngại quá, lẽ ra phải xếp chỗ tốt cho anh/chị từ đầu."], ok: ["谢谢理解，祝您吃得开心！", "Thanks for understanding, enjoy your meal!", "Cảm ơn đã thông cảm, chúc anh/chị ăn ngon!"] },
        ],
      },
    ],
  },
  {
    id: "arc5",
    title: ["生日惊喜", "Secret Birthday Surprise", "Bất ngờ sinh nhật"],
    summary: ["Coordinate Haidilao's famous birthday song and LED sign with the shift manager.", "Phối hợp với quản lý ca để có bài hát sinh nhật và bảng đèn LED nổi tiếng của Haidilao."],
    events: [
      {
        id: "e1",
        title: ["悄悄安排", "Arrange it secretly", "Sắp xếp bí mật"],
        bg: "checkout_counter",
        npc: "manager_zhou",
        hot: ["gift:生日蛋糕", "sign:灯牌", "lantern:灯笼"],
        opts: [
          ["我朋友今天生日，能不能帮我们准备个惊喜？千万别让她提前知道。", "It's my friend's birthday today. Could you help prepare a surprise? She mustn't find out early.", "Hôm nay sinh nhật bạn tôi, có thể giúp chuẩn bị bất ngờ không? Đừng để cô ấy biết trước nhé.", true],
          ["生日歌几点唱比较好？", "When's a good time for the birthday song?", "Mấy giờ hát bài sinh nhật thì hợp?"],
          ["灯牌上能写名字吗？", "Can you put a name on the LED sign?", "Bảng đèn có viết tên được không?"],
        ],
        v: [
          { npc: ["您好，我是值班经理，有什么需要帮忙的？", "Hello, I'm the duty manager. How can I help?", "Xin chào, tôi là quản lý ca, cần giúp gì ạ?"], ok: ["包在我们身上！等您给信号，我们就推着长寿面过去。", "Leave it to us! When you give the signal, we'll bring the longevity noodles over.", "Cứ giao cho chúng tôi! Anh/chị ra hiệu là chúng tôi đẩy mì trường thọ qua."] },
          { npc: ["听服务员说，您想给朋友过生日？", "The server says you want to celebrate a friend's birthday?", "Nghe nhân viên nói anh/chị muốn tổ chức sinh nhật cho bạn?"], ok: ["可以，灯牌上写她的名字，大家一起唱。", "Yes, her name goes on the LED sign and everyone sings together.", "Được, viết tên cô ấy lên bảng đèn, mọi người cùng hát."] },
          { npc: ["生日惊喜我们有一整套流程，您放心。", "We have a whole routine for birthday surprises, don't worry.", "Bất ngờ sinh nhật chúng tôi có cả quy trình, anh/chị yên tâm."], ok: ["建议甜品上来以后唱，气氛最好。", "I'd suggest singing after dessert arrives, that's when the mood's best.", "Nên hát sau khi tráng miệng lên, không khí là tuyệt nhất."] },
        ],
      },
      {
        id: "e2",
        title: ["生日歌", "The birthday song", "Bài hát sinh nhật"],
        bg: "dining_booth",
        npc: "manager_zhou",
        hot: ["item:灯牌", "plate_r:长寿面", "pot:番茄锅"],
        opts: [
          ["大家一起唱吧！祝你生日快乐！", "Everyone sing together! Happy birthday to you!", "Mọi người cùng hát nào! Chúc mừng sinh nhật!", true],
          ["谢谢你们，她感动得都快哭了。", "Thank you all, she's so moved she's almost crying.", "Cảm ơn các bạn, cô ấy cảm động sắp khóc rồi."],
          ["能帮我们拍张合照吗？", "Could you take a group photo for us?", "Chụp giúp chúng tôi tấm ảnh chung được không?"],
        ],
        v: [
          { npc: ["准备好了吗？灯一关我们就进来！", "Ready? As soon as the lights go off, we're coming in!", "Sẵn sàng chưa? Tắt đèn là chúng tôi vào!"], ok: ["生日快乐！这碗长寿面祝您长长久久！", "Happy birthday! This bowl of longevity noodles is for a long, long life!", "Chúc mừng sinh nhật! Bát mì trường thọ này chúc bạn sống lâu trăm tuổi!"] },
          { npc: ["寿星在哪里？我们来给她唱歌啦！", "Where's the birthday girl? We're here to sing for her!", "Cô gái sinh nhật đâu rồi? Chúng tôi đến hát cho cô ấy đây!"], ok: ["能让客人开心，就是我们最开心的事。", "Making guests happy is what makes us happiest.", "Làm khách vui là điều làm chúng tôi vui nhất."] },
          { npc: ["灯牌举起来！一、二、三！", "Up with the sign! One, two, three!", "Giơ bảng đèn lên! Một, hai, ba!"], ok: ["来，大家看镜头，笑一个！", "Come on, everyone look at the camera and smile!", "Nào, mọi người nhìn vào ống kính, cười nào!"] },
        ],
      },
    ],
  },
  {
    id: "arc6",
    title: ["凌晨演唱会散场", "1:00 AM Post-Concert Rush", "Tan concert lúc 1 giờ sáng"],
    summary: ["Navigate a late-night crowd and check eligibility for the student discount.", "Xoay xở với dòng người lúc nửa đêm và hỏi về giảm giá sinh viên."],
    events: [
      {
        id: "e1",
        title: ["深夜排队", "Late-night queue", "Xếp hàng nửa đêm"],
        bg: "entrance_facade",
        npc: "greeter_xiaolin",
        hot: ["kiosk:取号机", "door:门口", "sign:海底捞"],
        opts: [
          ["演唱会刚散场，人好多！现在大概要等多久？你们开到几点？", "The concert just ended, it's packed! How long's the wait now, and how late are you open?", "Concert vừa tan, đông quá! Giờ đợi khoảng bao lâu? Quán mở đến mấy giờ?", true],
          ["我们四个人，有小桌吗？拼一下也行。", "There are four of us. Any small tables? We don't mind squeezing.", "Chúng tôi bốn người, có bàn nhỏ không? Ngồi chen cũng được."],
          ["半夜还这么多人，太夸张了吧！", "This many people in the middle of the night? That's crazy!", "Nửa đêm mà vẫn đông thế này, quá đáng thật!"],
        ],
        v: [
          { npc: ["欢迎！今晚隔壁有演唱会，店里一下子爆满了。", "Welcome! There's a concert next door tonight, we filled up in a flash.", "Chào mừng! Tối nay bên cạnh có concert, quán kín chỗ ngay lập tức."], ok: ["我们二十四小时营业，大概四十分钟，您先取号。", "We're open 24 hours. About forty minutes, please take a number first.", "Chúng tôi mở cửa 24 giờ, khoảng bốn mươi phút, anh/chị lấy số trước nhé."] },
          { npc: ["您也是刚看完演出的吧？看您手里还拿着荧光棒。", "You've just been to the show too, right? You're still holding a glow stick.", "Anh/chị cũng vừa xem xong phải không? Thấy còn cầm que phát sáng."], ok: ["四人桌比较紧张，不介意的话吧台位可以先坐。", "Four-person tables are tight. If you don't mind, the bar counter is free now.", "Bàn bốn người hơi khan hiếm, nếu không ngại có thể ngồi quầy bar trước."] },
          { npc: ["深夜还来吃火锅，真是真爱啊！", "Hot pot in the middle of the night, that's true love!", "Nửa đêm vẫn đi ăn lẩu, đúng là yêu thật lòng!"], ok: ["哈哈，夜宵时间就是这样，习惯就好。", "Haha, that's late-night snack hour for you. You get used to it.", "Ha ha, giờ ăn khuya là vậy đấy, quen là được."] },
        ],
      },
      {
        id: "e2",
        title: ["学生折扣", "Student discount", "Giảm giá sinh viên"],
        bg: "checkout_counter",
        npc: "greeter_xiaolin",
        hot: ["card:学生证", "receipt:账单", "scanner:扫码"],
        opts: [
          ["请问大学生六九折现在还能用吗？我们都带学生证了。", "Is the 31%-off student discount still valid now? We all have student IDs.", "Cho hỏi giảm giá sinh viên 31% bây giờ còn dùng được không? Chúng tôi đều mang thẻ sinh viên.", true, ["六九折 means you pay 69%: Chinese discounts state what you pay, not what you save.", "六九折 nghĩa là trả 69%: giảm giá ở Trung Quốc ghi phần phải trả, không phải phần được giảm."]],
          ["留学生也可以吗？", "Do international students qualify too?", "Du học sinh cũng được chứ?"],
          ["打折以后一共多少钱？", "How much is it altogether after the discount?", "Sau giảm giá tổng cộng bao nhiêu?"],
        ],
        v: [
          { npc: ["结账前提醒一下，学生有优惠哦。", "Just a reminder before you pay: there's a student discount.", "Nhắc trước khi thanh toán: sinh viên có ưu đãi nhé."], ok: ["可以的，工作日下午三点到五点和这个时段都能用，出示学生证就行。", "Yes, it works on weekday afternoons and at this hour. Just show your ID.", "Được ạ, chiều ngày thường và khung giờ này đều dùng được, xuất trình thẻ là xong."] },
          { npc: ["您几位都是学生吗？", "Are you all students?", "Các bạn đều là sinh viên à?"], ok: ["只要是在校大学生就行，留学生的学生证也认。", "Any current university student qualifies, international student IDs included.", "Chỉ cần là sinh viên đang học là được, thẻ du học sinh cũng được chấp nhận."] },
          { npc: ["深夜时段有学生专享价，您知道吗？", "There's a student-only price at this late hour, did you know?", "Khung giờ khuya có giá dành riêng cho sinh viên, anh/chị biết không?"], ok: ["打完折一共两百三十多，很划算。", "After the discount it's just over 230. Great value.", "Sau giảm giá tổng hơn 230 tệ, rất hời."] },
        ],
      },
    ],
  },
];
