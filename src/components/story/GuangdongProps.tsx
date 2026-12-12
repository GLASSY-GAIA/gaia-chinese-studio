"use client";
import { useState, type ReactNode } from "react";
import { L } from "@/i18n/messages";
import {
  ASSEMBLY_ORDER,
  CRITERIA,
  DEPOSIT_OPTIONS,
  FAN_MODEL,
  FAN_PARTS,
  GANTT_TASKS,
  INCOTERMS,
  MOTOR_LOTS,
  NOISE_LIMIT_DB,
  PRICE_TIERS,
  ROOT_CAUSES,
  SAMPLES,
  SCORE_WEIGHTS,
  SHORTAGE_FIXES,
  SPLIT_PLANS,
  STANDARD_MOQ,
  SUBSTITUTES,
  SUPPLIERS,
  TRADE_DOCS,
  TRIAL_SHIPMENT,
  weightedScore,
  zhNum,
} from "@/data/stories/guangdong/world";
import { speakWord } from "@/lib/services/speak-word";
import { storyLabel } from "@/lib/story/storyText";
import type { GuangdongPropGoal, InteractivePropConfig, PropSelection } from "@/types/story";
import { cx } from "../ui/primitives";
import { AppSheet } from "./AppSheet";
import type { PropHelp } from "./propHelpTypes";
import { gloss } from "./Gloss";

/*
 * 广东工厂参观记: six in-scene manufacturing and trade widgets. Each returns a PropSelection so what
 * the learner then says really contains their result ({dish} = the phrase, {total} = the number):
 *
 *   fan_component_inspector      exploded GD-F12 fan: assembly order, the part behind noise, cord & buttons
 *   quotation_moq_negotiator     报价单 tiers, a trial order under the 起订量, 定金 / 尾款, a volume order
 *   production_gantt_tracker     the 25-day plan, a late motor batch, a substitute chip
 *   qc_root_cause_matrix         motor lots vs the 48 dB limit: the root cause, then the stock to quarantine
 *   supplier_scorecard_auditor   Dongguan vs Foshan: the real price gap, then the weighted scores
 *   incoterm_export_doc_checker  FOB documents for the trial shipment, then a split-shipment plan
 *
 * Factories, prices and documents are simulated teaching data (no real companies).
 */

const TONE = "#FF3737";
const btn = "press inline-flex h-8 items-center justify-center gap-1 rounded-md border-[1.5px] border-charcoal px-2.5 text-[12px] font-bold shadow-[1.5px_1.5px_0_var(--ink-shadow)] disabled:opacity-40";
const card = "border-[1.5px] border-charcoal/30 bg-paper px-2 py-1.5";
const GOOD = "bg-[#E3F2E7]";
const BAD = "bg-[#FDE8E4]";
const sel = (zh: string, en: string, vi: string, ids: string[], extra: Partial<PropSelection> = {}): PropSelection => ({ zh, byLang: { en, vi }, ids, ...extra });
/** Amounts as said aloud: 162000 → 十六万两千 (两 before 千 / 万). */
export const yuanZh = (n: number) => zhNum(n).replace(/(^|万)二(千|万)/g, "$1两$2").replace(/^二万/, "两万");
const money = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

function Shell({ title, sub, testId, children, icon }: { title: string; sub: string; testId: string; children: ReactNode; icon?: string }) {
  return (
    <AppSheet testId={testId} title={title} prompt={<>◆ {sub}</>} tone={TONE} icon={icon} wide>
      {children}
    </AppSheet>
  );
}

function Confirm({ ok, hint, onClick }: { ok: boolean; hint: string; onClick(): void }) {
  return (
    <div className="sticky -bottom-3 z-10 -mx-3 -mb-3 flex items-center gap-2 border-t-[1.5px] border-dashed border-charcoal/40 bg-[#FFFAF6] px-3 pb-3 pt-2">
      <span className={cx("min-w-0 flex-1 text-[11.5px] leading-snug", ok ? "text-[#2F7F5A]" : "text-charcoal/65")} data-testid="prop-goal-hint">
        {ok ? "✓ " : "◆ "}
        {hint}
      </span>
      <button type="button" disabled={!ok} onClick={onClick} data-testid="prop-confirm" className={cx(btn, "bg-accent text-on-accent")} {...gloss("确认", { en: "Confirm", vi: "Xác nhận" }, { lookup: false })}>
        {L("Xong", "Done")}
      </button>
    </div>
  );
}

const Zh = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span lang="zh-Hans" className={cx("font-zh", className)}>
    {children}
  </span>
);

/** A row of choice buttons; the right one turns green, a wrong one red once picked. */
function Choices<T extends { id: string; zh: string; en: string; vi: string }>({ items, picked, right, onPick, testPrefix, extra }: { items: readonly T[]; picked: string | null; right: string; onPick(id: string): void; testPrefix: string; extra?: (t: T) => ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      {items.map((t) => (
        <button key={t.id} type="button" aria-pressed={picked === t.id} onClick={() => { onPick(t.id); void speakWord(t.zh); }} className={cx(btn, "h-auto justify-start gap-2 py-1 text-left font-normal", picked === t.id ? (t.id === right ? GOOD : BAD) : "bg-paper")} data-testid={`${testPrefix}-${t.id}`} {...gloss(t.zh, { en: t.en, vi: t.vi })}>
          <Zh className="min-w-0 flex-1 text-[12.5px] leading-snug">{t.zh}</Zh>
          {extra?.(t)}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ 1 · fan component inspector */

const PART = (id: string) => FAN_PARTS.find((p) => p.id === id)!;

export function fanSelection(mode: GuangdongPropGoal["mode"]): PropSelection {
  if (mode === "noise") return sel("电机", "the motor", "động cơ", ["motor"]);
  if (mode === "buttons") return sel("电源线一点八米，没问题，可是二档和定时按钮有点松", "the cord is 1.8 m, fine, but the speed-2 and timer buttons are a bit loose", "dây nguồn 1,8 m, ổn, nhưng nút số 2 và nút hẹn giờ hơi lỏng", ["cord", "二档", "定时"]);
  return sel(ASSEMBLY_ORDER.map((id) => PART(id).zh).join("、"), ASSEMBLY_ORDER.map((id) => PART(id).en).join(", "), ASSEMBLY_ORDER.map((id) => PART(id).vi).join(", "), [...ASSEMBLY_ORDER]);
}

const BUTTONS = ["开关", "一档", "二档", "三档", "定时"] as const;
const BUTTON_GLOSS: Record<string, [string, string]> = { 开关: ["on/off", "bật/tắt"], 一档: ["speed 1", "số 1"], 二档: ["speed 2", "số 2"], 三档: ["speed 3", "số 3"], 定时: ["timer", "hẹn giờ"] };

export function FanComponentInspector({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const mode = config.guangdong?.mode ?? "parts";
  const [order, setOrder] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [measured, setMeasured] = useState(false);
  const [pressed, setPressed] = useState<string[]>([]);
  const loose: readonly string[] = SAMPLES.revised.loose;
  let ok = false;
  let hint = "";
  if (mode === "noise") {
    ok = picked === "motor";
    hint = ok ? L("Đúng, động cơ quyết định độ ồn và độ bền.", "Right: the motor decides noise and durability.") : L("Chạm vào bộ phận quyết định độ ồn.", "Tap the part that decides the noise.");
  } else if (mode === "buttons") {
    ok = measured && loose.every((b) => pressed.includes(b));
    hint = ok ? L("Dây đủ dài, tìm ra hai nút lỏng.", "Cord long enough; two loose buttons found.") : !measured ? L("Đo dây nguồn trước.", "Measure the cord first.") : L("Bấm từng nút để tìm nút lỏng.", "Press each button to find the loose ones.");
  } else {
    ok = order.join() === ASSEMBLY_ORDER.join();
    const wrong = order.length > 0 && !ASSEMBLY_ORDER.slice(0, order.length).every((id, i) => order[i] === id);
    hint = ok ? L("Đúng thứ tự của thợ Hoàng.", "Master Huang's order exactly.") : wrong ? L("Sai thứ tự. Làm lại từ đế.", "Wrong order. Start again from the base.") : L("Chạm bốn bộ phận theo thứ tự lắp.", "Tap the four parts in fitting order.");
  }
  const tapPart = (id: string) => {
    void speakWord(PART(id).zh);
    if (mode === "noise") return setPicked(id);
    if (mode === "parts") setOrder((o) => (o.includes(id) ? o : o.length > 0 && !ASSEMBLY_ORDER.slice(0, o.length).every((x, i) => o[i] === x) ? [id] : [...o, id]));
  };
  const parts = mode === "parts" ? FAN_PARTS.filter((p) => (ASSEMBLY_ORDER as readonly string[]).includes(p.id)) : FAN_PARTS;
  return (
    <Shell title={`${FAN_MODEL.code} · ${FAN_MODEL.zh}`} sub={storyLabel(config.promptLabelByLang)} testId="prop-fan-inspector" icon="🌀">
      {mode !== "buttons" && (
        <div className="grid grid-cols-3 gap-1.5" data-testid="fan-parts">
          {parts.map((p) => {
            const n = order.indexOf(p.id);
            const on = mode === "noise" ? picked === p.id : n >= 0;
            const good = mode === "noise" ? p.id === "motor" : n >= 0 && ASSEMBLY_ORDER[n] === p.id;
            return (
              <button key={p.id} type="button" aria-pressed={on} onClick={() => tapPart(p.id)} className={cx(btn, "h-auto flex-col py-1.5", on ? (good ? GOOD : BAD) : "bg-paper")} data-testid={`fan-part-${p.id}`} {...gloss(p.zh, { en: p.en, vi: p.vi })}>
                <Zh className="text-[13px]">{p.zh}</Zh>
                <span className="text-[9.5px] font-normal text-charcoal/60">{mode === "noise" ? storyLabel({ en: p.role.en, vi: p.role.vi }) : n >= 0 ? `#${n + 1}` : p.pinyin}</span>
              </button>
            );
          })}
        </div>
      )}
      {mode === "buttons" && (
        <>
          <div className={cx(card, "flex items-center gap-2")}>
            <Zh className="text-[12.5px] font-bold">{PART("cord").zh}</Zh>
            <div className="relative h-3 flex-1 border-[1.5px] border-charcoal bg-[#FFF0EB]">
              <div className="h-full bg-[#FF8383]" style={{ width: measured ? `${(SAMPLES.revised.cordM / 2) * 100}%` : "0%" }} />
              <div className="absolute inset-y-[-4px] w-[2px] bg-[#2F7F5A]" style={{ left: `${(SAMPLES.requiredCordM / 2) * 100}%` }} />
            </div>
            <button type="button" onClick={() => { setMeasured(true); void speakWord("一点八米"); }} className={cx(btn, measured ? GOOD : "bg-paper")} data-testid="fan-measure-cord" {...gloss("测量", { en: "measure", vi: "đo" })}>
              {measured ? `${SAMPLES.revised.cordM} m ✓` : <Zh>测量</Zh>}
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5" data-testid="fan-buttons">
            {BUTTONS.map((b) => {
              const on = pressed.includes(b);
              const bad = loose.includes(b);
              return (
                <button key={b} type="button" aria-pressed={on} onClick={() => { setPressed((v) => (on ? v : [...v, b])); void speakWord(b); }} className={cx(btn, on ? (bad ? BAD : GOOD) : "bg-paper")} data-testid={`fan-button-${b}`} {...gloss(b, { en: BUTTON_GLOSS[b][0], vi: BUTTON_GLOSS[b][1] })}>
                  <Zh>{b}</Zh>
                  {on && <span className="text-[10px]">{bad ? L("lỏng", "loose") : "OK"}</span>}
                </button>
              );
            })}
          </div>
        </>
      )}
      <Confirm ok={ok} hint={hint} onClick={() => onConfirm(fanSelection(mode))} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ 2 · quotation & MOQ */

export function quoteSelection(mode: GuangdongPropGoal["mode"], qty: number, deposit = 30): PropSelection {
  const tier = PRICE_TIERS.find((t) => t.qty === qty) ?? PRICE_TIERS[0];
  if (mode === "terms") return sel(`百分之${zhNum(deposit)}定金，百分之${zhNum(100 - deposit)}尾款`, `a ${deposit}% deposit and ${100 - deposit}% balance`, `cọc ${deposit}%, còn lại ${100 - deposit}%`, [`deposit${deposit}`]);
  if (mode === "trial") return sel(`${zhNum(tier.qty)}台的试订单`, `a ${tier.qty}-unit trial order`, `đơn thử ${tier.qty} cái`, [`q${tier.qty}`], { total: tier.qty * tier.price });
  if (mode === "quote") {
    const off = PRICE_TIERS[0].price - tier.price;
    return sel(`${zhNum(tier.qty)}台单价${zhNum(tier.price)}块，比试订单便宜${zhNum(off)}块`, `${tier.qty} units at ¥${tier.price} each, ¥${off} less than the trial order`, `${tier.qty} cái đơn giá ${tier.price} tệ, rẻ hơn đơn thử ${off} tệ`, [`q${tier.qty}`], { total: tier.qty * tier.price });
  }
  const total = tier.qty * tier.price;
  return sel(`${zhNum(tier.qty)}台，单价${zhNum(tier.price)}块，总价${yuanZh(total)}块`, `${tier.qty} units at ¥${tier.price}, ¥${total.toLocaleString("en-US")} in total`, `${tier.qty} cái, đơn giá ${tier.price} tệ, tổng ${total.toLocaleString("vi-VN")} tệ`, [`q${tier.qty}`], { total });
}

const TARGET_QTY: Record<string, number> = { trial: 300, quote: 1000, volume: 3000 };

export function QuotationMoqNegotiator({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const mode = config.guangdong?.mode ?? "quote";
  const [qty, setQty] = useState<number | null>(null);
  const [deposit, setDeposit] = useState<number | null>(null);
  const terms = mode === "terms";
  const target = TARGET_QTY[mode] ?? 1000;
  const ok = terms ? deposit === 30 : qty === target;
  const hint = ok
    ? L("Con số rõ ràng. Giờ nói bằng lời.", "Clear numbers. Now say it.")
    : terms
      ? deposit != null
        ? L("Đơn đầu thường cọc 30%, phần còn lại trả trước khi xuất hàng.", "A first order usually puts 30% down, the rest before shipping.")
        : L("Chọn mức cọc.", "Pick the deposit.")
      : qty != null
        ? mode === "trial"
          ? L("Đơn thử phải dưới số lượng tối thiểu 1000.", "A trial order goes under the 1,000 MOQ.")
          : mode === "volume"
            ? L("Đơn thứ hai là ba nghìn cái.", "The second order is three thousand units.")
            : L("Chọn bậc 1000 cái để so với đơn thử.", "Pick the 1,000 tier to compare with the trial.")
        : L("Chọn một dòng trên báo giá.", "Pick a line on the quote.");
  return (
    <Shell title={`报价单 · ${FAN_MODEL.code}`} sub={storyLabel(config.promptLabelByLang)} testId="prop-quotation" icon="🧾">
      <div className="flex items-baseline justify-between font-mono text-[11px] text-charcoal/65">
        <span {...gloss("起订量", { en: "minimum order quantity", vi: "số lượng đặt tối thiểu" })}><Zh>起订量</Zh> {STANDARD_MOQ}</span>
        <span><Zh>含彩盒包装 · FOB 深圳</Zh></span>
      </div>
      {!terms ? (
        <table className="w-full table-fixed border-collapse text-[12px]" data-testid="quote-tiers">
          <thead>
            <tr className="text-left text-[10.5px] text-charcoal/60 [&>th]:px-[11px]">
              <th {...gloss("数量", { en: "quantity", vi: "số lượng" })}><Zh>数量</Zh></th>
              <th {...gloss("单价", { en: "unit price", vi: "đơn giá" })}><Zh>单价</Zh></th>
              <th {...gloss("总价", { en: "total", vi: "tổng giá" })}><Zh>总价</Zh></th>
            </tr>
          </thead>
          <tbody>
            {PRICE_TIERS.map((t) => (
              <tr key={t.qty}>
                <td colSpan={3} className="py-0.5">
                  <button type="button" aria-pressed={qty === t.qty} onClick={() => { setQty(t.qty); void speakWord(`${zhNum(t.qty)}台`); }} className={cx(btn.replace("inline-flex", "grid").replace("justify-center", "justify-items-start"), "h-auto w-full grid-cols-3 py-1 text-left font-mono", qty === t.qty ? (t.qty === target ? GOOD : BAD) : "bg-paper")} data-testid={`quote-tier-${t.qty}`} {...gloss(t.zh, { en: t.en, vi: t.vi })}>
                    <span>{t.qty} <Zh className="text-[10px] text-charcoal/60">{t.zh}</Zh></span>
                    <span>¥{t.price}</span>
                    <span>¥{(t.qty * t.price).toLocaleString("en-US")}</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="flex flex-col gap-1.5" data-testid="quote-deposit">
          <div className="text-[11px] font-bold text-charcoal/70" {...gloss("定金", { en: "deposit", vi: "tiền cọc" })}>
            <Zh>定金</Zh> / <Zh>尾款</Zh> · {TRIAL_SHIPMENT.qty} × ¥{PRICE_TIERS[0].price} = ¥{(TRIAL_SHIPMENT.qty * PRICE_TIERS[0].price).toLocaleString("en-US")}
          </div>
          <div className="flex gap-1.5">
            {DEPOSIT_OPTIONS.map((d) => (
              <button key={d} type="button" aria-pressed={deposit === d} onClick={() => { setDeposit(d); void speakWord(`百分之${zhNum(d)}`); }} className={cx(btn, "h-auto flex-1 flex-col py-1", deposit === d ? (d === 30 ? GOOD : BAD) : "bg-paper")} data-testid={`quote-deposit-${d}`}>
                <span className="font-mono">{d}%</span>
                <span className="text-[9.5px] font-normal">¥{money((TRIAL_SHIPMENT.qty * PRICE_TIERS[0].price * d) / 100)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <Confirm ok={ok} hint={hint} onClick={() => onConfirm(quoteSelection(mode, qty ?? target, deposit ?? 30))} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ 3 · production Gantt */

export function ganttSelection(mode: GuangdongPropGoal["mode"]): PropSelection {
  if (mode === "shortage") {
    const f = SHORTAGE_FIXES.find((x) => x.id === "resequence")!;
    return sel(f.zh, f.en.toLowerCase(), f.vi.toLowerCase(), ["resequence"]);
  }
  if (mode === "substitute") return sel("B款芯片，先做五天实验室验证", "chip B, after five days of lab validation", "chip loại B, kiểm định phòng thí nghiệm năm ngày trước", ["b"]);
  const total = GANTT_TASKS.reduce((n, t) => n + t.days, 0);
  return sel(`${GANTT_TASKS.map((t) => `${t.zh}${zhNum(t.days, true)}天`).join("、")}，一共${zhNum(total)}天`, `${GANTT_TASKS.map((t) => `${t.en.toLowerCase()} ${t.days} days`).join(", ")}: ${total} days in all`, `${GANTT_TASKS.map((t) => `${t.vi.toLowerCase()} ${t.days} ngày`).join(", ")}, tổng ${total} ngày`, GANTT_TASKS.map((t) => t.id), { total });
}

export function ProductionGanttTracker({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const mode = config.guangdong?.mode ?? "plan";
  const [order, setOrder] = useState<string[]>([]);
  const [fix, setFix] = useState<string | null>(null);
  const [chip, setChip] = useState<string | null>(null);
  const total = GANTT_TASKS.reduce((n, t) => n + t.days, 0);
  const fixDelay = SHORTAGE_FIXES.find((f) => f.id === fix)?.delay ?? 0;
  let ok = false;
  let hint = "";
  if (mode === "shortage") {
    ok = fix === "resequence";
    hint = ok ? L("Chỉ trễ 2 ngày, không bỏ bước kiểm tra nào.", "Only 2 days late, no quality step skipped.") : fix === "skip" ? L("Bỏ kiểm thử là rủi ro chất lượng.", "Skipping tests is a quality risk.") : fix === "wait" ? L("Đợi hết thì trễ cả tuần.", "Waiting costs a whole week.") : L("Chọn cách xếp lại lịch.", "Choose a re-sequenced plan.");
  } else if (mode === "substitute") {
    ok = chip === "b";
    hint = ok ? L("Kiểm định trước, rồi mới duyệt sản xuất.", "Validate first, then approve production.") : chip ? L("Chip chưa kiểm định không được dùng cho sản xuất hàng loạt.", "An unvalidated chip can't go into mass production.") : L("Chọn chip thay thế.", "Pick a substitute chip.");
  } else {
    ok = order.join() === GANTT_TASKS.map((t) => t.id).join();
    hint = ok ? L(`Tổng ${total} ngày.`, `${total} days in all.`) : L("Chạm năm giai đoạn theo thứ tự.", "Tap the five stages in order.");
  }
  const tap = (id: string) => {
    const t = GANTT_TASKS.find((x) => x.id === id)!;
    void speakWord(t.zh);
    setOrder((o) => (o.includes(id) ? o : GANTT_TASKS[o.length]?.id === id ? [...o, id] : o));
  };
  const span = total + (mode === "shortage" ? 7 : 0);
  return (
    <Shell title={mode === "substitute" ? "替代芯片 · 排期" : "生产排期 · 试订单"} sub={storyLabel(config.promptLabelByLang)} testId="prop-gantt" icon="📅">
      <div className="flex flex-col gap-1" data-testid="gantt-rows">
        {GANTT_TASKS.map((t) => {
          const shown = mode !== "plan" || order.includes(t.id);
          const shift = mode === "shortage" && fix && (t.needsMotor || t.start >= 10) ? fixDelay : 0;
          const shiftSub = mode === "substitute" && chip === "b" && t.id !== "material" ? 5 : 0;
          return (
            <button key={t.id} type="button" onClick={() => mode === "plan" && tap(t.id)} className={cx("flex items-center gap-2 text-left", mode === "plan" ? "cursor-pointer" : "cursor-default")} data-testid={`gantt-${t.id}`} {...gloss(t.zh, { en: t.en, vi: t.vi })}>
              <Zh className="w-[68px] shrink-0 text-[11.5px] font-bold">{t.zh}</Zh>
              <span className="relative h-4 flex-1 border-[1.5px] border-charcoal/40 bg-[#FFFDF9]">
                {shown && <span className={cx("absolute inset-y-0", t.needsMotor && mode === "shortage" ? "bg-[#FF8383]" : "bg-[#FFC193]")} style={{ left: `${((t.start + shift + shiftSub) / (span + 5)) * 100}%`, width: `${(t.days / (span + 5)) * 100}%` }} />}
              </span>
              <span className="w-8 shrink-0 text-right font-mono text-[11px]">{shown ? `${t.days}d` : "?"}</span>
            </button>
          );
        })}
      </div>
      {mode === "shortage" && <Choices items={SHORTAGE_FIXES} picked={fix} right="resequence" onPick={setFix} testPrefix="gantt-fix" extra={(f) => <span className="shrink-0 font-mono text-[10.5px]">{f.risky ? "⚠" : `+${f.delay}d`}</span>} />}
      {mode === "substitute" && (
        <Choices
          items={SUBSTITUTES.map((s) => ({ ...s, zh: `${s.zh}：${s.note.zh}`, en: `${s.en}: ${s.note.en}`, vi: `${s.vi}: ${s.note.vi}` }))}
          picked={chip}
          right="b"
          onPick={setChip}
          testPrefix="gantt-chip"
          extra={(s) => <span className="shrink-0 font-mono text-[10.5px]">{s.validated ? `+${s.days}d ✓` : "?"}</span>}
        />
      )}
      <Confirm ok={ok} hint={hint} onClick={() => onConfirm(ganttSelection(mode))} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ 4 · QC root cause & quarantine */

export const quarantineLots = () => MOTOR_LOTS.filter((l) => l.db > NOISE_LIMIT_DB && l.stock > 0);

export function qcSelection(mode: GuangdongPropGoal["mode"]): PropSelection {
  if (mode === "quarantine") {
    const lots = quarantineLots();
    const n = lots.reduce((s, l) => s + l.stock, 0);
    return sel(`${lots.map((l) => l.id).join("和")}两批，一共${zhNum(n)}台`, `lots ${lots.map((l) => l.id).join(" and ")}, ${n.toLocaleString("en-US")} units in all`, `hai lô ${lots.map((l) => l.id).join(" và ")}, tổng ${n.toLocaleString("vi-VN")} cái`, lots.map((l) => l.id), { total: n });
  }
  const c = ROOT_CAUSES.find((r) => r.id === "incoming")!;
  return sel(c.zh, c.en.charAt(0).toLowerCase() + c.en.slice(1), c.vi.charAt(0).toLowerCase() + c.vi.slice(1), ["incoming"]);
}

export function QcRootCauseMatrix({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const mode = config.guangdong?.mode ?? "trace";
  const quarantine = mode === "quarantine";
  const [cause, setCause] = useState<string | null>(null);
  const [held, setHeld] = useState<string[]>([]);
  const need = quarantineLots().map((l) => l.id);
  const heldUnits = MOTOR_LOTS.filter((l) => held.includes(l.id)).reduce((s, l) => s + l.stock, 0);
  const ok = quarantine ? need.every((id) => held.includes(id)) && held.every((id) => need.includes(id)) : cause === "incoming";
  const hint = ok
    ? quarantine
      ? L(`Giữ lại ${heldUnits} cái.`, `${heldUnits} units held back.`)
      : L("Số liệu chỉ ra lô động cơ đầu vào.", "The data points to the incoming motor lots.")
    : quarantine
      ? L("Chỉ cách ly lô vượt 48 dB còn tồn kho.", "Hold only over-limit lots that are still in stock.")
      : cause
        ? L("Xem lại: khiếu nại chỉ có ở lô vượt 48 dB.", "Look again: complaints only come from lots over 48 dB.")
        : L("Chọn nguyên nhân gốc.", "Choose the root cause.");
  return (
    <Shell title={quarantine ? "隔离库存 · 批次追溯" : "根本原因分析 · 电机批次"} sub={storyLabel(config.promptLabelByLang)} testId="prop-qc-matrix" icon="🔬">
      <table className="w-full border-collapse text-[12px]" data-testid="qc-lots">
        <thead>
          <tr className="text-left text-[10.5px] text-charcoal/60 [&>th]:px-[11px]">
            <th {...gloss("批次", { en: "lot", vi: "lô" })}><Zh>批次</Zh></th>
            <th {...gloss("噪音", { en: "noise", vi: "độ ồn" })}><Zh>噪音</Zh> (≤{NOISE_LIMIT_DB})</th>
            <th {...gloss("投诉", { en: "complaints", vi: "khiếu nại" })}><Zh>投诉</Zh></th>
            <th {...gloss("库存", { en: "in stock", vi: "tồn kho" })}><Zh>库存</Zh></th>
          </tr>
        </thead>
        <tbody>
          {MOTOR_LOTS.map((l) => {
            const over = l.db > NOISE_LIMIT_DB;
            const on = held.includes(l.id);
            return (
              <tr key={l.id} className={cx("font-mono", over ? "text-[#B3261E]" : "")}>
                <td className="py-0.5">
                  {quarantine ? (
                    <button type="button" aria-pressed={on} onClick={() => setHeld((v) => (on ? v.filter((x) => x !== l.id) : [...v, l.id]))} className={cx(btn, "h-7", on ? (need.includes(l.id) ? GOOD : BAD) : "bg-paper")} data-testid={`qc-lot-${l.id}`} {...gloss("隔离", { en: "quarantine", vi: "cách ly" })}>
                      {on ? "🔒" : "☐"} {l.id}
                    </button>
                  ) : (
                    l.id
                  )}
                </td>
                <td>{l.db} dB {over ? "✗" : "✓"}</td>
                <td>{l.complaints}</td>
                <td>{l.stock}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {!quarantine && <Choices items={ROOT_CAUSES} picked={cause} right="incoming" onPick={setCause} testPrefix="qc-cause" />}
      {quarantine && <div className="text-right font-mono text-[12px]" data-testid="qc-held">🔒 {heldUnits} <Zh>台</Zh></div>}
      <Confirm ok={ok} hint={hint} onClick={() => onConfirm(qcSelection(mode))} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ 5 · supplier scorecard */

const [DG, FS] = SUPPLIERS;
export const realGap = () => DG.price + DG.packaging - (FS.price + FS.packaging);

export function scorecardSelection(mode: GuangdongPropGoal["mode"]): PropSelection {
  if (mode === "report") {
    const d = weightedScore(DG);
    const f = weightedScore(FS);
    const said = (n: number) => (Number.isInteger(n) ? `${zhNum(n)}分` : `${zhNum(n)}分`);
    return sel(`东莞${said(d)}，佛山${said(f)}`, `Dongguan ${d}, Foshan ${f}`, `Đông Quản ${d} điểm, Phật Sơn ${f} điểm`, ["dongguan", "foshan"], { total: d });
  }
  const gap = realGap();
  return sel(`单价便宜${zhNum(DG.price - FS.price)}块，可是包装另算两块五，实际只便宜一块五`, `¥${DG.price - FS.price} cheaper per unit, but packaging is ¥${FS.packaging} extra, so really only ¥${gap} cheaper`, `rẻ hơn ${DG.price - FS.price} tệ mỗi cái, nhưng bao bì tính thêm ${FS.packaging} tệ, thực tế chỉ rẻ ${gap} tệ`, ["packaging"], { total: gap });
}

const GAPS = [
  { id: "4", zh: "便宜四块", en: "¥4 cheaper", vi: "rẻ 4 tệ" },
  { id: "1.5", zh: "便宜一块五", en: "¥1.50 cheaper", vi: "rẻ 1,5 tệ" },
  { id: "6.5", zh: "便宜六块五", en: "¥6.50 cheaper", vi: "rẻ 6,5 tệ" },
];
const VERDICTS = [
  { id: "main", zh: "东莞做主力，佛山做备选", en: "Dongguan main, Foshan backup", vi: "Đông Quản chủ lực, Phật Sơn dự phòng" },
  { id: "switch", zh: "全部换成佛山", en: "Switch everything to Foshan", vi: "Chuyển hết sang Phật Sơn" },
  { id: "half", zh: "两家各一半", en: "Half each", vi: "Mỗi nhà một nửa" },
];

export function SupplierScorecardAuditor({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const mode = config.guangdong?.mode ?? "compare";
  const report = mode === "report";
  const [withPack, setWithPack] = useState(false);
  const [gap, setGap] = useState<string | null>(null);
  const [scored, setScored] = useState<string[]>([]);
  const [verdict, setVerdict] = useState<string | null>(null);
  const ok = report ? scored.length === 2 && verdict === "main" : withPack && gap === String(realGap());
  const hint = ok
    ? L("Có số liệu rồi. Giờ báo cáo bằng lời.", "You have the numbers. Now report them.")
    : report
      ? scored.length < 2
        ? L("Tính điểm cho cả hai nhà.", "Score both suppliers.")
        : L("Chọn kết luận phù hợp với điểm.", "Pick the verdict the scores support.")
      : !withPack
        ? L("Cộng phí bao bì vào trước.", "Add the packaging charge first.")
        : L("Chênh lệch thật là bao nhiêu?", "What's the real gap?");
  return (
    <Shell title={report ? "供应商综合评分" : "报价对比 · 东莞 vs 佛山"} sub={storyLabel(config.promptLabelByLang)} testId="prop-scorecard" icon="⚖️">
      <div className="grid grid-cols-2 gap-1.5" data-testid="scorecard-suppliers">
        {SUPPLIERS.map((s) => (
          <div key={s.id} className={card} data-testid={`supplier-${s.id}`}>
            <Zh className="block text-[13px] font-bold">{s.zh} · {s.boss}</Zh>
            {!report ? (
              <>
                <div className="font-mono text-[12px]" {...gloss("单价", { en: "unit price", vi: "đơn giá" })}>¥{s.price}{withPack && s.packaging ? ` + ${s.packaging}` : ""} = ¥{money(s.price + (withPack ? s.packaging : 0))}</div>
                <Zh className="block text-[10.5px] leading-tight text-charcoal/65">{s.service.zh}</Zh>
                <div className="font-mono text-[10.5px]" {...gloss("良品率", { en: "yield", vi: "tỷ lệ hàng đạt" })}><Zh>良品率</Zh> {s.yieldPct}%</div>
              </>
            ) : (
              <>
                {CRITERIA.map((c) => (
                  <div key={c.id} className="flex justify-between font-mono text-[11px]" {...gloss(c.zh, { en: c.en, vi: c.vi })}>
                    <span><Zh>{c.zh}</Zh> ×{SCORE_WEIGHTS[c.id]}%</span>
                    <span>{s.scores[c.id]}</span>
                  </div>
                ))}
                <button type="button" onClick={() => { setScored((v) => (v.includes(s.id) ? v : [...v, s.id])); void speakWord(`${zhNum(weightedScore(s))}分`); }} className={cx(btn, "mt-1 w-full", scored.includes(s.id) ? GOOD : "bg-paper")} data-testid={`score-${s.id}`} {...gloss("计算", { en: "calculate", vi: "tính" })}>
                  {scored.includes(s.id) ? <span className="font-mono">{weightedScore(s)}</span> : <Zh>计算</Zh>}
                </button>
              </>
            )}
          </div>
        ))}
      </div>
      {!report && (
        <>
          <button type="button" aria-pressed={withPack} onClick={() => setWithPack(true)} className={cx(btn, withPack ? GOOD : "bg-paper")} data-testid="scorecard-packaging" {...gloss("加上包装费", { en: "add the packaging charge", vi: "cộng phí bao bì" })}>
            + <Zh>包装费</Zh> ¥{FS.packaging}
          </button>
          <Choices items={GAPS} picked={gap} right={String(realGap())} onPick={setGap} testPrefix="scorecard-gap" />
        </>
      )}
      {report && scored.length === 2 && <Choices items={VERDICTS} picked={verdict} right="main" onPick={setVerdict} testPrefix="scorecard-verdict" />}
      <Confirm ok={ok} hint={hint} onClick={() => onConfirm(scorecardSelection(mode))} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ 6 · Incoterms & export documents */

export function docsSelection(mode: GuangdongPropGoal["mode"]): PropSelection {
  if (mode === "split") {
    const p = SPLIT_PLANS.find((x) => x.id === "two")!;
    return sel("分两批：先发百分之六十，三周后发百分之四十", p.en.toLowerCase(), p.vi.toLowerCase(), ["two"], { total: p.freight });
  }
  const { qty, perCarton, cartons } = TRIAL_SHIPMENT;
  return sel(`装箱单写的是四十九箱、二百九十四台，应该是${zhNum(cartons)}箱、${zhNum(qty)}台`, `the packing list says 49 cartons, 294 units; it should be ${cartons} cartons, ${qty} units`, `phiếu đóng gói ghi 49 thùng, 294 cái; đúng ra là ${cartons} thùng, ${qty} cái`, ["packing"], { total: cartons * perCarton });
}

export function IncotermExportDocChecker({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const mode = config.guangdong?.mode ?? "docs";
  const split = mode === "split";
  const [term, setTerm] = useState<string | null>(null);
  const [flag, setFlag] = useState<string | null>(null);
  const [plan, setPlan] = useState<string | null>(null);
  const ok = split ? plan === "two" : term === TRIAL_SHIPMENT.term && flag === "packing";
  const hint = ok
    ? L("Đúng. Giờ nói với A Minh.", "Right. Now tell A Ming.")
    : split
      ? plan === "one"
        ? L("Đợi đủ thì trễ 4 tuần, lỡ ra mắt.", "Waiting means 4 weeks late: the launch is missed.")
        : plan === "three"
          ? L("Ba đợt tốn cước gấp đôi mà không nhanh hơn.", "Three batches cost twice the freight without being faster.")
          : L("Chọn phương án giao hàng.", "Pick a shipment plan.")
      : term !== TRIAL_SHIPMENT.term
        ? L("Hợp đồng ghi FOB Thâm Quyến: chọn điều kiện đó trước.", "The contract says FOB Shenzhen: pick that term first.")
        : L("Tìm chứng từ không khớp với 300 cái, 6 cái/thùng.", "Find the document that doesn't match 300 units, 6 per carton.");
  return (
    <Shell title={split ? "分批发货 · 物流成本" : `出口单据 · ${TRIAL_SHIPMENT.term} ${TRIAL_SHIPMENT.port}`} sub={storyLabel(config.promptLabelByLang)} testId="prop-export-docs" icon="🚢">
      {!split ? (
        <>
          <div className="flex gap-1.5" data-testid="incoterms">
            {INCOTERMS.map((t) => (
              <button key={t.id} type="button" aria-pressed={term === t.id} onClick={() => { setTerm(t.id); void speakWord(t.zh); }} className={cx(btn, "h-auto flex-1 flex-col py-1", term === t.id ? (t.id === TRIAL_SHIPMENT.term ? GOOD : BAD) : "bg-paper")} data-testid={`incoterm-${t.id}`} {...gloss(t.zh, { en: t.en, vi: t.vi })}>
                <span className="font-mono">{t.id}</span>
                <Zh className="text-[10px] font-normal">{t.zh}</Zh>
              </button>
            ))}
          </div>
          <ul className="space-y-1" data-testid="trade-docs">
            {TRADE_DOCS.map((d) => (
              <li key={d.id}>
                <button type="button" aria-pressed={flag === d.id} onClick={() => setFlag(d.id)} className={cx(btn, "h-auto w-full justify-start gap-2 py-1 text-left font-normal", flag === d.id ? (d.ok ? BAD : GOOD) : "bg-paper")} data-testid={`doc-${d.id}`} {...gloss(d.zh, { en: d.en, vi: d.vi })}>
                  <Zh className="w-[72px] shrink-0 text-[12px] font-bold">{d.zh}</Zh>
                  <Zh className="min-w-0 flex-1 font-mono text-[11px]">{d.says}</Zh>
                  {flag === d.id && <span className="shrink-0">{d.ok ? "✓" : "✗"}</span>}
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <Choices
          items={SPLIT_PLANS}
          picked={plan}
          right="two"
          onPick={setPlan}
          testPrefix="split"
          extra={(p) => (
            <span className="shrink-0 text-right font-mono text-[10.5px]">
              {p.weeksLate ? `+${p.weeksLate}w` : "0w"} · ¥{p.freight.toLocaleString("en-US")}
            </span>
          )}
        />
      )}
      <Confirm ok={ok} hint={hint} onClick={() => onConfirm(docsSelection(mode))} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ hints & answers */

/** Step-by-step hints and the worked answer for each 广东工厂 widget (see PropHelpBar). */
export function guangdongHelp(config: InteractivePropConfig): PropHelp {
  const mode = config.guangdong?.mode;
  const done = L("Khi dòng dưới chuyển xanh, bấm Xong.", "When the line at the bottom turns green, tap Done.");
  switch (config.type) {
    case "fan_component_inspector": {
      const m = mode ?? "parts";
      if (m === "noise") return { hints: [L("Bộ phận nào quay cánh quạt và tạo ra tiếng ồn?", "Which part turns the blades and makes the noise?"), L("Chạm vào 电机 (động cơ).", "Tap 电机 (the motor).")], answer: fanSelection(m) };
      if (m === "buttons") return { hints: [L("Đo dây nguồn trước (chuẩn là 1,8 m).", "Measure the power cord first (the spec is 1.8 m)."), L("Rồi bấm thử từng nút trong năm nút để tìm nút lỏng.", "Then press each of the five buttons to find the loose ones."), done], answer: fanSelection(m) };
      return {
        hints: [L("Lắp từ dưới lên: bắt đầu từ 底座 (đế).", "Build from the bottom up: start with 底座 (the base)."), L(`Thứ tự: ${ASSEMBLY_ORDER.map((id) => PART(id).zh).join(" → ")}.`, `The order: ${ASSEMBLY_ORDER.map((id) => PART(id).zh).join(" → ")}.`)],
        answer: fanSelection(m),
      };
    }
    case "quotation_moq_negotiator": {
      const m = mode ?? "quote";
      if (m === "terms") return { hints: [L("Đơn đầu tiên thường đặt cọc 30%, phần còn lại trả trước khi xuất hàng.", "A first order usually puts 30% down and pays the rest before shipping."), L("Chọn mức cọc 30%.", "Pick the 30% deposit.")], answer: quoteSelection(m, 1000, 30) };
      const target = TARGET_QTY[m] ?? 1000;
      const why = m === "trial" ? L("Đơn thử nằm dưới số lượng tối thiểu 1000.", "A trial order goes under the 1,000 MOQ.") : m === "volume" ? L("Đơn thứ hai là đơn lớn, ba nghìn cái.", "The second order is the big one: three thousand units.") : L("So bậc 1000 cái với giá đơn thử.", "Compare the 1,000 tier with the trial price.");
      return { hints: [why, L(`Chọn dòng ${target} cái trên báo giá.`, `Pick the ${target}-unit line on the quote.`), done], answer: quoteSelection(m, target, 30) };
    }
    case "production_gantt_tracker": {
      const m = mode ?? "plan";
      if (m === "shortage") return { hints: [L("Đừng bỏ bước kiểm thử, cũng đừng ngồi chờ cả tuần.", "Don't skip the tests, and don't wait a whole week."), L("Chọn phương án lắp sẵn vỏ và đế trong lúc chờ động cơ.", "Pick the plan that pre-assembles housings and bases while the motors are on their way.")], answer: ganttSelection(m) };
      if (m === "substitute") return { hints: [L("Chip chưa kiểm định không được vào sản xuất hàng loạt.", "An unvalidated chip can't go into mass production."), L("Chọn B款芯片: kiểm định 5 ngày rồi mới sản xuất.", "Pick B款芯片: five days of lab validation first.")], answer: ganttSelection(m) };
      return { hints: [L("Chạm năm giai đoạn theo thứ tự thời gian.", "Tap the five stages in time order."), L(`Thứ tự: ${GANTT_TASKS.map((t) => t.zh).join(" → ")}.`, `The order: ${GANTT_TASKS.map((t) => t.zh).join(" → ")}.`)], answer: ganttSelection(m) };
    }
    case "qc_root_cause_matrix": {
      const m = mode ?? "trace";
      if (m === "quarantine") {
        const lots = quarantineLots();
        return { hints: [L(`Chỉ cách ly lô vượt ${NOISE_LIMIT_DB} dB mà vẫn còn tồn kho.`, `Hold only the lots over ${NOISE_LIMIT_DB} dB that still have stock.`), L(`Đó là ${lots.map((l) => l.id).join(" và ")}.`, `That's ${lots.map((l) => l.id).join(" and ")}.`)], answer: qcSelection(m) };
      }
      return { hints: [L("Xem cột nào thay đổi cùng với tiếng ồn.", "Look for the column that changes together with the noise."), L("Số liệu chỉ ra lô động cơ đầu vào (来料).", "The data points to the incoming motor lots (来料).")], answer: qcSelection(m) };
    }
    case "supplier_scorecard_auditor": {
      const m = mode ?? "compare";
      if (m === "report") return { hints: [L("Tính điểm cho cả hai nhà cung cấp.", "Score both suppliers."), L("Chọn kết luận phù hợp với điểm: nhà điểm cao làm chủ lực, nhà kia dự phòng.", "Pick the verdict the scores support: the higher score as main supplier, the other as backup.")], answer: scorecardSelection(m) };
      return { hints: [L("Cộng phí bao bì vào giá trước.", "Add the packaging charge to the price first."), L(`Chênh lệch thật = (giá + bao bì) của hai nhà: ${realGap()} tệ.`, `The real gap = the difference in (price + packaging): ¥${realGap()}.`)], answer: scorecardSelection(m) };
    }
    case "incoterm_export_doc_checker": {
      const m = mode ?? "docs";
      if (m === "split") return { hints: [L("Đợi đủ hàng thì trễ 4 tuần; ba đợt thì cước gấp đôi.", "Waiting for everything is 4 weeks late; three batches double the freight."), L("Chọn giao hai đợt: 60% trước, 40% sau.", "Pick two batches: 60% now, 40% later.")], answer: docsSelection(m) };
      const { qty, perCarton, cartons } = TRIAL_SHIPMENT;
      return { hints: [L("Hợp đồng ghi FOB Thâm Quyến: chọn điều kiện đó trước.", "The contract says FOB Shenzhen: pick that term first."), L(`${qty} cái, ${perCarton} cái/thùng = ${cartons} thùng. Tìm chứng từ không khớp.`, `${qty} units at ${perCarton} a carton = ${cartons} cartons. Find the document that doesn't match.`)], answer: docsSelection(m) };
    }
    default:
      return { hints: [], answer: null };
  }
}

/** The widget for a factory / trade prop, or null for any other prop type. */
export function GuangdongProp({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  switch (config.type) {
    case "fan_component_inspector":
      return <FanComponentInspector config={config} onConfirm={onConfirm} />;
    case "quotation_moq_negotiator":
      return <QuotationMoqNegotiator config={config} onConfirm={onConfirm} />;
    case "production_gantt_tracker":
      return <ProductionGanttTracker config={config} onConfirm={onConfirm} />;
    case "qc_root_cause_matrix":
      return <QcRootCauseMatrix config={config} onConfirm={onConfirm} />;
    case "supplier_scorecard_auditor":
      return <SupplierScorecardAuditor config={config} onConfirm={onConfirm} />;
    case "incoterm_export_doc_checker":
      return <IncotermExportDocChecker config={config} onConfirm={onConfirm} />;
    default:
      return null;
  }
}
