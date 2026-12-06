import "server-only";
import { sanitizeForTts } from "../../nlp/text";
import { clampPitch, clampSpeed, type ITTSProvider, type TTSRequest, type TTSResult, VOICES } from "./types";
import { personaOf } from "./voices";

/**
 * Gemini TTS (optional): GEMINI_API_KEY [+ GEMINI_TTS_MODEL, default gemini-3.8-flash-tts].
 * Returns 24 kHz mono 16-bit WAV. No word timings, so the client highlights by estimated timing.
 * Used after Azure/Edge in the fallback chain.
 */
export function geminiConfigured() {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

const MODEL = () => process.env.GEMINI_TTS_MODEL ?? "gemini-3.8-flash-tts";

export class GeminiTTSProvider implements ITTSProvider {
  readonly id = "gemini";
  listVoices() {
    return VOICES;
  }
  async synthesize(req: TTSRequest): Promise<TTSResult> {
    const spoken = sanitizeForTts(req.text);
    if (!spoken) throw new Error("nothing to speak after sanitization");
    const persona = personaOf(req.voice);
    const speed = clampSpeed(req.voice.speed);
    const pitch = clampPitch(req.voice.pitch);
    const pace = speed < 0.9 ? "slowly and clearly" : speed > 1.1 ? "at a brisk pace" : "at a natural pace";
    const tone = pitch > 4 ? ", slightly higher pitch" : pitch < -4 ? ", slightly lower pitch" : "";
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL()}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: spoken, speech_metadata: { style: `Mandarin Chinese (Putonghua), ${persona.geminiStyle}, ${pace}${tone}` } }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { voice: persona.gemini } } },
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) throw new Error(`gemini tts ${res.status}`);
    const json = (await res.json()) as { candidates?: Array<{ content?: { parts?: Array<{ inlineData?: { data?: string; mimeType?: string } }> } }> };
    const part = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
    if (!part?.data) throw new Error("gemini tts returned no audio");
    const buf = Buffer.from(part.data, "base64");
    const audio = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
    // 24 kHz × 16-bit mono = 48 000 bytes/s after the 44-byte RIFF header.
    const durationMs = Math.round(((buf.byteLength - 44) / 48000) * 1000);
    return { audio, mimeType: part.mimeType?.startsWith("audio/") ? (part.mimeType.includes("wav") ? "audio/wav" : part.mimeType) : "audio/wav", durationMs, marks: [], provider: `gemini:${persona.gemini}` };
  }
}
