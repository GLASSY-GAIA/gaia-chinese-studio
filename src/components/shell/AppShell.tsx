"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, Suspense, useEffect, useState } from "react";
import { initDictionaryService } from "@/lib/dictionary";
import { useGlobalShortcuts } from "@/lib/hooks/useShortcuts";
import { useProgress } from "@/lib/state/progress";
import { useRecorder } from "@/lib/state/recorder";
import { useSaved } from "@/lib/state/saved";
import { useSettings } from "@/lib/state/settings";
import { Sprite } from "../pixel/Sprite";
import { DictionaryPopover } from "../sentence/DictionaryPopover";
import { XpToasts } from "../speaking/XpToasts";
import { GardenSync } from "../garden/GardenSync";
import { cx, Kbd, RetroPopup } from "../ui/primitives";
import { useCloudRepository } from "./CloudSync";
import { HUD } from "./HUD";

const NAV = [
  { href: "/text", label: "TEXT", vi: "Đọc & nghe", icon: "📖" },
  { href: "/video", label: "VIDEO", vi: "Video", icon: "🎬" },
  { href: "/save", label: "SAVE", vi: "Đã lưu", icon: "♡" },
  { href: "/library", label: "LIBRARY", vi: "Thư viện", icon: "🌱" },
] as const;

/** The speaking SRS stage: a first-class destination, highlighted under the four panes. */
const PRACTICE = { href: "/practice", label: "Luyện nói", vi: "Ôn câu đã lưu", icon: "🎙" } as const;

const SHORTCUTS: Array<[string, string]> = [
  ["M", "Bắt đầu / dừng nói"],
  ["Space", "Nghe câu"],
  ["→ / ←", "Câu tiếp / trước"],
  ["R", "Nghe lại câu"],
  ["S", "Lưu câu"],
  ["Esc", "Đóng cửa sổ"],
];

const shortcutBtn =
  "press inline-flex h-7 items-center gap-1.5 rounded-md border border-transparent px-2 text-xs text-charcoal/60 hover:border-charcoal hover:bg-blush-soft hover:text-charcoal";

function ShortcutsButton() {
  const [open, setOpen] = useState(false);
  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title="Phím tắt"
      tone="sage"
      align="left"
      side="top"
      width={232}
      trigger={(p) => (
        <button type="button" className={shortcutBtn} {...p}>
          <span className="font-mono font-bold">?</span> Phím tắt
        </button>
      )}
    >
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 p-3 text-xs">
        {SHORTCUTS.map(([k, v]) => (
          <div key={k} className="contents">
            <dt>
              <Kbd>{k}</Kbd>
            </dt>
            <dd className="text-charcoal/80">{v}</dd>
          </div>
        ))}
      </dl>
    </RetroPopup>
  );
}

function RecordingBadge() {
  const recording = useRecorder((s) => s.recording);
  const level = useRecorder((s) => s.level);
  const stop = useRecorder((s) => s.stop);
  const error = useRecorder((s) => s.error);
  if (!recording && !error) return null;
  return (
    <button
      type="button"
      onClick={() => void stop()}
      className={cx(
        "press fixed bottom-24 right-4 z-40 flex items-center gap-2 rounded-md border-[1.5px] border-charcoal px-3 py-2 text-sm font-bold shadow-[3px_3px_0_#37343A] md:bottom-6",
        recording ? "bg-rose text-cream" : "bg-tile-bad text-charcoal",
      )}
    >
      {recording ? (
        <>
          <span className="animate-blink">●</span> REC · nhạc nền đã tắt tạm
          <span className="h-2.5 w-16 border border-cream bg-rose-deep">
            <span className="block h-full bg-cream" style={{ width: `${Math.round(level * 100)}%` }} />
          </span>
          <Kbd className="border-cream text-cream">M</Kbd>
        </>
      ) : (
        <>⚠ {error}</>
      )}
    </button>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const hydrate = useSettings((s) => s.hydrate);
  const loadSaved = useSaved((s) => s.load);
  const hydrateProgress = useProgress((s) => s.hydrate);
  const settings = useSettings((s) => s.settings);
  useGlobalShortcuts();
  useCloudRepository();

  useEffect(() => {
    void hydrate();
    void hydrateProgress();
    void loadSaved();
    // zh-vi-core: register the bundled dictionary and warm the commonest shards.
    void initDictionaryService();
  }, [hydrate, hydrateProgress, loadSaved]);

  return (
    <div
      className="canvas-grid flex min-h-dvh"
      style={
        {
          "--reading-size": `${settings.readingFontSize}px`,
          "--reading-line": settings.readingLineHeight,
          "--reading-tracking": `${settings.readingLetterSpacing}em`,
        } as React.CSSProperties
      }
    >
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col gap-1.5 border-r-[1.5px] border-charcoal bg-cream px-3 py-4 md:flex">
        <Link href="/text" className="mb-4 flex items-center gap-2 border-[1.5px] border-charcoal bg-paper px-2 py-2 shadow-[2px_2px_0_#DDD0D6]">
          <Sprite name="mochi" size={3} title="Mochi" />
          <span className="leading-tight">
            <span className="block font-pixel text-[13px] tracking-wide text-rose-deep">GLASSY-GAIA</span>
            <span className="block text-[9.5px] text-charcoal/60">Your Content. Your Language. Your Little World.</span>
          </span>
        </Link>
        {NAV.map((n) => {
          const active = pathname.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active ? "page" : undefined}
              className={cx(
                "flex items-center gap-3 border-[1.5px] px-3 py-2 text-sm",
                active ? "border-charcoal bg-rose text-cream shadow-[2px_2px_0_#37343A]" : "border-transparent text-charcoal/80 hover:border-charcoal hover:bg-blush-soft",
              )}
            >
              <span className="w-5 text-center">{n.icon}</span>
              <span className="flex flex-col leading-tight">
                <span className="font-bold tracking-wide">{n.label}</span>
                <span className={cx("text-[11px]", active ? "text-cream/85" : "text-charcoal/55")}>{n.vi}</span>
              </span>
            </Link>
          );
        })}
        {(() => {
          const active = pathname.startsWith(PRACTICE.href);
          return (
            <Link
              href={PRACTICE.href}
              aria-current={active ? "page" : undefined}
              className={cx(
                "mt-3 flex items-center gap-3 border-[1.5px] border-charcoal px-3 py-2.5 text-sm text-cream shadow-[3px_3px_0_#37343A]",
                active ? "bg-rose-deep" : "bg-rose hover:bg-rose-deep",
              )}
            >
              <span className="w-5 text-center">{PRACTICE.icon}</span>
              <span className="flex flex-col leading-tight">
                <span className="font-bold tracking-wide">{PRACTICE.label}</span>
                <span className="text-[11px] text-cream/85">{PRACTICE.vi}</span>
              </span>
            </Link>
          );
        })()}
        <div className="mt-auto">
          <ShortcutsButton />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[49px] items-center gap-3 border-b-[1.5px] border-charcoal bg-cream px-4 md:px-8">
          <Link href="/text" className="flex items-center gap-2 md:hidden">
            <Sprite name="mochi" size={2} />
            <span className="font-pixel text-[11px] text-rose">GAIA</span>
          </Link>
          <HUD className="ml-auto" />
        </header>
        <main className="flex-1 px-4 pb-28 pt-4 md:px-8 md:pb-10">{children}</main>
      </div>

      {/* Mobile bottom bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t-[1.5px] border-charcoal bg-cream md:hidden" aria-label="Điều hướng">
        {[...NAV, PRACTICE].map((n) => {
          const active = pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} className={cx("flex flex-1 flex-col items-center py-2 text-[10px] font-bold", active ? "bg-rose text-cream" : n === PRACTICE ? "bg-blush text-rose-deep" : "text-charcoal/65")}>
              <span className="text-lg">{n.icon}</span>
              {n.label}
            </Link>
          );
        })}
      </nav>

      <DictionaryPopover />
      <RecordingBadge />
      <XpToasts />
      <Suspense fallback={null}>
        <GardenSync />
      </Suspense>
    </div>
  );
}
