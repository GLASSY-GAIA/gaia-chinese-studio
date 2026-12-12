"use client";
import "./app-sheet.css";
import { useState, type ReactNode } from "react";
import { L } from "@/i18n/messages";
import { cx } from "../ui/primitives";
import { gloss } from "./Gloss";

/*
 * The one explore / map panel every story walk shares (逛菜市场, 逛便利店, 探索门店…):
 *   header   🗺️ badge · zone 汉字 · its meaning              (right: e.g. the 春夏秋冬 season selector)
 *   grid     the zones, 5 to a row (10 zones = 2×5), labels never wrap
 *   body     the product card / scale / prompt
 *   footer   a helper note on the left, ← 回到对话 (or the mission action) on the right, and the
 *            same ▾ fold toggle as the replies dock, so the scene can take the room
 * Every chip carries a gloss: hover for 汉字 · pinyin · meaning, click for the dictionary + audio.
 */

export interface ExploreZoneChip {
  id: string;
  emoji: string;
  /** The label on the chip (short, e.g. 蔬菜). */
  label: string;
  /** The full zone name, for the gloss (e.g. 蔬菜区). */
  zh: string;
  en: string;
  vi: string;
}

export const zoneChipClass = (on: boolean) =>
  cx(
    "press inline-flex h-9 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border-[1.5px] border-[#37343A] px-3 text-[13px] font-semibold transition-colors max-sm:gap-1 max-sm:px-1.5",
    on ? "bg-[var(--brand-strong)] text-white shadow-[1.5px_1.5px_0_var(--ink-shadow)]" : "bg-[#FFFDF9] text-[#37343A] hover:bg-[var(--brand-tint-bg)]",
  );

export function ZoneGrid({ zones, zone, onZone, label, testId = "zone-switcher", chipTestId = "zone-chip" }: { zones: ExploreZoneChip[]; zone: string; onZone(id: string): void; label: string; testId?: string; chipTestId?: string }) {
  return (
    <div className="pointer-events-auto grid grid-cols-5 gap-2 p-3 lg:grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))] max-sm:gap-1.5 max-sm:p-2" role="tablist" aria-label={label} data-testid={testId}>
      {zones.map((z) => {
        const on = z.id === zone;
        return (
          <button key={z.id} type="button" role="tab" aria-selected={on} onClick={() => onZone(z.id)} data-testid={chipTestId} data-zone={z.id} {...gloss(z.zh, { en: z.en, vi: z.vi })} className={zoneChipClass(on)}>
            <span aria-hidden className="shrink-0">{z.emoji}</span>
            <span lang="zh-Hans" className="truncate font-zh">{z.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ExplorePanel({
  badge,
  badgeTr,
  title,
  titleTr,
  right,
  grid,
  children,
  note,
  action,
}: {
  /** e.g. 逛菜市场 */
  badge: string;
  badgeTr: { en: string; vi: string };
  /** The zone's 汉字 and its meaning in the workspace language. */
  title: string;
  titleTr: ReactNode;
  right?: ReactNode;
  grid: ReactNode;
  children?: ReactNode;
  note: ReactNode;
  action: ReactNode;
}) {
  const [open, setOpen] = useState(true);
  return (
    <div className="pointer-events-auto flex w-full flex-col border-[1.5px] border-[#37343A] bg-[#FFFDF9] shadow-[2px_2px_0_var(--ink-shadow)]" data-testid="explore-panel">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-b-[1.5px] border-[#37343A] bg-[var(--brand-tint-bg)] px-3.5 py-2" data-testid="explore-header">
        <div className="flex min-w-0 flex-[1_1_14rem] flex-wrap items-center gap-x-2 gap-y-0.5">
          <span lang="zh-Hans" {...gloss(badge, badgeTr, { lookup: false })} className="shrink-0 border-[1.5px] border-[#37343A] bg-[var(--brand-strong)] px-1.5 py-0.5 font-zh text-[12px] font-bold leading-none text-white" data-testid="explore-badge">
            🗺️<span className="max-sm:hidden"> {badge}</span>
          </span>
          <span lang="zh-Hans" className="shrink-0 font-zh text-[15px] font-bold text-[#37343A]" data-testid="zone-title">{title}</span>
          <span className="min-w-0 whitespace-normal break-words text-[12.5px] leading-snug text-[#5F5B63]" data-testid="zone-title-tr">{titleTr}</span>
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
      {open && grid}
      {open && children && <div className="app-sheet-scroll max-h-[clamp(110px,22vh,220px)] overflow-y-auto overscroll-contain border-t-[1.5px] border-[#37343A]/15 px-3.5 py-2" data-testid="explore-body">{children}</div>}
      <div className="flex items-center justify-between gap-3 border-t-[1.5px] border-[#37343A] px-3.5 py-2" data-testid="explore-actions">
        <div className="min-w-0 flex-1 whitespace-normal break-words text-[12.5px] leading-snug text-[#5F5B63]">{note}</div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          data-testid="explore-fold"
          className="press inline-flex h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-md border-[1.5px] border-[#37343A] bg-[#FFFDF9] px-2.5 text-[12px] font-semibold text-[#37343A] shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-[var(--brand-tint-bg)]"
        >
          {open ? `▾ ${L("Thu gọn", "Collapse")}` : `▴ ${L("Mở rộng", "Expand")}`}
        </button>
        <div className="shrink-0">{action}</div>
      </div>
    </div>
  );
}

/** ← 回到对话, the same everywhere. */
export function BackToDialogue({ onClick, testId = "back-to-dialogue", className }: { onClick(): void; testId?: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testId}
      {...gloss("回到对话", { en: "Back to the conversation", vi: "Quay lại hội thoại" })}
      className={cx("press inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-md border-[1.5px] border-[#37343A] bg-[#FFFDF9] px-3 text-[13px] font-semibold text-[#37343A] shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-[var(--brand-tint-bg)]", className)}
    >
      ← <span lang="zh-Hans" className="font-zh">回到对话</span>
    </button>
  );
}

export const exploreKeptNote = () => L("Cuộc trò chuyện vẫn được giữ nguyên.", "Your conversation is kept as it was.");
