"use client";
import { type CSSProperties, type MouseEvent as ReactMouseEvent, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CURRENT_STUDIO_ID, filterStudios, GAIA_ECOSYSTEM_APPS, type GaiaStudioApp } from "@/config/gaiaEcosystem";
import { L } from "@/i18n/messages";
import { activeWorkspace } from "@/lib/workspace/workspace";

/**
 * Gaia Language Ecosystem pop-up: every Gaia studio, with its pixel cat, palette and link.
 * Purely client-side; the registry is static. Tokens fall back to the shared ink / accent
 * values so this file is identical in every studio repository.
 */

const TOKENS = {
  "--eco-ink": "var(--ink-primary, #37343A)",
  "--eco-ink-2": "var(--ink-secondary, color-mix(in srgb, var(--ink-primary, #37343A) 68%, #FFFDF9))",
  "--eco-tint": "var(--brand-tint-bg, color-mix(in srgb, var(--accent-soft, #F3D6D9) 40%, #FFFDF9))",
  "--eco-soft": "var(--brand-soft, var(--accent-soft, #F3D6D9))",
  "--eco-strong": "var(--brand-strong, var(--accent-primary, #37343A))",
  "--eco-on-strong": "var(--brand-on-strong, var(--accent-contrast-text, #FFFDF9))",
} as CSSProperties;

/** Titles for the workspaces the brief names; every other workspace goes through L(). */
const TITLE: Partial<Record<string, string>> = {
  vi: "HỆ SINH THÁI NGÔN NGỮ GAIA",
  en: "GAIA LANGUAGE ECOSYSTEM",
  zh: "GAIA 语言生态系统",
  ja: "GAIA 言語エコシステム",
  ko: "GAIA 언어 생태계",
};

/** Mochi the cat (12×11), tinted per studio. */
const CAT = [
  "..k......k..",
  ".kak....kak.",
  ".kwwkkkkwwk.",
  "kwwwwwwwwwwk",
  "kwkwwwwwwkwk",
  "kwwwwaawwwwk",
  "kwawwwwwwawk",
  ".kwwwwwwwwk.",
  ".kwwkwwkwwk.",
  "..kkk..kkk..",
];

export function StudioCat({ bg, accent, size = 40, title }: { bg: string; accent: string; size?: number; title?: string }) {
  const fill: Record<string, string> = { k: "#37343A", w: "#FFFFFF", a: accent };
  return (
    <svg
      width={size}
      height={size}
      viewBox="-2 -2.5 16 16"
      shapeRendering="crispEdges"
      className="block shrink-0 border-[1.5px] border-[var(--eco-ink)]"
      style={{ background: bg }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {CAT.flatMap((row, y) =>
        [...row].map((ch, x) => (fill[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} style={{ fill: fill[ch] }} /> : null)),
      )}
    </svg>
  );
}

function Swatches({ palette }: { palette: GaiaStudioApp["palette"] }) {
  return (
    <span className="mt-1.5 flex h-2 w-16 border border-[var(--eco-ink)]" aria-hidden>
      {palette.map((c) => (
        <span key={c} className="h-full flex-1" style={{ background: c }} />
      ))}
    </span>
  );
}

function StudioCard({ app, active }: { app: GaiaStudioApp; active: boolean }) {
  const openNewTab = (e?: ReactMouseEvent) => {
    if (e?.altKey) return window.location.assign(app.url);
    window.open(app.url, "_blank", "noopener,noreferrer");
  };
  return (
    <li
      className={
        "flex items-center gap-3 border-[1.5px] border-[var(--eco-ink)] p-3 transition-all " +
        (active ? "bg-[var(--eco-tint)] shadow-[2px_2px_0_var(--eco-ink)]" : "bg-[#FFFDF9] hover:-translate-x-px hover:-translate-y-px hover:shadow-[2px_2px_0_var(--eco-ink)]")
      }
      data-studio={app.id}
    >
      <StudioCat bg={app.catBg} accent={app.catAccent} />
      <a
        href={active ? undefined : app.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          if (e.altKey) {
            e.preventDefault();
            window.location.assign(app.url);
          }
        }}
        aria-current={active ? "page" : undefined}
        className="min-w-0 flex-1 rounded-none outline-offset-2"
      >
        <span className="block text-sm font-bold leading-tight text-[var(--eco-ink)]">{app.name}</span>
        <span className="mt-0.5 block truncate text-xs text-[var(--eco-ink-2)]" title={`${app.targetLanguage} · ${app.viLabel}`}>
          {app.nativeLabel} · {activeWorkspace() === "vi" ? app.viLabel : app.isoBadge}
        </span>
        <Swatches palette={app.palette} />
      </a>
      {active ? (
        <span className="shrink-0 border-[1.5px] border-[var(--eco-ink)] bg-[var(--eco-soft)] px-1.5 py-0.5 font-pixel text-[10px] tracking-wide text-[var(--eco-ink)]">
          {L("ĐANG MỞ", "ACTIVE")}
        </span>
      ) : (
        <span className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={openNewTab}
            title={L("Mở trong tab mới (giữ Alt để mở tại tab này)", "Open in a new tab (hold Alt/Option for this tab)")}
            className="press h-7 whitespace-nowrap rounded-md border-[1.5px] border-[var(--eco-ink)] bg-[var(--eco-strong)] px-2 text-[11px] font-bold text-[var(--eco-on-strong)] shadow-[2px_2px_0_var(--eco-ink)]"
          >
            {L("Mở", "Open")} ↗
          </button>
          <button
            type="button"
            onClick={() => window.location.assign(app.url)}
            title={L("Mở tại tab này", "Open in current tab")}
            aria-label={`${L("Mở tại tab này", "Open in current tab")}: ${app.name}`}
            className="press flex h-7 w-7 items-center justify-center rounded-md border-[1.5px] border-[var(--eco-ink)] bg-[#FFFDF9] text-[12px] text-[var(--eco-ink)]"
          >
            ⤶
          </button>
        </span>
      )}
    </li>
  );
}

export function EcosystemSwitcherModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open || typeof document === "undefined") return null;
  return <EcosystemDialog onClose={onClose} />;
}

/** Mounted only while open, so the search box and "copied" state start fresh each time. */
function EcosystemDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const results = useMemo(() => filterStudios(query), [query]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => search.current?.focus(), 0);
    // Capture phase so the app's global Esc shortcut doesn't also fire.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      onClose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey, true);
      prev?.focus?.();
    };
  }, [onClose]);

  const ws = activeWorkspace();
  const title = TITLE[ws] ?? L(TITLE.vi!, TITLE.en!);
  const count = GAIA_ECOSYSTEM_APPS.length;

  const copyLinks = async () => {
    const text = GAIA_ECOSYSTEM_APPS.map((a) => `${a.name} (${a.nativeLabel}): ${a.url}`).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3" style={TOKENS}>
      <div className="absolute inset-0 bg-[#37343A]/30" onClick={onClose} aria-hidden data-testid="eco-backdrop" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gaia-eco-title"
        className="relative flex max-h-[86vh] w-[min(680px,94vw)] flex-col rounded-none border-[1.5px] border-[var(--eco-ink)] bg-[#FFFDF9] text-[var(--eco-ink)] shadow-[4px_4px_0_var(--eco-ink)]"
      >
        <header className="flex items-center gap-3 border-b-[1.5px] border-[var(--eco-ink)] bg-[var(--eco-tint)] px-4 py-3">
          <StudioCat bg="#FFFDF9" accent="var(--eco-strong)" size={34} />
          <div className="min-w-0 flex-1">
            <h2 id="gaia-eco-title" className="font-pixel text-[13px] leading-tight tracking-wide">
              {title}
            </h2>
            <p className="text-xs text-[var(--eco-ink-2)]">
              {L(`${count} studio ngôn ngữ tương tác · Chọn một studio để mở`, `${count} interactive language studios · Choose a studio to launch`)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={L("Đóng", "Close")}
            className="press flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-[1.5px] border-[var(--eco-ink)] bg-[#FFFDF9] font-mono text-[15px] font-bold leading-none shadow-[2px_2px_0_var(--eco-ink)]"
          >
            ×
          </button>
        </header>

        <div className="px-4 pt-3">
          <input
            ref={search}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={L("Tìm: Trung, 日本語, Français, KO…", "Search: Chinese, 日本語, Tiếng Việt, KO…")}
            aria-label={L("Tìm studio ngôn ngữ", "Search language studios")}
            className="h-9 w-full rounded-none border-[1.5px] border-[var(--eco-ink)] bg-white px-3 text-sm outline-none placeholder:text-[var(--eco-ink-2)] focus:shadow-[2px_2px_0_var(--eco-ink)]"
          />
        </div>

        <ul className="grid grid-cols-1 gap-3 overflow-y-auto p-4 sm:grid-cols-2">
          {results.map((app) => (
            <StudioCard key={app.id} app={app} active={app.id === CURRENT_STUDIO_ID} />
          ))}
          {results.length === 0 && (
            <li className="col-span-full border-[1.5px] border-dashed border-[var(--eco-ink)] p-4 text-center text-sm text-[var(--eco-ink-2)]">
              {L("Không tìm thấy studio nào.", "No studio matches that search.")}
            </li>
          )}
        </ul>

        <footer className="flex flex-wrap items-center gap-2 border-t-[1.5px] border-[var(--eco-ink)] bg-[var(--eco-tint)] px-4 py-2 text-xs">
          <span className="min-w-0 flex-1">
            {L(
              "Đăng nhập cùng một tài khoản Gmail để đồng bộ tiến độ ở mỗi studio.",
              "Sign in with the same Gmail account to sync your progress in each studio.",
            )}
          </span>
          <button
            type="button"
            onClick={copyLinks}
            className="press h-7 whitespace-nowrap rounded-md border-[1.5px] border-[var(--eco-ink)] bg-[#FFFDF9] px-2 text-[11px] font-bold shadow-[2px_2px_0_var(--eco-ink)]"
          >
            {copied ? L("Đã chép ✓", "Copied ✓") : L("Chép link hệ sinh thái", "Copy Ecosystem Links")}
          </button>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
