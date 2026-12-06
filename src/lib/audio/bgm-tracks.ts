import type { BgmTrack, BgmTrackId } from "../types/domain";

/**
 * Track list for the single-file background music slicer. The app ships NO music file: the learner
 * loads their own MP3 ("📂 Tải file nhạc MP3") or drops it at public/audio/bgm.mp3 locally.
 * These timestamps match the "Piano Ghibli Collection" compilation the learner uses; they can be
 * edited in the BGM settings (one "h:mm:ss Title" per line).
 */
export const DEFAULT_BGM_TRACKS: BgmTrack[] = [
  { startSec: 0, title: "Kiki's Delivery Service – Umi no Mieru Machi" },
  { startSec: 286, title: "Princess Mononoke – Mononoke Hime" },
  { startSec: 386, title: "My Neighbor Totoro – Kaze no Toori Michi" },
  { startSec: 713, title: "Porco Rosso – Toki ni wa Mukashi no Hanashi wo" },
  { startSec: 1058, title: "Kiki's Delivery Service – Yasashisa ni Tsutsumareta nara" },
  { startSec: 1381, title: "My Neighbor Totoro – Tonari no Totoro" },
  { startSec: 1642, title: "Nausicaä of the Valley of the Wind – Kaze no Tani no Naushika" },
  { startSec: 1930, title: "Laputa: Castle in the Sky – Kimi wo Nosete" },
  { startSec: 2259, title: "Spirited Away – Inochi no Namae" },
  { startSec: 2608, title: "From Up on Poppy Hill – Sayonara no Natsu - Kokuriko-zaka kara" },
  { startSec: 2926, title: "Whisper of the Heart – Take Me Home" },
  { startSec: 3266, title: "Kiki's Delivery Service – Message By Rouge" },
  { startSec: 3555, title: "My Neighbor Totoro – Stroll" },
  { startSec: 3841, title: "Tales from Earthsea – Teru's Song" },
  { startSec: 4164, title: "The Secret World of Arrietty – Arrietty's Song" },
  { startSec: 4451, title: "Ponyo – Ponyo on the Cliff by the Sea" },
  { startSec: 4681, title: "Nausicaä of the Valley of the Wind – Nausicaa Requiem" },
  { startSec: 4935, title: "Howl's Moving Castle – The Promise of the World" },
  { startSec: 5264, title: "Spirited Away – Reprise" },
];

/** Where a learner may place their own copy for auto-loading (gitignored; never deployed). */
/** Files a developer may drop into public/audio/ (both gitignored): the first one found is auto-loaded. */
/** Long BGM files found in public/audio at build time (see next.config.ts); empty when none. */
export const BGM_AUTO_URLS: string[] = (process.env.NEXT_PUBLIC_BGM_AUTO ?? "").split(",").filter(Boolean);

export const bgmId = (i: number): BgmTrackId => `bgm:${i}`;
export const bgmIndex = (id: string | null | undefined): number | null => {
  const m = id ? /^bgm:(\d+)$/.exec(id) : null;
  return m ? Number(m[1]) : null;
};

/** [start, end) of track i; the last one ends at the file's duration. */
export function trackBounds(tracks: BgmTrack[], i: number, duration: number): { start: number; end: number } {
  const start = tracks[i]?.startSec ?? 0;
  const next = tracks[i + 1]?.startSec;
  const end = next !== undefined && next > start ? next : Number.isFinite(duration) && duration > 0 ? duration : Infinity;
  return { start, end };
}

export function formatTimestamp(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h}:${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

/** "1:04:01" / "04:46" / "286" / "286s" → seconds. */
export function parseTimestamp(t: string): number | null {
  const v = t.trim().replace(/s$/i, "");
  if (/^\d+(\.\d+)?$/.test(v)) return Number(v);
  const parts = v.split(":");
  if (parts.length < 2 || parts.length > 3 || parts.some((p) => !/^\d{1,2}$/.test(p) && !/^\d+$/.test(p))) return null;
  const n = parts.map(Number);
  return n.length === 3 ? n[0] * 3600 + n[1] * 60 + n[2] : n[0] * 60 + n[1];
}

export function tracksToText(tracks: BgmTrack[]): string {
  return tracks.map((t) => `${formatTimestamp(t.startSec)} ${t.title}`).join("\n");
}

/**
 * Parses pasted timestamps, one track per line: "0:04:46 Title", "0:04:46 — Title", "1. 0:04:46 - Title"
 * or "Title 0:04:46". Lines without a timestamp are reported. Result is sorted by start.
 */
export function parseTrackList(text: string): { tracks: BgmTrack[]; errors: number[] } {
  const tracks: BgmTrack[] = [];
  const errors: number[] = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim();
    if (!line) return;
    const m = /(\d{1,2}:\d{2}(?::\d{2})?|\b\d+s\b)/.exec(line);
    const sec = m ? parseTimestamp(m[1]) : null;
    if (sec === null || !m) {
      errors.push(i + 1);
      return;
    }
    const title =
      (line.slice(0, m.index) + " " + line.slice(m.index + m[0].length))
        .replace(/^\s*\d+[.)]\s*/, "")
        .replace(/\(\s*\d+s\s*\)/, "")
        .replace(/^[\s—–\-:|·]+|[\s—–\-:|·]+$/g, "")
        .trim() || `Bài ${tracks.length + 1}`;
    tracks.push({ startSec: sec, title });
  });
  tracks.sort((a, b) => a.startSec - b.startSec);
  return { tracks, errors };
}

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/**
 * Matches picked files to the track list: a leading number ("01 - …", "7.", "Track 12") wins, then
 * the title appearing in the file name, then the remaining files in name order fill the remaining
 * tracks. Returns [fileIndex, trackIndex] pairs.
 */
export function matchTrackFiles(names: string[], tracks: BgmTrack[]): Array<[number, number]> {
  const taken = new Set<number>();
  const out: Array<[number, number]> = [];
  const left: number[] = [];
  names.forEach((name, fi) => {
    const m = /^\D{0,8}?(\d{1,2})(?!\d)/.exec(name.replace(/^.*[\\/]/, ""));
    const n = m ? Number(m[1]) - 1 : -1;
    if (n >= 0 && n < tracks.length && !taken.has(n)) {
      taken.add(n);
      out.push([fi, n]);
    } else left.push(fi);
  });
  const rest: number[] = [];
  for (const fi of left) {
    const fn = norm(names[fi]);
    const ti = tracks.findIndex((t, i) => !taken.has(i) && (fn.includes(norm(t.title)) || fn.includes(norm(t.title.split(/\s[-–—]\s/).pop() ?? ""))));
    if (ti >= 0) {
      taken.add(ti);
      out.push([fi, ti]);
    } else rest.push(fi);
  }
  rest.sort((a, b) => names[a].localeCompare(names[b], undefined, { numeric: true }));
  for (const fi of rest) {
    const ti = tracks.findIndex((_, i) => !taken.has(i));
    if (ti < 0) break;
    taken.add(ti);
    out.push([fi, ti]);
  }
  return out.sort((a, b) => a[1] - b[1]);
}
