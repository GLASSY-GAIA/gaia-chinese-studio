"use client";
import { useState } from "react";
import { MUSIC_LABELS, SFX_LABELS } from "@/lib/audio/ambient/layers";
import { newId } from "@/lib/storage/repository";
import { useAmbient } from "@/lib/state/ambient";
import { useRecorder } from "@/lib/state/recorder";
import { useSettings } from "@/lib/state/settings";
import type { MusicTrackId, SfxTrackId } from "@/lib/types/domain";
import { Button, cx, Slider, WindowCard } from "../ui/primitives";

function TrackGrid<T extends string>({
  items,
  value,
  onPick,
}: {
  items: Record<T, { vi: string; emoji: string }>;
  value: T | null;
  onPick: (v: T | null) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {(Object.keys(items) as T[]).map((k) => (
        <button
          key={k}
          onClick={() => onPick(value === k ? null : k)}
          aria-pressed={value === k}
          className={cx(
            "flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors",
            value === k ? "bg-rose text-white shadow-sm" : "bg-cream-deep text-charcoal/75 hover:bg-blush",
          )}
        >
          <span>{items[k].emoji}</span>
          <span className="truncate">{items[k].vi}</span>
        </button>
      ))}
    </div>
  );
}

/** Dual-channel ambient studio: Music (ch.1) + SFX (ch.2), presets, auto-duck while recording. */
export function AmbientStudio() {
  const a = useAmbient();
  const recording = useRecorder((s) => s.recording);
  const presets = useSettings((s) => s.settings.ambientPresets);
  const duckLevel = useSettings((s) => s.settings.ambientDuckLevel);
  const update = useSettings((s) => s.update);
  const [name, setName] = useState("");

  const savePreset = () => {
    const p = {
      id: newId(),
      name: name.trim() || `${a.music ? MUSIC_LABELS[a.music].vi : "—"} + ${a.sfx ? SFX_LABELS[a.sfx].vi : "—"}`,
      music: a.music,
      musicVolume: a.musicVolume,
      sfx: a.sfx,
      sfxVolume: a.sfxVolume,
    };
    update({ ambientPresets: [...presets, p].slice(-8) });
    setName("");
  };

  return (
    <WindowCard
      title="Phòng âm thanh"
      tone="sage"
      actions={a.ducked || recording ? <span className="rounded-full bg-rose px-2 py-0.5 text-[10px] font-bold text-white">Đang giảm âm 🎙</span> : null}
    >
      <div className="space-y-4 p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wide text-charcoal/50">
            <span>Kênh 1 · Nhạc</span>
          </div>
          <TrackGrid<MusicTrackId> items={MUSIC_LABELS} value={a.music} onPick={(v) => void a.setMusic(v)} />
          <Slider label="Âm lượng" min={0} max={100} value={a.musicVolume} onChange={a.setMusicVolume} format={(v) => `${v}%`} />
        </div>
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wide text-charcoal/50">Kênh 2 · Hiệu ứng</div>
          <TrackGrid<SfxTrackId> items={SFX_LABELS} value={a.sfx} onPick={(v) => void a.setSfx(v)} />
          <Slider label="Âm lượng" min={0} max={100} value={a.sfxVolume} onChange={a.setSfxVolume} format={(v) => `${v}%`} />
        </div>
        <Slider
          label="Khi ghi âm"
          min={0}
          max={50}
          value={Math.round(duckLevel * 100)}
          onChange={(v) => update({ ambientDuckLevel: v / 100 })}
          format={(v) => (v === 0 ? "Tắt hẳn" : `${v}%`)}
        />

        <div className="space-y-2 border-t border-charcoal/10 pt-3">
          <div className="text-[11px] font-bold uppercase tracking-wide text-charcoal/50">Preset của bạn</div>
          {presets.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {presets.map((p) => (
                <span key={p.id} className="group inline-flex items-center rounded-full bg-lavender/60 text-xs">
                  <button className="py-1 pl-3 pr-1" onClick={() => void a.applyPreset(p)}>
                    {p.name}
                  </button>
                  <button
                    aria-label={`Xoá ${p.name}`}
                    className="px-2 py-1 text-charcoal/40 hover:text-rose"
                    onClick={() => update({ ambientPresets: presets.filter((x) => x.id !== p.id) })}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tên preset…"
              className="h-8 min-w-0 flex-1 rounded-full border border-charcoal/10 bg-white px-3 text-xs"
            />
            <Button size="sm" onClick={savePreset} disabled={!a.music && !a.sfx}>
              Lưu
            </Button>
          </div>
        </div>
      </div>
    </WindowCard>
  );
}
