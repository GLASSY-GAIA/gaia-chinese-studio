"use client";
import { L, t } from "@/i18n/messages";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth/session";
import { startProgressSync, stopProgressSync, syncNow as syncProgressNow, useSync } from "@/lib/sync/progressSync";
import { Button, WindowCard } from "../ui/primitives";

/**
 * Guest-first cloud sync. The app always reads and writes the on-device store; when the learner
 * signs in with Gmail, the progress sync merges guest data into the account and keeps mirroring
 * every change. Signing out stops syncing and leaves the device copy in place.
 */
export const syncNow = () => syncProgressNow();

export function useCloudSync() {
  const init = useAuth((s) => s.init);
  const userId = useAuth((s) => s.user?.id ?? null);
  useEffect(init, [init]);
  useEffect(() => {
    if (!userId) return;
    startProgressSync(userId);
    return () => stopProgressSync();
  }, [userId]);
}

/** THƯ VIỆN card: same account controls as the top bar, with a line on what syncs. */
export function CloudSyncCard() {
  const { user, openDialog, signOut } = useAuth();
  const { status, lastSyncedAt } = useSync();
  return (
    <WindowCard title={L("Đồng bộ đám mây", "Cloud sync")} tone="cream">
      <div className="space-y-2 p-4 text-sm">
        {user ? (
          <>
            <div className="flex items-center gap-2">
              <span className="min-w-0 flex-1 truncate">✉ {user.email}</span>
              <Button size="sm" variant="ghost" onClick={() => void syncNow()}>
                {L("Đồng bộ ngay", "Sync Now")}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => void signOut()}>
                {L("Đăng xuất", "Sign Out")}
              </Button>
            </div>
            <p className="text-xs text-charcoal/55">
              {status === "error" ? L("Lần đồng bộ gần nhất bị lỗi, bấm Đồng bộ ngay để thử lại.", "The last sync failed. Click Sync Now to retry.") : lastSyncedAt ? `${L("Đã lưu lên đám mây lúc", "Saved to the cloud at")} ${new Date(lastSyncedAt).toLocaleTimeString(L("vi-VN", "en-GB"))}.` : L("Đang đồng bộ…", "Syncing…")}
            </p>
          </>
        ) : (
          <>
            <p className="text-xs text-charcoal/55">{L("Bạn đang dùng chế độ khách: mọi thứ được lưu trong trình duyệt này. Đăng nhập để giữ dữ liệu khi đổi máy.", "You're in guest mode: everything is stored in this browser. Sign in to keep your data when you change devices.")}</p>
            <Button size="sm" variant="primary" onClick={() => openDialog(true)}>
              ✉ {t("top.signIn")}
            </Button>
          </>
        )}
      </div>
    </WindowCard>
  );
}
