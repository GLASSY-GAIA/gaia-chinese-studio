import { L } from "@/i18n/messages";
import { GHIBLI_MUSIC_ID, GHIBLI_TRACKS, GHIBLI_VIDEO_ID } from "./ghibli-bgm";

/*
 * Background music ("Nhạc nền"): YouTube soundtracks played by YouTube's official IFrame player
 * (nothing downloaded or bundled), each with chapters for the piece picker, plus the learner's
 * own YouTube links and audio files ("Nhạc của bạn").
 */

export interface Chapter {
  title: string;
  /** Start, seconds. */
  start: number;
  /** Second line in the picker (e.g. the film). */
  sub?: string;
}

export interface YtSoundtrack {
  id: string;
  videoId: string;
  title: () => string;
  /** Short label for the player card header. */
  short: string;
  chapters: Chapter[];
}

const ch = (rows: Array<[number, string]>): Chapter[] => rows.map(([start, title]) => ({ start, title }));

export const BUILTIN_SOUNDTRACKS: YtSoundtrack[] = [
  {
    id: GHIBLI_MUSIC_ID,
    videoId: GHIBLI_VIDEO_ID,
    title: () => L("Ghibli Piano · Nhạc nền thư giãn (19 bài)", "Ghibli Piano · Relaxing BGM (19 tracks)"),
    short: "GHIBLI",
    chapters: GHIBLI_TRACKS.map((t) => ({ start: t.start, title: t.title, sub: t.film })),
  },
  {
    id: "yt_moon",
    videoId: "Zu_pBbCwovA",
    title: () => L("Poems of the Moon · Piano huyền ảo (17 bài)", "Poems of the Moon · Fantasy Piano (17 tracks)"),
    short: "MOON PIANO",
    chapters: ch([[0, "Tale of a Starry Night"], [218, "Meaning"], [450, "Moon in the Water"], [701, "Memories of our Spring"], [931, "A Spring Fairytale"], [1209, "Spirit of the Night"], [1435, "Poem of the Moon"], [1654, "Hopeful"], [1913, "Dancing Light"], [2155, "First Rain in Spring"], [2332, "April Rain"], [2570, "Into the Wind"], [2765, "When The Rain Falls"], [3067, "Rain at Lake Yamanaka"], [3317, "A Promise in the Rain"], [3585, "Moonlight"], [3800, "Listen Again"]]),
  },
  {
    id: "yt_daydream",
    videoId: "OxqooRcaw8w",
    title: () => L("Daydream · Piano & dây đọc sách (15 bài)", "Daydream · Reading Piano & Strings (15 tracks)"),
    short: "DAYDREAM",
    chapters: ch([[0, "Daydreaming — Koshun Nakao"], [161, "Love Letters — Ophelia Wilde"], [236, "Her Aesthetic — Orpheus"], [388, "Träumerei — Schumann"], [563, "Les Deux Magots"], [772, "Sunlight — Andrea Vanzo"], [973, "Daydreaming — Henry Bentely"], [1111, "Beauty — Oscar Mallen"], [1227, "Reverie — Ophelia Wilde"], [1387, "Fall Asleep"], [1663, "Stay — Elia lo Monaco"], [1782, "Clair de Lune — Debussy"], [2087, "The Swan — Reimagined"], [2193, "Early Mornings"], [2343, "Two Birds — Eric Wilhelm"]]),
  },
  {
    id: "yt_quietnight",
    videoId: "EgJcriSSrMI",
    title: () => L("Quiet Night · Piano đọc đêm (14 bài)", "Quiet Night · Night Reading Piano (14 tracks)"),
    short: "QUIET NIGHT",
    chapters: ch([[0, "Moody Blue — James Malikey"], [128, "Moments in Time — Ory"], [219, "Blue Notes — Michael Yanis"], [300, "Magic Moments"], [374, "She's Love Personified"], [507, "Feels Like I'm Drowning"], [596, "Magical Violet"], [738, "Mirage"], [911, "Unspoken Words"], [1061, "Queen"], [1200, "Pulse"], [1421, "Waltz of the Stars"], [1515, "Dark Nights"], [1602, "Love Story"]]),
  },
  {
    id: "yt_musicbox",
    videoId: "8GLzz0m-c10",
    title: () => L("Hộp nhạc & Mưa nhẹ · Nhạc ru (19 bài)", "Music Box & Soft Rain · Lullabies (19 tracks)"),
    short: "MUSIC BOX",
    chapters: ch([[0, "Sweden"], [123, "Taswell"], [210, "Wet Hands"], [326, "Subwoofer Lullaby"], [414, "Haunt Muskie"], [503, "Equinoxe"], [594, "Dry Hands"], [659, "Minecraft"], [841, "Strad"], [960, "Infinite Amethyst"], [1108, "Living Mice"], [1304, "Mice on Venus"], [1421, "Biome Fest"], [1497, "Aria Math"], [1645, "Door"], [1759, "Moog City"], [1864, "Relic"], [1951, "Otherside"], [2062, "Looped"]]),
  },
  {
    id: "yt_paris",
    videoId: "mIK7heN1skI",
    title: () => L("Café Paris mùa xuân · Nhạc Pháp (17 bài)", "Paris Spring Café · French Instrumental (17 tracks)"),
    short: "PARIS CAFÉ",
    chapters: ch([[0, "Springtime Café"], [174, "Café by the Seine"], [322, "Strolling Through Paris"], [491, "Paris Demi Espresso"], [673, "Relaxing by the Seine"], [864, "Riverside Café"], [997, "Paris Terrace"], [1154, "Macaron Dreams"], [1288, "Sweet Mont Blanc"], [1467, "Parisian Woman"], [1622, "Parisian Gentleman"], [1785, "A French Japanese Garden"], [1938, "Waltz in High Heels"], [2073, "Morning Reading Hour"], [2169, "Spring Rain in Paris"], [2331, "At the Edge of Clear Memories"], [2493, "Keep Going"]]),
  },
  {
    id: "yt_guitar",
    videoId: "dby9Er6c2hc",
    title: () => L("Guitar lofi buổi tối · Thư giãn (8 bài)", "Evening Lofi Guitar · Wind-down (8 tracks)"),
    short: "LOFI GUITAR",
    chapters: ch([[0, "Good Night, My Friend"], [190, "Dim the Lights"], [295, "Settle In"], [479, "Hush Now"], [634, "You're Not Alone Tonight"], [796, "Let It All Go"], [1034, "While You Sleep"], [1163, "See You in the Morning"]]),
  },
];

/** Index of the chapter playing at `seconds`. */
export function chapterAt(chapters: Chapter[], seconds: number): number {
  let i = 0;
  while (i + 1 < chapters.length && chapters[i + 1].start <= seconds + 0.5) i++;
  return i;
}

/**
 * Chapters from a video description: lines like "00:00 Track", "1:02:03 - Track", "Track 12:34".
 * Needs at least two, starting near 0, in increasing order (YouTube's own chapter rule).
 */
export function parseChapters(description: string): Chapter[] {
  const out: Chapter[] = [];
  for (const raw of description.split(/\r?\n/)) {
    const line = raw.trim();
    const m = line.match(/(?:^|\s|\[|\()((?:\d{1,2}:)?\d{1,2}:\d{2})(?:\]|\))?/);
    if (!m) continue;
    const parts = m[1].split(":").map(Number);
    const start = parts.length === 3 ? parts[0] * 3600 + parts[1] * 60 + parts[2] : parts[0] * 60 + parts[1];
    const title = line
      .replace(m[0], " ")
      .replace(/^[\s\-–—:|.)\]•·]+|[\s\-–—:|(\[•·]+$/g, "")
      .replace(/^\d+[.)]\s*/, "")
      .trim();
    if (out.length && start <= out[out.length - 1].start) continue;
    out.push({ start, title: title || `#${out.length + 1}` });
  }
  return out.length >= 2 && out[0].start <= 5 ? out : [];
}

/** YouTube video id from a watch / youtu.be / shorts / embed link (or a bare id). */
export function youTubeId(url: string): string | null {
  const s = url.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/|music\.youtube\.com\/watch\?(?:.*&)?v=)([\w-]{11})/);
  return m ? m[1] : null;
}
