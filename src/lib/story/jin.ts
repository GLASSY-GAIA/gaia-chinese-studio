/*
 * 斤 and 两, the market weights (pure helpers for the scale widget, the scale prop and feedback).
 *
 *   1 斤 (jīn)  = 500 g = 10 两   (half a kilogram!)
 *   半斤        = 250 g = 5 两
 *   1 两 (liǎng) = 50 g
 *   1 公斤      = 1000 g = 2 斤
 *
 * Weights are kept in whole 两.
 */

export const GRAMS_PER_LIANG = 50;
export const LIANG_PER_JIN = 10;
export const GRAMS_PER_JIN = GRAMS_PER_LIANG * LIANG_PER_JIN;
export const JIN_PER_KG = 1000 / GRAMS_PER_JIN;

/** The four quick weights on the scale: 半斤, 一斤, 一斤半, 两斤 (in 两). */
export const QUICK_WEIGHTS = [5, 10, 15, 20] as const;

export const liangToGrams = (liang: number) => liang * GRAMS_PER_LIANG;
export const liangToJin = (liang: number) => liang / LIANG_PER_JIN;
export const liangToKg = (liang: number) => liangToGrams(liang) / 1000;

const DIGIT = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];

/** A count before a measure word: 2 → 两 (两斤, 两两), otherwise the digit (三斤, 十斤). */
function countZh(n: number): string {
  if (n === 2) return "两";
  if (n <= 10) return DIGIT[n];
  if (n < 20) return `十${DIGIT[n - 10]}`;
  const t = Math.floor(n / 10);
  return `${DIGIT[t]}十${n % 10 ? DIGIT[n % 10] : ""}`;
}

/**
 * How a Guangzhou shopper says a weight: 半斤, 一斤, 一斤半, 两斤, 三两, 一斤二 (one jin two liang)…
 */
export function jinLabel(liang: number): string {
  const l = Math.max(0, Math.round(liang));
  if (l === 0) return "零";
  if (l === 5) return "半斤";
  const jin = Math.floor(l / LIANG_PER_JIN);
  const rest = l % LIANG_PER_JIN;
  if (jin === 0) return `${countZh(rest)}两`;
  if (rest === 0) return `${countZh(jin)}斤`;
  if (rest === 5) return `${countZh(jin)}斤半`;
  return `${countZh(jin)}斤${DIGIT[rest]}`;
}

/** English / Vietnamese reading of a weight, e.g. "1.5 jin (750 g)". */
export function jinGloss(liang: number, lang: "en" | "vi"): string {
  const jin = liangToJin(liang);
  const n = Number.isInteger(jin) ? String(jin) : jin.toFixed(1);
  const g = liangToGrams(liang);
  if (lang === "vi") return `${n} cân (${g} g)`;
  return `${n} jin (${g} g)`;
}

/** The price for a weight at a per-斤 or per-两 unit price, rounded to 0.1 元. */
export function priceFor(liang: number, unitPrice: number, unit: "斤" | "两" | string): number {
  const units = unit === "两" ? liang : liangToJin(liang);
  return Math.round(units * unitPrice * 10) / 10;
}

/** "¥7.5" */
export const yuan = (n: number) => `¥${Number.isInteger(n) ? n : n.toFixed(1)}`;

/** How close a weight is to the target: exact, within 1 两, or off. */
export function weightAccuracy(liang: number | undefined, target: number | undefined): "exact" | "close" | "off" | null {
  if (target == null || liang == null) return null;
  const d = Math.abs(liang - target);
  return d === 0 ? "exact" : d <= 1 ? "close" : "off";
}
