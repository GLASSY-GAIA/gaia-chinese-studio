"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_STORY_ID, findStoryEvent, STORIES, storyById } from "@/data/stories";
import { useSaved } from "@/lib/state/saved";
import { validateStory } from "@/lib/story/choiceValidator";
import { setActiveStory, useStoryProgress } from "@/lib/story/progressStore";
import { setStoryTrContext } from "@/lib/story/storyText";
import { isLevelUnlocked, levelStats } from "@/lib/story/storyEngine";
import type { HskStage, StoryEvent } from "@/types/story";
import { StoryHub } from "./StoryHub";
import { StoryPlayer } from "./StoryPlayer";

/*
 * 故事 STORY: the hub (story switcher, HSK strip, chapters) and the full-screen scene player.
 * Stories come from the registry in src/data/stories; adding one needs no UI change.
 */

const ACTIVE_KEY = "gaia_zh_studio_story_active";

let validated = false;

export function StoryView() {
  const hydrate = useStoryProgress((s) => s.hydrate);
  const progress = useStoryProgress((s) => s.progress);
  const hydrated = useStoryProgress((s) => s.hydrated);
  const loadSaved = useSaved((s) => s.load);
  const [storyId, setStoryId] = useState(DEFAULT_STORY_ID);
  const story = storyById(storyId);
  const levels = story.levels();
  useEffect(() => {
    setActiveStory(story);
    setStoryTrContext(story.translationContext);
  }, [story]);
  useEffect(() => {
    hydrate();
    void loadSaved();
    const saved = localStorage.getItem(ACTIVE_KEY);
    // Read after mount so the server render and first client render match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved && STORIES.some((s) => s.id === saved)) setStoryId(saved);
    // Startup integrity check (dev only): every turn has a right and a wrong reply.
    if (!validated && process.env.NODE_ENV !== "production") {
      validated = true;
      for (const s of STORIES) {
        const issues = validateStory(s.levels());
        if (issues.length) console.warn(`[story] ${s.id}: ${issues.length} turn(s) break the multiple-choice rule`, issues.slice(0, 5));
      }
    }
  }, [hydrate, loadSaved]);
  const [selected, setSelected] = useState<HskStage>(1);
  const [playing, setPlaying] = useState<{ event: StoryEvent; n: number; turn: number } | null>(null);
  // Open on the highest unlocked, unfinished band once progress is known.
  const picked = useRef<string | null>(null);
  useEffect(() => {
    if (!hydrated || picked.current === story.id) return;
    picked.current = story.id;
    const open = levels.filter((l) => isLevelUnlocked(levels, l.level, progress) && !levelStats(l, progress).complete);
    setSelected((open[0] ?? levels.filter((l) => isLevelUnlocked(levels, l.level, progress)).pop() ?? levels[0]).level);
  }, [hydrated, levels, progress, story.id]);
  const play = useCallback((e: StoryEvent) => {
    const f = findStoryEvent(e.id);
    if (f) setSelected(f.level.level);
    setPlaying((p) => ({ event: e, n: (p?.n ?? 0) + 1, turn: 0 }));
  }, []);
  const switchStory = (id: string) => {
    setStoryId(id);
    try {
      localStorage.setItem(ACTIVE_KEY, id);
    } catch {
      /* private mode */
    }
  };

  return (
    <>
      <StoryHub story={story} onStory={switchStory} selected={selected} onSelect={setSelected} onPlay={play} />
      {playing && (
        <StoryPlayer
          key={`${playing.event.id}:${playing.n}`}
          levels={levels}
          event={playing.event}
          turn={playing.turn}
          onTurnDone={() => setPlaying((p) => (p ? { ...p, n: p.n + 1, turn: p.turn + 1 } : p))}
          onExit={() => setPlaying(null)}
          onPlay={play}
        />
      )}
    </>
  );
}
