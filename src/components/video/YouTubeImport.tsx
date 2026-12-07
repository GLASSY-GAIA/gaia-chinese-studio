"use client";
import { useState } from "react";
import { ingestVideo } from "@/lib/pipeline/ingest-video";
import { formatClock, looksChinese, parseSubtitles, type SubtitleCue } from "@/lib/video/subtitles";
import { type CaptionsInfo, type CaptionTrack, parseYouTubeUrl } from "@/lib/video/youtube";
import { Button, inputClass } from "../ui/primitives";

/**
 * "🔗 Dán link YouTube": link → Kiểm tra phụ đề (title, length, thumbnail, Chinese + Vietnamese
 * tracks) → pick the Chinese track → Tạo phòng video. The Chinese track goes through the same
 * pipeline as an uploaded .srt; the Vietnamese track is used when YouTube has one, otherwise GAIA
 * translates. The video plays through YouTube's own player and is never downloaded.
 */

const SUB_ACCEPT = ".srt,.vtt,.ass,.ssa,text/vtt,application/x-subrip";
const key = (t: CaptionTrack) => `${t.lang}|${t.kind}`;

async function fetchTrack(videoId: string, t: CaptionTrack): Promise<SubtitleCue[]> {
  const res = await fetch(`/api/youtube/captions?videoId=${videoId}&lang=${encodeURIComponent(t.lang)}&kind=${t.kind}`);
  const body = (await res.json().catch(() => ({}))) as { cues?: SubtitleCue[]; error?: string };
  if (!res.ok || !body.cues?.length) throw new Error(body.error ?? "Không tải được phụ đề từ YouTube.");
  return body.cues;
}

export function YouTubeImport({ title, onCreated }: { title: string; onCreated: (id: string) => void }) {
  const [url, setUrl] = useState("");
  const [info, setInfo] = useState<CaptionsInfo | null>(null);
  const [choice, setChoice] = useState("");
  const [ownZh, setOwnZh] = useState<{ name: string; cues: SubtitleCue[] } | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const videoId = parseYouTubeUrl(url);

  const check = async () => {
    if (!videoId) return setError("Link chưa đúng. Dán link dạng youtube.com/watch?v=…, youtu.be/… hoặc youtube.com/shorts/….");
    setBusy("Đang kiểm tra phụ đề…");
    setError(null);
    setInfo(null);
    setOwnZh(null);
    try {
      const res = await fetch(`/api/youtube/captions?videoId=${videoId}`);
      const body = (await res.json().catch(() => ({}))) as CaptionsInfo & { error?: string; notice?: string | null };
      if (!res.ok) throw new Error(body.error ?? "Không kiểm tra được video này.");
      setInfo(body);
      setChoice(body.chinese[0] ? key(body.chinese[0]) : "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không kiểm tra được video này.");
    } finally {
      setBusy(null);
    }
  };

  const create = async () => {
    if (!info) return;
    setError(null);
    try {
      const track = info.chinese.find((t) => key(t) === choice);
      setBusy("Đang tải phụ đề tiếng Trung…");
      const cues = ownZh?.cues ?? (track ? await fetchTrack(info.videoId, track) : null);
      if (!cues?.length) throw new Error("Chưa có phụ đề tiếng Trung để tạo phòng.");
      let viCues: SubtitleCue[] | null = null;
      if (info.vietnamese) {
        setBusy("Đang tải phụ đề tiếng Việt…");
        viCues = await fetchTrack(info.videoId, info.vietnamese).catch(() => null);
      }
      setBusy("Đang tách từ & tra từ điển…");
      let navigated = false;
      await ingestVideo(
        {
          title: title.trim() || info.title,
          media: null,
          mediaName: `youtube-${info.videoId}`,
          youtubeVideoId: info.videoId,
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
      setError(err instanceof Error ? err.message : "Không tạo được phòng video.");
    } finally {
      setBusy(null);
    }
  };

  const noChinese = info && !info.chinese.length;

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
          placeholder="https://www.youtube.com/watch?v=… · youtu.be/… · /shorts/…"
          aria-label="Link YouTube"
          inputMode="url"
          className={`${inputClass} min-w-0 flex-1`}
        />
        <Button type="submit" variant="outline" disabled={Boolean(busy) || !url.trim()}>
          Kiểm tra phụ đề
        </Button>
      </form>
      {url.trim() && !videoId && <p className="text-[11px] font-semibold text-rose-deep">Chưa nhận ra mã video trong link này.</p>}

      {info && (
        <div className="flex flex-wrap gap-3 border-[1.5px] border-charcoal bg-cream p-2.5" data-testid="youtube-info">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={info.thumbnail} alt="" className="aspect-video w-44 shrink-0 border-[1.5px] border-charcoal object-cover" />
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="font-semibold leading-snug">{info.title}</p>
            <p className="text-[11px] text-charcoal/60">
              {info.author && <>{info.author} · </>}
              {info.durationMs ? formatClock(info.durationMs) : "—"}
              {!info.embeddable && <b className="ml-2 text-rose-deep">⚠ Chủ video có thể chặn phát nhúng</b>}
            </p>
            {info.chinese.length > 0 ? (
              <label className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
                Chọn phụ đề tiếng Trung
                <select value={choice} onChange={(e) => setChoice(e.target.value)} className="h-8 border-[1.5px] border-charcoal bg-paper px-1.5 text-[12px]" disabled={Boolean(ownZh)}>
                  {info.chinese.map((t) => (
                    <option key={key(t)} value={key(t)}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <p role="status" className="border-[1.5px] border-charcoal bg-tile-warn px-2 py-1 text-[12px]">
                Video này không có sẵn phụ đề CC tiếng Trung công khai. Bạn có thể nạp file phụ đề .SRT/.VTT của video ngay bên dưới, hoặc chuyển sang tab “Tải file từ máy”.
              </p>
            )}
            <p className="text-[11px] text-charcoal/70">{info.vietnamese ? `✓ Có phụ đề ${info.vietnamese.label.toLowerCase()}: dùng làm bản dịch.` : "Không có phụ đề tiếng Việt: GAIA sẽ tự dịch từng câu."}</p>
            {(noChinese || ownZh) && (
              <label className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="font-semibold">Phụ đề tiếng Trung riêng</span>
                <input
                  type="file"
                  accept={SUB_ACCEPT}
                  className="text-[11px] file:mr-2 file:border-[1.5px] file:border-charcoal file:bg-paper file:px-2 file:py-0.5 file:text-[11px] file:font-semibold"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return setOwnZh(null);
                    const { cues } = parseSubtitles(await f.text(), f.name);
                    if (!cues.length || !looksChinese(cues)) {
                      setOwnZh(null);
                      return setError(`${f.name} không có dòng phụ đề tiếng Trung nào.`);
                    }
                    setError(null);
                    setOwnZh({ name: f.name, cues });
                  }}
                />
                {ownZh && <span>✓ {ownZh.cues.length} dòng</span>}
              </label>
            )}
          </div>
        </div>
      )}

      {error && <p className="border-[1.5px] border-charcoal bg-tile-bad px-3 py-1.5 text-xs">{error}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" disabled={Boolean(busy) || !info || (!choice && !ownZh)} onClick={() => void create()}>
          {busy ?? "Tạo phòng video ✦"}
        </Button>
      </div>
      <p className="border-t border-hairline pt-2 text-[11px] leading-relaxed text-charcoal/60">
        Video phát qua trình phát chính thức của YouTube, không tải về máy. Câu bạn lưu chỉ là mốc thời gian, và trong Đã lưu / Luyện nói clip sẽ tự phát đúng đoạn đó.
      </p>
    </div>
  );
}
