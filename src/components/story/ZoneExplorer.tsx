"use client";
import "./app-sheet.css";
import { pinyin as pinyinPro } from "pinyin-pro";
import { useMemo, useState } from "react";
import type { StoryZone } from "@/data/stories/types";
import { L } from "@/i18n/messages";
import { storyLabel } from "@/lib/story/storyText";
import type { ServiceKey, ServiceStatus } from "@/types/story";
import { cx } from "../ui/primitives";
import { zoneChipClass } from "./ExplorePanel";
import { gloss } from "./Gloss";
import { primaryPill } from "./storyUi";

/*
 * 🗺️ Explore the restaurant: the story's areas as tabs, each with what you can see, order or ask
 * for there. Opens before the dialogue the first time a scene's area comes up, and from the HUD
 * (testid explore-toggle) at any time. Generic: every story passes its own zones and services.
 * It lives in the reply dock under the scene, so nothing but the dialogue ever covers the scene.
 */

const BADGE: Record<ServiceStatus, { zh: string; en: string; vi: string; cls: string; mark: string }> = {
  available: { zh: "支持服务", en: "Available", vi: "Có phục vụ", cls: "border-[#2F7D4A] bg-[#E6F4EA] text-[#1E5A33]", mark: "✓" },
  not_available: { zh: "暂不支持", en: "Not available", vi: "Chưa hỗ trợ", cls: "border-charcoal/40 bg-[#EEE9E4] text-charcoal/70", mark: "✕" },
  unverified: { zh: "视门店情况而定", en: "Availability unverified", vi: "Tuỳ chi nhánh", cls: "border-[#B7791F] bg-[#FFF4DC] text-[#7A4E0E]", mark: "?" },
};

/** Availability badge for a branch service (支持服务 / 暂不支持 / 视门店情况而定). */
export function ServiceBadge({ status, compact = false, testId }: { status: ServiceStatus; compact?: boolean; testId?: string }) {
  const b = BADGE[status];
  return (
    <span className={cx("inline-flex shrink-0 items-center gap-1 border px-1.5 py-[1px] text-[10.5px] font-bold leading-tight", b.cls)} data-testid={testId ?? "service-badge"} data-status={status} title={storyLabel({ en: b.en, vi: b.vi })}>
      <span aria-hidden>{b.mark}</span>
      <span lang="zh-Hans" className="font-zh">{b.zh}</span>
      {!compact && <span className="font-normal max-sm:hidden">{storyLabel({ en: b.en, vi: b.vi })}</span>}
    </span>
  );
}

const py = (zh: string) => (/\p{Script=Han}/u.test(zh) ? pinyinPro(zh, { toneSandhi: true }) : "");

export function ZoneExplorer({
  zones,
  services,
  current,
  explored,
  onVisit,
  onClose,
  note,
}: {
  zones: StoryZone[];
  services?: Partial<Record<ServiceKey, ServiceStatus>>;
  /** The area the scene is in (opened first). */
  current?: string;
  explored: string[];
  onVisit(zoneId: string): void;
  onClose(): void;
  /** Small print under the panel, e.g. "simulated prices". */
  note?: string;
}) {
  const [zoneId, setZoneId] = useState(current && zones.some((z) => z.id === current) ? current : zones[0].id);
  const zone = zones.find((z) => z.id === zoneId) ?? zones[0];
  const [groupId, setGroupId] = useState(zone.groups[0]?.id);
  const group = zone.groups.find((g) => g.id === groupId) ?? zone.groups[0];
  const seen = useMemo(() => new Set(explored), [explored]);
  const pickZone = (z: StoryZone) => {
    setZoneId(z.id);
    setGroupId(z.groups[0]?.id);
    onVisit(z.id);
  };
  return (
    <div className="flex w-full flex-col border-[1.5px] border-[#37343A] bg-[#FFFDF9] shadow-[2px_2px_0_var(--ink-shadow)]" data-testid="zone-explorer" data-zone={zone.id}>
      <div className="flex items-center justify-between gap-3 border-b-[1.5px] border-[#37343A] bg-[var(--brand-tint-bg)] px-3.5 py-2" data-testid="explore-header">
        <div className="flex min-w-0 items-center gap-2">
          <span lang="zh-Hans" className="shrink-0 border-[1.5px] border-[#37343A] bg-[var(--brand-strong)] px-1.5 py-0.5 font-zh text-[12px] font-bold leading-none text-white">🗺️<span className="max-sm:hidden"> 探索海底捞</span></span>
          <span lang="zh-Hans" className="shrink-0 font-zh text-[15px] font-bold text-[#37343A]" data-testid="zone-title">{zone.name.zh}</span>
          <span className="min-w-0 truncate text-[12.5px] text-[#5F5B63]" data-testid="zone-title-tr">{storyLabel({ en: zone.name.en, vi: zone.name.vi })}</span>
        </div>
        <span className="shrink-0 font-mono text-[11.5px] text-[#5F5B63]">{L(`Đã xem ${seen.size}/${zones.length}`, `${seen.size}/${zones.length} explored`)}</span>
      </div>

      <div className="grid grid-cols-5 gap-2 p-3 lg:grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))] max-sm:gap-1.5 max-sm:p-2" role="tablist" aria-label={L("Các khu", "Areas")}>
        {zones.map((z) => (
          <button
            key={z.id}
            type="button"
            role="tab"
            aria-selected={z.id === zone.id}
            onClick={() => pickZone(z)}
            data-testid="zone-tab"
            data-zone={z.id}
            data-seen={seen.has(z.id) || undefined}
            {...gloss(z.name.zh, { en: z.name.en, vi: z.name.vi })}
            className={zoneChipClass(z.id === zone.id)}
          >
            <span aria-hidden className="shrink-0">{z.icon}</span>
            <span lang="zh-Hans" className="truncate font-zh">{z.name.zh}</span>
          </button>
        ))}
      </div>

      <div className="border-t-[1.5px] border-[#37343A]/15 px-3.5 py-2">
        <p className="mb-1 text-[12px] leading-snug text-charcoal/75" data-testid="zone-blurb">
          <span lang="zh-Hans" className="font-zh font-bold text-charcoal">{zone.name.zh}</span> · {storyLabel(zone.blurb)}
        </p>
        {zone.groups.length > 1 && (
          <div className="mb-1 flex flex-wrap gap-1" role="tablist">
            {zone.groups.map((g) => (
              <button key={g.id} type="button" role="tab" aria-selected={g.id === group?.id} onClick={() => setGroupId(g.id)} data-testid="zone-group" {...gloss(g.label.zh, { en: g.label.en, vi: g.label.vi })} className={cx("press rounded-md border-[1.5px] px-1.5 text-[11px]", g.id === group?.id ? "border-charcoal bg-charcoal text-white" : "border-charcoal/30 bg-paper")}>
                <span lang="zh-Hans" className="font-zh font-bold">{g.label.zh}</span> <span className="opacity-75 max-sm:hidden">{storyLabel({ en: g.label.en, vi: g.label.vi })}</span>
              </button>
            ))}
          </div>
        )}
        <div className="app-sheet-scroll grid max-h-[clamp(100px,17vh,150px)] grid-cols-3 gap-1 overflow-y-auto overscroll-contain pr-0.5 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8" data-testid="zone-items">
          {group?.items.map((item) => {
            const status = item.service ? services?.[item.service] : undefined;
            return (
              <button
                key={item.zh + item.en}
                type="button"
                {...gloss(item.zh, { en: item.en, vi: item.vi })}
                className="press flex min-w-0 flex-col items-start rounded-md border-[1.5px] border-charcoal/25 bg-paper px-1.5 py-1 text-left hover:border-charcoal"
                data-testid="zone-item"
                data-service={item.service}
              >
                <span lang="zh-Hans" className="w-full truncate font-zh text-[13px] font-bold">{item.zh}</span>
                <span className="flex w-full min-w-0 items-baseline gap-1">
                  <span className="min-w-0 truncate text-[10px] text-ruby">{py(item.zh)}</span>
                  {item.tag && <span className="ml-auto shrink-0 text-[10px] font-bold text-accent" data-testid="zone-item-tag">{item.tag}</span>}
                </span>
                <span className="w-full truncate text-[10.5px] text-charcoal/65">{storyLabel({ en: item.en, vi: item.vi })}</span>
                {status && <ServiceBadge status={status} compact />}
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t-[1.5px] border-[#37343A] px-3.5 py-2" data-testid="explore-actions">
        <p className="min-w-0 flex-1 line-clamp-2 text-[11.5px] leading-snug text-[#5F5B63]" data-testid="zone-note">
          {note ?? L("Chạm vào một món để nghe và tra từ.", "Tap an item to hear it and look it up.")}
        </p>
        <button type="button" onClick={onClose} className={cx(primaryPill, "h-9 shrink-0")} data-testid="explore-done" {...gloss("开始", { en: "Start the scene", vi: "Vào cảnh" }, { lookup: false })}>
          {L("Vào cảnh →", "Start scene →")}
        </button>
      </div>
    </div>
  );
}
