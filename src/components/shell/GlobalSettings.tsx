"use client";
import { useState } from "react";
import { SpeakingSettings } from "../speaking/SpeakingSettings";
import { ReadingSettings } from "../text/ReadingSettings";
import { PixelIcon } from "../ui/PixelIcon";
import { cx, RetroPopup } from "../ui/primitives";

/**
 * "⚙ Giọng & Đọc" and "🎙 Luyện nói" in the global top bar: one universal settings store
 * (useSettings: localStorage + IndexedDB, cloud-synced when signed in), so a change made on any
 * page applies to ĐỌC, VIDEO, ĐÃ LƯU, THƯ VIỆN and LUYỆN NÓI at once. The popovers hang below the
 * top bar and scroll within the window, so the bottom sliders are never cut off.
 */
const btn =
  "press flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border-[1.5px] border-charcoal px-2 text-[12px] font-bold shadow-[2px_2px_0_#37343A] hover:bg-blush-soft";

export function GlobalSettings() {
  const [open, setOpen] = useState<"read" | "speak" | null>(null);
  const onOpen = (k: "read" | "speak") => (v: boolean) => setOpen(v ? k : null);
  return (
    <div className="flex shrink-0 items-center gap-1.5" aria-label="Cài đặt chung">
      <RetroPopup
        open={open === "read"}
        onOpenChange={onOpen("read")}
        title="Giọng & Đọc"
        tone="lavender"
        width={380}
        placement="topbar"
        align="left"
        trigger={(p) => (
          <button type="button" className={cx(btn, "bg-lavender")} title="Giọng đọc, tốc độ, Pinyin, bản dịch, cỡ chữ" aria-label="Giọng & Đọc" {...p}>
            <PixelIcon name="gear" /> <span className="hidden @min-[720px]:inline">Giọng &amp; Đọc</span>
          </button>
        )}
      >
        <ReadingSettings />
      </RetroPopup>
      <RetroPopup
        open={open === "speak"}
        onOpenChange={onOpen("speak")}
        title="Cài đặt luyện nói"
        tone="blush"
        width={360}
        placement="topbar"
        align="left"
        trigger={(p) => (
          <button type="button" className={cx(btn, "bg-blush")} title="Trọng số chấm điểm, tự dừng, mục tiêu mỗi ngày" aria-label="Cài đặt luyện nói" {...p}>
            <PixelIcon name="mic" /> <span className="hidden @min-[720px]:inline">Luyện nói</span>
          </button>
        )}
      >
        <SpeakingSettings />
      </RetroPopup>
    </div>
  );
}
