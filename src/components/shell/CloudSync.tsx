"use client";
import { useEffect, useState } from "react";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase/client";
import { LocalRepository, setRepository } from "@/lib/storage/repository";
import { SupabaseRepository } from "@/lib/storage/supabase-repository";
import { Button, WindowCard } from "../ui/primitives";

/**
 * Switches the data repository to Supabase when configured and signed in.
 * Without Supabase env vars the app stays fully local-first (IndexedDB).
 */
export function useCloudRepository() {
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    const apply = (userId: string | null) => setRepository(userId ? new SupabaseRepository(sb, userId) : new LocalRepository());
    void sb.auth.getUser().then(({ data }) => apply(data.user?.id ?? null));
    const { data } = sb.auth.onAuthStateChange((_e, session) => apply(session?.user.id ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
}

export function CloudSyncCard() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sent" | "error">("idle");
  const [user, setUser] = useState<string | null>(null);
  useEffect(() => {
    void getSupabase()?.auth.getUser().then(({ data }) => setUser(data.user?.email ?? null));
  }, []);

  if (!isSupabaseConfigured())
    return (
      <WindowCard title="Đồng bộ đám mây" tone="cream">
        <p className="p-4 text-xs text-charcoal/55">
          Đang chạy chế độ cục bộ: mọi dữ liệu nằm trong trình duyệt này. Đặt <code>NEXT_PUBLIC_SUPABASE_URL</code> và{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> để bật đăng nhập và đồng bộ.
        </p>
      </WindowCard>
    );

  return (
    <WindowCard title="Đồng bộ đám mây" tone="cream">
      <div className="space-y-2 p-4 text-sm">
        {user ? (
          <div className="flex items-center gap-2">
            <span className="flex-1">Đã đăng nhập: {user}</span>
            <Button size="sm" variant="ghost" onClick={() => void getSupabase()?.auth.signOut().then(() => setUser(null))}>
              Đăng xuất
            </Button>
          </div>
        ) : state === "sent" ? (
          <p>Kiểm tra email để nhận liên kết đăng nhập ✉️</p>
        ) : (
          <form
            className="flex gap-2"
            onSubmit={async (e) => {
              e.preventDefault();
              const { error } = (await getSupabase()?.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin } })) ?? {};
              setState(error ? "error" : "sent");
            }}
          >
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@vidu.vn" className="h-9 flex-1 border-[1.5px] border-charcoal bg-paper px-2.5" />
            <Button size="sm" variant="primary" type="submit">
              Gửi liên kết
            </Button>
          </form>
        )}
        {state === "error" && <p className="text-xs text-rose-deep">Không gửi được email, thử lại sau.</p>}
      </div>
    </WindowCard>
  );
}
