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
 *   1. score stamp · verdict · XP · next SRS review · [Thử lại M] [Câu tiếp theo →]
 *   2. four weighted sub-score bars + the colour key for the underlines on the sentence above
 *   3. CHẨN ĐOÁN: the actionable pronunciation / tone tip
 * Word-by-word results live on the sentence itself (coloured underlines), not in a tile grid here.
 */

function verdict(score: number) {
  if (score >= 90) return L("Xuất sắc!", "Excellent!");
  if (score >= 80) return L("Tốt lắm!", "Great job!");
  if (score >= 60) return L("Khá rồi, luyện thêm chút nữa", "Not bad, a little more practice");
  if (score > 0) return L("Cố lên, thử lại nhé", "Keep going, try again");
  return L("Chưa nghe thấy giọng bạn", "We couldn't hear you");
}

/** Rubber-stamp score: "80 / 100" in a square, tilted, double-ruled frame. */
function ScoreStamp({ score, small }: { score: number; small?: boolean }) {
  const color = statusColors[statusForScore(score)];
  return (
    <div
      className={cx(small ? "h-[44px] w-[62px]" : "h-[60px] w-[84px]", "flex shrink-0 -rotate-3 flex-col items-center justify-center border-2 border-charcoal outline outline-1 outline-offset-2 outline-charcoal")}
      style={{ background: color }}
      role="img"
      aria-label={L(`${score} trên 100 điểm`, `${score} out of 100`)}
    >
      <span className={cx("font-pixel leading-none tabular-nums text-charcoal", small ? "text-[20px]" : "text-[26px]")}>{score}</span>
      <span className="font-mono text-[10px] font-bold tracking-widest text-charcoal">/ 100</span>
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
          <div className="flex items-center gap-3">
            <span className="relative">
              <ScoreStamp score={r.overallScore} small />
              <XpFloat xp={gained} id={practice.at} />
              {isBest && <Celebrate key={practice.at} />}
            </span>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="truncate text-[13.5px] font-bold leading-tight text-charcoal">
                {verdict(r.overallScore)}
                {isBest && <span className="ml-1 text-[11px] font-semibold text-rose-deep">{L("★ Kỷ lục mới", "★ New best")}</span>}
                {r.provider !== "azure" && (
                  <span className="ml-1.5 text-[10.5px] font-normal text-charcoal/55" title={L("Điểm ước lượng offline. Cấu hình Azure Speech để chấm phát âm và thanh điệu thật.", "Offline estimate. Configure Azure Speech for real pronunciation and tone scoring.")}>
                    {L("· ước lượng", "· estimate")}
                  </span>
                )}
              </p>
              <div className="flex flex-wrap items-center gap-1">
                <ComboBadge n={practice.combo} />
                <XpReceipt awards={awards} completeness={r.completenessScore} compact />
                {practice.srsLabel && <Tag className={practice.srs?.kind === "requeue" ? "bg-tile-warn" : "bg-sage"}>⟳ {practice.srsLabel}</Tag>}
              </div>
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
          <MiniBars r={r} w={w} />
          <p className="line-clamp-2 text-[12px] leading-snug text-charcoal/85" title={tip}>
            <span className="mr-1.5 font-mono text-[10px] font-bold text-rose-deep">{L("CHẨN ĐOÁN ▸", "DIAGNOSIS ▸")}</span>
            {tip ?? L("Không có lỗi nổi bật. Giữ nhịp này nhé!", "No major issues. Keep this pace!")}
          </p>
        </div>
      </section>
    );

  if (layout === "wide")
    return (
      <section className="border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]" aria-label={L("Kết quả luyện nói", "Speaking result")}>
        <TitleBar title={L("KẾT QUẢ LUYỆN NÓI", "SPEAKING RESULT")} tone="blush" onClose={onDismiss} />
        <div className="flex gap-4 px-3.5 py-2.5">
          <div className="flex w-[170px] shrink-0 flex-col items-start gap-1.5">
            <span className="relative">
              <ScoreStamp score={r.overallScore} />
              <XpFloat xp={gained} id={practice.at} />
              {isBest && <Celebrate key={practice.at} />}
            </span>
            <p className="text-[14px] font-bold leading-tight text-charcoal">
              {verdict(r.overallScore)}
              {isBest && <span className="ml-1 text-[11px] font-semibold text-rose-deep">{L("★ Kỷ lục mới", "★ New best")}</span>}
            </p>
            <div className="flex flex-wrap gap-1">
              <ComboBadge n={practice.combo} />
              <XpReceipt awards={awards} completeness={r.completenessScore} />
            </div>
            {practice.srsLabel && <Tag className={practice.srs?.kind === "requeue" ? "bg-tile-warn" : "bg-sage"}>⟳ {practice.srsLabel}</Tag>}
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
          <span className="relative">
              <ScoreStamp score={r.overallScore} />
              <XpFloat xp={gained} id={practice.at} />
              {isBest && <Celebrate key={practice.at} />}
            </span>
          <div className="min-w-0 flex-1 space-y-1">
            <p className="text-[15px] font-bold leading-tight text-charcoal">
              {verdict(r.overallScore)}
              {isBest && <span className="ml-2 text-xs font-semibold text-rose-deep">{L("★ Kỷ lục mới", "★ New best")}</span>}
              {r.provider !== "azure" && (
                <span
                  className="ml-2 align-middle text-[11px] font-normal text-charcoal/55"
                  title={L("Điểm này là ước lượng offline (chỉ nghe độ to và nhịp). Cấu hình Azure Speech để chấm phát âm và thanh điệu thật.", "This score is an offline estimate (volume and rhythm only). Configure Azure Speech for real pronunciation and tone scoring.")}
                >
                  {L("· ước lượng", "· estimate")}
                </span>
              )}
            </p>
            <div className="flex flex-wrap gap-1">
              <ComboBadge n={practice.combo} />
              <XpReceipt awards={awards} completeness={r.completenessScore} />
              {practice.srsLabel && (
                <Tag className={practice.srs?.kind === "requeue" ? "bg-tile-warn" : "bg-sage"}>⟳ {practice.srsLabel}</Tag>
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
