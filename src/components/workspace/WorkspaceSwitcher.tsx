"use client";
import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { t } from "@/i18n/messages";
import { activeWorkspace, switchWorkspace, WORKSPACE_ALIASES, WORKSPACE_LABEL, WORKSPACES, type WorkspaceId } from "@/lib/workspace/workspace";
import { cx } from "../ui/primitives";

/** The active workspace for components (fixed for the life of the page: switching reloads). */
const WorkspaceContext = createContext<WorkspaceId>("vi");
export const WorkspaceProvider = ({ value, children }: { value: WorkspaceId; children: ReactNode }) => <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
export const useWorkspace = () => useContext(WorkspaceContext);

const optionLabel = (w: WorkspaceId) => `${WORKSPACE_LABEL[w].flag} ${WORKSPACE_LABEL[w].name}`;

/** Lower-case, strip accents (é → e), Arabic tashkeel and tatweel, so "espanol" finds "Español". */
export const foldForSearch = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0640]/g, "")
    .toLowerCase()
    .trim();

/**
 * Workspaces whose native name, English name or ISO code matches the query (accent-insensitive).
 * Only the learner-language half of a label counts ("Chino – Español" → "Español"), or "chin"
 * would match every row. Exact codes rank first, then prefixes, then substrings.
 */
export function filterWorkspaces(query: string): WorkspaceId[] {
  const q = foldForSearch(query);
  if (!q) return [...WORKSPACES];
  const rank = (w: WorkspaceId) => {
    // Only the learner-language half of "Chinese – X" counts (every label and some aliases start with Chinese).
    const names = [WORKSPACE_LABEL[w].name, ...WORKSPACE_ALIASES[w]].map((n) => foldForSearch(n.split("–").pop() ?? ""));
    if (w === q) return 0;
    if (names.some((n) => n.startsWith(q) || n.split(/\s+/).some((p) => p.startsWith(q)))) return 1;
    if (names.some((n) => n.includes(q))) return 2;
    return 3;
  };
  return WORKSPACES.map((w) => [w, rank(w)] as const)
    .filter(([, r]) => r < 3)
    .sort((a, b) => a[1] - b[1])
    .map(([w]) => w);
}

/**
 * Workspace picker. `select` is the full-width trigger under the brand card; `badge` is the 28×28
 * EN/VI/… square for the collapsed sidebar and the phone top bar. Both open the same searchable list
 * (type a native name, English name or ISO code; ↑/↓ + Enter to pick, Esc to close).
 */
export function WorkspaceSwitcher({ variant = "select", align = "left" }: { variant?: "select" | "badge"; align?: "left" | "right" }) {
  const ws = activeWorkspace();
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left?: number; right?: number }>({ top: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const go = (next: WorkspaceId) => {
    setOpen(false);
    if (next === ws || busy) return;
    setBusy(true);
    switchWorkspace(next);
  };
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      const menu = document.querySelector('[data-testid="workspace-menu"]');
      const target = e.target as Node;
      if (!ref.current?.contains(target) && !menu?.contains(target)) setOpen(false);
    };
    const onResize = () => setOpen(false);
    document.addEventListener("pointerdown", close);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);
  const toggle = (el: HTMLElement) => {
    // Fixed position: the sidebar clips overflow, so the menu escapes it.
    // Anchored to the trigger's start edge (its right edge in RTL or with align="right"), kept on screen.
    const r = el.getBoundingClientRect();
    const MENU_W = 236;
    const rtl = document.documentElement.dir === "rtl";
    const start = align === "right" || rtl ? r.right - MENU_W : r.left;
    setPos({ top: r.bottom + 4, left: Math.max(8, Math.min(start, window.innerWidth - MENU_W - 8)) });
    setOpen((o) => !o);
  };
  return (
    <div ref={ref} className="relative" title={t("ws.hint")}>
      {variant === "badge" ? (
        <button
          type="button"
          data-testid="workspace-badge"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`${t("ws.switch")}: ${WORKSPACE_LABEL[ws].name}`}
          title={`${t("ws.switch")}: ${optionLabel(ws)}`}
          onClick={(e) => toggle(e.currentTarget)}
          className="press flex h-7 w-7 items-center justify-center rounded-md border-[1.5px] border-[#37343A] bg-[#FFFDF9] font-mono text-[10px] font-bold text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-lavender"
        >
          {busy ? "…" : WORKSPACE_LABEL[ws].short}
        </button>
      ) : (
        <button
          type="button"
          data-testid="workspace-switcher"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`${t("ws.switch")}: ${WORKSPACE_LABEL[ws].name}`}
          disabled={busy}
          onClick={(e) => toggle(e.currentTarget)}
          className="flex h-8 w-full items-center justify-between rounded-none border-[1.5px] border-[#37343A] bg-[#FFFDF9] px-2.5 text-xs font-bold text-charcoal disabled:cursor-wait disabled:opacity-60"
        >
          <span className="flex min-w-0 items-center gap-1.5 truncate" lang={WORKSPACE_LABEL[ws].lang} dir="auto">
            <span aria-hidden>{WORKSPACE_LABEL[ws].flag}</span>
            <span className="truncate">{busy ? t("ws.switching") : WORKSPACE_LABEL[ws].name}</span>
          </span>
          <span aria-hidden className="ml-1 shrink-0 text-[10px]">
            ▾
          </span>
        </button>
      )}
      {open && <WorkspaceMenu ws={ws} pos={pos} onPick={go} onClose={() => setOpen(false)} />}
    </div>
  );
}

function WorkspaceMenu({ ws, pos, onPick, onClose }: { ws: WorkspaceId; pos: { top: number; left?: number; right?: number }; onPick: (w: WorkspaceId) => void; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(() => Math.max(0, WORKSPACES.indexOf(ws)));
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const items = filterWorkspaces(query);
  const current = Math.min(active, Math.max(0, items.length - 1));
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${current}"]`)?.scrollIntoView({ block: "nearest" });
  }, [current]);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(items.length ? (current + 1) % items.length : 0);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(items.length ? (current - 1 + items.length) % items.length : 0);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (items[current]) onPick(items[current]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };
  return (
    <div data-testid="workspace-menu" style={pos} className="fixed z-50 w-[236px] rounded-none border-[1.5px] border-[#37343A] bg-[#FFFDF9] shadow-[2px_2px_0_var(--ink-shadow)]" onKeyDown={onKey}>
      <div className="relative">
        <input
          ref={inputRef}
          data-testid="workspace-search"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          placeholder={t("ws.search")}
          aria-label={t("ws.search")}
          aria-controls="workspace-listbox"
          aria-activedescendant={items[current] ? `ws-opt-${items[current]}` : undefined}
          dir="auto"
          className="h-7 w-full rounded-none border-0 border-b-[1.5px] border-[#37343A] bg-[#FFFDF9] px-2 pr-7 text-xs text-charcoal outline-none placeholder:text-charcoal/50"
        />
        {query && (
          <button
            type="button"
            aria-label={t("ws.clear")}
            title={t("ws.clear")}
            onClick={() => {
              setQuery("");
              setActive(0);
              inputRef.current?.focus();
            }}
            className="absolute right-1 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-sm text-sm leading-none text-charcoal/70 hover:bg-blush-soft"
          >
            ×
          </button>
        )}
      </div>
      <ul ref={listRef} id="workspace-listbox" role="listbox" aria-label={t("ws.switch")} className="max-h-[240px] overflow-y-auto py-0.5 text-xs font-bold">
        {items.length === 0 && <li className="px-2.5 py-2 font-normal text-charcoal/60">{t("ws.noMatch")}</li>}
        {items.map((w, i) => (
          <li
            key={w}
            id={`ws-opt-${w}`}
            data-index={i}
            role="option"
            aria-selected={w === ws}
            lang={WORKSPACE_LABEL[w].lang}
            onPointerEnter={() => setActive(i)}
            onClick={() => onPick(w)}
            className={cx("flex cursor-pointer items-center gap-2 whitespace-nowrap px-2.5 py-1.5", i === current && "bg-blush", w === ws && "underline decoration-[1.5px] underline-offset-2")}
          >
            <span className="w-5 shrink-0 font-mono text-[10px] opacity-70">{WORKSPACE_LABEL[w].short}</span>
            <span aria-hidden>{WORKSPACE_LABEL[w].flag}</span>
            <span dir="auto" className="truncate">
              {WORKSPACE_LABEL[w].name}
            </span>
            {w === ws && (
              <span aria-hidden className="ml-auto">
                ✓
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
