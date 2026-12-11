"use client";
import { EDITION } from "@/config/appEdition";
import { L } from "@/i18n/messages";
import { useEffect, useMemo, useState } from "react";
import type { ExampleSentence } from "@/lib/dictionary/examples";
import { bundledExamples, characterExamples, liveExamples, liveExamplesWithin } from "@/lib/dictionary/examples-client";
import { dedupeExamples, rankExamples } from "@/lib/dictionary/examples";
import { annotateRaw } from "@/lib/nlp/ensure";
import { speakWord } from "@/lib/services/speak-word";
import { usePopover } from "@/lib/state/popover";
import type { ContentSentence } from "@/lib/types/domain";
import { activeWorkspace, isRtl, WORKSPACE_LABEL } from "@/lib/workspace/workspace";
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
  return /^\d+$/.test(num) ? `https://tatoeba.org/vi/sentences/show/${num}` : `https://tatoeba.org/vi/sentences/search?from=${EDITION.tatoeba}&query=${encodeURIComponent(e.zh)}`;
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
    <li className="p-2" data-testid="tatoeba-example">
      <div className="flex items-start gap-1.5">
        <p lang="zh-Hans" className="min-w-0 flex-1 font-zh-serif text-[13px] leading-snug text-charcoal">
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
      <p lang="zh-Latn-pinyin" className="text-[10.5px] text-rose-deep/90">
        {e.pinyin}
      </p>
      <ExampleTranslation e={e} />
      <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[9.5px] text-charcoal/45">
        <a href={tatoebaUrl(e)} target="_blank" rel="noreferrer" className="border border-charcoal/40 bg-paper px-1 font-bold text-charcoal/70 hover:bg-sage" title={L("Câu từ Tatoeba · CC BY 2.0 FR", "Sentence from Tatoeba · CC BY 2.0 FR")}>
          [Tatoeba]
        </a>
      </p>
    </li>
  );
}

/**
 * The translation line, always in the workspace language. A machine translation (Tatoeba only had
 * English) carries the workspace's code — VI, JA, KO, AR… — which opens the original English on click.
 */
function ExampleTranslation({ e }: { e: ExampleSentence }) {
  const [peek, setPeek] = useState(false);
  const ws = activeWorkspace();
  const label = WORKSPACE_LABEL[ws];
  const dir = isRtl(ws) ? "rtl" : undefined;
  if (!e.vi) return null;
  if (e.viFrom !== "mt") {
    return (
      <p dir={dir} lang={label.lang} className="vi-safe text-[11.5px] leading-snug text-charcoal/80" data-testid="example-translation">
        {e.vi}
      </p>
    );
  }
  const pivotLang = (e.pivot?.lang ?? "en").toUpperCase();
  return (
    <div className="text-[11.5px] leading-snug text-charcoal/80" data-testid="example-translation" data-tx="translated">
      <p dir={dir} lang={label.lang} className="vi-safe flex items-start gap-1">
        <button
          type="button"
          onClick={() => setPeek((v) => !v)}
          aria-pressed={peek}
          disabled={!e.pivot}
          className="shrink-0 border border-charcoal/40 bg-cream px-1 font-mono text-[9px] font-bold uppercase text-charcoal/70 hover:bg-lavender disabled:hover:bg-cream"
          title={e.pivot ? L(`Máy dịch sang ${label.short} · bấm để xem bản ${pivotLang} gốc của Tatoeba`, `Machine-translated into ${label.short} · click to see Tatoeba's original ${pivotLang}`) : L(`Máy dịch sang ${label.short}`, `Machine-translated into ${label.short}`)}
          data-testid="example-lang-badge"
        >
          {label.short}
        </button>
        <span>{e.vi}</span>
      </p>
      {peek && e.pivot && (
        <p dir="ltr" lang={e.pivot.lang} className="mt-0.5 flex items-start gap-1 text-[10.5px] text-charcoal/55" data-testid="example-pivot">
          <span className="shrink-0 border border-charcoal/30 bg-paper px-1 font-mono text-[9px] font-bold">{pivotLang}</span>
          <span>{e.pivot.text}</span>
        </p>
      )}
    </div>
  );
}

type State = { term: string; list: ExampleSentence[]; live: boolean; loading: boolean; shown: number; chars: string[] | null };

export function TatoebaExamples({ term }: { term: string }) {
  const fresh = (t: string): State => ({ term: t, list: [], live: false, loading: true, shown: FIRST, chars: null });
  const [state, setState] = useState<State>(fresh(""));
  const current = state.term === term ? state : fresh(term);

  // Runs alongside the dictionary lookup (never awaited by it): bundled shard → live route (2.5 s) → per-character.
  useEffect(() => {
    let alive = true;
    const set = (s: Partial<State>) => alive && setState((p) => ({ ...(p.term === term ? p : fresh(term)), ...s }));
    void (async () => {
      const local = await bundledExamples(term);
      if (!alive) return;
      if (local.length >= FIRST) return set({ list: local, loading: false });
      set({ list: local, loading: true });
      const settle = (live: ExampleSentence[]) => set({ list: rankExamples(dedupeExamples([...local, ...live]), term), live: true, loading: false, chars: null });
      const quick = await liveExamplesWithin(term);
      if (!alive) return;
      if (quick) settle(quick);
      // Too slow: show what we have now; the late answer still fills in when it lands.
      else void liveExamples(term).then((l) => alive && l.length && settle(l));
      if ((quick?.length ?? 0) + local.length > 0) return;
      const byChar = await characterExamples(term);
      if (!alive) return;
      if (byChar.length) set({ list: byChar, chars: [...new Set(byChar.flatMap((e) => [...term].filter((c) => e.zh.includes(c))))], live: true, loading: false });
      else set({ loading: false, live: true });
    })();
    return () => {
      alive = false;
    };
  }, [term]); // eslint-disable-line react-hooks/exhaustive-deps

  const more = async () => {
    const shown = current.shown + STEP;
    if (shown <= current.list.length || current.live) return setState({ ...current, shown });
    setState({ ...current, loading: true });
    const live = await liveExamples(term);
    setState((s) => (s.term !== term ? s : { ...s, list: rankExamples(dedupeExamples([...s.list, ...live]), term), live: true, loading: false, shown }));
  };

  const visible = current.list.slice(0, current.shown);
  const canMore = current.list.length > current.shown || !current.live;

  return (
    <div className="border border-charcoal bg-cream" data-testid="tatoeba-examples">
      <p className="flex items-center justify-between border-b border-charcoal bg-lavender px-2 font-mono text-[10px] font-bold">
        <span>{L("VÍ DỤ TATOEBA", "TATOEBA EXAMPLES")}</span>
        {current.list.length > 0 && <span className="font-normal text-charcoal/60">{Math.min(current.shown, current.list.length)}/{current.list.length}{current.live ? "" : "+"}</span>}
      </p>
      {current.chars && (
        <p className="border-b border-hairline px-2 py-1 text-[10.5px] text-charcoal/60" data-testid="tatoeba-char-note">
          {L(`Ví dụ chứa chữ ${current.chars.map((c) => `"${c}"`).join(" / ")}`, `Examples with ${current.chars.map((c) => `"${c}"`).join(" / ")}`)}
        </p>
      )}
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
