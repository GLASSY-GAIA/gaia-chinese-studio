"use client";
import { L } from "@/i18n/messages";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { SoundEffectsEngine } from "@/lib/audio/chiptune";
import { celebrateOnce } from "@/lib/celebrations";
import { snapshotGarden } from "@/lib/garden/weekly";
import { catalogEntry, type GardenStage, STAGE_NAME_VI } from "@/lib/garden/catalog";
import { useGarden, useGardenView, usePendingMilestone } from "@/lib/state/garden";
import { useProgress } from "@/lib/state/progress";
import { GardenSprite } from "./PixelArt";

/**
 * Keeps the garden in step with the XP ledger app-wide, and announces a stage-up with a small,
 * non-blocking card (the full celebration plays in LIBRARY → Gaia World).
 */
export function GardenSync() {
  const hydrated = useProgress((s) => s.hydrated);
  const lifetime = useProgress((s) => s.stats.lifetimeXp);
  const load = useGarden((s) => s.load);
  const loaded = useGarden((s) => s.loaded);
  const sync = useGarden((s) => s.sync);
  const milestone = usePendingMilestone();
  const view = useGardenView();
  const snapKey = view.map((p) => `${p.catalogId}:${p.stage}:${p.liveXp}:${p.isActive}:${Boolean(p.completedAt)}`).join("|");
  const pathname = usePathname();
  const params = useSearchParams();
  const onWorld = pathname.startsWith("/library") && params.get("tab") === "world";

  useEffect(() => {
    if (hydrated && !loaded) void load();
  }, [hydrated, loaded, load]);
  useEffect(() => {
    void sync();
  }, [lifetime, sync]);

  // Keep this week's archive snapshot of the garden current.
  useEffect(() => {
    if (!loaded) return;
    snapshotGarden(view.map((p) => ({ catalogId: p.catalogId, type: p.type, stage: p.stage, xp: p.liveXp, nickname: p.nickname, active: p.isActive, completed: Boolean(p.completedAt) })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, snapKey]);

  const show = milestone && !onWorld;
  const mId = milestone?.project.id;
  const mStage = milestone?.stage;
  const key = milestone ? `${milestone.project.id}-${milestone.stage}` : "";
  useEffect(() => {
    if (show && mId && celebrateOnce(`stage:${mId}:${mStage}`)) SoundEffectsEngine.play("stage_up");
  }, [show, mId, mStage]);

  return (
    <AnimatePresence>
      {show && milestone && (
        <motion.div
          key={key}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-24 left-4 z-40 flex items-center gap-3 border-[1.5px] border-charcoal bg-paper p-3 shadow-[2px_2px_0_var(--ink-shadow)] md:bottom-6 md:left-60"
          role="status"
        >
          <span className="flex items-end gap-1.5">
            <GardenSprite catalogId={milestone.project.catalogId} stage={Math.max(0, milestone.stage - 1) as GardenStage} scale={milestone.project.type === "tree" ? 1 : 2} />
            <span className="pb-1 font-pixel text-[11px] text-charcoal/60">→</span>
            <GardenSprite catalogId={milestone.project.catalogId} stage={milestone.stage} scale={milestone.project.type === "tree" ? 2 : 3} />
          </span>
          <div className="text-sm">
            <p className="font-bold">
              {milestone.project.nickname || catalogEntry(milestone.project.catalogId)?.nameVi}: {STAGE_NAME_VI[milestone.project.type][milestone.stage]}!
            </p>
            <Link href="/library?tab=world" className="text-xs font-semibold text-rose-deep hover:underline">
              {milestone.stage >= 4 ? L("🌱 Chọn cây / thú cưng mới →", "🌱 Pick a new plant / pet →") : L("Xem khu vườn →", "See the garden →")}
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
