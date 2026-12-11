"use client";
import { MicNotice } from "../speaking/MicNotice";
import { L } from "@/i18n/messages";
import { useMemo } from "react";
import { playerUnit, usePlayer } from "@/lib/state/player";
import { mergedLineOffsets } from "@/lib/video/merge";
import { targetFor, useRecorder } from "@/lib/state/recorder";
import { savedFor, useSaved } from "@/lib/state/saved";
import { useSpeaking } from "@/lib/state/speaking";
import { InteractiveChineseSentence } from "../sentence/InteractiveChineseSentence";
import { SpeakingResultCard } from "../speaking/SpeakingResultCard";
import { EdgeControls } from "../ui/ChunkEdge";
import { PixelMeter, RecElapsed } from "../speaking/RecordingTimer";
import { cx, IconButton, Kbd, Meter } from "../ui/primitives";
import { PixelIcon } from "../ui/PixelIcon";

/**
 * Sticky bottom transport: the active sentence (or merged chunk) with +/− on both edges, then
 * ⏮ ▶/❚❚ [🎙 Luyện nói G] ⏭ ↻ — the mic is the hero. ▶, 🎙 and ♥ act on the whole chunk.
 */
export function PlayerBar() {
  const p = usePlayer();
  const sentence = useMemo(() => playerUnit({ sentences: p.sentences, active: p.active, range: p.range }), [p.sentences, p.active, p.range]);
  const first = p.range?.start ?? p.active;
  const last = p.range?.end ?? p.active;
  const merged = p.range !== null;
  const saved = useSaved((s) => (sentence ? Boolean(savedFor(s, sentence)) : false));
  // A merged chunk has no row of its own, so its speaking result shows here.
  const practice = useSpeaking((s) => (merged && sentence ? s.byKey[sentence.id] : undefined));
  const dismissPractice = useSpeaking((s) => s.dismiss);
  const toggleSave = useSaved((s) => s.toggleSentence);
  const recording = useRecorder((s) => s.recording);
  const toggleRec = useRecorder((s) => s.toggle);
  // The same spoken word as the reader row, shifted into the merged chunk's text when lines are merged.
  const lineOffsets = useMemo(() => (p.range ? mergedLineOffsets(p.sentences.slice(p.range.start, p.range.end + 1)) : [0]), [p.sentences, p.range]);
  const chunkChar = p.speakingChar < 0 ? -1 : p.speakingChar + (lineOffsets[p.active - first] ?? 0);
  if (!p.content) return null;
  const total = p.content.sentenceCount || p.sentences.length;
  const pct = total ? ((p.active + 1) / total) * 100 : 0;

  return (
    <div className="sticky bottom-16 z-20 mt-4 w-full shrink-0 md:static md:mt-auto">
      <div className="border-x-[1.5px] border-b-0 border-t-2 border-charcoal bg-paper">
        <div className="titlebar bg-lavender">
          <span className="flex-1 tabular-nums">
            {merged ? L(`TRÌNH PHÁT · Đang gộp ${last - first + 1} câu (Câu ${first + 1}–${last + 1})`, `PLAYER · Merging ${last - first + 1} lines (Sentences ${first + 1}–${last + 1})`) : L(`TRÌNH PHÁT · Câu ${p.active + 1}/${total}`, `PLAYER · Sentence ${p.active + 1}/${total}`)}
          </span>
          {merged && (
            <button
              type="button"
              onClick={p.clearRange}
              className="press mr-2 rounded-md border-[1.5px] border-charcoal bg-blush px-1.5 font-sans text-[10.5px] font-semibold tracking-normal hover:bg-cream"
              title={L("Trở về một câu", "Back to a single sentence")}
            >
              {L("Đặt lại", "Reset")}
            </button>
          )}
          <span className="font-mono text-[10px] tracking-normal">{merged ? L("Đoạn gộp", "Merged lines") : p.mode === "article" ? L("Cả bài", "Whole text") : p.mode === "paragraph" ? L("Cả đoạn", "Paragraph") : L("Một câu", "One sentence")}</span>
        </div>
        {sentence && (
          <div className="flex items-center gap-2 border-b-[1.5px] border-charcoal bg-paper px-2 py-1.5" data-testid="reader-chunk">
            <EdgeControls side="left" onAdd={p.extendStart} addDisabled={first <= 0} onRemove={p.shrinkStart} removeDisabled={first >= last} />
            <div className="max-h-[132px] min-w-0 flex-1 overflow-y-auto" aria-live="polite">
              <InteractiveChineseSentence key={sentence.id} sentence={sentence} variant="subtitle" showActions={false} showPractice={false} active sourceTitle={p.content.title} speakingChar={chunkChar} translating={p.content.status === "processing"} />
            </div>
            <EdgeControls side="right" onAdd={p.extendEnd} addDisabled={last >= p.sentences.length - 1} onRemove={p.shrinkEnd} removeDisabled={first >= last} />
          </div>
        )}
        {practice && sentence && (
          <div className="border-b-[1.5px] border-charcoal p-2">
            <SpeakingResultCard
              practice={practice}
              layout="wide"
              onRetry={() => void toggleRec(targetFor(sentence))}
              onDismiss={() => dismissPractice(sentence.id)}
            />
          </div>
        )}
        {/* Speaking notices dock here, above the controls: never over the top bar or Speak [M]. */}
        <MicNotice targetKey={sentence?.id} orFree />
        <div className="flex flex-wrap items-center justify-center gap-2 px-3 py-2.5">
          <IconButton label={merged ? L("Lưu cả đoạn gộp (S)", "Save the merged lines (S)") : L("Lưu câu (S)", "Save sentence (S)")} active={saved} onClick={() => sentence && void toggleSave(sentence, p.content?.title ?? null)}>
            <PixelIcon name={saved ? "heart" : "heart-empty"} size={20} />
          </IconButton>
          <IconButton label={L("Câu trước (A / ←)", "Previous sentence (A / ←)")} onClick={p.prev}>
            <PixelIcon name="skip-back" size={20} />
          </IconButton>
          <button
            type="button"
            onClick={() => void p.toggle()}
            aria-label={p.playing ? L("Tạm dừng (Space)", "Pause (Space)") : merged ? L("Nghe cả đoạn (Space)", "Play merged lines (Space)") : L("Nghe (Space)", "Play (Space)")}
            className="press flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-charcoal bg-lavender text-base text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-blush"
          >
            {p.loading ? <span className="animate-blink">…</span> : <PixelIcon name={p.playing ? "pause" : "play"} size={20} />}
          </button>

          {/* HERO: speaking practice */}
          <button
            type="button"
            onClick={() => void toggleRec(sentence ? targetFor(sentence) : null)}
            aria-pressed={recording}
        data-rec-stop={recording || undefined}
            aria-label={recording ? L("Dừng & chấm điểm (G)", "Stop & score (G)") : merged ? L("Luyện nói cả đoạn (G)", "Practice the merged lines (G)") : L("Luyện nói câu này (G)", "Practice this sentence (G)")}
            className={cx(
              "press mx-1 flex h-12 min-w-[184px] items-center justify-center gap-2 rounded-full border-2 border-charcoal px-5 text-[15px] font-extrabold text-on-accent shadow-[3px_3px_0_#37343A]",
              recording ? "animate-pulse-rec bg-accent-hover" : "bg-accent hover:bg-accent-hover",
            )}
          >
            <PixelIcon name="mic" size={20} />
            {recording ? (
              <>
                <RecElapsed />
                <PixelMeter />
                <PixelIcon name="stop" />
                {L("Dừng & Chấm điểm", "Stop & Score")}
              </>
            ) : (
              L("Luyện nói", "Speak")
            )}
            <Kbd className="border-cream text-cream">G</Kbd>
          </button>

          <IconButton label={L("Câu tiếp (D / →)", "Next sentence (D / →)")} onClick={p.next}>
            <PixelIcon name="skip-forward" size={20} />
          </IconButton>
          <IconButton label={L("Nghe lại câu", "Replay sentence")} onClick={() => void p.repeatSentence()}>
            <PixelIcon name="repeat-one" size={20} />
          </IconButton>
          <IconButton label={L("Lặp lại đoạn", "Repeat paragraph")} onClick={() => void p.repeatParagraph()}>
            <PixelIcon name="paragraph" size={20} />
          </IconButton>
          <IconButton label={L("Lặp câu hiện tại (R)", "Repeat current sentence (R)")} active={p.loopSentence} onClick={() => p.setLoop(!p.loopSentence)}>
            <PixelIcon name="loop" size={20} />
          </IconButton>
        </div>
        <Meter value={pct} className="h-1.5 border-x-0 border-b-0" color="bg-rose" />
      </div>
    </div>
  );
}
