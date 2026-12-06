"use client";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { playChime } from "@/lib/audio/chimes";
import { catalogEntry, STAGE_NAME_VI } from "@/lib/garden/catalog";
import { useGarden, usePendingMilestone } from "@/lib/state/garden";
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
  const pathname = usePathname();
  const params = useSearchParams();
  const onWorld = pathname.startsWith("/library") && params.get("tab") === "world";

  useEffect(() => {
    if (hydrated && !loaded) void load();
  }, [hydrated, loaded, load]);
  useEffect(() => {
    void sync();
  }, [lifetime, sync]);

  const show = milestone && !onWorld;
  const key = milestone ? `${milestone.project.id}-${milestone.stage}` : "";
  useEffect(() => {
    if (show) playChime("milestone");
  }, [show, key]);

  return (
    <AnimatePresence>
      {show && milestone && (
        <motion.div
          key={key}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-24 left-4 z-40 flex items-center gap-3 border-[1.5px] border-charcoal bg-paper p-3 shadow-[3px_3px_0_#37343A] md:bottom-6 md:left-60"
          role="status"
        >
          <GardenSprite catalogId={milestone.project.catalogId} stage={milestone.stage} scale={milestone.project.type === "tree" ? 2 : 3} />
          <div className="text-sm">
            <p className="font-bold">
              {milestone.project.nickname || catalogEntry(milestone.project.catalogId)?.nameVi}: {STAGE_NAME_VI[milestone.project.type][milestone.stage]}!
            </p>
            <Link href="/library?tab=world" className="text-xs font-semibold text-rose-deep hover:underline">
              Xem khu vườn →
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
