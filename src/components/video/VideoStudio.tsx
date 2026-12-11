"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { resumeTranslations, subscribeContentUpdates } from "@/lib/pipeline/run";
import { getLLMClient } from "@/lib/services/llm-client";
import { useCallback, useEffect, useState } from "react";
import { getCoreDictionary } from "@/lib/dictionary";
import { ingestVideo, probeDuration } from "@/lib/pipeline/ingest-video";
import { useVideo } from "@/lib/state/video";
import { getRepository } from "@/lib/storage/repository";
import type { ContentItem } from "@/lib/types/domain";
import { formatClock, looksChinese, parseSubtitles, type SubtitleCue, type SubtitleFormat } from "@/lib/video/subtitles";
import { Sprite } from "../pixel/Sprite";
import { Button, inputClass, Meter, Tag, WindowCard } from "../ui/primitives";
import { VideoPlayerView } from "./VideoPlayerView";
import { VideoToolbar } from "./VideoToolbar";

const VIDEO_ACCEPT = "video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v";
const SUB_ACCEPT = ".srt,.vtt,.ass,.ssa,text/vtt,application/x-subrip";

interface ParsedTrack {
  name: string;
  format: SubtitleFormat;
  cues: SubtitleCue[];
  chinese: boolean;
}

async function readTrack(file: File): Promise<ParsedTrack> {
  const { format, cues } = parseSubtitles(await file.text(), file.name);
  return { name: file.name, format, cues, chinese: looksChinese(cues) };
}

function FilePick({ label, hint, accept, onPick, picked }: { label: string; hint: string; accept: string; onPick: (f: File | null) => void; picked: React.ReactNode }) {
  return (
    <label className="flex flex-wrap items-center gap-3 border-[1.5px] border-dashed border-charcoal bg-cream px-3 py-2.5 hover:bg-blush-soft">
      <span className="w-40 shrink-0">
        <span className="block text-sm font-semibold text-charcoal">{label}</span>
        <span className="block text-[11px] text-charcoal/55">{hint}</span>
      </span>
      <input type="file" accept={accept} onChange={(e) => onPick(e.target.files?.[0] ?? null)} className="min-w-0 flex-1 text-xs file:mr-2 file:border-[1.5px] file:border-charcoal file:bg-paper file:px-2 file:py-1 file:text-xs file:font-semibold" />
      <span className="basis-full text-[11px] text-charcoal/70 empty:hidden">{picked}</span>
    </label>
  );
}

function NewVideoPanel({ onCreated }: { onCreated: (id: string) => void }) {
  const [title, setTitle] = useState("");
  const [video, setVideo] = useState<File | null>(null);
  const [zh, setZh] = useState<ParsedTrack | null>(null);
  const [vi, setVi] = useState<ParsedTrack | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pickTrack = (set: (t: ParsedTrack | null) => void) => async (f: File | null) => {
    setError(null);
    if (!f) return set(null);
    try {
      const t = await readTrack(f);
      if (!t.cues.length) throw new Error(`Không đọc được dòng phụ đề nào trong ${f.name}`);
      set(t);
    } catch (err) {
      set(null);
      setError(err instanceof Error ? err.message : "Phụ đề không hợp lệ");
    }
  };

  const start = async (input: { title: string; media: Blob; mediaName: string; zh: ParsedTrack; vi: ParsedTrack | null }) => {
    setBusy("Đang đọc video…");
    setError(null);
    try {
      const durationMs = await probeDuration(input.media);
      setBusy("Đang tách từ & tra từ điển…");
      let navigated = false;
      await ingestVideo(
        { title: input.title, media: input.media, mediaName: input.mediaName, durationMs, cues: input.zh.cues, format: input.zh.format, viCues: input.vi?.cues ?? null },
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
      setError(err instanceof Error ? err.message : "Không tạo được phòng video");
    } finally {
      setBusy(null);
    }
  };

  const trySample = async () => {
    setBusy("Đang tải video mẫu…");
    try {
      const [media, zhSrc, viSrc] = await Promise.all([
        fetch("/samples/video/gaia-cafe.mp4").then((r) => r.blob()),
        fetch("/samples/video/gaia-cafe.zh.srt").then((r) => r.text()),
        fetch("/samples/video/gaia-cafe.vi.srt").then((r) => r.text()),
      ]);
      const z = parseSubtitles(zhSrc, "gaia-cafe.zh.srt");
      const v = parseSubtitles(viSrc, "gaia-cafe.vi.srt");
      await start({
        title: "雨天的咖啡馆 · Video mẫu",
        media: new File([media], "gaia-cafe.mp4", { type: "video/mp4" }),
        mediaName: "gaia-cafe.mp4",
        zh: { name: "gaia-cafe.zh.srt", format: z.format, cues: z.cues, chinese: true },
        vi: { name: "gaia-cafe.vi.srt", format: v.format, cues: v.cues, chinese: false },
      });
    } catch {
      setError("Không tải được video mẫu");
      setBusy(null);
    }
  };

  const trackInfo = (t: ParsedTrack | null, wantChinese: boolean) =>
    t ? (
      <>
        ✓ {t.cues.length} dòng · {t.format.toUpperCase()} · {formatClock(t.cues[0].startMs)}–{formatClock(t.cues[t.cues.length - 1].endMs)}
        {wantChinese && !t.chinese && <b className="ml-2 text-rose-deep">⚠ Có vẻ không phải phụ đề tiếng Trung</b>}
        {!wantChinese && t.chinese && <b className="ml-2 text-rose-deep">⚠ Đây có vẻ là phụ đề tiếng Trung</b>}
      </>
    ) : null;

  return (
    <WindowCard title="NEW_VIDEO.MP4 — Video mới" tone="blush">
      <div className="space-y-2.5 p-4">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Tiêu đề (không bắt buộc)" className={inputClass} />
        <FilePick
          label="1. Video"
          hint="MP4 · WebM · MOV"
          accept={VIDEO_ACCEPT}
          onPick={(f) => setVideo(f)}
          picked={video ? `✓ ${video.name} · ${(video.size / 1048576).toFixed(1)} MB` : null}
        />
        <FilePick label="2. Phụ đề tiếng Trung" hint="SRT · VTT · ASS (bắt buộc)" accept={SUB_ACCEPT} onPick={(f) => void pickTrack(setZh)(f)} picked={trackInfo(zh, true)} />
        <FilePick
          label="3. Phụ đề tiếng Việt"
          hint="Tuỳ chọn — bỏ trống thì GAIA tự dịch"
          accept={SUB_ACCEPT}
          onPick={(f) => void pickTrack(setVi)(f)}
          picked={trackInfo(vi, false)}
        />
        {error && <p className="border-[1.5px] border-charcoal bg-tile-bad px-3 py-1.5 text-xs">{error}</p>}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Button
            variant="primary"
            disabled={Boolean(busy) || !video || !zh}
            onClick={() => video && zh && void start({ title, media: video, mediaName: video.name, zh, vi })}
          >
            {busy ?? "Tạo phòng video ✦"}
          </Button>
          <Button variant="outline" disabled={Boolean(busy)} onClick={() => void trySample()}>
            Thử video mẫu
          </Button>
        </div>
        <p className="border-t border-hairline pt-2 text-[11px] leading-relaxed text-charcoal/60">
          Video được giữ trong trình duyệt của bạn (hoặc kho riêng của bạn khi đăng nhập) và không bao giờ bị sao chép: câu bạn lưu chỉ là mốc thời gian.
          Mỗi dòng phụ đề đi qua cùng bộ tách từ, từ điển zh-vi-core và pinyin như phần TEXT.
        </p>
      </div>
    </WindowCard>
  );
}

function RecentVideos({ items, onOpen }: { items: ContentItem[]; onOpen: (id: string) => void }) {
  if (!items.length) return null;
  return (
    <WindowCard title="Xem tiếp" tone="cream">
      <ul className="divide-y divide-hairline/60">
        {items.slice(0, 8).map((it) => {
          const pct = it.sentenceCount ? Math.round(((it.progressCursor + 1) / it.sentenceCount) * 100) : 0;
          return (
            <li key={it.id}>
              <button type="button" onClick={() => onOpen(it.id)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-blush-soft">
                <span aria-hidden>🎬</span>
                <span className="min-w-0 flex-1">
                  <span className="vi-safe block truncate font-mixed text-sm text-charcoal">{it.title}</span>
                  <Meter value={pct} className="mt-1 h-1.5" />
                </span>
                {it.durationMs ? <Tag className="bg-cream">{formatClock(it.durationMs)}</Tag> : null}
                {it.hskEstimate && <Tag className="bg-lavender">HSK {it.hskEstimate}</Tag>}
                <span className="w-9 text-right font-mono text-[11px] tabular-nums text-charcoal/55">{pct}%</span>
              </button>
            </li>
          );
        })}
      </ul>
    </WindowCard>
  );
}

export function VideoStudio() {
  const params = useSearchParams();
  const router = useRouter();
  const contentId = params.get("c");
  const seekParam = params.get("t");
  const open = useVideo((s) => s.open);
  const append = useVideo((s) => s.appendSentences);
  const current = useVideo((s) => s.content);
  const [recent, setRecent] = useState<ContentItem[]>([]);

  const refresh = useCallback(() => void getRepository().listContent().then((all) => setRecent(all.filter((c) => c.type === "video"))), []);
  useEffect(refresh, [refresh]);

  useEffect(() => {
    if (current) getCoreDictionary().warmInBackground(current.rawText.slice(0, 20000));
  }, [current]);

  useEffect(() => {
    if (!contentId) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    const repo = getRepository();
    const load = async (first: boolean) => {
      const [item, sentences] = await Promise.all([repo.getContent(contentId), repo.getSentences(contentId)]);
      if (!alive || !item) return;
      if (first || useVideo.getState().content?.id !== item.id) {
        // ?t=<ms> (from a saved clip) resumes at that line instead of the saved cursor.
        const t = seekParam ? Number(seekParam) : NaN;
        const at = Number.isFinite(t) ? sentences.findIndex((s) => (s.endMs ?? 0) > t) : -1;
        open(at >= 0 ? { ...item, progressCursor: at } : item, sentences);
      } else append(item, sentences);
      clearTimeout(timer);
      if (item.status === "processing") timer = setTimeout(() => void load(false), 1500);
      if (first) void resumeTranslations(item, sentences, getLLMClient());
    };
    void load(true);
    const unsub = subscribeContentUpdates((id) => {
      if (id === contentId && useVideo.getState().content?.id === id) void load(false);
    });
    return () => {
      alive = false;
      clearTimeout(timer);
      unsub();
    };
  }, [contentId, seekParam, open, append]);

  useEffect(() => () => useVideo.getState().close(), []);

  const openId = (id: string) => router.push(`/video?c=${id}`);
  const showing = contentId && current?.id === contentId;

  return (
    <div className="mx-auto max-w-6xl">
      <VideoToolbar title={showing ? current.title : undefined} />
      {showing ? (
        <VideoPlayerView />
      ) : (
        <div className="mx-auto mt-5 max-w-4xl space-y-5">
          <div className="flex items-end gap-4">
            <Sprite name="clapper" size={5} title="Phòng video" className="shrink-0" />
            <div>
              <h1 className="font-pixel text-xl tracking-wide text-charcoal">PHÒNG VIDEO · NGHE · NHẠI</h1>
              <p className="text-sm text-charcoal/65">Mang video tiếng Trung của bạn vào: phụ đề tương tác, lặp A–B, tự dừng sau mỗi câu và luyện nói theo từng dòng.</p>
            </div>
          </div>
          <NewVideoPanel onCreated={openId} />
          <RecentVideos items={recent} onOpen={openId} />
        </div>
      )}
    </div>
  );
}
