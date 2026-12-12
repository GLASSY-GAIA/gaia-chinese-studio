"use client";
import "./app-sheet.css";
import { useMemo, useState } from "react";
import { L } from "@/i18n/messages";
import {
  CATEGORY_LABEL,
  checkPromo,
  defaultLine,
  lineText,
  linePrice,
  MIXUE_BRANCH,
  OPTION_GLOSS,
  pickupNumber,
  PRODUCTS,
  productById,
  promoById,
  PROMOS,
  round1,
  subtotal,
  zhNum,
  type MixueCategory,
  type MixueProduct,
  type MixuePromo,
  type OrderLine,
  type Topping,
} from "@/data/stories/mixue/catalog";
import { speakWord } from "@/lib/services/speak-word";
import { gloss } from "./Gloss";
import { playSfx } from "@/lib/story/soundscapeEngine";
import { storyLabel } from "@/lib/story/storyText";
import type { HskStage, InteractivePropConfig, MixueProfile, PropSelection } from "@/types/story";
import { cx } from "../ui/primitives";

/*
 * 🍦 点单模拟 — the simulated 蜜雪冰城 ordering counter.
 *
 *   menu (冰淇淋/甜筒 · 冰鲜柠檬水 · 果茶 · 奶茶 · 新品) → product (ingredients; only the ice, sugar and
 *   toppings that product supports) → order (promotions with expandable 指定产品 / 活动期间 / 数量限制
 *   terms, 小计 / 优惠 / 应付) → fictional checkout (现金 or 扫码付款, a fictional 取餐号).
 *
 * As an event prop it hands a PropSelection back to the dialogue once the event's step is reached;
 * from the HUD it is a free sandbox. Every view fits the frame (no scrolling). Prices are invented
 * for teaching and never shown as real current prices.
 */

const yuan = (n: number) => `¥${Number.isInteger(n) ? n : n.toFixed(1)}`;
const CATS = Object.keys(CATEGORY_LABEL) as MixueCategory[];
const RED = "#E2312B";
const RED_DEEP = "#B71F1C";

const chip = "press inline-flex min-h-7 items-center justify-center rounded-full border-[1.5px] px-2.5 text-[12px] font-semibold leading-tight whitespace-normal break-words";
const cta = "press inline-flex h-9 items-center justify-center rounded-full px-4 text-[13px] font-bold text-white shadow-[2px_2px_0_#7E1414] disabled:opacity-45";

function joinZh(parts: string[]) {
  return parts.length <= 1 ? (parts[0] ?? "") : `${parts.slice(0, -1).join("、")}和${parts[parts.length - 1]}`;
}

/** The order as dialogue slot text; ids carry what the learner chose, for scenario memory. */
export function mixueSelection(lines: OrderLine[], payable: number, extra: { pickup?: string; promo?: string | null; pay?: string } = {}): PropSelection {
  const t = lines.map(lineText);
  const ids = lines.flatMap((l) => [`product:${l.product}`, ...(l.ice ? [`ice:${l.ice}`] : []), ...(l.sweet ? [`sweet:${l.sweet}`] : []), ...l.toppings.map((x) => `top:${x}`)]);
  if (extra.promo) ids.push(`promo:${extra.promo}`);
  if (extra.pay) ids.push(`pay:${extra.pay}`);
  return {
    zh: joinZh(t.map((x) => x.zh)),
    byLang: { en: t.map((x) => x.en).join(" and "), vi: t.map((x) => x.vi).join(" và ") },
    ids,
    total: payable,
    ...(extra.pickup ? { pickup: extra.pickup } : {}),
  };
}

/** The promotion that saves the most on this order (or null). */
export function bestPromo(lines: OrderLine[], offered: MixuePromo[]) {
  let best: { promo: MixuePromo; discount: number } | null = null;
  for (const p of offered) {
    const r = checkPromo(p, lines);
    if (r.ok && (!best || r.discount > best.discount)) best = { promo: p, discount: r.discount };
  }
  return best;
}

type View = "menu" | "product" | "cart" | "pay" | "paid";

export interface MixueOrderSimulatorProps {
  config?: InteractivePropConfig | null;
  level: HskStage;
  profile: MixueProfile | undefined;
  onConfirm?(sel: PropSelection): void;
  onClose?(): void;
}

export function MixueOrderSimulator({ config, level, profile, onConfirm, onClose }: MixueOrderSimulatorProps) {
  const mx = config?.mixue;
  const step = mx?.step ?? null;
  const itemsNeeded = mx?.items ?? 1;
  const first = mx?.product ? productById(mx.product) : undefined;
  const pref = { ice: profile?.icePreference, sweet: profile?.sweetnessPreference };
  const [view, setView] = useState<View>(first ? "product" : "menu");
  const [cat, setCat] = useState<MixueCategory>(first?.category ?? profile?.favoriteCategory ?? "icecream");
  const [draft, setDraft] = useState<OrderLine | null>(() => (first ? defaultLine(first, pref) : null));
  const [cart, setCart] = useState<OrderLine[]>([]);
  const [promoId, setPromoId] = useState<string | null>(null);
  const [terms, setTerms] = useState<string | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [pay, setPay] = useState<"现金" | "扫码付款" | null>(null);
  const [pickup, setPickup] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const promoIds = mx?.promos;
  const offered = useMemo(() => (promoIds ? promoIds.map(promoById).filter((p): p is MixuePromo => Boolean(p)) : PROMOS.filter((_, i) => level >= 3 || i < 2)), [promoIds, level]);
  const promo = promoId ? promoById(promoId) : null;
  const check = promo ? checkPromo(promo, cart) : null;
  const total = subtotal(cart);
  const discount = check?.ok ? check.discount : 0;
  const payable = round1(Math.max(0, total - discount));
  const items = cart.reduce((n, l) => n + l.qty, 0);
  const product = draft ? productById(draft.product)! : null;
  const budget = profile?.typicalBudget ?? null;

  // Glossed controls play their word through the player's dictionary lookup; say() only speaks when asked.
  const say = (zh: string, speak = false) => {
    const g = OPTION_GLOSS[zh];
    setHint(g ? `${zh} · ${g.pinyin} · ${storyLabel({ en: g.en, vi: g.vi })}` : zh);
    if (speak) void speakWord(zh);
  };
  const open = (d: MixueProduct) => {
    setDraft(defaultLine(d, pref));
    setHint(`${d.productName} · ${d.pinyin} · ${storyLabel({ en: d.en, vi: d.vi })}`);
    setView("product");
  };
  const add = () => {
    if (!draft) return;
    playSfx(product?.category === "icecream" ? "clink" : "ice_clink");
    const next = [...cart, draft];
    setCart(next);
    if (step === "product") {
      onConfirm?.(mixueSelection([draft], round1(linePrice(draft) * draft.qty)));
      return;
    }
    setView("cart");
  };
  const toggleTopping = (t: Topping) => {
    if (!draft) return;
    say(t);
    setDraft({ ...draft, toppings: draft.toppings.includes(t) ? draft.toppings.filter((x) => x !== t) : [...draft.toppings, t] });
  };
  const doPay = (m: "现金" | "扫码付款") => {
    setPay(m);
    playSfx(m === "扫码付款" ? "scan" : "pay_chime");
    const n = pickupNumber((profile?.orders ?? 0) * 131 + cart.length * 17 + Math.round(payable * 10));
    setPickup(n);
    setView("paid");
    setTimeout(() => {
      setReady(true);
      playSfx("pickup_bell");
    }, 1600);
  };

  return (
    <div data-soft-corners className="app-sheet flex h-full max-h-full w-[min(100%,440px)] flex-col overflow-hidden rounded-[22px] border-[1.5px] border-charcoal bg-[#7E1414] p-1.5 shadow-[2px_2px_0_var(--color-ink-soft)]" data-testid="mixue-simulator" data-view={view} data-step={step ?? "free"}>
      <div data-soft-corners className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[16px] bg-[#FFF8EC]">
        <div className="flex shrink-0 items-center gap-2 px-3 py-1.5 text-white" style={{ background: RED }}>
          <span aria-hidden className="text-[18px]">🍦</span>
          <span className="min-w-0 flex-1 leading-tight">
            <span lang="zh-Hans" className="block truncate font-zh text-[13px] font-bold">点单模拟 · 蜜雪冰城 {MIXUE_BRANCH.branch}</span>
            <span className="block truncate text-[10.5px] opacity-85">{L("Cửa hàng & giá mô phỏng · không phải dữ liệu thật", "Simulated branch & prices · not real data")}</span>
          </span>
          {onClose && (
            <button type="button" onClick={onClose} className="press -mr-1 h-7 w-7 shrink-0 rounded-full text-[16px] leading-none" aria-label={L("Đóng", "Close")} data-testid="simulator-close">
              ×
            </button>
          )}
        </div>
        {config && <p className="shrink-0 whitespace-normal break-words bg-[#F8D9D4] px-3 py-1 text-[11.5px] leading-snug text-[#7E1414]" data-testid="simulator-task">◆ {storyLabel(config.promptLabelByLang)}</p>}

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-2.5 py-2">
          {view === "menu" && (
            <>
              <div className="flex shrink-0 flex-wrap gap-1" role="tablist">
                {CATS.map((c) => (
                  <button key={c} type="button" role="tab" aria-selected={cat === c} onClick={() => (setCat(c), say(CATEGORY_LABEL[c].zh))} data-testid={`cat-${c}`} {...gloss(CATEGORY_LABEL[c].zh, { en: CATEGORY_LABEL[c].en, vi: CATEGORY_LABEL[c].vi })} className={cx(chip, cat === c ? "border-[#E2312B] bg-[#E2312B] text-white" : "border-[#E8B4AE] bg-white text-[#7E1414]")}>
                    <span aria-hidden className="mr-0.5">{CATEGORY_LABEL[c].emoji}</span>
                    <span lang="zh-Hans" className="font-zh">{c === "icecream" ? "冰淇淋/甜筒" : CATEGORY_LABEL[c].zh}</span>
                  </button>
                ))}
              </div>
              <ul className="mt-1.5 flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden">
                {PRODUCTS.filter((d) => d.category === cat).map((d) => (
                  <li key={d.id}>
                    <button type="button" onClick={() => open(d)} data-testid="sim-product" data-product={d.id} {...gloss(d.productName, { en: d.en, vi: d.vi })} className="press flex w-full items-center gap-2 rounded-xl border border-[#EAD2CC] bg-white px-2 py-1.5 text-left">
                      <span className="min-w-0 flex-1 leading-tight">
                        <span lang="zh-Hans" className="font-zh text-[14px] font-bold text-charcoal">{d.productName}</span>
                        {d.category === "seasonal" && <span className="ml-1 bg-[#F7D348] px-1 font-zh text-[10px] font-bold">新品</span>}
                        <span className="block whitespace-normal break-words text-[11px] text-charcoal/60">{d.pinyin} · {storyLabel({ en: d.en, vi: d.vi })}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[12.5px] font-bold" style={{ color: RED }}>{yuan(d.price)}</span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center text-[15px] font-bold text-white" style={{ background: RED }} aria-hidden>+</span>
                    </button>
                  </li>
                ))}
              </ul>
              {cart.length > 0 && (
                <button type="button" onClick={() => setView("cart")} className={cx(cta, "mt-1 w-full shrink-0")} style={{ background: RED }} data-testid="sim-open-cart" {...gloss("购物车")}>
                  🧾 <span lang="zh-Hans" className="ml-1 font-zh">我的订单 · {items}件 · {yuan(total)}</span>
                </button>
              )}
            </>
          )}

          {view === "product" && product && draft && (
            <>
              <div className="flex shrink-0 items-start gap-2">
                <button type="button" onClick={() => setView("menu")} className="press h-7 shrink-0 rounded-full border border-[#E8B4AE] bg-white px-2 text-[12px]" data-testid="sim-back" {...gloss("菜单")}>
                  ‹ <span lang="zh-Hans" className="font-zh">菜单</span>
                </button>
                <span className="min-w-0 flex-1 leading-tight">
                  <button type="button" onClick={() => say(product.productName)} className="press text-left" {...gloss(product.productName, { en: product.en, vi: product.vi })}>
                    <span lang="zh-Hans" className="font-zh text-[15px] font-bold">{product.productName}</span>
                    <span className="ml-1 text-[11px] text-charcoal/60">{product.pinyin}</span>
                  </button>
                  <span className="block whitespace-normal break-words text-[11px] leading-snug text-charcoal/70" data-testid="sim-ingredients">
                    <span lang="zh-Hans" className="font-zh font-bold">配料</span>：<span lang="zh-Hans" className="font-zh">{product.ingredients.join(" + ")}</span>
                  </span>
                </span>
                <span className="shrink-0 font-mono text-[14px] font-bold" style={{ color: RED }} data-testid="sim-unit-price">{yuan(linePrice(draft))}</span>
              </div>
              <div className="mt-1.5 flex min-h-0 flex-1 flex-col gap-1 overflow-hidden" data-testid="sim-options">
                {product.customization.ice?.length ? <OptionRow label="冰度" values={product.customization.ice} value={draft.ice!} onPick={(v) => (setDraft({ ...draft, ice: v }), say(v))} /> : null}
                {product.customization.sweet?.length ? <OptionRow label="甜度" values={product.customization.sweet} value={draft.sweet!} onPick={(v) => (setDraft({ ...draft, sweet: v }), say(v))} /> : null}
                {(["珍珠", "椰果", "奶盖"] as Topping[]).some((t) => product.customization.toppings?.includes(t)) && (
                  <div className="flex min-w-0 items-start gap-1.5" data-testid="sim-option-row" data-group="加料">
                    <span lang="zh-Hans" {...gloss("加料", { en: "Add toppings", vi: "Thêm topping" })} className="w-9 shrink-0 cursor-pointer pt-1 font-zh text-[11.5px] font-bold text-charcoal/70">加料</span>
                    <span className="flex min-w-0 flex-1 flex-wrap gap-1">
                      {(["珍珠", "椰果", "奶盖"] as Topping[]).map((t) => {
                        const ok = product.customization.toppings?.includes(t) ?? false;
                        const on = draft.toppings.includes(t);
                        return (
                          <button key={t} type="button" disabled={!ok} onClick={() => toggleTopping(t)} aria-pressed={on} data-testid="sim-topping" data-value={t} {...gloss(t, OPTION_GLOSS[t])} title={ok ? undefined : L("Món này không thêm được", "Not available for this item")} className={cx(chip, "min-h-6 px-2 text-[11.5px] disabled:opacity-35", on ? "border-[#E2312B] bg-[#E2312B] text-white" : "border-[#E8B4AE] bg-white text-[#7E1414]")}>
                            <span lang="zh-Hans" className="font-zh">{t} +¥1</span>
                          </button>
                        );
                      })}
                    </span>
                  </div>
                )}
                {!product.customization.ice?.length && !product.customization.sweet?.length && (
                  <p className="whitespace-normal break-words text-[11.5px] leading-snug text-charcoal/60">
                    <span lang="zh-Hans" className="font-zh">这个产品不能调冰度和甜度。</span> {L("Món này không chỉnh đá hay đường được.", "This item has no ice or sugar options.")}
                  </p>
                )}
              </div>
              <p className="min-h-[18px] shrink-0 whitespace-normal break-words text-[11.5px] leading-snug text-[#7E1414]" data-testid="sim-hint" aria-live="polite">{hint}</p>
              <div className="mt-1 flex shrink-0 items-center gap-2">
                <span className="flex items-center overflow-hidden border border-[#E8B4AE] bg-white text-[13px]">
                  <button type="button" className="press h-8 w-8" onClick={() => setDraft({ ...draft, qty: Math.max(1, draft.qty - 1) })} aria-label="−">−</button>
                  <span className="w-6 text-center font-mono" data-testid="sim-qty">{draft.qty}</span>
                  <button type="button" className="press h-8 w-8" onClick={() => setDraft({ ...draft, qty: Math.min(9, draft.qty + 1) })} aria-label="+">+</button>
                </span>
                <button type="button" onClick={add} className={cx(cta, "flex-1")} style={{ background: RED }} data-testid="sim-add" {...gloss(step === "product" ? "就要这个" : "加入订单", step === "product" ? { en: "I'll have this", vi: "Lấy món này" } : { en: "Add to the order", vi: "Thêm vào đơn" })}>
                  <span lang="zh-Hans" className="font-zh">{step === "product" ? "就要这个" : "加入订单"}</span>
                </button>
              </div>
            </>
          )}

          {view === "cart" && (
            <>
              <div className="flex shrink-0 items-center justify-between">
                <span lang="zh-Hans" className="font-zh text-[14px] font-bold">我的订单 · {zhNum(items)}件</span>
                <button type="button" onClick={() => setView("menu")} className="press h-7 rounded-full border border-[#E8B4AE] bg-white px-2.5 text-[12px]" data-testid="sim-more" {...gloss("继续点单")}>
                  + <span lang="zh-Hans" className="font-zh">继续点</span>
                </button>
              </div>
              <ul className="mt-1 flex shrink-0 flex-col gap-0.5" data-testid="sim-cart-lines">
                {cart.slice(0, 4).map((l, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-[12px] leading-snug">
                    <span lang="zh-Hans" className="min-w-0 flex-1 whitespace-normal break-words font-zh">{lineText(l).zh}</span>
                    <span className="shrink-0 font-mono">{yuan(round1(linePrice(l) * l.qty))}</span>
                    <button type="button" className="press shrink-0 px-1 text-charcoal/50" aria-label={L("Bỏ", "Remove")} onClick={() => setCart(cart.filter((_, k) => k !== i))}>×</button>
                  </li>
                ))}
                {cart.length > 4 && <li className="text-[11.5px] text-charcoal/60">+{cart.length - 4} …</li>}
              </ul>
              <div className="mt-1.5 min-h-0 flex-1 overflow-hidden border border-[#EAD2CC] bg-white p-1.5" data-testid="sim-promos">
                {terms ? (
                  <TermsPanel promo={promoById(terms)!} onBack={() => setTerms(null)} />
                ) : (
                  <>
                    <p lang="zh-Hans" className="font-zh text-[12px] font-bold text-[#7E1414]">优惠活动 · {L("chạm ⓘ để xem điều kiện", "tap ⓘ for the terms")}</p>
                    <ul className="mt-1 flex flex-col gap-1">
                      {offered.slice(0, 4).map((p) => {
                        const r = checkPromo(p, cart);
                        const on = promoId === p.id;
                        return (
                          <li key={p.id} className="flex items-center gap-1" data-testid="sim-promo" data-promo={p.id} data-ok={r.ok || undefined}>
                            <button type="button" onClick={() => (setPromoId(on ? null : p.id), say(p.kind))} {...gloss(p.kind)} aria-pressed={on} className={cx("press flex min-w-0 flex-1 items-center gap-1.5 rounded-lg border px-1.5 py-1 text-left", on ? "border-[#E2312B] bg-[#F8D9D4]" : "border-[#EFE2DE]", !r.ok && "opacity-60")}>
                              <span lang="zh-Hans" className="shrink-0 bg-[#F7D348] px-1 font-zh text-[10px] font-bold">{p.kind}</span>
                              <span lang="zh-Hans" className="min-w-0 flex-1 whitespace-normal break-words font-zh text-[11.5px] leading-snug">{p.zh}</span>
                              <span className="shrink-0 font-mono text-[11px]">{r.ok ? `−${yuan(r.discount)}` : "✕"}</span>
                            </button>
                            <button type="button" onClick={() => setTerms(p.id)} className="press h-7 w-7 shrink-0 rounded-full border border-[#E8B4AE] text-[12px]" aria-label={L("Điều kiện", "Terms")} data-testid="sim-terms">
                              ⓘ
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    {promo && check && !check.ok && (
                      <p className="mt-1 whitespace-normal break-words text-[11.5px] leading-snug text-[#B0342B]" data-testid="sim-promo-reason">
                        <span lang="zh-Hans" className="font-zh">用不了：{check.reason!.zh}</span> · {storyLabel({ en: check.reason!.en, vi: check.reason!.vi })}
                      </p>
                    )}
                  </>
                )}
              </div>
              <dl className="mt-1.5 grid shrink-0 grid-cols-3 gap-1 text-center text-[11.5px]" data-testid="sim-totals">
                <div><dt lang="zh-Hans" className="font-zh text-charcoal/60">小计</dt><dd className="font-mono">{yuan(total)}</dd></div>
                <div><dt lang="zh-Hans" className="font-zh text-charcoal/60">优惠</dt><dd className="font-mono">−{yuan(discount)}</dd></div>
                <div><dt lang="zh-Hans" className="font-zh font-bold text-[#7E1414]">应付</dt><dd className="font-mono text-[14px] font-bold" style={{ color: RED }} data-testid="sim-payable">{yuan(payable)}</dd></div>
              </dl>
              {budget != null && (
                <p className={cx("mt-1 shrink-0 whitespace-normal break-words px-2 py-0.5 text-[11.5px] leading-snug", payable > budget ? "bg-[#FDE2DF] text-[#B0342B]" : "bg-[#E6F4EA] text-[#1E6B2E]")} data-testid="sim-budget">
                  <span lang="zh-Hans" className="font-zh">预算{budget}元 · {payable > budget ? `超了${round1(payable - budget)}元` : `还剩${round1(budget - payable)}元`}</span>
                </p>
              )}
              <div className="mt-1.5 flex shrink-0 gap-2">
                {step === "cart" ? (
                  <button type="button" onClick={() => onConfirm?.(mixueSelection(cart, payable, { promo: check?.ok ? promoId : null }))} disabled={items < itemsNeeded} className={cx(cta, "flex-1")} style={{ background: RED }} data-testid="sim-confirm-cart" {...gloss("确认订单")}>
                    <span lang="zh-Hans" className="font-zh">确认订单{items < itemsNeeded ? `（还差${itemsNeeded - items}件）` : ""}</span>
                  </button>
                ) : (
                  <button type="button" onClick={() => setView("pay")} disabled={!cart.length || items < itemsNeeded} className={cx(cta, "flex-1")} style={{ background: RED }} data-testid="sim-checkout" {...gloss("去结账", { en: "Check out", vi: "Thanh toán" })}>
                    <span lang="zh-Hans" className="font-zh">去结账 {yuan(payable)}{items < itemsNeeded ? `（还差${itemsNeeded - items}件）` : ""}</span>
                  </button>
                )}
              </div>
            </>
          )}

          {view === "pay" && (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 text-center" data-testid="sim-pay-view">
              <p lang="zh-Hans" className="font-zh text-[15px] font-bold">一共{yuan(payable)}，怎么付？</p>
              <p className="text-[11.5px] text-charcoal/60">{L("Thanh toán mô phỏng: không dùng tiền thật hay tài khoản thật.", "Simulated checkout: no real money or accounts.")}</p>
              <div className="flex w-full gap-2">
                {(["扫码付款", "现金"] as const).map((m) => (
                  <button key={m} type="button" onClick={() => doPay(m)} className={cx(cta, "h-14 flex-1 flex-col")} style={{ background: m === "扫码付款" ? RED : RED_DEEP }} data-testid={`sim-pay-${m === "现金" ? "cash" : "scan"}`} {...gloss(m)}>
                    <span aria-hidden>{m === "现金" ? "💴" : "📱"}</span>
                    <span lang="zh-Hans" className="font-zh">{m}</span>
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setView("cart")} className="press h-7 rounded-full border border-[#E8B4AE] bg-white px-2.5 text-[12px]">
                ‹ <span lang="zh-Hans" className="font-zh">返回订单</span>
              </button>
            </div>
          )}

          {view === "paid" && pickup && (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 text-center" data-testid="sim-paid">
              <span className="flex h-12 w-12 items-center justify-center bg-[#2E9E6A] text-[26px] text-white" aria-hidden>✓</span>
              <p lang="zh-Hans" className="font-zh text-[16px] font-bold">付款成功（模拟）· {pay}</p>
              <p lang="zh-Hans" className="font-zh text-[12px] text-charcoal/70">取餐号</p>
              <button type="button" onClick={() => say(pickup.split("").join(" "), true)} className="press font-mono text-[34px] font-bold tracking-wider" style={{ color: RED }} data-testid="sim-pickup">
                {pickup}
              </button>
              <p lang="zh-Hans" className={cx("px-3 py-0.5 font-zh text-[12.5px] font-bold", ready ? "bg-[#DFF2E1] text-[#1E6B2E]" : "bg-[#FFF1CC] text-[#7A5A00]")} data-testid="sim-status" data-ready={ready || undefined}>
                {ready ? `请${pickup}号取餐` : "制作中…"}
              </p>
              {onConfirm && step === "paid" ? (
                <button type="button" onClick={() => onConfirm(mixueSelection(cart, payable, { pickup, promo: check?.ok ? promoId : null, pay: pay ?? undefined }))} className={cx(cta, "w-full")} style={{ background: RED }} data-testid="sim-done" {...gloss("完成")}>
                  <span lang="zh-Hans" className="font-zh">完成</span>
                </button>
              ) : (
                <button type="button" onClick={() => (setCart([]), setPromoId(null), setPickup(null), setReady(false), setPay(null), setView("menu"))} className={cx(cta, "w-full")} style={{ background: RED }} data-testid="sim-new-order" {...gloss("再点一单")}>
                  <span lang="zh-Hans" className="font-zh">再点一单</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <p className="sr-only">{MIXUE_BRANCH.source}</p>
    </div>
  );
}

function OptionRow<T extends string>({ label, values, value, onPick }: { label: string; values: T[]; value: T; onPick(v: T): void }) {
  return (
    <div className="flex min-w-0 items-start gap-1.5" data-testid="sim-option-row" data-group={label}>
      <span lang="zh-Hans" {...gloss(label)} className="w-9 shrink-0 cursor-pointer pt-1 font-zh text-[11.5px] font-bold text-charcoal/70">{label}</span>
      <span className="flex min-w-0 flex-1 flex-wrap gap-1">
        {values.map((v) => (
          <button key={v} type="button" onClick={() => onPick(v)} aria-pressed={v === value} data-testid="sim-option" data-value={v} {...gloss(v, OPTION_GLOSS[v])} className={cx(chip, "min-h-6 px-2 text-[11.5px]", v === value ? "border-[#E2312B] bg-[#E2312B] text-white" : "border-[#E8B4AE] bg-white text-[#7E1414]")}>
            <span lang="zh-Hans" className="font-zh">{v}</span>
          </button>
        ))}
      </span>
    </div>
  );
}

function TermsPanel({ promo, onBack }: { promo: MixuePromo; onBack(): void }) {
  const names = (ids: string[]) => ids.map((id) => productById(id)?.productName).filter(Boolean).join("、");
  return (
    <div className="flex h-full flex-col gap-1 text-[11.5px] leading-snug" data-testid="sim-terms-panel">
      <div className="flex items-center gap-1">
        <button type="button" onClick={onBack} className="press h-6 rounded-full border border-[#E8B4AE] px-2 text-[11.5px]">‹</button>
        <span lang="zh-Hans" className="min-w-0 flex-1 whitespace-normal break-words font-zh font-bold">{promo.zh}</span>
      </div>
      <p className="whitespace-normal break-words"><b lang="zh-Hans" className="font-zh">指定产品：</b><span lang="zh-Hans" className="font-zh">{promo.eligible.length ? names(promo.eligible) : "全部产品"}{promo.excluded?.length ? `（不含${names(promo.excluded)}）` : ""}</span></p>
      <p className="whitespace-normal break-words"><b lang="zh-Hans" className="font-zh">活动期间：</b><span lang="zh-Hans" className="font-zh">{promo.hours ? `每天${promo.hours[0]}:00–${promo.hours[1]}:00` : "以门店公告为准"}</span></p>
      <p className="whitespace-normal break-words"><b lang="zh-Hans" className="font-zh">数量限制：</b><span lang="zh-Hans" className="font-zh">{promo.limit ? `每单限${zhNum(promo.limit)}${promo.id === "combo" ? "套" : promo.id === "cone_half" ? "支" : "次"}` : "每单限用一次"}</span></p>
      <p className="whitespace-normal break-words text-charcoal/65" data-testid="sim-terms-text">{storyLabel({ en: promo.terms.en, vi: promo.terms.vi })}</p>
    </div>
  );
}
