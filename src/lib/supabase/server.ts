import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { readPublicAuthEnv } from "../auth/public-env";

/**
 * Service-role Supabase client for writes that RLS reserves for the server (XP ledger, stats).
 * Null unless both NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set.
 */
let admin: SupabaseClient | null | undefined;
export function getSupabaseAdmin(): SupabaseClient | null {
  if (admin !== undefined) return admin;
  const url = readPublicAuthEnv().supabaseUrl;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  admin = url && key ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } }) : null;
  return admin;
}

/** Resolve the signed-in user from an `Authorization: Bearer <access token>` header. */
export async function userFromRequest(req: Request): Promise<string | null> {
  const sb = getSupabaseAdmin();
  const auth = req.headers.get("authorization");
  if (!sb || !auth?.startsWith("Bearer ")) return null;
  const { data, error } = await sb.auth.getUser(auth.slice(7));
  return error ? null : (data.user?.id ?? null);
}
