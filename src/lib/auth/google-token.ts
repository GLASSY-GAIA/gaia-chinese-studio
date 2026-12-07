import { L } from "@/i18n/messages";
/** Google ID token (Google Identity Services) → verified profile, via Google's tokeninfo endpoint. */
export interface GoogleProfile {
  sub: string;
  email: string | null;
  name: string;
  picture: string | null;
}

const ISSUERS = new Set(["accounts.google.com", "https://accounts.google.com"]);

/** Checks a tokeninfo response: audience, issuer, expiry and a verified email. */
export function profileFromTokenInfo(info: Record<string, unknown>, clientId: string, nowSec = Math.floor(Date.now() / 1000)): GoogleProfile | null {
  if (info.aud !== clientId) return null;
  if (!ISSUERS.has(String(info.iss))) return null;
  if (!(Number(info.exp) > nowSec)) return null;
  if (typeof info.sub !== "string" || !info.sub) return null;
  const verified = info.email_verified === true || info.email_verified === "true";
  const email = verified && typeof info.email === "string" ? info.email : null;
  const name = (typeof info.name === "string" && info.name) || (typeof info.given_name === "string" && info.given_name) || email?.split("@")[0] || L("Bạn", "Friend");
  return { sub: info.sub, email, name, picture: typeof info.picture === "string" ? info.picture : null };
}

export async function verifyGoogleIdToken(credential: string, clientId: string): Promise<GoogleProfile | null> {
  const res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`, { cache: "no-store" });
  if (!res.ok) return null;
  return profileFromTokenInfo((await res.json()) as Record<string, unknown>, clientId);
}
