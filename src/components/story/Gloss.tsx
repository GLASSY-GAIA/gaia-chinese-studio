"use client";
import { useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { sentencePinyin } from "@/lib/nlp/annotate";
import { annotateRaw } from "@/lib/nlp/ensure";
import { storyLabel } from "@/lib/story/storyText";

/*
 * 汉字 gloss for every story UI button, shared by all six stories.
 *
 *   <button {...gloss("付款", { en: "Pay", vi: "Thanh toán" })}>…</button>
 *
 * marks a control with its Chinese term and its meaning in the workspace language. <GlossLayer>, which
 * wraps the story player, then gives every marked control two things without any per-story wiring:
 *   hover / focus  a small square tooltip  付款 · fùkuǎn · Thanh toán  (clamped to the viewport)
 *   click          the tooltip stays a moment and the term opens in the docked dictionary, with audio
 *                  (the control's own onClick still runs first; gloss(…, …, { lookup: false }) opts out).
 *                  Below lg, where the dictionary would replace the panel in use, a tap speaks the term
 *                  and shows the tooltip for a moment instead.
 */

export type GlossMeaning = string | Record<string, string> | undefined;

const HAN = /\p{Script=Han}/u;
/** Word-segmented tone pinyin (回到对话 → huídào duìhuà), from the same annotator as the dialogue. */
export const glossPinyin = (zh: string) => (HAN.test(zh) ? sentencePinyin(annotateRaw(zh)) : "");

/** Common UI terms of the order simulators, so a bare gloss("甜度") still shows a meaning. */
export const TERM_GLOSS: Record<string, { en: string; vi: string }> = {
  杯型: { en: "Cup size", vi: "Cỡ ly" },
  温度: { en: "Temperature", vi: "Nhiệt độ" },
  甜度: { en: "Sweetness", vi: "Độ ngọt" },
  冰度: { en: "Ice level", vi: "Lượng đá" },
  奶: { en: "Milk", vi: "Sữa" },
  浓度: { en: "Strength", vi: "Độ đậm" },
  小料: { en: "Toppings", vi: "Topping" },
  自取: { en: "Pick up yourself", vi: "Tự đến lấy" },
  外卖: { en: "Delivery", vi: "Giao hàng" },
  菜单: { en: "Menu", vi: "Thực đơn" },
  购物车: { en: "Cart", vi: "Giỏ hàng" },
  加入购物车: { en: "Add to cart", vi: "Thêm vào giỏ" },
  就选这杯: { en: "I'll take this one", vi: "Chọn ly này" },
  继续点单: { en: "Keep ordering", vi: "Gọi thêm" },
  确认订单: { en: "Confirm the order", vi: "Xác nhận đơn" },
  去支付: { en: "Go to payment", vi: "Đi thanh toán" },
  去结算: { en: "Check out", vi: "Thanh toán" },
  付款: { en: "Pay", vi: "Thanh toán" },
  完成: { en: "Done", vi: "Xong" },
  再点一单: { en: "Order again", vi: "Gọi đơn mới" },
  扫码付款: { en: "Scan to pay", vi: "Quét mã thanh toán" },
  现金: { en: "Cash", vi: "Tiền mặt" },
  优惠券: { en: "Coupon", vi: "Phiếu giảm giá" },
};

/** data-* props that mark a control for the gloss layer. */
export function gloss(zh: string, meaning?: GlossMeaning, opts: { lookup?: boolean } = {}): Record<string, string | undefined> {
  const m = meaning ?? TERM_GLOSS[zh];
  const tr = typeof m === "string" ? m : m ? storyLabel(m) : "";
  return {
    "data-gloss": zh,
    "data-gloss-tr": tr || undefined,
    "data-gloss-lookup": opts.lookup === false ? "off" : undefined,
  };
}

interface Tip {
  /** The control, re-measured when placing (the layout can shift as the dictionary opens). */
  el: HTMLElement;
  zh: string;
  py: string;
  tr: string;
  /** The anchor's rect (viewport px). */
  r: { left: number; top: number; bottom: number; width: number };
}

// React events bubble through portals (the phone-size order simulators), so no contains() check.
const anchorOf = (t: EventTarget | null) => (t instanceof Element ? t.closest<HTMLElement>("[data-gloss]") : null);

function tipFor(el: HTMLElement): Tip {
  const zh = el.dataset.gloss ?? "";
  const b = el.getBoundingClientRect();
  return { el, zh, py: glossPinyin(zh), tr: el.dataset.glossTr ?? "", r: { left: b.left, top: b.top, bottom: b.bottom, width: b.width } };
}

export function GlossLayer({ onLookup, onSpeak, children, ...rest }: { onLookup(zh: string): void; onSpeak?(zh: string): void; children: ReactNode } & Omit<HTMLAttributes<HTMLDivElement>, "onClick">) {
  const root = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const [tip, setTip] = useState<Tip | null>(null);
  // A click pins its tooltip for a moment, so moving off the control (or the layout shifting under the
  // pointer as the dictionary opens) does not hide it straight away.
  const pinnedUntil = useRef(0);
  const show = (t: EventTarget | null) => {
    const el = anchorOf(t);
    if (el) setTip(tipFor(el));
    else if (Date.now() > pinnedUntil.current) setTip(null);
  };
  return (
    <div
      ref={root}
      {...rest}
      onPointerOver={(e) => e.pointerType !== "touch" && show(e.target)}
      onPointerLeave={() => Date.now() > pinnedUntil.current && setTip(null)}
      onFocus={(e) => (e.target as HTMLElement).matches?.(":focus-visible") && show(e.target)}
      onBlur={() => setTip(null)}
      onScroll={() => setTip(null)}
      onClick={(e) => {
        const el = anchorOf(e.target);
        if (!el) return;
        const zh = el.dataset.gloss;
        if (!zh || el.dataset.glossLookup === "off" || !HAN.test(zh) || (el as HTMLButtonElement).disabled) return setTip(null);
        // The click keeps 汉字 · pinyin · meaning on the control for a moment (touch included)…
        setTip(tipFor(el));
        pinnedUntil.current = Date.now() + 2600;
        window.clearTimeout(hideTimer.current);
        hideTimer.current = window.setTimeout(() => setTip(null), 2600);
        // …and opens the term in the dictionary. Below lg the dictionary takes the reply dock's place,
        // which would hide the panel being used (zone chips, simulator), so there a tap only speaks it.
        if (window.innerWidth < 1024 && onSpeak) onSpeak(zh);
        else onLookup(zh);
      }}
    >
      {children}
      {tip && <GlossTip tip={tip} />}
    </div>
  );
}

/** The tooltip: square, inked, 3px offset shadow; placed under the control (above when there is no room). */
function GlossTip({ tip }: { tip: Tip }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  useLayoutEffect(() => {
    const place = () => {
      const el = ref.current;
      if (!el) return;
      const live = tip.el.isConnected ? tip.el.getBoundingClientRect() : null;
      const r = live && live.width ? { left: live.left, top: live.top, bottom: live.bottom, width: live.width } : tip.r;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const left = Math.max(6, Math.min(vw - w - 6, r.left + r.width / 2 - w / 2));
      const below = r.bottom + 8;
      const top = below + h + 6 > vh ? Math.max(6, r.top - h - 8) : below;
      setPos((p) => (p && p.left === left && p.top === top ? p : { left, top }));
    };
    place();
    // Follow the control for a moment while the layout settles (the dictionary column opening).
    const timers = [60, 200, 450].map((ms) => window.setTimeout(place, ms));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [tip]);
  return (
    <div
      ref={ref}
      role="tooltip"
      data-testid="gloss-tip"
      className="pointer-events-none fixed z-50 max-w-[min(320px,calc(100vw-12px))] rounded-none border-[1.5px] border-[#37343A] bg-[#FFFDF9] px-2.5 py-1 text-xs leading-snug shadow-[2px_2px_0_var(--color-ink-soft)]"
      style={{ left: pos?.left ?? -9999, top: pos?.top ?? -9999 }}
    >
      <b lang="zh-Hans" className="font-zh text-[13px] font-bold text-[#37343A]" data-testid="gloss-zh">{tip.zh}</b>
      {tip.py && (
        <>
          <span className="text-[#37343A]/40"> · </span>
          <span className="text-[#FF3737]" data-testid="gloss-pinyin">{tip.py}</span>
        </>
      )}
      {tip.tr && (
        <>
          <span className="text-[#37343A]/40"> · </span>
          <span className="text-[#5F5B63]" data-testid="gloss-tr">{tip.tr}</span>
        </>
      )}
    </div>
  );
}

/** 译 · translations: on unless the learner switched them off (localStorage). */
export const SHOW_TRANSLATION_KEY = "gaia_zh_studio_story_show_translation";
export function readShowTranslation(): boolean {
  try {
    return typeof window === "undefined" || window.localStorage.getItem(SHOW_TRANSLATION_KEY) !== "0";
  } catch {
    return true;
  }
}
export function writeShowTranslation(on: boolean) {
  try {
    window.localStorage.setItem(SHOW_TRANSLATION_KEY, on ? "1" : "0");
  } catch {
    /* private mode: the choice lasts for this scene only */
  }
}
