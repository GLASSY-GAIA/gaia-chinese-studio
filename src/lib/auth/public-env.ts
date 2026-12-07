/**
 * Public auth settings, read at REQUEST time on the server.
 *
 * Next inlines `process.env.NEXT_PUBLIC_*` at build time, so a value added later in the Cloudflare
 * dashboard (Workers → Settings → Variables and Secrets) would never reach a build that ran
 * without it. Reading through a computed key skips that inlining: OpenNext fills process.env from
 * the Worker's variables on every request. The plain names (SUPABASE_URL, …) work too.
 */
export interface PublicAuthConfig {
  supabaseUrl: string | null;
  supabaseAnonKey: string | null;
  googleClientId: string | null;
}

function read(...names: string[]): string | null {
  const env = process.env as Record<string, string | undefined>;
  for (const n of names) {
    const v = env[n]?.trim();
    if (v) return v;
  }
  return null;
}

const P = "NEXT_PUBLIC_";
export function readPublicAuthEnv(): PublicAuthConfig {
  return {
    supabaseUrl: read(`${P}SUPABASE_URL`, "SUPABASE_URL"),
    supabaseAnonKey: read(`${P}SUPABASE_ANON_KEY`, "SUPABASE_ANON_KEY"),
    googleClientId: read(`${P}GOOGLE_CLIENT_ID`, "GOOGLE_CLIENT_ID"),
  };
}
