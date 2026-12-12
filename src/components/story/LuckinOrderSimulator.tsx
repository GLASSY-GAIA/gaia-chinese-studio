"use client";
import "./app-sheet.css";
import { useMemo, useState } from "react";
import { L } from "@/i18n/messages";
import {
  CATEGORY_LABEL,
  checkCoupon,
  choiceText,
  COUPONS,
  couponById,
  cartTotal,
  defaultChoice,
  DRINKS,
  drinkById,
  LUCKIN_BRANCH,
  OPTION_GLOSS,
  TEMP_ZH,
  unitPrice,
  type Coupon,
  type Drink,
  type DrinkCategory,
  type DrinkChoice,
} from "@/data/stories/luckin/catalog";
import { speakWord } from "@/lib/services/speak-word";
import { gloss } from "./Gloss";
import { playSfx } from "@/lib/story/soundscapeEngine";
import { storyLabel } from "@/lib/story/storyText";
import type { CoffeeProfile, HskStage, InteractivePropConfig, PropSelection } from "@/types/story";
import { cx } from "../ui/primitives";
import { CupThumb } from "./art/LuckinArt";

/*
 * 📱 瑞幸手机点单 — the simulated Luckin ordering app (环境 C).
 *
 *   menu → drink page (ingredients, valid customizations only) → cart (coupons with terms,
 *   原价 / 折扣 / 实付金额) → simulated payment (支付成功, a fictional 取餐号).
 *
 * As an event prop it hands a PropSelection back to the dialogue ({drink}, {total}, {pickup}) once
 * the event's step is reached; from the HUD it is a free sandbox. It never scrolls: every view is
 * sized to fit the phone frame, which itself fits the scene area. No real money or accounts.
 */

const ZH_NUM = ["零", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十"];
const yuan = (n: number) => `¥${Number.isInteger(n) ? n : n.toFixed(1)}`;

function joinZh(parts: string[]) {
  return parts.length <= 1 ? (parts[0] ?? "") : `${parts.slice(0, -1).join("、")}和${parts[parts.length - 1]}`;
}

/** The order as dialogue slot text. Ids carry what the learner chose, for scenario memory. */
export function orderSelection(lines: DrinkChoice[], payable: number, pickup?: string): PropSelection {
  const t = lines.map(choiceText);
  const ids = lines.flatMap((c) => [`drink:${c.drink}`, `temp:${c.temp}`, `sweet:${c.sweet}`, ...(c.milk ? [`milk:${c.milk}`] : []), ...(c.strength ? [`strength:${c.strength}`] : [])]);
  return {
    zh: joinZh(t.map((x) => x.zh)),
    byLang: { en: t.map((x) => x.en).join(" and "), vi: t.map((x) => x.vi).join(" và ") },
    ids,
    total: payable,
    ...(pickup ? { pickup } : {}),
  };
}

/** The best coupon for a cart (largest saving among those that apply), or null. */
export function bestCoupon(lines: DrinkChoice[], offered: Coupon[]): { coupon: Coupon; saving: number } | null {
  let best: { coupon: Coupon; saving: number } | null = null;
  for (const c of offered) {
    const r = checkCoupon(c, lines);
    if (r.ok && (!best || r.saving > best.saving)) best = { coupon: c, saving: r.saving };
  }
  return best;
}

type View = "menu" | "drink" | "cart" | "paid";

const chip = "press inline-flex min-h-7 items-center justify-center rounded-full border-[1.5px] px-2.5 text-[12px] font-semibold leading-tight whitespace-normal break-words";
const cta = "press inline-flex h-9 items-center justify-center rounded-full px-4 text-[13px] font-bold text-white shadow-[2px_2px_0_#1F3772] disabled:opacity-45";

export interface LuckinOrderSimulatorProps {
  /** As an event prop: what has to happen before the dialogue continues. Omitted = free sandbox from the HUD. */
  config?: InteractivePropConfig | null;
  level: HskStage;
  coffee: CoffeeProfile | undefined;
  onConfirm?(sel: PropSelection): void;
  onClose?(): void;
}

export function LuckinOrderSimulator({ config, level, coffee, onConfirm, onClose }: LuckinOrderSimulatorProps) {
  const lk = config?.luckin;
  const step = lk?.step ?? null;
  const cupsNeeded = lk?.cups ?? 1;
  const firstDrink = lk?.drink ? drinkById(lk.drink) : undefined;
  const [view, setView] = useState<View>(firstDrink ? "drink" : "menu");
  const [cat, setCat] = useState<DrinkCategory>(firstDrink?.category ?? (coffee?.favoriteCategory as DrinkCategory | null) ?? "latte");
  const [draft, setDraft] = useState<DrinkChoice | null>(() => (firstDrink ? defaultChoice(firstDrink, prefs(coffee)) : null));
  const [cart, setCart] = useState<DrinkChoice[]>([]);
  const [mode, setMode] = useState<"自取" | "外卖">("自取");
  const [couponId, setCouponId] = useState<string | null>(null);
  const [terms, setTerms] = useState<string | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [pickup, setPickup] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const lkCoupons = lk?.coupons;
  const offered = useMemo(() => (lkCoupons ? lkCoupons.map(couponById).filter((c): c is Coupon => Boolean(c)) : COUPONS.filter((c) => c.hsk <= Math.max(2, level))), [lkCoupons, level]);
  const coupon = couponId ? couponById(couponId) : null;
  const check = coupon ? checkCoupon(coupon, cart) : null;
  const total = cartTotal(cart);
  const saving = check?.ok ? check.saving : 0;
  const payable = Math.round((total - saving + (mode === "外卖" ? 5 : 0)) * 10) / 10;
  const cups = cart.reduce((s, c) => s + c.qty, 0);
  const needsCheck = Boolean(coffee?.pastOrderMistake);
  const drink = draft ? drinkById(draft.drink)! : null;

  // Glossed controls play their word through the player's dictionary lookup; say() only speaks when asked.
  const say = (zh: string, speak = false) => {
    const g = OPTION_GLOSS[zh];
    setHint(g ? `${zh} · ${g.pinyin} · ${storyLabel({ en: g.en, vi: g.vi })}` : zh);
    if (speak) void speakWord(zh);
  };
  const open = (d: Drink) => {
    setDraft(defaultChoice(d, prefs(coffee)));
    setHint(`${d.zh} · ${d.pinyin} · ${storyLabel({ en: d.en, vi: d.vi })}`);
    setView("drink");
  };
  const addToCart = () => {
    if (!draft) return;
    playSfx("clink");
    const next = [...cart, draft];
    setCart(next);
    if (step === "drink") {
      onConfirm?.(orderSelection([draft], unitPrice(draft)));
      return;
    }
    setView("cart");
  };
  const pay = () => {
    playSfx("order_chime");
    const n = `A0${String(36 + ((coffee?.orders ?? 0) * 7 + cart.length * 3) % 60).padStart(2, "0")}`;
    setPickup(n);
    setView("paid");
    setTimeout(() => {
      setReady(true);
      playSfx("pickup_call");
    }, 1600);
  };
  const confirmCart = () => onConfirm?.(orderSelection(cart, payable));

  return (
    <div data-soft-corners className="app-sheet flex h-full max-h-full w-[min(100%,420px)] flex-col overflow-hidden rounded-[22px] border-[1.5px] border-charcoal bg-[#1C2540] p-1.5 shadow-[2px_2px_0_var(--color-ink-soft)]" data-testid="luckin-simulator" data-view={view} data-step={step ?? "free"}>
      <div data-soft-corners className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[16px] bg-[#F6F7FA]">
        {/* app bar: store + 自取 / 外卖 */}
        <div className="flex shrink-0 items-center gap-2 bg-[#2E4E9E] px-3 py-1.5 text-white">
          <span className="min-w-0 flex-1 leading-tight">
            <span lang="zh-Hans" className="block truncate font-zh text-[13px] font-bold">瑞幸咖啡 · 静安写字楼店</span>
            <span className="block truncate text-[10.5px] opacity-80">{L("Cửa hàng mô phỏng · không phải dữ liệu thật", "Simulated branch · not real data")}</span>
          </span>
          <span className="flex shrink-0 overflow-hidden border border-white/70 text-[11.5px]" role="group" aria-label={L("Cách nhận", "Pickup method")}>
            {(["自取", "外卖"] as const).map((m) => (
              <button key={m} type="button" onClick={() => (setMode(m), say(m))} aria-pressed={mode === m} data-testid={`mode-${m}`} {...gloss(m)} className={cx("press px-2 py-0.5 font-zh", mode === m ? "bg-white text-[#2E4E9E]" : "text-white")}>
                {m}
              </button>
            ))}
          </span>
          {onClose && (
            <button type="button" onClick={onClose} className="press -mr-1 h-7 w-7 shrink-0 rounded-full text-[16px] leading-none" aria-label={L("Đóng", "Close")} data-testid="simulator-close">
              ×
            </button>
          )}
        </div>
        {config && <p className="shrink-0 whitespace-normal break-words bg-[#DCE4F4] px-3 py-1 text-[11.5px] leading-snug text-[#1F3772]" data-testid="simulator-task">◆ {storyLabel(config.promptLabelByLang)}</p>}

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-2.5 py-2">
          {view === "menu" && (
            <>
              <div className="flex shrink-0 flex-wrap gap-1" role="tablist">
                {(Object.keys(CATEGORY_LABEL) as DrinkCategory[]).map((c) => (
                  <button key={c} type="button" role="tab" aria-selected={cat === c} onClick={() => setCat(c)} data-testid={`cat-${c}`} {...gloss(CATEGORY_LABEL[c].zh, { en: CATEGORY_LABEL[c].en, vi: CATEGORY_LABEL[c].vi })} className={cx(chip, cat === c ? "border-[#2E4E9E] bg-[#2E4E9E] text-white" : "border-[#B9C3D9] bg-white text-[#1F3772]")}>
                    <span lang="zh-Hans" className="font-zh">{CATEGORY_LABEL[c].zh}</span>
                  </button>
                ))}
              </div>
              <ul className="mt-1.5 flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden">
                {DRINKS.filter((d) => d.category === cat).map((d) => (
                  <li key={d.id}>
                    <button type="button" onClick={() => open(d)} data-testid="sim-drink" data-drink={d.id} {...gloss(d.zh, { en: d.en, vi: d.vi })} className="press flex w-full items-center gap-2 rounded-xl border border-[#D7DCE6] bg-white px-2 py-1 text-left">
                      <CupThumb word={d.zh} size={24} />
                      <span className="min-w-0 flex-1 leading-tight">
                        <span lang="zh-Hans" className="font-zh text-[14px] font-bold text-charcoal">{d.zh}</span>
                        {d.isNew && <span className="ml-1 bg-[#F3C56B] px-1 font-zh text-[10px] font-bold">新品</span>}
                        <span className="block whitespace-normal break-words text-[11px] text-charcoal/60">{d.pinyin} · {storyLabel({ en: d.en, vi: d.vi })}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[12.5px] font-bold text-[#2E4E9E]">{yuan(d.price)}</span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#2E4E9E] text-[15px] font-bold text-white" aria-hidden>+</span>
                    </button>
                  </li>
                ))}
              </ul>
              {cart.length > 0 && (
                <button type="button" onClick={() => setView("cart")} className={cx(cta, "mt-1 w-full shrink-0 bg-[#2E4E9E]")} data-testid="sim-open-cart" {...gloss("购物车")}>
                  🛒 <span lang="zh-Hans" className="ml-1 font-zh">购物车 · {cups}杯 · {yuan(total)}</span>
                </button>
              )}
            </>
          )}

          {view === "drink" && drink && draft && (
            <>
              <div className="flex shrink-0 items-start gap-2">
                <button type="button" onClick={() => setView("menu")} className="press h-7 shrink-0 rounded-full border border-[#B9C3D9] bg-white px-2 text-[12px]" data-testid="sim-back" {...gloss("菜单")}>
                  ‹ <span lang="zh-Hans" className="font-zh">菜单</span>
                </button>
                <CupThumb word={drink.zh} hot={draft.temp === "热"} size={30} />
                <span className="min-w-0 flex-1 leading-tight">
                  <button type="button" onClick={() => say(drink.zh)} className="press text-left" {...gloss(drink.zh, { en: drink.en, vi: drink.vi })}>
                    <span lang="zh-Hans" className="font-zh text-[15px] font-bold">{drink.zh}</span>
                    <span className="ml-1 text-[11px] text-charcoal/60">{drink.pinyin}</span>
                  </button>
                  <span className="block whitespace-normal break-words text-[11px] leading-snug text-charcoal/70" data-testid="sim-ingredients">
                    <span lang="zh-Hans" className="font-zh font-bold">成分</span>：{drink.ingredients.map((i) => i.zh).join(" + ")} · {drink.caffeine ? "含咖啡因" : "不含咖啡因"}
                  </span>
                  {level >= 3 && <span lang="zh-Hans" className="block whitespace-normal break-words font-zh text-[11px] leading-snug text-charcoal/60">{drink.notes.zh}</span>}
                </span>
                <span className="shrink-0 font-mono text-[14px] font-bold text-[#2E4E9E]" data-testid="sim-unit-price">{yuan(unitPrice(draft))}</span>
              </div>
              <div className="mt-1.5 flex min-h-0 flex-1 flex-col gap-1 overflow-hidden" data-testid="sim-options">
                <OptionRow label="杯型" values={drink.sizes} value={draft.size} onPick={(v) => (setDraft({ ...draft, size: v }), say(v))} />
                <OptionRow label="温度" values={drink.temps} value={draft.temp} onPick={(v) => (setDraft({ ...draft, temp: v }), say(v))} show={(v) => TEMP_ZH[v]} />
                <OptionRow label="甜度" values={drink.sweets} value={draft.sweet} onPick={(v) => (setDraft({ ...draft, sweet: v }), say(v))} />
                {drink.milks.length > 1 && <OptionRow label="奶" values={drink.milks} value={draft.milk ?? drink.milks[0]} onPick={(v) => (setDraft({ ...draft, milk: v }), say(v))} />}
                {drink.strengths.length > 1 && <OptionRow label="浓度" values={drink.strengths} value={draft.strength ?? "标准"} onPick={(v) => (setDraft({ ...draft, strength: v }), say(v))} />}
              </div>
              <p className="min-h-[18px] shrink-0 whitespace-normal break-words text-[11.5px] leading-snug text-[#1F3772]" data-testid="sim-hint" aria-live="polite">{hint}</p>
              <div className="mt-1 flex shrink-0 items-center gap-2">
                <span className="flex items-center overflow-hidden border border-[#B9C3D9] bg-white text-[13px]">
                  <button type="button" className="press h-8 w-8" onClick={() => setDraft({ ...draft, qty: Math.max(1, draft.qty - 1) })} aria-label="−">−</button>
                  <span className="w-6 text-center font-mono" data-testid="sim-qty">{draft.qty}</span>
                  <button type="button" className="press h-8 w-8" onClick={() => setDraft({ ...draft, qty: Math.min(9, draft.qty + 1) })} aria-label="+">+</button>
                </span>
                <button type="button" onClick={addToCart} className={cx(cta, "flex-1 bg-[#2E4E9E]")} data-testid="sim-add" {...gloss(step === "drink" ? "就选这杯" : "加入购物车")}>
                  <span lang="zh-Hans" className="font-zh">{step === "drink" ? "就选这杯" : "加入购物车"}</span>
                </button>
              </div>
            </>
          )}

          {view === "cart" && (
            <>
              <div className="flex shrink-0 items-center justify-between">
                <span lang="zh-Hans" className="font-zh text-[14px] font-bold">购物车 · {ZH_NUM[cups] ?? cups}杯</span>
                <button type="button" onClick={() => setView("menu")} className="press h-7 rounded-full border border-[#B9C3D9] bg-white px-2.5 text-[12px]" data-testid="sim-more" {...gloss("继续点单")}>
                  + <span lang="zh-Hans" className="font-zh">继续点单</span>
                </button>
              </div>
              <ul className="mt-1 flex shrink-0 flex-col gap-0.5" data-testid="sim-cart-lines">
                {cart.slice(0, 4).map((c, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-[12px] leading-snug">
                    <span lang="zh-Hans" className="min-w-0 flex-1 whitespace-normal break-words font-zh">{choiceText(c).zh}</span>
                    <span className="shrink-0 font-mono">{yuan(unitPrice(c) * c.qty)}</span>
                    <button type="button" className="press shrink-0 px-1 text-charcoal/50" aria-label={L("Bỏ", "Remove")} onClick={() => setCart(cart.filter((_, k) => k !== i))}>×</button>
                  </li>
                ))}
                {cart.length > 4 && <li className="text-[11.5px] text-charcoal/60">+{cart.length - 4} …</li>}
              </ul>
              {/* coupons drawer */}
              <div className="mt-1.5 min-h-0 flex-1 overflow-hidden border border-[#D7DCE6] bg-white p-1.5" data-testid="sim-coupons">
                {terms ? (
                  <TermsPanel coupon={couponById(terms)!} onBack={() => setTerms(null)} />
                ) : (
                  <>
                    <p lang="zh-Hans" className="font-zh text-[12px] font-bold text-[#1F3772]">优惠券 · {L("chạm ⓘ để xem điều kiện", "tap ⓘ for the terms")}</p>
                    <ul className="mt-1 flex flex-col gap-1">
                      {offered.slice(0, 3).map((c) => {
                        const r = checkCoupon(c, cart);
                        const on = couponId === c.id;
                        return (
                          <li key={c.id} className="flex items-center gap-1" data-testid="sim-coupon" data-coupon={c.id} data-ok={r.ok || undefined}>
                            <button type="button" onClick={() => (setCouponId(on ? null : c.id), say(c.kind))} {...gloss(c.kind)} aria-pressed={on} className={cx("press flex min-w-0 flex-1 items-center gap-1.5 rounded-lg border px-1.5 py-1 text-left", on ? "border-[#2E4E9E] bg-[#DCE4F4]" : "border-[#E3E6ED]", !r.ok && "opacity-60")}>
                              <span lang="zh-Hans" className="shrink-0 bg-[#F3C56B] px-1 font-zh text-[10px] font-bold">{c.kind}</span>
                              <span lang="zh-Hans" className="min-w-0 flex-1 whitespace-normal break-words font-zh text-[11.5px] leading-snug">{c.zh}</span>
                              <span className="shrink-0 font-mono text-[11px]">{r.ok ? `−${yuan(r.saving)}` : "✕"}</span>
                            </button>
                            <button type="button" onClick={() => setTerms(c.id)} className="press h-7 w-7 shrink-0 rounded-full border border-[#B9C3D9] text-[12px]" aria-label={L("Điều kiện", "Terms")} data-testid="sim-terms">
                              ⓘ
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    {coupon && check && !check.ok && (
                      <p className="mt-1 whitespace-normal break-words text-[11.5px] leading-snug text-[#B0342B]" data-testid="sim-coupon-reason">
                        <span lang="zh-Hans" className="font-zh">无法使用：{check.reason!.zh}</span> · {storyLabel({ en: check.reason!.en, vi: check.reason!.vi })}
                      </p>
                    )}
                  </>
                )}
              </div>
              {/* totals */}
              <dl className="mt-1.5 grid shrink-0 grid-cols-3 gap-1 text-center text-[11.5px]" data-testid="sim-totals">
                <div><dt lang="zh-Hans" className="font-zh text-charcoal/60">原价</dt><dd className="font-mono">{yuan(total)}</dd></div>
                <div><dt lang="zh-Hans" className="font-zh text-charcoal/60">折扣</dt><dd className="font-mono">−{yuan(saving)}</dd></div>
                <div><dt lang="zh-Hans" className="font-zh font-bold text-[#1F3772]">实付金额</dt><dd className="font-mono text-[14px] font-bold text-[#2E4E9E]" data-testid="sim-payable">{yuan(payable)}</dd></div>
              </dl>
              {needsCheck && step !== "drink" && (
                <label className="mt-1 flex shrink-0 items-start gap-1.5 bg-[#FFF1CC] px-2 py-1 text-[11.5px] leading-snug" data-testid="sim-verify">
                  <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-0.5" />
                  <span className="whitespace-normal break-words">
                    <span lang="zh-Hans" className="font-zh font-bold">上次出过错，请核对：杯型、温度、甜度、奶。</span> {L("Lần trước có sai sót: kiểm tra kỹ trước khi trả tiền.", "Last time something went wrong: check before paying.")}
                  </span>
                </label>
              )}
              <div className="mt-1.5 flex shrink-0 gap-2">
                {step === "cart" ? (
                  <button type="button" onClick={confirmCart} disabled={cups < cupsNeeded || (needsCheck && !checked)} className={cx(cta, "flex-1 bg-[#2E4E9E]")} data-testid="sim-confirm-cart" {...gloss("确认订单")}>
                    <span lang="zh-Hans" className="font-zh">确认订单{cups < cupsNeeded ? `（还差${cupsNeeded - cups}杯）` : ""}</span>
                  </button>
                ) : (
                  <button type="button" onClick={pay} disabled={!cart.length || (needsCheck && !checked) || cups < cupsNeeded} className={cx(cta, "flex-1 bg-[#2E4E9E]")} data-testid="sim-pay" {...gloss("去支付")}>
                    <span lang="zh-Hans" className="font-zh">去支付 {yuan(payable)}</span>
                  </button>
                )}
              </div>
            </>
          )}

          {view === "paid" && pickup && (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 text-center" data-testid="sim-paid">
              <span className="flex h-12 w-12 items-center justify-center bg-[#2E9E6A] text-[26px] text-white" aria-hidden>✓</span>
              <p lang="zh-Hans" className="font-zh text-[16px] font-bold">支付成功（模拟）</p>
              <p className="text-[11.5px] text-charcoal/60">{L("Không dùng tiền thật hay tài khoản thật.", "No real money or accounts involved.")}</p>
              <p lang="zh-Hans" className="font-zh text-[12px] text-charcoal/70">取餐号</p>
              <button type="button" onClick={() => say(pickup.split("").join(" "), true)} className="press font-mono text-[34px] font-bold tracking-wider text-[#2E4E9E]" data-testid="sim-pickup">
                {pickup}
              </button>
              <p lang="zh-Hans" className={cx(" px-3 py-0.5 font-zh text-[12.5px] font-bold", ready ? "bg-[#DFF2E1] text-[#1E6B2E]" : "bg-[#FFF1CC] text-[#7A5A00]")} data-testid="sim-status" data-ready={ready || undefined}>
                {ready ? `请 ${pickup} 号取餐` : "准备中…"}
              </p>
              <p className="text-[11.5px] text-charcoal/60">{mode === "外卖" ? L("Giao đến văn phòng (mô phỏng, +¥5)", "Delivered to the office (simulated, +¥5)") : L("Tự đến quầy lấy đồ", "Collect at the pickup counter")}</p>
              {onConfirm && step === "paid" ? (
                <button type="button" onClick={() => onConfirm(orderSelection(cart, payable, pickup))} className={cx(cta, "w-full bg-[#2E4E9E]")} data-testid="sim-done" {...gloss("完成")}>
                  <span lang="zh-Hans" className="font-zh">完成</span>
                </button>
              ) : (
                <button type="button" onClick={() => (setCart([]), setCouponId(null), setPickup(null), setReady(false), setChecked(false), setView("menu"))} className={cx(cta, "w-full bg-[#2E4E9E]")} data-testid="sim-new-order" {...gloss("再点一单")}>
                  <span lang="zh-Hans" className="font-zh">再点一单</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <p className="sr-only">{LUCKIN_BRANCH.source}</p>
    </div>
  );
}

function prefs(c: CoffeeProfile | undefined) {
  return { temp: c?.preferredTemp, sweet: c?.preferredSweetness, milk: c?.preferredMilk };
}

function OptionRow<T extends string>({ label, values, value, onPick, show }: { label: string; values: T[]; value: T; onPick(v: T): void; show?(v: T): string }) {
  return (
    <div className="flex min-w-0 items-start gap-1.5" data-testid="sim-option-row" data-group={label}>
      <span lang="zh-Hans" {...gloss(label)} className="w-9 shrink-0 cursor-pointer pt-1 font-zh text-[11.5px] font-bold text-charcoal/70">{label}</span>
      <span className="flex min-w-0 flex-1 flex-wrap gap-1">
        {values.map((v) => (
          <button key={v} type="button" onClick={() => onPick(v)} aria-pressed={v === value} data-testid="sim-option" data-value={v} {...gloss(show ? show(v) : v, OPTION_GLOSS[v])} className={cx(chip, "min-h-6 px-2 text-[11.5px]", v === value ? "border-[#2E4E9E] bg-[#2E4E9E] text-white" : "border-[#B9C3D9] bg-white text-[#1F3772]")}>
            <span lang="zh-Hans" className="font-zh">{show ? show(v) : v}</span>
          </button>
        ))}
      </span>
    </div>
  );
}

function TermsPanel({ coupon, onBack }: { coupon: Coupon; onBack(): void }) {
  const excluded = (coupon.excluded ?? []).map((id) => drinkById(id)?.zh).filter(Boolean);
  const eligible = coupon.eligible.map((id) => drinkById(id)?.zh).filter(Boolean);
  return (
    <div className="flex h-full flex-col gap-1 text-[11.5px] leading-snug" data-testid="sim-terms-panel">
      <div className="flex items-center gap-1">
        <button type="button" onClick={onBack} className="press h-6 rounded-full border border-[#B9C3D9] px-2 text-[11.5px]">‹</button>
        <span lang="zh-Hans" className="min-w-0 flex-1 whitespace-normal break-words font-zh font-bold">{coupon.zh}</span>
      </div>
      <p className="whitespace-normal break-words"><b lang="zh-Hans" className="font-zh">使用条件：</b><span lang="zh-Hans" className="font-zh">{coupon.terms.zh}</span></p>
      <p className="whitespace-normal break-words"><b lang="zh-Hans" className="font-zh">有效期：</b><span lang="zh-Hans" className="font-zh">{coupon.validity}</span></p>
      <p className="whitespace-normal break-words"><b lang="zh-Hans" className="font-zh">指定商品：</b><span lang="zh-Hans" className="font-zh">{eligible.length ? eligible.join("、") : "全场饮品"}{excluded.length ? `（不含${excluded.join("、")}）` : ""}</span></p>
      <p className="whitespace-normal break-words text-charcoal/65">{storyLabel({ en: coupon.terms.en, vi: coupon.terms.vi })}</p>
    </div>
  );
}
