"use client";
import { useEffect, useMemo, useState } from "react";
import { getRepository } from "@/lib/storage/repository";
import { useSaved } from "@/lib/state/saved";
import type { ContentSentence, SavedItemType } from "@/lib/types/domain";
import { InteractiveChineseSentence } from "../sentence/InteractiveChineseSentence";
import { SpeakCtaBanner } from "../speaking/SpeakCtaBanner";
import { Button, Segmented, Tag, WindowCard } from "../ui/primitives";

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
        href={items.find((i) => i.contentId)?.contentId ? `/text?c=${items.find((i) => i.contentId)!.contentId}` : undefined}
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
                    sourceHref={`/text?c=${it.contentId}`}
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
