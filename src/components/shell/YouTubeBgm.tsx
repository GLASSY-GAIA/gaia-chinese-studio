"use client";
import { STORAGE_NS as NS } from "@/config/storageNs";
import { L } from "@/i18n/messages";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { type Pos, type Size, useFloatingPosition } from "@/lib/hooks/useFloatingPosition";
import { useLayout } from "@/lib/state/layout";
import { chapterAt, type YtSoundtrack } from "@/lib/audio/bgm-catalog";
import { getBgmFile } from "@/lib/audio/bgm-custom";
import { DUCK_LEVEL, soundtrackFor, useAmbient } from "@/lib/state/ambient";
import type { YouTubeMedia } from "@/lib/video/youtube-player";
import { cx } from "../ui/primitives";
import { YouTubeFrame } from "../video/YouTubeFrame";

/**
 * Background music in a small floating mini player (228px wide, sharp corners) that starts in the
 * bottom-right corner, clear of the left navigation and its SPEAKING button, and can be dragged
 * anywhere by its ⋮⋮ header (position remembered in localStorage) or collapsed with —.
 *
 *   YouTube soundtracks (Ghibli piano, the reading soundtracks, the learner's link) play in
 *   YouTube's official IFrame player. YouTube's developer policies require that player to stay
 *   visible and at least 200 × 200 px, and forbid hidden / background players and playing the
 *   audio apart from the picture, so the frame stays in the card (collapsed: title bar + frame).
 *   YT_FRAME_VISIBLE is the single switch if that ever changes.
 *   The learner's own audio files are audio-only: no frame at all, and — collapses to a pill.
 *
 * The ambient store decides what plays; the card follows it: piece choice seeks, the current piece
 * follows the playhead, the collection loops, and the volume follows the music slider and glides
 * to 25% while Mandarin is spoken or recorded.
 */
const YT_FRAME_VISIBLE = true;
export const BGM_POS_KEY = `${NS}_bgm_pos`;
const BGM_COLLAPSED_KEY = `${NS}_bgm_collapsed`;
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


const fmt = (sec: number) => {
  const t = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};

/** Bottom-right of the main area, left of the dictionary rail (wide screens) and above the tab bar (phones). */
function defaultCorner(size: Size, view: Size): Pos {
  const layout = useLayout.getState();
  const rail = view.w >= 1024 ? (layout.rightCollapsed ? 40 : 272) : 0;
  const tabBar = view.w < 768 ? 64 : 0;
  return { x: view.w - size.w - 12 - rail, y: view.h - size.h - 12 - tabBar };
}

function useCollapsed(): [boolean, (v: boolean) => void] {
  const [collapsed, set] = useState(() => typeof window !== "undefined" && localStorage.getItem(BGM_COLLAPSED_KEY) === "1");
  const update = useCallback((v: boolean) => {
    set(v);
    try {
      localStorage.setItem(BGM_COLLAPSED_KEY, v ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, []);
  return [collapsed, update];
}

const btn = "press flex h-5 min-w-5 items-center justify-center rounded-md border-[1.5px] border-charcoal bg-paper px-0.5 text-[10.5px] leading-none text-charcoal hover:bg-lavender";
const transport = "press flex h-7 w-7 items-center justify-center rounded-md border-[1.5px] border-charcoal bg-paper text-[12px] leading-none text-charcoal hover:bg-lavender";

/** The floating shell: drag header (⋮⋮ · title · — · ×), an optional media slot, then the controls. */
function MiniPlayer({
  label,
  title,
  badge,
  playing,
  onToggle,
  onClose,
  closeLabel,
  collapsed,
  setCollapsed,
  media,
  mediaVisible,
  children,
}: {
  label: string;
  title: string;
  badge: string;
  playing: boolean;
  onToggle: () => void;
  onClose: () => void;
  closeLabel: string;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  /** The YouTube frame (rendered in both states, so the player never remounts). */
  media?: ReactNode;
  mediaVisible: boolean;
  children?: ReactNode;
}) {
  const panel = useRef<HTMLElement>(null);
  const { pos, dragging, handleProps } = useFloatingPosition(BGM_POS_KEY, panel, defaultCorner);
  const ducked = useAmbient((s) => s.ducked);
  const pill = collapsed && !mediaVisible;
  const style = pos ? { left: pos.x, top: pos.y } : { right: 12, bottom: 12, visibility: "hidden" as const };

  const grip = (
    <span aria-hidden className="select-none font-mono text-[11px] leading-none tracking-[-2px] text-charcoal/55">
      ⋮⋮
    </span>
  );
  const playBtn = (
    <button type="button" className={pill ? btn : transport} onClick={onToggle} aria-label={playing ? L("Tạm dừng nhạc", "Pause music") : L("Phát nhạc", "Play music")} data-testid="bgm-play">
      {playing ? "⏸" : "▶"}
    </button>
  );

  return (
    <aside
      ref={panel}
      style={style}
      className={cx(
        "fixed z-40 rounded-none border-[1.5px] border-[#37343A] bg-[color-mix(in_srgb,var(--accent-alt)_35%,#FFFDF9)] shadow-[2px_2px_0_var(--ink-shadow)]",
        pill ? "w-auto" : "w-[228px]",
        dragging && "shadow-[2.5px_2.5px_0_var(--ink-shadow)]",
      )}
      aria-label={`${L("Nhạc nền", "Background music")}: ${label}`}
      data-testid="youtube-bgm"
      data-collapsed={collapsed || undefined}
    >
      {pill ? (
        <div {...handleProps} className={cx("flex h-7 items-center gap-1.5 px-2", dragging ? "cursor-grabbing" : "cursor-grab")} data-testid="bgm-handle">
          {grip}
          {playBtn}
          <span className="font-pixel text-[9px] tracking-wide text-charcoal" data-testid="bgm-badge">
            ♪ {badge}
          </span>
          <button type="button" className={btn} onClick={() => setCollapsed(false)} aria-label={L("Mở rộng", "Expand")} data-testid="bgm-expand">
            □
          </button>
        </div>
      ) : (
        <div
          {...handleProps}
          className={cx("flex h-7 items-center gap-1.5 border-b-[1.5px] border-[#37343A] bg-lavender px-1.5", dragging ? "cursor-grabbing" : "cursor-grab")}
          data-testid="bgm-handle"
        >
          {grip}
          <span className="min-w-0 flex-1 truncate font-pixel text-[9px] tracking-wide text-charcoal" title={label}>
            ♪ {title}
            {badge ? ` · ${badge}` : ""}
          </span>
          {ducked && <span className="text-[9.5px]" title={L("Nhạc nhỏ lại khi đang nói", "Music lowered while speaking")}>🔉</span>}
          {collapsed && mediaVisible && playBtn}
          <button
            type="button"
            className={btn}
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? L("Mở rộng", "Expand") : L("Thu gọn", "Collapse")}
            data-testid={collapsed ? "bgm-expand" : "bgm-collapse"}
          >
            {collapsed ? "□" : "—"}
          </button>
          <button type="button" className={btn} onClick={onClose} aria-label={closeLabel} title={closeLabel} data-testid="bgm-close">
            ×
          </button>
        </div>
      )}
      {media}
      {!collapsed && children}
    </aside>
  );
}

/** The learner's own audio file: a looping <audio> element in an audio-only mini player. */
function FileBgm({ id }: { id: string }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [ready, setReady] = useState(false);
  const [missing, setMissing] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [clock, setClock] = useState({ at: 0, len: 0 });
  const [collapsed, setCollapsed] = useCollapsed();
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
      a.addEventListener("timeupdate", () => setClock((c) => (Math.floor(c.at) === Math.floor(a.currentTime) ? c : { at: a.currentTime, len: a.duration || 0 })));
      a.addEventListener("play", () => setPaused(false));
      a.addEventListener("pause", () => setPaused(true));
      void a.play().then(() => alive && setReady(true)).catch(() => alive && (setReady(true), setPaused(true)));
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
  if (missing)
    return (
      <p role="status" className="fixed bottom-3 right-3 z-40 rounded-none border-[1.5px] border-charcoal bg-paper px-2 py-1 text-[11px] shadow-[2px_2px_0_var(--ink-shadow)]">
        {L("Không tìm thấy tệp nhạc này trong trình duyệt. Hãy thêm lại.", "This music file isn't in the browser anymore. Please add it again.")}
      </p>
    );
  // × hides the card only: the music keeps playing (the music menu still controls it).
  if (hidden) return null;
  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) void a.play();
    else a.pause();
  };
  const name = L("Nhạc của bạn", "Your music");
  return (
    <MiniPlayer
      label={name}
      title={name}
      badge="1/1"
      playing={!paused}
      onToggle={toggle}
      onClose={() => setHidden(true)}
      closeLabel={L("Đóng (nhạc vẫn phát)", "Close (music keeps playing)")}
      collapsed={collapsed}
      setCollapsed={setCollapsed}
      mediaVisible={false}
    >
      <div className="flex items-center gap-1.5 p-2">
        <BigPlay playing={!paused} onToggle={toggle} />
        <span className="ml-auto font-mono text-[10.5px] tabular-nums text-charcoal/70" data-testid="bgm-clock">
          {fmt(clock.at)} / {fmt(clock.len)}
        </span>
      </div>
    </MiniPlayer>
  );
}

function BigPlay({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="press flex h-7 w-8 items-center justify-center rounded-md border-[1.5px] border-charcoal bg-accent text-[12px] leading-none text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-accent-hover"
      onClick={onToggle}
      aria-label={playing ? L("Tạm dừng nhạc", "Pause music") : L("Phát nhạc", "Play music")}
      data-testid="bgm-play-main"
    >
      {playing ? "⏸" : "▶"}
    </button>
  );
}

function BgmCard({ st }: { st: YtSoundtrack }) {
  const chapters = st.chapters;
  const n = chapters.length;
  const ytTrack = useAmbient((s) => s.mix.ytTrack ?? 0);
  const ytSeek = useAmbient((s) => s.ytSeek ?? 0);
  const setYtTrack = useAmbient((s) => s.setYtTrack);
  const togglePlay = useAmbient((s) => s.togglePlay);
  const media = useRef<YouTubeMedia | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [now, setNow] = useState(0);
  const [length, setLength] = useState(0);
  const [collapsed, setCollapsed] = useCollapsed();
  // The piece to start from is fixed at mount; later choices seek the live player.
  const [startAt] = useState(() => chapters[useAmbient.getState().mix.ytTrack ?? 0]?.start ?? 0);
  const userPaused = useRef(false);

  const onMedia = useCallback((m: YouTubeMedia | null) => {
    media.current = m;
    if (!m) return setReady(false);
    m.volume = 0;
    m.addEventListener("loadedmetadata", () => {
      setReady(true);
      setLength(Number.isFinite(m.duration) ? m.duration : 0);
      void m.play();
    });
    m.addEventListener("play", () => setPaused(false));
    m.addEventListener("timeupdate", () => {
      setNow((t) => (Math.floor(t) === Math.floor(m.currentTime) ? t : m.currentTime));
      if (Number.isFinite(m.duration)) setLength(m.duration);
      if (chapters.length) useAmbient.getState().noteYtTrack(chapterAt(chapters, m.currentTime));
    });
    m.addEventListener("pause", () => {
      // End of the collection: loop from the first piece (a pause the learner asked for stays paused).
      if (!userPaused.current && Number.isFinite(m.duration) && m.currentTime >= m.duration - 1.5) {
        m.currentTime = 0;
        void m.play();
        return;
      }
      setPaused(true);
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
    userPaused.current = false;
    void m.play();
  }, [ytSeek, ytTrack]);

  // Volume: the music slider, glided down to 25% while speech plays (220 ms) and back up (550 ms).
  useDuckedVolume(ready, (v) => {
    if (media.current) media.current.volume = v;
  });

  const toggle = () => {
    const m = media.current;
    if (!m) return;
    if (paused) {
      userPaused.current = false;
      void m.play();
    } else {
      userPaused.current = true;
      m.pause();
    }
  };
  const t = chapters[ytTrack];
  const chStart = t?.start ?? 0;
  const chEnd = chapters[ytTrack + 1]?.start ?? length;
  const elapsed = n ? now - chStart : now;
  const total = n ? Math.max(0, chEnd - chStart) : length;
  const badge = n > 1 ? `${ytTrack + 1}/${n}` : "";

  const frame = (
    <div
      className={
        YT_FRAME_VISIBLE
          ? "h-[200px] w-full border-b-[1.5px] border-[#37343A] bg-[#1C1A1E]"
          : "pointer-events-none fixed -left-[9999px] h-[1px] w-[1px] opacity-0"
      }
      data-testid="bgm-frame"
    >
      <YouTubeFrame videoId={st.videoId} start={startAt} onMedia={onMedia} title={st.title()} className="!aspect-auto h-full" />
    </div>
  );

  return (
    <MiniPlayer
      label={st.title()}
      title={st.short}
      badge={badge}
      playing={!paused}
      onToggle={toggle}
      onClose={() => void togglePlay()}
      closeLabel={L("Tắt nhạc nền", "Stop music")}
      collapsed={collapsed}
      setCollapsed={setCollapsed}
      media={frame}
      mediaVisible={YT_FRAME_VISIBLE}
    >
      <div className="space-y-1.5 p-2" data-testid="bgm-controls">
        <div className="flex items-center gap-1">
          {n > 1 && (
            <button type="button" className={transport} onClick={() => void setYtTrack((ytTrack + n - 1) % n)} aria-label={L("Bài trước", "Previous piece")} data-testid="bgm-prev">
              ⏮
            </button>
          )}
          <BigPlay playing={!paused} onToggle={toggle} />
          {n > 1 && (
            <button type="button" className={transport} onClick={() => void setYtTrack((ytTrack + 1) % n)} aria-label={L("Bài tiếp", "Next piece")} data-testid="bgm-next">
              ⏭
            </button>
          )}
          <span className="ml-auto font-mono text-[10.5px] tabular-nums text-charcoal/70" data-testid="bgm-clock">
            {fmt(elapsed)} / {fmt(total)}
          </span>
        </div>
        {n > 0 && (
          <select
            value={ytTrack}
            onChange={(e) => void setYtTrack(Number(e.target.value))}
            className="h-6 w-full min-w-0 rounded-none border-[1.5px] border-[#37343A] bg-paper px-1 text-[10.5px]"
            aria-label={L("Chọn bài", "Choose a piece")}
            title={t?.sub ? `${t.sub} · ${t.title}` : t?.title}
            data-testid="bgm-track"
          >
            {chapters.map((x, i) => (
              <option key={i} value={i}>
                {i + 1} · {x.title}
              </option>
            ))}
          </select>
        )}
      </div>
    </MiniPlayer>
  );
}
