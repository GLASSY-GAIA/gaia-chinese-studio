import type { ContentSentence, Token } from "../types/domain";

/**
 * Several consecutive subtitle lines as ONE practice / clip unit. The merged sentence keeps every
 * line's tokens (offsets shifted), joins lines with a comma when the line has no closing
 * punctuation, and spans first.startMs → last.endMs. Its id is a stable UUID derived from the
 * member ids, so the speaking ledger treats it as its own sentence without colliding with a line.
 */

const ENDS = /[，。！？、；：,.!?;:…」』”）)]$/u;

/** Deterministic RFC-4122-shaped id (v5-style layout) from a string. Not cryptographic. */
export function stableUuid(input: string): string {
  const h = [0x811c9dc5, 0x01000193, 0x2545f491, 0x9e3779b9];
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    for (let k = 0; k < 4; k++) h[k] = Math.imul(h[k] ^ (c + k * 131), 0x01000193 + k * 2) >>> 0;
  }
  const hex = h.map((x) => x.toString(16).padStart(8, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-${((parseInt(hex[16], 16) & 0x3) | 0x8).toString(16)}${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

/** Where each line's text starts inside mergeSentences(lines).rawText, minus its leading whitespace. */
export function mergedLineOffsets(lines: ContentSentence[]): number[] {
  if (lines.length === 1) return [0];
  const out: number[] = [];
  let len = 0;
  lines.forEach((l, i) => {
    const text = l.rawText.trim();
    const lead = l.rawText.length - l.rawText.trimStart().length;
    out.push(len - lead);
    len += text.length;
    if (i < lines.length - 1 && !ENDS.test(text)) len += 1;
  });
  return out;
}

export function mergeSentences(lines: ContentSentence[]): ContentSentence {
  if (lines.length === 1) return lines[0];
  const first = lines[0];
  const last = lines[lines.length - 1];
  let raw = "";
  const tokens: Token[] = [];
  lines.forEach((l, i) => {
    const text = l.rawText.trim();
    const offset = raw.length;
    const lead = l.rawText.length - l.rawText.trimStart().length;
    for (const t of l.tokens) {
      const start = t.start - lead + offset;
      if (start < raw.length || start + (t.end - t.start) > raw.length + text.length) continue; // whitespace-only edges
      tokens.push({ ...t, start, end: start + (t.end - t.start) });
    }
    raw += text;
    if (i < lines.length - 1 && !ENDS.test(text)) {
      tokens.push({ text: "，", start: raw.length, end: raw.length + 1, isHan: false, pinyin: [] });
      raw += "，";
    }
  });
  const vis = lines.map((l) => l.viTranslation?.trim()).filter(Boolean) as string[];
  return {
    id: stableUuid(lines.map((l) => l.id).join("+")),
    contentId: first.contentId,
    seqIndex: first.seqIndex,
    paragraphIndex: first.paragraphIndex,
    rawText: raw,
    startChar: first.startChar,
    endChar: last.endChar,
    startMs: first.startMs,
    endMs: last.endMs,
    tokens,
    pinyinText: lines.map((l) => l.pinyinText.trim()).filter(Boolean).join(" "),
    viTranslation: vis.length ? vis.join(" ") : null,
    mergedLineIds: lines.map((l) => l.id),
    viTranslationSource: lines.some((l) => l.viTranslationSource === "mock") && vis.length < lines.length ? "mock" : first.viTranslationSource,
    ...(lines.some((l) => l.isUserEdited) ? { isUserEdited: true } : {}),
  };
}

/** Lines of a content item covered by a clip range (a merged clip spans several). */
export function linesInRange(sentences: ContentSentence[], startMs: number, endMs: number): ContentSentence[] {
  return sentences
    .filter((s) => s.startMs != null && s.endMs != null && s.startMs >= startMs - 5 && s.endMs <= endMs + 5)
    .sort((a, b) => a.seqIndex - b.seqIndex);
}

/**
 * The sentence behind a saved item: its own line, or — for a merged VIDEO clip saved without a
 * sentence id — the lines inside its clip range merged again (from the loaded sentences of its video).
 */
export function itemSentence(
  item: { sentenceId: string | null; contentId: string | null; itemType: string; clipStartMs: number | null; clipEndMs: number | null },
  byId: Record<string, ContentSentence>,
): ContentSentence | undefined {
  if (item.sentenceId) return byId[item.sentenceId];
  if (item.itemType !== "video_snippet" || !item.contentId || item.clipStartMs == null || item.clipEndMs == null) return undefined;
  const lines = linesInRange(
    Object.values(byId).filter((s) => s.contentId === item.contentId),
    item.clipStartMs,
    item.clipEndMs,
  );
  return lines.length ? mergeSentences(lines) : undefined;
}

/** The stored lines behind saved items (one sentence, or every line inside a clip): what SAVED and SPEAKING show. */
export function itemSourceSentences(
  items: ReadonlyArray<{ sentenceId: string | null; contentId: string | null; itemType: string; clipStartMs: number | null; clipEndMs: number | null }>,
  byId: Record<string, ContentSentence>,
): ContentSentence[] {
  const out = new Map<string, ContentSentence>();
  const all = Object.values(byId);
  for (const item of items) {
    if (item.sentenceId) {
      const s = byId[item.sentenceId];
      if (s) out.set(s.id, s);
    } else if (item.itemType === "video_snippet" && item.contentId && item.clipStartMs != null && item.clipEndMs != null)
      for (const s of linesInRange(
        all.filter((x) => x.contentId === item.contentId),
        item.clipStartMs,
        item.clipEndMs,
      ))
        out.set(s.id, s);
  }
  return [...out.values()];
}
