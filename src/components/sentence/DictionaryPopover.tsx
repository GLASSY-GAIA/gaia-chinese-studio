"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { getDictionaryLookup } from "@/lib/dictionary";
import { hanVietReading, senseLines } from "@/lib/dictionary/gloss";
import type { DictionaryMatch, LookupResult } from "@/lib/dictionary/types";
import { hskPill } from "@/lib/design/tokens";
import { usePopover } from "@/lib/state/popover";
import { useSaved } from "@/lib/state/saved";
import { cx, Pill } from "../ui/primitives";

/**
 * Global Yomitan-style popover. One instance lives in the app shell; any
 * InteractiveChineseSentence opens it via the popover store. Hover = preview,
 * click = pin. Esc closes. Alternatives (longer phrases / sub-words) and the
 * per-character breakdown expand on click.
 */

function EntryGroups({ match, max = 3 }: { match: DictionaryMatch; max?: number }) {
  const groups = new Map<string, DictionaryMatch["entries"]>();
  for (const e of match.entries) {
    const list = groups.get(e.dictTitle) ?? [];
    list.push(e);
    groups.set(e.dictTitle, list);
  }
  return (
    <div className="space-y-2">
      {[...groups.entries()].map(([title, entries]) => (
        <div key={title}>
          <div className="mb-0.5 flex items-center gap-1.5">
            <Pill className="bg-lavender/70 text-charcoal/70">{title}</Pill>
            {entries[0].reading && <span className="text-xs text-rose-deep">{entries.map((e) => e.reading).filter((v, i, a) => a.indexOf(v) === i).join(" · ")}</span>}
          </div>
          <ol className="ml-1 list-inside list-decimal space-y-0.5 text-[13px] leading-snug text-charcoal/85 marker:text-charcoal/30">
            {entries
              .flatMap((e) => senseLines(e))
              .slice(0, max)
              .map((line, i) => (
                <li key={i}>{line}</li>
              ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

export function DictionaryPopover() {
  const target = usePopover((s) => s.target);
  const close = usePopover((s) => s.close);
  const pin = usePopover((s) => s.pin);
  const [result, setResult] = useState<LookupResult | null>(null);
  const targetKey = target ? `${target.sentence.id}:${target.tokenIndex}` : "";
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const expanded = expandedKey === targetKey;
  const setExpanded = (fn: (v: boolean) => boolean) => setExpandedKey(fn(expanded) ? targetKey : null);
  const [pos, setPos] = useState<{ top: number; left: number; placement: "below" | "above" }>({ top: 0, left: 0, placement: "below" });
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
    void getDictionaryLookup()
      .lookupAt(target.sentence.rawText, target.token.start, target.token.end)
      .then((r) => alive && setResult(r))
      .catch(() => alive && setResult(null));
    return () => {
      alive = false;
    };
  }, [target?.sentence.id, target?.tokenIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    if (!target || !ref.current) return;
    const w = ref.current.offsetWidth;
    const h = ref.current.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const left = Math.max(8, Math.min(vw - w - 8, target.rect.left + target.rect.width / 2 - w / 2));
    const below = target.rect.bottom + 8;
    const placement = below + h > vh - 8 && target.rect.top - h - 8 > 0 ? "above" : "below";
    setPos({ left, top: placement === "below" ? below : target.rect.top - h - 8, placement });
  }, [target, result, expanded]);

  // Close a pinned popover by clicking outside.
  useEffect(() => {
    if (!target?.pinned) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node) && !(e.target as HTMLElement).closest("[data-token]")) close(true);
    };
    const onScroll = () => close(true);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [target?.pinned, close]);

  if (!mounted) return null;
  const t = target?.token;
  const primary = result?.primary;
  const hv = t?.hanViet?.filter(Boolean).join(" ") || (primary ? primary.entries.map(hanVietReading).find(Boolean) : null);

  return createPortal(
    <AnimatePresence>
      {target && t && (
        <motion.div
          ref={ref}
          key="dict-popover"
          role="dialog"
          aria-label={`Từ điển: ${t.text}`}
          initial={{ opacity: 0, y: pos.placement === "below" ? -4 : 4, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.08 } }}
          transition={{ duration: 0.12 }}
          style={{ top: pos.top, left: pos.left }}
          className="fixed z-50 w-[min(92vw,380px)] overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-[var(--shadow-pop)]"
          onMouseEnter={() => pin()}
        >
          <div className="flex items-start gap-3 bg-blush-soft px-4 pb-2 pt-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span lang="zh-Hans" className="font-zh text-3xl text-charcoal">{t.text}</span>
                <span className="text-base text-rose-deep">{t.pinyin.join(" ")}</span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                {hv && <Pill className="bg-lavender text-charcoal/80">Hán-Việt: {hv}</Pill>}
                {t.hsk && <Pill className={cx(hskPill[t.hsk] ?? "bg-sage", "text-charcoal/80")}>{t.hsk === 7 ? "HSK 7-9" : `HSK ${t.hsk}`}</Pill>}
                {primary?.frequency && <Pill className="bg-sage text-charcoal/80">#{primary.frequency}</Pill>}
                {t.readingSource === "llm" && <Pill className="bg-amber/40 text-charcoal/80">AI chọn âm</Pill>}
              </div>
            </div>
            <button
              onClick={() => void toggleVocab(t, target.sentence, target.sourceTitle)}
              className={cx("shrink-0 rounded-full px-3 py-1.5 text-xs font-bold", savedId ? "bg-rose text-white" : "bg-white text-rose hover:bg-rose hover:text-white")}
              aria-pressed={Boolean(savedId)}
            >
              {savedId ? "♥ Đã lưu" : "♡ Lưu từ"}
            </button>
          </div>

          <div className="max-h-[50vh] overflow-y-auto px-4 py-3">
            {!result && <p className="text-sm text-charcoal/40">Đang tra…</p>}
            {result && !primary && result.characters.length === 0 && (
              <p className="text-sm text-charcoal/50">
                Chưa có mục từ. Hãy nhập từ điển Yomitan ở <b>Thư viện → Từ điển</b>.
              </p>
            )}
            {primary && <EntryGroups match={primary} />}
            {!primary && result && result.characters.length > 0 && <p className="mb-2 text-xs text-charcoal/50">Không có mục cho cả từ — xem từng chữ:</p>}

            {result && (result.alternatives.length > 0 || result.characters.length > 0) && (
              <div className="mt-3 border-t border-charcoal/10 pt-2">
                <button className="text-xs font-bold text-lavender-deep hover:text-rose" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
                  {expanded ? "▾" : "▸"} Cách hiểu khác ({result.alternatives.length}) · Từng chữ ({result.characters.length})
                </button>
                {expanded && (
                  <div className="mt-2 space-y-3">
                    {result.alternatives.map((m) => (
                      <div key={m.term} className="rounded-xl bg-cream px-3 py-2">
                        <div lang="zh-Hans" className="font-zh text-lg">{m.term}</div>
                        <EntryGroups match={m} max={2} />
                      </div>
                    ))}
                    {result.characters.map((m, i) => (
                      <div key={`${m.term}-${i}`} className="rounded-xl bg-cream px-3 py-2">
                        <div className="flex items-baseline gap-2">
                          <span lang="zh-Hans" className="font-zh text-lg">{m.term}</span>
                          <span className="text-xs text-lavender-deep">{m.entries.map(hanVietReading).find(Boolean)}</span>
                        </div>
                        <EntryGroups match={m} max={2} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center justify-between border-t border-charcoal/5 px-4 py-1.5 text-[10px] text-charcoal/35">
            <span>{target.pinned ? "Esc để đóng" : "Nhấp để ghim"}</span>
            {result && <span>{result.elapsedMs.toFixed(1)} ms</span>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
