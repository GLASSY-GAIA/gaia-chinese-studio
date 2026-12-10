import { S2J_PAIRS } from "./s2j-data";

/**
 * Simplified-Chinese codepoints → their Japanese form, one character for one character.
 *
 * YouTube's auto-generated Japanese captions sometimes come out in Chinese codepoints (绮丽 for
 * 綺麗, 樱 for 桜, 侧 for 側). Only characters Japanese never writes are mapped, so a kanji both
 * languages share (国, 学, 干) is never touched, and offsets stay 1:1 (same UTF-16 length).
 */
let map: Map<string, string> | null = null;
function table(): Map<string, string> {
  if (map) return map;
  map = new Map();
  const a = [...S2J_PAIRS];
  for (let i = 0; i + 1 < a.length; i += 2) map.set(a[i], a[i + 1]);
  return map;
}

const HAN = /\p{Script=Han}/u;

/** 绮丽 → 綺麗. Text without Simplified-only characters comes back unchanged (same string). */
export function normalizeJapaneseKanji(text: string): string {
  const m = table();
  let out = "";
  let changed = false;
  for (const c of text) {
    const j = HAN.test(c) ? m.get(c) : undefined;
    if (j) {
      out += j;
      changed = true;
    } else out += c;
  }
  return changed ? out : text;
}
