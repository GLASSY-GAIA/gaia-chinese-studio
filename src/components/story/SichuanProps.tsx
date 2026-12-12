"use client";
import { useMemo, useState, type ReactNode } from "react";
import { L } from "@/i18n/messages";
import { DOC_CLIPS, DOC_THESES, MARKET_ITEMS, REVIEWS, SKEWER_PRICE, SKEWERS, stallMath, type ReviewVerdict } from "@/data/stories/sichuan/world";
import { speakWord } from "@/lib/services/speak-word";
import { storyLabel } from "@/lib/story/storyText";
import type { CulinaryPropGoal, InteractivePropConfig, PropSelection } from "@/types/story";
import { cx } from "../ui/primitives";
import { gloss } from "./Gloss";
import { AppSheet } from "./AppSheet";
import type { PropHelp } from "./propHelpTypes";

/*
 * 四川街头美食探索记: six in-scene widgets. Each returns a PropSelection so what the learner then
 * says really contains their choice ({dish} = the phrase, {total} = the number):
 *
 *   flavor_spice_profiler    辣度 + 麻度 (+ 解辣) for a bowl          → "微辣，少放花椒"
 *   wet_market_scale_cart    weigh items in 两, check the bill         → "半斤猪肉、一斤青菜和二两红花椒", total ¥
 *   skewer_pot_counter       pick 串串 / 钵钵鸡 sticks, count them     → "八串", total ¥
 *   stall_unit_economics     price a bowl, read cost and 利润率        → "十二块", total = margin %
 *   dianping_review_auditor  sort reviews: 真实 / 炒作 / 不公平        → "两条真实、两条炒作、两条不公平"
 *   documentary_storyboard   pick a thesis and consented clips         → "我留下了五段有同意的素材"
 *
 * Retro stationery look: square containers, 1.5px ink borders, 3px offset shadows; only buttons are
 * rounded, and every button carries a gloss tooltip. Prices are simulated teaching data.
 */

const btn = "press inline-flex h-8 items-center justify-center gap-1 rounded-md border-[1.5px] border-charcoal px-2.5 text-[12px] font-bold shadow-[1.5px_1.5px_0_var(--ink-shadow)] disabled:opacity-40";
const ZH_NUM = ["零", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十"];
const DIGIT = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
/** Counting number: 两 on its own (两串, 两块), 二 inside compounds (十二, 二十二). */
const zhNum = (n: number): string => {
  if (n <= 10) return ZH_NUM[n];
  if (n < 20) return `十${DIGIT[n % 10] === "零" ? "" : DIGIT[n % 10]}`;
  if (n < 100) return `${DIGIT[Math.floor(n / 10)]}十${n % 10 ? DIGIT[n % 10] : ""}`;
  return String(n);
};
const joinZh = (parts: string[]) => (parts.length <= 1 ? (parts[0] ?? "") : `${parts.slice(0, -1).join("、")}和${parts[parts.length - 1]}`);
const joinLang = (parts: string[], and: string) => (parts.length <= 1 ? (parts[0] ?? "") : `${parts.slice(0, -1).join(", ")}${and}${parts[parts.length - 1]}`);
const money = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

function Shell({ title, sub, testId, children, wide }: { title: string; sub: string; testId: string; children: ReactNode; wide?: boolean }) {
  return (
    <AppSheet testId={testId} title={title} prompt={<>◆ {sub}</>} tone="#C4473A" wide={wide}>
      {children}
    </AppSheet>
  );
}

function Confirm({ ok, hint, onClick, label }: { ok: boolean; hint: string; onClick(): void; label?: string }) {
  return (
    <div className="sticky -bottom-3 z-10 -mx-3 -mb-3 flex items-center gap-2 border-t-[1.5px] border-dashed border-charcoal/40 bg-[#FFFAF6] px-3 pb-3 pt-2">
      <span className={cx("min-w-0 flex-1 text-[11.5px] leading-snug", ok ? "text-[#2F7F5A]" : "text-charcoal/65")} data-testid="prop-goal-hint">
        {ok ? "✓ " : "◆ "}
        {hint}
      </span>
      <button type="button" disabled={!ok} onClick={onClick} data-testid="prop-confirm" className={cx(btn, "bg-accent text-on-accent")} {...gloss("确认", { en: "Confirm", vi: "Xác nhận" }, { lookup: false })}>
        {label ?? L("Xong", "Done")}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ flavor & spice profiler */

export const LA_LEVELS = [
  { zh: "不辣", en: "not spicy", vi: "không cay" },
  { zh: "微辣", en: "mildly spicy", vi: "cay nhẹ" },
  { zh: "中辣", en: "medium spicy", vi: "cay vừa" },
  { zh: "特辣", en: "extra spicy", vi: "siêu cay" },
] as const;
export const MA_LEVELS = [
  { zh: "不要花椒", en: "no Sichuan pepper", vi: "không hoa tiêu" },
  { zh: "少放花椒", en: "less Sichuan pepper", vi: "ít hoa tiêu" },
  { zh: "多放花椒", en: "extra Sichuan pepper", vi: "nhiều hoa tiêu" },
] as const;
const COOL = { zh: "再来一碗冰粉", en: "plus a bowl of bingfen to cool down", vi: "thêm một bát thạch băng phấn để giải cay" };

export function flavorSelection(la: number, ma: number, cool: boolean): PropSelection {
  const a = LA_LEVELS[la];
  const b = MA_LEVELS[ma];
  return {
    zh: cool ? `${a.zh}，${COOL.zh}` : `${a.zh}，${b.zh}`,
    byLang: { en: cool ? `${a.en}, ${COOL.en}` : `${a.en}, ${b.en}`, vi: cool ? `${a.vi}, ${COOL.vi}` : `${a.vi}, ${b.vi}` },
    ids: [`la:${la}`, `ma:${ma}`, ...(cool ? ["cool"] : [])],
  };
}

export function flavorMatches(goal: CulinaryPropGoal | undefined, la: number, ma: number, cool: boolean): boolean {
  if (!goal) return true;
  if (goal.la != null && la !== goal.la) return false;
  if (goal.cool) return cool;
  if (goal.ma != null && ma !== goal.ma) return false;
  return true;
}

export function FlavorSpiceProfiler({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const goal = config.culinary;
  const [la, setLa] = useState(goal?.cool ? 3 : 2);
  const [ma, setMa] = useState(2);
  const [cool, setCool] = useState(false);
  const ok = flavorMatches(goal, la, ma, cool);
  const sel = flavorSelection(la, ma, cool);
  return (
    <Shell title={`口味调节 · ${goal?.dish ?? "一碗面"}`} sub={storyLabel(config.promptLabelByLang)} testId="prop-flavor-profiler">
      <div className="text-[11px] font-bold text-charcoal/70">{L("Độ cay 辣度", "Heat 辣度")}</div>
      <div className="flex flex-wrap gap-1">
        {LA_LEVELS.map((l, i) => (
          <button key={l.zh} type="button" aria-pressed={la === i} onClick={() => { setLa(i); void speakWord(l.zh); }} className={cx(btn, la === i ? "bg-[#C4473A] text-white" : "bg-paper")} data-testid={`la-${i}`} {...gloss(l.zh, { en: l.en, vi: l.vi })}>
            <span lang="zh-Hans" className="font-zh">{"🌶".repeat(i) || "○"} {l.zh}</span>
          </button>
        ))}
      </div>
      <div className="text-[11px] font-bold text-charcoal/70">{L("Độ tê 麻度", "Numbing 麻度")}</div>
      <div className="flex flex-wrap gap-1">
        {MA_LEVELS.map((m, i) => (
          <button key={m.zh} type="button" aria-pressed={ma === i} onClick={() => { setMa(i); void speakWord(m.zh); }} className={cx(btn, ma === i ? "bg-[#7E3F5E] text-white" : "bg-paper")} data-testid={`ma-${i}`} {...gloss(m.zh, { en: m.en, vi: m.vi })}>
            <span lang="zh-Hans" className="font-zh">{m.zh}</span>
          </button>
        ))}
      </div>
      {goal?.cool && (
        <button type="button" aria-pressed={cool} onClick={() => setCool((v) => !v)} className={cx(btn, cool ? "bg-[#2F8F8A] text-white" : "bg-paper")} data-testid="cool-bingfen" {...gloss("冰粉", { en: "bingfen jelly, cools the heat", vi: "thạch băng phấn, giải cay" })}>
          <span lang="zh-Hans" className="font-zh">🧊 冰粉 · 解辣</span>
        </button>
      )}
      <div className="border-[1.5px] border-charcoal bg-[#FFF3E2] px-2 py-1.5" data-testid="flavor-summary">
        <div lang="zh-Hans" className="font-zh text-[15px] font-bold">{sel.zh}</div>
        <div className="text-[11px] text-charcoal/65">{storyLabel(sel.byLang)}</div>
      </div>
      <Confirm ok={ok} hint={ok ? L("Đúng yêu cầu, giờ nói với chủ quán.", "Matches the brief; now say it to the cook.") : storyLabel(config.promptLabelByLang)} onClick={() => onConfirm(sel)} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ wet market scale & cart */

/** 两 → spoken weight: 5 两 = 半斤, 10 两 = 一斤, 2 两 = 二两. */
export function liangZh(liang: number): string {
  if (liang === 5) return "半斤";
  if (liang % 10 === 0) return `${zhNum(liang / 10)}斤`;
  if (liang > 10) return `${zhNum(Math.floor(liang / 10))}斤${zhNum(liang % 10)}两`;
  return `${liang === 2 ? "二" : zhNum(liang)}两`;
}

export function cartSelection(cart: Array<[string, number]>): PropSelection {
  const rows = cart.filter(([, l]) => l > 0).map(([id, l]) => ({ it: MARKET_ITEMS.find((m) => m.id === id)!, l })).filter((r) => r.it);
  const total = Math.round(rows.reduce((s, r) => s + (r.it.perJin * r.l) / 10, 0) * 10) / 10;
  return {
    zh: joinZh(rows.map((r) => `${liangZh(r.l)}${r.it.zh}`)),
    byLang: {
      en: joinLang(rows.map((r) => `${r.l / 10} jin of ${r.it.en}`), " and "),
      vi: joinLang(rows.map((r) => `${r.l / 10} cân ${r.it.vi}`), " và "),
    },
    ids: rows.map((r) => `${r.it.id}:${r.l}`),
    total,
  };
}

export function WetMarketScaleCart({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const goal = config.culinary?.cart ?? [];
  const [w, setW] = useState<Record<string, number>>({});
  const [tip, setTip] = useState<string | null>(null);
  const cart = MARKET_ITEMS.map((m) => [m.id, w[m.id] ?? 0] as [string, number]);
  const sel = cartSelection(cart);
  const ok = goal.length > 0 && goal.every(([id, l]) => (w[id] ?? 0) === l) && cart.filter(([, l]) => l > 0).length === goal.length;
  const step = (id: string, d: number) => setW((v) => ({ ...v, [id]: Math.max(0, Math.min(30, (v[id] ?? 0) + d)) }));
  return (
    <Shell title="菜市场 · 秤和购物篮" sub={storyLabel(config.promptLabelByLang)} testId="prop-scale-cart" wide>
      <p className="text-[11px] text-charcoal/65">{L("10 两 = 1 cân (斤) = 500 g. Giá là dữ liệu mô phỏng.", "10 两 = 1 斤 = 500 g. Prices are simulated.")}</p>
      <ul className="space-y-1">
        {MARKET_ITEMS.map((m) => (
          <li key={m.id} className="flex items-center gap-1.5 border-[1.5px] border-charcoal/30 bg-paper px-1.5 py-1" data-testid={`cart-${m.id}`}>
            <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setTip(tip === m.id ? null : m.id)} {...gloss(m.zh, { en: m.en, vi: m.vi })}>
              <span lang="zh-Hans" className="font-zh text-[13px] font-bold">{m.zh}</span>
              <span className="ml-1 font-mono text-[10.5px] text-charcoal/60">¥{m.perJin}/斤</span>
            </button>
            <button type="button" className={cx(btn, "h-7 w-7 bg-paper px-0")} onClick={() => step(m.id, -1)} aria-label={`- ${m.zh}`} {...gloss("减", { en: "less (1 两)", vi: "bớt (1 lạng)" }, { lookup: false })}>−</button>
            <span lang="zh-Hans" className="w-14 text-center font-zh text-[12px]" data-testid={`liang-${m.id}`}>{(w[m.id] ?? 0) ? liangZh(w[m.id]) : "—"}</span>
            <button type="button" className={cx(btn, "h-7 w-7 bg-paper px-0")} onClick={() => step(m.id, 1)} aria-label={`+ ${m.zh}`} {...gloss("加", { en: "more (1 两)", vi: "thêm (1 lạng)" }, { lookup: false })}>+</button>
          </li>
        ))}
      </ul>
      {tip && (
        <p lang="zh-Hans" className="border-l-4 border-[#C4473A] bg-[#FFF3E2] px-2 py-1 font-zh text-[12px]" data-testid="market-tip">
          {MARKET_ITEMS.find((m) => m.id === tip)?.tip.zh} <span className="block text-[11px] text-charcoal/60">{storyLabel(MARKET_ITEMS.find((m) => m.id === tip)!.tip)}</span>
        </p>
      )}
      <div className="flex items-baseline justify-between border-[1.5px] border-charcoal bg-[#FFF3E2] px-2 py-1" data-testid="cart-total">
        <span lang="zh-Hans" className="min-w-0 truncate font-zh text-[12.5px]">{sel.zh || "—"}</span>
        <span className="font-mono text-[15px] font-bold">¥{money(sel.total ?? 0)}</span>
      </div>
      <Confirm ok={ok} hint={ok ? L("Cân đúng. Giờ tự tính tổng với chú.", "Weighed right. Now check the total out loud.") : storyLabel(config.promptLabelByLang)} onClick={() => onConfirm(sel)} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ skewer pot counter */

export function skewerSelection(counts: Record<string, number>): PropSelection {
  const rows = SKEWERS.filter((s) => (counts[s.id] ?? 0) > 0);
  const n = rows.reduce((s, r) => s + counts[r.id], 0);
  const total = rows.reduce((s, r) => s + counts[r.id] * SKEWER_PRICE[r.kind], 0);
  return { zh: `${zhNum(n)}串`, byLang: { en: `${n} skewers`, vi: `${n} xiên` }, ids: rows.flatMap((r) => Array.from({ length: counts[r.id] }, () => r.id)), total };
}

export function SkewerPotCounter({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const goal = config.culinary;
  const target = goal?.sticks ?? 8;
  const bobo = goal?.mode === "bobo";
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [counted, setCounted] = useState(false);
  const sel = skewerSelection(counts);
  const n = sel.ids.length;
  const add = (id: string, d: number) => {
    setCounted(false);
    setCounts((c) => ({ ...c, [id]: Math.max(0, Math.min(target, (c[id] ?? 0) + d)) }));
  };
  const ok = n === target && counted;
  return (
    <Shell title={bobo ? "钵钵鸡 · 数签签" : "串串香 · 数竹签"} sub={storyLabel(config.promptLabelByLang)} testId="prop-skewer-counter" wide>
      <p className="text-[11px] text-charcoal/65">
        {L(`荤 ¥${SKEWER_PRICE.meat}/xiên · 素 ¥${SKEWER_PRICE.veg}/xiên (giá mô phỏng)`, `荤 meat ¥${SKEWER_PRICE.meat} · 素 veg ¥${SKEWER_PRICE.veg} a stick (simulated)`)}
      </p>
      <div className="grid grid-cols-2 gap-1">
        {SKEWERS.map((s) => (
          <div key={s.id} className="flex items-center gap-1 border-[1.5px] border-charcoal/30 bg-paper px-1 py-0.5" data-testid={`skewer-${s.id}`}>
            <span className="h-3 w-3 shrink-0 border border-charcoal" style={{ background: s.color }} />
            <span lang="zh-Hans" className="min-w-0 flex-1 truncate font-zh text-[12px]" {...gloss(s.zh, { en: s.en, vi: s.vi })}>
              {s.zh}
              <span className="ml-1 text-[10px] text-charcoal/55">{s.kind === "meat" ? "荤" : "素"}</span>
            </span>
            <button type="button" className={cx(btn, "h-6 w-6 bg-paper px-0")} onClick={() => add(s.id, -1)} aria-label={`- ${s.zh}`} {...gloss("放回", { en: "put back", vi: "để lại" }, { lookup: false })}>−</button>
            <span className="w-4 text-center font-mono text-[12px]">{counts[s.id] ?? 0}</span>
            <button type="button" className={cx(btn, "h-6 w-6 bg-paper px-0")} onClick={() => add(s.id, 1)} aria-label={`+ ${s.zh}`} {...gloss("拿一串", { en: "take a skewer", vi: "lấy một xiên" }, { lookup: false })}>+</button>
          </div>
        ))}
      </div>
      <div className="flex min-h-10 flex-wrap items-end gap-[3px] border-[1.5px] border-charcoal bg-[#3A2F2A] px-2 py-1" data-testid="stick-tray" aria-label={`${n} / ${target}`}>
        {sel.ids.map((id, i) => <span key={i} className="h-8 w-[3px] bg-[#E3C48A]" style={{ boxShadow: `0 -6px 0 ${SKEWERS.find((s) => s.id === id)?.color}` }} />)}
        <span className="ml-auto font-mono text-[11px] text-white">{n}/{target}</span>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" disabled={n !== target} onClick={() => { setCounted(true); void speakWord(`${sel.zh}，一共${money(sel.total ?? 0)}块`); }} className={cx(btn, "bg-paper")} data-testid="count-sticks" {...gloss("数签", { en: "count the sticks", vi: "đếm que" })}>
          {L("Đếm que", "Count sticks")}
        </button>
        {counted && <span className="font-mono text-[15px] font-bold" data-testid="skewer-total">¥{money(sel.total ?? 0)}</span>}
      </div>
      <Confirm ok={ok} hint={ok ? L("Đã đếm. Giờ báo tổng tiền.", "Counted. Now say the total.") : L(`Chọn đúng ${target} xiên rồi bấm đếm.`, `Pick exactly ${target} sticks, then count.`)} onClick={() => onConfirm(sel)} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ stall unit economics */

const yuanZh = (p: number) => (Number.isInteger(p) ? `${zhNum(p)}块` : `${zhNum(Math.floor(p))}块五`);

export function stallSelection(price: number): PropSelection {
  const m = stallMath(price);
  return { zh: yuanZh(price), byLang: { en: `¥${money(price)}`, vi: `${money(price)} tệ` }, ids: [`price:${price}`], total: Math.round(m.margin) };
}

export function StallUnitEconomics({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const goal = config.culinary?.margin ?? 15;
  const [price, setPrice] = useState(9);
  const m = useMemo(() => stallMath(price), [price]);
  const ok = m.margin >= goal && price <= 16;
  const rows: Array<[string, string, string]> = [
    ["食材成本", L("Nguyên liệu / bát", "Ingredients / bowl"), `¥4.5`],
    ["房租+人工+水电", L("Cố định / bát", "Fixed costs / bowl"), `¥${m.fixedPerBowl.toFixed(1)}`],
    ["总成本", L("Tổng chi phí / bát", "Total cost / bowl"), `¥${m.cost.toFixed(1)}`],
    ["每碗利润", L("Lãi / bát", "Profit / bowl"), `¥${m.profit.toFixed(1)}`],
    ["月利润", L("Lãi / tháng", "Profit / month"), `¥${Math.round(m.monthly).toLocaleString()}`],
  ];
  return (
    <Shell title="小店账本 · 一碗面的利润" sub={storyLabel(config.promptLabelByLang)} testId="prop-stall-economics" wide>
      <div className="flex items-center gap-2">
        <button type="button" className={cx(btn, "w-8 bg-paper px-0")} onClick={() => setPrice((p) => Math.max(6, p - 0.5))} {...gloss("降价", { en: "lower the price", vi: "giảm giá" })}>−</button>
        <div className="flex-1 text-center">
          <div lang="zh-Hans" className="font-zh text-[11px] text-charcoal/60">一碗担担面</div>
          <div className="font-mono text-[22px] font-bold" data-testid="stall-price">¥{money(price)}</div>
        </div>
        <button type="button" className={cx(btn, "w-8 bg-paper px-0")} onClick={() => setPrice((p) => Math.min(20, p + 0.5))} {...gloss("涨价", { en: "raise the price", vi: "tăng giá" })}>+</button>
      </div>
      <table className="w-full border-[1.5px] border-charcoal text-[12px]">
        <tbody>
          {rows.map(([zh, tr, v]) => (
            <tr key={zh} className="border-b border-charcoal/20">
              <td className="px-1.5 py-0.5"><span lang="zh-Hans" className="font-zh font-bold">{zh}</span> <span className="text-[10.5px] text-charcoal/55">{tr}</span></td>
              <td className="px-1.5 text-right font-mono">{v}</td>
            </tr>
          ))}
          <tr className={ok ? "bg-[#E3F2E7]" : "bg-[#FDE8E4]"}>
            <td className="px-1.5 py-1"><span lang="zh-Hans" className="font-zh font-bold">利润率</span> <span className="text-[10.5px] text-charcoal/55">{L("Biên lợi nhuận", "Margin")}</span></td>
            <td className="px-1.5 text-right font-mono text-[14px] font-bold" data-testid="stall-margin">{m.margin.toFixed(0)}%</td>
          </tr>
        </tbody>
      </table>
      <p className="text-[10.5px] text-charcoal/55">{L("Số liệu mô phỏng: 220 bát/ngày, 28 ngày, thuê 9.000, lương 12.000, điện nước 2.400 tệ/tháng.", "Simulated: 220 bowls/day, 28 days, rent 9,000, wages 12,000, utilities 2,400 yuan a month.")}</p>
      <Confirm ok={ok} hint={ok ? L(`Biên ≥ ${goal}% và giá ≤ 16 tệ.`, `Margin ≥ ${goal}% and price ≤ ¥16.`) : L(`Cần biên ≥ ${goal}% mà giá ≤ 16 tệ.`, `Need ≥ ${goal}% margin at ≤ ¥16.`)} onClick={() => onConfirm(stallSelection(price))} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ review auditor */

export const VERDICTS: Array<{ id: ReviewVerdict; zh: string; en: string; vi: string }> = [
  { id: "real", zh: "真实", en: "genuine", vi: "thật" },
  { id: "hype", zh: "炒作", en: "hype", vi: "thổi phồng" },
  { id: "unfair", zh: "不公平", en: "unfair", vi: "không công bằng" },
];

export function reviewSelection(picks: Record<string, ReviewVerdict>): PropSelection {
  const count = (v: ReviewVerdict) => Object.values(picks).filter((x) => x === v).length;
  const parts = VERDICTS.map((v) => ({ v, n: count(v.id) })).filter((x) => x.n);
  return {
    zh: parts.map((x) => `${zhNum(x.n)}条${x.v.zh}`).join("、"),
    byLang: { en: parts.map((x) => `${x.n} ${x.v.en}`).join(", "), vi: parts.map((x) => `${x.n} ${x.v.vi}`).join(", ") },
    ids: Object.entries(picks).map(([id, v]) => `${id}:${v}`),
  };
}

export function DianpingReviewAuditor({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const [picks, setPicks] = useState<Record<string, ReviewVerdict>>({});
  const all = REVIEWS.every((r) => picks[r.id]);
  const right = REVIEWS.filter((r) => picks[r.id] === r.verdict).length;
  const ok = all && right >= REVIEWS.length - 1;
  return (
    <Shell title="评价核查 · 口碑还是炒作？" sub={storyLabel(config.promptLabelByLang)} testId="prop-review-auditor" wide>
      <p className="text-[10.5px] text-charcoal/55">{L("Đánh giá hư cấu, giao diện mô phỏng.", "Fictional reviews in a mock-up layout.")}</p>
      <ul className="space-y-1.5">
        {REVIEWS.map((r) => {
          const p = picks[r.id];
          const shown = all && p;
          return (
            <li key={r.id} className="border-[1.5px] border-charcoal bg-paper p-1.5" data-testid={`review-${r.id}`} data-verdict={p}>
              <div className="flex items-center gap-1 text-[10.5px]">
                <span className="border border-charcoal bg-[#FFF3E2] px-1 font-bold">{r.app}</span>
                <span lang="zh-Hans" className="font-zh text-charcoal/70">{r.user}</span>
                <span className="ml-auto text-[#E2A93B]">{"★".repeat(r.stars)}<span className="text-charcoal/20">{"★".repeat(5 - r.stars)}</span></span>
              </div>
              <p lang="zh-Hans" className="my-1 font-zh text-[12.5px] leading-snug">{r.zh}</p>
              <p className="text-[10.5px] leading-snug text-charcoal/55">{storyLabel({ en: r.en, vi: r.vi })}</p>
              <div className="mt-1 flex flex-wrap gap-1">
                {VERDICTS.map((v) => (
                  <button key={v.id} type="button" aria-pressed={p === v.id} onClick={() => setPicks((x) => ({ ...x, [r.id]: v.id }))} className={cx(btn, "h-7", p === v.id ? (shown && v.id !== r.verdict ? "bg-[#E7A93B] text-charcoal" : "bg-charcoal text-white") : "bg-paper")} {...gloss(v.zh, { en: v.en, vi: v.vi })}>
                    <span lang="zh-Hans" className="font-zh">{v.zh}</span>
                  </button>
                ))}
                {shown && <span className="ml-auto self-center text-[11px]">{p === r.verdict ? "✓" : `→ ${VERDICTS.find((v) => v.id === r.verdict)?.zh}`}</span>}
              </div>
            </li>
          );
        })}
      </ul>
      <Confirm ok={ok} hint={all ? L(`${right}/${REVIEWS.length} đúng.`, `${right}/${REVIEWS.length} right.`) : L("Phân loại cả sáu đánh giá.", "Sort all six reviews.")} onClick={() => onConfirm(reviewSelection(picks))} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ documentary storyboard */

const CONSENT_ZH: Record<string, string> = { signed: "已签字", verbal: "口头同意", refused: "拒绝", withdrawn: "已撤回" };

export function storyboardSelection(thesis: string | null, clips: string[]): PropSelection {
  const n = clips.length;
  const t = DOC_THESES.find((x) => x.id === thesis);
  const zh = t ? `论点是“${t.zh}”，我留下了${zhNum(n)}段有同意的素材` : `我留下了${zhNum(n)}段有同意的素材`;
  return {
    zh,
    byLang: { en: t ? `the thesis is "${t.en}", with ${n} consented clips` : `I kept ${n} consented clips`, vi: t ? `luận điểm là "${t.vi}", giữ ${n} đoạn có đồng ý` : `tôi giữ ${n} đoạn có sự đồng ý` },
    ids: [...(thesis ? [thesis] : []), ...clips],
  };
}

export function storyboardOk(set: string | undefined, thesis: string | null, clips: string[]): boolean {
  const bad = clips.some((id) => {
    const c = DOC_CLIPS.find((x) => x.id === id);
    return !c || c.consent === "refused" || c.consent === "withdrawn";
  });
  if (bad || clips.length < 3) return false;
  if (set === "final") return DOC_THESES.find((t) => t.id === thesis)?.ok === true;
  return true;
}

export function DocumentaryStoryboard({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const set = config.culinary?.set;
  const final = set === "final";
  const [thesis, setThesis] = useState<string | null>(null);
  const [clips, setClips] = useState<string[]>([]);
  const ok = storyboardOk(set, thesis, clips);
  const picked = DOC_THESES.find((t) => t.id === thesis);
  const toggle = (id: string) => setClips((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  return (
    <Shell title={final ? "定剪 · 《一口四川》" : "素材审查 · 知情同意"} sub={storyLabel(config.promptLabelByLang)} testId="prop-storyboard" wide>
      {final && (
        <div className="space-y-1">
          <div className="text-[11px] font-bold text-charcoal/70">{L("Luận điểm 论点", "Thesis 论点")}</div>
          {DOC_THESES.map((t) => (
            <button key={t.id} type="button" aria-pressed={thesis === t.id} onClick={() => setThesis(t.id)} className={cx(btn, "h-auto w-full justify-start py-1 text-left", thesis === t.id ? "bg-charcoal text-white" : "bg-paper")} data-testid={`thesis-${t.id}`} {...gloss("论点", { en: t.en, vi: t.vi })}>
              <span lang="zh-Hans" className="font-zh text-[12px] leading-snug">{t.zh}</span>
            </button>
          ))}
          {picked && <p className={cx("text-[11px]", picked.ok ? "text-[#2F7F5A]" : "text-[#B3261E]")}>{picked.ok ? "✓ " : "✗ "}{storyLabel(picked.why)}</p>}
        </div>
      )}
      <div className="text-[11px] font-bold text-charcoal/70">{L("Đoạn phim 素材", "Clips 素材")}</div>
      <ul className="space-y-1">
        {DOC_CLIPS.map((c) => {
          const on = clips.includes(c.id);
          const blocked = c.consent === "refused" || c.consent === "withdrawn";
          return (
            <li key={c.id}>
              <button type="button" aria-pressed={on} onClick={() => toggle(c.id)} className={cx(btn, "h-auto w-full justify-start gap-2 py-1 text-left", on ? (blocked ? "bg-[#FDE8E4]" : "bg-[#E3F2E7]") : "bg-paper")} data-testid={`clip-${c.id}`} {...gloss("素材", { en: c.en, vi: c.vi })}>
                <span className="w-4 shrink-0 text-center">{on ? "☑" : "☐"}</span>
                <span className="min-w-0 flex-1">
                  <span lang="zh-Hans" className="block font-zh text-[12px] leading-snug">{c.zh}</span>
                  <span className="block text-[10px] font-normal text-charcoal/55">{c.place} · <span lang="zh-Hans" className="font-zh">{CONSENT_ZH[c.consent]}</span>{c.tone === "sensational" ? " · 煽情" : ""}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <Confirm
        ok={ok}
        hint={ok ? L(`${clips.length} đoạn, đều có sự đồng ý.`, `${clips.length} clips, all with consent.`) : clips.some((id) => ["c3", "c6"].includes(id)) ? L("Có đoạn bị từ chối hoặc đã rút lại.", "A clip was refused or withdrawn.") : final && !picked?.ok ? L("Chọn luận điểm có tư liệu chứng minh.", "Pick a thesis the footage supports.") : L("Giữ ít nhất 3 đoạn có đồng ý.", "Keep at least 3 consented clips.")}
        onClick={() => onConfirm(storyboardSelection(final ? thesis : null, clips))}
      />
    </Shell>
  );
}

/* ------------------------------------------------------------------ hints & answers */

/** Step-by-step hints and the worked answer for each 四川 widget (see PropHelpBar). */
export function sichuanHelp(config: InteractivePropConfig): PropHelp {
  const goal = config.culinary;
  switch (config.type) {
    case "flavor_spice_profiler": {
      const la = goal?.la ?? (goal?.cool ? 3 : 2);
      const ma = goal?.ma ?? 2;
      const cool = Boolean(goal?.cool);
      return {
        hints: [
          L(`Độ cay: chọn ${LA_LEVELS[la].zh} (${LA_LEVELS[la].vi}).`, `Heat: pick ${LA_LEVELS[la].zh} (${LA_LEVELS[la].en}).`),
          cool ? L("Chọn món giải cay 冰粉 (thạch băng phấn).", "Pick the cooling remedy 冰粉 (bingfen).") : L(`Độ tê: chọn ${MA_LEVELS[ma].zh} (${MA_LEVELS[ma].vi}).`, `Numbing: pick ${MA_LEVELS[ma].zh} (${MA_LEVELS[ma].en}).`),
          L("Khi dòng dưới chuyển xanh, bấm Xong.", "When the line at the bottom turns green, tap Done."),
        ],
        answer: flavorSelection(la, ma, cool),
      };
    }
    case "wet_market_scale_cart": {
      const cart = goal?.cart ?? [];
      const items = cart.map(([id, l]) => `${liangZh(l)} ${MARKET_ITEMS.find((m) => m.id === id)?.zh ?? id}`).join("、");
      return {
        hints: [
          L("10 两 = 1 斤 (cân). Dùng + / − để cân từng món.", "10 两 = 1 斤 (jin). Use + / − to weigh each item."),
          L(`Cần cân: ${items}. Các món khác để 0.`, `Weigh exactly: ${items}. Leave the rest at 0.`),
          L("Khi dòng dưới chuyển xanh, bấm Xong.", "When the line at the bottom turns green, tap Done."),
        ],
        answer: cartSelection(cart),
      };
    }
    case "skewer_pot_counter": {
      const target = goal?.sticks ?? 8;
      const counts = skewerAnswer(target);
      return {
        hints: [
          L(`Bấm + để lấy đúng ${target} xiên (bộ đếm ở khay que).`, `Tap + to take exactly ${target} skewers (the tray counts them).`),
          L(`Rồi bấm “Đếm que”: 荤 ¥${SKEWER_PRICE.meat}/xiên, 素 ¥${SKEWER_PRICE.veg}/xiên.`, `Then tap “Count sticks”: 荤 ¥${SKEWER_PRICE.meat}, 素 ¥${SKEWER_PRICE.veg} a stick.`),
        ],
        answer: skewerSelection(counts),
      };
    }
    case "stall_unit_economics": {
      const margin = goal?.margin ?? 15;
      const price = stallAnswer(margin);
      return {
        hints: [
          L(`Bấm + / − để đổi giá một bát; cần biên lợi nhuận ≥ ${margin}%.`, `Use + / − to change the bowl price; you need a margin of at least ${margin}%.`),
          L("Giá không được quá 16 tệ, nếu không khách sẽ bỏ đi.", "Keep the price at ¥16 or less, or customers walk away."),
          L(`Thử ¥${money(price)}.`, `Try ¥${money(price)}.`),
        ],
        answer: stallSelection(price),
      };
    }
    case "dianping_review_auditor":
      return {
        hints: [
          L("Thật (真实): kể chi tiết cụ thể như giá, thời gian chờ, hương vị.", "Genuine (真实): specific details such as price, waiting time, taste."),
          L("Thổi phồng (炒作): khẩu hiệu “nhất”, nhiều 🔥, chỉ nói ảnh đẹp.", "Hype (炒作): “No. 1” slogans, lots of 🔥, only about photos."),
          L("Không công bằng (不公平): chê điều quán không kiểm soát được.", "Unfair (不公平): blames the stall for something it can't control."),
        ],
        answer: reviewSelection(Object.fromEntries(REVIEWS.map((r) => [r.id, r.verdict]))),
      };
    case "documentary_storyboard": {
      const final = goal?.set === "final";
      const clips = DOC_CLIPS.filter((c) => c.consent !== "refused" && c.consent !== "withdrawn").map((c) => c.id);
      const thesis = final ? (DOC_THESES.find((t) => t.ok)?.id ?? null) : null;
      return {
        hints: [
          L("Bỏ mọi đoạn bị từ chối hoặc rút lại sự đồng ý (偷拍, 撤回).", "Drop every clip whose consent was refused or withdrawn (偷拍, 撤回)."),
          L("Giữ ít nhất 3 đoạn có sự đồng ý.", "Keep at least 3 clips with consent."),
          ...(final ? [L("Chọn luận điểm mà tư liệu thật sự chứng minh, không nói quá.", "Pick the thesis the footage really supports, without overclaiming.")] : []),
        ],
        answer: storyboardSelection(thesis, clips),
      };
    }
    default:
      return { hints: [], answer: null };
  }
}

/** A valid pick of `target` skewers: meat and veg alternately. */
function skewerAnswer(target: number): Record<string, number> {
  const counts: Record<string, number> = {};
  for (let i = 0; i < target; i++) {
    const s = SKEWERS[i % SKEWERS.length];
    counts[s.id] = (counts[s.id] ?? 0) + 1;
  }
  return counts;
}

/** The lowest bowl price (¥6–16, in ¥0.5 steps) that keeps the margin. */
function stallAnswer(margin: number): number {
  for (let p = 6; p <= 16; p += 0.5) if (stallMath(p).margin >= margin) return p;
  return 16;
}

/** The widget for a culinary prop, or null for any other prop type. */
export function SichuanProp({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  switch (config.type) {
    case "flavor_spice_profiler":
      return <FlavorSpiceProfiler config={config} onConfirm={onConfirm} />;
    case "wet_market_scale_cart":
      return <WetMarketScaleCart config={config} onConfirm={onConfirm} />;
    case "skewer_pot_counter":
      return <SkewerPotCounter config={config} onConfirm={onConfirm} />;
    case "stall_unit_economics":
      return <StallUnitEconomics config={config} onConfirm={onConfirm} />;
    case "dianping_review_auditor":
      return <DianpingReviewAuditor config={config} onConfirm={onConfirm} />;
    case "documentary_storyboard":
      return <DocumentaryStoryboard config={config} onConfirm={onConfirm} />;
    default:
      return null;
  }
}
