"use client";
import { L } from "@/i18n/messages";
import { useEffect, useMemo, useState } from "react";
import type { ExampleSentence } from "@/lib/dictionary/examples";
import { bundledExamples, liveExamples } from "@/lib/dictionary/examples-client";
import { dedupeExamples, rankExamples } from "@/lib/dictionary/examples";
import { annotateRaw } from "@/lib/nlp/ensure";
import { speakWord } from "@/lib/services/speak-word";
import { usePopover } from "@/lib/state/popover";
import type { ContentSentence } from "@/lib/types/domain";
import { cx } from "../ui/primitives";

/**
 * VÍ DỤ TATOEBA in the dictionary sidebar: 3 sentences containing the word (6–18 characters
 * preferred), L("+ Xem thêm ví dụ", "+ Show more examples") for more. Words in an example are clickable, each line has
 * pinyin, Vietnamese, 🔊 and a [Tatoeba] source tag (CC BY 2.0 FR).
 */

const FIRST = 3;
const STEP = 5;

function tatoebaUrl(e: ExampleSentence) {
  const num = e.id.replace(/^tatoeba:/, "");
  return /^\d+$/.test(num) ? `https://tatoeba.org/vi/sentences/show/${num}` : `https://tatoeba.org/vi/sentences/search?from=cmn&query=${encodeURIComponent(e.zh)}`;
}

function ExampleLine({ e, term }: { e: ExampleSentence; term: string }) {
  const open = usePopover((s) => s.open);
  const sentence = useMemo<ContentSentence>(() => {
    const tokens = annotateRaw(e.zh);
    return {
      id: e.id,
      contentId: "",
      seqIndex: 0,
      paragraphIndex: 0,
      rawText: e.zh,
      startChar: 0,
      endChar: e.zh.length,
      startMs: null,
      endMs: null,
      tokens,
      pinyinText: e.pinyin,
      viTranslation: e.vi,
    };
  }, [e]);
  const hit = e.zh.indexOf(term);
  return (
    <li className="px-2.5 py-1.5" data-testid="tatoeba-example">
      <div className="flex items-start gap-1.5">
        <p lang="zh-Hans" className="min-w-0 flex-1 font-zh-serif text-[15px] leading-snug text-charcoal">
          {sentence.tokens.map((t, i) => {
            const inTerm = hit >= 0 && t.start < hit + term.length && t.end > hit;
            return t.isHan ? (
              <button
                key={i}
                type="button"
                onClick={() => open({ sentence, token: t, tokenIndex: i, sourceTitle: "Tatoeba" })}
                className={cx("rounded-sm hover:bg-lavender/60", inTerm && "bg-blush text-rose-deep")}
                title={t.pinyin.join(" ")}
              >
                {t.text}
              </button>
            ) : (
              <span key={i}>{t.text}</span>
            );
          })}
        </p>
        <button
          type="button"
          onClick={() => void speakWord(e.zh)}
          aria-label={L("Nghe câu ví dụ", "Play example")}
          title={L("Nghe câu ví dụ", "Play example")}
          className="press mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-charcoal bg-lavender text-[9px] shadow-[1px_1px_0_#37343A]"
        >
          🔊
        </button>
      </div>
      <p lang="zh-Latn-pinyin" className="text-[11px] text-rose-deep/90">
        {e.pinyin}
      </p>
      <p className="vi-safe text-[12.5px] text-charcoal/80">{e.vi}</p>
      <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[9.5px] text-charcoal/45">
        <a href={tatoebaUrl(e)} target="_blank" rel="noreferrer" className="border border-charcoal/40 bg-paper px-1 font-bold text-charcoal/70 hover:bg-sage" title={L("Câu từ Tatoeba · CC BY 2.0 FR", "Sentence from Tatoeba · CC BY 2.0 FR")}>
          [Tatoeba]
        </a>
        {e.viFrom === "mt" && <span title={L("Tatoeba chỉ có bản tiếng Anh; bản tiếng Việt do máy dịch", "Tatoeba only had another language; this translation is machine-made")}>{L("dịch máy", "machine translated")}</span>}
      </p>
    </li>
  );
}

export function TatoebaExamples({ term }: { term: string }) {
  const [state, setState] = useState<{ term: string; list: ExampleSentence[]; live: boolean; loading: boolean; shown: number }>({ term: "", list: [], live: false, loading: true, shown: FIRST });
  const current = state.term === term ? state : { term, list: [], live: false, loading: true, shown: FIRST };

  useEffect(() => {
    let alive = true;
    void (async () => {
      const local = await bundledExamples(term);
      if (!alive) return;
      if (local.length >= FIRST) return setState({ term, list: local, live: false, loading: false, shown: FIRST });
      setState({ term, list: local, live: false, loading: true, shown: FIRST });
      const live = await liveExamples(term);
      if (alive) setState({ term, list: rankExamples(dedupeExamples([...local, ...live]), term), live: true, loading: false, shown: FIRST });
    })();
    return () => {
      alive = false;
    };
  }, [term]);

  const more = async () => {
    const shown = current.shown + STEP;
    if (shown <= current.list.length || current.live) return setState({ ...current, shown });
    setState({ ...current, loading: true });
    const live = await liveExamples(term);
    setState((s) => (s.term !== term ? s : { ...s, list: rankExamples(dedupeExamples([...s.list, ...live]), term), live: true, loading: false, shown }));
  };

  const visible = current.list.slice(0, current.shown);
  const canMore = current.list.length > current.shown || !current.live;
  if (!current.loading && !current.list.length && current.live) return null;

  return (
    <div className="border border-charcoal bg-cream" data-testid="tatoeba-examples">
      <p className="flex items-center justify-between border-b border-charcoal bg-lavender px-2 font-mono text-[10px] font-bold">
        <span>{L("VÍ DỤ TATOEBA", "TATOEBA EXAMPLES")}</span>
        {current.list.length > 0 && <span className="font-normal text-charcoal/60">{Math.min(current.shown, current.list.length)}/{current.list.length}{current.live ? "" : "+"}</span>}
      </p>
      {visible.length > 0 && (
        <ul className="divide-y divide-hairline/60">
          {visible.map((e) => (
            <ExampleLine key={e.id} e={e} term={term} />
          ))}
        </ul>
      )}
      {current.loading && !visible.length && <p className="px-2.5 py-1.5 font-mono text-[11px] text-charcoal/50">{L("Đang tìm ví dụ…", "Finding examples…")}</p>}
      {!current.loading && !visible.length && <p className="px-2.5 py-1.5 text-[12px] text-charcoal/55">{L("Chưa có câu ví dụ cho từ này.", "No example sentences for this word yet.")}</p>}
      {canMore && (visible.length > 0 || !current.live) && !(current.loading && !visible.length) && (
        <button type="button" onClick={() => void more()} disabled={current.loading} className="w-full border-t border-hairline px-2.5 py-1 text-left font-mono text-[11px] font-bold text-lavender-deep hover:bg-blush-soft hover:text-rose disabled:opacity-60">
          {current.loading ? L("Đang tải thêm…", "Loading more…") : L("+ Xem thêm ví dụ", "+ Show more examples")}
        </button>
      )}
    </div>
  );
}
