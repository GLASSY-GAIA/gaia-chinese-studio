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
import { MIRROR_TIMEOUT_MS, translateBatchViaMirrors, type Fetcher } from "../translation/google-shared";
import { activeWorkspace, MONO_WS } from "../workspace/workspace";

const browserFetch: Fetcher = (url, signal) => fetch(url, { signal: signal ?? AbortSignal.timeout(MIRROR_TIMEOUT_MS), credentials: "omit", referrerPolicy: "no-referrer" });

/**
 * When the server couldn't translate some lines (its network blocked Google, no LLM key…), ask
 * Google Translate straight from the learner's browser for just those lines.
 */
export async function withBrowserFallback(req: TranslateRequest, res: TranslateResponse, fetcher: Fetcher = browserFetch): Promise<TranslateResponse> {
  // zh (monolingual): Google would only echo the Chinese back; paraphrases come from Claude alone.
  if (req.targetLang === MONO_WS) return res;
  const real = res.provider !== "mock";
  const have = new Map(real ? res.translations.filter((t) => t.vi?.trim()).map((t) => [t.id, t.vi]) : []);
  const missing = req.items.filter((i) => !have.has(i.id));
  if (!missing.length || typeof fetch === "undefined") return res;
  const got = await translateBatchViaMirrors(
    missing.map((i) => i.text),
    fetcher,
    ["gtx", "clients5"],
    req.targetLang ?? "vi",
    missing.map((i) => i.paragraph ?? 0),
  ).catch(() => missing.map(() => null));
  missing.forEach((i, k) => {
    const vi = got[k];
    if (vi) have.set(i.id, vi);
  });
  if (!have.size) return res;
  const added = have.size > (real ? res.translations.length : 0);
  return {
    translations: req.items.filter((i) => have.has(i.id)).map((i) => ({ id: i.id, vi: have.get(i.id)! })),
    provider: !added ? res.provider : real ? `${res.provider}+google-browser` : "google-browser",
  };
}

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

  async translate(input: TranslateRequest): Promise<TranslateResponse> {
    // Translations are written in the workspace language unless the caller says otherwise.
    const req: TranslateRequest = { ...input, targetLang: input.targetLang ?? activeWorkspace() };
    let res: TranslateResponse;
    try {
      res = await this.post<TranslateResponse>({ op: "translate", ...req });
    } catch (err) {
      res = { ...(await this.mock.translate(req)), reason: "network", detail: err instanceof Error ? err.message : String(err) };
    }
    return withBrowserFallback(req, res);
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
      return await this.post<GrammarResponse>({ op: "grammar", targetLang: activeWorkspace(), ...req });
    } catch {
      return this.mock.explainGrammar(req);
    }
  }
}

let client: LLMClient | null = null;
export const getLLMClient = () => (client ??= new LLMClient());
