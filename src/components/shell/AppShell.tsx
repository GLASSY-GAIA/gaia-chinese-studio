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
import { useLayout } from "@/lib/state/layout";
import { usePopover } from "@/lib/state/popover";
import { PixelMeter, RecElapsed } from "../speaking/RecordingTimer";
import { Sprite } from "../pixel/Sprite";
import { DictionaryPanel } from "../sentence/DictionaryPanel";
import { XpToasts } from "../speaking/XpToasts";
import { Celebrations } from "../speaking/Celebrations";
import { GardenSync } from "../garden/GardenSync";
import { cx, Kbd, RetroPopup } from "../ui/primitives";
import { PixelIcon, type PixelIconName } from "../ui/PixelIcon";
import { useCloudSync } from "./CloudSync";
import { AccountButton, AccountDialog } from "./AccountButton";
import { GlobalSettings } from "./GlobalSettings";
import { HUD } from "./HUD";

const NAV = [
  { href: "/text", label: "ĐỌC", sub: "Văn bản", icon: "book" },
  { href: "/video", label: "VIDEO", sub: "Phim & clip", icon: "clapper" },
  { href: "/save", label: "ĐÃ LƯU", sub: "Kho câu & từ", icon: "heart" },
  { href: "/library", label: "THƯ VIỆN", sub: "Nội dung & Vườn", icon: "sprout" },
] as const;

/** The speaking SRS stage: a first-class destination, highlighted under the four panes. */
const PRACTICE = { href: "/practice", label: "LUYỆN NÓI", sub: "Ôn tập SRS", icon: "mic" } as const;

const SHORTCUTS: Array<[string, string]> = [
  ["A / ←", "Câu trước (Đọc · Video · Luyện nói)"],
  ["D / →", "Câu tiếp (Đọc · Video · Luyện nói)"],
  ["Space", "Nghe câu"],
  ["M", "Bắt đầu / dừng nói"],
  ["R", "Nghe lại câu"],
  ["S", "Lưu câu · Bỏ qua (Luyện nói)"],
  ["[", "Ẩn / hiện thanh trái"],
  ["]", "Ẩn / hiện từ điển"],
  ["L", "Lặp câu (Video)"],
  ["Esc", "Đóng / bỏ chọn từ"],
];

const shortcutBtn =
  "press inline-flex h-7 items-center gap-1.5 rounded-md border border-transparent px-2 text-xs text-charcoal/60 hover:border-charcoal hover:bg-blush-soft hover:text-charcoal";

function ShortcutsButton({ compact }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title="Phím tắt"
      tone="sage"
      align="left"
      side="top"
      placement={compact ? "right" : undefined}
      width={260}
      trigger={(p) => (
        <button type="button" className={shortcutBtn} title="Phím tắt" {...p}>
          <PixelIcon name="question" />
          {!compact && " Phím tắt"}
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

/** «/» edge toggle for a sidebar. */
function EdgeToggle({ label, icon, text, onClick, shortcut }: { label: string; icon: PixelIconName; text?: string; onClick: () => void; shortcut: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${label} (${shortcut})`}
      title={`${label} · phím ${shortcut}`}
      className="press flex h-6 min-w-6 shrink-0 items-center justify-center whitespace-nowrap rounded-md px-1 border-[1.5px] border-charcoal bg-paper font-mono text-[13px] font-bold leading-none shadow-[2px_2px_0_#37343A] hover:bg-lavender"
    >
      <PixelIcon name={icon} />
      {text && <span className="ml-1 font-sans text-[11px]">{text}</span>}
    </button>
  );
}

function LeftSidebar({ pathname }: { pathname: string }) {
  const collapsed = useLayout((s) => s.leftCollapsed);
  const toggle = useLayout((s) => s.toggleLeft);
  const items = [...NAV, PRACTICE];
  return (
    <aside
      className={cx(
        "sticky top-0 hidden h-dvh shrink-0 flex-col gap-1.5 overflow-hidden border-r-[1.5px] border-charcoal bg-cream py-3 transition-[width] duration-200 md:flex",
        collapsed ? "w-[52px] px-1.5" : "w-56 px-3",
      )}
      aria-label="Điều hướng chính"
    >
      <div className={cx("flex items-center", collapsed ? "justify-center" : "justify-end")}>
        <EdgeToggle label={collapsed ? "Mở thanh bên" : "Thu gọn thanh bên"} icon={collapsed ? "chevrons-right" : "chevrons-left"} text={collapsed ? undefined : "Thu gọn"} onClick={toggle} shortcut="[" />
      </div>
      <Link
        href="/text"
        title="GAIA STUDIO"
        className={cx("mb-3 flex items-center gap-2 border-[1.5px] border-charcoal bg-paper shadow-[2px_2px_0_#DDD0D6]", collapsed ? "justify-center px-0.5 py-1.5" : "px-2 py-2")}
      >
        <Sprite name="mochi" size={collapsed ? 2 : 3} title="Mochi" />
        {!collapsed && (
          <span className="leading-tight">
            <span className="block font-pixel text-[13px] tracking-wide text-rose-deep">GAIA STUDIO</span>
            <span className="block text-[10.5px] text-charcoal/60">Nội dung của bạn · Ngôn ngữ của bạn · Thế giới nhỏ của bạn</span>
          </span>
        )}
      </Link>
      {items.map((n) => {
        const active = pathname.startsWith(n.href);
        const practice = n === PRACTICE;
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={active ? "page" : undefined}
            aria-label={n.label}
            title={collapsed ? n.label : undefined}
            className={cx(
              "flex items-center border-[1.5px] text-sm",
              collapsed ? "justify-center px-0 py-2" : "gap-3 px-3 py-2",
              practice
                ? cx("mt-3 border-charcoal font-bold text-cream shadow-[3px_3px_0_#37343A]", active ? "bg-rose-deep" : "bg-rose hover:bg-rose-deep")
                : active
                  ? "border-charcoal bg-rose font-bold text-cream shadow-[2px_2px_0_#37343A]"
                  : "border-transparent text-charcoal/80 hover:border-charcoal hover:bg-blush-soft",
            )}
          >
            <PixelIcon name={n.icon} size={20} />
            {!collapsed && (
              <span className="leading-tight">
                <span className="block font-bold tracking-wide">{n.label}</span>
                <span className={cx("block text-[10.5px] font-normal", active || practice ? "text-cream/85" : "text-charcoal/55")}>{n.sub}</span>
              </span>
            )}
          </Link>
        );
      })}
      <div className={cx("mt-auto", collapsed && "flex justify-center")}>
        <ShortcutsButton compact={collapsed} />
      </div>
    </aside>
  );
}

function RightSidebar() {
  const collapsed = useLayout((s) => s.rightCollapsed);
  const toggle = useLayout((s) => s.toggleRight);
  return (
    <aside
      className={cx(
        "sticky top-0 hidden h-dvh shrink-0 flex-col overflow-hidden border-l-[1.5px] border-charcoal bg-paper transition-[width] duration-200 lg:flex",
        collapsed ? "w-[40px]" : "w-[320px]",
      )}
      aria-label="Từ điển"
    >
      <div className={cx("flex h-[49px] shrink-0 items-center gap-2 border-b-[1.5px] border-charcoal bg-blush", collapsed ? "justify-center px-1" : "px-2.5")}>
        <EdgeToggle label={collapsed ? "Mở từ điển" : "Thu gọn từ điển"} icon={collapsed ? "chevrons-left" : "chevrons-right"} text={collapsed ? undefined : "Từ điển"} onClick={toggle} shortcut="]" />
        {!collapsed && <span className="font-pixel text-[12px] tracking-wide">TỪ ĐIỂN HOA–VIỆT</span>}
      </div>
      {collapsed ? (
        <button type="button" onClick={toggle} className="flex flex-1 flex-col items-center gap-2 pt-4 text-charcoal/50 hover:bg-blush-soft" aria-label="Mở từ điển">
          <span lang="zh-Hans" className="font-zh-serif text-lg">字</span>
          <span className="font-mono text-[10px] [writing-mode:vertical-rl]">Từ điển</span>
        </button>
      ) : (
        <DictionaryPanel />
      )}
    </aside>
  );
}

/** Below lg there is no room for a docked column: a picked word slides up as a bottom sheet. */
function MobileDictionarySheet() {
  const target = usePopover((s) => s.target);
  const close = usePopover((s) => s.close);
  if (!target) return null;
  return (
    <div className="fixed inset-x-0 bottom-14 z-40 flex max-h-[62dvh] flex-col border-t-[1.5px] border-charcoal bg-paper shadow-[0_-3px_0_#37343A] md:bottom-0 lg:hidden" role="dialog" aria-label="Từ điển">
      <div className="titlebar bg-blush">
        <span className="flex-1">TỪ ĐIỂN HOA–VIỆT</span>
        <button type="button" onClick={() => close(true)} aria-label="Đóng" className="press flex h-[18px] w-[22px] items-center justify-center border border-charcoal bg-cream font-mono text-[10px]">
          ×
        </button>
      </div>
      <DictionaryPanel />
    </div>
  );
}

function RecordingBadge() {
  const recording = useRecorder((s) => s.recording);
  const stop = useRecorder((s) => s.stop);
  const error = useRecorder((s) => s.error);
  // The floating pill only shows when no in-page stop control (sentence / player bar) is on screen,
  // so a learner never sees three stop buttons at once.
  const [inPageVisible, setInPageVisible] = useState(false);
  useEffect(() => {
    if (!recording) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setInPageVisible(seen.size > 0);
    });
    const scan = () => document.querySelectorAll("[data-rec-stop]").forEach((el) => io.observe(el));
    const raf = requestAnimationFrame(scan);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      setInPageVisible(false);
    };
  }, [recording]);
  if (!recording && !error) return null;
  if (recording && inPageVisible) return null;
  return (
    <button
      type="button"
      onClick={() => (recording ? void stop() : useRecorder.setState({ error: null }))}
      title={recording ? "Tự dừng sau 3 giây im lặng (nếu bật) · bấm để dừng ngay" : "Đóng"}
      className={cx(
        "press fixed bottom-24 right-4 z-40 flex items-center gap-2 rounded-md border-[1.5px] border-charcoal px-3 py-2 text-sm font-bold shadow-[3px_3px_0_#37343A] md:bottom-6",
        recording ? "bg-rose text-cream" : "bg-tile-bad text-charcoal",
      )}
    >
      {recording ? (
        <>
          <span className="animate-blink">●</span>
          <RecElapsed />
          <PixelMeter />
          <PixelIcon name="stop" />
          <span>Dừng &amp; Chấm điểm</span>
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
  const hydrateLayout = useLayout((s) => s.hydrate);
  const pickNonce = usePopover((s) => s.nonce);
  useGlobalShortcuts();
  useCloudSync();
  useEffect(hydrateLayout, [hydrateLayout]);
  // Picking a word opens the docked dictionary if it was collapsed.
  useEffect(() => {
    if (pickNonce > 0) useLayout.getState().setRight(false);
  }, [pickNonce]);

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
          "--gaia-pinyin-gap": `${settings.pinyinGapPx ?? 1}px`,
          "--gaia-translation-gap": `${settings.translationGapPx ?? 4}px`,
        } as React.CSSProperties
      }
    >
      <LeftSidebar pathname={pathname} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="@container sticky top-0 z-30 flex h-[49px] min-w-0 items-center gap-2 border-b-[1.5px] border-charcoal bg-cream px-3 md:px-4">
          <Link href="/text" className="flex items-center gap-2 md:hidden">
            <Sprite name="mochi" size={2} />
            <span className="font-pixel text-[11px] text-rose">GAIA</span>
          </Link>
          <div className="ml-auto flex min-w-0 items-center gap-1.5">
            <GlobalSettings />
            <HUD />
            <AccountButton />
          </div>
        </header>
        <main className="min-w-0 flex-1 px-4 pb-28 pt-4 md:px-6 md:pb-10">{children}</main>
      </div>

      {/* Mobile bottom bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t-[1.5px] border-charcoal bg-cream md:hidden" aria-label="Điều hướng">
        {[...NAV, PRACTICE].map((n) => {
          const active = pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} className={cx("flex flex-1 flex-col items-center py-2 text-[10px] font-bold", active ? "bg-rose text-cream" : n === PRACTICE ? "bg-blush text-rose-deep" : "text-charcoal/65")}>
              <PixelIcon name={n.icon} size={20} />
              {n.label}
            </Link>
          );
        })}
      </nav>

      <RightSidebar />
      <MobileDictionarySheet />
      <RecordingBadge />
      <XpToasts />
      <AccountDialog />
      <Celebrations />
      <Suspense fallback={null}>
        <GardenSync />
      </Suspense>
    </div>
  );
}
