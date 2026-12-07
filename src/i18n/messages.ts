import { activeWorkspace, type WorkspaceId } from "@/lib/workspace/workspace";

/**
 * UI copy for both workspaces. The Hoa – Việt workspace speaks Vietnamese, Chinese – English
 * speaks English; the language follows the active workspace (switching reloads the page).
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
};

export const MESSAGES: Record<WorkspaceId, Record<MessageKey, string>> = { vi, en };

/** Catalog copy in the active workspace's language; {name} placeholders are filled from vars. */
export function t(key: MessageKey, vars?: Record<string, string | number>): string {
  const s = MESSAGES[activeWorkspace()][key];
  return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;
}

/** In-place copy: Vietnamese first, English second. */
export function L(viText: string, enText: string): string {
  return activeWorkspace() === "en" ? enText : viText;
}

/** True in the Chinese – English workspace. */
export const isEn = () => activeWorkspace() === "en";
