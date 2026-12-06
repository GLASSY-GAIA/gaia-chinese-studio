"use client";
import { statusColors } from "@/lib/design/tokens";
import type { AssessmentResult } from "@/lib/providers/assessment/types";
import { DEFAULT_WEIGHTS, statusForScore } from "@/lib/speech/scoring";
import type { SentencePractice } from "@/lib/state/speaking";
import { XP_LIMITS, XP_SOURCE_LABEL_VI } from "@/lib/xp/rules";
import { cx, Kbd, Meter, Tag, TitleBar } from "../ui/primitives";
import { StatusLegend, WordStatusRow } from "./WordStatusRow";

function verdict(score: number) {
  if (score >= 90) return "Xuất sắc!";
  if (score >= 80) return "Tốt lắm!";
  if (score >= 60) return "Khá rồi, luyện thêm chút nữa";
  if (score > 0) return "Cố lên, thử lại nhé";
  return "Chưa nghe thấy giọng bạn";
}

/** Rubber-stamp score: "80 / 100" in a square, tilted, double-ruled frame. */
function ScoreStamp({ score }: { score: number }) {
  const color = statusColors[statusForScore(score)];
  return (
    <div
      className="flex h-[68px] w-[92px] shrink-0 -rotate-3 flex-col items-center justify-center border-2 border-charcoal outline outline-1 outline-offset-2 outline-charcoal"
      style={{ background: color }}
      role="img"
      aria-label={`${score} trên 100 điểm`}
    >
      <span className="font-pixel text-[30px] leading-none tabular-nums text-charcoal">{score}</span>
      <span className="font-mono text-[10px] font-bold tracking-widest text-charcoal">/ 100</span>
    </div>
  );
}

const SUBSCORES: Array<{ key: keyof AssessmentResult & `${string}Score`; w: keyof typeof DEFAULT_WEIGHTS; label: string }> = [
  { key: "pronunciationScore", w: "pronunciation", label: "Phát âm" },
  { key: "toneScore", w: "tone", label: "Thanh điệu" },
  { key: "fluencyScore", w: "fluency", label: "Lưu loát" },
  { key: "completenessScore", w: "completeness", label: "Đầy đủ" },
];

export function SpeakingResultCard({
  practice,
  onRetry,
  onDismiss,
  onNext,
}: {
  practice: SentencePractice;
  onRetry: () => void;
  onDismiss: () => void;
  onNext?: () => void;
}) {
  if (practice.status === "assessing")
    return (
      <div className="mt-2 flex items-center gap-3 border-[1.5px] border-charcoal bg-paper px-3 py-2.5 font-mono text-xs text-charcoal" role="status">
        ĐANG CHẤM ĐIỂM…
        <Meter value={70} segments={8} className="h-3 w-32 animate-pulse" color="bg-lavender-deep" />
      </div>
    );
  if (practice.status === "error" || !practice.result)
    return (
      <div className="mt-2 flex items-center gap-3 border-[1.5px] border-charcoal bg-tile-bad px-3 py-2.5 text-sm text-charcoal" role="alert">
        ⚠ {practice.error ?? "Không chấm được bản ghi này."}
        <button type="button" onClick={onRetry} className="press ml-auto rounded-md border-[1.5px] border-charcoal bg-rose px-3 py-1 text-xs font-bold text-cream shadow-[2px_2px_0_#37343A]">
          🎙 Thử lại <Kbd className="ml-1 border-cream text-cream">M</Kbd>
        </button>
      </div>
    );

  const r = practice.result;
  const w = r.weights ?? DEFAULT_WEIGHTS;
  const gained = (practice.awards ?? []).reduce((s, a) => s + a.xp, 0);
  const isBest = practice.previousBest !== undefined && r.overallScore > practice.previousBest;

  return (
    <section
      onClick={(e) => e.stopPropagation()}
      className="mt-2 border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]"
      aria-label="Kết quả luyện nói"
    >
      <TitleBar title="SPEAKING_EVAL.EXE — Kết quả luyện nói" tone="blush" onClose={onDismiss} />
      <div className="space-y-3 p-3.5">
      <header className="flex flex-wrap items-center gap-4">
        <ScoreStamp score={r.overallScore} />
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-bold text-charcoal">{verdict(r.overallScore)}</p>
          <p className="text-xs text-charcoal/65">
            {practice.previousBest !== undefined ? (isBest ? `Kỷ lục mới! (trước: ${practice.previousBest})` : `Kỷ lục của bạn: ${practice.previousBest}`) : "Lần đầu luyện câu này"}
          </p>
          {gained > 0 ? (
            <p className="mt-1.5 flex flex-wrap gap-1">
              {practice.awards!.map((a) => (
                <Tag key={a.source} className="bg-lavender">
                  [+{a.xp} XP] {XP_SOURCE_LABEL_VI[a.source]}
                </Tag>
              ))}
            </p>
          ) : (
            <p className="mt-1 text-[11px] text-charcoal/55">
              {r.completenessScore < XP_LIMITS.minCompleteness
                ? "Đọc trọn cả câu để nhận XP nhé."
                : "Câu này đã luyện nhiều lần hôm nay — thử câu khác để nhận thêm XP."}
            </p>
          )}
        </div>
        <div className="flex shrink-0 flex-col gap-1.5">
          <button type="button" onClick={onRetry} className="press inline-flex h-9 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-rose px-3.5 text-[13px] font-bold text-cream shadow-[2px_2px_0_#37343A] hover:bg-rose-deep">
            🎙 Thử lại <Kbd className="border-cream text-cream">M</Kbd>
          </button>
          {onNext && (
            <button type="button" onClick={onNext} className="press inline-flex h-9 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-paper px-3.5 text-[13px] font-bold text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-lavender">
              Câu tiếp theo <Kbd>→</Kbd>
            </button>
          )}
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
        {SUBSCORES.map((s) => (
          <div key={s.key}>
            <dt className="flex justify-between font-mono text-[10.5px] text-charcoal/70">
              <span>{s.label}</span>
              <span className="tabular-nums">{Math.round(w[s.w] * 100)}%</span>
            </dt>
            <dd className="mt-1 flex items-center gap-2">
              <span className="h-2.5 flex-1 border border-charcoal bg-cream">
                <span className="block h-full" style={{ width: `${r[s.key]}%`, background: statusColors[statusForScore(r[s.key] as number)] }} />
              </span>
              <span className="w-7 text-right font-mono text-xs font-semibold tabular-nums">{r[s.key]}</span>
            </dd>
          </div>
        ))}
      </dl>

      <WordStatusRow words={r.words} />
      <StatusLegend />

      {r.tips.length > 0 && (
        <div className="border border-charcoal bg-cream">
          <p className="border-b border-charcoal bg-lavender px-2 font-mono text-[10.5px] font-bold">CHẨN ĐOÁN · thanh điệu / phụ âm đầu / vận mẫu</p>
          <ul className="space-y-1 px-3 py-2 text-[13px] leading-relaxed text-charcoal/85">
            {r.tips.map((t) => (
              <li key={t} className="flex gap-2">
                <span aria-hidden className="font-mono text-rose-deep">▸</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {practice.takeUrl && (
        <div className="flex flex-wrap items-center gap-2 border-t border-hairline pt-2 text-xs text-charcoal/65">
          <span>Nghe lại bản ghi:</span>
          <audio src={practice.takeUrl} controls className={cx("h-8 max-w-56 flex-1")} />
          <span className="ml-auto font-mono text-[10px] text-charcoal/50">Chấm bởi: {r.provider === "mock" ? "bộ chấm mô phỏng" : r.provider}</span>
        </div>
      )}
      </div>
    </section>
  );
}
