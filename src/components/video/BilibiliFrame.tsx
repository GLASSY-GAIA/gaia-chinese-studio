"use client";
import { L } from "@/i18n/messages";
import { useEffect, useRef } from "react";
import { BilibiliMedia } from "@/lib/video/bilibili-player";
import { bilibiliWatchUrl } from "@/lib/video/bilibili";
import { cx } from "../ui/primitives";

/**
 * Bilibili's official embed player in a 16:9 box. `onMedia` receives the BilibiliMedia adapter
 * (a clock that drives the embed through its `t` / `autoplay` parameters) once, and null on unmount.
 */
export function BilibiliFrame({
  bvid,
  cid,
  page,
  start,
  durationMs,
  onMedia,
  className,
  title,
  showLink = true,
}: {
  bvid: string;
  cid: number | null;
  page: number | null;
  start?: number;
  durationMs?: number | null;
  onMedia: (m: BilibiliMedia | null) => void;
  className?: string;
  title?: string;
  showLink?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const cb = useRef(onMedia);
  useEffect(() => {
    cb.current = onMedia;
  }, [onMedia]);

  useEffect(() => {
    const wrap = box.current;
    if (!wrap) return;
    const media = new BilibiliMedia(wrap, { bvid, cid, page }, { start, durationMs, title });
    cb.current(media);
    return () => {
      cb.current(null);
      media.destroy();
      wrap.replaceChildren();
    };
  }, [bvid, cid, page, start, durationMs, title]);

  return (
    <div className={cx("relative aspect-video w-full bg-charcoal", className)} aria-label={title ? `Bilibili: ${title}` : "Bilibili"} data-source="bilibili">
      <div ref={box} className="absolute inset-0 [&_iframe]:h-full [&_iframe]:w-full" />
      {showLink && (
        <a
          href={bilibiliWatchUrl(bvid, page ?? 1)}
          target="_blank"
          rel="noreferrer"
          className="absolute right-1 top-1 z-10 bg-charcoal/80 px-1.5 py-0.5 text-[10px] font-semibold text-cream underline"
        >
          {L("Mở trên Bilibili ↗", "Open on Bilibili ↗")}
        </a>
      )}
    </div>
  );
}
