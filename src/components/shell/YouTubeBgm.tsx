"use client";
import { L } from "@/i18n/messages";
import { useCallback, useEffect, useRef, useState } from "react";
import { chapterAt, type YtSoundtrack } from "@/lib/audio/bgm-catalog";
import { getBgmFile } from "@/lib/audio/bgm-custom";
import { DUCK_LEVEL, soundtrackFor, useAmbient } from "@/lib/state/ambient";
import type { YouTubeMedia } from "@/lib/video/youtube-player";
import { YouTubeFrame } from "../video/YouTubeFrame";

/**
 * Background music from a YouTube soundtrack (Ghibli piano, the reading soundtracks or the learner's link), played by YouTube's official
 * IFrame player in a small always-visible card (YouTube requires a visible player of at least
 * 200 × 200 px). The ambient store decides what plays; this card follows it: piece choice seeks,
 * the current piece follows the playhead, the collection loops, and the volume follows the music
 * slider and glides to 25% while Mandarin is spoken or recorded.
 */
const curve = (v: number) => Math.pow(Math.max(0, Math.min(100, v)) / 100, 1.6) * 100;

export function YouTubeBgm() {
  const music = useAmbient((s) => s.mix.music);
  const playing = useAmbient((s) => s.playing);
  const customYt = useAmbient((s) => s.customYt);
  const st = soundtrackFor(music, customYt);
  if (!playing) return null;
  if (music?.startsWith("mp3:")) return <FileBgm key={music} id={music} />;
  if (!st) return null;
  // A new soundtrack mounts a fresh player.
  return <BgmCard key={st.id} st={st} />;
}

/** Glides `apply(volume 0–100)` to the music slider level, ducked to 25% while Mandarin plays. */
function useDuckedVolume(ready: boolean, apply: (v: number) => void) {
  const volume = useAmbient((s) => s.mix.musicVolume);
  const ducked = useAmbient((s) => s.ducked);
  const current = useRef(0);
  const applyRef = useRef(apply);
  applyRef.current = apply;
  useEffect(() => {
    if (!ready) return;
    const target = curve(volume) * (ducked ? DUCK_LEVEL : 1);
    const from = current.current;
    const ms = ducked ? 220 : 550;
    const t0 = performance.now();
    const id = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      current.current = from + (target - from) * (ducked ? 1 - Math.pow(1 - k, 3) : k * k * (3 - 2 * k));
      applyRef.current(current.current);
      if (k >= 1) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [volume, ducked, ready]);
}

/** The learner's own audio file: a looping <audio> element (no card, no chapters). */
function FileBgm({ id }: { id: string }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [ready, setReady] = useState(false);
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    let url: string | null = null;
    let alive = true;
    void getBgmFile(id).then((blob) => {
      if (!alive) return;
      if (!blob) return setMissing(true);
      url = URL.createObjectURL(blob);
      const a = new Audio(url);
      a.loop = true;
      a.volume = 0;
      audio.current = a;
      void a.play().then(() => alive && setReady(true)).catch(() => alive && setReady(true));
    });
    return () => {
      alive = false;
      audio.current?.pause();
      audio.current = null;
      if (url) URL.revokeObjectURL(url);
    };
  }, [id]);
  useDuckedVolume(ready, (v) => {
    if (audio.current) audio.current.volume = Math.max(0, Math.min(1, v / 100));
  });
  if (!missing) return null;
  return (
    <p role="status" className="fixed bottom-3 left-3 z-40 border-[1.5px] border-charcoal bg-paper px-2 py-1 text-[11px] shadow-[3px_3px_0_#37343A]">
      {L("Không tìm thấy tệp nhạc này trong trình duyệt. Hãy thêm lại.", "This music file isn't in the browser anymore. Please add it again.")}
    </p>
  );
}

function BgmCard({ st }: { st: YtSoundtrack }) {
  const chapters = st.chapters;
  const n = chapters.length;
  const ytTrack = useAmbient((s) => s.mix.ytTrack ?? 0);
  const ytSeek = useAmbient((s) => s.ytSeek ?? 0);
  const ducked = useAmbient((s) => s.ducked);
  const setYtTrack = useAmbient((s) => s.setYtTrack);
  const togglePlay = useAmbient((s) => s.togglePlay);
  const media = useRef<YouTubeMedia | null>(null);
  const [ready, setReady] = useState(false);
  const [small, setSmall] = useState(false);
  // The piece to start from is fixed at mount; later choices seek the live player.
  const [startAt] = useState(() => chapters[useAmbient.getState().mix.ytTrack ?? 0]?.start ?? 0);

  const onMedia = useCallback((m: YouTubeMedia | null) => {
    media.current = m;
    if (!m) return setReady(false);
    m.volume = 0;
    m.addEventListener("loadedmetadata", () => {
      setReady(true);
      void m.play();
    });
    m.addEventListener("timeupdate", () => {
      if (chapters.length) useAmbient.getState().noteYtTrack(chapterAt(chapters, m.currentTime));
    });
    m.addEventListener("pause", () => {
      // End of the collection: loop from the first piece.
      if (Number.isFinite(m.duration) && m.currentTime >= m.duration - 1.5) {
        m.currentTime = 0;
        void m.play();
      }
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // An explicit piece choice (even the same piece again) seeks there.
  const lastSeek = useRef(ytSeek);
  useEffect(() => {
    if (ytSeek === lastSeek.current) return;
    lastSeek.current = ytSeek;
    const m = media.current;
    if (!m) return;
    m.currentTime = chapters[ytTrack]?.start ?? 0;
    void m.play();
  }, [ytSeek, ytTrack]);

  // Volume: the music slider, glided down to 25% while speech plays (220 ms) and back up (550 ms).
  useDuckedVolume(ready, (v) => {
    if (media.current) media.current.volume = v;
  });

  const t = chapters[ytTrack];
  return (
    <aside
      className="fixed bottom-3 left-3 z-40 w-[244px] border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]"
      aria-label={`${L("Nhạc nền", "Background music")}: ${st.title()}`}
      data-testid="youtube-bgm"
    >
      <div className="flex items-center gap-1 border-b-[1.5px] border-charcoal bg-lavender px-1.5 py-1">
        <span className="min-w-0 truncate font-pixel text-[9px] tracking-wide">♪ {st.short}{n > 1 ? ` · ${ytTrack + 1}/${n}` : ""}</span>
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
        <YouTubeFrame videoId={st.videoId} start={startAt} onMedia={onMedia} title={st.title()} className="!aspect-auto h-full" />
      </div>
      {!small && n > 0 && (
        <div className="space-y-1 border-t-[1.5px] border-charcoal p-1.5">
          <p className="truncate text-[11px] font-semibold" title={t?.sub ? `${t.sub} · ${t.title}` : t?.title}>
            {t?.title}
          </p>
          {t?.sub && <p className="truncate text-[10px] text-charcoal/60">{t.sub}</p>}
          <div className="flex items-center gap-1">
            <button type="button" className="press rounded-md border-[1.5px] border-charcoal bg-paper px-1.5 text-[11px]" onClick={() => void setYtTrack((ytTrack + n - 1) % n)} aria-label={L("Bài trước", "Previous piece")}>
              ⏮
            </button>
            <select
              value={ytTrack}
              onChange={(e) => void setYtTrack(Number(e.target.value))}
              className="h-6 min-w-0 flex-1 border-[1.5px] border-charcoal bg-paper text-[10.5px]"
              aria-label={L("Chọn bài", "Choose a piece")}
              data-testid="bgm-track"
            >
              {chapters.map((x, i) => (
                <option key={i} value={i}>
                  {String(i + 1).padStart(2, "0")} · {x.title}
                </option>
              ))}
            </select>
            <button type="button" className="press rounded-md border-[1.5px] border-charcoal bg-paper px-1.5 text-[11px]" onClick={() => void setYtTrack((ytTrack + 1) % n)} aria-label={L("Bài tiếp", "Next piece")}>
              ⏭
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
