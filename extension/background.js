// Gaia Chinese Studio Helper: fetches public YouTube / Bilibili subtitle data from the learner's
// own browser, because both sites wall data-centre servers.

/** Endpoints the page may ask for. Anything else is refused. */
const ALLOW = [
  /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}(&|$)/,
  /^https:\/\/www\.youtube\.com\/oembed\?/,
  /^https:\/\/www\.youtube\.com\/api\/timedtext\?/,
  /^https:\/\/(www\.youtube\.com|youtubei\.googleapis\.com)\/youtubei\/v1\/player\?/,
  /^https:\/\/api\.bilibili\.com\/x\/web-interface\/(view|nav)\?/,
  /^https:\/\/api\.bilibili\.com\/x\/web-interface\/nav$/,
  /^https:\/\/api\.bilibili\.com\/x\/player\/(wbi\/)?v2\?/,
  /^https:\/\/(aisubtitle|i\d)\.hdslb\.com\/bfs\/(ai_)?subtitle\//,
  /^https:\/\/b23\.tv\/[\w-]+$/,
  /^https:\/\/(www\.|m\.)?bilibili\.com\/video\/[\w-]+/,
];

/**
 * Cookies go only to the requests that need the learner's session to see subtitles: YouTube's
 * caption files and Bilibili's player subtitle list (AI subtitles are hidden from anonymous users).
 * Pages that carry account details (nav, watch pages) are fetched without cookies.
 */
const WITH_COOKIES = [/^https:\/\/www\.youtube\.com\/api\/timedtext\?/, /^https:\/\/api\.bilibili\.com\/x\/player\/(wbi\/)?v2\?/, /^https:\/\/(aisubtitle|i\d)\.hdslb\.com\//];

const MAX_BYTES = 8 * 1024 * 1024;

async function setHeaderRules() {
  const rules = [
    {
      id: 1,
      priority: 1,
      condition: { requestDomains: ["youtube.com", "youtubei.googleapis.com"], tabIds: [chrome.tabs.TAB_ID_NONE] },
      action: {
        type: "modifyHeaders",
        requestHeaders: [
          { header: "origin", operation: "set", value: "https://www.youtube.com" },
          { header: "referer", operation: "set", value: "https://www.youtube.com/" },
        ],
      },
    },
    {
      id: 2,
      priority: 1,
      condition: { requestDomains: ["bilibili.com", "hdslb.com", "b23.tv"], tabIds: [chrome.tabs.TAB_ID_NONE] },
      action: {
        type: "modifyHeaders",
        requestHeaders: [
          { header: "origin", operation: "set", value: "https://www.bilibili.com" },
          { header: "referer", operation: "set", value: "https://www.bilibili.com/" },
        ],
      },
    },
  ];
  await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: rules.map((r) => r.id), addRules: rules });
}
chrome.runtime.onInstalled.addListener(() => void setHeaderRules());
chrome.runtime.onStartup.addListener(() => void setHeaderRules());

/** Headers a browser won't let a page or worker set anyway; dropped quietly. */
const SKIP = new Set(["cookie", "user-agent", "origin", "referer", "host", "content-length"]);

async function proxy(msg) {
  const url = String(msg.url || "");
  if (!ALLOW.some((re) => re.test(url))) return { error: "blocked-url" };
  await setHeaderRules().catch(() => {});
  const headers = {};
  for (const [k, v] of Object.entries(msg.headers || {})) if (!SKIP.has(k.toLowerCase())) headers[k] = String(v);
  const res = await fetch(url, {
    method: msg.method === "POST" ? "POST" : "GET",
    headers,
    body: msg.method === "POST" && typeof msg.body === "string" ? msg.body : undefined,
    credentials: WITH_COOKIES.some((re) => re.test(url)) ? "include" : "omit",
    redirect: "follow",
  });
  const text = await res.text();
  if (text.length > MAX_BYTES) return { error: "too-large" };
  const out = { status: res.status, body: text, headers: { "content-type": res.headers.get("content-type") || "" }, url: res.url };
  // The page asked not to follow redirects (b23.tv short links): report where it went instead.
  if (msg.redirect === "manual" && res.url && res.url !== url) {
    out.status = 302;
    out.headers.location = res.url;
    out.body = "";
  }
  return out;
}

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (!msg || msg.type !== "fetch" || !sender.tab) return false;
  proxy(msg).then(reply, (err) => reply({ error: String(err && err.message ? err.message : err) }));
  return true;
});
