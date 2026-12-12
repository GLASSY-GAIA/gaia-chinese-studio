"use client";
import Link from "next/link";
import { useState } from "react";
import { L, t } from "@/i18n/messages";
import { ingestVideo, probeDuration } from "@/lib/pipeline/ingest-video";
import { guessLang, prepareChineseCues, sameLang, cleanCues } from "@/lib/video/clean";
import { captionsViaExtension, extensionVersion } from "@/lib/video/extension";
import { type BilibiliInfo, parseVideoLink } from "@/lib/video/bilibili";
import { fetchTrack, type LinkInfo, toLinkInfo } from "@/lib/video/linkInfo";
import { formatClock, looksChinese, parseSubtitles, type SubtitleCue, type SubtitleFormat } from "@/lib/video/subtitles";
import { type CaptionsInfo, parseYouTubeUrl } from "@/lib/video/youtube";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { SectionIcon } from "@/components/icons/SectionPixelIcons";
import { FilePicker } from "../ui/FilePicker";
import { Button, cx, inputClass, WindowCard } from "../ui/primitives";

/**
 * VIDEO MỚI: one card for every way a video comes in.
 *
 *   1. Video: a YouTube / Bilibili link (Kiểm tra phụ đề) or a file from the device (MP4 · WebM ·
 *      MOV), in the same box. Choosing one clears the other; a pill shows the active source.
 *   2. Subtitles in the studied language: the video's own tracks for a link (plus an .SRT/.VTT/.ASS
 *      file to override them or stand in when the video has none); a file for a local video.
 *   3. Translation (optional): the video's own track in the workspace language, a file, or nothing
 *      (Gaia translates whole paragraphs in context).
 *
 * "Tạo phòng video" is ready as soon as either source has its subtitles. Links play through the
 * site's own player and are never downloaded; local videos stay in the browser.
 */

const VIDEO_ACCEPT = "video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v";
const SUB_ACCEPT = ".srt,.vtt,.ass,.ssa,text/vtt,application/x-subrip";
const VIDEO_RE = /\.(mp4|webm|mov|m4v)$/i;
const SUB_RE = /\.(srt|vtt|ass|ssa)$/i;
const AUTO = "auto";
const OWN = "own-file";

interface ParsedTrack {
  name: string;
  format: SubtitleFormat;
  cues: SubtitleCue[];
  /** In the studied language (Chinese / Japanese / Korean script). */
  target: boolean;
  /** Traditional characters converted to Simplified (Chinese app). */
  converted?: boolean;
  /** Stacked bilingual file: the other language's lines (a candidate translation). */
  secondary?: SubtitleCue[] | null;
}

async function readTrack(file: File): Promise<ParsedTrack> {
  const { format, cues } = parseSubtitles(await file.text(), file.name);
  if (!looksChinese(cues)) return { name: file.name, format, cues: cleanCues(cues), target: false };
  const p = prepareChineseCues(cues);
  return { name: file.name, format, cues: p.cues, target: true, converted: p.converted, secondary: p.secondary };
}

const mb = (n: number) => `${(n / 1048576).toFixed(1)} MB`;
const selectClass = "h-8 min-w-0 max-w-full flex-1 border-[1.5px] border-charcoal bg-paper px-1.5 text-[12px]";
const stamp = "inline-block border-[1.5px] border-charcoal px-1 text-[10px] font-bold uppercase";

function Row({ n, label, hint, children, onDropFile, testId }: { n: number; label: string; hint?: string; children: React.ReactNode; onDropFile?: (f: File) => void; testId?: string }) {
  const [over, setOver] = useState(false);
  return (
    <section
      data-testid={testId}
      className={cx("space-y-2 border-[1.5px] border-dashed border-charcoal px-3 py-2.5", over ? "bg-blush-soft" : "bg-cream")}
      onDragOver={
        onDropFile
          ? (e) => {
              e.preventDefault();
              setOver(true);
            }
          : undefined
      }
      onDragLeave={onDropFile ? () => setOver(false) : undefined}
      onDrop={
        onDropFile
          ? (e) => {
              e.preventDefault();
              setOver(false);
              const f = e.dataTransfer.files?.[0];
              if (f) onDropFile(f);
            }
          : undefined
      }
    >
      <p className="text-sm font-semibold text-charcoal">
        {n}. {label}
        {hint && <span className="ml-1.5 text-[11px] font-normal text-charcoal/60">{hint}</span>}
      </p>
      {children}
    </section>
  );
}

function TrackInfo({ track, wantTarget, onClear }: { track: ParsedTrack; wantTarget: boolean; onClear: () => void }) {
  return (
    <p className="flex flex-wrap items-center gap-1.5 text-[11px] text-charcoal/75" data-testid="track-info">
      <span>
        ✓ {track.name} · {track.cues.length} {L("dòng", "lines")} · {track.format.toUpperCase()} · {formatClock(track.cues[0].startMs)}–{formatClock(track.cues[track.cues.length - 1].endMs)}
      </span>
      {track.converted && <span className={cx(stamp, "bg-lavender")}>繁 → 简</span>}
      {wantTarget && !track.target && <b className="text-rose-deep">{L("⚠ Có vẻ không phải phụ đề tiếng Trung", "⚠ This doesn't look like Chinese subtitles")}</b>}
      {!wantTarget && track.target && <b className="text-rose-deep">{L("⚠ Đây có vẻ là phụ đề tiếng Trung", "⚠ These look like Chinese subtitles")}</b>}
      <button type="button" onClick={onClear} className="press rounded-full border-[1.5px] border-charcoal bg-paper px-1.5 text-[10px] font-bold" aria-label={L("Bỏ tệp này", "Remove this file")}>
        ×
      </button>
    </p>
  );
}

export function NewVideoCard({ onCreated }: { onCreated: (id: string) => void }) {
  const ws = activeWorkspace();
  const [title, setTitle] = useState("");
  // Row 1: exactly one source at a time.
  const [url, setUrl] = useState("");
  const [info, setInfo] = useState<LinkInfo | null>(null);
  const [video, setVideo] = useState<File | null>(null);
  // Row 2: the studied-language track (a native track key, or a file).
  const [choice, setChoice] = useState("");
  const [primaryFile, setPrimaryFile] = useState<ParsedTrack | null>(null);
  // Row 3: the translation (a native track key, a file, or Gaia).
  const [pair, setPair] = useState(AUTO);
  const [trFile, setTrFile] = useState<ParsedTrack | null>(null);
  // Remount the pickers when their file is cleared from elsewhere (their label shows the name).
  const [resets, setResets] = useState(0);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [ext, setExt] = useState<string | null>(null);
  const link = parseVideoLink(url, parseYouTubeUrl);

  const resetTracks = () => {
    setChoice("");
    setPrimaryFile(null);
    setPair(AUTO);
    setTrFile(null);
    setNotice(null);
    setResets((n) => n + 1);
  };

  const pickVideo = (f: File | null) => {
    setError(null);
    if (f && !VIDEO_RE.test(f.name) && !f.type.startsWith("video/")) return setError(L(`${f.name} không phải file video (MP4 · WebM · MOV).`, `${f.name} isn't a video file (MP4 · WebM · MOV).`));
    // A local file replaces the link.
    if (f && info) {
      setInfo(null);
      resetTracks();
    }
    if (f) setUrl("");
    setVideo(f);
  };

  const pickTrack = (set: (t: ParsedTrack | null) => void, wantTarget: boolean) => async (f: File | null) => {
    setError(null);
    if (!f) return set(null);
    if (!SUB_RE.test(f.name)) return setError(L(`${f.name} không phải file phụ đề (.SRT · .VTT · .ASS).`, `${f.name} isn't a subtitle file (.SRT · .VTT · .ASS).`));
    try {
      const tr = await readTrack(f);
      if (!tr.cues.length) throw new Error(L(`Không đọc được dòng phụ đề nào trong ${f.name}`, `No subtitle lines could be read from ${f.name}`));
      if (wantTarget && !tr.target && info) throw new Error(L(`${f.name} không có dòng phụ đề tiếng Trung nào.`, `${f.name} has no Chinese subtitle lines.`));
      set(tr);
    } catch (err) {
      set(null);
      setError(err instanceof Error ? err.message : L("Phụ đề không hợp lệ", "Invalid subtitles"));
    }
  };

  const check = async () => {
    if (!link)
      return setError(L("Link chưa đúng. Dán link YouTube (youtube.com/watch?v=…, youtu.be/…) hoặc Bilibili (bilibili.com/video/BV…, b23.tv/…).", "That link doesn't look right. Paste a YouTube (youtube.com/watch?v=…, youtu.be/…) or Bilibili (bilibili.com/video/BV…, b23.tv/…) link."));
    setBusy(L("Đang kiểm tra phụ đề…", "Checking subtitles…"));
    setError(null);
    setInfo(null);
    // Checking a link replaces any local file.
    setVideo(null);
    resetTracks();
    try {
      type Body = (CaptionsInfo | BilibiliInfo) & { error?: string; notice?: string | null };
      const query = `url=${encodeURIComponent(url.trim())}&ws=${ws}`;
      // The Gaia extension first (the learner's own connection, which YouTube/Bilibili don't wall),
      // then the server (which may use Supadata), then a notice.
      const v = await extensionVersion();
      setExt(v);
      let li: LinkInfo | null = null;
      let body: Body | null = null;
      if (v) {
        const r = await captionsViaExtension(query).catch(() => null);
        if (r?.ok) {
          const local = toLinkInfo(r.body as unknown as Body, ws);
          if (local.chinese.some((x) => x.available)) {
            li = { ...local, viaExtension: true };
            body = r.body as unknown as Body;
          }
        }
      }
      if (!li) {
        const res = await fetch(`/api/video/captions?${query}`);
        body = (await res.json().catch(() => ({}))) as Body;
        if (!res.ok) throw new Error(body.error ?? L("Không kiểm tra được video này.", "Couldn't check this video."));
        li = toLinkInfo(body, ws);
      }
      setInfo(li);
      setNotice(body?.notice && (li.source === "bilibili" || !li.chinese.length) ? body.notice : null);
      const zh = li.chinese.find((x) => x.available) ?? li.chinese[0];
      setChoice(zh?.key ?? "");
      setPair(li.own.find((x) => x.available)?.key ?? AUTO);
    } catch (err) {
      setError(err instanceof Error ? err.message : L("Không kiểm tra được video này.", "Couldn't check this video."));
    } finally {
      setBusy(null);
    }
  };

  const clearSource = () => {
    setInfo(null);
    setVideo(null);
    setUrl("");
    resetTracks();
  };

  const navigateOnFirstChunk = () => {
    let navigated = false;
    return {
      onChunk: (_s: unknown, item: { id: string }) => {
        if (!navigated) {
          navigated = true;
          onCreated(item.id);
        }
      },
    };
  };

  const createFromLink = async (li: LinkInfo) => {
    const track = li.chinese.find((x) => x.key === choice);
    setBusy(L("Đang tải phụ đề tiếng Trung…", "Loading Chinese subtitles…"));
    const zhBody = primaryFile ? { cues: primaryFile.cues, secondary: primaryFile.secondary ?? null } : track ? await fetchTrack(track, li.viaExtension) : null;
    const cues = zhBody?.cues;
    if (!cues?.length) throw new Error(L("Chưa có phụ đề tiếng Trung để tạo phòng.", "No Chinese subtitles to build the room from."));
    // Translation: a file, the video's own track, or (none / failed) Gaia — unless the primary
    // track stacks a second line in the workspace language.
    let viCues: SubtitleCue[] | null = trFile?.cues ?? null;
    const own = !trFile ? li.own.find((x) => x.key === pair) : undefined;
    if (own) {
      setBusy(t("yt.loadingTranslationTrack"));
      viCues = (await fetchTrack(own, li.viaExtension).catch(() => null))?.cues ?? null;
    }
    if (!viCues && zhBody?.secondary && sameLang(guessLang(zhBody.secondary), ws)) viCues = zhBody.secondary;
    setBusy(L("Đang tách từ & tra từ điển…", "Segmenting & looking up words…"));
    const id = li.youtubeVideoId ?? li.bilibili?.bvid ?? "video";
    await ingestVideo(
      {
        title: title.trim() || li.title,
        media: null,
        mediaName: `${li.source}-${id}`,
        youtubeVideoId: li.youtubeVideoId,
        bilibili: li.bilibili,
        durationMs: li.durationMs ?? cues[cues.length - 1].endMs,
        cues,
        format: "vtt",
        viCues,
      },
      navigateOnFirstChunk(),
    );
  };

  const createFromFile = async (file: File, zh: ParsedTrack) => {
    setBusy(L("Đang đọc video…", "Reading video…"));
    const durationMs = await probeDuration(file);
    setBusy(L("Đang tách từ & tra từ điển…", "Segmenting & looking up words…"));
    await ingestVideo(
      {
        title: title.trim() || file.name.replace(/\.[^.]+$/, ""),
        media: file,
        mediaName: file.name,
        durationMs,
        cues: zh.cues,
        format: zh.format,
        // No translation file: a stacked bilingual file's second language, when it is the workspace language.
        viCues: trFile?.cues ?? (zh.secondary && sameLang(guessLang(zh.secondary), ws) ? zh.secondary : null),
      },
      navigateOnFirstChunk(),
    );
  };

  const create = async () => {
    setError(null);
    try {
      if (info) await createFromLink(info);
      else if (video && primaryFile) await createFromFile(video, primaryFile);
    } catch (err) {
      setError(err instanceof Error ? err.message : L("Không tạo được phòng video.", "Couldn't create the video room."));
    } finally {
      setBusy(null);
    }
  };

  const linkReady = Boolean(info && (primaryFile || info.chinese.some((x) => x.key === choice && x.available)));
  const fileReady = Boolean(video && primaryFile);
  const ready = linkReady || fileReady;
  const noNative = info && !info.chinese.length;

  return (
    <WindowCard title={L("VIDEO MỚI", "NEW VIDEO")} icon={<SectionIcon section="video" size={16} />} tone="blush">
      <div className="space-y-2.5 p-4" data-testid="new-video-card">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={L("Tiêu đề (không bắt buộc)", "Title (optional)")} className={inputClass} data-testid="video-title" />

        {/* 1. Video: link or file, one box. */}
        <Row n={1} label={L("Video (Link YouTube / Bilibili hoặc file từ máy)", "Video (YouTube / Bilibili link or a file from your device)")} onDropFile={(f) => (VIDEO_RE.test(f.name) || f.type.startsWith("video/") ? pickVideo(f) : setError(L("Hãy thả file video (MP4 · WebM · MOV).", "Drop a video file (MP4 · WebM · MOV).")))} testId="row-video">
          <form
            className="flex flex-wrap gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              void check();
            }}
          >
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={L("Dán link YouTube hoặc Bilibili…", "Paste a YouTube or Bilibili link…")}
              aria-label={L("Link YouTube hoặc Bilibili", "YouTube or Bilibili link")}
              inputMode="url"
              className={cx(inputClass, "min-w-0 flex-1")}
              data-testid="video-link"
            />
            <Button type="submit" variant="outline" disabled={Boolean(busy) || !url.trim()} data-testid="check-subs">
              {L("Kiểm tra phụ đề", "Check subtitles")}
            </Button>
          </form>
          {url.trim() && !link && <p className="text-[11px] font-semibold text-rose-deep">{L("Chưa nhận ra video trong link này.", "Couldn't find a video in this link.")}</p>}
          {link && !info && !busy && (
            <p className="text-[11px] text-charcoal/60" data-testid="link-kind">
              {link.kind === "youtube" ? "▶ YouTube" : link.kind === "b23" ? L("▶ Bilibili (link rút gọn)", "▶ Bilibili (short link)") : `▶ Bilibili · ${link.bvid ?? `av${link.aid}`}${link.page > 1 ? ` · P${link.page}` : ""}`}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2 border-t border-dashed border-charcoal/40 pt-2">
            <span className="text-[11px] font-semibold uppercase text-charcoal/50">{L("hoặc", "or")}</span>
            <FilePicker key={`v${resets}`} accept={VIDEO_ACCEPT} onPick={pickVideo} label={L("File video", "Video file")} buttonText={L("Chọn file video (MP4 · WebM · MOV)", "Choose a video file (MP4 · WebM · MOV)")} hideName small testId="video-file" />
            <span className="text-[11px] text-charcoal/50">{L("hoặc kéo thả vào ô này", "or drop it into this box")}</span>
          </div>

          {info && (
            <div className="flex items-center gap-2.5 border-[1.5px] border-charcoal bg-paper p-1.5 shadow-[1.5px_1.5px_0_var(--ink-shadow)]" data-testid="source-pill">
              {info.thumbnail && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={info.thumbnail} alt="" referrerPolicy="no-referrer" className="aspect-video w-24 shrink-0 border-[1.5px] border-charcoal object-cover" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold leading-snug">
                  <span className={cx(stamp, "mr-1.5 bg-lavender")}>{info.source === "bilibili" ? "Bilibili" : "YouTube"}</span>
                  {info.title}
                </p>
                <p className="text-[11px] text-charcoal/60">
                  {info.author && <>{info.author} · </>}
                  {info.durationMs ? formatClock(info.durationMs) : "—"}
                  {info.viaExtension && <span className={cx(stamp, "ml-2 bg-sage normal-case")} data-testid="via-ext">🧩 {L("qua tiện ích Gaia", "via Gaia extension")}</span>}
                  {!info.embeddable && <b className="ml-2 text-rose-deep">{L("⚠ Chủ video có thể chặn phát nhúng", "⚠ The owner may block embedded playback")}</b>}
                </p>
              </div>
              <button type="button" onClick={clearSource} className="press shrink-0 rounded-full border-[1.5px] border-charcoal bg-cream px-2 text-xs font-bold" aria-label={L("Bỏ video này", "Remove this video")}>
                ×
              </button>
            </div>
          )}
          {video && (
            <div className="flex items-center gap-2.5 border-[1.5px] border-charcoal bg-paper p-1.5 shadow-[1.5px_1.5px_0_var(--ink-shadow)]" data-testid="source-pill">
              <span className="flex aspect-video w-24 shrink-0 items-center justify-center border-[1.5px] border-charcoal bg-lavender text-xl" aria-hidden>
                🎞
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold leading-snug">
                  <span className={cx(stamp, "mr-1.5 bg-sage")}>{L("Máy bạn", "Device")}</span>
                  {video.name}
                </p>
                <p className="text-[11px] text-charcoal/60">{mb(video.size)}</p>
              </div>
              <button type="button" onClick={clearSource} className="press shrink-0 rounded-full border-[1.5px] border-charcoal bg-cream px-2 text-xs font-bold" aria-label={L("Bỏ video này", "Remove this video")}>
                ×
              </button>
            </div>
          )}
        </Row>

        {/* 2. Subtitles in the studied language. */}
        <Row n={2} label={L("Phụ đề tiếng Trung", "Chinese subtitles")} hint={info ? undefined : L("(bắt buộc)", "(required)")} onDropFile={(f) => void pickTrack(setPrimaryFile, true)(f)} testId="row-primary">
          {info && info.chinese.length > 0 && (
            <label className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
              {L("Phụ đề có sẵn trên video", "The video's own subtitles")}
              <select value={choice} onChange={(e) => setChoice(e.target.value)} className={selectClass} disabled={Boolean(primaryFile)} data-testid="zh-track">
                {info.chinese.map((x) => (
                  <option key={x.key} value={x.key} disabled={!x.available}>
                    {x.label}
                  </option>
                ))}
              </select>
            </label>
          )}
          {noNative && (
            <div role="status" className="space-y-1 border-[1.5px] border-charcoal bg-tile-warn px-2 py-1 text-[12px]" data-testid="no-zh-notice">
              <p>{notice ?? L("Video này không có sẵn phụ đề tiếng Trung công khai. Hãy tải file .SRT / .VTT / .ASS của video ngay bên dưới.", "This video has no public Chinese subtitles. Load its .SRT / .VTT / .ASS file just below.")}</p>
              {!ext && (
                <p className="font-semibold">
                  🧩 {L("Cài tiện ích Gaia cho trình duyệt để đọc phụ đề YouTube/Bilibili qua chính trình duyệt của bạn.", "Install the Gaia browser extension to read YouTube/Bilibili subtitles through your own browser.")}{" "}
                  <Link href="/extension" className="underline" data-testid="ext-install-link">
                    {L("Cách cài →", "How to install →")}
                  </Link>
                </p>
              )}
            </div>
          )}
          {notice && info && info.chinese.length > 0 && (
            <p role="status" className="border-[1.5px] border-charcoal bg-tile-warn px-2 py-1 text-[11px]" data-testid="link-notice">
              {notice}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <FilePicker
              key={`p${resets}`}
              small
              accept={SUB_ACCEPT}
              hideName
              label={L("Phụ đề tiếng Trung", "Chinese subtitles")}
              buttonText={info ? L("Tải file .SRT / .VTT / .ASS", "Upload .SRT / .VTT / .ASS") : L("Chọn tệp (.SRT · .VTT · .ASS)", "Choose a file (.SRT · .VTT · .ASS)")}
              onPick={(f) => void pickTrack(setPrimaryFile, true)(f)}
              testId="primary-file"
            />
            {info && info.chinese.length > 0 && !primaryFile && <span className="text-[11px] text-charcoal/55">{L("Tuỳ chọn — dùng file của bạn thay cho phụ đề có sẵn", "Optional: use your own file instead of the video's track")}</span>}
          </div>
          {primaryFile && (
            <TrackInfo
              track={primaryFile}
              wantTarget
              onClear={() => {
                setPrimaryFile(null);
                setResets((n) => n + 1);
              }}
            />
          )}
        </Row>

        {/* 3. Translation (optional). */}
        <Row n={3} label={t("link.ownTrack")} hint={L("(Tuỳ chọn — bỏ trống thì Gaia tự dịch)", "(Optional: leave empty and Gaia translates)")} onDropFile={(f) => void pickTrack(setTrFile, false)(f)} testId="row-translation">
          {info && (
            <label className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
              {L("Phụ đề có sẵn trên video", "The video's own subtitles")}
              <select value={trFile ? OWN : pair} onChange={(e) => setPair(e.target.value)} className={selectClass} disabled={Boolean(trFile)} data-testid="own-track">
                {info.own.map((x) => (
                  <option key={x.key} value={x.key}>
                    {x.label}
                  </option>
                ))}
                <option value={AUTO}>✦ {t("link.autoTranslate")}</option>
                {trFile && <option value={OWN}>📁 {trFile.name}</option>}
              </select>
            </label>
          )}
          <FilePicker key={`t${resets}`} small accept={SUB_ACCEPT} hideName label={t("link.ownTrack")} buttonText={L("Tải file .SRT / .VTT / .ASS", "Upload .SRT / .VTT / .ASS")} onPick={(f) => void pickTrack(setTrFile, false)(f)} testId="translation-file" />
          {trFile ? (
            <TrackInfo
              track={trFile}
              wantTarget={false}
              onClear={() => {
                setTrFile(null);
                setResets((n) => n + 1);
              }}
            />
          ) : (
            <p className="text-[11px] text-charcoal/65">
              {info && pair !== AUTO
                ? L("✓ Dùng phụ đề có sẵn làm bản dịch, khớp theo thời gian.", "✓ Using the video's own track as the translation, matched by timing.")
                : L("Gaia sẽ dịch theo từng đoạn để câu văn liền mạch.", "Gaia translates paragraph by paragraph so lines read naturally.")}
            </p>
          )}
        </Row>

        {error && (
          <p role="alert" className="border-[1.5px] border-charcoal bg-tile-bad px-3 py-1.5 text-xs">
            {error}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <Button variant="primary" disabled={Boolean(busy) || !ready} onClick={() => void create()} data-testid="create-room">
            {busy ?? L("Tạo phòng video +", "Create video room +")}
          </Button>
          {!ready && !busy && (
            <span className="text-[11px] text-charcoal/55">
              {video ? L("Chọn file phụ đề ở bước 2 để tạo phòng.", "Pick the subtitle file in step 2 to create the room.") : L("Kiểm tra một link, hoặc chọn file video + phụ đề.", "Check a link, or choose a video file + subtitles.")}
            </span>
          )}
        </div>
        <p className="border-t border-hairline pt-2 text-[11px] leading-relaxed text-charcoal/60">
          {L(
            "Link phát qua trình phát chính thức của YouTube hoặc Bilibili, không tải về máy; file của bạn chỉ ở trong trình duyệt (hoặc kho riêng của bạn khi đăng nhập). Câu bạn lưu chỉ là mốc thời gian.",
            "Links play through YouTube's or Bilibili's official player and are never downloaded; your files stay in your browser (or your own storage when signed in). Saved sentences are just timestamps.",
          )}
        </p>
      </div>
    </WindowCard>
  );
}
