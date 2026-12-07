"use client";
import { L } from "@/i18n/messages";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { playChime } from "@/lib/audio/chimes";
import { PixelBurst } from "../garden/Particles";
import { statusColors } from "@/lib/design/tokens";
import type { AssessmentResult } from "@/lib/providers/assessment/types";
import { DEFAULT_WEIGHTS, statusForScore } from "@/lib/speech/scoring";
import type { SentencePractice } from "@/lib/state/speaking";
import { XP_LIMITS, XP_SOURCE_LABEL_VI, type XpAward } from "@/lib/xp/rules";
import { cx, Kbd, Meter, Tag, TitleBar } from "../ui/primitives";
import { StatusLegend } from "./StatusLegend";

/*
 * SPEAKING_EVAL.EXE — compact, three rows:
 *   1. score card (87 / 100 · tier · meter · XP · next review) · combo · [Thử lại M] [Câu tiếp theo →]
 *   2. four weighted sub-score bars + the colour key for the underlines on the sentence above
 *   3. CHẨN ĐOÁN: the actionable pronunciation / tone tip
 * Word-by-word results live on the sentence itself (coloured underlines), not in a tile grid here.
 */

/** Score tiers: fill colour of the score card, colour of its meter, and the label. */
export function scoreTier(score: number): { fill: string; bar: string; label: string } {
  if (score >= 90) return { fill: "#E5F1E3", bar: "#7DB87A", label: L("Xuất sắc!", "Excellent!") };
  if (score >= 75) return { fill: "#E4EEF9", bar: "#7FA8D9", label: L("Tốt lắm!", "Great job!") };
  if (score >= 60) return { fill: "#FAF0D1", bar: "#E3BE52", label: L("Khá ổn", "Good effort") };
  return { fill: "#F9E3E8", bar: "#E08AA0", label: L("Thử lại nhé", "Try again") };
}

/**
 * The score card: big "87 / 100", the tier label, an 8px meter, then +XP · ★ new best · next review.
 * Flat (no tilt), sharp corners, filled with the tier colour.
 */
function ScoreCard({ practice, r, gained, isBest }: { practice: SentencePractice; r: AssessmentResult; gained: number; isBest: boolean }) {
  const score = Math.round(r.overallScore);
  const tier = scoreTier(score);
  return (
    <div
      data-testid="score-card"
      className="relative w-[185px] shrink-0 rounded-none border-[1.5px] border-[#37343A] px-3 py-2.5 shadow-[2px_2px_0_#37343A]"
      style={{ background: tier.fill }}
      role="group"
      aria-label={L(`${score} trên 100 điểm`, `${score} out of 100`)}
    >
      <XpFloat xp={gained} id={practice.at} />
      {isBest && <Celebrate key={practice.at} />}
      <p className="flex items-baseline gap-1">
        <span className="text-[38px] font-black leading-none tracking-tight text-[#37343A] tabular-nums">{score}</span>
        <span className="text-base font-bold text-[#6E6875]">/ 100</span>
      </p>
      <p className="mt-1 text-[13px] font-bold leading-tight text-[#37343A]">{tier.label}</p>
      <div className="mt-1.5 h-2 w-full rounded-none border-[1.5px] border-[#37343A] bg-[#FFFDF9]" aria-hidden>
        <div className="h-full rounded-none" style={{ width: `${Math.max(0, Math.min(100, score))}%`, background: tier.bar }} />
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-1">
        {gained > 0 && <Tag className="bg-lavender font-bold">+{gained} XP</Tag>}
        {isBest && <span className="text-[11px] font-semibold text-rose-deep">{L("★ Kỷ lục mới", "★ New best")}</span>}
      </div>
      {practice.srsLabel && <p className="mt-1 text-[11px] font-semibold leading-tight text-[#6E6875]">⟳ {practice.srsLabel}</p>}
    </div>
  );
}

/** The take was too noisy (or almost silent) to score fairly: a gentle tip instead of a low score. */
function NoisyTip({ practice, onRetry }: { practice: SentencePractice; onRetry: () => void }) {
  return (
    <div data-testid="noisy-tip" className="mt-2 flex flex-wrap items-center gap-3 rounded-none border-[1.5px] border-[#37343A] bg-[#FAF0D1] px-3 py-2.5 text-[13px] text-[#37343A]" role="status">
      <span aria-hidden>🎧</span>
      <span className="min-w-0 flex-1">
        {L("Môi trường hơi ồn — hãy đưa mic lại gần hơn để chấm chuẩn nhất", "It's a little noisy here. Bring the mic closer for the most accurate score")}
        {practice.snrDb !== undefined && practice.snrDb > 0 && <span className="ml-1.5 font-mono text-[10.5px] text-[#6E6875]">SNR {practice.snrDb.toFixed(0)} dB</span>}
      </span>
      <button type="button" onClick={onRetry} className="press rounded-md border-[1.5px] border-charcoal bg-rose px-3 py-1 text-xs font-bold text-cream shadow-[2px_2px_0_#37343A]">
        🎙 {L("Thử lại", "Try again")} <Kbd className="ml-1 border-cream text-cream">M</Kbd>
      </button>
    </div>
  );
}

const SUBSCORES: Array<{ key: keyof AssessmentResult & `${string}Score`; w: keyof typeof DEFAULT_WEIGHTS; label: string }> = [
  { key: "pronunciationScore", w: "pronunciation", label: L("Phát âm", "Pronunciation") },
  { key: "toneScore", w: "tone", label: L("Thanh điệu", "Tones") },
  { key: "fluencyScore", w: "fluency", label: L("Lưu loát", "Fluency") },
  { key: "completenessScore", w: "completeness", label: L("Đầy đủ", "Completeness") },
];

/**
 * The four weighted bars, each with its contribution to the overall score ("87 → +35đ"), and
 * the weakest one badged L("Cần cải thiện nhất", "Improve this first").
 */
function Breakdown({ r, w, cols }: { r: AssessmentResult; w: typeof DEFAULT_WEIGHTS; cols: string }) {
  const scores = SUBSCORES.map((s) => r[s.key] as number);
  const weakest = Math.min(...scores);
  const weakIdx = scores.every((x) => x === weakest) ? -1 : scores.indexOf(weakest);
  return (
    <dl className={cx("grid gap-x-4 gap-y-1.5", cols)}>
      {SUBSCORES.map((s, i) => {
        const v = r[s.key] as number;
        const pts = Math.round(v * w[s.w]);
        return (
          <div key={s.key} className={cx(i === weakIdx && "outline outline-1 outline-offset-2 outline-rose-deep")}>
            <dt className="flex flex-wrap items-baseline justify-between gap-x-1 font-mono text-[10.5px] text-charcoal/70">
              <span className="whitespace-nowrap">
                {s.label} ({Math.round(w[s.w] * 100)}%):
              </span>
              <span className="ml-auto shrink-0 whitespace-nowrap tabular-nums text-charcoal">
                <b>{v}</b> → <b className="text-rose-deep">+{pts}{L("đ", " pts")}</b>
              </span>
            </dt>
            <dd className="mt-0.5 h-2 border border-charcoal bg-cream">
              <span className="block h-full" style={{ width: `${v}%`, background: statusColors[statusForScore(v)] }} />
            </dd>
            {i === weakIdx && <span className="mt-0.5 inline-block bg-rose px-1 font-mono text-[9.5px] font-bold text-cream">{L("Cần cải thiện nhất", "Improve this first")}</span>}
          </div>
        );
      })}
    </dl>
  );
}

/** Four tiny bars in one row: "Phát âm 41". The weakest one is outlined. */
function MiniBars({ r, w }: { r: AssessmentResult; w: typeof DEFAULT_WEIGHTS }) {
  const scores = SUBSCORES.map((s) => r[s.key] as number);
  const weakest = Math.min(...scores);
  const weakIdx = scores.every((x) => x === weakest) ? -1 : scores.indexOf(weakest);
  return (
    <dl className="grid grid-cols-4 gap-2">
      {SUBSCORES.map((s, i) => {
        const v = r[s.key] as number;
        return (
          <div key={s.key} className={cx("min-w-0", i === weakIdx && "outline outline-1 outline-offset-1 outline-rose-deep")} title={`${s.label} (${Math.round(w[s.w] * 100)}%): ${v} → +${Math.round(v * w[s.w])}${L("đ", " pts")}`}>
            <dt className="flex items-baseline justify-between gap-1 font-mono text-[10px] text-charcoal/70">
              <span className="truncate">{s.label}</span>
              <b className="tabular-nums text-charcoal">{v}</b>
            </dt>
            <dd className="mt-0.5 h-1.5 border border-charcoal bg-cream">
              <span className="block h-full" style={{ width: `${v}%`, background: statusColors[statusForScore(v)] }} />
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** "+10 XP · +5 XP luyện một câu · +5 XP điểm 80–89", or why nothing was earned. */
function XpReceipt({ awards, completeness, compact }: { awards: XpAward[]; completeness: number; compact?: boolean }) {
  const total = awards.reduce((s, a) => s + a.xp, 0);
  if (total > 0 && compact) return <Tag className="bg-lavender font-bold">+{total} XP</Tag>;
  if (total > 0)
    return (
      <p className="flex flex-wrap items-center gap-1 text-[11px] leading-tight text-charcoal/70">
        <Tag className="bg-lavender font-bold">+{total} XP</Tag>
        {awards.map((a) => (
          <span key={a.source} className="whitespace-nowrap">
            · +{a.xp} XP {XP_SOURCE_LABEL_VI[a.source].toLowerCase()}
          </span>
        ))}
      </p>
    );
  return (
    <span className="text-[11px] leading-tight text-charcoal/55">
      {completeness < XP_LIMITS.minCompleteness ? L("Đọc trọn cả câu để nhận XP.", "Read the whole sentence to earn XP.") : L("Đã nhận đủ XP cho câu này hôm nay.", "You've earned the max XP for this sentence today.")}
    </span>
  );
}

/** 🔥 Combo ×N: consecutive takes scored ≥ 80 (shown from ×2). */
function ComboBadge({ n }: { n?: number }) {
  if (!n || n < 2) return null;
  return (
    <span
      data-testid="combo-badge"
      title={L(`${n} câu liên tiếp đạt ≥ 80 điểm · thưởng +${n >= 3 ? 4 : 2} XP`, `${n} sentences in a row at ≥ 80 · bonus +${n >= 3 ? 4 : 2} XP`)}
      className="inline-flex items-center gap-0.5 border-[1.5px] border-charcoal bg-[#FFD9A8] px-1.5 py-px font-pixel text-[11px] leading-tight text-charcoal shadow-[2px_2px_0_#37343A]"
    >
      🔥 Combo ×{n}
    </span>
  );
}

/** A new personal best: pixel sparkles from the score stamp and one chime. */
function Celebrate() {
  useEffect(() => playChime("milestone"), []);
  return <PixelBurst count={16} spread={70} seed={7} />;
}

/** "+N XP ♥" rising 36px and fading over 950ms above the score stamp. */
function XpFloat({ xp, id }: { xp: number; id: number }) {
  if (xp <= 0) return null;
  return (
    <motion.span
      key={id}
      aria-hidden
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: -36, opacity: 0 }}
      transition={{ duration: 0.95, ease: "easeOut" }}
      className="pointer-events-none absolute -top-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap border-[1.5px] border-charcoal bg-paper px-1.5 py-0.5 font-pixel text-[12px] text-[#D77992]"
    >
      +{xp} XP ♥
    </motion.span>
  );
}

const retryCls =
  "press inline-flex h-9 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-rose px-3.5 text-[13px] font-bold text-cream shadow-[2px_2px_0_#37343A] hover:bg-rose-deep";
const nextCls =
  "press inline-flex h-9 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-paper px-3.5 text-[13px] font-bold text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-lavender";

export function SpeakingResultCard({
  practice,
  onRetry,
  onDismiss,
  onNext,
  layout = "stack",
}: {
  practice: SentencePractice;
  /**
   * "wide": one short two-column panel (Luyện nói stage); retry / next live in the stage's own action row.
   * "strip": a low horizontal band for the VIDEO room, so player + bar + result fit one screen.
   */
  layout?: "stack" | "wide" | "strip";
  onRetry: () => void;
  /** Omit for a card that cannot be closed (the Luyện nói stage). */
  onDismiss?: () => void;
  onNext?: () => void;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  if (practice.status === "assessing")
    return (
      <div className="mt-2 flex items-center gap-3 border-[1.5px] border-charcoal bg-paper px-3 py-2.5 font-mono text-xs text-charcoal" role="status">
        {L("ĐANG CHẤM ĐIỂM…", "SCORING…")}
        <Meter value={70} segments={8} className="h-3 w-32 animate-pulse" color="bg-lavender-deep" />
      </div>
    );
  if (practice.status === "noisy") return <NoisyTip practice={practice} onRetry={onRetry} />;
  if (practice.status === "error" || !practice.result)
    return (
      <div className="mt-2 flex items-center gap-3 border-[1.5px] border-charcoal bg-tile-bad px-3 py-2.5 text-sm text-charcoal" role="alert">
        ⚠ {practice.error ?? L("Không chấm được bản ghi này.", "Couldn't score this recording.")}
        <button type="button" onClick={onRetry} className="press ml-auto rounded-md border-[1.5px] border-charcoal bg-rose px-3 py-1 text-xs font-bold text-cream shadow-[2px_2px_0_#37343A]">
          🎙 {L("Thử lại", "Try again")} <Kbd className="ml-1 border-cream text-cream">M</Kbd>
        </button>
      </div>
    );

  const r = practice.result;
  const w = r.weights ?? DEFAULT_WEIGHTS;
  const awards = practice.awards ?? [];
  const gained = awards.reduce((s, a) => s + a.xp, 0);
  const isBest = practice.previousBest !== undefined && r.overallScore > practice.previousBest;
  const tip = r.tips[0];

  if (layout === "strip")
    return (
      <section className="border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]" aria-label={L("Kết quả luyện nói", "Speaking result")}>
        <TitleBar title={L("KẾT QUẢ LUYỆN NÓI", "SPEAKING RESULT")} tone="blush" onClose={onDismiss} />
        <div className="space-y-1.5 px-3 py-2">
          <div className="flex items-start gap-3">
            <ScoreCard practice={practice} r={r} gained={gained} isBest={isBest} />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-1">
                <ComboBadge n={practice.combo} />
                {gained === 0 && <XpReceipt awards={awards} completeness={r.completenessScore} compact />}
                {r.provider !== "azure" && (
                  <span className="text-[10.5px] text-charcoal/55" title={L("Điểm ước lượng offline. Cấu hình Azure Speech để chấm phát âm và thanh điệu thật.", "Offline estimate. Configure Azure Speech for real pronunciation and tone scoring.")}>
                    {L("(điểm ước lượng)", "(estimated score)")}
                  </span>
                )}
              </div>
              <MiniBars r={r} w={w} />
              <p className="line-clamp-2 text-[12px] leading-snug text-charcoal/85" title={tip}>
                <span className="mr-1.5 font-mono text-[10px] font-bold text-rose-deep">{L("CHẨN ĐOÁN ▸", "DIAGNOSIS ▸")}</span>
                {tip ?? L("Không có lỗi nổi bật. Giữ nhịp này nhé!", "No major issues. Keep this pace!")}
              </p>
            </div>
            {practice.takeUrl && (
              <>
                <audio ref={audioRef} src={practice.takeUrl} preload="none" />
                <button
                  type="button"
                  title={L("Nghe lại giọng bạn", "Play back your voice")}
                  aria-label={L("Nghe lại giọng bạn", "Play back your voice")}
                  onClick={() => {
                    const a = audioRef.current;
                    if (!a) return;
                    a.currentTime = 0;
                    void a.play();
                  }}
                  className="press inline-flex h-7 shrink-0 items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-paper px-2 text-xs font-semibold hover:bg-lavender"
                >
                  {L("▸ Nghe lại", "▸ Play back")}
                </button>
              </>
            )}
          </div>
        </div>
      </section>
    );

  if (layout === "wide")
    return (
      <section className="border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]" aria-label={L("Kết quả luyện nói", "Speaking result")}>
        <TitleBar title={L("KẾT QUẢ LUYỆN NÓI", "SPEAKING RESULT")} tone="blush" onClose={onDismiss} />
        <div className="flex gap-4 px-3.5 py-2.5">
          <div className="flex w-[185px] shrink-0 flex-col items-start gap-1.5">
            <ScoreCard practice={practice} r={r} gained={gained} isBest={isBest} />
            <div className="flex flex-wrap gap-1">
              <ComboBadge n={practice.combo} />
              {gained === 0 && <XpReceipt awards={awards} completeness={r.completenessScore} />}
            </div>
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <Breakdown r={r} w={w} cols="grid-cols-2" />
            <p className="line-clamp-2 text-[12.5px] leading-snug text-charcoal/85" title={tip}>
              <span className="mr-1.5 font-mono text-[10.5px] font-bold text-rose-deep">{L("CHẨN ĐOÁN ▸", "DIAGNOSIS ▸")}</span>
              {tip ?? L("Không có lỗi nổi bật. Giữ nhịp này nhé!", "No major issues. Keep this pace!")}
              {r.provider !== "azure" && (
                <span
                  className="ml-1.5 text-[11px] text-charcoal/55"
                  title={L("Điểm này là ước lượng offline (chỉ nghe độ to và nhịp). Cấu hình Azure Speech để chấm phát âm và thanh điệu thật.", "This score is an offline estimate (volume and rhythm only). Configure Azure Speech for real pronunciation and tone scoring.")}
                >
                  {L("(điểm ước lượng)", "(estimated score)")}
                </span>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <StatusLegend />
              {practice.takeUrl && (
                <>
                  <audio ref={audioRef} src={practice.takeUrl} preload="none" />
                  <button
                    type="button"
                    onClick={() => {
                      const a = audioRef.current;
                      if (!a) return;
                      a.currentTime = 0;
                      void a.play();
                    }}
                    className="press ml-auto inline-flex h-7 shrink-0 items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-paper px-2 text-xs font-semibold hover:bg-lavender"
                  >
                    {L("▸ Nghe lại giọng bạn", "▸ Play back your voice")}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    );

  return (
    <section
      onClick={(e) => e.stopPropagation()}
      className="mt-2 border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]"
      aria-label={L("Kết quả luyện nói", "Speaking result")}
    >
      <TitleBar title={L("KẾT QUẢ LUYỆN NÓI", "SPEAKING RESULT")} tone="blush" onClose={onDismiss} />
      <div className="divide-y divide-hairline">
        {/* Row 1: score, verdict, XP, SRS, actions */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 p-3">
          <ScoreCard practice={practice} r={r} gained={gained} isBest={isBest} />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-1">
              <ComboBadge n={practice.combo} />
              {gained === 0 && <XpReceipt awards={awards} completeness={r.completenessScore} />}
              {r.provider !== "azure" && (
                <span
                  className="text-[11px] text-charcoal/55"
                  title={L("Điểm này là ước lượng offline (chỉ nghe độ to và nhịp). Cấu hình Azure Speech để chấm phát âm và thanh điệu thật.", "This score is an offline estimate (volume and rhythm only). Configure Azure Speech for real pronunciation and tone scoring.")}
                >
                  {L("(điểm ước lượng)", "(estimated score)")}
                </span>
              )}
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-1.5">
            <button type="button" onClick={onRetry} className={retryCls}>
              🎙 {L("Thử lại", "Try again")} <Kbd className="border-cream text-cream">M</Kbd>
            </button>
            {onNext && (
              <button type="button" onClick={onNext} className={nextCls}>
                {L("Câu tiếp theo", "Next sentence")} <Kbd>→</Kbd>
              </button>
            )}
          </div>
        </div>

        {/* Row 2: weighted bars + underline legend */}
        <div className="space-y-2 px-3 py-2.5">
          <Breakdown r={r} w={w} cols="grid-cols-2 sm:grid-cols-4" />
          <StatusLegend />
        </div>

        {/* Row 3: diagnosis */}
        {(tip || practice.takeUrl) && (
          <div className="flex flex-wrap items-start gap-2 px-3 py-2.5 text-[13px] leading-relaxed text-charcoal/85">
            {tip && (
              <p className="min-w-0 flex-1">
                <span className="mr-1.5 font-mono text-[10.5px] font-bold text-rose-deep">{L("CHẨN ĐOÁN ▸", "DIAGNOSIS ▸")}</span>
                {tip}
              </p>
            )}
            {practice.takeUrl && (
              <>
                <audio ref={audioRef} src={practice.takeUrl} preload="none" />
                <button
                  type="button"
                  onClick={() => {
                    const a = audioRef.current;
                    if (!a) return;
                    a.currentTime = 0;
                    void a.play();
                  }}
                  className="press ml-auto inline-flex h-7 shrink-0 items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-paper px-2 text-xs font-semibold hover:bg-lavender"
                >
                  {L("▸ Nghe lại giọng bạn", "▸ Play back your voice")}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
