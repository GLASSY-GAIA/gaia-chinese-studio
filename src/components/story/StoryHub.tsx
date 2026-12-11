"use client";
import { useState } from "react";
import { L } from "@/i18n/messages";
import { STORIES, type StoryMeta } from "@/data/stories";
import { isArcDone, isArcUnlocked, isEventDone, isLevelUnlocked, levelStats, nextEventIn, scaffoldingFor } from "@/lib/story/storyEngine";
import { useStoryProgress } from "@/lib/story/progressStore";
import { storyLabel, storyTr, useStoryTrVersion } from "@/lib/story/storyText";
import type { HskStage, StoryEvent, StoryLevel } from "@/types/story";
import { SectionIcon } from "@/components/icons/SectionPixelIcons";
import { cx } from "../ui/primitives";
import { pill, pillBase, pillIdle, pillWarm, primaryPill, softCard, StoryIcon } from "./storyUi";

/*
 * The Story Hub: calm and scalable as the library grows.
 *   Story switcher (pills: icon · title · %) → HSK strip (one scrollable pill bar) →
 *   the selected band only: summary, ▶ Continue, a slim progress bar, airy chapter rows with scene pills.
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

function Slim({ value }: { value: number }) {
  return (
    <span className="block h-1.5 w-full bg-[#F1E7DE]" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <span className="block h-full bg-[#D7282F] transition-[width]" style={{ width: `${value}%` }} />
    </span>
  );
}

export function StoryHub({ story, stories = STORIES, onStory, selected, onSelect, onPlay }: { story: StoryMeta; stories?: StoryMeta[]; onStory(id: string): void; selected: HskStage; onSelect(l: HskStage): void; onPlay(e: StoryEvent): void }) {
  useStoryTrVersion();
  const progress = useStoryProgress((s) => s.progress);
  const levels = story.levels();
  const level = levels.find((l) => l.level === selected) ?? levels[0];
  const unlocked = isLevelUnlocked(levels, level.level, progress);
  const st = levelStats(level, progress);
  const pct = st.events ? Math.round((st.eventsDone / st.events) * 100) : 0;
  const next = nextEventIn(level, progress);
  const sc = scaffoldingFor(level.level);
  const [about, setAbout] = useState(false);

  return (
    <div className="mx-auto flex max-w-[960px] flex-col gap-4" data-testid="story-pane">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="flex shrink-0 items-center gap-2 font-pixel text-lg tracking-wide" data-testid="pane-title">
          <SectionIcon section="story" />
          {L("CỐT TRUYỆN", "STORY")}
        </h1>
        {/* Story switcher */}
        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1" role="tablist" aria-label={L("Chọn câu chuyện", "Choose a story")} data-testid="story-switcher">
          {stories.map((s) => {
            const on = s.id === story.id;
            return (
              <button key={s.id} type="button" role="tab" aria-selected={on} onClick={() => onStory(s.id)} data-testid="story-tab" data-story={s.id} className={cx(pillBase, "h-10 shrink-0 pr-4", on ? pillWarm : pillIdle)}>
                <StoryIcon size={22} />
                <span lang="zh-Hans" className="font-zh">{s.titleByLang.zh.split("：")[0]}</span>
                <span className="font-mono text-[11px] text-charcoal/60">{storyPercent(s.levels(), progress)}%</span>
              </button>
            );
          })}
        </div>
      </div>

      <section className={cx(softCard, "flex flex-col gap-1 px-5 py-4")}>
        <h2 lang="zh-Hans" className="whitespace-normal break-words font-zh text-[20px] font-bold leading-snug text-[#B71F26]">《{story.titleByLang.zh}》</h2>
        <p className="whitespace-normal break-words text-[14px] leading-relaxed text-charcoal/75">
          {storyLabel(story.titleByLang)} · {storyLabel(story.taglineByLang)}
        </p>
      </section>

      {/* HSK strip */}
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label={L("Cấp độ", "Levels")} data-testid="hsk-strip">
        {levels.map((lv) => {
          const open = isLevelUnlocked(levels, lv.level, progress);
          const s = levelStats(lv, progress);
          const p = s.events ? Math.round((s.eventsDone / s.events) * 100) : 0;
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
              className={cx(pillBase, "h-9 shrink-0 font-mono", on ? "border-transparent bg-[#2B2438] text-white" : pillIdle)}
            >
              HSK {lv.level}
              {!open ? <Lock /> : s.complete ? <span aria-label={L("Hoàn thành", "Complete")}>✓</span> : p > 0 ? <span className={cx("text-[11px]", on ? "text-white/75" : "text-charcoal/55")}>• {p}%</span> : null}
            </button>
          );
        })}
      </div>

      {/* Focused band */}
      <section className={cx(softCard, "flex flex-col")} data-testid="arc-list">
        <header className="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 pb-3 pt-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-mono text-[12px] text-charcoal/55">HSK {level.level}</span>
              <span className="whitespace-normal break-words text-[16px] font-bold text-[#2B2438]">{storyLabel(level.competencyByLang)}</span>
              <span className="text-[11.5px] text-charcoal/55" data-testid="mode-badge">· {MODE_LABEL[sc.mode]()}</span>
            </div>
            <div className="mt-1 font-mono text-[11.5px] text-charcoal/55">
              {st.arcsDone}/{st.arcs} {L("Chặng", "Arcs")} · {st.eventsDone}/{st.events} {L("Cảnh", "Events")}
            </div>
          </div>
          {next && unlocked && (
            <button type="button" className={cx(primaryPill, "h-11")} onClick={() => onPlay(next)} data-testid="continue-level">
              ▶ {st.eventsDone ? L("Chơi tiếp", "Continue") : L("Bắt đầu", "Start")}
            </button>
          )}
        </header>
        <div className="px-5 pb-2">
          <Slim value={pct} />
        </div>
        <ol>
          {level.arcs.map((arc, ai) => {
            const open = unlocked && isArcUnlocked(level, ai, progress);
            const done = isArcDone(progress, arc);
            return (
              <li key={arc.id} className={cx("flex flex-col gap-2 border-t border-[rgba(43,36,56,0.06)] px-5 py-3.5 md:flex-row md:items-center md:gap-4", !open && "opacity-50")} data-testid="arc-row">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-mono text-[11.5px] text-charcoal/50">{L("Chặng", "Arc")} {arc.order}</span>
                    <span lang="zh-Hans" className="font-zh text-[16px] font-bold text-[#2B2438]">{arc.titleByLang.zh}</span>
                    <span className="whitespace-normal break-words text-[13.5px] text-charcoal/70">{storyTr(arc.titleByLang, arc.titleByLang.zh)}</span>
                    {done && <span className="text-[13px] text-[#D7282F]" aria-label={L("Hoàn thành", "Complete")}>✓</span>}
                    {!open && <Lock />}
                  </div>
                  <p className="mt-0.5 whitespace-normal break-words text-[13px] leading-relaxed text-charcoal/60">{storyLabel(arc.summaryByLang)}</p>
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
                        title={count ? L(`Đã chơi ${count} lần · lần sau có lời thoại mới`, `Played ${count}× · next replay uses new wording`) : storyTr(ev.titleByLang, ev.titleByLang.zh) ?? undefined}
                        className={cx(pillBase, "h-9", evDone ? pillWarm : pillIdle)}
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
      </section>

      <div>
        <button type="button" className={cx(pill, "h-8 text-[12px] font-normal")} aria-expanded={about} onClick={() => setAbout((v) => !v)}>
          ⓘ {L("Cách chơi", "How it works")}
        </button>
        {about && (
          <p className="mt-2 max-w-[70ch] whitespace-normal break-words text-[13px] leading-relaxed text-charcoal/65">
            {L(
              "Thế giới vẫn là một nhà hàng Haidilao thật; ngôn ngữ, tình huống xã hội và trách nhiệm của bạn tăng dần theo cấp. Di chuột lên đồ vật trong cảnh để xem từ, bấm để tra từ điển.",
              "The world stays one real Haidilao restaurant; the language, the social stakes and your responsibilities grow with each level. Hover objects in the scene to see the word, click to open the dictionary.",
            )}
          </p>
        )}
      </div>
    </div>
  );
}
