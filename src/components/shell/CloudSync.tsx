"use client";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth/session";
import { getSupabase } from "@/lib/supabase/client";
import { CloudSyncEngine, useSync } from "@/lib/sync/CloudSyncEngine";
import { Button, WindowCard } from "../ui/primitives";

/**
 * Guest-first cloud sync. The app always reads and writes the on-device store; when the learner
 * signs in with Google, a CloudSyncEngine merges guest data into the account and keeps mirroring
 * every change. Signing out stops syncing and leaves the device copy in place.
 */
let engine: CloudSyncEngine | null = null;
export const syncNow = () => engine?.syncNow();

export function useCloudSync() {
  const init = useAuth((s) => s.init);
  const userId = useAuth((s) => s.user?.id ?? null);
  useEffect(init, [init]);
  useEffect(() => {
    const sb = getSupabase();
    if (!sb || !userId) return;
    engine = new CloudSyncEngine(sb, userId);
    engine.start();
    return () => {
      engine?.stop();
      engine = null;
    };
  }, [userId]);
}

/** THƯ VIỆN card: same account controls as the top bar, with a line on what syncs. */
export function CloudSyncCard() {
  const { user, configured, signInWithGoogle, signOut } = useAuth();
  const { status, lastSyncedAt } = useSync();
  return (
    <WindowCard title="Đồng bộ đám mây" tone="cream">
      <div className="space-y-2 p-4 text-sm">
        {!configured ? (
          <p className="text-xs text-charcoal/55">Mọi dữ liệu đang nằm trong trình duyệt này. Đăng nhập Google sẽ bật khi trang được kết nối kho đám mây.</p>
        ) : user ? (
          <>
            <div className="flex items-center gap-2">
              <span className="min-w-0 flex-1 truncate">Đã đăng nhập: {user.email ?? user.name}</span>
              <Button size="sm" variant="ghost" onClick={() => void syncNow()}>
                Đồng bộ ngay
              </Button>
              <Button size="sm" variant="ghost" onClick={() => void signOut()}>
                Đăng xuất
              </Button>
            </div>
            <p className="text-xs text-charcoal/55">
              {status === "error" ? "Lần đồng bộ gần nhất bị lỗi, bấm Đồng bộ ngay để thử lại." : lastSyncedAt ? `Đã lưu lên đám mây lúc ${new Date(lastSyncedAt).toLocaleTimeString("vi-VN")}.` : "Đang đồng bộ…"}
            </p>
          </>
        ) : (
          <>
            <p className="text-xs text-charcoal/55">Bạn đang dùng chế độ khách: mọi thứ được lưu trong trình duyệt này. Đăng nhập để giữ dữ liệu khi đổi máy.</p>
            <Button size="sm" variant="primary" onClick={() => void signInWithGoogle()}>
              Đăng nhập Google
            </Button>
          </>
        )}
      </div>
    </WindowCard>
  );
}
