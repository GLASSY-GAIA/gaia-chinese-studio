import { z } from "zod";
import { sanitizeForTts } from "@/lib/nlp/text";
import { getTTSProvider } from "@/lib/providers/registry.server";
import { clampSpeed, normalizePersonality } from "@/lib/providers/tts/types";

const body = z.object({
  text: z.string().min(1).max(1000),
  syllables: z.array(z.string()).optional(),
  voice: z.object({
    // Old persona ids (cached clients) are mapped to the new roster.
    personality: z.string().transform((p) => normalizePersonality(p)),
    speed: z.number().min(0.5).max(1.5).transform(clampSpeed),
    pitch: z.number().min(-30).max(30).optional(),
    emotion: z.enum(["neutral", "happy", "curious", "sad", "excited", "soothing"]),
    style: z.enum(["audiobook", "podcast", "conversational", "news"]),
  }),
});

/** Returns audio bytes; timing marks travel in a header so the body stays a plain audio file. */
export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  if (!sanitizeForTts(parsed.data.text)) return Response.json({ error: "no Mandarin text to speak" }, { status: 422 });
  let result;
  try {
    result = await getTTSProvider().synthesize(parsed.data);
  } catch (err) {
    // The client falls back to the device's zh-CN voice and shows a badge.
    return Response.json({ error: "tts_unavailable", detail: err instanceof Error ? err.message : String(err) }, { status: 502 });
  }
  if (!result.audio.byteLength) return Response.json({ error: "empty audio" }, { status: 502 });
  return new Response(result.audio, {
    headers: {
      "content-type": result.mimeType,
      "content-length": String(result.audio.byteLength),
      "x-tts-provider": result.provider,
      "x-tts-duration-ms": String(result.durationMs),
      "x-tts-marks": JSON.stringify(result.marks),
      "cache-control": "private, max-age=86400",
    },
  });
}
