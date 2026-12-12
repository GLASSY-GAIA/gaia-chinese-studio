"use client";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { L } from "@/i18n/messages";
import { findStoryEvent } from "@/data/stories";
import { menuById } from "@/data/story/menu";
import { NPC_BOUNDS, NPC_WORD } from "@/data/story/scenes";
import { awardBonusLocally } from "@/lib/xp/local-ledger";
import { useProgress } from "@/lib/state/progress";
import { usePopover } from "@/lib/state/popover";
import { usePracticeFocus } from "@/lib/state/practice-focus";
import { targetFor, useRecorder } from "@/lib/state/recorder";
import { useSpeaking } from "@/lib/state/speaking";
import { useWordAutoPlay } from "@/lib/state/wordAutoplay";
import { speakWord } from "@/lib/services/speak-word";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { choicesFor } from "@/lib/story/choiceValidator";
import { setActiveStory, storySentence, storySource, toggleStorySnippet, useStoryProgress } from "@/lib/story/progressStore";
import { captureStoryScene } from "@/lib/story/sceneShot";
import { playSfx, prefetchSceneSound, startSoundscape, stopSoundscape } from "@/lib/story/soundscapeEngine";
import { sceneSoundFor } from "@/lib/story/sceneAmbience";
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
  storyReducer,
  wrongLineFor,
} from "@/lib/story/storyEngine";
import { eventFeedback } from "@/lib/story/eventFeedback";
import type { Earned } from "@/lib/story/rewards";
import { emptyMemory, fillLine, optionIndex, recallLineFor } from "@/lib/story/scenarioMemory";
import { npcReplyFor, playCountFor, recordPlay, registerLabel, replayBadgeText, replayVariant } from "@/lib/story/replayParaphraseEngine";
import { storyLabel, storyTr, useStoryTrVersion } from "@/lib/story/storyText";
import { clerkNpc, prefetchNpcLines, prefetchNpcSpeeds, speakNpcLine, speakProduct, stopNpc, useNpcVoice } from "@/lib/story/ttsEngine";
import { npcLinesAhead, openingLine } from "@/lib/story/npcPrefetch";
import { NPC_SPEEDS, speedLabel, useNpcSpeed, type NpcSpeed } from "@/lib/story/npcSpeed";
import { DIMENSION_LABEL, facetsFor, feedbackFor } from "@/lib/story/feedbackEngine";
import { DRINKS, LUCKIN_PROPS, LUCKIN_ZONES, LUCKIN_GLOSSARY, isLuckinZoneId, orderCodesIn, pct } from "@/data/stories/luckin/catalog";

const DRINK_CATEGORY: Record<string, CoffeeProfile["favoriteCategory"]> = Object.fromEntries(DRINKS.map((d) => [d.id, d.category]));
import { LuckinOrderSimulator } from "./LuckinOrderSimulator";
import { MixueOrderSimulator } from "./MixueOrderSimulator";
import { MixueStage, SnowKingCard } from "./MixueStage";
import { MIXUE_ZONES } from "@/data/stories/mixue/catalog";
import { toPinyin } from "@/data/story/author";
import { itemById } from "@/data/stories/meiyijiaStory";
import { productById, seasonOf, type MarketProduct, type Season } from "@/data/stories/guangzhou/zones";
import { jinGloss, jinLabel, priceFor, weightAccuracy } from "@/lib/story/jin";
import { speakCantonese } from "@/lib/story/cantonese";
import type { CoffeeProfile, LuckinZoneId, MixueProfile, MixueZoneId, MarketZoneId, MeiyijiaZoneId, PlayerChoiceOption, WalkZoneId, PropSelection, SceneHotspot, StoryChoice, StoryEvent, StoryLevel } from "@/types/story";
import { SpeakingResultCard } from "../speaking/SpeakingResultCard";
import { StatusLegend } from "../speaking/StatusLegend";
import type { WordStatus } from "@/lib/providers/assessment/types";
import { PixelMeter, RecElapsed } from "../speaking/RecordingTimer";
import { DictionaryPanel } from "../sentence/DictionaryPanel";
import { PixelIcon } from "../ui/PixelIcon";
import { cx, Kbd, TitleBar, WindowCard } from "../ui/primitives";
import { InteractiveProp } from "./InteractiveProps";
import { ServiceBadge, ZoneExplorer } from "./ZoneExplorer";
import { ScenarioStage } from "./ScenarioStage";
import { itemForHotspot, MeiyijiaStage, ServiceBadges, useClerkId, zoneHotspots } from "./MeiyijiaStage";
import { StoreExploreOverlay } from "./StoreExploreOverlay";
import { GuangzhouMarketStage, marketZoneHotspots, productForHotspot } from "./GuangzhouMarketStage";
import { PkuRentalStage } from "./PkuRentalStage";
import { RetailCareerStage } from "./RetailCareerStage";
import { forNpc } from "@/lib/story/clarify";
import { MetroDidiStage } from "./MetroDidiStage";
import { SichuanFoodStage } from "./SichuanFoodStage";
import { LivestreamShoppingStage } from "./LivestreamShoppingStage";
import { saveApartmentState } from "@/data/stories/livestream/world";
import { GuangdongFactoryStage } from "./GuangdongFactoryStage";
import { saveSourcingState } from "@/data/stories/guangdong/world";
import { RetailCareerSimulator } from "./RetailCareerSimulator";
import { JinScaleVisualizer } from "./JinScaleVisualizer";
import { MarketExploreOverlay } from "./MarketExploreOverlay";
import { AudioPopover, HeartButton, IconPill, overlayCard, pill, pillBase, pillIdle, pillWarm, primaryPill, RubyLine, softCard } from "./storyUi";
import { BackToDialogue, zoneChipClass } from "./ExplorePanel";
import { gloss, GlossLayer, readShowTranslation, writeShowTranslation } from "./Gloss";

/*
 * One scene, full screen (100dvh, never scrolls). The illustrated scene and NPC fill the top part
 * like a cover image, with only the dialogue (and the HUD / an in-scene prop) floating over it:
 *   HUD          ← · arc/scene · service badge · 🗺️ / 拼 / 译 / 📖 / 🎵
 *   middle       empty (clicks reach the scene), or the tablet / sauce bar / kiosk / bill
 *   dialogue     NPC line, soft corners, 80% opaque
 * Below the scene, a solid dock: 2–4 replies (≥1 right, ≥1 wrong) and a fixed-height feedback bar,
 * or the 🗺️ area explorer. The dictionary opens beside the scene (below it on phones).
 */

const NO_ZONES: string[] = [];
/** 拼 · 译 when on: soft brand fill, bold, 2px ink shadow. */
const TOGGLE_ON = "bg-[var(--brand-soft)] font-bold text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)]";

/** 瑞幸: every prop of an environment as a hotspot (the 🗺️ branch walk). */
function luckinZoneHotspots(zone: LuckinZoneId): SceneHotspot[] {
  return LUCKIN_PROPS[zone].map((p) => {
    const g = LUCKIN_GLOSSARY[p.word];
    return { id: `${zone}-walk-${p.slot}`, word: p.word, pinyin: g?.[3] ?? toPinyin(p.word), glossByLang: { en: g?.[0] ?? "", vi: g?.[1] ?? "" }, hskLevel: g?.[2] ?? 3, bounds: pct(p.rect) };
  });
}

function findDrinkCategory(id: string): CoffeeProfile["favoriteCategory"] {
  const cat = DRINK_CATEGORY[id];
  return cat ?? null;
}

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
  marks,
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
  /** After speaking: token start → how well that word was pronounced (coloured underlines). */
  marks?: ReadonlyMap<number, WordStatus> | null;
  onChoose(): void;
}) {
  useStoryTrVersion();
  const [noteOpen, setNoteOpen] = useState(false);
  const chinese = optionChinese(o, sel);
  const tr = optionTranslation(o, sel, chinese);
  const sentence = storySentence(`${eventId}:${o.id}:${chinese}`, chinese, tr);
  const note = o.pragmaticNoteByLang ? storyLabel(o.pragmaticNoteByLang) : null;
  const reg = o.isCorrect ? registerLabel(o.register) : null;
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
        "relative flex min-w-0 cursor-pointer items-start gap-2 rounded-md border-[1.5px] border-charcoal px-2.5 py-1.5 text-left transition-colors",
        selected
          ? "bg-blush shadow-[1.5px_1.5px_0_var(--ink-shadow)]"
          : wrong
            ? "bg-cream-deep text-charcoal/50"
            : "bg-paper/95 shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-blush-soft",
        disabled && !selected && "cursor-default",
      )}
    >
      <span className={cx("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-[1.5px] border-charcoal font-mono text-[12px] font-bold", selected ? "bg-accent text-on-accent" : wrong ? "bg-cream-deep text-charcoal/50" : "bg-paper text-charcoal")}>
        {wrong ? "✗" : String.fromCharCode(65 + index)}
      </span>
      <div className="min-w-0 flex-1">
        {/* The Chinese line and its translation each get the card's full width; the tip, register and save sit on their own row below. */}
        <RubyLine sentence={sentence} pinyin={pinyin} size="sm" testId="option-chinese" lookup={selected || Boolean(disabled)} marks={selected ? marks : null} />
        {showTr && tr && <p className="mt-0.5 whitespace-normal break-words font-vi text-[13px] leading-snug text-charcoal/70" data-testid="option-translation">{tr}</p>}
        {((showNote && note) || selected) && (
          <span className="mt-1.5 flex flex-wrap items-center justify-end gap-1.5" data-testid="option-actions">
            {showNote && note && (
              <button type="button" className={cx(pill, "h-7 px-2 text-[12px]", noteOpen && "bg-blush")} aria-label={L("Mẹo dùng câu", "Usage tip")} aria-expanded={noteOpen} onClick={(e) => { e.stopPropagation(); setNoteOpen((v) => !v); }} data-testid="option-note-toggle">
                💡
              </button>
            )}
            {selected && reg && (
              <span className={cx("whitespace-nowrap border-[1.5px] border-charcoal px-1.5 py-0.5 text-[11px] font-bold leading-none", reg.tone)} title={L("Sắc thái của cách nói này", "How this wording sounds")} data-testid="option-register" data-register={o.register}>
                {L(reg.vi, reg.en)}
              </span>
            )}
            {selected && <HeartButton sentence={sentence} level={level} testId="save-option" compact />}
          </span>
        )}
      </div>
      {/* The usage tip opens as a small popover above the card, so it never stretches the row of replies. */}
      {showNote && note && noteOpen && (
        <div
          role="note"
          className={cx(overlayCard, "absolute inset-x-2 bottom-full z-30 mb-1.5 max-h-40 cursor-default overflow-y-auto px-2.5 py-1.5 text-[12.5px] leading-relaxed text-charcoal/85")}
          onClick={(e) => e.stopPropagation()}
          data-testid="option-note"
        >
          <button type="button" className="press float-right ml-2 rounded-sm px-1 text-[12px] text-charcoal/60" aria-label={L("Đóng", "Close")} onClick={() => setNoteOpen(false)}>
            ✕
          </button>
          💡 {note}
        </div>
      )}
    </div>
  );
}

/** What the chapter-complete card shows: whether this scene ends its chapter, and the titles. */
function arcCardInfo(eventId: string, nextId: string | undefined) {
  const here = findStoryEvent(eventId)!.arc;
  const there = nextId ? findStoryEvent(nextId)?.arc : undefined;
  return {
    ends: !there || there.id !== here.id,
    zh: here.titleByLang.zh,
    label: storyLabel(here.titleByLang),
    scenes: here.events.length,
    nextZh: there && there.id !== here.id ? there.titleByLang.zh : undefined,
    nextLabel: there && there.id !== here.id ? storyLabel(there.titleByLang) : undefined,
  };
}

/** True while the viewport is at least `px` wide (false on the server). */
function useMinWidth(px: number) {
  const q = `(min-width: ${px}px)`;
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(q);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(q).matches,
    () => false,
  );
}

export function StoryPlayer({ levels, event, onExit, onPlay }: { levels: StoryLevel[]; event: StoryEvent; onExit(): void; onPlay(e: StoryEvent): void }) {
  const found = findStoryEvent(event.id)!;
  const story = found.story;
  const store = story.stage === "meiyijia";
  /** 广州菜市场: the market walk, the 斤/两 scale and the Cantonese notes. */
  const market = story.stage === "market";
  /** 零售求职冒险: the office / store stage and the 💼 career simulator. */
  const retail = story.stage === "retail";
  /** 瑞幸咖啡: the 📱 ordering app (prop + HUD sandbox), the four environments and the five-facet scorecard. */
  const luckin = story.stage === "luckin";
  /** 蜜雪冰城: its own SVG stage (tight prop hit targets, the 雪王 standee), the 🍦 order counter and the five-facet scorecard. */
  const mixue = story.stage === "mixue";
  /** 城市出行记: twelve vector city scenes, phone-call cards, multi-turn exchanges and the five mobility widgets. */
  const metro = story.stage === "metro";
  /** 北京大学租房记: its own SVG stage (Haidian flats, agency, campus) and the housing widgets. */
  const pku = story.stage === "pku";
  /** 四川街头美食探索记: its own SVG street-food stage and the six culinary widgets. */
  const sichuan = story.stage === "sichuan";
  /** 中国直播间购物记: its own SVG stage (the flat that fills up, the studio, 快递驿站…) and the six e-commerce widgets. */
  const livestream = story.stage === "livestream";
  const guangdong = story.stage === "guangdong";
  /** Stories with a walkable map in the dock (逛便利店 / 逛菜市场). */
  const walk = store || market;
  const level = found.level.level;
  const sc = scaffoldingFor(level);
  const npcSpeed = useNpcSpeed((s) => s.speed);
  const setNpcSpeed = useNpcSpeed((s) => s.setSpeed);
  useEffect(() => useNpcSpeed.getState().hydrate(), []);
  // The learner's speed (🔊 ▾) scales the story's own pace for this level.
  const npcRate = (story.npcRate?.(level) ?? sc.npcRate) * npcSpeed;
  const npcId = useClerkId(event.npcId);
  useEffect(() => setActiveStory(story), [story]);
  const complete = useStoryProgress((s) => s.complete);
  const setLast = useStoryProgress((s) => s.setLast);
  // Replay paraphrasing: play N of a scene gets paraphrase set N mod sets (first play = set 0).
  const [play] = useState(() => {
    const count = playCountFor(story.id, event.id, useStoryProgress.getState().progress);
    return { count, ...replayVariant(event, count) };
  });
  const variantIndex = play.index;
  // Multi-turn scenes: turn 0 is the variant's own exchange, then its follow-up turns in order. A variant can carry its
  // own turns (城市出行记), or the event lists follow-up turns that each hold a paraphrase set (北京大学租房记).
  const turnList = useMemo(
    () => [play.variant, ...(play.variant.turns ?? (event.followUps ?? []).map((set) => set[play.index % set.length]))],
    [play.variant, play.index, event.followUps],
  );
  const lastTurn = turnList.length - 1;
  const [turn, setTurn] = useState(0);
  const variant = turnList[Math.min(turn, lastTurn)];
  /** What turn 0 chose (memory and props are about the first exchange), and whether any turn auto-advanced. */
  const firstTurn = useRef<{ optionId: string | null; sel: PropSelection | null } | null>(null);
  const practiceAny = useRef(false);
  const choices = useMemo(() => choicesFor(event, variant, levels), [event, variant, levels]);
  const [state, dispatch] = useReducer(storyReducer, undefined, () => initialEventState(event.id, variantIndex, Boolean(event.interactiveProp), event.introExpression));
  const [pinyin, setPinyin] = useState(story.pinyinFor?.(level) ?? sc.pinyin);
  // 译 is on by default (dialogue, replies, zone headers) unless the learner turned it off; remembered.
  const [showTr, setShowTrState] = useState(readShowTranslation);
  const [npcTr, setNpcTr] = useState(showTr);
  const setShowTr = (on: boolean) => {
    setShowTrState(on);
    setNpcTr(on);
    writeShowTranslation(on);
  };
  const [dict, setDict] = useState(false);
  const [details, setDetails] = useState(false);
  const dictTarget = usePopover((s) => s.target);
  const closeDict = usePopover((s) => s.close);
  const ws = activeWorkspace();
  const translationsShown = ws !== "zh";
  const markZone = useStoryProgress((s) => s.exploreZone);
  const explored = useStoryProgress((s) => s.progress.exploredZones ?? NO_ZONES);
  const [memory] = useState(() => useStoryProgress.getState().progress.memory ?? emptyMemory());
  // First time a scene's area comes up, the explorer opens before the dialogue starts.
  const [zonesOpen, setZonesOpen] = useState(() => Boolean(!store && event.zone && story.zones?.some((z) => z.id === event.zone) && !useStoryProgress.getState().progress.exploredZones?.includes(event.zone)));
  const [earned, setEarned] = useState<Earned | null>(null);
  const closeExplorer = () => {
    if (event.zone) markZone(event.zone);
    setZonesOpen(false);
  };
  const service = event.service ? story.branch?.services[event.service] : undefined;

  const option = choices.find((o) => o.id === state.selectedOptionId) ?? null;
  const spokenZh = option ? optionChinese(option, state.propSelection) : "";
  const spokenTr = option ? optionTranslation(option, state.propSelection, spokenZh) : null;
  const spokenSentence = useMemo(() => (option ? storySentence(`${event.id}:${option.id}:${spokenZh}`, spokenZh, spokenTr) : null), [event.id, option, spokenZh, spokenTr]);
  const target = useMemo(() => (spokenSentence ? targetFor(spokenSentence) : null), [spokenSentence]);

  // Fallback lines speak to the learner the way this NPC would (a friend says 你).
  const wrongLine = forNpc(wrongLineFor(state), npcId);
  const autoLine = forNpc(AUTO_ADVANCE_LINE, npcId);
  const rawNpcLine =
    state.npcSays === "success"
      ? npcReplyFor(variant, option)
      : state.npcSays === "confused"
        ? variant.npcFollowUpConfused
        : state.npcSays === "auto_advance"
          ? { chinese: autoLine.chinese, pinyin: "", translationsByLang: { en: autoLine.en, vi: autoLine.vi } }
          : state.npcSays === "wrong"
            ? { chinese: wrongLine.chinese, pinyin: "", translationsByLang: { en: wrongLine.en, vi: wrongLine.vi } }
            : ((turn === 0 ? recallLineFor(event, memory) : null) ?? variant.npcLine);
  // Lines may name what the story remembers ({party}, {soup}, {dishes}…).
  // Keyed by the line's text, not its identity: the auto-advance and wrong-pick lines are rebuilt each render.
  const rawKey = `${rawNpcLine.chinese}|${JSON.stringify(rawNpcLine.translationsByLang)}`;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const npcLine = useMemo(() => fillLine(rawNpcLine, memory), [rawKey, memory]);
  const npc = useLineSentence(`${event.id}:npc:${turn}:${state.npcSays}:${variantIndex}:${state.wrongPicks.length}`, npcLine.chinese, npcLine.translationsByLang);

  // The NPC speaks whenever its line changes; the intro hands over to the learner when it ends.
  const [replays, setReplays] = useState(0);
  const sayNpc = useCallback((rate = npcRate) => speakNpcLine(npcLine.chinese, npcId, rate), [npcLine.chinese, npcId, npcRate]);
  const replayNpc = (rate?: number) => {
    setReplays((n) => n + 1);
    void sayNpc(rate);
  };
  const held = zonesOpen && state.phase === "INTRO_NPC_SPEAKS";
  useEffect(() => {
    if (held) return;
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
  }, [npcLine.chinese, held]);
  // Zero-lag voice: every line the NPC can still say in this scene (replies, tailored replies, the
  // next turns) is fetched ahead, likeliest first, then the next scene's opening line.
  useEffect(() => {
    prefetchNpcLines(npcLinesAhead(turnList, turn, memory, turn === 0 ? recallLineFor(event, memory)?.chinese : null), npcId, npcRate);
    const after = eventAfter(levels, event.id);
    const found = after ? findStoryEvent(after.id) : null;
    if (after && found) {
      const p = useStoryProgress.getState().progress;
      const nextRate = story.npcRate?.(found.level.level) ?? scaffoldingFor(found.level.level).npcRate;
      prefetchNpcLines([openingLine(after, playCountFor(story.id, after.id, p), memory)], clerkNpc(after.npcId), nextRate);
      prefetchSceneSound(sceneSoundFor(after)); // the next scene's rain / trains / wok, ready on arrival
    }
  }, [turnList, turn, memory, event, levels, story, npcId, npcRate]);
  // Pointing at the speed menu fetches the line on screen at every speed, ahead of the scene's other
  // lines, so a new pick replays at the real speed (until then a pitch-kept stretch plays at once).
  const warmSpeeds = () => prefetchNpcSpeeds(npcLine.chinese, npcId, NPC_SPEEDS.map((s) => (story.npcRate?.(level) ?? sc.npcRate) * s), "soon");
  useEffect(() => {
    startSoundscape(story.soundscapeFor?.(event) ?? story.soundscape, sceneSoundFor(event));
    if (retail && event.backgroundId === "rj_chat") setTimeout(() => playSfx("message"), 500);
    if (retail && event.backgroundId === "rj_checkout") setTimeout(() => playSfx("scan"), 900);
    if (retail && event.backgroundId === "rj_presentation") setTimeout(() => playSfx("slide"), 700);
    if (store && (event.backgroundId === "myj_storefront" || event.order === 1)) setTimeout(() => playSfx("door_chime"), 250);
    if (market && event.backgroundId === "gzm_meat") setTimeout(() => playSfx("chop"), 700);
    if (luckin && event.backgroundId === "lk_pickup") setTimeout(() => playSfx("pickup_call"), 700);
    if (luckin && event.backgroundId === "lk_outside" && event.order === 1) setTimeout(() => playSfx("door_chime"), 250);
    if (mixue && event.backgroundId === "mx_outside" && event.order === 1) setTimeout(() => playSfx("door_chime"), 250);
    if (mixue && event.backgroundId === "mx_inside") setTimeout(() => playSfx("shaker"), 700);
    if (mixue && event.backgroundId === "mx_pickup") setTimeout(() => playSfx("pickup_bell"), 700);
    return () => {
      stopNpc();
      stopSoundscape();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // The queue-call tone at reception and in the waiting area.
  useEffect(() => {
    if (event.backgroundId !== "reception_desk" && event.backgroundId !== "waiting_area") return;
    const t = setTimeout(() => playSfx("queue"), 600);
    return () => clearTimeout(t);
  }, [event.backgroundId]);
  useEffect(() => setLast(event.id), [event.id, setLast]);

  // Speaking: recording start → EVALUATE_SPEECH; a fresh result → SCORED / UNSCORED.
  const recording = useRecorder((s) => s.recording && s.targetKey === target?.key);
  const recError = useRecorder((s) => s.error);
  const practice = useSpeaking((s) => (target ? s.byKey[target.key] : undefined));
  const handledAt = useRef(0);
  // Once a take is scored, the spoken reply wears the same per-word underlines as the TEXT / VIDEO panes.
  const spokenMarks = useMemo(() => {
    if (recording || state.lastScore == null || practice?.status !== "done" || !practice.result) return null;
    const m = new Map<number, WordStatus>();
    for (const w of practice.result.words) m.set(w.start, w.status);
    return m;
  }, [practice, recording, state.lastScore]);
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
  const xpPerEvent = story.rewards?.xpPerEvent ?? 10;
  useEffect(() => {
    if (!state.completed || recorded.current) return;
    recorded.current = true;
    if (turn < lastTurn) {
      // A finished exchange inside a multi-turn scene: the scene itself is recorded after the last one.
      if (turn === 0) firstTurn.current = { optionId: state.selectedOptionId, sel: state.propSelection };
      if (state.needsPractice) {
        practiceAny.current = true;
        if (spokenSentence) void captureStoryScene().then((frame) => toggleStorySnippet(spokenSentence, level, { needsPractice: true, forceOn: true, frame }));
      }
      setTimeout(() => playSfx("chime"), 450);
      return;
    }
    const pick0 = firstTurn.current ?? { optionId: state.selectedOptionId, sel: state.propSelection };
    const scenePractice = state.needsPractice || practiceAny.current;
    setTimeout(() => playSfx((store && event.backgroundId === "myj_cashier") || (market && event.backgroundId === "gzm_pay") ? "pay_chime" : "chime"), 450);
    complete(event.id, state.lastScore, scenePractice);
    recordPlay(story.id, event.id);
    // 中国直播间购物记: the flat keeps what 小林 has bought so far (gaia_zh_studio_livestream_apartment_state).
    if (livestream) saveApartmentState(event.id);
    // 广东工厂参观记: the sourcing project ledger (gaia_zh_studio_guangdong_sourcing_state).
    if (guangdong) saveSourcingState(event.id);
    const st = useStoryProgress.getState();
    const idx = pick0.optionId ? optionIndex(pick0.optionId) : -1;
    st.remember(event.memoryByOption?.[idx]);
    st.remember(event.memoryOnDone);
    // 广州菜市场: what went on the scale is remembered as bought.
    if (event.interactiveProp?.type === "jin_scale" && event.interactiveProp.scaleItem && pick0.sel) st.remember({ buy: [event.interactiveProp.scaleItem] });
    const picked = pick0.sel?.ids?.map((id) => id.replace(/:half$/, "")) ?? [];
    // 瑞幸: what was ordered in the 📱 app becomes the learner's coffee profile.
    if (event.interactiveProp?.type === "luckin_order" && pick0.sel) {
      const v = (k: string) => pick0.sel!.ids.filter((x) => x.startsWith(`${k}:`)).map((x) => x.slice(k.length + 1));
      const drinks = v("drink");
      const first = drinks[0] ? findDrinkCategory(drinks[0]) : null;
      st.remember({
        coffee: {
          tried: drinks,
          order: event.interactiveProp.luckin?.step === "paid",
          ...(first ? { favoriteCategory: first } : {}),
          ...(v("temp")[0] ? { preferredTemp: v("temp")[0] as CoffeeProfile["preferredTemp"] } : {}),
          ...(v("sweet")[0] ? { preferredSweetness: v("sweet")[0] as CoffeeProfile["preferredSweetness"] } : {}),
          ...(v("milk")[0] ? { preferredMilk: v("milk")[0] as CoffeeProfile["preferredMilk"] } : {}),
          ...(v("strength")[0] ? { coffeeStrength: v("strength")[0] as CoffeeProfile["coffeeStrength"] } : {}),
        },
      });
    }
    // 蜜雪冰城: what was ordered at the 🍦 counter becomes the learner's Mixue profile.
    if (event.interactiveProp?.type === "mixue_order" && pick0.sel) {
      const v = (k: string) => pick0.sel!.ids.filter((x) => x.startsWith(`${k}:`)).map((x) => x.slice(k.length + 1));
      st.remember({
        mixue: {
          ordered: v("product"),
          order: event.interactiveProp.mixue?.step === "paid",
          ...(v("ice")[0] ? { icePreference: v("ice")[0] as MixueProfile["icePreference"] } : {}),
          ...(v("sweet")[0] ? { sweetnessPreference: v("sweet")[0] as MixueProfile["sweetnessPreference"] } : {}),
          ...(v("top").length ? { toppings: v("top") } : {}),
        },
      });
    }
    if (event.interactiveProp?.type === "ordering_tablet" && picked.length) {
      const names = picked.map((id) => menuById(id)?.zh).filter((x): x is string => Boolean(x));
      const soup = picked.map((id) => menuById(id)).find((d) => d?.category === "broths");
      st.remember({ order: names.filter((n) => n !== soup?.zh), ...(soup ? { soup: soup.zh } : {}) });
    }
    const got = st.reward(story, levels);
    if (got.coins || got.achievements.length) {
      queueMicrotask(() => setEarned(got));
      setTimeout(() => playSfx("correct"), 900);
    }
    if (state.needsPractice && spokenSentence) void captureStoryScene().then((frame) => toggleStorySnippet(spokenSentence, level, { needsPractice: true, forceOn: true, frame }));
    if (!scenePractice)
      void awardBonusLocally("quest", xpPerEvent, `story:${event.id}`, { once: true })
        .then(({ awarded, stats }) => {
          if (awarded) useProgress.getState().apply(stats, [{ source: "quest", xp: xpPerEvent }]);
        })
        .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.completed, state.lastScore, state.needsPractice, state.selectedOptionId, state.propSelection, event, complete, spokenSentence, level, story, levels, lastTurn]);

  const next = eventAfter(levels, event.id);
  const nextOpen = next ? isLevelUnlocked(levels, findStoryEvent(next.id)!.level.level, useStoryProgress.getState().progress) : false;
  // The last scene of a chapter never rolls straight into the next one: the learner sees a
  // chapter-complete card and chooses to continue or leave.
  const arcCard = useMemo(() => arcCardInfo(event.id, next?.id), [event.id, next?.id]);
  const arcEnds = arcCard.ends;
  const [arcDone, setArcDone] = useState(false);
  const playNext = useCallback(() => {
    if (next && nextOpen) onPlay(next);
    else onExit();
  }, [next, nextOpen, onPlay, onExit]);
  const goNext = useCallback(() => {
    if (arcEnds) setArcDone(true);
    else playNext();
  }, [arcEnds, playNext]);
  /** Done with this exchange: the next turn of a multi-turn scene, else the next scene. */
  const moreTurns = turn < lastTurn;
  const advance = useCallback(() => {
    if (!moreTurns) return goNext();
    stopNpc();
    recorded.current = false;
    setTurn((t) => t + 1);
    dispatch({ type: "START", eventId: event.id, variantIndex, hasProp: false, expression: "welcoming" });
  }, [moreTurns, goNext, event.id, variantIndex]);

  const speak = useCallback(() => {
    if (!target) return;
    stopNpc();
    void useRecorder.getState().toggle(target);
  }, [target]);

  const choose = (o: StoryChoice) => {
    if (state.phase === "INTRO_NPC_SPEAKS") {
      stopNpc();
      dispatch({ type: "NPC_DONE" });
    }
    if (o.isCorrect) {
      playSfx("clink");
      dispatch({ type: "CHOOSE", optionId: o.id });
    } else {
      playSfx("wrong");
      dispatch({ type: "WRONG_CHOICE", optionId: o.id });
    }
  };

  // Lock the page behind the full-screen scene.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Cover-fit the 16:9 scene to the screen, keeping the NPC's face in view: on narrow screens the scene
  // slides to the NPC, and when the dialogue would hide the face it zooms in and lifts the face above it.
  const frame = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0, dock: 0 });
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight, dock: bottom.current?.offsetHeight ?? 0 });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (bottom.current) ro.observe(bottom.current);
    measure();
    return () => ro.disconnect();
  }, []);
  const cover = useMemo(() => {
    if (!box.w || !box.h) return null;
    const FACE = 0.4; // the NPC's face, as a fraction of the stage height
    const dockTop = box.h - box.dock;
    let h = Math.max(box.h, (box.w * 9) / 16);
    let top = (box.h - h) * 0.3;
    if (top + (FACE + 0.08) * h > dockTop - 8) {
      const target = Math.max(96, dockTop * 0.5);
      h = Math.max(h, (box.h - target) / (1 - FACE));
      top = Math.min(0, target - FACE * h);
    }
    // The table top (where the bowls, cups and documents sit) stays above the dialogue too where it can:
    // the scene slides up until the props clear the dock, but never so far that the NPC's face goes
    // under the HUD band.
    const PROPS = 0.7; // the bottom of the table-top props, as a fraction of the stage height
    if (box.dock) {
      const lift = dockTop - 8 - PROPS * h;
      const t = Math.max(box.h - h, 100 - FACE * h, lift);
      if (t < top) top = t;
    }
    const w = (h * 16) / 9;
    const npcAt = (NPC_BOUNDS.x + NPC_BOUNDS.w / 2) / 100;
    // 零售求职 scenes keep their props on the left: on phones the interviewer moves further right to show them.
    const want = box.w < 640 ? (retail || pku ? 0.74 : 0.56) : 0.7;
    const left = Math.round(Math.min(0, Math.max(box.w - w, want * box.w - npcAt * w)));
    top = Math.round(Math.max(box.h - h, top));
    return { w, h, left, top, view: { x: -left, y: -top, w: box.w, h: box.h } };
  }, [box.w, box.h, box.dock, retail, pku]);

  // No waiting on the NPC: the replies show (and can be picked) while the intro line is still playing.
  const introPick = state.phase === "INTRO_NPC_SPEAKS" && !state.hasProp;
  const choosing = introPick || state.phase === "PLAYER_CHOOSES_RESPONSE" || state.phase === "PLAYER_SPEAKS" || state.phase === "EVENT_RETRY";
  const showChoices = introPick || (state.phase !== "INTRO_NPC_SPEAKS" && state.phase !== "PROP_INTERACTION");
  // The learner can fold the replies away to see more of the scene; the status bar keeps a toggle.
  const [repliesOpen, setRepliesOpen] = useState(true);
  const wide = useMinWidth(640);
  const done = state.completed;
  const speakInColumn = wide && showChoices && repliesOpen && !done;
  const inProp = state.phase === "PROP_INTERACTION" && event.interactiveProp;
  const npcSpeaking = useNpcVoice((s) => s.speaking);
  // 瑞幸: the ordering app (opens itself on app-ordering scenes) and the 🗺️ branch walk.
  const wideSim = useMinWidth(768);
  const lkPropOpen = Boolean(luckin && inProp && event.interactiveProp?.type === "luckin_order");
  const [simOpen, setSimOpen] = useState(false);
  const [lkZone, setLkZone] = useState<LuckinZoneId | null>(null);
  const mxPropOpen = Boolean(mixue && inProp && event.interactiveProp?.type === "mixue_order");
  const [mxZone, setMxZone] = useState<MixueZoneId | null>(null);
  /** The 雪王 card in the dictionary column (the standee was clicked). */
  const [snowCard, setSnowCard] = useState(false);

  // 逛便利店: the store walk. "discover" is the pre-dialogue phase of product-finding scenes; "overlay" is
  // the HUD pill during any turn (the dialogue state is untouched underneath).
  const storeProp = event.interactiveProp?.type === "store_explore" ? event.interactiveProp : null;
  const discover = Boolean(inProp && storeProp);
  const [overlayOpen, setOverlayOpen] = useState(false);
  /** 💼 求职模拟 shares `simOpen` with the 瑞幸 / 蜜雪 simulators: the career toolkit takes the scene's place while it is open. */
  const completions = useStoryProgress((s) => s.progress.eventCompletionCount);
  const exploring = walk && (discover || overlayOpen);
  const exploreMode = discover ? "discover" : "overlay";
  const homeZone = (walk ? event.backgroundId : "myj_storefront") as WalkZoneId;
  const [exploreZone, setExploreZone] = useState<WalkZoneId>(() => storeProp?.startZone ?? homeZone);
  const [season, setSeason] = useState<Season>(() => seasonOf(new Date().getMonth() + 1));
  const scaleProp = market && event.interactiveProp?.type === "jin_scale" ? event.interactiveProp : null;
  const [scaleItem, setScaleItem] = useState<MarketProduct | null>(() => productById(scaleProp?.scaleItem ?? "choy_sum") ?? null);
  const [cantoOpen, setCantoOpen] = useState(false);
  const [cantoPlayed, setCantoPlayed] = useState<boolean | null>(null);
  const [selected, setSelected] = useState<SceneHotspot | null>(null);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [wordsSeen, setWordsSeen] = useState<string[]>([]);
  const sawWord = (w: string) => setWordsSeen((ws) => (ws.includes(w) ? ws : [...ws, w]));
  const [panX, setPanX] = useState(0);
  const switchZone = (z: WalkZoneId) => {
    playSfx("clink");
    setExploreZone(z);
    setSelected(null);
    setPanX(0);
  };
  const dictBeside = useMinWidth(1024);
  const pickProduct = (h: SceneHotspot) => {
    sawWord(h.word);
    setSelected(h);
    stopNpc();
    // Like a click in any other scene: the word also opens in the dictionary pane beside the scene. Below lg
    // the dictionary would take the dock's place, so there the product card alone answers.
    if (dictBeside) openInDictionary(h);
    // One voice per click: the dictionary already reads the word when it opens (word autoplay on), so the
    // product voice only speaks when the dictionary won't.
    if (!dictBeside || !useWordAutoPlay.getState().enabled) void speakProduct(h.word, npcId);
    const item = market ? productForHotspot(h) : itemForHotspot(h);
    if (market && item && "unit" in item && item.price > 0 && (item.unit === "斤" || item.unit === "两")) setScaleItem(item);
    if (item && storeProp?.targets?.includes(item.id)) setFoundIds((f) => (f.includes(item.id) ? f : [...f, item.id]));
  };
  // The store walk frames the shelves (the left two-thirds of the zone; the assistant is hidden) below the
  // HUD. When they are wider than the scene area (tablet, phone) the learner pans with ‹ ›.
  const exploreCover = useMemo(() => {
    if (!box.w || !box.h) return null;
    const HUD = 52;
    const dockTop = box.h - box.dock;
    let h = Math.max((dockTop - HUD) / 0.72, (box.w * 9) / 16);
    if (h > box.h * 1.6) h = box.h * 1.6;
    const w = (h * 16) / 9;
    const top = Math.round(Math.min(0, HUD - 0.09 * h));
    const maxPan = Math.max(0, Math.min(w - box.w, 0.66 * w - box.w + 24));
    const left = -Math.round(Math.min(maxPan, Math.max(0, panX)));
    return { w, h, left, top, maxPan, view: { x: -left, y: -top, w: box.w, h: box.h } };
  }, [box.w, box.h, box.dock, panX]);
  const pan = (dir: 1 | -1) => setPanX((x) => Math.max(0, Math.min(exploreCover?.maxPan ?? 0, x + dir * Math.round(box.w * 0.6))));
  // 蜜雪冰城 🗺️ shop walk: no NPC, so the frame centres on the props (the left two-thirds) instead.
  const mxWalkCover = useMemo(() => {
    if (!cover || !mixue || !mxZone) return null;
    const left = Math.round(Math.min(0, Math.max(box.w - cover.w, box.w / 2 - 0.34 * cover.w)));
    return { ...cover, left, view: { ...cover.view, x: -left } };
  }, [cover, mixue, mxZone, box.w]);
  const stageBox = exploring ? exploreCover : (mxWalkCover ?? cover);
  const finishExplore = useCallback(() => {
    setSelected(null);
    if (discover) {
      const names = foundIds.map((id) => (market ? productById(id) : itemById(id))).filter(Boolean) as Array<{ productName: string; en: string; vi: string }>;
      playSfx("clink");
      dispatch({
        type: "PROP_CONFIRM",
        selection: { zh: names.map((i) => i.productName).join("、"), byLang: { en: names.map((i) => i.en).join(", "), vi: names.map((i) => i.vi).join(", ") }, ids: foundIds },
      });
    } else setOverlayOpen(false);
  }, [discover, foundIds, market]);

  // 广州菜市场 weight scenes: the scale in the dock; its weight fills {qty} and remembers the purchase.
  const confirmScale = (liang: number) => {
    const item = productById(scaleProp?.scaleItem ?? "") ?? null;
    playSfx("scale_beep");
    dispatch({
      type: "PROP_CONFIRM",
      selection: {
        zh: jinLabel(liang),
        byLang: { en: jinGloss(liang, "en"), vi: jinGloss(liang, "vi") },
        ids: item ? [item.id] : [],
        liang,
        ...(item && item.price > 0 ? { total: priceFor(liang, item.price, item.unit) } : {}),
      },
    });
  };
  const playCantonese = () => {
    if (!event.cantonese) return;
    void speakCantonese(event.cantonese.yue).then((ok) => setCantoPlayed(ok));
  };

  // Keyboard: G speak, R replay the NPC, Space hear the chosen line, D next scene.
  useEffect(() => {
    const canSpeak = state.phase === "PLAYER_SPEAKS" || state.phase === "EVENT_RETRY" || state.phase === "EVALUATE_SPEECH";
    usePracticeFocus.getState().focus(canSpeak ? target : null, {
      onRepeat: () => void sayNpc(),
      onPlay: spokenZh ? () => void speakWord(spokenZh) : undefined,
      onNext: state.completed ? advance : exploring ? finishExplore : undefined,
    });
    return () => usePracticeFocus.getState().clear();
  }, [target, state.phase, state.completed, sayNpc, spokenZh, advance, exploring, finishExplore]);


  function openInDictionary(h: SceneHotspot) {
    const s = storySentence(`hotspot:${h.word}`, h.word, null);
    const token = { ...s.tokens[0], text: h.word, start: 0, end: h.word.length, isHan: true, pinyin: s.tokens.flatMap((t) => t.pinyin), hsk: (Math.min(h.hskLevel, 7) as 1 | 2 | 3 | 4 | 5 | 6 | 7) };
    sawWord(h.word);
    setSnowCard(false);
    usePopover.getState().open({ sentence: { ...s, tokens: [token] }, token, tokenIndex: 0, sourceTitle: storySource() });
  }
  const pick = openInDictionary;

  // Every glossed story control (HUD pills, zone and season chips, simulator chips, drink names…) opens
  // its term in the docked dictionary with audio, through this one handler, in all six stories.
  const lookupTerm = (zh: string) => {
    const s = storySentence(`ui:${zh}`, zh, null);
    const token = { ...s.tokens[0], text: zh, start: 0, end: zh.length, isHan: true, pinyin: s.tokens.flatMap((t) => t.pinyin) };
    setSnowCard(false);
    stopNpc();
    usePopover.getState().open({ sentence: { ...s, tokens: [token] }, token, tokenIndex: 0, sourceTitle: storySource() });
  };

  const optimal = choices.find((o) => o.isOptimal && o.isCorrect);
  const arcEvents = found.arc.events;

  const scorecard = useMemo(
    () =>
      (walk || luckin || mixue) && done
        ? (luckin || mixue ? facetsFor : feedbackFor)({ level, wrongPicks: state.wrongPicks.length, replays, score: state.lastScore, needsPractice: state.needsPractice, chosen: option, optimal: optimal ?? null, wordsSeen, event })
        : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [walk, luckin, mixue, done],
  );
  const weightCheck = scaleProp ? weightAccuracy(state.propSelection?.liang, scaleProp.targetLiang) : null;

  /* ------------------------------------------------------------ feedback bar */
  // Speak sits above Listen in a column to the right of the replies (sm+ with replies open), so the
  // status bar under them can stay slim; on phones or with the replies hidden they stay in the bar.
  const speakButtons = (stacked: boolean) => (
    <>
      <button type="button" onClick={speak} disabled={!option} className={cx(primaryPill, stacked ? "min-h-10 w-full flex-1 flex-wrap px-2 text-center" : "h-10")} data-rec-stop={recording || undefined} data-testid="story-speak">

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
          <Kbd className="max-sm:hidden">G</Kbd>
      </button>
      <button type="button" onClick={() => void speakWord(spokenZh)} disabled={!option} className={cx(pill, stacked ? "h-10 w-full" : "h-10")} title={L("Nghe mẫu (Space)", "Hear it (Space)")} data-testid="hear-it">
        ▸ <span className={stacked ? undefined : "max-sm:hidden"}>{L("Nghe mẫu", "Hear it")}</span>
      </button>
    </>
  );

  let feedback: React.ReactNode;
  if (state.phase === "INTRO_NPC_SPEAKS")
    feedback = (
      <>
        <span className="min-w-0 flex-1 truncate-none text-[13px] text-charcoal/65">{L(`${NPC_WORD[npcId].name} đang nói…`, `${NPC_WORD[npcId].name} is speaking…`)}</span>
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
            : state.skippedSpeaking
              ? `✓ ${L(moreTurns ? `Đã bỏ qua phần nói · còn ${lastTurn - turn} lượt` : "Đã bỏ qua phần nói · cảnh hoàn thành", moreTurns ? `Speaking skipped · ${lastTurn - turn} more to go` : "Speaking skipped · scene complete")}`
            : moreTurns
              ? `★ ${L(`Tốt lắm! ${state.lastScore} điểm · còn ${lastTurn - turn} lượt`, `Nice! ${state.lastScore} pts · ${lastTurn - turn} more to go`)}`
              : `★ ${L(`Xuất sắc! ${state.lastScore} điểm · +${xpPerEvent} XP câu chuyện`, `Well done! ${state.lastScore} pts · +${xpPerEvent} story XP`)}`}
        </span>
        {spokenMarks && spokenMarks.size > 0 && <StatusLegend className="shrink-0 gap-x-1.5 max-lg:hidden" />}
        {practice?.status === "done" && (
          <button type="button" className={cx(pill, "h-9 max-sm:hidden")} onClick={() => setDetails(true)} data-testid="score-details">
            {L("Chi tiết", "Details")}
          </button>
        )}
        <button type="button" onClick={advance} className={cx(primaryPill, "h-10")} data-testid="next-event" data-next-turn={moreTurns || undefined}>
          {moreTurns ? L(`Lượt tiếp ${turn + 2}/${turnList.length} →`, `Next turn ${turn + 2}/${turnList.length} →`) : arcEnds ? L("Hoàn thành chương ✓", "Finish chapter ✓") : L("Tiếp tục →", "Continue →")}
          <Kbd className="max-sm:hidden">D</Kbd>
        </button>
      </>
    );
  else if (option)
    feedback = (
      <>
        {!speakInColumn && speakButtons(false)}
        {spokenMarks && spokenMarks.size > 0 && <StatusLegend className="shrink-0 gap-x-1.5 max-lg:hidden" />}
        <span className="min-w-0 flex-1 text-right font-mono text-[12px] leading-tight text-charcoal/60" data-testid="fails">
          {state.phase === "EVENT_RETRY" && state.lastScore != null ? `${state.lastScore}/100 · ` : ""}
          {state.consecutiveFails > 0 ? L(`Thử lại ${state.consecutiveFails}/${MAX_FAILS}`, `Retry ${state.consecutiveFails}/${MAX_FAILS}`) : L(`Cần trên ${PASS_SCORE - 1} điểm`, `Need over ${PASS_SCORE - 1} to pass`)}
        </span>
        {practice?.status === "done" && state.phase === "EVENT_RETRY" && (
          <button type="button" className={cx(pill, "h-9 max-sm:hidden")} onClick={() => setDetails(true)} data-testid="score-details">
            {L("Chi tiết", "Details")}
          </button>
        )}
        <button
          type="button"
          className={cx(pill, "h-9 shrink-0 px-2.5 text-[12.5px]")}
          onClick={() => { stopNpc(); dispatch({ type: "SKIP_SPEAKING" }); }}
          disabled={recording || state.phase === "EVALUATE_SPEECH"}
          title={L("Không dùng micro? Tiếp tục mà không cần nói", "No mic or not now? Carry on without speaking")}
          data-testid="skip-speaking"
        >
          {L("Tiếp tục không nói", "Continue without speaking")} ›
        </button>
      </>
    );
  else
    feedback =
      state.npcSays === "wrong" ? (
        <span className="min-w-0 flex-1 text-[13.5px] leading-snug text-accent" role="status" data-testid="wrong-feedback">
          ✗ {L("Câu này chưa hợp với tình huống. Chọn câu khác nhé.", "That reply doesn't fit this moment. Try another one.")}
        </span>
      ) : (
        <span className="min-w-0 flex-1 text-[13.5px] text-charcoal/65">{L("Chọn câu trả lời phù hợp", "Choose the reply that fits")}</span>
      );

  const dictOpen = dict || snowCard || Boolean(dictTarget);
  const closeDictionary = () => {
    setDict(false);
    setSnowCard(false);
    closeDict();
  };

  return (
    <GlossLayer
      onLookup={lookupTerm}
      onSpeak={(zh) => {
        stopNpc();
        void speakWord(zh);
      }}
      className="fixed inset-0 z-[45] flex h-[100dvh] w-screen flex-col overflow-hidden bg-paper lg:flex-row"
      data-testid="event-player"
      data-event={event.id}
      data-phase={state.phase}
      data-variant={variantIndex}
      data-turn={turn}
      data-turns={turnList.length}
      data-fails={state.consecutiveFails}
      role="dialog"
      aria-label={storyTr(event.titleByLang, event.titleByLang.zh) ?? event.titleByLang.zh}
    >
      {/* Left (or top): the game scene with only the dialogue over it, then a dedicated reply dock. */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div ref={frame} className={cx("relative min-h-0 flex-1 overflow-hidden", exploring ? "bg-[#D9DEE2]" : "bg-charcoal")} data-testid="scene-area">
          {/* The scene fills its area (cropped like a cover image, the NPC kept in view). */}
          {stageBox && (
            <div className="absolute" style={{ left: stageBox.left, top: stageBox.top, width: stageBox.w, height: stageBox.h }}>
              {exploring ? (
                <ScenarioStage backgroundId={exploreZone} npcId={npcId} expression="welcoming" hotspots={market ? marketZoneHotspots(exploreZone as MarketZoneId) : zoneHotspots(exploreZone as MeiyijiaZoneId)} onPick={pickProduct} view={stageBox.view} hideNpc selectedId={selected?.id} />
              ) : metro ? (
                <MetroDidiStage event={event} backgroundId={event.backgroundId} npcId={event.npcId} expression={state.expression} intro={state.phase === "INTRO_NPC_SPEAKS"} hotspots={event.hotspots} onPick={pick} view={stageBox.view} rush={event.rush} />
              ) : pku ? (
                <PkuRentalStage event={event} backgroundId={event.backgroundId} npcId={event.npcId} expression={state.expression} intro={state.phase === "INTRO_NPC_SPEAKS"} hotspots={event.hotspots} onPick={pick} view={stageBox.view} />
              ) : sichuan ? (
                <SichuanFoodStage event={event} backgroundId={event.backgroundId} npcId={event.npcId} expression={state.expression} intro={state.phase === "INTRO_NPC_SPEAKS"} hotspots={event.hotspots} onPick={pick} view={stageBox.view} />
              ) : livestream ? (
                <LivestreamShoppingStage event={event} backgroundId={event.backgroundId} npcId={event.npcId} expression={state.expression} intro={state.phase === "INTRO_NPC_SPEAKS"} hotspots={event.hotspots} onPick={pick} view={stageBox.view} />
              ) : guangdong ? (
                <GuangdongFactoryStage event={event} backgroundId={event.backgroundId} npcId={event.npcId} expression={state.expression} intro={state.phase === "INTRO_NPC_SPEAKS"} hotspots={event.hotspots} onPick={pick} view={stageBox.view} />
              ) : retail ? (
                <RetailCareerStage event={event} backgroundId={event.backgroundId} npcId={event.npcId} expression={state.expression} intro={state.phase === "INTRO_NPC_SPEAKS"} hotspots={event.hotspots} onPick={pick} view={stageBox.view} />
              ) : market ? (
                <GuangzhouMarketStage
                  event={event}
                  backgroundId={event.backgroundId}
                  npcId={event.npcId}
                  expression={state.expression}
                  intro={state.phase === "INTRO_NPC_SPEAKS"}
                  hotspots={event.hotspots}
                  onPick={pick}
                  view={stageBox.view}
                />
              ) : store ? (
                <MeiyijiaStage
                  event={event}
                  backgroundId={event.backgroundId}
                  npcId={event.npcId}
                  expression={state.expression}
                  intro={state.phase === "INTRO_NPC_SPEAKS"}
                  hotspots={event.hotspots}
                  onPick={pick}
                  view={stageBox.view}
                />
              ) : mixue ? (
                <MixueStage
                  backgroundId={(mxZone ?? event.backgroundId) as MixueZoneId}
                  npcId={event.npcId}
                  expression={mxZone ? "welcoming" : state.expression}
                  intro={!mxZone && state.phase === "INTRO_NPC_SPEAKS"}
                  hotspots={mxZone ? [] : event.hotspots}
                  onPick={pick}
                  onSnowKing={() => {
                    sawWord("雪王");
                    closeDict();
                    setDict(true);
                    setSnowCard(true);
                    stopNpc();
                    void speakWord("雪王");
                  }}
                  view={stageBox.view}
                  hideNpc={Boolean(mxZone)}
                />
              ) : luckin && lkZone ? (
                <ScenarioStage backgroundId={lkZone} npcId={npcId} expression="welcoming" hotspots={luckinZoneHotspots(lkZone)} onPick={pick} view={stageBox.view} hideNpc />
              ) : (
                <ScenarioStage
                  backgroundId={event.backgroundId}
                  npcId={event.npcId}
                  expression={state.expression}
                  intro={state.phase === "INTRO_NPC_SPEAKS"}
                  hotspots={event.hotspots}
                  onPick={pick}
                  view={stageBox.view}
                  rush={event.rush}
                  orderCodes={isLuckinZoneId(event.backgroundId) ? orderCodesIn(event) : undefined}
                />
              )}
            </div>
          )}

          {retail && simOpen && (
            <RetailCareerSimulator
              level={level}
              levels={levels}
              memory={memory}
              done={completions}
              onClose={() => {
                setSimOpen(false);
                setRepliesOpen(true);
              }}
            />
          )}

          {/* HUD, prop and dialogue float over the scene; empty space lets clicks through to it. */}
          <div className="pointer-events-none absolute inset-0 flex flex-col">
            <div className="flex shrink-0 items-center gap-2 p-2 sm:p-3">
              <button type="button" onClick={onExit} className={cx(pill, "pointer-events-auto h-9 px-3")} data-testid="back-to-map" aria-label={L("Quay lại", "Back")} {...gloss("返回", { en: "Back to the stories", vi: "Quay lại danh sách truyện" }, { lookup: false })}>
                ←
              </button>
              <span className={cx(overlayCard, "pointer-events-auto flex h-9 min-w-0 items-center gap-2 px-2.5")} data-testid="scene-indicator" title={L("Mỗi lần chơi lại, nhân vật nói theo cách khác", "Each replay, the character words it differently")}>
                <span className="shrink-0 font-mono text-[12px] text-charcoal/70">
                  {found.arc.order} · {event.order}/{arcEvents.length}
                </span>
                {lastTurn > 0 && (
                  <span className="shrink-0 font-mono text-[11.5px] text-charcoal/60" data-testid="turn-indicator" title={L("Lượt trao đổi trong cảnh này", "Exchange within this scene")}>
                    💬 {turn + 1}/{lastTurn + 1}
                  </span>
                )}
                <span lang="zh-Hans" className="min-w-0 truncate font-zh text-[14px] font-bold max-sm:hidden">{event.titleByLang.zh}</span>
              </span>
              {service && event.service && (
                <span className={cx(overlayCard, "pointer-events-auto flex h-9 min-w-0 items-center gap-1.5 px-2 max-sm:hidden")} data-testid="scene-service" title={storyLabel({ en: "Branch service this scene uses (simulated data)", vi: "Dịch vụ của chi nhánh mà cảnh này dùng (dữ liệu mô phỏng)" })}>
                  <ServiceBadge status={service} compact />
                </span>
              )}
              <span className="flex-1" />
              <span className="pointer-events-auto flex items-center gap-2">
                {!walk && story.zones && (
                  <IconPill label={L("Khám phá nhà hàng", "Explore the restaurant")} active={zonesOpen} onClick={() => (zonesOpen ? closeExplorer() : setZonesOpen(true))} testId="explore-toggle" glossProps={gloss("地图", { en: "Explore the areas", vi: "Khám phá các khu" })}>
                    <span aria-hidden>🗺️</span>
                  </IconPill>
                )}
                {retail && (
                  <button
                    type="button"
                    aria-pressed={simOpen}
                    {...gloss("求职模拟", { en: "Job simulator: listings, resume, KPIs, offer", vi: "Mô phỏng tìm việc: tin tuyển dụng, CV, số liệu, offer" })}
                    onClick={() => {
                      playSfx(simOpen ? "clink" : "paper");
                      // Fold the replies while the simulator is open so it gets the room; unfold on the way back.
                      setRepliesOpen(simOpen);
                      setSimOpen((v) => !v);
                    }}
                    data-testid="career-sim-toggle"
                    className={cx(pillBase, "h-9 gap-1 px-2.5 max-sm:w-9 max-sm:px-0", simOpen ? pillWarm : pillIdle)}
                  >
                    <span aria-hidden>💼</span>
                    <span lang="zh-Hans" className="font-zh text-[13px] max-sm:hidden">求职模拟</span>
                  </button>
                )}
                <IconPill label={pinyin ? L("Ẩn pinyin", "Hide pinyin") : L("Hiện pinyin", "Show pinyin")} active={pinyin} onClick={() => setPinyin((v) => !v)} testId="toggle-pinyin" activeClass={TOGGLE_ON} glossProps={gloss("拼音", { en: "Pinyin on/off", vi: "Bật/tắt Pinyin" })}>
                  <span lang="zh-Hans" className="font-zh">拼</span>
                </IconPill>
                {translationsShown && (
                  <IconPill
                    label={showTr ? L("Ẩn bản dịch", "Hide translation") : L("Hiện bản dịch", "Show translation")}
                    active={showTr}
                    onClick={() => setShowTr(!showTr)}
                    testId="toggle-hint"
                    activeClass={TOGGLE_ON}
                    glossProps={gloss("翻译", { en: "Translation on/off", vi: "Bật/tắt bản dịch" })}
                  >
                    <span lang="zh-Hans" className="font-zh">译</span>
                  </IconPill>
                )}
                <IconPill label={L("Từ điển", "Dictionary")} active={dictOpen} onClick={() => (dictOpen ? closeDictionary() : setDict(true))} testId="toggle-dictionary" glossProps={gloss("词典", { en: "Dictionary", vi: "Từ điển" }, { lookup: false })}>
                  <span aria-hidden>📖</span>
                </IconPill>
                {walk && !discover && (
                  <button
                    type="button"
                    aria-pressed={overlayOpen}
                    {...gloss(market ? "逛菜市场" : "逛便利店", market ? { en: "Walk the market", vi: "Dạo chợ" } : { en: "Walk the store", vi: "Dạo cửa hàng" })}
                    onClick={() => (overlayOpen ? finishExplore() : (setExploreZone(homeZone), setPanX(0), setOverlayOpen(true)))}
                    data-testid="explore-toggle"
                    className={cx(pillBase, "h-9 gap-1 px-2.5 max-sm:w-9 max-sm:px-0", overlayOpen ? pillWarm : pillIdle)}
                  >
                    <span aria-hidden>🗺️</span>
                    <span lang="zh-Hans" className="font-zh text-[13px] max-sm:hidden">{market ? "逛菜市场" : "逛便利店"}</span>
                  </button>
                )}
                {luckin && (
                  <>
                    <button
                      type="button"
                      aria-pressed={simOpen}
                      {...gloss("模拟点单", { en: "Simulated app ordering", vi: "Mô phỏng gọi món trên app" })}
                      onClick={() => (setSimOpen((v) => !v), setLkZone(null))}
                      data-testid="simulator-toggle"
                      className={cx(pillBase, "h-9 gap-1 px-2.5 max-sm:w-9 max-sm:px-0", simOpen || lkPropOpen ? pillWarm : pillIdle)}
                    >
                      <span aria-hidden>📱</span>
                      <span lang="zh-Hans" className="font-zh text-[13px] max-sm:hidden">模拟点单</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={Boolean(lkZone)}
                      {...gloss("探索门店", { en: "Explore the branch", vi: "Khám phá cửa hàng" })}
                      onClick={() => (setLkZone((z) => (z ? null : (event.backgroundId as LuckinZoneId))), setSimOpen(false))}
                      data-testid="explore-toggle"
                      className={cx(pillBase, "h-9 gap-1 px-2.5 max-sm:w-9 max-sm:px-0", lkZone ? pillWarm : pillIdle)}
                    >
                      <span aria-hidden>🗺️</span>
                      <span lang="zh-Hans" className="font-zh text-[13px] max-sm:hidden">探索门店</span>
                    </button>
                  </>
                )}
                {mixue && (
                  <>
                    <button
                      type="button"
                      aria-pressed={simOpen}
                      {...gloss("点单模拟", { en: "Simulated counter ordering", vi: "Mô phỏng gọi món ở quầy" })}
                      onClick={() => (setSimOpen((v) => !v), setMxZone(null))}
                      data-testid="simulator-toggle"
                      className={cx(pillBase, "h-9 gap-1 px-2.5 max-sm:w-9 max-sm:px-0", simOpen || mxPropOpen ? pillWarm : pillIdle)}
                    >
                      <span aria-hidden>🍦</span>
                      <span lang="zh-Hans" className="font-zh text-[13px] max-sm:hidden">点单模拟</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={Boolean(mxZone)}
                      {...gloss("探索门店", { en: "Explore the shop", vi: "Khám phá cửa hàng" })}
                      onClick={() => (setMxZone((z) => (z ? null : (event.backgroundId as MixueZoneId))), setSimOpen(false))}
                      data-testid="explore-toggle"
                      className={cx(pillBase, "h-9 gap-1 px-2.5 max-sm:w-9 max-sm:px-0", mxZone ? pillWarm : pillIdle)}
                    >
                      <span aria-hidden>🗺️</span>
                      <span lang="zh-Hans" className="font-zh text-[13px] max-sm:hidden">探索门店</span>
                    </button>
                  </>
                )}
                <AudioPopover clerkChoice={store} />
              </span>
            </div>

            {/* Middle: the prop (tablet, sauce bar, kiosk, bill) when the scene needs one */}
            <div className="relative min-h-0 flex-1 [container-type:size]">
              {exploring && exploreCover && exploreCover.maxPan > 0 && (
                <>
                  <button type="button" onClick={() => pan(-1)} disabled={panX <= 0} className={cx(pill, "pointer-events-auto absolute left-2 top-1/2 h-11 w-9 -translate-y-1/2 px-0 text-[18px] disabled:opacity-40")} aria-label={L("Sang trái", "Look left")} data-testid="pan-left">
                    ‹
                  </button>
                  <button type="button" onClick={() => pan(1)} disabled={panX >= exploreCover.maxPan} className={cx(pill, "pointer-events-auto absolute right-2 top-1/2 h-11 w-9 -translate-y-1/2 px-0 text-[18px] disabled:opacity-40")} aria-label={L("Sang phải", "Look right")} data-testid="pan-right">
                    ›
                  </button>
                </>
              )}
              {store && !exploring && (
                <div className="absolute left-2 top-1 sm:left-3">
                  <ServiceBadges zone={event.backgroundId as MeiyijiaZoneId} event={event} />
                </div>
              )}
              {luckin && lkZone && (
                <div className="pointer-events-auto absolute left-2 top-1 flex max-w-[calc(100%-16px)] flex-wrap items-center gap-2 border-[1.5px] border-[#37343A] bg-[#FFFDF9]/95 p-2 shadow-[2px_2px_0_var(--ink-shadow)] sm:left-3" data-testid="luckin-zones">
                  {LUCKIN_ZONES.map((z) => (
                    <button key={z.id} type="button" onClick={() => (playSfx("clink"), setLkZone(z.id))} aria-pressed={lkZone === z.id} data-testid="luckin-zone" data-zone={z.id} {...gloss(z.zh, { en: z.en, vi: z.vi })} className={zoneChipClass(lkZone === z.id)}>
                      <span aria-hidden>{z.emoji}</span>
                      <span lang="zh-Hans" className="font-zh">{z.zh}</span>
                    </button>
                  ))}
                  <BackToDialogue onClick={() => setLkZone(null)} testId="luckin-zones-close" />
                </div>
              )}
              {mixue && mxZone && (
                <div className="pointer-events-auto absolute left-2 top-1 flex max-w-[calc(100%-16px)] flex-wrap items-center gap-2 border-[1.5px] border-[#37343A] bg-[#FFFDF9]/95 p-2 shadow-[2px_2px_0_var(--ink-shadow)] sm:left-3" data-testid="mixue-zones">
                  {MIXUE_ZONES.map((z) => (
                    <button key={z.id} type="button" onClick={() => (playSfx("clink"), setMxZone(z.id))} aria-pressed={mxZone === z.id} data-testid="mixue-zone" data-zone={z.id} {...gloss(z.zh, { en: z.en, vi: z.vi })} className={zoneChipClass(mxZone === z.id)}>
                      <span aria-hidden>{z.emoji}</span>
                      <span lang="zh-Hans" className="font-zh">{z.zh}</span>
                    </button>
                  ))}
                  <BackToDialogue onClick={() => setMxZone(null)} testId="mixue-zones-close" />
                </div>
              )}
              {mixue && (mxPropOpen || simOpen) && (() => {
                const sim = (
                  <MixueOrderSimulator
                    key={mxPropOpen ? `prop-${event.id}` : "free"}
                    config={mxPropOpen ? event.interactiveProp : null}
                    level={level}
                    profile={memory.mixue}
                    onConfirm={mxPropOpen ? (sel) => { playSfx("clink"); setSimOpen(false); dispatch({ type: "PROP_CONFIRM", selection: sel }); } : undefined}
                    onClose={mxPropOpen ? undefined : () => setSimOpen(false)}
                  />
                );
                return wideSim ? (
                  <div className="pointer-events-auto absolute inset-x-2 inset-y-1 flex justify-center" data-testid="mixue-sim-slot">{sim}</div>
                ) : (
                  createPortal(<div className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/40 p-3" style={{ height: "100dvh" }} data-testid="mixue-sim-slot">{sim}</div>, document.body)
                );
              })()}
              {luckin && (lkPropOpen || simOpen) && (() => {
                // On phones the scene strip is too short for the app, so it covers the whole screen instead.
                const sim = (
                  <LuckinOrderSimulator
                      key={lkPropOpen ? `prop-${event.id}` : "free"}
                      config={lkPropOpen ? event.interactiveProp : null}
                      level={level}
                      coffee={memory.coffee}
                      onConfirm={lkPropOpen ? (sel) => { playSfx("clink"); setSimOpen(false); dispatch({ type: "PROP_CONFIRM", selection: sel }); } : undefined}
                      onClose={lkPropOpen ? undefined : () => setSimOpen(false)}
                    />
                );
                return wideSim ? (
                  <div className="pointer-events-auto absolute inset-x-2 inset-y-1 flex justify-center" data-testid="luckin-sim-slot">{sim}</div>
                ) : (
                  createPortal(<div className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/40 p-3" style={{ height: "100dvh" }} data-testid="luckin-sim-slot">{sim}</div>, document.body)
                );
              })()}
              {inProp && !storeProp && !scaleProp && !luckin && !mixue && (
                <div className="pointer-events-auto absolute inset-x-2 inset-y-1 flex justify-center">
                  <InteractiveProp config={event.interactiveProp!} eventId={event.id} onConfirm={(sel) => { playSfx("clink"); dispatch({ type: "PROP_CONFIRM", selection: sel }); }} />
                </div>
              )}
            </div>

            {/* The dialogue is the only thing over the scene: soft corners, 80% opaque. */}
            <div ref={bottom} className={cx("shrink-0 px-2 pb-2 pt-3 sm:px-4 sm:pb-3", zonesOpen && "invisible")}>
              {!exploring && !(retail && simOpen) && (
              <section
                data-soft-corners
                className="pointer-events-auto relative mx-auto w-full max-w-3xl rounded-2xl border border-charcoal/30 bg-paper/80 px-3 pb-2 pt-3 sm:px-4"
                data-testid="npc-subtitle"
                data-says={state.npcSays}
              >
                <span data-soft-corners lang="zh-Hans" className="absolute -top-3 left-4 rounded-full bg-accent px-2.5 py-0.5 font-zh text-[12px] font-bold leading-none text-on-accent" title={storyTr({ en: NPC_WORD[npcId].en, vi: NPC_WORD[npcId].vi }, NPC_WORD[npcId].word) ?? undefined}>
                  {NPC_WORD[npcId].name}
                  {npcSpeaking && <span className="ml-1 animate-blink" aria-hidden>●</span>}
                </span>
                {/* The Chinese line takes the full width; replay, speed and save sit on the translation line below it. */}
                <RubyLine sentence={npc.sentence} pinyin={pinyin} size="lg" testId="npc-chinese" />
                <div className="mt-0.5 flex flex-wrap items-start gap-x-2 gap-y-1">
                  {/* Narrow bubbles: replay, speed and save drop below the translation instead of squeezing it. */}
                  <div className="min-w-0 flex-1 basis-64 pt-1">
                    {translationsShown && npc.translation && (npcTr ? (
                      <p className="whitespace-normal break-words font-vi text-[13.5px] leading-relaxed text-charcoal/75" data-testid="npc-translation">{npc.translation}</p>
                    ) : (
                      <button type="button" onClick={() => setNpcTr(true)} className="press rounded-sm text-[12px] text-charcoal/60 underline">
                        {L("Hiện bản dịch", "Show translation")}
                      </button>
                    ))}
                  </div>
                  <span className="ml-auto flex shrink-0 items-center gap-1.5" data-testid="npc-actions">
                    <button type="button" onClick={() => replayNpc()} className={cx(pill, "h-8 w-8 px-0")} title={L("Nghe lại (R)", "Replay (R)")} aria-label={L("Nghe lại", "Replay")} data-testid="npc-repeat">
                      🔊
                    </button>
                    <label className={cx(pill, "relative h-8 px-0")} title={L("Tốc độ nghe", "Playback speed")} onPointerEnter={warmSpeeds} onFocus={warmSpeeds}>
                      <select
                        value={npcSpeed}
                        onChange={(e) => {
                          const s = Number(e.target.value) as NpcSpeed;
                          setNpcSpeed(s);
                          replayNpc((story.npcRate?.(level) ?? sc.npcRate) * s);
                        }}
                        aria-label={L("Tốc độ nghe", "Playback speed")}
                        data-testid="npc-speed"
                        className="h-full w-[3.6rem] cursor-pointer appearance-none bg-transparent pl-2 pr-4 font-mono text-[12px] font-semibold outline-none"
                      >
                        {NPC_SPEEDS.map((s) => (
                          <option key={s} value={s}>
                            {speedLabel(s)}
                          </option>
                        ))}
                      </select>
                      <span aria-hidden className="pointer-events-none absolute right-1.5 text-[8px]">▼</span>
                    </label>
                    {market && level >= 7 && event.cantonese && (
                      <button type="button" onClick={() => setCantoOpen((v) => !v)} aria-pressed={cantoOpen} className={cx(pill, "h-8 w-8 px-0", cantoOpen && "bg-blush")} title={L("Nghe thêm tiếng Quảng (tuỳ chọn)", "Optional Cantonese listening")} aria-label={L("Tiếng Quảng (tuỳ chọn)", "Optional Cantonese")} data-testid="npc-cantonese">
                        <span lang="zh-Hant" className="font-zh text-[14px] font-bold">粤</span>
                      </button>
                    )}
                    {level >= 7 && event.sichuan && (
                      <button type="button" onClick={() => void speakNpcLine(event.sichuan!.chinese, event.npcId, 1.05)} className={cx(pill, "h-8 w-8 px-0")} title={L("Thử thách nghe: giọng Tứ Xuyên", "Listening challenge: Sichuan-style")} aria-label={L("Nghe giọng Tứ Xuyên", "Sichuan-style listening")} data-testid="npc-sichuan">
                        🎧
                      </button>
                    )}
                    <HeartButton sentence={npc.sentence} level={level} testId="save-npc" compact />
                  </span>
                </div>
                {cantoOpen && event.cantonese && (
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 border-l-2 border-accent pl-2 text-[13px] leading-relaxed" data-testid="cantonese-note">
                    <button type="button" onClick={playCantonese} className="press rounded-sm" title={L("Nghe tiếng Quảng", "Hear it in Cantonese")} data-testid="cantonese-play">
                      ▶ <b lang="yue" className="font-zh text-[15px]">{event.cantonese.yue}</b>
                    </button>
                    <span className="font-mono text-[12px] text-ruby" data-testid="cantonese-jyutping">{event.cantonese.jyutping}</span>
                    <span className="text-charcoal/70">
                      = <span lang="zh-Hans" className="font-zh">{event.cantonese.mandarin}</span> · {storyLabel(event.cantonese.meaningByLang)}
                    </span>
                    {cantoPlayed === false && <span className="text-[11.5px] text-charcoal/55">{L("(thiết bị chưa có giọng tiếng Quảng)", "(no Cantonese voice on this device)")}</span>}
                  </p>
                )}
                {done && option && !option.isOptimal && optimal && !state.needsPractice && (
                  <p className="mt-1 whitespace-normal break-words text-[12.5px] leading-relaxed text-charcoal/75" data-testid="optimal-tip">
                    {L("Cách tự nhiên hơn:", "More natural:")} <span lang="zh-Hans" className="font-zh">{optionChinese(optimal, state.propSelection)}</span>
                  </p>
                )}
              </section>
              )}
            </div>
          </div>
        </div>

        {/* Below the scene: the replies and the speak / next bar, never scrolled. On small screens the dictionary takes this place. */}
        <div className={cx("@container relative flex shrink-0 flex-col gap-2 border-t-[1.5px] border-charcoal bg-paper px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 sm:px-4", dictOpen && "max-lg:hidden")} data-testid="reply-dock">
          {play.isReplay && showChoices && !exploring && (
            <span className="pointer-events-none absolute -top-3 left-3 z-10 whitespace-nowrap border-[1.5px] border-charcoal bg-lavender px-2 py-0.5 text-[11px] font-bold leading-none text-charcoal shadow-[1px_1px_0_var(--ink-shadow)]" data-testid="replay-badge" data-play={play.count + 1}>
              {L(replayBadgeText(play.count).vi, replayBadgeText(play.count).en)}
            </span>
          )}
          {exploring && market ? (
            <MarketExploreOverlay
              mode={exploreMode}
              zone={exploreZone as MarketZoneId}
              onZone={switchZone}
              season={season}
              onSeason={setSeason}
              selected={selected}
              scaleItem={scaleItem}
              targets={discover ? storeProp?.targets : undefined}
              found={foundIds}
              prompt={discover ? storyLabel(storeProp!.promptLabelByLang) : undefined}
              onHear={(h) => void speakProduct(h.word, npcId)}
              onDone={finishExplore}
            />
          ) : exploring ? (
            <StoreExploreOverlay
              mode={exploreMode}
              zone={exploreZone as MeiyijiaZoneId}
              onZone={switchZone}
              selected={selected}
              targets={discover ? storeProp?.targets : undefined}
              found={foundIds}
              prompt={discover ? storyLabel(storeProp!.promptLabelByLang) : undefined}
              event={event}
              onHear={(h) => void speakProduct(h.word, npcId)}
              onDone={finishExplore}
            />
          ) : zonesOpen && story.zones ? (
            <ZoneExplorer
              zones={story.zones}
              services={story.branch?.services}
              current={event.zone}
              explored={explored}
              onVisit={markZone}
              onClose={closeExplorer}
              note={story.branch ? L("Giá, ưu đãi và dịch vụ là dữ liệu mô phỏng để luyện tập, chưa xác minh với chi nhánh thật.", "Prices, offers and services are simulated for practice, not verified with a real branch.") : undefined}
            />
          ) : (
          <>
          {inProp && scaleProp && (
            <div className={cx(softCard, "w-full px-3 py-2")} data-testid="scale-prop">
              <JinScaleVisualizer product={productById(scaleProp.scaleItem ?? "") ?? null} initial={scaleProp.startLiang ?? 10} target={scaleProp.targetLiang} onConfirm={confirmScale} />
            </div>
          )}
          {showChoices && repliesOpen && (
            <div className="flex w-full items-stretch gap-2">
            <div className={cx("grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-2", choices.length >= 4 ? "@5xl:grid-cols-4" : choices.length === 3 && "@3xl:grid-cols-3")} id="story-choice-dock" aria-label={L("Chọn câu trả lời", "Choose your reply")} data-testid="choice-dock">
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
                  marks={o.id === state.selectedOptionId ? spokenMarks : null}
                  onChoose={() => choose(o)}
                />
              ))}
            </div>
            {speakInColumn && (
              <div className="flex w-[150px] shrink-0 flex-col gap-2" data-testid="speak-column">
                {speakButtons(true)}
              </div>
            )}
            </div>
          )}

          {scorecard && (
            <div className={cx(softCard, "grid w-full grid-cols-2 gap-x-3 gap-y-1 px-3 py-1.5", luckin || mixue ? "grid-cols-3 sm:grid-cols-5" : "sm:grid-cols-4")} data-testid="scorecard" data-overall={scorecard.overall}>
              {weightCheck && (
                <span className="col-span-full flex min-w-0 flex-wrap items-center gap-1.5 text-[12.5px]" data-testid="weight-check" data-accuracy={weightCheck}>
                  <span lang="zh-Hans" className="shrink-0 font-zh font-bold">斤两</span>
                  <span className="whitespace-normal break-words">
                    {weightCheck === "exact" ? "✓ " : weightCheck === "close" ? "≈ " : "△ "}
                    <span lang="zh-Hans" className="font-zh">{jinLabel(state.propSelection?.liang ?? 0)}</span>
                    {weightCheck !== "exact" && scaleProp?.targetLiang != null && (
                      <>
                        {" · "}
                        {L("cần", "asked for")} <span lang="zh-Hans" className="font-zh">{jinLabel(scaleProp.targetLiang)}</span>
                      </>
                    )}
                  </span>
                </span>
              )}
              {market && level >= 7 && event.cantonese && (
                <span className="col-span-full flex min-w-0 flex-wrap items-center gap-1.5 text-[12.5px]" data-testid="cantonese-check" data-played={cantoPlayed ?? undefined}>
                  <span lang="zh-Hant" className="shrink-0 font-zh font-bold">粤语</span>
                  <span className="whitespace-normal break-words text-charcoal/70">
                    {cantoPlayed ? "✓ " : "○ "}
                    <span lang="yue" className="font-zh">{event.cantonese.yue}</span> {event.cantonese.jyutping} · {L("tuỳ chọn", "optional")}
                  </span>
                </span>
              )}
              {scorecard.dims.map((d) => (
                <span key={d.dim} className="flex min-w-0 items-center gap-1.5 text-[12.5px]" title={storyLabel(d.tip)} data-testid="score-dim" data-dim={d.dim} data-stars={d.stars}>
                  <span lang="zh-Hans" className="shrink-0 font-zh font-bold">{DIMENSION_LABEL[d.dim].zh}</span>
                  <span className="shrink-0 tracking-tight text-accent" aria-label={`${d.stars}/3`}>{"★".repeat(d.stars)}<span className="text-charcoal/25">{"★".repeat(3 - d.stars)}</span></span>
                </span>
              ))}
            </div>
          )}

          {done && !store && !luckin && !mixue && (!market || (earned && (earned.coins > 0 || earned.achievements.length > 0))) && (
            <div className="flex w-full flex-wrap items-center gap-1.5" data-testid="event-feedback">
              {!market && eventFeedback(state, option).map((d) => (
                <span key={d.dim} className="inline-flex items-center gap-1 border-[1.5px] border-charcoal bg-paper px-1.5 py-0.5 text-[11.5px]" data-testid="feedback-dim" data-dim={d.dim} data-stars={d.stars} title={storyLabel({ en: d.en, vi: d.vi })}>
                  <span lang="zh-Hans" className="font-zh font-bold">{d.zh}</span>
                  <span className="text-[#E2A33A]" aria-label={`${d.stars}/3`}>{"★".repeat(d.stars)}<span className="text-charcoal/20">{"★".repeat(3 - d.stars)}</span></span>
                </span>
              ))}
              {earned && (earned.coins > 0 || earned.achievements.length > 0) && (
                <span className="inline-flex min-w-0 items-center gap-1.5 border-[1.5px] border-charcoal bg-blush px-1.5 py-0.5 text-[11.5px] font-bold" data-testid="earned">
                  {earned.coins > 0 && <span>🪙 +{earned.coins}</span>}
                  {earned.card && story.cards?.[earned.card] && <span lang="zh-Hans" className="font-zh">🃏 {story.cards[earned.card].zh}</span>}
                  {earned.achievements.map((id) => {
                    const a = story.achievements?.find((x) => x.id === id);
                    return a ? <span key={id} lang="zh-Hans" className="font-zh" data-testid="achievement-new">{a.icon} {a.name.zh}</span> : null;
                  })}
                </span>
              )}
            </div>
          )}

          <div className={cx(softCard, cx("flex w-full items-center gap-2 px-2 sm:px-3", speakInColumn ? "h-9" : "h-11"))} data-testid="feedback-bar">
            {feedback}
            {showChoices && (
              <button
                type="button"
                className={cx(pill, "h-8 shrink-0 px-2.5 text-[12px]")}
                aria-expanded={repliesOpen}
                aria-controls="story-choice-dock"
                onClick={() => setRepliesOpen((v) => !v)}
                data-testid="choices-toggle"
              >
                {repliesOpen ? `▾ ${L("Ẩn câu trả lời", "Hide replies")}` : `▴ ${L("Hiện câu trả lời", "Show replies")}`}
              </button>
            )}
          </div>
          </>
          )}
        </div>
      </div>

      {/* The dictionary sits beside the scene (below it on small screens), never on top of it. */}
      {dictOpen && (
        <aside
          className="flex shrink-0 flex-col border-charcoal bg-paper max-lg:h-[48dvh] max-lg:border-t-[1.5px] lg:w-[320px] lg:border-l-[1.5px]"
          aria-label={L("Từ điển", "Dictionary")}
          data-testid="story-dictionary"
        >
          <TitleBar title={L("Từ điển", "Dictionary")} icon="📖" onClose={closeDictionary} />
          <div className="min-h-0 flex-1 overflow-y-auto">
            {snowCard ? <SnowKingCard onSpeak={(t) => void speakWord(t)} onClose={() => setSnowCard(false)} /> : <DictionaryPanel />}
          </div>
        </aside>
      )}

      {arcDone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/45 p-3" role="presentation">
          <div className="w-full max-w-md" role="dialog" aria-modal="true" aria-label={L("Hoàn thành chương", "Chapter complete")} data-testid="arc-complete">
            <WindowCard title={L("Hoàn thành chương", "Chapter complete")} raised bodyClassName="flex flex-col gap-3 p-4">
              <div className="text-center">
                <div className="text-[30px] leading-none" aria-hidden>🎉</div>
                <p lang="zh-Hans" className="mt-2 font-zh text-[20px] font-bold">{arcCard.zh}</p>
                <p className="text-[13.5px] text-charcoal/70">{arcCard.label}</p>
              </div>
              <p className="text-center text-[13.5px] leading-relaxed">
                {L(`Bạn đã xong cả ${arcCard.scenes} cảnh của chương này.`, `You've finished all ${arcCard.scenes} scenes in this chapter.`)}
              </p>
              {next && nextOpen && arcCard.nextZh && (
                <p className="border-[1.5px] border-charcoal/30 bg-cream px-3 py-2 text-[13px]" data-testid="arc-next">
                  {L("Chương tiếp theo", "Next chapter")}: <span lang="zh-Hans" className="font-zh font-bold">{arcCard.nextZh}</span> · {arcCard.nextLabel}
                </p>
              )}
              <div className="flex flex-col gap-2 sm:flex-row-reverse">
                {next && nextOpen && (
                  <button type="button" autoFocus onClick={() => { setArcDone(false); playNext(); }} className={cx(primaryPill, "h-11 flex-1")} data-testid="arc-continue">
                    {L("Sang chương tiếp →", "Next chapter →")}
                  </button>
                )}
                <button type="button" autoFocus={!(next && nextOpen)} onClick={() => { setArcDone(false); onExit(); }} className={cx(pill, "h-11 flex-1")} data-testid="arc-exit">
                  {L("Về bản đồ", "Back to map")}
                </button>
              </div>
            </WindowCard>
          </div>
        </div>
      )}

      {details && practice && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal/40 p-3 sm:items-center" onClick={() => setDetails(false)} role="presentation">
          <div className="max-h-[80dvh] w-full max-w-xl overflow-y-auto" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={L("Chi tiết", "Details")}>
            <WindowCard title={L("Chi tiết", "Details")} raised onClose={() => setDetails(false)} bodyClassName="p-3">
              <SpeakingResultCard practice={practice} onRetry={() => { setDetails(false); speak(); }} layout="wide" />
            </WindowCard>
          </div>
        </div>
      )}
    </GlossLayer>
  );
}
