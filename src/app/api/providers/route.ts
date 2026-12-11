import { connection } from "next/server";
import { readPublicAuthEnv } from "@/lib/auth/public-env";
import { isWorkersRuntime } from "@/lib/providers/tts/edge-workers";
import { getAssessmentProvider, getLLMProvider, getTTSProvider } from "@/lib/providers/registry.server";

export async function GET() {
  await connection();
  const auth = readPublicAuthEnv();
  return Response.json({
    llm: getLLMProvider().id,
    tts: getTTSProvider().id,
    assessment: getAssessmentProvider().id,
    // Native jieba can't load on Cloudflare Workers; the browser segments with jieba-wasm there.
    segmenter: isWorkersRuntime() ? "jieba-wasm (browser)" : "node-rs-jieba",
    runtime: isWorkersRuntime() ? "cloudflare-workers" : "node",
    supabase: Boolean(auth.supabaseUrl && auth.supabaseAnonKey),
  });
}
