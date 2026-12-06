"use client";
import { EMOTIONS, STYLES, VOICES } from "@/lib/providers/tts/types";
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

  return (
    <div className="max-h-[70vh] space-y-3.5 overflow-y-auto p-3">
        <Field label="Bộ đọc">
          <Segmented<"provider" | "device">
            label="TTS engine"
            size="sm"
            value={s.ttsEngine}
            onChange={(v) => update({ ttsEngine: v })}
            options={[
              { value: "provider", label: "Máy chủ TTS" },
              { value: "device", label: "Giọng của thiết bị" },
            ]}
          />
          <span className="text-[10.5px] text-charcoal/55">
            {s.ttsEngine === "provider" ? "Giọng thần kinh zh-CN (Xiaoxiao, Yunxi…) — tự chuyển sang giọng thiết bị nếu máy chủ lỗi." : "Giọng tiếng Trung có sẵn trong trình duyệt/thiết bị (zh-CN)."}
          </span>
        </Field>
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
          <Field label="Giọng đọc">
            <Select<VoicePersonality>
              label="Giọng"
              value={s.voice.personality}
              onChange={(v) => updateVoice({ personality: v })}
              options={VOICES.map((v) => ({ value: v.id, label: v.labelVi }))}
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
          <Slider label="Tốc độ" min={0.6} max={1.5} step={0.05} value={s.voice.speed} onChange={(v) => updateVoice({ speed: v })} format={(v) => `${v.toFixed(2)}×`} />
          <Slider label="Nghỉ giữa câu" min={0} max={2000} step={100} value={s.sentencePauseMs} onChange={(v) => update({ sentencePauseMs: v })} format={(v) => `${(v / 1000).toFixed(1)}s`} />
          <Slider label="Cỡ chữ" min={16} max={32} value={s.readingFontSize} onChange={(v) => update({ readingFontSize: v })} format={(v) => `${v}px`} />
          <Slider label="Giãn dòng" min={1.5} max={2.4} step={0.05} value={s.readingLineHeight} onChange={(v) => update({ readingLineHeight: v })} format={(v) => v.toFixed(2)} />
          <Slider label="Giãn chữ" min={0} max={0.12} step={0.01} value={s.readingLetterSpacing} onChange={(v) => update({ readingLetterSpacing: v })} format={(v) => `${v.toFixed(2)}em`} />
        </div>

    </div>
  );
}
