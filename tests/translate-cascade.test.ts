import { describe, expect, it, vi } from "vitest";
import { parseClients5, parseGtx, parseMobile, translateBatchViaMirrors, translateViaMirrors, type Fetcher } from "../src/lib/translation/google-shared";

const ok = (body: unknown) => ({ ok: true, status: 200, text: async () => (typeof body === "string" ? body : JSON.stringify(body)) });
const fail = (status = 429) => ({ ok: false, status, text: async () => "" });
const q = (url: string) => decodeURIComponent(url.split("q=")[1]);

describe("Google Translate cascade (no API key)", () => {
  it("parses all three mirror formats", () => {
    expect(parseGtx(JSON.stringify([[["Xin ", "你"], ["chào", "好"]]]))).toBe("Xin chào");
    expect(parseClients5(JSON.stringify(["Xin chào"]))).toBe("Xin chào");
    expect(parseClients5(JSON.stringify([["Xin chào", "zh-CN"]]))).toBe("Xin chào");
    expect(parseClients5(JSON.stringify({ sentences: [{ trans: "Xin " }, { trans: "chào" }] }))).toBe("Xin chào");
    expect(parseMobile('<html><div class="result-container">T&ocirc;i &amp; b&#7841;n &quot;ok&quot;</div></html>'.replace("&ocirc;", "ô"))).toBe('Tôi & bạn "ok"');
  });

  it("falls through gtx → clients5 → mobile", async () => {
    const seen: string[] = [];
    const fetcher: Fetcher = async (url) => {
      seen.push(new URL(url).host);
      if (url.includes("googleapis")) return fail();
      if (url.includes("clients5")) return ok([]);
      return ok('<div class="result-container">Xin chào</div>');
    };
    expect(await translateViaMirrors("你好", fetcher)).toBe("Xin chào");
    expect(seen).toEqual(["translate.googleapis.com", "clients5.google.com", "translate.google.com"]);
  });

  it("retries a block line by line when its [n] markers don't come back", async () => {
    const fetcher = vi.fn<Fetcher>(async (url) => {
      const text = q(url);
      if (text.includes("\n")) return ok([[["Một câu gộp duy nhất", text]]]); // markers lost
      return ok([[[text.replace(/^\[1\] /, "[1] vi:"), text]]]);
    });
    const out = await translateBatchViaMirrors(["一。", "二。", "三。"], fetcher, ["gtx"]);
    expect(out).toEqual(["vi:一。", "vi:二。", "vi:三。"]);
    expect(fetcher).toHaveBeenCalledTimes(4);
  });

  it("sends numbered paragraph blocks of up to 10 sentences and keeps each line with its sentence", async () => {
    const fetcher = vi.fn<Fetcher>(async (url) => ok([[[q(url).split("\n").map((l) => l.replace(/^(\[\d+\]) /, "$1 vi:")).join("\n"), ""]]]));
    const texts = Array.from({ length: 14 }, (_, i) => `句${i}`);
    const out = await translateBatchViaMirrors(texts, fetcher, ["gtx"]);
    expect(out).toEqual(texts.map((t) => `vi:${t}`));
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(q(fetcher.mock.calls[0][0])).toMatch(/^\[1\] 句0\n\[2\] 句1\n/);
  });

  it("returns null for a sentence every mirror refuses", async () => {
    expect(await translateBatchViaMirrors(["你好"], async () => fail())).toEqual([null]);
  });
});

describe("browser fallback", () => {
  it("translates in the browser what the server could not", async () => {
    const { withBrowserFallback } = await import("../src/lib/services/llm-client");
    const req = { items: [{ id: "0", text: "你好", tokens: [] }, { id: "1", text: "谢谢", tokens: [] }] };
    const fetcher: Fetcher = async (url) => ok([[[q(url).split("\n").map((l) => l.replace(/你好$/, "Xin chào").replace(/谢谢$/, "Cảm ơn")).join("\n"), ""]]]);
    const res = await withBrowserFallback(req, { translations: [{ id: "0", vi: "x" }], provider: "mock", reason: "no_api_key" }, fetcher);
    expect(res.provider).toBe("google-browser");
    expect(res.translations).toEqual([
      { id: "0", vi: "Xin chào" },
      { id: "1", vi: "Cảm ơn" },
    ]);
    const partial = await withBrowserFallback(req, { translations: [{ id: "0", vi: "Chào bạn" }], provider: "google" }, fetcher);
    expect(partial.provider).toBe("google+google-browser");
    expect(partial.translations.map((t) => t.vi)).toEqual(["Chào bạn", "Cảm ơn"]);
  });
});
