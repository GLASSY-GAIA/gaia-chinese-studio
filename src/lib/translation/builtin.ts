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

const TABLE = new Map(Object.entries(BUILTIN).map(([zh, vi]) => [sentenceKey(zh), vi]));
const TABLE_EN = new Map(Object.entries(BUILTIN_EN).map(([zh, t]) => [sentenceKey(zh), t]));

/** The shipped translation for a built-in lesson sentence, or null. */
export function builtinTranslation(zh: string, lang: "vi" | "en" = "vi"): string | null {
  return (lang === "en" ? TABLE_EN : TABLE).get(sentenceKey(zh)) ?? null;
}
