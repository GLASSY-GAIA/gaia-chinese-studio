"use client";
import { L } from "@/i18n/messages";
import { useRouter, useSearchParams } from "next/navigation";
import { resumeTranslations, subscribeContentUpdates } from "@/lib/pipeline/run";
import { getLLMClient } from "@/lib/services/llm-client";
import { useCallback, useEffect, useState } from "react";
import { getCoreDictionary } from "@/lib/dictionary";
import { useVideo } from "@/lib/state/video";
import { getRepository } from "@/lib/storage/repository";
import type { ContentItem } from "@/lib/types/domain";
import { Sprite } from "../pixel/Sprite";
import { cx } from "../ui/primitives";
import { ContinueList } from "../content/ContinueList";
import { VideoPlayerView } from "./VideoPlayerView";
import { VideoToolbar } from "./VideoToolbar";
import { NewVideoCard } from "./NewVideoCard";
import { SectionIcon } from "@/components/icons/SectionPixelIcons";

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
          <NewVideoCard onCreated={openId} />
        </div>
      )}
    </div>
  );
}
