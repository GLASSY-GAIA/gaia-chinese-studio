"use client";
import { L } from "@/i18n/messages";
import { useEffect, useRef, useState } from "react";
import { MUSIC_GROUPS, MUSIC_LABELS } from "@/lib/audio/ambientEngine";
import { GHIBLI_MUSIC_ID } from "@/lib/audio/ghibli-bgm";
import { SFX_ORDER, SFX_SLOTS } from "@/lib/audio/ambient/sfx";
import { getUserAudio, onUserAudioChange } from "@/lib/audio/user-audio";
import { useAmbient } from "@/lib/state/ambient";
import { usePlayer } from "@/lib/state/player";
import { useRecorder } from "@/lib/state/recorder";
import { useSettings } from "@/lib/state/settings";
import type { CustomSfxId, MusicTrackId, SfxTrackId } from "@/lib/types/domain";
import { cx, RetroPopup, Slider } from "../ui/primitives";
import { PixelIcon } from "../ui/PixelIcon";

/*
 * The single 38px row above the reading sheet:
 *   [▶] [track ▾] [vol ▬▬] [🎧 Hiệu ứng âm thanh [N]]   (reading / speaking settings live in the global top bar)
 * It replaces the old right-hand settings column.
 */

export const stripBtn =
  "press inline-flex h-[26px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border-[1.5px] border-charcoal bg-paper px-2 text-[11.5px] font-semibold text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-blush-soft aria-expanded:bg-lavender";

const tinyBtn =
  "press inline-flex h-[22px] shrink-0 items-center justify-center rounded-md border-[1.5px] border-charcoal bg-paper px-1.5 text-[11px] font-semibold hover:bg-lavender";

const uploadBtn =
  "press inline-flex h-8 items-center rounded-md border-[1.5px] border-charcoal bg-rose px-2.5 text-[12px] font-bold text-cream shadow-[2px_2px_0_#37343A] hover:bg-rose-deep";

/** Hidden file input behind a button. */
function FilePick({
  accept,
  label,
  title,
  onFile,
  onFiles,
  className,
}: {
  accept: string;
  label: string;
  title: string;
  onFile?: (f: File) => void;
  /** Multi-select: all picked files at once. */
  onFiles?: (f: File[]) => void;
  className?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <>
      <button type="button" title={title} aria-label={title} onClick={() => ref.current?.click()} className={className ?? tinyBtn}>
        {label}
      </button>
      <input
        ref={ref}
        type="file"
        accept={accept}
        multiple={Boolean(onFiles)}
        className="hidden"
        onChange={(e) => {
          const list = [...(e.target.files ?? [])];
          if (onFiles && list.length) onFiles(list);
          else if (list[0]) onFile?.(list[0]);
          e.target.value = "";
        }}
      />
    </>
  );
}

const SOURCE_TAG: Record<string, string> = { user: L("file của bạn", "your file"), bundled: L("bản thu", "recording"), synth: L("tổng hợp", "synth"), none: L("chưa có file", "no file") };

function SfxRow({
  id,
  emoji,
  label,
  mine,
  custom,
}: {
  id: SfxTrackId;
  emoji: string;
  label: string;
  /** Name of the learner's replacement file for a built-in slot. */
  mine?: string;
  custom?: boolean;
}) {
  const s = useAmbient((st) => (st.mix.sfx as Partial<Record<SfxTrackId, { on: boolean; volume: number }>>)[id]);
  const toggle = useAmbient((st) => st.toggleSfx);
  const setVol = useAmbient((st) => st.setSfxVolume);
  const upload = useAmbient((st) => st.uploadSfx);
  const reset = useAmbient((st) => st.resetSfx);
  const remove = useAmbient((st) => st.deleteCustomSfx);
  const source = useAmbient((st) => st.sfxSources[id]);
  if (!s) return null;
  return (
    <div className={cx("flex items-center gap-1.5 border px-1.5 py-1", s.on ? "border-charcoal bg-blush-soft" : "border-transparent")}>
      <button
        type="button"
        onClick={() => void toggle(id)}
        aria-pressed={s.on}
        title={`${s.on ? L("Tắt", "Turn off") : L("Bật", "Turn on")} ${label}${mine ? ` · ${L("file của bạn", "your file")}: ${mine}` : ""}`}
        className={cx(
          "press flex w-[150px] shrink-0 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal px-1.5 py-0.5 text-left text-[11.5px] font-semibold",
          s.on ? "bg-rose text-cream shadow-[2px_2px_0_#37343A]" : "bg-paper text-charcoal",
        )}
      >
        <span aria-hidden className="w-4 text-center">{emoji}</span>
        <span className="truncate">{label}</span>
      </button>
      <Slider label={`${L("Âm lượng", "Volume")} ${label}`} labelWidth="hidden" min={0} max={100} value={s.volume} onChange={(v) => setVol(id, v)} format={(v) => `${v}%`} className="min-w-0 flex-1" />
      {custom ? (
        <button type="button" onClick={() => void remove(id as CustomSfxId)} title={`${L("Xoá", "Delete")} “${label}”`} aria-label={`${L("Xoá", "Delete")} ${label}`} className={tinyBtn}>
          🗑
        </button>
      ) : (
        <>
          <FilePick accept="audio/*" label="⤒" title={L(`Thay “${label}” bằng file của bạn`, `Replace “${label}” with your file`)} onFile={(f) => void upload(id, f)} />
          {mine && (
            <button type="button" onClick={() => void reset(id)} title={L("Bỏ file của bạn, dùng âm mặc định", "Remove your file and use the default sound")} aria-label={L("Bỏ file của bạn", "Remove your file")} className={tinyBtn}>
              ↺
            </button>
          )}
        </>
      )}
      {s.on && source && <span className="hidden w-14 shrink-0 truncate font-mono text-[9.5px] text-charcoal/50 sm:inline">{SOURCE_TAG[source]}</span>}
    </div>
  );
}

function SfxMixer() {
  const customList = useAmbient((s) => s.mix.custom);
  const add = useAmbient((s) => s.addCustomSfx);
  const ducked = useAmbient((s) => s.ducked);
  const [mine, setMine] = useState<Partial<Record<SfxTrackId, string>>>({});
  const [adding, setAdding] = useState(false);
  useEffect(() => {
    let alive = true;
    const load = () =>
      void Promise.all(SFX_ORDER.map(async (id) => [id, (await getUserAudio(`sfx:${id}`))?.name] as const)).then((rows) => {
        if (alive) setMine(Object.fromEntries(rows.filter(([, n]) => n)));
      });
    load();
    const off = onUserAudioChange(load);
    return () => {
      alive = false;
      off();
    };
  }, []);
  return (
    <div className="space-y-1 p-2.5">
      {SFX_ORDER.map((id) => (
        <SfxRow key={id} id={id} emoji={SFX_SLOTS[id].emoji} label={SFX_SLOTS[id].vi} mine={mine[id]} />
      ))}
      {customList.length > 0 && <p className="px-1 pt-1 font-mono text-[10px] font-bold text-charcoal/55">{L("HIỆU ỨNG CỦA BẠN", "YOUR SOUNDS")}</p>}
      {customList.map((c) => (
        <SfxRow key={c.id} id={c.id} emoji="🎧" label={c.name} custom />
      ))}
      <div className="flex items-center gap-2 border-t border-hairline pt-2">
        <FilePick
          accept="audio/mpeg,audio/mp3,audio/wav,audio/x-wav,audio/ogg,audio/*"
          className={uploadBtn}
          label={adding ? L("Đang thêm…", "Adding…") : L("+ Thêm hiệu ứng MP3/WAV", "+ Add MP3/WAV effect")}
          title={L("Thêm một lớp âm thanh từ file của bạn (lưu trong trình duyệt)", "Add a sound layer from your own file (kept in this browser)")}
          onFile={(f) => {
            setAdding(true);
            void add(f).finally(() => setAdding(false));
          }}
        />
        <span className="text-[10.5px] leading-snug text-charcoal/60">{ducked ? L("🔉 Đang nói / ghi âm — nhạc nền giảm còn 25%.", "🔉 Speech or recording — ambience lowered to 25%.") : L("Bật nhiều lớp cùng lúc.", "Layer several sounds at once.")}</span>
      </div>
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
  const [open, setOpen] = useState<"sfx" | null>(null);
  const sfxCount = Object.values(mix.sfx).filter((s) => s?.on).length;

  useEffect(() => {
    if (settingsHydrated && !useAmbient.getState().playing) hydrateAmbient();
  }, [settingsHydrated, hydrateAmbient]);

  const onOpen = (k: "sfx") => (v: boolean) => setOpen(v ? k : null);

  return (
    <div
      className="sticky top-[49px] z-20 flex h-[38px] items-center gap-2 border-[1.5px] border-charcoal bg-lavender px-1.5 shadow-[2px_2px_0_#DDD0D6]"
      aria-label={L("Thanh âm thanh nền và cài đặt", "Ambient sound and settings")}
    >
      <button
        type="button"
        onClick={() => void togglePlay()}
        aria-label={playing ? L("Tạm dừng nhạc nền", "Pause music") : L("Phát nhạc nền", "Play music")}
        aria-pressed={playing}
        className={cx(
          "press flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-charcoal text-[11px] shadow-[2px_2px_0_#37343A]",
          playing ? "bg-lavender text-cream" : "bg-paper text-charcoal",
        )}
      >
        <PixelIcon name={playing ? "pause" : "play"} />
      </button>
      <PixelIcon name="note" className="hidden sm:inline-block" />
      <select
        aria-label={L("Nhạc nền", "Background music")}
        value={mix.music ?? "off"}
        onChange={(e) => void setMusic(e.target.value === "off" ? null : (e.target.value as MusicTrackId))}
        className="h-[26px] min-w-[150px] max-w-[260px] flex-1 border-[1.5px] border-charcoal bg-paper px-1 text-[11.5px] text-charcoal"
      >
        {MUSIC_GROUPS.map((g) => (
          <optgroup key={g.id} label={g.label()}>
            {g.tracks.map((k) => (
              <option key={k} value={k}>
                {MUSIC_LABELS[k].emoji} {MUSIC_LABELS[k].label()}
              </option>
            ))}
          </optgroup>
        ))}
        <optgroup label={L("Ghibli piano (YouTube)", "Ghibli piano (YouTube)")}>
          <option value={GHIBLI_MUSIC_ID}>🎬 {L("Ghibli piano · 19 bài (YouTube)", "Ghibli piano · 19 pieces (YouTube)")}</option>
        </optgroup>
        <option value="off">{L("✕ Tắt nhạc nền", "✕ Music off")}</option>
      </select>
      <div className="hidden w-[104px] shrink-0 sm:block">
        <Slider label={L("Âm lượng nhạc", "Music volume")} labelWidth="hidden" min={0} max={100} value={mix.musicVolume} onChange={setMusicVolume} format={(v) => `${v}%`} />
      </div>
      <RetroPopup
        open={open === "sfx"}
        onOpenChange={onOpen("sfx")}
        title={L("Hiệu ứng âm thanh", "Sound effects")}
        tone="sage"
        align="left"
        width={440}
        trigger={(p) => (
          <button type="button" className={stripBtn} title={L("Hiệu ứng âm thanh", "Sound effects")} aria-label={L("Hiệu ứng âm thanh", "Sound effects")} {...p}>
            <PixelIcon name="headphones" /> <span className="hidden 2xl:inline">{L("Hiệu ứng âm thanh", "Sound effects")}</span>
            <span className="stamp h-4 bg-cream px-1 text-[10px]">[{sfxCount}]</span>
          </button>
        )}
      >
        <SfxMixer />
      </RetroPopup>
      {recording ? (
        <span className="stamp hidden shrink-0 animate-blink bg-rose text-cream xl:inline-flex" role="status">
          {L("● REC · nền đã giảm", "● REC · ambience lowered")}
        </span>
      ) : ducked && playing ? (
        <span className="stamp hidden shrink-0 bg-cream xl:inline-flex" role="status" data-testid="duck-badge">
          {L("🔉 nhạc nền 25%", "🔉 music at 25%")}
        </span>
      ) : null}

      <div className="ml-auto flex shrink-0 items-center gap-2">
        {ttsNotice && (
          <span className="stamp hidden max-w-[220px] truncate bg-amber/40 xl:inline-flex" role="status" title={ttsNotice}>
            {L("⚠ Giọng thiết bị", "⚠ Device voice")}
          </span>
        )}
      </div>
    </div>
  );
}
