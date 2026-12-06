"use client";
import { useEffect, useMemo, useState } from "react";
import { getRepository } from "@/lib/storage/repository";
import { useSaved } from "@/lib/state/saved";
import type { ContentSentence, SavedItemType } from "@/lib/types/domain";
import { InteractiveChineseSentence } from "../sentence/InteractiveChineseSentence";
import { SpeakCtaBanner } from "../speaking/SpeakCtaBanner";
import { clipWindow } from "@/lib/video/clip";
import { formatClock } from "@/lib/video/subtitles";
import type { SavedItem } from "@/lib/types/domain";
import { Button, Segmented, Tag, WindowCard } from "../ui/primitives";
import { ClipExportButton } from "../video/ClipExportButton";

/** Saved video snippet: thumbnail, range (incl. pre/post-roll), context lines, on-demand export. */
function SnippetHeader({ item }: { item: SavedItem }) {
  if (item.clipStartMs == null || item.clipEndMs == null || !item.contentId) return null;
  const pre = item.preRollMs ?? 1500;
  const post = item.postRollMs ?? 2000;
  const win = clipWindow({ startMs: item.clipStartMs, endMs: item.clipEndMs, preRollMs: pre, postRollMs: post }, null);
  return (
    <div className="flex flex-wrap items-start gap-3">
      <a href={`/video?c=${item.contentId}&t=${item.clipStartMs}`} className="block shrink-0 border-[1.5px] border-charcoal bg-charcoal" title="Mở trong phòng video">
        {item.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.thumbnailUrl} alt="" width={160} height={90} className="block h-[90px] w-[160px] object-cover" />
        ) : (
          <span className="flex h-[90px] w-[160px] items-center justify-center font-pixel text-[10px] text-cream">▶ CLIP</span>
        )}
      </a>
      <div className="min-w-0 flex-1 space-y-1 text-xs text-charcoal/70">
        <div className="flex flex-wrap gap-1.5">
          <Tag className="bg-sage">✂ {formatClock(win.fromMs)}–{formatClock(win.toMs)}</Tag>
          <Tag className="bg-cream">−{(pre / 1000).toFixed(1)}s / +{(post / 1000).toFixed(1)}s</Tag>
        </div>
        {item.context?.prev && (
          <p lang="zh-Hans" className="truncate font-zh text-charcoal/45">↑ {item.context.prev}</p>
        )}
        {item.context?.next && (
          <p lang="zh-Hans" className="truncate font-zh text-charcoal/45">↓ {item.context.next}</p>
        )}
        <ClipExportButton contentId={item.contentId} startMs={item.clipStartMs} endMs={item.clipEndMs} preRollMs={pre} postRollMs={post} />
      </div>
    </div>
  );
}

type Filter = "all" | SavedItemType;

/**
 * Phase 1 SAVE pane: a simple collection that already reuses the unified
 * sentence component. Multi-field search, SRS practice and Anki export land in Phase 4.
 */
export function SaveView() {
  const items = useSaved((s) => s.items);
  const remove = useSaved((s) => s.remove);
  const [filter, setFilter] = useState<Filter>("all");
  const [sentences, setSentences] = useState<Record<string, ContentSentence>>({});

  useEffect(() => {
    const contentIds = [...new Set(items.map((i) => i.contentId).filter(Boolean))] as string[];
    void Promise.all(contentIds.map((id) => getRepository().getSentences(id))).then((all) =>
      setSentences(Object.fromEntries(all.flat().map((s) => [s.id, s]))),
    );
  }, [items]);

  const shown = useMemo(() => items.filter((i) => filter === "all" || i.itemType === filter), [items, filter]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="font-pixel text-xl tracking-wide">ĐÃ LƯU</h1>
        <Segmented<Filter>
          label="Lọc"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: `Tất cả (${items.length})` },
            { value: "vocab", label: "Từ vựng" },
            { value: "sentence", label: "Câu" },
            { value: "video_snippet", label: "Video" },
          ]}
        />
      </div>
      <SpeakCtaBanner
        href={(() => {
          const first = items.find((i) => i.contentId);
          return first ? `/${first.itemType === "video_snippet" ? "video" : "text"}?c=${first.contentId}` : undefined;
        })()}
        note="Câu đã lưu là bài luyện nói tốt nhất: bấm 🎙 Luyện nói trên từng thẻ bên dưới để nhận điểm và XP."
      />
      {shown.length === 0 && (
        <WindowCard title="Trống" tone="cream">
          <p className="p-6 text-sm text-charcoal/60">Nhấn ♡ trên câu hoặc trong cửa sổ tra từ (phím S) để lưu.</p>
        </WindowCard>
      )}
      <div className="space-y-3">
        {shown.map((it) => {
          const s = it.sentenceId ? sentences[it.sentenceId] : undefined;
          return (
            <WindowCard
              key={it.id}
              title={it.itemType === "vocab" ? "Từ vựng" : it.itemType === "sentence" ? "Câu" : "Video"}
              tone={it.itemType === "vocab" ? "lavender" : "blush"}
              actions={
                <Button size="sm" variant="ghost" onClick={() => void remove(it.id)}>
                  Bỏ lưu
                </Button>
              }
            >
              <div className="space-y-2 p-4">
                {it.itemType === "video_snippet" && <SnippetHeader item={it} />}
                {it.itemType === "vocab" && (
                  <div className="flex items-baseline gap-3">
                    <span lang="zh-Hans" className="font-zh text-3xl">{it.headword}</span>
                    <span className="text-rose-deep">{it.pinyin}</span>
                    <span className="text-sm text-charcoal/70">{it.viTranslation}</span>
                    <Tag className="ml-auto bg-cream">{it.masteryStatus === "new" ? "Mới" : it.masteryStatus}</Tag>
                  </div>
                )}
                {s ? (
                  <InteractiveChineseSentence
                    sentence={s}
                    variant="card"
                    sourceTitle={it.sourceTitle}
                    sourceHref={it.itemType === "video_snippet" ? `/video?c=${it.contentId}&t=${it.clipStartMs ?? 0}` : `/text?c=${it.contentId}`}
                    translationMode={it.itemType === "vocab" ? "hidden" : undefined}
                  />
                ) : (
                  <p lang="zh-Hans" className="font-zh text-charcoal/60">{it.rawText}</p>
                )}
              </div>
            </WindowCard>
          );
        })}
      </div>
    </div>
  );
}
