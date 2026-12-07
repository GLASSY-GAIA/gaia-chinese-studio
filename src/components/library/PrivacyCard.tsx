"use client";
import { L } from "@/i18n/messages";
import { DB_NAMES, LEGACY_DB_NAMES } from "@/lib/storage/migrate";
import { useState } from "react";
import { userDb } from "@/lib/storage/localdb";
import { getRepository } from "@/lib/storage/repository";
import { Button, WindowCard } from "../ui/primitives";

/** Privacy & data: download everything as JSON; in local mode, wipe this browser's data. */
export function PrivacyCard() {
  const [busy, setBusy] = useState(false);
  const local = getRepository().kind === "local";

  const exportAll = async () => {
    setBusy(true);
    try {
      const repo = getRepository();
      const [content, saved, attempts, xpEvents, garden] = await Promise.all([
        repo.listContent({ includeArchived: true }),
        repo.listSaved(),
        repo.listAttempts(),
        repo.listXpEvents(),
        repo.listGarden(),
      ]);
      const sentences = (await Promise.all(content.map((c) => repo.getSentences(c.id)))).flat();
      const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), content, sentences, saved, attempts, xpEvents, garden }, null, 2)], {
        type: "application/json",
      });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `gaia-chinese-studio-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    } finally {
      setBusy(false);
    }
  };

  const wipe = async () => {
    const answer = window.prompt(L('Xoá TẤT CẢ bài, câu đã lưu, lịch sử luyện nói, XP và khu vườn trên trình duyệt này? Gõ "XOÁ" để xác nhận.', 'Delete ALL content, saved items, speaking history, XP and garden in this browser? Type "DELETE" to confirm.'));
    if (answer?.trim().toUpperCase() !== L("XOÁ", "DELETE")) return;
    (await userDb()).close();
    // The GAIA STUDIO databases go too, or the next start would migrate them right back.
    for (const name of [DB_NAMES.user, LEGACY_DB_NAMES.user])
      await new Promise<void>((resolve) => {
        const req = indexedDB.deleteDatabase(name);
        req.onsuccess = req.onerror = req.onblocked = () => resolve();
      });
    // Full reload: every in-memory store must start empty.
    window.location.reload();
  };

  return (
    <WindowCard title={L("Dữ liệu & quyền riêng tư", "Data & privacy")} tone="cream">
      <div className="flex flex-wrap items-center gap-3 p-4 text-xs text-charcoal/65">
        <p className="min-w-0 flex-1">
          {local
            ? L("Mọi thứ đang nằm trong trình duyệt này, không gửi lên máy chủ. Bản ghi âm không được lưu, chỉ lưu điểm.", "Everything lives in this browser and is never sent to a server. Recordings aren't kept, only scores.")
            : L("Dữ liệu của bạn được bảo vệ bằng Row-Level Security: chỉ tài khoản của bạn đọc được. Bản ghi âm không được lưu.", "Your data is protected by Row-Level Security: only your account can read it. Recordings aren't kept.")}
        </p>
        <Button size="sm" onClick={() => void exportAll()} disabled={busy}>
          {busy ? L("Đang chuẩn bị…", "Preparing…") : L("⇩ Tải dữ liệu (.json)", "⇩ Download data (.json)")}
        </Button>
        {local && (
          <Button size="sm" variant="ghost" className="text-rose-deep" onClick={() => void wipe()}>
            {L("Xoá dữ liệu trên máy này", "Delete data on this device")}
          </Button>
        )}
      </div>
    </WindowCard>
  );
}
