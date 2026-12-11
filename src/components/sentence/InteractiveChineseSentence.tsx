"use client";
import { MicNotice } from "../speaking/MicNotice";
import { L } from "@/i18n/messages";
import { activeWorkspace, isRtl } from "@/lib/workspace/workspace";
import Link from "next/link";
import { memo, useCallback, useMemo, useState } from "react";
import { retryTranslations, saveUserTranslation } from "@/lib/pipeline/run";
import { hskPill, statusClasses } from "@/lib/design/tokens";
import { EDITION } from "@/config/appEdition";
import { levelLabel } from "@/config/editions";
import { LANG } from "@/lib/lang/engine";
import { rubyOf } from "@/lib/lang/ja/engine";
import { toRomaji } from "@/lib/lang/ja/kana";
import { withPinyin } from "@/lib/nlp/ensure";
import { groupForLineBreak, sentenceTranslation } from "@/lib/nlp/text";
import type { WordStatus } from "@/lib/providers/assessment/types";
import { usePlayer } from "@/lib/state/player";
import { usePopover } from "@/lib/state/popover";
import { type PracticeTarget, targetFor, useRecorder } from "@/lib/state/recorder";
import { savedFor, useSaved } from "@/lib/state/saved";
import { useSettings } from "@/lib/state/settings";
import { useSpeaking } from "@/lib/state/speaking";
import { useTxStatus } from "@/lib/state/txStatus";
import type { ContentSentence, PinyinMode, Token, TranslationMode } from "@/lib/types/domain";
import { SpeakingResultCard } from "../speaking/SpeakingResultCard";
import { PixelMeter, RecElapsed } from "../speaking/RecordingTimer";
import { cx, Kbd, Tag } from "../ui/primitives";
import { PixelHeartIcon, SaveHeartButton } from "../ui/SaveHeart";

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

export type SentenceVariant = "book" | "subtitle" | "card" | "list";

export interface InteractiveChineseSentenceProps {
  sentence: ContentSentence;
  variant?: SentenceVariant;
  sourceTitle?: string | null;
  sourceHref?: string;
  active?: boolean;
  /** ĐỌC: part of the merged TRÌNH PHÁT chunk (soft blush, like the active row). */
  inChunk?: boolean;
  /** Char offset (relative to the sentence) currently being spoken. */
  speakingChar?: number;
  pinyinMode?: PinyinMode;
  translationMode?: TranslationMode;
  /** The sentence translation is still on its way (ingestion running). */
  translating?: boolean;
  showHanViet?: boolean;
  showActions?: boolean;
  /** [HSK X] pills under card / list rows (ĐÃ LƯU shows them in the card header instead). */
  showHsk?: boolean;
  onActivate?: () => void;
  onPlay?: () => void;
  playing?: boolean;
  /** "Câu tiếp theo" in the speaking result card (defaults to the reading player's next sentence). */
  onNext?: () => void;
  /** Show the speaking result card under the sentence (off for VIDEO's overlay and transcript copies). */
  showPractice?: boolean;
  /** Dock speaking notices in this card (SAVED cards; READ / VIDEO / SPEAKING dock them in their player). */
  micNotice?: boolean;
  /** Label for the play button ("▸ Nghe" by default; VIDEO uses "▸ Xem câu"). */
  playLabel?: string;
  /**
   * Practice scope. Recording state and the result card are keyed by `practiceTarget.key`
   * (defaults to the sentence id), so two cards showing the same sentence never share a result.
   */
  practiceTarget?: PracticeTarget;
  /** Called when this card's 🎙 is pressed (lets a list make it the single active target). */
  onPracticeFocus?: () => void;
  /** ✎ and double-click edit the translation even without the action buttons (VIDEO subtitles). */
  editableTranslation?: boolean;
  /** zh workspace: the sentence's original Traditional form, shown when there is no paraphrase. */
  traditional?: string;
  /** Where an edited translation goes (defaults to the stored sentence). */
  onSaveTranslation?: (text: string) => Promise<void>;
}

/**
 * The shared sentence typography for every card / subtitle line, TEXT or VIDEO alike: hanzi at the
 * learner's Cỡ chữ (default 18px, line-height 1.55), pinyin 11px, Vietnamese 13.5px (1.4).
 * The VIDEO "Phụ đề" scroll list ("list") is the same scale at 80%.
 */
export const SENTENCE_TYPE = {
  zh: "font-zh text-[length:var(--reading-size)] leading-[1.35] !text-[#1E1A18]",
  py: "text-[11px] leading-none mb-[var(--gaia-pinyin-gap)] !text-ruby",
  gloss: "text-[10.5px] leading-[1.3]",
  tr: "mt-[var(--gaia-translation-gap)] font-vi text-[13.5px] leading-[1.4] !text-[#5A534E]",
};

export const LIST_TYPE = {
  zh: "font-zh text-[length:calc(var(--reading-size)*0.8)] leading-[1.35] !text-[#1E1A18]",
  py: "text-[9px] leading-none mb-[calc(var(--gaia-pinyin-gap)*0.8)] !text-ruby",
  gloss: "text-[9px] leading-[1.3]",
  tr: "mt-[calc(var(--gaia-translation-gap)*0.8)] font-vi text-[11px] leading-[1.35] !text-[#5A534E]",
};

const VARIANT_STYLE: Record<SentenceVariant, { zh: string; py: string; gloss: string; tr: string }> = {
  // Compact reading rhythm: 5–7 full sentences (pinyin + hanzi + Vietnamese) fit in one viewport.
  book: {
    zh: "font-zh-serif text-[length:var(--reading-size)] leading-[1.35] tracking-[var(--reading-tracking)]",
    py: "mb-[var(--gaia-pinyin-gap)] text-[11px] leading-none !text-ruby",
    gloss: "text-[0.5em] leading-[1.3]",
    tr: "mt-[var(--gaia-translation-gap)] font-vi text-[13.5px] leading-[1.4] !text-[#5C5560]",
  },
  // VIDEO, ĐÃ LƯU and LUYỆN NÓI share one type scale, so a video snippet reads exactly like a text one.
  subtitle: SENTENCE_TYPE,
  card: SENTENCE_TYPE,
  list: LIST_TYPE,
};

/**
 * Japanese word with furigana over its kanji only (食べる → た over 食, べる bare). "hover" keeps the
 * kana as an overlay so lines never re-flow.
 */
function JaRuby({ token, hover, rtClass, markClass }: { token: Token; hover: boolean; rtClass: string; markClass?: string }) {
  const parts = rubyOf(token);
  return (
    <span className={cx("inline-flex items-end", markClass)}>
      {parts.map((p, i) =>
        p.ruby ? (
          <span key={i} className="relative inline-flex flex-col items-center">
            <span
              lang="ja-Hira"
              className={cx(
                "font-sans tracking-normal text-rose-deep/90 select-none whitespace-nowrap",
                rtClass,
                "!text-[0.5em]",
                hover && "pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 pb-0.5 opacity-0 group-hover/token:opacity-100 group-data-[active=true]/sentence:opacity-60",
              )}
            >
              {p.ruby}
            </span>
            <span>{p.text}</span>
          </span>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </span>
  );
}

function TokenView({
  token,
  index,
  pinyinMode,
  showRomaji = false,
  showGloss,
  showHanViet,
  speaking,
  selected,
  status,
  styles,
  onEnter,
  onLeave,
  onClick,
}: {
  token: Token;
  index: number;
  pinyinMode: PinyinMode;
  /** Japanese: romaji row above the furigana. */
  showRomaji?: boolean;
  showGloss: boolean;
  showHanViet: boolean;
  speaking: boolean;
  selected?: boolean;
  /** Speaking-practice status for this word (colours the underline). */
  status?: WordStatus;
  styles: (typeof VARIANT_STYLE)[SentenceVariant];
  onEnter: (i: number, el: HTMLElement) => void;
  onLeave: () => void;
  onClick: (i: number, el: HTMLElement) => void;
}) {
  const romajiRow = showRomaji;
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
  const py = LANG === "ja" ? (showRomaji ? toRomaji(token.pinyin[0] ?? "") : "") : token.pinyin.join("");
  const pyRow = pinyinMode !== "hidden" && (LANG !== "ja" || showRomaji);
  return (
    <span
      role="button"
      tabIndex={-1}
      data-token={index}
      className={cx(
        "zh-token group/token relative cursor-pointer px-[1px]",
        "hover:bg-blush hover:shadow-[inset_0_-1.5px_0_#37343A]",
        // Spoken word: a soft tint only (no underline, border, padding or weight change, so nothing shifts).
        "transition-colors duration-75",
        speaking && "rounded-none bg-blush text-[#37343A] hover:shadow-none",
        selected && "bg-blush shadow-[inset_0_-2px_0_var(--accent-mid)]",
      )}
      onMouseEnter={(e) => onEnter(index, e.currentTarget)}
      onMouseLeave={onLeave}
      onClick={(e) => {
        e.stopPropagation();
        onClick(index, e.currentTarget);
      }}
    >
      {pyRow && (
        <span
          lang={LANG === "zh" ? "zh-Latn-pinyin" : `${LANG}-Latn`}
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
      {LANG === "ja" && pinyinMode !== "hidden" ? (
        <JaRuby token={token} hover={pinyinMode === "hover"} rtClass={styles.py} markClass={status && statusClasses[status].mark} />
      ) : (
        <span className={cx(status && statusClasses[status].mark)}>{token.text}</span>
      )}
      {showHanViet && (
        <span lang="vi" className={cx("font-sans tracking-normal text-lavender-deep select-none", styles.gloss)}>
          {token.hanViet?.join(" ") || " "}
        </span>
      )}
      {showGloss && (
        // py keeps stacked marks (ễ) and dot-below (ạ) inside the truncation box.
        <span lang={activeWorkspace()} dir="auto" className={cx("max-w-[7em] truncate py-[0.1em] font-sans tracking-normal text-sage-deep select-none", styles.gloss)}>
          {token.viGloss ?? " "}
        </span>
      )}
    </span>
  );
}

function InteractiveChineseSentenceImpl({
  sentence: given,
  variant = "book",
  sourceTitle = null,
  sourceHref,
  active = false,
  inChunk = false,
  speakingChar = -1,
  pinyinMode,
  translationMode,
  translating,
  showHanViet,
  showActions = true,
  showHsk = true,
  onActivate,
  onPlay,
  playing,
  onNext,
  showPractice = true,
  micNotice = false,
  playLabel = "▸ Nghe",
  practiceTarget,
  onPracticeFocus,
  editableTranslation = false,
  traditional,
  onSaveTranslation,
}: InteractiveChineseSentenceProps) {
  // TEXT and VIDEO lines share one pinyin path: anything missing readings is annotated here.
  const sentence = useMemo(() => withPinyin(given), [given]);
  const target = useMemo(() => practiceTarget ?? targetFor(sentence), [practiceTarget, sentence]);
  const practiceKey = target.key;
  const settings = useSettings((s) => s.settings);
  const pmSetting = pinyinMode ?? settings.pinyinMode;
  // "Hover" pinyin: the active book / subtitle-focus sentence shows it as a ruby row (in the space hover mode already
  // reserves above the line), so long words never overlap each other.
  const pm: PinyinMode = (variant === "book" || variant === "subtitle") && pmSetting === "hover" && active ? "always" : pmSetting;
  const tm = translationMode ?? settings.translationMode;
  const hv = (showHanViet ?? settings.showHanViet) && activeWorkspace() === "vi";
  const saved = useSaved((s) => Boolean(savedFor(s, sentence)));
  const toggleSentence = useSaved((s) => s.toggleSentence);
  const recording = useRecorder((s) => s.recording && s.targetKey === practiceKey);
  const toggleRec = useRecorder((s) => s.toggle);
  const practice = useSpeaking((s) => s.byKey[practiceKey]);
  const dismissPractice = useSpeaking((s) => s.dismiss);
  const openPopover = usePopover((s) => s.open);
  const selected = usePopover((s) => (s.target?.sentence.id === sentence.id ? s.target.tokenIndex : -1));
  const styles = VARIANT_STYLE[variant];
  const [editing, setEditing] = useState(false);
  const txState = useTxStatus((s) => s.by[sentence.id]);
  const canEdit = editableTranslation || (showActions && variant !== "subtitle");

  const onEnter = useCallback(() => {}, []);
  const onLeave = useCallback(() => {}, []);
  // One click shows the word in the docked dictionary (right sidebar); nothing covers the text.
  const onClick = useCallback(
    (i: number) => {
      onActivate?.();
      openPopover({ sentence, token: sentence.tokens[i], tokenIndex: i, pinned: true, sourceTitle });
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
        variant === "book" && "-mx-3.5 py-2.5 pl-3.5 pr-12",
        variant === "card" && "p-1.5",
        variant === "list" && "px-1 py-0.5",
        variant === "subtitle" && "text-center",
        practicing
          ? "border-rose bg-practice"
          : active && variant === "book"
            ? "border-transparent bg-blush-soft shadow-[inset_3px_0_0_var(--accent-mid)]"
            : inChunk && variant === "book"
              ? "border-transparent bg-practice shadow-[inset_3px_0_0_color-mix(in_srgb,var(--accent-mid)_60%,white)]"
              : "border-transparent",
      )}
    >
      <p
        lang={EDITION.htmlLang}
        className={cx(styles.zh, "text-charcoal", variant !== "book" && !hasRuby && pm === "hover" && "leading-[2.3]", variant === "subtitle" && "inline")}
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
                  showRomaji={settings.showRomaji}
                  showGloss={showWordGloss}
                  showHanViet={hv}
                  speaking={speakingChar >= t.start && speakingChar < t.end}
                  selected={i === selected}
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

      {(() => {
        const tr = sentenceTranslation(sentence);
        const book = variant === "book";
        const translation = showSentenceTr ? (
          editing ? (
            <TranslationEditor
              initial={tr ?? ""}
              onCancel={() => setEditing(false)}
              onSave={async (vi) => {
                await (onSaveTranslation ? onSaveTranslation(vi) : saveUserTranslation(sentence, vi).then(() => undefined));
                setEditing(false);
              }}
            />
          ) : (
            <p
              lang={activeWorkspace()}
              dir={isRtl(activeWorkspace()) ? "rtl" : undefined}
              className={cx("min-w-0 flex-1 font-sans whitespace-pre-line text-ink-soft", styles.tr, variant === "subtitle" && "text-center", canEdit && "cursor-text")}
              onDoubleClick={
                canEdit
                  ? (e) => {
                      e.stopPropagation();
                      window.getSelection()?.removeAllRanges();
                      setEditing(true);
                    }
                  : undefined
              }
              title={editableTranslation ? L("Nhấp đúp để sửa bản dịch", "Double-click to edit the translation") : undefined}
              data-testid={editableTranslation ? "editable-translation" : undefined}
            >
              {tr ??
                (traditional ? (
                  <span lang="zh-Hant" className="font-zh text-charcoal/70" data-testid="traditional-line">
                    <span className="mr-1 border-[1.5px] border-charcoal/30 px-0.5 font-mono text-[9px] text-charcoal/50">繁</span>
                    {traditional}
                  </span>
                ) : txState === "failed" && !translating ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      void retryTranslations([sentence]);
                    }}
                    className="press inline-flex items-center gap-1 rounded-md border-[1.5px] border-charcoal/40 bg-paper px-1.5 py-px align-[1px] text-[11px] not-italic text-charcoal/70 hover:border-charcoal hover:bg-lavender"
                    data-testid="retry-translation-btn"
                  >
                    ↻ {L("Dịch lại", "Retry translation")}
                  </button>
                ) : translating || txState === "pending" ? (
                  <span className="tx-shimmer inline-block rounded-none px-1 italic text-charcoal/45" data-testid="translation-shimmer">
                    {L("Đang dịch…", "Translating…")}
                  </span>
                ) : null)}
              {sentence.isUserEdited && tr && editableTranslation && (
                <span className="ml-1 align-[1px] text-[10px] text-charcoal/45" title={L("Bản dịch của bạn", "Your translation")} data-testid="user-edited-mark">
                  ✍
                </span>
              )}
              {canEdit && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditing(true);
                  }}
                  title={tr ? L("Sửa bản dịch", "Edit translation") : L("Tự thêm bản dịch", "Add your own translation")}
                  aria-label={tr ? L("Sửa bản dịch", "Edit translation") : L("Thêm bản dịch", "Add translation")}
                  data-testid="edit-translation-btn"
                  className={cx(
                    "press ml-1.5 inline-flex h-5 w-5 items-center justify-center rounded-md align-[-2px] text-[12px] text-charcoal/50 hover:bg-lavender hover:text-charcoal",
                    editableTranslation ? "opacity-60 hover:opacity-100 focus-visible:opacity-100" : !active && "opacity-0 group-hover/sentence:opacity-100 focus-visible:opacity-100",
                  )}
                >
                  ✎
                </button>
              )}
            </p>
          )
        ) : null;
        // ĐỌC rows carry no buttons: the TRÌNH PHÁT bar (Space / M / S) acts on the active sentence.
        const actions = showActions && !book ? (
          <SentenceActions
            compact={book}
            visible={!book || active}
            subtitle={variant === "subtitle"}
            recording={recording}
            saved={saved}
            playing={playing}
            playLabel={playLabel}
            sourceHref={sourceHref}
            sourceTitle={sourceTitle}
            onPractice={() => {
              onPracticeFocus?.();
              void toggleRec(target);
            }}
            onPlay={onPlay}
            onSave={() => void toggleSentence(sentence, sourceTitle)}
          />
        ) : null;
        if (book)
          return (
            <>
              {translation}
              <SaveHeartButton saved={saved} rowActive={active} onToggle={() => void toggleSentence(sentence, sourceTitle)} className="absolute right-1.5 top-2" />
            </>
          );
        return (
          <>
            {translation}
            {actions && <div className="pt-1.5">{actions}</div>}
            {showHsk && (variant === "card" || variant === "list") && (
              <span className={cx("hidden gap-1 sm:flex", variant === "list" ? "mt-0.5 [&>*]:text-[9.5px]" : "mt-1")}>
                {[...new Set(sentence.tokens.map((t) => t.hsk).filter(Boolean))]
                  .sort()
                  .slice(-2)
                  .map((h) => (
                    <Tag key={h} className={cx(hskPill[h!] ?? "bg-lavender")}>
                      [{levelLabel(EDITION, h!)}]
                    </Tag>
                  ))}
              </span>
            )}
          </>
        );
      })()}

      {showPractice && micNotice && <MicNotice targetKey={practiceKey} />}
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

const actBtn = "press inline-flex items-center gap-1 rounded-md border-[1.5px] border-charcoal font-semibold";

/** Luyện nói · Nghe · Lưu — compact and inline on the active/hovered book sentence. */
function SentenceActions({
  compact,
  visible,
  subtitle,
  recording,
  saved,
  playing,
  playLabel,
  sourceHref,
  sourceTitle,
  onPractice,
  onPlay,
  onSave,
}: {
  compact: boolean;
  visible: boolean;
  subtitle: boolean;
  recording: boolean;
  saved: boolean;
  playing?: boolean;
  playLabel: string;
  sourceHref?: string;
  sourceTitle: string | null;
  onPractice: () => void;
  onPlay?: () => void;
  onSave: () => void;
}) {
  const h = compact ? "h-7 px-2.5 text-xs" : "h-8 px-3 text-[13px]";
  return (
    <div
      className={cx(
        "min-w-0 max-w-full",
        !visible && "pointer-events-none opacity-0 group-hover/sentence:pointer-events-auto group-hover/sentence:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100",
      )}
    >
      {/* The 3 actions on one row; the source link always sits below them (text and video cards alike). */}
      <div className={cx("flex min-w-0 max-w-full flex-wrap items-center gap-2", subtitle ? "justify-center" : "justify-end")}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPractice();
        }}
        aria-pressed={recording}
        data-rec-stop={recording || undefined}
        title={L("Luyện nói câu này (G)", "Practice this sentence (G)")}
        className={cx(actBtn, h, "font-bold text-on-accent shadow-[2px_2px_0_#37343A]", recording ? "animate-pulse-rec bg-accent-hover" : "bg-accent hover:bg-accent-hover")}
      >
        {recording ? <RecElapsed /> : <span aria-hidden>🎙</span>}
        {recording && <PixelMeter />}
        {recording ? L("⏹ Dừng & chấm", "⏹ Stop & score") : L("Luyện nói", "Speak")}
        {!compact && <Kbd className="border-cream/80 text-cream">G</Kbd>}
      </button>
      {onPlay && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPlay();
          }}
          title={playing ? L("Dừng phát", "Stop playback") : L("Nghe câu (Space)", "Play sentence (Space)")}
          className={cx(actBtn, h, "bg-paper text-charcoal hover:bg-lavender")}
        >
          {playing ? L("◼ Dừng", "◼ Stop") : playLabel}
        </button>
      )}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSave();
        }}
        aria-pressed={saved}
        title={L("Lưu câu (S)", "Save sentence (S)")}
        className={cx(actBtn, h, "gap-1.5", saved ? "!border-2 bg-saved text-rose-deep" : "bg-paper text-charcoal hover:bg-blush-soft")}
      >
        <PixelHeartIcon filled={saved} />
        {saved ? L("Đã lưu", "Saved") : L("Lưu", "Save")}
      </button>
      </div>
      {sourceHref && (
        <div className={cx("mt-1.5 flex min-w-0", subtitle ? "justify-center" : "justify-end")}>
          <Link
            href={sourceHref}
            onClick={(e) => e.stopPropagation()}
            title={sourceTitle ?? undefined}
            className="max-w-full truncate px-1 text-xs text-[#6E6875] underline decoration-dotted hover:text-[#37343A]"
          >
            ↗ {sourceTitle ?? L("Nguồn", "Source")}
          </Link>
        </div>
      )}
    </div>
  );
}

/** Inline ✎ editor for one sentence's translation. Enter saves, Shift+Enter adds a line, Esc cancels. */
function TranslationEditor({ initial, onSave, onCancel }: { initial: string; onSave: (vi: string) => Promise<void>; onCancel: () => void }) {
  const [value, setValue] = useState(initial);
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    await onSave(value);
    setBusy(false);
  };
  return (
    <div className="mt-[3px] flex min-w-0 flex-1 items-start gap-1.5" onClick={(e) => e.stopPropagation()}>
      <textarea
        autoFocus
        rows={Math.min(4, Math.max(1, value.split("\n").length))}
        value={value}
        lang={activeWorkspace()}
        dir={isRtl(activeWorkspace()) ? "rtl" : undefined}
        aria-label={L("Bản dịch tiếng Việt", "English translation")}
        placeholder={L("Nhập bản dịch tiếng Việt…", "Type an English translation…")}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            void save();
          }
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            onCancel();
          }
        }}
        data-testid="translation-editor"
        className="min-h-[28px] flex-1 resize-y rounded-none border-[1.5px] border-solid border-[#37343A] bg-[#FFFDF9] px-2 py-1 font-vi text-[14px] leading-[1.3] text-charcoal"
      />
      <button type="button" disabled={busy} onClick={() => void save()} className={cx(actBtn, "h-7 bg-accent px-2 text-[12px] text-on-accent shadow-[2px_2px_0_#37343A]")}>
        {L("Lưu", "Save")}
      </button>
      <button type="button" onClick={onCancel} className={cx(actBtn, "h-7 bg-paper px-2 text-[12px]")}>
        {L("Hủy", "Cancel")}
      </button>
    </div>
  );
}
