"use client";
import { useState, type ReactNode } from "react";
import { L } from "@/i18n/messages";
import { FARE_SETS, LOST_FORM, PICKUP_SETS, ROUTE_SETS, TICKET_STATIONS, type FareLine, type RouteOption } from "@/data/stories/metro/world";
import { toPinyin } from "@/data/story/author";
import { storyLabel, storyTr } from "@/lib/story/storyText";
import { speakWord } from "@/lib/services/speak-word";
import type { InteractivePropConfig, PropSelection } from "@/types/story";
import { cx } from "../ui/primitives";
import { AppSheet } from "./AppSheet";
import type { PropHelp } from "./propHelpTypes";

/*
 * 城市出行记 widgets, drawn as retro stationery over the stage: sharp corners, 1.5px ink borders,
 * 3px offset shadows; only the buttons are rounded. Every screen is an original drawing: the real
 * apps (DiDi, Amap, Alipay, WeChat) are named in the dialogue only, never imitated here.
 *
 *   metro_ticket_machine  自动售票机       pick a station, pay, take the single-journey ticket
 *   amap_route_planner    路线规划         compare metro / car / bus / walking and pick one
 *   didi_ride_app         叫车             pick a pickup point and a ride type, book
 *   didi_fare_dispute     行程费用明细     flag the questionable charge (and file the appeal)
 *   lost_found_form       失物招领登记表   item, colour, line, direction
 *
 * Each hands a PropSelection back, so the learner's spoken reply names what they picked.
 */

const INK = "#37343A";
const btn = "press inline-flex h-8 items-center justify-center gap-1 rounded-md border-[1.5px] border-charcoal px-2.5 text-[12px] font-bold shadow-[1.5px_1.5px_0_var(--ink-shadow)]";
const go = cx(btn, "bg-[#FF3737] text-white disabled:opacity-40");
const chip = (on: boolean) => cx(btn, "h-auto min-h-8 py-1", on ? "bg-charcoal text-white" : "bg-[#FFFDF9] text-charcoal");

type Tri = { zh: string; en: string; vi: string };
const sel = (t: Tri, ids: string[], extra?: Partial<PropSelection>): PropSelection => ({ zh: t.zh, byLang: { en: t.en, vi: t.vi }, ids, ...extra });
const tr = (t: Tri) => storyTr({ en: t.en, vi: t.vi }, t.zh) ?? undefined;

/** Hanzi with pinyin and the workspace translation underneath. */
function Word({ t, big }: { t: Tri; big?: boolean }) {
  const gloss = tr(t);
  return (
    <span className="flex flex-col items-start leading-tight">
      <span lang="zh-Hans" className={cx("font-zh font-bold", big ? "text-[14px]" : "text-[12.5px]")}>{t.zh}</span>
      <span className="text-[9.5px] font-normal opacity-70">{toPinyin(t.zh)}</span>
      {gloss && <span className="text-[9.5px] font-normal opacity-60">{gloss}</span>}
    </span>
  );
}

function Sheet({ id, title, tone = "#FF8383", prompt, children, footer }: { id: string; title: Tri; tone?: string; prompt: Record<string, string>; children: ReactNode; footer: ReactNode }) {
  return (
    <AppSheet testId={`prop-${id}`} title={title.zh} pinyin={toPinyin(title.zh)} sub={tr(title)} tone={tone} ink="#2E2A33" prompt={<>◆ {storyLabel(prompt)}</>} footer={footer}>
      {children}
    </AppSheet>
  );
}

/* ------------------------------------------------------------------ 自动售票机 */

export function MetroTicketMachine({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(s: PropSelection): void }) {
  const [station, setStation] = useState<number | null>(null);
  const [n, setN] = useState(1);
  const [paid, setPaid] = useState(false);
  const st = station != null ? TICKET_STATIONS[station] : null;
  return (
    <Sheet
      id="metro-ticket-machine"
      title={{ zh: "自动售票机", en: "ticket machine", vi: "máy bán vé tự động" }}
      tone="#FFC193"
      prompt={config.promptLabelByLang}
      footer={
        paid && st ? (
          <button type="button" className={go} data-testid="prop-confirm" onClick={() => onConfirm(sel(st, [st.zh], { total: st.fare * n }))}>
            {L("Lấy vé", "Take ticket")}
          </button>
        ) : (
          <button type="button" className={go} disabled={!st} data-testid="ticket-pay" onClick={() => { setPaid(true); void speakWord("请取票"); }}>
            {L("Quét mã thanh toán", "Scan to pay")} {st ? `¥${st.fare * n}` : ""}
          </button>
        )
      }
    >
      {/* An original line map: two lines crossing at People's Square. */}
      <svg viewBox="0 0 320 70" className="w-full border-[1.5px] border-charcoal bg-white" aria-hidden>
        <path d="M10 46 H310" stroke="#FF3737" strokeWidth={6} />
        <path d="M60 10 L160 46 L260 64" stroke="#8FB8DE" strokeWidth={6} fill="none" />
        {TICKET_STATIONS.map((s, i) => (
          <circle key={s.zh} cx={30 + i * 52} cy={46} r={station === i ? 8 : 5.5} fill={station === i ? "#FF3737" : "#FFFDF9"} stroke={INK} strokeWidth={2} />
        ))}
      </svg>
      <div className="grid grid-cols-2 gap-1.5">
        {TICKET_STATIONS.map((s, i) => (
          <button key={s.zh} type="button" className={chip(station === i)} aria-pressed={station === i} data-testid="ticket-station" onClick={() => { setStation(i); setPaid(false); void speakWord(s.zh); }}>
            <Word t={s} />
            <span className="ml-auto font-mono text-[11px]">{s.line}号线 · ¥{s.fare}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 text-[12px]">
        <span lang="zh-Hans" className="font-zh">张数</span>
        {[1, 2, 3].map((k) => (
          <button key={k} type="button" className={chip(n === k)} aria-pressed={n === k} onClick={() => { setN(k); setPaid(false); }}>{k}</button>
        ))}
      </div>
      {paid && st && (
        <div className="mx-auto w-48 border-[1.5px] border-dashed border-charcoal bg-[#FFF0EB] py-2 text-center" data-testid="ticket-printed">
          <div lang="zh-Hans" className="font-zh text-[11px]">单程票 · {n} 张</div>
          <div lang="zh-Hans" className="font-zh text-[15px] font-bold">→ {st.zh}</div>
          <div className="font-mono text-[11px]">¥{st.fare * n}</div>
        </div>
      )}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ 路线规划 */

function ModeIcon({ mode }: { mode: RouteOption["mode"] }) {
  const body =
    mode === "walk" ? (
      <path d="M14 4 a3 3 0 1 1 0.1 0 M12 10 l-3 7 M12 10 l4 4 l-2 7 M12 10 l-1 6 l-4 5" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    ) : mode === "didi" ? (
      <g stroke={INK} strokeWidth={2} fill="#FFC193"><path d="M3 16 l3 -7 h12 l3 7 v4 h-18z" /><circle cx={8} cy={20} r={2} fill={INK} /><circle cx={16} cy={20} r={2} fill={INK} /></g>
    ) : mode === "bus" ? (
      <g stroke={INK} strokeWidth={2} fill="#8FD0E8"><rect x={4} y={4} width={16} height={15} /><path d="M4 11 h16" /><circle cx={8} cy={21} r={1.6} fill={INK} /><circle cx={16} cy={21} r={1.6} fill={INK} /></g>
    ) : (
      <g stroke={INK} strokeWidth={2} fill="#FF8383"><rect x={5} y={3} width={14} height={16} rx={3} /><rect x={8} y={6} width={8} height={5} fill="#FFFDF9" /><path d="M8 19 l-3 3 M16 19 l3 3" /></g>
    );
  return <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden className="shrink-0">{body}</svg>;
}

export function AmapRoutePlanner({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(s: PropSelection): void }) {
  const set = ROUTE_SETS[String(config.contextData?.routes ?? "")] ?? Object.values(ROUTE_SETS)[0];
  const [pick, setPick] = useState<string | null>(null);
  const chosen = set.options.find((o) => o.id === pick);
  const fastest = Math.min(...set.options.map((o) => o.minutes));
  return (
    <Sheet
      id="amap-route-planner"
      title={{ zh: "路线规划", en: "route planner", vi: "lập lộ trình" }}
      tone="#8FD0E8"
      prompt={config.promptLabelByLang}
      footer={
        <button type="button" className={go} disabled={!chosen} data-testid="prop-confirm" onClick={() => chosen && onConfirm(sel(chosen, [chosen.id], { total: chosen.cost }))}>
          {L("Đi theo lộ trình này", "Go this way")}
        </button>
      }
    >
      <div className="flex items-center gap-2 border-[1.5px] border-charcoal bg-white px-2 py-1 text-[12px]">
        <span className="h-2.5 w-2.5 shrink-0 bg-[#4E9A45]" />
        <Word t={set.from} />
        <span className="px-1">→</span>
        <span className="h-2.5 w-2.5 shrink-0 bg-[#FF3737]" />
        <Word t={set.to} />
      </div>
      {set.options.map((o) => (
        <button key={o.id} type="button" className={cx("flex w-full items-start gap-2 border-[1.5px] border-charcoal p-1.5 text-left", pick === o.id ? "bg-[#FFF0EB] shadow-[3px_3px_0_#FF3737]" : "bg-[#FFFDF9]")} aria-pressed={pick === o.id} data-testid="route-option" data-mode={o.mode} onClick={() => { setPick(o.id); void speakWord(o.zh); }}>
          <ModeIcon mode={o.mode} />
          <Word t={o} big />
          <span className="ml-auto flex flex-col items-end gap-0.5">
            <span className="font-mono text-[13px] font-bold">{o.minutes} 分钟{o.minutes === fastest ? " ⚡" : ""}</span>
            <span className="font-mono text-[11px]">¥{o.cost}</span>
            {o.notes.map((n) => (
              <span key={n.zh} lang="zh-Hans" title={tr(n)} className={cx("font-zh text-[10px]", n.warn ? "font-bold text-[#FF3737]" : "text-charcoal/70")}>{n.warn ? "⚠ " : ""}{n.zh}</span>
            ))}
          </span>
        </button>
      ))}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ 叫车 */

const CROWD: Record<"low" | "mid" | "high", Tri> = {
  low: { zh: "人少", en: "quiet", vi: "vắng" },
  mid: { zh: "一般", en: "some people", vi: "bình thường" },
  high: { zh: "拥挤", en: "crowded", vi: "đông" },
};

export function DidiRideApp({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(s: PropSelection): void }) {
  const set = PICKUP_SETS[String(config.contextData?.pickups ?? "")] ?? Object.values(PICKUP_SETS)[0];
  const [pin, setPin] = useState<string | null>(null);
  const [fare, setFare] = useState(set.fares[0].id);
  const [booked, setBooked] = useState(false);
  const p = set.pins.find((x) => x.id === pin);
  const f = set.fares.find((x) => x.id === fare)!;
  return (
    <Sheet
      id="didi-ride-app"
      title={{ zh: "网约车 · 叫车", en: "ride-hailing", vi: "gọi xe" }}
      tone="#FFC193"
      prompt={config.promptLabelByLang}
      footer={
        booked && p ? (
          <button type="button" className={go} data-testid="prop-confirm" onClick={() => onConfirm(sel(p, [p.id, f.id], { total: f.price }))}>
            {L("Xong", "Done")}
          </button>
        ) : (
          <button type="button" className={go} disabled={!p} data-testid="ride-book" onClick={() => { setBooked(true); void speakWord("司机正在赶来"); }}>
            {L("Gọi xe", "Book")} · ¥{f.price}
          </button>
        )
      }
    >
      <div className="flex items-center gap-2 border-[1.5px] border-charcoal bg-white px-2 py-1 text-[12px]">
        <span lang="zh-Hans" className="font-zh text-charcoal/60">你要去哪儿</span>
        <span className="ml-auto"><Word t={set.destination} /></span>
      </div>
      {/* An original street map: blocks, one avenue, the pickup pins. */}
      <svg viewBox="0 0 320 110" className="w-full border-[1.5px] border-charcoal bg-[#F4EFE6]" aria-hidden>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={14 + i * 78} y={12} width={62} height={34} fill="#E5DED2" stroke="#CFC6B8" />)}
        {[0, 1, 2, 3].map((i) => <rect key={i} x={14 + i * 78} y={68} width={62} height={34} fill="#E5DED2" stroke="#CFC6B8" />)}
        <path d="M0 57 H320" stroke="#FFFDF9" strokeWidth={14} />
        <path d="M0 57 H320" stroke="#FFC193" strokeWidth={2} strokeDasharray="8 6" />
        {set.pins.map((x, i) => (
          <g key={x.id} transform={`translate(${60 + i * 100} ${pin === x.id ? 40 : 44})`}>
            <path d="M0 0 C-9 -12 -9 -24 0 -24 C9 -24 9 -12 0 0z" fill={pin === x.id ? "#FF3737" : "#FF8383"} stroke={INK} strokeWidth={1.75} />
            <text y={-12} textAnchor="middle" fontSize={10} fontWeight={700} fill="#FFFDF9">{i + 1}</text>
          </g>
        ))}
        {booked && <rect x={20} y={51} width={22} height={12} rx={3} fill="#FFFDF9" stroke={INK} strokeWidth={1.75} />}
      </svg>
      <div className="space-y-1">
        {set.pins.map((x, i) => (
          <button key={x.id} type="button" className={cx("flex w-full items-center gap-2 border-[1.5px] border-charcoal px-2 py-1 text-left", pin === x.id ? "bg-[#FFF0EB] shadow-[3px_3px_0_#FF3737]" : "bg-[#FFFDF9]")} aria-pressed={pin === x.id} data-testid="ride-pin" onClick={() => { setPin(x.id); setBooked(false); void speakWord(x.zh); }}>
            <span className="font-mono text-[11px] font-bold">{i + 1}</span>
            <Word t={x} />
            <span className="ml-auto flex flex-col items-end text-[10.5px]">
              <span className="font-mono">≈{x.wait} 分钟</span>
              <span lang="zh-Hans" title={tr(CROWD[x.crowd])} className={cx("font-zh", x.crowd === "high" && "font-bold text-[#FF3737]")}>{CROWD[x.crowd].zh}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="flex gap-1.5">
        {set.fares.map((x) => (
          <button key={x.id} type="button" className={chip(fare === x.id)} aria-pressed={fare === x.id} onClick={() => { setFare(x.id); setBooked(false); }}>
            <Word t={x} /> <span className="font-mono text-[11px]">¥{x.price}</span>
          </button>
        ))}
      </div>
      {booked && p && (
        <p lang="zh-Hans" className="border-[1.5px] border-dashed border-charcoal bg-[#FFF0EB] px-2 py-1 font-zh text-[12px]" data-testid="ride-booked">
          ✓ 已叫车 · {p.zh}上车 · 司机正在赶来
        </p>
      )}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ 行程费用明细 */

const said = (l: FareLine): Tri => l.say ?? l;

export function DidiFareDispute({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(s: PropSelection): void }) {
  const set = FARE_SETS[String(config.contextData?.fares ?? "")] ?? Object.values(FARE_SETS)[0];
  const appeal = Boolean(config.contextData?.appeal);
  const [flags, setFlags] = useState<number[]>([]);
  const [shot, setShot] = useState(false);
  const total = set.lines.reduce((s, l) => s + l.amount, 0);
  const flagged = set.lines.filter((_, i) => flags.includes(i));
  const ready = flagged.length > 0 && (!appeal || shot);
  const join = (k: "zh" | "en" | "vi") => flagged.map((l) => said(l)[k]).join(k === "zh" ? "和" : k === "en" ? " and " : " và ");
  return (
    <Sheet
      id="didi-fare-dispute"
      title={{ zh: "行程费用明细", en: "fare breakdown", vi: "chi tiết cước" }}
      tone="#FF8383"
      prompt={config.promptLabelByLang}
      footer={
        <button type="button" className={go} disabled={!ready} data-testid="prop-confirm" onClick={() => onConfirm(sel({ zh: join("zh"), en: join("en"), vi: join("vi") }, flags.map(String), { total: flagged.reduce((s, l) => s + l.amount, 0) }))}>
          {appeal ? L("Gửi khiếu nại", "Submit appeal") : L("Đánh dấu khoản này", "Flag this charge")}
        </button>
      }
    >
      <div className="border-[1.5px] border-charcoal bg-white font-mono text-[12px]">
        {set.lines.map((l, i) => (
          <label key={l.zh} className={cx("flex items-center gap-2 border-b border-dashed border-charcoal/30 px-2 py-1 last:border-b-0", flags.includes(i) && "bg-[#FFF0EB]")} data-testid="fare-line" data-disputable={l.disputable || undefined}>
            <input
              type="checkbox"
              className="h-4 w-4 accent-[#FF3737]"
              disabled={!l.disputable}
              checked={flags.includes(i)}
              onChange={(e) => {
                setFlags((f) => (e.target.checked ? [...f, i] : f.filter((x) => x !== i)));
                if (e.target.checked) void speakWord(said(l).zh);
              }}
              aria-label={l.zh}
            />
            <Word t={l} />
            <span className="ml-auto font-bold">¥{l.amount}</span>
          </label>
        ))}
        <div className="flex items-center justify-between border-t-[1.5px] border-charcoal px-2 py-1">
          <span lang="zh-Hans" className="font-zh">预估 ¥{set.estimate}</span>
          <span lang="zh-Hans" className={cx("font-zh font-bold", total > set.estimate && "text-[#FF3737]")}>实付 ¥{total}</span>
        </div>
      </div>
      {set.note && (
        <p lang="zh-Hans" title={tr(set.note)} className="border-[1.5px] border-charcoal bg-[#FFF0EB] px-2 py-1 font-zh text-[11.5px]">📋 {set.note.zh}<span className="block text-[10px] text-charcoal/60">{tr(set.note)}</span></p>
      )}
      {appeal && (
        <button type="button" className={chip(shot)} aria-pressed={shot} data-testid="fare-screenshot" onClick={() => setShot((v) => !v)}>
          <Word t={{ zh: "上传截图", en: "attach a screenshot", vi: "tải ảnh chụp màn hình" }} /> {shot ? "✓" : "+"}
        </button>
      )}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ 失物招领登记表 */

const MEASURE: Record<string, Tri> = { phone: { zh: "一部", en: "a", vi: "một chiếc" }, umbrella: { zh: "一把", en: "a", vi: "một chiếc" }, bag: { zh: "一个", en: "a", vi: "một chiếc" } };

export function LostFoundForm({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(s: PropSelection): void }) {
  const [item, setItem] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [line, setLine] = useState<string>(String(config.contextData?.line ?? LOST_FORM.lines[0].id));
  const [dir, setDir] = useState<string>(LOST_FORM.directions[0].id);
  const it = LOST_FORM.items.find((x) => x.id === item);
  const co = LOST_FORM.colors.find((x) => x.id === color);
  const ln = LOST_FORM.lines.find((x) => x.id === line)!;
  const di = LOST_FORM.directions.find((x) => x.id === dir)!;
  const row = (label: Tri, body: ReactNode) => (
    <div className="flex items-start gap-2 border-b border-dashed border-charcoal/30 pb-1.5">
      <span className="w-16 shrink-0"><Word t={label} /></span>
      <div className="flex flex-wrap gap-1">{body}</div>
    </div>
  );
  return (
    <Sheet
      id="lost-found-form"
      title={{ zh: "失物招领登记表", en: "lost-property form", vi: "phiếu báo mất đồ" }}
      tone="#FFC193"
      prompt={config.promptLabelByLang}
      footer={
        <button
          type="button"
          className={go}
          disabled={!it || !co}
          data-testid="prop-confirm"
          onClick={() => it && co && onConfirm(sel({ zh: `${MEASURE[it.id].zh}${co.zh}的${it.zh}`, en: `${MEASURE[it.id].en} ${co.en} ${it.en}`, vi: `${MEASURE[it.id].vi} ${it.vi} ${co.vi}` }, [it.id, co.id, ln.id, di.id]))}
        >
          {L("Nộp phiếu", "Submit form")}
        </button>
      }
    >
      {row({ zh: "物品", en: "item", vi: "đồ vật" }, LOST_FORM.items.map((x) => <button key={x.id} type="button" className={chip(item === x.id)} aria-pressed={item === x.id} data-testid="lost-item" onClick={() => { setItem(x.id); void speakWord(x.zh); }}><Word t={x} /></button>))}
      {row({ zh: "颜色", en: "colour", vi: "màu" }, LOST_FORM.colors.map((x) => <button key={x.id} type="button" className={chip(color === x.id)} aria-pressed={color === x.id} data-testid="lost-color" onClick={() => { setColor(x.id); void speakWord(x.zh); }}><Word t={x} /></button>))}
      {row({ zh: "线路", en: "line", vi: "tuyến" }, LOST_FORM.lines.map((x) => <button key={x.id} type="button" className={chip(line === x.id)} aria-pressed={line === x.id} onClick={() => setLine(x.id)}><Word t={x} /></button>))}
      {row({ zh: "方向", en: "direction", vi: "hướng" }, LOST_FORM.directions.map((x) => <button key={x.id} type="button" className={chip(dir === x.id)} aria-pressed={dir === x.id} onClick={() => setDir(x.id)}><Word t={x} /></button>))}
      {it && co && (
        <p lang="zh-Hans" className="border-[1.5px] border-dashed border-charcoal bg-[#FFF0EB] px-2 py-1 font-zh text-[12px]" data-testid="lost-summary">
          {MEASURE[it.id].zh}{co.zh}的{it.zh} · {ln.zh}{di.zh}
        </p>
      )}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ hints & answers */

/** Step-by-step hints and the worked answer for each 城市出行 widget (see PropHelpBar). */
export function mobilityHelp(config: InteractivePropConfig): PropHelp {
  switch (config.type) {
    case "metro_ticket_machine": {
      const st = TICKET_STATIONS[0];
      return {
        hints: [L("Chạm ga bạn muốn đến trên bản đồ tuyến.", "Tap the station you're going to on the line map."), L("Chọn số vé, bấm trả tiền, rồi lấy vé và bấm Xong.", "Choose how many tickets, pay, then take the ticket and tap Done.")],
        answer: sel(st, [st.zh], { total: st.fare }),
      };
    }
    case "amap_route_planner": {
      const set = ROUTE_SETS[String(config.contextData?.routes ?? "")] ?? Object.values(ROUTE_SETS)[0];
      const best = [...set.options].sort((a, b) => a.minutes - b.minutes)[0];
      return {
        hints: [L("So thời gian (phút) và giá của từng lộ trình; xem cả ghi chú như kẹt xe.", "Compare the minutes and the cost of each route; read the notes such as traffic jams."), L(`Nhanh nhất là ${best.zh} (${best.minutes} phút). Chọn rồi bấm đi.`, `The fastest is ${best.zh} (${best.minutes} min). Pick it, then go.`)],
        answer: sel(best, [best.id], { total: best.cost }),
      };
    }
    case "didi_ride_app": {
      const set = PICKUP_SETS[String(config.contextData?.pickups ?? "")] ?? Object.values(PICKUP_SETS)[0];
      const pin = [...set.pins].sort((a, b) => a.wait - b.wait)[0];
      const f = set.fares[0];
      return {
        hints: [L("Chọn điểm đón ít người và chờ ít phút nhất.", "Pick the pickup point with the shortest wait and smallest crowd."), L("Chọn loại xe, bấm đặt xe, rồi bấm Xong.", "Choose the ride type, book it, then tap Done.")],
        answer: sel(pin, [pin.id, f.id], { total: f.price }),
      };
    }
    case "didi_fare_dispute": {
      const set = FARE_SETS[String(config.contextData?.fares ?? "")] ?? Object.values(FARE_SETS)[0];
      const appeal = Boolean(config.contextData?.appeal);
      const idx = set.lines.map((l, i) => (l.disputable ? i : -1)).filter((i) => i >= 0);
      const lines = idx.map((i) => set.lines[i]);
      const join = (k: "zh" | "en" | "vi") => lines.map((l) => said(l)[k]).join(k === "zh" ? "和" : k === "en" ? " and " : " và ");
      return {
        hints: [
          L(`Cước dự kiến là ¥${set.estimate}. So từng khoản với chuyến đi thật.`, `The estimate was ¥${set.estimate}. Check each charge against the real trip.`),
          L(`Đánh dấu khoản không nên có: ${lines.map((l) => l.zh).join("、")}.`, `Flag the charge that shouldn't be there: ${lines.map((l) => l.zh).join("、")}.`),
          ...(appeal ? [L("Đính kèm ảnh chụp màn hình rồi gửi khiếu nại.", "Attach the screenshot, then submit the appeal.")] : []),
        ],
        answer: sel({ zh: join("zh"), en: join("en"), vi: join("vi") }, idx.map(String), { total: lines.reduce((s, l) => s + l.amount, 0) }),
      };
    }
    case "lost_found_form": {
      const it = LOST_FORM.items[0];
      const co = LOST_FORM.colors[0];
      const ln = LOST_FORM.lines.find((x) => x.id === config.contextData?.line) ?? LOST_FORM.lines[0];
      const di = LOST_FORM.directions[0];
      return {
        hints: [L("Chọn món đồ bị mất và màu của nó.", "Pick the lost item and its colour."), L("Tuyến và hướng đã điền sẵn; kiểm tra rồi nộp phiếu.", "The line and direction are filled in; check them, then submit the form.")],
        answer: sel({ zh: `${MEASURE[it.id].zh}${co.zh}的${it.zh}`, en: `${MEASURE[it.id].en} ${co.en} ${it.en}`, vi: `${MEASURE[it.id].vi} ${it.vi} ${co.vi}` }, [it.id, co.id, ln.id, di.id]),
      };
    }
    default:
      return { hints: [], answer: null };
  }
}

/** The 城市出行记 widget for a prop type, or null for any other type. */
export function MobilityProp({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(s: PropSelection): void }) {
  switch (config.type) {
    case "metro_ticket_machine":
      return <MetroTicketMachine config={config} onConfirm={onConfirm} />;
    case "amap_route_planner":
      return <AmapRoutePlanner config={config} onConfirm={onConfirm} />;
    case "didi_ride_app":
      return <DidiRideApp config={config} onConfirm={onConfirm} />;
    case "didi_fare_dispute":
      return <DidiFareDispute config={config} onConfirm={onConfirm} />;
    case "lost_found_form":
      return <LostFoundForm config={config} onConfirm={onConfirm} />;
    default:
      return null;
  }
}
