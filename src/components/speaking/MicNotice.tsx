"use client";
import { L } from "@/i18n/messages";
import { useEffect, useSyncExternalStore } from "react";
import { useRecorder } from "@/lib/state/recorder";

/**
 * The speaking error/notice, docked INSIDE the card that holds the Speak button (the READ player,
 * the VIDEO controls, a SAVED card, the SPEAKING drill), right above its controls. It never floats
 * over the top bar (ambient music) or over Speak [M].
 *
 * `targetKey` is the practice key of the card: the notice only shows next to the take that failed.
 * `orFree` also shows errors of free takes (no target), e.g. the READ player.
 */
let hosts = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
/** Number of mounted notice hosts that can show the current error (the shell's fallback hides when > 0). */
export function useNoticeHosts(): number {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => hosts,
    () => 0,
  );
}

/** A notice is shown next to the take's own card (or, on an `orFree` host, for a free take). */
export function noticeMatches(errorKey: string | null, targetKey: string | null | undefined, orFree = false): boolean {
  return (targetKey != null && errorKey === targetKey) || (orFree && errorKey === null);
}

export function MicNotice({ targetKey, orFree = false }: { targetKey?: string | null; orFree?: boolean }) {
  const error = useRecorder((s) => s.error);
  const errorKey = useRecorder((s) => s.errorKey);
  const recording = useRecorder((s) => s.recording);
  const micMode = useRecorder((s) => s.micMode);
  const recKey = useRecorder((s) => s.targetKey);
  const mine = Boolean(error) && noticeMatches(errorKey, targetKey, orFree);
  const recognitionOnly = recording && micMode === "recognition" && noticeMatches(recKey, targetKey, orFree);
  useEffect(() => {
    if (!mine) return;
    hosts++;
    emit();
    return () => {
      hosts--;
      emit();
    };
  }, [mine]);
  if (recognitionOnly)
    return (
      <div role="status" data-testid="mic-notice" data-kind="recognition" className="flex items-start gap-2 rounded-none border-t-[1.5px] border-charcoal bg-blush-soft px-3 py-1.5 text-xs text-charcoal">
        <span className="min-w-0 flex-1">
          🎙 {L("Micro trả về tín hiệu phẳng — đang nghe bằng nhận dạng giọng nói. Cứ nói bình thường.", "The mic stream is flat, so speech recognition is listening on its own. Keep speaking.")}
        </span>
      </div>
    );
  if (!error || recording || !mine) return null;
  return (
    <div role="alert" data-testid="mic-notice" data-kind="error" className="flex items-start gap-2 rounded-none border-t-[1.5px] border-charcoal bg-blush-soft px-3 py-1.5 text-xs font-semibold text-charcoal">
      <span className="min-w-0 flex-1">⚠ {error}</span>
      <button type="button" onClick={() => useRecorder.setState({ error: null, errorKey: null })} aria-label={L("Đóng", "Close")} className="press shrink-0 rounded-md px-1 leading-none">
        ×
      </button>
    </div>
  );
}
