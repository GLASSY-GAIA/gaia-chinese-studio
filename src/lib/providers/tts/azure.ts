import { EDITION } from "@/config/appEdition";
import "server-only";
import { sanitizeForTts } from "../../nlp/text";
import { type ITTSProvider, type TTSRequest, type TTSResult, VOICES } from "./types";
import { planVoice } from "./voices";

/**
 * Azure AI Speech (paid, optional): AZURE_SPEECH_KEY + AZURE_SPEECH_REGION.
 * Supports real emotional styles via mstts:express-as. No word marks over REST, so the client
 * highlights by estimated timing.
 */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function azureConfigured() {
  return Boolean(process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_REGION);
}

export class AzureTTSProvider implements ITTSProvider {
  readonly id = "azure";
  listVoices() {
    return VOICES;
  }
  async synthesize(req: TTSRequest): Promise<TTSResult> {
    const spoken = sanitizeForTts(req.text);
    if (!spoken) throw new Error("nothing to speak after sanitization");
    const plan = planVoice(req.voice);
    const body = plan.expressAs
      ? `<mstts:express-as style="${plan.expressAs.style}"${plan.expressAs.degree ? ` styledegree="${plan.expressAs.degree}"` : ""}><prosody rate="${plan.rate}" pitch="${plan.pitch}">${esc(spoken)}</prosody></mstts:express-as>`
      : `<prosody rate="${plan.rate}" pitch="${plan.pitch}">${esc(spoken)}</prosody>`;
    const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${EDITION.locale}"><voice name="${plan.voice}">${body}</voice></speak>`;
    const res = await fetch(`https://${process.env.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": process.env.AZURE_SPEECH_KEY!,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
        "User-Agent": "gaia-studio",
      },
      body: ssml,
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`azure tts ${res.status}`);
    const audio = await res.arrayBuffer();
    if (audio.byteLength === 0) throw new Error("azure tts returned no audio");
    return { audio, mimeType: "audio/mpeg", durationMs: Math.round((audio.byteLength * 8) / 48), marks: [], provider: `azure:${plan.voice}` };
  }
}
