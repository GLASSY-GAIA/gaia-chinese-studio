"use client";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { L } from "@/i18n/messages";
import { CAMPAIGN_TITLE, findEvent, haidilaoCampaign } from "@/data/story/haidilaoCampaign";
import { NPC_WORD } from "@/data/story/scenes";
import { awardBonusLocally } from "@/lib/xp/local-ledger";
import { useProgress } from "@/lib/state/progress";
import { usePopover } from "@/lib/state/popover";
import { usePracticeFocus } from "@/lib/state/practice-focus";
import { targetFor, useRecorder } from "@/lib/state/recorder";
import { useSaved } from "@/lib/state/saved";
import { useSpeaking } from "@/lib/state/speaking";
import { speakWord } from "@/lib/services/speak-word";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { storySentence, STORY_SOURCE, toggleStorySnippet, useStoryProgress } from "@/lib/story/progressStore";
import {
  AUTO_ADVANCE_LINE,
  eventAfter,
  fillTemplate,
  initialEventState,
  isArcDone,
  isArcUnlocked,
  isEventDone,
  isLevelUnlocked,
  levelStats,
  MAX_FAILS,
  nextEventIn,
  optionChinese,
  PASS_SCORE,
  scaffoldingFor,
  SLOT_FALLBACK,
  slotValues,
  storyReducer,
  variantIndexFor,
} from "@/lib/story/storyEngine";
import { storyLabel, storyTr, useStoryTrVersion } from "@/lib/story/storyText";
import { speakNpcLine, stopNpc } from "@/lib/story/voice";
import type { ContentSentence } from "@/lib/types/domain";
import type { HskStage, PlayerChoiceOption, PropSelection, SceneHotspot, StoryEvent, StoryLevel } from "@/types/story";
import { SectionIcon } from "@/components/icons/SectionPixelIcons";
import { SpeakingResultCard } from "../speaking/SpeakingResultCard";
import { PixelMeter, RecElapsed } from "../speaking/RecordingTimer";
import { PixelIcon } from "../ui/PixelIcon";
import { cx, Kbd, Meter } from "../ui/primitives";
import { InteractiveProp } from "./InteractiveProps";
import { PixelStage } from "./PixelStageRenderer";

/*
 * 故事 STORY — 《火锅大冒险：海底捞的一天》.
 *   Campaign map: HSK 1–9 tiles (sequential unlock), arcs and events of the chosen level.
 *   Event player: pixel stage + NPC subtitle → prop → 3–4 responses → Speak [G] → score → NPC reacts.
 */

const softBtn =
  "press inline-flex h-8 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-paper px-2.5 text-[12px] font-semibold text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-lavender";
const primaryBtn =
  "press inline-flex h-10 items-center gap-2 rounded-md border-[1.5px] border-charcoal bg-accent px-4 text-[14px] font-bold text-on-accent shadow-[3px_3px_0_#37343A] hover:bg-accent-hover disabled:opacity-50";

const MODE_LABEL = {
  supported: () => L("Hỗ trợ", "Supported"),
  guided: () => L("Hướng dẫn", "Guided"),
  immersion: () => L("Đắm chìm", "Immersion"),
};

/* ------------------------------------------------------------------ small pieces */

function Padlock() {
  return (
    <svg width={16} height={16} viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden className="inline-block">
      <rect x={2} y={0} width={4} height={1} fill="#37343A" />
      <rect x={1} y={1} width={1} height={3} fill="#37343A" />
      <rect x={6} y={1} width={1} height={3} fill="#37343A" />
      <rect x={0} y={3} width={8} height={5} fill="#37343A" />
      <rect x={1} y={4} width={6} height={3} fill="#F6E2A6" />
      <rect x={3} y={5} width={2} height={1} fill="#37343A" />
    </svg>
  );
}

function Bar({ value, total, label }: { value: number; total: number; label: string }) {
  return (
    <div className="flex items-center gap-1.5" title={label}>
      <Meter value={total ? (value / total) * 100 : 0} segments={Math.min(total, 10)} className="h-2.5 flex-1" color="bg-[var(--brand-strong,#FF3737)]" />
      <span className="shrink-0 font-mono text-[10px] text-charcoal/70">{label}</span>
    </div>
  );
}

/** A Chinese line as clickable words with optional pinyin ruby: a click opens the docked dictionary. */
function RubyLine({ sentence, pinyin, size = "md", testId }: { sentence: ContentSentence; pinyin: boolean; size?: "md" | "lg"; testId?: string }) {
  const open = usePopover((s) => s.open);
  return (
    <span lang="zh-Hans" className={cx("font-zh leading-[1.9] text-[#1E1A18]", size === "lg" ? "text-[19px] md:text-[21px]" : "text-[16px]")} data-testid={testId}>
      {sentence.tokens.map((t, i) =>
        t.isHan ? (
          <button
            key={i}
            type="button"
            className="press rounded-sm px-[1px] hover:bg-[#FFC193]/60"
            onClick={(e) => {
              e.stopPropagation();
              open({ sentence, token: t, tokenIndex: i, sourceTitle: STORY_SOURCE });
            }}
          >
            {pinyin ? (
              <ruby>
                {t.text}
                <rt className="text-[10.5px] font-normal text-ruby">{t.pinyin.join("")}</rt>
              </ruby>
            ) : (
              t.text
            )}
          </button>
        ) : (
          <span key={i}>{t.text}</span>
        ),
      )}
    </span>
  );
}

function HeartButton({ sentence, level, testId }: { sentence: ContentSentence; level: HskStage; testId: string }) {
  const saved = useSaved((s) => Boolean(s.bySentence[sentence.id]));
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      data-testid={testId}
      aria-pressed={saved}
      title={saved ? L("Đã lưu vào ĐÃ LƯU và LUYỆN NÓI", "Saved to SAVED and SPEAKING review") : L("Lưu câu vào ĐÃ LƯU và LUYỆN NÓI", "Save line to SAVED and SPEAKING review")}
      onClick={async (e) => {
        e.stopPropagation();
        setBusy(true);
        try {
          await toggleStorySnippet(sentence, level);
        } finally {
          setBusy(false);
        }
      }}
      className={cx("press inline-flex h-7 shrink-0 items-center gap-1 rounded-md border-[1.5px] border-charcoal px-2 text-[11.5px] font-bold shadow-[2px_2px_0_#37343A]", saved ? "bg-[#FFC193]" : "bg-paper hover:bg-[#FFF0EB]")}
    >
      <PixelIcon name={saved ? "heart" : "heart-empty"} />
      {saved ? L("Đã lưu", "Saved") : L("Lưu câu", "Save Snippet")}
    </button>
  );
}

/* ------------------------------------------------------------------ campaign map */

function LevelMap({ levels, selected, onSelect }: { levels: StoryLevel[]; selected: HskStage; onSelect(l: HskStage): void }) {
  const progress = useStoryProgress((s) => s.progress);
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9" role="list" aria-label={L("Cấp độ", "Levels")}>
      {levels.map((lv) => {
        const unlocked = isLevelUnlocked(levels, lv.level, progress);
        const st = levelStats(lv, progress);
        const active = lv.level === selected;
        const lockTip = L(`Hoàn thành HSK ${lv.level - 1} để mở khoá`, `Complete HSK ${lv.level - 1} to unlock`);
        return (
          <button
            key={lv.level}
            type="button"
            role="listitem"
            disabled={!unlocked}
            onClick={() => onSelect(lv.level)}
            title={unlocked ? storyLabel(lv.competencyByLang) : lockTip}
            data-testid={`level-${lv.level}`}
            data-locked={!unlocked || undefined}
            aria-current={active || undefined}
            className={cx(
              "press flex flex-col gap-1 rounded-md border-[1.5px] border-charcoal p-2 text-left shadow-[2px_2px_0_#37343A]",
              active ? "bg-[var(--brand-strong,#FF3737)] text-white" : unlocked ? "bg-paper hover:bg-[#FFF0EB]" : "cursor-not-allowed bg-[#EDE8E3] text-charcoal/50",
            )}
          >
            <span className="flex items-center justify-between font-pixel text-[13px]">
              HSK {lv.level}
              {!unlocked ? <Padlock /> : st.complete ? <span aria-label={L("Hoàn thành", "Complete")}>★</span> : null}
            </span>
            <span className={cx("font-mono text-[10px]", active ? "text-white/85" : "text-charcoal/60")}>
              {st.arcsDone}/{st.arcs} {L("Chặng", "Arcs")} · {st.eventsDone}/{st.events} {L("Cảnh", "Events")}
            </span>
            <span className="block h-1.5 w-full border border-charcoal bg-paper">
              <span className="block h-full bg-[#FFC193]" style={{ width: `${st.events ? (st.eventsDone / st.events) * 100 : 0}%` }} />
            </span>
            {!unlocked && <span className="text-[9.5px] leading-tight">{lockTip}</span>}
          </button>
        );
      })}
    </div>
  );
}

function ArcList({ levels, level, onPlay }: { levels: StoryLevel[]; level: StoryLevel; onPlay(e: StoryEvent): void }) {
  const progress = useStoryProgress((s) => s.progress);
  useStoryTrVersion();
  const sc = scaffoldingFor(level.level);
  const st = levelStats(level, progress);
  const next = nextEventIn(level, progress);
  return (
    <section className="border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]" data-testid="arc-list">
      <header className="flex flex-wrap items-center gap-2 border-b-[1.5px] border-charcoal bg-[#FFF0EB] px-3 py-2">
        <span className="font-pixel text-[13px]">HSK {level.level}</span>
        <span className="text-[13px] font-bold">{storyLabel(level.competencyByLang)}</span>
        <span className="border-[1.5px] border-charcoal bg-paper px-1.5 font-mono text-[10px]" data-testid="mode-badge">{MODE_LABEL[sc.mode]()}</span>
        <span className="ml-auto font-mono text-[11px] text-charcoal/70">
          {st.arcsDone}/{st.arcs} {L("Chặng", "Arcs")} · {st.eventsDone}/{st.events} {L("Cảnh", "Events")}
        </span>
        {next && isLevelUnlocked(levels, level.level, progress) && (
          <button type="button" className={softBtn} onClick={() => onPlay(next)} data-testid="continue-level">
            <PixelIcon name="play" /> {st.eventsDone ? L("Chơi tiếp", "Continue") : L("Bắt đầu", "Start")}
          </button>
        )}
      </header>
      <div className="border-b-[1.5px] border-charcoal/15 px-3 py-1.5">
        <Bar value={st.eventsDone} total={st.events} label={`${st.events ? Math.round((st.eventsDone / st.events) * 100) : 0}%`} />
      </div>
      <ol className="divide-y-[1.5px] divide-charcoal/15">
        {level.arcs.map((arc, ai) => {
          const open = isArcUnlocked(level, ai, progress) && isLevelUnlocked(levels, level.level, progress);
          const done = isArcDone(progress, arc);
          return (
            <li key={arc.id} className={cx("flex flex-col gap-1.5 px-3 py-2 md:flex-row md:items-center", !open && "opacity-55")} data-testid="arc-row">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-charcoal/60">{L("Chặng", "Arc")} {arc.order}</span>
                  <span lang="zh-Hans" className="font-zh text-[15px] font-bold">{arc.titleByLang.zh}</span>
                  <span className="truncate text-[12.5px] text-charcoal/75">{storyTr(arc.titleByLang, arc.titleByLang.zh)}</span>
                  {done && <span className="text-[12px] text-[var(--brand-strong,#FF3737)]" aria-label={L("Hoàn thành", "Complete")}>★</span>}
                  {!open && <Padlock />}
                </div>
                <p className="text-[11.5px] text-charcoal/60">{storyLabel(arc.summaryByLang)}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {arc.events.map((ev) => {
                  const evDone = isEventDone(progress, ev.id);
                  const needs = progress.needsPractice[ev.id];
                  const count = progress.eventCompletionCount[ev.id] ?? 0;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      disabled={!open}
                      onClick={() => onPlay(ev)}
                      data-testid="event-button"
                      data-event={ev.id}
                      data-done={evDone || undefined}
                      title={count ? L(`Đã chơi ${count} lần · lần sau có lời thoại mới`, `Played ${count}× · next replay uses new wording`) : undefined}
                      className={cx("press inline-flex items-center gap-1 rounded-md border-[1.5px] border-charcoal px-2 py-1 text-[12px] shadow-[2px_2px_0_#37343A]", evDone ? "bg-[#FFC193]" : "bg-paper hover:bg-[#FFF0EB]")}
                    >
                      <span lang="zh-Hans" className="font-zh">{ev.titleByLang.zh}</span>
                      {evDone && <span aria-hidden>{needs ? "△" : "✓"}</span>}
                      {ev.interactiveProp && <span className="text-[10px] text-charcoal/60" aria-hidden>◆</span>}
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ event player */

function useLineSentence(key: string, chinese: string, map: Record<string, string> | undefined) {
  const version = useStoryTrVersion();
  const tr = storyTr(map, chinese);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => ({ sentence: storySentence(key, chinese, tr), translation: tr }), [key, chinese, tr, version]);
}

function optionTranslation(o: PlayerChoiceOption, sel: PropSelection | null, chinese: string): string | null {
  const ws = activeWorkspace();
  if (ws === "zh") return null;
  if (o.translationsByLang[ws]) return fillTemplate(o.translationsByLang[ws], slotValues(sel, ws), SLOT_FALLBACK[ws] ?? SLOT_FALLBACK.en);
  // Runtime translation of the filled Chinese sentence (en until it arrives).
  const runtime = storyTr({}, chinese, ws);
  return runtime ?? fillTemplate(o.translationsByLang.en, slotValues(sel, "en"), SLOT_FALLBACK.en);
}

function OptionCard({
  o,
  index,
  eventId,
  sel,
  selected,
  pinyin,
  showTr,
  showNote,
  level,
  disabled,
  onChoose,
}: {
  o: PlayerChoiceOption;
  index: number;
  eventId: string;
  sel: PropSelection | null;
  selected: boolean;
  pinyin: boolean;
  showTr: boolean;
  showNote: boolean;
  level: HskStage;
  disabled: boolean;
  onChoose(): void;
}) {
  useStoryTrVersion();
  const chinese = optionChinese(o, sel);
  const tr = optionTranslation(o, sel, chinese);
  const sentence = storySentence(`${eventId}:${o.id}:${chinese}`, chinese, tr);
  const note = o.pragmaticNoteByLang ? storyLabel(o.pragmaticNoteByLang) : null;
  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-pressed={selected}
      aria-disabled={disabled || undefined}
      onClick={() => !disabled && onChoose()}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ") && e.target === e.currentTarget) {
          e.preventDefault();
          onChoose();
        }
      }}
      data-testid="story-option"
      data-option={o.id}
      data-selected={selected || undefined}
      className={cx(
        "flex cursor-pointer items-start gap-2 border-[1.5px] border-charcoal px-2.5 py-2 text-left",
        selected ? "bg-[#FFF0EB] shadow-[3px_3px_0_#FF3737]" : "bg-paper shadow-[2px_2px_0_#37343A] hover:bg-[#FFF0EB]",
        disabled && "cursor-default opacity-60",
      )}
    >
      <span className={cx("mt-1 flex h-6 w-6 shrink-0 items-center justify-center border-[1.5px] border-charcoal font-pixel text-[11px]", selected ? "bg-[var(--brand-strong,#FF3737)] text-white" : "bg-paper")}>{String.fromCharCode(65 + index)}</span>
      <div className="min-w-0 flex-1">
        <RubyLine sentence={sentence} pinyin={pinyin} testId="option-chinese" />
        {showTr && tr && <p className="font-vi text-[12.5px] text-[#5A534E]" data-testid="option-translation">{tr}</p>}
        {showNote && note && (
          <p className="mt-1 border-l-[3px] border-[#FFC193] pl-2 text-[11.5px] text-charcoal/75" data-testid="option-note">
            💡 {note}
          </p>
        )}
      </div>
      {selected && <HeartButton sentence={sentence} level={level} testId="save-option" />}
    </div>
  );
}

function EventPlayer({ levels, event, onExit, onPlay }: { levels: StoryLevel[]; event: StoryEvent; onExit(): void; onPlay(e: StoryEvent): void }) {
  const found = findEvent(event.id)!;
  const level = found.level.level;
  const sc = scaffoldingFor(level);
  const progress = useStoryProgress((s) => s.progress);
  const complete = useStoryProgress((s) => s.complete);
  const setLast = useStoryProgress((s) => s.setLast);
  // The variant is fixed when the event opens (replays rotate to the next paraphrase).
  const [variantIndex] = useState(() => variantIndexFor(event, useStoryProgress.getState().progress));
  const variant = event.variants[variantIndex];
  const [state, dispatch] = useReducer(storyReducer, undefined, () => initialEventState(event.id, variantIndex, Boolean(event.interactiveProp), event.introExpression));
  const [pinyin, setPinyin] = useState(sc.pinyin);
  const [hint, setHint] = useState(sc.optionTranslations);
  const [npcTr, setNpcTr] = useState(sc.mode !== "immersion");
  const ws = activeWorkspace();

  const option = variant.options.find((o) => o.id === state.selectedOptionId) ?? null;
  const spokenZh = option ? optionChinese(option, state.propSelection) : "";
  const spokenTr = option ? optionTranslation(option, state.propSelection, spokenZh) : null;
  const spokenSentence = useMemo(() => (option ? storySentence(`${event.id}:${option.id}:${spokenZh}`, spokenZh, spokenTr) : null), [event.id, option, spokenZh, spokenTr]);
  const target = useMemo(() => (spokenSentence ? targetFor(spokenSentence) : null), [spokenSentence]);

  // What the NPC says now.
  const npcLine =
    state.npcSays === "success"
      ? variant.npcFollowUpSuccess
      : state.npcSays === "confused"
        ? variant.npcFollowUpConfused
        : state.npcSays === "auto_advance"
          ? { chinese: AUTO_ADVANCE_LINE.chinese, pinyin: "", translationsByLang: { en: AUTO_ADVANCE_LINE.en, vi: AUTO_ADVANCE_LINE.vi } }
          : variant.npcLine;
  const npc = useLineSentence(`${event.id}:npc:${state.npcSays}:${variantIndex}`, npcLine.chinese, npcLine.translationsByLang);

  // The NPC speaks whenever its line changes; the intro hands over to the learner when it ends.
  const sayNpc = useCallback(() => speakNpcLine(npcLine.chinese, event.npcId, sc.npcRate), [npcLine.chinese, event.npcId, sc.npcRate]);
  useEffect(() => {
    let alive = true;
    const intro = state.phase === "INTRO_NPC_SPEAKS";
    const timer = intro ? setTimeout(() => alive && dispatch({ type: "NPC_DONE" }), 6000) : null;
    void sayNpc().then(() => {
      if (alive && intro) dispatch({ type: "NPC_DONE" });
    });
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [npcLine.chinese]);
  useEffect(() => () => stopNpc(), []);
  useEffect(() => setLast(event.id), [event.id, setLast]);

  // Speaking: recording start → EVALUATE_SPEECH; a fresh result → SCORED / UNSCORED.
  const recording = useRecorder((s) => s.recording && s.targetKey === target?.key);
  const recError = useRecorder((s) => s.error);
  const practice = useSpeaking((s) => (target ? s.byKey[target.key] : undefined));
  const handledAt = useRef(0);
  useEffect(() => {
    if (recording) dispatch({ type: "SPEAK_START" });
  }, [recording]);
  useEffect(() => {
    if (!practice || practice.at <= handledAt.current) return;
    if (practice.status === "done" && practice.result) {
      handledAt.current = practice.at;
      dispatch({ type: "SCORED", score: practice.result.overallScore });
    } else if (practice.status === "noisy" || practice.status === "error") {
      handledAt.current = practice.at;
      dispatch({ type: "UNSCORED" });
    }
  }, [practice]);
  useEffect(() => {
    if (recError && !recording) dispatch({ type: "UNSCORED" });
  }, [recError, recording]);

  // Event finished: record progress (+ Needs Practice), a one-off story XP bonus.
  const recorded = useRef(false);
  useEffect(() => {
    if (!state.completed || recorded.current) return;
    recorded.current = true;
    complete(event.id, state.lastScore, state.needsPractice);
    if (state.needsPractice && spokenSentence) void toggleStorySnippet(spokenSentence, level, { needsPractice: true, forceOn: true });
    if (!state.needsPractice)
      void awardBonusLocally("quest", 10, `story:${event.id}`, { once: true })
        .then(({ awarded, stats }) => {
          if (awarded) useProgress.getState().apply(stats, [{ source: "quest", xp: 10 }]);
        })
        .catch(() => undefined);
  }, [state.completed, state.lastScore, state.needsPractice, event.id, complete, spokenSentence, level]);

  const next = eventAfter(levels, event.id);
  const nextOpen = next ? isLevelUnlocked(levels, findEvent(next.id)!.level.level, useStoryProgress.getState().progress) : false;
  const goNext = useCallback(() => {
    if (next && nextOpen) onPlay(next);
    else onExit();
  }, [next, nextOpen, onPlay, onExit]);

  const speak = useCallback(() => {
    if (!target) return;
    stopNpc();
    void useRecorder.getState().toggle(target);
  }, [target]);

  // Keyboard: G speak (the chosen line), R repeat the NPC, Space hear the chosen line, D next event.
  useEffect(() => {
    const canSpeak = state.phase === "PLAYER_SPEAKS" || state.phase === "EVENT_RETRY" || state.phase === "EVALUATE_SPEECH";
    usePracticeFocus.getState().focus(canSpeak ? target : null, {
      onRepeat: () => void sayNpc(),
      onPlay: spokenZh ? () => void speakWord(spokenZh) : undefined,
      onNext: state.completed ? goNext : undefined,
    });
    return () => usePracticeFocus.getState().clear();
  }, [target, state.phase, state.completed, sayNpc, spokenZh, goNext]);

  const choosing = state.phase === "PLAYER_CHOOSES_RESPONSE" || state.phase === "PLAYER_SPEAKS" || state.phase === "EVENT_RETRY";
  const showOptions = state.phase !== "INTRO_NPC_SPEAKS" && state.phase !== "PROP_INTERACTION";
  const done = state.completed;
  const translationsShown = ws !== "zh";

  const pick = (h: SceneHotspot) => {
    const s = storySentence(`hotspot:${h.word}`, h.word, null);
    const token = { ...s.tokens[0], text: h.word, start: 0, end: h.word.length, isHan: true, pinyin: s.tokens.flatMap((t) => t.pinyin), hsk: (Math.min(h.hskLevel, 7) as 1 | 2 | 3 | 4 | 5 | 6 | 7) };
    usePopover.getState().open({ sentence: { ...s, tokens: [token] }, token, tokenIndex: 0, sourceTitle: STORY_SOURCE });
  };

  const subtitle = (
    <div className="m-2 border-[1.5px] border-charcoal bg-[#FFFDF9]/95 px-3 py-1.5 shadow-[2px_2px_0_#37343A] md:mr-[30%]" data-testid="npc-subtitle" data-says={state.npcSays}>
      <div className="flex items-center gap-2">
        <span className="border-[1.5px] border-charcoal bg-[var(--brand-strong,#FF3737)] px-1.5 font-zh text-[11px] font-bold text-white" lang="zh-Hans">
          {NPC_WORD[event.npcId].name}
        </span>
        <span className="font-mono text-[10px] text-charcoal/55">{storyTr({ en: NPC_WORD[event.npcId].en, vi: NPC_WORD[event.npcId].vi }, NPC_WORD[event.npcId].word)}</span>
        <span className="ml-auto flex items-center gap-1">
          <button type="button" onClick={() => void sayNpc()} className="press rounded-md border-[1.5px] border-charcoal bg-paper px-1.5 text-[10.5px] font-bold" title={L("Nghe lại (R)", "Repeat (R)")} data-testid="npc-repeat">
            ▸ <Kbd>R</Kbd>
          </button>
          <HeartButton sentence={npc.sentence} level={level} testId="save-npc" />
        </span>
      </div>
      <RubyLine sentence={npc.sentence} pinyin={pinyin} size="lg" testId="npc-chinese" />
      {translationsShown && npc.translation && (npcTr ? <p className="font-vi text-[12.5px] text-[#5A534E]" data-testid="npc-translation">{npc.translation}</p> : <button type="button" onClick={() => setNpcTr(true)} className="press rounded-md text-[11px] text-charcoal/55 underline">{L("Hiện bản dịch", "Show translation")}</button>)}
    </div>
  );

  const overlay =
    state.phase === "PROP_INTERACTION" && event.interactiveProp ? (
      <InteractiveProp config={event.interactiveProp} eventId={event.id} onConfirm={(sel) => dispatch({ type: "PROP_CONFIRM", selection: sel })} />
    ) : undefined;

  return (
    <div className="flex flex-col gap-3" data-testid="event-player" data-event={event.id} data-phase={state.phase} data-variant={variantIndex} data-fails={state.consecutiveFails}>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={onExit} className={softBtn} data-testid="back-to-map">
          <PixelIcon name="chevrons-left" /> {L("Bản đồ", "Map")}
        </button>
        <span className="font-pixel text-[12px]">HSK {level}</span>
        <span className="text-[12px] text-charcoal/60">·</span>
        <span lang="zh-Hans" className="font-zh text-[14px] font-bold">{found.arc.titleByLang.zh}</span>
        <span className="text-[12px] text-charcoal/60">›</span>
        <span lang="zh-Hans" className="font-zh text-[14px]">{event.titleByLang.zh}</span>
        <span className="truncate text-[12px] text-charcoal/65">{storyTr(event.titleByLang, event.titleByLang.zh)}</span>
        <span className="border-[1.5px] border-charcoal bg-paper px-1.5 font-mono text-[10px]" data-testid="mode-badge">{MODE_LABEL[sc.mode]()}</span>
        <span className="font-mono text-[10px] text-charcoal/55" title={L("Mỗi lần chơi lại, nhân vật nói theo cách khác", "Each replay, the character words it differently")} data-testid="variant-label">
          {L("Lời thoại", "Wording")} {variantIndex + 1}/{event.variants.length}
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          <button type="button" aria-pressed={pinyin} onClick={() => setPinyin((v) => !v)} className={cx(softBtn, pinyin && "bg-lavender")} data-testid="toggle-pinyin">
            Pinyin {pinyin ? "ON" : "OFF"}
          </button>
          {translationsShown && (
            <button type="button" aria-pressed={hint} onClick={() => { setHint((v) => !v); setNpcTr(true); }} className={cx(softBtn, hint && "bg-lavender")} data-testid="toggle-hint">
              {hint ? L("Ẩn gợi ý", "Hide Hint") : L("Hiện gợi ý", "Show Hint")}
            </button>
          )}
        </span>
      </div>

      <PixelStage backgroundId={event.backgroundId} npcId={event.npcId} expression={state.expression} hotspots={event.hotspots} onPick={pick} subtitle={subtitle} overlay={overlay} />

      {sc.vocabChips && (
        <div className="flex flex-wrap items-center gap-1.5" data-testid="vocab-chips">
          <span className="font-mono text-[10.5px] text-charcoal/60">{L("Từ khoá", "Key words")}</span>
          {event.hotspots.map((h) => (
            <button key={h.id} type="button" onClick={() => pick(h)} className="press inline-flex items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-[#FFF0EB] px-1.5 py-0.5 text-[12px]">
              <b lang="zh-Hans" className="font-zh">{h.word}</b>
              <span className="text-[10.5px] text-ruby">{h.pinyin}</span>
            </button>
          ))}
        </div>
      )}

      {state.phase === "PROP_INTERACTION" && (
        <p className="border-[1.5px] border-dashed border-charcoal bg-[#FFF0EB] px-3 py-2 text-[13px]" data-testid="prop-hint">
          ◆ {event.interactiveProp ? storyLabel(event.interactiveProp.promptLabelByLang) : ""}
        </p>
      )}

      {showOptions && (
        <section className="flex flex-col gap-2" aria-label={L("Chọn câu trả lời", "Choose your reply")}>
          <div className="flex items-center gap-2">
            <h2 className="font-pixel text-[12px] tracking-wide">{L("CÂU TRẢ LỜI CỦA BẠN", "YOUR REPLY")}</h2>
            {state.propSelection && (
              <span className="truncate border-[1.5px] border-charcoal bg-paper px-1.5 text-[11px]" data-testid="prop-selection">
                ◆ <span lang="zh-Hans" className="font-zh">{state.propSelection.zh}</span>
              </span>
            )}
            {event.interactiveProp && !done && state.phase !== "EVALUATE_SPEECH" && (
              <button type="button" className={cx(softBtn, "ml-auto h-7")} onClick={() => dispatch({ type: "START", eventId: event.id, variantIndex, hasProp: true, expression: "explaining" })}>
                ◆ {L("Dùng lại", "Use again")}
              </button>
            )}
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            {variant.options.map((o, i) => (
              <OptionCard
                key={o.id}
                o={o}
                index={i}
                eventId={event.id}
                sel={state.propSelection}
                selected={o.id === state.selectedOptionId}
                pinyin={pinyin}
                showTr={translationsShown && (hint || (done && o.id === state.selectedOptionId))}
                showNote={sc.notesBeforeTurn || done}
                level={level}
                disabled={!choosing || recording}
                onChoose={() => dispatch({ type: "CHOOSE", optionId: o.id })}
              />
            ))}
          </div>
        </section>
      )}

      {option && !done && (
        <div className="flex flex-wrap items-center gap-2" data-testid="speak-row">
          <button type="button" onClick={speak} className={cx(primaryBtn, recording && "bg-accent-hover")} data-rec-stop={recording || undefined} data-testid="story-speak">
            {recording ? (
              <>
                <span className="animate-blink">●</span>
                <RecElapsed />
                <PixelMeter />
                {L("Dừng & Chấm", "Stop & Score")}
              </>
            ) : (
              <>
                <PixelIcon name="mic" /> {L("Nói", "Speak")}
              </>
            )}
            <Kbd className="border-cream text-cream">G</Kbd>
          </button>
          <button type="button" onClick={() => void speakWord(spokenZh)} className={softBtn} title={L("Nghe mẫu (Space)", "Hear it (Space)")}>
            ▸ {L("Nghe mẫu", "Hear it")}
          </button>
          <span className="font-mono text-[11px] text-charcoal/60" data-testid="fails">
            {state.consecutiveFails > 0 ? L(`Thử lại ${state.consecutiveFails}/${MAX_FAILS}`, `Retry ${state.consecutiveFails}/${MAX_FAILS}`) : L(`Cần ${PASS_SCORE}+ điểm`, `Need ${PASS_SCORE}+ to pass`)}
          </span>
        </div>
      )}

      {practice && practice.status !== "done" && <SpeakingResultCard practice={practice} onRetry={speak} />}
      {practice && practice.status === "done" && (state.phase === "EVENT_RETRY" || done) && <SpeakingResultCard practice={practice} onRetry={speak} layout="wide" />}

      {state.phase === "EVENT_RETRY" && (
        <p className="border-[1.5px] border-charcoal bg-[#FFF0EB] px-3 py-2 text-[13px]" role="status" data-testid="retry-hint">
          {L(
            `Nhân vật chưa nghe rõ (${state.lastScore} điểm). Xem các từ tô màu ở trên rồi nói lại, hoặc chọn câu khác. Sau ${MAX_FAILS} lần chưa đạt, câu chuyện vẫn tiếp tục.`,
            `They didn't quite catch that (${state.lastScore} pts). Check the coloured words above and say it again, or pick another reply. After ${MAX_FAILS} tries the story moves on anyway.`,
          )}
        </p>
      )}

      {done && (
        <div className="flex flex-wrap items-center gap-2 border-[1.5px] border-charcoal bg-paper px-3 py-2 shadow-[3px_3px_0_#37343A]" data-testid="event-done" data-needs-practice={state.needsPractice || undefined}>
          <span className="font-pixel text-[13px]">{state.needsPractice ? "△" : "★"}</span>
          <span className="text-[13px]">
            {state.needsPractice
              ? L("Câu này đã vào LUYỆN NÓI với nhãn Cần luyện thêm.", "This line went to SPEAKING review, tagged Needs Practice.")
              : L(`Xuất sắc! ${state.lastScore} điểm · +10 XP câu chuyện`, `Well done! ${state.lastScore} pts · +10 story XP`)}
          </span>
          {option && !option.isOptimal && !state.needsPractice && (
            <span className="text-[12px] text-charcoal/70" data-testid="optimal-tip">
              {L("Cách tự nhiên hơn:", "More natural:")}{" "}
              <span lang="zh-Hans" className="font-zh">{optionChinese(variant.options.find((o) => o.isOptimal) ?? option, state.propSelection)}</span>
            </span>
          )}
          <button type="button" onClick={goNext} className={cx(primaryBtn, "ml-auto h-9")} data-testid="next-event">
            {next && nextOpen ? L("Cảnh tiếp →", "Next Event →") : L("Về bản đồ", "Back to map")}
            <Kbd className="border-cream text-cream">D</Kbd>
          </button>
        </div>
      )}
      {progress.needsPractice[event.id] && !done && (
        <p className="text-[11.5px] text-charcoal/60">△ {L("Lần trước bạn chưa đạt cảnh này. Thử lại nhé!", "Last time this one went to review. Have another go!")}</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ pane */

export function StoryView() {
  const levels = useMemo(() => haidilaoCampaign(), []);
  const hydrate = useStoryProgress((s) => s.hydrate);
  const progress = useStoryProgress((s) => s.progress);
  const hydrated = useStoryProgress((s) => s.hydrated);
  const loadSaved = useSaved((s) => s.load);
  useEffect(() => {
    hydrate();
    void loadSaved();
  }, [hydrate, loadSaved]);
  const [selected, setSelected] = useState<HskStage>(1);
  const [playing, setPlaying] = useState<{ event: StoryEvent; n: number } | null>(null);
  // Open on the highest unlocked level once progress is known.
  const picked = useRef(false);
  useEffect(() => {
    if (!hydrated || picked.current) return;
    picked.current = true;
    const open = levels.filter((l) => isLevelUnlocked(levels, l.level, progress) && !levelStats(l, progress).complete);
    setSelected((open[0] ?? levels.filter((l) => isLevelUnlocked(levels, l.level, progress)).pop() ?? levels[0]).level);
  }, [hydrated, levels, progress]);
  const level = levels.find((l) => l.level === selected)!;
  const play = useCallback((e: StoryEvent) => {
    const f = findEvent(e.id);
    if (f) setSelected(f.level.level);
    setPlaying((p) => ({ event: e, n: (p?.n ?? 0) + 1 }));
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="mx-auto flex max-w-[1100px] flex-col gap-3" data-testid="story-pane">
      <div className="flex flex-wrap items-center gap-2 border-b-[1.5px] border-charcoal pb-2">
        <h1 className="flex shrink-0 items-center gap-2 font-pixel text-lg tracking-wide" data-testid="pane-title">
          <SectionIcon section="story" />
          {L("CỐT TRUYỆN", "STORY")}
        </h1>
        <span lang="zh-Hans" className="font-zh text-[15px] font-bold text-[var(--brand-strong,#FF3737)]">《{CAMPAIGN_TITLE.zh}》</span>
        <span className="text-[12.5px] text-charcoal/65">{storyLabel(CAMPAIGN_TITLE as unknown as Record<string, string>)}</span>
      </div>
      {playing ? (
        <EventPlayer key={`${playing.event.id}:${playing.n}`} levels={levels} event={playing.event} onExit={() => setPlaying(null)} onPlay={play} />
      ) : (
        <>
          <LevelMap levels={levels} selected={selected} onSelect={setSelected} />
          <ArcList levels={levels} level={level} onPlay={play} />
          <p className="text-[11.5px] text-charcoal/55">
            {L(
              "Thế giới vẫn là một nhà hàng Haidilao thật; ngôn ngữ, tình huống xã hội và trách nhiệm của bạn tăng dần theo cấp. Di chuột lên đồ vật trong cảnh để xem từ, bấm để tra từ điển.",
              "The world stays one real Haidilao restaurant; the language, the social stakes and your responsibilities grow with each level. Hover objects in the scene to see the word, click to open the dictionary.",
            )}
          </p>
        </>
      )}
    </div>
  );
}
