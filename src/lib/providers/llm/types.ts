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
  tokens: TokenHint[];
}

export interface TranslateRequest {
  items: TranslateItem[];
  /** Optional surrounding text (e.g. article title) for better context. */
  context?: string;
}

export interface TranslateResponse {
  translations: Array<{ id: string; vi: string }>;
  provider: string;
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
}

export interface GrammarResponse {
  summaryVi: string;
  points: Array<{ pattern: string; explanationVi: string; example?: string }>;
  provider: string;
}

export interface ILLMProvider {
  readonly id: string;
  translate(req: TranslateRequest): Promise<TranslateResponse>;
  disambiguate(req: { items: DisambiguateItem[] }): Promise<DisambiguateResponse>;
  explainGrammar(req: GrammarRequest): Promise<GrammarResponse>;
}
