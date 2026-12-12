"use client";
import { L } from "@/i18n/messages";
import { MARKET_ZONES, productById, SEASONS, vendorById, type MarketProduct, type Season } from "@/data/stories/guangzhou/zones";
import { storyLabel } from "@/lib/story/storyText";
import type { MarketZoneId, SceneHotspot } from "@/types/story";
import { cx, Kbd } from "../ui/primitives";
import { productForHotspot } from "./GuangzhouMarketStage";
import { JinScaleVisualizer } from "./JinScaleVisualizer";
import { MarketProductCard } from "./MarketProductCard";
import { BackToDialogue, ExplorePanel, exploreKeptNote, ZoneGrid } from "./ExplorePanel";
import { gloss } from "./Gloss";
import { pill, primaryPill } from "./storyUi";

/*
 * 🗺️ 逛菜市场 · the market walk, in two modes that share one UI (like 逛便利店):
 *   discover  before the dialogue of product-finding scenes: walk the 10 zones, tap goods to hear and
 *             read them, find the mission items, then 和摊主对话 → (always available).
 *   overlay   the 🗺️ 逛菜市场 HUD pill during any turn: same walk, then ← back to the conversation.
 * The zone is drawn full-screen behind; this is the dock: zone chips, season chips (illustrative
 * seasonal stock), the product card, or the 斤/两 scale in the weighing zone. Wraps, never scrolls.
 */

const marketChips = () => MARKET_ZONES.map((z) => ({ id: z.id, emoji: z.emoji, label: z.short, zh: z.zh, en: z.en, vi: z.vi }));

export function MarketZoneSwitcher({ zone, onZone }: { zone: MarketZoneId; onZone(z: MarketZoneId): void }) {
  return <ZoneGrid zones={marketChips()} zone={zone} onZone={(id) => onZone(id as MarketZoneId)} label={L("Khu vực chợ", "Market zones")} />;
}

const SEASON_VI: Record<Season, string> = { spring: "Mùa xuân", summer: "Mùa hạ", autumn: "Mùa thu", winter: "Mùa đông" };

/** 春夏秋冬, compact: one square-ish chip per season (illustrative seasonal stock). */
export function SeasonChips({ season, onSeason }: { season: Season; onSeason(s: Season): void }) {
  return (
    <span className="flex items-center gap-1" role="radiogroup" aria-label={L("Mùa (minh hoạ)", "Season (illustrative)")} data-testid="season-chips">
      {SEASONS.map((s) => (
        <button
          key={s.id}
          type="button"
          role="radio"
          aria-checked={s.id === season}
          aria-label={storyLabel({ en: s.en, vi: SEASON_VI[s.id] })}
          onClick={() => onSeason(s.id)}
          data-testid="season-chip"
          data-season={s.id}
          {...gloss(s.zh, { en: s.en, vi: SEASON_VI[s.id] })}
          className={cx("press inline-flex h-7 items-center whitespace-nowrap rounded-md border-[1.5px] border-[#37343A] px-2.5 font-zh text-[13px] font-bold", s.id === season ? "bg-[var(--brand-strong)] text-white shadow-[1.5px_1.5px_0_var(--color-ink-soft)]" : "bg-[#FFFDF9] text-[#37343A] hover:bg-[var(--brand-tint-bg)]")}
        >
          <span lang="zh-Hans">{s.zh}</span>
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
    <div className="pointer-events-none flex w-full flex-col" data-testid="store-explore" data-mode={mode} data-zone={zone}>
      <ExplorePanel
        badge="逛菜市场"
        badgeTr={{ en: "Walk the market", vi: "Dạo chợ" }}
        title={zoneInfo.zh}
        titleTr={
          <>
            {storyLabel({ en: zoneInfo.en, vi: zoneInfo.vi })}
            {vendor && (
              <>
                {" · "}
                <span lang="zh-Hans" className="font-zh">{vendor.zh}</span>
              </>
            )}
          </>
        }
        right={<SeasonChips season={season} onSeason={onSeason} />}
        grid={<MarketZoneSwitcher zone={zone} onZone={onZone} />}
        note={
          mode === "discover" && missionNames.length > 0 ? (
            <span className="text-[13px] text-[#37343A]" data-testid="mission" data-found={found.length}>
              🎯{" "}
              {missionNames.map((n, i) => (
                <span key={n} lang="zh-Hans" className={cx("font-zh", found.includes((targets ?? [])[i]) ? "font-bold text-[#1E6B2E]" : "text-charcoal/75")}>
                  {found.includes((targets ?? [])[i]) ? "✓ " : ""}
                  {n}
                  {i < missionNames.length - 1 ? " · " : ""}
                </span>
              ))}
            </span>
          ) : mode === "overlay" ? (
            exploreKeptNote()
          ) : (
            L("Dạo một vòng rồi nói chuyện với người bán.", "Have a look around, then talk to the vendor.")
          )
        }
        action={
          mode === "discover" ? (
            <button type="button" onClick={onDone} className={cx(done ? primaryPill : pill, "h-9")} data-testid="talk-to-clerk" {...gloss("和摊主对话", { en: "Talk to the vendor", vi: "Nói chuyện với người bán" })}>
              <span lang="zh-Hans" className="font-zh">和摊主对话</span> →<Kbd className="max-sm:hidden">D</Kbd>
            </button>
          ) : (
            <BackToDialogue onClick={onDone} />
          )
        }
      >
        <div className="min-h-[56px]">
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
      </ExplorePanel>
    </div>
  );
}
