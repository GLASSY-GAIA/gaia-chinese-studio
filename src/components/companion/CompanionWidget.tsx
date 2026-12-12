"use client";
import { L } from "@/i18n/messages";
import { useEffect, useState } from "react";
import { GROWTH_VI, PETS, PLANTS, plantGrowth } from "@/lib/companion/catalog";
import { COMPANION_PALETTE, petSprite, plantSprite } from "@/lib/companion/sprites";
import { useCompanion } from "@/lib/state/companion";
import { useProgress } from "@/lib/state/progress";
import { useSettings } from "@/lib/state/settings";
import { GardenBgPicker } from "../garden/GardenBackgrounds";
import { catalogEntry } from "@/lib/garden/catalog";
import { crop, gardenSprite } from "@/lib/garden/sprites";
import { useActiveProject } from "@/lib/state/garden";
import { PixelArt } from "../garden/PixelArt";
import { cx, RetroPopup, Segmented } from "../ui/primitives";

const triggerBtn =
  "press flex h-8 items-end gap-0.5 rounded-md border-[1.5px] border-charcoal bg-sage px-1.5 pb-[3px] shadow-[2px_2px_0_var(--accent-shadow)] hover:bg-blush-soft";

/** Locked options are drawn as a pale silhouette. */
const LOCKED: Record<string, string> = Object.fromEntries(Object.keys(COMPANION_PALETTE).map((k) => [k, k === "k" ? "#9C8B93" : "#E3DDE3"]));

function Option({ grid, name, locked, unlockXp, selected, onPick }: { grid: string[]; name: string; locked: boolean; unlockXp: number; selected: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      disabled={locked}
      onClick={onPick}
      aria-pressed={selected}
      title={locked ? L(`${name} · mở khóa ở ${unlockXp} XP`, `${name} · unlocks at ${unlockXp} XP`) : name}
      className={cx(
        "press flex flex-col items-center gap-1 rounded-md border-[1.5px] px-1 pb-1 pt-1.5 text-[10.5px] leading-tight",
        selected ? "border-charcoal bg-blush shadow-[1.5px_1.5px_0_var(--ink-shadow)]" : "border-transparent hover:border-charcoal hover:bg-blush-soft",
        locked && "cursor-not-allowed opacity-80",
      )}
    >
      <span className="flex h-[52px] items-end">
        <PixelArt grid={grid} scale={grid.length > 16 ? 2 : 3} palette={locked ? LOCKED : COMPANION_PALETTE} />
      </span>
      <span className="vi-safe text-center text-charcoal">{name}</span>
      {locked && <span className="font-mono text-[9.5px] text-charcoal/55">🔒 {unlockXp} XP</span>}
    </button>
  );
}

/**
 * Top-right companion: the chosen pet beside today's garden plant. The plant grows with today's
 * speaking minutes (mầm → lá → nở hoa); new pets and plants unlock with lifetime XP.
 */
export function CompanionWidget() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"pet" | "plant" | "bg">("pet");
  const pet = useCompanion((s) => s.pet);
  const plant = useCompanion((s) => s.plant);
  const setPet = useCompanion((s) => s.setPet);
  const setPlant = useCompanion((s) => s.setPlant);
  const hydrate = useCompanion((s) => s.hydrate);
  const xp = useProgress((s) => s.stats.lifetimeXp);
  const dailyXp = useProgress((s) => s.stats.dailyXp);
  const minutes = useProgress((s) => Math.floor(s.stats.dailySpeakingSeconds / 60));
  const goal = useSettings((s) => s.settings.dailySpeakingGoalMin);
  const growth = plantGrowth(minutes, goal);
  // While the active garden animal is still a Trứng, the badge shows its egg in the garden slot.
  const active = useActiveProject();
  const egg = active && active.type === "animal" && active.stage <= 1 ? active : null;

  useEffect(() => void hydrate(), [hydrate]);

  const petName = PETS.find((p) => p.id === pet)?.nameVi ?? "";
  const plantName = PLANTS.find((p) => p.id === plant)?.nameVi ?? "";

  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title={L("Bạn đồng hành", "Companion")}
      tone="sage"
      width={330}
      trigger={(p) => (
        <button
          type="button"
          {...p}
          title={egg ? `${petName} · ${L("Trứng", "Egg")} ${egg.nickname || catalogEntry(egg.catalogId)?.nameVi} (${egg.liveXp}/40 XP)` : `${petName} · ${plantName} (${GROWTH_VI[growth]})`}
          aria-label={L("Chọn thú cưng và cây", "Choose pet and plant")}
          className={triggerBtn}
        >
          {/* Re-keyed on every XP gain, so the pet hops once each time. */}
          <span key={dailyXp} className={cx(dailyXp > 0 && "animate-hop")}>
            <PixelArt grid={petSprite(pet)} scale={1.5} palette={COMPANION_PALETTE} />
          </span>
          {egg ? (
            <span data-testid="hud-egg" className="flex items-end">
              <PixelArt grid={crop(gardenSprite(egg.catalogId, 0))} scale={0.75} className="origin-[50%_88%] motion-safe:animate-egg-wobble" />
            </span>
          ) : (
            <PixelArt grid={plantSprite(plant, growth)} scale={1} palette={COMPANION_PALETTE} />
          )}
        </button>
      )}
    >
      <div className="space-y-2.5 p-3">
        <Segmented<"pet" | "plant" | "bg">
          label={L("Loại", "Type")}
          size="sm"
          value={tab}
          onChange={setTab}
          options={[
            { value: "pet", label: L("Thú cưng", "Pets") },
            { value: "plant", label: L("Cây & Hoa", "Plants & Flowers") },
            { value: "bg", label: L("🖼 Nền vườn", "🖼 Garden background") },
          ]}
        />
        {tab === "bg" ? (
          <div className="-mx-3 -mb-3 max-h-[60vh] overflow-y-auto">
            <GardenBgPicker />
          </div>
        ) : (
          <>
        <div className="grid max-h-[300px] grid-cols-4 gap-1 overflow-y-auto">
          {tab === "pet"
            ? PETS.map((o) => (
                <Option key={o.id} grid={petSprite(o.id)} name={o.nameVi} unlockXp={o.unlockXp} locked={xp < o.unlockXp} selected={o.id === pet} onPick={() => setPet(o.id)} />
              ))
            : PLANTS.map((o) => (
                <Option key={o.id} grid={plantSprite(o.id, 2)} name={o.nameVi} unlockXp={o.unlockXp} locked={xp < o.unlockXp} selected={o.id === plant} onPick={() => setPlant(o.id)} />
              ))}
        </div>
        <p className="border-t border-hairline pt-1.5 text-[11px] leading-snug text-charcoal/65">
          {tab === "pet" ? (
            <>
              {L("Mở khóa thêm bạn mới bằng XP · hiện có", "Unlock more friends with XP · you have")} <b>{xp}</b> XP.
            </>
          ) : (
            <>
              {L("Cây hôm nay", "Today's plant")}: <b>{GROWTH_VI[growth]}</b> ({minutes}/{goal} {L("phút nói", "min spoken")}).
            </>
          )}
        </p>
          </>
        )}
      </div>
    </RetroPopup>
  );
}
