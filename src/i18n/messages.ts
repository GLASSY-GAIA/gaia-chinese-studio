import { activeWorkspace, type WorkspaceId } from "@/lib/workspace/workspace";
import frL from "./locales/fr.json";
import jaL from "./locales/ja.json";
import koL from "./locales/ko.json";

/**
 * UI copy for all five workspaces: vi, en, ja, ko, fr. The language follows the active
 * workspace (switching reloads the page).
 *
 * Two ways to write a string, both typed so neither language can be forgotten:
 *   t("nav.read")                      shared copy from the catalog below (keys are checked)
 *   L("Lưu từ", "Save word")           one-off copy written in place, Vietnamese first
 */
const vi = {
  "brand.tagline": "Nội dung của bạn · Ngôn ngữ của bạn · Thế giới nhỏ của bạn",
  "nav.read": "ĐỌC",
  "nav.read.sub": "Văn bản",
  "nav.video": "VIDEO",
  "nav.video.sub": "Phim & clip",
  "nav.saved": "ĐÃ LƯU",
  "nav.saved.sub": "Kho câu & từ",
  "nav.library": "THƯ VIỆN",
  "nav.library.sub": "Nội dung & Vườn",
  "nav.speaking": "LUYỆN NÓI",
  "nav.speaking.sub": "Ôn tập SRS",
  "nav.collapse": "Thu gọn",
  "nav.expand": "Mở rộng",
  "nav.shortcuts": "Phím tắt",
  "top.voiceReading": "Giọng & Đọc",
  "top.speaking": "Luyện nói",
  "top.streak": "Chuỗi",
  "top.signIn": "Đăng nhập Google",
  "ws.switch": "Đổi không gian học",
  "ws.switching": "Đang chuyển không gian học…",
  "ws.hint": "Mỗi không gian có thư viện, kho đã lưu, lịch ôn và khu vườn riêng.",
  "dict.title": "TỪ ĐIỂN HOA–VIỆT",
  "dict.search": "Tra nhanh: 你好…",
  "dict.searchBtn": "Tra",
  "dict.empty": "Nhấn vào từ tiếng Trung bất kỳ để xem nghĩa, Pinyin và ví dụ",
  "dict.saveWord": "♡ Lưu từ",
  "dict.savedWord": "♥ Đã lưu",
  "dict.chars": "Từng chữ",
  "dict.compounds": "Từ ghép",
  "dict.notFound": "Không tìm thấy trong từ điển.",
  "dict.examples": "CÂU VÍ DỤ TATOEBA",
  "dict.moreExamples": "+ Xem thêm ví dụ",
  "common.close": "Đóng",
  "common.cancel": "Huỷ",
  "common.save": "Lưu",
  "common.delete": "Xoá",
  "common.all": "Tất cả",
  "common.loading": "Đang tải…",
  "yt.loadingTranslationTrack": "Đang tải phụ đề tiếng Việt…",
  "link.autoTranslate": "Gaia tự dịch (Tiếng Việt)",
  "link.ownTrack": "Phụ đề tiếng Việt",
  "file.choose": "Chọn tệp",
  "file.none": "Chưa chọn tệp",
  "rank.lv": "Cấp {n}",
} as const;

export type MessageKey = keyof typeof vi;

const en: Record<MessageKey, string> = {
  "brand.tagline": "Your content · Your language · Your little world",
  "nav.read": "READ",
  "nav.read.sub": "Text & Articles",
  "nav.video": "VIDEO",
  "nav.video.sub": "Movies & Clips",
  "nav.saved": "SAVED",
  "nav.saved.sub": "Sentences & Vocab",
  "nav.library": "LIBRARY",
  "nav.library.sub": "Content & Garden",
  "nav.speaking": "SPEAKING",
  "nav.speaking.sub": "SRS Review",
  "nav.collapse": "Collapse",
  "nav.expand": "Expand",
  "nav.shortcuts": "Shortcuts",
  "top.voiceReading": "Voice & Reading",
  "top.speaking": "Speaking",
  "top.streak": "Streak",
  "top.signIn": "Sign in with Google",
  "ws.switch": "Switch workspace",
  "ws.switching": "Switching workspace…",
  "ws.hint": "Each workspace has its own library, saved items, review queue and garden.",
  "dict.title": "CHINESE–ENGLISH DICTIONARY",
  "dict.search": "Search: 你好, nihao, hello…",
  "dict.searchBtn": "Go",
  "dict.empty": "Click any Chinese word to see its meaning, pinyin and examples",
  "dict.saveWord": "♡ Save Word",
  "dict.savedWord": "♥ Saved",
  "dict.chars": "Single Characters",
  "dict.compounds": "Compounds",
  "dict.notFound": "Not found in the dictionary.",
  "dict.examples": "TATOEBA EXAMPLES",
  "dict.moreExamples": "+ Show more examples",
  "common.close": "Close",
  "common.cancel": "Cancel",
  "common.save": "Save",
  "common.delete": "Delete",
  "common.all": "All",
  "common.loading": "Loading…",
  "yt.loadingTranslationTrack": "Loading English subtitles…",
  "link.autoTranslate": "Auto-translate with Gaia (English)",
  "link.ownTrack": "English subtitles",
  "file.choose": "Choose File",
  "file.none": "No file chosen",
  "rank.lv": "Lv.{n}",
};

const ja: Record<MessageKey, string> = {
  "brand.tagline": "あなたのコンテンツ · あなたの言葉 · あなたの小さな世界",
  "nav.read": "読解",
  "nav.read.sub": "テキストと記事",
  "nav.video": "動画",
  "nav.video.sub": "映画とクリップ",
  "nav.saved": "保存",
  "nav.saved.sub": "文と単語",
  "nav.library": "ライブラリ",
  "nav.library.sub": "コンテンツと庭",
  "nav.speaking": "スピーキング",
  "nav.speaking.sub": "SRS 復習",
  "nav.collapse": "折りたたむ",
  "nav.expand": "広げる",
  "nav.shortcuts": "ショートカット",
  "top.voiceReading": "音声と読解",
  "top.speaking": "スピーキング",
  "top.streak": "連続記録",
  "top.signIn": "Googleでログイン",
  "ws.switch": "学習スペースを切り替え",
  "ws.switching": "学習スペースを切り替えています…",
  "ws.hint": "スペースごとにライブラリ、保存、復習キュー、庭が別々です。",
  "dict.title": "中日辞典",
  "dict.search": "検索：你好、nihao、こんにちは…",
  "dict.searchBtn": "検索",
  "dict.empty": "中国語の単語をクリックすると、意味・ピンイン・例文が表示されます",
  "dict.saveWord": "♡ 単語を保存",
  "dict.savedWord": "♥ 保存済み",
  "dict.chars": "一文字ずつ",
  "dict.compounds": "複合語",
  "dict.notFound": "辞書に見つかりません。",
  "dict.examples": "TATOEBA 例文",
  "dict.moreExamples": "+ 例文をもっと見る",
  "common.close": "閉じる",
  "common.cancel": "キャンセル",
  "common.save": "保存",
  "common.delete": "削除",
  "common.all": "すべて",
  "common.loading": "読み込み中…",
  "yt.loadingTranslationTrack": "日本語字幕を読み込み中…",
  "link.autoTranslate": "Gaia で自動翻訳（日本語）",
  "link.ownTrack": "日本語字幕",
  "file.choose": "ファイルを選択",
  "file.none": "未選択",
  "rank.lv": "Lv.{n}",
};

const ko: Record<MessageKey, string> = {
  "brand.tagline": "나의 콘텐츠 · 나의 언어 · 나의 작은 세계",
  "nav.read": "읽기",
  "nav.read.sub": "텍스트 및 기사",
  "nav.video": "영상",
  "nav.video.sub": "영화 및 클립",
  "nav.saved": "저장함",
  "nav.saved.sub": "문장 및 어휘",
  "nav.library": "라이브러리",
  "nav.library.sub": "콘텐츠 및 정원",
  "nav.speaking": "말하기",
  "nav.speaking.sub": "SRS 복습",
  "nav.collapse": "접기",
  "nav.expand": "펼치기",
  "nav.shortcuts": "단축키",
  "top.voiceReading": "음성 및 읽기",
  "top.speaking": "말하기",
  "top.streak": "연속 기록",
  "top.signIn": "Google로 로그인",
  "ws.switch": "학습 공간 바꾸기",
  "ws.switching": "학습 공간을 바꾸는 중…",
  "ws.hint": "공간마다 라이브러리, 저장함, 복습 대기열, 정원이 따로 있어요.",
  "dict.title": "중한 사전",
  "dict.search": "검색: 你好, nihao, 안녕하세요…",
  "dict.searchBtn": "검색",
  "dict.empty": "중국어 단어를 누르면 뜻, 병음, 예문을 볼 수 있어요",
  "dict.saveWord": "♡ 단어 저장",
  "dict.savedWord": "♥ 저장됨",
  "dict.chars": "한 글자씩",
  "dict.compounds": "복합어",
  "dict.notFound": "사전에서 찾을 수 없어요.",
  "dict.examples": "TATOEBA 예문",
  "dict.moreExamples": "+ 예문 더 보기",
  "common.close": "닫기",
  "common.cancel": "취소",
  "common.save": "저장",
  "common.delete": "삭제",
  "common.all": "전체",
  "common.loading": "불러오는 중…",
  "yt.loadingTranslationTrack": "한국어 자막 불러오는 중…",
  "link.autoTranslate": "Gaia 자동 번역 (한국어)",
  "link.ownTrack": "한국어 자막",
  "file.choose": "파일 선택",
  "file.none": "선택된 파일 없음",
  "rank.lv": "Lv.{n}",
};

const fr: Record<MessageKey, string> = {
  "brand.tagline": "Votre contenu · Votre langue · Votre petit monde",
  "nav.read": "LIRE",
  "nav.read.sub": "Textes et articles",
  "nav.video": "VIDÉO",
  "nav.video.sub": "Films et extraits",
  "nav.saved": "ENREGISTRÉS",
  "nav.saved.sub": "Phrases et vocabulaire",
  "nav.library": "BIBLIOTHÈQUE",
  "nav.library.sub": "Contenu et jardin",
  "nav.speaking": "ORAL",
  "nav.speaking.sub": "Révision SRS",
  "nav.collapse": "Replier",
  "nav.expand": "Déplier",
  "nav.shortcuts": "Raccourcis",
  "top.voiceReading": "Voix et lecture",
  "top.speaking": "Oral",
  "top.streak": "Série",
  "top.signIn": "Se connecter avec Google",
  "ws.switch": "Changer d'espace",
  "ws.switching": "Changement d'espace…",
  "ws.hint": "Chaque espace a sa propre bibliothèque, ses enregistrements, sa file de révision et son jardin.",
  "dict.title": "DICTIONNAIRE CHINOIS–FRANÇAIS",
  "dict.search": "Chercher : 你好, nihao, bonjour…",
  "dict.searchBtn": "OK",
  "dict.empty": "Cliquez sur un mot chinois pour voir son sens, son pinyin et des exemples",
  "dict.saveWord": "♡ Enregistrer le mot",
  "dict.savedWord": "♥ Enregistré",
  "dict.chars": "Caractère par caractère",
  "dict.compounds": "Mots composés",
  "dict.notFound": "Introuvable dans le dictionnaire.",
  "dict.examples": "EXEMPLES TATOEBA",
  "dict.moreExamples": "+ Plus d'exemples",
  "common.close": "Fermer",
  "common.cancel": "Annuler",
  "common.save": "Enregistrer",
  "common.delete": "Supprimer",
  "common.all": "Tout",
  "common.loading": "Chargement…",
  "yt.loadingTranslationTrack": "Chargement des sous-titres français…",
  "link.autoTranslate": "Traduction automatique par Gaia (français)",
  "link.ownTrack": "Sous-titres en français",
  "file.choose": "Choisir un fichier",
  "file.none": "Aucun fichier choisi",
  "rank.lv": "Niv. {n}",
};

export const MESSAGES: Record<WorkspaceId, Record<MessageKey, string>> = { vi, en, ja, ko, fr };

/** UI copy for ja/ko/fr, keyed by the English string written in L(vi, en). */
export const LOCALES: Record<"ja" | "ko" | "fr", Record<string, string>> = { ja: jaL, ko: koL, fr: frL };

type Pattern = { re: RegExp; out: string; order: number[] };
const patternCache = new WeakMap<object, Pattern[]>();
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Template keys ("{0} min", "Sentence {0} of {1}") become anchored regexes. A key whose literal text
 * is very short ("{0}s") only matches numbers, so it can't swallow unrelated strings.
 */
function patternsFor(dict: Record<string, string>): Pattern[] {
  const hit = patternCache.get(dict);
  if (hit) return hit;
  const out: Pattern[] = [];
  for (const [key, val] of Object.entries(dict)) {
    if (!/\{\d\}/.test(key)) continue;
    const parts = key.split(/(\{\d\})/);
    const literal = parts.filter((p) => !/^\{\d\}$/.test(p)).join("");
    const cap = literal.replace(/\s/g, "").length < 4 ? "([\\d.,:+\\-–]+)" : "([\\s\\S]+?)";
    const order: number[] = [];
    const src = parts.map((p) => (/^\{\d\}$/.test(p) ? (order.push(Number(p[1])), cap) : escapeRe(p))).join("");
    out.push({ re: new RegExp(`^${src}$`), out: val, order });
  }
  // Most specific (longest literal text) first.
  out.sort((a, b) => b.re.source.length - a.re.source.length);
  patternCache.set(dict, out);
  return out;
}

/** Translate an English UI string into ja/ko/fr; untranslated strings fall back to English. */
export function localize(enText: string, ws: "ja" | "ko" | "fr"): string {
  const dict = LOCALES[ws];
  const exact = dict[enText];
  if (exact !== undefined) return exact;
  for (const p of patternsFor(dict)) {
    const m = p.re.exec(enText);
    if (!m) continue;
    const args: string[] = [];
    p.order.forEach((n, i) => {
      const v = m[i + 1];
      args[n] = dict[v] ?? v;
    });
    return p.out.replace(/\{(\d)\}/g, (_, n: string) => args[Number(n)] ?? "");
  }
  return enText;
}

/** Catalog copy in the active workspace's language; {name} placeholders are filled from vars. */
export function t(key: MessageKey, vars?: Record<string, string | number>): string {
  const s = MESSAGES[activeWorkspace()][key];
  return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;
}

/**
 * In-place copy: Vietnamese first, English second. The English string is also the key into the
 * ja/ko/fr catalogs (src/i18n/locales), so every L() call is translated in all five workspaces.
 */
export function L(viText: string, enText: string): string {
  const ws = activeWorkspace();
  if (ws === "vi") return viText;
  if (ws === "en") return enText;
  return localize(enText, ws);
}

/** True outside the Hoa – Việt workspace (every other workspace builds on the English data). */
export const isEn = () => activeWorkspace() !== "vi";
export const isVi = () => activeWorkspace() === "vi";
