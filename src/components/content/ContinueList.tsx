"use client";
import { EDITION } from "@/config/appEdition";
import { levelLabel } from "@/config/editions";
import { L } from "@/i18n/messages";
import { useEffect, useRef, useState } from "react";
import { removeContent } from "@/lib/content/remove";
import type { ContentItem } from "@/lib/types/domain";
import { formatClock } from "@/lib/video/subtitles";
import { Meter, Tag, WindowCard } from "../ui/primitives";
import { PixelIcon } from "../ui/PixelIcon";

const UNDO_MS = 5000;

/**
 * "Đọc tiếp" / "Xem tiếp": resume a text or video in one click, or remove it. Removal hides the row
 * at once and only touches storage after a 5 s undo window (or when the list unmounts).
 */
export function ContinueList({
  title,
  items,
  limit,
  onOpen,
  onRemoved,
}: {
  title: string;
  items: ContentItem[];
  limit: number;
  onOpen: (id: string) => void;
  onRemoved: () => void;
}) {
  const [pending, setPending] = useState<{ item: ContentItem; at: number } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRef = useRef(pending);
  useEffect(() => {
    pendingRef.current = pending;
  }, [pending]);

  const commit = async (item: ContentItem) => {
    const how = await removeContent(item);
    setNotice(how === "archived" ? L(`Đã ẩn “${item.title}” (video còn clip đã lưu — xem lại trong Thư viện → Lưu trữ).`, `Hid “${item.title}” (the video still has saved clips; find it in Library → Archived).`) : null);
    onRemoved();
  };

  // Finish a pending removal if the list goes away before the undo window ends.
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      if (pendingRef.current) void removeContent(pendingRef.current.item);
    },
    [],
  );

  const remove = (item: ContentItem) => {
    if (timer.current) clearTimeout(timer.current);
    if (pending) void commit(pending.item);
    setNotice(null);
    setPending({ item, at: Date.now() });
    timer.current = setTimeout(() => {
      setPending(null);
      void commit(item);
    }, UNDO_MS);
  };
  const undo = () => {
    if (timer.current) clearTimeout(timer.current);
    setPending(null);
  };

  const visible = items.filter((it) => it.id !== pending?.item.id).slice(0, limit);
  if (!visible.length && !pending && !notice) return null;

  return (
    <WindowCard title={title} tone="cream">
      <ul className="divide-y divide-hairline/60">
        {visible.map((it) => {
          const pct = it.sentenceCount ? Math.round(((it.progressCursor + 1) / it.sentenceCount) * 100) : 0;
          return (
            <li key={it.id} className="flex items-center hover:bg-blush-soft">
              <button type="button" onClick={() => onOpen(it.id)} className="flex min-w-0 flex-1 items-center gap-3 py-2.5 pl-4 pr-2 text-left">
                {it.type === "video" && <PixelIcon name="clapper" />}
                <span className="min-w-0 flex-1">
                  <span className="vi-safe block truncate font-mixed text-sm text-charcoal">{it.title}</span>
                  <Meter value={pct} className="mt-1 h-1.5" />
                </span>
                {it.type === "video" && it.durationMs ? <Tag className="bg-cream">{formatClock(it.durationMs)}</Tag> : null}
                {it.hskEstimate && <Tag className="bg-lavender">{levelLabel(EDITION, it.hskEstimate)}</Tag>}
                <span className="w-9 text-right font-mono text-[11px] tabular-nums text-charcoal/55">{pct}%</span>
              </button>
              <button
                type="button"
                onClick={() => remove(it)}
                title={L(`${L("Xoá", "Delete")} “${it.title}”`, `Delete “${it.title}”`)}
                aria-label={L(`${L("Xoá", "Delete")} ${it.title}`, `Delete ${it.title}`)}
                className="press mr-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-[1.5px] border-transparent hover:border-charcoal hover:bg-tile-bad"
              >
                <PixelIcon name="trash" />
              </button>
            </li>
          );
        })}
      </ul>
      {(pending || notice) && (
        <div className="flex items-center gap-2 border-t border-hairline bg-cream-deep px-4 py-2 text-xs" role="status">
          {pending ? (
            <>
              <span className="min-w-0 flex-1 truncate">
                {L("Đã xoá", "Deleted")} <b>{pending.item.title}</b>
              </span>
              <button type="button" onClick={undo} className="press rounded-md border-[1.5px] border-charcoal bg-paper px-2 py-0.5 font-bold hover:bg-lavender">
                {L("↺ Hoàn tác", "↺ Undo")}
              </button>
            </>
          ) : (
            <>
              <span className="min-w-0 flex-1">{notice}</span>
              <button type="button" onClick={() => setNotice(null)} aria-label={L("Đóng", "Close")} className="press rounded-md px-1 hover:bg-paper">
                <PixelIcon name="close" />
              </button>
            </>
          )}
        </div>
      )}
    </WindowCard>
  );
}
