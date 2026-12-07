import { L } from "@/i18n/messages";
import type { SyllableResult, WordResult } from "../providers/assessment/types";
import { finalIssue, initialIssue, toneIssue } from "../speech/feedback";
import type { Tone } from "../speech/phonetics";
import { TONE_NAME_VI } from "../speech/tones";
import type { SpeakingAttempt } from "../types/domain";

/**
 * Tone Weakness Analyzer: aggregates every graded syllable in the learner's speaking history into
 *  - per-tone accuracy (tone the learner should SAY, i.e. after sandhi),
 *  - confusion pairs (expected → heard, e.g. 2 → 4),
 *  - sandhi rules (3-3, 不, 一) hit / missed,
 *  - recurring issues ranked by count × importance, reusing the exact coaching keys and Vietnamese
 *    tips of the per-take feedback (src/lib/speech/feedback.ts), with example syllables.
 * Undetected words are skipped: silence is not a tone error.
 */

export interface ToneAccuracy {
  tone: Tone;
  label: string;
  total: number;
  correct: number;
  /** 0–100, null when fewer than MIN_SAMPLES syllables. */
  pct: number | null;
}

export interface Confusion {
  expected: Tone;
  heard: Tone;
  count: number;
  examples: string[];
}

export interface SandhiStat {
  rule: NonNullable<SyllableResult["sandhi"]>;
  label: string;
  total: number;
  missed: number;
}

export interface RecurringIssue {
  key: string;
  kind: "tone" | "initial" | "final";
  tip: string;
  count: number;
  weight: number;
  examples: string[];
  /** Share of all graded syllables that showed this issue (0–100). */
  rate: number;
}

export interface ToneReport {
  syllables: number;
  attempts: number;
  tones: ToneAccuracy[];
  confusions: Confusion[];
  sandhi: SandhiStat[];
  issues: RecurringIssue[];
  /** The single most useful thing to work on, or null when there's not enough data. */
  focus: RecurringIssue | null;
}

export const MIN_SAMPLES = 5;

const SANDHI_LABEL: Record<SandhiStat["rule"], string> = {
  third_tone: L("Hai thanh 3 liền nhau (你好 → ní hǎo)", "Two Tone 3s in a row (你好 → ní hǎo)"),
  bu: L("不 trước thanh 4 (不是 → bú shì)", "不 before Tone 4 (不是 → bú shì)"),
  yi: L("一 đổi thanh (一个 yí gè · 一天 yì tiān)", "一 tone change (一个 yí gè · 一天 yì tiān)"),
  half_third: L("Nửa thanh 3 (trước thanh 1/2/4)", "Half third tone (before Tones 1/2/4)"),
};

const asTone = (n: number | undefined): Tone => (n && n >= 1 && n <= 5 ? (n as Tone) : 5);

function pushExample(list: string[], s: string, max = 4) {
  if (!list.includes(s) && list.length < max) list.push(s);
}

export function analyzeTones(attempts: ReadonlyArray<Pick<SpeakingAttempt, "words">>): ToneReport {
  const tones = new Map<Tone, { total: number; correct: number }>();
  const confusions = new Map<string, Confusion>();
  const sandhi = new Map<SandhiStat["rule"], { total: number; missed: number }>();
  const issues = new Map<string, RecurringIssue>();
  let syllables = 0;

  for (const a of attempts) {
    for (const w of (a.words ?? []) as WordResult[]) {
      if (!w || w.status === "undetected" || !Array.isArray(w.syllables)) continue;
      for (const s of w.syllables) {
        syllables++;
        const exp = asTone(s.toneExpected);
        const t = tones.get(exp) ?? { total: 0, correct: 0 };
        t.total++;
        const toneOk = s.toneHeard === undefined || s.toneHeard === s.toneExpected;
        if (toneOk) t.correct++;
        tones.set(exp, t);
        if (!toneOk) {
          const heard = asTone(s.toneHeard);
          const key = `${exp}>${heard}`;
          const c = confusions.get(key) ?? { expected: exp, heard, count: 0, examples: [] };
          c.count++;
          pushExample(c.examples, `${w.text} ${s.expected}`);
          confusions.set(key, c);
        }
        if (s.sandhi) {
          const sd = sandhi.get(s.sandhi) ?? { total: 0, missed: 0 };
          sd.total++;
          if (!toneOk) sd.missed++;
          sandhi.set(s.sandhi, sd);
        }
        for (const [kind, issue] of [
          ["tone", toneIssue(s)],
          ["initial", initialIssue(s)],
          ["final", finalIssue(s)],
        ] as const) {
          if (!issue) continue;
          const hit = issues.get(issue.key) ?? { key: issue.key, kind, tip: issue.tip, weight: issue.weight, count: 0, examples: [], rate: 0 };
          hit.count++;
          pushExample(hit.examples, `${w.text} (${s.expected})`);
          issues.set(issue.key, hit);
        }
      }
    }
  }

  const toneList: ToneAccuracy[] = ([1, 2, 3, 4, 5] as Tone[]).map((tone) => {
    const t = tones.get(tone) ?? { total: 0, correct: 0 };
    return { tone, label: TONE_NAME_VI[tone], total: t.total, correct: t.correct, pct: t.total >= MIN_SAMPLES ? Math.round((t.correct / t.total) * 100) : null };
  });
  const issueList = [...issues.values()]
    .map((i) => ({ ...i, rate: syllables ? Math.round((i.count / syllables) * 1000) / 10 : 0 }))
    .sort((a, b) => b.count * b.weight - a.count * a.weight || b.count - a.count);
  return {
    syllables,
    attempts: attempts.length,
    tones: toneList,
    confusions: [...confusions.values()].sort((a, b) => b.count - a.count),
    sandhi: [...sandhi.entries()].map(([rule, v]) => ({ rule, label: SANDHI_LABEL[rule], ...v })).sort((a, b) => b.missed - a.missed),
    issues: issueList,
    focus: syllables >= MIN_SAMPLES && issueList[0] && issueList[0].count >= 2 ? issueList[0] : null,
  };
}
