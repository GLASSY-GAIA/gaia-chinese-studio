import type { Metadata, Viewport } from "next";
import { Noto_Sans_SC, Noto_Serif_SC, Nunito_Sans, Silkscreen } from "next/font/google";
import { AppShell } from "@/components/shell/AppShell";
import "./globals.css";

const ui = Nunito_Sans({ variable: "--font-ui", subsets: ["latin", "vietnamese"], display: "swap" });
const zhSans = Noto_Sans_SC({ variable: "--font-zh-sans", weight: ["400", "500", "700"], preload: false, display: "swap" });
const zhSerif = Noto_Serif_SC({ variable: "--font-zh-serif-face", weight: ["400", "600"], preload: false, display: "swap" });
const pixel = Silkscreen({ variable: "--font-pixel-face", weight: ["400"], subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "GLASSY-GAIA — Your Content. Your Language. Your Little World.",
  description: "Không gian đắm chìm tiếng Trung cho người Việt: đọc, nghe, tra từ Yomitan và luyện nói.",
};

export const viewport: Viewport = { themeColor: "#FFF9F1" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${ui.variable} ${zhSans.variable} ${zhSerif.variable} ${pixel.variable} h-full antialiased`}>
      <body className="min-h-full">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
