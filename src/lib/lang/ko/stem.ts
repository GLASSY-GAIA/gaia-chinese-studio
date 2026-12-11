import { decompose, withLast } from "./hangul";

/**
 * Korean stem lookup: the dictionary forms an 어절 (spaced word) may come from. Particles are
 * stripped from nouns (학교에서 → 학교) and endings from verbs and adjectives, undoing the common
 * contractions and irregular stems (먹었어요 → 먹다, 갔어요 → 가다, 봐요 → 보다, 아름다운 → 아름답다,
 * 들어요 → 듣다, 사는 → 살다, 바빠요 → 바쁘다, 몰라요 → 모르다, 했습니다 → 하다). It only proposes:
 * the dictionary decides which candidate is a word. The recorded forms of KRDict (public/data/ko-forms.json)
 * are consulted first when loaded.
 */

let forms: Map<string, string> | null = null;
let formsP: Promise<void> | null = null;

export function loadKoForms(url = "/data/ko-forms.json"): Promise<void> {
  if (forms) return Promise.resolve();
  formsP ??= fetch(url)
    .then((r) => (r.ok ? r.json() : {}))
    .then((d: Record<string, string>) => {
      forms = new Map(Object.entries(d));
    })
    .catch(() => {
      forms = new Map();
    });
  return formsP;
}
export function setKoForms(d: Record<string, string>) {
  forms = new Map(Object.entries(d));
}

/** Noun particles, longest first. */
const PARTICLES = [
  "에서부터", "으로부터", "에게서는", "이라고는", "한테서", "에게서", "까지는", "까지도", "에서는", "에서도", "에게는", "에게도", "으로는", "으로도",
  "이라는", "이라고", "이에요", "이었어요", "였어요", "입니다", "이지만", "처럼", "만큼", "마저", "조차", "에서", "에게", "한테", "께서", "까지", "부터",
  "보다", "으로", "이나", "이랑", "하고", "이다", "예요", "라고", "라는", "로는", "에는", "에도", "와는", "과는", "들이", "들은", "들을", "들의", "들",
  "은", "는", "이", "가", "을", "를", "의", "에", "도", "만", "로", "와", "과", "나", "랑", "요", "께",
];

/**
 * Verb / adjective endings, longest first. The remainder is a stem, possibly contracted with the
 * ending's first vowel (가 + 아요 → 가요) or carrying the past ㅆ (갔 → 가).
 */
const ENDINGS = [
  "었었습니다", "았었습니다", "으셨습니다", "었습니다", "았습니다", "였습니다", "겠습니다", "으십시오", "으세요", "으셨어요", "셨어요", "으시고",
  "습니다", "십시오", "었어요", "았어요", "였어요", "겠어요", "어서요", "아서요", "었는데", "았는데", "으니까", "으면서", "으려고", "으러",
  "세요", "어요", "아요", "여요", "었어", "았어", "었다", "았다", "었고", "았고", "어서", "아서", "니까", "으면", "면서", "는데", "은데", "지만",
  "려고", "는다", "ㄴ다", "어야", "아야", "도록", "으며", "다가", "겠다", "거나", "는지", "은지", "던", "으면", "고", "지", "게", "기", "며",
  "는", "은", "을", "면", "어", "아", "여", "다", "요", "죠", "네", "자", "러",
];

/** Undo the vowel contraction of a stem's last syllable: 봐 → 보, 줘 → 주, 셔 → 시, 돼 → 되, 해 → 하, 써 → 쓰. */
function uncontract(stem: string): string[] {
  const j = decompose(stem.slice(-1));
  if (!j) return [];
  const out: string[] = [];
  const set = (jung: string, jong = j.jong) => {
    const w = withLast(stem, () => ({ cho: j.cho, jung, jong }));
    if (w) out.push(w);
  };
  if (j.jong === "") {
    if (j.jung === "ㅘ") set("ㅗ");
    if (j.jung === "ㅝ") set("ㅜ");
    if (j.jung === "ㅕ") set("ㅣ");
    if (j.jung === "ㅙ") set("ㅚ");
    if (j.jung === "ㅐ" && j.cho === "ㅎ") set("ㅏ"); // 해 → 하
    if (j.jung === "ㅐ") set("ㅏ");
    if (j.jung === "ㅓ" || j.jung === "ㅏ") set("ㅡ"); // 써 → 쓰, 바빠 → 바쁘
  }
  return out;
}

/** Irregular stems: ㅂ (아름다우/아름다워 → 아름답), ㄷ (들 → 듣), ㄹ (사 → 살), 르 (몰ㄹ → 모르), ㅅ (나 → 낫). */
function irregular(stem: string): string[] {
  const out: string[] = [];
  const last = decompose(stem.slice(-1));
  if (!last) return out;
  // ㅂ: …우 / …워 / …와 → …ㅂ on the syllable before.
  if (stem.length >= 2 && last.cho === "ㅇ" && ["ㅜ", "ㅝ", "ㅘ"].includes(last.jung)) {
    const w = withLast(stem.slice(0, -1), (p) => (p.jong === "" ? { ...p, jong: "ㅂ" } : null));
    if (w) out.push(w);
  }
  // ㄷ: 들 → 듣, 걸 → 걷
  if (last.jong === "ㄹ") {
    const w = withLast(stem, (p) => ({ ...p, jong: "ㄷ" }));
    if (w) out.push(w);
  }
  // ㄹ-dropping: 사 → 살, 만드 → 만들
  if (last.jong === "") {
    const w = withLast(stem, (p) => ({ ...p, jong: "ㄹ" }));
    if (w) out.push(w);
  }
  // 르: 몰라 → 모르, 불러 → 부르
  if (stem.length >= 2 && last.cho === "ㄹ" && ["ㅏ", "ㅓ"].includes(last.jung)) {
    const prev = withLast(stem.slice(0, -1), (p) => (p.jong === "ㄹ" ? { ...p, jong: "" } : null));
    if (prev) out.push(`${prev}르`);
  }
  // ㅅ: 나아 → 낫
  if (last.jong === "" && stem.length >= 1) {
    const w = withLast(stem, (p) => ({ ...p, jong: "ㅅ" }));
    if (w) out.push(w);
  }
  return out;
}

/** Remove a final batchim-ending (ㄴ / ㄹ / ㅂ / ㅆ) folded into the last syllable: 간 → 가, 갈 → 가, 갑 → 가, 갔 → 가. */
function dropFoldedEnding(w: string, jongs: string[]): string | null {
  return withLast(w, (j) => (jongs.includes(j.jong) ? { ...j, jong: "" } : null));
}

function stemsToLemmas(stem: string): string[] {
  if (!stem) return [];
  const out = new Set<string>();
  const push = (s: string | null) => {
    if (s) out.add(`${s}다`);
  };
  push(stem);
  for (const s of uncontract(stem)) push(s);
  for (const s of irregular(stem)) push(s);
  for (const u of uncontract(stem)) for (const s of irregular(u)) push(s);
  // 하다 verbs: 공부해 → 공부하
  if (stem.endsWith("해")) push(`${stem.slice(0, -1)}하`);
  return [...out];
}

/** Candidate dictionary forms of an 어절, most likely first (the word itself first). */
export function koCandidates(word: string): string[] {
  const w = word.replace(/[^가-힣\p{Script=Han}]/gu, "");
  if (!w) return [];
  const out: string[] = [w];
  const add = (c: string | null | undefined) => {
    if (c && c.length >= 1 && !out.includes(c)) out.push(c);
  };
  add(forms?.get(w));
  // Nouns + particles.
  for (const p of PARTICLES) if (w.length > p.length && w.endsWith(p)) add(w.slice(0, -p.length));
  // 하다 / 되다 verbs written with a noun: 공부했어요 → 공부하다 → 공부
  // Verbs / adjectives.
  for (const e of ENDINGS) {
    if (w.length <= e.length || !w.endsWith(e)) continue;
    const stem = w.slice(0, -e.length);
    for (const l of stemsToLemmas(stem)) add(l);
    // Past ㅆ folded into the stem: 갔 → 가, 했 → 하, 봤 → 보
    const unpast = dropFoldedEnding(stem, ["ㅆ"]);
    if (unpast) for (const l of stemsToLemmas(unpast)) add(l);
  }
  // Endings folded into the last syllable: 간다/간 (ㄴ), 갈 (ㄹ), 갑니다 (ㅂ니다).
  for (const [suffix, jongs] of [["니다", ["ㅂ"]], ["다", ["ㄴ"]], ["", ["ㄴ", "ㄹ", "ㅂ"]]] as const) {
    if (!w.endsWith(suffix)) continue;
    const base = suffix ? w.slice(0, -suffix.length) : w;
    const d = dropFoldedEnding(base, [...jongs]);
    if (d) for (const l of stemsToLemmas(d)) add(l);
  }
  // Noun + 하다 / 이다 lemma → the noun as well.
  for (const c of [...out]) if (c.endsWith("하다") && c.length > 3) add(c.slice(0, -2));
  return out;
}
