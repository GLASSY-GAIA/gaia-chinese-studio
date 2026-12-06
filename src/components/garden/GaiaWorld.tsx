"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { playChime } from "@/lib/audio/chimes";
import { catalogEntry, GARDEN_CATALOG, type GardenCatalogId, type GardenEntityType, MAX_PROJECT_XP, STAGE_NAME_VI, STAGE_THRESHOLDS, stageBand } from "@/lib/garden/catalog";
import type { GardenView } from "@/lib/garden/engine";
import { unallocatedXp } from "@/lib/garden/engine";
import { useGarden, useGardenView, usePendingMilestone } from "@/lib/state/garden";
import { useProgress } from "@/lib/state/progress";
import { useSettings } from "@/lib/state/settings";
import { XP_RULES } from "@/lib/xp/rules";
import { Button, cx, Meter, RetroPopup, Segmented, WindowCard } from "../ui/primitives";
import { PixelArt, GardenSprite } from "./PixelArt";
import { PixelBurst } from "./Particles";

/*
 * THE GAIA WORLD — one active project at a time (a tree or a companion), grown only by speaking XP.
 * Milestones at 100 / 300 / 600 / 1000 XP. Finished projects stay in the garden as decorations.
 */

const CLOUD = ["..cccc....", ".cccccc.cc", "cccccccccc", ".cccccccc."];
const CLOUD_PAL = { c: "#FFFFFF" };

const PET_LINES = ["加油！ Cố lên!", "你真棒！ Giỏi quá!", "再说一遍？ Nói lại nhé?", "我很开心！ Vui quá!", "慢慢来。 Từ từ thôi."];

function displayName(p: GardenView) {
  return p.nickname || catalogEntry(p.catalogId)?.nameVi || p.catalogId;
}

function SoundToggles() {
  const [open, setOpen] = useState(false);
  const mute = useSettings((s) => s.settings.sfxMute);
  const update = useSettings((s) => s.update);
  const rows: Array<[keyof typeof mute, string]> = [
    ["garden", "Âm thanh khu vườn"],
    ["chimes", "Chuông khi nhận XP"],
    ["ui", "Tiếng bấm nút"],
  ];
  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title="Âm thanh"
      tone="sage"
      width={220}
      trigger={(p) => (
        <Button size="sm" variant="ghost" {...p}>
          ♪ Âm thanh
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

function Picker({ onPick, carry, onCancel }: { onPick: (id: GardenCatalogId) => void; carry: number; onCancel?: () => void }) {
  const [type, setType] = useState<GardenEntityType>("tree");
  return (
    <WindowCard title="Chọn dự án mới" tone="sage" onClose={onCancel}>
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Segmented<GardenEntityType>
            label="Loại"
            value={type}
            onChange={setType}
            options={[
              { value: "tree", label: "🌳 Trồng cây" },
              { value: "animal", label: "🐾 Nuôi bạn đồng hành" },
            ]}
          />
          <p className="text-xs text-charcoal/60">
            Mỗi lần chỉ một dự án. {carry > 0 ? <b>{carry} XP chưa dùng sẽ chuyển vào ngay.</b> : "Luyện nói để nó lớn lên."}
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {GARDEN_CATALOG.filter((c) => c.type === type).map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onPick(c.id)}
                className="press flex h-full w-full flex-col items-center gap-2 rounded-md border-[1.5px] border-charcoal bg-paper p-3 text-center shadow-[2px_2px_0_#37343A] hover:bg-sage/40"
              >
                <span className="flex h-28 items-end">
                  <GardenSprite catalogId={c.id} stage={4} scale={c.type === "tree" ? 3 : 4} />
                </span>
                <span className="text-sm font-bold">{c.nameVi}</span>
                <span className="text-[11px] leading-snug text-charcoal/60">{c.blurbVi}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </WindowCard>
  );
}

function MilestoneBanner({ project, stage, onDone }: { project: GardenView; stage: number; onDone: () => void }) {
  useEffect(() => {
    playChime("milestone");
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="absolute inset-x-4 top-4 z-10 mx-auto flex max-w-md flex-col items-center gap-2 border-[1.5px] border-charcoal bg-paper p-4 text-center shadow-[3px_3px_0_#37343A]"
      role="status"
    >
      <span className="stamp bg-lavender font-pixel text-[12px]">STAGE {stage}</span>
      <p className="text-base font-bold">
        {displayName(project)}: {STAGE_NAME_VI[project.type][stage as 0 | 1 | 2 | 3 | 4]}!
      </p>
      <p className="text-xs text-charcoal/60">
        {stage >= 4 ? "Hoàn thành! Dự án sẽ ở lại khu vườn mãi mãi. Hãy chọn dự án tiếp theo." : "Nhờ những câu bạn đã luyện nói. Tiếp tục nhé!"}
      </p>
      <Button size="sm" variant="primary" onClick={onDone}>
        Tuyệt!
      </Button>
    </motion.div>
  );
}

function Scene({ view, active }: { view: GardenView[]; active: GardenView | undefined }) {
  const reduce = useReducedMotion();
  const [hop, setHop] = useState(0);
  const [line, setLine] = useState<string | null>(null);
  const milestone = usePendingMilestone();
  const seen = useGarden((s) => s.seen);
  const resume = useGarden((s) => s.resume);
  const others = view.filter((p) => !p.isActive);
  const left = others.filter((_, i) => i % 2 === 0);
  const right = others.filter((_, i) => i % 2 === 1);
  const hero = active ?? (milestone ? view.find((p) => p.id === milestone.project.id) : undefined);

  const petIt = () => {
    if (!hero) return;
    setHop((h) => h + 1);
    playChime("pet");
    if (hero.type === "animal") setLine(PET_LINES[hop % PET_LINES.length]);
  };
  useEffect(() => {
    if (!line) return;
    const t = setTimeout(() => setLine(null), 2200);
    return () => clearTimeout(t);
  }, [line]);

  const side = (list: GardenView[]) => (
    <div className="flex items-end gap-3">
      {list.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => !p.completedAt && void resume(p.id)}
          disabled={Boolean(p.completedAt)}
          title={p.completedAt ? `${displayName(p)} · hoàn thành` : `${displayName(p)} · tạm dừng (${p.liveXp} XP) — bấm để tiếp tục`}
          className={cx("press flex flex-col items-center gap-1 rounded-md disabled:cursor-default", !p.completedAt && "opacity-70 hover:opacity-100")}
        >
          <GardenSprite catalogId={p.catalogId} stage={p.stage} scale={p.type === "tree" ? 2 : 3} />
          {!p.completedAt && <span className="text-[10px] text-charcoal/60">⏸ {p.liveXp} XP</span>}
        </button>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden border-b-[1.5px] border-charcoal" style={{ background: "linear-gradient(#FBEAEE 0%, #FFF9F1 70%)" }}>
      <div aria-hidden className="pointer-events-none absolute left-[8%] top-6 opacity-90">
        <PixelArt grid={CLOUD} palette={CLOUD_PAL} scale={5} />
      </div>
      <div aria-hidden className="pointer-events-none absolute right-[12%] top-14 opacity-80">
        <PixelArt grid={CLOUD} palette={CLOUD_PAL} scale={4} />
      </div>
      <div className={cx("relative flex items-end justify-center gap-8 px-4 sm:gap-14", hero ? "min-h-[260px] pt-14" : "min-h-[150px] pt-10")}>
        {side(left)}
        {hero ? (
          <div className="relative flex flex-col items-center">
            <AnimatePresence>
              {line && (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute -top-10 whitespace-nowrap border-[1.5px] border-charcoal bg-paper px-2 py-1 font-mixed text-xs shadow-[2px_2px_0_#37343A]"
                  lang="zh-Hans"
                >
                  {line}
                </motion.span>
              )}
            </AnimatePresence>
            <motion.button
              type="button"
              onClick={petIt}
              aria-label={hero.type === "animal" ? `Vuốt ve ${displayName(hero)}` : `Chạm vào ${displayName(hero)}`}
              className="relative"
              animate={reduce ? undefined : hero.type === "animal" ? { y: [0, -14, 0, -5, 0] } : { rotate: [0, -2, 2, -1, 0] }}
              transition={{ duration: 0.6 }}
              key={hop}
            >
              <GardenSprite catalogId={hero.catalogId} stage={hero.stage} scale={hero.type === "tree" ? (hero.stage <= 2 ? 8 : hero.stage === 3 ? 7 : 6) : hero.stage >= 3 ? 8 : 7} title={displayName(hero)} />
              {hop > 0 && <PixelBurst kind="hearts" count={hero.type === "animal" ? 6 : 4} spread={70} seed={hop} />}
            </motion.button>
          </div>
        ) : (
          <div className="pb-6 text-center text-sm text-charcoal/55">Khu vườn đang chờ dự án đầu tiên.</div>
        )}
        {side(right)}
      </div>
      {/* ground */}
      <div className="h-6 border-t-[1.5px] border-charcoal" style={{ background: "repeating-linear-gradient(90deg, #C9DCC5 0 12px, #BBD3B6 12px 24px)" }} />
      <AnimatePresence>
        {milestone && (
          <>
            <PixelBurst key={`burst-${milestone.project.id}-${milestone.stage}`} count={28} spread={170} seed={milestone.stage} />
            <MilestoneBanner
              key={`${milestone.project.id}-${milestone.stage}`}
              project={milestone.project}
              stage={milestone.stage}
              onDone={() => void seen(milestone.project.id, milestone.stage)}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function StageTrack({ p }: { p: GardenView }) {
  const band = stageBand(p.liveXp);
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <Meter value={(p.liveXp / MAX_PROJECT_XP) * 100} segments={10} className="h-3 flex-1" color="bg-sage-deep" />
        <span className="font-mono text-xs tabular-nums">
          {p.liveXp} / {MAX_PROJECT_XP} XP
        </span>
      </div>
      <ol className="grid grid-cols-4 gap-1 text-center text-[11px]">
        {STAGE_THRESHOLDS.map((t, i) => {
          const reached = p.liveXp >= t;
          const stage = (i + 1) as 1 | 2 | 3 | 4;
          return (
            <li key={t} className={cx("border-[1.5px] px-1 py-1", reached ? "border-charcoal bg-sage" : band.stage + 1 === stage ? "border-charcoal bg-paper" : "border-hairline text-charcoal/50")}>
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
  const band = active ? stageBand(active.liveXp) : null;

  return (
    <div className="space-y-5">
      <WindowCard title="Khu vườn Gaia" tone="sage" actions={<SoundToggles />}>
        <Scene view={view} active={active} />
        {active && band && (
          <div className="grid gap-4 p-4 sm:grid-cols-[1fr_auto] sm:items-start">
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 className="text-lg font-bold">{displayName(active)}</h3>
                <span className="stamp bg-lavender text-[11px]">{STAGE_NAME_VI[active.type][active.stage]}</span>
                <span className="text-xs text-charcoal/55">
                  {band.stage >= 4 ? "Đã hoàn thành" : `còn ${band.to - active.liveXp} XP tới ${STAGE_NAME_VI[active.type][(band.stage + 1) as 1 | 2 | 3 | 4]}`}
                </span>
              </div>
              <StageTrack p={active} />
              <p className="text-xs text-charcoal/60">
                Chỉ luyện nói mới làm khu vườn lớn: mỗi câu +{XP_RULES.sentence_practiced} XP, điểm 90+ thêm +{XP_RULES.score_90_100} XP, đạt mục tiêu ngày +{XP_RULES.daily_goal} XP.
              </p>
            </div>
            <div className="flex gap-2 sm:flex-col">
              <Link href="/practice" role="button" className="press inline-flex h-9 items-center justify-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-rose px-3.5 text-sm font-bold text-cream shadow-[2px_2px_0_#37343A] hover:bg-rose-deep">
                🎙 Luyện nói
              </Link>
              <Button size="md" variant="ghost" onClick={() => setPicking(true)}>
                Đổi dự án
              </Button>
            </div>
          </div>
        )}
        {!active && !showPicker && (
          <div className="flex items-center justify-between gap-3 p-4 text-sm">
            <span className="text-charcoal/65">{completed ? `Bạn đã hoàn thành ${completed} dự án.` : "Chưa có dự án nào đang lớn."}</span>
            <Button variant="primary" onClick={() => setPicking(true)}>
              Chọn dự án tiếp theo
            </Button>
          </div>
        )}
      </WindowCard>
      {showPicker && <Picker onPick={pick} carry={carry} onCancel={active || picking ? () => setPicking(false) : undefined} />}
    </div>
  );
}
