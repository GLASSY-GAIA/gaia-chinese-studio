import { connection } from "next/server";
import { readPublicAuthEnv } from "@/lib/auth/public-env";

/**
 * GET /api/auth/config — which sign-in the site offers, from the Worker's variables at request
 * time. Only public values (the Supabase anon key and the Google client ID are meant for browsers).
 */
export async function GET() {
  await connection();
  return Response.json(readPublicAuthEnv(), { headers: { "cache-control": "no-store" } });
}
