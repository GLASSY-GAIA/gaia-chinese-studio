"use client";
import { useMemo, useState } from "react";
import { L } from "@/i18n/messages";
import { MENU, MENU_TABS, SAUCE_FEE, SAUCES, menuById } from "@/data/story/menu";
import { useStoryProgress } from "@/lib/story/progressStore";
import { storyLabel, storyTr } from "@/lib/story/storyText";
import { speakWord } from "@/lib/services/speak-word";
import type { InteractivePropConfig, MenuCategory, MenuItem, PropSelection, ScenarioMemory } from "@/types/story";
import { cx } from "../ui/primitives";
import { PropIcon } from "./art/PropArt";
import { SichuanProp } from "./SichuanProps";
import { MobilityProp } from "./MobilityProps";
import { PkuRentalProp } from "./PkuRentalProps";

/*
 * In-scene Haidilao props. Each one hands a PropSelection back to the dialogue so the learner's
 * spoken order really contains what they picked:
 *   海底捞点餐平板 ordering_tablet · 小料台调配器 sauce_bar · 取号机 queue_kiosk · 扫码买单 bill_scanner
 */

const btn =
  "press inline-flex h-8 items-center justify-center gap-1 rounded-md border-[1.5px] border-charcoal px-2.5 text-[12px] font-bold shadow-[1.5px_1.5px_0_var(--color-ink-soft)]";

const ZH_NUM = ["零", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十"];
const zhNum = (n: number) => ZH_NUM[n] ?? String(n);

function joinZh(parts: string[]): string {
  if (parts.length <= 1) return parts[0] ?? "";
  return `${parts.slice(0, -1).join("、")}和${parts[parts.length - 1]}`;
}
function joinLang(parts: string[], lang: string): string {
  if (parts.length <= 1) return parts[0] ?? "";
  const and = lang === "vi" ? " và " : " and ";
  return `${parts.slice(0, -1).join(", ")}${and}${parts[parts.length - 1]}`;
}

/* ------------------------------------------------------------------ ordering tablet */

export interface TabletPick {
  id: string;
  half: boolean;
}

/** The Chinese and per-language order text, e.g. 一份精品肥牛和半份猪梅花肉. */
export function orderSelection(picks: TabletPick[]): PropSelection {
  const items = picks.map((p) => ({ p, d: menuById(p.id)! })).filter((x) => x.d);
  const zh = items.map(({ p, d }) => {
    if (d.category === "broths") return `一个${d.zh}`;
    if (d.category === "drinks") return `一杯${d.zh}`;
    return `${p.half ? "半份" : "一份"}${d.zh}`;
  });
  const en = items.map(({ p, d }) => {
    const name = d.nameByLang.en.toLowerCase().replace(/ \(.*\)$/, "");
    if (d.category === "broths") return `a ${name}`;
    if (d.category === "drinks") return `a ${name}`;
    return p.half ? `a half portion of ${name}` : `a full portion of ${name}`;
  });
  const vi = items.map(({ p, d }) => {
    const name = d.nameByLang.vi.toLowerCase().replace(/ \(.*\)$/, "");
    if (d.category === "broths") return `một nồi ${name}`;
    if (d.category === "drinks") return `một ly ${name}`;
    return p.half ? `nửa phần ${name}` : `một phần ${name}`;
  });
  const total = items.reduce((s, { p, d }) => s + (p.half && d.halfPrice ? d.halfPrice : d.price), 0);
  return { zh: joinZh(zh), byLang: { en: joinLang(en, "en"), vi: joinLang(vi, "vi") }, ids: items.map(({ p }) => `${p.id}${p.half ? ":half" : ""}`), total };
}

function DishCard({ d, pick, onToggle, onHalf }: { d: MenuItem; pick: TabletPick | undefined; onToggle(): void; onHalf(half: boolean): void }) {
  const on = Boolean(pick);
  const name = storyTr(d.nameByLang, d.zh);
  return (
    <div className={cx("flex flex-col items-center gap-0.5 border-[1.5px] border-charcoal p-1.5 text-center", on ? "bg-[var(--brand-tint-bg,#FFF0EB)] shadow-[2px_2px_0_#FF3737]" : "bg-paper")} data-testid="tablet-dish" data-dish={d.id} data-picked={on || undefined}>
      <button type="button" onClick={onToggle} className="press flex flex-col items-center rounded-md" aria-pressed={on} aria-label={`${d.zh} ${d.pinyin}`}>
        <PropIcon icon={d.icon} size={40} />
        <span lang="zh-Hans" className="font-zh text-[13px] font-bold leading-tight text-charcoal">{d.zh}</span>
        <span className="text-[9.5px] leading-tight text-ruby">{d.pinyin}</span>
        {name && <span className="line-clamp-1 text-[9.5px] leading-tight text-charcoal/60">{name}</span>}
      </button>
      <span className="font-mono text-[11px] font-bold text-[var(--brand-strong,#FF3737)]">
        {d.price === 0 ? L("Miễn phí", "Free") : `¥${pick?.half && d.halfPrice ? d.halfPrice : d.price}`}
      </span>
      {d.halfPrice != null && (
        <div className="flex border-[1.5px] border-charcoal text-[10px]" role="group" aria-label={L("Khẩu phần", "Portion")}>
          <button type="button" onClick={() => onHalf(false)} aria-pressed={on && !pick?.half} className={cx("press rounded-none px-1.5", on && !pick?.half ? "bg-charcoal text-white" : "bg-paper")}>
            整份
          </button>
          <button type="button" onClick={() => onHalf(true)} aria-pressed={on && pick?.half} className={cx("press rounded-none border-l-[1.5px] border-charcoal px-1.5", on && pick?.half ? "bg-charcoal text-white" : "bg-paper")}>
            半份
          </button>
        </div>
      )}
    </div>
  );
}

export function OrderingTablet({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const [tab, setTab] = useState<MenuCategory>(config.presetCategory ?? "broths");
  const [picks, setPicks] = useState<TabletPick[]>([]);
  const need = config.requiredSelections ?? 1;
  const sel = useMemo(() => orderSelection(picks), [picks]);
  const toggle = (d: MenuItem) => {
    setPicks((p) => (p.some((x) => x.id === d.id) ? p.filter((x) => x.id !== d.id) : [...p, { id: d.id, half: false }]));
    void speakWord(d.zh);
  };
  const setHalf = (d: MenuItem, half: boolean) => setPicks((p) => (p.some((x) => x.id === d.id) ? p.map((x) => (x.id === d.id ? { ...x, half } : x)) : [...p, { id: d.id, half }]));
  return (
    <div className="flex h-full w-full flex-col border-[1.5px] border-charcoal bg-[#2E2A33] p-1.5 sm:w-[66%]" data-testid="prop-ordering-tablet">
      <div className="flex min-h-0 flex-1 flex-col border-[1.5px] border-charcoal bg-[#FFFDF9]">
        <div className="flex items-center gap-1 border-b-[1.5px] border-charcoal bg-[var(--brand-strong,#FF3737)] px-2 py-1 text-white">
          <span lang="zh-Hans" className="font-zh text-[13px] font-bold">海底捞点餐平板</span>
          <span className="ml-auto truncate text-[10.5px]">{storyLabel(config.promptLabelByLang)}</span>
        </div>
        <div className="flex gap-0.5 overflow-x-auto border-b-[1.5px] border-charcoal bg-[#FFF0EB] px-1 py-1" role="tablist">
          {MENU_TABS.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} data-testid={`tablet-tab-${t.id}`} className={cx("press shrink-0 rounded-md border-[1.5px] px-2 py-0.5 text-[11px]", tab === t.id ? "border-charcoal bg-charcoal text-white" : "border-transparent hover:border-charcoal")}>
              <span lang="zh-Hans" className="font-zh font-bold">{t.zh}</span> <span className="opacity-70">{storyLabel(t.byLang)}</span>
            </button>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-1.5 overflow-y-auto p-1.5 md:grid-cols-4">
          {MENU.filter((d) => d.category === tab).map((d) => (
            <DishCard key={d.id} d={d} pick={picks.find((p) => p.id === d.id)} onToggle={() => toggle(d)} onHalf={(h) => setHalf(d, h)} />
          ))}
        </div>
        <div className="flex items-center gap-2 border-t-[1.5px] border-charcoal bg-[#FFF0EB] px-2 py-1">
          <span className="min-w-0 flex-1 truncate text-[11px]" data-testid="tablet-summary">
            {picks.length ? <span lang="zh-Hans" className="font-zh">{sel.zh}</span> : L("Chưa chọn món nào", "Nothing picked yet")}
          </span>
          <span className="font-mono text-[12px] font-bold">¥{sel.total ?? 0}</span>
          <button type="button" disabled={picks.length < need} onClick={() => onConfirm(sel)} data-testid="prop-confirm" className={cx(btn, "bg-accent text-on-accent disabled:opacity-50")}>
            {L("Xác nhận", "Confirm")} {picks.length < need ? `${picks.length}/${need}` : `(${picks.length})`}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ sauce bar */

export function sauceSelection(ids: string[]): PropSelection {
  const items = ids.map((id) => SAUCES.find((s) => s.id === id)!).filter(Boolean);
  return {
    zh: joinZh(items.map((s) => s.zh)),
    byLang: { en: joinLang(items.map((s) => s.nameByLang.en), "en"), vi: joinLang(items.map((s) => s.nameByLang.vi), "vi") },
    ids: items.map((s) => s.id),
  };
}

/** Layer colours in the dipping-bowl preview. */
const SAUCE_COLOR: Record<string, string> = {
  sesame_oil: "#F2B544",
  garlic: "#F6E2A6",
  cilantro: "#8CC56B",
  scallion: "#4E8A3A",
  sesame: "#7A4A2E",
  soy: "#4A2A1E",
  oyster: "#6B3A22",
  chili: "#FF3737",
  peanut: "#D9A15E",
  vinegar: "#8A5A3C",
  chili_powder: "#C0392B",
};

export function SauceBar({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const [ids, setIds] = useState<string[]>([]);
  // Scenario memory: things the learner said they don't eat or are allergic to.
  const memory = useStoryProgress((s) => s.progress.memory);
  const avoid = new Set([...(memory?.dislikedIngredients ?? []), ...(memory?.allergies ?? [])]);
  const avoided = (zh: string) => avoid.has(zh) || [...avoid].some((a) => a.length > 1 && zh.includes(a));
  const warn = ids.map((id) => SAUCES.find((x) => x.id === id)!).find((x) => x && avoided(x.zh));
  const need = config.requiredSelections ?? 2;
  const sel = sauceSelection(ids);
  const toggle = (id: string, zh: string) => {
    setIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= 6 ? p : [...p, id]));
    void speakWord(zh);
  };
  return (
    <div className="flex h-full w-full flex-col border-[1.5px] border-charcoal bg-[#D8D2CC] p-1.5 sm:w-[66%]" data-testid="prop-sauce-bar">
      <div className="flex items-center gap-1 border-[1.5px] border-charcoal bg-[var(--brand-strong,#FF3737)] px-2 py-1 text-white">
        <span lang="zh-Hans" className="font-zh text-[13px] font-bold">小料台调配器</span>
        <span className="ml-auto truncate text-[10.5px]">{storyLabel(config.promptLabelByLang)}</span>
      </div>
      <div className="grid min-h-0 flex-1 auto-rows-min grid-cols-4 gap-1.5 overflow-y-auto border-x-[1.5px] border-charcoal bg-[#FFFDF9] p-1.5">
        {SAUCES.map((s) => {
          const on = ids.includes(s.id);
          return (
            <button key={s.id} type="button" onClick={() => toggle(s.id, s.zh)} aria-pressed={on} data-testid="sauce-bowl" data-sauce={s.id} data-avoid={avoided(s.zh) || undefined} className={cx("press relative flex flex-col items-center rounded-md border-[1.5px] p-1", on ? "border-charcoal bg-[#FFF0EB] shadow-[2px_2px_0_#FF3737]" : "border-charcoal/25 bg-paper hover:border-charcoal")}>
              {avoided(s.zh) && <span className="absolute right-0.5 top-0.5 text-[10px]" title={L("Bạn đã nói không ăn món này", "You said you don't eat this")} aria-hidden>🚫</span>}
              <PropIcon icon={s.icon} size={46} />
              <span lang="zh-Hans" className="font-zh text-[12.5px] font-bold">{s.zh}</span>
              <span className="text-[9.5px] text-ruby">{s.pinyin}</span>
              <span className="line-clamp-1 text-[9.5px] text-charcoal/60">{storyTr(s.nameByLang, s.zh)}</span>
            </button>
          );
        })}
        <div className="flex flex-col items-center justify-center border-[1.5px] border-dashed border-charcoal p-1" aria-label={L("Chén nước chấm", "Your dipping bowl")} data-testid="sauce-mix">
          <svg width={44} height={30} viewBox="0 0 22 15" shapeRendering="crispEdges" aria-hidden>
            <rect x={1} y={3} width={20} height={1} fill="#37343A" />
            {ids.slice(0, 5).map((id, i) => {
              const color = SAUCE_COLOR[id] ?? "#C9C2BC";
              return <rect key={id} x={2} y={4 + i} width={18} height={1} fill={color} />;
            })}
            <rect x={2} y={9} width={18} height={3} fill="#FFFDF9" />
            <rect x={1} y={9} width={1} height={3} fill="#37343A" />
            <rect x={20} y={9} width={1} height={3} fill="#37343A" />
            <rect x={3} y={12} width={16} height={1} fill="#37343A" />
          </svg>
          <span className="text-[10px] text-charcoal/60">{ids.length}/{need}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 border-[1.5px] border-charcoal bg-[#FFF0EB] px-2 py-1">
        {warn ? (
          <span className="min-w-0 flex-1 truncate text-[12px] font-bold text-accent" role="status" data-testid="sauce-warning">
            <span lang="zh-Hans" className="font-zh">记得您不吃{warn.zh}</span> · {L(`Bạn đã nói không ăn ${warn.nameByLang.vi}`, `You said no ${warn.nameByLang.en}`)}
          </span>
        ) : (
          <span lang="zh-Hans" className="min-w-0 flex-1 truncate font-zh text-[12px]" data-testid="sauce-summary">{sel.zh || "—"}</span>
        )}
        <button type="button" disabled={ids.length < need} onClick={() => onConfirm(sel)} data-testid="prop-confirm" className={cx(btn, "bg-accent text-on-accent disabled:opacity-50")}>
          {L("Pha xong", "Mix it")} {ids.length < need ? `${ids.length}/${need}` : `(${ids.length})`}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ queue kiosk */

export function QueueKiosk({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const [size, setSize] = useState(2);
  const [ticket, setTicket] = useState<string | null>(null);
  const zh = `${zhNum(size)}位`;
  return (
    <div className="flex h-full w-full items-center justify-center bg-charcoal/40 sm:w-[66%]" data-testid="prop-queue-kiosk">
      <div className="w-[min(92%,300px)] border-[1.5px] border-charcoal bg-[#FFFDF9] shadow-[2px_2px_0_var(--color-ink-soft)]">
        <div className="flex items-center border-b-[1.5px] border-charcoal bg-[var(--brand-strong,#FF3737)] px-2 py-1 text-white">
          <span lang="zh-Hans" className="font-zh text-[13px] font-bold">取号机</span>
          <span className="ml-auto truncate text-[10.5px]">{storyLabel(config.promptLabelByLang)}</span>
        </div>
        <div className="space-y-2 p-2.5 text-center">
          <p lang="zh-Hans" className="font-zh text-[13px]">请选择用餐人数</p>
          <div className="flex flex-wrap justify-center gap-1">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <button key={n} type="button" onClick={() => setSize(n)} aria-pressed={size === n} className={cx(btn, size === n ? "bg-charcoal text-white" : "bg-paper")}>
                <span lang="zh-Hans" className="font-zh">{zhNum(n)}位</span>
              </button>
            ))}
          </div>
          {ticket ? (
            <div className="mx-auto w-40 border-[1.5px] border-dashed border-charcoal bg-[#FFF0EB] py-2" data-testid="kiosk-ticket">
              <div lang="zh-Hans" className="font-zh text-[11px]">海底捞 · 排队号</div>
              <div className="font-pixel text-2xl text-[var(--brand-strong,#FF3737)]">{ticket}</div>
              <div lang="zh-Hans" className="font-zh text-[11px]">{zh} · 前方 5 桌</div>
            </div>
          ) : (
            <button type="button" onClick={() => { setTicket(`${size <= 2 ? "A" : size <= 4 ? "B" : "C"}${10 + size}`); void speakWord(`${zh}，取号成功`); }} data-testid="kiosk-print" className={cx(btn, "bg-accent text-on-accent")}>
              {L("In số", "Print ticket")}
            </button>
          )}
          {ticket && (
            <button type="button" onClick={() => onConfirm({ zh, byLang: { en: `${size} ${size === 1 ? "person" : "people"}`, vi: `${size} người` }, ids: [ticket] })} data-testid="prop-confirm" className={cx(btn, "bg-accent text-on-accent")}>
              {L("Cầm số", "Take ticket")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ bill scanner */

export interface BillLine {
  zh: string;
  qty: number;
  price: number;
  duplicate?: boolean;
}

/**
 * The bill shown for an event. Prices are simulated for practice (see menu.ts), never presented as
 * a real branch's prices. The bill lists what the story remembers the learner ordered (broth,
 * dishes, one sauce fee per guest); each level has a fallback table for a fresh save. HSK 6 arc 2
 * always shows a duplicate tripe line to spot; HSK 5 and HSK 9 split a group bill.
 */
export function billFor(eventId: string, mem?: Pick<ScenarioMemory, "selectedSoupBase" | "orderedDishes" | "partySize"> | null): BillLine[] {
  const d = (id: string) => menuById(id)!;
  const row = (id: string, qty = 1, duplicate = false): BillLine => ({ zh: d(id).zh, qty, price: d(id).price, ...(duplicate ? { duplicate } : {}) });
  const fee = (qty: number): BillLine => ({ zh: "小料费", qty, price: SAUCE_FEE });
  const tripeTwice = eventId.startsWith("hsk6-arc2");
  const fallback: { pot: string; dishes: string[]; guests: number } = tripeTwice
    ? { pot: "yuanyang_pot", dishes: ["beef_tripe", "fatty_beef", "shrimp_paste", "duck_intestine"], guests: 7 }
    : eventId.startsWith("hsk5-arc1")
      ? { pot: "yuanyang_pot", dishes: ["fatty_beef", "shrimp_paste", "beef_tripe", "sour_plum"], guests: 5 }
      : eventId.startsWith("hsk9-arc3")
        ? { pot: "butter_pot", dishes: ["beef_tripe", "shrimp_paste", "lettuce", "beer"], guests: 2 }
        : { pot: "tomato_pot", dishes: ["fatty_beef", "napa_cabbage", "potato_slices", "sour_plum"], guests: 2 };
  const byZh = (zh: string) => MENU.find((m) => m.zh === zh);
  const pot = (mem?.selectedSoupBase && byZh(mem.selectedSoupBase)?.category === "broths" ? byZh(mem.selectedSoupBase)!.id : null) ?? fallback.pot;
  const remembered = [...new Set((mem?.orderedDishes ?? []).map((zh) => byZh(zh)).filter((m): m is MenuItem => Boolean(m) && m!.category !== "broths").map((m) => m.id))].slice(-5);
  const dishes = remembered.length >= 2 ? remembered : [...new Set([...remembered, ...fallback.dishes])].slice(0, 4);
  if (tripeTwice && !dishes.includes("beef_tripe")) dishes.unshift("beef_tripe");
  const guests = mem?.partySize ?? fallback.guests;
  const lines: BillLine[] = [row(pot)];
  for (const id of dishes) {
    lines.push(row(id, d(id).category === "drinks" ? Math.min(guests, 3) : 1));
    if (tripeTwice && id === "beef_tripe") lines.push(row(id, 1, true));
  }
  lines.push(fee(guests));
  return lines;
}

export const billTotal = (lines: BillLine[]) => lines.reduce((s, l) => s + l.qty * l.price, 0);

export function BillScanner({ config, eventId, onConfirm }: { config: InteractivePropConfig; eventId: string; onConfirm(sel: PropSelection): void }) {
  const [scanned, setScanned] = useState(false);
  const mem = useStoryProgress((st) => st.progress.memory ?? null);
  const lines = useMemo(() => billFor(eventId, mem), [eventId, mem]);
  const total = billTotal(lines);
  return (
    <div className="flex h-full w-full items-center justify-center bg-charcoal/40 sm:w-[66%]" data-testid="prop-bill-scanner">
      <div className="w-[min(92%,320px)] border-[1.5px] border-charcoal bg-[#FFFDF9] shadow-[2px_2px_0_var(--color-ink-soft)]">
        <div className="flex items-center border-b-[1.5px] border-charcoal bg-[var(--brand-strong,#FF3737)] px-2 py-1 text-white">
          <span lang="zh-Hans" className="font-zh text-[13px] font-bold">扫码买单</span>
          <span className="ml-auto truncate text-[10.5px]">{storyLabel(config.promptLabelByLang)}</span>
        </div>
        {!scanned ? (
          <div className="flex flex-col items-center gap-2 p-3">
            <div className="relative">
              <PropIcon icon="qr" size={72} />
              <span className="story-scanline absolute inset-x-0 top-0 h-[2px] bg-[var(--brand-strong,#FF3737)]" aria-hidden />
            </div>
            <button type="button" onClick={() => setScanned(true)} data-testid="bill-scan" className={cx(btn, "bg-accent text-on-accent")}>
              {L("Quét mã", "Scan")}
            </button>
          </div>
        ) : (
          <div className="p-2">
            <table className="w-full font-mono text-[11.5px]" data-testid="bill-lines">
              <tbody>
                {lines.map((l, i) => (
                  <tr key={i} className={l.duplicate ? "bg-[#FFC193]" : undefined} data-duplicate={l.duplicate || undefined}>
                    <td lang="zh-Hans" className="py-0.5 font-zh">{l.zh}{l.duplicate ? " ⚠" : ""}</td>
                    <td className="text-right">×{l.qty}</td>
                    <td className="text-right">¥{l.qty * l.price}</td>
                  </tr>
                ))}
                <tr className="border-t-[1.5px] border-charcoal font-bold">
                  <td lang="zh-Hans" className="font-zh">合计</td>
                  <td />
                  <td className="text-right" data-testid="bill-total">¥{total}</td>
                </tr>
              </tbody>
            </table>
            <div className="mt-2 flex justify-end">
              <button type="button" onClick={() => onConfirm({ zh: `${total}`, byLang: { en: `${total}`, vi: `${total}` }, ids: lines.map((l) => l.zh), total })} data-testid="prop-confirm" className={cx(btn, "bg-accent text-on-accent")}>
                {L("Đã xem hoá đơn", "Got the bill")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function InteractiveProp({ config, eventId, onConfirm }: { config: InteractivePropConfig; eventId: string; onConfirm(sel: PropSelection): void }) {
  switch (config.type) {
    case "ordering_tablet":
      return <OrderingTablet config={config} onConfirm={onConfirm} />;
    case "sauce_bar":
      return <SauceBar config={config} onConfirm={onConfirm} />;
    case "queue_kiosk":
      return <QueueKiosk config={config} onConfirm={onConfirm} />;
    case "bill_scanner":
      return <BillScanner config={config} eventId={eventId} onConfirm={onConfirm} />;
    case "beike_listing_browser":
    case "lease_contract_inspector":
    case "move_in_photo_checklist":
    case "utility_bill_calculator":
    case "haidian_neighborhood_matrix":
      return <PkuRentalProp config={config} onConfirm={onConfirm} />;
    case "flavor_spice_profiler":
    case "wet_market_scale_cart":
    case "skewer_pot_counter":
    case "stall_unit_economics":
    case "dianping_review_auditor":
    case "documentary_storyboard":
      // 四川街头美食探索记: the six culinary widgets.
      return <SichuanProp config={config} onConfirm={onConfirm} />;
    default:
      return <MobilityProp config={config} onConfirm={onConfirm} />;
  }
}
