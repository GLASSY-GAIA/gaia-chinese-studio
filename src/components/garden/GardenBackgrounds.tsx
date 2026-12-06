"use client";
import { memo, useEffect, useRef, useState } from "react";
import {
  ACCEPTED_BG_TYPES,
  GARDEN_PRESETS,
  type GardenBgId,
  type GardenFocus,
  type GardenRender,
  resolveBackground,
  useGardenBg,
} from "@/lib/garden/backgrounds";
import { SCENE_H, SCENE_W, sceneRects } from "@/lib/garden/scenes";
import { Button, cx, RetroPopup, Segmented } from "../ui/primitives";
import { Terrain } from "./Terrain";

const ALIGN: Record<GardenFocus, string> = { top: "xMidYMin", center: "xMidYMid", bottom: "xMidYMax" };
const POS: Record<GardenFocus, string> = { top: "center top", center: "center center", bottom: "center bottom" };

const SceneSvg = memo(function SceneSvg({ scene, focus, render }: { scene: string; focus: GardenFocus; render: GardenRender }) {
  const rects = sceneRects(scene) ?? [];
  return (
    <svg
      aria-hidden
      className="absolute inset-0 h-full w-full"
      viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}
      preserveAspectRatio={`${ALIGN[focus]} slice`}
      shapeRendering={render === "pixel" ? "crispEdges" : "geometricPrecision"}
      style={render === "smooth" ? { filter: "blur(0.35px)" } : undefined}
    >
      {rects.map(([x, y, w, h, fill], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
      ))}
    </svg>
  );
});

/** Full-bleed background layer for a non-meadow background (image or procedural scene). */
export function GardenBackdrop({ id, focus, render }: { id: GardenBgId; focus: GardenFocus; render: GardenRender }) {
  const urls = useGardenBg((s) => s.urls);
  const files = useGardenBg((s) => s.files);
  const bg = resolveBackground(id, { urls, files });
  if (bg.kind === "image")
    return (
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ backgroundImage: `url("${bg.url}")`, backgroundSize: "cover", backgroundPosition: POS[focus], imageRendering: render === "pixel" ? "pixelated" : "auto" }}
      />
    );
  if (bg.kind === "scene") return <SceneSvg scene={bg.scene} focus={focus} render={render} />;
  return null;
}

/** Small preview tile: the classic meadow, a scene, or an uploaded image. */
function Thumb({ id }: { id: GardenBgId }) {
  const urls = useGardenBg((s) => s.urls);
  const files = useGardenBg((s) => s.files);
  const bg = resolveBackground(id, { urls, files });
  return (
    <span className="relative block aspect-[2/1] w-full overflow-hidden border-[1.5px] border-charcoal" style={{ background: "linear-gradient(#FBEAEE 0%, #FDF1EC 38%, #FFF9F1 55%)" }}>
      {bg.kind === "meadow" ? (
        <span className="absolute inset-x-0 bottom-0" style={{ top: "38%" }}>
          <Terrain />
        </span>
      ) : (
        <GardenBackdrop id={id} focus="center" render="pixel" />
      )}
    </span>
  );
}

function Tile({ id, name, desc, selected, onPick, onRemove }: { id: GardenBgId; name: string; desc?: string; selected: boolean; onPick: () => void; onRemove?: () => void }) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onPick}
        aria-pressed={selected}
        title={desc ? `${name} · ${desc}` : name}
        className={cx(
          "press flex w-full flex-col gap-1 rounded-md border-[1.5px] p-1 text-left text-[11px] font-semibold leading-tight",
          selected ? "border-charcoal bg-blush shadow-[2px_2px_0_#37343A]" : "border-transparent hover:border-charcoal hover:bg-blush-soft",
        )}
      >
        <Thumb id={id} />
        <span className="vi-safe truncate text-charcoal">{name}</span>
      </button>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Xoá ảnh nền ${name}`}
          title="Xoá ảnh nền này"
          className="press absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-md border-[1.5px] border-charcoal bg-paper text-[11px] font-bold hover:bg-tile-bad"
        >
          ×
        </button>
      )}
    </div>
  );
}

/** Theme picker: 5 presets, the learner's uploads, + upload, rendering and framing. */
export function GardenBgPicker() {
  const active = useGardenBg((s) => s.active);
  const customs = useGardenBg((s) => s.customs);
  const render = useGardenBg((s) => s.render);
  const focus = useGardenBg((s) => s.focus);
  const positions = useGardenBg((s) => s.positions);
  const { choose, setRender, setFocus, upload, removeCustom, resetPositions, hydrate } = useGardenBg.getState();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => void hydrate(), [hydrate]);

  return (
    <div className="space-y-3 p-3">
      <div className="grid grid-cols-3 gap-1.5">
        {GARDEN_PRESETS.map((p) => (
          <Tile key={p.id} id={`preset:${p.id}`} name={p.name} desc={p.desc} selected={active === `preset:${p.id}`} onPick={() => choose(`preset:${p.id}`)} />
        ))}
        {customs.map((c) => (
          <Tile
            key={c.slot}
            id={`custom:${c.slot}`}
            name={c.name.replace(/\.[a-z0-9]+$/i, "")}
            selected={active === `custom:${c.slot}`}
            onPick={() => choose(`custom:${c.slot}`)}
            onRemove={() => void removeCustom(c.slot)}
          />
        ))}
      </div>

      <div className="space-y-1 border-t border-hairline pt-2.5">
        <input
          ref={input}
          type="file"
          accept={ACCEPTED_BG_TYPES.join(",")}
          className="hidden"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            setError(null);
            setBusy(true);
            try {
              await upload(f);
            } catch (err) {
              setError(err instanceof Error ? err.message : "Không lưu được ảnh này.");
            } finally {
              setBusy(false);
            }
          }}
        />
        <Button size="sm" variant="ghost" onClick={() => input.current?.click()} disabled={busy}>
          + Tải ảnh nền (.png / .jpg / .webp / .gif)
        </Button>
        <p className="text-[10.5px] leading-snug text-charcoal/55">Ảnh chỉ lưu trên máy này (IndexedDB), không tải lên đâu cả.</p>
        {error && (
          <p role="alert" className="text-[11px] font-semibold text-rose-deep">
            {error}
          </p>
        )}
      </div>

      <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1.5 border-t border-hairline pt-2.5 text-[11px] font-semibold">
        <span>Hiển thị</span>
        <Segmented<GardenRender>
          label="Cách hiển thị"
          size="sm"
          value={render}
          onChange={setRender}
          options={[
            { value: "pixel", label: "Pixel sắc nét" },
            { value: "smooth", label: "Mịn" },
          ]}
        />
        <span>Khung</span>
        <Segmented<GardenFocus>
          label="Căn khung ảnh"
          size="sm"
          value={focus}
          onChange={setFocus}
          options={[
            { value: "top", label: "Trên" },
            { value: "center", label: "Giữa" },
            { value: "bottom", label: "Dưới" },
          ]}
        />
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-hairline pt-2.5 text-[10.5px] leading-snug text-charcoal/60">
        <span>Kéo cây và thú để xếp lại; vị trí được nhớ riêng cho từng nền.</span>
        <Button size="sm" variant="ghost" className="shrink-0 whitespace-nowrap" onClick={() => resetPositions(active)} disabled={!positions[active]}>
          Xếp lại
        </Button>
      </div>
    </div>
  );
}

/** "🖼 Đổi nền vườn" button + popover for the garden header. */
export function GardenBgButton() {
  const [open, setOpen] = useState(false);
  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title="Đổi nền vườn"
      tone="sage"
      width={360}
      trigger={(p) => (
        <Button size="sm" variant="ghost" {...p}>
          🖼 Đổi nền vườn
        </Button>
      )}
    >
      <GardenBgPicker />
    </RetroPopup>
  );
}
