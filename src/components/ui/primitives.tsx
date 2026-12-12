"use client";
import { type ButtonHTMLAttributes, type CSSProperties, type ReactNode, type RefObject, forwardRef, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/*
 * Retro stationery primitives.
 * Corner rule: only <button> elements may carry rounded-* classes. Everything else is square.
 */

export function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

const BAR = {
  blush: "bg-blush",
  lavender: "bg-lavender",
  sage: "bg-sage",
  cream: "bg-cream-deep",
  rose: "bg-accent text-on-accent",
} as const;
export type Tone = keyof typeof BAR;

/** Square close control used in every title bar. */
export function CloseButton({ onClick, label = "Đóng" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={`${label} (Esc)`}
      className="press flex h-[18px] w-[18px] items-center justify-center border border-charcoal bg-cream font-mono text-[11px] leading-none text-charcoal hover:bg-rose hover:text-on-accent"
    >
      ×
    </button>
  );
}

/** Title bar: 26px, flat fill, ink rule, pixel title, and a real close only when dismissible. */
export function TitleBar({
  title,
  tone = "blush",
  icon,
  actions,
  onClose,
}: {
  title: ReactNode;
  tone?: Tone;
  icon?: ReactNode;
  actions?: ReactNode;
  onClose?: () => void;
}) {
  return (
    <header className={cx("titlebar", BAR[tone])}>
      {icon && <span aria-hidden>{icon}</span>}
      <h2 className="min-w-0 flex-1 truncate">{title}</h2>
      {actions && <div className="flex items-center gap-1 font-sans text-[11px] tracking-normal">{actions}</div>}
      {/* Only dismissible windows get a control: a real [×]. Static cards have no fake window buttons. */}
      {onClose && <CloseButton onClick={onClose} />}
    </header>
  );
}

/** Pastel window: square, 1.5px ink border, hard print shadow, 26px title bar. */
export function WindowCard({
  title,
  icon,
  actions,
  children,
  className,
  bodyClassName,
  tone = "blush",
  raised = false,
  onClose,
}: {
  title?: ReactNode;
  icon?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Classes for the body wrapper (e.g. a flex column that lets a list fill the card). */
  bodyClassName?: string;
  tone?: Tone;
  /** Active / popup windows get the ink shadow; standard cards the soft one. */
  raised?: boolean;
  onClose?: () => void;
}) {
  return (
    <section
      className={cx(
        "border-[1.5px] border-charcoal bg-paper",
        raised ? "shadow-[2px_2px_0_var(--ink-shadow)]" : "shadow-[2px_2px_0_var(--accent-shadow)]",
        className,
      )}
    >
      {title !== undefined && <TitleBar title={title} tone={tone} icon={icon} actions={actions} onClose={onClose} />}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

type Variant = "primary" | "soft" | "ghost" | "outline" | "speak";
const BTN: Record<Variant, string> = {
  primary: "border-[1.5px] border-charcoal bg-accent text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-accent-hover",
  speak: "border-[1.5px] border-charcoal bg-accent text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-accent-hover font-bold",
  soft: "border-[1.5px] border-charcoal bg-blush text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-blush-soft",
  outline: "border-[1.5px] border-charcoal bg-paper text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-cream-deep",
  ghost: "border border-transparent text-charcoal/80 hover:border-charcoal hover:bg-blush-soft",
};

export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "sm" | "md" }>(
  function Button({ variant = "outline", size = "md", className, type = "button", ...rest }, ref) {
    const s = size === "sm" ? "h-7 px-2.5 text-xs" : "h-9 px-3.5 text-sm";
    return (
      <button
        ref={ref}
        type={type}
        className={cx(
          "press inline-flex items-center justify-center gap-1.5 rounded-md font-semibold disabled:cursor-not-allowed disabled:opacity-50",
          BTN[variant],
          s,
          className,
        )}
        {...rest}
      />
    );
  },
);

export function IconButton({
  label,
  active,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; active?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cx(
        "press inline-flex h-9 w-9 items-center justify-center rounded-md border-[1.5px] text-base",
        active ? "border-charcoal bg-accent text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)]" : "border-charcoal bg-paper text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-blush-soft",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Square segmented control (radio group of buttons inside an ink frame). */
export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
  size = "md",
}: {
  value: T;
  options: Array<{ value: T; label: ReactNode }>;
  onChange: (v: T) => void;
  label: string;
  size?: "sm" | "md";
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap border-[1.5px] border-charcoal bg-paper">
      {options.map((o, i) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cx(
            "font-semibold",
            i > 0 && "border-l border-charcoal",
            size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
            value === o.value ? "bg-accent text-on-accent" : "text-charcoal/75 hover:bg-blush-soft",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Slider({
  value,
  min,
  max,
  step = 1,
  onChange,
  label,
  format,
  className,
  labelWidth = "w-24",
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  label: string;
  format?: (v: number) => string;
  className?: string;
  labelWidth?: string;
}) {
  const fill = `${((value - min) / (max - min || 1)) * 100}%`;
  return (
    <label className={cx("flex items-center gap-2 text-xs text-charcoal/80", className)}>
      {labelWidth !== "hidden" && <span className={cx("shrink-0", labelWidth)}>{label}</span>}
      <input
        type="range"
        className="gaia-range min-w-0 flex-1"
        style={{ "--fill": fill } as CSSProperties}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
      <span className="w-12 shrink-0 text-right font-mono text-[11px] tabular-nums text-charcoal">{format ? format(value) : value}</span>
    </label>
  );
}

/** Stamped dictionary tag: square, ink outline, mono numerals. */
export function Tag({ children, className, title }: { children: ReactNode; className?: string; title?: string }) {
  return (
    <span className={cx("stamp", className)} title={title}>
      {children}
    </span>
  );
}
/** @deprecated use Tag – kept so older call sites stay square. */
export const Pill = Tag;

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd className={cx("inline-flex h-4 min-w-4 items-center justify-center border border-current px-1 font-mono text-[9.5px] leading-none opacity-80", className)}>
      {children}
    </kbd>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-charcoal/60">{label}</span>
      {children}
    </div>
  );
}

export const inputClass = "h-9 w-full border-[1.5px] border-charcoal bg-paper px-2.5 text-sm text-charcoal placeholder:text-charcoal/40";

export function Select<T extends string>({
  value,
  onChange,
  options,
  label,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: string }>;
  label: string;
  className?: string;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      className={cx("h-8 border-[1.5px] border-charcoal bg-paper px-2 text-xs text-charcoal", className)}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/** Square progress bar (segmented like the reference LOADING… windows). */
export function Meter({ value, className, color = "bg-sage-deep", segments = 0 }: { value: number; className?: string; color?: string; segments?: number }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <span className={cx("relative block h-2 border border-charcoal bg-paper", className)} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
      <span className={cx("block h-full", color)} style={{ width: `${pct}%` }} />
      {segments > 0 && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: `repeating-linear-gradient(90deg, transparent 0 calc(100% / ${segments} - 1px), #37343A calc(100% / ${segments} - 1px) calc(100% / ${segments}))` }}
        />
      )}
    </span>
  );
}

/** Close on outside click and Esc. */
export function useDismiss(open: boolean, onClose: () => void, ref: RefObject<HTMLElement | null>, also?: RefObject<HTMLElement | null>) {
  const cb = useRef(onClose);
  useEffect(() => {
    cb.current = onClose;
  });
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (ref.current?.contains(t) || also?.current?.contains(t)) return;
      cb.current();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        cb.current();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open, ref, also]);
}

/**
 * A trigger button plus a sharp popup window anchored under it (title bar, [×], click-outside, Esc).
 */
export function RetroPopup({
  open,
  onOpenChange,
  trigger,
  title,
  tone = "lavender",
  align = "right",
  side = "bottom",
  placement,
  width = 340,
  children,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  trigger: (props: { "aria-expanded": boolean; "aria-haspopup": "dialog"; onClick: () => void }) => ReactNode;
  title: ReactNode;
  tone?: Tone;
  align?: "left" | "right";
  /** Open below (default) or above the trigger (flips automatically when there is no room). */
  side?: "top" | "bottom";
  /** "right": beside the trigger, anchored to the bottom of the window (narrow sidebars).
   *  "topbar": hangs just below the global top bar (top 52px) and scrolls inside 100vh − 68px. */
  placement?: "right" | "topbar";
  width?: number;
  children: ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<CSSProperties & { maxH: number }>({ maxH: 400 });
  useDismiss(open, () => onOpenChange(false), wrap, panel);

  // Viewport-aware: fixed, clamped inside the window, never taller than 100vh − 96px.
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const r = wrap.current?.getBoundingClientRect();
      if (!r) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = Math.min(width, vw - 16);
      const cap = vh - 96;
      if (placement === "topbar") {
        const left = Math.min(Math.max(8, align === "right" ? r.right - w : r.left), vw - w - 8);
        setPos({ left, top: 52, width: w, maxH: vh - 68 });
        return;
      }
      if (placement === "right") {
        const left = Math.min(Math.max(8, r.right + 8), vw - w - 8);
        setPos({ left, bottom: 12, width: w, maxH: cap });
        return;
      }
      const left = Math.min(Math.max(8, align === "right" ? r.right - w : r.left), vw - w - 8);
      const below = vh - r.bottom - 14;
      const above = r.top - 14;
      const down = side === "bottom" ? below >= 260 || below >= above : !(above >= 260 || above >= below);
      if (down) setPos({ left, top: r.bottom + 6, width: w, maxH: Math.min(cap, below) });
      else setPos({ left, bottom: vh - r.top + 6, width: w, maxH: Math.min(cap, above) });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, align, side, placement, width]);

  const { maxH, ...style } = pos;
  return (
    <div ref={wrap} className="relative">
      {trigger({ "aria-expanded": open, "aria-haspopup": "dialog", onClick: () => onOpenChange(!open) })}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div ref={panel} role="dialog" aria-label={typeof title === "string" ? title : undefined} className="fixed z-50" style={style}>
            <WindowCard title={title} tone={tone} raised onClose={() => onOpenChange(false)}>
              <div className={cx("overflow-y-auto overscroll-contain", placement === "topbar" && "pb-4")} style={{ maxHeight: Math.max(160, maxH - 34) }}>
                {children}
              </div>
            </WindowCard>
          </div>,
          document.body,
        )}
    </div>
  );
}
