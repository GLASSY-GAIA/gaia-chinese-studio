"use client";
import { useEffect, useRef, useState } from "react";
import type HanziWriter from "hanzi-writer";
import { L } from "@/i18n/messages";
import { cachedStrokes, loadStrokes, type StrokeData } from "@/lib/dictionary/strokes";
import { cx } from "../ui/primitives";

/**
 * NÉT VIẾT: an 80×80 田字格 box with the stroke order of each character of the word.
 * ▶ Vẽ animates stroke 1 → N, ↻ replays at 1.25×, ✍ Tập viết lets the learner trace each stroke
 * (hanzi-writer quiz) with gentle per-stroke feedback. Stroke data: hanzi-writer-data (cached, see strokes.ts).
 */

const BOX = 80;
const INK = "#37343A";
const ROSE = "#D77992";

type Feedback = { kind: "ok" | "miss" | "done"; text: string } | null;

export function StrokeOrder({ word }: { word: string }) {
  const chars = [...new Set([...word].filter((c) => /\p{Script=Han}/u.test(c)))];
  const [idx, setIdx] = useState(0);
  const ch = chars[Math.min(idx, chars.length - 1)] ?? "";
  const host = useRef<HTMLDivElement>(null);
  const writer = useRef<HanziWriter | null>(null);
  const [data, setData] = useState<{ ch: string; d: StrokeData | null } | null>(() => (ch && cachedStrokes(ch) ? { ch, d: cachedStrokes(ch)! } : null));
  const [practice, setPractice] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  // A new word starts on its first character.
  useEffect(() => setIdx(0), [word]);

  useEffect(() => {
    if (!ch) return;
    let alive = true;
    const hit = cachedStrokes(ch);
    if (hit) setData({ ch, d: hit });
    else void loadStrokes(ch).then((d) => alive && setData({ ch, d }));
    return () => {
      alive = false;
    };
  }, [ch]);

  const ready = data?.ch === ch && data.d ? data.d : null;

  // Mount / swap the hanzi-writer instance once the stroke data is in memory.
  useEffect(() => {
    const el = host.current;
    if (!el || !ready) return;
    let alive = true;
    setPractice(false);
    setFeedback(null);
    void import("hanzi-writer").then(({ default: HW }) => {
      if (!alive) return;
      el.innerHTML = "";
      writer.current = HW.create(el, ch, {
        width: BOX,
        height: BOX,
        padding: 6,
        strokeColor: INK,
        radicalColor: ROSE,
        highlightColor: ROSE,
        outlineColor: "#E4DCE2",
        drawingColor: ROSE,
        drawingWidth: 5,
        strokeAnimationSpeed: 1,
        delayBetweenStrokes: 220,
        showCharacter: true,
        showOutline: true,
        charDataLoader: (c, onLoad) => {
          const d = cachedStrokes(c);
          if (d) onLoad(d);
          else void loadStrokes(c).then((x) => x && onLoad(x));
        },
      });
    });
    return () => {
      alive = false;
      writer.current?.cancelQuiz();
      writer.current = null;
    };
  }, [ready, ch]);

  if (!chars.length) return null;

  const animate = (speed: number) => {
    const w = writer.current;
    if (!w) return;
    if (practice) {
      w.cancelQuiz();
      setPractice(false);
      setFeedback(null);
    }
    // hanzi-writer has no public setter for the speed; its options object is read on each animation.
    const opts = (w as unknown as { _options?: { strokeAnimationSpeed: number } })._options;
    if (opts) opts.strokeAnimationSpeed = speed;
    void w.animateCharacter();
  };

  const togglePractice = () => {
    const w = writer.current;
    if (!w || !ready) return;
    if (practice) {
      w.cancelQuiz();
      void w.showCharacter();
      setPractice(false);
      setFeedback(null);
      return;
    }
    setPractice(true);
    setFeedback({ kind: "ok", text: L(`Vẽ nét 1/${ready.strokes.length}`, `Draw stroke 1/${ready.strokes.length}`) });
    void w.quiz({
      leniency: 1.25,
      showHintAfterMisses: 2,
      markStrokeCorrectAfterMisses: 4,
      onCorrectStroke: (s) =>
        setFeedback({ kind: "ok", text: s.strokesRemaining ? L(`✓ Đúng! Nét ${s.strokeNum + 2}/${ready.strokes.length}`, `✓ Nice! Stroke ${s.strokeNum + 2}/${ready.strokes.length}`) : L("✓ Đúng!", "✓ Nice!") }),
      onMistake: () => setFeedback({ kind: "miss", text: L("Gần đúng rồi, thử lại nét này", "Almost: try that stroke again") }),
      onComplete: ({ totalMistakes }) => {
        setFeedback({ kind: "done", text: totalMistakes ? L(`Xong! ${totalMistakes} lần sửa`, `Done! ${totalMistakes} retries`) : L("Hoàn hảo! ✦", "Perfect! ✦") });
        setPractice(false);
      },
    });
  };

  const btn = "press flex h-6 items-center justify-center gap-1 rounded-md border-[1.5px] border-charcoal px-1.5 text-[10.5px] font-bold shadow-[1px_1px_0_#37343A] disabled:opacity-40";

  return (
    <section className="border-[1.5px] border-charcoal bg-cream" data-testid="stroke-order" aria-label={L("Nét viết", "Stroke order")}>
      <header className="flex items-center gap-1.5 border-b-[1.5px] border-charcoal bg-sage px-2 py-0.5">
        <span className="font-mono text-[10px] font-bold">{L("NÉT VIẾT", "STROKE ORDER")}</span>
        {chars.length > 1 && (
          <span className="ml-auto flex gap-1" role="tablist" aria-label={L("Chọn chữ", "Pick a character")}>
            {chars.map((c, i) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={c === ch}
                onClick={() => setIdx(i)}
                lang="zh-Hans"
                className={cx("h-5 min-w-5 rounded-none border-[1.5px] border-charcoal px-1 font-zh-serif text-[12px] leading-none", c === ch ? "bg-rose text-cream" : "bg-paper hover:bg-blush-soft")}
              >
                {c}
              </button>
            ))}
          </span>
        )}
      </header>
      <div className="flex gap-2 p-2">
        <div className="relative box-content shrink-0 border-[1.5px] border-charcoal bg-[#FFFDF9]" style={{ width: BOX, height: BOX }}>
          {/* 田字格 guides */}
          <svg aria-hidden width={BOX} height={BOX} className="absolute inset-0" shapeRendering="crispEdges">
            <g stroke="#E3C9D2" strokeWidth="1" strokeDasharray="3 3">
              <line x1={BOX / 2} y1="0" x2={BOX / 2} y2={BOX} />
              <line x1="0" y1={BOX / 2} x2={BOX} y2={BOX / 2} />
              <line x1="0" y1="0" x2={BOX} y2={BOX} />
              <line x1={BOX} y1="0" x2="0" y2={BOX} />
            </g>
          </svg>
          <div ref={host} className={cx("absolute inset-0", practice && "cursor-crosshair")} data-testid="stroke-canvas" />
          {!ready && (
            <span lang="zh-Hans" className="absolute inset-0 flex items-center justify-center font-zh-serif text-[40px] text-charcoal/25">
              {ch}
            </span>
          )}
          {ready && (
            <span className="absolute -bottom-[1.5px] -right-[1.5px] border-[1.5px] border-charcoal bg-paper px-1 font-mono text-[9px] leading-tight" data-testid="stroke-count">
              {L(`${ready.strokes.length} nét`, `${ready.strokes.length} strokes`)}
            </span>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap gap-1">
            <button type="button" onClick={() => animate(1)} disabled={!ready} className={cx(btn, "bg-lavender")}>
              ▶ {L("Vẽ", "Animate")}
            </button>
            <button type="button" onClick={() => animate(1.25)} disabled={!ready} aria-label={L("Phát lại nhanh 1.25×", "Replay at 1.25×")} title={L("Phát lại 1.25×", "Replay 1.25×")} className={cx(btn, "bg-paper")}>
              ↻
            </button>
          </div>
          <button type="button" onClick={togglePractice} disabled={!ready} aria-pressed={practice} className={cx(btn, "self-start", practice ? "bg-rose text-cream" : "bg-paper")}>
            ✍ {practice ? L("Dừng tập", "Stop") : L("Tập viết", "Practice")}
          </button>
          <p className={cx("min-h-[14px] text-[10.5px] leading-tight", feedback?.kind === "miss" ? "text-rose-deep" : "text-charcoal/65")} role="status">
            {feedback?.text ?? (data?.ch === ch && !data.d ? L("Chưa có dữ liệu nét cho chữ này.", "No stroke data for this character.") : "")}
          </p>
        </div>
      </div>
    </section>
  );
}
