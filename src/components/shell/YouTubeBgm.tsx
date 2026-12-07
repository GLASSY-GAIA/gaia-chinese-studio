"use client";
import { L } from "@/i18n/messages";
import { useCallback, useEffect, useRef, useState } from "react";
import { GHIBLI_MUSIC_ID, GHIBLI_TRACKS, GHIBLI_VIDEO_ID, ghibliTrackAt } from "@/lib/audio/ghibli-bgm";
import { DUCK_LEVEL, useAmbient } from "@/lib/state/ambient";
import type { YouTubeMedia } from "@/lib/video/youtube-player";
import { YouTubeFrame } from "../video/YouTubeFrame";

/**
 * Background music from the Ghibli piano collection on YouTube, played by YouTube's official
 * IFrame player in a small always-visible card (YouTube requires a visible player of at least
 * 200 × 200 px). The ambient store decides what plays; this card follows it: piece choice seeks,
 * the current piece follows the playhead, the collection loops, and the volume follows the music
 * slider and glides to 25% while Mandarin is spoken or recorded.
 */
const curve = (v: number) => Math.pow(Math.max(0, Math.min(100, v)) / 100, 1.6) * 100;

export function YouTubeBgm() {
  const music = useAmbient((s) => s.mix.music);
  const playing = useAmbient((s) => s.playing);
  if (music !== GHIBLI_MUSIC_ID || !playing) return null;
  return <BgmCard />;
}

function BgmCard() {
  const ytTrack = useAmbient((s) => s.mix.ytTrack ?? 0);
  const ytSeek = useAmbient((s) => s.ytSeek ?? 0);
  const volume = useAmbient((s) => s.mix.musicVolume);
  const ducked = useAmbient((s) => s.ducked);
  const setYtTrack = useAmbient((s) => s.setYtTrack);
  const togglePlay = useAmbient((s) => s.togglePlay);
  const media = useRef<YouTubeMedia | null>(null);
  const [ready, setReady] = useState(false);
  const [small, setSmall] = useState(false);
  // The piece to start from is fixed at mount; later choices seek the live player.
  const [startAt] = useState(() => GHIBLI_TRACKS[useAmbient.getState().mix.ytTrack ?? 0]?.start ?? 0);

  const onMedia = useCallback((m: YouTubeMedia | null) => {
    media.current = m;
    if (!m) return setReady(false);
    m.volume = 0;
    m.addEventListener("loadedmetadata", () => {
      setReady(true);
      void m.play();
    });
    m.addEventListener("timeupdate", () => useAmbient.getState().noteYtTrack(ghibliTrackAt(m.currentTime)));
    m.addEventListener("pause", () => {
      // End of the collection: loop from the first piece.
      if (Number.isFinite(m.duration) && m.currentTime >= m.duration - 1.5) {
        m.currentTime = 0;
        void m.play();
      }
    });
  }, []);

  // An explicit piece choice (even the same piece again) seeks there.
  const lastSeek = useRef(ytSeek);
  useEffect(() => {
    if (ytSeek === lastSeek.current) return;
    lastSeek.current = ytSeek;
    const m = media.current;
    if (!m) return;
    m.currentTime = GHIBLI_TRACKS[ytTrack]?.start ?? 0;
    void m.play();
  }, [ytSeek, ytTrack]);

  // Volume: the music slider, glided down to 25% while speech plays (220 ms) and back up (550 ms).
  const current = useRef(0);
  useEffect(() => {
    if (!ready) return;
    const target = curve(volume) * (ducked ? DUCK_LEVEL : 1);
    const from = current.current;
    const ms = ducked ? 220 : 550;
    const t0 = performance.now();
    const id = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      current.current = from + (target - from) * (ducked ? 1 - Math.pow(1 - k, 3) : k * k * (3 - 2 * k));
      if (media.current) media.current.volume = current.current;
      if (k >= 1) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [volume, ducked, ready]);

  const t = GHIBLI_TRACKS[ytTrack];
  return (
    <aside
      className="fixed bottom-3 left-3 z-40 w-[244px] border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]"
      aria-label={L("Nhạc nền Ghibli (YouTube)", "Ghibli background music (YouTube)")}
      data-testid="youtube-bgm"
    >
      <div className="flex items-center gap-1 border-b-[1.5px] border-charcoal bg-lavender px-1.5 py-1">
        <span className="font-pixel text-[9px] tracking-wide">♪ GHIBLI · {ytTrack + 1}/19</span>
        {ducked && <span className="ml-1 text-[10px]">🔉25%</span>}
        <span className="ml-auto flex gap-1">
          <button type="button" className="press rounded-md border-[1.5px] border-charcoal bg-paper px-1 text-[11px]" onClick={() => setSmall((v) => !v)} aria-label={small ? L("Mở rộng", "Expand") : L("Thu nhỏ", "Shrink")}>
            {small ? "▢" : "▁"}
          </button>
          <button type="button" className="press rounded-md border-[1.5px] border-charcoal bg-paper px-1 text-[11px]" onClick={() => void togglePlay()} aria-label={L("Tắt nhạc nền", "Stop music")}>
            ✕
          </button>
        </span>
      </div>
      {/* YouTube asks for a visible player of at least 200 × 200 px, so the picture never hides; shrinking only folds the piece list. */}
      <div className="h-[200px] w-[240px]">
        <YouTubeFrame videoId={GHIBLI_VIDEO_ID} start={startAt} onMedia={onMedia} title="Ghibli piano collection" className="!aspect-auto h-full" />
      </div>
      {!small && (
        <div className="space-y-1 border-t-[1.5px] border-charcoal p-1.5">
          <p className="truncate text-[11px] font-semibold" title={`${t?.film} · ${t?.title}`}>
            {t?.title}
          </p>
          <p className="truncate text-[10px] text-charcoal/60">{t?.film}</p>
          <div className="flex items-center gap-1">
            <button type="button" className="press rounded-md border-[1.5px] border-charcoal bg-paper px-1.5 text-[11px]" onClick={() => void setYtTrack((ytTrack + 18) % 19)} aria-label={L("Bài trước", "Previous piece")}>
              ⏮
            </button>
            <select
              value={ytTrack}
              onChange={(e) => void setYtTrack(Number(e.target.value))}
              className="h-6 min-w-0 flex-1 border-[1.5px] border-charcoal bg-paper text-[10.5px]"
              aria-label={L("Chọn bài", "Choose a piece")}
              data-testid="bgm-track"
            >
              {GHIBLI_TRACKS.map((x, i) => (
                <option key={i} value={i}>
                  {String(i + 1).padStart(2, "0")} · {x.title}
                </option>
              ))}
            </select>
            <button type="button" className="press rounded-md border-[1.5px] border-charcoal bg-paper px-1.5 text-[11px]" onClick={() => void setYtTrack((ytTrack + 1) % 19)} aria-label={L("Bài tiếp", "Next piece")}>
              ⏭
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
