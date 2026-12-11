"use client";
import { L } from "@/i18n/messages";
import { MARKET_ZONES, productById, SEASONS, vendorById, type MarketProduct, type Season } from "@/data/stories/guangzhou/zones";
import { storyLabel } from "@/lib/story/storyText";
import type { MarketZoneId, SceneHotspot } from "@/types/story";
import { cx, Kbd } from "../ui/primitives";
import { productForHotspot } from "./GuangzhouMarketStage";
import { JinScaleVisualizer } from "./JinScaleVisualizer";
import { MarketProductCard } from "./MarketProductCard";
import { overlayCard, pill, pillBase, pillIdle, pillOn, primaryPill } from "./storyUi";

/*
 * 🗺️ 逛菜市场 · the market walk, in two modes that share one UI (like 逛便利店):
 *   discover  before the dialogue of product-finding scenes: walk the 10 zones, tap goods to hear and
 *             read them, find the mission items, then 和摊主对话 → (always available).
 *   overlay   the 🗺️ 逛菜市场 HUD pill during any turn: same walk, then ← back to the conversation.
 * The zone is drawn full-screen behind; this is the dock: zone chips, season chips (illustrative
 * seasonal stock), the product card, or the 斤/两 scale in the weighing zone. Wraps, never scrolls.
 */

export function MarketZoneSwitcher({ zone, onZone }: { zone: MarketZoneId; onZone(z: MarketZoneId): void }) {
  return (
    <div className="pointer-events-auto grid w-full grid-cols-5 gap-1.5 lg:grid-cols-10" role="tablist" aria-label={L("Khu vực chợ", "Market zones")} data-testid="zone-switcher">
      {MARKET_ZONES.map((z) => {
        const on = z.id === zone;
        return (
          <button
            key={z.id}
            type="button"
            role="tab"
            aria-selected={on}
            title={`${z.zh} · ${storyLabel({ en: z.en, vi: z.vi })}`}
            onClick={() => onZone(z.id)}
            data-testid="zone-chip"
            data-zone={z.id}
            className={cx(pillBase, "h-9 min-w-0 gap-1 px-1 text-[12.5px]", on ? pillOn : pillIdle)}
          >
            <span aria-hidden>{z.emoji}</span>
            <span lang="zh-Hans" className="font-zh">{z.short}</span>
          </button>
        );
      })}
    </div>
  );
}

export function SeasonChips({ season, onSeason }: { season: Season; onSeason(s: Season): void }) {
  return (
    <span className="flex flex-wrap items-center gap-1" role="radiogroup" aria-label={L("Mùa (minh hoạ)", "Season (illustrative)")} data-testid="season-chips">
      {SEASONS.map((s) => (
        <button key={s.id} type="button" role="radio" aria-checked={s.id === season} onClick={() => onSeason(s.id)} data-testid="season-chip" data-season={s.id} title={storyLabel({ en: s.en, vi: s.vi })} className={cx(pillBase, "h-7 gap-0.5 px-1.5 text-[12px]", s.id === season ? pillOn : pillIdle)}>
          <span aria-hidden>{s.emoji}</span>
          <span lang="zh-Hans" className="font-zh">{s.zh}</span>
        </button>
      ))}
    </span>
  );
}

export interface MarketExploreProps {
  mode: "discover" | "overlay";
  zone: MarketZoneId;
  onZone(z: MarketZoneId): void;
  season: Season;
  onSeason(s: Season): void;
  selected: SceneHotspot | null;
  /** The good on the scale in the weighing zone (the last one picked). */
  scaleItem: MarketProduct | null;
  targets?: string[];
  found: string[];
  prompt?: string;
  onHear(h: SceneHotspot): void;
  onDone(): void;
}

export function MarketExploreOverlay({ mode, zone, onZone, season, onSeason, selected, scaleItem, targets, found, prompt, onHear, onDone }: MarketExploreProps) {
  const zoneInfo = MARKET_ZONES.find((z) => z.id === zone)!;
  const vendor = zoneInfo.vendor ? vendorById(zoneInfo.vendor) : null;
  const missionNames = (targets ?? []).map((id) => productById(id)?.productName).filter(Boolean) as string[];
  const done = !targets?.length || found.length > 0;
  const scaleZone = zone === "gzm_scale";
  return (
    <div className="pointer-events-none flex w-full flex-col gap-2" data-testid="store-explore" data-mode={mode} data-zone={zone}>
      <div className={cx(overlayCard, "pointer-events-auto mx-auto w-full max-w-3xl px-3 py-2 sm:px-4")}>
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="border-[1.5px] border-charcoal bg-accent px-2 py-0.5 font-zh text-[12px] font-bold leading-none text-on-accent" lang="zh-Hans">
            🗺️ 逛菜市场
          </span>
          <span lang="zh-Hans" className="font-zh text-[14px] font-bold" data-testid="zone-title">
            {zoneInfo.zh}
          </span>
          <span className="min-w-0 text-[12.5px] text-charcoal/65">
            {storyLabel({ en: zoneInfo.en, vi: zoneInfo.vi })}
            {vendor && (
              <>
                {" · "}
                <span lang="zh-Hans" className="font-zh">{vendor.zh}</span>
              </>
            )}
          </span>
          <span className="flex-1" />
          <SeasonChips season={season} onSeason={onSeason} />
        </div>
        <MarketZoneSwitcher zone={zone} onZone={onZone} />
        <div className="mt-2 min-h-[64px]">
          {scaleZone ? (
            <JinScaleVisualizer key={scaleItem?.id ?? "none"} product={scaleItem} initial={10} compact={false} />
          ) : selected ? (
            <MarketProductCard h={selected} product={productForHotspot(selected)} season={season} onHear={onHear} />
          ) : (
            <p className="whitespace-normal break-words text-[13.5px] leading-relaxed text-charcoal/75" data-testid="explore-prompt">
              {prompt ?? L("Chạm vào bất cứ thứ gì trong cảnh để nghe và xem từ. Giá và hàng theo mùa chỉ là minh hoạ.", "Tap anything in the scene to hear it and see the word. Prices and seasonal stock are illustrative.")}
            </p>
          )}
        </div>
      </div>
      <div className={cx(overlayCard, "pointer-events-auto mx-auto flex min-h-12 w-full max-w-3xl flex-wrap items-center gap-2 px-2 py-1.5 sm:px-3")} data-testid="explore-actions">
        {mode === "discover" && missionNames.length > 0 ? (
          <span className="min-w-0 flex-1 whitespace-normal break-words text-[13px] leading-snug" data-testid="mission" data-found={found.length}>
            🎯{" "}
            {missionNames.map((n, i) => (
              <span key={n} lang="zh-Hans" className={cx("font-zh", found.includes((targets ?? [])[i]) ? "font-bold text-[#1E6B2E]" : "text-charcoal/75")}>
                {found.includes((targets ?? [])[i]) ? "✓ " : ""}
                {n}
                {i < missionNames.length - 1 ? " · " : ""}
              </span>
            ))}
          </span>
        ) : (
          <span className="min-w-0 flex-1 whitespace-normal break-words text-[13px] leading-snug text-charcoal/65">
            {mode === "overlay" ? L("Cuộc trò chuyện vẫn được giữ nguyên.", "Your conversation is kept as it was.") : L("Dạo một vòng rồi nói chuyện với người bán.", "Have a look around, then talk to the vendor.")}
          </span>
        )}
        <button type="button" onClick={onDone} className={cx(mode === "discover" && done ? primaryPill : pill, "h-10")} data-testid={mode === "discover" ? "talk-to-clerk" : "back-to-dialogue"}>
          {mode === "discover" ? (
            <>
              <span lang="zh-Hans" className="font-zh">和摊主对话</span> →<Kbd className="max-sm:hidden">D</Kbd>
            </>
          ) : (
            <>
              ← <span lang="zh-Hans" className="font-zh">回到对话</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
