import { z } from "zod";
import { getTTSProvider } from "@/lib/providers/registry.server";

const body = z.object({
  text: z.string().min(1).max(1000),
  syllables: z.array(z.string()).optional(),
  voice: z.object({
    personality: z.enum(["warm_female", "calm_male", "cheerful_narrator", "storyteller"]),
    speed: z.number().min(0.6).max(1.5),
    emotion: z.enum(["neutral", "happy", "curious", "sad", "excited", "soothing"]),
    style: z.enum(["audiobook", "podcast", "conversational", "news"]),
  }),
});

/** Returns audio bytes; timing marks travel in a header so the body stays a plain audio file. */
export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  const result = await getTTSProvider().synthesize(parsed.data);
  return new Response(result.audio, {
    headers: {
      "content-type": result.mimeType,
      "x-tts-provider": result.provider,
      "x-tts-duration-ms": String(result.durationMs),
      "x-tts-marks": JSON.stringify(result.marks),
      "cache-control": "private, max-age=86400",
    },
  });
}
