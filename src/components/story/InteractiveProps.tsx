"use client";
import { useMemo, useRef, useState } from "react";
import { L } from "@/i18n/messages";
import { MENU, MENU_TABS, SAUCE_FEE, SAUCES, menuById } from "@/data/story/menu";
import { useStoryProgress } from "@/lib/story/progressStore";
import { storyLabel, storyTr } from "@/lib/story/storyText";
import { speakWord } from "@/lib/services/speak-word";
import type { InteractivePropConfig, MenuCategory, MenuItem, PropSelection, ScenarioMemory } from "@/types/story";
import { cx } from "../ui/primitives";
import { PropIcon } from "./art/PropArt";
import { KawaiiDish, KawaiiSauce, KawaiiTabIcon } from "./art/KawaiiFood";
import { AppSheet } from "./AppSheet";
import { SichuanProp } from "./SichuanProps";
import { LivestreamProp } from "./LivestreamProps";
import { GuangdongProp } from "./GuangdongProps";
import { MobilityProp } from "./MobilityProps";
import { PkuRentalProp } from "./PkuRentalProps";

/*
 * In-scene Haidilao props. Each one hands a PropSelection back to the dialogue so the learner's
 * spoken order really contains what they picked:
 *   海底捞点餐平板 ordering_tablet · 小料台调配器 sauce_bar · 取号机 queue_kiosk · 扫码买单 bill_scanner
 */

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

const vndFmt = (n: number) => `${n.toLocaleString("vi-VN")}₫`;

/** The tablet's dish card: a big kawaii picture, the name in three lines, a readable price and one add button. */
function DishCard({ d, pick, onToggle, onHalf }: { d: MenuItem; pick: TabletPick | undefined; onToggle(): void; onHalf(half: boolean): void }) {
  const on = Boolean(pick);
  const name = storyTr(d.nameByLang, d.zh);
  const price = pick?.half && d.halfPrice ? d.halfPrice : d.price;
  return (
    <div data-soft-corners
      className={cx(
        "relative flex min-h-[92px] items-stretch gap-2 rounded-2xl border-[1.5px] p-1.5 pr-2 transition-colors",
        on ? "border-[var(--brand-strong,#E8312F)] bg-[#FFF1EE] shadow-[0_2px_0_#F6B9AE]" : "border-[#F0E2DA] bg-white hover:border-[#E8B9AE]",
      )}
      data-testid="tablet-dish"
      data-dish={d.id}
      data-picked={on || undefined}
    >
      <button type="button" onClick={onToggle} className="press flex min-w-0 flex-1 items-center gap-2 rounded-xl text-left" aria-pressed={on} aria-label={`${d.zh} ${d.pinyin}`}>
        <span data-soft-corners className={cx("grid h-[72px] w-[72px] shrink-0 place-items-center rounded-xl", on ? "bg-[#FFE0D8]" : "bg-[#FFF6EF]")}>
          <KawaiiDish id={d.id} size={70} tight />
        </span>
        <span className="flex min-w-0 flex-col">
          <span lang="zh-Hans" className="font-zh text-[15px] font-bold leading-tight text-charcoal">{d.zh}</span>
          <span className="text-[11px] leading-tight text-ruby">{d.pinyin}</span>
          {name && <span className="line-clamp-2 text-[11px] leading-tight text-charcoal/65">{name}</span>}
          <span className="mt-1 flex items-baseline gap-1.5">
            <span className="font-mono text-[15px] font-bold leading-none text-[var(--brand-strong,#E8312F)]">{d.price === 0 ? L("Miễn phí", "Free") : `¥${price}`}</span>
            {d.vnd != null && (
              <span className="text-[10px] leading-none text-charcoal/45" title={L("Giá trên thực đơn Haidilao Việt Nam", "Price on Haidilao Vietnam's menu")}>
                {d.vndIsHalf ? L("nửa phần ", "half ") : ""}{vndFmt(d.vnd)}
              </span>
            )}
          </span>
        </span>
      </button>
      <div className="flex shrink-0 flex-col items-end justify-between gap-1">
        <button
          type="button"
          onClick={onToggle}
          aria-label={on ? L("Bỏ món", "Remove") : L("Thêm món", "Add")}
          className={cx("press grid h-7 w-7 place-items-center rounded-full border-[1.5px] text-[16px] font-bold leading-none", on ? "border-[var(--brand-strong,#E8312F)] bg-[var(--brand-strong,#E8312F)] text-white" : "border-[var(--brand-strong,#E8312F)] bg-white text-[var(--brand-strong,#E8312F)]")}
          tabIndex={-1}
        >
          {on ? "✓" : "+"}
        </button>
        {d.halfPrice != null && (
          <div data-soft-corners className="flex overflow-hidden rounded-full border-[1.5px] border-[#E8B9AE] text-[11px]" role="group" aria-label={L("Khẩu phần", "Portion")}>
            <button type="button" onClick={() => onHalf(false)} aria-pressed={on && !pick?.half} className={cx("press px-1.5 py-0.5 font-zh", on && !pick?.half ? "bg-[var(--brand-strong,#E8312F)] text-white" : "bg-white text-charcoal/70")}>
              整份
            </button>
            <button type="button" onClick={() => onHalf(true)} aria-pressed={on && pick?.half} className={cx("press px-1.5 py-0.5 font-zh", on && pick?.half ? "bg-[var(--brand-strong,#E8312F)] text-white" : "bg-white text-charcoal/70")}>
              半份
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function OrderingTablet({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const [tab, setTab] = useState<MenuCategory>(config.presetCategory ?? "broths");
  const [picks, setPicks] = useState<TabletPick[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const need = config.requiredSelections ?? 1;
  const sel = useMemo(() => orderSelection(picks), [picks]);
  const toggle = (d: MenuItem) => {
    setPicks((p) => (p.some((x) => x.id === d.id) ? p.filter((x) => x.id !== d.id) : [...p, { id: d.id, half: false }]));
    void speakWord(d.zh);
  };
  const setHalf = (d: MenuItem, half: boolean) => setPicks((p) => (p.some((x) => x.id === d.id) ? p.map((x) => (x.id === d.id ? { ...x, half } : x)) : [...p, { id: d.id, half }]));
  const pickTab = (t: MenuCategory) => {
    setTab(t);
    list.current?.scrollTo({ top: 0 });
  };
  const countIn = (t: MenuCategory) => picks.filter((p) => menuById(p.id)?.category === t).length;
  const dishes = MENU.filter((d) => d.category === tab);
  const cur = MENU_TABS.find((t) => t.id === tab)!;
  return (
    <div data-soft-corners className="flex h-full w-full flex-col rounded-[22px] border-[1.5px] border-charcoal bg-[#2E2A33] p-2 shadow-[0_6px_18px_rgba(46,42,51,0.35)] sm:w-[72%]" data-testid="prop-ordering-tablet">
      <div data-soft-corners className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[14px] bg-[#FFFAF6]">
        {/* status bar */}
        <div className="flex shrink-0 items-center gap-2 bg-[var(--brand-strong,#E8312F)] px-3 py-1.5 text-white">
          <span data-soft-corners className="-my-1 grid shrink-0 place-items-center rounded-full bg-white/90 p-0.5"><KawaiiDish id="yuanyang_pot" size={24} /></span>
          <span lang="zh-Hans" className="font-zh text-[15px] font-bold">海底捞点餐平板</span>
          <span data-soft-corners className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10.5px]">A08</span>
          <span className="ml-auto min-w-0 truncate text-[12px] opacity-95">{storyLabel(config.promptLabelByLang)}</span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
          {/* category rail: vertical on wide screens, a swipeable strip on phones */}
          <div className="flex shrink-0 gap-1 overflow-x-auto border-b border-[#F0E2DA] bg-[#FFF1EA] p-1.5 sm:w-[136px] sm:flex-col sm:overflow-y-auto sm:overflow-x-hidden sm:border-b-0 sm:border-r" role="tablist" aria-orientation="vertical">
            {MENU_TABS.map((t) => {
              const n = countIn(t.id);
              const on = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pickTab(t.id)}
                  data-testid={`tablet-tab-${t.id}`}
                  className={cx(
                    "press relative flex shrink-0 items-center gap-1.5 rounded-xl px-1.5 py-1 text-left",
                    on ? "bg-white shadow-[0_1px_0_#F0D4C9] ring-[1.5px] ring-[var(--brand-strong,#E8312F)]" : "hover:bg-white/70",
                  )}
                >
                  <KawaiiTabIcon tab={t.id} size={28} />
                  <span className="flex min-w-0 flex-col">
                    <span lang="zh-Hans" className={cx("font-zh text-[13px] font-bold leading-tight", on ? "text-[var(--brand-strong,#E8312F)]" : "text-charcoal")}>{t.zh}</span>
                    <span className="hidden text-[10px] leading-tight text-charcoal/60 sm:block">{storyLabel(t.byLang)}</span>
                  </span>
                  {n > 0 && <span data-soft-corners className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--brand-strong,#E8312F)] px-1 text-[10px] font-bold text-white">{n}</span>}
                </button>
              );
            })}
          </div>
          {/* dishes: their own scroll area, so the tablet never grows */}
          <div ref={list} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-2" data-testid="tablet-dish-list">
            <div className="sticky top-0 z-10 -mx-2 mb-1.5 flex items-baseline gap-2 bg-[#FFFAF6] px-2.5 pb-1 pt-2">
              <span lang="zh-Hans" className="font-zh text-[14px] font-bold text-charcoal">{cur.zh}</span>
              <span className="text-[11.5px] text-charcoal/60">{storyLabel(cur.byLang)}</span>
              <span className="ml-auto text-[10.5px] text-charcoal/45">{L(`${dishes.length} món`, `${dishes.length} dishes`)}</span>
            </div>
            <div className="grid gap-1.5 [grid-template-columns:repeat(auto-fill,minmax(232px,1fr))]">
              {dishes.map((d) => (
                <DishCard key={d.id} d={d} pick={picks.find((p) => p.id === d.id)} onToggle={() => toggle(d)} onHalf={(h) => setHalf(d, h)} />
              ))}
            </div>
            <p className="mt-2 px-1 text-[10px] leading-snug text-charcoal/45">
              {L(
                "Món và giá theo thực đơn Haidilao Việt Nam (₫); ¥ quy đổi 3.600₫ = ¥1. Món không có giá ₫ là món luyện tập.",
                "Dishes and prices follow Haidilao Vietnam's menu (₫); ¥ at 3,600₫ = ¥1. Dishes without a ₫ price are practice items.",
              )}
            </p>
          </div>
        </div>
        {/* order bar */}
        <div className="flex shrink-0 items-center gap-2 border-t border-[#F0E2DA] bg-white px-2.5 py-1.5">
          <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto" data-testid="tablet-summary">
            {picks.length ? (
              picks.map((p) => {
                const d = menuById(p.id);
                if (!d) return null;
                return (
                  <button key={p.id} type="button" onClick={() => toggle(d)} className="press flex shrink-0 items-center gap-0.5 rounded-full border border-[#F0D4C9] bg-[#FFF6EF] py-0.5 pl-0.5 pr-2 text-[12px]" title={L("Bấm để bỏ", "Tap to remove")}>
                    <KawaiiDish id={d.id} size={22} tight />
                    <span lang="zh-Hans" className="font-zh">{p.half ? "半份" : ""}{d.zh}</span>
                    <span className="text-charcoal/40">×</span>
                  </button>
                );
              })
            ) : (
              <span className="truncate text-[12px] text-charcoal/55">{L("Chưa chọn món nào · chạm vào món để thêm", "Nothing picked yet · tap a dish to add it")}</span>
            )}
          </div>
          <span className="shrink-0 font-mono text-[16px] font-bold text-charcoal">¥{sel.total ?? 0}</span>
          <button type="button" disabled={picks.length < need} onClick={() => onConfirm(sel)} data-testid="prop-confirm" className="press h-9 shrink-0 rounded-full bg-[var(--brand-strong,#E8312F)] px-4 text-[13px] font-bold text-white shadow-[0_2px_0_#A91F1D] disabled:opacity-45">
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

const SAUCE_TOPPING: Record<string, Parameters<typeof KawaiiSauce>[0]["topping"]> = {
  sesame_oil: "oil",
  garlic: "garlic",
  cilantro: "leaves",
  scallion: "leaves",
  sesame: "seeds",
  soy: "oil",
  oyster: "oil",
  chili: "chili",
  peanut: "nuts",
  vinegar: "oil",
  chili_powder: "seeds",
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
    <div data-soft-corners className="flex max-h-full w-full flex-col self-center rounded-[22px] border-[1.5px] border-charcoal bg-[#CFC6BE] p-2 shadow-[0_6px_18px_rgba(46,42,51,0.3)] sm:w-[72%]" data-testid="prop-sauce-bar">
      <div data-soft-corners className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[14px] bg-[#FFFAF6]">
        <div className="flex shrink-0 items-center gap-2 bg-[var(--brand-strong,#E8312F)] px-3 py-1.5 text-white">
          <KawaiiSauce color="#C98A4B" topping="seeds" size={24} />
          <span lang="zh-Hans" className="font-zh text-[15px] font-bold">小料台调配器</span>
          <span className="ml-auto min-w-0 truncate text-[12px]">{storyLabel(config.promptLabelByLang)}</span>
        </div>
        <div className="flex min-h-0 flex-1">
          {/* condiments: their own scroll area */}
          <div className="grid min-h-0 flex-1 auto-rows-min gap-1.5 overflow-y-auto overscroll-contain p-2 [grid-template-columns:repeat(auto-fill,minmax(124px,1fr))]">
            {SAUCES.map((s) => {
              const on = ids.includes(s.id);
              return (
                <button key={s.id} type="button" onClick={() => toggle(s.id, s.zh)} aria-pressed={on} data-testid="sauce-bowl" data-sauce={s.id} data-avoid={avoided(s.zh) || undefined} className={cx("press relative flex flex-col items-center rounded-2xl border-[1.5px] px-1 pb-1.5 pt-1", on ? "border-[var(--brand-strong,#E8312F)] bg-[#FFF1EE] shadow-[0_2px_0_#F6B9AE]" : "border-[#F0E2DA] bg-white hover:border-[#E8B9AE]")}>
                  {avoided(s.zh) && <span className="absolute right-1 top-1 text-[11px]" title={L("Bạn đã nói không ăn món này", "You said you don't eat this")} aria-hidden>🚫</span>}
                  {on && <span data-soft-corners className="absolute left-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-[var(--brand-strong,#E8312F)] text-[11px] font-bold text-white" aria-hidden>{ids.indexOf(s.id) + 1}</span>}
                  <KawaiiSauce color={SAUCE_COLOR[s.id] ?? "#C9C2BC"} topping={SAUCE_TOPPING[s.id]} size={64} />
                  <span lang="zh-Hans" className="font-zh text-[14px] font-bold leading-tight">{s.zh}</span>
                  <span className="text-[11px] leading-tight text-ruby">{s.pinyin}</span>
                  <span className="line-clamp-1 text-[11px] leading-tight text-charcoal/60">{storyTr(s.nameByLang, s.zh)}</span>
                </button>
              );
            })}
          </div>
          {/* the learner's bowl, layer by layer */}
          <div className="flex w-[118px] shrink-0 flex-col items-center gap-1 border-l border-[#F0E2DA] bg-[#FFF1EA] p-2" aria-label={L("Chén nước chấm", "Your dipping bowl")} data-testid="sauce-mix">
            <span lang="zh-Hans" className="font-zh text-[12px] font-bold text-charcoal/80">我的蘸料</span>
            <svg width={88} height={70} viewBox="0 0 44 35" aria-hidden>
              <ellipse cx={22} cy={33} rx={15} ry={2} fill="rgba(122,62,62,0.16)" />
              <path d="M4 10 h36 q-1 20 -18 21 q-17 -1 -18 -21z" fill="#FFFFFF" stroke="#7A3E3E" strokeWidth={1.2} />
              {ids.slice(0, 6).map((id, i) => (
                <path key={id} d={`M${5 + i * 0.6} ${28 - i * 3} h${34 - i * 1.2}`} stroke={SAUCE_COLOR[id] ?? "#C9C2BC"} strokeWidth={3.2} strokeLinecap="round" />
              ))}
              <ellipse cx={22} cy={10} rx={18} ry={4.5} fill="none" stroke="#7A3E3E" strokeWidth={1.2} />
            </svg>
            <span className="font-mono text-[12px] font-bold text-charcoal/70">{ids.length}/{need}</span>
            <div className="flex min-h-0 w-full flex-1 flex-col gap-0.5 overflow-y-auto text-center">
              {ids.map((id) => {
                const s = SAUCES.find((x) => x.id === id)!;
                return <span key={id} lang="zh-Hans" className="font-zh text-[11.5px] leading-tight text-charcoal">{s.zh}</span>;
              })}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 border-t border-[#F0E2DA] bg-white px-2.5 py-1.5">
          {warn ? (
            <span className="min-w-0 flex-1 truncate text-[12.5px] font-bold text-accent" role="status" data-testid="sauce-warning">
              <span lang="zh-Hans" className="font-zh">记得您不吃{warn.zh}</span> · {L(`Bạn đã nói không ăn ${warn.nameByLang.vi}`, `You said no ${warn.nameByLang.en}`)}
            </span>
          ) : (
            <span lang="zh-Hans" className="min-w-0 flex-1 truncate font-zh text-[13px]" data-testid="sauce-summary">{sel.zh || "—"}</span>
          )}
          <button type="button" disabled={ids.length < need} onClick={() => onConfirm(sel)} data-testid="prop-confirm" className="press h-9 shrink-0 rounded-full bg-[var(--brand-strong,#E8312F)] px-4 text-[13px] font-bold text-white shadow-[0_2px_0_#A91F1D] disabled:opacity-45">
            {L("Pha xong", "Mix it")} {ids.length < need ? `${ids.length}/${need}` : `(${ids.length})`}
          </button>
        </div>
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
    <AppSheet testId="prop-queue-kiosk" title="取号机" pinyin="qǔhàojī" sub={storyLabel(config.promptLabelByLang)} icon={<KawaiiDish id="yuanyang_pot" size={22} />}>
      <div className="space-y-3 text-center">
        <p lang="zh-Hans" className="font-zh text-[15px] font-bold">请选择用餐人数</p>
        <div className="grid grid-cols-3 gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <button key={n} type="button" onClick={() => setSize(n)} aria-pressed={size === n} className={cx("press flex h-14 flex-col items-center justify-center rounded-2xl border-[1.5px]", size === n ? "border-[var(--brand-strong,#E8312F)] bg-[var(--brand-strong,#E8312F)] text-white" : "border-[#F0E2DA] bg-white hover:border-[#E8B9AE]")}>
              <span lang="zh-Hans" className="font-zh text-[16px] font-bold leading-tight">{zhNum(n)}位</span>
              <span className="text-[11px] leading-tight opacity-75">{"👤".repeat(Math.min(n, 3))}{n > 3 ? "+" : ""}</span>
            </button>
          ))}
        </div>
        {ticket ? (
          <div data-soft-corners className="mx-auto w-48 rounded-2xl border-[1.5px] border-dashed border-[#E8B9AE] bg-[#FFF1EE] py-2.5" data-testid="kiosk-ticket">
            <div lang="zh-Hans" className="font-zh text-[12px] text-charcoal/70">海底捞 · 排队号</div>
            <div className="font-pixel text-3xl text-[var(--brand-strong,#E8312F)]">{ticket}</div>
            <div lang="zh-Hans" className="font-zh text-[12px]">{zh} · 前方 5 桌</div>
          </div>
        ) : (
          <button type="button" onClick={() => { setTicket(`${size <= 2 ? "A" : size <= 4 ? "B" : "C"}${10 + size}`); void speakWord(`${zh}，取号成功`); }} data-testid="kiosk-print" className="press h-10 rounded-full bg-[var(--brand-strong,#E8312F)] px-6 text-[14px] font-bold text-white shadow-[0_2px_0_#A91F1D]">
            {L("In số", "Print ticket")}
          </button>
        )}
        {ticket && (
          <button type="button" onClick={() => onConfirm({ zh, byLang: { en: `${size} ${size === 1 ? "person" : "people"}`, vi: `${size} người` }, ids: [ticket] })} data-testid="prop-confirm" className="press ml-2 h-10 rounded-full bg-[var(--brand-strong,#E8312F)] px-6 text-[14px] font-bold text-white shadow-[0_2px_0_#A91F1D]">
            {L("Cầm số", "Take ticket")}
          </button>
        )}
      </div>
    </AppSheet>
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
    <AppSheet testId="prop-bill-scanner" title="扫码买单" pinyin="sǎomǎ mǎidān" sub={storyLabel(config.promptLabelByLang)} icon={<PropIcon icon="qr" size={20} />}>
      {!scanned ? (
        <div className="flex flex-col items-center gap-3 py-2">
          <div data-soft-corners className="relative rounded-2xl border-[1.5px] border-[#F0E2DA] bg-white p-3">
            <PropIcon icon="qr" size={96} />
            <span className="story-scanline absolute inset-x-3 top-3 h-[2px] bg-[var(--brand-strong,#E8312F)]" aria-hidden />
          </div>
          <button type="button" onClick={() => setScanned(true)} data-testid="bill-scan" className="press h-10 rounded-full bg-[var(--brand-strong,#E8312F)] px-6 text-[14px] font-bold text-white shadow-[0_2px_0_#A91F1D]">
            {L("Quét mã", "Scan")}
          </button>
        </div>
      ) : (
        <div>
          <div data-soft-corners className="overflow-hidden rounded-2xl border-[1.5px] border-[#F0E2DA] bg-white">
            <table className="w-full text-[13px]" data-testid="bill-lines">
              <tbody>
                {lines.map((l, i) => {
                  const d = MENU.find((m) => m.zh === l.zh);
                  return (
                    <tr key={i} className={cx("border-b border-[#F6ECE6]", l.duplicate && "bg-[#FFE3CC]")} data-duplicate={l.duplicate || undefined}>
                      <td className="w-8 py-1 pl-1.5">{d ? <KawaiiDish id={d.id} size={26} tight /> : <KawaiiSauce color="#C98A4B" topping="seeds" size={24} />}</td>
                      <td lang="zh-Hans" className="py-1 font-zh">{l.zh}{l.duplicate ? " ⚠" : ""}</td>
                      <td className="text-right font-mono text-charcoal/60">×{l.qty}</td>
                      <td className="pr-2.5 text-right font-mono">¥{l.qty * l.price}</td>
                    </tr>
                  );
                })}
                <tr className="bg-[#FFF1EA] font-bold">
                  <td />
                  <td lang="zh-Hans" className="py-1.5 font-zh">合计</td>
                  <td />
                  <td className="pr-2.5 text-right font-mono text-[15px] text-[var(--brand-strong,#E8312F)]" data-testid="bill-total">¥{total}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-2.5 flex justify-end">
            <button type="button" onClick={() => onConfirm({ zh: `${total}`, byLang: { en: `${total}`, vi: `${total}` }, ids: lines.map((l) => l.zh), total })} data-testid="prop-confirm" className="press h-10 rounded-full bg-[var(--brand-strong,#E8312F)] px-5 text-[14px] font-bold text-white shadow-[0_2px_0_#A91F1D]">
              {L("Đã xem hoá đơn", "Got the bill")}
            </button>
          </div>
        </div>
      )}
    </AppSheet>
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
    case "douyin_livestream_room":
    case "courier_station_pickup":
    case "double11_manjian_calculator":
    case "platform_spec_comparator":
    case "presale_deposit_timeline":
    case "evidence_dispute_builder":
      // 中国直播间购物记: the six e-commerce widgets.
      return <LivestreamProp config={config} onConfirm={onConfirm} />;
    case "fan_component_inspector":
    case "quotation_moq_negotiator":
    case "production_gantt_tracker":
    case "qc_root_cause_matrix":
    case "supplier_scorecard_auditor":
    case "incoterm_export_doc_checker":
      // 广东工厂参观记: the six manufacturing and trade widgets.
      return <GuangdongProp config={config} onConfirm={onConfirm} />;
    default:
      return <MobilityProp config={config} onConfirm={onConfirm} />;
  }
}
