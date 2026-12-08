/**
 * ILLMProvider — generative AI is used ONLY for:
 *   - contextual tie-breaking when deterministic readings disagree
 *   - natural Vietnamese sentence translation
 *   - grammar explanations
 * It is never the tokenizer or the dictionary.
 */

export interface TokenHint {
  text: string;
  pinyin: string;
  /** Deterministic dictionary gloss (Vietnamese when available). */
  gloss?: string;
}

export interface TranslateItem {
  id: string;
  text: string;
  /** Paragraph index in the source (TEXT); keeps paragraph breaks in paragraph-mode translation. */
  paragraph?: number;
  tokens: TokenHint[];
}

/** Language translations are written in: the workspace language. */
export type TargetLang = "vi" | "en" | "ja" | "ko" | "fr" | "th" | "id" | "ms" | "de" | "it" | "ru" | "ar" | "es" | "pt" | "hi" | "zh" | "da" | "tl";

export interface TranslateRequest {
  items: TranslateItem[];
  /** vi (default) in the Hoa – Việt workspace, en in Chinese – English. */
  targetLang?: TargetLang;
  /** Optional surrounding text (e.g. article title) for better context. */
  context?: string;
}

export interface TranslateResponse {
  translations: Array<{ id: string; vi: string }>;
  provider: string;
  /** When provider is "mock": why no real translator ran ("no_api_key" | "llm_error"). */
  reason?: string;
  /** Short, non-secret error text for the diagnostics notice. */
  detail?: string;
}

export interface DisambiguateItem {
  id: string;
  sentence: string;
  token: string;
  candidates: Array<{ reading: string; gloss: string }>;
  contextualReading: string;
}

export interface DisambiguateResponse {
  choices: Array<{ id: string; index: number; reason?: string }>;
  provider: string;
}

export interface GrammarRequest {
  sentence: string;
  tokens: TokenHint[];
  /** Language of the explanation (default vi). */
  targetLang?: TargetLang;
}

export interface GrammarResponse {
  summaryVi: string;
  points: Array<{ pattern: string; explanationVi: string; example?: string }>;
  provider: string;
}

export interface ILLMProvider {
  readonly id: string;
  translate(req: TranslateRequest): Promise<TranslateResponse>;
  /**
   * Paragraph mode: a numbered block (`[1] …\n[2] …`) translated as one cohesive passage, returned
   * with the same markers (see lib/translate/paragraphTranslator). Optional: providers without it use translate().
   */
  translateBlock?(req: { block: string; count: number; targetLang?: TargetLang; context?: string }): Promise<string>;
  disambiguate(req: { items: DisambiguateItem[] }): Promise<DisambiguateResponse>;
  explainGrammar(req: GrammarRequest): Promise<GrammarResponse>;
}
