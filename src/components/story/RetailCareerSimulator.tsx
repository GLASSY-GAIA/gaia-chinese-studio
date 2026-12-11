"use client";
import {
  Children,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gloss } from "./Gloss";
import { L } from "@/i18n/messages";
import {
  CANDIDATE_LABEL,
  candidateLabel,
  CONSEQUENCE_RULES,
  JOB_LISTINGS,
  KPI_METRICS,
  METERS,
  metersFor,
  OFFER_SHEETS,
  RESUME_SECTIONS,
  RUBRIC,
  STORE_KPIS,
  type MeterId,
} from "@/data/stories/retail/world";
import { memoryMatches } from "@/lib/story/scenarioMemory";
import { storyLabel } from "@/lib/story/storyText";
import { speakNpcLine, stopNpc, useNpcVoice } from "@/lib/story/ttsEngine";
import { playSfx } from "@/lib/story/soundscapeEngine";
import type {
  HskStage,
  RetailBackgroundId,
  ScenarioMemory,
  StoryLevel,
} from "@/types/story";
import { RetailPortrait } from "./art/RetailCareerArt";
import { cx } from "../ui/primitives";
import { overlayCard, pill } from "./storyUi";

/*
 * 💼 求职模拟: the career toolkit that sits in the scene area (it replaces the scene, never covers the
 * dictionary) while the learner looks things up. Five tabs: the job board, the Chinese resume built
 * from what the learner has said, the store KPI dashboard, the offer / pay sheet for the current
 * stage, and the assessment profile (rubric, ten meters, what interviewers remember) with tips from
 * 赵先生, the recruitment consultant. Everything fits the panel: long lists page instead of scrolling.
 * All companies, people and numbers are fictional and illustrative.
 */

type Tab = "jobs" | "resume" | "kpi" | "offer" | "profile";

const TABS: Array<{
  id: Tab;
  zh: string;
  icon: string;
  en: string;
  vi: string;
}> = [
  { id: "jobs", zh: "招聘", icon: "📰", en: "Job board", vi: "Tin tuyển dụng" },
  { id: "resume", zh: "简历", icon: "📝", en: "Resume", vi: "Sơ yếu lý lịch" },
  {
    id: "kpi",
    zh: "数据",
    icon: "📊",
    en: "Store KPIs",
    vi: "Chỉ số cửa hàng",
  },
  {
    id: "offer",
    zh: "薪酬",
    icon: "📄",
    en: "Offer & pay",
    vi: "Offer & lương",
  },
  { id: "profile", zh: "档案", icon: "🎯", en: "Assessment", vi: "Đánh giá" },
];

/** 赵先生's advice for each stage of the journey. */
const ZHAO_TIPS: Record<HskStage, { zh: string; en: string; vi: string }> = {
  1: {
    zh: "先把自我介绍说清楚。",
    en: "Get your self-introduction clear first.",
    vi: "Trước hết nói rõ phần tự giới thiệu.",
  },
  2: {
    zh: "先把自我介绍说清楚。",
    en: "Get your self-introduction clear first.",
    vi: "Trước hết nói rõ phần tự giới thiệu.",
  },
  3: {
    zh: "投简历前先看任职要求，回答要简单、礼貌、具体。",
    en: "Read the requirements before you apply; keep answers simple, polite and specific.",
    vi: "Đọc yêu cầu trước khi nộp hồ sơ; trả lời ngắn gọn, lịch sự, cụ thể.",
  },
  4: {
    zh: "说优点要举一个例子，说缺点要讲你怎么改进。",
    en: "Back each strength with one example; with a weakness, say how you're improving.",
    vi: "Nói điểm mạnh kèm một ví dụ; nói điểm yếu thì kể cách bạn đang cải thiện.",
  },
  5: {
    zh: "业务面试看数字：客流、转化率、客单价，先找原因再给方案。",
    en: "Operations rounds run on numbers: traffic, conversion, basket. Find the cause before the fix.",
    vi: "Vòng nghiệp vụ xoay quanh con số: lượng khách, chuyển đổi, giá trị đơn. Tìm nguyên nhân trước rồi mới đưa giải pháp.",
  },
  6: {
    zh: "谈薪资先了解结构，再给一个有依据的数字；口头意向不等于合同。",
    en: "Learn the pay structure, then give a number you can justify. A verbal offer isn't a contract.",
    vi: "Tìm hiểu cơ cấu lương rồi mới đưa con số có căn cứ. Lời mời miệng chưa phải hợp đồng.",
  },
  7: {
    zh: "管理岗的问题有潜台词：先表态，再讲理由，最后给例子。",
    en: "Management questions have subtext: take a position, give the reason, then an example.",
    vi: "Câu hỏi vị trí quản lý có hàm ý: nêu lập trường, nói lý do, rồi đưa ví dụ.",
  },
  8: {
    zh: "高层面试重判断：讲取舍、讲风险、讲你如何负责。",
    en: "Senior panels test judgement: talk trade-offs, risks and ownership.",
    vi: "Vòng cấp cao kiểm tra phán đoán: nói về đánh đổi, rủi ro và trách nhiệm.",
  },
  9: {
    zh: "最后一轮看格局：结论先行，用数据说话，承认不确定。",
    en: "The final round is about perspective: conclusion first, data behind it, honesty about uncertainty.",
    vi: "Vòng cuối xem tầm nhìn: kết luận trước, số liệu đi kèm, thừa nhận điều chưa chắc chắn.",
  },
};

/** Shows as many items as fit the box and pages through the rest (never scrolls, never cuts text). */
function Paged({
  children,
  className,
  testId,
}: {
  children: ReactNode;
  className?: string;
  testId?: string;
}) {
  const items = Children.toArray(children);
  const box = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(0);
  const [fit, setFit] = useState<number | null>(null);
  const [gen, setGen] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let w = el.clientWidth;
    let h = el.clientHeight;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === w && el.clientHeight === h) return;
      w = el.clientWidth;
      h = el.clientHeight;
      setFit(null);
      setGen((g) => g + 1);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // A different list (another tab, another store): start again from its first page.
  const [count, setCount] = useState(items.length);
  if (count !== items.length) {
    setCount(items.length);
    setStart(0);
    setFit(null);
  }
  useLayoutEffect(() => {
    if (fit !== null) return;
    const el = box.current;
    if (!el) return;
    const limit = el.clientHeight;
    let n = 0;
    for (const c of Array.from(el.children) as HTMLElement[]) {
      if (c.offsetTop + c.offsetHeight > limit + 1) break;
      n++;
    }
    setFit(Math.max(1, n));
  }, [fit, gen, start]);
  const per = fit ?? items.length;
  const shown = items.slice(start, start + per);
  const pages = Math.max(1, Math.ceil(items.length / Math.max(1, per)));
  const page = Math.floor(start / Math.max(1, per)) + 1;
  return (
    <div className={cx("flex min-h-0 flex-1 flex-col gap-1", className)}>
      <div
        ref={box}
        className="relative min-h-0 flex-1 overflow-hidden"
        data-testid={testId}
      >
        {fit === null ? items.slice(start) : shown}
      </div>
      {/* The pager row always keeps its height, so measuring before it shows can't leave the last item half hidden. */}
      <div
        className={cx(
          "flex h-7 shrink-0 items-center justify-end gap-2 text-[12px]",
          !(fit !== null && pages > 1) && "invisible",
        )}
        data-testid={fit !== null && pages > 1 ? "sim-pager" : undefined}
        aria-hidden={!(fit !== null && pages > 1)}
      >
        <button
          type="button"
          className={cx(pill, "h-7 px-2")}
          disabled={start === 0}
          onClick={() => setStart((s) => Math.max(0, s - per))}
          aria-label={L("Trang trước", "Previous page")}
        >
          ‹
        </button>
        <span className="font-mono">
          {page}/{pages}
        </span>
        <button
          type="button"
          className={cx(pill, "h-7 px-2")}
          disabled={start + per >= items.length}
          onClick={() => setStart((s) => s + per)}
          aria-label={L("Trang sau", "Next page")}
        >
          ›
        </button>
      </div>
    </div>
  );
}

const zhCls = "font-zh whitespace-normal break-words leading-relaxed";
const tr = (m: { en: string; vi: string; zh?: string }) =>
  storyLabel(m as Record<string, string>);

function Row({
  label,
  value,
  sub,
}: {
  label: string;
  value: ReactNode;
  sub?: string;
}) {
  return (
    <div className="mb-1 grid grid-cols-[minmax(4.5rem,auto)_1fr] gap-x-2 border-b border-charcoal/15 pb-1 text-[13px]">
      <span lang="zh-Hans" className={cx(zhCls, "font-bold text-charcoal/80")}>
        {label}
      </span>
      <span className="min-w-0">
        <span lang="zh-Hans" className={zhCls}>
          {value}
        </span>
        {sub && (
          <span className="block whitespace-normal break-words text-[11px] leading-snug text-charcoal/65">
            {sub}
          </span>
        )}
      </span>
    </div>
  );
}

function Bar({ value, color = "#1E7F6E" }: { value: number; color?: string }) {
  return (
    <span
      className="relative block h-2 w-full overflow-hidden bg-charcoal/10"
      aria-hidden
    >
      <span
        className="absolute inset-y-0 left-0"
        style={{
          width: `${Math.round(Math.max(0, Math.min(1, value)) * 100)}%`,
          background: color,
        }}
      />
    </span>
  );
}

/* ------------------------------------------------------------------ tabs */

function JobsTab() {
  const [sel, setSel] = useState(JOB_LISTINGS[0].id);
  const job = JOB_LISTINGS.find((j) => j.id === sel)!;
  return (
    <div className="flex min-h-0 flex-1 gap-2 max-[520px]:flex-col">
      <div className="flex min-h-0 flex-col gap-1 min-[521px]:w-[42%] max-[520px]:max-h-[45%]">
        <Paged testId="sim-jobs">
          {JOB_LISTINGS.map((j) => (
            <button
              key={j.id}
              type="button"
              onClick={() => setSel(j.id)}
              aria-pressed={sel === j.id}
              className={cx(
                "mb-1 block w-full rounded-md border-[1.5px] border-charcoal px-2 py-1 text-left",
                sel === j.id ? "bg-[#E3F1EE]" : "bg-paper hover:bg-blush-soft",
              )}
              data-testid="sim-job"
            >
              <span
                lang="zh-Hans"
                className={cx(zhCls, "block text-[13px] font-bold")}
              >
                {j.zh}
              </span>
              <span className="block whitespace-normal break-words text-[11px] leading-snug text-charcoal/70">
                <span lang="zh-Hans" className="font-zh">
                  {j.city}
                </span>{" "}
                · {j.salary}
              </span>
            </button>
          ))}
        </Paged>
      </div>
      <div
        className={cx(
          overlayCard,
          "flex min-h-0 min-w-0 flex-1 flex-col p-2",
        )}
        data-testid="sim-job-detail"
      >
        <Paged>
          <div className="mb-1">
            <span
              lang="zh-Hans"
              className={cx(zhCls, "block text-[15px] font-bold")}
            >
              {job.zh}
            </span>
            <span className="block whitespace-normal break-words text-[11px] text-charcoal/70">
              {tr(job)} · {job.salary}
            </span>
          </div>
          <div className="mb-1 flex flex-wrap gap-1">
            {job.tags.map((t) => (
              <span
                key={t}
                lang="zh-Hans"
                className="font-zh bg-[#E3F1EE] px-2 py-0.5 text-[11px] text-[#155E52]"
              >
                {t}
              </span>
            ))}
          </div>
          <Row label="岗位职责" value={job.duties.join("；")} />
          <Row label="任职要求" value={job.reqs.join("；")} />
          <p className="whitespace-normal break-words text-[11px] leading-snug text-charcoal/60">
            {L(
              "Tin tuyển dụng mô phỏng · công ty hư cấu, mức lương minh họa.",
              "Simulated listing · fictional company, illustrative pay.",
            )}
          </p>
        </Paged>
      </div>
    </div>
  );
}

function ResumeTab({ memory }: { memory: ScenarioMemory }) {
  const cand = memory.candidate ?? {};
  const value = (key?: string) => (key ? candidateLabel(key, cand[key]) : null);
  return (
    <div
      className={cx(overlayCard, "flex min-h-0 flex-1 flex-col p-2")}
      data-testid="sim-resume"
    >
      <Paged>
        <div className="mb-1 flex items-baseline justify-between gap-2 border-b-2 border-[#1E7F6E] pb-1">
          <span lang="zh-Hans" className="font-zh text-[16px] font-bold">
            个人简历 · 陈明
          </span>
          <span className="whitespace-normal break-words text-right text-[11px] text-charcoal/60">
            {L(
              "Điền từ những gì bạn đã nói",
              "Filled in from what you've said",
            )}
          </span>
        </div>
        {RESUME_SECTIONS.map((s) => {
          if (s.id === "basic") {
            const lang = candidateLabel("language", cand.language);
            return (
              <Row
                key={s.id}
                label={s.zh}
                value={`陈明 · ${cand.city ?? "广州"}${lang ? ` · ${lang.zh}` : ""}`}
                sub={tr(s)}
              />
            );
          }
          const v = value(s.key);
          return (
            <Row
              key={s.id}
              label={s.zh}
              value={v?.zh ?? "—"}
              sub={
                v ? tr(v) : L("Chưa nói trong phỏng vấn", "Not mentioned yet")
              }
            />
          );
        })}
        {(["weakness", "goal", "pref", "salary"] as const).map((k) => {
          const v = candidateLabel(k, cand[k]);
          if (!v) return null;
          const label = {
            weakness: "待提升",
            goal: "职业目标",
            pref: "工作偏好",
            salary: "薪资期望",
          }[k];
          return <Row key={k} label={label} value={v.zh} sub={tr(v)} />;
        })}
      </Paged>
    </div>
  );
}

function KpiTab() {
  const [store, setStore] = useState(STORE_KPIS[1].id);
  const s = STORE_KPIS.find((x) => x.id === store)!;
  const fmt = (k: (typeof KPI_METRICS)[number]["key"], v: number) =>
    k === "traffic" ? v.toLocaleString("en-US") : String(v);
  const best = (k: (typeof KPI_METRICS)[number]) => {
    const vals = STORE_KPIS.map((x) => x[k.key]);
    return k.better === "high" ? Math.max(...vals) : Math.min(...vals);
  };
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-1" data-testid="sim-kpi">
      <div className="flex shrink-0 flex-wrap gap-1">
        {STORE_KPIS.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={store === x.id}
            onClick={() => setStore(x.id)}
            {...gloss(x.zh)}
            className={cx(
              pill,
              "h-8 px-2 text-[12px]",
              store === x.id && "!bg-[#E3F1EE]",
            )}
          >
            <span lang="zh-Hans" className="font-zh">
              {x.zh}
            </span>
          </button>
        ))}
      </div>
      <div
        className={cx(
          overlayCard,
          "flex min-h-0 flex-1 flex-col p-2",
        )}
      >
        <Paged className="[&>div:first-child]:grid [&>div:first-child]:auto-rows-min [&>div:first-child]:grid-cols-2 [&>div:first-child]:gap-1 min-[640px]:[&>div:first-child]:grid-cols-4">
          {KPI_METRICS.map((k) => {
            const v = s[k.key];
            const top = v === best(k);
            return (
              <div
                key={k.key}
                className="border border-charcoal/20 bg-paper px-2 py-1"
                data-testid="sim-kpi-card"
              >
                <span
                  lang="zh-Hans"
                  className={cx(zhCls, "block text-[12px] text-charcoal/70")}
                >
                  {k.zh}
                </span>
                <span
                  className="block text-[16px] font-bold"
                  style={{ color: top ? "#1E7F6E" : "#2B2438" }}
                >
                  {fmt(k.key, v)}
                  <span
                    lang="zh-Hans"
                    className="font-zh ml-0.5 text-[11px] font-normal text-charcoal/60"
                  >
                    {k.unit}
                  </span>
                </span>
                <span className="block whitespace-normal break-words text-[10px] leading-snug text-charcoal/60">
                  {tr(k)}
                </span>
              </div>
            );
          })}
          <div className="col-span-full bg-[#FFF7EA] px-2 py-1 text-[12px]">
            <span lang="zh-Hans" className={zhCls}>
              环比 {s.salesMoM > 0 ? "+" : ""}
              {s.salesMoM}% · 员工 {s.staff} 人
            </span>
            <span className="block whitespace-normal break-words text-[10px] text-charcoal/60">
              {L(
                "Số liệu minh họa của cửa hàng hư cấu.",
                "Illustrative data for a fictional store.",
              )}
            </span>
          </div>
        </Paged>
      </div>
    </div>
  );
}

function OfferTab({ level }: { level: HskStage }) {
  const sheet =
    level >= 9
      ? OFFER_SHEETS[2]
      : level >= 7
        ? OFFER_SHEETS[1]
        : OFFER_SHEETS[0];
  return (
    <div
      className={cx(overlayCard, "flex min-h-0 flex-1 flex-col p-2")}
      data-testid="sim-offer"
    >
      <Paged>
        <div className="mb-1">
          <span
            lang="zh-Hans"
            className={cx(zhCls, "block text-[14px] font-bold")}
          >
            {sheet.title.zh}
          </span>
          <span className="block whitespace-normal break-words text-[11px] text-charcoal/65">
            {tr(sheet.title)}
          </span>
        </div>
        {sheet.rows.map((r) => (
          <Row key={r.zh} label={r.zh} value={r.value} sub={tr(r)} />
        ))}
        <div
          className="border-[1.5px] border-dashed border-[#D7282F] px-2 py-1"
          data-testid="sim-offer-status"
        >
          <span
            lang="zh-Hans"
            className={cx(zhCls, "block text-[12px] font-bold text-[#B0222A]")}
          >
            {sheet.status.zh}
          </span>
          <span className="block whitespace-normal break-words text-[11px] text-charcoal/70">
            {tr(sheet.status)}
          </span>
        </div>
      </Paged>
    </div>
  );
}

/** Meter fill: share of each meter's scenes the learner has finished in this story. */
function useMeters(levels: StoryLevel[], done: Record<string, number>) {
  return useMemo(() => {
    const total = new Map<MeterId, number>();
    const got = new Map<MeterId, number>();
    for (const lv of levels)
      for (const a of lv.arcs)
        for (const e of a.events)
          for (const m of metersFor(
            e.backgroundId as RetailBackgroundId,
            e.npcId,
            lv.level,
          )) {
            total.set(m, (total.get(m) ?? 0) + 1);
            if (done[e.id]) got.set(m, (got.get(m) ?? 0) + 1);
          }
    return Object.fromEntries(
      METERS.map((m) => [
        m.id,
        (got.get(m.id) ?? 0) / Math.max(1, total.get(m.id) ?? 1),
      ]),
    ) as Record<MeterId, number>;
  }, [levels, done]);
}

function ProfileTab({
  levels,
  done,
  memory,
  level,
}: {
  levels: StoryLevel[];
  done: Record<string, number>;
  memory: ScenarioMemory;
  level: HskStage;
}) {
  const [view, setView] = useState<"rubric" | "meters" | "memory">("rubric");
  const m = useMeters(levels, done);
  const avg = (...ids: MeterId[]) =>
    ids.reduce((s, id) => s + m[id], 0) / ids.length;
  const scores = [
    avg("listening", "speaking", "vocab", "reading"),
    m.retail,
    m.analysis,
    m.business,
    m.confidence,
    avg("negotiation", "leadership"),
  ];
  const total = RUBRIC.reduce((s, r, i) => s + r.weight * scores[i], 0);
  const languageTrack = avg("listening", "speaking", "reading", "vocab");
  const businessTrack = avg(
    "business",
    "retail",
    "analysis",
    "negotiation",
    "leadership",
    "confidence",
  );
  const active = CONSEQUENCE_RULES.filter((r) => memoryMatches(memory, r.when));
  const tip = ZHAO_TIPS[level];
  const zhaoSpeaking = useNpcVoice(
    (s) => s.speaking && s.npcId === "rjob_zhao",
  );
  return (
    <div
      className="flex min-h-0 flex-1 flex-col gap-1"
      data-testid="sim-profile"
    >
      <div className="flex shrink-0 flex-wrap gap-1">
        {(
          [
            ["rubric", "评估", L("Thang đánh giá", "Rubric")],
            ["meters", "能力", L("10 chỉ số", "10 meters")],
            [
              "memory",
              "记忆",
              L("Người phỏng vấn nhớ gì", "What they remember"),
            ],
          ] as const
        ).map(([id, zh, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            onClick={() => setView(id)}
            className={cx(
              pill,
              "h-8 px-2 text-[12px]",
              view === id && "!bg-[#E3F1EE]",
            )}
            {...gloss(zh, label)}
          >
            <span lang="zh-Hans" className="font-zh">
              {zh}
            </span>
            <span className="max-sm:hidden">{label}</span>
          </button>
        ))}
      </div>
      <div
        className={cx(
          overlayCard,
          "flex min-h-0 flex-1 flex-col p-2",
        )}
      >
        {view === "rubric" && (
          <Paged key="rubric">
            <div
              className="mb-1 grid grid-cols-2 gap-2 text-[12px]"
              data-testid="sim-tracks"
            >
              <div>
                <span lang="zh-Hans" className="font-zh font-bold">
                  语言能力
                </span>{" "}
                <span className="text-charcoal/60">
                  {L("Ngôn ngữ", "Language")}
                </span>
                <Bar value={languageTrack} color="#2F5D8C" />
              </div>
              <div>
                <span lang="zh-Hans" className="font-zh font-bold">
                  专业能力
                </span>{" "}
                <span className="text-charcoal/60">
                  {L("Chuyên môn", "Professional")}
                </span>
                <Bar value={businessTrack} />
              </div>
            </div>
            {RUBRIC.map((r, i) => (
              <div
                key={r.zh}
                className="mb-1 grid grid-cols-[1fr_auto] items-center gap-x-2 text-[12px]"
                data-testid="sim-rubric-row"
              >
                <span className="min-w-0 whitespace-normal break-words">
                  <span lang="zh-Hans" className="font-zh font-bold">
                    {r.zh}
                  </span>{" "}
                  <span className="text-charcoal/60">{tr(r)}</span>
                </span>
                <span className="font-mono">{r.weight}%</span>
                <span className="col-span-2">
                  <Bar value={scores[i]} />
                </span>
              </div>
            ))}
            <div className="text-[12px]">
              <span lang="zh-Hans" className="font-zh font-bold">
                模拟总评 {Math.round(total)} / 100
              </span>
              <span className="block whitespace-normal break-words text-[10px] leading-snug text-charcoal/60">
                {L(
                  "Mô hình đánh giá dùng cho học tập, không phải tiêu chuẩn tuyển dụng thật của công ty nào.",
                  "An educational scoring model, not any company's real hiring standard.",
                )}
              </span>
            </div>
          </Paged>
        )}
        {view === "meters" && (
          <Paged
            key="meters"
            className="[&>div:first-child]:grid [&>div:first-child]:auto-rows-min [&>div:first-child]:grid-cols-1 [&>div:first-child]:gap-x-3 min-[480px]:[&>div:first-child]:grid-cols-2"
          >
            {METERS.map((x) => (
              <div
                key={x.id}
                className="mb-1 text-[12px]"
                data-testid="sim-meter"
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="min-w-0 whitespace-normal break-words">
                    <span lang="zh-Hans" className="font-zh font-bold">
                      {x.zh}
                    </span>{" "}
                    <span className="text-charcoal/60">{tr(x)}</span>
                  </span>
                  <span className="font-mono">
                    {Math.round(m[x.id] * 100)}%
                  </span>
                </span>
                <Bar value={m[x.id]} />
              </div>
            ))}
          </Paged>
        )}
        {view === "memory" && (
          <Paged key="memory">
            {active.length === 0 && (
              <p className="whitespace-normal break-words text-[12px] text-charcoal/70">
                {L(
                  "Chưa có gì. Câu trả lời của bạn sẽ được người phỏng vấn sau nhớ lại.",
                  "Nothing yet. Later interviewers will remember what you answer.",
                )}
              </p>
            )}
            {active.map((r) => (
              <div
                key={r.when}
                className="mb-1 border border-charcoal/20 bg-paper px-2 py-1 text-[12px]"
                data-testid="sim-consequence"
              >
                <span lang="zh-Hans" className="font-zh font-bold">
                  {r.who}
                </span>
                <span className="block whitespace-normal break-words leading-snug">
                  {tr(r.effect)}
                </span>
              </div>
            ))}
            {Object.keys(memory.candidate ?? {}).length > 0 && (
              <p className="whitespace-normal break-words text-[10px] text-charcoal/55">
                {L("Đã ghi nhớ", "Remembered")}:{" "}
                {
                  Object.keys(memory.candidate ?? {}).filter(
                    (k) => CANDIDATE_LABEL[k],
                  ).length
                }
              </p>
            )}
          </Paged>
        )}
      </div>
      {/* 赵先生, the recruitment consultant: one tip for the current stage, read aloud on request. */}
      <div
        className="flex shrink-0 items-center gap-2 border-[1.5px] border-charcoal bg-[#F3F7FB] p-1.5"
        data-testid="sim-zhao"
      >
        <RetailPortrait
          id="rjob_zhao"
          size={34}
          mood={zhaoSpeaking ? "welcoming" : "idle"}
        />
        <span className="min-w-0 flex-1 text-[12px]">
          <span lang="zh-Hans" className={cx(zhCls, "block")}>
            <b>赵先生：</b>
            {tip.zh}
          </span>
          <span className="block whitespace-normal break-words text-[10px] leading-snug text-charcoal/65">
            {tr(tip)}
          </span>
        </span>
        <button
          type="button"
          className={cx(pill, "h-8 w-8 shrink-0 px-0")}
          aria-label={L("Nghe", "Listen")}
          onClick={() =>
            zhaoSpeaking
              ? stopNpc()
              : void speakNpcLine(tip.zh, "rjob_zhao", 0.95)
          }
        >
          {zhaoSpeaking ? "■" : "🔊"}
        </button>
      </div>
    </div>
  );
}

export function RetailCareerSimulator({
  level,
  levels,
  memory,
  done,
  onClose,
}: {
  level: HskStage;
  levels: StoryLevel[];
  memory: ScenarioMemory;
  done: Record<string, number>;
  onClose(): void;
}) {
  const [tab, setTab] = useState<Tab>(
    level >= 5 && level <= 6 ? "kpi" : level >= 7 ? "profile" : "jobs",
  );
  return (
    <div
      className="absolute inset-0 flex flex-col gap-1.5 bg-[#EEF2F5] p-2 pt-[52px] sm:p-3 sm:pt-[58px]"
      data-testid="retail-simulator"
    >
      <div
        className="flex shrink-0 items-center gap-1"
        role="tablist"
        aria-label="求职模拟"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => {
              setTab(t.id);
              playSfx(
                t.id === "offer" || t.id === "resume" ? "paper" : "clink",
              );
            }}
            className={cx(
              pill,
              "h-8 min-w-0 flex-1 gap-1 whitespace-nowrap px-1 text-[12px] max-sm:gap-0.5 max-sm:text-[11px]",
              tab === t.id && "!bg-[#E3F1EE]",
            )}
            {...gloss(t.zh, { en: t.en, vi: t.vi })}
            data-testid={`sim-tab-${t.id}`}
          >
            <span aria-hidden className="max-[400px]:hidden">
              {t.icon}
            </span>
            <span lang="zh-Hans" className="font-zh">
              {t.zh}
            </span>
          </button>
        ))}
        <button
          type="button"
          className={cx(pill, "h-8 w-8 shrink-0 px-0")}
          onClick={onClose}
          aria-label={L("Đóng", "Close")}
          data-testid="sim-close"
        >
          ✕
        </button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col" role="tabpanel">
        {tab === "jobs" && <JobsTab />}
        {tab === "resume" && <ResumeTab memory={memory} />}
        {tab === "kpi" && <KpiTab />}
        {tab === "offer" && <OfferTab level={level} />}
        {tab === "profile" && (
          <ProfileTab
            levels={levels}
            done={done}
            memory={memory}
            level={level}
          />
        )}
      </div>
      <p className="shrink-0 whitespace-normal break-words text-center text-[10px] leading-snug text-charcoal/55">
        {L(
          "Mô phỏng học tập · 星禾零售 là công ty hư cấu.",
          "Learning simulation · 星禾零售 is a fictional company.",
        )}
      </p>
    </div>
  );
}
