"use client";
import { FilePicker } from "../ui/FilePicker";
import { useRef, useState } from "react";
import { ingestVideo } from "@/lib/pipeline/ingest-video";
import { formatClock, looksChinese, parseSubtitles, type SubtitleCue } from "@/lib/video/subtitles";
import { type CaptionsInfo, parseYouTubeUrl } from "@/lib/video/youtube";
import { type BilibiliInfo, parseVideoLink } from "@/lib/video/bilibili";
import { guessLang, prepareChineseCues, sameLang } from "@/lib/video/clean";
import { Button, inputClass } from "../ui/primitives";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { L, t } from "@/i18n/messages";
import { captionsViaExtension, extensionVersion } from "@/lib/video/extension";
import { parseTranscriptPaste } from "@/lib/video/transcriptPaste";

/**
 * "🔗 Paste YouTube / Bilibili link": link → Check subtitles (title, length, cover, tracks) →
 * pick the Chinese track (required) and the workspace-language track (a native track when the
 * video has one, else "Auto-translate with Gaia") → Create video room. The Chinese track goes
 * through the same pipeline as an uploaded .srt; a native translation track is paired with it by
 * time overlap. The video plays through YouTube's / Bilibili's own player and is never downloaded.
 */

const SUB_ACCEPT = ".srt,.vtt,.ass,.ssa,text/vtt,application/x-subrip";
const AUTO = "auto";

/** One subtitle track from either site, with what the server needs to fetch it again. */
export interface LinkTrack {
  key: string;
  label: string;
  /** False when Bilibili listed the track but hid its file (AI subtitles without a login). */
  available: boolean;
  query: Record<string, string>;
}
export interface LinkInfo {
  source: "youtube" | "bilibili";
  title: string;
  author: string | null;
  durationMs: number | null;
  thumbnail: string;
  embeddable: boolean;
  chinese: LinkTrack[];
  /** Tracks in the workspace language, best first. */
  own: LinkTrack[];
  youtubeVideoId: string | null;
  bilibili: { bvid: string; cid: number; page: number; cover: string } | null;
  /** Tracks were found through the Gaia browser extension: fetch them the same way. */
  viaExtension?: boolean;
  /** Cues the check already returned for one track (YouTube sends the default Chinese track's lines with the check). */
  preloaded?: { key: string; body: TrackBody } | null;
  /** The check found the default track but couldn't download its lines. */
  cuesError?: string | null;
}

/** The YouTube check answer: track list plus, atomically, the default Chinese track's cues. */
type YouTubeCheck = CaptionsInfo & { cues?: SubtitleCue[]; cuesTrack?: { lang: string; kind: string } | null; converted?: boolean; secondary?: SubtitleCue[] | null; cuesError?: string | null };

/** /api/video/captions answer (YouTube or Bilibili) → one shape for the picker. */
export function toLinkInfo(body: (CaptionsInfo & { source?: "youtube" }) | BilibiliInfo, ws: string): LinkInfo {
  if ("source" in body && body.source === "bilibili") {
    const b = body;
    const tr = (x: BilibiliInfo["tracks"][number]): LinkTrack => ({
      key: `bili|${x.lan}`,
      label: x.url ? x.label : `${x.label} 🔒`,
      available: Boolean(x.url),
      query: { bvid: b.bvid, cid: String(b.cid), page: String(b.page), lan: x.lan },
    });
    return {
      source: "bilibili",
      title: b.title,
      author: b.author,
      durationMs: b.durationMs,
      thumbnail: b.thumbnail ? `${b.thumbnail}@480w_270h_1c.jpg` : "",
      embeddable: true,
      chinese: b.chinese.map(tr),
      own: b.own.map(tr),
      youtubeVideoId: null,
      bilibili: { bvid: b.bvid, cid: b.cid, page: b.page, cover: b.thumbnail },
    };
  }
  const y = body as YouTubeCheck;
  const tr = (x: CaptionsInfo["tracks"][number]): LinkTrack => ({ key: `yt|${x.lang}|${x.kind}`, label: x.label, available: true, query: { url: y.videoId, lang: x.lang, kind: x.kind } });
  const preloaded = y.cues?.length && y.cuesTrack ? { key: `yt|${y.cuesTrack.lang}|${y.cuesTrack.kind}`, body: { cues: y.cues, converted: y.converted, secondary: y.secondary ?? null } } : null;
  const own = y.tracks.filter((x) => x.lang.toLowerCase().startsWith(ws)).sort((a, b) => (a.kind === "asr" ? 1 : 0) - (b.kind === "asr" ? 1 : 0));
  return {
    source: "youtube",
    title: y.title,
    author: y.author,
    durationMs: y.durationMs,
    thumbnail: y.thumbnail,
    embeddable: y.embeddable,
    chinese: y.chinese.map(tr),
    own: own.map(tr),
    youtubeVideoId: y.videoId,
    bilibili: null,
    preloaded,
    cuesError: preloaded ? null : (y.cuesError ?? null),
  };
}

interface TrackBody {
  cues: SubtitleCue[];
  /** Traditional → Simplified happened on the server. */
  converted?: boolean;
  /** Stacked bilingual track: its other language (candidate translation). */
  secondary?: SubtitleCue[] | null;
}

async function fetchTrack(track: LinkTrack, viaExtension = false): Promise<TrackBody> {
  const q = new URLSearchParams({ ...track.query, ws: activeWorkspace() });
  if (viaExtension) {
    const r = await captionsViaExtension(q.toString()).catch(() => null);
    const b = r?.body as Partial<TrackBody> | undefined;
    if (r?.ok && b?.cues?.length) return { cues: b.cues, converted: b.converted, secondary: b.secondary ?? null };
  }
  const res = await fetch(`/api/video/captions?${q.toString()}`);
  const body = (await res.json().catch(() => ({}))) as Partial<TrackBody> & { error?: string };
  if (!res.ok || !body.cues?.length) throw new Error(body.error ?? L("Không tải được phụ đề.", "Couldn't load the subtitles."));
  return { cues: body.cues, converted: body.converted, secondary: body.secondary ?? null };
}

const selectClass = "h-8 max-w-full border-[1.5px] border-charcoal bg-paper px-1.5 text-[12px]";

export function YouTubeImport({ title, onCreated }: { title: string; onCreated: (id: string) => void }) {
  const [url, setUrl] = useState("");
  const [info, setInfo] = useState<LinkInfo | null>(null);
  const [choice, setChoice] = useState("");
  const [pair, setPair] = useState(AUTO);
  const [ownZh, setOwnZh] = useState<{ name: string; cues: SubtitleCue[]; converted: boolean; secondary: SubtitleCue[] | null } | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  /** Lines of the selected Chinese track, keyed by track: the room is built from these. */
  const [loaded, setLoaded] = useState<{ key: string; body: TrackBody } | null>(null);
  /** The selected track exists but its lines couldn't be downloaded. */
  const [trackError, setTrackError] = useState<string | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  /** Transcript text pasted from YouTube's "Show transcript" panel (or a pasted .srt/.vtt). */
  const [paste, setPaste] = useState("");
  /** The newest track request: an older answer that lands later is ignored. */
  const want = useRef("");
  const link = parseVideoLink(url, parseYouTubeUrl);
  const ws = activeWorkspace();

  const check = async () => {
    if (!link)
      return setError(L("Link chưa đúng. Dán link YouTube (youtube.com/watch?v=…, youtu.be/…) hoặc Bilibili (bilibili.com/video/BV…, b23.tv/…).", "That link doesn't look right. Paste a YouTube (youtube.com/watch?v=…, youtu.be/…) or Bilibili (bilibili.com/video/BV…, b23.tv/…) link."));
    setBusy(L("Đang kiểm tra phụ đề…", "Checking subtitles…"));
    setError(null);
    setNotice(null);
    setInfo(null);
    setOwnZh(null);
    setLoaded(null);
    setTrackError(null);
    setPaste("");
    want.current = "";
    try {
      type Body = (CaptionsInfo | BilibiliInfo) & { error?: string; notice?: string | null };
      const query = `url=${encodeURIComponent(url.trim())}&ws=${ws}`;
      // The Gaia extension first (the learner's own connection, which YouTube/Bilibili don't wall),
      // then the server (which may use Supadata), then a notice.
      const v = await extensionVersion();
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
      // The check already carries the default track's lines (YouTube); otherwise fetch them now.
      if (zh && li.preloaded?.key === zh.key) {
        want.current = zh.key;
        setLoaded(li.preloaded);
      } else if (zh) void loadTrack(li, zh.key);
    } catch (err) {
      setError(err instanceof Error ? err.message : L("Không kiểm tra được video này.", "Couldn't check this video."));
    } finally {
      setBusy(null);
    }
  };

  /** Download one Chinese track's lines into `loaded` (cleared on failure, with the reason shown). */
  const loadTrack = async (li: LinkInfo, key: string): Promise<TrackBody | null> => {
    const track = li.chinese.find((x) => x.key === key);
    want.current = key;
    if (!track) return null;
    setLoadingKey(key);
    setTrackError(null);
    try {
      const body = await fetchTrack(track, li.viaExtension);
      if (want.current !== key) return body;
      setLoaded({ key, body });
      setError(null);
      return body;
    } catch (err) {
      if (want.current === key) {
        setLoaded(null);
        setTrackError(li.cuesError ?? (err instanceof Error ? err.message : L("Không tải được phụ đề.", "Couldn't load the subtitles.")));
      }
      return null;
    } finally {
      setLoadingKey((k) => (k === key ? null : k));
    }
  };

  const create = async () => {
    if (!info) return;
    setError(null);
    try {
      setBusy(L("Đang tạo phòng video…", "Creating the video room…"));
      // Uploaded file first, then the lines already loaded for this track; still hydrating → download inline.
      const zhBody = ownZh ? { cues: ownZh.cues, secondary: ownZh.secondary } : loaded?.key === choice && loaded.body.cues.length ? loaded.body : choice ? await loadTrack(info, choice) : null;
      const cues = zhBody?.cues;
      if (!cues?.length) {
        // The track is listed but YouTube refused its lines: say so (not "no subtitles") and keep the upload open.
        if (choice && !ownZh) return;
        throw new Error(L("Chưa có phụ đề tiếng Trung để tạo phòng.", "No Chinese subtitles to build the room from."));
      }
      // The workspace-language track becomes the ready-made translations; "auto" (or a track that
      // fails to load) leaves every line to Gaia's translator, unless the Chinese track stacks a
      // second line in the workspace language.
      let viCues: SubtitleCue[] | null = null;
      const own = info.own.find((x) => x.key === pair);
      if (own) {
        setBusy(t("yt.loadingTranslationTrack"));
        viCues = (await fetchTrack(own, info.viaExtension).catch(() => null))?.cues ?? null;
      }
      if (!viCues && zhBody?.secondary && sameLang(guessLang(zhBody.secondary), ws)) viCues = zhBody.secondary;
      setBusy(L("Đang tách từ & tra từ điển…", "Segmenting & looking up words…"));
      let navigated = false;
      const id = info.youtubeVideoId ?? info.bilibili?.bvid ?? "video";
      await ingestVideo(
        {
          title: title.trim() || info.title,
          media: null,
          mediaName: `${info.source}-${id}`,
          youtubeVideoId: info.youtubeVideoId,
          bilibili: info.bilibili,
          durationMs: info.durationMs ?? cues[cues.length - 1].endMs,
          cues,
          format: "vtt",
          viCues,
        },
        {
          onChunk: (_s, item) => {
            if (!navigated) {
              navigated = true;
              onCreated(item.id);
            }
          },
        },
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : L("Không tạo được phòng video.", "Couldn't create the video room."));
    } finally {
      setBusy(null);
    }
  };

  const noChinese = info && !info.chinese.length;
  const current = info?.chinese.find((x) => x.key === choice);
  const readyCues = loaded && loaded.key === choice ? loaded.body.cues.length : 0;
  /** YouTube walled the server (no tracks, or lines refused): the learner can paste the transcript instead. */
  const canPaste = info?.source === "youtube" && !ownZh && !readyCues && (Boolean(noChinese) || Boolean(trackError));
  const usePaste = () => {
    const cues = parseTranscriptPaste(paste);
    if (!cues.length || !looksChinese(cues))
      return setError(L("Chưa đọc được dòng phụ đề tiếng Trung nào trong đoạn đã dán. Hãy dán cả mốc thời gian (0:03) lẫn câu thoại.", "No Chinese subtitle lines found in the pasted text. Paste the timestamps (0:03) together with the lines."));
    setError(null);
    setTrackError(null);
    const p = prepareChineseCues(cues);
    setOwnZh({ name: L("Bản chép lời đã dán", "Pasted transcript"), cues: p.cues, converted: p.converted, secondary: p.secondary });
  };

  return (
    <div className="space-y-2.5" data-testid="youtube-import">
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
          placeholder="youtube.com/watch?v=… · youtu.be/… · bilibili.com/video/BV… · b23.tv/…"
          aria-label={L("Link YouTube hoặc Bilibili", "YouTube or Bilibili link")}
          inputMode="url"
          className={`${inputClass} min-w-0 flex-1`}
          data-testid="video-link"
        />
        <Button type="submit" variant="outline" disabled={Boolean(busy) || !url.trim()}>
          {L("Kiểm tra phụ đề", "Check subtitles")}
        </Button>
      </form>
      {url.trim() && !link && <p className="text-[11px] font-semibold text-rose-deep">{L("Chưa nhận ra video trong link này.", "Couldn't find a video in this link.")}</p>}
      {link && !info && (
        <p className="text-[11px] text-charcoal/60" data-testid="link-kind">
          {link.kind === "youtube" ? "▶ YouTube" : link.kind === "b23" ? L("▶ Bilibili (link rút gọn)", "▶ Bilibili (short link)") : `▶ Bilibili · ${link.bvid ?? `av${link.aid}`}${link.page > 1 ? ` · P${link.page}` : ""}`}
        </p>
      )}

      {info && (
        <div className="flex flex-wrap gap-3 border-[1.5px] border-charcoal bg-cream p-2.5" data-testid="youtube-info">
          {info.thumbnail && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={info.thumbnail} alt="" referrerPolicy="no-referrer" className="aspect-video w-44 shrink-0 border-[1.5px] border-charcoal object-cover" />
          )}
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="font-semibold leading-snug">
              <span className="mr-1.5 inline-block border-[1.5px] border-charcoal bg-lavender px-1 text-[10px] font-bold uppercase">{info.source === "bilibili" ? "Bilibili" : "YouTube"}</span>
              {info.title}
            </p>
            <p className="text-[11px] text-charcoal/60">
              {info.author && <>{info.author} · </>}
              {info.durationMs ? formatClock(info.durationMs) : "—"}
              {info.viaExtension && <span className="ml-2 inline-block border-[1.5px] border-charcoal bg-sage px-1 text-[10px] font-bold" data-testid="via-ext">🧩 {L("qua tiện ích Gaia", "via Gaia extension")}</span>}
              {!info.embeddable && <b className="ml-2 text-rose-deep">{L("⚠ Chủ video có thể chặn phát nhúng", "⚠ The owner may block embedded playback")}</b>}
            </p>
            {info.chinese.length > 0 ? (
              <label className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
                {L("Phụ đề tiếng Trung", "Chinese subtitles")}
                <select
                  value={choice}
                  onChange={(e) => {
                    setChoice(e.target.value);
                    if (info.preloaded?.key === e.target.value) {
                      want.current = e.target.value;
                      setTrackError(null);
                      setLoaded(info.preloaded);
                    } else void loadTrack(info, e.target.value);
                  }}
                  className={selectClass}
                  disabled={Boolean(ownZh)}
                  data-testid="zh-track"
                >
                  {info.chinese.map((x) => (
                    <option key={x.key} value={x.key}>
                      {x.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            {info.chinese.length > 0 && !ownZh && (readyCues > 0 || loadingKey === choice) ? (
              <p role="status" className="inline-block border-[1.5px] border-charcoal bg-sage px-2 py-0.5 text-[11px] font-bold" data-testid="zh-cues-ready">
                {readyCues > 0
                  ? `✓ ${L(`Đã tải ${readyCues} câu phụ đề`, `Loaded ${readyCues} subtitle lines`)} · ${current?.label ?? ""}`
                  : L("Đang tải phụ đề…", "Loading subtitles…")}
              </p>
            ) : null}
            {info.chinese.length > 0 && !ownZh && !readyCues && loadingKey !== choice && trackError ? (
              <p role="alert" className="border-[1.5px] border-charcoal bg-tile-warn px-2 py-1 text-[11px]" data-testid="zh-cues-error">
                {trackError}
              </p>
            ) : null}
            {info.chinese.length > 0 ? null : (
              <div role="status" className="space-y-1 border-[1.5px] border-charcoal bg-tile-warn px-2 py-1 text-[12px]" data-testid="no-zh-notice">
                <p>{notice ?? L("Video này không có sẵn phụ đề tiếng Trung công khai. Bạn có thể nạp file phụ đề .SRT/.VTT của video ngay bên dưới, hoặc chuyển sang tab “Tải file từ máy”.", "This video has no public Chinese subtitles. You can load an .SRT/.VTT file for it below, or switch to the “Upload from device” tab.")}</p>
              </div>
            )}
            <label className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
              {t("link.ownTrack")}
              <select value={pair} onChange={(e) => setPair(e.target.value)} className={selectClass} data-testid="own-track">
                {info.own.map((x) => (
                  <option key={x.key} value={x.key}>
                    {x.label}
                  </option>
                ))}
                <option value={AUTO}>✦ {t("link.autoTranslate")}</option>
              </select>
            </label>
            <p className="text-[11px] text-charcoal/70">
              {pair === AUTO
                ? L("Gaia sẽ dịch theo từng đoạn để câu văn liền mạch.", "Gaia translates paragraph by paragraph so lines read naturally.")
                : L("✓ Dùng phụ đề có sẵn làm bản dịch, khớp theo thời gian.", "✓ Using the video's own track as the translation, matched by timing.")}
            </p>
            {notice && info.chinese.length > 0 && (
              <p role="status" className="border-[1.5px] border-charcoal bg-tile-warn px-2 py-1 text-[11px]" data-testid="link-notice">
                {notice}
              </p>
            )}
            {canPaste && info.youtubeVideoId && (
              <div className="space-y-1.5 border-[1.5px] border-charcoal bg-paper p-2 text-[11px]" data-testid="paste-transcript">
                <p className="font-semibold">📋 {L("Dán bản chép lời từ YouTube (không cần cài gì)", "Paste the transcript from YouTube (nothing to install)")}</p>
                <ol className="list-decimal space-y-0.5 pl-4 text-charcoal/80">
                  <li>
                    <a href={`https://www.youtube.com/watch?v=${info.youtubeVideoId}`} target="_blank" rel="noreferrer" className="underline" data-testid="open-on-youtube">
                      {L("Mở video trên YouTube ↗", "Open the video on YouTube ↗")}
                    </a>{" "}
                    {L("→ trong phần mô tả, bấm “Hiện bản chép lời” (Show transcript).", "→ in the description, click “Show transcript”.")}
                  </li>
                  <li>{L("Chọn ngôn ngữ tiếng Trung ở cuối khung chép lời (nếu có).", "Pick the Chinese language at the bottom of the transcript panel (if offered).")}</li>
                  <li>{L("Bôi đen toàn bộ khung (kéo từ dòng đầu đến dòng cuối), Ctrl+C rồi dán vào đây.", "Select the whole panel (drag from the first line to the last), press Ctrl+C and paste here.")}</li>
                </ol>
                <textarea
                  value={paste}
                  onChange={(e) => setPaste(e.target.value)}
                  rows={4}
                  placeholder={"0:00\n大家好\n0:03\n今天我们去市场…"}
                  className={`${inputClass} h-auto w-full py-1.5 font-mono text-[12px]`}
                  aria-label={L("Bản chép lời đã dán", "Pasted transcript")}
                  data-testid="paste-transcript-input"
                />
                <Button variant="outline" disabled={!paste.trim()} onClick={usePaste}>
                  {L("Dùng bản chép lời này", "Use this transcript")}
                </Button>
              </div>
            )}
            {(noChinese || ownZh || info.source === "bilibili" || (trackError && !readyCues)) && (
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="font-semibold">{L("Phụ đề tiếng Trung riêng", "Your own Chinese subtitles")}</span>
                <FilePicker
                  small
                  accept={SUB_ACCEPT}
                  label={L("Phụ đề tiếng Trung riêng", "Your own Chinese subtitles")}
                  onPick={async (f) => {
                    if (!f) return setOwnZh(null);
                    setPaste("");
                    const { cues } = parseSubtitles(await f.text(), f.name);
                    if (!cues.length || !looksChinese(cues)) {
                      setOwnZh(null);
                      return setError(L(`${f.name} không có dòng phụ đề tiếng Trung nào.`, `${f.name} has no Chinese subtitle lines.`));
                    }
                    setError(null);
                    setTrackError(null);
                    const p = prepareChineseCues(cues);
                    setOwnZh({ name: f.name, cues: p.cues, converted: p.converted, secondary: p.secondary });
                  }}
                />
                {ownZh && (
                  <span>
                    ✓ {ownZh.cues.length} {L("dòng", "lines")}
                    {ownZh.converted && <span className="ml-1.5 inline-block border-[1.5px] border-charcoal bg-lavender px-1 text-[10px] font-bold">繁 → 简</span>}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {error && <p className="border-[1.5px] border-charcoal bg-tile-bad px-3 py-1.5 text-xs">{error}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" disabled={Boolean(busy) || !info || (!choice && !ownZh)} onClick={() => void create()}>
          {busy ?? L("Tạo phòng video ✦", "Create video room ✦")}
        </Button>
      </div>
      <p className="border-t border-hairline pt-2 text-[11px] leading-relaxed text-charcoal/60">
        {L(
          "Video phát qua trình phát chính thức của YouTube hoặc Bilibili, không tải về máy. Câu bạn lưu chỉ là mốc thời gian, và trong Đã lưu / Luyện nói clip sẽ tự phát đúng đoạn đó.",
          "Videos play through YouTube's or Bilibili's official player and are never downloaded. Saved sentences are just timestamps; in SAVED / SPEAKING the clip plays that exact segment.",
        )}
      </p>
    </div>
  );
}
