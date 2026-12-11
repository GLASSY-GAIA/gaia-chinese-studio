import { EDITION } from "@/config/appEdition";
import { TARGET_CLASS } from "@/lib/lang/script";
import { dedupeExamples, type ExampleSentence, parseTatoebaSearch, rankExamples, type TatoebaLang } from "@/lib/dictionary/examples";
import { annotateRaw } from "@/lib/nlp/ensure";
import { sentencePinyin } from "@/lib/nlp/annotate";
import { translateSentences } from "@/lib/translation/translate.server";
import { isWorkspace, MONO_WS } from "@/lib/workspace/workspace";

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
// Tight per-request budget: the sidebar stops waiting at 2.5 s, so a slow upstream must not hold the route.
const TIMEOUT_MS = 2200;
const UA = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
  Accept: "application/json",
};

async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`tatoeba ${res.status}`);
  return res.json();
}

const v1 = (term: string, lang: TatoebaLang) =>
  `https://api.tatoeba.org/v1/sentences?lang=${EDITION.tatoeba}&q=${encodeURIComponent(term)}&trans:lang=${lang}&showtrans:lang=${lang}`;
const v0 = (term: string, lang: TatoebaLang) =>
  `https://tatoeba.org/en/api_v0/search?from=${EDITION.tatoeba}&query=${encodeURIComponent(term)}&to=${lang}&trans_to=${lang}&trans_filter=limit`;

/** Both Tatoeba endpoints at once; the first one with matches wins. */
async function search(term: string, lang: TatoebaLang) {
  const one = async (url: string) => {
    const rows = parseTatoebaSearch(await getJson(url), lang).filter((r) => r.zh.includes(term));
    if (!rows.length) throw new Error("empty");
    return rows;
  };
  return Promise.any([one(v1(term, lang)), one(v0(term, lang))]).catch(() => []);
}

// The monolingual workspace (日本語 – 日本語, 한국어 – 한국어, 中文 – 中文) searches English pairs and drops the translation.
const TATOEBA_LANG: Record<string, TatoebaLang> = { vi: "vie", en: "eng", ja: "jpn", ko: "kor", fr: "fra", th: "tha", id: "ind", ms: "zsm", de: "deu", it: "ita", ru: "rus", ar: "ara", es: "spa", pt: "por", hi: "hin", zh: "cmn", da: "dan", tl: "tgl", [MONO_WS]: "eng" };

const withPinyin = (zh: string) => sentencePinyin(annotateRaw(zh));

export async function GET(req: Request) {
  const term = (new URL(req.url).searchParams.get("term") ?? "").replace(new RegExp(`[^${TARGET_CLASS}]`, "gu"), "").slice(0, 12);
  if (!term) return Response.json({ examples: [], source: "none", reason: `term must contain ${EDITION.target} text` }, { status: 400 });

  const ws = new URL(req.url).searchParams.get("lang");
  const target = isWorkspace(ws) ? ws : "vi";
  const lang = TATOEBA_LANG[target];
  // Workspace-language and English searches run together; English only fills a gap.
  // zh (monolingual): any Chinese sentence will do, shown without a translation.
  const mono = target === MONO_WS;
  const [rows, engRows] = await Promise.all([search(term, lang), target === "en" || mono ? Promise.resolve([]) : search(term, "eng")]);
  let examples: ExampleSentence[] = rows.map((r) => ({ id: r.id, zh: r.zh, pinyin: withPinyin(r.zh), vi: mono ? "" : r.tr, source: "tatoeba" }));
  let source = examples.length ? `tatoeba:${lang}` : "none";

  if (examples.length < 3 && target !== "en" && !mono) {
    const known = new Set(examples.map((e) => e.zh));
    // Three short sentences, machine-translated with the cached translator.
    const eng = engRows.filter((r) => !known.has(r.zh)).sort((a, b) => a.zh.length - b.zh.length).slice(0, 3);
    if (eng.length) {
      const res = await translateSentences({ context: `Câu ví dụ có từ ${term}`, targetLang: target, items: eng.map((r, i) => ({ id: String(i), text: r.zh, tokens: [] })) }).catch(() => null);
      if (res && res.provider !== "mock") {
        const vi = new Map(res.translations.map((t) => [t.id, t.vi]));
        const mt: ExampleSentence[] = eng.flatMap((r, i) => {
          const v = vi.get(String(i))?.trim();
          return v ? [{ id: r.id, zh: r.zh, pinyin: withPinyin(r.zh), vi: v, source: "tatoeba" as const, viFrom: "mt" as const, pivot: { text: r.tr, lang: "en" } }] : [];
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
