"use client";
import { useShallow } from "zustand/react/shallow";
import { memo, type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ACCEPTED_BG_TYPES,
  GARDEN_PRESETS,
  type GardenBgId,
  type GardenFocus,
  type GardenFx,
  type GardenLight,
  type GardenOverlay,
  type GardenProp,
  type GardenRender,
  propsFor,
  resolveBackground,
  useGardenBg,
} from "@/lib/garden/backgrounds";
import { SCENE_H, SCENE_W, sceneRects } from "@/lib/garden/scenes";
import { sceneDataUrl, type Scene320Id } from "@/lib/garden/scenes320";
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

const noSubscribe = () => () => {};

/** One of the 8 detailed 320×160 scenes, drawn once into a PNG on the client and scaled with crisp pixels. */
const ArtScene = memo(function ArtScene({ scene, focus, render }: { scene: Scene320Id; focus: GardenFocus; render: GardenRender }) {
  // Painted on the client only (cached per scene), so the server HTML has the plain colour.
  const url = useSyncExternalStore(noSubscribe, () => sceneDataUrl(scene), () => null);
  return (
    <div
      aria-hidden
      data-scene={scene}
      className="absolute inset-0"
      style={{
        backgroundColor: "#CFE3D4",
        backgroundImage: url ? `url("${url}")` : undefined,
        backgroundSize: "cover",
        backgroundPosition: POS[focus],
        imageRendering: render === "pixel" ? "pixelated" : "auto",
      }}
    />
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
  if (bg.kind === "art") return <ArtScene scene={bg.scene} focus={focus} render={render} />;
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
        <span className="relative block">
          <Thumb id={id} />
          {selected && (
            <span aria-hidden className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center border-[1.5px] border-charcoal bg-sage text-[10px] font-black leading-none text-charcoal">
              ✓
            </span>
          )}
        </span>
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

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <span className="pt-0.5">{label}</span>
      <div>{children}</div>
    </>
  );
}

const PROP_LABEL: Record<GardenProp, string> = { fence: "Hàng rào gỗ", pond: "Ao nước nhỏ", lantern: "Đèn lồng đá" };

/** ⚙ Tùy chỉnh vườn: own background, overlay, lighting, effects, decorations, extra scenes. */
export function GardenCustomise() {
  const active = useGardenBg((s) => s.active);
  const customs = useGardenBg((s) => s.customs);
  const render = useGardenBg((s) => s.render);
  const focus = useGardenBg((s) => s.focus);
  const overlay = useGardenBg((s) => s.overlay);
  const light = useGardenBg((s) => s.light);
  const fx = useGardenBg((s) => s.fx);
  const props = useGardenBg(useShallow((s) => propsFor(s.active, s.props)));
  const positions = useGardenBg((s) => s.positions);
  const { choose, setRender, setFocus, upload, removeCustom, resetPositions, hydrate, setOverlay, setLight, setFx, toggleProp, resetCustomisation } = useGardenBg.getState();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => void hydrate(), [hydrate]);
  const extras = GARDEN_PRESETS.filter((p) => !p.featured);

  return (
    <div className="space-y-3 p-3">
      <section className="space-y-1.5">
        <h4 className="text-[11.5px] font-bold">Ảnh nền riêng</h4>
        <input
          ref={input}
          type="file"
          accept={ACCEPTED_BG_TYPES.join(",")}
          className="hidden"
          data-testid="garden-upload"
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
          📂 Tải ảnh nền riêng
        </Button>
        <p className="text-[10.5px] leading-snug text-charcoal/55">PNG, JPG hoặc WebP. Ảnh chỉ lưu trên máy này (IndexedDB), không tải lên đâu cả.</p>
        {error && (
          <p role="alert" className="text-[11px] font-semibold text-rose-deep">
            {error}
          </p>
        )}
        {customs.length > 0 && (
          <div className="grid grid-cols-3 gap-1.5">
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
        )}
        <div className="flex items-center gap-2 text-[11px] font-semibold">
          <span>Lớp phủ ảnh</span>
          <Segmented<GardenOverlay>
            label="Lớp phủ ảnh nền riêng"
            size="sm"
            value={overlay}
            onChange={setOverlay}
            options={[
              { value: "none", label: "Không" },
              { value: "pastel", label: "Pastel" },
              { value: "grid", label: "Lưới pixel" },
            ]}
          />
        </div>
      </section>

      <div className="grid grid-cols-[auto_1fr] items-start gap-x-2 gap-y-2 border-t border-hairline pt-2.5 text-[11px] font-semibold">
        <Row label="Ánh sáng">
          <Segmented<GardenLight>
            label="Ánh sáng"
            size="sm"
            value={light}
            onChange={setLight}
            options={[
              { value: "day", label: "☀ Ban ngày" },
              { value: "dusk", label: "🌇 Hoàng hôn" },
              { value: "night", label: "🌙 Ban đêm" },
            ]}
          />
        </Row>
        <Row label="Hiệu ứng">
          <Segmented<GardenFx>
            label="Hiệu ứng"
            size="sm"
            value={fx}
            onChange={setFx}
            options={[
              { value: "off", label: "Tắt" },
              { value: "petals", label: "Cánh hoa rơi" },
              { value: "fireflies", label: "Đom đóm" },
              { value: "bubbles", label: "Bong bóng nước" },
            ]}
          />
        </Row>
        <Row label="Trang trí">
          <div className="flex flex-wrap gap-1">
            {(Object.keys(PROP_LABEL) as GardenProp[]).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={props[k]}
                onClick={() => toggleProp(k)}
                className={cx("press rounded-md border-[1.5px] border-charcoal px-2 py-0.5 text-[11px] font-semibold", props[k] ? "bg-sage" : "bg-paper text-charcoal/60 hover:bg-blush-soft")}
              >
                {props[k] ? "✓ " : ""}
                {PROP_LABEL[k]}
              </button>
            ))}
          </div>
        </Row>
        <Row label="Hiển thị">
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
        </Row>
        <Row label="Khung">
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
        </Row>
      </div>

      <section className="space-y-1.5 border-t border-hairline pt-2.5">
        <h4 className="text-[11.5px] font-bold">Cảnh khác</h4>
        <div className="grid grid-cols-4 gap-1.5">
          {extras.map((p) => (
            <Tile key={p.id} id={`preset:${p.id}`} name={p.name} desc={p.desc} selected={active === `preset:${p.id}`} onPick={() => choose(`preset:${p.id}`)} />
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2.5 text-[10.5px] leading-snug text-charcoal/60">
        <span className="min-w-0 flex-1">Kéo cây và thú để xếp lại, hoặc bấm vào để chuyển khu. Vị trí được nhớ riêng cho từng nền.</span>
        <div className="flex shrink-0 gap-1">
          <Button size="sm" variant="ghost" className="whitespace-nowrap" onClick={() => resetPositions(active)} disabled={!positions[active]}>
            Xếp lại
          </Button>
          <Button size="sm" variant="ghost" className="whitespace-nowrap" onClick={resetCustomisation}>
            Mặc định
          </Button>
        </div>
      </div>
    </div>
  );
}

/** "⚙ Tùy chỉnh vườn" button + popover for the garden header. */
export function GardenBgButton() {
  const [open, setOpen] = useState(false);
  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title="Tùy chỉnh vườn"
      tone="sage"
      width={400}
      trigger={(p) => (
        <Button size="sm" variant="ghost" {...p}>
          ⚙ Tùy chỉnh vườn
        </Button>
      )}
    >
      <GardenCustomise />
    </RetroPopup>
  );
}

/** "CẢNH NỀN KHU VƯỜN": the 8 pixel scenes, your own uploads, lighting and effects. */
export function GardenScenePanel() {
  const active = useGardenBg((s) => s.active);
  const customs = useGardenBg((s) => s.customs);
  const light = useGardenBg((s) => s.light);
  const fx = useGardenBg((s) => s.fx);
  const { choose, upload, removeCustom, hydrate, setLight, setFx } = useGardenBg.getState();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => void hydrate(), [hydrate]);
  return (
    <div className="space-y-3 p-3">
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4" role="radiogroup" aria-label="Cảnh nền khu vườn">
        {GARDEN_PRESETS.filter((p) => p.featured).map((p) => (
          <Tile key={p.id} id={`preset:${p.id}`} name={p.name} desc={p.desc} selected={active === `preset:${p.id}`} onPick={() => choose(`preset:${p.id}`)} />
        ))}
      </div>
      <section className="space-y-1.5 border-t border-hairline pt-2.5">
        <input
          ref={input}
          type="file"
          accept={ACCEPTED_BG_TYPES.join(",")}
          className="hidden"
          data-testid="garden-scene-upload"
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
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="ghost" onClick={() => input.current?.click()} disabled={busy}>
            📂 Tải ảnh nền riêng
          </Button>
          <span className="text-[10.5px] leading-snug text-charcoal/55">PNG, JPG, WebP hoặc GIF. Ảnh chỉ lưu trên máy này.</span>
        </div>
        {error && (
          <p role="alert" className="text-[11px] font-semibold text-rose-deep">
            {error}
          </p>
        )}
        {customs.length > 0 && (
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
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
        )}
      </section>
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-2 border-t border-hairline pt-2.5 text-[11px] font-semibold">
        <Row label="Ánh sáng">
          <Segmented<GardenLight>
            label="Ánh sáng"
            size="sm"
            value={light}
            onChange={setLight}
            options={[
              { value: "day", label: "☀ Ban ngày" },
              { value: "dusk", label: "🌇 Hoàng hôn" },
              { value: "night", label: "🌙 Ban đêm" },
            ]}
          />
        </Row>
        <Row label="Hiệu ứng">
          <Segmented<GardenFx>
            label="Hiệu ứng"
            size="sm"
            value={fx}
            onChange={setFx}
            options={[
              { value: "off", label: "Tắt" },
              { value: "petals", label: "Cánh hoa" },
              { value: "fireflies", label: "Đom đóm" },
              { value: "bubbles", label: "Bong bóng" },
            ]}
          />
        </Row>
      </div>
    </div>
  );
}

/** "🎨 Đổi cảnh nền" button + the CẢNH NỀN KHU VƯỜN pop-up (Esc or a click outside closes it). */
export function GardenSceneButton() {
  const [open, setOpen] = useState(false);
  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title="CẢNH NỀN KHU VƯỜN"
      tone="sage"
      width={560}
      align="left"
      trigger={(p) => (
        <Button size="sm" variant="ghost" className="whitespace-nowrap" {...p}>
          🎨 Đổi cảnh nền
        </Button>
      )}
    >
      <GardenScenePanel />
    </RetroPopup>
  );
}

/** Compact picker (companion widget): the 8 scenes, then the full customisation panel. */
export function GardenBgPicker() {
  const active = useGardenBg((s) => s.active);
  const choose = useGardenBg((s) => s.choose);
  return (
    <div>
      <div className="grid grid-cols-4 gap-1.5 px-3 pt-3">
        {GARDEN_PRESETS.filter((p) => p.featured).map((p) => (
          <Tile key={p.id} id={`preset:${p.id}`} name={p.name} desc={p.desc} selected={active === `preset:${p.id}`} onPick={() => choose(`preset:${p.id}`)} />
        ))}
      </div>
      <GardenCustomise />
    </div>
  );
}
