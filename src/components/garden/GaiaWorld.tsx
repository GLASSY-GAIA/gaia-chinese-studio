"use client";
import { L } from "@/i18n/messages";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { playChime } from "@/lib/audio/chimes";
import { catalogEntry, GARDEN_CATALOG, type GardenCatalogId, type GardenEntityType, type GardenStage, isUnlocked, MAX_PROJECT_XP, STAGE_NAME_VI, stageBand, stageSteps, tierFor } from "@/lib/garden/catalog";
import { type GardenSnap, isoWeekKey, loadWeeks, onWeeksChange, previousWeek, sceneForWeek, setWeekScene, type WeekRecord, weekAchievements, weekLabel, weekMinutes, weekXp } from "@/lib/garden/weekly";
import { type GardenBgId, useGardenBg } from "@/lib/garden/backgrounds";
import { crop, gardenSprite } from "@/lib/garden/sprites";
import { SoundEffectsEngine } from "@/lib/audio/chiptune";
import { celebrateOnce } from "@/lib/celebrations";
import { dayKey } from "@/lib/xp/rules";
import type { GardenView } from "@/lib/garden/engine";
import { unallocatedXp } from "@/lib/garden/engine";
import { useGarden, useGardenView, usePendingMilestone } from "@/lib/state/garden";
import { useProgress } from "@/lib/state/progress";
import { useSettings } from "@/lib/state/settings";
import { useSaved } from "@/lib/state/saved";
import { isDue } from "@/lib/srs/speaking";
import { companionLines } from "@/lib/gamify/companion";
import { XP_RULES } from "@/lib/xp/rules";
import { Button, cx, Meter, RetroPopup, Segmented, WindowCard } from "../ui/primitives";
import { GardenSprite, PixelArt } from "./PixelArt";
import { GardenBgButton, GardenSceneButton } from "./GardenBackgrounds";
import { type DioramaEntity, GardenDiorama } from "./GardenDiorama";
import { PixelBurst } from "./Particles";

/*
 * THE GAIA WORLD — one active project at a time (a tree or a companion), grown only by speaking XP.
 * Milestones at 40 / 120 / 250 XP. Finished projects stay in the garden as decorations.
 */

let weeksCache: Record<string, WeekRecord> | null = null;
const subscribeWeeks = (fn: () => void) =>
  onWeeksChange(() => {
    weeksCache = null;
    fn();
  });
const getWeeks = () => (weeksCache ??= loadWeeks());
const noWeeks: Record<string, WeekRecord> = {};


function displayName(p: GardenView) {
  return p.nickname || catalogEntry(p.catalogId)?.nameVi || p.catalogId;
}

function SoundToggles() {
  const [open, setOpen] = useState(false);
  const mute = useSettings((s) => s.settings.sfxMute);
  const update = useSettings((s) => s.update);
  const rows: Array<[keyof typeof mute, string]> = [
    ["garden", L("Âm thanh khu vườn", "Garden sounds")],
    ["chimes", L("Chuông khi nhận XP", "Chime on XP")],
    ["ui", L("Tiếng bấm nút", "Button clicks")],
  ];
  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title={L("Âm thanh", "Sound")}
      tone="sage"
      width={220}
      trigger={(p) => (
        <Button size="sm" variant="ghost" {...p}>
          {L("♪ Âm thanh", "♪ Sound")}
        </Button>
      )}
    >
      <div className="space-y-2 p-3 text-xs">
        {rows.map(([k, label]) => (
          <label key={k} className="flex items-center gap-2">
            <input type="checkbox" checked={!mute[k]} onChange={(e) => update({ sfxMute: { ...mute, [k]: !e.target.checked } })} />
            {label}
          </label>
        ))}
      </div>
    </RetroPopup>
  );
}

function Picker({ onPick, carry, lifetime, onCancel }: { onPick: (id: GardenCatalogId) => void; carry: number; lifetime: number; onCancel?: () => void }) {
  const [type, setType] = useState<GardenEntityType | "all">("all");
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);
  const list = GARDEN_CATALOG.filter((c) => type === "all" || c.type === type).sort((a, b) => a.unlockXp - b.unlockXp || (a.type === b.type ? 0 : a.type === "tree" ? -1 : 1));
  const count = (t: GardenEntityType) => GARDEN_CATALOG.filter((c) => c.type === t).length;
  return (
    <WindowCard title={L("Chọn dự án mới", "Pick a new project")} tone="sage" onClose={onCancel}>
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Segmented<GardenEntityType | "all">
            label={L("Loại", "Type")}
            value={type}
            onChange={setType}
            options={[
              { value: "all", label: `${L("Tất cả", "All")} (${GARDEN_CATALOG.length})` },
              { value: "tree", label: `🌳 ${L("Trồng cây", "Plants")} (${count("tree")})` },
              { value: "animal", label: `🐾 ${L("Nuôi bạn đồng hành", "Companions")} (${count("animal")})` },
            ]}
          />
          <p className="text-xs text-charcoal/60">
            {L("Mỗi lần chỉ một dự án.", "One project at a time.")} {carry > 0 ? <b>{carry} {L("XP chưa dùng sẽ chuyển vào ngay.", "unused XP will carry over right away.")}</b> : L("Luyện nói để nó lớn lên.", "Practise speaking to help it grow.")} {L("Bạn đang có", "You have")} <b className="tabular-nums">{lifetime} XP</b>.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" data-testid="picker-grid">
          {list.map((c) => {
            const open = isUnlocked(c, lifetime);
            const tier = tierFor(c.unlockXp);
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-disabled={!open}
                  data-locked={!open || undefined}
                  title={open ? undefined : L(`Cần ${c.unlockXp} XP luyện nói`, `Needs ${c.unlockXp} speaking XP`)}
                  onClick={() => (open ? onPick(c.id) : setToast(L(`Cần đạt ${c.unlockXp} XP luyện nói để mở khóa ${c.nameVi}!`, `Reach ${c.unlockXp} speaking XP to unlock ${c.nameVi}!`)))}
                  className={cx(
                    "press relative flex h-full w-full flex-col items-center gap-2 rounded-md border-[1.5px] bg-paper p-3 pt-7 text-center",
                    open ? "border-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-sage/40" : "cursor-not-allowed border-charcoal/35 shadow-[2px_2px_0_var(--accent-shadow)] hover:bg-cream",
                  )}
                >
                  <span className="absolute left-2 top-2 font-pixel text-[9.5px] text-charcoal/55">{L("Hạng", "Tier")} {tier.tier} · {tier.name}</span>
                  <span className={cx("stamp absolute right-2 top-1.5 text-[10.5px]", open ? "bg-sage" : "bg-cream")}>
                    {open ? (c.unlockXp === 0 ? L("✓ Mở sẵn · 0 XP", "✓ Unlocked · 0 XP") : L(`✓ Đã mở · ${c.unlockXp} XP`, `✓ Unlocked · ${c.unlockXp} XP`)) : `🔒 ${c.unlockXp} XP`}
                  </span>
                  <span className="flex h-28 items-end">
                    <span className="flex h-[88px] w-[88px] items-end justify-center" data-testid="picker-preview">
                      <GardenSprite catalogId={c.id} stage={4} size={88} />
                    </span>
                  </span>
                  <span className={cx("text-sm font-bold", !open && "text-charcoal/75")}>{c.nameVi}</span>
                  <span className="text-[11px] leading-snug text-charcoal/60">{c.blurbVi}</span>
                  {!open && (
                    <span className="mt-auto w-full space-y-1 pt-1">
                      <Meter value={(lifetime / c.unlockXp) * 100} segments={10} className="h-2" color="bg-lavender-deep" />
                      <span className="block font-mono text-[10.5px] tabular-nums text-charcoal/65">
                        {lifetime} / {c.unlockXp} XP · {L("còn thiếu", "need")} {c.unlockXp - lifetime} XP
                      </span>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {toast && (
        <div role="status" className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 border-[1.5px] border-charcoal bg-paper px-3 py-2 text-[13px] font-semibold shadow-[2px_2px_0_var(--ink-shadow)] md:bottom-8">
          🔒 {toast}
        </div>
      )}
    </WindowCard>
  );
}

function MilestoneBanner({ project, stage, onDone, onPickNext }: { project: GardenView; stage: number; onDone: () => void; onPickNext: () => void }) {
  useEffect(() => {
    if (celebrateOnce(`stage:${project.id}:${stage}`)) SoundEffectsEngine.play("stage_up");
  }, [project.id, stage]);
  const st = stage as GardenStage;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="absolute inset-x-4 top-4 z-[120] mx-auto flex max-w-md flex-col items-center gap-2 border-[1.5px] border-charcoal bg-paper p-4 text-center shadow-[2px_2px_0_var(--ink-shadow)]"
      role="status"
    >
      <span className="stamp bg-lavender font-pixel text-[12px]">STAGE {stage}</span>
      <div className="flex items-end gap-3">
        <GardenSprite catalogId={project.catalogId} stage={Math.max(0, st - 1) as GardenStage} scale={project.type === "tree" ? 2 : 3} />
        <span className="pb-3 font-pixel text-[14px] text-charcoal/60">→</span>
        <GardenSprite catalogId={project.catalogId} stage={st} scale={project.type === "tree" ? 3 : 4} />
      </div>
      <p className="text-base font-bold">
        {displayName(project)}: {STAGE_NAME_VI[project.type][st]}!
      </p>
      <p className="text-xs text-charcoal/60">
        {stage >= 4 ? L("Hoàn thành! Dự án sẽ ở lại khu vườn mãi mãi. Hãy chọn dự án tiếp theo.", "Complete! It stays in your garden forever. Pick your next project.") : L("Nhờ những câu bạn đã luyện nói. Tiếp tục nhé!", "Thanks to the sentences you practised. Keep going!")}
      </p>
      <div className="flex gap-2">
        {stage >= 4 && (
          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              onDone();
              onPickNext();
            }}
          >
            {L("🌱 Chọn cây / thú cưng mới", "🌱 Pick a new plant / pet")}
          </Button>
        )}
        <Button size="sm" variant={stage >= 4 ? "ghost" : "primary"} onClick={onDone}>
          {L("Tuyệt!", "Great!")}
        </Button>
      </div>
    </motion.div>
  );
}

const toEntity = (p: GardenView, onClick?: () => void, action?: string): DioramaEntity => ({
  key: p.id,
  catalogId: p.catalogId,
  type: p.type,
  stage: p.stage,
  xp: p.liveXp,
  name: displayName(p),
  active: p.isActive,
  paused: !p.isActive && !p.completedAt,
  onClick,
  action,
});

const snapEntity = (s: GardenSnap, i: number): DioramaEntity => ({
  key: `${s.catalogId}-${i}`,
  catalogId: s.catalogId,
  type: s.type,
  stage: s.stage,
  xp: s.xp,
  name: s.nickname || catalogEntry(s.catalogId)?.nameVi || s.catalogId,
  active: s.active,
  paused: !s.active && !s.completed,
});

function Scene({ view, active, week, onPickNext }: { view: GardenView[]; active: GardenView | undefined; week: string; onPickNext: () => void }) {
  const [hop, setHop] = useState(0);
  const [line, setLine] = useState<string | null>(null);
  const milestone = usePendingMilestone();
  const seen = useGarden((s) => s.seen);
  const resume = useGarden((s) => s.resume);
  const hero = active ?? (milestone ? view.find((p) => p.id === milestone.project.id) : undefined);
  const others = view.filter((p) => p !== hero);

  const stats = useProgress((s) => s.stats);
  const goalMin = useSettings((s) => s.settings.dailySpeakingGoalMin);
  const learner = useSettings((s) => s.settings.profileName ?? "");
  const due = useSaved((s) => s.items.filter((i) => isDue(i)).length);
  const petIt = () => {
    if (!hero) return;
    // The sprite itself hops, chirps and sheds hearts / leaves (GardenDiorama); here it talks.
    setHop((h) => h + 1);
    const band = stageBand(hero.liveXp, hero.type);
    const lines = companionLines({
      name: displayName(hero),
      type: hero.type,
      stage: hero.stage,
      toNext: band.stage >= 4 ? 0 : Math.max(0, band.to - hero.liveXp),
      streak: stats.currentStreak,
      dueCards: due,
      goalLeftMin: Math.max(0, goalMin - Math.floor(stats.dailySpeakingSeconds / 60)),
      learner,
    });
    setLine(lines[hop % lines.length]);
  };
  useEffect(() => {
    if (!line) return;
    const t = setTimeout(() => setLine(null), 3200);
    return () => clearTimeout(t);
  }, [line]);

  return (
    <GardenDiorama
      week={week}
      entities={others.map((p) => toEntity(p, p.completedAt ? undefined : () => void resume(p.id), L("▶ Tiếp tục dự án này", "▶ Resume this project")))}
      hero={hero ? toEntity(hero, petIt) : undefined}
      heroSlot={
        <>
          <AnimatePresence>
            {line && (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-[60%] left-full z-50 ml-2 w-max max-w-[220px] border-[1.5px] border-charcoal bg-paper px-2 py-1 font-mixed text-xs leading-snug shadow-[1.5px_1.5px_0_var(--ink-shadow)]"
                data-testid="companion-bubble"
                lang="zh-Hans"
              >
                {line}
              </motion.span>
            )}
          </AnimatePresence>
        </>
      }
      overlay={
        <>
          {!hero && (
            <div className="absolute inset-x-0 top-[30%] text-center">
              <span className="inline-block border-[1.5px] border-charcoal bg-paper/95 px-3 py-1.5 text-sm text-charcoal/75 shadow-[1.5px_1.5px_0_var(--ink-shadow)]">
                {L("Chưa có gì ở đây. Chọn một cây hoặc bạn đồng hành ở khung bên dưới, rồi luyện nói để nó lớn lên.", "Nothing here yet. Pick a plant or companion below, then practise speaking to help it grow.")}
              </span>
            </div>
          )}
          <AnimatePresence>
            {milestone && (
              <>
                <PixelBurst key={`burst-${milestone.project.id}-${milestone.stage}`} count={28} spread={170} seed={milestone.stage} />
                <MilestoneBanner
                  key={`${milestone.project.id}-${milestone.stage}`}
                  project={milestone.project}
                  stage={milestone.stage}
                  onDone={() => void seen(milestone.project.id, milestone.stage)}
                  onPickNext={onPickNext}
                />
              </>
            )}
          </AnimatePresence>
        </>
      }
    />
  );
}

/** Week picker + the week's numbers. */
function WeekBar({ week, setWeek, weeks, current }: { week: string; setWeek: (w: string) => void; weeks: Record<string, WeekRecord>; current: string }) {
  const prev = previousWeek(current);
  const past = Object.keys(weeks)
    .filter((w) => w < current)
    .sort()
    .reverse();
  if (!past.includes(prev)) past.unshift(prev);
  const label = (w: string) => (w === current ? `🗓 ${L("Tuần hiện tại", "This week")} · ${weekLabel(w)}` : w === prev ? `${L("Tuần trước", "Last week")} · ${weekLabel(w)}` : `${L("Tuần", "Week")} ${w.slice(6)} · ${weekLabel(w)}`);
  const archived = week !== current;
  return (
    <div className="flex flex-wrap items-center gap-2 border-b-[1.5px] border-charcoal bg-cream px-3 py-2 text-xs">
      <select aria-label={L("Chọn tuần", "Choose week")} value={week} onChange={(e) => setWeek(e.target.value)} className="h-8 border-[1.5px] border-charcoal bg-paper px-1.5 text-[12px] font-semibold">
        {[current, ...past].map((w) => (
          <option key={w} value={w}>
            {label(w)}
          </option>
        ))}
      </select>
      <GardenSceneButton />
      {archived && (
        <>
          <span className="stamp bg-tile-warn text-[11px]">{L("Đang xem lưu trữ tuần trước", "Viewing a past week's archive")}</span>
          <Button size="sm" variant="primary" onClick={() => setWeek(current)}>
            {L("Quay lại tuần này", "Back to this week")}
          </Button>
        </>
      )}
    </div>
  );
}

/**
 * Each week keeps its own scenery. Switching weeks shows that week's background (or the last one
 * picked before it); 🎨 Đổi cảnh nền while a week is shown saves the pick to that week. On first
 * open the current week adopts whatever is on screen, so a pick made elsewhere is never lost.
 */
function applyScene(week: string) {
  const scene = sceneForWeek(loadWeeks(), week);
  if (!scene) return;
  const bg = useGardenBg.getState();
  const id = scene.backgroundId as GardenBgId;
  const known = id.startsWith("preset:") || bg.customs.some((c) => `custom:${c.slot}` === id);
  if (known && bg.active !== id) bg.choose(id);
  if (scene.light && bg.light !== scene.light) bg.setLight(scene.light);
  if (scene.fx && bg.fx !== scene.fx) bg.setFx(scene.fx);
}

function useWeekScene(week: string, current: string) {
  const hydrated = useGardenBg((s) => s.hydrated);
  const first = useRef(true);
  const shown = useRef(week);
  useEffect(() => {
    shown.current = week;
    if (!hydrated) return;
    if (first.current && week === current) {
      first.current = false;
      const bg = useGardenBg.getState();
      setWeekScene(week, { backgroundId: bg.active, light: bg.light, fx: bg.fx });
      return;
    }
    first.current = false;
    applyScene(week);
  }, [hydrated, week, current]);
  // Leaving the garden while an older week is shown puts this week's scenery back.
  useEffect(
    () => () => {
      if (shown.current !== current) applyScene(current);
    },
    [current],
  );
  // Picks made while this week is shown belong to this week.
  useEffect(() => {
    if (!hydrated) return;
    return useGardenBg.subscribe((s, prev) => {
      if (s.active !== prev.active || s.light !== prev.light || s.fx !== prev.fx) setWeekScene(week, { backgroundId: s.active, light: s.light, fx: s.fx });
    });
  }, [hydrated, week]);
}

function Thumb({ g }: { g: GardenSnap }) {
  const grid = crop(gardenSprite(g.catalogId, g.stage));
  const cells = Math.max(grid.length, grid[0]?.length ?? 1);
  return (
    <span className="inline-flex h-4 w-4 items-end justify-center overflow-hidden" title={g.nickname || catalogEntry(g.catalogId)?.nameVi || g.catalogId}>
      <PixelArt grid={grid} scale={16 / cells} />
    </span>
  );
}

/** TÓM TẮT TUẦN: one slim row under the garden. */
function WeekSummary({ rec, prev }: { rec: WeekRecord | undefined; prev: WeekRecord | undefined }) {
  const { plants, companions } = weekAchievements(rec, prev);
  const got = [...plants, ...companions];
  return (
    <div data-testid="week-summary" className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b-[1.5px] border-charcoal bg-[#FFFDF9] px-3 py-2 text-[12px]">
      <b className="font-pixel text-[10px] tracking-wide text-charcoal">{L("TÓM TẮT TUẦN", "WEEKLY SUMMARY")}</b>
      <span className="flex items-center gap-1.5">
        <span className="text-charcoal/60">{L("Đạt được:", "Earned:")}</span>
        {got.length ? (
          <>
            <b>
              {plants.length > 0 && L(`🌱 ${plants.length} cây`, `🌱 ${plants.length} plants`)}
              {plants.length > 0 && companions.length > 0 && " · "}
              {companions.length > 0 && L(`🐾 ${companions.length} bạn`, `🐾 ${companions.length} companions`)}
            </b>
            <span className="flex gap-0.5">
              {got.slice(0, 6).map((g, i) => (
                <Thumb key={`${g.catalogId}-${i}`} g={g} />
              ))}
            </span>
          </>
        ) : (
          <span className="text-charcoal/50">{L("Chưa có", "None yet")}</span>
        )}
      </span>
      <span className="font-semibold tabular-nums text-rose-deep">♥ +{rec ? weekXp(rec) : 0} XP</span>
      <span className="tabular-nums">🎙 {rec ? weekMinutes(rec) : 0} {L("phút", "min")}</span>
      <span className="tabular-nums">💬 {rec?.sentences ?? 0} {L("câu", "sentences")}</span>
    </div>
  );
}

function ArchivedScene({ snap, week }: { snap: GardenSnap[]; week: string }) {
  const entities = snap.map(snapEntity);
  const hero = entities.find((e) => e.active);
  return (
    <GardenDiorama
      week={week}
      entities={entities.filter((e) => e !== hero)}
      hero={hero}
      overlay={!snap.length && <div className="absolute inset-x-0 top-[30%] text-center text-sm text-charcoal/60">{L("Tuần này chưa có ảnh chụp khu vườn.", "No garden snapshot for this week yet.")}</div>}
    />
  );
}

function StageTrack({ p }: { p: GardenView }) {
  const band = stageBand(p.liveXp, p.type);
  const steps = stageSteps(p.type);
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <Meter value={(p.liveXp / MAX_PROJECT_XP) * 100} segments={10} className="h-3 flex-1" color="bg-sage-deep" />
        <span className="font-mono text-xs tabular-nums">
          {p.liveXp} / {MAX_PROJECT_XP} XP
        </span>
      </div>
      <ol className={cx("grid gap-1 text-center text-[11px]", steps.length === 3 ? "grid-cols-3" : "grid-cols-4")}>
        {steps.map(({ xp: t, stage }) => {
          const reached = p.liveXp >= t;
          return (
            <li key={t} className={cx("border-[1.5px] px-1 py-1", reached ? "border-charcoal bg-sage" : band.next === stage ? "border-charcoal bg-paper" : "border-hairline text-charcoal/50")}>
              <span className="block font-pixel text-[10px]">{t} XP</span>
              {STAGE_NAME_VI[p.type][stage]}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function GaiaWorld() {
  const loaded = useGarden((s) => s.loaded);
  const load = useGarden((s) => s.load);
  const start = useGarden((s) => s.start);
  const projects = useGarden((s) => s.projects);
  const view = useGardenView();
  const lifetime = useProgress((s) => s.stats.lifetimeXp);
  const [picking, setPicking] = useState(false);
  const current = isoWeekKey(dayKey());
  const [week, setWeek] = useState(current);
  const weeks = useSyncExternalStore(subscribeWeeks, getWeeks, () => noWeeks);
  useWeekScene(week, current);

  useEffect(() => {
    void load();
  }, [load]);

  const active = view.find((p) => p.isActive);
  const carry = useMemo(() => unallocatedXp(projects, lifetime), [projects, lifetime]);
  const completed = view.filter((p) => p.completedAt).length;

  if (!loaded) return <div className="h-72 animate-pulse border-[1.5px] border-charcoal bg-paper" />;

  const pick = (id: GardenCatalogId) => {
    playChime("plant");
    void start(id);
    setPicking(false);
  };
  const showPicker = picking || (!active && !view.some((p) => p.stage > p.seenStage));
  const band = active ? stageBand(active.liveXp, active.type) : null;

  return (
    <div className="space-y-5">
      <WindowCard
        title={L("Khu vườn Gaia", "Gaia Garden")}
        tone="sage"
        actions={
          <>
            <GardenBgButton />
            <SoundToggles />
          </>
        }
      >
        <WeekBar week={week} setWeek={setWeek} weeks={weeks} current={current} />
        {week === current ? (
          <Scene view={view} active={active} week={week} onPickNext={() => setPicking(true)} />
        ) : (
          <ArchivedScene snap={weeks[week]?.garden ?? []} week={week} />
        )}
        <WeekSummary rec={weeks[week]} prev={weeks[previousWeek(week)]} />
        {active && band && (
          <div className="grid gap-4 p-4 sm:grid-cols-[1fr_auto] sm:items-start">
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 className="text-lg font-bold">{displayName(active)}</h3>
                <span className="stamp bg-lavender text-[11px]">{STAGE_NAME_VI[active.type][active.stage]}</span>
                <span className="text-xs text-charcoal/55">
                  {band.stage >= 4 ? L("Đã hoàn thành", "Complete") : L(`còn ${band.to - active.liveXp} XP tới ${STAGE_NAME_VI[active.type][band.next]}`, `${band.to - active.liveXp} XP to ${STAGE_NAME_VI[active.type][band.next]}`)}
                </span>
              </div>
              <StageTrack p={active} />
              <p className="text-xs text-charcoal/60">
                {L("Chỉ luyện nói mới làm khu vườn lớn: mỗi câu", "Only speaking practice grows the garden: each sentence")} +{XP_RULES.sentence_practiced} XP, {L("điểm 90+ thêm", "a 90+ score adds")} +{XP_RULES.score_90_100} XP, {L("đạt mục tiêu ngày", "hitting your daily goal")} +{XP_RULES.daily_goal} XP.
              </p>
            </div>
            <div className="flex gap-2 sm:flex-col">
              <Link href="/practice" role="button" className="press inline-flex h-9 items-center justify-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-accent px-3.5 text-sm font-bold text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-accent-hover">
                {L("🎙 Luyện nói", "🎙 Practise speaking")}
              </Link>
              <Button size="md" variant="ghost" onClick={() => setPicking(true)}>
                {L("Đổi dự án", "Switch project")}
              </Button>
            </div>
          </div>
        )}
        {!active && !showPicker && (
          <div className="flex items-center justify-between gap-3 p-4 text-sm">
            <span className="text-charcoal/65">{completed ? L(`Bạn đã hoàn thành ${completed} dự án.`, `You've completed ${completed} projects.`) : L("Chưa có dự án nào đang lớn.", "Nothing is growing yet.")}</span>
            <Button variant="primary" onClick={() => setPicking(true)}>
              {L("Chọn dự án tiếp theo", "Pick the next project")}
            </Button>
          </div>
        )}
      </WindowCard>
      {showPicker && <Picker onPick={pick} carry={carry} lifetime={lifetime} onCancel={active || picking ? () => setPicking(false) : undefined} />}
    </div>
  );
}
