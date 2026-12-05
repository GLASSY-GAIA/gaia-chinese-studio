import "server-only";
import { AnthropicLLMProvider } from "./llm/anthropic";
import { MockLLMProvider } from "./llm/mock";
import type { ILLMProvider } from "./llm/types";
import { MockTTSProvider } from "./tts/mock";
import type { ITTSProvider } from "./tts/types";
import { MockSpeechAssessmentProvider } from "./assessment/mock";
import type { ISpeechAssessmentProvider } from "./assessment/types";

/**
 * Server-side provider registry. Real adapters are selected by environment
 * variables; otherwise deterministic mocks keep the app working end-to-end.
 *
 *   LLM_PROVIDER=anthropic + ANTHROPIC_API_KEY   -> Claude
 *   TTS_PROVIDER / ASSESSMENT_PROVIDER           -> (future adapters)
 */

let llm: ILLMProvider | null = null;
let tts: ITTSProvider | null = null;
let assessment: ISpeechAssessmentProvider | null = null;

export function getLLMProvider(): ILLMProvider {
  if (!llm) {
    const wantsAnthropic = (process.env.LLM_PROVIDER ?? (process.env.ANTHROPIC_API_KEY ? "anthropic" : "mock")) === "anthropic";
    llm = wantsAnthropic ? new AnthropicLLMProvider() : new MockLLMProvider();
  }
  return llm;
}

export function getTTSProvider(): ITTSProvider {
  if (!tts) tts = new MockTTSProvider();
  return tts;
}

export function getAssessmentProvider(): ISpeechAssessmentProvider {
  if (!assessment) assessment = new MockSpeechAssessmentProvider();
  return assessment;
}

/** If the configured LLM fails at runtime, degrade to the mock rather than breaking reading. */
export async function withLLMFallback<T>(fn: (p: ILLMProvider) => Promise<T>): Promise<T> {
  const p = getLLMProvider();
  try {
    return await fn(p);
  } catch (err) {
    if (p.id === "mock") throw err;
    console.error(`[llm] ${p.id} failed, using mock`, err);
    return fn(new MockLLMProvider());
  }
}
