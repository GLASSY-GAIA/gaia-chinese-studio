"use client";
import { L } from "@/i18n/messages";
import { useState } from "react";
import { MicPicker } from "../speaking/MicPicker";
import { SpeakingSettings } from "../speaking/SpeakingSettings";
import { ReadingSettings } from "../text/ReadingSettings";
import { StoryQaToggle } from "../story/StoryQaToggle";
import { PixelIcon } from "../ui/PixelIcon";
import { cx, Field, RetroPopup } from "../ui/primitives";

/**
 * "⚙ Giọng & Đọc" and "🎙 Luyện nói" in the global top bar: one universal settings store
 * (useSettings: localStorage + IndexedDB, cloud-synced when signed in), so a change made on any
 * page applies to ĐỌC, VIDEO, ĐÃ LƯU, THƯ VIỆN and LUYỆN NÓI at once. The popovers hang below the
 * top bar and scroll within the window, so the bottom sliders are never cut off.
 */
const btn =
  "press flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border-[1.5px] border-charcoal px-2 text-[12px] font-bold shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-blush-soft";

export function GlobalSettings() {
  const [open, setOpen] = useState<"read" | "speak" | null>(null);
  const onOpen = (k: "read" | "speak") => (v: boolean) => setOpen(v ? k : null);
  return (
    <div className="flex shrink-0 items-center gap-1.5" aria-label={L("Cài đặt chung", "General settings")}>
      <RetroPopup
        open={open === "read"}
        onOpenChange={onOpen("read")}
        title={L("Giọng & Đọc", "Voice & Reading")}
        tone="lavender"
        width={380}
        placement="topbar"
        align="left"
        trigger={(p) => (
          <button type="button" className={cx(btn, "bg-lavender")} title={L("Giọng đọc, tốc độ, Pinyin, bản dịch, cỡ chữ", "Voice, speed, pinyin, translation, text size")} aria-label={L("Giọng & Đọc", "Voice & Reading")} {...p}>
            <PixelIcon name="gear" /> <span className="hidden @min-[720px]:inline">{L("Giọng & Đọc", "Voice & Reading")}</span>
          </button>
        )}
      >
        <ReadingSettings />
        {/* The microphone used for Speak / M: also offered in 🎙 Speaking settings. */}
        <div className="px-3 pb-3">
          <Field label={L("Micro", "Microphone")}>
            <MicPicker />
          </Field>
        </div>
        <StoryQaToggle />
      </RetroPopup>
      <RetroPopup
        open={open === "speak"}
        onOpenChange={onOpen("speak")}
        title={L("Cài đặt luyện nói", "Speaking settings")}
        tone="blush"
        width={360}
        placement="topbar"
        align="left"
        trigger={(p) => (
          <button type="button" className={cx(btn, "bg-blush")} title={L("Trọng số chấm điểm, tự dừng, mục tiêu mỗi ngày", "Score weights, auto-stop, daily goal")} aria-label={L("Cài đặt luyện nói", "Speaking settings")} {...p}>
            <PixelIcon name="mic" /> <span className="hidden @min-[720px]:inline">{L("Luyện nói", "Speaking")}</span>
          </button>
        )}
      >
        <SpeakingSettings />
      </RetroPopup>
    </div>
  );
}
