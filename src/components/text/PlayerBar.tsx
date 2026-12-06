"use client";
import { usePlayer } from "@/lib/state/player";
import { useRecorder } from "@/lib/state/recorder";
import { useSaved } from "@/lib/state/saved";
import { cx, IconButton } from "../ui/primitives";

/** Sticky book-podcast transport. */
export function PlayerBar() {
  const p = usePlayer();
  const sentence = p.sentences[p.active];
  const saved = useSaved((s) => (sentence ? Boolean(s.bySentence[sentence.id]) : false));
  const toggleSave = useSaved((s) => s.toggleSentence);
  const recording = useRecorder((s) => s.recording);
  const toggleRec = useRecorder((s) => s.toggle);
  const lastTake = useRecorder((s) => s.lastTake);
  if (!p.content) return null;
  const total = p.content.sentenceCount || p.sentences.length;
  const pct = total ? ((p.active + 1) / total) * 100 : 0;

  return (
    <div className="sticky bottom-16 z-20 mt-6 md:bottom-4">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-1 rounded-full border border-charcoal/10 bg-white/95 px-3 py-2 shadow-[var(--shadow-pop)] backdrop-blur">
        <IconButton label="Câu trước (←)" onClick={p.prev}>
          ⏮
        </IconButton>
        <button
          onClick={() => void p.toggle()}
          aria-label={p.playing ? "Tạm dừng (Space)" : "Phát (Space)"}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-rose text-lg text-white shadow hover:bg-rose-deep"
        >
          {p.loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : p.playing ? "❚❚" : "▶"}
        </button>
        <IconButton label="Câu sau (→)" onClick={p.next}>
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

        <div className="mx-2 hidden min-w-24 flex-1 flex-col gap-1 sm:flex">
          <div className="flex justify-between text-[10px] text-charcoal/50">
            <span>
              Câu {p.active + 1} / {total}
            </span>
            <span>{p.mode === "article" ? "Cả bài" : p.mode === "paragraph" ? "Đoạn" : "Một câu"}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-cream-deep">
            <div className="h-full rounded-full bg-rose transition-[width]" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <IconButton label="Lưu câu (S)" active={saved} onClick={() => sentence && void toggleSave(sentence, p.content?.title ?? null)}>
          {saved ? "♥" : "♡"}
        </IconButton>
        <IconButton
          label="Ghi âm luyện nói (M)"
          active={recording}
          className={cx(recording && "animate-pulse-rec")}
          onClick={() => void toggleRec(sentence ?? null)}
        >
          🎙
        </IconButton>
        {lastTake && !lastTake.sentenceId && !recording && (
          <audio src={lastTake.url} controls className="h-8 w-40" aria-label="Bản ghi gần nhất" />
        )}
      </div>
    </div>
  );
}
