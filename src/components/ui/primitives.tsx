"use client";
import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";

export function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

/** Pastel window card with a tiny retro title bar (pixel font only in the header). */
export function WindowCard({
  title,
  icon,
  actions,
  children,
  className,
  tone = "blush",
}: {
  title?: ReactNode;
  icon?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "blush" | "lavender" | "sage" | "cream";
}) {
  const bar = { blush: "bg-blush", lavender: "bg-lavender", sage: "bg-sage", cream: "bg-cream-deep" }[tone];
  return (
    <section className={cx("overflow-hidden rounded-[var(--radius-window)] border border-charcoal/10 bg-white/80 shadow-[var(--shadow-window)] backdrop-blur", className)}>
      {title !== undefined && (
        <header className={cx("flex items-center gap-2 border-b border-charcoal/10 px-3 py-1.5", bar)}>
          <span className="flex gap-1" aria-hidden>
            <i className="block h-2 w-2 rounded-full bg-rose/70" />
            <i className="block h-2 w-2 rounded-full bg-lavender-deep/60" />
            <i className="block h-2 w-2 rounded-full bg-sage-deep/70" />
          </span>
          {icon}
          <h2 className="font-pixel text-[11px] uppercase tracking-wider text-charcoal/80">{title}</h2>
          <div className="ml-auto flex items-center gap-1">{actions}</div>
        </header>
      )}
      <div>{children}</div>
    </section>
  );
}

type Variant = "primary" | "soft" | "ghost" | "outline";
export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "sm" | "md" }>(
  function Button({ variant = "soft", size = "md", className, ...rest }, ref) {
    const v = {
      primary: "bg-rose text-white hover:bg-rose-deep shadow-sm",
      soft: "bg-blush-soft text-charcoal hover:bg-blush",
      ghost: "text-charcoal/80 hover:bg-blush-soft",
      outline: "border border-charcoal/15 bg-white text-charcoal hover:bg-cream-deep",
    }[variant];
    const s = size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-sm";
    return (
      <button
        ref={ref}
        className={cx("inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50", v, s, className)}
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
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cx(
        "inline-flex h-9 w-9 items-center justify-center rounded-full text-base transition-colors",
        active ? "bg-rose text-white" : "text-charcoal/75 hover:bg-blush-soft",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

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
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full bg-cream-deep p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cx(
            "rounded-full font-semibold transition-colors",
            size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs",
            value === o.value ? "bg-white text-rose shadow-sm" : "text-charcoal/60 hover:text-charcoal",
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
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  label: string;
  format?: (v: number) => string;
}) {
  return (
    <label className="flex items-center gap-3 text-xs text-charcoal/70">
      <span className="w-24 shrink-0">{label}</span>
      <input
        type="range"
        className="gaia-range w-full"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
      <span className="w-12 shrink-0 text-right tabular-nums text-charcoal">{format ? format(value) : value}</span>
    </label>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold", className)}>{children}</span>;
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="rounded border border-charcoal/15 bg-white px-1.5 py-0.5 font-mono text-[10px] text-charcoal/70">{children}</kbd>;
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[11px] font-bold uppercase tracking-wide text-charcoal/50">{label}</span>
      {children}
    </div>
  );
}

export function Select<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: string }>;
  label: string;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      className="h-9 rounded-xl border border-charcoal/10 bg-white px-3 text-sm text-charcoal"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
