import { TARGET_RE } from "@/lib/lang/script";
import { sameReading } from "../../nlp/pinyin-utils";
import type {
  DisambiguateItem,
  DisambiguateResponse,
  GrammarRequest,
  GrammarResponse,
  ILLMProvider,
  TranslateRequest,
  TranslateResponse,
} from "./types";

/**
 * Deterministic offline LLM stand-in.
 *
 * - translate: composes a literal Vietnamese gloss from the dictionary hints
 *   (a readable "bản dịch thô" so the UI works end-to-end without API keys).
 * - disambiguate: prefers the reading pinyin-pro chose from context, then the
 *   first (highest-priority dictionary) candidate.
 * - explainGrammar: pattern-matches a handful of common HSK grammar points.
 */

const PUNCT_MAP: Record<string, string> = {
  "，": ",", "。": ".", "！": "!", "？": "?", "、": ",", "；": ";", "：": ":",
  "“": "“", "”": "”", "（": "(", "）": ")", "《": "«", "》": "»",
};

const GRAMMAR_PATTERNS: Array<{ re: RegExp; pattern: string; explanationVi: string }> = [
  { re: /了/, pattern: "V + 了", explanationVi: "了 đánh dấu hành động đã hoàn thành hoặc tình huống đã thay đổi." },
  { re: /过/, pattern: "V + 过", explanationVi: "过 diễn tả kinh nghiệm: đã từng làm gì đó." },
  { re: /在.{1,6}(呢)?$|正在/, pattern: "(正)在 + V", explanationVi: "Diễn tả hành động đang diễn ra." },
  { re: /把/, pattern: "S + 把 + O + V + bổ ngữ", explanationVi: "Câu chữ 把: đưa tân ngữ lên trước động từ để nhấn mạnh sự xử lý/tác động lên nó." },
  { re: /被/, pattern: "S + 被 + (tác nhân) + V", explanationVi: "Câu bị động với 被." },
  { re: /比/, pattern: "A + 比 + B + Adj", explanationVi: "So sánh hơn: A … hơn B." },
  { re: /是.+的/, pattern: "是 … 的", explanationVi: "Cấu trúc 是…的 nhấn mạnh thời gian, địa điểm hoặc cách thức của hành động đã xảy ra." },
  { re: /得/, pattern: "V + 得 + bổ ngữ", explanationVi: "Bổ ngữ trạng thái/mức độ: đánh giá hành động diễn ra như thế nào." },
  { re: /因为.+所以/, pattern: "因为 … 所以 …", explanationVi: "Vì … nên …" },
  { re: /虽然.+但是|虽然.+可是/, pattern: "虽然 … 但是 …", explanationVi: "Tuy … nhưng …" },
  { re: /如果.+就/, pattern: "如果 … 就 …", explanationVi: "Nếu … thì …" },
  { re: /越.+越/, pattern: "越 … 越 …", explanationVi: "Càng … càng …" },
  { re: /一边.+一边/, pattern: "一边 … 一边 …", explanationVi: "Vừa … vừa …" },
  { re: /的/, pattern: "Định ngữ + 的 + Danh từ", explanationVi: "的 nối định ngữ với danh từ trung tâm (sở hữu/miêu tả)." },
  { re: /吗[？?]?$/, pattern: "… 吗？", explanationVi: "Câu hỏi có/không với trợ từ 吗." },
];

export class MockLLMProvider implements ILLMProvider {
  readonly id = "mock";

  async translate(req: TranslateRequest): Promise<TranslateResponse> {
    return {
      provider: this.id,
      translations: req.items.map((item) => {
        const parts: string[] = [];
        for (const t of item.tokens) {
          if (PUNCT_MAP[t.text]) {
            parts.push(PUNCT_MAP[t.text]);
            continue;
          }
          if (!TARGET_RE.test(t.text)) {
            if (t.text.trim()) parts.push(t.text.trim());
            continue;
          }
          // Bracketed glosses mark grammatical particles: drop them in running text.
          const g = t.gloss?.trim();
          if (g && /^\(.*\)$/.test(g)) continue;
          parts.push(g || t.pinyin || t.text);
        }
        let vi = parts.join(" ").replace(/\s+([,.!?;:)»”])/g, "$1").replace(/([(«“])\s+/g, "$1").trim();
        vi = vi.charAt(0).toUpperCase() + vi.slice(1);
        return { id: item.id, vi };
      }),
    };
  }

  async disambiguate(req: { items: DisambiguateItem[] }): Promise<DisambiguateResponse> {
    return {
      provider: this.id,
      choices: req.items.map((it) => {
        const idx = it.candidates.findIndex((c) => sameReading(c.reading, it.contextualReading));
        return {
          id: it.id,
          index: idx >= 0 ? idx : 0,
          reason: idx >= 0 ? "matches contextual reading" : "highest-priority dictionary",
        };
      }),
    };
  }

  async explainGrammar(req: GrammarRequest): Promise<GrammarResponse> {
    const points = GRAMMAR_PATTERNS.filter((p) => p.re.test(req.sentence))
      .slice(0, 4)
      .map((p) => ({ pattern: p.pattern, explanationVi: p.explanationVi }));
    return {
      provider: this.id,
      summaryVi: points.length
        ? `Câu này có ${points.length} điểm ngữ pháp đáng chú ý.`
        : "Câu đơn giản, không có cấu trúc ngữ pháp đặc biệt.",
      points,
    };
  }
}
