"use client";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { L } from "@/i18n/messages";
import { findStoryEvent } from "@/data/stories";
import { NPC_WORD } from "@/data/story/scenes";
import { awardBonusLocally } from "@/lib/xp/local-ledger";
import { useProgress } from "@/lib/state/progress";
import { usePopover } from "@/lib/state/popover";
import { usePracticeFocus } from "@/lib/state/practice-focus";
import { targetFor, useRecorder } from "@/lib/state/recorder";
import { useSpeaking } from "@/lib/state/speaking";
import { speakWord } from "@/lib/services/speak-word";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { choicesFor } from "@/lib/story/choiceValidator";
import { storySentence, STORY_SOURCE, toggleStorySnippet, useStoryProgress } from "@/lib/story/progressStore";
import { captureStoryScene } from "@/lib/story/sceneShot";
import { playSfx, startSoundscape, stopSoundscape } from "@/lib/story/soundscapeEngine";
import {
  AUTO_ADVANCE_LINE,
  eventAfter,
  fillTemplate,
  initialEventState,
  isLevelUnlocked,
  MAX_FAILS,
  optionChinese,
  PASS_SCORE,
  scaffoldingFor,
  SLOT_FALLBACK,
  slotValues,
  SLOW_RATE,
  storyReducer,
  variantIndexFor,
  wrongLineFor,
} from "@/lib/story/storyEngine";
import { storyLabel, storyTr, useStoryTrVersion } from "@/lib/story/storyText";
import { prefetchNpcLines, speakNpcLine, stopNpc, useNpcVoice } from "@/lib/story/ttsEngine";
import type { PlayerChoiceOption, PropSelection, SceneHotspot, StoryChoice, StoryEvent, StoryLevel } from "@/types/story";
import { SpeakingResultCard } from "../speaking/SpeakingResultCard";
import { PixelMeter, RecElapsed } from "../speaking/RecordingTimer";
import { DictionaryPanel } from "../sentence/DictionaryPanel";
import { PixelIcon } from "../ui/PixelIcon";
import { cx, Kbd } from "../ui/primitives";
import { InteractiveProp } from "./InteractiveProps";
import { ScenarioStage } from "./ScenarioStage";
import { AudioPopover, HeartButton, IconPill, pill, primaryPill, RubyLine, softCard } from "./storyUi";

/*
 * One scene, played in a locked 100dvh frame (never scrolls):
 *   top bar (48px)      ← Back · Chặng n · Cảnh i/k · 拼 / 译 / 📖 / 🎵
 *   middle (flex-1)     the scene (16:9, scaled to fit) or the prop, then the NPC dialogue card
 *   bottom dock         2–4 reply cards (≥1 right, ≥1 wrong) + a fixed-height feedback bar
 */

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
  const runtime = storyTr({}, chinese, ws);
  return runtime ?? fillTemplate(o.translationsByLang.en, slotValues(sel, "en"), SLOT_FALLBACK.en);
}

function ChoiceCard({
  o,
  index,
  eventId,
  sel,
  selected,
  wrong,
  pinyin,
  showTr,
  showNote,
  level,
  disabled,
  onChoose,
}: {
  o: StoryChoice;
  index: number;
  eventId: string;
  sel: PropSelection | null;
  selected: boolean;
  wrong: boolean;
  pinyin: boolean;
  showTr: boolean;
  showNote: boolean;
  level: StoryLevel["level"];
  disabled: boolean;
  onChoose(): void;
}) {
  useStoryTrVersion();
  const [noteOpen, setNoteOpen] = useState(false);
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
      data-correct={o.isCorrect || undefined}
      data-selected={selected || undefined}
      data-wrong={wrong || undefined}
      className={cx(
        "flex min-w-0 cursor-pointer items-start gap-2.5 rounded-[14px] border px-3 py-2 text-left transition-colors",
        selected
          ? "border-[#E9A27B] bg-[#FFF1E6] shadow-[0_6px_18px_-8px_rgba(215,40,47,0.45)]"
          : wrong
            ? "border-[rgba(43,36,56,0.08)] bg-[#F4EFEA] text-charcoal/55"
            : "border-[rgba(43,36,56,0.1)] bg-[#FFFDF9] hover:bg-[#FFF6EE]",
        disabled && !selected && "cursor-default opacity-70",
      )}
    >
      <span className={cx("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[12px] font-bold", selected ? "bg-[#D7282F] text-white" : wrong ? "bg-[#E2D9D1] text-charcoal/60" : "bg-[#F1E7DE] text-charcoal/70")}>
        {wrong ? "✗" : String.fromCharCode(65 + index)}
      </span>
      <div className="min-w-0 flex-1">
        <RubyLine sentence={sentence} pinyin={pinyin} size="sm" testId="option-chinese" lookup={selected || Boolean(disabled)} />
        {showTr && tr && <p className="whitespace-normal break-words font-vi text-[13px] leading-relaxed text-[#5A534E]" data-testid="option-translation">{tr}</p>}
        {showNote && note && noteOpen && <p className="mt-1 whitespace-normal break-words border-l-2 border-[#F3B08A] pl-2 text-[12.5px] leading-relaxed text-charcoal/75" data-testid="option-note">{note}</p>}
      </div>
      <span className="flex shrink-0 flex-col items-end gap-1">
        {showNote && note && (
          <button type="button" className={cx(pill, "h-7 px-2 text-[12px]")} aria-label={L("Mẹo dùng câu", "Usage tip")} aria-expanded={noteOpen} onClick={(e) => { e.stopPropagation(); setNoteOpen((v) => !v); }}>
            💡
          </button>
        )}
        {selected && <HeartButton sentence={sentence} level={level} testId="save-option" compact />}
      </span>
    </div>
  );
}

export function StoryPlayer({ levels, event, onExit, onPlay }: { levels: StoryLevel[]; event: StoryEvent; onExit(): void; onPlay(e: StoryEvent): void }) {
  const found = findStoryEvent(event.id)!;
  const level = found.level.level;
  const sc = scaffoldingFor(level);
  const complete = useStoryProgress((s) => s.complete);
  const setLast = useStoryProgress((s) => s.setLast);
  const [variantIndex] = useState(() => variantIndexFor(event, useStoryProgress.getState().progress));
  const variant = event.variants[variantIndex];
  const choices = useMemo(() => choicesFor(event, variant, levels), [event, variant, levels]);
  const [state, dispatch] = useReducer(storyReducer, undefined, () => initialEventState(event.id, variantIndex, Boolean(event.interactiveProp), event.introExpression));
  const [pinyin, setPinyin] = useState(sc.pinyin);
  const [showTr, setShowTr] = useState(sc.optionTranslations);
  const [npcTr, setNpcTr] = useState(sc.mode !== "immersion");
  const [dict, setDict] = useState(false);
  const [details, setDetails] = useState(false);
  const dictTarget = usePopover((s) => s.target);
  const closeDict = usePopover((s) => s.close);
  const ws = activeWorkspace();
  const translationsShown = ws !== "zh";

  const option = choices.find((o) => o.id === state.selectedOptionId) ?? null;
  const spokenZh = option ? optionChinese(option, state.propSelection) : "";
  const spokenTr = option ? optionTranslation(option, state.propSelection, spokenZh) : null;
  const spokenSentence = useMemo(() => (option ? storySentence(`${event.id}:${option.id}:${spokenZh}`, spokenZh, spokenTr) : null), [event.id, option, spokenZh, spokenTr]);
  const target = useMemo(() => (spokenSentence ? targetFor(spokenSentence) : null), [spokenSentence]);

  const wrongLine = wrongLineFor(state);
  const npcLine =
    state.npcSays === "success"
      ? variant.npcFollowUpSuccess
      : state.npcSays === "confused"
        ? variant.npcFollowUpConfused
        : state.npcSays === "auto_advance"
          ? { chinese: AUTO_ADVANCE_LINE.chinese, pinyin: "", translationsByLang: { en: AUTO_ADVANCE_LINE.en, vi: AUTO_ADVANCE_LINE.vi } }
          : state.npcSays === "wrong"
            ? { chinese: wrongLine.chinese, pinyin: "", translationsByLang: { en: wrongLine.en, vi: wrongLine.vi } }
            : variant.npcLine;
  const npc = useLineSentence(`${event.id}:npc:${state.npcSays}:${variantIndex}:${state.wrongPicks.length}`, npcLine.chinese, npcLine.translationsByLang);

  // The NPC speaks whenever its line changes; the intro hands over to the learner when it ends.
  const sayNpc = useCallback((slow = false) => speakNpcLine(npcLine.chinese, event.npcId, slow ? SLOW_RATE : sc.npcRate), [npcLine.chinese, event.npcId, sc.npcRate]);
  useEffect(() => {
    let alive = true;
    const intro = state.phase === "INTRO_NPC_SPEAKS";
    const timer = intro ? setTimeout(() => alive && dispatch({ type: "NPC_DONE" }), 7000) : null;
    void sayNpc().then(() => {
      if (alive && intro) dispatch({ type: "NPC_DONE" });
    });
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [npcLine.chinese]);
  useEffect(() => {
    prefetchNpcLines([variant.npcFollowUpSuccess.chinese, variant.npcFollowUpConfused.chinese], event.npcId, sc.npcRate);
  }, [variant, event.npcId, sc.npcRate]);
  useEffect(() => {
    startSoundscape();
    return () => {
      stopNpc();
      stopSoundscape();
    };
  }, []);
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
      const score = practice.result.overallScore;
      playSfx(score >= PASS_SCORE ? "correct" : "wrong");
      dispatch({ type: "SCORED", score });
    } else if (practice.status === "noisy" || practice.status === "error") {
      handledAt.current = practice.at;
      dispatch({ type: "UNSCORED" });
    }
  }, [practice]);
  useEffect(() => {
    if (recError && !recording) dispatch({ type: "UNSCORED" });
  }, [recError, recording]);

  // Scene finished: record progress (+ Needs Practice), a one-off story XP bonus, a service chime.
  const recorded = useRef(false);
  useEffect(() => {
    if (!state.completed || recorded.current) return;
    recorded.current = true;
    setTimeout(() => playSfx("chime"), 450);
    complete(event.id, state.lastScore, state.needsPractice);
    if (state.needsPractice && spokenSentence) void captureStoryScene().then((frame) => toggleStorySnippet(spokenSentence, level, { needsPractice: true, forceOn: true, frame }));
    if (!state.needsPractice)
      void awardBonusLocally("quest", 10, `story:${event.id}`, { once: true })
        .then(({ awarded, stats }) => {
          if (awarded) useProgress.getState().apply(stats, [{ source: "quest", xp: 10 }]);
        })
        .catch(() => undefined);
  }, [state.completed, state.lastScore, state.needsPractice, event.id, complete, spokenSentence, level]);

  const next = eventAfter(levels, event.id);
  const nextOpen = next ? isLevelUnlocked(levels, findStoryEvent(next.id)!.level.level, useStoryProgress.getState().progress) : false;
  const goNext = useCallback(() => {
    if (next && nextOpen) onPlay(next);
    else onExit();
  }, [next, nextOpen, onPlay, onExit]);

  const speak = useCallback(() => {
    if (!target) return;
    stopNpc();
    void useRecorder.getState().toggle(target);
  }, [target]);

  const choose = (o: StoryChoice) => {
    if (o.isCorrect) {
      playSfx("clink");
      dispatch({ type: "CHOOSE", optionId: o.id });
    } else {
      playSfx("wrong");
      dispatch({ type: "WRONG_CHOICE", optionId: o.id });
    }
  };

  // Keyboard: G speak, R replay the NPC, Space hear the chosen line, D next scene.
  useEffect(() => {
    const canSpeak = state.phase === "PLAYER_SPEAKS" || state.phase === "EVENT_RETRY" || state.phase === "EVALUATE_SPEECH";
    usePracticeFocus.getState().focus(canSpeak ? target : null, {
      onRepeat: () => void sayNpc(),
      onPlay: spokenZh ? () => void speakWord(spokenZh) : undefined,
      onNext: state.completed ? goNext : undefined,
    });
    return () => usePracticeFocus.getState().clear();
  }, [target, state.phase, state.completed, sayNpc, spokenZh, goNext]);

  // Lock the page behind the full-screen scene.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const choosing = state.phase === "PLAYER_CHOOSES_RESPONSE" || state.phase === "PLAYER_SPEAKS" || state.phase === "EVENT_RETRY";
  const showChoices = state.phase !== "INTRO_NPC_SPEAKS" && state.phase !== "PROP_INTERACTION";
  const done = state.completed;
  const inProp = state.phase === "PROP_INTERACTION" && event.interactiveProp;
  const npcSpeaking = useNpcVoice((s) => s.speaking);

  const pick = (h: SceneHotspot) => {
    const s = storySentence(`hotspot:${h.word}`, h.word, null);
    const token = { ...s.tokens[0], text: h.word, start: 0, end: h.word.length, isHan: true, pinyin: s.tokens.flatMap((t) => t.pinyin), hsk: (Math.min(h.hskLevel, 7) as 1 | 2 | 3 | 4 | 5 | 6 | 7) };
    usePopover.getState().open({ sentence: { ...s, tokens: [token] }, token, tokenIndex: 0, sourceTitle: STORY_SOURCE });
  };

  const optimal = choices.find((o) => o.isOptimal && o.isCorrect);
  const arcEvents = found.arc.events;

  /* ------------------------------------------------------------ feedback bar */
  let feedback: React.ReactNode;
  if (state.phase === "INTRO_NPC_SPEAKS")
    feedback = (
      <>
        <span className="min-w-0 flex-1 truncate-none text-[13px] text-charcoal/65">{L(`${NPC_WORD[event.npcId].name} đang nói…`, `${NPC_WORD[event.npcId].name} is speaking…`)}</span>
        <button type="button" className={cx(pill, "h-9")} onClick={() => { stopNpc(); dispatch({ type: "NPC_DONE" }); }} data-testid="skip-intro">
          {L("Bỏ qua", "Skip")} ›
        </button>
      </>
    );
  else if (inProp)
    feedback = <span className="min-w-0 flex-1 text-[13px] leading-snug text-charcoal/70" data-testid="prop-hint">◆ {storyLabel(event.interactiveProp!.promptLabelByLang)}</span>;
  else if (done)
    feedback = (
      <>
        <span className="min-w-0 flex-1 text-[13.5px] leading-snug" data-testid="event-done" data-needs-practice={state.needsPractice || undefined}>
          {state.needsPractice
            ? `△ ${L("Câu này đã vào LUYỆN NÓI với nhãn Cần luyện thêm.", "This line went to SPEAKING review, tagged Needs Practice.")}`
            : `★ ${L(`Xuất sắc! ${state.lastScore} điểm · +10 XP câu chuyện`, `Well done! ${state.lastScore} pts · +10 story XP`)}`}
        </span>
        {practice?.status === "done" && (
          <button type="button" className={cx(pill, "h-9 max-sm:hidden")} onClick={() => setDetails(true)} data-testid="score-details">
            {L("Chi tiết", "Details")}
          </button>
        )}
        <button type="button" onClick={goNext} className={cx(primaryPill, "h-10")} data-testid="next-event">
          {next && nextOpen ? L("Tiếp tục →", "Continue →") : L("Về bản đồ", "Back to map")}
          <Kbd className="border-white/60 text-white max-sm:hidden">D</Kbd>
        </button>
      </>
    );
  else if (option)
    feedback = (
      <>
        <button type="button" onClick={speak} className={cx(primaryPill, "h-10")} data-rec-stop={recording || undefined} data-testid="story-speak">
          {recording ? (
            <>
              <span className="animate-blink">●</span>
              <RecElapsed />
              <PixelMeter />
              {L("Dừng & Chấm", "Stop & Score")}
            </>
          ) : (
            <>
              <PixelIcon name="mic" /> {state.phase === "EVENT_RETRY" ? L("Nói lại", "Say it again") : L("Nói", "Speak")}
            </>
          )}
          <Kbd className="border-white/60 text-white max-sm:hidden">G</Kbd>
        </button>
        <button type="button" onClick={() => void speakWord(spokenZh)} className={cx(pill, "h-10")} title={L("Nghe mẫu (Space)", "Hear it (Space)")} data-testid="hear-it">
          ▸ <span className="max-sm:hidden">{L("Nghe mẫu", "Hear it")}</span>
        </button>
        <span className="min-w-0 flex-1 text-right font-mono text-[12px] leading-tight text-charcoal/60" data-testid="fails">
          {state.phase === "EVENT_RETRY" && state.lastScore != null ? `${state.lastScore}/100 · ` : ""}
          {state.consecutiveFails > 0 ? L(`Thử lại ${state.consecutiveFails}/${MAX_FAILS}`, `Retry ${state.consecutiveFails}/${MAX_FAILS}`) : L(`Cần ${PASS_SCORE}+ điểm`, `Need ${PASS_SCORE}+ to pass`)}
        </span>
        {practice?.status === "done" && state.phase === "EVENT_RETRY" && (
          <button type="button" className={cx(pill, "h-9 max-sm:hidden")} onClick={() => setDetails(true)} data-testid="score-details">
            {L("Chi tiết", "Details")}
          </button>
        )}
      </>
    );
  else
    feedback =
      state.npcSays === "wrong" ? (
        <span className="min-w-0 flex-1 text-[13.5px] leading-snug text-[#A6402F]" role="status" data-testid="wrong-feedback">
          ✗ {L("Câu này chưa hợp với tình huống. Chọn câu khác nhé.", "That reply doesn't fit this moment. Try another one.")}
        </span>
      ) : (
        <span className="min-w-0 flex-1 text-[13.5px] text-charcoal/65">{L("Chọn câu trả lời phù hợp", "Choose the reply that fits")}</span>
      );

  const dictOpen = dict || Boolean(dictTarget);

  return (
    <div
      className="fixed inset-0 z-[45] flex h-[100dvh] w-screen flex-col overflow-hidden bg-[linear-gradient(180deg,#FBF4EC_0%,#F5EADF_100%)]"
      data-testid="event-player"
      data-event={event.id}
      data-phase={state.phase}
      data-variant={variantIndex}
      data-fails={state.consecutiveFails}
      role="dialog"
      aria-label={storyTr(event.titleByLang, event.titleByLang.zh) ?? event.titleByLang.zh}
    >
      {/* Top bar */}
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-[rgba(43,36,56,0.08)] bg-[#FFFDF9]/90 px-2 sm:px-3">
        <button type="button" onClick={onExit} className={cx(pill, "h-9 px-3")} data-testid="back-to-map" aria-label={L("Quay lại", "Back")}>
          ← <span className="max-sm:hidden">{L("Quay lại", "Back")}</span>
        </button>
        <div className="flex min-w-0 flex-1 items-baseline gap-2 overflow-hidden">
          <span className="shrink-0 font-mono text-[12px] text-charcoal/60" data-testid="scene-indicator">
            {L("Chặng", "Arc")} {found.arc.order} · {L("Cảnh", "Scene")} {event.order}/{arcEvents.length}
          </span>
          <span lang="zh-Hans" className="min-w-0 truncate font-zh text-[14px] font-bold text-[#2B2438] max-sm:hidden">{event.titleByLang.zh}</span>
          <span className="font-mono text-[10.5px] text-charcoal/45 max-md:hidden" title={L("Mỗi lần chơi lại, nhân vật nói theo cách khác", "Each replay, the character words it differently")} data-testid="variant-label">
            {L("Lời thoại", "Wording")} {variantIndex + 1}/{event.variants.length}
          </span>
        </div>
        <IconPill label={pinyin ? L("Ẩn pinyin", "Hide pinyin") : L("Hiện pinyin", "Show pinyin")} active={pinyin} onClick={() => setPinyin((v) => !v)} testId="toggle-pinyin">
          <span lang="zh-Hans" className="font-zh">拼</span>
        </IconPill>
        {translationsShown && (
          <IconPill
            label={showTr ? L("Ẩn bản dịch", "Hide translation") : L("Hiện bản dịch", "Show translation")}
            active={showTr}
            onClick={() => {
              setShowTr((v) => !v);
              setNpcTr(true);
            }}
            testId="toggle-hint"
          >
            <span lang="zh-Hans" className="font-zh">译</span>
          </IconPill>
        )}
        <IconPill label={L("Từ điển", "Dictionary")} active={dictOpen} onClick={() => (dictOpen ? (setDict(false), closeDict()) : setDict(true))} testId="toggle-dictionary">
          <span aria-hidden>📖</span>
        </IconPill>
        <AudioPopover />
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {/* Middle: stage (or prop) + NPC dialogue card */}
          <div className="flex min-h-0 flex-1 flex-col gap-2 px-2 pt-2 sm:px-4 sm:pt-3">
            <div className="relative min-h-[18dvh] flex-1 [container-type:size]">
              {inProp ? (
                <div className="absolute inset-0 flex justify-center">
                  <InteractiveProp config={event.interactiveProp!} eventId={event.id} onConfirm={(sel) => { playSfx("clink"); dispatch({ type: "PROP_CONFIRM", selection: sel }); }} />
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="aspect-video w-[min(100cqw,calc(100cqh*16/9))] overflow-hidden shadow-[0_12px_32px_-12px_rgba(43,26,18,0.45)]">
                    <ScenarioStage backgroundId={event.backgroundId} npcId={event.npcId} expression={state.expression} intro={state.phase === "INTRO_NPC_SPEAKS"} hotspots={event.hotspots} onPick={pick} />
                  </div>
                </div>
              )}
            </div>

            <section className={cx(softCard, "mx-auto w-full max-w-3xl shrink-0 px-3 py-2 sm:px-4")} data-testid="npc-subtitle" data-says={state.npcSays}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span lang="zh-Hans" className="bg-[#D7282F] px-2 py-0.5 font-zh text-[12px] font-bold text-white">
                  {NPC_WORD[event.npcId].name}
                </span>
                <span className="text-[12px] text-charcoal/55">{storyTr({ en: NPC_WORD[event.npcId].en, vi: NPC_WORD[event.npcId].vi }, NPC_WORD[event.npcId].word)}</span>
                {npcSpeaking && <span className="text-[12px] text-[#D7282F]" aria-hidden>●</span>}
                <span className="ml-auto flex items-center gap-1.5">
                  <button type="button" onClick={() => void sayNpc()} className={cx(pill, "h-8 px-2.5")} title={L("Nghe lại (R)", "Replay (R)")} data-testid="npc-repeat">
                    🔊 <span className="max-sm:hidden">{L("Nghe lại", "Replay")}</span>
                  </button>
                  <button type="button" onClick={() => void sayNpc(true)} className={cx(pill, "h-8 px-2.5")} title={L("Nghe chậm 0.75×", "Slow 0.75×")} data-testid="npc-slow">
                    🐢 <span className="max-sm:hidden">0.75×</span>
                  </button>
                  <HeartButton sentence={npc.sentence} level={level} testId="save-npc" compact />
                </span>
              </div>
              <div className="mt-0.5">
                <RubyLine sentence={npc.sentence} pinyin={pinyin} size="lg" testId="npc-chinese" />
              </div>
              {translationsShown && npc.translation && (npcTr ? (
                <p className="whitespace-normal break-words font-vi text-[13.5px] leading-relaxed text-[#5A534E]" data-testid="npc-translation">{npc.translation}</p>
              ) : (
                <button type="button" onClick={() => setNpcTr(true)} className="press rounded-sm text-[12px] text-charcoal/55 underline">
                  {L("Hiện bản dịch", "Show translation")}
                </button>
              ))}
              {done && option && !option.isOptimal && optimal && !state.needsPractice && (
                <p className="mt-1 whitespace-normal break-words text-[12.5px] leading-relaxed text-charcoal/70" data-testid="optimal-tip">
                  {L("Cách tự nhiên hơn:", "More natural:")} <span lang="zh-Hans" className="font-zh">{optionChinese(optimal, state.propSelection)}</span>
                </p>
              )}
            </section>
          </div>

          {/* Bottom dock: choices + fixed-height feedback bar */}
          <div className="shrink-0 pb-[max(12px,env(safe-area-inset-bottom))] pt-2">
            {showChoices && (
              <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-2 px-3 sm:grid-cols-2 sm:px-4" aria-label={L("Chọn câu trả lời", "Choose your reply")} data-testid="choice-dock">
                {choices.map((o, i) => (
                  <ChoiceCard
                    key={o.id}
                    o={o}
                    index={i}
                    eventId={event.id}
                    sel={state.propSelection}
                    selected={o.id === state.selectedOptionId}
                    wrong={state.wrongPicks.includes(o.id)}
                    pinyin={pinyin}
                    showTr={translationsShown && (showTr || (done && o.id === state.selectedOptionId))}
                    showNote={sc.notesBeforeTurn || done}
                    level={level}
                    disabled={!choosing || recording || state.wrongPicks.includes(o.id)}
                    onChoose={() => choose(o)}
                  />
                ))}
              </div>
            )}
            <div className="mx-auto mt-2 flex h-12 w-full max-w-2xl items-center gap-2 px-3 sm:px-4" data-testid="feedback-bar">
              {feedback}
            </div>
          </div>
        </div>

        {dictOpen && (
          <aside className="flex w-[272px] shrink-0 flex-col border-l border-[rgba(43,36,56,0.08)] bg-[#FFFDF9] max-lg:absolute max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:h-[55dvh] max-lg:w-full max-lg:border-l-0 max-lg:border-t max-lg:shadow-[0_-12px_32px_-12px_rgba(43,36,56,0.35)]" aria-label={L("Từ điển", "Dictionary")} data-testid="story-dictionary">
            <div className="flex h-10 shrink-0 items-center justify-between border-b border-[rgba(43,36,56,0.08)] px-3">
              <span className="text-[13px] font-bold">📖 {L("Từ điển", "Dictionary")}</span>
              <button type="button" className={cx(pill, "h-7 px-2")} aria-label={L("Đóng", "Close")} onClick={() => { setDict(false); closeDict(); }}>
                ✕
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <DictionaryPanel />
            </div>
          </aside>
        )}
      </div>

      {details && practice && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#2B1A12]/30 p-3 sm:items-center" onClick={() => setDetails(false)} role="presentation">
          <div className={cx(softCard, "max-h-[80dvh] w-full max-w-xl overflow-y-auto p-3")} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={L("Chi tiết", "Details")}>
            <SpeakingResultCard practice={practice} onRetry={() => { setDetails(false); speak(); }} layout="wide" />
          </div>
        </div>
      )}
    </div>
  );
}
