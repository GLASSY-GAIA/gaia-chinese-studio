"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { getDictionaryStore } from "@/lib/dictionary";
import { ingestText } from "@/lib/pipeline/ingest";
import { SAMPLE_TEXT, SAMPLE_TITLE } from "@/lib/samples";
import { usePlayer } from "@/lib/state/player";
import { getRepository } from "@/lib/storage/repository";
import type { ContentItem } from "@/lib/types/domain";
import { AmbientStudio } from "../ambient/AmbientStudio";
import { SpeakingSettings } from "../speaking/SpeakingSettings";
import { Sprite } from "../pixel/Sprite";
import { InteractiveChineseSentence } from "../sentence/InteractiveChineseSentence";
import { Button, cx, WindowCard } from "../ui/primitives";
import { PlayerBar } from "./PlayerBar";
import { ReadingSettings } from "./ReadingSettings";

function NewTextPanel({ onCreated }: { onCreated: (id: string) => void }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [dictCount, setDictCount] = useState<number | null>(null);

  useEffect(() => {
    void getDictionaryStore()
      .listDictionaries()
      .then((d) => setDictCount(d.length));
  }, []);

  const start = async (t: string, body: string) => {
    if (!body.trim()) return;
    setBusy(true);
    let navigated = false;
    await ingestText(t, body, {
      onChunk: (_s, item) => {
        if (!navigated) {
          navigated = true;
          onCreated(item.id);
        }
      },
    });
    setBusy(false);
  };

  return (
    <WindowCard title="Bài đọc mới" tone="blush">
      <div className="space-y-3 p-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tiêu đề (không bắt buộc)"
          className="h-10 w-full rounded-xl border border-charcoal/10 bg-white px-3 text-sm"
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Dán văn bản tiếng Trung giản thể vào đây… 在这里粘贴中文文章"
          rows={9}
          className="w-full resize-y rounded-xl border border-charcoal/10 bg-white p-3 font-mixed text-base leading-relaxed"
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" disabled={busy || !text.trim()} onClick={() => void start(title, text)}>
            {busy ? "Đang xử lý…" : "Tạo bài đọc ✨"}
          </Button>
          <Button variant="ghost" disabled={busy} onClick={() => void start(SAMPLE_TITLE, SAMPLE_TEXT)}>
            Thử bài mẫu
          </Button>
          <span className="ml-auto text-xs text-charcoal/45">{text.length.toLocaleString()} ký tự</span>
        </div>
        {dictCount === 0 && (
          <p className="rounded-xl bg-lavender/50 px-3 py-2 text-xs text-charcoal/70">
            Mẹo: nhập từ điển Yomitan (.zip) ở{" "}
            <Link href="/library?tab=dictionaries" className="font-bold text-rose underline">
              Thư viện → Từ điển
            </Link>{" "}
            để có nghĩa tiếng Việt, âm Hán-Việt và tách từ chính xác hơn.
          </p>
        )}
      </div>
    </WindowCard>
  );
}

function RecentList({ items, onOpen }: { items: ContentItem[]; onOpen: (id: string) => void }) {
  if (!items.length) return null;
  return (
    <WindowCard title="Đọc tiếp" tone="cream">
      <ul className="divide-y divide-charcoal/5">
        {items.slice(0, 6).map((it) => {
          const pct = it.sentenceCount ? Math.round(((it.progressCursor + 1) / it.sentenceCount) * 100) : 0;
          return (
            <li key={it.id}>
              <button onClick={() => onOpen(it.id)} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-blush-soft">
                <span className="min-w-0 flex-1">
                  <span className="vi-safe block truncate font-mixed text-sm text-charcoal">{it.title}</span>
                  <span className="mt-1 block h-1 overflow-hidden rounded-full bg-cream-deep">
                    <span className="block h-full bg-sage-deep" style={{ width: `${pct}%` }} />
                  </span>
                </span>
                {it.hskEstimate && <span className="rounded-full bg-lavender px-2 py-0.5 text-[10px] font-bold">HSK {it.hskEstimate}</span>}
                <span className="text-xs text-charcoal/40">{pct}%</span>
              </button>
            </li>
          );
        })}
      </ul>
    </WindowCard>
  );
}

function ReadingCanvas() {
  const content = usePlayer((s) => s.content);
  const sentences = usePlayer((s) => s.sentences);
  const active = usePlayer((s) => s.active);
  const playing = usePlayer((s) => s.playing);
  const speakingChar = usePlayer((s) => s.speakingChar);
  const setActive = usePlayer((s) => s.setActive);
  const play = usePlayer((s) => s.play);
  const pause = usePlayer((s) => s.pause);
  const containerRef = useRef<HTMLDivElement>(null);

  // Keep the active sentence in view while playing.
  useEffect(() => {
    const el = containerRef.current?.querySelector<HTMLElement>(`[data-sentence-id="${sentences[active]?.id}"]`);
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < 90 || r.bottom > window.innerHeight - 140) el.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [active, sentences]);

  if (!content) return null;
  const paragraphs: Array<typeof sentences> = [];
  for (const s of sentences) (paragraphs[s.paragraphIndex] ??= []).push(s);
  const processing = content.status === "processing";

  return (
    <article ref={containerRef} className="mx-auto max-w-3xl">
      <header className="mb-6">
        <h1 className="font-mixed-serif text-3xl leading-snug text-charcoal">{content.title}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-charcoal/50">
          <span>{content.sentenceCount} câu</span>
          {content.hskEstimate && <span className="rounded-full bg-lavender px-2 py-0.5 font-bold text-charcoal/70">≈ HSK {content.hskEstimate}</span>}
          {processing && (
            <span className="flex items-center gap-1 rounded-full bg-amber/30 px-2 py-0.5 text-charcoal/70">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber" />
              Đang xử lý {content.processedSentences}/{content.sentenceCount} — bạn có thể đọc trước
            </span>
          )}
          {content.status === "error" && <span className="rounded-full bg-rose/20 px-2 py-0.5 text-rose-deep">Lỗi xử lý</span>}
        </div>
      </header>
      <div className="space-y-6 rounded-[var(--radius-window)] bg-white/70 px-5 py-6 shadow-[var(--shadow-window)] md:px-10 md:py-10">
        {paragraphs.map((para, pi) =>
          para ? (
            <div key={pi} className="space-y-1">
              {para.map((s) => {
                const i = sentences.indexOf(s);
                const isActive = i === active;
                return (
                  <InteractiveChineseSentence
                    key={s.id}
                    sentence={s}
                    variant="book"
                    sourceTitle={content.title}
                    active={isActive}
                    speakingChar={isActive ? speakingChar : -1}
                    playing={isActive && playing}
                    onActivate={() => setActive(i)}
                    onPlay={() => (isActive && playing ? pause() : void play(i, "sentence"))}
                  />
                );
              })}
            </div>
          ) : null,
        )}
        {processing &&
          Array.from({ length: Math.min(3, content.sentenceCount - sentences.length) }).map((_, i) => (
            <div key={i} className="h-8 animate-pulse rounded-xl bg-cream-deep" />
          ))}
      </div>
      <PlayerBar />
    </article>
  );
}

export function TextStudio() {
  const params = useSearchParams();
  const router = useRouter();
  const contentId = params.get("c");
  const open = usePlayer((s) => s.open);
  const append = usePlayer((s) => s.appendSentences);
  const current = usePlayer((s) => s.content);
  const [recent, setRecent] = useState<ContentItem[]>([]);

  const refreshRecent = useCallback(() => void getRepository().listContent().then(setRecent), []);
  useEffect(refreshRecent, [refreshRecent]);

  // Load the selected content and poll while it's still processing (chunked ingestion).
  useEffect(() => {
    if (!contentId) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    const repo = getRepository();
    const load = async (first: boolean) => {
      const [item, sentences] = await Promise.all([repo.getContent(contentId), repo.getSentences(contentId)]);
      if (!alive || !item) return;
      if (first || usePlayer.getState().content?.id !== item.id) open(item, sentences);
      else append(item, sentences);
      if (item.status === "processing") timer = setTimeout(() => void load(false), 700);
    };
    void load(true);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [contentId, open, append]);

  const openId = (id: string) => router.push(`/text?c=${id}`);

  return (
    <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-w-0 space-y-6">
        {contentId && current?.id === contentId ? (
          <>
            <button onClick={() => router.push("/text")} className="text-sm text-charcoal/50 hover:text-rose">
              ← Bài mới
            </button>
            <ReadingCanvas />
          </>
        ) : (
          <>
            <div className="flex items-end gap-4">
              <Sprite name="mochi" size={5} title="Mochi" className="shrink-0" />
              <div>
                <h1 className="text-2xl font-extrabold text-charcoal">Phòng đọc & nghe</h1>
                <p className="text-sm text-charcoal/55">Dán bất kỳ văn bản tiếng Trung nào — GAIA biến nó thành sách nói tương tác.</p>
              </div>
            </div>
            <NewTextPanel onCreated={openId} />
            <RecentList items={recent} onOpen={openId} />
          </>
        )}
      </div>
      <aside className={cx("space-y-6 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto lg:pb-4")}>
        <ReadingSettings />
        <SpeakingSettings />
        <AmbientStudio />
      </aside>
    </div>
  );
}
