"use client";
import { useRef, useState } from "react";
import { currentAccount, useAuth } from "@/lib/auth/session";
import { downloadBackup, restoreBackup } from "@/lib/backup";
import { useSync } from "@/lib/sync/CloudSyncEngine";
import { cx, RetroPopup, WindowCard } from "../ui/primitives";
import { syncNow } from "./CloudSync";

/**
 * Right end of the global top bar. Guests see a retro "Đăng nhập Google" button (nothing is ever
 * locked behind it). With Supabase configured it starts Google OAuth; without it, it opens the
 * TÀI KHOẢN & ĐỒNG BỘ dialog: a local profile on this device, JSON backup / restore, and a folded
 * note on connecting Google Cloud Sync. Signed in, it is a compact account pill with a sync dot.
 */

/** 16×16 pixel "G" in Google's four colours. */
const G_ROWS = [
  ".....RRRRRR.....",
  "...RRRRRRRRRR...",
  "..RRRR....RRRR..",
  ".RRR.......RR...",
  ".YYY............",
  "YYY.............",
  "YYY......BBBBBBB",
  "YYY......BBBBBBB",
  "YYY..........BBB",
  "YYY..........BBB",
  ".GGG........BBB.",
  ".GGG.......BBBB.",
  "..GGGG....BBBB..",
  "...GGGGGGGGGG...",
  ".....GGGGGG.....",
  "................",
];
const G_FILL: Record<string, string> = { R: "#EA4335", Y: "#FBBC05", G: "#34A853", B: "#4285F4" };

export function PixelGoogleG({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden className="shrink-0">
      {G_ROWS.flatMap((row, y) => [...row].map((c, x) => (G_FILL[c] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={G_FILL[c]} /> : null)))}
    </svg>
  );
}

const btn = "press flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border-[1.5px] border-charcoal px-2 text-[12px] font-bold shadow-[2px_2px_0_#37343A]";
const field = "h-8 w-full border-[1.5px] border-charcoal bg-paper px-2 text-[12.5px] outline-none focus:bg-cream";

const DOT = {
  idle: { icon: "✓", bg: "#C9DCC5", label: "Đã lưu" },
  syncing: { icon: "↻", bg: "#DDD5F1", label: "Đang đồng bộ" },
  error: { icon: "!", bg: "#F6C9C4", label: "Lỗi đồng bộ, bấm để thử lại" },
  off: { icon: "↻", bg: "#DDD5F1", label: "Đang đồng bộ" },
} as const;

/** ⬇ / ⬆ JSON backup row (used in the dialog and the account menu). */
function BackupButtons({ compact }: { compact?: boolean }) {
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <div className="space-y-1.5">
      <div className={cx("flex gap-2", compact && "flex-col")}>
        <button type="button" disabled={busy} className={cx(btn, "flex-1 justify-center bg-sage hover:bg-cream")} onClick={() => void downloadBackup().then(() => setMsg("Đã tải file sao lưu."))}>
          ⬇ {compact ? "Xuất dữ liệu (.json)" : "Xuất sao lưu JSON"}
        </button>
        <button type="button" disabled={busy} className={cx(btn, "flex-1 justify-center bg-lavender hover:bg-cream")} onClick={() => file.current?.click()}>
          ⬆ Khôi phục JSON
        </button>
      </div>
      <input
        ref={file}
        type="file"
        accept="application/json,.json"
        className="hidden"
        aria-label="Chọn file sao lưu"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          setBusy(true);
          try {
            const r = await restoreBackup(await f.text());
            setMsg(`Đã khôi phục: ${r.content} bài, ${r.saved} mục đã lưu, ${r.attempts} lượt luyện nói (dữ liệu trên máy được giữ nguyên).`);
          } catch {
            setMsg("File này không phải bản sao lưu GAIA STUDIO.");
          } finally {
            setBusy(false);
          }
        }}
      />
      {msg && (
        <p className="text-[11px] leading-snug text-charcoal/65" role="status">
          {msg}
        </p>
      )}
    </div>
  );
}

/** "TÀI KHOẢN & ĐỒNG BỘ" dialog. */
export function AccountDialog() {
  const { dialogOpen, openDialog, configured, error, signInLocal, signInWithGoogle, local } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  if (!dialogOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-charcoal/25 p-4 pt-[64px]" onMouseDown={(e) => e.target === e.currentTarget && openDialog(false)}>
      <div role="dialog" aria-modal="true" aria-label="Tài khoản & đồng bộ" className="w-full max-w-[420px] shadow-[3px_3px_0_#37343A]">
        <WindowCard title="TÀI KHOẢN & ĐỒNG BỘ" tone="lavender" onClose={() => openDialog(false)}>
          <div className="space-y-4 p-4 text-[12.5px]">
            {error && <p className="border-[1.5px] border-charcoal bg-cream px-2 py-1.5 text-[12px] leading-snug">{error}</p>}
            <p className="leading-snug text-charcoal/70">Không cần tài khoản để học: mọi tính năng đều dùng được ngay, dữ liệu lưu trong trình duyệt này.</p>

            {configured && (
              <button type="button" className={cx(btn, "w-full justify-center bg-paper hover:bg-cream")} onClick={() => void signInWithGoogle()}>
                <PixelGoogleG /> Đăng nhập Google (đồng bộ nhiều máy)
              </button>
            )}

            <section className="space-y-2">
              <h3 className="font-pixel text-[11px] text-rose-deep">Đăng nhập nhanh trên máy này</h3>
              {local ? (
                <p className="text-charcoal/70">
                  Đang dùng hồ sơ <b>{local.name}</b> trên máy này.
                </p>
              ) : (
                <form
                  className="space-y-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    signInLocal(name || "Bạn học", email);
                  }}
                >
                  <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên hiển thị" aria-label="Tên hiển thị" maxLength={40} autoFocus />
                  <input className={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email (không bắt buộc)" aria-label="Email" maxLength={120} />
                  <div className="flex gap-2">
                    <button type="submit" className={cx(btn, "flex-1 justify-center bg-rose text-cream hover:bg-rose-deep")}>
                      Đăng nhập trên máy này
                    </button>
                    <button type="button" className={cx(btn, "bg-paper hover:bg-cream")} onClick={() => signInLocal("Bạn học GAIA")} title="Tạo nhanh một hồ sơ mẫu">
                      Dùng thử 1 chạm
                    </button>
                  </div>
                </form>
              )}
            </section>

            <section className="space-y-2">
              <h3 className="font-pixel text-[11px] text-rose-deep">Sao lưu &amp; chuyển máy</h3>
              <BackupButtons />
            </section>

            {!configured && (
              <details className="border-[1.5px] border-charcoal bg-paper">
                <summary className="cursor-pointer select-none px-2 py-1.5 text-[12px] font-bold">Kết nối Google Cloud Sync</summary>
                <div className="space-y-1.5 border-t-[1.5px] border-charcoal px-2 py-2 text-[11.5px] leading-snug text-charcoal/75">
                  <p>Để đăng nhập Google và đồng bộ giữa nhiều máy, chủ trang thêm 2 biến môi trường rồi triển khai lại:</p>
                  <code className="block bg-cream px-1.5 py-1 font-mono text-[11px]">NEXT_PUBLIC_SUPABASE_URL</code>
                  <code className="block bg-cream px-1.5 py-1 font-mono text-[11px]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
                  <p>Lấy ở Supabase → Project Settings → API; bật Google ở Authentication → Providers.</p>
                </div>
              </details>
            )}
          </div>
        </WindowCard>
      </div>
    </div>
  );
}

export function AccountButton() {
  const auth = useAuth();
  const { status, error: syncError, lastSyncedAt } = useSync();
  const [open, setOpen] = useState(false);
  const account = currentAccount(auth);

  if (!auth.ready) return null;

  if (!account) {
    return (
      <button
        type="button"
        onClick={() => void auth.signInWithGoogle()}
        className={cx(btn, "bg-paper hover:bg-cream")}
        aria-label="Đăng nhập Google"
        title="Đăng nhập để giữ dữ liệu khi đổi máy. Không bắt buộc: chế độ khách dùng được mọi tính năng."
      >
        <PixelGoogleG />
        <span className="hidden @min-[600px]:inline">Đăng nhập Google</span>
      </button>
    );
  }

  const cloud = account.mode === "google";
  const dot = cloud ? DOT[status] : { icon: "✓", bg: "#C9DCC5", label: "Đã lưu trên máy" };
  const accountTrigger = (p: { "aria-expanded": boolean; "aria-haspopup": "dialog"; onClick: () => void }) => (
    <button type="button" className={cx(btn, "gap-1 bg-paper pl-1 hover:bg-cream")} aria-label={`Tài khoản ${account.name}`} title={dot.label} {...p}>
      {account.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={account.avatarUrl} alt="" width={20} height={20} referrerPolicy="no-referrer" className="h-5 w-5 border border-charcoal object-cover" />
      ) : (
        <span className="grid h-5 w-5 place-items-center border border-charcoal bg-lavender text-[10px]">{account.name.slice(0, 1).toUpperCase()}</span>
      )}
      <span className="hidden max-w-[72px] truncate @min-[600px]:inline">{account.name}</span>
      <span
        className="grid h-4 w-4 place-items-center border border-charcoal text-[10px] leading-none"
        style={{ background: dot.bg }}
        onClick={(e) => {
          if (!cloud || status !== "error") return;
          e.stopPropagation();
          void syncNow();
        }}
      >
        {dot.icon}
      </span>
    </button>
  );

  return (
    <RetroPopup open={open} onOpenChange={setOpen} title="Tài khoản" tone="cream" width={270} placement="topbar" trigger={accountTrigger}>
      <div className="space-y-2 p-3 text-[12px]">
        <p className="truncate font-bold">{account.email ?? account.name}</p>
        <p className="text-charcoal/60">
          {!cloud
            ? "✓ Đã lưu trên máy này. Xuất file JSON để mang sang máy khác."
            : status === "error"
              ? (syncError ?? "Lỗi đồng bộ")
              : lastSyncedAt
                ? `✓ Đã lưu lên đám mây lúc ${new Date(lastSyncedAt).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}`
                : "↻ Đang đồng bộ dữ liệu…"}
        </p>
        {cloud && (
          <button type="button" className={cx(btn, "w-full justify-center bg-sage hover:bg-cream")} onClick={() => void syncNow()}>
            ↻ Đồng bộ ngay
          </button>
        )}
        <BackupButtons compact />
        {!cloud && auth.configured && (
          <button type="button" className={cx(btn, "w-full justify-center bg-paper hover:bg-cream")} onClick={() => void auth.signInWithGoogle()}>
            <PixelGoogleG /> Đăng nhập Google để đồng bộ
          </button>
        )}
        <button
          type="button"
          className={cx(btn, "w-full justify-center bg-blush hover:bg-cream")}
          onClick={() => {
            setOpen(false);
            void auth.signOut();
          }}
        >
          Đăng xuất
        </button>
        <p className="text-[11px] leading-snug text-charcoal/50">Đăng xuất vẫn giữ dữ liệu trên máy này để bạn học tiếp ở chế độ khách.</p>
      </div>
    </RetroPopup>
  );
}
