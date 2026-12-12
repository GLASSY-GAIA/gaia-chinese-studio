"use client";
import { useId, useRef, useState } from "react";
import { t } from "@/i18n/messages";
import { cx } from "./primitives";

/**
 * Localized file picker: the native <input type="file"> is visually hidden (its "Choose File /
 * No file chosen" text is always in the browser's language), and a retro button plus a filename
 * label in the workspace language stand in for it.
 */
export function FilePicker({
  accept,
  onPick,
  label,
  className,
  small,
  testId,
  buttonText,
  hideName,
}: {
  accept?: string;
  onPick: (file: File | null) => void;
  /** Accessible name of the picker (what the file is for). */
  label?: string;
  className?: string;
  small?: boolean;
  testId?: string;
  /** Text on the button (default "Chọn tệp" in the workspace language); 📁 is always added. */
  buttonText?: string;
  /** No filename next to the button (the caller shows the picked file itself). */
  hideName?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const id = useId();
  const [name, setName] = useState<string | null>(null);
  return (
    <span className={cx("flex min-w-0 items-center gap-2", className)}>
      <input
        id={id}
        ref={ref}
        type="file"
        accept={accept}
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        data-testid={testId}
        onChange={(e) => {
          const f = e.target.files?.[0] ?? null;
          setName(f?.name ?? null);
          onPick(f);
        }}
      />
      <button
        type="button"
        aria-label={label ? `${t("file.choose")}: ${label}` : t("file.choose")}
        onClick={(e) => {
          e.preventDefault();
          ref.current?.click();
        }}
        className={cx(
          "press shrink-0 rounded-md border-[1.5px] border-charcoal bg-paper font-semibold text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-lavender",
          small ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        )}
      >
        📁 {buttonText ?? t("file.choose")}
      </button>
      <span hidden={hideName} className={cx("min-w-0 truncate", small ? "text-[11px]" : "text-xs", name ? "text-charcoal" : "text-charcoal/55")} title={name ?? undefined}>
        {name ?? t("file.none")}
      </span>
    </span>
  );
}
