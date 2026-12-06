"use client";
import Link from "next/link";
import { memo, useCallback, useMemo, useRef } from "react";
import { hskPill, statusClasses } from "@/lib/design/tokens";
import { groupForLineBreak, sentenceTranslation, UNTRANSLATED_VI } from "@/lib/nlp/text";
import type { WordStatus } from "@/lib/providers/assessment/types";
import { usePlayer } from "@/lib/state/player";
import { usePopover } from "@/lib/state/popover";
import { type PracticeTarget, targetFor, useRecorder } from "@/lib/state/recorder";
import { useSaved } from "@/lib/state/saved";
import { useSettings } from "@/lib/state/settings";
import { useSpeaking } from "@/lib/state/speaking";
import type { ContentSentence, PinyinMode, Token, TranslationMode } from "@/lib/types/domain";
import { SpeakingResultCard } from "../speaking/SpeakingResultCard";
import { cx, Kbd, Tag } from "../ui/primitives";

/**
 * THE unified learning component. Used identically by TEXT (book mode),
 * VIDEO (subtitle mode) and SAVE (card mode). Every surface gets:
 *  - offset-preserving segmentation (tokens reference raw text offsets)
 *  - hover/click Yomitan dictionary popover
 *  - pinyin Always / Hover / Hidden
 *  - Vietnamese Full / Sentence / Word / Hidden
 *  - sentence TTS, optimistic save/unsave, source back-link
 *  - inline speaking practice: word-status underlines + the result card (Phase 2)
 */

export type SentenceVariant = "book" | "subtitle" | "card";

export interface InteractiveChineseSentenceProps {
  sentence: ContentSentence;
  variant?: SentenceVariant;
  sourceTitle?: string | null;
  sourceHref?: string;
  active?: boolean;
  /** Char offset (relative to the sentence) currently being spoken. */
  speakingChar?: number;
  pinyinMode?: PinyinMode;
  translationMode?: TranslationMode;
  /** The sentence translation is still on its way (ingestion running). */
  translating?: boolean;
  showHanViet?: boolean;
  showActions?: boolean;
  onActivate?: () => void;
  onPlay?: () => void;
  playing?: boolean;
  /** "Câu tiếp theo" in the speaking result card (defaults to the reading player's next sentence). */
  onNext?: () => void;
  /** Show the speaking result card under the sentence (off for VIDEO's overlay and transcript copies). */
  showPractice?: boolean;
  /** Label for the play button ("▸ Nghe" by default; VIDEO uses "▸ Xem câu"). */
  playLabel?: string;
  /**
   * Practice scope. Recording state and the result card are keyed by `practiceTarget.key`
   * (defaults to the sentence id), so two cards showing the same sentence never share a result.
   */
  practiceTarget?: PracticeTarget;
  /** Called when this card's 🎙 is pressed (lets a list make it the single active target). */
  onPracticeFocus?: () => void;
}

const VARIANT_STYLE: Record<SentenceVariant, { zh: string; py: string; gloss: string; tr: string }> = {
  book: {
    zh: "font-zh-serif text-[length:var(--reading-size)] leading-[var(--reading-line)] tracking-[var(--reading-tracking)]",
    py: "text-[0.5em] leading-none",
    gloss: "text-[0.42em] leading-[1.4]",
    tr: "text-[15px] leading-[1.7]",
  },
  subtitle: {
    zh: "font-zh text-2xl leading-snug",
    py: "text-[0.5em] leading-none",
    gloss: "text-[0.45em] leading-[1.4]",
    tr: "text-base leading-[1.6]",
  },
  card: {
    zh: "font-zh text-xl leading-relaxed",
    py: "text-[0.55em] leading-none",
    gloss: "text-[0.5em] leading-[1.4]",
    tr: "text-sm leading-[1.6]",
  },
};

function TokenView({
  token,
  index,
  pinyinMode,
  showGloss,
  showHanViet,
  speaking,
  status,
  styles,
  onEnter,
  onLeave,
  onClick,
}: {
  token: Token;
  index: number;
  pinyinMode: PinyinMode;
  showGloss: boolean;
  showHanViet: boolean;
  speaking: boolean;
  /** Speaking-practice status for this word (colours the underline). */
  status?: WordStatus;
  styles: (typeof VARIANT_STYLE)[SentenceVariant];
  onEnter: (i: number, el: HTMLElement) => void;
  onLeave: () => void;
  onClick: (i: number, el: HTMLElement) => void;
}) {
  if (!token.isHan) {
    const rubyRows = pinyinMode === "always" || showGloss || showHanViet;
    if (!rubyRows || /^\s+$/.test(token.text)) return <span className="whitespace-pre-wrap">{token.text}</span>;
    // In ruby layouts punctuation gets the same empty rows as words, so "，" and "。" sit on the
    // Chinese line instead of dropping to the gloss line.
    return (
      <span className="zh-token">
        {pinyinMode === "always" && <span className={cx("select-none", styles.py)}> </span>}
        <span className="whitespace-pre-wrap">{token.text}</span>
        {showHanViet && <span className={cx("select-none", styles.gloss)}> </span>}
        {showGloss && <span className={cx("py-[0.1em] select-none", styles.gloss)}> </span>}
      </span>
    );
  }
  const py = token.pinyin.join("");
  return (
    <span
      role="button"
      tabIndex={-1}
      data-token={index}
      className={cx(
        "zh-token group/token relative cursor-pointer px-[1px]",
        "hover:bg-blush hover:shadow-[inset_0_-1.5px_0_#37343A]",
        speaking && "bg-lavender shadow-[inset_0_-2px_0_#37343A]",
      )}
      onMouseEnter={(e) => onEnter(index, e.currentTarget)}
      onMouseLeave={onLeave}
      onClick={(e) => {
        e.stopPropagation();
        onClick(index, e.currentTarget);
      }}
    >
      {pinyinMode !== "hidden" && (
        <span
          lang="zh-Latn-pinyin"
          className={cx(
            "font-sans tracking-normal text-rose-deep/90 select-none",
            styles.py,
            // Hover mode overlays pinyin so it never widens the line (no ragged spacing).
            pinyinMode === "hover" &&
              "pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 whitespace-nowrap pb-0.5 opacity-0 group-hover/token:opacity-100 group-data-[active=true]/sentence:opacity-60",
          )}
        >
          {py || " "}
        </span>
      )}
      <span className={cx(status && statusClasses[status].mark)}>{token.text}</span>
      {showHanViet && (
        <span lang="vi" className={cx("font-sans tracking-normal text-lavender-deep select-none", styles.gloss)}>
          {token.hanViet?.join(" ") || " "}
        </span>
      )}
      {showGloss && (
        // py keeps stacked marks (ễ) and dot-below (ạ) inside the truncation box.
        <span lang="vi" className={cx("max-w-[7em] truncate py-[0.1em] font-sans tracking-normal text-sage-deep select-none", styles.gloss)}>
          {token.viGloss ?? " "}
        </span>
      )}
    </span>
  );
}

function InteractiveChineseSentenceImpl({
  sentence,
  variant = "book",
  sourceTitle = null,
  sourceHref,
  active = false,
  speakingChar = -1,
  pinyinMode,
  translationMode,
  translating,
  showHanViet,
  showActions = true,
  onActivate,
  onPlay,
  playing,
  onNext,
  showPractice = true,
  playLabel = "▸ Nghe",
  practiceTarget,
  onPracticeFocus,
}: InteractiveChineseSentenceProps) {
  const target = useMemo(() => practiceTarget ?? targetFor(sentence), [practiceTarget, sentence]);
  const practiceKey = target.key;
  const settings = useSettings((s) => s.settings);
  const pm = pinyinMode ?? settings.pinyinMode;
  const tm = translationMode ?? settings.translationMode;
  const hv = showHanViet ?? settings.showHanViet;
  const saved = useSaved((s) => Boolean(s.bySentence[sentence.id]));
  const toggleSentence = useSaved((s) => s.toggleSentence);
  const recording = useRecorder((s) => s.recording && s.targetKey === practiceKey);
  const toggleRec = useRecorder((s) => s.toggle);
  const practice = useSpeaking((s) => s.byKey[practiceKey]);
  const dismissPractice = useSpeaking((s) => s.dismiss);
  const openPopover = usePopover((s) => s.open);
  const closePopover = usePopover((s) => s.close);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const styles = VARIANT_STYLE[variant];

  const rectOf = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return { top: r.top, left: r.left, bottom: r.bottom, width: r.width };
  };

  const onEnter = useCallback(
    (i: number, el: HTMLElement) => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
      hoverTimer.current = setTimeout(() => {
        openPopover({ sentence, token: sentence.tokens[i], tokenIndex: i, rect: rectOf(el), pinned: false, sourceTitle });
      }, 140);
    },
    [openPopover, sentence, sourceTitle],
  );
  const onLeave = useCallback(() => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => closePopover(), 220);
  }, [closePopover]);
  const onClick = useCallback(
    (i: number, el: HTMLElement) => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
      onActivate?.();
      openPopover({ sentence, token: sentence.tokens[i], tokenIndex: i, rect: rectOf(el), pinned: true, sourceTitle });
    },
    [openPopover, onActivate, sentence, sourceTitle],
  );

  const groups = useMemo(() => groupForLineBreak(sentence.tokens), [sentence.tokens]);
  const wordStatus = useMemo(() => {
    const m = new Map<number, WordStatus>();
    if (practice?.status === "done") for (const w of practice.result?.words ?? []) m.set(w.start, w.status);
    return m;
  }, [practice]);
  const showResult = showPractice && Boolean(practice) && (variant !== "book" || active);
  /** The sentence being practised wears the rose frame + practice paper tint. */
  const practicing = recording || (showPractice && Boolean(practice) && (variant !== "book" || active));

  const showWordGloss = tm === "word" || tm === "full";
  const showSentenceTr = tm === "sentence" || tm === "full";
  const hasRuby = pm === "always" || showWordGloss || hv;

  return (
    <div
      data-active={active}
      data-sentence-id={sentence.id}
      onClick={onActivate}
      className={cx(
        "group/sentence relative border-2",
        variant === "book" && cx("-mx-3 px-3 py-1.5", pm === "hover" && "pt-4"),
        variant === "card" && "p-1.5",
        variant === "subtitle" && "text-center",
        practicing
          ? "border-rose bg-practice"
          : active && variant === "book"
            ? "border-transparent bg-blush-soft shadow-[inset_3px_0_0_#D77992]"
            : "border-transparent",
      )}
    >
      <p
        lang="zh-Hans"
        className={cx(styles.zh, "text-charcoal", hasRuby ? "leading-[2.6]" : pm === "hover" && "leading-[2.3]", variant === "subtitle" && "inline")}
      >
        {groups.map((g) => (
          // Closing punctuation stays on the same line as the word before it.
          <span key={g[0]} className="whitespace-nowrap">
            {g.map((i) => {
              const t = sentence.tokens[i];
              return (
                <TokenView
                  key={`${t.start}-${t.end}`}
                  token={t}
                  index={i}
                  pinyinMode={pm}
                  showGloss={showWordGloss}
                  showHanViet={hv}
                  speaking={speakingChar >= t.start && speakingChar < t.end}
                  status={t.isHan ? wordStatus.get(t.start) : undefined}
                  styles={styles}
                  onEnter={onEnter}
                  onLeave={onLeave}
                  onClick={onClick}
                />
              );
            })}
          </span>
        ))}
      </p>

      {showSentenceTr && (
        <p lang="vi" className={cx("mt-0.5 font-sans text-ink-soft", styles.tr, variant === "subtitle" && "text-center")}>
          {sentenceTranslation(sentence) ??
            (translating ? (
              <span className="animate-pulse italic text-charcoal/45">Đang dịch…</span>
            ) : (
              <span className="italic text-charcoal/45">{UNTRANSLATED_VI}</span>
            ))}
        </p>
      )}

      {showActions && (
        <div
          className={cx(
            "flex flex-wrap items-center gap-1.5 text-xs",
            // Inactive book sentences float their actions so they do not add vertical gaps.
            variant === "book" && !active
              ? "pointer-events-none absolute -bottom-4 right-2 z-10 border-[1.5px] border-charcoal bg-paper p-1 opacity-0 shadow-[2px_2px_0_#37343A] group-hover/sentence:pointer-events-auto group-hover/sentence:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100"
              : "pt-1.5",
            variant === "subtitle" && "justify-center",
          )}
        >
          {/* PRIMARY: speaking practice */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPracticeFocus?.();
              void toggleRec(target);
            }}
            aria-pressed={recording}
            aria-label={recording ? "Dừng ghi âm (M)" : "Luyện nói câu này (M)"}
            className={cx(
              "press inline-flex h-8 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal px-3 text-[13px] font-bold text-cream shadow-[2px_2px_0_#37343A]",
              recording ? "animate-pulse-rec bg-rose-deep" : "bg-rose hover:bg-rose-deep",
            )}
          >
            {recording ? <span className="animate-blink">●</span> : <span aria-hidden>🎙</span>}
            {recording ? "Đang ghi… bấm để dừng" : "Luyện nói"}
            <Kbd className="border-cream/80 text-cream">M</Kbd>
          </button>
          {onPlay && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPlay();
              }}
              className="press inline-flex h-8 items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-paper px-2.5 font-semibold text-charcoal hover:bg-lavender"
              aria-label={playing ? "Dừng phát" : "Nghe câu"}
            >
              {playing ? "◼ Dừng" : playLabel}
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void toggleSentence(sentence, sourceTitle);
            }}
            aria-pressed={saved}
            className={cx(
              "press inline-flex h-8 items-center gap-1 rounded-md border-[1.5px] border-charcoal px-2.5 font-semibold",
              saved ? "bg-blush text-rose-deep" : "bg-paper text-charcoal hover:bg-blush-soft",
            )}
          >
            {saved ? "♥ Đã lưu" : "♡ Lưu"}
          </button>
          {sourceHref && (
            <Link href={sourceHref} onClick={(e) => e.stopPropagation()} className="px-1 font-mono text-[11px] text-charcoal/60 underline decoration-dotted hover:text-charcoal">
              ↗ {sourceTitle ?? "Nguồn"}
            </Link>
          )}
          {variant !== "subtitle" && (active || variant === "card") && (
            <span className="ml-auto hidden gap-1 sm:flex">
              {[...new Set(sentence.tokens.map((t) => t.hsk).filter(Boolean))]
                .sort()
                .slice(-2)
                .map((h) => (
                  <Tag key={h} className={cx(hskPill[h!] ?? "bg-lavender")}>
                    [{h === 7 ? "HSK 7-9" : `HSK ${h}`}]
                  </Tag>
                ))}
            </span>
          )}
        </div>
      )}

      {showResult && practice && (
        <SpeakingResultCard
          practice={practice}
          onRetry={() => {
            onPracticeFocus?.();
            void toggleRec(target);
          }}
          onDismiss={() => dismissPractice(practiceKey)}
          onNext={onNext ?? (variant === "book" ? () => usePlayer.getState().next() : undefined)}
        />
      )}
    </div>
  );
}

export const InteractiveChineseSentence = memo(InteractiveChineseSentenceImpl);
