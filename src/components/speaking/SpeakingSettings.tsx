"use client";
import { normalizeWeights } from "@/lib/speech/scoring";
import { useSettings } from "@/lib/state/settings";
import type { ScoreWeights } from "@/lib/types/domain";
import { Field, Segmented, Slider } from "../ui/primitives";

const LABELS: Array<{ key: keyof ScoreWeights; label: string }> = [
  { key: "pronunciation", label: "Phát âm" },
  { key: "tone", label: "Thanh điệu" },
  { key: "fluency", label: "Lưu loát" },
  { key: "completeness", label: "Đầy đủ" },
];

/** Body of the "🎙 Cài đặt luyện nói" popup (SPEAKING_WEIGHTS.CFG): score weights, auto-stop, daily goal. */
export function SpeakingSettings() {
  const s = useSettings((x) => x.settings);
  const update = useSettings((x) => x.update);
  const norm = normalizeWeights(s.assessmentWeights);
  const setWeight = (key: keyof ScoreWeights, v: number) => update({ assessmentWeights: { ...s.assessmentWeights, [key]: v } });

  return (
      <div className="space-y-3.5 p-3">
        <Field label="Trọng số điểm tổng">
          <div className="space-y-1.5">
            {LABELS.map((l) => (
              <Slider
                key={l.key}
                label={l.label}
                min={0}
                max={100}
                step={5}
                value={s.assessmentWeights[l.key]}
                onChange={(v) => setWeight(l.key, v)}
                format={() => `${Math.round(norm[l.key] * 100)}%`}
              />
            ))}
          </div>
          <button
            onClick={() => update({ assessmentWeights: { pronunciation: 40, tone: 30, fluency: 20, completeness: 10 } })}
            className="press self-start rounded-md border border-charcoal bg-paper px-2 py-0.5 font-mono text-[10.5px] text-charcoal hover:bg-blush-soft"
          >
            Khôi phục 40 / 30 / 20 / 10
          </button>
        </Field>
        <Field label="Tự dừng ghi âm khi im lặng 3 giây">
          <Segmented<"on" | "off">
            label="Tự dừng"
            value={s.autoStopOnSilence ? "on" : "off"}
            onChange={(v) => update({ autoStopOnSilence: v === "on" })}
            options={[
              { value: "on", label: "Bật" },
              { value: "off", label: "Tắt (bấm M để dừng)" },
            ]}
          />
        </Field>
        <Slider
          label="Mục tiêu/ngày"
          min={1}
          max={60}
          step={1}
          value={s.dailySpeakingGoalMin}
          onChange={(v) => update({ dailySpeakingGoalMin: v })}
          format={(v) => `${v} phút`}
        />
      </div>
  );
}
