import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Noto_Sans, Noto_Sans_Arabic, Noto_Sans_Devanagari, Noto_Sans_SC, Noto_Sans_Thai, Noto_Serif_SC, Tiny5 } from "next/font/google";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { isWorkspace } from "@/lib/workspace/workspace";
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
const zhSans = Noto_Sans_SC({ variable: "--font-zh-sans", weight: ["400", "500", "700"], preload: false, display: "swap" });
const zhSerif = Noto_Serif_SC({ variable: "--font-zh-serif-face", weight: ["400", "600"], preload: false, display: "swap" });
/** Thai script (th workspace): only downloaded when a page shows Thai characters. */
const thai = Noto_Sans_Thai({ variable: "--font-th-face", weight: ["400", "500", "700"], subsets: ["thai"], preload: false, display: "swap" });
/** Cyrillic (ru workspace): Be Vietnam Pro has none, so Russian text uses Noto Sans, loaded only when shown. */
const cyrillic = Noto_Sans({ variable: "--font-cyr-face", weight: ["400", "500", "600", "700"], subsets: ["cyrillic", "cyrillic-ext"], preload: false, display: "swap" });
/** Arabic (ar) and Devanagari (hi) workspaces: loaded only when that script is on screen (unicode-range). */
const arabic = Noto_Sans_Arabic({ variable: "--font-ar-face", weight: ["400", "500", "700"], subsets: ["arabic"], preload: false, display: "swap" });
const devanagari = Noto_Sans_Devanagari({ variable: "--font-hi-face", weight: ["400", "500", "700"], subsets: ["devanagari"], preload: false, display: "swap" });
const pixel = Tiny5({ variable: "--font-pixel-face", weight: ["400"], subsets: ["latin", "vietnamese", "cyrillic"], display: "swap" });

export const metadata: Metadata = {
  applicationName: "Gaia Chinese Studio",
  title: "Gaia Chinese Studio — Học tiếng Trung qua ngữ cảnh",
  description: "Gaia Chinese Studio: learn Chinese in context. Read, watch, look up words and practise speaking, in English, 中文, Tiếng Việt, 日本語, 한국어, Français, ไทย, Bahasa Indonesia, Bahasa Melayu, Deutsch, Italiano, Русский, العربية, Español, Português, हिन्दी, Dansk or Tagalog.",
  openGraph: { siteName: "Gaia Chinese Studio", title: "Gaia Chinese Studio", type: "website" },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/icon-32.png",
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
};

export const viewport: Viewport = { themeColor: "#FFF9F1" };

/** The workspace (vi, en, ja, ko, fr, th, id, ms, de, it, ru, ar, es, pt or hi; see lib/workspace): the cookie mirrors localStorage. No cookie yet: the browser decides. */
async function WorkspaceRoot({ children }: { children: React.ReactNode }) {
  const v = (await cookies()).get("gaia_ws")?.value;
  return <AppShell workspace={isWorkspace(v) ? v : null}>{children}</AppShell>;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  // The cookie is request data, so the shell streams in behind a static loading frame.
  return (
    <html lang="vi" className={`${ui.variable} ${viBody.variable} ${zhSans.variable} ${zhSerif.variable} ${pixel.variable} ${thai.variable} ${cyrillic.variable} ${arabic.variable} ${devanagari.variable} h-full antialiased`}>
      <body className="min-h-full">
        <Suspense fallback={<WorkspaceLoading />}>
          <WorkspaceRoot>{children}</WorkspaceRoot>
        </Suspense>
      </body>
    </html>
  );
}
