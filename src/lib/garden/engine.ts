import { type GardenCatalogId, type GardenEntityType, MAX_PROJECT_XP, type GardenStage, catalogEntry, stageFor } from "./catalog";

/**
 * Gaia World growth model. Garden XP is DERIVED from the speaking XP ledger (lifetime XP), never
 * written by the UI, so the only thing a learner chooses is which project the XP flows into:
 *
 *   active project XP = min(250, lifetimeXp − Σ XP frozen in every other project)
 *
 * - Exactly one project is active at a time. Switching freezes the old one at its current XP.
 * - Resuming a paused project picks up its frozen XP plus every XP not yet allocated anywhere.
 * - XP earned while nothing is active is not lost: it flows into the next project you start.
 * - A project that reaches 250 XP is completed (full evolution), frozen at 250, and stays in the garden;
 *   anything beyond 250 waits for the next project.
 */

export interface GardenProject {
  id: string;
  catalogId: GardenCatalogId;
  type: GardenEntityType;
  nickname: string | null;
  /** XP frozen in this project (paused / completed). For the active project: last snapshot. */
  xp: number;
  isActive: boolean;
  startedAt: string;
  completedAt: string | null;
  /** Highest stage the learner has already been shown a celebration for. */
  seenStage: GardenStage;
}

export interface GardenView extends GardenProject {
  /** Live XP (derived for the active project). */
  liveXp: number;
  stage: GardenStage;
}

/** XP a project holds; anything above the full-evolution cap (older 1000 XP projects) flows back. */
const frozen = (p: GardenProject) => Math.min(MAX_PROJECT_XP, Math.max(0, p.xp));

const frozenOthers = (projects: GardenProject[], exceptId: string) =>
  projects.filter((p) => p.id !== exceptId).reduce((s, p) => s + frozen(p), 0);

/** XP that is not in any project yet (what a newly started project begins with). */
export function unallocatedXp(projects: GardenProject[], lifetimeXp: number): number {
  return Math.max(0, lifetimeXp - projects.reduce((s, p) => s + (p.isActive ? 0 : frozen(p)), 0) - activeXp(projects, lifetimeXp));
}

function activeXp(projects: GardenProject[], lifetimeXp: number): number {
  const a = projects.find((p) => p.isActive);
  if (!a) return 0;
  return Math.max(0, Math.min(MAX_PROJECT_XP, lifetimeXp - frozenOthers(projects, a.id)));
}

/** Live view of every project; the active one's XP is derived from lifetime XP. */
export function viewGarden(projects: GardenProject[], lifetimeXp: number): GardenView[] {
  return projects.map((p) => {
    const liveXp = p.isActive ? activeXp(projects, lifetimeXp) : Math.min(MAX_PROJECT_XP, Math.max(0, p.xp));
    return { ...p, liveXp, stage: stageFor(liveXp, p.type) };
  });
}

/**
 * Bring stored state in line with the ledger: snapshot the active XP and complete it at 250.
 * Returns the same array when nothing changed (so callers can skip persisting).
 */
export function settle(projects: GardenProject[], lifetimeXp: number, now = new Date()): GardenProject[] {
  const a = projects.find((p) => p.isActive);
  if (!a) return projects;
  const xp = activeXp(projects, lifetimeXp);
  const done = xp >= MAX_PROJECT_XP;
  if (xp === a.xp && !done) return projects;
  return projects.map((p) =>
    p.id === a.id ? { ...p, xp, isActive: done ? false : true, completedAt: done ? (p.completedAt ?? now.toISOString()) : p.completedAt } : p,
  );
}

/** Freeze the current active project (if any) and start a new one from the catalog. */
export function startProject(
  projects: GardenProject[],
  catalogId: GardenCatalogId,
  lifetimeXp: number,
  opts: { id: string; now?: Date; nickname?: string | null },
): GardenProject[] {
  const entry = catalogEntry(catalogId);
  if (!entry) throw new Error(`Unknown garden catalog id: ${catalogId}`);
  const frozen = pauseActive(projects, lifetimeXp);
  const next: GardenProject = {
    id: opts.id,
    catalogId,
    type: entry.type,
    nickname: opts.nickname ?? null,
    xp: 0,
    isActive: true,
    startedAt: (opts.now ?? new Date()).toISOString(),
    completedAt: null,
    seenStage: 0,
  };
  const out = [...frozen, next];
  const xp = activeXp(out, lifetimeXp);
  // Whatever was unallocated may already count for early stages: don't re-celebrate those as "new".
  return settle(out.map((p) => (p.id === next.id ? { ...p, xp, seenStage: 0 } : p)), lifetimeXp, opts.now);
}

/** Make a paused (not completed) project the active one again. */
export function resumeProject(projects: GardenProject[], id: string, lifetimeXp: number): GardenProject[] {
  const target = projects.find((p) => p.id === id);
  if (!target || target.completedAt || target.isActive) return projects;
  const frozen = pauseActive(projects, lifetimeXp);
  const out = frozen.map((p) => (p.id === id ? { ...p, isActive: true } : p));
  return settle(out, lifetimeXp);
}

function pauseActive(projects: GardenProject[], lifetimeXp: number): GardenProject[] {
  const xp = activeXp(projects, lifetimeXp);
  return projects.map((p) => (p.isActive ? { ...p, xp, isActive: false, completedAt: xp >= MAX_PROJECT_XP ? (p.completedAt ?? new Date().toISOString()) : p.completedAt } : p));
}

/** Stage-ups the learner hasn't seen yet (for the milestone celebration). */
export function pendingMilestones(view: GardenView[]): Array<{ projectId: string; stage: GardenStage }> {
  return view.filter((p) => p.stage > p.seenStage).map((p) => ({ projectId: p.id, stage: p.stage }));
}

export function markSeen(projects: GardenProject[], projectId: string, stage: GardenStage): GardenProject[] {
  return projects.map((p) => (p.id === projectId && stage > p.seenStage ? { ...p, seenStage: stage } : p));
}
