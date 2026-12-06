"use client";
import { useEffect, useRef, useState } from "react";
import { usePlayer } from "@/lib/state/player";
import { targetFor, useRecorder } from "@/lib/state/recorder";
import { useSaved } from "@/lib/state/saved";
import { cx, IconButton, Kbd, Meter } from "../ui/primitives";

/** Live input-level waveform: a rolling strip of square bars fed by the recorder meter. */
function LevelWave({ active }: { active: boolean }) {
  const level = useRecorder((s) => s.level);
  const [bars, setBars] = useState<number[]>(() => Array(14).fill(0));
  const last = useRef(0);
  useEffect(() => {
    if (!active) return;
    const now = performance.now();
    if (now - last.current < 60) return;
    last.current = now;
    setBars((b) => [...b.slice(1), level]);
  }, [level, active]);
  return (
    <span className="flex h-5 items-center gap-[2px]" aria-hidden>
      {bars.map((v, i) => (
        <span key={i} className="w-[3px] bg-cream" style={{ height: `${Math.max(2, Math.min(20, (active ? v : 0) * 26 + 2))}px` }} />
      ))}
    </span>
  );
}

/** Sticky bottom transport: ⏮ ▶/❚❚ [🎙 Luyện nói M] ⏭ ↻ — the mic is the hero. */
export function PlayerBar() {
  const p = usePlayer();
  const sentence = p.sentences[p.active];
  const saved = useSaved((s) => (sentence ? Boolean(s.bySentence[sentence.id]) : false));
  const toggleSave = useSaved((s) => s.toggleSentence);
  const recording = useRecorder((s) => s.recording);
  const toggleRec = useRecorder((s) => s.toggle);
  if (!p.content) return null;
  const total = p.content.sentenceCount || p.sentences.length;
  const pct = total ? ((p.active + 1) / total) * 100 : 0;

  return (
    <div className="sticky bottom-16 z-20 mt-6 md:bottom-4">
      <div className="mx-auto border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]">
        <div className="titlebar bg-lavender">
          <span className="flex-1 tabular-nums">TRÌNH PHÁT · Câu {p.active + 1}/{total}</span>
          <span className="font-mono text-[10px] tracking-normal">{p.mode === "article" ? "Cả bài" : p.mode === "paragraph" ? "Cả đoạn" : "Một câu"}</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 px-3 py-2.5">
          <IconButton label="Lưu câu (S)" active={saved} onClick={() => sentence && void toggleSave(sentence, p.content?.title ?? null)}>
            {saved ? "♥" : "♡"}
          </IconButton>
          <IconButton label="Câu trước (A / ←)" onClick={p.prev}>
            ⏮
          </IconButton>
          <button
            type="button"
            onClick={() => void p.toggle()}
            aria-label={p.playing ? "Tạm dừng (Space)" : "Nghe (Space)"}
            className="press flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-charcoal bg-lavender text-base text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-blush"
          >
            {p.loading ? <span className="animate-blink">…</span> : p.playing ? "❚❚" : "▶"}
          </button>

          {/* HERO: speaking practice */}
          <button
            type="button"
            onClick={() => void toggleRec(sentence ? targetFor(sentence) : null)}
            aria-pressed={recording}
            aria-label={recording ? "Dừng ghi âm (M)" : "Luyện nói câu này (M)"}
            className={cx(
              "press mx-1 flex h-12 min-w-[184px] items-center justify-center gap-2 rounded-full border-2 border-charcoal px-5 text-[15px] font-extrabold text-cream shadow-[3px_3px_0_#37343A]",
              recording ? "animate-pulse-rec bg-rose-deep" : "bg-rose hover:bg-rose-deep",
            )}
          >
            <span aria-hidden className="text-lg">🎙</span>
            {recording ? <LevelWave active /> : "Luyện nói"}
            <Kbd className="border-cream text-cream">M</Kbd>
          </button>

          <IconButton label="Câu tiếp (D / →)" onClick={p.next}>
            ⏭
          </IconButton>
          <IconButton label="Lặp lại câu (R)" onClick={() => void p.repeatSentence()}>
            ↻
          </IconButton>
          <IconButton label="Lặp lại đoạn" onClick={() => void p.repeatParagraph()}>
            ¶
          </IconButton>
          <IconButton label="Vòng lặp câu" active={p.loopSentence} onClick={() => p.setLoop(!p.loopSentence)}>
            🔁
          </IconButton>
        </div>
        <Meter value={pct} className="h-1.5 border-x-0 border-b-0" color="bg-rose" />
      </div>
    </div>
  );
}
