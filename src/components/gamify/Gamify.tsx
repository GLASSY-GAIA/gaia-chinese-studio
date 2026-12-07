"use client";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { playChime } from "@/lib/audio/chimes";
import { type Badge, type BadgeId, badgesFor } from "@/lib/gamify/badges";
import { type Quest, type QuestId, questsFor } from "@/lib/gamify/quests";
import { rankFor } from "@/lib/gamify/rank";
import { contentProgress } from "@/lib/library/filter";
import { isDue } from "@/lib/srs/speaking";
import { useGardenView } from "@/lib/state/garden";
import { useProgress } from "@/lib/state/progress";
import { useSaved } from "@/lib/state/saved";
import { useSettings } from "@/lib/state/settings";
import { getRepository } from "@/lib/storage/repository";
import type { ContentItem } from "@/lib/types/domain";
import { awardBonusLocally, questLedgerToday } from "@/lib/xp/local-ledger";
import { dayKey } from "@/lib/xp/rules";
import { PixelArt } from "../garden/PixelArt";
import { PixelBurst } from "../garden/Particles";
import { Button, cx, inputClass, Meter, RetroPopup, WindowCard } from "../ui/primitives";

/*
 * Personal + cozy RPG layer: HỒ SƠ HỌC TẬP (rank from lifetime XP, nickname, motto, Gợi ý cho bạn),
 * NHIỆM VỤ HÔM NAY (3 daily quests with Nhận +XP) and HUY HIỆU THÀNH TÍCH (8 badges).
 */

/** Little pixel crest with the level number. */
const CREST = ["..kkkkkk..", ".kyyyyyyk.", "kyyYYYYyyk", "kyYYYYYYyk", "kyYYYYYYyk", "kyyYYYYyyk", ".kyyYYyyk.", "..kyyyyk..", "...kyyk...", "....kk...."];
const CREST_PAL: Record<number, Record<string, string>> = {
  1: { k: "#37343A", y: "#C9E8B0", Y: "#E4F4D8" },
  2: { k: "#37343A", y: "#CFE6F5", Y: "#EAF4FB" },
  3: { k: "#37343A", y: "#DDD5F1", Y: "#F1EDFA" },
  4: { k: "#37343A", y: "#F5D5DD", Y: "#FBEBEF" },
  5: { k: "#37343A", y: "#F2C94C", Y: "#FFF1BE" },
};

/** Lv.N chip for the top HUD. */
export function RankChip({ className }: { className?: string }) {
  const xp = useProgress((s) => s.stats.lifetimeXp);
  const r = rankFor(xp);
  return (
    <Link
      href="/library"
      className={cx("flex h-8 shrink-0 items-center gap-1 whitespace-nowrap border-[1.5px] border-charcoal bg-lavender px-1.5 shadow-[2px_2px_0_#DDD0D6] hover:bg-blush-soft", className)}
      title={`Lv.${r.level} ${r.title} · ${xp} XP${r.next ? ` · còn ${r.toNext} XP lên Lv.${r.nextLevel}` : ""}`}
      data-testid="hud-rank"
    >
      <span className="font-pixel text-[11px] leading-none">Lv.{r.level}</span>
    </Link>
  );
}

type TriggerProps = { "aria-expanded": boolean; "aria-haspopup": "dialog"; onClick: () => void };

/** The one action most worth doing next, as a pill. */
function useSuggestion(items: ContentItem[]): { label: string; href: string } {
  const savedItems = useSaved((s) => s.items);
  const due = savedItems.filter((i) => isDue(i)).length;
  const almost = items
    .filter((i) => !i.archivedAt && contentProgress(i) >= 70 && contentProgress(i) < 100)
    .sort((a, b) => contentProgress(b) - contentProgress(a))[0];
  if (due > 0) return { label: `🎙 Ôn ${due} thẻ đến hạn trong LUYỆN NÓI`, href: "/practice" };
  if (almost) return { label: `▸ Học nốt “${almost.title}” (${contentProgress(almost)}%)`, href: `/${almost.type === "video" ? "video" : "text"}?c=${almost.id}` };
  const resume = items.filter((i) => !i.archivedAt && contentProgress(i) > 0 && contentProgress(i) < 100)[0];
  if (resume) return { label: `▸ Tiếp tục “${resume.title}”`, href: `/${resume.type === "video" ? "video" : "text"}?c=${resume.id}` };
  return { label: "📖 Tạo bài đọc mới để luyện nói", href: "/text" };
}

function ProfileEditor({ onDone }: { onDone: () => void }) {
  const settings = useSettings((s) => s.settings);
  const update = useSettings((s) => s.update);
  const [name, setName] = useState(settings.profileName ?? "");
  const [motto, setMotto] = useState(settings.profileMotto ?? "");
  return (
    <form
      className="space-y-2 p-3 text-xs"
      onSubmit={(e) => {
        e.preventDefault();
        update({ profileName: name.trim().slice(0, 24), profileMotto: motto.trim().slice(0, 80) });
        onDone();
      }}
    >
      <label className="block font-semibold text-charcoal/70" htmlFor="profile-name">
        Biệt danh
      </label>
      <input id="profile-name" autoFocus maxLength={24} className={cx(inputClass, "h-8 text-xs")} value={name} placeholder="vd. Lan Anh" onChange={(e) => setName(e.target.value)} />
      <label className="block font-semibold text-charcoal/70" htmlFor="profile-motto">
        Mục tiêu học tập
      </label>
      <input id="profile-motto" maxLength={80} className={cx(inputClass, "h-8 text-xs")} value={motto} placeholder="vd. Xem phim Hoa ngữ không cần Vietsub" onChange={(e) => setMotto(e.target.value)} />
      <Button size="sm" variant="primary" type="submit">
        Lưu hồ sơ
      </Button>
    </form>
  );
}

/** HỒ SƠ HỌC TẬP: rank crest, nickname + motto (✎), XP to next rank and Gợi ý cho bạn. */
export function ProfileBanner() {
  const xp = useProgress((s) => s.stats.lifetimeXp);
  const hydrate = useProgress((s) => s.hydrate);
  const loadSaved = useSaved((s) => s.load);
  const name = useSettings((s) => s.settings.profileName);
  const motto = useSettings((s) => s.settings.profileMotto);
  const [editing, setEditing] = useState(false);
  const [items, setItems] = useState<ContentItem[]>([]);
  useEffect(() => {
    void hydrate();
    void loadSaved();
    void getRepository()
      .listContent({ includeArchived: false })
      .then(setItems)
      .catch(() => undefined);
  }, [hydrate, loadSaved]);
  const r = rankFor(xp);
  const tip = useSuggestion(items);
  const editTrigger = (p: TriggerProps) => (
    <button type="button" {...p} aria-label="Sửa biệt danh và mục tiêu" title="Sửa biệt danh và mục tiêu" className="press rounded-md px-1.5 text-[12px] hover:bg-paper">
      ✎
    </button>
  );
  return (
    <section className="border-[1.5px] border-charcoal bg-paper shadow-[3px_3px_0_#37343A]" aria-label="Hồ sơ học tập" data-testid="profile-banner">
      <div className="flex items-center justify-between border-b-[1.5px] border-charcoal bg-lavender px-2.5 py-1">
        <span className="font-pixel text-[11px] tracking-wide">HỒ SƠ HỌC TẬP</span>
        <RetroPopup
          open={editing}
          onOpenChange={setEditing}
          title="Sửa hồ sơ"
          tone="lavender"
          width={300}
          trigger={editTrigger}
        >
          <ProfileEditor onDone={() => setEditing(false)} />
        </RetroPopup>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5">
        <span className="relative shrink-0" title={`Lv.${r.level}`}>
          <PixelArt grid={CREST} palette={CREST_PAL[r.level]} scale={4} />
          <span className="absolute inset-x-0 top-[9px] text-center font-pixel text-[13px] leading-none">{r.level}</span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-bold leading-tight">
            {name || "Bạn học Gaia"} <span className="ml-1 font-pixel text-[11px] text-rose-deep">Lv.{r.level} {r.title}</span>
          </p>
          <p className="truncate text-[12px] italic text-charcoal/65">{motto ? `“${motto}”` : "Bấm ✎ để đặt biệt danh và mục tiêu học tập của bạn."}</p>
        </div>
        <div className="w-full min-w-[220px] space-y-1 sm:w-64">
          <Meter value={r.pct} segments={10} className="h-3" color="bg-rose" />
          <p className="font-mono text-[10.5px] tabular-nums text-charcoal/70" data-testid="rank-progress">
            {r.next ? `${xp} / ${r.next} XP · còn ${r.toNext} XP lên Lv.${r.nextLevel}` : `${xp} XP · cấp cao nhất`}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-dashed border-hairline px-3 py-1.5 text-[11.5px]">
        <span className="font-semibold text-charcoal/60">Gợi ý cho bạn:</span>
        <Link href={tip.href} className="press inline-flex items-center rounded-md border-[1.5px] border-charcoal bg-blush px-2 py-0.5 font-semibold shadow-[2px_2px_0_#37343A] hover:bg-blush-soft" role="button" data-testid="suggestion-pill">
          {tip.label}
        </Link>
      </div>
    </section>
  );
}

const QUEST_ICON: Record<QuestId, string> = { warmup: "🎙", goal: "🎯", collect: "♥" };

/** NHIỆM VỤ HÔM NAY: 3 quest cards; finished quests can be claimed once a day. */
export function DailyQuests() {
  const stats = useProgress((s) => s.stats);
  const apply = useProgress((s) => s.apply);
  const goalMin = useSettings((s) => s.settings.dailySpeakingGoalMin);
  const savedItems = useSaved((s) => s.items);
  const [ledger, setLedger] = useState<{ sentences: number; bestToday: number; claimed: string[] } | null>(null);
  const [float, setFloat] = useState<{ id: QuestId; xp: number; at: number } | null>(null);
  const today = dayKey();
  useEffect(() => {
    void questLedgerToday()
      .then(setLedger)
      .catch(() => setLedger({ sentences: 0, bestToday: 0, claimed: [] }));
  }, [stats.lifetimeXp, stats.dailySpeakingSeconds]);
  const savedToday = useMemo(() => savedItems.filter((i) => dayKey(new Date(i.createdAt)) === today).length, [savedItems, today]);
  const quests = questsFor({
    sentences: ledger?.sentences ?? 0,
    speakingSeconds: stats.dailySpeakingSeconds,
    goalSeconds: goalMin * 60,
    savedToday,
    bestToday: ledger?.bestToday ?? 0,
  });
  const claim = async (q: Quest) => {
    const res = await awardBonusLocally("quest", q.xp, `${q.id}:${today}`, { once: true });
    if (res.awarded) {
      apply(res.stats, [{ source: "quest", xp: q.xp }]);
      playChime("xp");
      setFloat({ id: q.id, xp: q.xp, at: res.stats.lifetimeXp });
    }
    setLedger(await questLedgerToday());
  };
  const claimed = new Set(ledger?.claimed ?? []);
  return (
    <WindowCard title={`NHIỆM VỤ HÔM NAY (${quests.filter((q) => claimed.has(q.id)).length}/3)`} tone="sage">
      <div className="grid gap-3 p-3 sm:grid-cols-3" data-testid="daily-quests">
        {quests.map((q) => {
          const got = claimed.has(q.id);
          return (
            <div key={q.id} className={cx("relative space-y-1.5 border-[1.5px] border-charcoal p-2.5", got ? "bg-sage/40" : q.done ? "bg-cream" : "bg-paper")} data-testid={`quest-${q.id}`}>
              <p className="flex items-center gap-1.5 text-[12.5px] font-bold leading-tight">
                <span aria-hidden>{QUEST_ICON[q.id]}</span>
                <span className="min-w-0 flex-1">{q.title}</span>
                <span className="stamp bg-lavender text-[10px]">+{q.xp} XP</span>
              </p>
              <p className="text-[11.5px] text-charcoal/65">{q.desc}</p>
              <Meter value={(q.have / q.need) * 100} segments={5} className="h-2.5" color={q.done ? "bg-sage-deep" : "bg-rose"} />
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] tabular-nums text-charcoal/70">{q.label}</span>
                {got ? (
                  <span className="text-[11px] font-bold text-sage-deep">✓ Đã nhận</span>
                ) : (
                  <Button size="sm" variant={q.done ? "primary" : "ghost"} disabled={!q.done} className="h-6" onClick={() => void claim(q)}>
                    Nhận +{q.xp} XP
                  </Button>
                )}
              </div>
              <AnimatePresence>
                {float?.id === q.id && (
                  <motion.span
                    key={float.at}
                    initial={{ y: 0, opacity: 1 }}
                    animate={{ y: -34, opacity: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    onAnimationComplete={() => setFloat(null)}
                    className="pointer-events-none absolute right-3 top-1 border-[1.5px] border-charcoal bg-paper px-1.5 font-pixel text-[12px] text-[#D77992]"
                  >
                    +{float.xp} XP ♥
                  </motion.span>
                )}
              </AnimatePresence>
              {float?.id === q.id && <PixelBurst key={float.at} count={12} spread={60} seed={3} />}
            </div>
          );
        })}
      </div>
    </WindowCard>
  );
}

/* 10×10 pixel badges. o = outline, a/b = colours, w = highlight. */
const BADGE_ART: Record<BadgeId, { grid: string[]; a: string; b: string }> = {
  flame3: { grid: ["....oo....", "...oao....", "..oaao.o..", ".oaabaooa.", ".oabbbaao.", "oabbwbbao.", "oabwwwbao.", "oabbwbbao.", ".oabbbao..", "..oooooo.."], a: "#F08A4B", b: "#F6E2A6" },
  streak7: { grid: ["oooooooooo", "oaaaaaaaao", "oabbbbbbao", "oaaaabbaao", "oaaabbaaao", "oaaabbaaao", "oaabbaaaao", "oaabbaaaao", "oaaaaaaaao", "oooooooooo"], a: "#F5D5DD", b: "#C25C78" },
  speak100: { grid: ["...oooo...", "..oaaaao..", "..oawaao..", "..oaaaao..", "..oaaaao..", "o.oaaaao.o", "o..oaao..o", ".o..oo..o.", "..oooooo..", "....oo...."], a: "#DDD5F1", b: "#B7A6E0" },
  gold95: { grid: ["....oo....", "...oaao...", "...oaao...", "oooaaaaooo", "oaaawwaaao", ".oaaaaaao.", "..oaaaao..", ".oaaooaao.", ".oao..oao.", ".oo....oo."], a: "#F2C94C", b: "#E3A040" },
  clips20: { grid: ["oooooooooo", "oaoaoaoaoo", "oooooooooo", "obbbbbbbbo", "obbbwbbbbo", "obbbwwbbbo", "obbbwbbbbo", "obbbbbbbbo", "oooooooooo", "oaoaoaoaoo"], a: "#FFFDF8", b: "#8FC1E3" },
  bloom: { grid: ["...o..o...", "..oao oao.", ".oaaoaaao.", ".oaawwaao.", "..oaaaao..", "...obbo...", "....ob....", ".oo.ob.oo.", "obbo b obb", ".oooooooo."], a: "#F7A8B8", b: "#7FB36F" },
  hatch: { grid: ["...oooo...", "..oaaaao..", ".oaabaaao.", ".oaaaaabo.", "ooaoaoaoao", "o.o.o.o.o.", "obbbbbbbbo", "obbwbbbbbo", ".obbbbbbo.", "..oooooo.."], a: "#FFF4E0", b: "#F6E2A6" },
  hskMaster: { grid: ["....oo....", "..ooaaoo..", "ooaaaaaaoo", "..ooaaoo..", "...oaao...", "...obbo...", "...obbo..o", "..obbbbo.o", "..obbbbooo", "..oooooo.."], a: "#37343A", b: "#C9E8B0" },
};

function BadgeIcon({ b }: { b: Badge }) {
  const art = BADGE_ART[b.id];
  const pal = b.unlocked ? { o: "#37343A", a: art.a, b: art.b, w: "#FFFFFF" } : { o: "#8E8590", a: "#E6E2DA", b: "#CFCAC2", w: "#F3F0EC" };
  return <PixelArt grid={art.grid.map((r) => r.replace(/ /g, "."))} palette={pal} scale={4} />;
}

/** HUY HIỆU THÀNH TÍCH: 2×4 shelf of locked / unlocked badges with exact progress. */
export function BadgeShelf({ takes, bestScore }: { takes: number; bestScore: number }) {
  const stats = useProgress((s) => s.stats);
  const saved = useSaved((s) => s.items);
  const garden = useGardenView();
  const badges = badgesFor({
    longestStreak: stats.longestStreak,
    takes,
    bestScore,
    videoClips: saved.filter((i) => i.itemType === "video_snippet").length,
    plantStage: Math.max(0, ...garden.filter((p) => p.type === "tree").map((p) => p.stage)),
    animalStage: Math.max(0, ...garden.filter((p) => p.type === "animal").map((p) => p.stage)),
    strongItems: saved.filter((i) => i.masteryStatus === "strong").length,
  });
  return (
    <WindowCard title={`HUY HIỆU THÀNH TÍCH (${badges.filter((b) => b.unlocked).length}/8)`} tone="cream">
      <ul className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4" data-testid="badge-shelf">
        {badges.map((b) => (
          <li
            key={b.id}
            title={`${b.name}: ${b.desc} · ${b.have}/${b.need}${b.unlocked ? " · Đã mở khóa" : ""}`}
            className={cx("flex items-center gap-2 border-[1.5px] p-2", b.unlocked ? "border-charcoal bg-paper shadow-[2px_2px_0_#37343A]" : "border-dashed border-charcoal/40 bg-cream/40")}
            data-unlocked={b.unlocked || undefined}
          >
            <span className={cx("shrink-0", !b.unlocked && "opacity-70")}>
              <BadgeIcon b={b} />
            </span>
            <span className="min-w-0 flex-1">
              <span className={cx("block text-[11.5px] font-bold leading-tight", !b.unlocked && "text-charcoal/60")}>{b.name}</span>
              <span className="mt-0.5 block font-mono text-[10px] tabular-nums text-charcoal/60">{b.unlocked ? "✓ Đã mở khóa" : `🔒 ${b.have}/${b.need}`}</span>
              {!b.unlocked && <Meter value={(b.have / b.need) * 100} className="mt-0.5 h-1.5" color="bg-lavender-deep" />}
            </span>
          </li>
        ))}
      </ul>
    </WindowCard>
  );
}
