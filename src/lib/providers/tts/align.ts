import { normalizeSameLength } from "@/lib/chinese/normalizeChineseText";
/**
 * Map positions in the sanitized TTS text back to the original sentence, so word-boundary marks
 * highlight the right characters even after pinyin/markup was stripped.
 */
export function alignOffsets(original: string, sanitized: string): number[] {
  original = normalizeSameLength(original);
  const map: number[] = new Array(sanitized.length).fill(-1);
  let cursor = 0;
  for (let i = 0; i < sanitized.length; i++) {
    const c = sanitized[i];
    if (/\s/.test(c)) continue;
    const at = original.indexOf(c, cursor);
    if (at >= 0) {
      map[i] = at;
      cursor = at + 1;
    }
  }
  // Fill gaps with the previous known offset.
  let last = 0;
  for (let i = 0; i < map.length; i++) {
    if (map[i] < 0) map[i] = last;
    else last = map[i];
  }
  return map;
}
