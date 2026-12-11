"use client";
import { create } from "zustand";
import { catalogEntry, type GardenCatalogId, type GardenStage, isUnlocked } from "../garden/catalog";
import { type GardenProject, type GardenView, markSeen, pendingMilestones, resumeProject, settle, startProject, viewGarden } from "../garden/engine";
import { getRepository, newId } from "../storage/repository";
import { useProgress } from "./progress";

/**
 * Gaia World state. Growth is derived from lifetime XP (see lib/garden/engine.ts); this store only
 * persists which project is active, frozen XP of paused/completed ones, and which stage-ups the
 * learner has already celebrated.
 */

interface GardenState {
  projects: GardenProject[];
  loaded: boolean;
  load(): Promise<void>;
  start(catalogId: GardenCatalogId, nickname?: string | null): Promise<void>;
  resume(id: string): Promise<void>;
  rename(id: string, nickname: string): Promise<void>;
  seen(projectId: string, stage: GardenStage): Promise<void>;
  /** Re-derive from the ledger (called whenever lifetime XP changes). */
  sync(): Promise<void>;
}

const lifetime = () => useProgress.getState().stats.lifetimeXp;

async function persist(projects: GardenProject[]) {
  try {
    await getRepository().saveGarden(projects);
  } catch (err) {
    console.warn("[garden] save failed", err);
  }
}

export const useGarden = create<GardenState>((set, get) => ({
  projects: [],
  loaded: false,
  async load() {
    const repo = getRepository();
    const remote = await repo.remoteStats().catch(() => null);
    if (remote) useProgress.getState().apply(remote.stats, []);
    const stored = await repo.listGarden().catch(() => [] as GardenProject[]);
    const projects = settle(stored, lifetime());
    set({ projects, loaded: true });
    if (projects !== stored) await persist(projects);
  },
  async start(catalogId, nickname) {
    // Rarer species unlock with lifetime speaking XP.
    const entry = catalogEntry(catalogId);
    if (entry && !isUnlocked(entry, lifetime())) return;
    const projects = startProject(get().projects, catalogId, lifetime(), { id: newId(), nickname });
    set({ projects });
    await persist(projects);
  },
  async resume(id) {
    const projects = resumeProject(get().projects, id, lifetime());
    if (projects === get().projects) return;
    set({ projects });
    await persist(projects);
  },
  async rename(id, nickname) {
    const projects = get().projects.map((p) => (p.id === id ? { ...p, nickname: nickname.trim() || null } : p));
    set({ projects });
    await persist(projects);
  },
  async seen(projectId, stage) {
    const projects = markSeen(get().projects, projectId, stage);
    set({ projects });
    await persist(projects);
  },
  async sync() {
    if (!get().loaded) return;
    const before = get().projects;
    const projects = settle(before, lifetime());
    if (projects === before) return;
    set({ projects });
    await persist(projects);
  },
}));

/** Live garden view (re-renders when XP or projects change). */
export function useGardenView(): GardenView[] {
  const projects = useGarden((s) => s.projects);
  const xp = useProgress((s) => s.stats.lifetimeXp);
  // viewGarden is cheap (≤ a few dozen projects); no memo needed beyond React's render.
  return viewGarden(projects, xp);
}

export function useActiveProject(): GardenView | undefined {
  return useGardenView().find((p) => p.isActive);
}

export function usePendingMilestone() {
  const view = useGardenView();
  const pending = pendingMilestones(view);
  if (!pending.length) return null;
  // Celebrate only the highest new stage of a project.
  const top = pending.sort((a, b) => b.stage - a.stage)[0];
  return { project: view.find((p) => p.id === top.projectId)!, stage: top.stage };
}
