"use client";
import { EDITION, IS_ZH } from "@/config/appEdition";
import { editionize } from "@/i18n/edition";
import { warmSegmenter } from "@/lib/nlp/segmenter";
import { YouTubeBgm } from "./YouTubeBgm";
import { installStudyDucking } from "@/lib/audio/study-duck";
import { seedStarter } from "@/lib/workspace/seed";
import { L, t } from "@/i18n/messages";
import { activeWorkspace, isRtl, isWorkspace, readWorkspace, rememberWorkspace, setRenderWorkspace, type WorkspaceId } from "@/lib/workspace/workspace";
import { WorkspaceProvider, WorkspaceSwitcher } from "../workspace/WorkspaceSwitcher";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { initDictionaryService } from "@/lib/dictionary";
import { useGlobalShortcuts } from "@/lib/hooks/useShortcuts";
import { useProgress } from "@/lib/state/progress";
import { useRecorder } from "@/lib/state/recorder";
import { useSaved } from "@/lib/state/saved";
import { useSettings } from "@/lib/state/settings";
import { useLayout } from "@/lib/state/layout";
import { onWordPick, usePopover } from "@/lib/state/popover";
import { PixelMeter, RecElapsed } from "../speaking/RecordingTimer";
import { Sprite } from "../pixel/Sprite";
import { DictionaryPanel } from "../sentence/DictionaryPanel";
import { playPickedWord, startWordPrefetch, useWordAutoPlay } from "@/lib/state/wordAutoplay";
import { XpToasts } from "../speaking/XpToasts";
import { Celebrations } from "../speaking/Celebrations";
import { GardenSync } from "../garden/GardenSync";
import { cx, Kbd, RetroPopup } from "../ui/primitives";
import { PixelIcon, type PixelIconName } from "../ui/PixelIcon";
import { useCloudSync } from "./CloudSync";
import { AccountButton, AccountDialog } from "./AccountButton";
import { GlobalSettings } from "./GlobalSettings";
import { HUD } from "./HUD";
import { SECTION_ICON } from "@/components/icons/SectionPixelIcons";

const STORY_ENABLED = IS_ZH;

const NAV = [
  { href: "/text", label: t("nav.read"), sub: t("nav.read.sub"), icon: SECTION_ICON.read },
  { href: "/video", label: t("nav.video"), sub: t("nav.video.sub"), icon: SECTION_ICON.video },
  { href: "/save", label: t("nav.saved"), sub: t("nav.saved.sub"), icon: SECTION_ICON.saved },
  { href: "/library", label: t("nav.library"), sub: t("nav.library.sub"), icon: SECTION_ICON.library },
  // The Haidilao story campaign is Chinese-only content.
  ...(STORY_ENABLED ? [{ href: "/story", label: t("nav.story"), sub: t("nav.story.sub"), icon: SECTION_ICON.story }] : []),
];

/** The speaking SRS stage: a first-class destination, highlighted under the four panes. */
const PRACTICE = { href: "/practice", label: t("nav.speaking"), sub: t("nav.speaking.sub"), icon: SECTION_ICON.speaking } as const;

const SHORTCUTS: Array<[string, string]> = [
  ["A / ←", L("Câu trước (Đọc · Video · Luyện nói)", "Previous sentence (Read · Video · Speaking)")],
  ["D / →", L("Câu tiếp (Đọc · Video · Luyện nói)", "Next sentence (Read · Video · Speaking)")],
  ["Space", L("Nghe câu", "Play sentence")],
  ["G", L("Bắt đầu / dừng nói", "Start / stop speaking")],
  ["R", L("Lặp câu hiện tại", "Repeat current sentence")],
  ["S", L("Lưu câu · Bỏ qua (Luyện nói)", "Save sentence · Skip (Speaking)")],
  ["R · G · D", L("Cốt truyện: nghe lại NPC · nói · cảnh tiếp", "Story: replay NPC · speak · next event")],
  ["[", L("Ẩn / hiện thanh trái", "Hide / show left sidebar")],
  ["]", L("Ẩn / hiện từ điển", "Hide / show dictionary")],
  ["Esc", L("Đóng / bỏ chọn từ", "Close / deselect word")],
];

const shortcutBtn =
  "press inline-flex h-7 items-center gap-1.5 rounded-md border border-transparent px-2 text-xs text-charcoal/60 hover:border-charcoal hover:bg-blush-soft hover:text-charcoal";

function ShortcutsButton({ compact }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title={t("nav.shortcuts")}
      tone="sage"
      align="left"
      side="top"
      placement={compact ? "right" : undefined}
      width={260}
      trigger={(p) => (
        <button type="button" className={shortcutBtn} title={t("nav.shortcuts")} {...p}>
          <PixelIcon name="question" />
          {!compact && ` ${t("nav.shortcuts")}`}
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
      title={`${label} · ${L("phím", "key")} ${shortcut}`}
      className="press flex h-6 min-w-6 shrink-0 items-center justify-center whitespace-nowrap rounded-md px-1 border-[1.5px] border-charcoal bg-paper font-mono text-[13px] font-bold leading-none shadow-[2px_2px_0_#37343A] hover:bg-lavender"
    >
      <PixelIcon name={icon} />
      {text && <span className="ml-1 font-sans text-[11px]">{text}</span>}
    </button>
  );
}

function LeftSidebar({ pathname, onNavigate }: { pathname: string; onNavigate: (href: string) => void }) {
  const collapsed = useLayout((s) => s.leftCollapsed);
  const toggle = useLayout((s) => s.toggleLeft);
  const items = [...NAV, PRACTICE];
  return (
    <aside
      className={cx(
        "sticky top-0 hidden h-dvh shrink-0 flex-col gap-2 overflow-hidden border-r-[1.5px] border-charcoal bg-cream py-2.5 transition-[width] duration-200 md:flex",
        collapsed ? "w-[52px] px-1.5" : "w-56 px-2.5",
      )}
      aria-label={L("Điều hướng chính", "Main navigation")}
    >
      <div className={cx("flex items-center", collapsed ? "justify-center" : "justify-end")}>
        <EdgeToggle label={collapsed ? L("Mở thanh bên", "Expand sidebar") : L("Thu gọn thanh bên", "Collapse sidebar")} icon={collapsed ? "chevrons-right" : "chevrons-left"} text={collapsed ? undefined : t("nav.collapse")} onClick={toggle} shortcut="[" />
      </div>
      <Link
        href="/text"
        title={EDITION.appName}
        className={cx("flex items-center gap-2 border-[1.5px] border-charcoal bg-paper shadow-[2px_2px_0_var(--accent-shadow)]", collapsed ? "justify-center px-0.5 py-1.5" : "px-2 py-1.5")}
      >
        <Sprite name="mochi" size={collapsed ? 2 : 3} title="Mochi" />
        {!collapsed && (
          <span className="leading-tight">
            <span className="block font-pixel text-[12px] leading-[1.15] tracking-wide text-rose-deep">{EDITION.appName}</span>
            <span className="block text-[10.5px] text-charcoal/60">{t("brand.tagline")}</span>
          </span>
        )}
      </Link>
      {/* Workspace dropdown (EN · VI · JA · KO · FR), right under the brand card. */}
      <div className={cx("mb-1", collapsed && "flex justify-center")}>{collapsed ? <WorkspaceSwitcher variant="badge" /> : <WorkspaceSwitcher />}</div>
      {/* The five tabs, evenly spaced as one group in the upper half. */}
      <nav className="flex flex-col gap-1.5" aria-label={L("Các mục", "Sections")}>
      {items.map((n) => {
        const active = pathname.startsWith(n.href);
        const practice = n === PRACTICE;
        return (
          <Link
            key={n.href}
            href={n.href}
            onClick={() => onNavigate(n.href)}
            aria-current={active ? "page" : undefined}
            aria-label={n.label}
            title={collapsed ? n.label : undefined}
            className={cx(
              "flex items-center border-[1.5px] text-sm",
              collapsed ? "justify-center px-0 py-1.5" : "gap-2.5 px-2.5 py-1.5",
              practice
                ? cx("mt-1.5 border-charcoal font-bold text-on-accent shadow-[3px_3px_0_#37343A]", active ? "bg-accent-hover" : "bg-accent hover:bg-accent-hover")
                : active
                  ? "border-charcoal bg-nav font-bold text-on-nav shadow-[2px_2px_0_#37343A]"
                  : "border-transparent text-charcoal/80 hover:border-charcoal hover:bg-blush-soft",
            )}
          >
            <PixelIcon name={n.icon} size={20} />
            {!collapsed && (
              <span className="leading-tight">
                <span className="block font-bold tracking-wide">{n.label}</span>
                <span className={cx("block text-[10.5px] font-normal", practice ? "text-on-accent/85" : active ? "text-on-nav/80" : "text-charcoal/55")}>{n.sub}</span>
              </span>
            )}
          </Link>
        );
      })}
      </nav>
      <div className={cx("mt-auto", collapsed && "flex justify-center")}>
        <ShortcutsButton compact={collapsed} />
      </div>
    </aside>
  );
}

/** 🔊 Auto-play ON/OFF: whether picking a word also says it (the headword's 🔊 always plays). */
export function WordAutoPlayToggle() {
  const enabled = useWordAutoPlay((s) => s.enabled);
  const toggle = useWordAutoPlay((s) => s.toggle);
  const hydrate = useWordAutoPlay((s) => s.hydrate);
  useEffect(hydrate, [hydrate]);
  const label = enabled ? L("Tự phát âm khi bấm từ: BẬT", "Auto-play word audio: ON") : L("Tự phát âm khi bấm từ: TẮT", "Auto-play word audio: OFF");
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={label}
      title={label}
      data-testid="word-autoplay-toggle"
      className={cx(
        "press flex h-6 shrink-0 items-center gap-1 rounded-full border-[1.5px] border-charcoal px-1.5 font-mono text-[10px] font-bold shadow-[1px_1px_0_#37343A]",
        enabled ? "bg-cream text-charcoal" : "bg-paper text-charcoal/50",
      )}
    >
      <span aria-hidden>{enabled ? "🔊" : "🔇"}</span>
      {enabled ? "ON" : "OFF"}
    </button>
  );
}

function RightSidebar() {
  const collapsed = useLayout((s) => s.rightCollapsed);
  const toggle = useLayout((s) => s.toggleRight);
  return (
    <aside
      className={cx(
        "sticky top-0 hidden h-dvh shrink-0 flex-col overflow-hidden border-l-[1.5px] border-charcoal bg-paper transition-[width] duration-200 lg:flex",
        collapsed ? "w-[40px]" : "w-[272px]",
      )}
      aria-label={L("Từ điển", "Dictionary")}
    >
      <div className={cx("flex h-[49px] shrink-0 items-center gap-2 border-b-[1.5px] border-charcoal bg-blush", collapsed ? "justify-center px-1" : "px-2.5")}>
        <EdgeToggle label={collapsed ? L("Mở từ điển", "Open dictionary") : L("Thu gọn từ điển", "Collapse dictionary")} icon={collapsed ? "chevrons-left" : "chevrons-right"} text={collapsed ? undefined : L("Từ điển", "Dictionary")} onClick={toggle} shortcut="]" />
        {!collapsed && <span className="min-w-0 flex-1 truncate font-pixel text-[12px] tracking-wide">{t("dict.title")}</span>}
        {!collapsed && <WordAutoPlayToggle />}
      </div>
      {collapsed ? (
        <button type="button" onClick={toggle} className="flex flex-1 flex-col items-center gap-2 pt-4 text-charcoal/50 hover:bg-blush-soft" aria-label={L("Mở từ điển", "Open dictionary")}>
          <span lang="zh-Hans" className="font-zh-serif text-lg">字</span>
          <span className="font-mono text-[10px] [writing-mode:vertical-rl]">{L("Từ điển", "Dictionary")}</span>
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
    <div className="fixed inset-x-0 bottom-14 z-40 flex max-h-[62dvh] flex-col border-t-[1.5px] border-charcoal bg-paper shadow-[0_-3px_0_#37343A] md:bottom-0 lg:hidden" role="dialog" aria-label={L("Từ điển", "Dictionary")}>
      <div className="titlebar bg-blush">
        <span className="flex-1">{t("dict.title")}</span>
        <WordAutoPlayToggle />
        <button type="button" onClick={() => close(true)} aria-label={t("common.close")} className="press flex h-[18px] w-[22px] items-center justify-center border border-charcoal bg-cream font-mono text-[10px]">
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
  // An error auto-hides after 10 s.
  useEffect(() => {
    if (!error || recording) return;
    const t = setTimeout(() => useRecorder.setState({ error: null }), 10_000);
    return () => clearTimeout(t);
  }, [error, recording]);
  if (!recording && !error) return null;
  if (recording && inPageVisible) return null;
  // Errors sit at the TOP of the page, never over the Speak [M] controls at the bottom.
  if (!recording)
    return (
      <div
        role="alert"
        data-testid="mic-error"
        className="fixed left-1/2 top-14 z-50 flex max-w-[min(92vw,640px)] -translate-x-1/2 items-start gap-2 border-[1.5px] border-charcoal bg-tile-bad px-3 py-2 text-sm font-bold text-charcoal shadow-[3px_3px_0_#37343A]"
      >
        <span className="min-w-0 flex-1">⚠ {error}</span>
        <button type="button" onClick={() => useRecorder.setState({ error: null })} aria-label={t("common.close")} className="press shrink-0 px-1 leading-none">
          ×
        </button>
      </div>
    );
  return (
    <button
      type="button"
      onClick={() => (recording ? void stop() : useRecorder.setState({ error: null }))}
      title={recording ? L("Tự dừng sau 3 giây im lặng (nếu bật) · bấm để dừng ngay", "Stops by itself after 3 s of silence (if on) · click to stop now") : t("common.close")}
      className={cx(
        "press fixed bottom-24 right-4 z-40 flex items-center gap-2 rounded-md border-[1.5px] border-charcoal px-3 py-2 text-sm font-bold shadow-[3px_3px_0_#37343A] md:bottom-6",
        recording ? "bg-accent text-on-accent" : "bg-tile-bad text-charcoal",
      )}
    >
      {recording ? (
        <>
          <span className="animate-blink">●</span>
          <RecElapsed />
          <PixelMeter />
          <PixelIcon name="stop" />
          <span>{L("Dừng & Chấm điểm", "Stop & Score")}</span>
          <Kbd className="border-cream text-cream">G</Kbd>
        </>
      ) : (
        <>⚠ {error}</>
      )}
    </button>
  );
}

const noopSubscribe = () => () => {};

/** Pages outside the vi workspace (or before the browser has chosen one) wait for the browser: their copy is client-side. */
const WORKSPACE_TITLE_ZH: Partial<Record<WorkspaceId, string>> = {
  en: "Gaia Chinese Studio — Learn Chinese in context",
  ja: "Gaia Chinese Studio — 文脈で学ぶ中国語",
  ko: "Gaia Chinese Studio — 맥락으로 배우는 중국어",
  fr: "Gaia Chinese Studio — Apprendre le chinois en contexte",
  th: "Gaia Chinese Studio — เรียนภาษาจีนจากบริบท",
  id: "Gaia Chinese Studio — Belajar Mandarin dari konteks",
  ms: "Gaia Chinese Studio — Belajar bahasa Cina dalam konteks",
  de: "Gaia Chinese Studio — Chinesisch im Kontext lernen",
  it: "Gaia Chinese Studio — Impara il cinese nel contesto",
  ru: "Gaia Chinese Studio — Китайский язык в контексте",
  ar: "Gaia Chinese Studio — تعلّم الصينية من السياق",
  es: "Gaia Chinese Studio — Aprende chino en contexto",
  pt: "Gaia Chinese Studio — Aprenda chinês no contexto",
  hi: "Gaia Chinese Studio — संदर्भ से चीनी सीखें",
  zh: "Gaia Chinese Studio — 在语境中学中文",
  da: "Gaia Chinese Studio — Lær kinesisk i kontekst",
  tl: "Gaia Chinese Studio — Matuto ng Tsino sa konteksto",
};
/** The same titles for the running edition ("Gaia Japanese Studio — Learn Japanese in context"). */
const WORKSPACE_TITLE: Partial<Record<WorkspaceId, string>> = Object.fromEntries(
  Object.entries(WORKSPACE_TITLE_ZH).map(([ws, title]) => [ws, editionize(title!, ws as WorkspaceId)]),
);

export function WorkspaceLoading({ label = EDITION.appName }: { label?: string }) {
  return (
    <div className="canvas-grid flex min-h-dvh items-center justify-center" data-testid="workspace-loading">
      <span className="border-[1.5px] border-charcoal bg-paper px-3 py-2 font-pixel text-[12px] text-rose-deep shadow-[3px_3px_0_#37343A]">{label}</span>
    </div>
  );
}

export function AppShell({ children, workspace = "vi" }: { children: ReactNode; workspace?: WorkspaceId | null }) {
  // Server: render in the request's workspace (cookie). Browser: the stored one.
  setRenderWorkspace(isWorkspace(workspace) ? workspace : "vi");
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  useEffect(() => {
    // Keep the cookie in step with localStorage. If the server rendered vi for a browser that is in
    // another workspace, load again with the right one (other workspaces render client-side only).
    const stored = readWorkspace();
    rememberWorkspace(stored);
    if (workspace === "vi" && stored !== "vi") window.location.reload();
  }, [workspace]);
  // Ambient music glides to 25% whenever Mandarin is spoken (sentences, passages, word audio, device voice).
  useEffect(() => installStudyDucking(), []);
  // Get the word segmenter (native jieba or jieba-wasm) ready while the learner is still looking around,
  // so creating a reading or a video room never waits for it.
  useEffect(() => {
    const go = () => warmSegmenter();
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 2500 });
    else setTimeout(go, 800);
  }, []);
  if (workspace !== "vi" || (typeof window !== "undefined" && activeWorkspace() !== "vi")) {
    return mounted ? (
      <WorkspaceProvider value={activeWorkspace()}>
        <Shell>{children}</Shell>
      </WorkspaceProvider>
    ) : (
      <WorkspaceLoading />
    );
  }
  return (
    <WorkspaceProvider value={activeWorkspace()}>
      <Shell>{children}</Shell>
    </WorkspaceProvider>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const routePath = usePathname();
  // The tab lights up on the click itself (< 1 frame), while the next pane renders in the router's
  // transition; it hands back to the real path as soon as that commits.
  const [pending, setPending] = useState<{ href: string; from: string } | null>(null);
  const pathname = pending && pending.from === routePath ? pending.href : routePath;
  const onNavigate = (href: string) => {
    if (!routePath.startsWith(href)) setPending({ href, from: routePath });
  };
  // Once the route commits (or the browser goes back / forward), the real path takes over again.
  const [seenRoute, setSeenRoute] = useState(routePath);
  if (seenRoute !== routePath) {
    setSeenRoute(routePath);
    setPending(null);
  }
  const hydrate = useSettings((s) => s.hydrate);
  const loadSaved = useSaved((s) => s.load);
  const hydrateProgress = useProgress((s) => s.hydrate);
  const settings = useSettings((s) => s.settings);
  const hydrateLayout = useLayout((s) => s.hydrate);
  const pickNonce = usePopover((s) => s.nonce);
  useGlobalShortcuts();
  useCloudSync();
  useEffect(hydrateLayout, [hydrateLayout]);
  useEffect(() => {
    // The root layout is static (lang="vi", Vietnamese title); other workspaces correct both.
    document.documentElement.lang = activeWorkspace();
    // Arabic reads right to left; Chinese, pinyin and the stroke canvas stay LTR (globals.css).
    document.documentElement.dir = isRtl(activeWorkspace()) ? "rtl" : "ltr";
    const title = WORKSPACE_TITLE[activeWorkspace()];
    if (title) document.title = title;
  }, [routePath]);
  // Picking a word opens the docked dictionary if it was collapsed.
  useEffect(() => {
    if (pickNonce > 0) useLayout.getState().setRight(false);
  }, [pickNonce]);
  // …and says the word (🔊 Auto-play) inside the click itself, before the dictionary lookup starts.
  useEffect(() => onWordPick((target) => playPickedWord(target.token)), []);
  // Words in view are fetched and decoded in idle time, so the first click is instant too.
  useEffect(() => startWordPrefetch(), []);

  useEffect(() => {
    void hydrate();
    void hydrateProgress();
    void loadSaved();
    // The workspace's bundled dictionary (zh-vi-core / zh-en-yomitan): register it and warm common shards.
    void initDictionaryService();
    // 🇬🇧 first visit: starter story + café dialogue (no-op in 🇻🇳 or once seeded).
    void seedStarter();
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
      <LeftSidebar pathname={pathname} onNavigate={onNavigate} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="@container sticky top-0 z-30 flex h-[49px] min-w-0 items-center gap-2 border-b-[1.5px] border-charcoal bg-cream px-3 md:px-4">
          <Link href="/text" className="flex items-center gap-2 md:hidden">
            <Sprite name="mochi" size={2} />
            <span className="font-pixel text-[11px] text-rose">Gaia</span>
          </Link>
          <div className="ml-auto flex min-w-0 items-center gap-1.5">
            {/* Phones have no sidebar: the same picker as a badge. */}
            <div className="md:hidden">
              <WorkspaceSwitcher variant="badge" align="right" />
            </div>
            <GlobalSettings />
            <HUD />
            <AccountButton />
          </div>
        </header>
        <main className="min-w-0 flex-1 px-4 pb-28 pt-4 md:px-6 md:pb-10">{children}</main>
      </div>

      {/* Mobile bottom bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t-[1.5px] border-charcoal bg-cream md:hidden" aria-label={L("Điều hướng", "Navigation")}>
        {[...NAV, PRACTICE].map((n) => {
          const active = pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} onClick={() => onNavigate(n.href)} className={cx("flex flex-1 flex-col items-center py-2 text-[10px] font-bold", active ? "bg-nav text-on-nav" : n === PRACTICE ? "bg-blush text-rose-deep" : "text-charcoal/65")}>
              <PixelIcon name={n.icon} size={20} />
              {n.label}
            </Link>
          );
        })}
      </nav>

      <RightSidebar />
      <MobileDictionarySheet />
      <RecordingBadge />
      <YouTubeBgm />
      <XpToasts />
      <AccountDialog />
      <Celebrations />
      <Suspense fallback={null}>
        <GardenSync />
      </Suspense>
    </div>
  );
}
