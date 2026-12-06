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

const TABLE = new Map(Object.entries(BUILTIN).map(([zh, vi]) => [sentenceKey(zh), vi]));

/** The shipped translation for a built-in lesson sentence, or null. */
export function builtinTranslation(zh: string): string | null {
  return TABLE.get(sentenceKey(zh)) ?? null;
}
