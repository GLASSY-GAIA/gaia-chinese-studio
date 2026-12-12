"use client";
import { L, t } from "@/i18n/messages";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { usePinyinToggle, useSettings } from "@/lib/state/settings";
import type { PinyinMode, TranslationMode } from "@/lib/types/domain";
import { stripBtn } from "../text/UtilityStrip";
import { cx, Field, RetroPopup, Segmented, Slider } from "../ui/primitives";

/** Body of "⚙ Phụ đề & phát" (SUBTITLE_SETTINGS.CFG). */
function SubtitleSettings() {
  const s = useSettings((x) => x.settings);
  const update = useSettings((x) => x.update);
  const [pinyinOn, setPinyin] = usePinyinToggle();
  // The Pinyin layer IS the global Pinyin switch (same state as Đọc, ĐÃ LƯU and LUYỆN NÓI).
  const layers = { ...s.videoLayers, pinyin: pinyinOn };
  const setLayer = (k: keyof typeof layers) => (k === "pinyin" ? setPinyin(!pinyinOn) : update({ videoLayers: { ...s.videoLayers, [k]: !layers[k] } }));
  return (
    <div className="max-h-[70vh] space-y-3.5 overflow-y-auto p-3">
      <Field label={L("Lớp phụ đề trên video", "Subtitle layers on video")}>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["zh", L("中 Chữ Hán", "中 Characters")],
              ["pinyin", "Pinyin"],
              ["vi", L("Tiếng Việt", "English")],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              aria-pressed={layers[k]}
              onClick={() => setLayer(k)}
              className={cx(
                "press h-7 rounded-md border-[1.5px] border-charcoal px-2.5 text-xs font-semibold",
                layers[k] ? "bg-accent text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)]" : "bg-paper text-charcoal",
              )}
            >
              {layers[k] ? "☑" : "☐"} {label}
            </button>
          ))}
        </div>
      </Field>
      <Field label={L("Pinyin trong bản ghi", "Pinyin in transcript")}>
        <Segmented<PinyinMode>
          label={L("Pinyin", "Pinyin")}
          size="sm"
          value={s.pinyinMode}
          onChange={(v) => update({ pinyinMode: v })}
          options={[
            { value: "always", label: L("Luôn hiện", "Always") },
            { value: "hover", label: L("Khi rê chuột", "On hover") },
            { value: "hidden", label: L("Ẩn", "Hidden") },
          ]}
        />
      </Field>
      <Field label={L("Dịch nghĩa trong bản ghi", "Translation in transcript")}>
        <Segmented<TranslationMode>
          label={L("Dịch nghĩa", "Translation")}
          size="sm"
          value={s.translationMode}
          onChange={(v) => update({ translationMode: v })}
          options={[
            { value: "full", label: L("Đầy đủ", "Full") },
            { value: "sentence", label: L("Câu", "Sentence") },
            { value: "word", label: L("Từ", "Word") },
            { value: "hidden", label: L("Ẩn", "Hidden") },
          ]}
        />
      </Field>
      <Field label={L("Phát", "Playback")}>
        <Slider label={L("Tốc độ", "Speed")} min={0.5} max={2} step={0.05} value={s.videoRate} onChange={(v) => update({ videoRate: v })} format={(v) => `${v.toFixed(2)}×`} />
        <label className="flex items-center gap-2 text-xs text-charcoal/80">
          <input type="checkbox" checked={s.videoAutoPause} onChange={(e) => update({ videoAutoPause: e.target.checked })} className="gaia-check" />
          {L("Tự dừng sau mỗi câu phụ đề (để nhại theo)", "Auto-pause after each subtitle line (for shadowing)")}
        </label>
      </Field>
      <Field label={L("Clip khi lưu câu (♡ / S)", "Clip when saving (♡ / S)")}>
        <Slider label={L("Lùi trước", "Pre-roll")} min={0} max={5000} step={250} value={s.clipPreRollMs} onChange={(v) => update({ clipPreRollMs: v })} format={(v) => `${(v / 1000).toFixed(2)}s`} />
        <Slider label={L("Kéo dài sau", "Post-roll")} min={0} max={5000} step={250} value={s.clipPostRollMs} onChange={(v) => update({ clipPostRollMs: v })} format={(v) => `${(v / 1000).toFixed(2)}s`} />
        <span className="text-[10.5px] leading-snug text-charcoal/55">
          {L("Clip chỉ lưu mốc thời gian — video gốc không bị sao chép. File .mp4 chỉ được tạo khi bạn bấm “Tải clip”.", "Clips only store timestamps; the original video is never copied. An .mp4 is only made when you click “Download clip”.")}
        </span>
      </Field>
    </div>
  );
}

/** The 38px strip above the video, matching TEXT's utility strip. */
export function VideoToolbar({ title }: { title?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState<"subs" | null>(null);
  const onOpen = (k: "subs") => (v: boolean) => setOpen(v ? k : null);
  return (
    <div className="sticky top-[49px] z-20 flex h-[38px] items-center gap-2 border-[1.5px] border-charcoal bg-lavender px-1.5">
      {title ? (
        <>
          <button type="button" onClick={() => router.push("/video")} className={stripBtn}>
            ← <span className="hidden sm:inline">{L("Video khác", "Other videos")}</span>
          </button>
          <span className="vi-safe min-w-0 truncate font-mixed text-[13px] font-semibold text-charcoal">{title}</span>
        </>
      ) : (
        <span className="font-pixel text-[11px] tracking-wide text-charcoal">{t("nav.video")}</span>
      )}
      <div className="ml-auto flex shrink-0 items-center gap-2">
        <RetroPopup
          open={open === "subs"}
          onOpenChange={onOpen("subs")}
          title={L("Phụ đề & phát", "Subtitles & playback")}
          tone="lavender"
          width={360}
          trigger={(p) => (
            <button type="button" className={stripBtn} {...p}>
              ⚙ <span className="hidden sm:inline">{L(L("Phụ đề & phát", "Subtitles & playback"), "Subtitles & playback")}</span>
            </button>
          )}
        >
          <SubtitleSettings />
        </RetroPopup>
      </div>
    </div>
  );
}
