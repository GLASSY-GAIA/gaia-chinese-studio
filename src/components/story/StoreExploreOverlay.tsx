"use client";
import { L } from "@/i18n/messages";
import { ZONES, itemById } from "@/data/stories/meiyijiaStory";
import { storyLabel } from "@/lib/story/storyText";
import type { MeiyijiaZoneId, SceneHotspot, StoryEvent } from "@/types/story";
import { cx, Kbd } from "../ui/primitives";
import { MeiyijiaProductIcon } from "./art/MeiyijiaArt";
import { itemForHotspot, priceLabel, ServiceBadges } from "./MeiyijiaStage";
import { BackToDialogue, ExplorePanel, exploreKeptNote, ZoneGrid } from "./ExplorePanel";
import { gloss } from "./Gloss";
import { pill, primaryPill } from "./storyUi";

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
  const chips = ZONES.map((z) => ({ id: z.id, emoji: z.emoji, label: z.short, zh: z.zh, en: z.en, vi: z.vi }));
  return <ZoneGrid zones={chips} zone={zone} onZone={(id) => onZone(id as MeiyijiaZoneId)} label={L("Khu vực cửa hàng", "Store zones")} />;
}

function ProductCard({ h, onHear }: { h: SceneHotspot; onHear(h: SceneHotspot): void }) {
  const item = itemForHotspot(h);
  const meaning = storyLabel(h.glossByLang);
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
        <p className="whitespace-normal break-words font-vi text-[14px] leading-relaxed" data-testid="product-meaning">{meaning}</p>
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
      <button type="button" onClick={() => onHear(h)} className={cx(pill, "h-9 shrink-0 px-2.5")} {...gloss("听", { en: "Hear it", vi: "Nghe phát âm" }, { lookup: false })} data-testid="product-hear">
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
    <div className="pointer-events-none flex w-full flex-col" data-testid="store-explore" data-mode={mode} data-zone={zone}>
      <ExplorePanel
        badge="逛便利店"
        badgeTr={{ en: "Walk the store", vi: "Dạo cửa hàng" }}
        title={zoneInfo.zh}
        titleTr={storyLabel({ en: zoneInfo.en, vi: zoneInfo.vi })}
        grid={<ZoneSwitcher zone={zone} onZone={onZone} />}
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
            L("Dạo một vòng rồi nói chuyện với nhân viên.", "Have a look around, then talk to the assistant.")
          )
        }
        action={
          mode === "discover" ? (
            <button type="button" onClick={onDone} className={cx(done ? primaryPill : pill, "h-9")} data-testid="talk-to-clerk" {...gloss("和店员对话", { en: "Talk to the assistant", vi: "Nói chuyện với nhân viên" })}>
              <span lang="zh-Hans" className="font-zh">和店员对话</span> →<Kbd className="max-sm:hidden">D</Kbd>
            </button>
          ) : (
            <BackToDialogue onClick={onDone} />
          )
        }
      >
        <div className="min-h-[56px]">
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
      </ExplorePanel>
    </div>
  );
}
