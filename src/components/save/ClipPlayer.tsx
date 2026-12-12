"use client";
import { L } from "@/i18n/messages";
import Link from "next/link";
import { type RefObject, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { WORD_AUDIO_EVENT } from "@/lib/state/wordAutoplay";
import type { MediaLike } from "@/lib/video/youtube-player";
import { YouTubeFrame } from "../video/YouTubeFrame";
import { BilibiliFrame } from "../video/BilibiliFrame";
import { useRecorder } from "@/lib/state/recorder";
import { getRepository } from "@/lib/storage/repository";
import { PixelIcon } from "../ui/PixelIcon";
import { cx } from "../ui/primitives";

const LEAD_MS = 80;

/**
 * Embedded cut-scene player for a saved clip: the source video (from this device's storage), parked
 * at the clip start, playing only clipStart → clipEnd and resetting to the start at the end.
 * The source loads when the card scrolls near the viewport. If the video is no longer on this
 * device, the saved thumbnail is shown with a note to load the original again.
 */
export interface ClipHandle {
  /** Play the clip from its start (no-op until the video is loaded). */
  replay(): void;
  stop(): void;
}

export function ClipPlayer({
  contentId,
  startMs,
  endMs,
  thumbnail,
  title,
  autoPlay = false,
  handle,
  className,
  youtubeVideoId,
  bilibili,
  frame,
}: {
  /** The scene at the clip (saved snippet frame); shown over the player until the clip is played. */
  frame?: string | null;
  /** Set for a clip saved from a YouTube video: it plays start → end in the IFrame player. */
  youtubeVideoId?: string | null;
  /** Set for a clip saved from a Bilibili video: it plays start → end in Bilibili's embed player. */
  bilibili?: { bvid: string; cid: number | null; page: number | null } | null;
  contentId: string;
  startMs: number;
  endMs: number;
  thumbnail: string | null;
  title: string;
  /** Play the segment as soon as it is ready (LUYỆN NÓI cards). */
  autoPlay?: boolean;
  handle?: RefObject<ClipHandle | null>;
  className?: string;
}) {
  if (bilibili?.bvid)
    return <LinkClip source={{ kind: "bilibili", ...bilibili }} startMs={startMs} endMs={endMs} thumbnail={thumbnail} frame={frame} title={title} autoPlay={autoPlay} handle={handle} className={className} />;
  if (youtubeVideoId)
    return <LinkClip source={{ kind: "youtube", videoId: youtubeVideoId }} startMs={startMs} endMs={endMs} thumbnail={thumbnail} frame={frame} title={title} autoPlay={autoPlay} handle={handle} className={className} />;
  return <FileClip contentId={contentId} startMs={startMs} endMs={endMs} thumbnail={frame || thumbnail} title={title} autoPlay={autoPlay} handle={handle} className={className} />;
}

interface ClipProps {
  startMs: number;
  endMs: number;
  thumbnail: string | null;
  title: string;
  autoPlay: boolean;
  handle?: RefObject<ClipHandle | null>;
  className?: string;
}

type LinkSource = { kind: "youtube"; videoId: string } | { kind: "bilibili"; bvid: string; cid: number | null; page: number | null };

/** A YouTube / Bilibili clip: the site's player parked at the clip start, stopping (and re-parking) at the end. */
function LinkClip({ source, startMs, endMs, thumbnail, frame, title, autoPlay, handle, className }: ClipProps & { source: LinkSource; frame?: string | null }) {
  const [started, setStarted] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const media = useRef<MediaLike | null>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const start = Math.max(0, startMs - LEAD_MS) / 1000;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playFromStart = () => {
    const m = media.current;
    if (!m) return;
    m.currentTime = start;
    void m.play();
  };
  const stop = () => {
    const m = media.current;
    if (!m) return;
    m.pause();
    m.currentTime = start;
  };
  useImperativeHandle(handle, () => ({ replay: playFromStart, stop }));
  useEffect(
    () =>
      useRecorder.subscribe((s, p) => {
        if (s.recording && !p.recording) media.current?.pause();
      }),
    [],
  );
  // A word picked for the dictionary is said on its own: the clip pauses for it.
  useEffect(() => {
    const onWord = () => media.current?.pause();
    window.addEventListener(WORD_AUDIO_EVENT, onWord);
    return () => window.removeEventListener(WORD_AUDIO_EVENT, onWord);
  }, []);

  const onMedia = useCallback(
    (m: (MediaLike & EventTarget) | null) => {
      media.current = m;
      if (!m) return;
      m.addEventListener("play", () => {
        setPlaying(true);
        setStarted(true);
      });
      m.addEventListener("pause", () => setPlaying(false));
      m.addEventListener("timeupdate", () => {
        if (m.currentTime * 1000 >= endMs + 150) {
          m.pause();
          m.currentTime = start;
          // The saved scene covers the site's paused frame (and its pause screen) again.
          setStarted(false);
        }
      });
      m.addEventListener("loadedmetadata", () => {
        if (autoPlay && !useRecorder.getState().recording) playFromStart();
      });
    },
    [endMs, start, autoPlay], // eslint-disable-line react-hooks/exhaustive-deps
  );

  return (
    <div ref={box} className={cx("group/clip relative aspect-video w-full overflow-hidden border-[1.5px] border-charcoal bg-charcoal", className)} data-clip-source={source.kind}>
      {near && source.kind === "bilibili" ? (
        <BilibiliFrame bvid={source.bvid} cid={source.cid} page={source.page} start={start} onMedia={onMedia} title={title} showLink={false} className="absolute inset-0 !aspect-auto h-full" />
      ) : near && source.kind === "youtube" ? (
        <YouTubeFrame videoId={source.videoId} start={start} onMedia={onMedia} title={title} clean className="absolute inset-0 !aspect-auto h-full" />
      ) : thumbnail ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={thumbnail} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover opacity-80" />
      ) : null}
      {/* The scene at this clip covers the site's own cover + play button until the clip is played. */}
      {near && frame && !started && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={frame} alt="" onClick={playFromStart} className="absolute inset-0 h-full w-full cursor-pointer object-cover" data-testid="snippet-frame" />
      )}
      {!near && frame && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={frame} alt="" className="absolute inset-0 h-full w-full object-cover" data-testid="snippet-frame" />
      )}
      {/*
        Click shield over the site's player: hovering never wakes YouTube's own bars, its pause screen
        links can't be clicked, and a click anywhere toggles the clip.
      */}
      {near && (
        <div
          aria-hidden
          onClick={() => (playing ? media.current?.pause() : started && (media.current?.currentTime ?? 0) * 1000 < endMs ? void media.current?.play() : playFromStart())}
          className="absolute inset-0 z-10 cursor-pointer bg-transparent"
          data-testid="clip-shield"
        />
      )}
      {near && playing && (
        <button
          type="button"
          onClick={() => media.current?.pause()}
          aria-label={L("Tạm dừng clip", "Pause clip")}
          className="press absolute left-1/2 top-1/2 z-20 flex h-[35px] w-[35px] -translate-x-1/2 -translate-y-1/2 scale-80 items-center justify-center rounded-full border-2 border-charcoal bg-cream opacity-0 shadow-[1.5px_1.5px_0_var(--ink-shadow)] transition-opacity group-hover/clip:opacity-50 hover:opacity-85! focus-visible:opacity-85"
          data-testid="clip-pause"
        >
          <PixelIcon name="pause" size={16} />
        </button>
      )}
      {near && !playing && <PlayOverlay onClick={() => (started && (media.current?.currentTime ?? 0) * 1000 < endMs ? void media.current?.play() : playFromStart())} />}
    </div>
  );
}

function FileClip({ contentId, startMs, endMs, thumbnail, title, autoPlay, handle, className }: ClipProps & { contentId: string }) {
  const box = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [src, setSrc] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    let alive = true;
    let release: (() => void) | undefined;
    void (async () => {
      const repo = getRepository();
      const item = await repo.getContent(contentId).catch(() => undefined);
      const m = item ? await repo.mediaSource(item).catch(() => null) : null;
      if (!alive) return m?.release();
      if (!m) setMissing(true);
      else {
        release = m.release;
        setSrc(m.url);
      }
    })();
    return () => {
      alive = false;
      release?.();
    };
  }, [near, contentId]);

  const start = Math.max(0, startMs - LEAD_MS) / 1000;
  const playFromStart = async () => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = start;
    try {
      await v.play();
    } catch {
      /* autoplay blocked: the play overlay stays */
    }
  };
  const stop = () => {
    const v = ref.current;
    if (!v) return;
    v.pause();
    v.currentTime = start;
  };
  useImperativeHandle(handle, () => ({ replay: () => void playFromStart(), stop }));
  // The microphone never records over the clip.
  useEffect(
    () =>
      useRecorder.subscribe((s, p) => {
        if (s.recording && !p.recording) ref.current?.pause();
      }),
    [],
  );
  useEffect(() => {
    const onWord = () => ref.current?.pause();
    window.addEventListener(WORD_AUDIO_EVENT, onWord);
    return () => window.removeEventListener(WORD_AUDIO_EVENT, onWord);
  }, []);
  const park = () => {
    const v = ref.current;
    if (v && Math.abs(v.currentTime - start) > 0.05) v.currentTime = start;
  };
  const toggle = async () => {
    const v = ref.current;
    if (!v) return;
    if (!v.paused) return v.pause();
    if (v.currentTime * 1000 >= endMs || v.currentTime < start - 0.2) v.currentTime = start;
    try {
      await v.play();
    } catch {
      /* needs a gesture: the click is one */
    }
  };
  const onTime = () => {
    const v = ref.current;
    if (v && v.currentTime * 1000 >= endMs + 150) {
      v.pause();
      v.currentTime = start;
    }
  };

  return (
    <div ref={box} className={cx("relative aspect-video w-full border-[1.5px] border-charcoal bg-charcoal", className)}>
      {missing || !src ? (
        <>
          {thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={thumbnail} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover opacity-80" />
          ) : null}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 p-3 text-center text-xs text-cream">
            {missing ? (
              <>
                <span className="bg-charcoal/80 px-2 py-1">{L("Tải lại video gốc để phát", "Reload the original video to play")}</span>
                <Link href={`/video?c=${contentId}`} className="bg-charcoal/80 px-2 py-0.5 font-semibold underline">
                  {L("Mở phòng video →", "Open video room →")}
                </Link>
              </>
            ) : (
              <span className="animate-pulse font-pixel text-[10px]">{L("▶ CLIP", "▶ CLIP")}</span>
            )}
          </div>
        </>
      ) : (
        <>
          <video
            ref={ref}
            src={src}
            preload="metadata"
            playsInline
            poster={thumbnail ?? undefined}
            onLoadedMetadata={() => {
              park();
              if (autoPlay && !useRecorder.getState().recording) void playFromStart();
            }}
            onTimeUpdate={onTime}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onClick={() => void toggle()}
            aria-label={`Clip: ${title}`}
            className="absolute inset-0 h-full w-full cursor-pointer object-cover"
          />
          {!playing && <PlayOverlay onClick={() => void toggle()} />}
        </>
      )}
    </div>
  );
}

/** The centre ▶ on a clip: 80% of the old size and half see-through, so the scene stays visible. */
function PlayOverlay({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={L("Phát clip", "Play clip")}
      data-testid="clip-play"
      className="press absolute left-1/2 top-1/2 z-20 flex h-[35px] w-[35px] -translate-x-1/2 -translate-y-1/2 scale-80 items-center justify-center rounded-full border-2 border-charcoal bg-cream opacity-50 shadow-[1.5px_1.5px_0_var(--ink-shadow)] transition-opacity hover:bg-blush hover:opacity-85"
    >
      <PixelIcon name="play" size={16} />
    </button>
  );
}
