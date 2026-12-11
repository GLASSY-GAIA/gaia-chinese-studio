/**
 * "Ghibli piano collection" background music: played from a YouTube video through YouTube's
 * official IFrame player (nothing is downloaded or bundled). The 19 pieces are chapters of that one
 * video; their start times (seconds) are cumulative from the collection's running order, so
 * picking a piece seeks there and the current piece follows the playhead.
 */
export const GHIBLI_VIDEO_ID = "HGl75kurxok";
export const GHIBLI_MUSIC_ID = "ghibli_yt" as const;

export interface GhibliTrack {
  start: number;
  film: string;
  title: string;
}

export const GHIBLI_TRACKS: GhibliTrack[] = [
  { start: 0, film: "Kiki's Delivery Service", title: "Umi no Mieru Machi" },
  { start: 286, film: "Princess Mononoke", title: "Mononoke Hime" },
  { start: 386, film: "My Neighbor Totoro", title: "Kaze no Toori Michi" },
  { start: 713, film: "Porco Rosso", title: "Toki ni wa Mukashi no Hanashi wo" },
  { start: 1058, film: "Kiki's Delivery Service", title: "Yasashisa ni Tsutsumareta nara" },
  { start: 1381, film: "My Neighbor Totoro", title: "Tonari no Totoro" },
  { start: 1642, film: "Nausicaä of the Valley of the Wind", title: "Kaze no Tani no Naushika" },
  { start: 1930, film: "Castle in the Sky", title: "Kimi wo Nosete" },
  { start: 2259, film: "Spirited Away", title: "Inochi no Namae" },
  { start: 2608, film: "From Up on Poppy Hill", title: "Sayonara no Natsu" },
  { start: 2926, film: "Whisper of the Heart", title: "Take Me Home" },
  { start: 3266, film: "Kiki's Delivery Service", title: "Message by Rouge" },
  { start: 3555, film: "My Neighbor Totoro", title: "Stroll" },
  { start: 3841, film: "Tales from Earthsea", title: "Teru's Song" },
  { start: 4164, film: "The Secret World of Arrietty", title: "Arrietty's Song" },
  { start: 4451, film: "Ponyo", title: "Ponyo on the Cliff by the Sea" },
  { start: 4681, film: "Nausicaä of the Valley of the Wind", title: "Nausicaä Requiem" },
  { start: 4935, film: "Howl's Moving Castle", title: "The Promise of the World" },
  { start: 5264, film: "Spirited Away", title: "Reprise" },
];

/** Index of the piece playing at `seconds`. */
export function ghibliTrackAt(seconds: number): number {
  let i = 0;
  while (i + 1 < GHIBLI_TRACKS.length && GHIBLI_TRACKS[i + 1].start <= seconds + 0.5) i++;
  return i;
}
