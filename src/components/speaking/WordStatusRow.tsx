"use client";
import { useState } from "react";
import { statusClasses } from "@/lib/design/tokens";
import type { SyllableResult, WordResult, WordStatus } from "@/lib/providers/assessment/types";
import { STATUS_LABEL_VI } from "@/lib/speech/scoring";
import { TONE_NAME_VI } from "@/lib/speech/tones";
import { cx } from "../ui/primitives";

/**
 * Word-level visualizer: every word as a coloured chip (sage = correct, amber = needs work,
 * rose = mispronounced, grey = not heard) with its syllables underneath. Syllables that went wrong
 * show what was heard → what was expected. Tapping a word reveals its Vietnamese coaching note.
 */

const SYLLABLE_ISSUE = (s: SyllableResult) => {
  const parts: string[] = [];
  if (s.toneHeard !== undefined && s.toneHeard !== s.toneExpected)
    parts.push(`${TONE_NAME_VI[s.toneHeard as 1]} → ${TONE_NAME_VI[s.toneExpected as 1]}`);
  if (!s.initialOk) parts.push("phụ âm đầu");
  if (!s.finalOk) parts.push("vận mẫu");
  return parts.join(" · ");
};

function Syllable({ s, status }: { s: SyllableResult; status: WordStatus }) {
  const wrong = status !== "undetected" && (!s.initialOk || !s.finalOk || (s.toneHeard !== undefined && s.toneHeard !== s.toneExpected));
  return (
    <span lang="zh-Latn-pinyin" className="flex flex-col items-center leading-tight" title={wrong ? SYLLABLE_ISSUE(s) : undefined}>
      <span className={cx("text-[12px] font-medium", wrong ? statusClasses[status].text : "text-charcoal/70")}>{s.expected}</span>
      {wrong && s.heard && <span className="text-[10px] text-charcoal/45 line-through decoration-rose/60">{s.heard}</span>}
      {s.sandhi && s.sandhi !== "half_third" && (
        <span className="text-[9px] text-lavender-deep" title="Biến điệu">
          đọc {TONE_NAME_VI[s.toneExpected as 1]}
        </span>
      )}
    </span>
  );
}

export function WordStatusRow({ words }: { words: WordResult[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const note = open !== null ? words[open] : null;
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5" aria-label="Kết quả từng từ">
        {words.map((w, i) => (
          <button
            key={`${w.start}-${w.end}`}
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-label={`${w.text}: ${STATUS_LABEL_VI[w.status]}, ${w.score} điểm`}
            aria-expanded={open === i}
            className={cx(
              "flex flex-col items-center gap-0.5 border-[1.5px] px-2 py-1",
              statusClasses[w.status].chip,
              open === i ? "shadow-[2px_2px_0_#37343A]" : "hover:shadow-[2px_2px_0_#37343A]",
            )}
          >
            <span lang="zh-Hans" className="font-zh text-lg leading-snug text-charcoal">
              {w.text}
            </span>
            <span className="flex gap-1">
              {w.syllables.map((s, k) => (
                <Syllable key={k} s={s} status={w.status} />
              ))}
            </span>
          </button>
        ))}
      </div>
      {note && (
        <p className="vi-safe border border-charcoal bg-cream px-3 py-2 text-[13px] text-charcoal/85">
          <span className={cx("mr-1.5 font-semibold", statusClasses[note.status].text)}>
            {note.text} · {STATUS_LABEL_VI[note.status]} ({note.score})
          </span>
          {note.feedbackVi ?? "Từ này bạn đọc chuẩn rồi."}
        </p>
      )}
    </div>
  );
}

export function StatusLegend({ className }: { className?: string }) {
  return (
    <div className={cx("flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-charcoal/60", className)}>
      {(Object.keys(STATUS_LABEL_VI) as WordStatus[]).map((s) => (
        <span key={s} className="flex items-center gap-1">
          <i className={cx("block h-2.5 w-2.5 border border-charcoal", statusClasses[s].dot)} />
          {STATUS_LABEL_VI[s]}
        </span>
      ))}
    </div>
  );
}
