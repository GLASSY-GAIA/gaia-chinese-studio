import { readPublicAuthEnv } from "@/lib/auth/public-env";
import { verifyGoogleIdToken } from "@/lib/auth/google-token";

/**
 * POST /api/auth/google {credential} — Google Identity Services sign-in without Supabase:
 * verify the ID token for this site's client ID and return the Google profile.
 */
export async function POST(req: Request) {
  const { googleClientId } = readPublicAuthEnv();
  if (!googleClientId) return Response.json({ error: "config" }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { credential?: unknown } | null;
  const credential = typeof body?.credential === "string" ? body.credential : "";
  if (!credential || credential.length > 4096) return Response.json({ error: "bad_request" }, { status: 400 });
  const profile = await verifyGoogleIdToken(credential, googleClientId).catch(() => null);
  if (!profile) return Response.json({ error: "invalid_token" }, { status: 401 });
  return Response.json(profile, { headers: { "cache-control": "no-store" } });
}
