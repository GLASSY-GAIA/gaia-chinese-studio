"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { initDictionaryService } from "@/lib/dictionary";
import { useGlobalShortcuts } from "@/lib/hooks/useShortcuts";
import { useProgress } from "@/lib/state/progress";
import { useRecorder } from "@/lib/state/recorder";
import { useSaved } from "@/lib/state/saved";
import { useSettings } from "@/lib/state/settings";
import { Sprite } from "../pixel/Sprite";
import { DictionaryPopover } from "../sentence/DictionaryPopover";
import { XpToasts } from "../speaking/XpToasts";
import { cx, Kbd } from "../ui/primitives";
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
        <Link
          href="/text"
          className="mt-3 flex items-center justify-center gap-2 border-[1.5px] border-charcoal bg-rose px-3 py-2.5 text-sm font-bold text-cream shadow-[3px_3px_0_#37343A] hover:bg-rose-deep"
        >
          🎙 Luyện nói <Kbd className="border-cream text-cream">M</Kbd>
        </Link>
        <div className="mt-auto border-[1.5px] border-charcoal bg-paper text-[11px] leading-relaxed text-charcoal/75">
          <div className="titlebar h-[22px] bg-sage text-[11px]">KEYS.TXT</div>
          <div className="px-2.5 py-2 font-mono text-[10.5px]">
            M micro · Space phát
            <br />R lặp · S lưu
            <br />←/→ câu · Esc đóng
          </div>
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
        {NAV.map((n) => {
          const active = pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} className={cx("flex flex-1 flex-col items-center py-2 text-[10px] font-bold", active ? "bg-rose text-cream" : "text-charcoal/65")}>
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
