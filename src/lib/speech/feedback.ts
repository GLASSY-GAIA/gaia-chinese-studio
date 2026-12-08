import { L } from "@/i18n/messages";
import { activeWorkspace } from "../workspace/workspace";
import { nativeTip } from "./native-tips";
import { jaIssues, koIssues } from "./jk-feedback";
import { EDITION } from "@/config/appEdition";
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

const t = (n: number) => TONE_NAME_VI[(n as Tone) ?? 5] ?? L(`thanh ${n}`, `Tone ${n}`);

export function toneIssue(s: SyllableResult): Issue | null {
  const exp = s.toneExpected;
  const heard = s.toneHeard;
  if (heard === undefined || heard === exp) return null;
  const syl = s.expected;
  if (s.sandhi === "third_tone")
    return {
      key: "sandhi3",
      weight: 9,
      tip: L("Biến điệu thanh 3: khi hai thanh 3 đi liền nhau, âm tiết đầu đọc thành thanh 2 (你好 → ní hǎo).", "Tone 3 sandhi: when two Tone 3 syllables appear consecutively, the first shifts to Tone 2 (你好 → ní hǎo)."),
      note: L(`"${syl}" đứng trước thanh 3 nên đọc thành thanh 2.`, `"${syl}" comes before a Tone 3, so it is read as Tone 2.`),
    };
  if (s.sandhi === "bu")
    return { key: "sandhi_bu", weight: 8, tip: L("不 đọc thành bú khi đứng trước thanh 4 (不是 → bú shì).", "不 becomes bú before a Tone 4 (不是 → bú shì)."), note: L("不 ở đây đọc bú (thanh 2).", "不 is read bú (Tone 2) here.") };
  if (s.sandhi === "yi")
    return {
      key: "sandhi_yi",
      weight: 8,
      tip: L("一 đổi thanh: yí trước thanh 4 (一个 yí gè), yì trước thanh 1/2/3 (一天 yì tiān).", "一 changes tone: yí before Tone 4 (一个 yí gè), yì before Tones 1/2/3 (一天 yì tiān)."),
      note: L(`一 ở đây đọc ${t(exp)}.`, `一 is read as ${t(exp)} here.`),
    };
  const pair = [exp, heard].sort().join("");
  if (pair === "24")
    return {
      key: "t24",
      weight: 8,
      tip: L("Bạn hay nhầm thanh 2 (đi lên, như dấu sắc) và thanh 4 (rơi mạnh xuống).", "You often mix up Tone 2 (rising, like a question \"huh?\") and Tone 4 (sharp fall, like a firm \"No!\")."),
      note: L(`"${syl}" là ${t(exp)}: ${TONE_SHAPE_VI[exp as Tone]}.`, `"${syl}" is ${t(exp)}: ${TONE_SHAPE_VI[exp as Tone]}.`),
    };
  if (pair === "23")
    return {
      key: "t23",
      weight: 7,
      tip: L("Thanh 2 đi thẳng lên như dấu sắc; thanh 3 phải xuống thấp trước, như dấu hỏi.", "Tone 2 rises straight up; Tone 3 must dip low first before rising."),
      note: L(`"${syl}" là ${t(exp)}: ${TONE_SHAPE_VI[exp as Tone]}.`, `"${syl}" is ${t(exp)}: ${TONE_SHAPE_VI[exp as Tone]}.`),
    };
  if (exp === 3)
    return {
      key: "t3",
      weight: 6,
      tip: L("Thanh 3 nằm ở vùng thấp: hạ giọng xuống đáy (đứng trước thanh khác thì không cần lên lại).", "Tone 3: dip low before rising; before another tone, just stay low (half third tone)."),
      note: L(`"${syl}" cần hạ giọng xuống thấp.`, `"${syl}" needs to dip low.`),
    };
  if (exp === 1)
    return { key: "t1", weight: 5, tip: L("Thanh 1 giữ cao và đều — cao hơn thanh ngang tiếng Việt.", "Tone 1 stays high and level, like holding a sung note."), note: L(`"${syl}" giữ giọng cao, đều.`, `"${syl}": keep the pitch high and level.`) };
  if (exp === 4)
    return { key: "t4", weight: 6, tip: L("Thanh 4 rơi dứt khoát từ cao xuống thấp, mạnh hơn dấu huyền.", "Tone 4 falls sharply from high to low, like a firm \"No!\"."), note: L(`"${syl}" cần rơi mạnh xuống.`, `"${syl}" needs a sharp fall.`) };
  if (exp === 5)
    return { key: "t5", weight: 3, tip: L("Thanh nhẹ: đọc ngắn, nhẹ, không nhấn.", "Neutral tone: short and light, unstressed."), note: L(`"${syl}" đọc nhẹ và ngắn.`, `"${syl}": light and short.`) };
  return { key: `t${exp}`, weight: 5, tip: L(`Chú ý ${t(exp)}: ${TONE_SHAPE_VI[exp as Tone]}.`, `Watch ${t(exp)}: ${TONE_SHAPE_VI[exp as Tone]}.`), note: L(`"${syl}" là ${t(exp)}.`, `"${syl}" is ${t(exp)}.`) };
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
        tip: L("zh/ch/sh/r là âm uốn lưỡi: cong đầu lưỡi lên chạm sau lợi trên, đừng đọc thành z/c/s.", "zh/ch/sh/r are retroflex: curl the tongue tip back behind the gum ridge; don't say them like z/c/s."),
        note: L(`"${syl}": cong lưỡi cho âm ${initial}.`, `"${syl}": curl the tongue for ${initial}.`),
      };
    case "dental_sibilant":
      return {
        key: "flat",
        weight: 6,
        tip: L("z/c/s là âm đầu lưỡi phẳng: lưỡi đặt sau răng cửa, không cong; c đọc như \"ts\" có bật hơi.", "z/c/s are flat: tongue tip behind the front teeth, not curled; c sounds like \"ts\" in \"cats\" with a puff of air."),
        note: L(`"${syl}": lưỡi phẳng cho âm ${initial}.`, `"${syl}": keep the tongue flat for ${initial}.`),
      };
    case "palatal":
      return {
        key: "palatal",
        weight: 6,
        tip: L("j/q/x: mặt lưỡi áp lên ngạc cứng, môi dẹt; q bật hơi mạnh. x không giống \"x\" tiếng Việt.", "j/q/x: press the front of the tongue to the hard palate with spread lips; q has a strong puff of air. x is not the English \"x\" (closer to \"sh\" with a smile)."),
        note: L(`"${syl}": mặt lưỡi áp ngạc cho âm ${initial}.`, `"${syl}": tongue against the palate for ${initial}.`),
      };
    case "aspirated":
      return {
        key: "aspirated",
        weight: 6,
        tip: L("p/t/k tiếng Trung bật hơi mạnh: để tờ giấy trước miệng, giấy phải rung.", "Aspirated initials (p, t, k, q, ch, c): release a stronger burst of air; a paper held in front of your mouth should flutter."),
        note: L(`"${syl}": bật hơi mạnh cho âm ${initial}.`, `"${syl}": strong burst of air for ${initial}.`),
      };
    case "unaspirated":
      return {
        key: "unaspirated",
        weight: 5,
        tip: L("b/d/g không bật hơi và không rung dây thanh — gần p/t/c tiếng Việt, không phải b/đ/g.", "b/d/g are unaspirated and unvoiced: like the p/t/k in \"spy\", \"sty\", \"sky\", not English b/d/g."),
        note: L(`"${syl}": ${initial} không bật hơi.`, `"${syl}": ${initial} has no puff of air.`),
      };
    case "velar_fricative":
      return { key: "h", weight: 4, tip: L("h tiếng Trung xát ở cuống lưỡi, gần \"kh\" nhẹ của tiếng Việt.", "Mandarin h is made at the back of the mouth, a light rasp like Scottish \"loch\"."), note: L(`"${syl}": h xát nhẹ như kh.`, `"${syl}": h with a light rasp.`) };
    case "nasal_lateral":
      return { key: "nl", weight: 4, tip: L("Phân biệt n (âm mũi) và l (âm bên lưỡi) thật rõ.", "Keep n (nasal) and l (lateral) clearly apart."), note: L(`"${syl}": phân biệt n/l.`, `"${syl}": distinguish n/l.`) };
    default:
      return { key: `i_${initial}`, weight: 3, tip: L(`Chú ý phụ âm đầu "${initial}".`, `Watch the initial "${initial}".`), note: L(`"${syl}": phụ âm đầu ${initial || "—"}.`, `"${syl}": initial ${initial || "—"}.`) };
  }
}

export function finalIssue(s: SyllableResult): Issue | null {
  if (s.finalOk) return null;
  const { initial, final } = parseSyllable(s.expected);
  const syl = s.expected;
  if (final.includes("ü"))
    return { key: "u_umlaut", weight: 7, tip: L("ü: giữ lưỡi như khi đọc \"i\" rồi tròn môi như \"u\".", "ü: hold your tongue as for \"ee\", then round your lips as for \"oo\"."), note: L(`"${syl}": tròn môi cho ü.`, `"${syl}": round your lips for ü.`) };
  if (final.endsWith("ng"))
    return {
      key: "ng",
      weight: 5,
      tip: L("Vần -ng: cuống lưỡi nâng, miệng mở hơn; -n: đầu lưỡi chạm lợi trên. Đừng nhập hai vần làm một.", "Final -ng: raise the back of the tongue (as in \"sing\"); -n: tongue tip touches the gum ridge. Keep them distinct."),
      note: L(`"${syl}" kết thúc bằng -ng.`, `"${syl}" ends in -ng.`),
    };
  if (final.endsWith("n"))
    return {
      key: "n_final",
      weight: 5,
      tip: L("Vần -n: đầu lưỡi chạm lợi trên ở cuối âm; -ng: cuống lưỡi nâng. Đừng nhập hai vần làm một.", "Final -n: finish with the tongue tip on the gum ridge; -ng: raise the back of the tongue. Keep them distinct."),
      note: L(`"${syl}" kết thúc bằng -n.`, `"${syl}" ends in -n.`),
    };
  if (final === "i" && ["retroflex", "dental_sibilant"].includes(initialGroup(initial)))
    return {
      key: "apical_i",
      weight: 5,
      tip: L("-i sau zh/ch/sh/r và z/c/s không phải \"i\": giữ nguyên vị trí lưỡi của phụ âm và kéo dài.", "-i after zh/ch/sh/r and z/c/s is not \"ee\": keep the tongue where the consonant was and hold the buzz."),
      note: L(`"${syl}": -i ở đây là nguyên âm lưỡi.`, `"${syl}": this -i is a buzzed vowel.`),
    };
  if (final === "e")
    return { key: "e", weight: 5, tip: L("Vận mẫu e đọc gần \"ơ\" tiếng Việt, lùi về sau — không phải \"e\".", "Final e sounds like the \"u\" in \"duh\", pulled back, not like English \"e\"."), note: L(`"${syl}": e đọc gần ơ.`, `"${syl}": e sounds like "duh".`) };
  if (final === "er") return { key: "er", weight: 4, tip: L("er: cuộn lưỡi ngay khi phát âm.", "er: curl the tongue right away, like American \"are\"."), note: L(`"${syl}": cuộn lưỡi.`, `"${syl}": curl the tongue.`) };
  if (final === "ian") return { key: "ian", weight: 4, tip: L("ian đọc gần \"iên\", không tách thành \"i-an\".", "ian sounds like \"yen\", not \"ee-an\"."), note: L(`"${syl}": ian ≈ iên.`, `"${syl}": ian ≈ "yen".`) };
  if (final === "uo" || final === "ou" || final === "ao")
    return {
      key: "diphthong",
      weight: 4,
      tip: L("Nguyên âm đôi (ao, ou, uo) phải trượt trọn vẹn từ âm đầu sang âm cuối.", "Diphthongs (ao, ou, uo) must glide fully from the first vowel to the second."),
      note: L(`"${syl}": trượt trọn nguyên âm đôi.`, `"${syl}": glide through the whole diphthong.`),
    };
  return { key: `f_${final}`, weight: 3, tip: L(`Chú ý vận mẫu "${final}".`, `Watch the final "${final}".`), note: L(`"${syl}": vận mẫu ${final}.`, `"${syl}": final ${final}.`) };
}

export function syllableIssues(s: SyllableResult): Issue[] {
  const ws = activeWorkspace();
  return [toneIssue(s), initialIssue(s), finalIssue(s)]
    .filter((x): x is Issue => Boolean(x))
    .map((i) => {
      // th / id / ms: tips written for the learner's first language (Thai tones, no-tone Malay/Indonesian).
      const n = nativeTip(ws, i.key);
      return n ? { ...i, tip: n.tip, weight: Math.max(1, i.weight + (n.weight ?? 0)) } : i;
    });
}

/**
 * Attach a short Vietnamese note to every word that isn't "correct", and return the sentence-level
 * tips ranked by (frequency × importance). Undetected words get a "say it" note instead.
 */
export function buildFeedback(words: WordResult[], maxTips = 4): { words: WordResult[]; tips: string[] } {
  const tally = new Map<string, { issue: Issue; count: number }>();
  const outWords = words.map((w) => {
    if (w.status === "undetected") return { ...w, feedbackVi: L("Chưa nghe thấy từ này — hãy đọc trọn câu.", "This word wasn't heard. Read the whole sentence.") };
    // Japanese / Korean: word-level checks (no tones); only for words that weren't clean.
    const issues = EDITION.target === "ja" ? (w.status === "correct" ? [] : jaIssues(w)) : EDITION.target === "ko" ? (w.status === "correct" ? [] : koIssues(w)) : w.syllables.flatMap(syllableIssues);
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
  if (words.some((w) => w.status === "undetected") && tips.length < maxTips) tips.push(L("Một số từ chưa được ghi lại — đọc to, rõ và trọn câu nhé.", "Some words weren't captured. Read the whole sentence clearly and a little louder."));
  return { words: outWords, tips };
}
