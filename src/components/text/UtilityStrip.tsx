"use client";
import { useEffect, useRef, useState } from "react";
import { MUSIC_LABELS } from "@/lib/audio/ambient/layers";
import { SFX_ORDER, SFX_SLOTS } from "@/lib/audio/ambient/sfx";
import { bgmPosition, trackFiles } from "@/lib/audio/bgm";
import { bgmId, bgmIndex, DEFAULT_BGM_TRACKS, formatTimestamp, parseTrackList, tracksToText } from "@/lib/audio/bgm-tracks";
import { getUserAudio, onUserAudioChange } from "@/lib/audio/user-audio";
import { useAmbient } from "@/lib/state/ambient";
import { usePlayer } from "@/lib/state/player";
import { useRecorder } from "@/lib/state/recorder";
import { useSettings } from "@/lib/state/settings";
import type { CustomSfxId, MusicTrackId, SfxTrackId, SynthTrackId } from "@/lib/types/domain";
import { SpeakingSettings } from "../speaking/SpeakingSettings";
import { cx, RetroPopup, Segmented, Slider } from "../ui/primitives";
import { PixelIcon } from "../ui/PixelIcon";
import { ReadingSettings } from "./ReadingSettings";

/*
 * The single 38px row above the reading sheet:
 *   [▶] [track ▾] [vol ▬▬] [🎧 Hiệu ứng âm thanh [N]]          [⚙ Đọc & Giọng đọc] [🎙 Cài đặt luyện nói]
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

const SOURCE_TAG: Record<string, string> = { user: "file của bạn", bundled: "bản thu", synth: "tổng hợp", none: "chưa có file" };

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
        title={`${s.on ? "Tắt" : "Bật"} ${label}${mine ? ` · file của bạn: ${mine}` : ""}`}
        className={cx(
          "press flex w-[150px] shrink-0 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal px-1.5 py-0.5 text-left text-[11.5px] font-semibold",
          s.on ? "bg-rose text-cream shadow-[2px_2px_0_#37343A]" : "bg-paper text-charcoal",
        )}
      >
        <span aria-hidden className="w-4 text-center">{emoji}</span>
        <span className="truncate">{label}</span>
      </button>
      <Slider label={`Âm lượng ${label}`} labelWidth="hidden" min={0} max={100} value={s.volume} onChange={(v) => setVol(id, v)} format={(v) => `${v}%`} className="min-w-0 flex-1" />
      {custom ? (
        <button type="button" onClick={() => void remove(id as CustomSfxId)} title={`Xoá “${label}”`} aria-label={`Xoá ${label}`} className={tinyBtn}>
          🗑
        </button>
      ) : (
        <>
          <FilePick accept="audio/*" label="⤒" title={`Thay “${label}” bằng file của bạn`} onFile={(f) => void upload(id, f)} />
          {mine && (
            <button type="button" onClick={() => void reset(id)} title="Bỏ file của bạn, dùng âm mặc định" aria-label="Bỏ file của bạn" className={tinyBtn}>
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
      {customList.length > 0 && <p className="px-1 pt-1 font-mono text-[10px] font-bold text-charcoal/55">HIỆU ỨNG CỦA BẠN</p>}
      {customList.map((c) => (
        <SfxRow key={c.id} id={c.id} emoji="🎧" label={c.name} custom />
      ))}
      <div className="flex items-center gap-2 border-t border-hairline pt-2">
        <FilePick
          accept="audio/mpeg,audio/mp3,audio/wav,audio/x-wav,audio/ogg,audio/*"
          className={uploadBtn}
          label={adding ? "Đang thêm…" : "+ Thêm hiệu ứng MP3/WAV"}
          title="Thêm một lớp âm thanh từ file của bạn (lưu trong trình duyệt)"
          onFile={(f) => {
            setAdding(true);
            void add(f).finally(() => setAdding(false));
          }}
        />
        <span className="text-[10.5px] leading-snug text-charcoal/60">{ducked ? "🎙 Đang ghi âm — âm thanh nền tạm tắt." : "Bật nhiều lớp cùng lúc."}</span>
      </div>
    </div>
  );
}

/** BGM slicer settings: the file, loop vs continue, and the timestamp editor. */
function BgmSettings() {
  const source = useAmbient((s) => s.bgmSource);
  const error = useAmbient((s) => s.bgmError);
  const mode = useAmbient((s) => s.mix.bgmMode);
  const music = useAmbient((s) => s.mix.music);
  const setMode = useAmbient((s) => s.setBgmMode);
  const setTracks = useAmbient((s) => s.setBgmTracks);
  const uploadBgm = useAmbient((s) => s.uploadBgm);
  const uploadTracks = useAmbient((s) => s.uploadBgmTracks);
  const removeBgm = useAmbient((s) => s.removeBgm);
  const setMusic = useAmbient((s) => s.setMusic);
  const custom = useSettings((s) => s.settings.bgmTracks);
  const tracks = custom ?? DEFAULT_BGM_TRACKS;
  const [text, setText] = useState(() => tracksToText(tracks));
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [pos, setPos] = useState<number | null>(null);
  const idx = bgmIndex(music);
  const [own, setOwn] = useState<Map<number, string>>(new Map());

  useEffect(() => {
    const t = setInterval(() => setPos(bgmPosition()?.time ?? null), 500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    let alive = true;
    const load = () => void trackFiles(tracks.length).then((m) => alive && setOwn(m));
    load();
    const off = onUserAudioChange(load);
    return () => {
      alive = false;
      off();
    };
  }, [tracks.length]);

  return (
    <div className="space-y-3 p-3 text-xs">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <FilePick
            accept="audio/mpeg,audio/mp3,audio/*"
            label={busy ? "Đang lưu…" : "📂 Tải file nhạc MP3"}
            title="Tải file nhạc MP3 (lưu trong trình duyệt)"
            className={uploadBtn}
            onFile={async (f) => {
              setBusy(true);
              await uploadBgm(f);
              setBusy(false);
            }}
          />
          <FilePick
            accept="audio/mpeg,audio/mp3,audio/*"
            label={busy ? "Đang lưu…" : `📂 Tải ${tracks.length} bài (chọn nhiều file)`}
            title="Chọn cùng lúc các file đã cắt sẵn (01 - …mp3, 02 - …mp3…); mỗi file thành một bài"
            className={uploadBtn}
            onFiles={async (files) => {
              setBusy(true);
              const r = await uploadTracks(files);
              setBusy(false);
              setNote(`Đã nạp ${r.matched} bài${r.ignored ? ` · bỏ qua ${r.ignored} file thừa` : ""}.`);
            }}
          />
          {(source?.kind === "upload" || source?.kind === "tracks") && (
            <button type="button" onClick={() => void removeBgm()} className={tinyBtn}>
              Xóa file
            </button>
          )}
        </div>
        <p className="text-[11px] leading-snug text-charcoal/65">
          {source ? (
            <>
              {source.kind === "tracks" ? (
                <>
                  Đang dùng: <b>{source.count}/{tracks.length} bài riêng</b> (lưu trong trình duyệt)
                  {source.name && source.count < tracks.length && <> · bài còn lại cắt từ {source.name}</>}
                </>
              ) : (
                <>
                  Đang dùng: <b className="break-all">{source.name}</b>
                  {source.kind === "auto" ? " (tự nạp)" : " (lưu trong trình duyệt)"}
                </>
              )}
            </>
          ) : (
            <>
              Chưa có file. Mỗi bài vẫn bấm nghe được: ứng dụng phát một <b>bản hộp nhạc / piano gốc</b> cùng không khí. Tải file của bạn lên để nghe đúng bản
              nhạc; file chỉ nằm trong trình duyệt này.
            </>
          )}
        </p>
        {error && <p className="text-[11px] font-semibold text-rose-deep">⚠ {error}</p>}
        {note && note.startsWith("Đã nạp") && <p className="text-[11px] font-semibold text-sage-deep">✓ {note}</p>}
      </div>

      <Segmented<"loop" | "continue">
        label="Chế độ phát"
        size="sm"
        value={mode}
        onChange={setMode}
        options={[
          { value: "loop", label: "Lặp lại bài này" },
          { value: "continue", label: "Phát nối tiếp" },
        ]}
      />

      <div className="space-y-1">
        <p className="font-semibold">
          Danh sách bài ({tracks.length}){idx !== null && pos !== null && <span className="ml-1 font-mono font-normal text-charcoal/55">▸ {formatTimestamp(pos)}</span>}
        </p>
        <ol className="max-h-[150px] overflow-y-auto border border-charcoal bg-paper">
          {tracks.map((t, i) => (
            <li key={`${t.startSec}-${i}`}>
              <button
                type="button"
                onClick={() => void setMusic(bgmId(i))}
                title={own.has(i) || (source && (source.kind !== "tracks" || source.name)) ? undefined : "Chưa có file: phát bản hộp nhạc gốc cùng không khí"}
                className={cx("flex w-full gap-2 px-2 py-0.5 text-left hover:bg-blush-soft", idx === i && "bg-blush font-semibold")}
              >
                <span className="w-[70px] shrink-0 whitespace-nowrap font-mono text-[10.5px] tabular-nums text-charcoal/60" title={own.has(i) ? `File riêng: ${own.get(i)}` : undefined}>
                  {own.has(i) ? "♪ riêng" : source && (source.kind !== "tracks" || source.name) ? formatTimestamp(t.startSec) : "♫ hộp nhạc"}
                </span>
                <span className="truncate">{t.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <details className="border-t border-hairline pt-2">
        <summary className="cursor-pointer font-semibold">⏱ Sửa danh sách timestamp</summary>
        <p className="mt-1 text-[10.5px] text-charcoal/60">Mỗi dòng một bài: “0:04:46 Tên bài”. Bài cuối kết thúc ở cuối file.</p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={7}
          spellCheck={false}
          aria-label="Mốc thời gian"
          className="mt-1 w-full resize-y border-[1.5px] border-charcoal bg-paper p-1.5 font-mono text-[11px] leading-snug"
        />
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            className={tinyBtn}
            onClick={() => {
              const { tracks: parsed, errors } = parseTrackList(text);
              if (!parsed.length) {
                setNote("Không đọc được mốc nào.");
                return;
              }
              setTracks(parsed);
              setText(tracksToText(parsed));
              setNote(errors.length ? `Đã lưu ${parsed.length} bài · bỏ qua dòng ${errors.join(", ")}` : `Đã lưu ${parsed.length} bài.`);
            }}
          >
            Lưu mốc
          </button>
          <button
            type="button"
            className={tinyBtn}
            onClick={() => {
              setTracks(null);
              setText(tracksToText(DEFAULT_BGM_TRACKS));
              setNote("Đã khôi phục 19 bài mặc định.");
            }}
          >
            Khôi phục mặc định
          </button>
          {note && <span className="text-[10.5px] text-charcoal/60">{note}</span>}
        </div>
      </details>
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
  const [open, setOpen] = useState<"sfx" | "read" | "speak" | "bgm" | null>(null);
  const bgmFallback = useAmbient((s) => s.bgmFallback && bgmIndex(s.mix.music) !== null);
  const [soundTab, setSoundTab] = useState<"sfx" | "bgm">("sfx");
  const custom = useSettings((s) => s.settings.bgmTracks);
  const bgmTracks = custom ?? DEFAULT_BGM_TRACKS;
  const sfxCount = Object.values(mix.sfx).filter((s) => s?.on).length;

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
          playing ? "bg-lavender text-cream" : "bg-paper text-charcoal",
        )}
      >
        <PixelIcon name={playing ? "pause" : "play"} />
      </button>
      <PixelIcon name="note" className="hidden sm:inline-block" />
      <select
        aria-label="Nhạc nền"
        value={mix.music ?? "off"}
        onChange={(e) => void setMusic(e.target.value === "off" ? null : (e.target.value as MusicTrackId))}
        className="h-[26px] min-w-[150px] max-w-[260px] flex-1 border-[1.5px] border-charcoal bg-paper px-1 text-[11.5px] text-charcoal"
      >
        <optgroup label="Nhạc có sẵn">
          {(Object.keys(MUSIC_LABELS) as SynthTrackId[]).map((k) => (
            <option key={k} value={k}>
              {MUSIC_LABELS[k].emoji} {MUSIC_LABELS[k].vi}
            </option>
          ))}
        </optgroup>
        <optgroup label={`Nhạc nền ${bgmTracks.length} bài`}>
          {bgmTracks.map((t, i) => (
            <option key={`${t.startSec}-${i}`} value={bgmId(i)}>
              {i + 1}. {t.title}
            </option>
          ))}
        </optgroup>
        <option value="off">✕ Tắt nhạc nền</option>
      </select>
      {bgmFallback && (
        <button
          type="button"
          onClick={() => {
            setSoundTab("bgm");
            setOpen("sfx");
          }}
          title="Đang phát bản hộp nhạc gốc thay thế. Tải file nhạc của bạn trong 🎧 Hiệu ứng âm thanh → Nhạc nền."
          className="hidden shrink-0 whitespace-nowrap text-[10.5px] text-charcoal/65 underline decoration-dotted hover:text-charcoal md:inline"
        >
          ♫ bản hộp nhạc · tải file của bạn trong 🎧
        </button>
      )}
      <div className="hidden w-[104px] shrink-0 sm:block">
        <Slider label="Âm lượng nhạc" labelWidth="hidden" min={0} max={100} value={mix.musicVolume} onChange={setMusicVolume} format={(v) => `${v}%`} />
      </div>
      <RetroPopup
        open={open === "sfx"}
        onOpenChange={onOpen("sfx")}
        title="Hiệu ứng âm thanh"
        tone="sage"
        align="left"
        width={440}
        trigger={(p) => (
          <button type="button" className={stripBtn} title="Hiệu ứng âm thanh · nhạc nền của bạn" aria-label="Hiệu ứng âm thanh" {...p}>
            <PixelIcon name="headphones" /> <span className="hidden 2xl:inline">Hiệu ứng âm thanh</span>
            <span className="stamp h-4 bg-cream px-1 text-[10px]">[{sfxCount}]</span>
          </button>
        )}
      >
        <div className="flex gap-1 border-b border-hairline px-2.5 pt-2" role="tablist" aria-label="Âm thanh">
          {(
            [
              ["sfx", "Hiệu ứng"],
              ["bgm", `Nhạc nền ${bgmTracks.length} bài · tải file`],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={soundTab === k}
              onClick={() => setSoundTab(k)}
              className={cx("-mb-px border-[1.5px] px-2.5 py-1 text-[11.5px] font-semibold", soundTab === k ? "border-charcoal border-b-paper bg-paper" : "border-transparent text-charcoal/60 hover:text-charcoal")}
            >
              {label}
            </button>
          ))}
        </div>
        {soundTab === "sfx" ? <SfxMixer /> : <BgmSettings />}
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
          title="Đọc & Giọng đọc"
          tone="lavender"
          width={360}
          trigger={(p) => (
            <button type="button" className={stripBtn} title="Đọc & Giọng đọc" aria-label="Đọc & Giọng đọc" {...p}>
              <PixelIcon name="gear" /> <span className="hidden 2xl:inline">Đọc &amp; Giọng đọc</span>
            </button>
          )}
        >
          <ReadingSettings />
        </RetroPopup>
        <RetroPopup
          open={open === "speak"}
          onOpenChange={onOpen("speak")}
          title="Cài đặt luyện nói"
          tone="blush"
          width={340}
          trigger={(p) => (
            <button type="button" className={cx(stripBtn, "bg-blush")} title="Cài đặt luyện nói" aria-label="Cài đặt luyện nói" {...p}>
              <PixelIcon name="sliders" /> <span className="hidden 2xl:inline">Cài đặt luyện nói</span>
            </button>
          )}
        >
          <SpeakingSettings />
        </RetroPopup>
      </div>
    </div>
  );
}
