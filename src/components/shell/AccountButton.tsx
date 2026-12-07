"use client";
import { useState } from "react";
import { useAuth } from "@/lib/auth/session";
import { useSync } from "@/lib/sync/CloudSyncEngine";
import { cx, RetroPopup } from "../ui/primitives";
import { syncNow } from "./CloudSync";

/**
 * Right end of the global top bar. Guests see a retro "Đăng nhập Google" button (nothing is ever
 * locked behind it); signed-in learners see their avatar, first name and the sync state.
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

const BADGE = {
  idle: { text: "✓ Đã lưu", bg: "#C9DCC5" },
  syncing: { text: "↻ Đang đồng bộ", bg: "#DDD5F1" },
  error: { text: "! Lỗi đồng bộ", bg: "#F6C9C4" },
  off: { text: "↻ Đang đồng bộ", bg: "#DDD5F1" },
} as const;

const btn = "press flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border-[1.5px] border-charcoal px-2 text-[12px] font-bold shadow-[2px_2px_0_#37343A]";

export function AccountButton() {
  const { user, ready, error, signInWithGoogle, signOut } = useAuth();
  const { status, error: syncError, lastSyncedAt } = useSync();
  const [open, setOpen] = useState(false);

  if (!ready) return null;

  if (!user) {
    return (
      <div className="relative flex shrink-0 items-center">
        <button type="button" onClick={() => void signInWithGoogle()} className={cx(btn, "bg-paper hover:bg-cream")} title="Đăng nhập để đồng bộ giữa các máy. Không bắt buộc: chế độ khách dùng được mọi tính năng.">
          <PixelGoogleG />
          <span className="hidden sm:inline">Đăng nhập Google</span>
        </button>
        {error && (
          <p role="alert" className="absolute right-0 top-[40px] z-40 w-72 border-[1.5px] border-charcoal bg-cream p-2 text-[11px] leading-snug text-rose-deep shadow-[2px_2px_0_#37343A]">
            {error}
          </p>
        )}
      </div>
    );
  }

  const badge = BADGE[status];
  const accountTrigger = (p: { "aria-expanded": boolean; "aria-haspopup": "dialog"; onClick: () => void }) => (
    <button type="button" className={cx(btn, "bg-paper pl-1 hover:bg-cream")} aria-label={`Tài khoản ${user.name}`} {...p}>
      {user.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={user.avatarUrl} alt="" width={22} height={22} referrerPolicy="no-referrer" className="h-[22px] w-[22px] border border-charcoal object-cover [image-rendering:pixelated]" />
      ) : (
        <span className="grid h-[22px] w-[22px] place-items-center border border-charcoal bg-lavender text-[11px]">{user.name.slice(0, 1).toUpperCase()}</span>
      )}
      <span className="hidden max-w-[88px] truncate md:inline">{user.name}</span>
      <span
        className="border border-charcoal px-1 text-[10px] leading-[16px]"
        style={{ background: badge.bg }}
        onClick={(e) => {
          if (status !== "error") return;
          e.stopPropagation();
          void syncNow();
        }}
        title={status === "error" ? `${syncError ?? "Lỗi đồng bộ"} Bấm để thử lại.` : undefined}
      >
        {badge.text}
      </span>
    </button>
  );

  return (
    <RetroPopup open={open} onOpenChange={setOpen} title="Tài khoản" tone="cream" width={260} placement="topbar" trigger={accountTrigger}>
      <div className="space-y-2 p-3 text-[12px]">
        <p className="truncate font-bold">{user.email ?? user.name}</p>
        <p className="text-charcoal/60">
          {status === "error" ? (syncError ?? "Lỗi đồng bộ") : lastSyncedAt ? `Đã lưu lên đám mây lúc ${new Date(lastSyncedAt).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}` : "Đang đồng bộ dữ liệu…"}
        </p>
        <div className="flex gap-2">
          <button type="button" className={cx(btn, "flex-1 justify-center bg-sage hover:bg-cream")} onClick={() => void syncNow()}>
            ↻ Đồng bộ ngay
          </button>
          <button
            type="button"
            className={cx(btn, "flex-1 justify-center bg-blush hover:bg-cream")}
            onClick={() => {
              setOpen(false);
              void signOut();
            }}
          >
            Đăng xuất
          </button>
        </div>
        <p className="text-[11px] text-charcoal/50">Đăng xuất vẫn giữ bản lưu trên máy này để bạn học tiếp ở chế độ khách.</p>
      </div>
    </RetroPopup>
  );
}
