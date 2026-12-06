import { MockLLMProvider } from "../providers/llm/mock";
import type {
  DisambiguateItem,
  DisambiguateResponse,
  GrammarRequest,
  GrammarResponse,
  ILLMProvider,
  TranslateRequest,
  TranslateResponse,
} from "../providers/llm/types";

/**
 * Browser-side ILLMProvider that proxies to /api/llm (server holds API keys)
 * and degrades to the deterministic mock if the server is unreachable.
 */
export class LLMClient implements ILLMProvider {
  readonly id = "client";
  private mock = new MockLLMProvider();

  private async post<T>(body: unknown): Promise<T> {
    const res = await fetch("/api/llm", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`llm ${res.status}`);
    return (await res.json()) as T;
  }

  async translate(req: TranslateRequest): Promise<TranslateResponse> {
    try {
      return await this.post<TranslateResponse>({ op: "translate", ...req });
    } catch (err) {
      return { ...(await this.mock.translate(req)), reason: "network", detail: err instanceof Error ? err.message : String(err) };
    }
  }
  async disambiguate(req: { items: DisambiguateItem[] }): Promise<DisambiguateResponse> {
    if (req.items.length === 0) return { choices: [], provider: "none" };
    try {
      return await this.post<DisambiguateResponse>({ op: "disambiguate", ...req });
    } catch {
      return this.mock.disambiguate(req);
    }
  }
  async explainGrammar(req: GrammarRequest): Promise<GrammarResponse> {
    try {
      return await this.post<GrammarResponse>({ op: "grammar", ...req });
    } catch {
      return this.mock.explainGrammar(req);
    }
  }
}

let client: LLMClient | null = null;
export const getLLMClient = () => (client ??= new LLMClient());
