import { connection } from "next/server";
import { readPublicAuthEnv } from "@/lib/auth/public-env";
import { getAssessmentProvider, getLLMProvider, getTTSProvider } from "@/lib/providers/registry.server";

export async function GET() {
  await connection();
  return Response.json({
    llm: getLLMProvider().id,
    tts: getTTSProvider().id,
    assessment: getAssessmentProvider().id,
    segmenter: "node-rs-jieba",
    supabase: Boolean(readPublicAuthEnv().supabaseUrl && readPublicAuthEnv().supabaseAnonKey),
  });
}
