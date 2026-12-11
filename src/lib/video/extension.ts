"use client";
import { withNet } from "@/lib/video/net";

/**
 * Talks to the Gaia Chinese Studio Helper extension (repo: /extension). Its content script answers
 * a window.postMessage handshake and relays fetches to its background worker, which may reach
 * YouTube and Bilibili with the learner's own connection, the same way asbplayer reads subtitles.
 */
let version: string | null = null;
let probe: Promise<string | null> | null = null;

/** The extension's version when it is installed and active on this page, else null (~0.4 s check). */
export function extensionVersion(timeoutMs = 400): Promise<string | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (version) return Promise.resolve(version);
  if (probe) return probe;
  probe = new Promise((resolve) => {
    const done = (v: string | null) => {
      window.removeEventListener("message", onMsg);
      probe = null;
      resolve(v);
    };
    const onMsg = (e: MessageEvent) => {
      if (e.source !== window || e.data?.gaiaExt !== "hello") return;
      version = String(e.data.version ?? "1");
      done(version);
    };
    window.addEventListener("message", onMsg);
    window.postMessage({ gaiaExt: "ping" }, location.origin);
    setTimeout(() => done(version), timeoutMs);
  });
  return probe;
}

// The content script says hello on load too; remember it so the first check is instant.
if (typeof window !== "undefined")
  window.addEventListener("message", (e) => {
    if (e.source === window && e.data?.gaiaExt === "hello") version = String(e.data.version ?? "1");
  });

let seq = 0;
/** fetch() through the extension. Timeouts and aborts are honoured on this side. */
export function extensionFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const id = `g${Date.now().toString(36)}${(seq++).toString(36)}`;
  const headers: Record<string, string> = {};
  new Headers(init.headers).forEach((v, k) => (headers[k] = v));
  return new Promise<Response>((resolve, reject) => {
    const cleanup = () => {
      window.removeEventListener("message", onMsg);
      clearTimeout(timer);
      init.signal?.removeEventListener("abort", onAbort);
    };
    const onAbort = () => {
      cleanup();
      reject(new DOMException("Aborted", "AbortError"));
    };
    const onMsg = (e: MessageEvent) => {
      const d = e.data;
      if (e.source !== window || d?.gaiaExt !== "response" || d.id !== id) return;
      cleanup();
      if (d.error) return reject(new TypeError(`extension: ${d.error}`));
      const h = new Headers();
      for (const [k, v] of Object.entries((d.headers ?? {}) as Record<string, string>)) if (v) h.set(k, v);
      // A Response can't carry 1xx/3xx bodies; status 302 is kept with an empty body.
      resolve(new Response(d.status === 302 || d.status === 204 ? null : String(d.body ?? ""), { status: d.status ?? 200, headers: h }));
    };
    const timer = setTimeout(() => {
      cleanup();
      reject(new TypeError("extension: timeout"));
    }, 20000);
    if (init.signal?.aborted) return onAbort();
    init.signal?.addEventListener("abort", onAbort);
    window.addEventListener("message", onMsg);
    window.postMessage(
      { gaiaExt: "fetch", id, url: input, method: init.method ?? "GET", headers, body: typeof init.body === "string" ? init.body : undefined, redirect: init.redirect },
      location.origin,
    );
  });
}

/**
 * Run the same /api/video/captions handler in the page with every request going through the
 * extension. Returns the parsed JSON body and status, like a fetch of the API would.
 */
export async function captionsViaExtension(query: string): Promise<{ ok: boolean; status: number; body: Record<string, unknown> }> {
  const { GET } = await import("@/lib/video/videoCaptions");
  const res = await withNet(extensionFetch, () => GET(new Request(`${location.origin}/api/video/captions?${query}`)));
  const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { ok: res.ok, status: res.status, body };
}
