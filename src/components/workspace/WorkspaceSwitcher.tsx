"use client";
import { createContext, type ReactNode, useContext, useState } from "react";
import { t } from "@/i18n/messages";
import { activeWorkspace, switchWorkspace, WORKSPACE_LABEL, WORKSPACES, type WorkspaceId } from "@/lib/workspace/workspace";
import { cx } from "../ui/primitives";

/** The active workspace for components (fixed for the life of the page: switching reloads). */
const WorkspaceContext = createContext<WorkspaceId>("vi");
export const WorkspaceProvider = ({ value, children }: { value: WorkspaceId; children: ReactNode }) => <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
export const useWorkspace = () => useContext(WorkspaceContext);

/**
 * 🇻🇳 Hoa – Việt / 🇬🇧 Chinese – English. `pill` is the two-option switch under the brand card;
 * `chip` is the compact indicator in the top bar (one click flips to the other workspace).
 */
export function WorkspaceSwitcher({ variant = "pill" }: { variant?: "pill" | "chip" | "icon" }) {
  const ws = activeWorkspace();
  const [busy, setBusy] = useState<WorkspaceId | null>(null);
  const go = (next: WorkspaceId) => {
    if (next === ws || busy) return;
    setBusy(next);
    switchWorkspace(next);
  };
  if (variant !== "pill") {
    const other: WorkspaceId = ws === "vi" ? "en" : "vi";
    const cur = WORKSPACE_LABEL[ws];
    return (
      <button
        type="button"
        onClick={() => go(other)}
        data-testid="workspace-chip"
        title={`${t("ws.switch")}: ${WORKSPACE_LABEL[other].flag} ${WORKSPACE_LABEL[other].name}`}
        aria-label={`${t("ws.switch")} (${cur.name} → ${WORKSPACE_LABEL[other].name})`}
        className="press inline-flex h-7 shrink-0 items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-paper px-1.5 text-[11px] font-bold shadow-[2px_2px_0_#37343A] hover:bg-lavender"
      >
        <span aria-hidden>{cur.flag}</span>
        {variant === "chip" && <span className="hidden @[760px]:inline">{cur.name}</span>}
        <span className="font-mono text-[10px] text-charcoal/60 @[760px]:hidden">{cur.short}</span>
      </button>
    );
  }
  return (
    <div role="radiogroup" aria-label={t("ws.switch")} data-testid="workspace-switcher" className="grid grid-cols-2 border-[1.5px] border-charcoal bg-cream" title={t("ws.hint")}>
      {WORKSPACES.map((w, i) => {
        const l = WORKSPACE_LABEL[w];
        const on = w === ws;
        return (
          <button
            key={w}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => go(w)}
            className={cx(
              "press flex min-w-0 items-center justify-center gap-1 px-1 py-1 text-[10.5px] font-bold leading-tight",
              i > 0 && "border-l-[1.5px] border-charcoal",
              on ? "bg-rose text-cream" : "text-charcoal/75 hover:bg-blush-soft",
            )}
          >
            <span aria-hidden>{l.flag}</span>
            <span className="truncate">{busy === w ? "…" : l.name}</span>
          </button>
        );
      })}
    </div>
  );
}
