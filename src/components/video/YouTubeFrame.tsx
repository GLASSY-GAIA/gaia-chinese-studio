"use client";
import { L } from "@/i18n/messages";
import { useEffect, useRef, useState } from "react";
import { YouTubeMedia } from "@/lib/video/youtube-player";
import { cx } from "../ui/primitives";

/**
 * The official YouTube IFrame player in a 16:9 box. `onMedia` receives the YouTubeMedia adapter
 * (video-element-like clock) once, and null on unmount. The player's own element is created
 * imperatively so the iframe the API swaps in never fights React.
 */
export function YouTubeFrame({ videoId, start, onMedia, className, title }: { videoId: string; start?: number; onMedia: (m: YouTubeMedia | null) => void; className?: string; title?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const cb = useRef(onMedia);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    cb.current = onMedia;
  }, [onMedia]);

  useEffect(() => {
    const wrap = box.current;
    if (!wrap) return;
    const host = document.createElement("div");
    host.className = "h-full w-full";
    wrap.appendChild(host);
    const media = new YouTubeMedia(host, videoId, { start, onError: setError });
    cb.current(media);
    return () => {
      cb.current(null);
      media.destroy();
      wrap.replaceChildren();
    };
  }, [videoId, start]);

  return (
    <div className={cx("relative aspect-video w-full bg-charcoal", className)} aria-label={title ? `YouTube: ${title}` : "YouTube"}>
      <div ref={box} className="absolute inset-0 [&_iframe]:h-full [&_iframe]:w-full" />
      {error && (
        <div role="alert" className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-charcoal/90 p-4 text-center text-sm text-cream">
          <span className="font-pixel text-xs">{L("LỖI YOUTUBE", "YOUTUBE ERROR")}</span>
          {error}
          <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noreferrer" className="underline">
            {L("Mở trên YouTube →", "Open on YouTube →")}
          </a>
        </div>
      )}
    </div>
  );
}
