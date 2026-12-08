"use client";
import { L } from "@/i18n/messages";
import { useEffect, useRef, useState } from "react";
import { BUILTIN_SOUNDTRACKS, youTubeId } from "@/lib/audio/bgm-catalog";
import { AUDIO_ACCEPT } from "@/lib/audio/bgm-custom";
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
  "press inline-flex h-8 items-center rounded-md border-[1.5px] border-charcoal bg-accent px-2.5 text-[12px] font-bold text-on-accent shadow-[2px_2px_0_#37343A] hover:bg-accent-hover";

/** Hidden file input behind a button. */
/** "My song · YouTube (1 track)": the learner's music in the same "Title · Subtitle (N tracks)" form as the built-in soundtracks. */
export const customTrackLabel = (title: string, kind: "YouTube" | "MP3") => `${title.trim() || kind} · ${kind} ${L("(1 bài)", "(1 track)")}`;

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
          s.on ? "bg-accent text-on-accent shadow-[2px_2px_0_#37343A]" : "bg-paper text-charcoal",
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

/** "+ Thêm nhạc YouTube / MP3": a link tab, a file tab, and the learner's list with 🗑. */
function AddMusic({ onDone }: { onDone: () => void }) {
  const [tab, setTab] = useState<"yt" | "file">("yt");
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const customYt = useAmbient((s) => s.customYt);
  const customFiles = useAmbient((s) => s.customFiles);
  const addYouTube = useAmbient((s) => s.addYouTube);
  const addFile = useAmbient((s) => s.addFile);
  const removeCustom = useAmbient((s) => s.removeCustom);
  const fileRef = useRef<HTMLInputElement>(null);
  const input = "h-8 w-full min-w-0 border-[1.5px] border-charcoal bg-paper px-2 text-[12px] placeholder:text-charcoal/40";
  const submit = async () => {
    setBusy(true);
    setMsg(null);
    try {
      if (tab === "yt") {
        if (!youTubeId(url)) throw new Error(L("Link YouTube chưa đúng (youtube.com/watch?v=…, youtu.be/…, /shorts/…).", "That doesn't look like a YouTube link (youtube.com/watch?v=…, youtu.be/…, /shorts/…)."));
        const it = await addYouTube(url, title);
        setMsg({ ok: true, text: it.chapters.length ? L(`Đã thêm · ${it.chapters.length} bài theo mốc thời gian`, `Added · ${it.chapters.length} chapters from the timestamps`) : L("Đã thêm (video không có mốc thời gian)", "Added (the video has no timestamps)") });
        setUrl("");
      } else {
        if (!file) throw new Error(L("Hãy chọn một tệp âm thanh.", "Choose an audio file."));
        await addFile(file, title);
        setMsg({ ok: true, text: L("Đã thêm tệp nhạc", "Music file added") });
        setFile(null);
      }
      setTitle("");
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : L("Không thêm được.", "Couldn't add it.") });
    } finally {
      setBusy(false);
    }
  };
  const tabBtn = (k: "yt" | "file", label: string) => (
    <button type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cx("press flex-1 rounded-md border-[1.5px] border-charcoal px-2 py-1 text-[11.5px] font-bold", tab === k ? "bg-lavender" : "bg-paper hover:bg-blush-soft")}>
      {label}
    </button>
  );
  const mine = [...customYt.map((x) => ({ id: x.id, label: `🎬 ${customTrackLabel(x.title, "YouTube")}` })), ...customFiles.map((x) => ({ id: x.id, label: `🎵 ${customTrackLabel(x.title, "MP3")}` }))];
  return (
    <div className="space-y-2 p-2.5" data-testid="add-music">
      <div className="flex gap-1.5" role="tablist">
        {tabBtn("yt", L("🔗 Link YouTube", "🔗 YouTube link"))}
        {tabBtn("file", L("🎵 Tải file MP3", "🎵 Upload MP3"))}
      </div>
      <form
        className="space-y-1.5"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        {tab === "yt" ? (
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=…" aria-label={L("Link YouTube", "YouTube link")} className={input} />
        ) : (
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => fileRef.current?.click()} className="press h-8 shrink-0 rounded-md border-[1.5px] border-charcoal bg-paper px-2.5 text-[12px] font-semibold hover:bg-blush-soft">
              {L("Chọn tệp", "Choose File")}
            </button>
            <span className="min-w-0 flex-1 truncate text-[11.5px] text-charcoal/70">{file ? file.name : L("Chưa chọn tệp (.mp3 .m4a .wav .ogg .opus)", "No file chosen (.mp3 .m4a .wav .ogg .opus)")}</span>
            <input ref={fileRef} type="file" accept={AUDIO_ACCEPT} className="hidden" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </div>
        )}
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={L("Tên bài (không bắt buộc)", "Title (optional)")} aria-label={L("Tên bài", "Title")} className={input} />
        <div className="flex items-center gap-2">
          <button type="submit" disabled={busy || (tab === "yt" ? !url.trim() : !file)} className={cx(uploadBtn, "disabled:opacity-50")}>
            {busy ? L("Đang thêm…", "Adding…") : L("+ Thêm & phát", "+ Add & play")}
          </button>
          {msg && (
            <span role="status" className={cx("text-[11px] leading-snug", msg.ok ? "text-sage-deep" : "text-rose-deep")}>
              {msg.text}
            </span>
          )}
        </div>
      </form>
      <div className="border-t-[1.5px] border-charcoal pt-1.5">
        <p className="font-mono text-[10px] font-bold">{L("NHẠC CỦA BẠN", "MY CUSTOM MUSIC")}</p>
        {mine.length ? (
          <ul className="mt-1 max-h-40 space-y-1 overflow-y-auto">
            {mine.map((m) => (
              <li key={m.id} className="flex items-center gap-1.5 border border-hairline bg-paper px-1.5 py-0.5 text-[11.5px]">
                <span className="min-w-0 flex-1 truncate" title={m.label}>
                  {m.label}
                </span>
                <button type="button" onClick={() => void removeCustom(m.id)} aria-label={L("Xóa", "Delete")} title={L("Xóa", "Delete")} className="press rounded-md px-1 hover:bg-blush-soft">
                  🗑
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-0.5 text-[11px] text-charcoal/55">{L("Chưa có. Thêm link YouTube hoặc tệp MP3 ở trên.", "Nothing yet. Add a YouTube link or an MP3 above.")}</p>
        )}
      </div>
      <button type="button" onClick={onDone} className="press text-[11px] font-semibold text-lavender-deep hover:text-rose">
        {L("Xong", "Done")}
      </button>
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
  const [open, setOpen] = useState<"sfx" | "music" | null>(null);
  const customYt = useAmbient((s) => s.customYt);
  const customFiles = useAmbient((s) => s.customFiles);
  const sfxCount = Object.values(mix.sfx).filter((s) => s?.on).length;

  useEffect(() => {
    if (settingsHydrated && !useAmbient.getState().playing) hydrateAmbient();
  }, [settingsHydrated, hydrateAmbient]);

  const onOpen = (k: "sfx" | "music") => (v: boolean) => setOpen(v ? k : null);

  return (
    <div
      className="sticky top-[49px] z-20 flex h-[38px] items-center gap-2 border-[1.5px] border-charcoal bg-lavender px-1.5 shadow-[2px_2px_0_var(--accent-shadow)]"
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
        onChange={(e) => {
          if (e.target.value === "add") return setOpen("music");
          void setMusic(e.target.value === "off" ? null : (e.target.value as MusicTrackId));
        }}
        className="h-[26px] min-w-[150px] max-w-[260px] flex-1 border-[1.5px] border-charcoal bg-paper px-1 text-[11.5px] text-charcoal"
      >
        {BUILTIN_SOUNDTRACKS.map((t) => (
          <option key={t.id} value={t.id}>
            🎬 {t.title()}
          </option>
        ))}
        {/* One flat list, no section heading: the learner's own music uses the same "Title · Subtitle (N tracks)" naming. */}
        {customYt.map((t) => (
          <option key={t.id} value={t.id}>
            🎬 {customTrackLabel(t.title, "YouTube")}
          </option>
        ))}
        {customFiles.map((t) => (
          <option key={t.id} value={t.id}>
            🎵 {customTrackLabel(t.title, "MP3")}
          </option>
        ))}
        <option value="add">{L("+ Thêm nhạc YouTube / MP3", "+ Add YouTube / MP3")}</option>
        <option value="off">{L("✕ Tắt nhạc nền", "✕ Music off")}</option>
      </select>
      <RetroPopup
        open={open === "music"}
        onOpenChange={onOpen("music")}
        title={L("Thêm nhạc nền", "Add background music")}
        tone="lavender"
        align="left"
        width={340}
        trigger={(p) => (
          <button type="button" className={cx(stripBtn, "px-1.5")} title={L("+ Thêm nhạc YouTube / MP3", "+ Add YouTube / MP3")} aria-label={L("+ Thêm nhạc YouTube / MP3", "+ Add YouTube / MP3")} data-testid="add-music-btn" {...p}>
            +
          </button>
        )}
      >
        <AddMusic onDone={() => setOpen(null)} />
      </RetroPopup>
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
        <span className="stamp hidden shrink-0 animate-blink bg-accent text-on-accent xl:inline-flex" role="status">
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
