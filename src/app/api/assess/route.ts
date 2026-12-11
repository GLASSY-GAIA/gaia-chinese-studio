import { z } from "zod";
import { getAssessmentProvider } from "@/lib/providers/registry.server";
import { finalizeAssessment } from "@/lib/speech/assess";
import { getSupabaseAdmin, userFromRequest } from "@/lib/supabase/server";
import { recordAttemptOnServer } from "@/lib/xp/server-ledger";

/**
 * POST /api/assess — multipart form:
 *   audio: the take (audio/wav 16 kHz mono from the recorder; other formats accepted)
 *   meta:  JSON { sentenceId, referenceText, referenceTokens, durationMs, weights?, dailyGoalSeconds?, tzOffsetMinutes? }
 *
 * Returns { result, ledger }. `ledger` is set when the learner is signed in and the server holds the
 * service-role key: the attempt and XP are then recorded server-side (clients can't write XP).
 * Otherwise `ledger` is null and the browser records the attempt in its local ledger.
 */

const MAX_AUDIO_BYTES = 4 * 1024 * 1024; // ~2 min of 16 kHz WAV
const weight = z.number().min(0).max(100);

const meta = z.object({
  sentenceId: z.string().min(1).max(100),
  referenceText: z.string().min(1).max(500),
  referenceTokens: z
    .array(
      z.object({
        text: z.string().max(50),
        start: z.number().int().min(0),
        end: z.number().int().min(0),
        pinyin: z.array(z.string().max(12)).max(50),
      }),
    )
    .min(1)
    .max(200),
  durationMs: z.number().min(0).max(180_000),
  weights: z.object({ pronunciation: weight, tone: weight, fluency: weight, completeness: weight }).optional(),
  dailyGoalSeconds: z.number().int().min(0).max(24 * 3600).optional(),
  tzOffsetMinutes: z.number().int().min(-840).max(840).optional(),
});

function parseMeta(v: FormDataEntryValue | null | undefined) {
  try {
    return meta.safeParse(JSON.parse(typeof v === "string" ? v : "null"));
  } catch {
    return meta.safeParse(null);
  }
}

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const audio = form?.get("audio");
  const parsed = parseMeta(form?.get("meta"));
  if (!(audio instanceof Blob) || !parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  if (audio.size > MAX_AUDIO_BYTES) return Response.json({ error: "audio too large" }, { status: 413 });
  const m = parsed.data;

  const raw = await getAssessmentProvider().assess({
    referenceText: m.referenceText,
    referenceTokens: m.referenceTokens,
    audio: await audio.arrayBuffer(),
    mimeType: audio.type || "application/octet-stream",
    durationMs: m.durationMs,
    weights: m.weights,
  });
  const result = finalizeAssessment(raw, m.weights);

  let ledger = null;
  const admin = getSupabaseAdmin();
  const userId = admin ? await userFromRequest(req) : null;
  if (admin && userId) {
    try {
      ledger = await recordAttemptOnServer(admin, {
        userId,
        sentenceId: m.sentenceId,
        durationMs: m.durationMs,
        dailyGoalSeconds: m.dailyGoalSeconds ?? 20 * 60,
        tzOffsetMinutes: m.tzOffsetMinutes ?? 0,
        result,
      });
    } catch (err) {
      console.error("[assess] ledger write failed", err);
    }
  }
  return Response.json({ result, ledger });
}
