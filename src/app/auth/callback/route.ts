import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

/**
 * GET /auth/callback?code=…&next=/text — Google OAuth (PKCE) lands here: exchange the code for a
 * Supabase session (cookies), then go back to the page the learner signed in from.
 * Without Supabase env vars it redirects with ?auth_error=config instead of crashing.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const raw = url.searchParams.get("next") ?? "/text";
  // Only same-site paths: never an open redirect.
  const next = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/text";
  const back = (q?: string) => NextResponse.redirect(new URL(q ? `${next}${next.includes("?") ? "&" : "?"}${q}` : next, url.origin));

  const supaUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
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
