import { toneOf } from "../../nlp/pinyin-utils";
import {
  type AssessmentRequest,
  type AssessmentResult,
  compositeScore,
  DEFAULT_WEIGHTS,
  type ISpeechAssessmentProvider,
  statusForScore,
  type WordResult,
} from "./types";

/**
 * Deterministic mock assessor. Scores are derived from a hash of the audio
 * bytes + reference so the same recording always gets the same result, and
 * the duration vs. expected duration drives fluency/completeness — enough
 * realism to build and test the Phase 2 UI and XP ledger against.
 */

function hashBytes(buf: ArrayBuffer, seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const view = new Uint8Array(buf);
  const step = Math.max(1, Math.floor(view.length / 4096));
  for (let i = 0; i < view.length; i += step) h = Math.imul(h ^ view[i], 16777619);
  return h >>> 0;
}

function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 10000) / 10000;
  };
}

export class MockSpeechAssessmentProvider implements ISpeechAssessmentProvider {
  readonly id = "mock";

  async assess(req: AssessmentRequest): Promise<AssessmentResult> {
    const rand = rng(hashBytes(req.audio, req.referenceText));
    const syllableCount = req.referenceTokens.reduce((a, t) => a + t.pinyin.length, 0) || 1;
    const expectedMs = syllableCount * 260;
    const ratio = req.durationMs / expectedMs;
    const fluencyScore = Math.round(Math.max(30, 100 - Math.abs(1 - ratio) * 70));
    const completenessScore = req.durationMs < expectedMs * 0.35 ? 40 : req.durationMs < expectedMs * 0.6 ? 75 : 100;

    const tips = new Set<string>();
    const words: WordResult[] = req.referenceTokens.map((t) => {
      const syllables = t.pinyin.map((p, i) => {
        const toneExpected = toneOf(p);
        const r = rand();
        const toneOk = r > 0.18;
        let toneHeard = toneExpected;
        if (!toneOk) {
          toneHeard = toneExpected === 2 ? 4 : toneExpected === 4 ? 2 : toneExpected === 3 ? 2 : 4;
          if (toneExpected === 3 && t.pinyin[i + 1] && toneOf(t.pinyin[i + 1]) === 3)
            tips.add("Biến điệu thanh 3: khi hai thanh 3 đi liền nhau, âm tiết đầu đọc thành thanh 2.");
          else if ((toneExpected === 2 && toneHeard === 4) || (toneExpected === 4 && toneHeard === 2))
            tips.add("Bạn hay nhầm thanh 2 (đi lên) và thanh 4 (đi xuống).");
          else tips.add(`Chú ý thanh ${toneExpected} ở âm "${p}".`);
        }
        const initialOk = rand() > 0.1;
        const finalOk = rand() > 0.1;
        if (!initialOk && /^(zh|ch|sh|r)/.test(p)) tips.add("Phụ âm uốn lưỡi zh/ch/sh/r cần cong lưỡi hơn.");
        if (!finalOk && /(ü|ue|un|ian)/.test(p)) tips.add("Chú ý vận mẫu ü/üe — tròn môi khi phát âm.");
        const score = Math.round((toneOk ? 40 : 10) + (initialOk ? 30 : 10) + (finalOk ? 30 : 10) - rand() * 8);
        return { expected: p, initialOk, finalOk, toneExpected, toneHeard, score };
      });
      const score = syllables.length
        ? Math.round(syllables.reduce((a, s) => a + s.score, 0) / syllables.length)
        : 100;
      return { text: t.text, start: t.start, end: t.end, status: statusForScore(score), score, syllables };
    });

    // Tail of a short recording is "undetected".
    if (completenessScore < 100) {
      const keep = Math.ceil(words.length * (completenessScore / 100));
      for (let i = keep; i < words.length; i++) {
        words[i] = { ...words[i], status: "undetected", score: 0 };
      }
    }
    const allSyl = words.flatMap((w) => w.syllables);
    const toneScore = Math.round((allSyl.filter((s) => s.toneHeard === s.toneExpected).length / (allSyl.length || 1)) * 100);
    const pronunciationScore = Math.round(words.reduce((a, w) => a + w.score, 0) / (words.length || 1));
    const weights = req.weights ?? DEFAULT_WEIGHTS;
    const partial = { pronunciationScore, toneScore, fluencyScore, completenessScore };
    return {
      ...partial,
      overallScore: compositeScore(partial, weights),
      words,
      tips: [...tips].slice(0, 4),
      provider: this.id,
    };
  }
}
