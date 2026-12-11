"use client";
import { useEffect, useState } from "react";
import { MUSIC_LABELS, SFX_LABELS, SFX_ORDER } from "@/lib/audio/ambient/layers";
import { useAmbient } from "@/lib/state/ambient";
import { usePlayer } from "@/lib/state/player";
import { useRecorder } from "@/lib/state/recorder";
import { useSettings } from "@/lib/state/settings";
import type { MusicTrackId } from "@/lib/types/domain";
import { SpeakingSettings } from "../speaking/SpeakingSettings";
import { cx, RetroPopup, Slider } from "../ui/primitives";
import { ReadingSettings } from "./ReadingSettings";

/*
 * The single 38px row above the reading sheet:
 *   [▶] [track ▾] [vol ▬▬] [🎧 Hiệu ứng âm thanh [N]]          [⚙ Đọc & Giọng đọc] [🎙 Cài đặt luyện nói]
 * It replaces the old right-hand settings column.
 */

export const stripBtn =
  "press inline-flex h-[26px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border-[1.5px] border-charcoal bg-paper px-2 text-[11.5px] font-semibold text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-blush-soft aria-expanded:bg-lavender";

function SfxMixer() {
  const mix = useAmbient((s) => s.mix);
  const toggle = useAmbient((s) => s.toggleSfx);
  const setVol = useAmbient((s) => s.setSfxVolume);
  const ducked = useAmbient((s) => s.ducked);
  return (
    <div className="space-y-1 p-2.5">
      {SFX_ORDER.map((id) => {
        const s = mix.sfx[id];
        const l = SFX_LABELS[id];
        return (
          <div key={id} className={cx("flex items-center gap-2 border px-1.5 py-1", s.on ? "border-charcoal bg-blush-soft" : "border-transparent")}>
            <button
              type="button"
              onClick={() => void toggle(id)}
              aria-pressed={s.on}
              className={cx(
                "press flex w-[170px] shrink-0 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal px-1.5 py-0.5 text-left text-[11.5px] font-semibold",
                s.on ? "bg-rose text-cream shadow-[2px_2px_0_#37343A]" : "bg-paper text-charcoal",
              )}
            >
              <span aria-hidden className="w-4 text-center">{l.emoji}</span>
              <span className="truncate" title={l.en}>
                {l.vi}
              </span>
            </button>
            <Slider label={`Âm lượng ${l.vi}`} labelWidth="hidden" min={0} max={100} value={s.volume} onChange={(v) => setVol(id, v)} format={(v) => `${v}%`} className="flex-1" />
          </div>
        );
      })}
      <p className="border-t border-hairline pt-1.5 text-[10.5px] leading-snug text-charcoal/60">
        {ducked ? "🎙 Đang ghi âm — mọi âm thanh nền đã tắt tạm." : "Bật nhiều hiệu ứng cùng lúc. Khi bạn bấm 🎙 Luyện nói, nhạc & hiệu ứng tự lặng đi (0,2 s) rồi trở lại (0,4 s)."}
      </p>
    </div>
  );
}

export function UtilityStrip() {
  const playing = useAmbient((s) => s.playing);
  const mix = useAmbient((s) => s.mix);
  const togglePlay = useAmbient((s) => s.togglePlay);
  const setMusic = useAmbient((s) => s.setMusic);
  const setMusicVolume = useAmbient((s) => s.setMusicVolume);
  const hydrateAmbient = useAmbient((s) => s.hydrate);
  const ducked = useAmbient((s) => s.ducked);
  const recording = useRecorder((s) => s.recording);
  const settingsHydrated = useSettings((s) => s.hydrated);
  const ttsNotice = usePlayer((s) => s.ttsNotice);
  const [open, setOpen] = useState<"sfx" | "read" | "speak" | null>(null);
  const sfxCount = Object.values(mix.sfx).filter((s) => s.on).length;

  useEffect(() => {
    if (settingsHydrated && !useAmbient.getState().playing) hydrateAmbient();
  }, [settingsHydrated, hydrateAmbient]);

  const onOpen = (k: "sfx" | "read" | "speak") => (v: boolean) => setOpen(v ? k : null);

  return (
    <div
      className="sticky top-[49px] z-20 flex h-[38px] items-center gap-2 border-[1.5px] border-charcoal bg-lavender px-1.5 shadow-[2px_2px_0_#DDD0D6]"
      aria-label="Thanh âm thanh nền và cài đặt"
    >
      <button
        type="button"
        onClick={() => void togglePlay()}
        aria-label={playing ? "Tạm dừng nhạc nền" : "Phát nhạc nền"}
        aria-pressed={playing}
        className={cx(
          "press flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-charcoal text-[11px] shadow-[2px_2px_0_#37343A]",
          playing ? "bg-rose text-cream" : "bg-paper text-charcoal",
        )}
      >
        {playing ? "❚❚" : "▶"}
      </button>
      <select
        aria-label="Nhạc nền"
        value={mix.music ?? "off"}
        onChange={(e) => void setMusic(e.target.value === "off" ? null : (e.target.value as MusicTrackId))}
        className="h-[26px] min-w-0 max-w-[230px] shrink border-[1.5px] border-charcoal bg-paper px-1 text-[11.5px] text-charcoal"
      >
        {(Object.keys(MUSIC_LABELS) as MusicTrackId[]).map((k) => (
          <option key={k} value={k}>
            {MUSIC_LABELS[k].emoji} {MUSIC_LABELS[k].vi}
          </option>
        ))}
        <option value="off">✕ Tắt nhạc nền (Music Off)</option>
      </select>
      <div className="hidden w-[104px] shrink-0 sm:block">
        <Slider label="Âm lượng nhạc" labelWidth="hidden" min={0} max={100} value={mix.musicVolume} onChange={setMusicVolume} format={(v) => `${v}%`} />
      </div>
      <RetroPopup
        open={open === "sfx"}
        onOpenChange={onOpen("sfx")}
        title="AMBIENT_MIXER.SYS"
        tone="sage"
        align="left"
        width={410}
        trigger={(p) => (
          <button type="button" className={stripBtn} {...p}>
            🎧 <span className="hidden lg:inline">Hiệu ứng âm thanh</span>
            <span className="stamp h-4 bg-cream px-1 text-[10px]">[{sfxCount}]</span>
          </button>
        )}
      >
        <SfxMixer />
      </RetroPopup>
      {(ducked || recording) && (
        <span className="stamp hidden shrink-0 animate-blink bg-rose text-cream xl:inline-flex" role="status">
          ● REC · nền đã giảm
        </span>
      )}

      <div className="ml-auto flex shrink-0 items-center gap-2">
        {ttsNotice && (
          <span className="stamp hidden max-w-[220px] truncate bg-amber/40 xl:inline-flex" role="status" title={ttsNotice}>
            ⚠ Giọng thiết bị
          </span>
        )}
        <RetroPopup
          open={open === "read"}
          onOpenChange={onOpen("read")}
          title="AUDIO_SETTINGS.CFG"
          tone="lavender"
          width={360}
          trigger={(p) => (
            <button type="button" className={stripBtn} {...p}>
              ⚙ <span className="hidden sm:inline">Đọc &amp; Giọng đọc</span>
            </button>
          )}
        >
          <ReadingSettings />
        </RetroPopup>
        <RetroPopup
          open={open === "speak"}
          onOpenChange={onOpen("speak")}
          title="SPEAKING_WEIGHTS.CFG"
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
