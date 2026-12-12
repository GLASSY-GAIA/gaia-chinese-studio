"use client";
import { EDITION } from "@/config/appEdition";
import { levelLabel } from "@/config/editions";
import { L } from "@/i18n/messages";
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
  if (sec < 60) return L(`${sec} giây`, `${sec}s`);
  const m = Math.round(sec / 60);
  return m >= 60 ? L(`${Math.floor(m / 60)} giờ ${m % 60} phút`, `${Math.floor(m / 60)}h ${m % 60}m`) : L(`${m} phút`, `${m} min`);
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
    return <p className="p-4 text-sm text-charcoal/60">{L("Luyện thêm vài câu để thấy thanh điệu nào bạn hay nhầm.", "Practise a few more sentences to see which tones you mix up.")}</p>;
  return (
    <div className="grid gap-5 p-4 lg:grid-cols-2">
      <div className="space-y-4">
        {report.focus && (
          <div className="border-[1.5px] border-charcoal bg-blush-soft p-3">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-rose-deep">{L("Tập trung tuần này", "This week's focus")}</p>
            <p className="mt-1 text-sm">{report.focus.tip}</p>
            <p className="mt-1 text-xs text-charcoal/60">
              {L("Gặp", "Seen")} {report.focus.count} {L("lần", "times")} ({report.focus.rate}% {L("âm tiết", "of syllables")}) · {L("ví dụ", "e.g.")}: <span className="font-mixed">{report.focus.examples.join(", ")}</span>
            </p>
          </div>
        )}
        <div>
          <p className="mb-2 text-xs font-semibold text-charcoal/65">{L("Độ chính xác theo thanh (thanh cần đọc, sau biến điệu)", "Accuracy by tone (target tone, after sandhi)")}</p>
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
          <p className="mb-2 text-xs font-semibold text-charcoal/65">{L("Hay nhầm thành", "Often confused as")}</p>
          {report.confusions.length ? (
            <ul className="space-y-1 text-xs">
              {report.confusions.slice(0, 5).map((c) => (
                <li key={`${c.expected}-${c.heard}`} className="flex items-baseline gap-2">
                  <span className="stamp bg-lavender font-mono">
                    {c.expected === 5 ? L("nhẹ", "neutral") : c.expected} → {c.heard === 5 ? L("nhẹ", "neutral") : c.heard}
                  </span>
                  <span className="font-mono tabular-nums">{c.count}×</span>
                  <span className="truncate font-mixed text-charcoal/60">{c.examples.join(" · ")}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-charcoal/55">{L("Chưa thấy nhầm thanh nào. Tuyệt!", "No tone mix-ups yet. Great!")}</p>
          )}
        </div>
        {report.sandhi.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-semibold text-charcoal/65">{L("Biến điệu", "Tone sandhi")}</p>
            <ul className="space-y-1 text-xs">
              {report.sandhi.map((s) => (
                <li key={s.rule} className="flex items-baseline justify-between gap-2">
                  <span className="font-mixed">{s.label}</span>
                  <span className="font-mono tabular-nums">
                    {s.total - s.missed}/{s.total} {L("đúng", "correct")}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {report.issues.filter((i) => i.kind !== "tone").length > 0 && (
          <div>
            <p className="mb-2 text-xs font-semibold text-charcoal/65">{L("Âm đầu & vần cần chú ý", "Initials & finals to watch")}</p>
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
      {v.hsk && <Tag className="bg-lavender">{levelLabel(EDITION, v.hsk)}</Tag>}
      <span className="w-16 text-right font-mono text-[11px] tabular-nums text-charcoal/65" title={L("Số lần gặp trong nội dung của bạn", "Times seen in your content")}>
        {L("gặp", "seen")} {v.encounters}×
      </span>
      <span className={cx("w-10 text-right font-mono text-xs font-bold tabular-nums", score == null ? "text-charcoal/35" : score < 60 ? "text-rose-deep" : "text-charcoal")}>
        {score ?? "—"}
      </span>
      {savedId || v.savedId ? (
        <span className="w-20 text-right text-[11px] text-charcoal/55">{L("♥ Đã lưu", "♥ Saved")}</span>
      ) : token && v.example ? (
        <Button size="sm" variant="ghost" className="w-20" onClick={() => void toggleVocab(token, v.example!, titleOf(v.example!.contentId))}>
          {L("♡ Lưu từ", "♡ Save word")}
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
      <WindowCard title={L("Thống kê", "Stats")} tone="lavender">
        <div className="space-y-3 p-6 text-center">
          <p className="text-sm text-charcoal/70">{L("Chưa có lượt luyện nói nào. Thống kê, phân tích thanh điệu và từ vựng sẽ xuất hiện sau lượt đầu tiên.", "No speaking attempts yet. Stats, tone analysis and vocabulary appear after your first attempt.")}</p>
          <Link href="/practice" role="button" className="press inline-flex h-9 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-accent px-3.5 text-sm font-bold text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-accent-hover">
            {L("🎙 Bắt đầu luyện nói", "🎙 Start speaking practice")}
          </Link>
        </div>
      </WindowCard>
      </div>
    );

  const { xp, activity, performance: perf } = report;
  return (
    <div className="space-y-8">
      {shelf}
      <Section title="XP" hint={L("XP chỉ đến từ luyện nói và không bao giờ bị trừ.", "XP only comes from speaking practice and is never taken away.")}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Tile label={L("XP trọn đời", "Lifetime XP")} value={xp.lifetime} tone="lavender" />
          <Tile label={L("XP hôm nay", "XP today")} value={`+${xp.today}`} sub={L(`7 ngày: ${xp.last7.reduce((s, d) => s + d.xp, 0)} XP`, `7 days: ${xp.last7.reduce((s, d) => s + d.xp, 0)} XP`)} />
        </div>
      </Section>

      <Section title={L("Hoạt động", "Activity")} hint={L("Bạn đã luyện đều đặn chưa?", "Are you practising regularly?")}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <Tile label={L("Hôm nay", "Today")} value={`${Math.floor(activity.todaySeconds / 60)} / ${goal}`} sub={L("phút nói", "min spoken")} tone="blush" />
          <Tile label={L("Tổng thời gian nói", "Total speaking time")} value={fmtMin(activity.totalSeconds)} />
          <Tile label={L("Chuỗi ngày", "Day streak")} value={`🔥 ${activity.currentStreak}`} sub={L(`dài nhất ${activity.longestStreak}`, `best ${activity.longestStreak}`)} />
          <Tile label={L("Phiên học", "Sessions")} value={activity.sessions} sub={L(`${activity.sessionsThisWeek} phiên trong 7 ngày`, `${activity.sessionsThisWeek} sessions in 7 days`)} />
          <Tile label={L("Ngày đã luyện", "Days practised")} value={activity.activeDays} sub={L(`${activity.attempts} lượt nói`, `${activity.attempts} attempts`)} />
        </div>
      </Section>

      <Section title={L("Kết quả", "Results")} hint={L("Bạn có tiến bộ không?", "Are you improving?")}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Tile
            label={L("Điểm trung bình", "Average score")}
            value={perf.averageScore ?? "—"}
            sub={perf.trend == null ? L("cần thêm dữ liệu để so sánh", "needs more data to compare") : L(`${perf.trend >= 0 ? "▲" : "▼"} ${Math.abs(perf.trend)} so với 7 ngày trước`, `${perf.trend >= 0 ? "▲" : "▼"} ${Math.abs(perf.trend)} vs the previous 7 days`)}
            tone="sage"
          />
          <Tile label={L("Điểm cao nhất", "Best score")} value={perf.bestScore ?? "—"} />
          <Tile label={L("Câu đã luyện", "Sentences practised")} value={perf.sentencesPracticed} />
          <Tile label={L("Đã vững ★", "Mastered ★")} value={perf.mastered} sub={L(`${perf.needsPractice} câu cần luyện`, `${perf.needsPractice} need practice`)} />
        </div>
        <WindowCard title={L("Điểm trung bình theo ngày", "Average score by day")} tone="cream">
          <div className="grid gap-5 p-4 lg:grid-cols-[1fr_220px]">
            <ScoreChart data={perf.byDay} />
            {perf.components && (
              <ul className="space-y-2 text-xs">
                {(
                  [
                    [L("Phát âm", "Pronunciation"), perf.components.pronunciation],
                    [L("Thanh điệu", "Tones"), perf.components.tone],
                    [L("Lưu loát", "Fluency"), perf.components.fluency],
                    [L("Đầy đủ", "Completeness"), perf.components.completeness],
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

      <Section title={L("Phân tích thanh điệu", "Tone analysis")} hint={L(`${tones.syllables} âm tiết từ ${tones.attempts} lượt nói`, `${tones.syllables} syllables from ${tones.attempts} attempts`)}>
        <WindowCard title={L("Thanh điệu còn yếu", "Weak tones")} tone="blush" actions={<Link href="/practice?collection=low_score" className="font-semibold hover:underline">{L("Luyện câu yếu →", "Practise weak sentences →")}</Link>}>
          <ToneAnalyzer report={tones} />
        </WindowCard>
      </Section>

      <Section title={L("Từ vựng của bạn", "Your vocabulary")} hint={L(`${vocab.distinctWords} từ khác nhau trong nội dung của bạn`, `${vocab.distinctWords} distinct words in your content`)}>
        <div className="grid gap-5 lg:grid-cols-2">
          <WindowCard title={L("Gặp nhiều, nói chưa chuẩn", "Frequent, not yet accurate")} tone="blush">
            {vocab.weak.length ? (
              <ul className="divide-y divide-hairline/50">
                {vocab.weak.map((v) => (
                  <VocabRow key={v.word} v={v} titleOf={(id) => titles.get(id) ?? null} />
                ))}
              </ul>
            ) : (
              <p className="p-4 text-sm text-charcoal/55">{L("Chưa có từ nào dưới 75 điểm. Cứ tiếp tục!", "No words below 75 points. Keep going!")}</p>
            )}
          </WindowCard>
          <WindowCard title={L("Gặp nhiều, chưa luyện nói", "Frequent, not yet spoken")} tone="lavender">
            {vocab.unspoken.length ? (
              <ul className="divide-y divide-hairline/50">
                {vocab.unspoken.map((v) => (
                  <VocabRow key={v.word} v={v} titleOf={(id) => titles.get(id) ?? null} />
                ))}
              </ul>
            ) : (
              <p className="p-4 text-sm text-charcoal/55">{L("Thêm bài đọc hoặc video để có gợi ý.", "Add readings or videos to get suggestions.")}</p>
            )}
          </WindowCard>
        </div>
      </Section>
    </div>
  );
}
