"use client";
import { decompose } from "@/lib/lang/ko/hangul";
import { EDITION } from "@/config/appEdition";
import { useEffect, useRef, useState } from "react";
import { L } from "@/i18n/messages";
import { STROKE_CHAR, cachedStrokes, loadStrokes, type StrokeData } from "@/lib/dictionary/strokes";
import { cx } from "../ui/primitives";

/**
 * NÉT VIẾT: an 80×80 田字格 box with the stroke order of each character of the word.
 * ▶ Vẽ animates stroke 1 → N, ↻ replays at 1.25×, ✍ Tập viết lets the learner trace each stroke
 * with gentle per-stroke feedback. Strokes are drawn only from the `medians` centre lines at one
 * uniform pen width (never the calligraphic `strokes` outlines, which looked like ink blobs at
 * this size). Stroke data: hanzi-writer-data (cached, see strokes.ts).
 */

const BOX = 80;
const GUIDE = "#DFD9E2";
const INK = "#37343A";
const ROSE = EDITION.palette.mid;
/** Uniform pen width in the 1024 data grid: ≈4.8px in the 80px box. */
const PEN = 62;
/** Data-grid units drawn per millisecond at 1× (a long stroke takes ~0.4s). */
const DRAW_RATE = 1.6;
const GAP_MS = 180;

type Feedback = { kind: "ok" | "miss" | "done"; text: string } | null;
type Pt = [number, number];

/** "M x0 y0 L x1 y1 …" for a median polyline (data coordinates, y up). */
export const medianPath = (m: number[][]) => m.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");

const polyLength = (m: number[][]) => m.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - m[i][0], p[1] - m[i][1]), 0);

function distToSegment(p: Pt, a: number[], b: number[]) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l2 = dx * dx + dy * dy;
  const t = l2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2)) : 0;
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
}
const distToPoly = (p: Pt, m: number[][]) => (m.length < 2 ? Math.hypot(p[0] - m[0][0], p[1] - m[0][1]) : Math.min(...m.slice(1).map((b, i) => distToSegment(p, m[i], b))));

/**
 * Does a traced stroke match the expected median? Starts near its start, ends near its end,
 * stays close to it on average and runs in the same direction. Lenient: learners trace with a mouse.
 */
export function strokeMatches(drawn: Pt[], median: number[][], leniency = 1): boolean {
  if (drawn.length < 2 || median.length < 1) return false;
  const len = polyLength(median);
  const tol = (110 + Math.min(len, 600) * 0.15) * leniency;
  const start = median[0];
  const end = median[median.length - 1];
  const a = drawn[0];
  const b = drawn[drawn.length - 1];
  if (Math.hypot(a[0] - start[0], a[1] - start[1]) > tol * 1.6) return false;
  if (Math.hypot(b[0] - end[0], b[1] - end[1]) > tol * 1.6) return false;
  const avg = drawn.reduce((n, p) => n + distToPoly(p, median), 0) / drawn.length;
  if (avg > tol) return false;
  // Same direction (dots and hooks are short: skip the check below ~60 units).
  if (len > 60) {
    const ex = [end[0] - start[0], end[1] - start[1]];
    const dr = [b[0] - a[0], b[1] - a[1]];
    if (ex[0] * dr[0] + ex[1] * dr[1] < 0) return false;
  }
  const drawnLen = polyLength(drawn);
  return drawnLen > len * 0.35 || len < 80;
}

/** A median as an SVG path in the flipped data grid. `progress` 0..1 draws part of it. */
function Stroke({ m, color, progress = 1 }: { m: number[][]; color: string; progress?: number }) {
  return (
    <path
      d={medianPath(m)}
      fill="none"
      stroke={color}
      strokeWidth={PEN}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={progress < 1 ? "1 1" : undefined}
      strokeDashoffset={progress < 1 ? 1 - progress : undefined}
    />
  );
}

export function StrokeOrder({ word }: { word: string }) {
  const chars = [...new Set([...word].filter((c) => STROKE_CHAR.test(c)))];
  const [idx, setIdx] = useState(0);
  const ch = chars[Math.min(idx, chars.length - 1)] ?? "";
  const [data, setData] = useState<{ ch: string; d: StrokeData | null } | null>(() => (ch && cachedStrokes(ch) ? { ch, d: cachedStrokes(ch)! } : null));
  const [practice, setPractice] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  // done = strokes drawn in ink; active = the stroke being drawn (rose) and how far along it is.
  const [done, setDone] = useState<number | null>(null);
  const [active, setActive] = useState<{ i: number; p: number } | null>(null);
  const [trace, setTrace] = useState<Pt[] | null>(null);
  const misses = useRef(0);
  const mistakesTotal = useRef(0);
  const raf = useRef(0);
  const svg = useRef<SVGSVGElement>(null);

  // A new word starts on its first character (adjusted during render, not in an effect).
  const [idxWord, setIdxWord] = useState(word);
  if (idxWord !== word) {
    setIdxWord(word);
    setIdx(0);
  }

  // Cached strokes are read during render; only a cache miss loads asynchronously.
  const cached = ch ? cachedStrokes(ch) : null;
  useEffect(() => {
    if (!ch || cachedStrokes(ch)) return;
    let alive = true;
    void loadStrokes(ch).then((d) => alive && setData({ ch, d }));
    return () => {
      alive = false;
    };
  }, [ch]);

  const ready = cached ?? (data?.ch === ch && data.d ? data.d : null);
  const total = ready?.medians.length ?? 0;

  const stop = () => cancelAnimationFrame(raf.current);
  // Switching character: show it whole, leave practice.
  const resetKey = `${ch}|${ready ? 1 : 0}`;
  const [seenKey, setSeenKey] = useState(resetKey);
  if (seenKey !== resetKey) {
    setSeenKey(resetKey);
    setDone(null);
    setActive(null);
    setTrace(null);
    setPractice(false);
    setFeedback(null);
  }
  useEffect(() => {
    stop();
    return stop;
  }, [ch, ready]);

  if (!chars.length) return null;

  /** Draw strokes from..total-1 one after another (or just one when `only`), then call `after`. */
  const play = (from: number, speed: number, opts: { only?: boolean; after?: () => void } = {}) => {
    if (!ready) return;
    stop();
    let i = from;
    let t0 = performance.now();
    let waitUntil = 0;
    const last = opts.only ? from : total - 1;
    const tick = (now: number) => {
      if (waitUntil) {
        if (now < waitUntil) return void (raf.current = requestAnimationFrame(tick));
        waitUntil = 0;
        t0 = now;
      }
      const dur = Math.max(160, polyLength(ready.medians[i]) / (DRAW_RATE * speed));
      const p = Math.min(1, (now - t0) / dur);
      setActive({ i, p });
      if (p >= 1) {
        setDone(i + 1);
        if (i >= last) {
          setActive(null);
          opts.after?.();
          return;
        }
        i++;
        waitUntil = now + GAP_MS / speed;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const animate = (speed: number) => {
    if (!ready) return;
    setPractice(false);
    setFeedback(null);
    setTrace(null);
    setDone(0);
    play(0, speed);
  };

  const togglePractice = () => {
    if (!ready) return;
    stop();
    setActive(null);
    setTrace(null);
    if (practice) {
      setPractice(false);
      setDone(null);
      setFeedback(null);
      return;
    }
    misses.current = 0;
    mistakesTotal.current = 0;
    setPractice(true);
    setDone(0);
    setFeedback({ kind: "ok", text: L(`Vẽ nét 1/${total}`, `Draw stroke 1/${total}`) });
  };

  /** Pointer position in the data grid (x right, y up, baseline 900). */
  const toData = (e: React.PointerEvent): Pt | null => {
    const el = svg.current;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 1024, 900 - ((e.clientY - r.top) / r.height) * 1024];
  };

  const accept = (n: number) => {
    misses.current = 0;
    play(n, 2.2, {
      only: true,
      after: () => {
        if (n + 1 >= total) {
          const m = mistakesTotal.current;
          setFeedback({ kind: "done", text: m ? L(`Xong! ${m} lần sửa`, `Done! ${m} retries`) : L("Hoàn hảo! ✦", "Perfect! ✦") });
          setPractice(false);
        } else setFeedback({ kind: "ok", text: L(`✓ Đúng! Nét ${n + 2}/${total}`, `✓ Nice! Stroke ${n + 2}/${total}`) });
      },
    });
  };

  const onUp = () => {
    if (!practice || !ready || !trace) return;
    const n = done ?? 0;
    const drawn = trace;
    setTrace(null);
    if (n >= total) return;
    if (strokeMatches(drawn, ready.medians[n], 1.25)) return accept(n);
    misses.current++;
    mistakesTotal.current++;
    if (misses.current >= 4) return accept(n);
    setFeedback({ kind: "miss", text: L("Gần đúng rồi, thử lại nét này", "Almost: try that stroke again") });
    // Hint after two misses: draw the expected stroke in rose, then hide it again.
    if (misses.current >= 2) play(n, 2, { only: true, after: () => setDone(n) });
  };

  const showAll = done === null;
  const inked = showAll ? total : done;

  const btn = "press flex h-6 items-center justify-center gap-1 rounded-md border-[1.5px] border-charcoal px-1.5 text-[10.5px] font-bold shadow-[1px_1px_0_#37343A] disabled:opacity-40";

  return (
    <section dir="ltr" className="border-[1.5px] border-charcoal bg-cream" data-testid="stroke-order" aria-label={L("Nét viết", "Stroke order")}>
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
                lang={EDITION.htmlLang}
                className={cx("h-5 min-w-5 rounded-none border-[1.5px] border-charcoal px-1 font-zh-serif text-[12px] leading-none", c === ch ? "bg-accent text-on-accent" : "bg-paper hover:bg-blush-soft")}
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
          {ready ? (
            <svg
              ref={svg}
              viewBox="0 0 1024 1024"
              width={BOX}
              height={BOX}
              className={cx("absolute inset-0 touch-none", practice && "cursor-crosshair")}
              data-testid="stroke-canvas"
              onPointerDown={(e) => {
                if (!practice || active) return;
                (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
                const p = toData(e);
                if (p) setTrace([p]);
              }}
              onPointerMove={(e) => {
                if (!trace) return;
                const p = toData(e);
                if (p) setTrace((t) => (t ? [...t, p] : t));
              }}
              onPointerUp={onUp}
              onPointerCancel={() => setTrace(null)}
            >
              <g transform="translate(0, 900) scale(1, -1)">
                {ready.medians.map((m, i) => (
                  <Stroke key={`g${i}`} m={m} color={GUIDE} />
                ))}
                {ready.medians.slice(0, inked).map((m, i) => (
                  <Stroke key={`i${i}`} m={m} color={INK} />
                ))}
                {active && <Stroke m={ready.medians[active.i]} color={ROSE} progress={active.p} />}
                {trace && trace.length > 1 && <Stroke m={trace} color={ROSE} />}
              </g>
            </svg>
          ) : (
            <span lang={EDITION.htmlLang} className="absolute inset-0 flex items-center justify-center font-zh-serif text-[40px] text-charcoal/25">
              {ch}
            </span>
          )}
          {ready && (
            <span className="absolute -bottom-[1.5px] -right-[1.5px] border-[1.5px] border-charcoal bg-paper px-1 font-mono text-[9px] leading-tight" data-testid="stroke-count">
              {L(`${total} nét`, `${total} strokes`)}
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
          <button type="button" onClick={togglePractice} disabled={!ready} aria-pressed={practice} className={cx(btn, "self-start", practice ? "bg-accent text-on-accent" : "bg-paper")}>
            ✍ {practice ? L("Dừng tập", "Stop") : L("Tập viết", "Practice")}
          </button>
          {EDITION.target === "ko" && <JamoParts ch={ch} />}
          <p className={cx("min-h-[14px] text-[10.5px] leading-tight", feedback?.kind === "miss" ? "text-rose-deep" : "text-charcoal/65")} role="status">
            {feedback?.text ?? (data?.ch === ch && !data.d ? L("Chưa có dữ liệu nét cho chữ này.", "No stroke data for this character.") : "")}
          </p>
        </div>
      </div>
    </section>
  );
}

/** Korean: the syllable's blocks — 초성 (initial) · 중성 (vowel) · 종성 (final). */
function JamoParts({ ch }: { ch: string }) {
  const j = decompose(ch);
  if (!j) return null;
  const cell = (label: string, sub: string, v: string) => (
    <span className="flex flex-col items-center border-[1.5px] border-charcoal bg-paper px-1 leading-tight" title={sub}>
      <span lang="ko" className="font-zh-serif text-[15px]">{v || "∅"}</span>
      <span className="font-mono text-[8.5px] text-charcoal/65">{label}</span>
    </span>
  );
  return (
    <div className="flex items-stretch gap-1" data-testid="jamo-parts" aria-label={L("Cấu tạo âm tiết", "Syllable blocks")}>
      {cell("초성", L("Phụ âm đầu", "Initial consonant"), j.cho)}
      {cell("중성", L("Nguyên âm", "Vowel"), j.jung)}
      {cell("종성", L("Phụ âm cuối", "Final consonant"), j.jong)}
    </div>
  );
}
