"use client";
import { useEffect, useRef, useState } from "react";
import { prefetchSceneSound, prefetchSoundscape } from "@/lib/story/soundscapeEngine";
import { sceneSoundFor } from "@/lib/story/sceneAmbience";
import { SKILL_LABEL, SKILLS, skillMeters } from "@/lib/story/skillMeters";
import { L } from "@/i18n/messages";
import { STORIES, type StoryMeta } from "@/data/stories";
import { isArcDone, isArcUnlocked, isEventDone, isLevelUnlocked, levelStats, nextEventIn, scaffoldingFor } from "@/lib/story/storyEngine";
import { useStoryProgress } from "@/lib/story/progressStore";
import { warmSceneOpening } from "@/lib/story/npcPrefetch";
import { storyRewards } from "@/lib/story/rewards";
import { storyLabel, storyTr, useStoryTrVersion } from "@/lib/story/storyText";
import type { HskStage, StoryEvent, StoryLevel } from "@/types/story";
import { SectionIcon } from "@/components/icons/SectionPixelIcons";
import { cx, Meter, Tag, WindowCard } from "../ui/primitives";
import { pill, pillBase, pillIdle, pillOn, pillWarm, primaryPill, StoryIcon } from "./storyUi";

/*
 * The Story Hub: calm and scalable as the library grows.
 *   A vertical list of story cards (icon · title · tagline · HSK range · progress). The active card
 *   expands in place: rewards → HSK strip → the selected band (▶ Continue, progress, chapter rows
 *   with scene pills) → How it works. Tapping the open card folds it back to its summary.
 */

const MODE_LABEL = {
  supported: () => L("Hỗ trợ", "Supported"),
  guided: () => L("Hướng dẫn", "Guided"),
  immersion: () => L("Đắm chìm", "Immersion"),
};

function storyPercent(levels: StoryLevel[], progress: Parameters<typeof levelStats>[1]) {
  let done = 0;
  let all = 0;
  for (const l of levels) {
    const s = levelStats(l, progress);
    done += s.eventsDone;
    all += s.events;
  }
  return all ? Math.round((done / all) * 100) : 0;
}

function Lock() {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" aria-hidden className="inline-block">
      <path d="M3.5 5V3.6a2.5 2.5 0 0 1 5 0V5" stroke="currentColor" strokeWidth={1.4} fill="none" />
      <rect x={2} y={5} width={8} height={6} fill="currentColor" />
    </svg>
  );
}

export function StoryHub({ story, stories = STORIES, onStory, selected, onSelect, onPlay }: { story: StoryMeta; stories?: StoryMeta[]; onStory(id: string): void; selected: HskStage; onSelect(l: HskStage): void; onPlay(e: StoryEvent): void }) {
  useStoryTrVersion();
  useEffect(() => prefetchSoundscape(story.soundscape), [story.soundscape]);
  const progress = useStoryProgress((s) => s.progress);
  const levels = story.levels();
  const level = levels.find((l) => l.level === selected) ?? levels[0];
  const unlocked = isLevelUnlocked(levels, level.level, progress);
  const st = levelStats(level, progress);
  const pct = st.events ? Math.round((st.eventsDone / st.events) * 100) : 0;
  const next = nextEventIn(level, progress);
  const sc = scaffoldingFor(level.level);
  // The scene behind Start/Continue speaks the instant it opens: its first line is fetched now.
  useEffect(() => {
    if (next && unlocked) {
      warmSceneOpening(story, next, level.level, useStoryProgress.getState().progress);
      prefetchSceneSound(sceneSoundFor(next)); // and its rain / traffic / trains
    }
  }, [next, unlocked, story, level.level]);
  const [about, setAbout] = useState(false);
  // Which card is expanded: the active story by default; tapping it again folds it back to the summary.
  const [openId, setOpenId] = useState<string | null>(story.id);
  const openRef = useRef<HTMLLIElement>(null);
  const toggle = (id: string) => {
    if (id === story.id) {
      setOpenId((o) => (o === id ? null : id));
      return;
    }
    onStory(id);
    setOpenId(id);
  };
  // Keep the newly opened card's header in view (the card above it may just have folded).
  const firstOpen = useRef(true);
  useEffect(() => {
    if (firstOpen.current) {
      firstOpen.current = false;
      return;
    }
    if (openId) openRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [openId]);
  const rewards = storyRewards(story, progress);

  return (
    <div className="mx-auto flex max-w-[960px] flex-col gap-4" data-testid="story-pane">
      <h1 className="flex shrink-0 items-center gap-2 font-pixel text-xl tracking-wide" data-testid="pane-title">
        <SectionIcon section="story" />
        {L("CỐT TRUYỆN", "STORY")}
      </h1>

      {/* Story list: one card per story, stacked vertically; the open card expands in place to its full detail */}
      <ul className="flex flex-col gap-3" aria-label={L("Chọn câu chuyện", "Choose a story")} data-testid="story-switcher">
        {stories.map((s) => {
          const on = s.id === story.id;
          const expanded = on && openId === s.id;
          const lv = s.levels();
          const pctAll = storyPercent(lv, progress);
          const lo = Math.min(...lv.map((x) => x.level));
          const hi = Math.max(...lv.map((x) => x.level));
          const bodyId = `story-detail-${s.id}`;
          return (
            <li
              key={s.id}
              ref={expanded ? openRef : undefined}
              className={cx("flex flex-col border-[1.5px] border-charcoal bg-paper", expanded ? "shadow-[3px_3px_0_var(--color-ink-soft)]" : "shadow-[1.5px_1.5px_0_var(--color-ink-soft)]")}
              data-testid="story-card"
              data-story={s.id}
              data-open={expanded || undefined}
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={bodyId}
                onClick={() => toggle(s.id)}
                data-testid="story-tab"
                data-story={s.id}
                className={cx("flex w-full items-start gap-3 px-4 py-3 text-left", expanded ? "bg-blush" : "hover:bg-blush-soft")}
              >
                <span className="mt-0.5 shrink-0">
                  <StoryIcon size={32} icon={s.icon} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span lang="zh-Hans" className="font-zh text-[17px] font-bold leading-snug text-charcoal">
                    {s.titleByLang.zh}
                  </span>
                  <span className={cx("whitespace-normal break-words text-[13.5px] leading-relaxed text-charcoal/70", !expanded && "line-clamp-2")}>{storyLabel(s.taglineByLang)}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span data-testid="story-hsk-range"><Tag className="bg-paper font-mono">HSK {lo === hi ? lo : `${lo}–${hi}`}</Tag></span>
                    <Meter value={pctAll} color="bg-accent" className="w-[140px] max-w-full" />
                    <span className="font-mono text-[12px] text-charcoal/65" data-testid="story-percent">{pctAll}%</span>
                  </span>
                </span>
                <span aria-hidden className={cx("mt-1 shrink-0 font-mono text-[14px] text-charcoal/70 transition-transform", expanded && "rotate-90")}>▶</span>
                <span className="sr-only">{expanded ? L("Thu gọn", "Collapse") : L("Mở rộng", "Expand")}</span>
              </button>
              {expanded && (
                <div id={bodyId} className="flex flex-col gap-4 border-t-[1.5px] border-charcoal px-4 py-4" data-testid="story-detail">
            {/* Rewards folded into one summary line (title and tagline sit in the card summary above) */}
            <section className="flex flex-col gap-1.5" data-testid="story-header">
              {(rewards || story.achievements || story.cards) && (
                <details className="group mt-1">
                  <summary className="flex w-fit cursor-pointer list-none items-center gap-3 text-[13px] text-charcoal/75 [&::-webkit-details-marker]:hidden" data-testid="rewards-summary">
                    <span className="font-mono" data-testid={rewards ? "story-coins" : "coins"}>🪙 {rewards ? rewards.coins : (progress.coins ?? 0)}</span>
                    {rewards && (
                      <span className="font-mono">
                        🏅 {[...rewards.badges, rewards.trophy].filter((b) => b.earned).length}/{rewards.badges.length + 1}
                      </span>
                    )}
                    {story.achievements && (
                      <span className="font-mono">
                        🏅 {story.achievements.filter((a) => progress.achievements?.includes(a.id)).length}/{story.achievements.length}
                      </span>
                    )}
                    {story.cards && (
                      <span className="font-mono" data-testid="cards">
                        🃏 {(progress.rewardedArcs ?? []).filter((id) => story.cards?.[id]).length}/{Object.keys(story.cards).length}
                      </span>
                    )}
                    <span className="underline decoration-dotted underline-offset-2">
                      <span className="group-open:hidden">{L("Xem phần thưởng", "See rewards")}</span>
                      <span className="hidden group-open:inline">{L("Ẩn", "Hide")}</span>
                    </span>
                  </summary>
                  {story.skillMeters && (
                    <div className="mt-2 grid grid-cols-3 gap-x-3 gap-y-1 sm:grid-cols-6" data-testid="skill-meters">
                      {(() => {
                        const m = skillMeters(levels, progress);
                        return SKILLS.map((s) => (
                          <span key={s} className="flex min-w-0 flex-col gap-0.5 text-[12px]" data-testid="skill-meter" data-skill={s} data-value={m[s]} title={storyLabel({ en: SKILL_LABEL[s].en, vi: SKILL_LABEL[s].vi })}>
                            <span className="flex items-baseline gap-1">
                              <span lang="zh-Hans" className="font-zh font-bold">{SKILL_LABEL[s].zh}</span>
                              <span className="min-w-0 truncate text-charcoal/60">{storyLabel({ en: SKILL_LABEL[s].en, vi: SKILL_LABEL[s].vi })}</span>
                              <span className="ml-auto font-mono">{m[s]}</span>
                            </span>
                            <span className="h-1.5 w-full overflow-hidden bg-charcoal/10">
                              <span className="block h-full bg-accent" style={{ width: `${m[s]}%` }} />
                            </span>
                          </span>
                        ));
                      })()}
                    </div>
                  )}
                  <div className="mt-2 flex flex-wrap gap-1.5" data-testid="story-rewards">
                    {rewards &&
                      [...rewards.badges, rewards.trophy].map((b) => (
                        <span
                          key={b.id}
                          data-testid="story-badge"
                          data-badge={b.id}
                          data-earned={b.earned || undefined}
                          title={`${b.zh} · ${storyLabel({ en: b.en, vi: b.vi })}${b.earned ? "" : ` · ${L("chưa đạt", "not yet earned")}`}`}
                          className={cx("inline-flex h-7 items-center gap-1 border-[1.5px] px-2 text-[12px]", b.earned ? "border-charcoal bg-blush" : "border-dashed border-charcoal/35 text-charcoal/45")}
                        >
                          <span aria-hidden className={b.earned ? "" : "grayscale"}>{b.emoji}</span>
                          <span lang="zh-Hans" className="font-zh">{b.zh}</span>
                        </span>
                      ))}
                    {story.achievements?.map((a) => {
                      const got = progress.achievements?.includes(a.id);
                      return (
                        <span key={a.id} className={cx("inline-flex h-7 items-center gap-1 border-[1.5px] px-2 text-[12px]", got ? "border-charcoal bg-blush" : "border-dashed border-charcoal/35 text-charcoal/45")} data-testid="achievement" data-got={got || undefined} title={`${storyLabel({ en: a.name.en, vi: a.name.vi })}: ${storyLabel(a.rule)}`}>
                          <span aria-hidden className={cx(!got && "grayscale")}>{a.icon}</span>
                          <span lang="zh-Hans" className="font-zh">{a.name.zh}</span>
                        </span>
                      );
                    })}
                  </div>
                </details>
              )}
            </section>

            {/* HSK picker: compact chips that wrap (never a sideways scroller) */}
            <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label={L("Cấp độ", "Levels")} data-testid="hsk-strip">
              <span className="mr-1 hidden font-mono text-[12px] text-charcoal/60 sm:inline">HSK</span>
              {levels.map((lv) => {
                const open = isLevelUnlocked(levels, lv.level, progress);
                const s = levelStats(lv, progress);
                const on = lv.level === level.level;
                const lockTip = L(`Hoàn thành HSK ${lv.level - 1} để mở khoá`, `Complete HSK ${lv.level - 1} to unlock`);
                return (
                  <button
                    key={lv.level}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    disabled={!open}
                    onClick={() => onSelect(lv.level)}
                    title={open ? storyLabel(lv.competencyByLang) : lockTip}
                    aria-label={open ? `HSK ${lv.level}` : `HSK ${lv.level} · ${lockTip}`}
                    data-testid={`level-${lv.level}`}
                    data-locked={!open || undefined}
                    className={cx(pillBase, "h-8 w-[34px] shrink-0 justify-center px-0 font-mono text-[13px]", on ? pillOn : pillIdle, !open && "border-dashed opacity-45")}
                  >
                    {lv.level}
                    {open && s.complete ? <span className="text-[11px]" aria-label={L("Hoàn thành", "Complete")}>✓</span> : null}
                  </button>
                );
              })}
            </div>

            {/* Focused band */}
            <WindowCard
              title={`HSK ${level.level} · ${storyLabel(level.competencyByLang)}`}
              tone="blush"
              actions={<Tag className="bg-paper"><span data-testid="mode-badge">{MODE_LABEL[sc.mode]()}</span></Tag>}
              className="flex flex-col"
              bodyClassName="flex flex-col"
            >
              <div data-testid="arc-list" className="flex flex-col">
                <header className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <span className="font-mono text-[12px] text-charcoal/65">
                      {st.arcsDone}/{st.arcs} {L("Chặng", "Arcs")} · {st.eventsDone}/{st.events} {L("Cảnh", "Events")}
                    </span>
                    <Meter value={pct} color="bg-accent" className="max-w-[360px]" />
                  </div>
                  {next && unlocked && (
                    <button type="button" className={cx(primaryPill, "h-10")} onClick={() => onPlay(next)} data-testid="continue-level">
                      ▶ {st.eventsDone ? L("Chơi tiếp", "Continue") : L("Bắt đầu", "Start")}
                    </button>
                  )}
                </header>
                <ol>
                  {level.arcs.map((arc, ai) => {
                    const open = unlocked && isArcUnlocked(level, ai, progress);
                    const done = isArcDone(progress, arc);
                    return (
                      <li key={arc.id} className={cx("flex flex-col gap-2 border-t border-dashed border-charcoal/25 px-4 py-3", !open && "opacity-50")} data-testid="arc-row">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="font-mono text-[11.5px] text-charcoal/55">{L("Chặng", "Arc")} {arc.order}</span>
                            <span lang="zh-Hans" className="font-zh text-[16px] font-bold text-charcoal">{arc.titleByLang.zh}</span>
                            <span className="whitespace-normal break-words text-[13.5px] text-charcoal/70">{storyTr(arc.titleByLang, arc.titleByLang.zh)}</span>
                            {done && <span className="text-[13px] text-accent" aria-label={L("Hoàn thành", "Complete")}>✓</span>}
                            {!open && <Lock />}
                          </div>
                          <p className="mt-0.5 line-clamp-2 whitespace-normal break-words text-[13px] leading-relaxed text-charcoal/65">{storyLabel(arc.summaryByLang)}</p>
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
                                onPointerEnter={() => open && warmSceneOpening(story, ev, level.level, progress)}
                                onFocus={() => open && warmSceneOpening(story, ev, level.level, progress)}
                                data-testid="event-button"
                                data-event={ev.id}
                                data-done={evDone || undefined}
                                title={count ? L(`Đã chơi ${count} lần · lần sau có lời thoại mới`, `Played ${count}× · next replay uses new wording`) : storyTr(ev.titleByLang, ev.titleByLang.zh) ?? undefined}
                                className={cx(pillBase, "h-8 px-2.5", evDone ? pillWarm : pillIdle)}
                              >
                                <span lang="zh-Hans" className="font-zh">{ev.titleByLang.zh}</span>
                                {evDone && <span aria-hidden className="text-[12px]">{needs ? "△" : "✓"}</span>}
                              </button>
                            );
                          })}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </WindowCard>

            <div>
              <button type="button" className={cx(pill, "h-8 text-[12px] font-normal")} aria-expanded={about} onClick={() => setAbout((v) => !v)}>
                ⓘ {L("Cách chơi", "How it works")}
              </button>
              {about && (
                <p className="mt-2 max-w-[70ch] whitespace-normal break-words text-[13px] leading-relaxed text-charcoal/70">
                  {storyLabel(story.aboutByLang)}
                </p>
              )}
            </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
