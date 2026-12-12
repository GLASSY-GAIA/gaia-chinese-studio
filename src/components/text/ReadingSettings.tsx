"use client";
import { EDITION } from "@/config/appEdition";
import { isEn, L } from "@/i18n/messages";
import { useState } from "react";
import { EMOTIONS, PITCH_RANGE, SPEED_MAX, SPEED_MIN, STYLES, VOICES } from "@/lib/providers/tts/types";
import { previewVoice } from "@/lib/services/speak-word";
import { useSettings } from "@/lib/state/settings";
import type { Emotion, PinyinMode, ReadingStyle, TranslationMode, VoicePersonality } from "@/lib/types/domain";
import { Field, Segmented, Select, Slider } from "../ui/primitives";

const EMOTION_VI: Record<Emotion, string> = {
  neutral: L("Trung tính", "Neutral"),
  happy: L("Vui vẻ", "Cheerful"),
  curious: L("Tò mò", "Curious"),
  sad: L("Buồn", "Sad"),
  excited: L("Hào hứng", "Excited"),
  soothing: L("Êm dịu", "Soothing"),
};
const STYLE_VI: Record<ReadingStyle, string> = {
  audiobook: L("Sách nói", "Audiobook"),
  podcast: "Podcast",
  conversational: L("Hội thoại", "Conversational"),
  news: L("Tin tức", "News"),
};

/** Body of the "⚙ Đọc & Giọng đọc" popup (AUDIO_SETTINGS.CFG). */
/** Reading-aid label per app: Pinyin · "Show Furigana above Kanji" · "Show Revised Romanization above Hangul". */
const RUBY_LABEL = () =>
  EDITION.target === "ja"
    ? L("Hiển thị Furigana trên Kanji", "Show Furigana above Kanji")
    : EDITION.target === "ko"
      ? L("Hiển thị phiên âm La-tinh trên Hangul", "Show Revised Romanization above Hangul")
      : "Pinyin";

export function ReadingSettings() {
  const s = useSettings((x) => x.settings);
  const update = useSettings((x) => x.update);
  const updateVoice = useSettings((x) => x.updateVoice);
  const [previewing, setPreviewing] = useState(false);
  const [previewNote, setPreviewNote] = useState<string | null>(null);

  return (
    <div className="max-h-[70vh] space-y-3.5 overflow-y-auto p-3">
        <Field label={L("Bộ đọc", "Engine")}>
          <Segmented<"provider" | "device">
            label={L("Bộ đọc", "Engine")}
            size="sm"
            value={s.ttsEngine}
            onChange={(v) => update({ ttsEngine: v })}
            options={[
              { value: "provider", label: L("Máy chủ TTS", "TTS server") },
              { value: "device", label: L("Giọng của thiết bị", "Device voice") },
            ]}
          />
        </Field>
        <Field label={L("Giọng đọc", "Voice")}>
          <div className="flex gap-1.5">
            <Select<VoicePersonality>
              label={L("Giọng", "Voice")}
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
                if (used === "device" && s.ttsEngine === "provider") setPreviewNote(L("Máy chủ TTS chưa phản hồi — đang dùng giọng thiết bị.", "The TTS server didn't answer, so the device voice is playing."));
              }}
              className="press inline-flex h-8 shrink-0 items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-lavender px-2.5 text-[12px] font-bold shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-blush disabled:opacity-60"
            >
              {previewing ? "…" : L("▸ Nghe thử", "▸ Preview")}
            </button>
          </div>
          {previewNote && <span className="text-[10.5px] text-charcoal/60">{previewNote}</span>}
        </Field>
        <div className="space-y-2">
          <Slider label={L("Tốc độ", "Speed")} min={SPEED_MIN} max={SPEED_MAX} step={0.05} value={s.voice.speed} onChange={(v) => updateVoice({ speed: v })} format={(v) => `${v.toFixed(2)}×`} />
          <Slider label={L("Cao độ", "Pitch")} min={-PITCH_RANGE} max={PITCH_RANGE} step={1} value={s.voice.pitch ?? 0} onChange={(v) => updateVoice({ pitch: v })} format={(v) => `${v > 0 ? "+" : ""}${v}%`} />
        </div>
        <Field label={RUBY_LABEL()}>
          <Segmented<PinyinMode>
            label={RUBY_LABEL()}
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
        {EDITION.target === "ja" && (
          <label className="flex items-center gap-2 text-xs text-charcoal/80">
            <input type="checkbox" className="gaia-check" checked={Boolean(s.showRomaji)} onChange={(e) => update({ showRomaji: e.target.checked })} />
            {L("Hiển thị Romaji", "Show Romaji")}
          </label>
        )}
        <Field label={L("Dịch nghĩa", "Translation")}>
          <Segmented<TranslationMode>
            label={L("Dịch", "Translation")}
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
        {/* Hán-Việt readings are for Vietnamese learners: hidden in the Chinese – English workspace. */}
        {!isEn() && (
          <label className="flex items-center gap-2 text-xs text-charcoal/80">
            <input type="checkbox" className="gaia-check" checked={s.showHanViet} onChange={(e) => update({ showHanViet: e.target.checked })} />
            Hiện âm Hán-Việt dưới chữ
          </label>
        )}

        <div className="grid grid-cols-2 gap-2.5">
          <Field label={L("Cảm xúc", "Emotion")}>
            <Select<Emotion> label={L("Cảm xúc", "Emotion")} value={s.voice.emotion} onChange={(v) => updateVoice({ emotion: v })} options={EMOTIONS.map((e) => ({ value: e, label: EMOTION_VI[e] }))} />
          </Field>
          <Field label={L("Phong cách", "Style")}>
            <Select<ReadingStyle> label={L("Phong cách", "Style")} value={s.voice.style} onChange={(v) => updateVoice({ style: v })} options={STYLES.map((e) => ({ value: e, label: STYLE_VI[e] }))} />
          </Field>
        </div>

        <div className="space-y-2">
          <Slider labelWidth="w-[152px]" label={L("Nghỉ giữa câu", "Pause between sentences")} min={0} max={2000} step={100} value={s.sentencePauseMs} onChange={(v) => update({ sentencePauseMs: v })} format={(v) => `${(v / 1000).toFixed(1)}s`} />
          <Slider labelWidth="w-[152px]" label={L("Cỡ chữ", "Text size")} min={15} max={24} value={s.readingFontSize} onChange={(v) => update({ readingFontSize: v })} format={(v) => `${v}px`} />
          <Slider labelWidth="w-[152px]" label={L("Khoảng cách Hán – Pinyin", "Hanzi – Pinyin spacing")} min={0} max={8} step={0.5} value={s.pinyinGapPx} onChange={(v) => update({ pinyinGapPx: v })} format={(v) => `${v}px`} />
          <Slider labelWidth="w-[152px]" label={L("Khoảng cách Hán – Dịch", "Hanzi – Translation spacing")} min={0} max={16} step={1} value={s.translationGapPx} onChange={(v) => update({ translationGapPx: v })} format={(v) => `${v}px`} />
          <Slider labelWidth="w-[152px]" label={L("Giãn chữ", "Letter spacing")} min={0} max={0.12} step={0.01} value={s.readingLetterSpacing} onChange={(v) => update({ readingLetterSpacing: v })} format={(v) => `${v.toFixed(2)}em`} />
        </div>

    </div>
  );
}
