"use client";
import { statusColors } from "@/lib/design/tokens";
import type { AssessmentResult } from "@/lib/providers/assessment/types";
import { DEFAULT_WEIGHTS, statusForScore } from "@/lib/speech/scoring";
import type { SentencePractice } from "@/lib/state/speaking";
import { XP_LIMITS, XP_SOURCE_LABEL_VI } from "@/lib/xp/rules";
import { cx } from "../ui/primitives";
import { StatusLegend, WordStatusRow } from "./WordStatusRow";

function verdict(score: number) {
  if (score >= 90) return "Xuất sắc!";
  if (score >= 80) return "Tốt lắm!";
  if (score >= 60) return "Khá rồi, luyện thêm chút nữa";
  if (score > 0) return "Cố lên, thử lại nhé";
  return "Chưa nghe thấy giọng bạn";
}

function ScoreRing({ score }: { score: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const color = statusColors[statusForScore(score)];
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0" role="img" aria-label={`${score} điểm`}>
      <circle cx="32" cy="32" r={r} fill="none" stroke="currentColor" strokeWidth="6" className="text-cream-deep" />
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${(score / 100) * c} ${c}`}
        transform="rotate(-90 32 32)"
        className="transition-[stroke-dasharray] duration-700"
      />
      <text x="32" y="37" textAnchor="middle" className="fill-charcoal text-[17px] font-extrabold">
        {score}
      </text>
    </svg>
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
}: {
  practice: SentencePractice;
  onRetry: () => void;
  onDismiss: () => void;
}) {
  if (practice.status === "assessing")
    return (
      <div className="flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-3 text-sm text-charcoal/60" role="status">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-rose/30 border-t-rose" />
        Đang chấm điểm phát âm…
      </div>
    );
  if (practice.status === "error" || !practice.result)
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-rose/10 px-4 py-3 text-sm text-rose-deep" role="alert">
        ⚠ {practice.error ?? "Không chấm được bản ghi này."}
        <button onClick={onRetry} className="ml-auto rounded-full bg-white px-3 py-1 text-xs font-semibold text-charcoal hover:bg-blush-soft">
          🎙 Thử lại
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
      className="mt-2 space-y-3 rounded-2xl border border-charcoal/10 bg-white/90 p-4 shadow-[var(--shadow-window)]"
      aria-label="Kết quả luyện nói"
    >
      <header className="flex items-center gap-4">
        <ScoreRing score={r.overallScore} />
        <div className="min-w-0 flex-1">
          <p className="font-bold text-charcoal">{verdict(r.overallScore)}</p>
          <p className="text-xs text-charcoal/55">
            {practice.previousBest !== undefined ? (isBest ? `Kỷ lục mới! (trước: ${practice.previousBest})` : `Kỷ lục của bạn: ${practice.previousBest}`) : "Lần đầu luyện câu này"}
          </p>
          {gained > 0 ? (
            <p className="mt-1 flex flex-wrap gap-1">
              {practice.awards!.map((a) => (
                <span key={a.source} className="rounded-full bg-lavender/70 px-2 py-0.5 text-[11px] font-semibold text-charcoal/80">
                  +{a.xp} XP · {XP_SOURCE_LABEL_VI[a.source]}
                </span>
              ))}
            </p>
          ) : (
            <p className="mt-1 text-[11px] text-charcoal/45">
              {r.completenessScore < XP_LIMITS.minCompleteness
                ? "Đọc trọn cả câu để nhận XP nhé."
                : "Câu này đã luyện nhiều lần hôm nay — thử câu khác để nhận thêm XP."}
            </p>
          )}
        </div>
        <div className="flex shrink-0 flex-col gap-1">
          <button onClick={onRetry} className="rounded-full bg-rose px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-deep">
            🎙 Thử lại
          </button>
          <button onClick={onDismiss} className="rounded-full px-3 py-1 text-xs text-charcoal/50 hover:bg-cream-deep">
            Đóng
          </button>
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
        {SUBSCORES.map((s) => (
          <div key={s.key}>
            <dt className="flex justify-between text-[11px] text-charcoal/55">
              <span>{s.label}</span>
              <span className="tabular-nums">{Math.round(w[s.w] * 100)}%</span>
            </dt>
            <dd className="mt-1 flex items-center gap-2">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-cream-deep">
                <span className="block h-full rounded-full" style={{ width: `${r[s.key]}%`, background: statusColors[statusForScore(r[s.key] as number)] }} />
              </span>
              <span className="w-7 text-right text-xs font-semibold tabular-nums">{r[s.key]}</span>
            </dd>
          </div>
        ))}
      </dl>

      <WordStatusRow words={r.words} />
      <StatusLegend />

      {r.tips.length > 0 && (
        <ul className="space-y-1 rounded-xl bg-cream-deep/70 px-3 py-2 text-[13px] leading-relaxed text-charcoal/80">
          {r.tips.map((t) => (
            <li key={t} className="flex gap-2">
              <span aria-hidden>💡</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      )}

      {practice.takeUrl && (
        <div className="flex items-center gap-2 text-xs text-charcoal/55">
          <span>Nghe lại bản ghi:</span>
          <audio src={practice.takeUrl} controls className={cx("h-8 max-w-56 flex-1")} />
          <span className="ml-auto text-[10px] text-charcoal/35">Chấm bởi: {r.provider === "mock" ? "bộ chấm mô phỏng" : r.provider}</span>
        </div>
      )}
    </section>
  );
}
