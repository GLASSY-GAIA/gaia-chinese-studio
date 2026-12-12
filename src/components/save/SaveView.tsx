"use client";
import { EDITION } from "@/config/appEdition";
import { levelLabel } from "@/config/editions";
import { L } from "@/i18n/messages";
import Link from "next/link";
import { itemSentence, itemSourceSentences } from "@/lib/video/merge";
import { sentenceFromItem } from "@/lib/nlp/ensure";
import { useEffect, useMemo, useState } from "react";
import { hydrateSavedItems, hydrateSavedSentences } from "@/lib/pipeline/run";
import { getLLMClient } from "@/lib/services/llm-client";
import { speakWord } from "@/lib/services/speak-word";
import { playWordInstant } from "@/lib/audio/instantWordAudio";
import { type HskFilter, hskLabel, itemHskLevels, matchesHsk } from "@/lib/save/hsk";
import { SEARCH_FIELD_LABEL, searchSaved } from "@/lib/save/search";
import { hskPill } from "@/lib/design/tokens";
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
import { PinyinToggle } from "../ui/PinyinToggle";
import { PixelHeartIcon, savedPillClass } from "../ui/SaveHeart";
import { cx, inputClass, Segmented, Select, Tag, WindowCard } from "../ui/primitives";
import { ClipExportButton } from "../video/ClipExportButton";
import { AnkiExport } from "./AnkiExport";
import { ClipPlayer } from "./ClipPlayer";
import { saveFrame } from "./saveFrame";
import { useSnippetFrame } from "@/lib/video/snippetFrame";
import { ItemMeta, MasteryBadge } from "./ItemMeta";
import { SectionIcon } from "@/components/icons/SectionPixelIcons";
import { STORY_CONTENT_ID } from "@/lib/story/progressStore";

/** Saved video snippet, left column: embedded cut-scene player, then the clip range and the .mp4 export. */
function SnippetMedia({ item }: { item: SavedItem }) {
  const frame = useSnippetFrame(item, saveFrame);
  if (item.clipStartMs == null || item.clipEndMs == null || !item.contentId) return null;
  const pre = item.preRollMs ?? 1500;
  const post = item.postRollMs ?? 2000;
  const win = clipWindow({ startMs: item.clipStartMs, endMs: item.clipEndMs, preRollMs: pre, postRollMs: post }, null);
  return (
    <div className="min-w-0">
      <ClipPlayer
        contentId={item.contentId}
        youtubeVideoId={item.youtubeVideoId}
        bilibili={item.sourceType === "bilibili" && item.bilibiliBvid ? { bvid: item.bilibiliBvid, cid: item.bilibiliCid ?? null, page: item.bilibiliPage ?? 1 } : null}
        startMs={item.clipStartMs}
        endMs={item.clipEndMs}
        thumbnail={item.thumbnailUrl ?? null}
        frame={frame}
        title={item.sourceTitle ?? "Video"}
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <Tag className="bg-sage">✂ {formatClock(win.fromMs)}–{formatClock(win.toMs)}</Tag>
        {item.sourceType === "bilibili" && item.bilibiliBvid ? (
          <Tag className="bg-lavender">▶ Bilibili</Tag>
        ) : item.youtubeVideoId ? (
          <Tag className="bg-blush">▶ YouTube</Tag>
        ) : (
          <ClipExportButton contentId={item.contentId} startMs={item.clipStartMs} endMs={item.clipEndMs} preRollMs={pre} postRollMs={post} />
        )}
      </div>
    </div>
  );
}

const smallBtn = "press inline-flex h-8 items-center gap-1 rounded-md border-[1.5px] border-charcoal px-2.5 text-xs font-semibold";

/** The single saved toggle for cards that have no sentence action row (vocab, missing source). */
function SavedToggle({ id }: { id: string }) {
  const remove = useSaved((s) => s.remove);
  return (
    <button type="button" onClick={() => void remove(id)} aria-pressed className={cx(smallBtn, "gap-1.5", savedPillClass)} title={L("Bấm để bỏ lưu", "Click to unsave")}>
      <PixelHeartIcon />
      {L("Đã lưu", "Saved")}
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
  const [hsk, setHsk] = useState<HskFilter>("any");
  const [sentences, setSentences] = useState<Record<string, ContentSentence>>({});
  const [loadedSentences, setLoadedSentences] = useState(false);
  /** The single card that may record; `M` acts on it alone. */
  const [activePracticeId, setActivePracticeId] = useState<string | null>(null);
  const focus = usePracticeFocus((s) => s.focus);
  const clearFocus = usePracticeFocus((s) => s.clear);

  useEffect(() => {
    const contentIds = [...new Set(items.map((i) => i.contentId).filter(Boolean))] as string[];
    void Promise.all(contentIds.map((id) => getRepository().getSentences(id))).then((all) => {
      const map = Object.fromEntries(all.flat().map((s) => [s.id, s]));
      setSentences(map);
      setLoadedSentences(true);
      // Saved snippets whose source sentence never got a translation are translated in the background.
      void hydrateSavedSentences(itemSourceSentences(items, map), getLLMClient()).then((done) => {
        if (done.length) setSentences((cur) => ({ ...cur, ...Object.fromEntries(done.map((d) => [d.id, d])) }));
      });
      // Shared across workspaces: items saved in another language get this language's translation.
      void hydrateSavedItems(items, getLLMClient()).then((done) => useSaved.getState().absorb(done));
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
        items.filter(
          (i) =>
            (filter === "all" || i.itemType === filter) &&
            (mastery === "any" || i.masteryStatus === mastery) &&
            matchesHsk(itemHskLevels(i, itemSentence(i, sentences)), hsk),
        ),
        query,
        sentences,
      ),
    [items, filter, mastery, hsk, query, sentences],
  );
  const shown = useMemo(() => hits.map((h) => h.item), [hits]);
  const matchField = useMemo(() => Object.fromEntries(hits.map((h) => [h.item.id, h.field])), [hits]);
  const filtered = Boolean(query) || filter !== "all" || mastery !== "any" || hsk !== "any";
  const resetFilters = () => {
    setQuery("");
    setFilter("all");
    setMastery("any");
    setHsk("any");
  };
  const count = (t: SavedItemType) => items.filter((i) => i.itemType === t).length;
  const dueCount = useMemo(() => buildQueue(items, "due").length, [items]);
  const practiceable = useMemo(() => buildQueue(items, "all").length, [items]);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="flex items-center gap-2 font-pixel text-xl tracking-wide" data-testid="pane-title"><SectionIcon section="saved" />{L("ĐÃ LƯU", "SAVED")}</h1>
        <PinyinToggle className="ml-auto" />
        {practiceable > 0 && (
          <Link
            href="/practice"
            role="button"
            className="press inline-flex h-9 items-center gap-2 rounded-md border-[1.5px] border-charcoal bg-accent px-4 text-sm font-bold text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-accent-hover"
          >
            {L("🎙 Luyện tập ngay", "🎙 Practise now")}
            {dueCount > 0 && <span className="border border-cream/80 px-1 font-mono text-[10px] leading-4">{dueCount} {L("đến hạn", "due")}</span>}
          </Link>
        )}
      </div>

      {items.length > 0 && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative min-w-[220px] flex-1">
              <span className="sr-only">{L("Tìm trong mục đã lưu", "Search saved items")}</span>
              <span aria-hidden className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-charcoal/50">⌕</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Escape" && setQuery("")}
                placeholder={L("Tìm: 安静, ānjìng, anjing, yên tĩnh, #thẻ, hsk3…", "Search: 安静, ānjìng, anjing, quiet, #tag, hsk3…")}
                className={cx(inputClass, "pl-7")}
              />
            </label>
            <AnkiExport items={shown} sentences={sentences} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Segmented<Filter>
              label={L("Loại", "Type")}
              value={filter}
              onChange={setFilter}
              options={[
                { value: "all", label: L(`Tất cả (${items.length})`, `All (${items.length})`) },
                { value: "sentence", label: L(`Câu (${count("sentence")})`, `Sentences (${count("sentence")})`) },
                { value: "video_snippet", label: `Video (${count("video_snippet")})` },
                { value: "vocab", label: L(`Từ vựng (${count("vocab")})`, `Vocabulary (${count("vocab")})`) },
              ]}
            />
            <Select<MasteryFilter>
              label={L("Mức độ", "Level")}
              value={mastery}
              onChange={setMastery}
              options={[
                { value: "any", label: L("Mọi mức độ", "Any level") },
                { value: "new", label: MASTERY_LABEL.new },
                { value: "needs_practice", label: MASTERY_LABEL.needs_practice },
                { value: "strong", label: `${MASTERY_LABEL.strong} ★` },
              ]}
            />
            <Select<HskFilter>
              label={L("Cấp HSK", "HSK level")}
              value={hsk}
              onChange={setHsk}
              options={[
                { value: "any", label: L("Mọi HSK", "Any HSK") },
                ...(["1", "2", "3", "4", "5", "6"] as const).slice(0, EDITION.level.count === 7 ? 6 : EDITION.level.count).map((h) => ({ value: h, label: levelLabel(EDITION, Number(h)) })),
                { value: "none", label: L("Chưa gắn HSK", "No HSK tag") },
              ]}
            />
            {filtered && (
              <span className="text-xs text-charcoal/60">
                {shown.length} {L("kết quả", "results")} ·{" "}
                <button type="button" onClick={resetFilters} className="underline decoration-dotted hover:text-charcoal">
                  {L("xoá bộ lọc", "clear filters")}
                </button>
              </span>
            )}
          </div>
        </div>
      )}

      {items.length > 0 && shown.length === 0 && (
        <div className="space-y-3 border-[1.5px] border-dashed border-charcoal/40 p-5 text-center text-sm text-charcoal/65" data-testid="saved-empty-filter">
          <p>
            {hsk !== "any" && !query
              ? L(`Chưa có mục nào ${hsk === "none" ? "chưa gắn HSK" : `cấp HSK ${hsk}`} khớp bộ lọc này.`, `No ${hsk === "none" ? "untagged" : `HSK ${hsk}`} items match these filters.`)
              : L("Không tìm thấy mục nào. Thử chữ Hán, pinyin (có hoặc không dấu), nghĩa tiếng Việt, hoặc #thẻ.", "Nothing found. Try characters, pinyin (with or without tones), the English meaning, or #tag.")}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="press inline-flex h-8 items-center rounded-md border-[1.5px] border-charcoal bg-paper px-3 text-[13px] font-bold shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-lavender"
          >
            {L("Xóa bộ lọc", "Clear filters")}
          </button>
        </div>
      )}

      {items.length === 0 && (
        <WindowCard title={L("Chưa có gì", "Nothing yet")} tone="cream">
          <div className="space-y-3 p-5 text-sm text-charcoal/70">
            <p>{L("Trong lúc đọc hoặc xem video, nhấn ♡ Lưu trên một câu (hoặc phím S) để thêm vào đây.", "While reading or watching, press ♡ Save on a sentence (or the S key) to add it here.")}</p>
            <Link href="/text" role="button" className="press inline-flex h-9 items-center rounded-md border-[1.5px] border-charcoal bg-accent px-4 font-bold text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-accent-hover">
              {L("Đi tới Đọc & Nghe", "Go to READ")}
            </Link>
          </div>
        </WindowCard>
      )}

      <div className="space-y-3">
        {shown.map((it) => {
          // A snippet whose source lines are gone still renders through the same pinyin path.
          const s = itemSentence(it, sentences) ?? (loadedSentences && it.itemType !== "vocab" ? sentenceFromItem(it) : undefined);
          const isVocab = it.itemType === "vocab";
          const isVideo = it.itemType === "video_snippet" && it.clipStartMs != null && it.clipEndMs != null && !!it.contentId;
          const isActiveTarget = activePracticeId === it.id;
          const levels = itemHskLevels(it, s);
          return (
            <WindowCard
              key={it.id}
              title={
                <span className="flex items-center gap-1.5">
                  {isVocab ? L("Từ vựng", "Vocabulary") : it.itemType === "sentence" ? L("Câu", "Sentence") : "Video"}
                  {levels.map((h) => (
                    <Tag key={h} className={cx("font-sans tracking-normal", hskPill[h as keyof typeof hskPill] ?? "bg-lavender")}>
                      [{hskLabel(h)}]
                    </Tag>
                  ))}
                </span>
              }
              tone={isVocab ? "lavender" : "blush"}
              raised={isActiveTarget}
              actions={
                <>
                  {query && matchField[it.id] && <span className="text-charcoal/60">{L("khớp", "match")}: {SEARCH_FIELD_LABEL[matchField[it.id]!]}</span>}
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
                    <button type="button" onClick={() => playWordInstant(it.headword ?? "")} className={cx(smallBtn, "bg-paper hover:bg-lavender")}>
                      ▸ Nghe
                    </button>
                    <SavedToggle id={it.id} />
                  </div>
                )}
                {isVideo ? (
                  <div className="grid gap-4 md:grid-cols-[240px_minmax(0,1fr)]">
                    <SnippetMedia item={it} />
                    <div className="min-w-0 space-y-2">
                      {s ? (
                        <div>
                          <InteractiveChineseSentence
                            sentence={s}
                            variant="card"
                            sourceTitle={it.sourceTitle}
                            sourceHref={`/video?c=${it.contentId}&t=${it.clipStartMs ?? 0}`}
                            showActions
                            showHsk={false}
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
                    </div>
                  </div>
                ) : s && !isVocab && it.frameImageUrl ? (
                  // Story snippets carry a screenshot of the scene they were saved from.
                  <div className="grid gap-4 md:grid-cols-[240px_minmax(0,1fr)]">
                    <Link href={it.contentId === STORY_CONTENT_ID ? "/story" : `/text?c=${it.contentId}`} className="block min-w-0" title={it.sourceTitle ?? undefined}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.frameImageUrl} alt={it.sourceTitle ?? ""} className="aspect-video w-full border-[1.5px] border-charcoal object-cover" data-testid="snippet-scene" />
                    </Link>
                    <div className="min-w-0">
                      <InteractiveChineseSentence
                        sentence={s}
                        variant="card"
                        sourceTitle={it.sourceTitle}
                        sourceHref={it.contentId === STORY_CONTENT_ID ? "/story" : `/text?c=${it.contentId}`}
                        showActions
                        showHsk={false}
                        showPractice
                        practiceTarget={targetFor(s, it.id)}
                        onPracticeFocus={() => choose(it.id)}
                        onPlay={() => void speakWord(s.rawText)}
                      />
                    </div>
                  </div>
                ) : s ? (
                  <InteractiveChineseSentence
                    sentence={s}
                    variant="card"
                    sourceTitle={it.sourceTitle}
                    sourceHref={it.itemType === "video_snippet" ? `/video?c=${it.contentId}&t=${it.clipStartMs ?? 0}` : it.contentId === STORY_CONTENT_ID ? "/story" : `/text?c=${it.contentId}`}
                    translationMode={isVocab ? "hidden" : undefined}
                    // Vocab cards show their sentence as context only; the word row above has the actions.
                    showActions={!isVocab}
                    showHsk={false}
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
