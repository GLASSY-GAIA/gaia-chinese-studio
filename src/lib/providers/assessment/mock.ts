import { detectSpeech, type SpeechActivity } from "../../audio/features";
import { decodeWav } from "../../audio/wav";
import { numberedToMarked, stripTones } from "../../nlp/pinyin-utils";
import { difficultyForVietnamese, FINAL_SUBSTITUTE, INITIAL_SUBSTITUTE, parseSyllable, type Tone } from "../../speech/phonetics";
import { compositeScore, DEFAULT_WEIGHTS, statusForScore } from "../../speech/scoring";
import { applySandhi, syllablesFromTokens } from "../../speech/tones";
import type { AssessmentRequest, AssessmentResult, ISpeechAssessmentProvider, SyllableResult, WordResult } from "./types";

/**
 * Deterministic mock assessor that behaves like a real one:
 *  - It really listens: the WAV is decoded and an energy VAD measures voiced time, pauses and onset.
 *    Silence → every word "undetected"; a take that stops halfway → the tail is undetected.
 *  - Speech rate and hesitations drive fluency.
 *  - Per-syllable judgements are seeded by a hash of (audio, reference) — the same take always gets
 *    the same result — and error odds follow what is genuinely hard for Vietnamese speakers
 *    (retroflexes, ü, 3rd tone, sandhi positions), with realistic confusions (2↔4, 2↔3, zh→z, ü→u).
 */

const IDEAL_SYL_MS = 290; // relaxed learner pace (~3.4 syllables/s)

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

const CONFUSED_TONE: Record<Tone, Tone[]> = { 1: [4, 2], 2: [4, 3], 3: [2, 4], 4: [2, 1], 5: [4, 1] };

function withTone(syllable: string, tone: number) {
  return numberedToMarked(`${stripTones(syllable.toLowerCase())}${tone}`);
}

function heardSyllable(expected: string, initialOk: boolean, finalOk: boolean, tone: number): string {
  const p = parseSyllable(expected);
  const initial = initialOk ? p.initial : (INITIAL_SUBSTITUTE[p.initial] ?? p.initial);
  const final = finalOk ? p.final : (FINAL_SUBSTITUTE[p.final] ?? p.final);
  let base = `${initial}${final}`;
  if (!initial) base = final.replace(/^i/, "y").replace(/^u/, "w").replace(/^ü/, "yu");
  return withTone(base.replace(/ê/g, "e"), tone);
}

function activityFor(req: AssessmentRequest): SpeechActivity {
  const pcm = /wav/i.test(req.mimeType) ? decodeWav(req.audio) : null;
  if (pcm) return detectSpeech(pcm.samples, pcm.sampleRate);
  // Compressed audio we can't decode here: trust the client-side duration.
  const voicedMs = req.audio.byteLength > 1000 ? req.durationMs * 0.8 : 0;
  return { totalMs: req.durationMs, voicedMs, segments: [], longPauses: 0, onsetMs: 0, threshold: 0 };
}

export class MockSpeechAssessmentProvider implements ISpeechAssessmentProvider {
  readonly id = "mock";

  async assess(req: AssessmentRequest): Promise<AssessmentResult> {
    const rand = rng(hashBytes(req.audio, req.referenceText));
    const flat = syllablesFromTokens(req.referenceTokens);
    const surface = applySandhi(flat);
    const sylCount = Math.max(1, flat.length);
    const act = activityFor(req);
    const expectedMs = sylCount * IDEAL_SYL_MS;

    // Completeness: share of the reference covered by voiced audio (generous: fast speakers are fine).
    const coverage = act.voicedMs < 150 ? 0 : Math.min(1, act.voicedMs / (expectedMs * 0.55));
    const completenessScore = Math.round(coverage * 100);
    const heardSyllables = Math.round(sylCount * coverage);

    // Fluency: speech rate within a comfortable band, minus hesitations.
    let fluencyScore = 0;
    if (coverage > 0) {
      const msPerSyl = act.voicedMs / Math.max(1, heardSyllables);
      const rateDev = msPerSyl < 160 ? (160 - msPerSyl) / 160 : msPerSyl > 520 ? (msPerSyl - 520) / 520 : 0;
      fluencyScore = Math.round(Math.max(20, 100 - rateDev * 90 - act.longPauses * 9 - (act.onsetMs > 2500 ? 6 : 0)));
    }
    // A clean, confident signal (good coverage, few pauses) slightly lowers error odds.
    const confidence = 0.85 + 0.15 * coverage - Math.min(0.15, act.longPauses * 0.03);

    const words: WordResult[] = [];
    let k = 0;
    req.referenceTokens.forEach((t) => {
      if (!t.pinyin.length) return;
      const syllables: SyllableResult[] = t.pinyin.map((p) => {
        const s = surface[k];
        const idx = k++;
        if (idx >= heardSyllables) {
          return { expected: p, initialOk: false, finalOk: false, toneExpected: s.surface, score: 0 };
        }
        const parsed = parseSyllable(p);
        const diff = difficultyForVietnamese(parsed, s.surface);
        const sandhiRisk = s.rule && s.rule !== "half_third" ? 0.22 : 0;
        const toneOk = rand() > (0.08 + diff * 0.22 + sandhiRisk) / confidence;
        const initialOk = !parsed.initial || rand() > (0.04 + diff * 0.16) / confidence;
        const finalOk = rand() > (0.04 + diff * 0.14) / confidence;
        let toneHeard: number = s.surface;
        if (!toneOk) {
          // Sandhi slips: the learner says the WRITTEN tone.
          toneHeard = s.rule && s.rule !== "half_third" ? s.written : CONFUSED_TONE[s.surface][rand() < 0.7 ? 0 : 1];
        }
        const jitter = rand() * 6;
        const score = Math.round(Math.max(5, (toneOk ? 42 : 14) + (initialOk ? 29 : 11) + (finalOk ? 29 : 11) - jitter));
        const result: SyllableResult = { expected: p, initialOk, finalOk, toneExpected: s.surface, toneHeard, score };
        if (s.rule) result.sandhi = s.rule;
        if (s.written !== s.surface) result.toneWritten = s.written;
        if (!toneOk || !initialOk || !finalOk) result.heard = heardSyllable(p, initialOk, finalOk, toneHeard);
        return result;
      });
      const undetected = syllables.every((s) => s.score === 0);
      const score = undetected ? 0 : Math.round(syllables.reduce((a, s) => a + s.score, 0) / syllables.length);
      words.push({ text: t.text, start: t.start, end: t.end, status: undetected ? "undetected" : statusForScore(score), score, syllables });
    });

    // Like PronScore-style providers, words that were never said count as 0 — reading a third of the
    // sentence perfectly is not a 97 in pronunciation.
    const allSyl = words.flatMap((w) => w.syllables);
    const pronunciationScore = words.length ? Math.round(words.reduce((a, w) => a + w.score, 0) / words.length) : 0;
    const toneScore = allSyl.length ? Math.round((allSyl.filter((s) => s.score > 0 && s.toneHeard === s.toneExpected).length / allSyl.length) * 100) : 0;
    const partial = { pronunciationScore, toneScore, fluencyScore, completenessScore };
    return {
      ...partial,
      overallScore: compositeScore(partial, req.weights ?? DEFAULT_WEIGHTS),
      words,
      tips: [],
      provider: this.id,
    };
  }
}
