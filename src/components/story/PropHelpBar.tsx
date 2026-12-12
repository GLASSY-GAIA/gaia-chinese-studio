"use client";
import { useEffect, useRef, useState } from "react";
import { L } from "@/i18n/messages";
import { speakWord } from "@/lib/services/speak-word";
import { storyLabel } from "@/lib/story/storyText";
import type { InteractivePropConfig, PropSelection } from "@/types/story";
import { cx } from "../ui/primitives";
import { propHelp } from "./propHelp";
import { pill, primaryPill, softCard } from "./storyUi";

/** Seconds on a widget before the hints open by themselves and the answer unlocks. */
export const PROP_STUCK_SECONDS = 40;
/** Taps inside the scene without finishing before the answer unlocks (a few wrong tries). */
export const PROP_STUCK_TAPS = 8;

/**
 * The fallback under every story widget, so the story never blocks on one (like the 3-fail rule for
 * speaking): 💡 hints that go one step further each time, the worked answer once the learner has read
 * the hints, tried a few times or sat still for a while, and a skip that carries the story on with
 * that answer. Mount it with a key per event so it starts fresh on each widget.
 */
export function PropHelpBar({ config, onAnswer }: { config: InteractivePropConfig; onAnswer(sel: PropSelection): void }) {
  const help = propHelp(config);
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [stuck, setStuck] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const taps = useRef(0);

  // Idle for a while: open the first hint by itself and unlock the answer.
  useEffect(() => {
    const id = setTimeout(() => {
      setStuck(true);
      setShown((n) => Math.max(n, 1));
      setOpen(true);
    }, PROP_STUCK_SECONDS * 1000);
    return () => clearTimeout(id);
  }, []);
  // Many taps without finishing: the learner is trying and missing, so the answer unlocks.
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (root.current?.contains(e.target as Node)) return;
      taps.current += 1;
      if (taps.current >= PROP_STUCK_TAPS) setStuck(true);
    };
    document.addEventListener("pointerdown", onDown, true);
    return () => document.removeEventListener("pointerdown", onDown, true);
  }, []);

  const total = help.hints.length;
  const canAnswer = Boolean(help.answer) && (stuck || shown >= total);
  const nextHint = () => {
    setOpen(true);
    setShown((n) => Math.min(total, n + 1));
  };
  const answerText = help.answer ? storyLabel(help.answer.byLang) : null;

  return (
    <div ref={root} className="relative flex min-w-0 flex-1 items-center gap-2" data-testid="prop-help" data-stuck={stuck || undefined}>
      <span className="min-w-0 flex-1 text-[13px] leading-snug text-charcoal/70" data-testid="prop-hint">
        ◆ {storyLabel(config.promptLabelByLang)}
      </span>
      {total > 0 && (
        <button
          type="button"
          onClick={() => (open && shown > 0 ? setOpen(false) : nextHint())}
          aria-expanded={open}
          className={cx(pill, "h-8 shrink-0 px-2.5 text-[12.5px]", stuck && !open && "animate-pulse ring-2 ring-[#E2A33A]")}
          data-testid="prop-help-toggle"
          title={L("Bí rồi? Xem gợi ý từng bước", "Stuck? Get a step-by-step hint")}
        >
          💡 {L("Gợi ý", "Hint")}
          {shown > 0 && <span className="font-mono text-[11px] text-charcoal/60">{shown}/{total}</span>}
        </button>
      )}
      {help.answer && (
        <button
          type="button"
          onClick={() => help.answer && onAnswer(help.answer)}
          className={cx(pill, "h-8 shrink-0 px-2.5 text-[12px]")}
          data-testid="prop-skip"
          title={L("Bỏ qua bước này, câu chuyện tiếp tục với đáp án đúng", "Skip this step: the story carries on with the right answer")}
        >
          {L("Bỏ qua", "Skip")} ›
        </button>
      )}

      {open && shown > 0 && (
        <div className={cx(softCard, "absolute bottom-full right-0 z-30 mb-2 w-[min(92vw,440px)] space-y-1.5 px-3 py-2 text-[13px]")} role="dialog" aria-label={L("Gợi ý", "Hints")} data-testid="prop-help-panel">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold">💡 {L("Gợi ý từng bước", "Step-by-step hints")}</span>
            <button type="button" onClick={() => setOpen(false)} className="px-1 text-[13px] text-charcoal/60" aria-label={L("Đóng", "Close")} data-testid="prop-help-close">✕</button>
          </div>
          <ol className="space-y-1">
            {help.hints.slice(0, shown).map((h, i) => (
              <li key={i} className="flex gap-1.5 leading-snug" data-testid="prop-help-hint">
                <span className="shrink-0 font-mono text-[11.5px] text-charcoal/55">{i + 1}.</span>
                <span>{h}</span>
              </li>
            ))}
          </ol>
          {reveal && help.answer ? (
            <div className="space-y-1.5 border-t-[1.5px] border-dashed border-charcoal/30 pt-1.5" data-testid="prop-help-answer">
              <button type="button" onClick={() => void speakWord(help.answer!.zh)} className="block text-left" title={L("Nghe", "Listen")}>
                <span lang="zh-Hans" className="font-zh text-[14.5px] font-bold">✓ {help.answer.zh}</span>
                {answerText && answerText !== help.answer.zh && <span className="block text-[12px] text-charcoal/65">{answerText}</span>}
              </button>
              <button type="button" onClick={() => onAnswer(help.answer!)} className={cx(primaryPill, "h-8 w-full text-[12.5px]")} data-testid="prop-help-use">
                {L("Dùng đáp án này và tiếp tục", "Use this answer and continue")} →
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-end gap-1.5 pt-0.5">
              {shown < total && (
                <button type="button" onClick={nextHint} className={cx(pill, "h-8 px-2.5 text-[12px]")} data-testid="prop-help-next">
                  {L("Gợi ý tiếp", "Next hint")} ({shown + 1}/{total})
                </button>
              )}
              {canAnswer && (
                <button type="button" onClick={() => setReveal(true)} className={cx(pill, "h-8 px-2.5 text-[12px]")} data-testid="prop-help-reveal">
                  👀 {L("Xem đáp án", "Show the answer")}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
