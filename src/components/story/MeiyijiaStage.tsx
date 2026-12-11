"use client";
import { L } from "@/i18n/messages";
import { BRANCH_SERVICES, INVENTORY, itemById, SERVICE_LABEL, STATUS_LABEL, zoneById, type InventoryItem } from "@/data/stories/meiyijiaStory";
import { MEIYIJIA_SLOTS } from "@/data/stories/meiyijia/zones";
import { useStoryAudio } from "@/lib/story/audioSettings";
import { storyLabel } from "@/lib/story/storyText";
import type { MeiyijiaZoneId, SceneHotspot, ServiceStatus, StoreService, StoryEvent } from "@/types/story";
import { cx } from "../ui/primitives";
import { ScenarioStage, type ScenarioStageProps } from "./ScenarioStage";
import { overlayCard } from "./storyUi";

/*
 * The 美宜佳 stage: the shared full-screen ScenarioStage with the store art, the shop assistant in the
 * voice/look the learner picked, rush-hour silhouettes, and the branch-service status pills.
 */

/** The clerk id for the learner's voice choice (阿欣 female / 阿杰 male). */
export function useClerkId(npcId: StoryEvent["npcId"]): StoryEvent["npcId"] {
  const voice = useStoryAudio((s) => s.clerkVoice);
  if (npcId !== "myj_clerk_f" && npcId !== "myj_clerk_m") return npcId;
  return voice === "male" ? "myj_clerk_m" : "myj_clerk_f";
}

export function MeiyijiaStage({ event, ...props }: ScenarioStageProps & { event: StoryEvent }) {
  const npcId = useClerkId(props.npcId);
  return <ScenarioStage {...props} npcId={npcId} rush={event.rush} />;
}

/* ------------------------------------------------------------------ services */

/** Services shown for a scene: the scene's own (story-staged) statuses, else the zone's defaults. */
export function servicesFor(zone: MeiyijiaZoneId, event?: Pick<StoryEvent, "services"> | null): Array<[StoreService, ServiceStatus]> {
  if (event?.services && Object.keys(event.services).length) return Object.entries(event.services) as Array<[StoreService, ServiceStatus]>;
  return (zoneById(zone).services ?? []).map((s) => [s, BRANCH_SERVICES[s]]);
}

const STATUS_STYLE: Record<ServiceStatus, string> = {
  available: "bg-[#DFF2E1] text-[#1E6B2E]",
  not_available: "bg-[#FBE0DE] text-[#A3261C]",
  unverified: "bg-[#FFF1CC] text-[#7A5A00]",
};
const STATUS_ICON: Record<ServiceStatus, string> = { available: "✓", not_available: "✕", unverified: "?" };

export function ServicePill({ service, status, compact }: { service: StoreService; status: ServiceStatus; compact?: boolean }) {
  const s = STATUS_LABEL[status];
  const v = SERVICE_LABEL[service];
  return (
    <span
      className={cx("inline-flex max-w-full items-center gap-1 whitespace-normal break-words border-[1.5px] border-charcoal px-2 py-0.5 text-[12px] font-semibold leading-snug", STATUS_STYLE[status])}
      data-testid="service-pill"
      data-service={service}
      data-status={status}
      title={`${storyLabel({ en: v.en, vi: v.vi })} · ${storyLabel({ en: s.en, vi: s.vi })}`}
    >
      <span aria-hidden>{STATUS_ICON[status]}</span>
      <span lang="zh-Hans" className="font-zh">{v.zh}</span>
      <span className="opacity-60">·</span>
      <span lang="zh-Hans" className="font-zh">{s.zh}</span>
      {!compact && <span className="font-vi font-normal opacity-80 max-sm:hidden">({storyLabel({ en: s.en, vi: s.vi })})</span>}
    </span>
  );
}

/** The status pills for a scene, floating at the top-left of the stage area. */
export function ServiceBadges({ zone, event }: { zone: MeiyijiaZoneId; event?: StoryEvent | null }) {
  const list = servicesFor(zone, event);
  if (!list.length) return null;
  return (
    <div className="pointer-events-auto flex max-w-[min(520px,92vw)] flex-wrap gap-1.5" data-testid="service-badges" aria-label={L("Dịch vụ của cửa hàng", "Branch services")}>
      {list.map(([svc, st]) => (
        <ServicePill key={svc} service={svc} status={st} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ store walk hotspots */

/** Every item of a zone as a hotspot on its own shelf slot ("…slot:g1" tells the stage where to draw it). */
export function zoneHotspots(zone: MeiyijiaZoneId): SceneHotspot[] {
  const slots = MEIYIJIA_SLOTS[zone];
  return INVENTORY.filter((i) => i.zone === zone && slots[i.slot]).map((i) => ({
    id: `${zone}:${i.id}:slot:${i.slot}`,
    word: i.productName,
    pinyin: i.pinyin,
    glossByLang: { en: i.en, vi: i.vi },
    hskLevel: i.hsk,
    bounds: slots[i.slot],
  }));
}

/** The inventory row behind a store-walk hotspot (null for walls, floors and other surfaces). */
export function itemForHotspot(h: SceneHotspot): InventoryItem | null {
  const id = h.id.split(":")[1];
  return (id && itemById(id)) || INVENTORY.find((i) => i.productName === h.word) || null;
}

/** "¥3.5" → shelf price label. */
export const priceLabel = (p: number) => `¥${Number.isInteger(p) ? p : p.toFixed(1)}`;

/** The zone's name for the HUD chip. */
export function zoneName(zone: MeiyijiaZoneId) {
  const z = zoneById(zone);
  return { zh: z.zh, tr: storyLabel({ en: z.en, vi: z.vi }) };
}

/** A tiny card stack that floats over the stage. */
export const floating = cx(overlayCard, "pointer-events-auto");
