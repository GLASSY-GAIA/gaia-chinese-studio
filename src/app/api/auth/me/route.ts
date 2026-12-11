import { connection } from "next/server";
import { authEnv, noStore, secretFor, sessionUser, storeFor } from "@/lib/auth/server";

/**
 * GET /api/auth/me — the signed-in Gmail account (from the HttpOnly cookie), or null. `available`
 * is false when the Worker has no storage binding / AUTH_SECRET yet, so the top bar can say so.
 */
export async function GET(req: Request) {
  await connection(); // per request: never prerendered
  const env = await authEnv();
  const secret = secretFor(env);
  const available = Boolean(secret && storeFor(env));
  const user = secret ? await sessionUser(req, secret) : null;
  return Response.json({ user, available }, { headers: noStore });
}
