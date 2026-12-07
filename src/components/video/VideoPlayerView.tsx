"use client";
import { withPinyin } from "@/lib/nlp/ensure";
import { useEffect, useMemo, useRef, useState } from "react";
import { sentenceTranslation } from "@/lib/nlp/text";
import { targetFor, useRecorder } from "@/lib/state/recorder";
import { savedFor, useSaved } from "@/lib/state/saved";
import { useSettings } from "@/lib/state/settings";
import { selectedUnit, useVideo } from "@/lib/state/video";
import { getRepository } from "@/lib/storage/repository";
import { clipWindow } from "@/lib/video/clip";
import { formatClock } from "@/lib/video/subtitles";
import { InteractiveChineseSentence } from "../sentence/InteractiveChineseSentence";
import { PixelMeter, RecElapsed } from "../speaking/RecordingTimer";
import { cx, IconButton, Kbd, Meter, Tag, WindowCard } from "../ui/primitives";
import { SaveHeartButton } from "../ui/SaveHeart";
import { PixelIcon } from "../ui/PixelIcon";
import { ClipExportButton } from "./ClipExportButton";
import { YouTubeFrame } from "./YouTubeFrame";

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

  const youtube = content?.sourceType === "youtube" && content.youtubeVideoId ? content.youtubeVideoId : null;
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
  const line = useMemo(() => selectedUnit({ sentences, active, range }), [sentences, active, range]);
  const first = range?.start ?? active;
  const last = range?.end ?? active;
  const pinyinMode = useSettings((s) => s.settings.pinyinMode);
  const anyLayer = layers.zh || pinyinMode !== "hidden" || layers.vi;

  return (
    <div className="relative bg-charcoal">
      <div className="relative">
        {youtube ? (
          <YouTubeFrame videoId={youtube} start={resumeAt} onMedia={attach} title={content?.title} />
        ) : missing ? (
          <div className="flex aspect-video flex-col items-center justify-center gap-2 p-6 text-center text-sm text-cream">
            <span className="font-pixel text-xs">MEDIA_NOT_FOUND</span>
            Video gốc không có trên thiết bị này. Bản ghi phụ đề vẫn dùng được bên dưới.
          </div>
        ) : (
          <video
            ref={ref}
            src={src ?? undefined}
            playsInline
            preload="auto"
            onClick={() => void toggle()}
            className="block aspect-video w-full cursor-pointer bg-charcoal"
            aria-label={content?.title}
          />
        )}
        {!playing && (src || youtube) && (
          <button
            type="button"
            onClick={() => void toggle()}
            aria-label="Phát (Space)"
            className="press absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-charcoal bg-cream text-xl text-charcoal shadow-[3px_3px_0_#37343A] hover:bg-blush"
          >
            ▶
          </button>
        )}
      </div>
      {line && anyLayer && (
        <div className="border-t-[1.5px] border-charcoal bg-paper px-2 py-2">
          {range && line.startMs != null && (
            <div className="mb-1 flex items-center justify-center gap-2" role="status">
              <span className="stamp bg-lavender">
                Đang gộp {last - first + 1} câu · {formatClock(line.startMs)}–{formatClock(line.endMs ?? line.startMs)}
              </span>
              <button type="button" className={cx(rangeBtn, "h-6 bg-blush")} onClick={clearRange} title="Trở về một câu">
                Đặt lại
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
        aria-label="Vị trí video"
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

/** ⏮ ▶ [🎙 Luyện nói] ⏭ ↻ 🔁 ⏸ ½× ♡ — the mic stays the hero, like TEXT. */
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

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 border-t-[1.5px] border-charcoal px-3 py-2.5">
      <IconButton label="Câu trước (A / ←)" onClick={v.prev}>
        <PixelIcon name="skip-back" size={20} />
      </IconButton>
      <button
        type="button"
        onClick={() => void v.toggle()}
        aria-label={v.playing ? "Tạm dừng (Space)" : "Phát (Space)"}
        className="press flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-charcoal bg-lavender text-base text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-blush"
      >
        <PixelIcon name={v.playing ? "pause" : "play"} size={20} />
      </button>
      <button
        type="button"
        onClick={() => void toggleRec(line ? targetFor(line) : null)}
        disabled={!line}
        aria-pressed={recording}
        data-rec-stop={recording || undefined}
        aria-label={recording ? "Dừng & chấm điểm (M)" : "Nhại theo câu này (M)"}
        className={cx(
          "press mx-1 flex h-12 min-w-[184px] items-center justify-center gap-2 rounded-full border-2 border-charcoal px-5 text-[15px] font-extrabold text-cream shadow-[3px_3px_0_#37343A] disabled:opacity-50",
          recording ? "animate-pulse-rec bg-rose-deep" : "bg-rose hover:bg-rose-deep",
        )}
      >
        <PixelIcon name="mic" size={20} />
        {recording ? (
          <>
            <RecElapsed />
            <PixelMeter />
            <PixelIcon name="stop" />
            Dừng &amp; chấm
          </>
        ) : (
          "Luyện nói"
        )}
        <Kbd className="border-cream text-cream">M</Kbd>
      </button>
      <IconButton label="Câu sau (→)" onClick={v.next}>
        <PixelIcon name="skip-forward" size={20} />
      </IconButton>
      <IconButton label="Phát lại câu (R)" onClick={v.repeatSentence}>
        <PixelIcon name="repeat-one" size={20} />
      </IconButton>
      <IconButton label="Lặp câu hiện tại (L)" active={v.loopSentence} onClick={() => v.setLoop(!v.loopSentence)}>
        <PixelIcon name="loop" size={20} />
      </IconButton>
      <IconButton label="Tự dừng sau mỗi câu" active={autoPause} onClick={() => update({ videoAutoPause: !autoPause })}>
        <PixelIcon name="pause" size={20} />
      </IconButton>
      <div role="radiogroup" aria-label="Tốc độ" className="inline-flex border-[1.5px] border-charcoal bg-paper">
        {RATES.map((r, i) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={Math.abs(rate - r) < 0.01}
            onClick={() => v.setRate(r)}
            className={cx("h-[33px] px-2 font-mono text-[11px] font-bold", i > 0 && "border-l border-charcoal", Math.abs(rate - r) < 0.01 ? "bg-rose text-cream" : "text-charcoal hover:bg-blush-soft")}
          >
            {r === 1 ? "1×" : `${r}×`}
          </button>
        ))}
      </div>
      <IconButton label="Lưu câu thành clip (S)" active={saved} onClick={() => line && void toggleSave(line, v.content?.title ?? null)}>
        <PixelIcon name={saved ? "heart" : "heart-empty"} size={20} />
      </IconButton>
    </div>
  );
}

const rangeBtn = "press inline-flex h-7 items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-paper px-2 text-[11.5px] font-semibold hover:bg-lavender disabled:opacity-40";

/** Previous / current / next lines with the full sentence toolset on the current line or merged range. */
/** "+" / "−" pair on one edge of the subtitle strip: grow or trim the merged chunk on that side. */
function EdgeControls({ side, onAdd, addDisabled, onRemove, removeDisabled }: { side: "left" | "right"; onAdd: () => void; addDisabled: boolean; onRemove: () => void; removeDisabled: boolean }) {
  const left = side === "left";
  const addLabel = left ? "Thêm 1 câu trước" : "Thêm 1 câu sau";
  const removeLabel = left ? "Bớt 1 câu đầu" : "Bớt 1 câu cuối";
  return (
    <div className="flex shrink-0 flex-col items-center justify-center gap-1" role="group" aria-label={left ? "Đầu đoạn" : "Cuối đoạn"}>
      <button type="button" className={edgeBtn} onClick={onAdd} disabled={addDisabled} title={addLabel} aria-label={addLabel}>
        <PixelIcon name="plus" />
      </button>
      <button type="button" className={edgeBtn} onClick={onRemove} disabled={removeDisabled} title={removeLabel} aria-label={removeLabel}>
        <PixelIcon name="minus" />
      </button>
    </div>
  );
}

const edgeBtn =
  "press flex h-6 w-7 items-center justify-center rounded-md border-[1.5px] border-charcoal bg-paper shadow-[2px_2px_0_#37343A] hover:bg-lavender active:translate-x-px active:translate-y-px active:shadow-none disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none disabled:hover:bg-paper";

function FocusPanel() {
  const content = useVideo((s) => s.content);
  const sentences = useVideo((s) => s.sentences);
  const active = useVideo((s) => s.active);
  const range = useVideo((s) => s.range);
  const stopAtMs = useVideo((s) => s.stopAtMs);
  const playRange = useVideo((s) => s.playRange);
  const pause = useVideo((s) => s.pause);
  const next = useVideo((s) => s.next);
  const seekToLine = useVideo((s) => s.seekToLine);
  const unit = useMemo(() => selectedUnit({ sentences, active, range }), [sentences, active, range]);
  const savedItem = useSaved((s) => (unit ? savedFor(s, unit) : undefined));
  const durationMs = useVideo((s) => s.durationMs);
  const first = range?.start ?? active;
  const last = range?.end ?? active;
  const prev = sentences[first - 1];
  const nxt = sentences[last + 1];

  if (!unit)
    return (
      <WindowCard title="CÂU HIỆN TẠI" tone="blush" raised>
        <p className="p-4 text-sm text-charcoal/60">Bấm ▶ hoặc chọn một dòng trong bản ghi để bắt đầu.</p>
      </WindowCard>
    );

  const clip = savedItem?.clipStartMs != null && savedItem.clipEndMs != null ? savedItem : null;
  const win = clip ? clipWindow({ startMs: clip.clipStartMs!, endMs: clip.clipEndMs!, preRollMs: clip.preRollMs ?? 1500, postRollMs: clip.postRollMs ?? 2000 }, durationMs || null) : null;
  const total = content?.sentenceCount ?? sentences.length;
  const merged = range !== null;

  return (
    <WindowCard
      title={`${merged ? `GỘP CÂU ${first + 1}–${last + 1}` : `CÂU ${active + 1}`}/${total} · ${formatClock(unit.startMs ?? 0)}–${formatClock(unit.endMs ?? 0)}`}
      tone="blush"
      raised
    >
      <div className="space-y-2 p-3 md:p-4">
        {prev && (
          <button type="button" onClick={() => seekToLine(first - 1)} className="block w-full truncate text-left font-zh text-sm text-charcoal/45 hover:text-charcoal" lang="zh-Hans">
            ↑ {prev.rawText}
          </button>
        )}
        <div>
          <div className="min-w-0 flex-1">
            <InteractiveChineseSentence
              key={unit.id}
              sentence={unit}
              variant="subtitle"
              active
              sourceTitle={content?.title}
              playing={stopAtMs !== null}
              playLabel={merged ? "▸ Xem đoạn" : "▸ Xem câu"}
              onPlay={() => (stopAtMs !== null ? pause() : playRange())}
              onNext={next}
            />
          </div>
        </div>
        {nxt && (
          <button type="button" onClick={() => seekToLine(last + 1)} className="block w-full truncate text-left font-zh text-sm text-charcoal/45 hover:text-charcoal" lang="zh-Hans">
            ↓ {nxt.rawText}
          </button>
        )}
        {clip && win && content && (
          <div className="flex flex-wrap items-center gap-2 border-t border-hairline pt-2 text-[11px] text-charcoal/70">
            <Tag className="bg-sage">✂ CLIP {formatClock(win.fromMs)}–{formatClock(win.toMs)}</Tag>
            <span>chỉ lưu mốc thời gian, không sao chép video</span>
            {content.sourceType !== "youtube" && <span className="ml-auto">
              <ClipExportButton
                contentId={content.id}
                startMs={clip.clipStartMs!}
                endMs={clip.clipEndMs!}
                preRollMs={clip.preRollMs ?? 1500}
                postRollMs={clip.postRollMs ?? 2000}
              />
            </span>}
          </div>
        )}
      </div>
    </WindowCard>
  );
}

function FollowToggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={cx("press rounded-md border border-charcoal px-1.5 text-[10.5px] font-semibold", on ? "bg-rose text-cream" : "bg-paper")}
      title="Tự cuộn theo câu đang phát"
    >
      {on ? "⇣ Theo dõi" : "⇣ Tắt"}
    </button>
  );
}

/** Scrollable synchronized transcript. Click a line to seek; the current line keeps itself in view. */
function Transcript() {
  const content = useVideo((s) => s.content);
  const sentences = useVideo((s) => s.sentences);
  const active = useVideo((s) => s.active);
  const seekToLine = useVideo((s) => s.seekToLine);
  const selectTo = useVideo((s) => s.selectTo);
  const range = useVideo((s) => s.range);
  const bySentence = useSaved((s) => s.bySentence);
  const toggleSave = useSaved((s) => s.toggleSentence);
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
  const rows = useMemo(() => sentences.map((s, i) => ({ s, i })), [sentences]);

  return (
    <WindowCard
      title={`Phụ đề · ${sentences.length}${processing ? `/${content?.sentenceCount}` : ""} câu`}
      tone="lavender"
      actions={<FollowToggle on={follow} onChange={setFollow} />}
      // A grid item stretches to the row (the player column) by default, which left the card taller than
      // its scroll box: a blank band under the list. Pin it to the top and let the list fill the card.
      className="flex flex-col lg:sticky lg:top-[100px] lg:h-[calc(100dvh-116px)] lg:self-start"
      bodyClassName="flex min-h-0 flex-1 flex-col"
    >
      <div ref={box} className="max-h-[46vh] overflow-y-auto overscroll-contain lg:max-h-none lg:min-h-0 lg:flex-1">
        <ol className="divide-y divide-hairline/50">
          {rows.map(({ s, i }) => {
            const isActive = i === active;
            const inRange = range !== null && i >= range.start && i <= range.end;
            return (
              <li
                key={s.id}
                data-line={i}
                // Shift+Click selects every line from the anchor to here (merged practice / clip).
                onClickCapture={(e) => {
                  if (!e.shiftKey) return;
                  e.preventDefault();
                  e.stopPropagation();
                  window.getSelection()?.removeAllRanges();
                  selectTo(i);
                }}
                className={cx(
                  "group/row flex gap-2 px-2 py-1.5",
                  inRange ? "bg-lavender/60 shadow-[inset_3px_0_0_#A99AD6]" : isActive ? "bg-blush-soft shadow-[inset_3px_0_0_#D77992]" : "hover:bg-cream-deep",
                  inRange && isActive && "shadow-[inset_3px_0_0_#D77992]",
                )}
              >
                <button
                  type="button"
                  onClick={() => seekToLine(i, true)}
                  className={cx(
                    "press mt-1 h-6 shrink-0 rounded-md border border-charcoal px-1.5 font-mono text-[10.5px] tabular-nums",
                    isActive ? "bg-rose text-cream" : "bg-paper text-charcoal hover:bg-lavender",
                  )}
                  aria-label={`Phát từ ${formatClock(s.startMs ?? 0)}`}
                >
                  {formatClock(s.startMs ?? 0)}
                </button>
                <div className="min-w-0 flex-1">
                  <InteractiveChineseSentence
                    sentence={s}
                    variant="card"
                    showActions={false}
                    showPractice={false}
                    sourceTitle={content?.title}
                    onActivate={() => seekToLine(i)}
                  />
                </div>
                <SaveHeartButton saved={Boolean(bySentence[s.id])} rowActive={isActive} onToggle={() => void toggleSave(s, content?.title ?? null)} className="mt-0.5" />
              </li>
            );
          })}
          {processing && <li className="h-8 animate-pulse bg-cream-deep" />}
        </ol>
      </div>
    </WindowCard>
  );
}

export function VideoPlayerView() {
  const content = useVideo((s) => s.content);
  if (!content) return null;
  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(320px,2fr)]">
      <div className="space-y-4">
        <section className="border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]">
          <header className="titlebar bg-lavender">
            <h2 className="min-w-0 flex-1 truncate">TRÌNH PHÁT</h2>
            <span className="flex gap-1 font-sans text-[10.5px] tracking-normal">
              {content.subtitleFormat && <span className="stamp h-4 bg-cream">{content.subtitleFormat.toUpperCase()}</span>}
              {content.hskEstimate && <span className="stamp h-4 bg-cream">≈ HSK {content.hskEstimate}</span>}
              <span className="stamp h-4 bg-cream">VI: {content.viTrack === "file" ? "phụ đề" : "máy dịch"}</span>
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
        <FocusPanel />
        <p className="hidden font-mono text-[10.5px] text-charcoal/55 md:block">
          Space phát · M luyện nói · R phát lại câu · L lặp câu · A/D câu trước/sau · S lưu clip · Shift+Click gộp câu
        </p>
      </div>
      <Transcript />
    </div>
  );
}
