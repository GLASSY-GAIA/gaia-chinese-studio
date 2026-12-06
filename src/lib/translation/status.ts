import { create } from "zustand";

/**
 * Why sentence translations are (not) arriving. The reading pane shows ONE notice from this instead
 * of repeating "chưa có bản dịch" under every sentence.
 *
 *   no_api_key — the server has no ANTHROPIC_API_KEY (or LLM_PROVIDER=mock): only the word-gloss mock exists
 *   llm_error  — the key is set but Claude calls fail (bad key, no credit, model not enabled…)
 *   network    — /api/llm unreachable
 */
export type TranslationIssue = "no_api_key" | "llm_error" | "network";

interface TranslationStatus {
  issue: TranslationIssue | null;
  detail: string | null;
  ok: boolean;
  set(issue: TranslationIssue | null, detail?: string | null): void;
}

export const useTranslationStatus = create<TranslationStatus>((set) => ({
  issue: null,
  detail: null,
  ok: false,
  set(issue, detail = null) {
    set({ issue, detail, ok: !issue });
  },
}));

export function reportTranslation(res: { provider: string; reason?: string; detail?: string }) {
  const s = useTranslationStatus.getState();
  if (res.provider !== "mock") {
    if (s.issue || !s.ok) s.set(null);
    return;
  }
  const issue: TranslationIssue = res.reason === "llm_error" ? "llm_error" : res.reason === "network" ? "network" : "no_api_key";
  s.set(issue, res.detail ?? null);
}

export const ISSUE_TEXT: Record<TranslationIssue, string> = {
  no_api_key: "Chưa dịch được câu: máy chủ chưa có ANTHROPIC_API_KEY và Google Dịch không phản hồi. Vẫn tra từng từ bình thường, hoặc bấm ✎ để tự dịch.",
  llm_error: "Chưa dịch được câu: Claude báo lỗi và Google Dịch không phản hồi. Thử lại sau, hoặc bấm ✎ để tự dịch.",
  network: "Không kết nối được máy chủ dịch. Câu sẽ được dịch khi có mạng.",
};
