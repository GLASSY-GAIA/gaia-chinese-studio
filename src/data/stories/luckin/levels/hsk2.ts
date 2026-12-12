import type { ArcSrc } from "@/data/story/author";
import { LK, LUCKIN_NPCS as N } from "../catalog";

/** HSK 2 · 学会自己点咖啡. Ordering on your own: size, sugar, confirming, price, coupon, pickup number. */
export const LK_HSK2: ArcSrc[] = [
  {
    id: "arc1",
    title: ["给自己点一杯饮料", "Ordering for Yourself", "Tự gọi đồ uống cho mình"],
    summary: ["Your friend shows you the Luckin app. Pick a drink you like, a cup size and how sweet, then check the order.", "Bạn của bạn chỉ cho bạn app Luckin. Chọn món bạn thích, cỡ ly, độ ngọt, rồi kiểm tra đơn."],
    events: [
      {
        id: "e1",
        title: ["选择喜欢的咖啡", "Pick a coffee you like", "Chọn cà phê bạn thích"],
        bg: "lk_inside",
        npc: N.friend,
        hot: LK("lk_inside", "cup1@生椰拿铁", "cup2@美式咖啡", "menu_screen"),
        prop: { type: "luckin_order", prompt: ["Compare two drinks in the app: open 生椰拿铁 and 美式咖啡, then pick one.", "So sánh hai món trong app: mở 生椰拿铁 và 美式咖啡, rồi chọn một."], luckin: { step: "drink", drink: "coconut_latte" } },
        opts: [
          ["我比较喜欢{drink}。", "I prefer {drink}.", "Tôi thích {drink} hơn.", true, ["比较 + 喜欢 = prefer, like more. Softer than just 我喜欢.", "比较 + 喜欢 = thích hơn. Mềm mại hơn 我喜欢."]],
          ["我喜欢美式，不太甜。", "I like the Americano, it's not very sweet.", "Tôi thích Americano, không ngọt lắm."],
          ["生椰拿铁好喝吗？我想试试。", "Is the coconut latte good? I want to try it.", "Latte dừa có ngon không? Tôi muốn thử."],
        ],
        replies: {
          0: ["好，那就点这个！", "OK, let's order that!", "Được, gọi món này nhé!"],
          1: ["美式不甜，还便宜一点，那就点美式。", "An Americano isn't sweet and it's cheaper, so Americano it is.", "Americano không ngọt, lại rẻ hơn, vậy gọi Americano."],
          2: ["好喝！试试吧，很多人都喜欢。", "It's good! Try it, lots of people love it.", "Ngon lắm! Thử đi, nhiều người thích."],
        },
        wrong: [
          ["我明天去北京。", "I'm going to Beijing tomorrow.", "Mai tôi đi Bắc Kinh."],
          ["我的手机没电了。", "My phone is dead.", "Điện thoại tôi hết pin rồi."],
          ["这件衣服很贵。", "These clothes are expensive.", "Bộ quần áo này đắt quá."],
        ],
        mem: { 1: { coffee: { favoriteCategory: "coffee", preferredSweetness: "无糖" } }, 2: { coffee: { favoriteCategory: "latte" } } },
        v: [
          { npc: ["上次的咖啡好喝吗？生椰拿铁很有名，美式便宜一点。你喜欢哪个？", "Did you like last time's coffee? The coconut latte is famous, the Americano is a bit cheaper. Which do you like?", "Cà phê lần trước ngon không? Latte dừa rất nổi tiếng, Americano rẻ hơn chút. Bạn thích cái nào?"], ok: ["好，那就点这个！", "OK, let's order that!", "Được, vậy gọi món này!"] },
          { npc: ["我每天都喝生椰拿铁。你也试试？", "I drink a coconut latte every day. Want to try one?", "Ngày nào mình cũng uống latte dừa. Bạn thử không?"], ok: ["可以啊，你喜欢就好。", "Sure, as long as you like it.", "Được chứ, bạn thích là được."] },
          { npc: ["你喜欢甜的还是苦的？", "Do you like sweet or bitter?", "Bạn thích ngọt hay đắng?"], ok: ["明白了，我帮你选。", "Got it, I'll help you choose.", "Hiểu rồi, mình chọn giúp bạn."] },
        ],
      },
      {
        id: "e2",
        title: ["选大杯还是小杯", "Large or small?", "Ly lớn hay ly nhỏ?"],
        bg: "lk_inside",
        npc: N.clerk,
        hot: LK("lk_inside", "cup1@大杯", "cup2@小杯", "counter_pad"),
        opts: [
          ["我要大杯的。", "A large one, please.", "Cho tôi ly lớn.", true, ["大杯的 / 小杯的: add 的 to mean 'the large one'.", "大杯的 / 小杯的: thêm 的 nghĩa là 'loại ly lớn'."]],
          ["小杯就可以了。", "A small one is fine.", "Ly nhỏ là được rồi."],
          ["不要大杯，要小杯。", "Not large, small.", "Không lấy ly lớn, lấy ly nhỏ."],
        ],
        replies: {
          0: ["好的，大杯贵三块。", "OK, a large is three kuai more.", "Vâng, ly lớn đắt hơn ba tệ."],
          1: ["好，小杯。", "OK, small.", "Vâng, ly nhỏ."],
          2: ["没问题，小杯的。", "No problem, a small one.", "Không vấn đề, ly nhỏ."],
        },
        wrong: [
          ["我没有时间。", "I don't have time.", "Tôi không có thời gian."],
          ["我住在三楼。", "I live on the third floor.", "Tôi sống ở tầng ba."],
          ["请开门。", "Please open the door.", "Làm ơn mở cửa."],
        ],
        v: [
          { npc: ["大杯还是小杯？", "Large or small?", "Ly lớn hay ly nhỏ?"], ok: ["好的。大杯贵三块。", "OK. Large is three kuai more.", "Vâng. Ly lớn đắt hơn ba tệ."] },
          { npc: ["要什么杯？有大杯和小杯。", "What size? There's large and small.", "Cỡ ly nào? Có lớn và nhỏ."], ok: ["没问题。", "No problem.", "Không vấn đề gì."] },
          { npc: ["你要大杯吗？", "Do you want a large?", "Bạn lấy ly lớn không?"], ok: ["好，知道了。", "OK, got it.", "Vâng, biết rồi."] },
        ],
      },
      {
        id: "e3",
        title: ["少糖还是正常糖", "Less sugar or regular?", "Ít đường hay đường bình thường?"],
        bg: "lk_inside",
        npc: N.barista,
        hot: LK("lk_inside", "machine", "cup2@少糖", "milk"),
        opts: [
          ["少糖，谢谢。", "Less sugar, thanks.", "Ít đường, cảm ơn.", true, ["少糖 (less sugar) and 不加糖 (no sugar) are the words you'll use every day.", "少糖 (ít đường) và 不加糖 (không thêm đường) là từ bạn dùng hằng ngày."]],
          ["正常糖就好。", "Regular sugar is fine.", "Đường bình thường là được."],
          ["不加糖，我不喜欢甜的。", "No sugar, I don't like sweet things.", "Không thêm đường, tôi không thích ngọt."],
        ],
        replies: {
          0: ["好的，少糖。", "OK, less sugar.", "Vâng, ít đường."],
          1: ["好，正常糖。", "OK, regular sugar.", "Vâng, đường bình thường."],
          2: ["明白，不加糖。", "Got it, no sugar.", "Hiểu rồi, không đường."],
        },
        wrong: [
          ["我要坐出租车。", "I want to take a taxi.", "Tôi muốn đi taxi."],
          ["他是我哥哥。", "He's my older brother.", "Anh ấy là anh trai tôi."],
          ["今天下雪了。", "It snowed today.", "Hôm nay tuyết rơi."],
        ],
        mem: { 0: { coffee: { preferredSweetness: "少糖" } }, 1: { coffee: { preferredSweetness: "正常糖" } }, 2: { coffee: { preferredSweetness: "无糖" } } },
        v: [
          { npc: ["甜度要正常糖还是少糖？", "Regular sugar or less sugar?", "Độ ngọt bình thường hay ít đường?"], ok: ["好的，我给你做。", "OK, I'll make it for you.", "Được, tôi pha cho bạn."] },
          { npc: ["这个有点儿甜，要不要少糖？", "This one's a bit sweet. Want less sugar?", "Món này hơi ngọt, có muốn ít đường không?"], ok: ["好，马上好。", "OK, ready in a moment.", "Được, xong ngay."] },
          { npc: ["你喜欢甜一点吗？", "Do you like it sweeter?", "Bạn thích ngọt hơn không?"], ok: ["明白，没问题。", "Understood, no problem.", "Hiểu rồi, không vấn đề."] },
        ],
      },
      {
        id: "e4",
        title: ["确认订单", "Check the order", "Kiểm tra đơn hàng"],
        bg: "lk_inside",
        npc: N.clerk,
        hot: LK("lk_inside", "counter_pad", "qr", "cup1@生椰拿铁"),
        prop: { type: "luckin_order", prompt: ["Build your order: pick the drink, cup size, ice and sugar, then go to the cart.", "Tạo đơn: chọn món, cỡ ly, đá và đường, rồi vào giỏ hàng."], luckin: { step: "cart", drink: "coconut_latte" } },
        opts: [
          ["对，{drink}，就这些。", "Yes, {drink}, that's all.", "Đúng, {drink}, vậy thôi.", true, ["就这些 = that's all. Staff will finish the order straight away.", "就这些 = vậy thôi. Nhân viên sẽ chốt đơn ngay."]],
          ["没错，一杯，谢谢。", "That's right, one cup, thanks.", "Đúng rồi, một ly, cảm ơn."],
          ["对，我再看一下……好，没问题。", "Yes, let me check again… OK, all good.", "Đúng, để tôi xem lại… được, không sao."],
        ],
        wrong: [
          ["我在找我的猫。", "I'm looking for my cat.", "Tôi đang tìm con mèo."],
          ["你会说英语吗？", "Do you speak English?", "Bạn nói tiếng Anh không?"],
          ["我喜欢踢足球。", "I like playing football.", "Tôi thích đá bóng."],
        ],
        remember: { coffee: { order: true } },
        v: [
          { npc: ["好的，我确认一下：就一杯，对吗？", "OK, let me confirm: one large, right?", "Vâng, tôi xác nhận: một ly lớn, đúng không?"], ok: ["好，订单提交了。", "OK, order submitted.", "Được, đơn đã gửi."] },
          { npc: ["你看看订单，对不对？", "Take a look at the order. Is it right?", "Bạn xem đơn có đúng không?"], ok: ["好的，请付款。", "OK, please pay.", "Vâng, mời thanh toán."] },
          { npc: ["还要别的吗？", "Anything else?", "Còn gì nữa không?"], ok: ["好，一共一杯。", "OK, one cup in total.", "Được, tổng cộng một ly."] },
        ],
      },
    ],
  },
  {
    id: "arc2",
    title: ["付款和取咖啡", "Paying and Collecting", "Thanh toán và lấy cà phê"],
    summary: ["Check the price, use a coupon, wait while it's made and find your number on the pickup screen.", "Xem giá, dùng phiếu giảm giá, chờ pha và tìm số của bạn trên màn hình lấy đồ."],
    events: [
      {
        id: "e1",
        title: ["看价格", "Check the price", "Xem giá"],
        bg: "lk_inside",
        npc: N.friend,
        hot: LK("lk_inside", "menu_screen", "cup1@生椰拿铁", "qr"),
        prop: { type: "luckin_order", prompt: ["Look at the prices in the app and add a drink to the cart.", "Xem giá trong app và thêm một món vào giỏ."], luckin: { step: "cart" } },
        opts: [
          ["这杯多少钱？", "How much is this one?", "Ly này bao nhiêu tiền?", true, ["多少钱 is the question. 杯 makes it 'this cup'.", "多少钱 là câu hỏi giá. 杯 nghĩa là 'ly này'."]],
          ["二十九块，有点儿贵。", "Twenty-nine kuai, a bit pricey.", "Hai mươi chín tệ, hơi đắt."],
          ["还可以，不太贵。", "Not bad, not too expensive.", "Cũng được, không đắt lắm."],
        ],
        wrong: [
          ["我要去机场。", "I need to go to the airport.", "Tôi phải ra sân bay."],
          ["你家有几口人？", "How many people are in your family?", "Nhà bạn có mấy người?"],
          ["我今天不上班。", "I'm not working today.", "Hôm nay tôi không đi làm."],
        ],
        v: [
          { npc: ["原价二十九，太贵了吧？", "List price twenty-nine, too expensive, right?", "Giá gốc 29, đắt quá nhỉ?"], ok: ["别担心，我们有优惠券。", "Don't worry, we have a coupon.", "Đừng lo, mình có phiếu giảm giá."] },
          { npc: ["你看价格了吗？", "Did you see the price?", "Bạn xem giá chưa?"], ok: ["用App买会便宜一点。", "It's a bit cheaper in the app.", "Mua qua app sẽ rẻ hơn chút."] },
          { npc: ["瑞幸贵不贵？", "Is Luckin expensive?", "Luckin có đắt không?"], ok: ["有优惠的时候很便宜。", "It's cheap when there's a deal.", "Lúc có ưu đãi thì rẻ lắm."] },
        ],
      },
      {
        id: "e2",
        title: ["使用优惠券", "Use a coupon", "Dùng phiếu giảm giá"],
        bg: "lk_inside",
        npc: N.clerk,
        hot: LK("lk_inside", "qr@优惠券", "counter_pad", "cup1@生椰拿铁"),
        prop: { type: "luckin_order", prompt: ["Put a drink in the cart, open 优惠券 and use the ¥9.9 coupon, then pay.", "Cho một món vào giỏ, mở 优惠券, dùng phiếu 9,9 tệ, rồi thanh toán."], luckin: { step: "paid", coupons: ["new99"], drink: "coconut_latte" } },
        opts: [
          ["我想用这张优惠券。", "I'd like to use this coupon.", "Tôi muốn dùng phiếu giảm giá này.", true, ["张 is the measure word for flat things: 一张优惠券, 一张票.", "张 là lượng từ cho vật phẳng: 一张优惠券, 一张票."]],
          ["可以用优惠券吗？", "Can I use a coupon?", "Dùng phiếu giảm giá được không?"],
          ["用了优惠券，便宜多了！", "With the coupon it's much cheaper!", "Dùng phiếu rồi, rẻ hơn nhiều!"],
        ],
        wrong: [
          ["我要一张火车票。", "I want a train ticket.", "Tôi muốn một vé tàu."],
          ["我不会游泳。", "I can't swim.", "Tôi không biết bơi."],
          ["你的眼睛很大。", "Your eyes are big.", "Mắt bạn to thật."],
        ],
        remember: { coffee: { order: true } },
        v: [
          { npc: ["你有优惠券吗？新人有九块九的。", "Do you have a coupon? New customers get one for 9.9.", "Bạn có phiếu không? Khách mới có phiếu 9,9."], ok: ["可以，用了以后九块九。", "Sure, with it it's 9.9.", "Được, dùng xong còn 9,9."] },
          { npc: ["App里面可以用优惠券。", "You can use a coupon in the app.", "Trong app có thể dùng phiếu giảm giá."], ok: ["好的，优惠了，请付款。", "OK, discount applied, please pay.", "Vâng, đã giảm giá, mời thanh toán."] },
          { npc: ["要用优惠券吗？", "Using a coupon?", "Có dùng phiếu giảm giá không?"], ok: ["好，便宜了十九块。", "OK, that's nineteen kuai off.", "Được, rẻ đi mười chín tệ."] },
        ],
      },
      {
        id: "e3",
        title: ["等待咖啡", "Waiting for your drink", "Chờ đồ uống"],
        bg: "lk_pickup",
        npc: N.rider,
        hot: LK("lk_pickup", "pickup_screen", "bags", "cup1@生椰拿铁"),
        flavor: ["The rider talks fast and only about numbers and time. Listen for 马上 (right away) and 还没 (not yet).", "Anh giao hàng nói nhanh, chỉ nói về số và thời gian. Nghe 马上 (ngay) và 还没 (chưa)."],
        opts: [
          ["我的还没好，等一下。", "Mine's not ready yet, I'll wait a bit.", "Của tôi chưa xong, chờ chút.", true, ["还没 + adjective/verb = not … yet. 还没好 = not ready yet.", "还没 + tính từ/động từ = chưa… 还没好 = chưa xong."]],
          ["是吗？马上好吗？", "Really? Ready soon?", "Vậy à? Sắp xong chưa?"],
          ["我也在等，A042。", "I'm waiting too, A042.", "Tôi cũng đang chờ, A042."],
        ],
        wrong: [
          ["我想买一件衬衫。", "I want to buy a shirt.", "Tôi muốn mua một chiếc áo sơ mi."],
          ["你喜欢看电影吗？", "Do you like movies?", "Bạn thích xem phim không?"],
          ["这里不能游泳。", "No swimming here.", "Ở đây không được bơi."],
        ],
        v: [
          { npc: ["你的好了吗？我的还没好。", "Is yours ready? Mine isn't.", "Của bạn xong chưa? Của tôi chưa."], ok: ["别急，屏幕上说马上好。", "Don't rush, the screen says almost done.", "Đừng vội, màn hình báo sắp xong."] },
          { npc: ["几号？我是外卖的。", "What number? I'm here for a delivery.", "Số mấy? Tôi lấy đơn giao."], ok: ["好，你的快了。", "OK, yours is almost up.", "Được, của bạn sắp xong rồi."] },
          { npc: ["哎，等了五分钟了。你等多久了？", "Ugh, I've waited five minutes. How long have you been waiting?", "Hầy, chờ năm phút rồi. Bạn chờ bao lâu rồi?"], ok: ["快了，你看，准备中。", "Almost, look, preparing.", "Sắp rồi, nhìn kìa, đang chuẩn bị."] },
        ],
      },
      {
        id: "e4",
        title: ["找到自己的订单", "Find your order", "Tìm đơn của bạn"],
        bg: "lk_pickup",
        npc: N.clerk,
        hot: LK("lk_pickup", "pickup_screen@取餐号", "label", "cup1@生椰拿铁"),
        opts: [
          ["你好，A042是我的。", "Hi, A042 is mine.", "Xin chào, A042 là của tôi.", true, ["Say your pickup number (取餐号) letter by letter: A 零四二.", "Đọc số lấy đồ (取餐号) từng chữ: A 零四二."]],
          ["我的号是A042。", "My number is A042.", "Số của tôi là A042."],
          ["这杯是我的，A042。", "This cup is mine, A042.", "Ly này của tôi, A042."],
        ],
        wrong: [
          ["我想去公园。", "I want to go to the park.", "Tôi muốn đi công viên."],
          ["今天几号？", "What's the date today?", "Hôm nay ngày mấy?"],
          ["我饿了。", "I'm hungry.", "Tôi đói rồi."],
        ],
        v: [
          { npc: ["A零四二号，请取餐！", "Number A042, please collect your order!", "Số A042, mời lấy đồ!"], ok: ["对，这是你的，请拿好。", "Yes, this is yours, here you go.", "Đúng, đây là của bạn, cầm lấy nhé."] },
          { npc: ["你的取餐号是多少？", "What's your pickup number?", "Số lấy đồ của bạn là bao nhiêu?"], ok: ["好的，在这里，请慢用。", "OK, here it is, enjoy.", "Vâng, đây ạ, chúc ngon miệng."] },
          { npc: ["请看屏幕，好了的在右边。", "Check the screen, ready ones are on the right.", "Xem màn hình nhé, cái xong ở bên phải."], ok: ["对，A042，没错。", "Yes, A042, that's it.", "Đúng, A042, không sai."] },
        ],
      },
    ],
  },
];
