"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { usePinyinToggle, useSettings } from "@/lib/state/settings";
import type { PinyinMode, TranslationMode } from "@/lib/types/domain";
import { SpeakingSettings } from "../speaking/SpeakingSettings";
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
      <Field label="Lớp phụ đề trên video">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["zh", "中 Chữ Hán"],
              ["pinyin", "Pinyin"],
              ["vi", "Tiếng Việt"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              aria-pressed={layers[k]}
              onClick={() => setLayer(k)}
              className={cx(
                "press h-7 rounded-md border-[1.5px] border-charcoal px-2.5 text-xs font-semibold",
                layers[k] ? "bg-rose text-cream shadow-[2px_2px_0_#37343A]" : "bg-paper text-charcoal",
              )}
            >
              {layers[k] ? "☑" : "☐"} {label}
            </button>
          ))}
        </div>
      </Field>
      <Field label="Pinyin trong bản ghi">
        <Segmented<PinyinMode>
          label="Pinyin"
          size="sm"
          value={s.pinyinMode}
          onChange={(v) => update({ pinyinMode: v })}
          options={[
            { value: "always", label: "Luôn hiện" },
            { value: "hover", label: "Khi rê chuột" },
            { value: "hidden", label: "Ẩn" },
          ]}
        />
      </Field>
      <Field label="Dịch nghĩa trong bản ghi">
        <Segmented<TranslationMode>
          label="Dịch nghĩa"
          size="sm"
          value={s.translationMode}
          onChange={(v) => update({ translationMode: v })}
          options={[
            { value: "full", label: "Đầy đủ" },
            { value: "sentence", label: "Câu" },
            { value: "word", label: "Từ" },
            { value: "hidden", label: "Ẩn" },
          ]}
        />
      </Field>
      <Field label="Phát">
        <Slider label="Tốc độ" min={0.5} max={2} step={0.05} value={s.videoRate} onChange={(v) => update({ videoRate: v })} format={(v) => `${v.toFixed(2)}×`} />
        <label className="flex items-center gap-2 text-xs text-charcoal/80">
          <input type="checkbox" checked={s.videoAutoPause} onChange={(e) => update({ videoAutoPause: e.target.checked })} className="gaia-check" />
          Tự dừng sau mỗi câu phụ đề (để nhại theo)
        </label>
      </Field>
      <Field label="Clip khi lưu câu (♡ / S)">
        <Slider label="Lùi trước" min={0} max={5000} step={250} value={s.clipPreRollMs} onChange={(v) => update({ clipPreRollMs: v })} format={(v) => `${(v / 1000).toFixed(2)}s`} />
        <Slider label="Kéo dài sau" min={0} max={5000} step={250} value={s.clipPostRollMs} onChange={(v) => update({ clipPostRollMs: v })} format={(v) => `${(v / 1000).toFixed(2)}s`} />
        <span className="text-[10.5px] leading-snug text-charcoal/55">
          Clip chỉ lưu mốc thời gian — video gốc không bị sao chép. File .mp4 chỉ được tạo khi bạn bấm “Tải clip”.
        </span>
      </Field>
    </div>
  );
}

/** The 38px strip above the video, matching TEXT's utility strip. */
export function VideoToolbar({ title }: { title?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState<"subs" | "speak" | null>(null);
  const onOpen = (k: "subs" | "speak") => (v: boolean) => setOpen(v ? k : null);
  return (
    <div className="sticky top-[49px] z-20 flex h-[38px] items-center gap-2 border-[1.5px] border-charcoal bg-lavender px-1.5 shadow-[2px_2px_0_#DDD0D6]">
      {title ? (
        <>
          <button type="button" onClick={() => router.push("/video")} className={stripBtn}>
            ← <span className="hidden sm:inline">Video khác</span>
          </button>
          <span className="vi-safe min-w-0 truncate font-mixed text-[13px] font-semibold text-charcoal">{title}</span>
        </>
      ) : (
        <span className="font-pixel text-[11px] tracking-wide text-charcoal">VIDEO</span>
      )}
      <div className="ml-auto flex shrink-0 items-center gap-2">
        <RetroPopup
          open={open === "subs"}
          onOpenChange={onOpen("subs")}
          title="Phụ đề & phát"
          tone="lavender"
          width={360}
          trigger={(p) => (
            <button type="button" className={stripBtn} {...p}>
              ⚙ <span className="hidden sm:inline">Phụ đề &amp; phát</span>
            </button>
          )}
        >
          <SubtitleSettings />
        </RetroPopup>
        <RetroPopup
          open={open === "speak"}
          onOpenChange={onOpen("speak")}
          title="Cài đặt luyện nói"
          tone="blush"
          width={340}
          trigger={(p) => (
            <button type="button" className={cx(stripBtn, "bg-blush")} {...p}>
              🎙 <span className="hidden sm:inline">Cài đặt luyện nói</span>
            </button>
          )}
        >
          <SpeakingSettings />
        </RetroPopup>
      </div>
    </div>
  );
}
