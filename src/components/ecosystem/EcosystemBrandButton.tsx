"use client";
import { useCallback, useState } from "react";
import { EDITION } from "@/config/appEdition";
import { L, t } from "@/i18n/messages";
import { Sprite } from "../pixel/Sprite";
import { EcosystemSwitcherModal } from "./EcosystemSwitcherModal";

/**
 * The sidebar's top-left brand card (Mochi · "Gaia … Studio" · tagline), as the launcher for the
 * Gaia Language Ecosystem pop-up. In the collapsed rail it shrinks to the cat, still clickable.
 */
export function EcosystemBrandButton({ collapsed }: { collapsed: boolean }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const hint = L("Chuyển ứng dụng ngôn ngữ Gaia", "Switch Gaia Language App");
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${EDITION.appName} · ${hint}`}
        title={hint}
        data-testid="ecosystem-trigger"
        className={
          "group relative flex w-full cursor-pointer items-center gap-2 rounded-none border-[1.5px] border-[var(--ink-primary,#37343A)] bg-[#FFFDF9] text-left shadow-[2px_2px_0_var(--ink-primary,#37343A)] transition-[transform,box-shadow,background-color] duration-100 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[var(--brand-tint-bg,var(--color-blush-soft))] hover:shadow-[3px_3px_0_var(--ink-primary,#37343A)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none " +
          (collapsed ? "justify-center px-0.5 py-1.5" : "px-2 py-1.5 pr-7")
        }
      >
        <Sprite name="mochi" size={collapsed ? 2 : 3} title="Mochi" />
        {!collapsed && (
          <span className="min-w-0 leading-tight">
            <span className="block font-pixel text-[12px] leading-[1.15] tracking-wide text-rose-deep">{EDITION.appName}</span>
            <span className="block text-[10.5px] text-charcoal/60">{t("brand.tagline")}</span>
          </span>
        )}
        <span
          aria-hidden
          className={
            "absolute flex items-center border border-[var(--ink-primary,#37343A)] bg-[var(--brand-soft,var(--color-blush))] font-mono leading-none text-[var(--ink-primary,#37343A)] " +
            (collapsed ? "-right-1 -top-1 px-[1px] text-[8px]" : "right-1 top-1 gap-[1px] px-[2px] py-[1px] text-[9px]")
          }
        >
          {collapsed ? "▾" : "⊞▾"}
        </span>
      </button>
      <EcosystemSwitcherModal open={open} onClose={close} />
    </>
  );
}
