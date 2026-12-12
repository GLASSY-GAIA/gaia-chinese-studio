"use client";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "../ui/primitives";
import "./app-sheet.css";

/*
 * The shared frame of every in-scene app screen or machine (自动售票机, 滴滴, 贝壳找房, 大众点评, 取号机,
 * 扫码买单…): a rounded card that floats over the scene without greying it out, a title bar in the
 * app's colour, the task in full (never truncated), a body that scrolls on its own so the card never
 * outgrows the stage, and an optional footer that stays put.
 */
export function AppSheet({
  testId,
  title,
  pinyin,
  sub,
  tone = "#E8312F",
  ink = "#FFFFFF",
  icon,
  prompt,
  wide,
  footer,
  children,
  bodyClassName,
  cardProps,
}: {
  testId: string;
  title: string;
  pinyin?: string;
  sub?: string;
  tone?: string;
  ink?: string;
  icon?: ReactNode;
  prompt?: ReactNode;
  wide?: boolean;
  footer?: ReactNode;
  children: ReactNode;
  bodyClassName?: string;
  cardProps?: Record<string, unknown>;
}) {
  return (
    <div className="flex h-full w-full items-center justify-center sm:w-[72%]" data-testid={testId}>
      <div data-soft-corners
        className={cx(
          "app-sheet flex max-h-full flex-col overflow-hidden rounded-[20px] border-[1.5px] border-charcoal bg-[#FFFAF6] shadow-[0_10px_28px_rgba(46,42,51,0.3)]",
          wide ? "w-[min(97%,560px)]" : "w-[min(96%,420px)]",
        )}
        {...cardProps}
      >
        <div className="flex shrink-0 items-center gap-2 px-3.5 py-2" style={{ background: tone, color: ink } as CSSProperties}>
          {icon && <span data-soft-corners className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/90 text-[15px]">{icon}</span>}
          <span className="flex min-w-0 flex-col leading-tight">
            <span lang="zh-Hans" className="truncate font-zh text-[15px] font-bold">{title}</span>
            {pinyin && <span className="truncate text-[11px] opacity-80">{pinyin}</span>}
          </span>
          {sub && <span className="ml-auto min-w-0 truncate pl-2 text-right text-[12px] opacity-90">{sub}</span>}
        </div>
        {prompt && <div className="shrink-0 border-b border-[#F0E2DA] bg-[#FFF1EA] px-3.5 py-1.5 text-[12.5px] leading-snug text-charcoal/85">{prompt}</div>}
        <div className={cx("app-sheet-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain p-3", bodyClassName ?? "space-y-2")}>{children}</div>
        {footer && <div className="flex shrink-0 items-center justify-end gap-2 border-t border-[#F0E2DA] bg-white px-3 py-2">{footer}</div>}
      </div>
    </div>
  );
}
