"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { useGlobalShortcuts } from "@/lib/hooks/useShortcuts";
import { useProgress } from "@/lib/state/progress";
import { useRecorder } from "@/lib/state/recorder";
import { useSaved } from "@/lib/state/saved";
import { useSettings } from "@/lib/state/settings";
import { Sprite } from "../pixel/Sprite";
import { DictionaryPopover } from "../sentence/DictionaryPopover";
import { XpToasts } from "../speaking/XpToasts";
import { cx } from "../ui/primitives";
import { useCloudRepository } from "./CloudSync";
import { HUD } from "./HUD";

const NAV = [
  { href: "/text", label: "TEXT", vi: "Đọc & nghe", icon: "📖" },
  { href: "/video", label: "VIDEO", vi: "Video", icon: "🎬" },
  { href: "/save", label: "SAVE", vi: "Đã lưu", icon: "♡" },
  { href: "/library", label: "LIBRARY", vi: "Thư viện", icon: "🌱" },
] as const;

function RecordingBadge() {
  const recording = useRecorder((s) => s.recording);
  const level = useRecorder((s) => s.level);
  const stop = useRecorder((s) => s.stop);
  const error = useRecorder((s) => s.error);
  if (!recording && !error) return null;
  return (
    <button
      onClick={() => void stop()}
      className={cx(
        "fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold shadow-lg md:bottom-6",
        recording ? "animate-pulse-rec bg-rose text-white" : "bg-white text-rose",
      )}
    >
      {recording ? (
        <>
          ● Đang nghe… · nhạc nền đã giảm
          <span className="h-2 w-16 overflow-hidden rounded-full bg-white/30">
            <span className="block h-full bg-white" style={{ width: `${Math.round(level * 100)}%` }} />
          </span>
          <span className="text-xs opacity-80">(M)</span>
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
  }, [hydrate, hydrateProgress, loadSaved]);

  return (
    <div
      className="canvas-dots flex min-h-dvh"
      style={
        {
          "--reading-size": `${settings.readingFontSize}px`,
          "--reading-line": settings.readingLineHeight,
          "--reading-tracking": `${settings.readingLetterSpacing}em`,
        } as React.CSSProperties
      }
    >
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col gap-1 border-r border-charcoal/10 bg-white/60 px-3 py-5 backdrop-blur md:flex">
        <Link href="/text" className="mb-6 flex items-center gap-2 px-2">
          <Sprite name="mochi" size={3} title="Mochi" />
          <span className="leading-tight">
            <span className="block font-pixel text-[13px] tracking-wide text-rose">GLASSY-GAIA</span>
            <span className="block text-[10px] text-charcoal/50">Your Content. Your Language.</span>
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
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                active ? "bg-rose text-white shadow-sm" : "text-charcoal/75 hover:bg-blush-soft",
              )}
            >
              <span className="w-5 text-center">{n.icon}</span>
              <span className="flex flex-col leading-tight">
                <span className="font-bold tracking-wide">{n.label}</span>
                <span className={cx("text-[11px]", active ? "text-white/80" : "text-charcoal/45")}>{n.vi}</span>
              </span>
            </Link>
          );
        })}
        <div className="mt-auto rounded-2xl bg-sage/50 p-3 text-[11px] leading-relaxed text-charcoal/70">
          <div className="mb-1 text-[11px] font-bold text-charcoal/80">Phím tắt</div>
          Space phát · S lưu · R lặp
          <br />M micro · ←/→ câu · Esc đóng
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-charcoal/5 bg-cream/85 px-4 py-2.5 backdrop-blur md:px-8">
          <Link href="/text" className="flex items-center gap-2 md:hidden">
            <Sprite name="mochi" size={2} />
            <span className="font-pixel text-[11px] text-rose">GAIA</span>
          </Link>
          <HUD className="ml-auto" />
        </header>
        <main className="flex-1 px-4 pb-28 pt-6 md:px-8 md:pb-10">{children}</main>
      </div>

      {/* Mobile bottom bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-charcoal/10 bg-white/90 backdrop-blur md:hidden" aria-label="Điều hướng">
        {NAV.map((n) => {
          const active = pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} className={cx("flex flex-1 flex-col items-center py-2 text-[10px] font-bold", active ? "text-rose" : "text-charcoal/55")}>
              <span className="text-lg">{n.icon}</span>
              {n.label}
            </Link>
          );
        })}
      </nav>

      <DictionaryPopover />
      <RecordingBadge />
      <XpToasts />
    </div>
  );
}
