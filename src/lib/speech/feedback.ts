import type { SyllableResult, WordResult } from "../providers/assessment/types";
import { initialGroup, parseSyllable, type Tone } from "./phonetics";
import { TONE_NAME_VI, TONE_SHAPE_VI } from "./tones";

/**
 * Vietnamese-language pronunciation coaching for Mandarin, tuned to the mistakes Vietnamese speakers
 * actually make (retroflex vs flat sibilants, aspiration, ü, -n/-ng, 2↔4 and 2↔3 tone confusion,
 * 3rd-tone sandhi). Provider-agnostic: works from syllable judgements only.
 */

export interface Issue {
  key: string;
  /** Higher = more important to fix first. */
  weight: number;
  tip: string;
  /** Short per-word note. */
  note: string;
}

const t = (n: number) => TONE_NAME_VI[(n as Tone) ?? 5] ?? `thanh ${n}`;

export function toneIssue(s: SyllableResult): Issue | null {
  const exp = s.toneExpected;
  const heard = s.toneHeard;
  if (heard === undefined || heard === exp) return null;
  const syl = s.expected;
  if (s.sandhi === "third_tone")
    return {
      key: "sandhi3",
      weight: 9,
      tip: "Biến điệu thanh 3: khi hai thanh 3 đi liền nhau, âm tiết đầu đọc thành thanh 2 (你好 → ní hǎo).",
      note: `"${syl}" đứng trước thanh 3 nên đọc thành thanh 2.`,
    };
  if (s.sandhi === "bu")
    return { key: "sandhi_bu", weight: 8, tip: "不 đọc thành bú khi đứng trước thanh 4 (不是 → bú shì).", note: "不 ở đây đọc bú (thanh 2)." };
  if (s.sandhi === "yi")
    return {
      key: "sandhi_yi",
      weight: 8,
      tip: "一 đổi thanh: yí trước thanh 4 (一个 yí gè), yì trước thanh 1/2/3 (一天 yì tiān).",
      note: `一 ở đây đọc ${t(exp)}.`,
    };
  const pair = [exp, heard].sort().join("");
  if (pair === "24")
    return {
      key: "t24",
      weight: 8,
      tip: "Bạn hay nhầm thanh 2 (đi lên, như dấu sắc) và thanh 4 (rơi mạnh xuống).",
      note: `"${syl}" là ${t(exp)}: ${TONE_SHAPE_VI[exp as Tone]}.`,
    };
  if (pair === "23")
    return {
      key: "t23",
      weight: 7,
      tip: "Thanh 2 đi thẳng lên như dấu sắc; thanh 3 phải xuống thấp trước, như dấu hỏi.",
      note: `"${syl}" là ${t(exp)}: ${TONE_SHAPE_VI[exp as Tone]}.`,
    };
  if (exp === 3)
    return {
      key: "t3",
      weight: 6,
      tip: "Thanh 3 nằm ở vùng thấp: hạ giọng xuống đáy (đứng trước thanh khác thì không cần lên lại).",
      note: `"${syl}" cần hạ giọng xuống thấp.`,
    };
  if (exp === 1)
    return { key: "t1", weight: 5, tip: "Thanh 1 giữ cao và đều — cao hơn thanh ngang tiếng Việt.", note: `"${syl}" giữ giọng cao, đều.` };
  if (exp === 4)
    return { key: "t4", weight: 6, tip: "Thanh 4 rơi dứt khoát từ cao xuống thấp, mạnh hơn dấu huyền.", note: `"${syl}" cần rơi mạnh xuống.` };
  if (exp === 5)
    return { key: "t5", weight: 3, tip: "Thanh nhẹ: đọc ngắn, nhẹ, không nhấn.", note: `"${syl}" đọc nhẹ và ngắn.` };
  return { key: `t${exp}`, weight: 5, tip: `Chú ý ${t(exp)}: ${TONE_SHAPE_VI[exp as Tone]}.`, note: `"${syl}" là ${t(exp)}.` };
}

export function initialIssue(s: SyllableResult): Issue | null {
  if (s.initialOk) return null;
  const { initial } = parseSyllable(s.expected);
  const syl = s.expected;
  switch (initialGroup(initial)) {
    case "retroflex":
      return {
        key: "retroflex",
        weight: 7,
        tip: "zh/ch/sh/r là âm uốn lưỡi: cong đầu lưỡi lên chạm sau lợi trên, đừng đọc thành z/c/s.",
        note: `"${syl}": cong lưỡi cho âm ${initial}.`,
      };
    case "dental_sibilant":
      return {
        key: "flat",
        weight: 6,
        tip: "z/c/s là âm đầu lưỡi phẳng: lưỡi đặt sau răng cửa, không cong; c đọc như \"ts\" có bật hơi.",
        note: `"${syl}": lưỡi phẳng cho âm ${initial}.`,
      };
    case "palatal":
      return {
        key: "palatal",
        weight: 6,
        tip: "j/q/x: mặt lưỡi áp lên ngạc cứng, môi dẹt; q bật hơi mạnh. x không giống \"x\" tiếng Việt.",
        note: `"${syl}": mặt lưỡi áp ngạc cho âm ${initial}.`,
      };
    case "aspirated":
      return {
        key: "aspirated",
        weight: 6,
        tip: "p/t/k tiếng Trung bật hơi mạnh: để tờ giấy trước miệng, giấy phải rung.",
        note: `"${syl}": bật hơi mạnh cho âm ${initial}.`,
      };
    case "unaspirated":
      return {
        key: "unaspirated",
        weight: 5,
        tip: "b/d/g không bật hơi và không rung dây thanh — gần p/t/c tiếng Việt, không phải b/đ/g.",
        note: `"${syl}": ${initial} không bật hơi.`,
      };
    case "velar_fricative":
      return { key: "h", weight: 4, tip: "h tiếng Trung xát ở cuống lưỡi, gần \"kh\" nhẹ của tiếng Việt.", note: `"${syl}": h xát nhẹ như kh.` };
    case "nasal_lateral":
      return { key: "nl", weight: 4, tip: "Phân biệt n (âm mũi) và l (âm bên lưỡi) thật rõ.", note: `"${syl}": phân biệt n/l.` };
    default:
      return { key: `i_${initial}`, weight: 3, tip: `Chú ý phụ âm đầu "${initial}".`, note: `"${syl}": phụ âm đầu ${initial || "—"}.` };
  }
}

export function finalIssue(s: SyllableResult): Issue | null {
  if (s.finalOk) return null;
  const { initial, final } = parseSyllable(s.expected);
  const syl = s.expected;
  if (final.includes("ü"))
    return { key: "u_umlaut", weight: 7, tip: "ü: giữ lưỡi như khi đọc \"i\" rồi tròn môi như \"u\".", note: `"${syl}": tròn môi cho ü.` };
  if (final.endsWith("ng"))
    return {
      key: "ng",
      weight: 5,
      tip: "Vần -ng: cuống lưỡi nâng, miệng mở hơn; -n: đầu lưỡi chạm lợi trên. Đừng nhập hai vần làm một.",
      note: `"${syl}" kết thúc bằng -ng.`,
    };
  if (final.endsWith("n"))
    return {
      key: "n_final",
      weight: 5,
      tip: "Vần -n: đầu lưỡi chạm lợi trên ở cuối âm; -ng: cuống lưỡi nâng. Đừng nhập hai vần làm một.",
      note: `"${syl}" kết thúc bằng -n.`,
    };
  if (final === "i" && ["retroflex", "dental_sibilant"].includes(initialGroup(initial)))
    return {
      key: "apical_i",
      weight: 5,
      tip: "-i sau zh/ch/sh/r và z/c/s không phải \"i\": giữ nguyên vị trí lưỡi của phụ âm và kéo dài.",
      note: `"${syl}": -i ở đây là nguyên âm lưỡi.`,
    };
  if (final === "e")
    return { key: "e", weight: 5, tip: "Vận mẫu e đọc gần \"ơ\" tiếng Việt, lùi về sau — không phải \"e\".", note: `"${syl}": e đọc gần ơ.` };
  if (final === "er") return { key: "er", weight: 4, tip: "er: cuộn lưỡi ngay khi phát âm.", note: `"${syl}": cuộn lưỡi.` };
  if (final === "ian") return { key: "ian", weight: 4, tip: "ian đọc gần \"iên\", không tách thành \"i-an\".", note: `"${syl}": ian ≈ iên.` };
  if (final === "uo" || final === "ou" || final === "ao")
    return {
      key: "diphthong",
      weight: 4,
      tip: "Nguyên âm đôi (ao, ou, uo) phải trượt trọn vẹn từ âm đầu sang âm cuối.",
      note: `"${syl}": trượt trọn nguyên âm đôi.`,
    };
  return { key: `f_${final}`, weight: 3, tip: `Chú ý vận mẫu "${final}".`, note: `"${syl}": vận mẫu ${final}.` };
}

export function syllableIssues(s: SyllableResult): Issue[] {
  return [toneIssue(s), initialIssue(s), finalIssue(s)].filter((x): x is Issue => Boolean(x));
}

/**
 * Attach a short Vietnamese note to every word that isn't "correct", and return the sentence-level
 * tips ranked by (frequency × importance). Undetected words get a "say it" note instead.
 */
export function buildFeedback(words: WordResult[], maxTips = 4): { words: WordResult[]; tips: string[] } {
  const tally = new Map<string, { issue: Issue; count: number }>();
  const outWords = words.map((w) => {
    if (w.status === "undetected") return { ...w, feedbackVi: "Chưa nghe thấy từ này — hãy đọc trọn câu." };
    const issues = w.syllables.flatMap(syllableIssues);
    for (const i of issues) {
      const hit = tally.get(i.key);
      if (hit) hit.count++;
      else tally.set(i.key, { issue: i, count: 1 });
    }
    if (w.status === "correct" || !issues.length) return { ...w, feedbackVi: undefined };
    const top = [...issues].sort((a, b) => b.weight - a.weight)[0];
    return { ...w, feedbackVi: top.note };
  });
  const tips = [...tally.values()]
    .sort((a, b) => b.count * b.issue.weight - a.count * a.issue.weight)
    .slice(0, maxTips)
    .map((x) => x.issue.tip);
  if (words.some((w) => w.status === "undetected") && tips.length < maxTips) tips.push("Một số từ chưa được ghi lại — đọc to, rõ và trọn câu nhé.");
  return { words: outWords, tips };
}
