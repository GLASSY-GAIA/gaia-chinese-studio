"use client";
import { useState } from "react";
import { EMOTIONS, PITCH_RANGE, SPEED_MAX, SPEED_MIN, STYLES, VOICES } from "@/lib/providers/tts/types";
import { previewVoice } from "@/lib/services/speak-word";
import { useSettings } from "@/lib/state/settings";
import type { Emotion, HskTarget, PinyinMode, ReadingStyle, TranslationMode, VoicePersonality } from "@/lib/types/domain";
import { Field, Segmented, Select, Slider } from "../ui/primitives";

const EMOTION_VI: Record<Emotion, string> = {
  neutral: "Trung tính",
  happy: "Vui vẻ",
  curious: "Tò mò",
  sad: "Buồn",
  excited: "Hào hứng",
  soothing: "Êm dịu",
};
const STYLE_VI: Record<ReadingStyle, string> = {
  audiobook: "Sách nói",
  podcast: "Podcast",
  conversational: "Hội thoại",
  news: "Tin tức",
};
const HSK: HskTarget[] = ["hsk1", "hsk2", "hsk3", "hsk4", "hsk5", "hsk6", "hsk3.0"];

/** Body of the "⚙ Đọc & Giọng đọc" popup (AUDIO_SETTINGS.CFG). */
export function ReadingSettings() {
  const s = useSettings((x) => x.settings);
  const update = useSettings((x) => x.update);
  const updateVoice = useSettings((x) => x.updateVoice);
  const [previewing, setPreviewing] = useState(false);
  const [previewNote, setPreviewNote] = useState<string | null>(null);

  return (
    <div className="max-h-[70vh] space-y-3.5 overflow-y-auto p-3">
        <Field label="Bộ đọc">
          <Segmented<"provider" | "device">
            label="Bộ đọc"
            size="sm"
            value={s.ttsEngine}
            onChange={(v) => update({ ttsEngine: v })}
            options={[
              { value: "provider", label: "Máy chủ TTS" },
              { value: "device", label: "Giọng của thiết bị" },
            ]}
          />
        </Field>
        <Field label="Giọng đọc">
          <div className="flex gap-1.5">
            <Select<VoicePersonality>
              label="Giọng"
              value={s.voice.personality}
              onChange={(v) => updateVoice({ personality: v })}
              options={VOICES.map((v) => ({ value: v.id, label: v.labelVi }))}
              className="min-w-0 flex-1"
            />
            <button
              type="button"
              disabled={previewing}
              onClick={async () => {
                setPreviewing(true);
                setPreviewNote(null);
                const used = await previewVoice();
                setPreviewing(false);
                if (used === "device" && s.ttsEngine === "provider") setPreviewNote("Máy chủ TTS chưa phản hồi — đang dùng giọng thiết bị.");
              }}
              className="press inline-flex h-8 shrink-0 items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-lavender px-2.5 text-[12px] font-bold shadow-[2px_2px_0_#37343A] hover:bg-blush disabled:opacity-60"
            >
              {previewing ? "…" : "▸ Nghe thử"}
            </button>
          </div>
          {previewNote && <span className="text-[10.5px] text-charcoal/60">{previewNote}</span>}
        </Field>
        <div className="space-y-2">
          <Slider label="Tốc độ" min={SPEED_MIN} max={SPEED_MAX} step={0.05} value={s.voice.speed} onChange={(v) => updateVoice({ speed: v })} format={(v) => `${v.toFixed(2)}×`} />
          <Slider label="Cao độ" min={-PITCH_RANGE} max={PITCH_RANGE} step={1} value={s.voice.pitch ?? 0} onChange={(v) => updateVoice({ pitch: v })} format={(v) => `${v > 0 ? "+" : ""}${v}%`} />
        </div>
        <Field label="Pinyin">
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
        <Field label="Dịch nghĩa">
          <Segmented<TranslationMode>
            label="Dịch"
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
        <label className="flex items-center gap-2 text-xs text-charcoal/80">
          <input type="checkbox" className="gaia-check" checked={s.showHanViet} onChange={(e) => update({ showHanViet: e.target.checked })} />
          Hiện âm Hán-Việt dưới chữ
        </label>

        <div className="grid grid-cols-2 gap-2.5">
          <Field label="Trình độ mục tiêu">
            <Select<HskTarget>
              label="HSK"
              value={s.hskTarget}
              onChange={(v) => update({ hskTarget: v })}
              options={HSK.map((h) => ({ value: h, label: h === "hsk3.0" ? "HSK 3.0" : h.toUpperCase().replace("HSK", "HSK ") }))}
            />
          </Field>
          <Field label="Cảm xúc">
            <Select<Emotion> label="Cảm xúc" value={s.voice.emotion} onChange={(v) => updateVoice({ emotion: v })} options={EMOTIONS.map((e) => ({ value: e, label: EMOTION_VI[e] }))} />
          </Field>
          <Field label="Phong cách">
            <Select<ReadingStyle> label="Phong cách" value={s.voice.style} onChange={(v) => updateVoice({ style: v })} options={STYLES.map((e) => ({ value: e, label: STYLE_VI[e] }))} />
          </Field>
        </div>

        <div className="space-y-2">
          <Slider label="Nghỉ giữa câu" min={0} max={2000} step={100} value={s.sentencePauseMs} onChange={(v) => update({ sentencePauseMs: v })} format={(v) => `${(v / 1000).toFixed(1)}s`} />
          <Slider label="Cỡ chữ" min={16} max={32} value={s.readingFontSize} onChange={(v) => update({ readingFontSize: v })} format={(v) => `${v}px`} />
          <Slider label="Giãn dòng" min={1.2} max={2.2} step={0.05} value={s.readingLineHeight} onChange={(v) => update({ readingLineHeight: v })} format={(v) => v.toFixed(2)} />
          <Slider label="Giãn chữ" min={0} max={0.12} step={0.01} value={s.readingLetterSpacing} onChange={(v) => update({ readingLetterSpacing: v })} format={(v) => `${v.toFixed(2)}em`} />
        </div>

    </div>
  );
}
