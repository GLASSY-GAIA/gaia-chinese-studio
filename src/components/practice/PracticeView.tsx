"use client";
import Link from "next/link";
import { itemSentence } from "@/lib/video/merge";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { type AutoCollectionId, buildAutoCollections, isAutoCollectionId } from "@/lib/analytics/collections";
import { speakWord, stopSpeaking } from "@/lib/services/speak-word";
import { formatClock } from "@/lib/video/subtitles";
import { buildQueue, isPracticeable, practiceSentenceFor, QUEUE_FILTER_LABEL, type QueueFilter, requeue } from "@/lib/srs/speaking";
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
import { cx, Kbd, Meter, Segmented, Select, Tag, WindowCard } from "../ui/primitives";

/*
 * 🎙 LUYỆN NÓI — the Speaking SRS stage. One saved snippet on screen at a time:
 *   1. Nghe mẫu              plays by itself on every new card (the clip for a video snippet, TTS
 *                            otherwise); ▸ Nghe / Space replays. Pinyin / Dịch are deck-wide toggles.
 *   2. Luyện nói             🎙 Bắt đầu nói / M — records ONLY this card
 *   3. Kết quả & lặp lại     Thử lại (M) or Câu tiếp theo (→); the score is already on the SRS schedule
 * Cards scoring < 50 come back 2–3 cards later in the same session.
 */

const primaryBtn =
  "press inline-flex h-11 items-center gap-2 rounded-md border-[1.5px] border-charcoal px-5 text-[15px] font-bold text-cream shadow-[3px_3px_0_#37343A]";
const softBtn =
  "press inline-flex h-9 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-paper px-3 text-[13px] font-semibold text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-lavender";

const toggleBtn =
  "press inline-flex h-8 items-center rounded-md border-[1.5px] border-charcoal px-2.5 text-xs font-semibold text-charcoal shadow-[2px_2px_0_#37343A]";

function formatDue(iso: string) {
  const days = Math.ceil((Date.parse(iso) - Date.now()) / 86_400_000);
  if (days <= 0) return "hôm nay";
  if (days === 1) return "ngày mai";
  return `${days} ngày nữa`;
}

function StepPill({ n, label, state }: { n: number; label: string; state: "todo" | "now" | "done" }) {
  return (
    <span
      className={cx(
        "flex items-center gap-1.5 border-[1.5px] px-2 py-0.5 text-[11.5px] font-semibold",
        state === "now" ? "border-charcoal bg-rose text-cream" : state === "done" ? "border-charcoal bg-sage text-charcoal" : "border-hairline text-charcoal/55",
      )}
    >
      <span className="font-mono">{state === "done" ? "✓" : n}</span>
      {label}
    </span>
  );
}

function EmptyState() {
  return (
    <WindowCard title="Chưa có câu nào để luyện" tone="cream" className="mx-auto max-w-xl">
      <div className="space-y-4 p-6 text-center">
        <p className="text-sm text-charcoal/70">
          Luyện nói ôn lại những câu bạn đã lưu. Khi đọc hoặc xem video, nhấn <b>♡ Lưu</b> trên một câu để thêm vào hàng ôn tập.
        </p>
        <Link href="/text" role="button" className={cx(primaryBtn, "bg-rose hover:bg-rose-deep")}>
          Đi tới Đọc &amp; Nghe để lưu câu đầu tiên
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
  const [showPinyin, setShowPinyin] = useStoredFlag("gg.practice.pinyin");
  const [showVi, setShowVi] = useStoredFlag("gg.practice.vi");
  const clipRef = useRef<ClipHandle | null>(null);
  const [listened, setListened] = useState(false);

  const pool = useMemo(() => items.filter(isPracticeable), [items]);
  const contentKey = useMemo(() => [...new Set(pool.map((i) => i.contentId).filter(Boolean))].sort().join(","), [pool]);

  // Load the sentences (tokens, pinyin, translation) behind the saved snippets.
  useEffect(() => {
    if (!loaded) return;
    const ids = contentKey ? contentKey.split(",") : [];
    let alive = true;
    void Promise.all(ids.map((id) => getRepository().getSentences(id))).then((all) => {
      if (alive) setSentences(Object.fromEntries(all.flat().map((s) => [s.id, s])));
    });
    return () => {
      alive = false;
    };
  }, [loaded, contentKey]);

  const sentenceFor = useCallback(
    (i: SavedItem) => (sentences ? practiceSentenceFor(i, itemSentence(i, sentences)) : undefined),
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
      setListened(false);
    },
    [makeSession, source],
  );
  const sources = useMemo(() => {
    const m = new Map<string, string>();
    for (const i of pool) if (i.contentId && !m.has(i.contentId)) m.set(i.contentId, i.sourceTitle || "Không tên");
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
  const listen = useCallback(() => {
    if (!sentence) return;
    setListened(true);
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
    setListened(false);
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
      setListened(false);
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
    setListened(false);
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
  const step: 1 | 2 | 3 = done ? 3 : recording || practice?.status === "assessing" ? 2 : listened ? 2 : 1;
  // Shown only when nothing is due, i.e. every scheduled card is in the future.
  const nextDue = pool
    .map((i) => i.srs?.nextReviewAt)
    .filter((d): d is string => Boolean(d))
    .sort()[0];

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {/* Queue header */}
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-pixel text-xl tracking-wide">🎙 LUYỆN NÓI</h1>
        {collection && (
          <span className="flex items-center gap-1.5 border-[1.5px] border-charcoal bg-lavender px-2 py-0.5 text-xs font-semibold">
            Bộ sưu tập: {collectionTitle}
            <button type="button" aria-label="Bỏ bộ sưu tập" onClick={() => start("due", source, null)} className="press rounded-md px-1 hover:bg-paper">
              ×
            </button>
          </span>
        )}
        <Segmented<QueueFilter>
          label="Hàng ôn tập"
          value={collection ? ("" as QueueFilter) : filter}
          onChange={(f) => start(f)}
          options={[
            { value: "due", label: "Đến hạn ôn" },
            { value: "weakest", label: "Câu yếu nhất" },
            { value: "mixed", label: "Trộn" },
            { value: "random", label: "Ngẫu nhiên" },
            { value: "all", label: "Tất cả đã lưu" },
          ]}
        />
        <span className="ml-auto flex gap-1" aria-label="Hiển thị trên mọi thẻ">
          <button type="button" aria-pressed={showPinyin} onClick={() => setShowPinyin(!showPinyin)} className={cx(toggleBtn, showPinyin ? "bg-lavender" : "bg-paper hover:bg-blush-soft")}>
            Pinyin
          </button>
          <button type="button" aria-pressed={showVi} onClick={() => setShowVi(!showVi)} className={cx(toggleBtn, showVi ? "bg-lavender" : "bg-paper hover:bg-blush-soft")}>
            Dịch
          </button>
        </span>
        {sources.length > 1 && (
          <Select<string>
            label="Nguồn"
            value={source}
            onChange={(v) => start(filter, v)}
            className="max-w-[220px]"
            options={[{ value: "", label: "Mọi nguồn" }, ...sources.map(([id, title]) => ({ value: id, label: `Nguồn: ${title}` }))]}
          />
        )}
      </div>
      {total > 0 && !finished && (
        <div className="flex items-center gap-3">
          <span className="shrink-0 font-mono text-xs font-bold tabular-nums text-charcoal">
            Câu {position} / {total} · {collection ? collectionTitle : QUEUE_FILTER_LABEL[filter]}
          </span>
          <Meter value={((position - 1) / total) * 100} segments={Math.min(total, 20)} className="h-3 flex-1" color="bg-rose" />
        </div>
      )}

      {total === 0 && (
        <WindowCard title={collection ? "Bộ sưu tập trống" : filter === "due" ? "Không có câu đến hạn" : "Hàng ôn trống"} tone="sage">
          <div className="space-y-3 p-6 text-sm text-charcoal/75">
            <p>
              {collection ? "Không còn câu nào trong bộ sưu tập này." : <>Bạn đã ôn hết các câu đến hạn. {nextDue && <>Lượt ôn tiếp theo: <b>{formatDue(nextDue)}</b>.</>}</>}
            </p>
            <button type="button" onClick={() => start("all", "")} className={cx(primaryBtn, "h-10 bg-rose text-[14px] hover:bg-rose-deep")}>
              Luyện tất cả câu đã lưu
            </button>
          </div>
        </WindowCard>
      )}

      {finished && total > 0 && (
        <WindowCard title="Hoàn thành phiên luyện" tone="sage">
          <div className="space-y-3 p-6 text-sm text-charcoal/75">
            <p className="text-base font-bold text-charcoal">Xong {session.scores.length} lượt nói 🎉</p>
            {session.scores.length > 0 && (
              <p>
                Điểm trung bình: <b>{Math.round(session.scores.reduce((a, b) => a + b, 0) / session.scores.length)}</b> / 100. Lịch ôn của từng câu đã được cập nhật.
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => start("weakest")} className={cx(primaryBtn, "h-10 bg-rose text-[14px] hover:bg-rose-deep")}>
                Luyện câu yếu nhất
              </button>
              <Link href="/save" role="button" className={softBtn}>
                Về Đã lưu
              </Link>
            </div>
          </div>
        </WindowCard>
      )}

      {!finished && item && sentence && target && (
        <section className="border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]" aria-label="Thẻ luyện nói">
          <header className="flex flex-wrap items-center gap-2 border-b-[1.5px] border-charcoal bg-blush px-3 py-1.5">
            <StepPill n={1} label="Nghe mẫu" state={step === 1 ? "now" : "done"} />
            <StepPill n={2} label="Luyện nói" state={step === 2 ? "now" : step === 3 ? "done" : "todo"} />
            <StepPill n={3} label="Kết quả & lặp lại" state={step === 3 ? "now" : "todo"} />
            <span className="ml-auto flex gap-1.5 text-[11px] text-charcoal/70">
              {item.srs?.lastScore != null && <Tag className="bg-cream">Lần trước: {item.srs.lastScore}</Tag>}
              {item.itemType === "video_snippet" && <Tag className="bg-sage">🎬 Video</Tag>}
              {item.itemType === "vocab" && <Tag className="bg-lavender">Từ vựng</Tag>}
            </span>
          </header>

          <div className="space-y-4 px-4 py-6 md:px-8">
            {isClip && (
              <div className="mx-auto w-full max-w-[374px]">
                <ClipPlayer
                  key={item.id}
                  handle={clipRef}
                  autoPlay
                  contentId={item.contentId!}
                  startMs={item.clipStartMs!}
                  endMs={item.clipEndMs!}
                  thumbnail={item.thumbnailUrl ?? null}
                  title={item.sourceTitle ?? "Video"}
                  className="max-h-[210px]"
                />
                <div className="mt-1.5 flex justify-center">
                  <Tag className="bg-sage">
                    ✂ {formatClock(item.clipStartMs!)}–{formatClock(item.clipEndMs!)}
                  </Tag>
                </div>
              </div>
            )}
            <InteractiveChineseSentence
              sentence={sentence}
              variant="subtitle"
              sourceTitle={item.sourceTitle}
              pinyinMode={showPinyin ? "always" : "hidden"}
              translationMode={showVi ? "sentence" : "hidden"}
              showHanViet={false}
              showActions={false}
              showPractice={false}
              practiceTarget={target}
            />

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button type="button" onClick={listen} className={softBtn}>
                ▸ Nghe <Kbd>Space</Kbd>
              </button>
              <button
                type="button"
                onClick={record}
                aria-pressed={recording}
        data-rec-stop={recording || undefined}
                className={cx(primaryBtn, recording ? "animate-pulse-rec bg-rose-deep" : "bg-rose hover:bg-rose-deep")}
              >
                {recording ? <RecElapsed /> : <span aria-hidden>🎙</span>}
                {recording && <PixelMeter />}
                {recording ? "⏹ Dừng & Chấm điểm" : done ? "Nói lại" : "Bắt đầu nói"}
                <Kbd className="border-cream text-cream">M</Kbd>
              </button>
            </div>

            {practice && <SpeakingResultCard practice={practice} onRetry={record} onNext={next} />}

            <nav className="flex items-center justify-center gap-2 border-t border-hairline pt-3" aria-label="Chuyển thẻ">
              <button type="button" onClick={prev} disabled={!session || session.index === 0} title="Câu trước (A / ←)" className={cx(softBtn, "disabled:opacity-40")}>
                ← Câu trước <Kbd>A</Kbd>
              </button>
              <button type="button" onClick={skip} title="Bỏ qua: đưa thẻ xuống cuối hàng, không tính vào lịch ôn (S)" className={softBtn}>
                Bỏ qua <Kbd>S</Kbd>
              </button>
              <button type="button" onClick={next} title="Câu tiếp (D / →)" className={cx(softBtn, "bg-lavender hover:bg-blush")}>
                Câu tiếp → <Kbd>D</Kbd>
              </button>
            </nav>
          </div>
        </section>
      )}
    </div>
  );
}
