"use client";
import { levelLabel } from "@/config/editions";
import { EDITION } from "@/config/appEdition";

/** The English dictionary whose senses stand in for a missing native entry. */
const EN_DICT_NAME = EDITION.target === "ja" ? "JMdict" : EDITION.target === "ko" ? "KRDict · Kengdic" : "CC-CEDICT";
import { TARGET_CLASS, TARGET_RE } from "@/lib/lang/script";
import { useEffect, useState } from "react";
import { pinyin as pinyinPro } from "pinyin-pro";
import { normalizeChineseText } from "@/lib/chinese/normalizeChineseText";
import { getDictionaryLookup } from "@/lib/dictionary";
import { posLabel, searchCore } from "@/lib/dictionary/core";
import { isEn, L, t as tr } from "@/i18n/messages";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { hanVietReading, senseLines } from "@/lib/dictionary/gloss";
import { translateFallbackSenses } from "@/lib/dictionary/fallback-translate";
import type { DictionaryMatch, LookupResult } from "@/lib/dictionary/types";
import { hskPill } from "@/lib/design/tokens";
import { sameReading, splitAlternativeReadings } from "@/lib/nlp/pinyin-utils";
import { spokenFormOf } from "@/lib/services/speak-word";
import { playWordInstant } from "@/lib/audio/instantWordAudio";
import { type PopoverTarget, usePopover } from "@/lib/state/popover";
import { useSaved } from "@/lib/state/saved";
import type { ContentSentence, Token } from "@/lib/types/domain";
import { PixelHeartIcon } from "../ui/SaveHeart";
import { TatoebaExamples } from "./TatoebaExamples";
import { StrokeOrder } from "./StrokeOrder";
import { prefetchStrokes } from "@/lib/dictionary/strokes";
import { preloadExamples, warmExamples } from "@/lib/dictionary/examples-client";
import { cx, Tag } from "../ui/primitives";

/**
 * Docked dictionary (right sidebar). Clicking any word in a sentence shows it here — Simplified /
 * Traditional, pinyin + audio, HSK, part of speech, Hán-Việt, Vietnamese senses, examples and
 * ♡ Lưu từ — without covering the reading pane. A quick search box looks up any Chinese word.
 * Backed by the bundled zh-vi-core dictionary plus imported Yomitan dictionaries.
 */

type Entry = DictionaryMatch["entries"][number];

interface ReadingGroup {
  reading: string;
  /** fallbackEn: English CC-CEDICT senses standing in for missing workspace-language senses. */
  vi: Array<{ source: string; lines: string[]; fallbackEn?: boolean }>;
  en: string[];
  chars: Array<{ source: string; lines: string[] }>;
}

function splitPhraseLine(e: Entry, line: string) {
  return e.role === "phrase" ? line.split(/[,，]/).map((x) => x.trim()).filter(Boolean) : [line];
}

/** Group entries by reading; within each reading list Vietnamese senses first, English after. */
function groupByReading(entries: Entry[], single: boolean): ReadingGroup[] {
  const groups: ReadingGroup[] = [];
  const find = (r: string) => groups.find((g) => sameReading(g.reading, r));
  for (const e of entries) {
    const readings = splitAlternativeReadings(e.reading);
    const r = readings[0] ?? "";
    // Phrase tables have unreliable readings: attach them to the best existing group.
    let g = e.role === "phrase" ? find(r) ?? groups[0] : find(r);
    if (!g) {
      g = { reading: readings.join(", ") || r, vi: [], en: [], chars: [] };
      groups.push(g);
    }
    const lines = senseLines(e).flatMap((l) => splitPhraseLine(e, l));
    if (!lines.length) continue;
    // Senses in the workspace language are the numbered list; the other language is a footnote.
    if (e.glossLanguage !== activeWorkspace()) {
      for (const l of lines) if (!g.en.includes(l)) g.en.push(l);
    } else if (e.role === "character") {
      if (single) g.chars.push({ source: e.dictTitle, lines });
    } else {
      const seen = new Set(g.vi.flatMap((v) => v.lines.map((x) => x.toLowerCase())));
      const fresh = lines.filter((l) => !seen.has(l.toLowerCase()));
      if (fresh.length) g.vi.push({ source: e.dictTitle, lines: fresh });
    }
  }
  // Native senses always come first. A word the workspace's own dictionaries don't cover yet shows its
  // English (CC-CEDICT) senses as the main list, auto-translated into the workspace language.
  const ws = activeWorkspace();
  if (ws !== "en") {
    for (const g of groups) {
      if (g.vi.length || !g.en.length) continue;
      g.vi.push({ source: `${L("Tiếng Anh", "English")} (${EN_DICT_NAME})`, lines: g.en, fallbackEn: true });
      g.en = [];
    }
  }
  return groups.filter((g) => g.vi.length || g.en.length || g.chars.length);
}

/** English fallback senses, shown translated into the workspace language with the original a click away. */
function FallbackSenses({ lines, start }: { lines: string[]; start: number }) {
  const ws = activeWorkspace();
  const [tx, setTx] = useState<{ key: string; lines: string[] | null } | null>(null);
  const key = `${ws}|${lines.join("\n")}`;
  useEffect(() => {
    let live = true;
    void translateFallbackSenses(lines, ws).then((r) => live && setTx({ key, lines: r }));
    return () => {
      live = false;
    };
  }, [key, lines, ws]);
  const shown = tx?.key === key && tx.lines ? tx.lines : null;
  const pending = tx?.key !== key;
  return (
    <div data-testid="fallback-senses">
      <ol className="space-y-0.5 text-[12.5px] leading-[1.45] text-charcoal">
        {(shown ?? lines).map((l, i) => (
          <li key={i} className="flex gap-1.5">
            <span className="w-4 shrink-0 text-end font-mono text-[10.5px] leading-[1.7] text-rose-deep tabular-nums">{start + i + 1}.</span>
            <span className={cx("vi-safe", pending && "opacity-60")} dir="auto">{l}</span>
          </li>
        ))}
      </ol>
      {shown ? (
        <details className="ms-5 text-[9.5px] text-[#8A8391]">
          <summary className="cursor-pointer uppercase tracking-wide" data-testid="fallback-note">— {L("Tự dịch từ CC-CEDICT", "Auto-translated from CC-CEDICT")}</summary>
          <p className="mt-0.5 text-[11px] normal-case leading-snug text-charcoal/60">
            <span className="mr-1 font-mono text-[9.5px] font-bold">EN</span>
            {lines.join("; ")}
          </p>
        </details>
      ) : (
        <p className="ms-5 text-[9.5px] uppercase tracking-wide text-[#8A8391]">— {L("Tiếng Anh (CC-CEDICT)", "English (CC-CEDICT)")}</p>
      )}
    </div>
  );
}

function Senses({ g, maxVi = 8 }: { g: ReadingGroup; maxVi?: number }) {
  let n = 0;
  return (
    <div className="space-y-1.5">
      {g.vi.map((v, vi) =>
        // A fallback list only exists when the reading has no native senses, so it is always the first list.
        v.fallbackEn && activeWorkspace() !== "en" ? (
          <FallbackSenses key={`${v.source}-${vi}`} lines={v.lines.slice(0, maxVi)} start={0} />
        ) : (
        <div key={`${v.source}-${vi}`}>
          <ol className="space-y-0.5 text-[12.5px] leading-[1.45] text-charcoal">
            {v.lines.slice(0, maxVi).map((l) => (
              <li key={l} className="flex gap-1.5">
                <span className="w-4 shrink-0 text-end font-mono text-[10.5px] leading-[1.7] text-rose-deep tabular-nums">{++n}.</span>
                <span className="vi-safe" dir="auto">{l}</span>
              </li>
            ))}
          </ol>
          <p className="ms-5 text-[9.5px] uppercase tracking-wide text-[#8A8391]">— {v.source}</p>
        </div>
        ),
      )}
      {g.chars.map((c, ci) => (
        <details key={`${c.source}-${ci}`} className="ml-6 text-[12.5px] text-charcoal/85">
          <summary className="cursor-pointer font-mono text-[10.5px] text-lavender-deep">Thiều Chửu ({c.lines.length})</summary>
          <ol className="mt-1 list-decimal space-y-0.5 pl-4">
            {c.lines.slice(0, 6).map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ol>
        </details>
      ))}
      {/* English glosses only fill in when no Vietnamese sense exists for this reading. */}
      {g.en.length > 0 && !g.vi.length && (
        <p className="ml-6 text-[11.5px] leading-snug text-charcoal/60">
          <span className="mr-1 font-mono text-[9.5px] font-bold">{L("Tiếng Anh", "Vietnamese")}</span>
          {g.en.slice(0, 4).join("; ")}
        </p>
      )}
    </div>
  );
}

function MiniMatch({ m, label }: { m: DictionaryMatch; label?: string }) {
  const groups = groupByReading(m.entries, [...m.term].length === 1);
  const open = usePopover((s) => s.open);
  return (
    <div className="border border-charcoal bg-cream px-2.5 py-1.5">
      <div className="flex items-baseline gap-2">
        {/* Click a character or compound to look it up on its own. */}
        <button type="button" lang="zh-Hans" onClick={() => open(searchTarget(m.term))} title={L("Tra riêng từ này", "Look this up")} className="font-zh-serif text-lg hover:text-rose-deep hover:underline">
          {m.term}
        </button>
        <span className="text-xs text-rose-deep">{groups[0]?.reading}</span>
        {label && <span className="ml-auto font-mono text-[10px] text-lavender-deep">{label}</span>}
      </div>
      {groups[0] && <Senses g={groups[0]} maxVi={3} />}
    </div>
  );
}


const HAN = TARGET_RE;

/** A stand-alone target for the quick-search box (no source sentence). */
function searchTarget(q: string): PopoverTarget {
  const text = normalizeChineseText(q, { simplify: false }).replace(/\s+/g, "");
  const token: Token = {
    text,
    start: 0,
    end: text.length,
    isHan: true,
    pinyin: pinyinPro(text, { type: "array", toneType: "symbol" }) as string[],
  };
  const sentence: ContentSentence = {
    id: `search:${text}`,
    contentId: "",
    seqIndex: 0,
    paragraphIndex: 0,
    rawText: text,
    startChar: 0,
    endChar: text.length,
    startMs: null,
    endMs: null,
    tokens: [token],
    pinyinText: token.pinyin.join(" "),
    viTranslation: null,
  };
  return { sentence, token, tokenIndex: 0, sourceTitle: null };
}

function SearchBox() {
  const open = usePopover((s) => s.open);
  const [q, setQ] = useState("");
  // English workspace: pinyin ("nihao", "ni3hao3") and English ("hello") search too.
  const [hits, setHits] = useState<{ q: string; terms: string[] } | null>(null);
  const en = isEn();
  // Kana / hangul / Latin queries search the workspace-language index; Han-only text is looked up directly.
  const native = en && /[\u3040-\u30ff\uac00-\ud7af]/.test(q);
  const valid = (HAN.test(q) && !native) || (en && /\p{L}{2,}/u.test(q.replace(new RegExp(`[${TARGET_CLASS}]`, "gu"), "")));
  return (
    <div className="border-b-[1.5px] border-charcoal bg-cream">
      <form
        className="flex gap-1.5 px-2 py-1.5"
        onSubmit={(e) => {
          e.preventDefault();
          if (HAN.test(q) && !native) {
            setHits(null);
            open(searchTarget(q.replace(new RegExp(`[^${TARGET_CLASS}]`, "gu"), "")));
          } else if (valid) {
            const query = q;
            void searchCore(query).then((terms) => {
              setHits({ q: query, terms });
              if (terms.length === 1) open(searchTarget(terms[0]));
            });
          }
        }}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={tr("dict.search")}
          aria-label={L("Tra từ tiếng Trung", "Search the dictionary")}
          lang="zh-Hans"
          data-testid="dict-search"
          className="h-8 min-w-0 flex-1 border-[1.5px] border-charcoal bg-paper px-2 font-mixed text-xs placeholder:text-charcoal/40"
        />
        <button type="submit" disabled={!valid} className="press h-8 rounded-md border-[1.5px] border-charcoal bg-lavender px-2.5 text-xs font-bold shadow-[1.5px_1.5px_0_var(--ink-shadow)] disabled:opacity-50">
          {tr("dict.searchBtn")}
        </button>
      </form>
      {hits && (
        <div className="flex flex-wrap items-center gap-1 px-2 pb-2" data-testid="dict-search-hits">
          {hits.terms.length ? (
            hits.terms.map((term) => (
              <button key={term} type="button" lang="zh-Hans" onClick={() => open(searchTarget(term))} className="press rounded-md border-[1.5px] border-charcoal bg-paper px-1.5 font-zh-serif text-[15px] hover:bg-blush-soft">
                {term}
              </button>
            ))
          ) : (
            <span className="text-[11.5px] text-charcoal/60">{L("Không tìm thấy", "No matches for")} “{hits.q}”</span>
          )}
        </div>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <span lang="zh-Hans" aria-hidden className="font-zh-serif text-[44px] leading-none text-charcoal/15">字</span>
      <p className="text-[13px] leading-snug text-charcoal/60">{tr("dict.empty")}</p>
    </div>
  );
}

export function DictionaryPanel({ className }: { className?: string }) {
  const target = usePopover((s) => s.target);
  const [result, setResult] = useState<{ key: string; r: LookupResult | null } | null>(null);
  const targetKey = target ? `${target.sentence.id}:${target.tokenIndex}` : "";
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [moreKey, setMoreKey] = useState<string | null>(null);
  const savedId = useSaved((s) => (target ? s.byHeadword[target.token.text] : undefined));
  const toggleVocab = useSaved((s) => s.toggleVocab);
  // Examples manifest once per workspace mount, so the first click only fetches one shard.
  useEffect(() => preloadExamples(), []);

  useEffect(() => {
    if (!target) return;
    let alive = true;
    const key = targetKey;
    // Dictionary, stroke data and Tatoeba (TatoebaExamples) all start at once; nothing waits on another.
    prefetchStrokes(target.token.text);
    warmExamples(target.token.text);
    void getDictionaryLookup()
      .lookupAt(target.sentence.rawText, target.token.start, target.token.end)
      .then((r) => alive && setResult({ key, r }))
      .catch(() => alive && setResult({ key, r: null }));
    return () => {
      alive = false;
    };
  }, [target?.sentence.id, target?.tokenIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  const current = result?.key === targetKey ? result : null;

  if (!target)
    return (
      <div className={cx("flex min-h-0 flex-1 flex-col", className)}>
        <SearchBox />
        <EmptyState />
      </div>
    );

  const t = target.token;
  const r = current?.r ?? null;
  const primary = r?.primary ?? null;
  const meta = r?.meta;
  const single = [...t.text].length === 1;
  const groups = primary ? groupByReading(primary.entries, single) : [];
  // Polysemous words: the contextual reading of this token comes first.
  const tokenReading = t.pinyin.join(" ");
  const mainIdx = Math.max(0, groups.findIndex((g) => splitAlternativeReadings(g.reading).some((x) => sameReading(x, tokenReading))));
  const main = groups[mainIdx];
  const others = groups.filter((_, i) => i !== mainIdx);
  const hv =
    t.hanViet?.filter(Boolean).join(" ") ||
    (primary ? primary.entries.map(hanVietReading).find(Boolean) : null) ||
    r?.characters.map((c) => c.entries.map(hanVietReading).find(Boolean)).filter(Boolean).join(" ");
  const hsk2 = meta?.h?.[1] || 0;
  const hsk3 = meta?.h?.[0] || 0;
  const hskShown = t.hsk ?? (hsk2 || hsk3 || undefined);
  const otherOpen = openKey === targetKey;
  const moreOpen = moreKey === targetKey;
  const fallbackPinyin = pinyinPro(t.text, { toneType: "symbol" });
  const inSentence = target.sentence.contentId !== "";

  return (
    <div className={cx("flex min-h-0 flex-1 flex-col", className)} aria-label={`${L("Từ điển", "Dictionary")}: ${t.text}`}>
      <SearchBox />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="space-y-2 border-b border-charcoal px-3 pb-2.5 pt-2.5">
          <div className="flex flex-wrap items-baseline gap-x-2.5">
            <span lang="zh-Hans" className="font-zh-serif text-[22px] font-bold leading-tight text-[#37343A]">
              {t.text}
            </span>
            {meta?.t && meta.t !== t.text && (
              <span lang="zh-Hant" className="font-zh-serif text-[15px] text-[#8A8391]" title={L("Phồn thể", "Traditional")}>
                {isEn() ? `[${meta.t.split("|").join(" · ")}]` : meta.t}
              </span>
            )}
          </div>
          <div className="-mt-1 flex items-center gap-1.5">
            <span lang="zh-Latn-pinyin" className="text-[13px] font-medium text-rose-deep">
              {tokenReading || fallbackPinyin}
            </span>
            <button
              type="button"
              onClick={() => playWordInstant(spokenFormOf(t))}
              aria-label={L("Nghe phát âm", "Play pronunciation")}
              title={L("Nghe phát âm", "Play pronunciation")}
              className="press flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-charcoal bg-lavender text-[9.5px] shadow-[1px_1px_0_var(--ink-shadow)]"
            >
              🔊
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-1 [&>.stamp]:h-auto [&>.stamp]:px-1.5 [&>.stamp]:py-0.5 [&>.stamp]:text-[10px] [&>.stamp]:leading-none">
            {hskShown && <Tag className={cx(hskPill[hskShown] ?? "bg-sage")}>[{levelLabel(EDITION, hskShown)}]</Tag>}
            {EDITION.target === "zh" && hsk3 > 0 && hsk3 !== hskShown && <Tag className="bg-cream" title="HSK 3.0">[3.0: {hsk3 === 7 ? "7-9" : hsk3}]</Tag>}
            {[...new Set((meta?.p ?? []).map(posLabel))].slice(0, 2).map((label) => (
              <Tag key={label} className="bg-sage">
                {label}
              </Tag>
            ))}
            {hv && !isEn() && <Tag className="bg-lavender">Hán-Việt: {hv}</Tag>}
            {meta?.f && <Tag className="bg-cream" title={L("Thứ hạng tần suất", "Frequency rank")}>#{meta.f.toLocaleString(activeWorkspace())}</Tag>}
            {t.readingSource === "llm" && <Tag className="bg-tile-warn">{L("AI chọn âm", "AI-picked reading")}</Tag>}
          </div>
          <button
            type="button"
            onClick={() => void toggleVocab(t, target.sentence, target.sourceTitle)}
            aria-pressed={Boolean(savedId)}
            className={cx(
              "press inline-flex items-center gap-1 rounded-md border-[1.5px] border-charcoal px-2.5 py-1 text-xs font-bold shadow-[1.5px_1.5px_0_var(--ink-shadow)]",
              savedId ? "!border-2 bg-saved text-rose-deep" : "bg-accent text-on-accent hover:bg-accent-hover",
            )}
          >
            <PixelHeartIcon filled={Boolean(savedId)} />
            {savedId ? L("Đã lưu", "Saved") : L("Lưu từ", "Save Word")}
          </button>
          <StrokeOrder word={t.text} />
        </div>

        <div className="space-y-2.5 px-3 py-2.5">
          {!current && <p className="font-mono text-xs text-charcoal/50">{L("Đang tra…", "Looking up…")}</p>}
          {r?.normalizedFrom && <p className="font-mono text-[10.5px] text-charcoal/55">{EDITION.target === "zh" ? L("Phồn → giản", "Traditional → Simplified") : L("Dạng từ điển", "Dictionary form")}: {primary?.entries[0]?.term}</p>}
          {main && <Senses g={main} />}
          {current && !primary && r && r.characters.length > 0 && (
            <div className="space-y-1.5">
              <p className="font-mono text-[10.5px] text-charcoal/60">{L("Không có mục cho cả từ — nghĩa từng chữ:", "No entry for the whole word. Character by character:")}</p>
              {r.characters.map((m, i) => (
                <MiniMatch key={`${m.term}-${i}`} m={m} />
              ))}
            </div>
          )}
          {current && !primary && r && r.characters.length === 0 && (
            <p className="text-[13px] text-charcoal/70">
              <span className="font-mono">{fallbackPinyin}</span> — {L("chưa có nghĩa trong từ điển.", "not in the dictionary yet.")}
            </p>
          )}

          {others.length > 0 && (
            <div className="border-t border-hairline pt-2">
              <button type="button" className="font-mono text-[11px] font-bold text-lavender-deep hover:text-rose" onClick={() => setOpenKey(otherOpen ? null : targetKey)} aria-expanded={otherOpen}>
                {otherOpen ? "▾" : "▸"} {L("Nghĩa / cách đọc khác", "Other readings")} ({others.length})
              </button>
              {otherOpen && (
                <div className="mt-2 space-y-2.5">
                  {others.map((g) => (
                    <div key={g.reading}>
                      <p lang="zh-Latn-pinyin" className="mb-0.5 text-sm font-medium text-rose-deep">
                        {g.reading}
                      </p>
                      <Senses g={g} maxVi={5} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {inSentence && (
            <div className="border border-charcoal bg-cream" data-testid="examples-in-text">
              <p className="border-b border-charcoal bg-blush px-2 font-mono text-[10px] font-bold">{L("VÍ DỤ TRONG BÀI", "IN THIS TEXT")}</p>
              <div className="p-2">
                <p lang="zh-Hans" className="font-zh-serif text-[13px] leading-snug text-charcoal">
                  {target.sentence.rawText.slice(0, t.start)}
                  <mark className="bg-blush px-0.5 text-rose-deep">{t.text}</mark>
                  {target.sentence.rawText.slice(t.end)}
                </p>
                {target.sentence.viTranslation && target.sentence.viTranslationSource !== "mock" && (
                  <p className="vi-safe text-[11.5px] leading-snug text-charcoal/80">{target.sentence.viTranslation}</p>
                )}
              </div>
            </div>
          )}
          {/* Mined example phrases carry Vietnamese glosses: vi workspace only. */}
          {!isEn() && meta?.x && meta.x.length > 0 && (
            <div className="border border-charcoal bg-cream">
              <p className="border-b border-charcoal bg-sage px-2 font-mono text-[10px] font-bold">{L("CỤM TỪ VÍ DỤ", "EXAMPLE PHRASES")}</p>
              <ul className="divide-y divide-hairline/60">
                {meta.x.map(([zh, py, vi]) => (
                  <li key={zh} className="p-2">
                    <p lang="zh-Hans" className="font-zh-serif text-[13px] text-charcoal">{zh}</p>
                    <p lang="zh-Latn-pinyin" className="text-[10.5px] text-rose-deep/90">{py}</p>
                    <p className="vi-safe text-[11.5px] text-charcoal/80">{vi}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <TatoebaExamples term={t.text} />

          {r && primary && (r.alternatives.length > 0 || r.characters.length > 0) && (
            <div className="border-t border-hairline pt-2">
              <button type="button" className="font-mono text-[11px] font-bold text-lavender-deep hover:text-rose" onClick={() => setMoreKey(moreOpen ? null : targetKey)} aria-expanded={moreOpen}>
                {moreOpen ? "▾" : "▸"} {tr("dict.compounds")} ({r.alternatives.length}) · {tr("dict.chars")} ({r.characters.length})
              </button>
              {moreOpen && (
                <div className="mt-2 space-y-1.5">
                  {r.alternatives.map((m) => (
                    <MiniMatch key={m.term} m={m} label={L("cụm", "compound")} />
                  ))}
                  {r.characters.map((m, i) => (
                    <MiniMatch key={`${m.term}-${i}`} m={m} label={isEn() ? undefined : (m.entries.map(hanVietReading).find(Boolean) ?? undefined)} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
