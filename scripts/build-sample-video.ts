/**
 * Builds the VIDEO pane's sample (public/samples/video/gaia-cafe.*): an original short scene with
 * Chinese + Vietnamese SRT tracks. Run: npx -y tsx scripts/build-sample-video.ts (needs ffmpeg).
 *
 * The soundtrack is the offline mock TTS ("hummed prosody": each syllable's pitch follows its
 * Mandarin tone), placed at the subtitle times. It demonstrates sync, A–B, auto-pause and clipping;
 * learners bring their own videos for real speech.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { splitSentences } from "../src/lib/nlp/text";
import { MockTTSProvider } from "../src/lib/providers/tts/mock";
import { SAMPLE_TEXT } from "../src/lib/samples";

const VI = [
  "Khi trời mưa, tôi thích đến quán cà phê nhỏ cạnh trường.",
  "Ở đó rất yên tĩnh, tiếng mưa ngoài cửa sổ khiến người ta thấy thư thái.",
  "Tôi thường gọi một ly latte nóng, rồi mở một cuốn tiểu thuyết tiếng Trung.",
  "Tuy có nhiều từ mới, nhưng tôi sẽ chậm rãi tra từ điển, đọc từng chữ một.",
  "Ông chủ là một người rất thân thiện.",
  "Ông ấy biết tôi đang học tiếng Trung, nên lần nào cũng nói chuyện với tôi bằng câu đơn giản.",
];

const OUT = path.join("public", "samples", "video");
const RATE = 22050;
const LEAD_MS = 1000;
const GAP_MS = 900;

function pcmOf(wav: Uint8Array): Int16Array {
  const dv = new DataView(wav.buffer, wav.byteOffset, wav.byteLength);
  let p = 12;
  while (p < wav.byteLength - 8) {
    const id = String.fromCharCode(wav[p], wav[p + 1], wav[p + 2], wav[p + 3]);
    const size = dv.getUint32(p + 4, true);
    if (id === "data") return new Int16Array(wav.buffer.slice(wav.byteOffset + p + 8, wav.byteOffset + p + 8 + size));
    p += 8 + size;
  }
  throw new Error("no data chunk");
}

function srtTime(ms: number) {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = Math.floor(ms % 1000);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(r).padStart(3, "0")}`;
}

async function main() {
  const lines = splitSentences(SAMPLE_TEXT).slice(0, VI.length).map((s) => s.text);
  const tts = new MockTTSProvider();
  const clips: Int16Array[] = [];
  for (const text of lines) {
    const r = await tts.synthesize({ text, voice: { personality: "f_storyteller", speed: 0.95, emotion: "soothing", style: "audiobook" } });
    clips.push(pcmOf(new Uint8Array(r.audio)));
  }
  const cues: Array<{ start: number; end: number }> = [];
  let t = LEAD_MS;
  for (const c of clips) {
    const dur = Math.round((c.length / RATE) * 1000);
    cues.push({ start: t, end: t + dur });
    t += dur + GAP_MS;
  }
  const totalMs = t + 600;
  const pcm = new Int16Array(Math.ceil((totalMs / 1000) * RATE));
  clips.forEach((c, i) => pcm.set(c, Math.round((cues[i].start / 1000) * RATE)));

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "gaia-sample-"));
  const raw = path.join(tmp, "voice.raw");
  fs.writeFileSync(raw, Buffer.from(pcm.buffer));

  const srt = (texts: string[]) => texts.map((x, i) => `${i + 1}\n${srtTime(cues[i].start)} --> ${srtTime(cues[i].end)}\n${x}\n`).join("\n");
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "gaia-cafe.zh.srt"), srt(lines));
  fs.writeFileSync(path.join(OUT, "gaia-cafe.vi.srt"), srt(VI));

  // An original cozy café-window scene drawn with ffmpeg primitives (palette = app tokens).
  const rain = Array.from({ length: 14 }, (_, i) => {
    const x = 196 + ((i * 53) % 250);
    const speed = 70 + ((i * 37) % 50);
    const off = (i * 41) % 170;
    return `drawbox=x=${x}:y='64+mod(t*${speed}+${off}\\,170)':w=3:h=10:color=0xA99AD6:t=fill`;
  }).join(",");
  const filter = [
    "drawbox=x=0:y=286:w=640:h=74:color=0xC9DCC5:t=fill",
    "drawbox=x=0:y=286:w=640:h=3:color=0x37343A:t=fill",
    "drawbox=x=176:y=40:w=288:h=210:color=0x37343A:t=fill",
    "drawbox=x=180:y=44:w=280:h=202:color=0xDDD5F1:t=fill",
    "drawbox=x=180:y=44:w=280:h=22:color=0xF5D5DD:t=fill",
    "drawbox=x=180:y=66:w=280:h=2:color=0x37343A:t=fill",
    rain,
    "drawbox=x=318:y=68:w=4:h=178:color=0x37343A:t=fill",
    "drawbox=x=180:y=154:w=280:h=4:color=0x37343A:t=fill",
    // coffee cup on the sill, steam puffs bobbing
    "drawbox=x=286:y=256:w=44:h=30:color=0x37343A:t=fill",
    "drawbox=x=290:y=260:w=36:h=22:color=0xFFFDF8:t=fill",
    "drawbox=x=330:y=264:w=8:h=12:color=0x37343A:t=fill",
    "drawbox=x=298:y='236-mod(t*12\\,18)':w=6:h=6:color=0xD77992:t=fill",
    "drawbox=x=312:y='242-mod(t*12+9\\,18)':w=6:h=6:color=0xD77992:t=fill",
  ].join(",");
  execFileSync("ffmpeg", [
    "-y", "-loglevel", "error",
    "-f", "lavfi", "-i", `color=c=0xFFF9F1:s=640x360:r=15:d=${(totalMs / 1000).toFixed(2)}`,
    "-f", "s16le", "-ar", String(RATE), "-ac", "1", "-i", raw,
    "-vf", filter,
    "-c:v", "libx264", "-preset", "slow", "-crf", "30", "-pix_fmt", "yuv420p", "-g", "30",
    "-c:a", "aac", "-b:a", "48k", "-shortest", "-movflags", "+faststart",
    path.join(OUT, "gaia-cafe.mp4"),
  ]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`sample: ${lines.length} lines, ${(totalMs / 1000).toFixed(1)} s →`, OUT);
}

void main();
