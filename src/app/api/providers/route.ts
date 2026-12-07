import { connection } from "next/server";
import { isWorkersRuntime } from "@/lib/providers/tts/edge-workers";
import { getAssessmentProvider, getLLMProvider, getTTSProvider } from "@/lib/providers/registry.server";

export async function GET() {
  await connection();
  return Response.json({
    llm: getLLMProvider().id,
    tts: getTTSProvider().id,
    assessment: getAssessmentProvider().id,
    // Native jieba can't load on Cloudflare Workers; the browser segments with jieba-wasm there.
    segmenter: isWorkersRuntime() ? "jieba-wasm (browser)" : "node-rs-jieba",
    runtime: isWorkersRuntime() ? "cloudflare-workers" : "node",
    supabase: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  });
}
