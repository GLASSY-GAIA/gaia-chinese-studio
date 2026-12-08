"use client";
import { FilePicker } from "../ui/FilePicker";
import { L, t } from "@/i18n/messages";
import { EDITION } from "@/config/appEdition";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { useRouter, useSearchParams } from "next/navigation";
import { resumeTranslations, subscribeContentUpdates } from "@/lib/pipeline/run";
import { getLLMClient } from "@/lib/services/llm-client";
import { useCallback, useEffect, useState } from "react";
import { getCoreDictionary } from "@/lib/dictionary";
import { ingestVideo, probeDuration } from "@/lib/pipeline/ingest-video";
import { useVideo } from "@/lib/state/video";
import { getRepository } from "@/lib/storage/repository";
import type { ContentItem } from "@/lib/types/domain";
import { cleanCues, guessLang, prepareChineseCues, sameLang } from "@/lib/video/clean";
import { formatClock, looksChinese, parseSubtitles, type SubtitleCue, type SubtitleFormat } from "@/lib/video/subtitles";
import { Sprite } from "../pixel/Sprite";
import { Button, cx, inputClass, WindowCard } from "../ui/primitives";
import { ContinueList } from "../content/ContinueList";
import { VideoPlayerView } from "./VideoPlayerView";
import { VideoToolbar } from "./VideoToolbar";
import { YouTubeImport } from "./YouTubeImport";
import { SectionIcon } from "@/components/icons/SectionPixelIcons";

/** The sample scene's title in each app's language. */
const SAMPLE_TITLE = { zh: "雨天的咖啡馆", ja: "雨の日のカフェ", ko: "비 오는 날의 카페" } as const;

const VIDEO_ACCEPT = "video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v";
const SUB_ACCEPT = ".srt,.vtt,.ass,.ssa,text/vtt,application/x-subrip";

interface ParsedTrack {
  name: string;
  format: SubtitleFormat;
  cues: SubtitleCue[];
  chinese: boolean;
  /** Traditional characters converted to Simplified. */
  converted?: boolean;
  /** Stacked bilingual file: the other language's lines (a candidate translation). */
  secondary?: SubtitleCue[] | null;
}

async function readTrack(file: File): Promise<ParsedTrack> {
  const { format, cues } = parseSubtitles(await file.text(), file.name);
  if (!looksChinese(cues)) return { name: file.name, format, cues: cleanCues(cues), chinese: false };
  // Chinese: formatting and sound effects out, stacked translations split off, Traditional → Simplified.
  const p = prepareChineseCues(cues);
  return { name: file.name, format, cues: p.cues, chinese: true, converted: p.converted, secondary: p.secondary };
}

function FilePick({ label, hint, accept, onPick, picked }: { label: string; hint: string; accept: string; onPick: (f: File | null) => void; picked: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-[1.5px] border-dashed border-charcoal bg-cream px-3 py-2.5 hover:bg-blush-soft">
      <span className="w-40 shrink-0">
        <span className="block text-sm font-semibold text-charcoal">{label}</span>
        <span className="block text-[11px] text-charcoal/55">{hint}</span>
      </span>
      <FilePicker accept={accept} onPick={onPick} label={label} className="flex-1" />
      <span className="basis-full text-[11px] text-charcoal/70 empty:hidden">{picked}</span>
    </div>
  );
}

function NewVideoPanel({ onCreated }: { onCreated: (id: string) => void }) {
  const [tab, setTab] = useState<"youtube" | "file">("youtube");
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
      if (!t.cues.length) throw new Error(L(`Không đọc được dòng phụ đề nào trong ${f.name}`, `No subtitle lines could be read from ${f.name}`));
      set(t);
    } catch (err) {
      set(null);
      setError(err instanceof Error ? err.message : L("Phụ đề không hợp lệ", "Invalid subtitles"));
    }
  };

  const start = async (input: { title: string; media: Blob; mediaName: string; zh: ParsedTrack; vi: ParsedTrack | null }) => {
    setBusy(L("Đang đọc video…", "Reading video…"));
    setError(null);
    try {
      const durationMs = await probeDuration(input.media);
      setBusy(L("Đang tách từ & tra từ điển…", "Segmenting & looking up words…"));
      let navigated = false;
      await ingestVideo(
        {
          title: input.title,
          media: input.media,
          mediaName: input.mediaName,
          durationMs,
          cues: input.zh.cues,
          format: input.zh.format,
          // No translation file: a stacked bilingual file's second language, when it is the workspace language.
          viCues: input.vi?.cues ?? (input.zh.secondary && sameLang(guessLang(input.zh.secondary), activeWorkspace()) ? input.zh.secondary : null),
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
      setError(err instanceof Error ? err.message : L("Không tạo được phòng video", "Couldn't create the video room"));
    } finally {
      setBusy(null);
    }
  };

  const trySample = async () => {
    setBusy(L("Đang tải video mẫu…", "Loading sample video…"));
    try {
      // The sample's subtitles in the app's own language (zh / ja / ko), and the workspace's translation
      // track when one ships (English otherwise; none at all when even that is missing).
      const target = EDITION.target;
      const ws = activeWorkspace();
      const trLang = ws !== target ? ws : "en";
      const [media, srcText, trText] = await Promise.all([
        fetch("/samples/video/gaia-cafe.mp4").then((r) => r.blob()),
        fetch(`/samples/video/gaia-cafe.${target}.srt`).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status))))),
        fetch(`/samples/video/gaia-cafe.${trLang}.srt`)
          .then((r) => (r.ok ? r.text() : fetch("/samples/video/gaia-cafe.en.srt").then((e) => (e.ok ? e.text() : null))))
          .catch(() => null),
      ]);
      const src = parseSubtitles(srcText, `gaia-cafe.${target}.srt`);
      const tr = trText ? parseSubtitles(trText, `gaia-cafe.${trLang}.srt`) : null;
      await start({
        title: L(`${SAMPLE_TITLE[target]} · Video mẫu`, `${SAMPLE_TITLE[target]} · Sample video`),
        media: new File([media], "gaia-cafe.mp4", { type: "video/mp4" }),
        mediaName: "gaia-cafe.mp4",
        zh: { name: `gaia-cafe.${target}.srt`, format: src.format, cues: src.cues, chinese: true },
        vi: tr && tr.cues.length ? { name: `gaia-cafe.${trLang}.srt`, format: tr.format, cues: tr.cues, chinese: false } : null,
      });
    } catch {
      setError(L("Không tải được video mẫu", "Couldn't load the sample video"));
      setBusy(null);
    }
  };

  const trackInfo = (t: ParsedTrack | null, wantChinese: boolean) =>
    t ? (
      <>
        ✓ {t.cues.length} {L("dòng", "lines")} · {t.format.toUpperCase()} · {formatClock(t.cues[0].startMs)}–{formatClock(t.cues[t.cues.length - 1].endMs)}
        {t.converted && <span className="ml-2 inline-block border-[1.5px] border-charcoal bg-lavender px-1 text-[10px] font-bold">繁 → 简</span>}
        {wantChinese && !t.chinese && <b className="ml-2 text-rose-deep">{L("⚠ Có vẻ không phải phụ đề tiếng Trung", "⚠ This doesn't look like Chinese subtitles")}</b>}
        {!wantChinese && t.chinese && <b className="ml-2 text-rose-deep">{L("⚠ Đây có vẻ là phụ đề tiếng Trung", "⚠ These look like Chinese subtitles")}</b>}
      </>
    ) : null;

  return (
    <WindowCard title={L("VIDEO MỚI", "NEW VIDEO")} icon={<SectionIcon section="video" size={16} />} tone="blush">
      <div role="tablist" aria-label={L("Nguồn video", "Video source")} className="flex border-b-[1.5px] border-charcoal bg-paper">
        {(
          [
            ["youtube", L("🔗 Dán link YouTube / Bilibili", "🔗 Paste YouTube / Bilibili link")],
            ["file", L("📁 Tải file từ máy", "📁 Upload from device")],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cx("border-r-[1.5px] border-charcoal px-4 py-2 text-sm font-bold", tab === id ? "bg-blush text-charcoal" : "text-charcoal/60 hover:bg-blush-soft")}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="space-y-2.5 p-4">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={L("Tiêu đề (không bắt buộc)", "Title (optional)")} className={inputClass} />
        {tab === "youtube" ? (
          <YouTubeImport title={title} onCreated={onCreated} />
        ) : (
        <>
        <FilePick
          label={L("1. Video", "1. Video file")}
          hint="MP4 · WebM · MOV"
          accept={VIDEO_ACCEPT}
          onPick={(f) => setVideo(f)}
          picked={video ? `✓ ${video.name} · ${(video.size / 1048576).toFixed(1)} MB` : null}
        />
        <FilePick label={L("2. Phụ đề tiếng Trung", "2. Chinese subtitles")} hint={L("SRT · VTT · ASS (bắt buộc)", "SRT · VTT · ASS (required)")} accept={SUB_ACCEPT} onPick={(f) => void pickTrack(setZh)(f)} picked={trackInfo(zh, true)} />
        <FilePick
          label={`3. ${t("link.ownTrack")}`}
          hint={L("Tuỳ chọn — bỏ trống thì Gaia tự dịch", "Optional; leave empty and Gaia translates")}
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
            {busy ?? L("Tạo phòng video ✦", "Create video room ✦")}
          </Button>
          <Button variant="outline" disabled={Boolean(busy)} onClick={() => void trySample()}>
            {L("Thử video mẫu", "Try the sample video")}
          </Button>
        </div>
        <p className="border-t border-hairline pt-2 text-[11px] leading-relaxed text-charcoal/60">
          {L("Video được giữ trong trình duyệt của bạn (hoặc kho riêng của bạn khi đăng nhập) và không bao giờ bị sao chép: câu bạn lưu chỉ là mốc thời gian.", "Videos stay in your browser (or your own storage when signed in) and are never copied: saved sentences are just timestamps.")}
          {L("Mỗi dòng phụ đề đi qua cùng bộ tách từ, từ điển zh-vi-core và pinyin như phần TEXT.", "Each subtitle line goes through the same segmenter, dictionary and pinyin as READ.")}
        </p>
        </>
        )}
      </div>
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
    <div className={cx("mx-auto max-w-6xl", showing && "lg:-mx-6 lg:-mt-4 lg:-mb-10 lg:flex lg:h-[calc(100dvh-49px)] lg:max-w-none lg:flex-col lg:overflow-hidden")}>
      <div className="shrink-0">
        <VideoToolbar title={showing ? current.title : undefined} />
      </div>
      {showing ? (
        <VideoPlayerView />
      ) : (
        <div className="mx-auto mt-5 max-w-4xl space-y-5">
          <div className="flex items-end gap-4">
            <Sprite name="clapper" size={5} title={L("Phòng video", "Video room")} className="shrink-0" />
            <div>
              <h1 className="flex items-center gap-2 font-pixel text-xl tracking-wide text-charcoal" data-testid="pane-title"><SectionIcon section="video" />{L("PHÒNG VIDEO · NGHE · NHẠI", "VIDEO ROOM · LISTEN · SHADOW")}</h1>
              <p className="text-sm text-charcoal/65">{L("Mang video tiếng Trung của bạn vào: phụ đề tương tác, lặp câu, gộp nhiều câu, tự dừng sau mỗi câu và luyện nói theo từng dòng.", "Bring your Chinese videos in: interactive subtitles, sentence loops, line merging, auto-pause after each line and line-by-line speaking practice.")}</p>
            </div>
          </div>
          <ContinueList title={L("Xem tiếp", "Continue watching")} items={recent} limit={8} onOpen={openId} onRemoved={refresh} />
          <NewVideoPanel onCreated={openId} />
        </div>
      )}
    </div>
  );
}
