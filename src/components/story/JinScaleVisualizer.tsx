"use client";
import { useState } from "react";
import { L } from "@/i18n/messages";
import type { MarketProduct } from "@/data/stories/guangzhou/zones";
import { jinGloss, jinLabel, liangToGrams, liangToJin, priceFor, QUICK_WEIGHTS, yuan } from "@/lib/story/jin";
import { playSfx } from "@/lib/story/soundscapeEngine";
import { storyLabel } from "@/lib/story/storyText";
import { cx } from "../ui/primitives";
import { pill, pillBase, pillIdle, pillOn, primaryPill } from "./storyUi";

/*
 * The 斤 / 两 electronic scale: an LCD with the weight in 斤, 两 and grams, the unit price and the live
 * total, the four quick weights (半斤 · 一斤 · 一斤半 · 两斤), ±1 两, a 20-segment bar (each segment 1 两,
 * the full bar = 两斤 = 1 公斤) and the conversion reference. Used in the weighing zone of the market
 * walk and, with a target and ✓, as the scale prop of weight scenes. Sits in the dock below the scene.
 * Every label wraps (no clipped text).
 */

const MAX = 30;

export function JinScaleVisualizer({
  product,
  initial = 10,
  target,
  onConfirm,
  compact = false,
}: {
  product: Pick<MarketProduct, "productName" | "price" | "unit" | "en" | "vi"> | null;
  /** Starting weight in 两. */
  initial?: number;
  /** The weight the scene asks for (shown as a goal, not enforced). */
  target?: number;
  onConfirm?(liang: number): void;
  compact?: boolean;
}) {
  const [liang, setLiang] = useState(initial);
  const set = (n: number) => {
    const v = Math.max(1, Math.min(MAX, n));
    if (v === liang) return;
    setLiang(v);
    playSfx("scale_beep");
  };
  const unit = product?.unit === "两" ? "两" : "斤";
  const unitPrice = product && product.price > 0 ? product.price : null;
  const total = unitPrice != null ? priceFor(liang, unitPrice, unit) : null;
  const onTarget = target != null && liang === target;
  const segs = Math.max(20, liang);
  return (
    <div className="flex w-full min-w-0 flex-col gap-1.5" data-testid="jin-scale" data-liang={liang} data-target={target} data-on-target={onTarget || undefined}>
      <div className="flex min-w-0 flex-wrap items-stretch gap-2">
        {/* the LCD */}
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-0.5 border-[1.5px] border-charcoal bg-[#22303A] px-2.5 py-1.5 font-mono text-[#7CF27C]" data-testid="scale-lcd">
          <span className="flex items-baseline gap-1" data-testid="scale-weight">
            <span className="text-[22px] font-bold leading-none">{liangToJin(liang).toFixed(liangToJin(liang) % 1 ? 1 : 0)}</span>
            <span lang="zh-Hans" className="font-zh text-[13px]">斤</span>
          </span>
          <span className="text-[13px] text-[#B8F2B8]" data-testid="scale-liang">
            = {liang} <span lang="zh-Hans" className="font-zh">两</span> = {liangToGrams(liang)} g
          </span>
          {unitPrice != null && (
            <span className="text-[13px] text-[#B8F2B8]" data-testid="scale-unit-price">
              <span lang="zh-Hans" className="font-zh">单价</span> {yuan(unitPrice)}/<span lang="zh-Hans" className="font-zh">{unit}</span>
            </span>
          )}
          {total != null && (
            <span className="text-[16px] font-bold" data-testid="scale-total">
              <span lang="zh-Hans" className="font-zh text-[13px]">金额</span> {yuan(total)}
            </span>
          )}
        </div>
        {product && (
          <span className="flex min-w-0 max-w-full flex-col justify-center border-[1.5px] border-charcoal bg-paper px-2 py-1 text-[12px] leading-snug" data-testid="scale-item">
            <b lang="zh-Hans" className="whitespace-normal break-words font-zh text-[15px]">
              {jinLabel(liang)}
              {product.productName}
            </b>
            <span className="whitespace-normal break-words text-charcoal/65">{storyLabel({ en: jinGloss(liang, "en"), vi: jinGloss(liang, "vi") })}</span>
          </span>
        )}
      </div>

      {/* 20 segments, one per 两: the first 10 are one 斤, the full bar two 斤 = 1 公斤 */}
      <div className="flex w-full min-w-0 items-center gap-1.5" aria-hidden>
        <div className="grid min-w-0 flex-1 gap-[2px]" style={{ gridTemplateColumns: `repeat(${segs}, minmax(0, 1fr))` }} data-testid="scale-bar">
          {Array.from({ length: segs }, (_, i) => (
            <span key={i} className={cx("h-2.5", i < liang ? (i < 10 ? "bg-[#3F7F5F]" : "bg-[#8FB86A]") : "bg-charcoal/12", i === 9 && "mr-[3px]", target != null && i === target - 1 && "ring-2 ring-accent")} />
          ))}
        </div>
        <span className="shrink-0 font-mono text-[11px] text-charcoal/60">
          <span lang="zh-Hans" className="font-zh">两斤</span> = 1 kg
        </span>
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-1.5" role="group" aria-label={L("Chọn cân nặng", "Pick a weight")}>
        {QUICK_WEIGHTS.map((w) => (
          <button key={w} type="button" aria-pressed={liang === w} onClick={() => set(w)} data-testid="scale-quick" data-liang={w} className={cx(pillBase, "h-9 px-2.5 text-[13px]", liang === w ? pillOn : pillIdle)}>
            <span lang="zh-Hans" className="font-zh">{jinLabel(w)}</span>
          </button>
        ))}
        <button type="button" onClick={() => set(liang - 1)} className={cx(pill, "h-9 px-2 text-[13px]")} data-testid="scale-minus" aria-label={L("Bớt 1 lạng", "Minus 1 liang")}>
          −1<span lang="zh-Hans" className="font-zh">两</span>
        </button>
        <button type="button" onClick={() => set(liang + 1)} className={cx(pill, "h-9 px-2 text-[13px]")} data-testid="scale-plus" aria-label={L("Thêm 1 lạng", "Plus 1 liang")}>
          +1<span lang="zh-Hans" className="font-zh">两</span>
        </button>
        {onConfirm && (
          <>
            <span className="min-w-0 flex-1 whitespace-normal break-words text-right text-[12.5px] leading-snug text-charcoal/70" data-testid="scale-goal">
              {target != null && (
                <>
                  🎯 <span lang="zh-Hans" className="font-zh font-bold">{jinLabel(target)}</span> {onTarget ? "✓" : ""}
                </>
              )}
            </span>
            <button type="button" onClick={() => onConfirm(liang)} className={cx(onTarget || target == null ? primaryPill : pill, "h-10")} data-testid="scale-confirm">
              <span lang="zh-Hans" className="font-zh">就要这么多</span> ✓
            </button>
          </>
        )}
      </div>

      {!compact && (
        <p className="whitespace-normal break-words text-[12px] leading-relaxed text-charcoal/70" data-testid="jin-reference">
          <span lang="zh-Hans" className="font-zh font-bold">1斤</span> = 500 g = <span lang="zh-Hans" className="font-zh">10两</span>
          {" · "}
          <span lang="zh-Hans" className="font-zh font-bold">半斤</span> = 250 g = <span lang="zh-Hans" className="font-zh">5两</span>
          {" · "}
          <span lang="zh-Hans" className="font-zh font-bold">1两</span> = 50 g{" · "}
          <span lang="zh-Hans" className="font-zh font-bold">1公斤</span> = 1000 g = <span lang="zh-Hans" className="font-zh">2斤</span>
          {unitPrice != null && <span className="text-charcoal/50"> · {L("giá minh hoạ", "illustrative price")}</span>}
        </p>
      )}
    </div>
  );
}
