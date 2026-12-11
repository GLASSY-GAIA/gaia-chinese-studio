"use client";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { pinyin as pinyinPro } from "pinyin-pro";
import { getDictionaryLookup } from "@/lib/dictionary";
import { posLabelVi } from "@/lib/dictionary/core";
import { hanVietReading, senseLines } from "@/lib/dictionary/gloss";
import type { DictionaryMatch, LookupResult } from "@/lib/dictionary/types";
import { hskPill } from "@/lib/design/tokens";
import { sameReading, splitAlternativeReadings } from "@/lib/nlp/pinyin-utils";
import { speakWord } from "@/lib/services/speak-word";
import { usePopover } from "@/lib/state/popover";
import { useSaved } from "@/lib/state/saved";
import { cx, Tag } from "../ui/primitives";

/**
 * Print-dictionary popover (DICT_LOOKUP // ZH→VI). One instance lives in the app shell; any
 * InteractiveChineseSentence opens it via the popover store. Hover = preview, click / 📌 = pin,
 * Esc / [×] / click outside = close. Backed by the bundled zh-vi-core dictionary plus any imported
 * Yomitan dictionaries, so there is always an entry.
 */

type Entry = DictionaryMatch["entries"][number];

interface ReadingGroup {
  reading: string;
  vi: Array<{ source: string; lines: string[] }>;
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
    if (e.glossLanguage !== "vi") {
      for (const l of lines) if (!g.en.includes(l)) g.en.push(l);
    } else if (e.role === "character") {
      if (single) g.chars.push({ source: e.dictTitle, lines });
    } else {
      const seen = new Set(g.vi.flatMap((v) => v.lines.map((x) => x.toLowerCase())));
      const fresh = lines.filter((l) => !seen.has(l.toLowerCase()));
      if (fresh.length) g.vi.push({ source: e.dictTitle, lines: fresh });
    }
  }
  return groups.filter((g) => g.vi.length || g.en.length || g.chars.length);
}

function Senses({ g, maxVi = 8 }: { g: ReadingGroup; maxVi?: number }) {
  let n = 0;
  return (
    <div className="space-y-1.5">
      {g.vi.map((v) => (
        <div key={v.source}>
          <ol className="space-y-0.5 text-[13.5px] leading-snug text-charcoal">
            {v.lines.slice(0, maxVi).map((l) => (
              <li key={l} className="flex gap-1.5">
                <span className="w-5 shrink-0 text-right font-mono text-[11px] leading-[1.6] text-rose-deep tabular-nums">{++n}.</span>
                <span className="vi-safe">{l}</span>
              </li>
            ))}
          </ol>
          <p className="ml-6 font-mono text-[9.5px] uppercase tracking-wider text-charcoal/45">— {v.source}</p>
        </div>
      ))}
      {g.chars.map((c) => (
        <details key={c.source} className="ml-6 text-[12.5px] text-charcoal/85">
          <summary className="cursor-pointer font-mono text-[10.5px] text-lavender-deep">Thiều Chửu ({c.lines.length})</summary>
          <ol className="mt-1 list-decimal space-y-0.5 pl-4">
            {c.lines.slice(0, 6).map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ol>
        </details>
      ))}
      {g.en.length > 0 && (
        <p className="ml-6 text-[11.5px] leading-snug text-charcoal/60">
          <span className="mr-1 font-mono text-[9.5px] font-bold">EN</span>
          {g.en.slice(0, 4).join("; ")}
        </p>
      )}
    </div>
  );
}

function MiniMatch({ m, label }: { m: DictionaryMatch; label?: string }) {
  const groups = groupByReading(m.entries, [...m.term].length === 1);
  return (
    <div className="border border-charcoal bg-cream px-2.5 py-1.5">
      <div className="flex items-baseline gap-2">
        <span lang="zh-Hans" className="font-zh-serif text-lg">{m.term}</span>
        <span className="text-xs text-rose-deep">{groups[0]?.reading}</span>
        {label && <span className="ml-auto font-mono text-[10px] text-lavender-deep">{label}</span>}
      </div>
      {groups[0] && <Senses g={groups[0]} maxVi={3} />}
    </div>
  );
}

export function DictionaryPopover() {
  const target = usePopover((s) => s.target);
  const close = usePopover((s) => s.close);
  const pin = usePopover((s) => s.pin);
  const [result, setResult] = useState<{ key: string; r: LookupResult | null } | null>(null);
  const targetKey = target ? `${target.sentence.id}:${target.tokenIndex}` : "";
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [moreKey, setMoreKey] = useState<string | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const savedId = useSaved((s) => (target ? s.byHeadword[target.token.text] : undefined));
  const toggleVocab = useSaved((s) => s.toggleVocab);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!target) return;
    let alive = true;
    const key = targetKey;
    void getDictionaryLookup()
      .lookupAt(target.sentence.rawText, target.token.start, target.token.end)
      .then((r) => alive && setResult({ key, r }))
      .catch(() => alive && setResult({ key, r: null }));
    return () => {
      alive = false;
    };
  }, [target?.sentence.id, target?.tokenIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  const current = result?.key === targetKey ? result : null;

  useLayoutEffect(() => {
    if (!target || !ref.current) return;
    const w = ref.current.offsetWidth;
    const h = ref.current.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const left = Math.max(8, Math.min(vw - w - 8, target.rect.left + target.rect.width / 2 - w / 2));
    const below = target.rect.bottom + 8;
    const above = below + h > vh - 8 && target.rect.top - h - 8 > 0;
    setPos({ left, top: above ? target.rect.top - h - 8 : Math.max(8, Math.min(below, vh - h - 8)) });
  }, [target, current, openKey, moreKey]);

  // Close a pinned popover by clicking outside (Esc is handled by the global shortcuts).
  useEffect(() => {
    if (!target?.pinned) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node) && !(e.target as HTMLElement).closest("[data-token]")) close(true);
    };
    const onScroll = (e: Event) => {
      if (ref.current && e.target instanceof Node && ref.current.contains(e.target)) return;
      close(true);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [target?.pinned, close]);

  if (!mounted || !target) return null;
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

  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-label={`Từ điển: ${t.text}`}
      style={{ top: pos.top, left: pos.left }}
      className="fixed z-50 w-[min(94vw,400px)] border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]"
      onMouseEnter={() => pin()}
    >
      <header className="titlebar bg-blush">
        <span className="flex-1 truncate">DICT_LOOKUP // ZH→VI</span>
        <button
          type="button"
          onClick={() => pin()}
          aria-pressed={target.pinned}
          title={target.pinned ? "Đã ghim" : "Ghim"}
          className={cx("flex h-[18px] w-[22px] items-center justify-center border border-charcoal text-[10px]", target.pinned ? "bg-rose" : "bg-cream")}
        >
          📌
        </button>
        <button
          type="button"
          onClick={() => close(true)}
          aria-label="Đóng (Esc)"
          className="press flex h-[18px] w-[22px] items-center justify-center border border-charcoal bg-cream font-mono text-[10px] hover:bg-rose hover:text-cream"
        >
          [×]
        </button>
      </header>

      <div className="flex items-start gap-3 border-b border-charcoal px-3.5 pb-2.5 pt-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2.5">
            <span lang="zh-Hans" className="font-zh-serif text-[40px] leading-none text-charcoal">
              {t.text}
            </span>
            {meta?.t && (
              <span lang="zh-Hant" className="font-zh-serif text-lg text-charcoal/55" title="Phồn thể">
                {meta.t}
              </span>
            )}
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <span lang="zh-Latn-pinyin" className="text-[17px] font-medium text-rose-deep">
              {tokenReading || fallbackPinyin}
            </span>
            <button
              type="button"
              onClick={() => void speakWord(t.text)}
              aria-label="Nghe phát âm"
              className="press flex h-6 w-6 items-center justify-center rounded-full border-[1.5px] border-charcoal bg-lavender text-[11px] shadow-[1px_1px_0_#37343A]"
            >
              🔊
            </button>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1">
            {hskShown && <Tag className={cx(hskPill[hskShown] ?? "bg-sage")}>[{hskShown === 7 ? "HSK 7-9" : `HSK ${hskShown}`}]</Tag>}
            {hsk3 > 0 && hsk3 !== hskShown && <Tag className="bg-cream" title="HSK 3.0">[3.0: {hsk3 === 7 ? "7-9" : hsk3}]</Tag>}
            {meta?.p?.slice(0, 2).map((p) => (
              <Tag key={p} className="bg-sage">
                {posLabelVi(p)}
              </Tag>
            ))}
            {hv && <Tag className="bg-lavender">Hán-Việt: {hv}</Tag>}
            {meta?.f && <Tag className="bg-cream" title="Thứ hạng tần suất">#{meta.f.toLocaleString("vi-VN")}</Tag>}
            {t.readingSource === "llm" && <Tag className="bg-tile-warn">AI chọn âm</Tag>}
          </div>
        </div>
      </div>

      <div className="max-h-[46vh] space-y-3 overflow-y-auto px-3.5 py-3">
        {!current && <p className="font-mono text-xs text-charcoal/50">Đang tra…</p>}
        {r?.normalizedFrom && <p className="font-mono text-[10.5px] text-charcoal/55">Phồn → giản: {primary?.entries[0]?.term}</p>}
        {main && <Senses g={main} />}
        {current && !primary && r && r.characters.length > 0 && (
          <div className="space-y-1.5">
            <p className="font-mono text-[10.5px] text-charcoal/60">Không có mục cho cả từ — nghĩa từng chữ:</p>
            {r.characters.map((m, i) => (
              <MiniMatch key={`${m.term}-${i}`} m={m} />
            ))}
          </div>
        )}
        {current && !primary && r && r.characters.length === 0 && (
          <p className="text-[13px] text-charcoal/70">
            <span className="font-mono">{fallbackPinyin}</span> — chưa có nghĩa trong zh-vi-core.
          </p>
        )}

        {others.length > 0 && (
          <div className="border-t border-hairline pt-2">
            <button type="button" className="font-mono text-[11px] font-bold text-lavender-deep hover:text-rose" onClick={() => setOpenKey(otherOpen ? null : targetKey)} aria-expanded={otherOpen}>
              {otherOpen ? "▾" : "▸"} Nghĩa / cách đọc khác ({others.length})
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

        {meta?.x && meta.x.length > 0 && (
          <div className="border border-charcoal bg-cream">
            <p className="border-b border-charcoal bg-sage px-2 font-mono text-[10px] font-bold">VÍ DỤ</p>
            <ul className="divide-y divide-hairline/60">
              {meta.x.map(([zh, py, vi]) => (
                <li key={zh} className="px-2.5 py-1.5">
                  <p lang="zh-Hans" className="font-zh-serif text-[15px] text-charcoal">{zh}</p>
                  <p lang="zh-Latn-pinyin" className="text-[11px] text-rose-deep/90">{py}</p>
                  <p className="vi-safe text-[12.5px] text-charcoal/80">{vi}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {r && primary && (r.alternatives.length > 0 || r.characters.length > 0) && (
          <div className="border-t border-hairline pt-2">
            <button type="button" className="font-mono text-[11px] font-bold text-lavender-deep hover:text-rose" onClick={() => setMoreKey(moreOpen ? null : targetKey)} aria-expanded={moreOpen}>
              {moreOpen ? "▾" : "▸"} Cụm dài hơn ({r.alternatives.length}) · Từng chữ ({r.characters.length})
            </button>
            {moreOpen && (
              <div className="mt-2 space-y-1.5">
                {r.alternatives.map((m) => (
                  <MiniMatch key={m.term} m={m} label="cụm" />
                ))}
                {r.characters.map((m, i) => (
                  <MiniMatch key={`${m.term}-${i}`} m={m} label={m.entries.map(hanVietReading).find(Boolean) ?? undefined} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="flex items-center gap-2 border-t border-charcoal bg-cream px-3 py-2">
        <button
          type="button"
          onClick={() => void toggleVocab(t, target.sentence, target.sourceTitle)}
          aria-pressed={Boolean(savedId)}
          className={cx(
            "press inline-flex h-8 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal px-3.5 text-[13px] font-bold shadow-[2px_2px_0_#37343A]",
            savedId ? "bg-blush text-rose-deep" : "bg-rose text-cream hover:bg-rose-deep",
          )}
        >
          {savedId ? "♥ Đã lưu" : "♡ Lưu từ"}
        </button>
        <span className="ml-auto font-mono text-[10px] text-charcoal/50">
          {target.pinned ? "Esc đóng" : "nhấp để ghim"}
          {current?.r && ` · ${current.r.elapsedMs.toFixed(1)} ms`}
        </span>
      </footer>
    </div>,
    document.body,
  );
}
