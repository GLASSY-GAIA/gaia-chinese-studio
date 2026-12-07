/**
 * Hand-written, idiomatic Vietnamese for the built-in lessons, so they never wait on (or depend on)
 * a translation service. Keyed by the sentence text with whitespace and quote style normalized.
 */

export const sentenceKey = (zh: string) =>
  zh
    .replace(/\s+/g, "")
    .replace(/[“”「」『』"]/g, '"')
    .replace(/[‘’']/g, "'")
    .trim();

const BUILTIN: Record<string, string> = {
  "下雨的时候，我喜欢去学校旁边的小咖啡馆。": "Mỗi khi trời mưa, mình thích ghé quán cà phê nhỏ cạnh trường.",
  "那里很安静，窗外的雨声让人觉得很放松。": "Ở đó yên tĩnh lắm, tiếng mưa ngoài cửa sổ làm lòng người thư thái hẳn.",
  "我常常点一杯热拿铁，然后打开一本中文小说。": "Mình hay gọi một ly latte nóng, rồi mở một cuốn tiểu thuyết tiếng Trung ra đọc.",
  "虽然有很多生词，但是我会慢慢查词典，一个字一个字地读。": "Dù có nhiều từ mới, mình vẫn thong thả tra từ điển, đọc từng chữ một.",
  "老板是一个很友好的人。": "Ông chủ quán là một người rất dễ mến.",
  "他知道我在学中文，所以每次都用简单的话跟我聊天。": "Ông biết mình đang học tiếng Trung, nên lần nào cũng trò chuyện với mình bằng những câu thật đơn giản.",
  '今天他问我："你觉得中文难不难？"': "Hôm nay ông hỏi mình: “Cháu thấy tiếng Trung có khó không?”",
  '我笑着说："越学越有意思！"': "Mình cười đáp: “Càng học càng thấy thú vị ạ!”",
  "一边听雨，一边看书，时间过得特别快。": "Vừa nghe mưa vừa đọc sách, thời gian trôi qua nhanh lạ thường.",
  "离开的时候，雨已经停了，天边出现了一道彩虹。": "Lúc mình ra về, mưa đã tạnh, phía chân trời hiện lên một dải cầu vồng.",
};


/** Hand-written English for the same lessons plus the 🇬🇧 starter content (Chinese – English workspace). */
const BUILTIN_EN: Record<string, string> = {
  "下雨的时候，我喜欢去学校旁边的小咖啡馆。": "When it rains, I like to go to the little café next to my school.",
  "那里很安静，窗外的雨声让人觉得很放松。": "It's very quiet there, and the sound of rain outside the window is so relaxing.",
  "我常常点一杯热拿铁，然后打开一本中文小说。": "I usually order a hot latte and then open a Chinese novel.",
  "虽然有很多生词，但是我会慢慢查词典，一个字一个字地读。": "There are lots of new words, but I look them up slowly and read character by character.",
  "老板是一个很友好的人。": "The owner is a very friendly man.",
  "他知道我在学中文，所以每次都用简单的话跟我聊天。": "He knows I'm learning Chinese, so he always chats with me in simple words.",
  '今天他问我："你觉得中文难不难？"': "Today he asked me, “Do you think Chinese is hard?”",
  '我笑着说："越学越有意思！"': "I smiled and said, “The more I learn, the more fun it gets!”",
  "一边听雨，一边看书，时间过得特别快。": "Listening to the rain while reading, time flies by.",
  "离开的时候，雨已经停了，天边出现了一道彩虹。": "When I left, the rain had stopped and a rainbow had appeared in the sky.",
  "冬天的晚上，外面又冷又黑。": "On winter evenings, it's cold and dark outside.",
  "我家楼下有一家小书店，窗口总是亮着一盏温暖的灯。": "There's a little bookshop downstairs from my flat, and a warm lamp always glows in its window.",
  "书店的主人是一位老奶奶，她已经七十多岁了。": "The shop belongs to an old lady who is already over seventy.",
  "每天下班以后，我都会进去看看书。": "Every day after work, I go in to browse the books.",
  "奶奶总是给我倒一杯热茶，让我坐在灯下慢慢看。": "She always pours me a cup of hot tea and lets me read slowly under the lamp.",
  '有一天，我问她："您为什么每天都开着这盏灯？"': "One day I asked her, “Why do you keep this lamp on every day?”",
  '她笑了笑说："因为下雪的晚上，路上的人需要一点光。"': "She smiled and said, “Because on snowy nights, people out on the street need a little light.”",
  "她还告诉我，年轻的时候，她在别的城市找工作。": "She also told me that when she was young, she looked for work in another city.",
  "那时候她没有朋友，常常一个人走很远的路回家。": "Back then she had no friends and often walked a long way home alone.",
  "有一家小饭馆的窗口也有一盏灯，让她觉得不那么孤单。": "A small restaurant had a lamp in its window too, and it made her feel less lonely.",
  "所以她开书店以后，决定每天都把灯打开。": "So when she opened the bookshop, she decided to switch the lamp on every day.",
  "听完这个故事，我很感动。": "Hearing this story moved me deeply.",
  "后来，我也开始帮奶奶照顾书店。": "Later, I started helping her look after the bookshop.",
  "我们一起整理书，一起给客人介绍好看的小说。": "We tidy the books together and recommend good novels to customers.",
  "现在每到晚上，我都会记得把那盏灯打开。": "Now every evening, I remember to switch that lamp on.",
  "我希望走在路上的每一个人，都能感到一点温暖。": "I hope everyone walking by can feel a little warmth.",
  "服务员：你好，你想喝点儿什么？": "Server: Hello, what would you like to drink?",
  "小明：我要一杯咖啡，谢谢。": "Xiaoming: A coffee, please.",
  "服务员：你要热的还是冰的？": "Server: Hot or iced?",
  "小明：热的，大杯的。": "Xiaoming: Hot, a large one.",
  "服务员：好的，你还要吃点儿什么吗？": "Server: Sure. Would you like anything to eat?",
  "小明：这个蛋糕好吃吗？": "Xiaoming: Is this cake good?",
  "服务员：很好吃，今天早上刚做的。": "Server: It's delicious. We made it fresh this morning.",
  "小明：那我也要一块蛋糕。": "Xiaoming: Then I'll have a slice of cake too.",
  "服务员：一共三十五块。": "Server: That's 35 yuan altogether.",
  "小明：我可以用手机付钱吗？": "Xiaoming: Can I pay with my phone?",
  "服务员：可以，请扫这个二维码。": "Server: Sure, please scan this QR code.",
  "小明：好了，谢谢！": "Xiaoming: Done, thanks!",
  "服务员：不客气，请坐，咖啡马上就好。": "Server: You're welcome. Have a seat; your coffee will be right up.",
};

/** 🇯🇵 🇰🇷 🇫🇷 starter pack (the lamp story and the café dialogue). */
const BUILTIN_JA: Record<string, string> = {
  "冬天的晚上，外面又冷又黑。": "冬の夜、外は寒くて真っ暗です。",
  "我家楼下有一家小书店，窗口总是亮着一盏温暖的灯。": "うちの下の階には小さな本屋があって、窓にはいつも温かい灯りがともっています。",
  "书店的主人是一位老奶奶，她已经七十多岁了。": "本屋の主人はおばあさんで、もう七十歳を過ぎています。",
  "每天下班以后，我都会进去看看书。": "毎日仕事が終わると、私は中に入って本を眺めます。",
  "奶奶总是给我倒一杯热茶，让我坐在灯下慢慢看。": "おばあさんはいつも熱いお茶を一杯いれてくれて、灯りの下でゆっくり読ませてくれます。",
  '有一天，我问她："您为什么每天都开着这盏灯？"': "ある日、私は「どうして毎日この灯りをつけているんですか？」と聞きました。",
  '她笑了笑说："因为下雪的晚上，路上的人需要一点光。"': "おばあさんはにっこりして「雪の夜は、道を歩く人に少し光が必要だからよ」と言いました。",
  "她还告诉我，年轻的时候，她在别的城市找工作。": "若いころ、ほかの町で仕事を探していたことも話してくれました。",
  "那时候她没有朋友，常常一个人走很远的路回家。": "そのころは友だちもいなくて、よく一人で長い道のりを歩いて帰っていたそうです。",
  "有一家小饭馆的窗口也有一盏灯，让她觉得不那么孤单。": "ある小さな食堂の窓にも灯りがあって、それを見るとあまり寂しくなかったのだそうです。",
  "所以她开书店以后，决定每天都把灯打开。": "だから本屋を開いてから、毎日灯りをつけることに決めたのです。",
  "听完这个故事，我很感动。": "この話を聞いて、私はとても感動しました。",
  "后来，我也开始帮奶奶照顾书店。": "それから、私もおばあさんの本屋を手伝うようになりました。",
  "我们一起整理书，一起给客人介绍好看的小说。": "一緒に本を整理したり、お客さんにおもしろい小説をすすめたりしています。",
  "现在每到晚上，我都会记得把那盏灯打开。": "今では毎晩、忘れずにあの灯りをつけています。",
  "我希望走在路上的每一个人，都能感到一点温暖。": "道を歩くすべての人が、少しでも温かさを感じられたらいいなと思います。",
  "服务员：你好，你想喝点儿什么？": "店員：いらっしゃいませ。何をお飲みになりますか？",
  "小明：我要一杯咖啡，谢谢。": "シャオミン：コーヒーを一杯ください。",
  "服务员：你要热的还是冰的？": "店員：ホットとアイス、どちらにしますか？",
  "小明：热的，大杯的。": "シャオミン：ホットで、Lサイズで。",
  "服务员：好的，你还要吃点儿什么吗？": "店員：かしこまりました。何かお召し上がりになりますか？",
  "小明：这个蛋糕好吃吗？": "シャオミン：このケーキはおいしいですか？",
  "服务员：很好吃，今天早上刚做的。": "店員：とてもおいしいですよ。今朝作ったばかりです。",
  "小明：那我也要一块蛋糕。": "シャオミン：じゃあ、ケーキも一つください。",
  "服务员：一共三十五块。": "店員：全部で三十五元です。",
  "小明：我可以用手机付钱吗？": "シャオミン：スマホで払えますか？",
  "服务员：可以，请扫这个二维码。": "店員：はい、このQRコードを読み取ってください。",
  "小明：好了，谢谢！": "シャオミン：できました、ありがとう！",
  "服务员：不客气，请坐，咖啡马上就好。": "店員：どういたしまして。どうぞおかけください、コーヒーはすぐにできます。",
};

const BUILTIN_KO: Record<string, string> = {
  "冬天的晚上，外面又冷又黑。": "겨울밤, 밖은 춥고 어두워요.",
  "我家楼下有一家小书店，窗口总是亮着一盏温暖的灯。": "우리 집 아래층에는 작은 서점이 있는데, 창가에는 늘 따뜻한 등불이 켜져 있어요.",
  "书店的主人是一位老奶奶，她已经七十多岁了。": "서점 주인은 할머니인데, 벌써 일흔이 넘으셨어요.",
  "每天下班以后，我都会进去看看书。": "매일 퇴근하고 나면 저는 들어가서 책을 구경해요.",
  "奶奶总是给我倒一杯热茶，让我坐在灯下慢慢看。": "할머니는 늘 뜨거운 차를 한 잔 따라 주시고, 등불 아래 앉아 천천히 읽게 해 주세요.",
  '有一天，我问她："您为什么每天都开着这盏灯？"': "어느 날 저는 할머니께 “왜 매일 이 등불을 켜 두세요?” 하고 물었어요.",
  '她笑了笑说："因为下雪的晚上，路上的人需要一点光。"': "할머니는 빙긋 웃으며 “눈 오는 밤에는 길 가는 사람들한테 빛이 조금 필요하거든” 하고 말씀하셨어요.",
  "她还告诉我，年轻的时候，她在别的城市找工作。": "젊었을 때 다른 도시에서 일자리를 구했던 이야기도 들려주셨어요.",
  "那时候她没有朋友，常常一个人走很远的路回家。": "그때는 친구도 없어서 혼자 먼 길을 걸어 집에 가곤 했대요.",
  "有一家小饭馆的窗口也有一盏灯，让她觉得不那么孤单。": "어느 작은 식당 창가에도 등불이 하나 있어서, 그걸 보면 덜 외로웠대요.",
  "所以她开书店以后，决定每天都把灯打开。": "그래서 서점을 연 뒤로 매일 등불을 켜 두기로 하셨대요.",
  "听完这个故事，我很感动。": "이 이야기를 듣고 저는 무척 감동했어요.",
  "后来，我也开始帮奶奶照顾书店。": "그 뒤로 저도 할머니를 도와 서점을 돌보기 시작했어요.",
  "我们一起整理书，一起给客人介绍好看的小说。": "함께 책을 정리하고, 손님들에게 재미있는 소설을 추천해요.",
  "现在每到晚上，我都会记得把那盏灯打开。": "이제는 저녁마다 잊지 않고 그 등불을 켜요.",
  "我希望走在路上的每一个人，都能感到一点温暖。": "길을 걷는 모든 사람이 조금이나마 따뜻함을 느낄 수 있으면 좋겠어요.",
  "服务员：你好，你想喝点儿什么？": "점원: 안녕하세요, 뭐 드시겠어요?",
  "小明：我要一杯咖啡，谢谢。": "샤오밍: 커피 한 잔 주세요.",
  "服务员：你要热的还是冰的？": "점원: 따뜻한 걸로 드릴까요, 차가운 걸로 드릴까요?",
  "小明：热的，大杯的。": "샤오밍: 따뜻한 걸로, 큰 사이즈요.",
  "服务员：好的，你还要吃点儿什么吗？": "점원: 네, 드실 것도 필요하세요?",
  "小明：这个蛋糕好吃吗？": "샤오밍: 이 케이크 맛있어요?",
  "服务员：很好吃，今天早上刚做的。": "점원: 아주 맛있어요. 오늘 아침에 막 만들었어요.",
  "小明：那我也要一块蛋糕。": "샤오밍: 그럼 케이크도 한 조각 주세요.",
  "服务员：一共三十五块。": "점원: 모두 35위안입니다.",
  "小明：我可以用手机付钱吗？": "샤오밍: 휴대폰으로 결제할 수 있어요?",
  "服务员：可以，请扫这个二维码。": "점원: 네, 이 QR코드를 스캔해 주세요.",
  "小明：好了，谢谢！": "샤오밍: 됐어요, 감사합니다!",
  "服务员：不客气，请坐，咖啡马上就好。": "점원: 천만에요. 앉아 계세요, 커피 금방 나와요.",
};

const BUILTIN_FR: Record<string, string> = {
  "冬天的晚上，外面又冷又黑。": "Les soirs d'hiver, il fait froid et sombre dehors.",
  "我家楼下有一家小书店，窗口总是亮着一盏温暖的灯。": "En bas de chez moi, il y a une petite librairie dont la vitrine est toujours éclairée par une lampe chaleureuse.",
  "书店的主人是一位老奶奶，她已经七十多岁了。": "La propriétaire est une vieille dame qui a déjà plus de soixante-dix ans.",
  "每天下班以后，我都会进去看看书。": "Chaque jour après le travail, j'entre feuilleter quelques livres.",
  "奶奶总是给我倒一杯热茶，让我坐在灯下慢慢看。": "Elle me sert toujours une tasse de thé chaud et me laisse lire tranquillement sous la lampe.",
  '有一天，我问她："您为什么每天都开着这盏灯？"': "Un jour, je lui ai demandé : « Pourquoi laissez-vous cette lampe allumée tous les jours ? »",
  '她笑了笑说："因为下雪的晚上，路上的人需要一点光。"': "Elle a souri et m'a répondu : « Parce que les soirs de neige, les gens dans la rue ont besoin d'un peu de lumière. »",
  "她还告诉我，年轻的时候，她在别的城市找工作。": "Elle m'a aussi raconté que, jeune, elle cherchait du travail dans une autre ville.",
  "那时候她没有朋友，常常一个人走很远的路回家。": "À l'époque, elle n'avait pas d'amis et rentrait souvent seule à pied, de très loin.",
  "有一家小饭馆的窗口也有一盏灯，让她觉得不那么孤单。": "La vitrine d'un petit restaurant avait elle aussi une lampe, et elle se sentait alors moins seule.",
  "所以她开书店以后，决定每天都把灯打开。": "Alors, quand elle a ouvert la librairie, elle a décidé d'allumer la lampe chaque jour.",
  "听完这个故事，我很感动。": "Cette histoire m'a beaucoup ému.",
  "后来，我也开始帮奶奶照顾书店。": "Plus tard, j'ai commencé moi aussi à l'aider à tenir la librairie.",
  "我们一起整理书，一起给客人介绍好看的小说。": "Nous rangeons les livres ensemble et conseillons de bons romans aux clients.",
  "现在每到晚上，我都会记得把那盏灯打开。": "Maintenant, chaque soir, je pense à allumer cette lampe.",
  "我希望走在路上的每一个人，都能感到一点温暖。": "J'espère que chaque passant pourra ressentir un peu de chaleur.",
  "服务员：你好，你想喝点儿什么？": "Serveur : Bonjour, qu'est-ce que vous voulez boire ?",
  "小明：我要一杯咖啡，谢谢。": "Xiaoming : Un café, s'il vous plaît.",
  "服务员：你要热的还是冰的？": "Serveur : Chaud ou glacé ?",
  "小明：热的，大杯的。": "Xiaoming : Chaud, en grand.",
  "服务员：好的，你还要吃点儿什么吗？": "Serveur : Très bien. Vous voulez manger quelque chose ?",
  "小明：这个蛋糕好吃吗？": "Xiaoming : Ce gâteau est bon ?",
  "服务员：很好吃，今天早上刚做的。": "Serveur : Délicieux, il a été fait ce matin.",
  "小明：那我也要一块蛋糕。": "Xiaoming : Alors je prends aussi une part de gâteau.",
  "服务员：一共三十五块。": "Serveur : Ça fait trente-cinq yuans en tout.",
  "小明：我可以用手机付钱吗？": "Xiaoming : Je peux payer avec mon téléphone ?",
  "服务员：可以，请扫这个二维码。": "Serveur : Oui, scannez ce QR code, s'il vous plaît.",
  "小明：好了，谢谢！": "Xiaoming : C'est fait, merci !",
  "服务员：不客气，请坐，咖啡马上就好。": "Serveur : Je vous en prie, asseyez-vous, votre café arrive tout de suite.",
};

const TABLE = new Map(Object.entries(BUILTIN).map(([zh, vi]) => [sentenceKey(zh), vi]));
const table = (o: Record<string, string>) => new Map(Object.entries(o).map(([zh, t]) => [sentenceKey(zh), t]));
const TABLES: Record<"vi" | "en" | "ja" | "ko" | "fr", Map<string, string>> = {
  vi: TABLE,
  en: table(BUILTIN_EN),
  ja: table(BUILTIN_JA),
  ko: table(BUILTIN_KO),
  fr: table(BUILTIN_FR),
};

/** The shipped translation for a built-in lesson sentence, or null. */
export function builtinTranslation(zh: string, lang: "vi" | "en" | "ja" | "ko" | "fr" = "vi"): string | null {
  return TABLES[lang].get(sentenceKey(zh)) ?? null;
}
