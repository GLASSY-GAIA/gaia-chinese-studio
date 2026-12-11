import { signedOut } from "@/lib/auth/server";

/** POST /api/auth/logout — clears the session cookie (data on this device stays). */
export async function POST(req: Request) {
  return signedOut(req);
}
