// Runs on the Gaia Studio page (Chinese, Japanese or Korean). Passes the page's subtitle requests to the extension's
// background worker (which may reach YouTube / Bilibili) and hands the answers back.
// Only pages that answer the Gaia handshake use it, and the background worker only fetches a
// short allow-list of public subtitle endpoints (see background.js).
(() => {
  const VERSION = chrome.runtime.getManifest().version;
  const announce = () => window.postMessage({ gaiaExt: "hello", version: VERSION }, location.origin);
  window.addEventListener("message", (e) => {
    if (e.source !== window || !e.data || typeof e.data !== "object") return;
    const m = e.data;
    if (m.gaiaExt === "ping") return announce();
    if (m.gaiaExt !== "fetch" || typeof m.id !== "string") return;
    chrome.runtime
      .sendMessage({ type: "fetch", url: m.url, method: m.method, headers: m.headers, body: m.body, redirect: m.redirect })
      .then((res) => window.postMessage({ gaiaExt: "response", id: m.id, ...res }, location.origin))
      .catch((err) => window.postMessage({ gaiaExt: "response", id: m.id, error: String(err && err.message ? err.message : err) }, location.origin));
  });
  announce();
})();
