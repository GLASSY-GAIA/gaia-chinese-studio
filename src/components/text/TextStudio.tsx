"use client";
import { EDITION } from "@/config/appEdition";
import { levelLabel } from "@/config/editions";
import { TARGET_RE } from "@/lib/lang/script";
import { L } from "@/i18n/messages";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getCoreDictionary } from "@/lib/dictionary";
import { loadHskData } from "@/lib/nlp/hsk";
import { ingestText } from "@/lib/pipeline/ingest";
import { resumeTranslations, subscribeContentUpdates } from "@/lib/pipeline/run";
import { getLLMClient } from "@/lib/services/llm-client";
import { usePlayer } from "@/lib/state/player";
import { getRepository } from "@/lib/storage/repository";
import { DATA_SYNCED_EVENT } from "@/lib/sync/reload";
import { hasTranslationEntry } from "@/lib/nlp/text";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { ISSUE_TEXT, useTranslationStatus } from "@/lib/translation/status";
import type { ContentItem, ContentSentence } from "@/lib/types/domain";
import { Sprite } from "../pixel/Sprite";
import { InteractiveChineseSentence } from "../sentence/InteractiveChineseSentence";
import { Button, cx, inputClass, Tag, WindowCard } from "../ui/primitives";
import { ContinueList } from "../content/ContinueList";
import { PlayerBar } from "./PlayerBar";
import { UtilityStrip } from "./UtilityStrip";
import { SectionIcon } from "@/components/icons/SectionPixelIcons";

/** "繁 → 简": the passage was pasted in Traditional characters; click to show the original. */
function TraditionalPill({ original }: { original: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        title={L("Đã tự chuyển từ chữ Phồn thể sang Giản thể. Bấm để xem bản gốc.", "Converted from Traditional to Simplified characters. Click to see the original.")}
        className="press rounded-md border-[1.5px] border-charcoal bg-lavender px-1.5 py-0.5 font-mixed-serif text-[11px] font-bold text-charcoal"
        data-testid="t2s-pill"
      >
        繁 → 简
      </button>
      {open && (
        <div className="basis-full border-[1.5px] border-charcoal bg-cream px-3 py-2 font-mixed-serif text-[14px] leading-relaxed whitespace-pre-wrap text-charcoal" data-testid="t2s-original">
          <span className="mb-1 block font-sans text-[10px] font-bold uppercase tracking-wide text-charcoal/60">{L("Bản gốc (Phồn thể)", "Original (Traditional)")}</span>
          {original}
        </div>
      )}
    </>
  );
}

function NewTextPanel({ onCreated }: { onCreated: (id: string) => void }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [ocr, setOcr] = useState<{ thumb: string; progress: number; left: number } | null>(null);
  const [ocrMsg, setOcrMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  const queue = useRef<Blob[]>([]);
  const running = useRef(false);
  const hanCount = (t: string) => [...t].filter((c) => TARGET_RE.test(c)).length;

  /**
   * OCR images one after another; each result goes into the textarea after what is already there,
   * separated by a blank line, so several screenshots build one text instead of overwriting it.
   */
  const readImages = async (imgs: Blob[]) => {
    queue.current.push(...imgs);
    if (running.current) return;
    running.current = true;
    setOcrMsg(null);
    let total = 0;
    let failed = false;
    try {
      const { recognizeChinese } = await import("@/lib/ocr/chineseOcr");
      while (queue.current.length) {
        const img = queue.current.shift()!;
        const thumb = URL.createObjectURL(img);
        setOcr({ thumb, progress: 0, left: queue.current.length });
        try {
          const out = await recognizeChinese(img, (f) => setOcr((o) => (o ? { ...o, progress: Math.max(o.progress, f), left: queue.current.length } : o)));
          if (TARGET_RE.test(out)) {
            total += hanCount(out);
            setText((t) => (t.trim() ? `${t.replace(/\s+$/, "")}\n\n${out}` : out));
          }
        } catch {
          failed = true;
        } finally {
          URL.revokeObjectURL(thumb);
        }
      }
    } catch {
      failed = true;
    } finally {
      running.current = false;
      setOcr(null);
    }
    if (total) {
      setOcrMsg({ ok: true, text: L(`Đã nhận diện ${total} chữ Hán. Bạn có thể sửa trước khi tạo bài.`, `Recognized ${total} Chinese characters. Edit them before creating the lesson.`) });
      requestAnimationFrame(() => areaRef.current?.focus());
    } else if (failed) setOcrMsg({ ok: false, text: L("Không đọc được ảnh. Hãy thử ảnh rõ hơn hoặc kiểm tra kết nối mạng.", "Couldn't read the image. Try a clearer image or check your connection.") });
    else setOcrMsg({ ok: false, text: L("Không tìm thấy chữ Hán trong ảnh này.", "No Chinese text found in this image.") });
  };
  const imagesFrom = (list: DataTransferItemList | null | undefined, files: FileList | null | undefined): File[] => {
    const fromFiles = Array.from(files ?? []).filter((f) => /^image\/(png|jpe?g|webp|gif|bmp)$/.test(f.type));
    if (fromFiles.length) return fromFiles;
    return Array.from(list ?? [])
      .filter((it) => it.kind === "file" && /^image\//.test(it.type))
      .map((it) => it.getAsFile())
      .filter((f): f is File => !!f);
  };
  const onPaste = (e: React.ClipboardEvent) => {
    // Only images are taken over; pasting text behaves as usual.
    const imgs = imagesFrom(e.clipboardData.items, e.clipboardData.files);
    if (!imgs.length || e.clipboardData.getData("text/plain")) return;
    e.preventDefault();
    void readImages(imgs);
  };
  const hasFiles = (e: React.DragEvent) => Array.from(e.dataTransfer.types).includes("Files");
  const autoFormat = async () => {
    const { formatChineseParagraphs } = await import("@/lib/chinese/formatChineseParagraphs");
    setText((t) => formatChineseParagraphs(t));
  };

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
    <WindowCard title={L("BÀI ĐỌC MỚI", "NEW READING")} icon={<SectionIcon section="read" size={16} />} tone="blush">
      <div
        className={cx("relative space-y-3 p-4", dragging && "bg-blush-soft")}
        onPaste={onPaste}
        onDragEnter={(e) => {
          if (hasFiles(e)) setDragging(true);
        }}
        onDragOver={(e) => {
          if (hasFiles(e)) {
            e.preventDefault();
            setDragging(true);
          }
        }}
        onDragLeave={(e) => {
          // Leaving for a child element is not leaving the panel.
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={(e) => {
          setDragging(false);
          const imgs = imagesFrom(e.dataTransfer.items, e.dataTransfer.files);
          if (!imgs.length) return;
          e.preventDefault();
          void readImages(imgs);
        }}
        data-testid="new-reading"
      >
        {dragging && (
          <div className="pointer-events-none absolute inset-2 z-10 flex items-center justify-center rounded-none border-[1.5px] border-dashed border-charcoal bg-cream/95 p-4 text-center text-[14px] font-bold text-charcoal shadow-[2px_2px_0_var(--ink-shadow)]" data-testid="ocr-drop-banner">
            📷 {L("Thả ảnh vào đây để trích xuất chữ Hán (OCR)", "Drop image here to extract Chinese text (OCR)")}
          </div>
        )}
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={L("Tiêu đề (không bắt buộc)", "Title (optional)")} className={inputClass} />
        <textarea
          ref={areaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={L("Dán văn bản tiếng Trung giản thể vào đây… 在这里粘贴中文文章", "Paste Simplified Chinese text here… 在这里粘贴中文文章")}
          rows={9}
          className="w-full resize-y border-[1.5px] border-charcoal bg-paper p-3 font-mixed text-base leading-relaxed placeholder:text-charcoal/40"
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" disabled={busy || !text.trim()} onClick={() => void start(title, text)}>
            {busy ? L("Đang xử lý…", "Processing…") : L("Tạo bài đọc & luyện nói", "Create reading & practice")}
          </Button>
          <Button variant="outline" disabled={busy || !!ocr} onClick={() => fileRef.current?.click()} title={L("Dán (Ctrl+V), kéo thả hoặc chọn ảnh .png .jpg .webp", "Paste (Ctrl+V), drop or choose a .png .jpg .webp image")} data-testid="ocr-btn">
            📷 {L("Nhập từ ảnh (OCR)", "Import from image (OCR)")}
          </Button>
          <input
            ref={fileRef}
            type="file"
            multiple
            accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
            className="hidden"
            data-testid="ocr-file"
            onChange={(e) => {
              const fs = Array.from(e.target.files ?? []);
              e.target.value = "";
              if (fs.length) void readImages(fs);
            }}
          />
          <Button variant="outline" disabled={busy || !!ocr || !text.trim()} onClick={() => void autoFormat()} title={L("Nối các dòng bị ngắt giữa câu và giữ lại các đoạn văn", "Join lines broken mid-sentence and keep real paragraphs")} data-testid="auto-format-btn">
            ✨ {L("Định dạng lại", "Auto-format")}
          </Button>
          <span className="ml-auto font-mono text-[11px] tabular-nums text-charcoal/55">{text.length.toLocaleString()} {L("ký tự", "characters")}</span>
        </div>
        {ocr && (
          <div className="flex items-center gap-2.5 border-[1.5px] border-charcoal bg-cream p-2" role="status" data-testid="ocr-progress">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ocr.thumb} alt="" className="h-12 w-16 shrink-0 border-[1.5px] border-charcoal object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-semibold">
                {L("Đang nhận diện chữ Hán...", "Recognizing Chinese characters...")} {Math.round(ocr.progress * 100)}%
                {ocr.left > 0 && <span className="ml-1 text-charcoal/60">· {L(`còn ${ocr.left} ảnh`, `${ocr.left} more image(s)`)}</span>}
              </p>
              <div className="mt-1 h-2 border-[1.5px] border-charcoal bg-paper">
                <div className="h-full bg-rose transition-[width] duration-200" style={{ width: `${Math.round(ocr.progress * 100)}%` }} />
              </div>
            </div>
          </div>
        )}
        {!ocr && ocrMsg && (
          <p role="status" className={cx("text-[12px]", ocrMsg.ok ? "text-sage-deep" : "text-rose-deep")} data-testid="ocr-msg">
            {ocrMsg.text}
          </p>
        )}
        {!ocr && !ocrMsg && (
          <p className="text-[11px] text-charcoal/50">{L("Mẹo: dán ảnh chụp màn hình (Ctrl+V) hoặc kéo thả ảnh vào đây để nhập chữ bằng OCR.", "Tip: paste a screenshot (Ctrl+V) or drop an image here to import its text with OCR.")}</p>
        )}
      </div>
    </WindowCard>
  );
}

/** One quiet line explaining missing sentence translations (instead of a note under every sentence). */
function TranslationNotice({ sentences }: { sentences: ContentSentence[] }) {
  const issue = useTranslationStatus((s) => s.issue);
  const detail = useTranslationStatus((s) => s.detail);
  const untranslated = sentences.filter((s) => !hasTranslationEntry(s)).length;
  if (!issue || !untranslated) return null;
  return (
    <span className="stamp h-auto max-w-full whitespace-normal bg-tile-warn py-0.5 leading-snug" role="status" title={detail ?? undefined}>
      ⚠ {ISSUE_TEXT[issue]}
    </span>
  );
}

/**
 * One reader sentence. Only the active row subscribes to playback (speakingChar ticks many times a
 * second), so karaoke progress and word lookups re-render one sentence, never the whole article.
 */
const ReaderRow = memo(function ReaderRow({ sentence, index, title, translating, traditional }: { sentence: ContentSentence; index: number; title: string; translating: boolean; traditional?: string }) {
  const isActive = usePlayer((s) => s.active === index);
  const speakingChar = usePlayer((s) => (s.active === index ? s.speakingChar : -1));
  const playing = usePlayer((s) => s.active === index && s.playing);
  const inChunk = usePlayer((s) => Boolean(s.range && index >= s.range.start && index <= s.range.end));
  const onActivate = useCallback(() => {
    // A click inside the merged chunk keeps it; anywhere else that row becomes the chunk.
    const p = usePlayer.getState();
    if (p.range && index >= p.range.start && index <= p.range.end) return;
    p.selectLine(index);
  }, [index]);
  const onPlay = useCallback(() => {
    const p = usePlayer.getState();
    if (p.active === index && p.playing) p.pause();
    else void p.play(index, "sentence");
  }, [index]);
  return (
    <InteractiveChineseSentence
      sentence={sentence}
      variant="book"
      sourceTitle={title}
      traditional={traditional}
      active={isActive}
      inChunk={inChunk}
      translating={translating}
      speakingChar={speakingChar}
      playing={playing}
      onActivate={onActivate}
      onPlay={onPlay}
    />
  );
});

function ReadingCanvas() {
  const content = usePlayer((s) => s.content);
  const sentences = usePlayer((s) => s.sentences);
  const active = usePlayer((s) => s.active);
  const containerRef = useRef<HTMLDivElement>(null);
  const indexOf = useMemo(() => new Map(sentences.map((s, i) => [s.id, i])), [sentences]);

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
  const translated = sentences.filter((s) => s.viTranslation).length;
  const long = sentences.length > 30;
  // zh (monolingual): a text converted from Traditional shows each line's original under it
  // (only when the conversion kept every offset, which character-level conversion does).
  const original = activeWorkspace() === "zh" && content.originalText && content.originalText.length === content.rawText.length ? content.originalText : null;
  const traditionalOf = (s: ContentSentence) => {
    if (!original) return undefined;
    const t = original.slice(s.startChar, s.endChar);
    return t !== s.rawText ? t : undefined;
  };

  return (
    // Desktop: the reading pane is the only scroller; TRÌNH PHÁT sits under it, flush with the bottom edge.
    <article ref={containerRef} className="mt-4 md:min-h-0 md:flex-1 md:overflow-y-auto md:overscroll-contain md:pb-8">
      <div className="border-[1.5px] border-charcoal bg-paper shadow-[2px_2px_0_var(--accent-shadow)]">
        <header className="border-b border-charcoal px-5 pb-3 pt-4 md:px-10">
          <Link href="/text" className="font-mono text-[11px] text-charcoal/60 hover:text-rose">
            {L("← Bài mới", "← New text")}
          </Link>
          <h1 className="flex items-start gap-2 font-mixed-serif text-[26px] leading-snug text-charcoal" data-testid="pane-title"><SectionIcon section="read" className="mt-2 shrink-0" /><span className="min-w-0">{content.title}</span></h1>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-charcoal/60">
            <Tag>{content.sentenceCount} {L("câu", "sentences")}</Tag>
            {content.hskEstimate && <Tag className="bg-lavender">≈ {levelLabel(EDITION, content.hskEstimate)}</Tag>}
            {content.originalText && <TraditionalPill original={content.originalText} />}
            {processing && content.processedSentences < content.sentenceCount && (
              <Tag className="bg-tile-warn">
                <span className="animate-blink">▮</span> {L("Đang xử lý", "Processing")} {content.processedSentences}/{content.sentenceCount} — {L("đọc trước được", "you can start reading")}
              </Tag>
            )}
            {processing && content.processedSentences >= content.sentenceCount && (
              <Tag className="bg-cream-deep">
                <span className="animate-blink">▮</span> {L("Đang dịch câu", "Translating sentence")} {translated}/{content.sentenceCount} — {L("vẫn đọc, nghe, tra từ bình thường", "reading, audio and lookup still work")}
              </Tag>
            )}
            {content.status === "error" && <Tag className="bg-tile-bad">{L("Lỗi xử lý", "Processing error")}</Tag>}
            {processing && content.processedSentences >= content.sentenceCount ? null : <TranslationNotice sentences={sentences} />}
          </div>
        </header>
      <div className="space-y-2 px-5 py-3 md:px-8 md:py-5">
        {paragraphs.map((para, pi) =>
          para ? (
            <div key={pi} className="flex flex-col gap-2">
              {/* Long readings: rows far off screen skip layout/paint (the padding keeps the active row's bleed visible). */}
              {para.map((s) =>
                long ? (
                  <div key={s.id} className="row-cv -mx-3.5 px-3.5">
                    <ReaderRow sentence={s} index={indexOf.get(s.id) ?? -1} title={content.title} translating={processing} traditional={traditionalOf(s)} />
                  </div>
                ) : (
                  <ReaderRow key={s.id} sentence={s} index={indexOf.get(s.id) ?? -1} title={content.title} translating={processing} traditional={traditionalOf(s)} />
                ),
              )}
            </div>
          ) : null,
        )}
        {processing &&
          Array.from({ length: Math.min(3, content.sentenceCount - sentences.length) }).map((_, i) => (
            <div key={i} className="h-8 animate-pulse bg-cream-deep" />
          ))}
      </div>
      </div>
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

  // Đọc tiếp lists texts only; videos live in VIDEO → Xem tiếp.
  const refreshRecent = useCallback(() => void getRepository().listContent().then((all) => setRecent(all.filter((c) => c.type === "text"))), []);
  useEffect(refreshRecent, [refreshRecent]);
  useEffect(() => {
    // A cloud merge or the 🇬🇧 starter pack added readings while this page was open.
    window.addEventListener(DATA_SYNCED_EVENT, refreshRecent);
    return () => window.removeEventListener(DATA_SYNCED_EVENT, refreshRecent);
  }, [refreshRecent]);
  // Fetch the HSK list while the learner is still pasting, so ingestion never waits on it.
  useEffect(() => void loadHskData(), []);
  // Warm the dictionary shards for the open text so the first hover is instant.
  useEffect(() => {
    if (current) getCoreDictionary().warmInBackground(current.rawText.slice(0, 20000));
  }, [current]);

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
      clearTimeout(timer);
      // Same-tab ingestion pushes updates instantly; the slow poll only covers other tabs.
      if (item.status === "processing") timer = setTimeout(() => void load(false), 1500);
      if (first) void resumeTranslations(item, sentences, getLLMClient());
    };
    void load(true);
    const unsub = subscribeContentUpdates((id) => {
      if (id === contentId && usePlayer.getState().content?.id === id) void load(false);
    });
    return () => {
      alive = false;
      clearTimeout(timer);
      unsub();
    };
  }, [contentId, open, append]);

  const openId = (id: string) => router.push(`/text?c=${id}`);
  const reading = Boolean(contentId && current?.id === contentId);

  return (
    <div
      className={cx(
        "mx-auto w-full max-w-6xl",
        // Reading: a full-height column (strip · scrolling text · TRÌNH PHÁT), cancelling main's bottom padding.
        reading && "md:-mb-10 md:flex md:h-[calc(100dvh-49px-16px)] md:flex-col",
      )}
    >
      <div className="shrink-0">
        <UtilityStrip />
      </div>
      {reading ? (
        <>
          <ReadingCanvas />
          <PlayerBar />
        </>
      ) : (
        <div className="mt-5 space-y-5">
          <div className="flex items-end gap-4">
            <Sprite name="mochi" size={5} title="Mochi" className="shrink-0" />
            <div>
              <h1 className="flex items-center gap-2 font-pixel text-xl tracking-wide text-charcoal" data-testid="pane-title"><SectionIcon section="read" />{L("ĐỌC & NGHE", "READ & LISTEN")}</h1>
              <p className="text-sm text-charcoal/65">{L("Dán văn bản tiếng Trung để đọc, nghe và luyện nói từng câu.", "Paste Chinese text to read, listen and practise speaking sentence by sentence.")}</p>
            </div>
          </div>
          <ContinueList title={L("Đọc tiếp", "Continue reading")} items={recent} limit={6} onOpen={openId} onRemoved={refreshRecent} />
          <NewTextPanel onCreated={openId} />
        </div>
      )}
    </div>
  );
}
