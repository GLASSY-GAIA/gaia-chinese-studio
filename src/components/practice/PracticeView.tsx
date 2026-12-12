"use client";
import { L } from "@/i18n/messages";
import { LS } from "@/lib/storage/migrate";
import Link from "next/link";
import { itemSentence, itemSourceSentences } from "@/lib/video/merge";
import { hydrateSavedItems, hydrateSavedSentences } from "@/lib/pipeline/run";
import { getLLMClient } from "@/lib/services/llm-client";
import { sentenceFromItem } from "@/lib/nlp/ensure";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { type AutoCollectionId, buildAutoCollections, isAutoCollectionId } from "@/lib/analytics/collections";
import { speakWord, stopSpeaking } from "@/lib/services/speak-word";
import { formatClock } from "@/lib/video/subtitles";
import { buildQueue, isPracticeable, practiceSentenceFor, type QueueFilter, requeue } from "@/lib/srs/speaking";
import { usePracticeFocus } from "@/lib/state/practice-focus";
import { targetFor, useRecorder } from "@/lib/state/recorder";
import { useSaved } from "@/lib/state/saved";
import { useSpeaking } from "@/lib/state/speaking";
import { getRepository } from "@/lib/storage/repository";
import type { ContentSentence, SavedItem } from "@/lib/types/domain";
import { InteractiveChineseSentence } from "../sentence/InteractiveChineseSentence";
import { type ClipHandle, ClipPlayer } from "../save/ClipPlayer";
import { SpeakingResultCard } from "../speaking/SpeakingResultCard";
import { PixelMeter, RecElapsed } from "../speaking/RecordingTimer";
import { PinyinToggle } from "../ui/PinyinToggle";
import { cx, Kbd, Meter, Select, Tag, TitleBar, WindowCard } from "../ui/primitives";
import { useSnippetFrame } from "@/lib/video/snippetFrame";
import { saveFrame } from "../save/saveFrame";
import { SectionIcon } from "@/components/icons/SectionPixelIcons";

/*
 * 🎙 LUYỆN NÓI — the Speaking SRS stage, one saved snippet at a time, laid out to fit one desktop
 * screen (1280×800) with the result open and no scrolling:
 *   toolbar      title · queue · source · Câu n/N + bar · Pinyin / Dịch (deck-wide, remembered)
 *   card         THẺ LUYỆN NÓI title bar · clip beside the sentence (or the sentence alone)
 *   action row   ← Trước · ▸ Nghe · 🎙 Bắt đầu nói / Dừng & Chấm · Bỏ qua · Tiếp →
 *   result       two-column KẾT QUẢ LUYỆN NÓI right under the actions
 * Every new card plays by itself (its clip, or TTS). Cards scoring < 50 come back 2–3 cards later.
 */

const primaryBtn =
  "press inline-flex h-11 items-center gap-2 rounded-md border-[1.5px] border-charcoal px-5 text-[15px] font-bold text-on-accent shadow-[2px_2px_0_var(--ink-shadow)]";
const softBtn =
  "press inline-flex h-9 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-paper px-3 text-[13px] font-semibold text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-lavender";

const toggleBtn =
  "press inline-flex h-8 items-center rounded-md border-[1.5px] border-charcoal px-2.5 text-xs font-semibold text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)]";

function formatDue(iso: string) {
  const days = Math.ceil((Date.parse(iso) - Date.now()) / 86_400_000);
  if (days <= 0) return L("hôm nay", "today");
  if (days === 1) return L("ngày mai", "tomorrow");
  return L(`${days} ngày nữa`, `in ${days} days`);
}

function EmptyState() {
  return (
    <WindowCard icon={<SectionIcon section="speaking" size={16} />} title={L("Chưa có câu nào để luyện", "Nothing to practise yet")} tone="cream" className="mx-auto max-w-xl">
      <div className="space-y-4 p-6 text-center">
        <p className="text-sm text-charcoal/70">
          {L("Luyện nói ôn lại những câu bạn đã lưu. Khi đọc hoặc xem video, nhấn", "Speaking practice reviews sentences you saved. While reading or watching, press")} <b>{L("♡ Lưu", "♡ Save")}</b> {L("trên một câu để thêm vào hàng ôn tập.", "on a sentence to add it to your review queue.")}
        </p>
        <Link href="/text" role="button" className={cx(primaryBtn, "bg-accent hover:bg-accent-hover")}>
          {L("Đi tới Đọc & Nghe để lưu câu đầu tiên", "Go to READ to save your first sentence")}
        </Link>
      </div>
    </WindowCard>
  );
}

interface Session {
  filter: QueueFilter;
  /** LIBRARY auto collection this session was started from (overrides the filter's queue). */
  collection: AutoCollectionId | null;
  source: string;
  queue: string[];
  index: number;
  scores: number[];
}

/** A boolean preference kept in localStorage (default on), shared by every card of the deck. */
function useStoredFlag(key: string): [boolean, (v: boolean) => void] {
  const [v, setV] = useState(() => (typeof window === "undefined" ? true : localStorage.getItem(key) !== "0"));
  const set = useCallback(
    (next: boolean) => {
      setV(next);
      try {
        localStorage.setItem(key, next ? "1" : "0");
      } catch {
        /* private mode */
      }
    },
    [key],
  );
  return [v, set];
}

export function PracticeView() {
  const loaded = useSaved((s) => s.loaded);
  const items = useSaved((s) => s.items);
  const [sentences, setSentences] = useState<Record<string, ContentSentence> | null>(null);
  const [filter, setFilter] = useState<QueueFilter>("due");
  /** Source Practice: "" = every source, else a content item id (also settable via ?source=). */
  const [source, setSource] = useState<string>(() =>
    typeof window === "undefined" ? "" : (new URLSearchParams(window.location.search).get("source") ?? ""),
  );
  const [collection, setCollection] = useState<AutoCollectionId | null>(() => {
    if (typeof window === "undefined") return null;
    const c = new URLSearchParams(window.location.search).get("collection");
    return isAutoCollectionId(c) ? c : null;
  });
  const [picked, setSession] = useState<Session | null>(null);
  const [showVi, setShowVi] = useStoredFlag(LS.practiceVi);
  const clipRef = useRef<ClipHandle | null>(null);

  const pool = useMemo(() => items.filter(isPracticeable), [items]);
  const contentKey = useMemo(() => [...new Set(pool.map((i) => i.contentId).filter(Boolean))].sort().join(","), [pool]);

  // Load the sentences (tokens, pinyin, translation) behind the saved snippets.
  useEffect(() => {
    if (!loaded) return;
    const ids = contentKey ? contentKey.split(",") : [];
    let alive = true;
    void Promise.all(ids.map((id) => getRepository().getSentences(id))).then((all) => {
      if (!alive) return;
      const map = Object.fromEntries(all.flat().map((s) => [s.id, s]));
      setSentences(map);
      // The card shows its translation: fill in the ones this language doesn't have yet (cache first).
      const saved = useSaved.getState().items.filter(isPracticeable);
      void hydrateSavedSentences(itemSourceSentences(saved, map), getLLMClient()).then((done) => {
        if (alive && done.length) setSentences((cur) => ({ ...(cur ?? {}), ...Object.fromEntries(done.map((d) => [d.id, d])) }));
      });
      void hydrateSavedItems(saved, getLLMClient()).then((done) => useSaved.getState().absorb(done));
    });
    return () => {
      alive = false;
    };
  }, [loaded, contentKey]);

  const sentenceFor = useCallback(
    // A snippet whose source lines are gone is still practised, from its saved text.
    (i: SavedItem) => (sentences ? practiceSentenceFor(i, itemSentence(i, sentences) ?? (i.itemType !== "vocab" ? sentenceFromItem(i) : undefined)) : undefined),
    [sentences],
  );
  const makeSession = useCallback(
    (f: QueueFilter, src: string, col: AutoCollectionId | null = null): Session | null => {
      if (!sentences) return null;
      const all = useSaved.getState().items;
      let pool: SavedItem[];
      if (col) {
        const byId = new Map(all.map((i) => [i.id, i]));
        const ids = buildAutoCollections(all, []).find((c) => c.id === col)?.itemIds ?? [];
        pool = ids.map((id) => byId.get(id)).filter((i): i is SavedItem => Boolean(i && isPracticeable(i) && (!src || i.contentId === src)));
      } else pool = buildQueue(all, f, { contentId: src || null });
      const queue = pool.filter((i) => sentenceFor(i)).map((i) => i.id);
      return { filter: f, collection: col, source: src, queue, index: 0, scores: [] };
    },
    [sentences, sentenceFor],
  );
  // The queue is a snapshot (taken once the sentences are in, and again when the filter changes),
  // so cards don't jump around while their schedules update.
  const initial = useMemo(() => makeSession("due", source, collection), [makeSession]); // eslint-disable-line react-hooks/exhaustive-deps
  const session = picked ?? initial;
  const start = useCallback(
    (f: QueueFilter, src = source, col: AutoCollectionId | null = null) => {
      setFilter(f);
      setSource(src);
      setCollection(col);
      if (!col && typeof window !== "undefined" && window.location.search.includes("collection="))
        window.history.replaceState(null, "", "/practice");
      setSession(makeSession(f, src, col));
    },
    [makeSession, source],
  );
  const sources = useMemo(() => {
    const m = new Map<string, string>();
    for (const i of pool) if (i.contentId && !m.has(i.contentId)) m.set(i.contentId, i.sourceTitle || L("Không tên", "Untitled"));
    return [...m.entries()];
  }, [pool]);

  const currentId = session ? session.queue[session.index] : undefined;
  const item: SavedItem | undefined = currentId ? items.find((i) => i.id === currentId) : undefined;
  const sentence = item ? sentenceFor(item) : undefined;
  const target = useMemo(() => (item && sentence ? targetFor(sentence, item.id) : null), [item, sentence]);
  const practice = useSpeaking((s) => (currentId ? s.byKey[currentId] : undefined));
  const recording = useRecorder((s) => s.recording && s.targetKey === currentId);
  const toggleRec = useRecorder((s) => s.toggle);

  const isClip = Boolean(item && item.itemType === "video_snippet" && item.contentId && item.clipStartMs != null && item.clipEndMs != null);
  const frame = useSnippetFrame(isClip ? item : null, saveFrame);
  const listen = useCallback(() => {
    if (!sentence) return;
    if (isClip && clipRef.current) {
      stopSpeaking();
      clipRef.current.replay();
    } else void speakWord(sentence.rawText);
  }, [sentence, isClip]);

  // Every new card plays by itself: its cut-scene (ClipPlayer autoPlay) or its Mandarin audio.
  // Whatever the previous card was playing stops first, so sounds never overlap.
  const autoText = useRef<string | null>(null);
  useEffect(() => {
    autoText.current = !isClip && sentence ? sentence.rawText : null;
  });
  useEffect(() => {
    stopSpeaking();
    if (!currentId) return;
    const t = setTimeout(() => {
      if (autoText.current && !useRecorder.getState().recording) void speakWord(autoText.current);
    }, 250);
    return () => clearTimeout(t);
  }, [currentId]);

  const next = useCallback(() => {
    if (!session || !currentId) return;
    const rec = useRecorder.getState();
    if (rec.recording) rec.cancel();
    const p = useSpeaking.getState().byKey[currentId];
    let queue = session.queue;
    if (p?.status === "done" && p.srs?.kind === "requeue") queue = requeue(queue, session.index, currentId);
    const scores = p?.status === "done" && p.result ? [...session.scores, p.result.overallScore] : session.scores;
    // Leaving the card ends its SRS visit: a later take is a new review.
    useSpeaking.getState().dismiss(currentId);
    setSession({ ...session, queue, scores, index: session.index + 1 });
  }, [session, currentId]);

  /** Leave the card without grading it: any take in progress is cancelled, the SRS schedule is untouched. */
  const leave = useCallback(
    (delta: 1 | -1) => {
      if (!session || !currentId) return;
      const target = session.index + delta;
      if (target < 0) return;
      const rec = useRecorder.getState();
      if (rec.recording) rec.cancel();
      useSpeaking.getState().dismiss(currentId);
      setSession({ ...session, index: target });
    },
    [session, currentId],
  );
  const prev = useCallback(() => leave(-1), [leave]);
  /** Bỏ qua: the card goes to the end of this session's queue; SRS schedule and stats are untouched. */
  const skip = useCallback(() => {
    if (!session || !currentId) return;
    const rec = useRecorder.getState();
    if (rec.recording) rec.cancel();
    useSpeaking.getState().dismiss(currentId);
    const rest = session.queue.filter((_, i) => i !== session.index);
    const last = session.index >= session.queue.length - 1;
    setSession({ ...session, queue: last ? session.queue : [...rest, currentId], index: last ? session.index + 1 : session.index });
  }, [session, currentId]);

  const record = useCallback(() => {
    if (!target) return;
    // Playback never runs under the microphone (the clip pauses itself when recording starts).
    stopSpeaking();
    clipRef.current?.stop();
    void toggleRec(target);
  }, [target, toggleRec]);

  // Keyboard: M / Space / A·← / S / D·→ act on this single card only.
  const focus = usePracticeFocus((s) => s.focus);
  const clearFocus = usePracticeFocus((s) => s.clear);
  useEffect(() => {
    focus(target, { onPlay: listen, onNext: next, onPrev: prev, onSkip: skip });
  }, [target, listen, next, prev, skip, focus]);
  useEffect(
    () => () => {
      clearFocus();
      stopSpeaking();
      const rec = useRecorder.getState();
      if (rec.recording) rec.cancel();
      // Results and SRS visits of saved snippets end with the screen.
      const savedIds = new Set(useSaved.getState().items.map((i) => i.id));
      useSpeaking.getState().dismissWhere((k) => savedIds.has(k));
    },
    [clearFocus],
  );

  if (!loaded || (pool.length > 0 && !sentences)) return <div className="mx-auto h-60 max-w-3xl animate-pulse border-[1.5px] border-charcoal bg-paper" />;
  if (pool.length === 0) return <EmptyState />;

  const total = session?.queue.length ?? 0;
  const collectionTitle = collection ? buildAutoCollections([], []).find((c) => c.id === collection)?.title : null;
  const position = session ? Math.min(session.index + 1, total) : 0;
  const finished = session && session.index >= total;
  const done = practice?.status === "done";
  // Shown only when nothing is due, i.e. every scheduled card is in the future.
  const nextDue = pool
    .map((i) => i.srs?.nextReviewAt)
    .filter((d): d is string => Boolean(d))
    .sort()[0];

  const kindTag =
    item?.itemType === "video_snippet" ? (
      <Tag className="bg-sage">🎬 {L("Video", "Video")}</Tag>
    ) : item?.itemType === "vocab" ? (
      <Tag className="bg-lavender">{L("Từ vựng", "Vocabulary")}</Tag>
    ) : (
      <Tag className="bg-cream">{L("Văn bản", "Text")}</Tag>
    );

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-2.5 md:h-[calc(100dvh-49px-16px-40px)]">
      {/* One slim toolbar: title · queue · source · progress · deck-wide toggles */}
      <div className="flex h-10 shrink-0 items-center gap-2">
        <h1 className="flex shrink-0 items-center gap-2 font-pixel text-lg tracking-wide" data-testid="pane-title"><SectionIcon section="speaking" />{L("LUYỆN NÓI", "SPEAKING")}</h1>
        {collection ? (
          <span className="flex h-8 shrink-0 items-center gap-1.5 border-[1.5px] border-charcoal bg-lavender px-2 text-xs font-semibold">
            {L("Bộ sưu tập", "Collection")}: {collectionTitle}
            <button type="button" aria-label={L("Bỏ bộ sưu tập", "Clear collection")} onClick={() => start("due", source, null)} className="press rounded-md px-1 hover:bg-paper">
              ×
            </button>
          </span>
        ) : (
          <Select<QueueFilter>
            label={L("Hàng ôn tập", "Review queue")}
            value={filter}
            onChange={(f) => start(f)}
            className="w-[120px] shrink-0"
            options={[
              { value: "due", label: L("Đến hạn ôn", "Due") },
              { value: "weakest", label: L("Câu yếu nhất", "Weakest") },
              { value: "mixed", label: L("Trộn", "Mixed") },
              { value: "random", label: L("Ngẫu nhiên", "Random") },
              { value: "all", label: L("Tất cả đã lưu", "All saved") },
            ]}
          />
        )}
        {sources.length > 1 && (
          <Select<string>
            label={L("Nguồn", "Source")}
            value={source}
            onChange={(v) => start(filter, v)}
            className="w-[150px] min-w-0"
            options={[{ value: "", label: L("Mọi nguồn", "All sources") }, ...sources.map(([id, title]) => ({ value: id, label: title }))]}
          />
        )}
        {total > 0 && !finished && (
          <span className="flex min-w-0 flex-1 items-center gap-2" aria-label={L(`Câu ${position} trên ${total}`, `Sentence ${position} of ${total}`)}>
            <span className="shrink-0 font-mono text-xs font-bold tabular-nums text-charcoal">
              {L("Câu", "Sentence")} {position}/{total}
            </span>
            <Meter value={((position - 1) / total) * 100} segments={Math.min(total, 12)} className="h-2.5 min-w-[60px] flex-1" color="bg-rose" />
          </span>
        )}
        <span className="ml-auto flex shrink-0 gap-1" aria-label={L("Hiển thị trên mọi thẻ", "Show on every card")}>
          <PinyinToggle />
          <button type="button" aria-pressed={showVi} onClick={() => setShowVi(!showVi)} className={cx(toggleBtn, showVi ? "bg-lavender" : "bg-paper hover:bg-blush-soft")}>
            {L("Dịch", "Translation")}
          </button>
        </span>
      </div>

      {total === 0 && (
        <WindowCard title={collection ? L("Bộ sưu tập trống", "Collection is empty") : filter === "due" ? L("Không có câu đến hạn", "Nothing due") : L("Hàng ôn trống", "Queue is empty")} tone="sage">
          <div className="space-y-3 p-6 text-sm text-charcoal/75">
            <p>
              {collection ? L("Không còn câu nào trong bộ sưu tập này.", "No sentences left in this collection.") : <>{L("Bạn đã ôn hết các câu đến hạn.", "You've reviewed everything that's due.")} {nextDue && <>{L("Lượt ôn tiếp theo", "Next review")}: <b>{formatDue(nextDue)}</b>.</>}</>}
            </p>
            <button type="button" onClick={() => start("all", "")} className={cx(primaryBtn, "h-10 bg-accent text-[14px] hover:bg-accent-hover")}>
              {L("Luyện tất cả câu đã lưu", "Practise all saved sentences")}
            </button>
          </div>
        </WindowCard>
      )}

      {finished && total > 0 && (
        <WindowCard title={L("Hoàn thành phiên luyện", "Session complete")} tone="sage">
          <div className="space-y-3 p-6 text-sm text-charcoal/75">
            <p className="text-base font-bold text-charcoal">{L("Xong", "Done:")} {session.scores.length} {L("lượt nói", "attempts")} 🎉</p>
            {session.scores.length > 0 && (
              <p>
                {L("Điểm trung bình", "Average score")}: <b>{Math.round(session.scores.reduce((a, b) => a + b, 0) / session.scores.length)}</b> / 100. {L("Lịch ôn của từng câu đã được cập nhật.", "Each sentence's review schedule has been updated.")}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => start("weakest")} className={cx(primaryBtn, "h-10 bg-accent text-[14px] hover:bg-accent-hover")}>
                {L("Luyện câu yếu nhất", "Practise the weakest")}
              </button>
              <Link href="/save" role="button" className={softBtn}>
                {L("Về Đã lưu", "Back to Saved")}
              </Link>
            </div>
          </div>
        </WindowCard>
      )}

      {!finished && item && sentence && target && (
        // min-h-0 + overflow-y-auto only guards very short windows; at 1280×800 everything fits.
        <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto pb-1 pr-1">
          <section className="shrink-0 border-[1.5px] border-charcoal bg-paper shadow-[2px_2px_0_var(--ink-shadow)]" aria-label={L("Thẻ luyện nói", "Speaking card")}>
            <TitleBar
              title={L(`THẺ LUYỆN NÓI · Câu ${position}/${total}`, `SPEAKING CARD · Sentence ${position}/${total}`)}
              tone="blush"
              actions={
                <>
                  {item.srs?.lastScore != null && <Tag className="bg-cream">{L("Lần trước", "Last")}: {item.srs.lastScore}</Tag>}
                  {kindTag}
                </>
              }
            />
            {isClip ? (
              <div className="flex min-h-[136px] items-center gap-4 px-4 py-2">
                <div className="relative w-[240px] shrink-0">
                  <ClipPlayer
                    key={item.id}
                    handle={clipRef}
                    autoPlay
                    contentId={item.contentId!}
                    youtubeVideoId={item.youtubeVideoId}
                    bilibili={item.sourceType === "bilibili" && item.bilibiliBvid ? { bvid: item.bilibiliBvid, cid: item.bilibiliCid ?? null, page: item.bilibiliPage ?? 1 } : null}
                    startMs={item.clipStartMs!}
                    endMs={item.clipEndMs!}
                    thumbnail={item.thumbnailUrl ?? null}
                    frame={frame}
                    title={item.sourceTitle ?? "Video"}
                  />
                  <Tag className="pointer-events-none absolute bottom-1 left-1 bg-sage">
                    ✂ {formatClock(item.clipStartMs!)}–{formatClock(item.clipEndMs!)}
                  </Tag>
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <InteractiveChineseSentence
                    sentence={sentence}
                    variant="subtitle"
                    sourceTitle={item.sourceTitle}
                    translationMode={showVi ? "sentence" : "hidden"}
                    showHanViet={false}
                    showActions={false}
                    showPractice={false}
                    practiceTarget={target}
                  />
                </div>
              </div>
            ) : item.frameImageUrl ? (
              // Story snippets: the scene screenshot beside the line, like a video cut-scene.
              <div className="flex min-h-[136px] items-center gap-4 px-4 py-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.frameImageUrl} alt={item.sourceTitle ?? ""} className="aspect-video w-[240px] shrink-0 border-[1.5px] border-charcoal object-cover" data-testid="snippet-scene" />
                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <InteractiveChineseSentence
                    sentence={sentence}
                    variant="subtitle"
                    sourceTitle={item.sourceTitle}
                    translationMode={showVi ? "sentence" : "hidden"}
                    showHanViet={false}
                    showActions={false}
                    showPractice={false}
                    practiceTarget={target}
                  />
                </div>
              </div>
            ) : (
              <div className="px-6 py-4">
                <InteractiveChineseSentence
                  sentence={sentence}
                  variant="subtitle"
                  sourceTitle={item.sourceTitle}
                  translationMode={showVi ? "sentence" : "hidden"}
                  showHanViet={false}
                  showActions={false}
                  showPractice={false}
                  practiceTarget={target}
                />
              </div>
            )}
          </section>

          {/* One action row: playback, speaking and navigation */}
          <nav className="flex h-11 shrink-0 items-center justify-center gap-2" aria-label={L("Điều khiển thẻ", "Card controls")}>
            <button type="button" onClick={prev} disabled={!session || session.index === 0} title={L("Câu trước (A / ←)", "Previous sentence (A / ←)")} className={cx(softBtn, "disabled:cursor-not-allowed disabled:opacity-40")}>
              ← {L("Trước", "Prev")} <Kbd>A</Kbd>
            </button>
            <button type="button" onClick={listen} title={L("Nghe mẫu (Space)", "Listen to the model (Space)")} className={softBtn}>
              ▸ {L("Nghe", "Listen")} <Kbd>Space</Kbd>
            </button>
            <button
              type="button"
              onClick={record}
              aria-pressed={recording}
              data-rec-stop={recording || undefined}
              className={cx(primaryBtn, "mx-1", recording ? "animate-pulse-rec bg-accent-hover" : "bg-accent hover:bg-accent-hover")}
            >
              {recording ? <RecElapsed /> : <span aria-hidden>🎙</span>}
              {recording && <PixelMeter />}
              {recording ? L("⏹ Dừng & Chấm", "⏹ Stop & Score") : done ? L("Nói lại", "Say it again") : L("Bắt đầu nói", "Start speaking")}
              <Kbd className="border-cream text-cream">G</Kbd>
            </button>
            <button type="button" onClick={skip} title={L("Bỏ qua: đưa thẻ xuống cuối hàng, không tính vào lịch ôn (S)", "Skip: move the card to the end of the queue without changing its schedule (S)")} className={softBtn}>
              {L("Bỏ qua", "Skip")} <Kbd>S</Kbd>
            </button>
            <button type="button" onClick={next} title={L("Câu tiếp (D / →)", "Next sentence (D / →)")} className={cx(softBtn, "bg-lavender hover:bg-blush")}>
              {L("Tiếp", "Next")} → <Kbd>D</Kbd>
            </button>
          </nav>

          {practice && (
            <div className="shrink-0">
              <SpeakingResultCard practice={practice} onRetry={record} layout="wide" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
