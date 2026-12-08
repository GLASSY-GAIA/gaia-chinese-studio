"use client";
import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { t } from "@/i18n/messages";
import { activeWorkspace, switchWorkspace, WORKSPACE_LABEL, WORKSPACES, type WorkspaceId } from "@/lib/workspace/workspace";
import { cx } from "../ui/primitives";

/** The active workspace for components (fixed for the life of the page: switching reloads). */
const WorkspaceContext = createContext<WorkspaceId>("vi");
export const WorkspaceProvider = ({ value, children }: { value: WorkspaceId; children: ReactNode }) => <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
export const useWorkspace = () => useContext(WorkspaceContext);

const optionLabel = (w: WorkspaceId) => `${WORKSPACE_LABEL[w].flag} ${WORKSPACE_LABEL[w].name}`;

/**
 * Workspace picker. `select` is the full-width dropdown under the brand card (all five workspaces,
 * nothing truncated); `badge` is the 28×28 EN/VI/JA/KO/FR square for the collapsed sidebar and the
 * phone top bar, which opens the same list as a menu.
 */
export function WorkspaceSwitcher({ variant = "select", align = "left" }: { variant?: "select" | "badge"; align?: "left" | "right" }) {
  const ws = activeWorkspace();
  const [busy, setBusy] = useState(false);
  const go = (next: WorkspaceId) => {
    if (next === ws || busy) return;
    setBusy(true);
    switchWorkspace(next);
  };
  if (variant === "badge") return <WorkspaceBadge ws={ws} busy={busy} onPick={go} align={align} />;
  return (
    <label className="block" title={t("ws.hint")}>
      <span className="sr-only">{t("ws.switch")}</span>
      <select
        data-testid="workspace-switcher"
        value={ws}
        disabled={busy}
        onChange={(e) => go(e.target.value as WorkspaceId)}
        className="h-8 w-full cursor-pointer rounded-none border-[1.5px] border-[#37343A] bg-[#FFFDF9] px-2.5 py-0 text-xs font-bold text-charcoal disabled:cursor-wait disabled:opacity-60"
      >
        {WORKSPACES.map((w) => (
          <option key={w} value={w} lang={WORKSPACE_LABEL[w].lang}>
            {optionLabel(w)}
          </option>
        ))}
      </select>
    </label>
  );
}

function WorkspaceBadge({ ws, busy, onPick, align }: { ws: WorkspaceId; busy: boolean; onPick: (w: WorkspaceId) => void; align: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left?: number; right?: number }>({ top: 0 });
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        data-testid="workspace-badge"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("ws.switch")}: ${WORKSPACE_LABEL[ws].name}`}
        title={`${t("ws.switch")}: ${optionLabel(ws)}`}
        onClick={(e) => {
          // Fixed position: the collapsed sidebar clips overflow, so the menu escapes it.
          const r = e.currentTarget.getBoundingClientRect();
          setPos(align === "left" ? { top: r.bottom + 6, left: r.left } : { top: r.bottom + 6, right: window.innerWidth - r.right });
          setOpen((o) => !o);
        }}
        className="press flex h-7 w-7 items-center justify-center rounded-md border-[1.5px] border-[#37343A] bg-[#FFFDF9] font-mono text-[10px] font-bold text-charcoal shadow-[2px_2px_0_#37343A] hover:bg-lavender"
      >
        {busy ? "…" : WORKSPACE_LABEL[ws].short}
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t("ws.switch")}
          data-testid="workspace-menu"
          style={pos}
          className={cx("fixed z-50 w-max min-w-[11rem] rounded-none border-[1.5px] border-[#37343A] bg-[#FFFDF9] py-0.5 text-xs font-bold shadow-[3px_3px_0_#37343A]")}
        >
          {WORKSPACES.map((w) => (
            <li key={w} role="option" aria-selected={w === ws} lang={WORKSPACE_LABEL[w].lang}>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onPick(w);
                }}
                className={cx("flex w-full items-center gap-2 whitespace-nowrap px-2.5 py-1.5 text-left", w === ws ? "bg-rose text-cream" : "hover:bg-blush-soft")}
              >
                <span className="w-5 font-mono text-[10px] opacity-70">{WORKSPACE_LABEL[w].short}</span>
                {optionLabel(w)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
