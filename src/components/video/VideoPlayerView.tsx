"use client";
import { EDITION } from "@/config/appEdition";
import { levelLabel } from "@/config/editions";
import { findFolded, indexLine, matchLine, parseQuery } from "@/lib/video/subtitle-search";
import { L } from "@/i18n/messages";
import { withPinyin } from "@/lib/nlp/ensure";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { create } from "zustand";
import { sentenceTranslation } from "@/lib/nlp/text";
import { targetFor, useRecorder } from "@/lib/state/recorder";
import { mergedCoverage, savedFor, useSaved } from "@/lib/state/saved";
import { useSpeaking } from "@/lib/state/speaking";
import { useSettings } from "@/lib/state/settings";
import { selectedUnit, useVideo } from "@/lib/state/video";
import { getRepository } from "@/lib/storage/repository";
import { formatClock } from "@/lib/video/subtitles";
import type { ContentSentence } from "@/lib/types/domain";
import { InteractiveChineseSentence } from "../sentence/InteractiveChineseSentence";
import { PixelMeter, RecElapsed } from "../speaking/RecordingTimer";
import { cx, IconButton, Kbd, Meter, WindowCard } from "../ui/primitives";
import { SaveHeartButton } from "../ui/SaveHeart";
import { PixelIcon } from "../ui/PixelIcon";
import { EdgeControls } from "../ui/ChunkEdge";
import { SpeakingResultCard } from "../speaking/SpeakingResultCard";
import { YouTubeFrame } from "./YouTubeFrame";
import { BilibiliFrame } from "./BilibiliFrame";

/** Practice key whose KẾT QUẢ LUYỆN NÓI is open under the transport bar (the video shrinks meanwhile). */
const useSlot = create<{ key: string | null; setKey(k: string | null): void }>((set) => ({ key: null, setKey: (key) => set({ key }) }));
const useResultOpen = () => {
  const key = useSlot((s) => s.key);
  return useSpeaking((s) => Boolean(key && s.byKey[key]));
};

/** The picture + interactive subtitle band. */
function Screen() {
  const content = useVideo((s) => s.content);
  const attach = useVideo((s) => s.attach);
  const sentences = useVideo((s) => s.sentences);
  const active = useVideo((s) => s.active);
  const playing = useVideo((s) => s.playing);
  const toggle = useVideo((s) => s.toggle);
  const layers = useSettings((s) => s.settings.videoLayers);
  const [src, setSrc] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  const yt = content?.sourceType === "youtube" && content.youtubeVideoId ? content.youtubeVideoId : null;
  const bili = content?.sourceType === "bilibili" && content.bilibiliBvid ? content.bilibiliBvid : null;
  /** A link video (YouTube or Bilibili): played by the site's own player, never loaded from storage. */
  const youtube = yt ?? bili;
  const resumeAt = useMemo(() => {
    const s = content ? useVideo.getState().sentences[content.progressCursor] : undefined;
    return s?.startMs ? Math.max(0, s.startMs - 80) / 1000 : undefined;
  }, [content?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!content || youtube) return;
    let release: (() => void) | undefined;
    let alive = true;
    void getRepository()
      .mediaSource(content)
      .then((m) => {
        if (!alive) return m?.release();
        if (!m) setMissing(true);
        else {
          release = m.release;
          setSrc(m.url);
        }
      });
    return () => {
      alive = false;
      release?.();
    };
  }, [content?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (youtube) return;
    attach(ref.current);
    return () => attach(null);
  }, [attach, src, youtube]);

  const range = useVideo((s) => s.range);
  const extendRange = useVideo((s) => s.extendRange);
  const shrinkRange = useVideo((s) => s.shrinkRange);
  const extendStart = useVideo((s) => s.extendStart);
  const shrinkStart = useVideo((s) => s.shrinkStart);
  const clearRange = useVideo((s) => s.clearRange);
  // The strip shows the whole merged chunk when lines are merged, otherwise the playing line.
  const chunkEdits = useVideo((s) => s.chunkEdits);
  const editTranslation = useVideo((s) => s.editTranslation);
  const line = useMemo(() => selectedUnit({ sentences, active, range, chunkEdits }), [sentences, active, range, chunkEdits]);
  const first = range?.start ?? active;
  const last = range?.end ?? active;
  const pinyinMode = useSettings((s) => s.settings.pinyinMode);
  const anyLayer = layers.zh || pinyinMode !== "hidden" || layers.vi;

  // The iframe players draw their own 16:9 picture: size them to cover the frame, centred, and let
  // the frame clip the overflow (a few px top/bottom or left/right), so there are never side bars.
  const frameRef = useRef<HTMLDivElement>(null);
  const [cover, setCover] = useState<{ width: number; height: number }>();
  useEffect(() => {
    const el = frameRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const fit = () => {
      const { width: w, height: h } = el.getBoundingClientRect();
      if (!w || !h) return;
      setCover(w / h > 16 / 9 ? { width: w, height: Math.ceil((w * 9) / 16) } : { width: Math.ceil((h * 16) / 9), height: h });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const compact = useResultOpen();
  return (
    <div className="relative bg-charcoal">
      {/*
        Full column width, edge to edge: 16:9 on small screens; on lg a fixed 245–280px band (205–225px
        while KẾT QUẢ LUYỆN NÓI is open) so the room fits one screen. The picture covers the band
        (object-cover for files, a cover-sized iframe for YouTube / Bilibili): no side bars.
      */}
      <div
        ref={frameRef}
        className={cx(
          "relative aspect-video w-full overflow-hidden transition-[height] duration-300 lg:aspect-auto",
          compact ? "lg:h-[clamp(205px,calc(100dvh-575px),225px)]" : "lg:h-[clamp(245px,calc(100dvh-505px),280px)]",
        )}
        data-testid="video-frame"
      >
        {bili ? (
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={cover}>
            <BilibiliFrame bvid={bili} cid={content?.bilibiliCid ?? null} page={content?.bilibiliPage ?? 1} start={resumeAt} durationMs={content?.durationMs} onMedia={attach} title={content?.title} className="!aspect-auto h-full" />
            {/* Clicks on the picture go through the app's clock; Bilibili's own bar (volume, fullscreen) stays reachable below. */}
            {playing && <button type="button" aria-label={L("Tạm dừng (Space)", "Pause (Space)")} onClick={() => void toggle()} className="absolute inset-x-0 top-0 bottom-11 z-[5] cursor-pointer bg-transparent" data-testid="bilibili-shield" />}
          </div>
        ) : yt ? (
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={cover}>
            <YouTubeFrame videoId={yt} start={resumeAt} onMedia={attach} title={content?.title} className="!aspect-auto h-full" />
          </div>
        ) : missing ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center text-sm text-cream">
            <span className="font-pixel text-xs">{L("KHÔNG TÌM THẤY VIDEO", "VIDEO NOT FOUND")}</span>
            {L("Video gốc không có trên thiết bị này. Bản ghi phụ đề vẫn dùng được bên dưới.", "The original video isn't on this device. The transcript below still works.")}
          </div>
        ) : (
          <video
            ref={ref}
            src={src ?? undefined}
            playsInline
            preload="auto"
            onClick={() => void toggle()}
            className="block h-full w-full cursor-pointer bg-charcoal object-cover"
            aria-label={content?.title}
          />
        )}
        {!playing && (src || youtube) && (
          <button
            type="button"
            onClick={() => void toggle()}
            aria-label={L("Phát (Space)", "Play (Space)")}
            className="press absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-charcoal bg-cream text-xl text-charcoal shadow-[3px_3px_0_#37343A] hover:bg-blush"
          >
            ▶
          </button>
        )}
      </div>
      {line && anyLayer && (
        <div className="border-t-[1.5px] border-charcoal bg-paper px-3 py-1.5">
          {range && line.startMs != null && (
            <div className="mb-1 flex items-center justify-center gap-2" role="status">
              <span className="stamp bg-lavender">
                {L("Đang gộp", "Merging")} {last - first + 1} {L("câu", "lines")} · {formatClock(line.startMs)}–{formatClock(line.endMs ?? line.startMs)}
              </span>
              <button type="button" className={cx(rangeBtn, "h-6 bg-blush")} onClick={clearRange} title={L("Trở về một câu", "Back to a single sentence")}>
                {L("Đặt lại", "Reset")}
              </button>
            </div>
          )}
          <div className="flex items-center gap-2">
            <EdgeControls side="left" onAdd={extendStart} addDisabled={first <= 0} onRemove={shrinkStart} removeDisabled={first >= last} />
            <div className="min-w-0 flex-1" aria-live="polite">
              {layers.zh ? (
                <InteractiveChineseSentence
                  key={line.id}
                  sentence={line}
                  variant="subtitle"
                  showActions={false}
                  showPractice={false}
                  active
                  translationMode={layers.vi ? "sentence" : "hidden"}
                  showHanViet={false}
                  sourceTitle={content?.title}
                  editableTranslation
                  onSaveTranslation={(text) => editTranslation(line, text)}
                />
              ) : (
                // Chinese hidden (listening drill): only the helper layers that are switched on.
                <div className="text-center">
                  {pinyinMode !== "hidden" && <p className="text-lg text-rose-deep">{withPinyin(line).pinyinText}</p>}
                  {layers.vi && (
                    <p lang="vi" className="text-base text-ink-soft">
                      {sentenceTranslation(line)}
                    </p>
                  )}
                </div>
              )}
            </div>
            <EdgeControls side="right" onAdd={extendRange} addDisabled={last >= sentences.length - 1} onRemove={shrinkRange} removeDisabled={first >= last} />
          </div>
        </div>
      )}
    </div>
  );
}

/** Scrubber: subtitle lines as ticks, click to seek. */
function Scrubber() {
  const durationMs = useVideo((s) => s.durationMs || s.content?.durationMs || 0);
  const currentMs = useVideo((s) => s.currentMs);
  const sentences = useVideo((s) => s.sentences);
  const seek = useVideo((s) => s.seek);
  const pct = (ms: number) => (durationMs ? (ms / durationMs) * 100 : 0);
  return (
    <div className="flex items-center gap-2 px-3 py-1.5">
      <span className="w-11 font-mono text-[11px] tabular-nums text-charcoal">{formatClock(currentMs)}</span>
      <div
        role="slider"
        tabIndex={0}
        aria-label={L("Vị trí video", "Video position")}
        aria-valuemin={0}
        aria-valuemax={Math.round(durationMs / 1000)}
        aria-valuenow={Math.round(currentMs / 1000)}
        className="relative h-4 flex-1 cursor-pointer border-[1.5px] border-charcoal bg-cream"
        onPointerDown={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          seek(((e.clientX - r.left) / r.width) * durationMs);
        }}
      >
        {sentences.map((s) =>
          s.startMs != null && s.endMs != null ? (
            pct(s.startMs) < 100 ? (
              <span
                key={s.id}
                className="absolute inset-y-[3px] bg-lavender"
                style={{ left: `${pct(s.startMs)}%`, width: `${Math.min(100 - pct(s.startMs), Math.max(0.3, pct(s.endMs - s.startMs)))}%` }}
              />
            ) : null
          ) : null,
        )}
        <span className="absolute inset-y-0 left-0 bg-rose/70" style={{ width: `${pct(currentMs)}%` }} />
        <span className="absolute -top-[3px] h-[18px] w-[3px] bg-charcoal" style={{ left: `calc(${pct(currentMs)}% - 1px)` }} />
      </div>
      <span className="w-11 text-right font-mono text-[11px] tabular-nums text-charcoal/60">{formatClock(durationMs)}</span>
    </div>
  );
}

const RATES = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;

/** ONE control row: ⏮ ▶ [🎙 Luyện nói G] ⏭ 🔁 ⏸ [1×] ♡ — the mic stays the hero. R repeats the current line on / off. */
function Transport() {
  const v = useVideo();
  const rate = useSettings((s) => s.settings.videoRate);
  const autoPause = useSettings((s) => s.settings.videoAutoPause);
  const update = useSettings((s) => s.update);
  const recording = useRecorder((s) => s.recording);
  const toggleRec = useRecorder((s) => s.toggle);
  // A merged range (Gộp câu) is practised and saved as one unit.
  const line = selectedUnit(v);
  const saved = useSaved((s) => (line ? Boolean(savedFor(s, line)) : false));
  const toggleSave = useSaved((s) => s.toggleSentence);
  const small = "h-7! w-7! @[400px]:h-8! @[400px]:w-8!";

  return (
    <div className="@container border-t-[1.5px] border-charcoal px-2 py-1.5" data-testid="video-transport">
      <div className="flex flex-nowrap items-center justify-center gap-1 @[400px]:gap-1.5">
      <IconButton label={L("Câu trước (A / ←)", "Previous sentence (A / ←)")} onClick={v.prev} className={small}>
        <PixelIcon name="skip-back" size={18} />
      </IconButton>
      <button
        type="button"
        onClick={() => void v.toggle()}
        aria-label={v.playing ? L("Tạm dừng (Space)", "Pause (Space)") : L("Phát (Space)", "Play (Space)")}
        className="press flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-charcoal bg-lavender @[400px]:h-9 @[400px]:w-9 text-base text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-blush"
      >
        <PixelIcon name={v.playing ? "pause" : "play"} size={18} />
      </button>
      <button
        type="button"
        onClick={() => void toggleRec(line ? targetFor(line) : null)}
        disabled={!line}
        aria-pressed={recording}
        data-rec-stop={recording || undefined}
        aria-label={recording ? L("Dừng & chấm điểm (G)", "Stop & score (G)") : L("Nhại theo câu này (G)", "Shadow this sentence (G)")}
        className={cx(
          "press mx-0.5 flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-charcoal px-3 text-[13.5px] @[400px]:h-10 @[400px]:px-3.5 @[400px]:text-[14px] font-extrabold text-on-accent shadow-[3px_3px_0_#37343A] disabled:opacity-50",
          recording ? "animate-pulse-rec bg-accent-hover" : "bg-accent hover:bg-accent-hover",
        )}
      >
        <PixelIcon name="mic" size={18} />
        {recording ? (
          <>
            <RecElapsed />
            <PixelMeter />
            <PixelIcon name="stop" />
            {L("Dừng & chấm", "Stop & score")}
          </>
        ) : (
          <span className="hidden @[380px]:inline">{L("Luyện nói", "Speak")}</span>
        )}
        <Kbd className="border-cream text-cream">G</Kbd>
      </button>
      <IconButton label={L("Câu sau (→)", "Next sentence (→)")} onClick={v.next} className={small}>
        <PixelIcon name="skip-forward" size={18} />
      </IconButton>
      <IconButton label={L("Lặp câu hiện tại (R)", "Repeat current sentence (R)")} active={v.loopSentence} onClick={() => v.setLoop(!v.loopSentence)} className={small}>
        <PixelIcon name="loop" size={18} />
      </IconButton>
      <IconButton label={L("Tự dừng sau mỗi câu", "Auto-pause after each line")} active={autoPause} onClick={() => update({ videoAutoPause: !autoPause })} className={small}>
        <PixelIcon name="pause" size={18} />
      </IconButton>
      <select
        aria-label={L("Tốc độ phát", "Playback speed")}
        title={L("Tốc độ phát", "Playback speed")}
        value={String(RATES.find((r) => Math.abs(rate - r) < 0.01) ?? 1)}
        onChange={(e) => v.setRate(Number(e.target.value))}
        className="h-7 shrink-0 cursor-pointer border-[1.5px] border-charcoal bg-paper px-0.5 font-mono @[400px]:h-8 @[400px]:px-1 text-[11.5px] font-bold text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-blush-soft"
      >
        {RATES.map((r) => (
          <option key={r} value={r}>
            {r}×
          </option>
        ))}
      </select>
      <IconButton label={L("Lưu câu thành clip (S)", "Save sentence as clip (S)")} active={saved} onClick={() => line && void toggleSave(line, v.content?.title ?? null)} className={small}>
        <PixelIcon name={saved ? "heart" : "heart-empty"} size={18} />
      </IconButton>
      </div>
    </div>
  );
}

const rangeBtn = "press inline-flex h-7 items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-paper px-2 text-[11.5px] font-semibold hover:bg-lavender disabled:opacity-40";

/**
 * The slot under the transport bar stays empty while watching. After a take (🎙 Luyện nói / G) it
 * shows KẾT QUẢ LUYỆN NÓI for the line or merged chunk that was practised, until [×] closes it.
 */
function SpeakingSlot() {
  const key = useSlot((s) => s.key);
  const setKey = useSlot((s) => s.setKey);
  useEffect(
    () =>
      useRecorder.subscribe((s, prev) => {
        if (s.recording && !prev.recording && s.targetKey) setKey(s.targetKey);
      }),
    [setKey],
  );
  useEffect(() => () => setKey(null), [setKey]);
  const practice = useSpeaking((s) => (key ? s.byKey[key] : undefined));
  const dismiss = useSpeaking((s) => s.dismiss);
  const toggleRec = useRecorder((s) => s.toggle);
  const next = useVideo((s) => s.next);
  if (!key || !practice) return null;
  return (
    <div data-testid="video-speaking-slot">
      <SpeakingResultCard
        practice={practice}
        layout="strip"
        onRetry={() => {
          const line = selectedUnit(useVideo.getState());
          void toggleRec(line ? targetFor(line) : null);
        }}
        onDismiss={() => {
          dismiss(key);
          setKey(null);
        }}
        onNext={next}
      />
    </div>
  );
}

function FollowToggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={cx("press rounded-md border border-charcoal px-1.5 text-[10.5px] font-semibold", on ? "bg-accent text-on-accent" : "bg-paper")}
      title={L("Tự cuộn theo câu đang phát", "Auto-scroll to the playing line")}
    >
      {on ? L("⇣ Theo dõi", "⇣ Follow") : L("⇣ Tắt", "⇣ Off")}
    </button>
  );
}

/** Scrollable synchronized transcript. Click a line to seek; the current line keeps itself in view. */
function ShortcutHint() {
  if (useResultOpen()) return null;
  return <p className="hidden font-mono text-[10.5px] text-charcoal/55 md:block">{L("Space phát · G luyện nói · R lặp câu · A/D câu trước/sau · S lưu clip · Shift+Click gộp câu", "Space play · G speak · R repeat · A/D prev/next · S save clip · Shift+Click merge lines")}</p>;
}

/**
 * One subtitle line. Memoized with stable callbacks, so moving the playhead re-renders two rows
 * (old and new active line) instead of the whole transcript; `row-cv` lets the browser skip
 * layout and paint for lines far off screen (800-line transcripts scroll at full frame rate).
 */
const TranscriptRow = memo(function TranscriptRow({ s, i, isActive, inRange, saved, coverId, title, processing }: { s: ContentSentence; i: number; isActive: boolean; inRange: boolean; saved: boolean; coverId?: string; title: string | null; processing: boolean }) {
  const onActivate = useCallback(() => useVideo.getState().seekToLine(i), [i]);
  const onSaveTranslation = useCallback((text: string) => useVideo.getState().editTranslation(s, text), [s]);
  return (
    <li
      data-line={i}
      // Shift+Click selects every line from the anchor to here (merged practice / clip).
      onClickCapture={(e) => {
        if (!e.shiftKey) return;
        e.preventDefault();
        e.stopPropagation();
        window.getSelection()?.removeAllRanges();
        useVideo.getState().selectTo(i);
      }}
      className={cx(
        "row-cv group/row flex gap-2 px-2.5 py-2",
        inRange ? "bg-lavender/60 shadow-[inset_3px_0_0_var(--accent-alt-deep)]" : isActive ? "bg-blush-soft shadow-[inset_3px_0_0_var(--accent-mid)]" : "hover:bg-cream-deep",
        inRange && isActive && "shadow-[inset_3px_0_0_var(--accent-mid)]",
      )}
    >
      <button
        type="button"
        onClick={() => useVideo.getState().seekToLine(i, true)}
        className={cx(
          "press mt-1 h-6 shrink-0 rounded-md border border-charcoal px-1.5 font-mono text-[10.5px] tabular-nums",
          isActive ? "bg-accent text-on-accent" : "bg-paper text-charcoal hover:bg-lavender",
        )}
        aria-label={L(`Phát từ ${formatClock(s.startMs ?? 0)}`, `Play from ${formatClock(s.startMs ?? 0)}`)}
      >
        {formatClock(s.startMs ?? 0)}
      </button>
      <div className="min-w-0 flex-1">
        <InteractiveChineseSentence
          sentence={s}
          variant="list"
          showActions={false}
          showPractice={false}
          sourceTitle={title ?? undefined}
          onActivate={onActivate}
          editableTranslation
          translating={processing}
          onSaveTranslation={onSaveTranslation}
        />
      </div>
      <SaveHeartButton
        saved={saved || Boolean(coverId)}
        rowActive={isActive}
        // A line saved only as part of a merged clip unsaves that whole clip (every merged row empties together).
        onToggle={() => void (coverId && !saved ? useSaved.getState().remove(coverId) : useSaved.getState().toggleSentence(s, title))}
        className="mt-0.5"
      />
    </li>
  );
});

function Transcript() {
  const content = useVideo((s) => s.content);
  const sentences = useVideo((s) => s.sentences);
  const active = useVideo((s) => s.active);
  const range = useVideo((s) => s.range);
  const bySentence = useSaved((s) => s.bySentence);
  const savedItems = useSaved((s) => s.items);
  // Lines inside a clip saved from merged lines show a filled heart too.
  const covered = useMemo(() => mergedCoverage(savedItems, content?.id, sentences), [savedItems, content?.id, sentences]);
  const box = useRef<HTMLDivElement>(null);
  const [follow, setFollow] = useState(true);

  useEffect(() => {
    if (!follow || !box.current) return;
    const el = box.current.querySelector<HTMLElement>(`[data-line="${active}"]`);
    if (!el) return;
    const b = box.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.top < b.top + 8 || r.bottom > b.bottom - 8) box.current.scrollTo({ top: box.current.scrollTop + (r.top - b.top) - b.height / 3, behavior: "smooth" });
  }, [active, follow]);

  const processing = content?.status === "processing";
  const [query, setQuery] = useState("");
  const index = useMemo(() => sentences.map((s) => indexLine({ zh: s.rawText, pinyin: s.pinyinText ?? "", tr: s.viTranslation })), [sentences]);
  const q = useMemo(() => parseQuery(query), [query]);
  const rows = useMemo(() => sentences.map((s, i) => ({ s, i })).filter(({ i }) => !q || matchLine(index[i], q)), [sentences, index, q]);

  // Soft highlight of the matched text in the visible rows (CSS Custom Highlight API; no-op where unsupported).
  useEffect(() => {
    const hl = typeof CSS !== "undefined" ? (CSS as unknown as { highlights?: Map<string, unknown> }).highlights : undefined;
    const H = (globalThis as unknown as { Highlight?: new (...r: Range[]) => unknown }).Highlight;
    if (!hl || !H) return;
    hl.delete("sub-search");
    const el = box.current;
    if (!q || !el) return;
    const ranges: Range[] = [];
    for (const li of Array.from(el.querySelectorAll<HTMLElement>("li[data-line]")).slice(0, 200)) {
      const nodes: Text[] = [];
      const walk = document.createTreeWalker(li, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => (n.parentElement?.closest('[lang="zh-Latn-pinyin"],button[aria-label]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
      });
      for (let n = walk.nextNode(); n; n = walk.nextNode()) nodes.push(n as Text);
      const text = nodes.map((n) => n.data).join("");
      const at = (pos: number): [Text, number] | null => {
        let o = 0;
        for (const n of nodes) {
          if (pos <= o + n.data.length) return [n, pos - o];
          o += n.data.length;
        }
        return null;
      };
      const spans = q.zh ? findFolded(text, q.zh, true) : findFolded(text, q.tr);
      for (const [a, b] of spans) {
        const s0 = at(a);
        const s1 = at(b);
        if (!s0 || !s1) continue;
        const r = document.createRange();
        r.setStart(s0[0], s0[1]);
        r.setEnd(s1[0], s1[1]);
        ranges.push(r);
      }
    }
    hl.set("sub-search", new H(...ranges));
    return () => void hl.delete("sub-search");
  }, [q, rows]);

  return (
    <WindowCard
      title={`${L("Phụ đề", "Subtitles")} · ${sentences.length}${processing ? `/${content?.sentenceCount}` : ""} ${L("câu", "lines")}`}
      tone="lavender"
      actions={<FollowToggle on={follow} onChange={setFollow} />}
      // A grid item stretches to the row (the player column) by default, which left the card taller than
      // its scroll box: a blank band under the list. Pin it to the top and let the list fill the card.
      className="flex flex-col lg:-ml-[1.5px] lg:h-full lg:min-h-0 lg:shadow-none!"
      bodyClassName="flex min-h-0 flex-1 flex-col"
    >
      <SubtitleSearch value={query} onChange={setQuery} matches={q ? rows.length : null} total={sentences.length} />
      <div ref={box} className="max-h-[46vh] overflow-y-auto overscroll-contain lg:max-h-none lg:min-h-0 lg:flex-1">
        <ol className="divide-y divide-hairline/50">
          {rows.map(({ s, i }) => (
            <TranscriptRow
              key={s.id}
              s={s}
              i={i}
              isActive={i === active}
              inRange={range !== null && i >= range.start && i <= range.end}
              saved={Boolean(bySentence[s.id])}
              coverId={covered[s.id]}
              title={content?.title ?? null}
              processing={processing}
            />
          ))}
          {q && rows.length === 0 && (
            <li className="px-3 py-4 text-center text-[12px] text-charcoal/60" data-testid="subtitle-search-empty">
              {L("Không có dòng phụ đề nào khớp.", "No subtitle lines match.")}
            </li>
          )}
          {processing && <li className="h-8 animate-pulse bg-cream-deep" />}
        </ol>
      </div>
    </WindowCard>
  );
}

/** Compact search strip under the Phụ đề header: Hanzi (simplified/traditional), toneless pinyin, translation. */
function SubtitleSearch({ value, onChange, matches, total }: { value: string; onChange: (v: string) => void; matches: number | null; total: number }) {
  return (
    <label className="flex h-7 shrink-0 items-center gap-1.5 rounded-none border-b-[1.5px] border-charcoal bg-[#FFFDF9] px-2.5" data-testid="subtitle-search">
      <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" shapeRendering="crispEdges" className="shrink-0 text-charcoal/70">
        <path fill="currentColor" d="M3 0h4v1H3zM2 1h1v1H2zM7 1h1v1H7zM1 2h1v4H1zM8 2h1v4H8zM2 6h1v1H2zM7 6h1v1H7zM3 7h4v1H3zM8 7h1v1H8zM9 8h1v1H9zM10 9h1v1h-1zM11 10h1v1h-1z" />
      </svg>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          e.stopPropagation();
          if (e.key === "Escape") {
            onChange("");
            e.currentTarget.blur();
          }
        }}
        placeholder={L("Tìm phụ đề (Hán, pinyin, nghĩa)…", "Search subtitles (Hanzi, pinyin, meaning)…")}
        aria-label={L("Tìm trong phụ đề", "Search subtitles")}
        className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-charcoal/40"
      />
      {matches !== null && (
        <>
          <span className="stamp h-4 shrink-0 bg-lavender font-mono text-[10px] tabular-nums" data-testid="subtitle-search-count">
            {matches}/{total}
          </span>
          <button type="button" onClick={() => onChange("")} aria-label={L("Xóa tìm kiếm", "Clear search")} className="press flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[13px] font-bold leading-none hover:bg-blush-soft">
            ×
          </button>
        </>
      )}
    </label>
  );
}

export function VideoPlayerView() {
  const content = useVideo((s) => s.content);
  if (!content) return null;
  return (
    // lg+: locked to the viewport — the player column fits, only the Phụ đề list scrolls.
    <div className="mt-3 grid gap-4 lg:-mt-[1.5px] lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,3fr)_minmax(320px,2fr)] lg:gap-0 lg:overflow-hidden">
      <div className="space-y-3 lg:min-h-0 lg:space-y-1.5 lg:overflow-y-auto lg:overscroll-contain">
        <section className="border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A] lg:shadow-none">
          <header className="titlebar bg-lavender">
            <h2 className="min-w-0 flex-1 truncate">{L("TRÌNH PHÁT", "PLAYER")}</h2>
            <span className="flex gap-1 font-sans text-[10.5px] tracking-normal">
              {content.subtitleFormat && <span className="stamp h-4 bg-cream">{content.subtitleFormat.toUpperCase()}</span>}
              {content.hskEstimate && <span className="stamp h-4 bg-cream">≈ {levelLabel(EDITION, content.hskEstimate)}</span>}
              <span className="stamp h-4 bg-cream">{L("VI", "EN")}: {content.viTrack === "file" ? L("phụ đề", "subtitles") : L("máy dịch", "machine")}</span>
            </span>
          </header>
          <Screen />
          <Scrubber />
          <Transport />
          <Meter
            value={content.sentenceCount ? (content.processedSentences / content.sentenceCount) * 100 : 100}
            className={cx("h-1 border-x-0 border-b-0", content.status !== "processing" && "hidden")}
            color="bg-lavender-deep"
          />
        </section>
        <SpeakingSlot />
        <ShortcutHint />
      </div>
      <Transcript />
    </div>
  );
}
