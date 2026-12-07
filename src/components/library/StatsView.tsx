"use client";
import Link from "next/link";
import { type ReactNode, useMemo } from "react";
import { buildStats } from "@/lib/analytics/stats";
import { analyzeTones, type ToneReport } from "@/lib/analytics/tones";
import { useLedger } from "@/lib/analytics/useLedger";
import { analyzeVocab, type VocabInsight } from "@/lib/analytics/vocab";
import { useProgress } from "@/lib/state/progress";
import { useSaved } from "@/lib/state/saved";
import { useSettings } from "@/lib/state/settings";
import { Button, cx, Meter, Tag, WindowCard } from "../ui/primitives";
import { ScoreChart } from "./ScoreChart";
import { BadgeShelf } from "../gamify/Gamify";

/*
 * STAT — two questions, kept apart:
 *   Hoạt động (activity): did I show up?   minutes, streaks, sessions
 *   Kết quả (performance): am I improving?  scores, progression, mastery
 * plus the Tone Weakness Analyzer and Personal Vocabulary Intelligence.
 */

const fmtMin = (sec: number) => {
  if (sec < 60) return `${sec} giây`;
  const m = Math.round(sec / 60);
  return m >= 60 ? `${Math.floor(m / 60)} giờ ${m % 60} phút` : `${m} phút`;
};

function Tile({ label, value, sub, tone = "paper" }: { label: string; value: ReactNode; sub?: ReactNode; tone?: "paper" | "blush" | "sage" | "lavender" }) {
  return (
    <div className={cx("border-[1.5px] border-charcoal px-3 py-2.5", { paper: "bg-paper", blush: "bg-blush", sage: "bg-sage", lavender: "bg-lavender" }[tone])}>
      <p className="text-[11px] font-semibold text-charcoal/65">{label}</p>
      <p className="font-mono text-xl font-bold tabular-nums leading-tight">{value}</p>
      {sub && <p className="text-[11px] text-charcoal/60">{sub}</p>}
    </div>
  );
}

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-baseline gap-2">
        <h2 className="text-sm font-bold uppercase tracking-wider">{title}</h2>
        {hint && <span className="text-xs text-charcoal/55">{hint}</span>}
      </div>
      {children}
    </section>
  );
}

const toneColor = (pct: number | null) => (pct == null ? "bg-tile-none" : pct >= 80 ? "bg-sage-deep" : pct >= 60 ? "bg-amber" : "bg-rose");

function ToneAnalyzer({ report }: { report: ToneReport }) {
  if (report.syllables < 5)
    return <p className="p-4 text-sm text-charcoal/60">Luyện thêm vài câu để thấy thanh điệu nào bạn hay nhầm.</p>;
  return (
    <div className="grid gap-5 p-4 lg:grid-cols-2">
      <div className="space-y-4">
        {report.focus && (
          <div className="border-[1.5px] border-charcoal bg-blush-soft p-3">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-rose-deep">Tập trung tuần này</p>
            <p className="mt-1 text-sm">{report.focus.tip}</p>
            <p className="mt-1 text-xs text-charcoal/60">
              Gặp {report.focus.count} lần ({report.focus.rate}% âm tiết) · ví dụ: <span className="font-mixed">{report.focus.examples.join(", ")}</span>
            </p>
          </div>
        )}
        <div>
          <p className="mb-2 text-xs font-semibold text-charcoal/65">Độ chính xác theo thanh (thanh cần đọc, sau biến điệu)</p>
          <ul className="space-y-1.5">
            {report.tones.map((t) => (
              <li key={t.tone} className="grid grid-cols-[72px_1fr_88px] items-center gap-2 text-xs">
                <span>{t.label}</span>
                <Meter value={t.pct ?? 0} className="h-3" color={toneColor(t.pct)} />
                <span className="text-right font-mono tabular-nums text-charcoal/75">{t.pct == null ? `— (${t.total})` : `${t.pct}% · ${t.total}`}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <p className="mb-2 text-xs font-semibold text-charcoal/65">Hay nhầm thành</p>
          {report.confusions.length ? (
            <ul className="space-y-1 text-xs">
              {report.confusions.slice(0, 5).map((c) => (
                <li key={`${c.expected}-${c.heard}`} className="flex items-baseline gap-2">
                  <span className="stamp bg-lavender font-mono">
                    {c.expected === 5 ? "nhẹ" : c.expected} → {c.heard === 5 ? "nhẹ" : c.heard}
                  </span>
                  <span className="font-mono tabular-nums">{c.count}×</span>
                  <span className="truncate font-mixed text-charcoal/60">{c.examples.join(" · ")}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-charcoal/55">Chưa thấy nhầm thanh nào. Tuyệt!</p>
          )}
        </div>
        {report.sandhi.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-semibold text-charcoal/65">Biến điệu</p>
            <ul className="space-y-1 text-xs">
              {report.sandhi.map((s) => (
                <li key={s.rule} className="flex items-baseline justify-between gap-2">
                  <span className="font-mixed">{s.label}</span>
                  <span className="font-mono tabular-nums">
                    {s.total - s.missed}/{s.total} đúng
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {report.issues.filter((i) => i.kind !== "tone").length > 0 && (
          <div>
            <p className="mb-2 text-xs font-semibold text-charcoal/65">Âm đầu & vần cần chú ý</p>
            <ul className="space-y-1.5 text-xs">
              {report.issues
                .filter((i) => i.kind !== "tone")
                .slice(0, 3)
                .map((i) => (
                  <li key={i.key}>
                    <span className="font-mono tabular-nums">{i.count}×</span> {i.tip}
                  </li>
                ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function VocabRow({ v, titleOf }: { v: VocabInsight; titleOf: (contentId: string) => string | null }) {
  const savedId = useSaved((s) => s.byHeadword[v.word]);
  const toggleVocab = useSaved((s) => s.toggleVocab);
  const token = v.example?.tokens.find((t) => t.text === v.word);
  const score = v.speakScore ?? v.recallScore;
  return (
    <li className="flex items-center gap-3 px-4 py-2">
      <span lang="zh-Hans" className="font-zh text-lg">
        {v.word}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-charcoal/70">{v.pinyin}</span>
        {v.gloss && <span className="block truncate text-[11px] text-charcoal/55">{v.gloss}</span>}
      </span>
      {v.hsk && <Tag className="bg-lavender">HSK {v.hsk}</Tag>}
      <span className="w-16 text-right font-mono text-[11px] tabular-nums text-charcoal/65" title="Số lần gặp trong nội dung của bạn">
        gặp {v.encounters}×
      </span>
      <span className={cx("w-10 text-right font-mono text-xs font-bold tabular-nums", score == null ? "text-charcoal/35" : score < 60 ? "text-rose-deep" : "text-charcoal")}>
        {score ?? "—"}
      </span>
      {savedId || v.savedId ? (
        <span className="w-20 text-right text-[11px] text-charcoal/55">♥ Đã lưu</span>
      ) : token && v.example ? (
        <Button size="sm" variant="ghost" className="w-20" onClick={() => void toggleVocab(token, v.example!, titleOf(v.example!.contentId))}>
          ♡ Lưu từ
        </Button>
      ) : (
        <span className="w-20" />
      )}
    </li>
  );
}

export function StatsView() {
  const { data } = useLedger({ sentences: true });
  const stats = useProgress((s) => s.stats);
  const saved = useSaved((s) => s.items);
  const goal = useSettings((s) => s.settings.dailySpeakingGoalMin);

  const report = useMemo(
    () => (data ? buildStats(data.attempts, data.events, stats, saved, { totalSpeakingSeconds: data.totalSpeakingSeconds ?? undefined }) : null),
    [data, stats, saved],
  );
  const tones = useMemo(() => (data ? analyzeTones(data.attempts) : null), [data]);
  const vocab = useMemo(() => (data ? analyzeVocab(data.sentences, data.attempts, saved) : null), [data, saved]);
  const titles = useMemo(() => new Map((data?.content ?? []).map((c) => [c.id, c.title])), [data]);

  const counted = (data?.attempts ?? []).filter((a) => a.completenessScore >= 50 && a.durationMs >= 800);
  const shelf = <BadgeShelf takes={counted.length} bestScore={counted.reduce((m, a) => Math.max(m, a.overallScore), 0)} />;
  if (!data || !report || !tones || !vocab) return <div className="h-72 animate-pulse border-[1.5px] border-charcoal bg-paper" />;

  if (!report.activity.attempts)
    return (
      <div className="space-y-6">
      {shelf}
      <WindowCard title="Thống kê" tone="lavender">
        <div className="space-y-3 p-6 text-center">
          <p className="text-sm text-charcoal/70">Chưa có lượt luyện nói nào. Thống kê, phân tích thanh điệu và từ vựng sẽ xuất hiện sau lượt đầu tiên.</p>
          <Link href="/practice" role="button" className="press inline-flex h-9 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-rose px-3.5 text-sm font-bold text-cream shadow-[2px_2px_0_#37343A] hover:bg-rose-deep">
            🎙 Bắt đầu luyện nói
          </Link>
        </div>
      </WindowCard>
      </div>
    );

  const { xp, activity, performance: perf } = report;
  return (
    <div className="space-y-8">
      {shelf}
      <Section title="XP" hint="XP chỉ đến từ luyện nói và không bao giờ bị trừ.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Tile label="XP trọn đời" value={xp.lifetime} tone="lavender" />
          <Tile label="XP hôm nay" value={`+${xp.today}`} sub={`7 ngày: ${xp.last7.reduce((s, d) => s + d.xp, 0)} XP`} />
        </div>
      </Section>

      <Section title="Hoạt động" hint="Bạn đã luyện đều đặn chưa?">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <Tile label="Hôm nay" value={`${Math.floor(activity.todaySeconds / 60)} / ${goal}`} sub="phút nói" tone="blush" />
          <Tile label="Tổng thời gian nói" value={fmtMin(activity.totalSeconds)} />
          <Tile label="Chuỗi ngày" value={`🔥 ${activity.currentStreak}`} sub={`dài nhất ${activity.longestStreak}`} />
          <Tile label="Phiên học" value={activity.sessions} sub={`${activity.sessionsThisWeek} phiên trong 7 ngày`} />
          <Tile label="Ngày đã luyện" value={activity.activeDays} sub={`${activity.attempts} lượt nói`} />
        </div>
      </Section>

      <Section title="Kết quả" hint="Bạn có tiến bộ không?">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Tile
            label="Điểm trung bình"
            value={perf.averageScore ?? "—"}
            sub={perf.trend == null ? "cần thêm dữ liệu để so sánh" : `${perf.trend >= 0 ? "▲" : "▼"} ${Math.abs(perf.trend)} so với 7 ngày trước`}
            tone="sage"
          />
          <Tile label="Điểm cao nhất" value={perf.bestScore ?? "—"} />
          <Tile label="Câu đã luyện" value={perf.sentencesPracticed} />
          <Tile label="Đã vững ★" value={perf.mastered} sub={`${perf.needsPractice} câu cần luyện`} />
        </div>
        <WindowCard title="Điểm trung bình theo ngày" tone="cream">
          <div className="grid gap-5 p-4 lg:grid-cols-[1fr_220px]">
            <ScoreChart data={perf.byDay} />
            {perf.components && (
              <ul className="space-y-2 text-xs">
                {(
                  [
                    ["Phát âm", perf.components.pronunciation],
                    ["Thanh điệu", perf.components.tone],
                    ["Lưu loát", perf.components.fluency],
                    ["Đầy đủ", perf.components.completeness],
                  ] as const
                ).map(([label, v]) => (
                  <li key={label} className="grid grid-cols-[72px_1fr_28px] items-center gap-2">
                    <span>{label}</span>
                    <Meter value={v} className="h-3" />
                    <span className="text-right font-mono tabular-nums">{v}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </WindowCard>
      </Section>

      <Section title="Phân tích thanh điệu" hint={`${tones.syllables} âm tiết từ ${tones.attempts} lượt nói`}>
        <WindowCard title="Thanh điệu còn yếu" tone="blush" actions={<Link href="/practice?collection=low_score" className="font-semibold hover:underline">Luyện câu yếu →</Link>}>
          <ToneAnalyzer report={tones} />
        </WindowCard>
      </Section>

      <Section title="Từ vựng của bạn" hint={`${vocab.distinctWords} từ khác nhau trong nội dung của bạn`}>
        <div className="grid gap-5 lg:grid-cols-2">
          <WindowCard title="Gặp nhiều, nói chưa chuẩn" tone="blush">
            {vocab.weak.length ? (
              <ul className="divide-y divide-hairline/50">
                {vocab.weak.map((v) => (
                  <VocabRow key={v.word} v={v} titleOf={(id) => titles.get(id) ?? null} />
                ))}
              </ul>
            ) : (
              <p className="p-4 text-sm text-charcoal/55">Chưa có từ nào dưới 75 điểm. Cứ tiếp tục!</p>
            )}
          </WindowCard>
          <WindowCard title="Gặp nhiều, chưa luyện nói" tone="lavender">
            {vocab.unspoken.length ? (
              <ul className="divide-y divide-hairline/50">
                {vocab.unspoken.map((v) => (
                  <VocabRow key={v.word} v={v} titleOf={(id) => titles.get(id) ?? null} />
                ))}
              </ul>
            ) : (
              <p className="p-4 text-sm text-charcoal/55">Thêm bài đọc hoặc video để có gợi ý.</p>
            )}
          </WindowCard>
        </div>
      </Section>
    </div>
  );
}
