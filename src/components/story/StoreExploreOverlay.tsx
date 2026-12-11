"use client";
import { L } from "@/i18n/messages";
import { ZONES, itemById } from "@/data/stories/meiyijiaStory";
import { storyLabel } from "@/lib/story/storyText";
import type { MeiyijiaZoneId, SceneHotspot, StoryEvent } from "@/types/story";
import { cx, Kbd } from "../ui/primitives";
import { MeiyijiaProductIcon } from "./art/MeiyijiaArt";
import { itemForHotspot, priceLabel, ServiceBadges } from "./MeiyijiaStage";
import { overlayCard, pill, pillBase, pillIdle, pillOn, primaryPill } from "./storyUi";

/*
 * 逛便利店 · the store walk, in two modes that share one UI:
 *   discover  the pre-dialogue phase of product-finding scenes: walk the 8 zones, tap products to hear
 *             and read them, find the mission item, then 和店员对话 → (always available).
 *   overlay   the 🗺️ 逛便利店 HUD pill during any dialogue turn: same walk, then ← back to the
 *             conversation exactly where it was.
 * The zone itself is drawn full-screen by the stage behind; this is the dock over it:
 * zone chips, the product card (Hanzi · Pinyin · Meaning · Shelf price) and the action row.
 * Everything wraps (no clipped text) and fits the 100dvh frame (no scroll).
 */

export interface StoreExploreProps {
  mode: "discover" | "overlay";
  zone: MeiyijiaZoneId;
  onZone(z: MeiyijiaZoneId): void;
  selected: SceneHotspot | null;
  /** Mission product ids (discover mode); found ones are ticked. */
  targets?: string[];
  found: string[];
  prompt?: string;
  event: StoryEvent;
  onHear(h: SceneHotspot): void;
  /** discover: talk to the assistant; overlay: back to the conversation. */
  onDone(): void;
}

export function ZoneSwitcher({ zone, onZone }: { zone: MeiyijiaZoneId; onZone(z: MeiyijiaZoneId): void }) {
  return (
    <div className="pointer-events-auto grid w-full grid-cols-4 gap-1.5 sm:grid-cols-8" role="tablist" aria-label={L("Khu vực cửa hàng", "Store zones")} data-testid="zone-switcher">
      {ZONES.map((z) => {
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
            className={cx(pillBase, "h-9 min-w-0 gap-1 px-1.5 text-[12.5px]", on ? pillOn : pillIdle)}
          >
            <span aria-hidden>{z.emoji}</span>
            <span lang="zh-Hans" className="font-zh">{z.short}</span>
          </button>
        );
      })}
    </div>
  );
}

function ProductCard({ h, onHear }: { h: SceneHotspot; onHear(h: SceneHotspot): void }) {
  const item = itemForHotspot(h);
  const gloss = storyLabel(h.glossByLang);
  return (
    <div className="flex min-w-0 items-start gap-3" data-testid="product-card" data-word={h.word}>
      {item && (
        <span className="shrink-0 border-[1.5px] border-charcoal bg-paper p-1 max-sm:hidden">
          <MeiyijiaProductIcon icon={item.icon} size={52} />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <b lang="zh-Hans" className="whitespace-normal break-words font-zh text-[22px] leading-snug" data-testid="product-hanzi">{h.word}</b>
          <span className="whitespace-normal break-words text-[15px] leading-relaxed text-ruby" data-testid="product-pinyin">{h.pinyin}</span>
          <span className="font-mono text-[11px] text-charcoal/55">HSK {h.hskLevel}</span>
        </div>
        <p className="whitespace-normal break-words font-vi text-[14px] leading-relaxed" data-testid="product-meaning">{gloss}</p>
        {item && item.price > 0 && (
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-relaxed" data-testid="product-price">
            <span className="font-bold">{priceLabel(item.price)}</span>
            <span className="text-charcoal/60">{item.size}</span>
            {item.promotion && (
              <span lang="zh-Hans" className="border-[1.5px] border-charcoal bg-[#FFE04A] px-1.5 font-zh text-[12px] font-bold text-[#B81A12]" data-testid="product-promo">
                {item.promotion}
              </span>
            )}
            {item.availability === "out_of_stock" && (
              <span lang="zh-Hans" className="border-[1.5px] border-charcoal bg-[#FBE0DE] px-1.5 font-zh text-[12px] font-bold text-[#A3261C]" data-testid="product-oos">
                缺货 · {L("Hết hàng", "Out of stock")}
              </span>
            )}
            <span className="text-[11.5px] text-charcoal/55" data-testid="price-disclaimer" title={L("Giá minh hoạ cho bài học, không phải giá thật đã kiểm chứng ở cửa hàng", "Illustrative lesson price, not a verified price from a real branch")}>
              {L("giá minh hoạ", "illustrative price")}
            </span>
          </p>
        )}
        {item && item.price === 0 && item.promotion && (
          <p lang="zh-Hans" className="mt-0.5 whitespace-normal break-words font-zh text-[13px] font-bold text-[#B81A12]">{item.promotion}</p>
        )}
      </div>
      <button type="button" onClick={() => onHear(h)} className={cx(pill, "h-9 shrink-0 px-2.5")} title={L("Nghe phát âm", "Hear it")} data-testid="product-hear">
        🔊
      </button>
    </div>
  );
}

export function StoreExploreOverlay({ mode, zone, onZone, selected, targets, found, prompt, event, onHear, onDone }: StoreExploreProps) {
  const zoneInfo = ZONES.find((z) => z.id === zone)!;
  const missionNames = (targets ?? []).map((id) => itemById(id)?.productName).filter(Boolean) as string[];
  const done = !targets?.length || found.length > 0;
  return (
    <div className="pointer-events-none flex w-full flex-col gap-2" data-testid="store-explore" data-mode={mode} data-zone={zone}>
      <div className={cx(overlayCard, "pointer-events-auto mx-auto w-full max-w-3xl px-3 py-2 sm:px-4")}>
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="border-[1.5px] border-charcoal bg-accent px-2 py-0.5 font-zh text-[12px] font-bold leading-none text-on-accent" lang="zh-Hans">
            🗺️ 逛便利店
          </span>
          <span lang="zh-Hans" className="font-zh text-[14px] font-bold" data-testid="zone-title">
            {zoneInfo.zh}
          </span>
          <span className="text-[12.5px] text-charcoal/65">{storyLabel({ en: zoneInfo.en, vi: zoneInfo.vi })}</span>
        </div>
        <ZoneSwitcher zone={zone} onZone={onZone} />
        <div className="mt-2 min-h-[64px]">
          {selected ? (
            <ProductCard h={selected} onHear={onHear} />
          ) : (
            <div className="flex flex-col gap-1.5">
              <p className="whitespace-normal break-words text-[13.5px] leading-relaxed text-charcoal/75" data-testid="explore-prompt">
                {prompt ?? L("Chạm vào bất cứ thứ gì trong cảnh để nghe và xem từ.", "Tap anything in the scene to hear it and see the word.")}
              </p>
              <ServiceBadges zone={zone} event={zoneInfo.services ? null : event} />
            </div>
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
          <span className="min-w-0 flex-1 text-[13px] leading-snug text-charcoal/65">{mode === "overlay" ? L("Cuộc trò chuyện vẫn được giữ nguyên.", "Your conversation is kept as it was.") : L("Dạo một vòng rồi nói chuyện với nhân viên.", "Have a look around, then talk to the assistant.")}</span>
        )}
        <button type="button" onClick={onDone} className={cx(mode === "discover" && done ? primaryPill : pill, "h-10")} data-testid={mode === "discover" ? "talk-to-clerk" : "back-to-dialogue"}>
          {mode === "discover" ? (
            <>
              <span lang="zh-Hans" className="font-zh">和店员对话</span> →<Kbd className="max-sm:hidden">D</Kbd>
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
