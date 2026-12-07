import { dedupeExamples, type ExampleSentence, parseTatoebaSearch, rankExamples, type TatoebaLang } from "@/lib/dictionary/examples";
import { annotateRaw } from "@/lib/nlp/ensure";
import { sentencePinyin } from "@/lib/nlp/annotate";
import { translateSentences } from "@/lib/translation/translate.server";
import { isWorkspace } from "@/lib/workspace/workspace";

/**
 * GET /api/dictionary/examples?term=学习[&lang=en|ja|ko|fr|th|id|ms] → { examples: ExampleSentence[], source, reason? }
 *
 * Live Tatoeba examples for words the bundled corpus doesn't cover. Fetch-only (no Node APIs), so
 * it runs on Vercel and on Cloudflare Workers (OpenNext) alike.
 *   1. api.tatoeba.org/v1 Mandarin sentences with translations in the workspace language
 *      (vie, eng, jpn, kor, fra, tha, ind or zsm);
 *   2. the older tatoeba.org api_v0 search (from=cmn, to=…) if v1 is unavailable;
 *   3. (not en) Mandarin sentences with English translations, the Chinese machine-translated to
 *      the workspace language with the app's translator (marked viFrom:"mt").
 * Pinyin is added with the same deterministic annotate stage as the rest of the app.
 * Sentences: Tatoeba (https://tatoeba.org), CC BY 2.0 FR.
 */
const TIMEOUT_MS = 6000;
const UA = { "User-Agent": "gaia-studio (language-learning app)", Accept: "application/json" };

async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`tatoeba ${res.status}`);
  return res.json();
}

const v1 = (term: string, lang: TatoebaLang) =>
  `https://api.tatoeba.org/v1/sentences?lang=cmn&q=${encodeURIComponent(term)}&trans:lang=${lang}&showtrans:lang=${lang}`;
const v0 = (term: string, lang: TatoebaLang) =>
  `https://tatoeba.org/en/api_v0/search?from=cmn&query=${encodeURIComponent(term)}&to=${lang}&trans_to=${lang}&trans_filter=limit`;

async function search(term: string, lang: TatoebaLang) {
  for (const url of [v1(term, lang), v0(term, lang)]) {
    try {
      const rows = parseTatoebaSearch(await getJson(url), lang).filter((r) => r.zh.includes(term));
      if (rows.length) return rows;
    } catch {
      /* try the next endpoint */
    }
  }
  return [];
}

const TATOEBA_LANG = { vi: "vie", en: "eng", ja: "jpn", ko: "kor", fr: "fra", th: "tha", id: "ind", ms: "zsm" } as const;

const withPinyin = (zh: string) => sentencePinyin(annotateRaw(zh));

export async function GET(req: Request) {
  const term = (new URL(req.url).searchParams.get("term") ?? "").replace(/[^\p{Script=Han}]/gu, "").slice(0, 12);
  if (!term) return Response.json({ examples: [], source: "none", reason: "term must contain Chinese characters" }, { status: 400 });

  const ws = new URL(req.url).searchParams.get("lang");
  const target = isWorkspace(ws) ? ws : "vi";
  const lang = TATOEBA_LANG[target];
  let examples: ExampleSentence[] = (await search(term, lang)).map((r) => ({ id: r.id, zh: r.zh, pinyin: withPinyin(r.zh), vi: r.tr, source: "tatoeba" }));
  let source = examples.length ? `tatoeba:${lang}` : "none";

  if (examples.length < 6 && target !== "en") {
    const known = new Set(examples.map((e) => e.zh));
    const eng = (await search(term, "eng")).filter((r) => !known.has(r.zh)).slice(0, 12);
    if (eng.length) {
      const res = await translateSentences({ context: `Câu ví dụ có từ ${term}`, targetLang: target, items: eng.map((r, i) => ({ id: String(i), text: r.zh, tokens: [] })) }).catch(() => null);
      if (res && res.provider !== "mock") {
        const vi = new Map(res.translations.map((t) => [t.id, t.vi]));
        const mt: ExampleSentence[] = eng.flatMap((r, i) => {
          const v = vi.get(String(i))?.trim();
          return v ? [{ id: r.id, zh: r.zh, pinyin: withPinyin(r.zh), vi: v, source: "tatoeba" as const, viFrom: "mt" as const }] : [];
        });
        if (mt.length) source = source === "none" ? "tatoeba:eng+mt" : `${source}+eng+mt`;
        examples = dedupeExamples([...examples, ...mt]);
      }
    }
  }

  return Response.json(
    { examples: rankExamples(examples, term).slice(0, 20), source },
    { headers: { "Cache-Control": examples.length ? "public, max-age=3600, s-maxage=604800" : "no-store" } },
  );
}
