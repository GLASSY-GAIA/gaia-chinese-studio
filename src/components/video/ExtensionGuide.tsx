"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { L } from "@/i18n/messages";
import { extensionVersion } from "@/lib/video/extension";

/** /extension: why the Gaia browser extension exists, its status on this page and how to install it. */
export function ExtensionGuide() {
  const [version, setVersion] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    void extensionVersion(800).then((v) => live && setVersion(v));
    return () => {
      live = false;
    };
  }, []);
  const step = "border-[1.5px] border-charcoal bg-paper px-3 py-2 text-[13px] leading-relaxed";
  const code = "border border-charcoal/30 bg-cream px-1 font-mono text-[12px]";
  return (
    <div className="mx-auto max-w-3xl space-y-4" data-testid="extension-guide">
      <h1 className="font-pixel text-[18px] uppercase">🧩 {L("Tiện ích Gaia cho trình duyệt", "Gaia browser extension")}</h1>
      <p className="text-[14px] leading-relaxed">
        {L(
          "YouTube và Bilibili chặn máy chủ của các trang web, nên đôi khi Gaia không đọc được phụ đề dù video có sẵn. Tiện ích nhỏ này đọc phụ đề qua chính trình duyệt của bạn (giống asbplayer), rồi chuyển cho Gaia. Tiện ích chỉ gọi vài địa chỉ phụ đề công khai của YouTube và Bilibili, không đọc trang nào khác.",
          "YouTube and Bilibili block websites' servers, so Gaia sometimes can't read a video's subtitles even when they exist. This small extension reads them through your own browser (like asbplayer) and hands them to Gaia. It only calls a few public YouTube and Bilibili subtitle addresses and reads nothing else.",
        )}
      </p>
      <p
        role="status"
        data-testid="extension-status"
        className={`border-[1.5px] border-charcoal px-3 py-2 text-[13px] font-semibold ${version ? "bg-sage" : "bg-tile-warn"}`}
      >
        {version === undefined
          ? L("Đang kiểm tra tiện ích…", "Checking for the extension…")
          : version
            ? `✓ ${L("Đã cài tiện ích Gaia", "Gaia extension installed")} (v${version}). ${L("Phụ đề YouTube/Bilibili sẽ được đọc qua trình duyệt của bạn.", "YouTube/Bilibili subtitles will be read through your browser.")}`
            : L("Chưa thấy tiện ích trên trang này. Làm theo các bước dưới đây rồi tải lại trang.", "The extension isn't active on this page yet. Follow the steps below, then reload this page.")}
      </p>

      <h2 className="text-[15px] font-bold">Chrome · Edge · Brave · Cốc Cốc</h2>
      <ol className="space-y-2">
        <li className={step}>
          1.{" "}
          <a href="/gaia-extension.zip" download className="font-semibold underline" data-testid="extension-download">
            {L("Tải tiện ích (.zip)", "Download the extension (.zip)")}
          </a>{" "}
          {L("rồi giải nén ra một thư mục.", "and unzip it into a folder.")}
        </li>
        <li className={step}>
          2. {L("Mở", "Open")} <span className={code}>chrome://extensions</span> ({L("trên Edge", "on Edge")}: <span className={code}>edge://extensions</span>) {L("và bật Chế độ dành cho nhà phát triển (Developer mode).", "and turn on Developer mode.")}
        </li>
        <li className={step}>
          3. {L("Bấm Tải tiện ích đã giải nén (Load unpacked) và chọn thư mục", "Click Load unpacked and choose the folder")} <span className={code}>gaia-chinese-studio-helper</span>.
        </li>
        <li className={step}>4. {L("Tải lại trang Gaia. Ô trạng thái ở trên sẽ chuyển sang màu xanh.", "Reload the Gaia page. The status box above turns green.")}</li>
      </ol>

      <h2 className="text-[15px] font-bold">Firefox</h2>
      <p className={step}>
        {L("Mở", "Open")} <span className={code}>about:debugging#/runtime/this-firefox</span>, {L("bấm Load Temporary Add-on và chọn tệp", "click Load Temporary Add-on and pick the file")} <span className={code}>manifest.json</span>{" "}
        {L("trong thư mục đã giải nén. Sau đó vào trang tiện ích và cho phép truy cập youtube.com và bilibili.com. Firefox gỡ tiện ích tạm thời khi bạn tắt trình duyệt.", "in the unzipped folder. Then open the add-on's page and allow access to youtube.com and bilibili.com. Firefox removes temporary add-ons when it closes.")}
      </p>

      <p className="text-[12px] leading-relaxed text-charcoal/70">
        {L(
          "Tiện ích chạy trên các trang Gaia ở *.workers.dev, *.vercel.app và localhost. Nếu bạn dùng tên miền riêng, hãy thêm nó vào mục matches trong manifest.json.",
          "The extension runs on Gaia pages at *.workers.dev, *.vercel.app and localhost. If you use your own domain, add it to the matches list in manifest.json.",
        )}{" "}
        <Link href="/video" className="font-semibold underline">
          {L("← Quay lại VIDEO", "← Back to VIDEO")}
        </Link>
      </p>
    </div>
  );
}
