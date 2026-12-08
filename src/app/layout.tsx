import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Noto_Sans, Noto_Sans_Arabic, Noto_Sans_Devanagari, Noto_Sans_JP, Noto_Sans_KR, Noto_Sans_SC, Noto_Sans_Thai, Noto_Serif_JP, Noto_Serif_KR, Noto_Serif_SC, Tiny5 } from "next/font/google";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { isWorkspace } from "@/lib/workspace/workspace";
import { EDITION } from "@/config/appEdition";
import { paletteVars } from "@/config/editions";
import { AppShell, WorkspaceLoading } from "@/components/shell/AppShell";
import "./globals.css";

/*
 * Typography
 *  - UI + all Vietnamese / Latin / pinyin text: Be Vietnam Pro. Designed in Vietnam, it places
 *    stacked diacritics (ễ, ợ, ặ) and dot-below marks cleanly at every weight, and its latin-ext
 *    subset covers pinyin tone marks (ǎ ǚ ǜ).
 *  - Chinese: Noto Sans SC / Noto Serif SC, loaded lazily by unicode-range slices.
 *  - Pixel accents: Tiny5, a pixel face that also ships a Vietnamese subset, so pixel labels never
 *    fall back mid-word.
 * Font stacks live in globals.css (@theme): font-sans, font-zh, font-zh-serif, font-mixed, font-pixel.
 */
const ui = Be_Vietnam_Pro({
  variable: "--font-ui",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
});
/** Sentence translations: Noto Sans, a calm book face with full Vietnamese coverage. */
const viBody = Noto_Sans({ variable: "--font-vi-face", weight: ["400", "500"], subsets: ["latin", "vietnamese"], display: "swap" });
const scSans = Noto_Sans_SC({ variable: "--font-zh-sans", weight: ["400", "500", "700"], preload: false, display: "swap" });
const scSerif = Noto_Serif_SC({ variable: "--font-zh-serif-face", weight: ["400", "600"], preload: false, display: "swap" });
/** Japanese / Korean editions: the target-language face takes the same CSS variables (glyph forms differ per language). */
const jpSans = Noto_Sans_JP({ variable: "--font-zh-sans", weight: ["400", "500", "700"], preload: false, display: "swap" });
const jpSerif = Noto_Serif_JP({ variable: "--font-zh-serif-face", weight: ["400", "600"], preload: false, display: "swap" });
const krSans = Noto_Sans_KR({ variable: "--font-zh-sans", weight: ["400", "500", "700"], preload: false, display: "swap" });
const krSerif = Noto_Serif_KR({ variable: "--font-zh-serif-face", weight: ["400", "600"], preload: false, display: "swap" });
const zhSans = EDITION.target === "ja" ? jpSans : EDITION.target === "ko" ? krSans : scSans;
const zhSerif = EDITION.target === "ja" ? jpSerif : EDITION.target === "ko" ? krSerif : scSerif;
/** Thai script (th workspace): only downloaded when a page shows Thai characters. */
const thai = Noto_Sans_Thai({ variable: "--font-th-face", weight: ["400", "500", "700"], subsets: ["thai"], preload: false, display: "swap" });
/** Cyrillic (ru workspace): Be Vietnam Pro has none, so Russian text uses Noto Sans, loaded only when shown. */
const cyrillic = Noto_Sans({ variable: "--font-cyr-face", weight: ["400", "500", "600", "700"], subsets: ["cyrillic", "cyrillic-ext"], preload: false, display: "swap" });
/** Arabic (ar) and Devanagari (hi) workspaces: loaded only when that script is on screen (unicode-range). */
const arabic = Noto_Sans_Arabic({ variable: "--font-ar-face", weight: ["400", "500", "700"], subsets: ["arabic"], preload: false, display: "swap" });
const devanagari = Noto_Sans_Devanagari({ variable: "--font-hi-face", weight: ["400", "500", "700"], subsets: ["devanagari"], preload: false, display: "swap" });
const pixel = Tiny5({ variable: "--font-pixel-face", weight: ["400"], subsets: ["latin", "vietnamese", "cyrillic"], display: "swap" });

export const metadata: Metadata = {
  applicationName: EDITION.appName,
  title: `${EDITION.appName} — ${EDITION.target === "ja" ? "Học tiếng Nhật qua ngữ cảnh" : EDITION.target === "ko" ? "Học tiếng Hàn qua ngữ cảnh" : "Học tiếng Trung qua ngữ cảnh"}`,
  description: `${EDITION.appName}: ${EDITION.description.replace(/^Learn/, "learn")} In English, 中文, Tiếng Việt, 日本語, 한국어, Français, ไทย, Bahasa Indonesia, Bahasa Melayu, Deutsch, Italiano, Русский, العربية, Español, Português, हिन्दी, Dansk or Tagalog.`,
  openGraph: { siteName: EDITION.appName, title: EDITION.appName, type: "website" },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/icon-32.png",
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
};

export const viewport: Viewport = { themeColor: EDITION.palette.soft };

/** The workspace (vi, en, ja, ko, fr, th, id, ms, de, it, ru, ar, es, pt or hi; see lib/workspace): the cookie mirrors localStorage. No cookie yet: the browser decides. */
async function WorkspaceRoot({ children }: { children: React.ReactNode }) {
  const v = (await cookies()).get("gaia_ws")?.value;
  return <AppShell workspace={isWorkspace(v) ? v : null}>{children}</AppShell>;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  // The cookie is request data, so the shell streams in behind a static loading frame.
  return (
    <html lang="vi" data-edition={EDITION.id} style={paletteVars(EDITION.palette) as React.CSSProperties} className={`${ui.variable} ${viBody.variable} ${zhSans.variable} ${zhSerif.variable} ${pixel.variable} ${thai.variable} ${cyrillic.variable} ${arabic.variable} ${devanagari.variable} h-full antialiased`}>
      <body className="min-h-full">
        <Suspense fallback={<WorkspaceLoading />}>
          <WorkspaceRoot>{children}</WorkspaceRoot>
        </Suspense>
      </body>
    </html>
  );
}
