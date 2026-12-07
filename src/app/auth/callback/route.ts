import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { readPublicAuthEnv } from "@/lib/auth/public-env";

/**
 * GET /auth/callback?code=…&next=/text — Google OAuth (PKCE) lands here: exchange the code for a
 * Supabase session (cookies), then go back to the page the learner signed in from.
 * Runs on the Node.js runtime (OpenNext on Cloudflare Workers with nodejs_compat; OpenNext does
 * not support `runtime = "edge"` routes). Without Supabase variables it redirects with ?auth_error=config instead of crashing.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const raw = url.searchParams.get("next") ?? "/text";
  // Only same-site paths: never an open redirect.
  const next = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/text";
  const back = (q?: string) => NextResponse.redirect(new URL(q ? `${next}${next.includes("?") ? "&" : "?"}${q}` : next, url.origin));

  const { supabaseUrl: supaUrl, supabaseAnonKey: key } = readPublicAuthEnv();
  if (!supaUrl || !key) return back("auth_error=config");
  if (url.searchParams.get("error") || !code) return back("auth_error=oauth");

  const store = await cookies();
  const sb = createServerClient(supaUrl, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        for (const { name, value, options } of list) store.set(name, value, options);
      },
    },
  });
  const { error } = await sb.auth.exchangeCodeForSession(code);
  return error ? back("auth_error=exchange") : back();
}
