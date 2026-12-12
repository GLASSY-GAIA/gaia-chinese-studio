"use client";
import { useMemo, useState, type ReactNode } from "react";
import { L } from "@/i18n/messages";
import { AREAS, BILL, CLAUSES, DAMAGE_CLAIMS, LISTINGS, PHOTO_SPOTS, PLATFORMS, ROOMS_SPLIT, SCHOOL_DAYS, TIME_VALUE, monthlyCost, type Listing } from "@/data/stories/pku/world";
import { storyLabel } from "@/lib/story/storyText";
import { speakWord } from "@/lib/services/speak-word";
import type { InteractivePropConfig, PropSelection } from "@/types/story";
import { cx } from "../ui/primitives";
import { AppSheet } from "./AppSheet";
import type { PropHelp } from "./propHelpTypes";

/*
 * 北京大学租房记 housing widgets. Each one hands a PropSelection back to the dialogue:
 *   贝壳找房式房源浏览 beike_listing_browser · 租赁合同检查 lease_contract_inspector
 *   入住拍照清单 move_in_photo_checklist · 水电账单计算器 utility_bill_calculator
 *   海淀区域对比表 haidian_neighborhood_matrix
 *
 * House style: square cards (rounded-none), 1.5px #37343A borders, light soft-ink print shadows,
 * coral header; only buttons have rounded corners. Platform names appear as words only, on our
 * own neutral cards (no real logos or UI).
 */

const INK = "#37343A";
const CORAL = "#F07A5E";
const btn = "press inline-flex h-8 items-center justify-center gap-1 rounded-full border-[1.5px] border-[#37343A] px-3 text-[12px] font-bold shadow-[1.5px_1.5px_0_var(--ink-shadow)] disabled:opacity-40";
const go = cx(btn, "bg-[#F07A5E] text-white");
const tr = (o: { en: string; vi: string }) => L(o.vi, o.en);
const yuan = (n: number) => `¥${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

function Card({ title, sub, testid, children }: { title: string; sub?: string; testid: string; children: ReactNode }) {
  return (
    <AppSheet testId={testid} title={title} prompt={sub ? <>◆ {sub}</> : undefined} tone={CORAL} wide bodyClassName="space-y-2 text-[12px]" cardProps={{ "data-pku-widget": true }}>
      {children}
    </AppSheet>
  );
}

function Note({ tone, children, testid }: { tone: "ok" | "warn" | "info"; children: ReactNode; testid?: string }) {
  const bg = tone === "ok" ? "#E6F4EA" : tone === "warn" ? "#FFE8E1" : "#F3EFE8";
  return (
    <div className="rounded-none border-[1.5px] px-2 py-1 text-[11.5px] leading-snug" style={{ background: bg, borderColor: INK }} data-testid={testid}>
      {children}
    </div>
  );
}

type Done = (sel: PropSelection) => void;

/* ------------------------------------------------------------------ listing browser */

const okFirst = (l: Listing) => l.rent < 4000 && l.walk <= 10;

export function ListingBrowser({ config, onConfirm }: { config: InteractivePropConfig; onConfirm: Done }) {
  const mode = config.pku?.mode ?? "first";
  const [platform, setPlatform] = useState<string>("all");
  const [picked, setPicked] = useState<string | null>(null);
  const [flagged, setFlagged] = useState<string[]>([]);
  const list = LISTINGS.filter((l) => l.modes.includes(mode) && (platform === "all" || l.platform === platform));
  const pick = list.find((l) => l.id === picked) ?? LISTINGS.find((l) => l.id === picked);
  const scam = mode === "scam";
  const fakeFound = flagged.includes("fake_zgc");
  const pickOk = !pick ? false : mode === "first" ? okFirst(pick) : mode === "studio" ? pick.kind === "单间" && pick.line.includes("4号线") : true;
  const canConfirm = scam ? fakeFound : pickOk;
  const confirm = () => {
    if (scam) {
      const f = LISTINGS.find((l) => l.id === "fake_zgc")!;
      onConfirm({ zh: f.title.zh, byLang: { en: f.title.en, vi: f.title.vi }, ids: ["flag:fake_zgc"] });
      return;
    }
    onConfirm({ zh: pick!.title.zh, byLang: { en: pick!.title.en, vi: pick!.title.vi }, ids: [pick!.id], total: pick!.rent });
  };
  return (
    <Card title="房源浏览" sub={storyLabel(config.promptLabelByLang)} testid="prop-beike-listing-browser">
      <div className="flex flex-wrap gap-1" role="tablist">
        {[{ id: "all", zh: "全部", en: "All" }, ...PLATFORMS].map((p) => (
          <button key={p.id} type="button" role="tab" aria-selected={platform === p.id} onClick={() => setPlatform(p.id)} className={cx(btn, "h-7 px-2 text-[11px]", platform === p.id ? "bg-[#37343A] text-white" : "bg-white")}>
            <span lang="zh-Hans" className="font-zh">{p.zh}</span>
          </button>
        ))}
      </div>
      {list.length === 0 && <Note tone="info">{L("Nền tảng này chưa có tin phù hợp.", "No matching listings on this platform.")}</Note>}
      <ul className="space-y-1.5">
        {list.map((l) => {
          const on = picked === l.id;
          const isFlagged = flagged.includes(l.id);
          return (
            <li key={l.id} className="rounded-none border-[1.5px] bg-white p-2" style={{ borderColor: on ? CORAL : INK, boxShadow: on ? `3px 3px 0 ${CORAL}` : undefined }} data-testid="pku-listing" data-listing={l.id}>
              <div className="flex items-start gap-2">
                <div className="grid h-12 w-14 shrink-0 place-items-center border-[1.5px] text-[18px]" style={{ borderColor: INK, background: l.flags ? "#FFF3D6" : "#EAF1F7" }} aria-hidden>
                  {l.kind === "整租" ? "🏢" : "🛏️"}
                </div>
                <div className="min-w-0 flex-1">
                  <div lang="zh-Hans" className="font-zh text-[12.5px] font-bold leading-tight">{l.title.zh}</div>
                  <div className="text-[10.5px] text-charcoal/70">{tr(l.title)}</div>
                  <div className="mt-0.5 flex flex-wrap gap-x-2 text-[11px]">
                    <b style={{ color: CORAL }}>{yuan(l.rent)}/月</b>
                    <span lang="zh-Hans" className="font-zh">{l.kind} · {l.m2}㎡</span>
                    <span lang="zh-Hans" className="font-zh">🚇 {l.line} {l.walk}分钟</span>
                    <span className="text-charcoal/60">{PLATFORMS.find((p) => p.id === l.platform)?.zh}</span>
                  </div>
                </div>
              </div>
              {scam && isFlagged && l.flags && (
                <ul className="mt-1.5 space-y-0.5" data-testid="pku-scam-flags">
                  {l.flags.map((f) => (
                    <li key={f.zh} className="text-[11px]">🚩 <span lang="zh-Hans" className="font-zh">{f.zh}</span> <span className="text-charcoal/60">· {tr(f)}</span></li>
                  ))}
                </ul>
              )}
              {scam && isFlagged && !l.flags && <Note tone="info">{L("Tin này trông bình thường: giá hợp lý, có thể xem nhà trước.", "This one looks normal: a fair price and you can view first.")}</Note>}
              <div className="mt-1.5 flex justify-end gap-1">
                {scam ? (
                  <button type="button" onClick={() => setFlagged((f) => (f.includes(l.id) ? f : [...f, l.id]))} className={cx(btn, "h-7 bg-white text-[11px]")} data-testid="pku-flag">
                    🚩 <span lang="zh-Hans" className="font-zh">举报虚假房源</span>
                  </button>
                ) : (
                  <button type="button" onClick={() => { setPicked(l.id); void speakWord(l.title.zh); }} aria-pressed={on} className={cx(btn, "h-7 text-[11px]", on ? "bg-[#37343A] text-white" : "bg-white")} data-testid="pku-pick">
                    <span lang="zh-Hans" className="font-zh">{on ? "已选" : "约看房"}</span>
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {!scam && pick && !pickOk && (
        <Note tone="warn" testid="pku-hint">
          {mode === "first" ? L("Cần dưới 4.000 tệ và đi bộ tới ga không quá 10 phút.", "It needs to be under ¥4,000 and at most a 10-minute walk to the metro.") : L("Cần là 单间 gần tuyến 4.", "It needs to be a 单间 near Line 4.")}
        </Note>
      )}
      {scam && fakeFound && <Note tone="ok" testid="pku-ok">{L("Bắt được tin giả! Không bao giờ đặt cọc trước khi xem nhà.", "Fake caught! Never pay a holding deposit before a viewing.")}</Note>}
      <div className="flex justify-end">
        <button type="button" disabled={!canConfirm} onClick={confirm} className={go} data-testid="prop-confirm">
          {scam ? L("Cảnh báo 安娜", "Warn 安娜") : L("Hẹn xem căn này", "Book this viewing")}
        </button>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ lease inspector */

export function LeaseInspector({ config, onConfirm }: { config: InteractivePropConfig; onConfirm: Done }) {
  const mode = (config.pku?.mode === "terminate" ? "terminate" : "basic") as "basic" | "terminate";
  const clauses = CLAUSES[mode];
  const [open, setOpen] = useState<string | null>(null);
  const [flagged, setFlagged] = useState<string | null>(null);
  const hit = clauses.find((c) => c.id === flagged);
  const right = Boolean(hit?.unfair);
  return (
    <Card title="租赁合同" sub={storyLabel(config.promptLabelByLang)} testid="prop-lease-contract-inspector">
      <ol className="space-y-1.5">
        {clauses.map((c, i) => {
          const isOpen = open === c.id;
          const isFlagged = flagged === c.id;
          return (
            <li key={c.id} className="rounded-none border-[1.5px] bg-white" style={{ borderColor: isFlagged ? (c.unfair ? CORAL : INK) : INK }} data-testid="pku-clause" data-clause={c.id}>
              <button type="button" onClick={() => setOpen(isOpen ? null : c.id)} className="flex w-full items-start gap-2 px-2 py-1.5 text-left" aria-expanded={isOpen}>
                <span className="font-bold">第{"一二三四五六"[i]}条</span>
                <span className="min-w-0 flex-1">
                  <span lang="zh-Hans" className="font-zh font-bold">{c.title.zh}</span> <span className="text-[10.5px] text-charcoal/60">{tr(c.title)}</span>
                  <span lang="zh-Hans" className="font-zh mt-0.5 block text-[12px] leading-snug">{c.text}</span>
                </span>
              </button>
              {isOpen && (
                <div className="flex items-end gap-2 border-t-[1.5px] border-dashed px-2 py-1.5" style={{ borderColor: INK }}>
                  <span className="flex-1 text-[11px] text-charcoal/80">{isFlagged || !c.unfair ? tr(c.explain) : L("Đọc kỹ: điều này có công bằng không?", "Read closely: is this fair?")}</span>
                  <button type="button" onClick={() => setFlagged(c.id)} className={cx(btn, "h-7 bg-white text-[11px]")} data-testid="pku-flag">
                    🚩 <span lang="zh-Hans" className="font-zh">不合理</span>
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {hit && (right ? <Note tone="ok" testid="pku-ok">✓ {tr(hit.explain)}</Note> : <Note tone="warn" testid="pku-hint">{L("Điều này bình thường. Tìm điều khoản khác.", "That one is standard. Look for another clause.")}</Note>)}
      <div className="flex justify-end">
        <button type="button" disabled={!right} onClick={() => hit && onConfirm({ zh: hit.title.zh, byLang: { en: hit.title.en, vi: hit.title.vi }, ids: [`clause:${hit.id}`] })} className={go} data-testid="prop-confirm">
          {L("Đề nghị sửa điều này", "Ask to change it")}
        </button>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ move-in photo checklist */

export function PhotoChecklist({ config, onConfirm }: { config: InteractivePropConfig; onConfirm: Done }) {
  return config.pku?.mode === "evidence" ? <PhotoEvidence config={config} onConfirm={onConfirm} /> : <PhotoCapture config={config} onConfirm={onConfirm} />;
}

function PhotoCapture({ config, onConfirm }: { config: InteractivePropConfig; onConfirm: Done }) {
  const [shots, setShots] = useState<string[]>([]);
  const [flash, setFlash] = useState(0);
  const enough = shots.length >= 4;
  const snap = (id: string) => {
    if (shots.includes(id)) return;
    setShots((s) => [...s, id]);
    setFlash((f) => f + 1);
  };
  return (
    <Card title="入住拍照清单" sub={storyLabel(config.promptLabelByLang)} testid="prop-move-in-photo-checklist">
      <div className="relative mx-auto aspect-[16/10] w-full rounded-none border-[1.5px] bg-[#F6EEDF]" style={{ borderColor: INK }} data-testid="pku-room-plan">
        {/* A tiny floor plan: bed, desk, window, the two meters by the door. */}
        <div className="absolute left-[60%] top-[50%] h-[38%] w-[34%] border-[1.5px] bg-[#DDE7F0]" style={{ borderColor: INK }} aria-hidden />
        <div className="absolute left-[8%] top-[52%] h-[22%] w-[26%] border-[1.5px] bg-[#E9D2B0]" style={{ borderColor: INK }} aria-hidden />
        <div className="absolute left-[56%] top-0 h-[5%] w-[28%] bg-[#9CC7E6]" aria-hidden />
        {flash > 0 && <div key={flash} className="pointer-events-none absolute inset-0 animate-[pkuflash_380ms_ease-out_forwards] bg-white" aria-hidden />}
        {PHOTO_SPOTS.map((s) => {
          const on = shots.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => snap(s.id)}
              aria-pressed={on}
              className={cx(btn, "absolute h-7 -translate-x-1/2 -translate-y-1/2 px-2 text-[11px]", on ? "bg-[#37343A] text-white" : "bg-white")}
              style={{ left: `${s.at[0] + 8}%`, top: `${s.at[1]}%` }}
              data-testid="pku-photo-spot"
            >
              {on ? "✓" : "📷"} <span lang="zh-Hans" className="font-zh">{s.zh}</span>
            </button>
          );
        })}
      </div>
      <style>{"@keyframes pkuflash{from{opacity:.85}to{opacity:0}}"}</style>
      <div className="flex gap-1" aria-label="photos">
        {PHOTO_SPOTS.map((s) => (
          <div key={s.id} className="grid h-10 flex-1 place-items-center border-[1.5px] text-[10px]" style={{ borderColor: INK, background: shots.includes(s.id) ? "#FFF" : "#E8E3DA" }}>
            {shots.includes(s.id) ? <span lang="zh-Hans" className="font-zh">{s.zh}</span> : "—"}
          </div>
        ))}
      </div>
      <Note tone={enough ? "ok" : "info"} testid={enough ? "pku-ok" : undefined}>
        {enough ? L("Đủ ảnh rồi: ghi rõ ngày, gửi cho môi giới.", "Enough photos: date them and send them to the agent.") : L(`Đã chụp ${shots.length}/4 ảnh tối thiểu.`, `${shots.length} of at least 4 photos taken.`)}
      </Note>
      <div className="flex justify-end">
        <button type="button" disabled={!enough} onClick={() => onConfirm({ zh: `${shots.length}张照片`, byLang: { en: `${shots.length} photos`, vi: `${shots.length} ảnh` }, ids: shots.map((s) => `photo:${s}`) })} className={go} data-testid="prop-confirm">
          {L("Gửi ảnh, nhận chìa khóa", "Send photos, take the keys")}
        </button>
      </div>
    </Card>
  );
}

function PhotoEvidence({ config, onConfirm }: { config: InteractivePropConfig; onConfirm: Done }) {
  const [answers, setAnswers] = useState<Record<string, "photo" | "talk">>({});
  const done = DAMAGE_CLAIMS.every((c) => answers[c.id]);
  const allRight = DAMAGE_CLAIMS.every((c) => answers[c.id] === (c.photo ? "photo" : "talk"));
  const owed = DAMAGE_CLAIMS.filter((c) => !c.photo).reduce((s, c) => s + c.cost, 0);
  const claimed = DAMAGE_CLAIMS.reduce((s, c) => s + c.cost, 0);
  return (
    <Card title="押金争议 · 照片证据" sub={storyLabel(config.promptLabelByLang)} testid="prop-move-in-photo-evidence">
      <ul className="space-y-1.5">
        {DAMAGE_CLAIMS.map((c) => {
          const a = answers[c.id];
          const wrong = a && a !== (c.photo ? "photo" : "talk");
          return (
            <li key={c.id} className="rounded-none border-[1.5px] bg-white p-2" style={{ borderColor: wrong ? CORAL : INK }} data-testid="pku-claim" data-claim={c.id}>
              <div className="flex items-baseline gap-2">
                <span lang="zh-Hans" className="font-zh font-bold">{c.zh}</span>
                <span className="text-[10.5px] text-charcoal/60">{tr(c)}</span>
                <span className="ml-auto font-bold" style={{ color: CORAL }}>−{yuan(c.cost)}</span>
              </div>
              <div className="mt-1 flex flex-wrap gap-1">
                <button type="button" onClick={() => setAnswers((s) => ({ ...s, [c.id]: "photo" }))} aria-pressed={a === "photo"} className={cx(btn, "h-7 text-[11px]", a === "photo" ? "bg-[#37343A] text-white" : "bg-white")} data-testid="pku-claim-photo">
                  📷 <span lang="zh-Hans" className="font-zh">入住时就有</span>
                </button>
                <button type="button" onClick={() => setAnswers((s) => ({ ...s, [c.id]: "talk" }))} aria-pressed={a === "talk"} className={cx(btn, "h-7 text-[11px]", a === "talk" ? "bg-[#37343A] text-white" : "bg-white")} data-testid="pku-claim-talk">
                  🤝 <span lang="zh-Hans" className="font-zh">没有照片，协商</span>
                </button>
              </div>
              {wrong && <div className="mt-1 text-[11px]">{c.photo ? L("Bạn có ảnh lúc vào ở cho mục này.", "You have a move-in photo for this one.") : L("Không có ảnh cho mục này: hãy thương lượng.", "There's no photo for this one: negotiate it.")}</div>}
            </li>
          );
        })}
      </ul>
      {done && allRight && (
        <Note tone="ok" testid="pku-ok">
          {L(`Chủ nhà đòi ${yuan(claimed)}; ảnh chứng minh chỉ còn ${yuan(owed)} cần thương lượng.`, `The landlord claims ${yuan(claimed)}; your photos leave only ${yuan(owed)} to negotiate.`)}
        </Note>
      )}
      <div className="flex justify-end">
        <button type="button" disabled={!(done && allRight)} onClick={() => onConfirm({ zh: `${owed}块`, byLang: { en: yuan(owed), vi: yuan(owed) }, ids: DAMAGE_CLAIMS.map((c) => `${answers[c.id]}:${c.id}`), total: owed })} className={go} data-testid="prop-confirm">
          {L("Đưa bằng chứng", "Show the evidence")}
        </button>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ utility bill calculator */

const r2 = (n: number) => Math.round(n * 100) / 100;
export const BILL_CORRECT_TOTAL = BILL.reduce((s, b) => s + b.qty * b.price, 0);

export function BillCalculator({ config, onConfirm }: { config: InteractivePropConfig; onConfirm: Done }) {
  return config.pku?.mode === "split" ? <BillSplit config={config} onConfirm={onConfirm} /> : <BillAudit config={config} onConfirm={onConfirm} />;
}

function BillAudit({ config, onConfirm }: { config: InteractivePropConfig; onConfirm: Done }) {
  const [tapped, setTapped] = useState<string | null>(null);
  const hit = BILL.find((b) => b.id === tapped);
  const billed = BILL.reduce((s, b) => s + b.billed, 0);
  return (
    <Card title="水电账单计算器" sub={storyLabel(config.promptLabelByLang)} testid="prop-utility-bill-calculator">
      <table className="w-full border-collapse text-[11.5px]">
        <thead>
          <tr className="text-left text-[10.5px] text-charcoal/60">
            <th className="py-0.5">{L("Khoản", "Item")}</th>
            <th>{L("Số lượng × đơn giá", "Qty × price")}</th>
            <th className="text-right">{L("Ghi trên hóa đơn", "Billed")}</th>
          </tr>
        </thead>
        <tbody>
          {BILL.map((b) => {
            const on = tapped === b.id;
            return (
              <tr key={b.id} onClick={() => setTapped(b.id)} className="cursor-pointer border-t-[1.5px]" style={{ borderColor: INK, background: on ? (b.wrong ? "#FFE8E1" : "#F3EFE8") : undefined }} data-testid="pku-bill-line" data-line={b.id}>
                <td className="py-1"><span lang="zh-Hans" className="font-zh font-bold">{b.zh}</span> <span className="text-[10px] text-charcoal/60">{tr(b)}</span></td>
                <td lang="zh-Hans" className="font-zh">{b.qty}{b.unit} × {yuan(b.price)}</td>
                <td className="text-right font-bold">{yuan(b.billed)}</td>
              </tr>
            );
          })}
          <tr className="border-t-[1.5px]" style={{ borderColor: INK }}>
            <td colSpan={2} lang="zh-Hans" className="font-zh py-1 font-bold">合计</td>
            <td className="text-right font-bold" style={{ color: CORAL }}>{yuan(billed)}</td>
          </tr>
        </tbody>
      </table>
      {hit && (hit.wrong ? (
        <Note tone="ok" testid="pku-ok">✓ {tr(hit.wrong)} {L(`Tổng đúng: ${yuan(BILL_CORRECT_TOTAL)}.`, `Correct total: ${yuan(BILL_CORRECT_TOTAL)}.`)}</Note>
      ) : (
        <Note tone="warn" testid="pku-hint">{b2(hit)} {L("khớp. Kiểm tra dòng khác.", "adds up. Check another line.")}</Note>
      ))}
      <div className="flex justify-end">
        <button type="button" disabled={!hit?.wrong} onClick={() => onConfirm({ zh: "供暖费", byLang: { en: "the heating fee", vi: "phí sưởi" }, ids: ["line:heat"], total: BILL_CORRECT_TOTAL })} className={go} data-testid="prop-confirm">
          {L("Báo lỗi cho ban quản lý", "Report it to the office")}
        </button>
      </div>
    </Card>
  );
}
const b2 = (b: (typeof BILL)[number]) => `${b.qty} × ${b.price} = ${r2(b.qty * b.price)}`;

function BillSplit({ config, onConfirm }: { config: InteractivePropConfig; onConfirm: Done }) {
  const [rentWay, setRentWay] = useState<"area" | "equal" | null>(null);
  const RENT = 9000;
  const utilities = BILL_CORRECT_TOTAL;
  const area = ROOMS_SPLIT.reduce((s, r) => s + r.m2, 0);
  const rows = useMemo(
    () => ROOMS_SPLIT.map((r) => ({ ...r, rent: rentWay === "area" ? r2((RENT * r.m2) / area) : r2(RENT / ROOMS_SPLIT.length), util: r2(utilities / ROOMS_SPLIT.length) })),
    [rentWay, area, utilities],
  );
  return (
    <Card title="费用分摊" sub={storyLabel(config.promptLabelByLang)} testid="prop-utility-bill-split">
      <Note tone="info">
        <span lang="zh-Hans" className="font-zh">房租 {yuan(RENT)}/月 · 水电网等 {yuan(utilities)}/月</span>
      </Note>
      <div className="flex flex-wrap gap-1">
        <span className="self-center text-[11px] font-bold">{L("Tiền nhà:", "Rent:")}</span>
        <button type="button" onClick={() => setRentWay("area")} aria-pressed={rentWay === "area"} className={cx(btn, rentWay === "area" ? "bg-[#37343A] text-white" : "bg-white")} data-testid="pku-split-area">
          <span lang="zh-Hans" className="font-zh">按面积分摊</span>
        </button>
        <button type="button" onClick={() => setRentWay("equal")} aria-pressed={rentWay === "equal"} className={cx(btn, rentWay === "equal" ? "bg-[#37343A] text-white" : "bg-white")} data-testid="pku-split-equal">
          <span lang="zh-Hans" className="font-zh">平均分</span>
        </button>
      </div>
      {rentWay && (
        <table className="w-full border-collapse text-[11.5px]" data-testid="pku-split-table">
          <thead>
            <tr className="text-left text-[10.5px] text-charcoal/60">
              <th>{L("Người", "Who")}</th>
              <th>㎡</th>
              <th className="text-right">{L("Tiền nhà", "Rent")}</th>
              <th className="text-right">{L("Điện nước", "Utilities")}</th>
              <th className="text-right">{L("Tổng", "Total")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.who} className="border-t-[1.5px]" style={{ borderColor: INK }}>
                <td lang="zh-Hans" className="font-zh py-1 font-bold">{r.who}</td>
                <td>{r.m2}</td>
                <td className="text-right">{yuan(r.rent)}</td>
                <td className="text-right">{yuan(r.util)}</td>
                <td className="text-right font-bold" style={{ color: CORAL }}>{yuan(r2(r.rent + r.util))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {rentWay === "equal" && <Note tone="warn" testid="pku-hint">{L("安娜 có phòng 10㎡ nhưng trả bằng 小陈 (16㎡). Có công bằng không?", "安娜's room is 10㎡ but she'd pay the same as 小陈 (16㎡). Is that fair?")}</Note>}
      {rentWay === "area" && <Note tone="ok" testid="pku-ok">{L("Tiền nhà theo diện tích, điện nước chia đều: ghi vào thỏa thuận.", "Rent by room size, utilities split evenly: write it into the agreement.")}</Note>}
      <div className="flex justify-end">
        <button type="button" disabled={!rentWay} onClick={() => onConfirm({ zh: rentWay === "area" ? "按面积分摊" : "平均分", byLang: { en: rentWay === "area" ? "split by room size" : "split equally", vi: rentWay === "area" ? "chia theo diện tích" : "chia đều" }, ids: [`split:${rentWay}`] })} className={go} data-testid="prop-confirm">
          {L("Ghi vào thỏa thuận", "Write it in the agreement")}
        </button>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ neighbourhood matrix */

const hoursOf = (minutes: number) => r2((minutes * 2 * SCHOOL_DAYS) / 60);

export function NeighborhoodMatrix({ config, onConfirm }: { config: InteractivePropConfig; onConfirm: Done }) {
  const full = config.pku?.mode === "full";
  const rows = full ? AREAS : AREAS.filter((a) => a.area === "Wudaokou" || a.area === "Huilongguan");
  const [weight, setWeight] = useState(1);
  const [shown, setShown] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const cost = (a: (typeof AREAS)[number]) => monthlyCost(a, weight);
  const best = [...rows].sort((a, b) => cost(a) - cost(b))[0];
  const ranked = [...rows].sort((a, b) => cost(a) - cost(b));
  const max = Math.max(...rows.map(cost));
  const right = full ? shown : picked === best.area;
  return (
    <Card title="海淀区域对比" sub={storyLabel(config.promptLabelByLang)} testid="prop-haidian-neighborhood-matrix">
      <table className="w-full border-collapse text-[11px]">
        <thead>
          <tr className="text-left text-[10px] text-charcoal/60">
            <th>{L("Khu", "Area")}</th>
            <th className="text-right">{L("Tiền nhà", "Rent")}</th>
            <th className="text-right">{L("Đi lại", "Fares")}</th>
            <th className="text-right">{L("Chi phí ẩn", "Hidden")}</th>
            <th className="text-right">{L("Phút/lượt", "Min/trip")}</th>
            {!full && <th />}
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.area} className="border-t-[1.5px]" style={{ borderColor: INK, background: picked === a.area ? "#FFF0EB" : undefined }} data-testid="pku-area" data-area={a.area}>
              <td className="py-1"><span lang="zh-Hans" className="font-zh font-bold">{a.zh}</span></td>
              <td className="text-right">{yuan(a.rent)}</td>
              <td className="text-right">{yuan(a.fare)}</td>
              <td className="text-right">{yuan(a.hidden)}</td>
              <td className="text-right">{a.commute}</td>
              {!full && (
                <td className="pl-1 text-right">
                  <button type="button" onClick={() => { setPicked(a.area); setShown(true); }} aria-pressed={picked === a.area} className={cx(btn, "h-6 px-2 text-[10.5px]", picked === a.area ? "bg-[#37343A] text-white" : "bg-white")} data-testid="pku-area-pick">
                    <span lang="zh-Hans" className="font-zh">选这个</span>
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {full && (
        <label className="flex items-center gap-2 text-[11px]">
          <span className="shrink-0 font-bold">{L("Giá trị thời gian", "Time value")}</span>
          <input type="range" min={0} max={2} step={0.5} value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="flex-1 accent-[#F07A5E]" data-testid="pku-weight" />
          <span className="w-16 text-right">{yuan(TIME_VALUE * weight)}/h</span>
        </label>
      )}
      {full && !shown && (
        <button type="button" onClick={() => setShown(true)} className={cx(btn, "bg-white")} data-testid="pku-calc">
          <span lang="zh-Hans" className="font-zh">算总成本</span>
        </button>
      )}
      {shown && (
        <div className="space-y-1" data-testid="pku-ranking">
          {ranked.map((a, i) => (
            <div key={a.area} className="flex items-center gap-2 text-[11px]">
              <span className="w-4 text-right font-bold">{i + 1}</span>
              <span lang="zh-Hans" className="font-zh w-16 shrink-0">{a.zh}</span>
              <div className="h-3 flex-1 rounded-none border-[1.5px]" style={{ borderColor: INK }}>
                <div className="h-full" style={{ width: `${(cost(a) / max) * 100}%`, background: a.area === best.area ? CORAL : "#C9C2B6" }} />
              </div>
              <span className="w-14 text-right font-bold">{yuan(cost(a))}</span>
            </div>
          ))}
          <div className="text-[10.5px] text-charcoal/60">
            {L(`Tổng = tiền nhà + đi lại + chi phí ẩn + giờ đi lại × ${yuan(TIME_VALUE * weight)} (${SCHOOL_DAYS} ngày học).`, `Total = rent + fares + hidden costs + commute hours × ${yuan(TIME_VALUE * weight)} (${SCHOOL_DAYS} school days).`)}
            {!full && ` ${rows.map((a) => `${a.zh} ${hoursOf(a.commute)}h`).join(" · ")}`}
          </div>
        </div>
      )}
      {!full && picked && (right ? (
        <Note tone="ok" testid="pku-ok">{L("Đúng: tính cả thời gian thì căn gần đáng tiền hơn.", "Right: counting time, the closer one is better value.")}</Note>
      ) : (
        <Note tone="warn" testid="pku-hint">{L("Tiền nhà rẻ hơn, nhưng xem tổng chi phí.", "The rent is lower, but look at the total cost.")}</Note>
      ))}
      <div className="flex justify-end">
        <button
          type="button"
          disabled={!right}
          onClick={() => onConfirm({ zh: best.zh, byLang: { en: best.area, vi: best.area }, ids: (full ? ranked : [best]).map((a) => `area:${a.area}`), total: cost(best) })}
          className={go}
          data-testid="prop-confirm"
        >
          {full ? L("Gửi bảng xếp hạng", "Share the ranking") : L("Chọn khu này", "Go with this area")}
        </button>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ hints & answers */

/** Step-by-step hints and the worked answer for each 北大租房 widget (see PropHelpBar). */
export function pkuHelp(config: InteractivePropConfig): PropHelp {
  const mode = config.pku?.mode;
  switch (config.type) {
    case "beike_listing_browser": {
      const m = mode ?? "first";
      if (m === "scam") {
        const f = LISTINGS.find((l) => l.id === "fake_zgc")!;
        return {
          hints: [L("Giá rẻ bất thường so với khu xung quanh là dấu hiệu lừa đảo.", "A rent far below the area's normal price is a red flag."), L("Đòi đặt cọc trước khi xem nhà cũng là dấu hiệu. Đánh dấu tin đó.", "Asking for a deposit before a viewing is another. Flag that listing.")],
          answer: { zh: f.title.zh, byLang: { en: f.title.en, vi: f.title.vi }, ids: ["flag:fake_zgc"] },
        };
      }
      const pick = LISTINGS.find((l) => l.modes.includes(m) && (m === "first" ? okFirst(l) : m === "studio" ? l.kind === "单间" && l.line.includes("4号线") : true)) ?? LISTINGS[0];
      return {
        hints: [
          m === "studio" ? L("Tìm phòng 单间 (phòng riêng) gần tuyến 4号线.", "Look for a 单间 (private room) on Line 4 (4号线).") : L("Tìm phòng dưới 4.000 tệ và đi bộ tới ga ≤ 10 phút.", "Look for a room under ¥4,000 within a 10-minute walk of the metro."),
          L(`Ví dụ: ${pick.title.zh}. Chạm vào tin đó rồi xác nhận.`, `For example: ${pick.title.zh}. Tap it, then confirm.`),
        ],
        answer: { zh: pick.title.zh, byLang: { en: pick.title.en, vi: pick.title.vi }, ids: [pick.id], total: pick.rent },
      };
    }
    case "lease_contract_inspector": {
      const clauses = CLAUSES[mode === "terminate" ? "terminate" : "basic"];
      const bad = clauses.find((c) => c.unfair) ?? clauses[0];
      return {
        hints: [L("Mở từng điều khoản để đọc giải thích.", "Open each clause to read what it means."), L("Tìm điều khoản chỉ có lợi cho chủ nhà (甲方), bất công với bạn (乙方).", "Find the clause that only favours the landlord (甲方) against you (乙方)."), L(`Đó là điều “${bad.title.zh}”.`, `It's the “${bad.title.zh}” clause.`)],
        answer: { zh: bad.title.zh, byLang: { en: bad.title.en, vi: bad.title.vi }, ids: [`clause:${bad.id}`] },
      };
    }
    case "move_in_photo_checklist": {
      if (mode === "evidence") {
        const owed = DAMAGE_CLAIMS.filter((c) => !c.photo).reduce((s, c) => s + c.cost, 0);
        return {
          hints: [L("Hư hỏng nào bạn đã chụp lúc dọn vào thì trả lời bằng ảnh.", "For damage you photographed on move-in day, answer with the photo."), L("Hư hỏng không có ảnh thì thương lượng (nói chuyện).", "For damage with no photo, talk it through."), L(`Bạn chỉ phải trả ${owed} tệ.`, `You only owe ¥${owed}.`)],
          answer: { zh: `${owed}块`, byLang: { en: yuan(owed), vi: yuan(owed) }, ids: DAMAGE_CLAIMS.map((c) => `${c.photo ? "photo" : "talk"}:${c.id}`), total: owed },
        };
      }
      const shots = PHOTO_SPOTS.slice(0, 4);
      return {
        hints: [L("Chạm vào các điểm trên sơ đồ phòng để chụp.", "Tap the spots on the room plan to photograph them."), L("Chụp ít nhất 4 thứ: vết xước, vết sàn, vết tường, đồng hồ điện nước.", "Take at least 4: scratches, floor marks, the wall stain, the meters.")],
        answer: { zh: `${shots.length}张照片`, byLang: { en: `${shots.length} photos`, vi: `${shots.length} ảnh` }, ids: shots.map((s) => `photo:${s.id}`) },
      };
    }
    case "utility_bill_calculator":
      if (mode === "split")
        return {
          hints: [L("Chọn cách chia tiền nhà: theo diện tích phòng hoặc chia đều.", "Choose how to split the rent: by room size or equally."), L("Phòng to hơn trả nhiều hơn thì công bằng hơn: chọn 按面积.", "A bigger room paying more is fairer: pick 按面积 (by area).")],
          answer: { zh: "按面积分摊", byLang: { en: "split by room size", vi: "chia theo diện tích" }, ids: ["split:area"] },
        };
      return {
        hints: [L("Tự tính lại từng dòng: số lượng × đơn giá.", "Recompute each line yourself: quantity × unit price."), L("Chạm vào dòng có số tiền ghi trên hóa đơn không khớp.", "Tap the line whose billed amount doesn't match."), L("Đó là 供暖费 (phí sưởi).", "It's 供暖费 (the heating fee).")],
        answer: { zh: "供暖费", byLang: { en: "the heating fee", vi: "phí sưởi" }, ids: ["line:heat"], total: BILL_CORRECT_TOTAL },
      };
    case "haidian_neighborhood_matrix": {
      const full = mode === "full";
      const rows = full ? AREAS : AREAS.filter((a) => a.area === "Wudaokou" || a.area === "Huilongguan");
      const ranked = [...rows].sort((a, b) => monthlyCost(a, 1) - monthlyCost(b, 1));
      const best = ranked[0];
      return {
        hints: full
          ? [L("Bảng tính cả tiền nhà, đi lại, chi phí ẩn và thời gian.", "The table counts rent, fares, hidden costs and time."), L("Bấm nút xếp hạng để xem tổng chi phí, rồi gửi bảng.", "Tap the ranking button to see the total cost, then share it.")]
          : [L("Đừng chỉ nhìn tiền nhà: cộng cả tiền đi lại và thời gian.", "Don't look at the rent alone: add fares and commuting time."), L(`Tổng chi phí thấp hơn là ${best.zh}.`, `The lower total cost is ${best.zh}.`)],
        answer: { zh: best.zh, byLang: { en: best.area, vi: best.area }, ids: (full ? ranked : [best]).map((a) => `area:${a.area}`), total: monthlyCost(best, 1) },
      };
    }
    default:
      return { hints: [], answer: null };
  }
}

/** The housing widget for a PKU event, or null for other prop types. */
export function PkuRentalProp({ config, onConfirm }: { config: InteractivePropConfig; onConfirm: Done }) {
  switch (config.type) {
    case "beike_listing_browser":
      return <ListingBrowser config={config} onConfirm={onConfirm} />;
    case "lease_contract_inspector":
      return <LeaseInspector config={config} onConfirm={onConfirm} />;
    case "move_in_photo_checklist":
      return <PhotoChecklist config={config} onConfirm={onConfirm} />;
    case "utility_bill_calculator":
      return <BillCalculator config={config} onConfirm={onConfirm} />;
    case "haidian_neighborhood_matrix":
      return <NeighborhoodMatrix config={config} onConfirm={onConfirm} />;
    default:
      return null;
  }
}
