"use client";
import Link from "next/link";
import { itemSentence } from "@/lib/video/merge";
import { useEffect, useMemo, useState } from "react";
import { hydrateSavedSentences } from "@/lib/pipeline/run";
import { getLLMClient } from "@/lib/services/llm-client";
import { speakWord } from "@/lib/services/speak-word";
import { SEARCH_FIELD_LABEL, searchSaved } from "@/lib/save/search";
import { buildQueue, MASTERY_LABEL } from "@/lib/srs/speaking";
import { usePracticeFocus } from "@/lib/state/practice-focus";
import { targetFor, useRecorder } from "@/lib/state/recorder";
import { useSaved } from "@/lib/state/saved";
import { useSpeaking } from "@/lib/state/speaking";
import { getRepository } from "@/lib/storage/repository";
import type { ContentSentence, MasteryStatus, SavedItem, SavedItemType } from "@/lib/types/domain";
import { clipWindow } from "@/lib/video/clip";
import { formatClock } from "@/lib/video/subtitles";
import { InteractiveChineseSentence } from "../sentence/InteractiveChineseSentence";
import { cx, inputClass, Segmented, Select, Tag, WindowCard } from "../ui/primitives";
import { ClipExportButton } from "../video/ClipExportButton";
import { AnkiExport } from "./AnkiExport";
import { ClipPlayer } from "./ClipPlayer";
import { ItemMeta, MasteryBadge } from "./ItemMeta";

/** Saved video snippet, left column: embedded cut-scene player, then the clip range and the .mp4 export. */
function SnippetMedia({ item }: { item: SavedItem }) {
  if (item.clipStartMs == null || item.clipEndMs == null || !item.contentId) return null;
  const pre = item.preRollMs ?? 1500;
  const post = item.postRollMs ?? 2000;
  const win = clipWindow({ startMs: item.clipStartMs, endMs: item.clipEndMs, preRollMs: pre, postRollMs: post }, null);
  return (
    <div className="min-w-0">
      <ClipPlayer contentId={item.contentId} startMs={item.clipStartMs} endMs={item.clipEndMs} thumbnail={item.thumbnailUrl ?? null} title={item.sourceTitle ?? "Video"} />
      <div className="mt-2 flex items-center justify-between gap-2">
        <Tag className="bg-sage">✂ {formatClock(win.fromMs)}–{formatClock(win.toMs)}</Tag>
        <ClipExportButton contentId={item.contentId} startMs={item.clipStartMs} endMs={item.clipEndMs} preRollMs={pre} postRollMs={post} />
      </div>
    </div>
  );
}

const smallBtn = "press inline-flex h-8 items-center gap-1 rounded-md border-[1.5px] border-charcoal px-2.5 text-xs font-semibold";

/** The single saved toggle for cards that have no sentence action row (vocab, missing source). */
function SavedToggle({ id }: { id: string }) {
  const remove = useSaved((s) => s.remove);
  return (
    <button type="button" onClick={() => void remove(id)} aria-pressed className={cx(smallBtn, "bg-blush text-rose-deep")} title="Bấm để bỏ lưu">
      ♥ Đã lưu
    </button>
  );
}

type Filter = "all" | SavedItemType;
type MasteryFilter = "any" | MasteryStatus;

/**
 * SAVE: the collection. Each sentence card is its own practice target (keyed by the saved item id),
 * so 🎙 on one card records and scores only that card. "Luyện tập ngay" opens the focused SRS stage.
 */
export function SaveView() {
  const items = useSaved((s) => s.items);
  const [filter, setFilter] = useState<Filter>("all");
  const [mastery, setMastery] = useState<MasteryFilter>("any");
  const [query, setQuery] = useState("");
  const [sentences, setSentences] = useState<Record<string, ContentSentence>>({});
  /** The single card that may record; `M` acts on it alone. */
  const [activePracticeId, setActivePracticeId] = useState<string | null>(null);
  const [pinyinOn, setPinyinOn] = useState<Record<string, boolean>>({});
  const focus = usePracticeFocus((s) => s.focus);
  const clearFocus = usePracticeFocus((s) => s.clear);

  useEffect(() => {
    const contentIds = [...new Set(items.map((i) => i.contentId).filter(Boolean))] as string[];
    void Promise.all(contentIds.map((id) => getRepository().getSentences(id))).then((all) => {
      const map = Object.fromEntries(all.flat().map((s) => [s.id, s]));
      setSentences(map);
      // Saved snippets whose source sentence never got a translation are translated in the background.
      void hydrateSavedSentences(Object.values(map), getLLMClient()).then((done) => {
        if (done.length) setSentences((cur) => ({ ...cur, ...Object.fromEntries(done.map((d) => [d.id, d])) }));
      });
      // Items saved before Phase 4 get their search document once their sentences are known.
      void useSaved.getState().indexMissing(map);
    });
  }, [items]);

  // Make the chosen card the keyboard target; leaving SAVE releases it.
  const activeItem = items.find((i) => i.id === activePracticeId);
  const activeSentence = activeItem ? itemSentence(activeItem, sentences) : undefined;
  useEffect(() => {
    if (activeItem && activeSentence) focus(targetFor(activeSentence, activeItem.id), { onPlay: () => void speakWord(activeSentence.rawText) });
    else focus(null);
  }, [activeItem, activeSentence, focus]);
  useEffect(
    () => () => {
      clearFocus();
      if (useRecorder.getState().recording) useRecorder.getState().cancel();
      // Results and SRS visits of saved snippets end with the screen.
      const savedIds = new Set(useSaved.getState().items.map((i) => i.id));
      useSpeaking.getState().dismissWhere((k) => savedIds.has(k));
    },
    [clearFocus],
  );

  const choose = (id: string) => {
    if (id === activePracticeId) return;
    // Switching cards cancels the other card's take and closes its result.
    if (useRecorder.getState().recording) useRecorder.getState().cancel();
    if (activePracticeId) useSpeaking.getState().dismiss(activePracticeId);
    setActivePracticeId(id);
  };

  const hits = useMemo(
    () =>
      searchSaved(
        items.filter((i) => (filter === "all" || i.itemType === filter) && (mastery === "any" || i.masteryStatus === mastery)),
        query,
        sentences,
      ),
    [items, filter, mastery, query, sentences],
  );
  const shown = useMemo(() => hits.map((h) => h.item), [hits]);
  const matchField = useMemo(() => Object.fromEntries(hits.map((h) => [h.item.id, h.field])), [hits]);
  const count = (t: SavedItemType) => items.filter((i) => i.itemType === t).length;
  const dueCount = useMemo(() => buildQueue(items, "due").length, [items]);
  const practiceable = useMemo(() => buildQueue(items, "all").length, [items]);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-pixel text-xl tracking-wide">ĐÃ LƯU</h1>
        {practiceable > 0 && (
          <Link
            href="/practice"
            role="button"
            className="press ml-auto inline-flex h-9 items-center gap-2 rounded-md border-[1.5px] border-charcoal bg-rose px-4 text-sm font-bold text-cream shadow-[2px_2px_0_#37343A] hover:bg-rose-deep"
          >
            🎙 Luyện tập ngay
            {dueCount > 0 && <span className="border border-cream/80 px-1 font-mono text-[10px] leading-4">{dueCount} đến hạn</span>}
          </Link>
        )}
      </div>

      {items.length > 0 && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative min-w-[220px] flex-1">
              <span className="sr-only">Tìm trong mục đã lưu</span>
              <span aria-hidden className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-charcoal/50">⌕</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Escape" && setQuery("")}
                placeholder="Tìm: 安静, ānjìng, anjing, yên tĩnh, #thẻ, hsk3…"
                className={cx(inputClass, "pl-7")}
              />
            </label>
            <AnkiExport items={shown} sentences={sentences} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Segmented<Filter>
              label="Loại"
              value={filter}
              onChange={setFilter}
              options={[
                { value: "all", label: `Tất cả (${items.length})` },
                { value: "sentence", label: `Câu (${count("sentence")})` },
                { value: "video_snippet", label: `Video (${count("video_snippet")})` },
                { value: "vocab", label: `Từ vựng (${count("vocab")})` },
              ]}
            />
            <Select<MasteryFilter>
              label="Mức độ"
              value={mastery}
              onChange={setMastery}
              options={[
                { value: "any", label: "Mọi mức độ" },
                { value: "new", label: MASTERY_LABEL.new },
                { value: "needs_practice", label: MASTERY_LABEL.needs_practice },
                { value: "strong", label: `${MASTERY_LABEL.strong} ★` },
              ]}
            />
            {(query || filter !== "all" || mastery !== "any") && (
              <span className="text-xs text-charcoal/60">
                {shown.length} kết quả ·{" "}
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                    setMastery("any");
                  }}
                  className="underline decoration-dotted hover:text-charcoal"
                >
                  xoá bộ lọc
                </button>
              </span>
            )}
          </div>
        </div>
      )}

      {items.length > 0 && shown.length === 0 && (
        <p className="border-[1.5px] border-dashed border-charcoal/40 p-5 text-center text-sm text-charcoal/65">
          Không tìm thấy mục nào. Thử chữ Hán, pinyin (có hoặc không dấu), nghĩa tiếng Việt, hoặc #thẻ.
        </p>
      )}

      {items.length === 0 && (
        <WindowCard title="Chưa có gì" tone="cream">
          <div className="space-y-3 p-5 text-sm text-charcoal/70">
            <p>Trong lúc đọc hoặc xem video, nhấn ♡ Lưu trên một câu (hoặc phím S) để thêm vào đây.</p>
            <Link href="/text" role="button" className="press inline-flex h-9 items-center rounded-md border-[1.5px] border-charcoal bg-rose px-4 font-bold text-cream shadow-[2px_2px_0_#37343A] hover:bg-rose-deep">
              Đi tới Đọc &amp; Nghe
            </Link>
          </div>
        </WindowCard>
      )}

      <div className="space-y-3">
        {shown.map((it) => {
          const s = itemSentence(it, sentences);
          const isVocab = it.itemType === "vocab";
          const isVideo = it.itemType === "video_snippet" && it.clipStartMs != null && it.clipEndMs != null && !!it.contentId;
          const isActiveTarget = activePracticeId === it.id;
          return (
            <WindowCard
              key={it.id}
              title={isVocab ? "Từ vựng" : it.itemType === "sentence" ? "Câu" : "Video"}
              tone={isVocab ? "lavender" : "blush"}
              raised={isActiveTarget}
              actions={
                <>
                  {query && matchField[it.id] && <span className="text-charcoal/60">khớp: {SEARCH_FIELD_LABEL[matchField[it.id]!]}</span>}
                  <MasteryBadge status={it.masteryStatus} />
                </>
              }
            >
              <div className="space-y-2 p-4" onClickCapture={() => !isVocab && s && choose(it.id)}>
                {isVocab && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span lang="zh-Hans" className="font-zh text-3xl">{it.headword}</span>
                    <span className="text-rose-deep">{it.pinyin}</span>
                    <span className="min-w-0 flex-1 text-sm text-charcoal/70">{it.viTranslation}</span>
                    <button type="button" onClick={() => void speakWord(it.headword ?? "")} className={cx(smallBtn, "bg-paper hover:bg-lavender")}>
                      ▸ Nghe
                    </button>
                    <SavedToggle id={it.id} />
                  </div>
                )}
                {isVideo ? (
                  <div className="grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                    <SnippetMedia item={it} />
                    <div className="min-w-0 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        {it.context?.prev ? (
                          <p lang="zh-Hans" className="min-w-0 truncate font-zh text-xs text-charcoal/45">↑ {it.context.prev}</p>
                        ) : <span />}
                        <button
                          type="button"
                          aria-pressed={!!pinyinOn[it.id]}
                          onClick={() => setPinyinOn((m) => ({ ...m, [it.id]: !m[it.id] }))}
                          className={cx(smallBtn, "h-7 shrink-0", pinyinOn[it.id] ? "bg-lavender" : "bg-paper hover:bg-lavender")}
                        >
                          Pinyin
                        </button>
                      </div>
                      {s ? (
                        <div style={{ ["--reading-size" as string]: "20px" }}>
                          <InteractiveChineseSentence
                            sentence={s}
                            variant="card"
                            pinyinMode={pinyinOn[it.id] ? "always" : "hover"}
                            sourceTitle={it.sourceTitle}
                            sourceHref={`/video?c=${it.contentId}&t=${it.clipStartMs ?? 0}`}
                            showActions
                            showPractice
                            practiceTarget={targetFor(s, it.id)}
                            onPracticeFocus={() => choose(it.id)}
                            onPlay={() => void speakWord(s.rawText)}
                          />
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2">
                          <p lang="zh-Hans" className="min-w-0 flex-1 font-zh-serif text-[20px] text-charcoal/60">{it.rawText}</p>
                          <SavedToggle id={it.id} />
                        </div>
                      )}
                      {it.context?.next && (
                        <p lang="zh-Hans" className="truncate font-zh text-xs text-charcoal/45">↓ {it.context.next}</p>
                      )}
                    </div>
                  </div>
                ) : s ? (
                  <InteractiveChineseSentence
                    sentence={s}
                    variant="card"
                    sourceTitle={it.sourceTitle}
                    sourceHref={it.itemType === "video_snippet" ? `/video?c=${it.contentId}&t=${it.clipStartMs ?? 0}` : `/text?c=${it.contentId}`}
                    translationMode={isVocab ? "hidden" : undefined}
                    // Vocab cards show their sentence as context only; the word row above has the actions.
                    showActions={!isVocab}
                    showPractice={!isVocab}
                    practiceTarget={isVocab ? undefined : targetFor(s, it.id)}
                    onPracticeFocus={() => choose(it.id)}
                    onPlay={() => void speakWord(s.rawText)}
                  />
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <p lang="zh-Hans" className="min-w-0 flex-1 font-zh text-charcoal/60">{it.rawText}</p>
                    {!isVocab && <SavedToggle id={it.id} />}
                  </div>
                )}
                <ItemMeta item={it} />
              </div>
            </WindowCard>
          );
        })}
      </div>
    </div>
  );
}
