import "server-only";
import { AnthropicLLMProvider } from "./llm/anthropic";
import { MockLLMProvider } from "./llm/mock";
import type { ILLMProvider } from "./llm/types";
import { AzureTTSProvider, azureConfigured } from "./tts/azure";
import { EdgeTTSProvider } from "./tts/edge";
import { MockTTSProvider } from "./tts/mock";
import { type ITTSProvider, type TTSRequest, type TTSResult, VOICES } from "./tts/types";
import { MockSpeechAssessmentProvider } from "./assessment/mock";
import type { ISpeechAssessmentProvider } from "./assessment/types";

/**
 * Server-side provider registry. Real adapters are selected by environment
 * variables; otherwise deterministic mocks keep the app working end-to-end.
 *
 *   LLM_PROVIDER=anthropic + ANTHROPIC_API_KEY   -> Claude
 *   AZURE_SPEECH_KEY + AZURE_SPEECH_REGION       -> Azure neural zh-CN voices (emotional styles)
 *   (default)                                    -> Edge neural zh-CN voices, no key needed
 *   TTS_PROVIDER=mock                            -> offline hummed prosody (tests only)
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

/** Tries each real Mandarin provider in order; never silently degrades to non-speech audio. */
export class FallbackTTSProvider implements ITTSProvider {
  readonly id = "chain";
  constructor(private readonly providers: ITTSProvider[]) {}
  listVoices() {
    return VOICES;
  }
  async synthesize(req: TTSRequest): Promise<TTSResult> {
    const errors: string[] = [];
    for (const p of this.providers) {
      try {
        const r = await p.synthesize(req);
        if (r.audio.byteLength > 0) return r;
        errors.push(`${p.id}: empty audio`);
      } catch (err) {
        errors.push(`${p.id}: ${err instanceof Error ? err.message : String(err)}`);
        console.error(`[tts] ${p.id} failed`, err);
      }
    }
    throw new Error(errors.join("; "));
  }
}

export function getTTSProvider(): ITTSProvider {
  if (!tts) {
    if (process.env.TTS_PROVIDER === "mock") tts = new MockTTSProvider();
    else tts = new FallbackTTSProvider([...(azureConfigured() ? [new AzureTTSProvider()] : []), new EdgeTTSProvider()]);
  }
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
