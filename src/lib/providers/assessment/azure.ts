import { EDITION } from "@/config/appEdition";
import { TARGET_RE } from "@/lib/lang/script";
import "server-only";
import { decodeWav, encodeWav, resample } from "../../audio/wav";
import { detectSpeech } from "../../audio/features";
import { numberedToMarked, stripTones } from "../../nlp/pinyin-utils";
import { parseSyllable } from "../../speech/phonetics";
import { classifyTone, speakerRange, trackPitch } from "../../speech/pitch";
import { compositeScore, DEFAULT_WEIGHTS, statusForScore } from "../../speech/scoring";
import { applySandhi, syllablesFromTokens } from "../../speech/tones";
import type { AssessmentRequest, AssessmentResult, ISpeechAssessmentProvider, SyllableResult, WordResult } from "./types";

/**
 * Azure AI Speech pronunciation assessment (zh-CN), via the REST API for short audio.
 *   AZURE_SPEECH_KEY + AZURE_SPEECH_REGION (same resource as Azure TTS)
 *   AZURE_SPEECH_STT_ENDPOINT (optional) — full recognition URL, e.g. for a custom-domain resource
 *
 * Azure scores accuracy, fluency and completeness per word/syllable/phoneme, but for Mandarin it does not
 * say which tone the learner actually produced. We fill that gap with our own F0 tone classifier
 * (src/lib/speech/pitch.ts) over Azure's syllable timings, so the Vietnamese coaching can still say
 * "bạn đọc thanh 4 thay vì thanh 2".
 */

const MAX_MS = 30_000; // REST pronunciation assessment limit
const TICKS_PER_MS = 10_000; // Azure offsets are 100-ns ticks

export function azureAssessmentConfigured() {
  return Boolean(process.env.AZURE_SPEECH_KEY && (process.env.AZURE_SPEECH_REGION || process.env.AZURE_SPEECH_STT_ENDPOINT));
}

// ---------- Azure response (REST puts scores flat; the SDK nests them under PronunciationAssessment) ----------

interface AzScores {
  AccuracyScore?: number;
  FluencyScore?: number;
  CompletenessScore?: number;
  PronScore?: number;
  ProsodyScore?: number;
  ErrorType?: string;
}
interface AzUnit extends AzScores {
  Offset?: number;
  Duration?: number;
  PronunciationAssessment?: AzScores;
}
interface AzPhoneme extends AzUnit {
  Phoneme?: string;
}
interface AzSyllable extends AzUnit {
  Syllable?: string;
  Grapheme?: string;
}
interface AzWord extends AzUnit {
  Word: string;
  Syllables?: AzSyllable[];
  Phonemes?: AzPhoneme[];
}
interface AzNBest extends AzUnit {
  Words?: AzWord[];
}
export interface AzureRecognition {
  RecognitionStatus: string;
  NBest?: AzNBest[];
}

const scores = (u: AzUnit | undefined): AzScores => ({ ...(u ?? {}), ...(u?.PronunciationAssessment ?? {}) });

const isHan = (ch: string) => TARGET_RE.test(ch);

/** Azure needs 16 kHz mono 16-bit PCM WAV; the recorder already sends that, but normalise anyway. */
export function toAzureWav(audio: ArrayBuffer): { wav: ArrayBuffer; samples: Float32Array; sampleRate: number } | null {
  const pcm = decodeWav(audio);
  if (!pcm) return null;
  if (pcm.sampleRate === 16000) return { wav: audio, samples: pcm.samples, sampleRate: 16000 };
  const samples = resample(pcm.samples, pcm.sampleRate, 16000);
  return { wav: encodeWav(samples, 16000), samples, sampleRate: 16000 };
}

interface CharJudgement {
  score: number; // 0 = not said
  startMs?: number;
  endMs?: number;
  initialScore?: number;
  finalScore?: number;
  error?: string;
}

/**
 * Split a word's phonemes into per-syllable groups. Azure zh-CN phonemes carry the tone on the final
 * (e.g. "x", "ue 2"); syllable timing, when present, is the most reliable grouping.
 */
function phonemesFor(word: AzWord, syl: AzSyllable | undefined, sylIndex: number, sylCount: number): AzPhoneme[] {
  const ph = word.Phonemes ?? [];
  if (!ph.length) return [];
  if (syl?.Offset !== undefined && syl.Duration !== undefined && ph.every((p) => p.Offset !== undefined)) {
    const end = syl.Offset + syl.Duration;
    return ph.filter((p) => p.Offset! >= syl.Offset! && p.Offset! < end);
  }
  // No timings: a final carries a tone digit, so cut after each toned phoneme.
  const groups: AzPhoneme[][] = [[]];
  ph.forEach((p) => {
    groups.at(-1)!.push(p);
    if (/[1-5]\s*$/.test(p.Phoneme ?? "")) groups.push([]);
  });
  const clean = groups.filter((g) => g.length);
  return clean.length === sylCount ? clean[sylIndex] : [];
}

/** Map Azure's words (its own segmentation) back onto the reference characters, in order. */
export function judgeCharacters(chars: string[], words: AzWord[]): CharJudgement[] {
  const out: CharJudgement[] = chars.map(() => ({ score: 0 }));
  let cursor = 0;
  for (const w of words) {
    const s = scores(w);
    if (s.ErrorType === "Insertion") continue;
    const han = [...w.Word].filter(isHan);
    if (!han.length) continue;
    // Resync: find where this word's first character appears next in the reference (small look-ahead).
    let at = cursor;
    while (at < chars.length && at < cursor + 4 && chars[at] !== han[0]) at++;
    if (at >= chars.length || chars[at] !== han[0]) at = cursor;
    const syls = w.Syllables?.length === han.length ? w.Syllables : undefined;
    han.forEach((_, k) => {
      const i = at + k;
      if (i >= chars.length) return;
      const syl = syls?.[k];
      const sylScore = scores(syl).AccuracyScore;
      const wordScore = s.AccuracyScore ?? 0;
      const j: CharJudgement = { score: s.ErrorType === "Omission" ? 0 : Math.round(sylScore ?? wordScore), error: s.ErrorType };
      const unitStart = syl?.Offset ?? w.Offset;
      const unitDur = syl?.Duration ?? (w.Duration !== undefined ? w.Duration / han.length : undefined);
      if (unitStart !== undefined && unitDur !== undefined) {
        const base = syl ? unitStart : unitStart + unitDur * k;
        j.startMs = base / TICKS_PER_MS;
        j.endMs = (base + unitDur) / TICKS_PER_MS;
      }
      const ph = phonemesFor(w, syl, k, han.length);
      if (ph.length >= 2) {
        j.initialScore = scores(ph[0]).AccuracyScore;
        j.finalScore = Math.min(...ph.slice(1).map((p) => scores(p).AccuracyScore ?? 100));
      } else if (ph.length === 1) {
        j.finalScore = scores(ph[0]).AccuracyScore;
      }
      out[i] = j;
    });
    cursor = Math.max(cursor, at + han.length);
  }
  return out;
}

function withTone(syllable: string, tone: number) {
  return numberedToMarked(`${stripTones(syllable.toLowerCase())}${tone}`);
}

/**
 * Japanese / Korean: Azure scores whole words (ja-JP, ko-KR have no tones to classify). Each Azure word
 * is aligned to the reference text character by character, and every reference token takes the mean
 * score of its characters. Pitch accent / intonation comes from Azure's prosody score when present.
 */
export function mapAzureResultJK(req: AssessmentRequest, rec: AzureRecognition): AssessmentResult {
  const best = rec.RecognitionStatus === "Success" ? rec.NBest?.[0] : undefined;
  const text = req.referenceText;
  const charScore = new Array<number>(text.length).fill(0);
  let cursor = 0;
  for (const w of best?.Words ?? []) {
    const sc = scores(w);
    if (sc.ErrorType === "Insertion") continue;
    const surface = [...w.Word].filter(isHan).join("");
    if (!surface) continue;
    const at = text.indexOf(surface, cursor);
    if (at < 0 || at - cursor > 12) continue;
    const v = sc.ErrorType === "Omission" ? 0 : Math.max(1, sc.AccuracyScore ?? 0);
    for (let i = at; i < at + surface.length; i++) charScore[i] = v;
    cursor = at + surface.length;
  }
  const words: WordResult[] = [];
  for (const t of req.referenceTokens) {
    if (![...t.text].some(isHan)) continue;
    const idx = [...Array(t.end - t.start).keys()].map((i) => t.start + i).filter((i) => isHan(text[i] ?? ""));
    const said = idx.map((i) => charScore[i]);
    const score = said.length && said.every((x) => x > 0) ? Math.round(said.reduce((a, b) => a + b, 0) / said.length) : said.some((x) => x > 0) ? Math.round(said.reduce((a, b) => a + b, 0) / said.length / 2) : 0;
    const reading = t.pinyin[0] ?? t.text;
    const syl: SyllableResult = { expected: reading, initialOk: score >= 60, finalOk: score >= 60, toneExpected: 0, toneHeard: 0, score };
    words.push({ text: t.text, start: t.start, end: t.end, status: score === 0 ? "undetected" : statusForScore(score), score, syllables: [syl] });
  }
  const top = scores(best);
  const heardShare = words.length ? words.filter((w) => w.score > 0).length / words.length : 0;
  const pronunciationScore = Math.round(top.AccuracyScore !== undefined ? top.AccuracyScore * heardShare : 0);
  const toneScore = best ? Math.round((top.ProsodyScore ?? top.AccuracyScore ?? 0) * heardShare) : 0;
  const fluencyScore = best ? Math.round(top.FluencyScore ?? 0) : 0;
  const completenessScore = best ? Math.round(top.CompletenessScore ?? heardShare * 100) : 0;
  const partial = { pronunciationScore, toneScore, fluencyScore, completenessScore };
  return { ...partial, overallScore: compositeScore(partial, req.weights ?? DEFAULT_WEIGHTS), words, tips: [], provider: "azure" };
}

/** Pure mapping: Azure JSON + (optional) audio pitch → app AssessmentResult. Exported for tests. */
export function mapAzureResult(req: AssessmentRequest, rec: AzureRecognition, pcm: { samples: Float32Array; sampleRate: number } | null): AssessmentResult {
  if (EDITION.target !== "zh") return mapAzureResultJK(req, rec);
  const flat = syllablesFromTokens(req.referenceTokens);
  const surface = applySandhi(flat);
  const best = rec.RecognitionStatus === "Success" ? rec.NBest?.[0] : undefined;
  const judged = judgeCharacters(
    flat.map((s) => s.char),
    best?.Words ?? [],
  );

  const f0 = pcm ? trackPitch(pcm.samples, pcm.sampleRate) : null;
  const range = f0 ? speakerRange(f0) : null;

  const words: WordResult[] = [];
  let k = 0;
  req.referenceTokens.forEach((t) => {
    if (!t.pinyin.length) return;
    const syllables: SyllableResult[] = t.pinyin.map((p) => {
      const idx = k++;
      const s = surface[idx];
      const j = judged[idx] ?? { score: 0 };
      if (j.score <= 0) return { expected: p, initialOk: false, finalOk: false, toneExpected: s.surface, score: 0 };

      const parsed = parseSyllable(p);
      const initialOk = !parsed.initial || (j.initialScore ?? j.score) >= 60;
      let finalOk = (j.finalScore ?? j.score) >= 60;

      // Tone: our own contour classifier, only trusted when Azure also found something off — Azure's
      // zh-CN final score already includes the tone, so a high Azure score overrules a pitch guess.
      let toneHeard: number = s.surface;
      if (f0 && j.startMs !== undefined && j.endMs !== undefined && s.surface !== 5) {
        const guess = classifyTone(f0, range, j.startMs, j.endMs);
        const acceptable = guess.tone === s.surface || (s.surface === 3 && guess.tone === 2 && s.rule === "half_third");
        if (guess.tone && !acceptable && guess.confidence >= 0.5 && j.score < 85) toneHeard = guess.tone;
      }
      const toneOk = toneHeard === s.surface;
      // A wrong tone shows up in Azure's final score; don't also blame the vowel for it.
      if (!toneOk && !finalOk && (j.finalScore ?? j.score) >= 40) finalOk = true;

      let score = j.score;
      if (!toneOk) score = Math.min(score, 65);
      const result: SyllableResult = { expected: p, initialOk, finalOk, toneExpected: s.surface, toneHeard, score: Math.max(1, Math.round(score)) };
      if (s.rule) result.sandhi = s.rule;
      if (s.written !== s.surface) result.toneWritten = s.written;
      if (!toneOk) result.heard = withTone(p, toneHeard);
      return result;
    });
    const undetected = syllables.every((x) => x.score === 0);
    const score = undetected ? 0 : Math.round(syllables.reduce((a, x) => a + x.score, 0) / syllables.length);
    words.push({ text: t.text, start: t.start, end: t.end, status: undetected ? "undetected" : statusForScore(score), score, syllables });
  });

  const all = words.flatMap((w) => w.syllables);
  const top = scores(best);
  const heardShare = all.length ? all.filter((s) => s.score > 0).length / all.length : 0;
  const pronunciationScore = Math.round(top.AccuracyScore !== undefined ? top.AccuracyScore * heardShare : 0);
  const toneScore = all.length ? Math.round((all.filter((s) => s.score > 0 && s.toneHeard === s.toneExpected).length / all.length) * 100) : 0;
  const fluencyScore = best ? Math.round(top.FluencyScore ?? 0) : 0;
  const completenessScore = best ? Math.round(top.CompletenessScore ?? heardShare * 100) : 0;
  const partial = { pronunciationScore, toneScore, fluencyScore, completenessScore };
  return { ...partial, overallScore: compositeScore(partial, req.weights ?? DEFAULT_WEIGHTS), words, tips: [], provider: "azure" };
}

export class AzureSpeechAssessmentProvider implements ISpeechAssessmentProvider {
  readonly id = "azure";

  private endpoint() {
    const custom = process.env.AZURE_SPEECH_STT_ENDPOINT;
    const base = custom || `https://${process.env.AZURE_SPEECH_REGION}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1`;
    const url = new URL(base);
    url.searchParams.set("language", EDITION.locale);
    url.searchParams.set("format", "detailed");
    return url.toString();
  }

  async assess(req: AssessmentRequest): Promise<AssessmentResult> {
    const audio = toAzureWav(req.audio);
    if (!audio) throw new Error("azure assessment needs a PCM WAV take");
    const durationMs = (audio.samples.length / audio.sampleRate) * 1000;
    if (durationMs > MAX_MS) throw new Error("take longer than 30 s");

    // Azure "recognises" near-silence as an empty result; short-circuit so silence is free and instant.
    if (detectSpeech(audio.samples, audio.sampleRate).voicedMs < 150) return mapAzureResult(req, { RecognitionStatus: "NoMatch" }, null);

    const reference = EDITION.target === "zh" ? req.referenceTokens.filter((t) => t.pinyin.length).map((t) => t.text).join("") : req.referenceText;
    const params = {
      ReferenceText: reference || req.referenceText,
      GradingSystem: "HundredMark",
      Granularity: "Phoneme",
      Dimension: "Comprehensive",
      EnableMiscue: "True",
    };
    const res = await fetch(this.endpoint(), {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": process.env.AZURE_SPEECH_KEY!,
        "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000",
        Accept: "application/json",
        "Pronunciation-Assessment": Buffer.from(JSON.stringify(params), "utf8").toString("base64"),
      },
      body: audio.wav,
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) throw new Error(`azure assessment ${res.status}`);
    const rec = (await res.json()) as AzureRecognition;
    if (rec.RecognitionStatus !== "Success" && rec.RecognitionStatus !== "NoMatch" && rec.RecognitionStatus !== "InitialSilenceTimeout")
      throw new Error(`azure assessment status ${rec.RecognitionStatus}`);
    return mapAzureResult(req, rec, audio);
  }
}
