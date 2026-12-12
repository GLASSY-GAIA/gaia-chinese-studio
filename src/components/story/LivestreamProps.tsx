"use client";
import { useEffect, useState, type ReactNode } from "react";
import { L } from "@/i18n/messages";
import {
  BUNDLE,
  COMPARE_SETS,
  COUPONS,
  DOUBLE11_ITEMS,
  EVIDENCE,
  GUIDE_CRITERIA,
  LIVE_COMMENTS,
  LIVE_PRODUCTS,
  manjianTotal,
  PARCELS,
  PRESALE,
  type CompareSet,
  type LiveProduct,
} from "@/data/stories/livestream/world";
import { speakWord } from "@/lib/services/speak-word";
import { storyLabel } from "@/lib/story/storyText";
import type { InteractivePropConfig, LivestreamPropGoal, PropSelection } from "@/types/story";
import { cx } from "../ui/primitives";
import { gloss } from "./Gloss";
import { AppSheet } from "./AppSheet";

/*
 * 中国直播间购物记: six in-scene e-commerce widgets. Each returns a PropSelection so what the learner
 * then says really contains their choice ({dish} = the phrase, {total} = the number):
 *
 *   douyin_livestream_room     post a 公屏 question, or pick colour / size / qty and pay
 *   courier_station_pickup     match pickup codes to shelves, open the parcels, photograph damage
 *   double11_manjian_calculator  fill the cart for the 满减 threshold, or test a bundle
 *   platform_spec_comparator   final price, shop reliability, price history, specs, a fair sheet
 *   presale_deposit_timeline   定金 → 尾款 → 发货, and the rules that bite
 *   evidence_dispute_builder   facts the seller (or the platform) needs; feelings left out
 *
 * Shops, prices, parcels and reviews are simulated teaching data; real platform names appear only as
 * the place a price is listed. Colours follow the story palette (brand-strong #FF3737).
 */

const TONE = "#FF3737";
const btn = "press inline-flex h-8 items-center justify-center gap-1 rounded-md border-[1.5px] border-charcoal px-2.5 text-[12px] font-bold shadow-[1.5px_1.5px_0_var(--ink-shadow)] disabled:opacity-40";
const card = "border-[1.5px] border-charcoal/30 bg-paper px-2 py-1.5";
const money = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
const ZH_NUM = ["零", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十"];
const DIGIT = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
/** A code read digit by digit, the way people read 取件码 aloud: 6-2-3018 → 六二三零一八. */
export const codeZh = (code: string) => code.replace(/\D/g, "").split("").map((d) => DIGIT[Number(d)]).join("");
const sel = (zh: string, en: string, vi: string, ids: string[], extra: Partial<PropSelection> = {}): PropSelection => ({ zh, byLang: { en, vi }, ids, ...extra });

function Shell({ title, sub, testId, children, wide, icon }: { title: string; sub: string; testId: string; children: ReactNode; wide?: boolean; icon?: string }) {
  return (
    <AppSheet testId={testId} title={title} prompt={<>◆ {sub}</>} tone={TONE} icon={icon} wide={wide}>
      {children}
    </AppSheet>
  );
}

function Confirm({ ok, hint, onClick, label }: { ok: boolean; hint: string; onClick(): void; label?: string }) {
  return (
    <div className="flex items-center gap-2 border-t-[1.5px] border-dashed border-charcoal/40 pt-2">
      <span className={cx("min-w-0 flex-1 text-[11.5px] leading-snug", ok ? "text-[#2F7F5A]" : "text-charcoal/65")} data-testid="prop-goal-hint">
        {ok ? "✓ " : "◆ "}
        {hint}
      </span>
      <button type="button" disabled={!ok} onClick={onClick} data-testid="prop-confirm" className={cx(btn, "bg-accent text-on-accent")} {...gloss("确认", { en: "Confirm", vi: "Xác nhận" }, { lookup: false })}>
        {label ?? L("Xong", "Done")}
      </button>
    </div>
  );
}

const Zh = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span lang="zh-Hans" className={cx("font-zh", className)}>
    {children}
  </span>
);

/* ------------------------------------------------------------------ 抖音直播间 */

const SHORT: Record<string, string> = { cups: "茶杯", basket: "洗衣篮", lamp69: "台灯" };
const SHORT_EN: Record<string, [string, string]> = { cups: ["tea cups", "tách trà"], basket: ["laundry basket", "giỏ đồ giặt"], lamp69: ["desk lamp", "đèn bàn"] };

/** What the learner says they bought: "一套粉色的茶杯", "白色的大号洗衣篮". */
export function buySelection(p: LiveProduct, color: number, size: number, qty: number): PropSelection {
  const c = p.colors[color];
  const s = p.sizes?.[size];
  const [en, vi] = SHORT_EN[p.id] ?? [p.en, p.vi];
  if (s) return sel(`${c.zh}的${s.zh}${SHORT[p.id] ?? p.zh}`, `a ${s.en} ${c.en} ${en}`, `${vi} ${s.vi} màu ${c.vi}`, [p.id, c.zh, s.zh, `x${qty}`], { total: +(p.price * qty).toFixed(1) });
  return sel(`${ZH_NUM[qty] ?? qty}${p.unit}${c.zh}的${SHORT[p.id] ?? p.zh}`, `${qty === 1 ? "a set of" : qty} ${c.en} ${en}`, `${qty} ${vi} màu ${c.vi}`, [p.id, c.zh, `x${qty}`], { total: +(p.price * qty).toFixed(1) });
}

export function buyMatches(goal: LivestreamPropGoal | undefined, p: LiveProduct, color: number, size: number, qty: number): boolean {
  if (goal?.color && p.colors[color]?.zh !== goal.color) return false;
  if (goal?.qty != null && qty !== goal.qty) return false;
  // Two people share the basket: the large one.
  if (p.sizes && p.sizes[size]?.zh !== "大号") return false;
  return true;
}

function useCountdown(from: number) {
  const [t, setT] = useState(from);
  useEffect(() => {
    const id = setInterval(() => setT((v) => (v > 0 ? v - 1 : from)), 1000);
    return () => clearInterval(id);
  }, [from]);
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}

export function DouyinLivestreamRoom({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const goal = config.livestream;
  const p = LIVE_PRODUCTS.find((x) => x.id === goal?.product) ?? LIVE_PRODUCTS[0];
  const ask = goal?.mode === "ask";
  const [q, setQ] = useState<number | null>(null);
  const [color, setColor] = useState(-1);
  const [size, setSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [paid, setPaid] = useState(false);
  const clock = useCountdown(299);
  const buy = color >= 0 ? buySelection(p, color, size, qty) : null;
  const ok = ask ? q != null : Boolean(buy && paid && buyMatches(goal, p, color, size, qty));
  const comments = [...LIVE_COMMENTS, ...(q != null ? [`我：${p.ask[q].zh}`] : [])].slice(-6);
  return (
    <Shell title="家居好物直播间" sub={storyLabel(config.promptLabelByLang)} testId="prop-livestream-room" icon="🔴" wide>
      <div className="flex items-center gap-2 text-[11px] font-bold">
        <span className="bg-[#FF3737] px-1.5 py-0.5 text-white" {...gloss("直播中", { en: "live now", vi: "đang phát trực tiếp" })}>● 直播中</span>
        <span className="text-charcoal/60">👀 3.2万</span>
        <span className="ml-auto font-mono text-[#B3261E]" data-testid="live-countdown" {...gloss("倒计时", { en: "countdown", vi: "đếm ngược" })}>⏱ {clock}</span>
      </div>
      <div className={cx(card, "flex items-center gap-2 bg-[#FFF0EB]")} data-testid="live-product">
        <span className="grid h-12 w-12 shrink-0 place-items-center border-[1.5px] border-charcoal bg-white text-[22px]">{p.id === "cups" ? "🍵" : p.id === "basket" ? "🧺" : "💡"}</span>
        <div className="min-w-0 flex-1">
          <Zh className="block text-[13.5px] font-bold">{p.zh}</Zh>
          <span className="text-[10.5px] text-charcoal/60">{storyLabel({ en: p.en, vi: p.vi })}</span>
        </div>
        <div className="text-right">
          <div className="font-mono text-[11px] text-charcoal/50 line-through" {...gloss("原价", { en: "'original' price", vi: "giá gốc" })}>原价 ¥{p.was}</div>
          <div className="font-mono text-[17px] font-black text-[#FF3737]" {...gloss("直播间专属价", { en: "livestream-only price", vi: "giá riêng phòng live" })}>¥{money(p.price)}</div>
        </div>
      </div>
      <ul className="max-h-24 space-y-0.5 overflow-y-auto border-[1.5px] border-charcoal/20 bg-[#2B2226] px-2 py-1 text-[11.5px] text-white" data-testid="live-comments" {...gloss("公屏", { en: "public comment screen", vi: "màn hình bình luận" })}>
        {comments.map((c, i) => (
          <li key={`${c}-${i}`}>
            <Zh className={c.startsWith("我：") ? "font-bold text-[#FFC193]" : "text-white/85"}>{c}</Zh>
          </li>
        ))}
      </ul>
      {ask ? (
        <>
          <div className="text-[11px] font-bold text-charcoal/70">{L("Gửi câu hỏi lên 公屏", "Post a question on the 公屏")}</div>
          <div className="flex flex-col gap-1">
            {p.ask.map((a, i) => (
              <button key={a.zh} type="button" aria-pressed={q === i} onClick={() => { setQ(i); void speakWord(a.zh); }} className={cx(btn, "h-auto justify-start py-1 text-left", q === i ? "bg-[#FFC193]" : "bg-paper")} data-testid={`live-ask-${i}`} {...gloss(a.zh, { en: a.en, vi: a.vi })}>
                <Zh className="text-[12.5px]">💬 {a.zh}</Zh>
              </button>
            ))}
          </div>
          {q != null && (
            <p className="border-l-4 border-[#FF3737] bg-[#FFF0EB] px-2 py-1 text-[12px]" data-testid="host-answer">
              <Zh>主播：{p.ask[q].answer}</Zh>
            </p>
          )}
          <Confirm ok={ok} hint={ok ? L("Đã gửi. Giờ nói câu hỏi với chủ live.", "Posted. Now ask the host out loud.") : L("Chọn một câu hỏi.", "Pick a question.")} onClick={() => q != null && onConfirm(sel(p.ask[q].zh, p.ask[q].en, p.ask[q].vi, [p.id, `ask:${q}`]))} />
        </>
      ) : (
        <>
          <div className="text-[11px] font-bold text-charcoal/70">{L("Màu 颜色", "Colour 颜色")}</div>
          <div className="flex flex-wrap gap-1">
            {p.colors.map((c, i) => (
              <button key={c.zh} type="button" aria-pressed={color === i} onClick={() => { setColor(i); setPaid(false); void speakWord(c.zh); }} className={cx(btn, color === i ? "ring-2 ring-[#FF3737]" : "")} style={{ background: c.hex }} data-testid={`live-color-${i}`} {...gloss(c.zh, { en: c.en, vi: c.vi })}>
                <Zh>{c.zh}</Zh>
              </button>
            ))}
          </div>
          {p.sizes && (
            <>
              <div className="text-[11px] font-bold text-charcoal/70">{L("Cỡ 尺寸", "Size 尺寸")}</div>
              <div className="flex gap-1">
                {p.sizes.map((s, i) => (
                  <button key={s.zh} type="button" aria-pressed={size === i} onClick={() => { setSize(i); setPaid(false); void speakWord(s.zh); }} className={cx(btn, size === i ? "bg-[#FFC193]" : "bg-paper")} data-testid={`live-size-${i}`} {...gloss(s.zh, { en: s.en, vi: s.vi })}>
                    <Zh>{s.zh}</Zh>
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-charcoal/70">{L("Số lượng 数量", "Qty 数量")}</span>
            <button type="button" className={cx(btn, "h-7 w-7 bg-paper px-0")} onClick={() => { setQty((v) => Math.max(1, v - 1)); setPaid(false); }} aria-label="−" {...gloss("减", { en: "fewer", vi: "bớt" }, { lookup: false })}>−</button>
            <span className="w-6 text-center font-mono text-[13px]" data-testid="live-qty">{qty}</span>
            <button type="button" className={cx(btn, "h-7 w-7 bg-paper px-0")} onClick={() => { setQty((v) => Math.min(5, v + 1)); setPaid(false); }} aria-label="+" {...gloss("加", { en: "more", vi: "thêm" }, { lookup: false })}>+</button>
            <Zh className="text-[11px] text-charcoal/60">（{p.unit}）</Zh>
          </div>
          <div className={cx(card, "text-[11.5px]")} data-testid="live-address" {...gloss("收货地址", { en: "delivery address", vi: "địa chỉ nhận hàng" })}>
            📍 <Zh>收货地址：四川省成都市 · 小区快递驿站代收</Zh>
          </div>
          <div className="flex items-center gap-2">
            <Zh className="min-w-0 flex-1 truncate text-[12.5px] font-bold">{buy?.zh ?? "—"}</Zh>
            <span className="font-mono text-[14px] font-bold">¥{money(buy?.total ?? 0)}</span>
            <button type="button" disabled={!buy} onClick={() => { setPaid(true); void speakWord("下单"); }} className={cx(btn, paid ? "bg-[#2F7F5A] text-white" : "bg-[#FF3737] text-white")} data-testid="live-pay" {...gloss("立即购买", { en: "buy now", vi: "mua ngay" })}>
              🛒 <Zh>{paid ? "已下单" : "立即购买"}</Zh>
            </button>
          </div>
          <Confirm
            ok={ok}
            hint={ok ? L("Đặt xong. Giờ nói với 小王 bạn đã mua gì.", "Ordered. Now tell 小王 what you bought.") : buy && paid ? L("Chưa đúng yêu cầu: xem lại màu, cỡ, số lượng.", "Not quite: check colour, size and quantity.") : storyLabel(config.promptLabelByLang)}
            onClick={() => buy && onConfirm(buy)}
          />
        </>
      )}
    </Shell>
  );
}

/* ------------------------------------------------------------------ 快递驿站 */

export function pickupSelection(ids: string[]): PropSelection {
  const ps = ids.map((id) => PARCELS.find((x) => x.id === id)!).filter(Boolean);
  const codes = ps.map((x) => codeZh(x.code));
  return sel(codes.join("和"), ps.map((x) => x.code).join(" and "), ps.map((x) => x.code).join(" và "), ps.map((x) => x.id), { pickup: ps.map((x) => x.code).join(", ") });
}

const DAMAGE_SHOTS = [
  { id: "crack", zh: "外壳的裂缝", en: "the crack in the casing", vi: "vết nứt trên vỏ", need: true },
  { id: "box", zh: "压坏的包装", en: "the crushed packaging", vi: "bao bì bị móp", need: true },
  { id: "selfie", zh: "自拍", en: "a selfie", vi: "ảnh tự sướng", need: false },
] as const;

export function damageSelection(): PropSelection {
  return sel("外壳的裂缝和压坏的包装", "the crack in the casing and the crushed packaging", "vết nứt trên vỏ và bao bì bị móp", ["crack", "box"]);
}

export function CourierStationPickup({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const goal = config.livestream;
  const want = goal?.parcels ?? ["cups"];
  const damaged = goal?.mode === "damaged";
  const [found, setFound] = useState<string[]>([]);
  const [open, setOpen] = useState<string[]>([]);
  const [shots, setShots] = useState<string[]>([]);
  const [miss, setMiss] = useState<string | null>(null);
  const shelves = ["6-1", "6-2", "6-3", "8-1", "8-2", "8-3"];
  const tap = (slot: string) => {
    const hit = PARCELS.find((x) => want.includes(x.id) && x.code.startsWith(slot) && !found.includes(x.id));
    if (hit) {
      setFound((v) => [...v, hit.id]);
      setMiss(null);
      void speakWord("找到了");
    } else setMiss(slot);
  };
  const allFound = want.every((id) => found.includes(id));
  const allOpen = want.every((id) => open.includes(id));
  const shotsOk = DAMAGE_SHOTS.every((s) => s.need === shots.includes(s.id));
  const ok = allFound && allOpen && (!damaged || shotsOk);
  return (
    <Shell title="小区快递驿站 · 取件" sub={storyLabel(config.promptLabelByLang)} testId="prop-courier-pickup" icon="📦" wide>
      <div className={cx(card, "bg-[#FFF0EB]")} data-testid="pickup-codes" {...gloss("取件码", { en: "pickup code (shelf-row-number)", vi: "mã nhận hàng (kệ-tầng-số)" })}>
        <div className="text-[11px] font-bold text-charcoal/70">📱 <Zh>取件码</Zh></div>
        {want.map((id) => {
          const x = PARCELS.find((pp) => pp.id === id)!;
          return (
            <div key={id} className="flex items-baseline gap-2">
              <span className="font-mono text-[16px] font-black tracking-wider">{x.code}</span>
              <Zh className="text-[11.5px] text-charcoal/60">{x.zh} · {x.shelf}</Zh>
              {found.includes(id) && <span className="text-[#2F7F5A]">✓</span>}
            </div>
          );
        })}
      </div>
      <div className="text-[11px] font-bold text-charcoal/70">{L("Chạm vào đúng kệ-tầng 货架", "Tap the right shelf-row 货架")}</div>
      <div className="grid grid-cols-3 gap-1" data-testid="pickup-shelves">
        {shelves.map((s) => (
          <button key={s} type="button" onClick={() => tap(s)} className={cx(btn, "h-9 font-mono", miss === s ? "bg-[#FDE8E4]" : "bg-paper")} data-testid={`shelf-${s}`} {...gloss("货架", { en: `shelf ${s.split("-")[0]}, row ${s.split("-")[1]}`, vi: `kệ ${s.split("-")[0]}, tầng ${s.split("-")[1]}` })}>
            {s.split("-")[0]}号架 · {s.split("-")[1]}层
          </button>
        ))}
      </div>
      {miss && <p className="text-[11px] text-[#B3261E]">{L("Không có bưu kiện của bạn ở đây. Đọc lại mã.", "None of yours here. Read the code again.")}</p>}
      {allFound && (
        <div className="flex flex-wrap gap-1">
          {want.map((id) => {
            const x = PARCELS.find((pp) => pp.id === id)!;
            const on = open.includes(id);
            return (
              <button key={id} type="button" onClick={() => setOpen((v) => (v.includes(id) ? v : [...v, id]))} className={cx(btn, "h-auto py-1", on ? (x.damaged ? "bg-[#FDE8E4]" : "bg-[#E3F2E7]") : "bg-paper")} data-testid={`open-${id}`} {...gloss("开箱", { en: "open the box", vi: "mở hộp" })}>
                <Zh>{on ? `📭 ${x.contents}` : `📦 打开${x.zh}`}</Zh>
              </button>
            );
          })}
        </div>
      )}
      {damaged && allOpen && (
        <>
          <div className="text-[11px] font-bold text-charcoal/70">{L("Chụp làm bằng chứng 拍照留证", "Photograph as evidence 拍照留证")}</div>
          <div className="flex flex-wrap gap-1">
            {DAMAGE_SHOTS.map((s) => (
              <button key={s.id} type="button" aria-pressed={shots.includes(s.id)} onClick={() => setShots((v) => (v.includes(s.id) ? v.filter((x) => x !== s.id) : [...v, s.id]))} className={cx(btn, shots.includes(s.id) ? "bg-[#FFC193]" : "bg-paper")} data-testid={`shot-${s.id}`} {...gloss(s.zh, { en: s.en, vi: s.vi })}>
                📷 <Zh>{s.zh}</Zh>
              </button>
            ))}
          </div>
        </>
      )}
      <Confirm
        ok={ok}
        hint={ok ? (damaged ? L("Đủ bằng chứng. Giờ nói với 小王.", "Evidence saved. Now tell 小王.") : L("Lấy đủ rồi. Giờ đọc mã cho 小王.", "All collected. Now read the codes to 小王.")) : !allFound ? L("Tìm từng mã trên kệ.", "Find each code on the shelves.") : !allOpen ? L("Mở từng bưu kiện ra kiểm tra.", "Open each parcel to check it.") : L("Chụp vết nứt và bao bì, không cần ảnh tự sướng.", "Shoot the crack and the box; no selfie needed.")}
        onClick={() => onConfirm(damaged ? damageSelection() : pickupSelection(want))}
      />
    </Shell>
  );
}

/* ------------------------------------------------------------------ 双十一 满减 */

const NEEDED = DOUBLE11_ITEMS.filter((i) => i.needed).map((i) => i.id);
const zhMoney = (n: number): string => {
  // 232 → 二百三十二, 302 → 三百零二, 128 → 一百二十八
  if (n < 100) return n < 10 ? DIGIT[n] : `${n >= 20 ? DIGIT[Math.floor(n / 10)] : ""}十${n % 10 ? DIGIT[n % 10] : ""}`;
  const h = Math.floor(n / 100);
  const r = n % 100;
  const head = `${h === 2 ? "二" : DIGIT[h]}百`;
  if (!r) return head;
  if (r < 10) return `${head}零${DIGIT[r]}`;
  return `${head}${DIGIT[Math.floor(r / 10)]}十${r % 10 ? DIGIT[r % 10] : ""}`;
};

export function thresholdSelection(ids: string[], claimed: string[]): PropSelection {
  const { total } = manjianTotal(ids, claimed);
  const n = ids.length;
  return sel(`只买需要的${ZH_NUM[n]}样，用两张券以后${zhMoney(total)}块`, `only the ${n} things I need: ${total} yuan after both coupons`, `chỉ ${n} món cần mua: ${total} tệ sau khi dùng hai mã`, [...ids, ...claimed], { total });
}

export function bundleSelection(): PropSelection {
  const parts = DOUBLE11_ITEMS.filter((i) => i.id === "pillow" || i.id === "sheet").reduce((n, i) => n + i.price, 0);
  const save = BUNDLE.price - parts;
  return sel(`单买枕头和床单只要${zhMoney(parts)}块，比套装便宜${zhMoney(save)}块`, `the pillow and sheet alone are ${parts}, ${save} less than the set`, `mua lẻ gối và ga chỉ ${parts}, rẻ hơn combo ${save}`, ["pillow", "sheet"], { total: parts });
}

export function Double11ManjianCalculator({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const bundle = config.livestream?.mode === "bundle";
  const [cart, setCart] = useState<string[]>(bundle ? [] : ["blanket"]);
  const [claimed, setClaimed] = useState<string[]>([]);
  const [pick, setPick] = useState<"set" | "parts" | null>(null);
  const { subtotal, off, total } = manjianTotal(cart, claimed);
  const exact = cart.length === NEEDED.length && NEEDED.every((id) => cart.includes(id));
  const ok = bundle ? pick === "parts" : exact && claimed.length === COUPONS.length && total === manjianTotal(NEEDED, COUPONS.map((c) => c.id)).total;
  const parts = DOUBLE11_ITEMS.filter((i) => i.id === "pillow" || i.id === "sheet");
  const partsTotal = parts.reduce((n, i) => n + i.price, 0);
  return (
    <Shell title={bundle ? "双十一 · 套装值不值" : "双十一 · 满减计算器"} sub={storyLabel(config.promptLabelByLang)} testId="prop-manjian" icon="🧮" wide>
      {bundle ? (
        <>
          <button type="button" aria-pressed={pick === "set"} onClick={() => setPick("set")} className={cx(btn, "h-auto w-full justify-between py-1.5", pick === "set" ? "bg-[#FDE8E4]" : "bg-paper")} data-testid="bundle-set" {...gloss("套装", { en: BUNDLE.en, vi: BUNDLE.vi })}>
            <Zh className="text-[12.5px]">{BUNDLE.zh}</Zh>
            <span className="font-mono">¥{BUNDLE.price}</span>
          </button>
          <button type="button" aria-pressed={pick === "parts"} onClick={() => setPick("parts")} className={cx(btn, "h-auto w-full justify-between py-1.5", pick === "parts" ? "bg-[#E3F2E7]" : "bg-paper")} data-testid="bundle-parts" {...gloss("单买", { en: "buy separately", vi: "mua lẻ" })}>
            <Zh className="text-[12.5px]">单买：{parts.map((i) => `${i.zh} ¥${i.price}`).join(" ＋ ")}</Zh>
            <span className="font-mono">¥{partsTotal}</span>
          </button>
          {pick && <p className={cx("text-[11.5px]", pick === "parts" ? "text-[#2F7F5A]" : "text-[#B3261E]")} data-testid="bundle-why">{pick === "parts" ? L(`Rẻ hơn ${BUNDLE.price - partsTotal} tệ, và bạn không cần chăn lông.`, `${BUNDLE.price - partsTotal} yuan less, and you don't need the blanket.`) : L("Combo có chăn lông bạn không dùng tới.", "The set includes a blanket you won't use.")}</p>}
        </>
      ) : (
        <>
          <ul className="space-y-1">
            {DOUBLE11_ITEMS.map((i) => {
              const on = cart.includes(i.id);
              return (
                <li key={i.id}>
                  <button type="button" aria-pressed={on} onClick={() => setCart((v) => (on ? v.filter((x) => x !== i.id) : [...v, i.id]))} className={cx(btn, "h-auto w-full justify-between py-1", on ? "bg-[#FFF0EB]" : "bg-paper")} data-testid={`d11-${i.id}`} {...gloss(i.zh, { en: i.en, vi: i.vi })}>
                    <span>{on ? "☑" : "☐"} <Zh className="text-[12.5px]">{i.zh}</Zh>{i.needed && <span className="ml-1 text-[10px] font-normal text-charcoal/55">{L("cần", "needed")}</span>}</span>
                    <span className="font-mono">¥{i.price}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex flex-wrap gap-1">
            {COUPONS.map((c) => {
              const on = claimed.includes(c.id);
              return (
                <button key={c.id} type="button" aria-pressed={on} onClick={() => setClaimed((v) => (on ? v.filter((x) => x !== c.id) : [...v, c.id]))} className={cx(btn, on ? "bg-[#FF8383] text-white" : "bg-paper")} data-testid={`coupon-${c.id}`} {...gloss("领券", { en: c.en, vi: c.vi })}>
                  🎟 <Zh>{c.zh}</Zh>
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-3 border-[1.5px] border-charcoal bg-[#FFF0EB] px-2 py-1 text-center font-mono text-[12px]" data-testid="d11-total">
            <span {...gloss("总价", { en: "subtotal", vi: "tổng" })}>总价 ¥{subtotal}</span>
            <span {...gloss("优惠", { en: "discount", vi: "giảm" })}>−¥{off}</span>
            <span className="text-[15px] font-bold" {...gloss("实付", { en: "you pay", vi: "thực trả" })}>¥{total}</span>
          </div>
        </>
      )}
      <Confirm
        ok={ok}
        hint={ok ? L("Đúng rồi. Giờ nói kết quả.", "Right. Now say the result.") : bundle ? L("So combo với việc mua lẻ thứ bạn cần.", "Compare the set with buying only what you need.") : !exact ? L("Chỉ để những món cần mua trong giỏ.", "Keep only what you need in the cart.") : L("Lấy cả hai mã giảm giá.", "Claim both coupons.")}
        onClick={() => onConfirm(bundle ? bundleSelection() : thresholdSelection(cart, claimed))}
      />
    </Shell>
  );
}

/* ------------------------------------------------------------------ 多平台比价 */

const VERDICT: Record<string, [string, string, string]> = {
  shelf: ["京东那家，九十二块包邮", "the JD one: 92 with free shipping", "nhà 京东: 92 miễn ship"],
  reputation: ["淘宝那家简居家居店", "the Taobao shop 简居家居", "cửa hàng 简居家居 trên 淘宝"],
  history: ["这个“原价”是虚高的", "this 'original price' is inflated", "'giá gốc' này bị đội lên"],
  vacuum: ["B款，保修两年，电池能换", "model B: two-year warranty, replaceable battery", "mẫu B: bảo hành hai năm, pin thay được"],
  guide: ["材质、尺寸、店铺评分、保修和运费", "material, size, shop rating, warranty and shipping", "chất liệu, kích thước, điểm cửa hàng, bảo hành và phí ship"],
};

export function compareSelection(set: CompareSet): PropSelection {
  const [zh, en, vi] = VERDICT[set.id];
  return sel(zh, en, vi, [set.id, `best:${set.best}`]);
}

const HISTORY_CLAIMS = [
  { id: "real", zh: "确实便宜了两百五", en: "it really is 250 off", vi: "đúng là giảm 250" },
  { id: "inflated", zh: "这个“原价”是虚高的", en: "the 'original price' is inflated", vi: "'giá gốc' bị đội lên" },
  { id: "rising", zh: "价格一直在涨", en: "the price keeps rising", vi: "giá cứ tăng mãi" },
];

function Sparkline({ months, claimed }: { months: number[]; claimed: number }) {
  const W = 260;
  const H = 70;
  const max = claimed + 20;
  const min = 300;
  const y = (v: number) => H - ((v - min) / (max - min)) * H;
  const pts = months.map((v, i) => `${10 + (i * (W - 20)) / (months.length - 1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H + 14}`} className="w-full" data-testid="price-history" aria-label="历史价格">
      <path d={`M0 ${y(claimed)} H${W}`} stroke="#FF3737" strokeDasharray="5 4" strokeWidth={1.5} />
      <text x={W - 4} y={y(claimed) - 4} textAnchor="end" fontSize={10} fill="#B3261E">“原价” ¥{claimed}</text>
      <polyline points={pts} fill="none" stroke="#37343A" strokeWidth={2} />
      {months.map((v, i) => (
        <g key={i}>
          <circle cx={10 + (i * (W - 20)) / (months.length - 1)} cy={y(v)} r={3} fill="#FF8383" />
          <text x={10 + (i * (W - 20)) / (months.length - 1)} y={H + 12} textAnchor="middle" fontSize={9} fill="#37343A">¥{v}</text>
        </g>
      ))}
    </svg>
  );
}

export function PlatformSpecComparator({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const set = COMPARE_SETS.find((s) => s.id === config.livestream?.set) ?? COMPARE_SETS[0];
  const [pick, setPick] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  const [claim, setClaim] = useState<string | null>(null);
  const [crit, setCrit] = useState<string[]>([]);
  let ok = false;
  let hint = storyLabel(config.promptLabelByLang);
  let body: ReactNode;
  if (set.goal === "guide") {
    const want = GUIDE_CRITERIA.filter((c) => c.ok).map((c) => c.id);
    ok = crit.length === want.length && want.every((id) => crit.includes(id));
    if (crit.some((id) => !want.includes(id as never))) hint = L("Đó là ý kiến chủ quan, không phải số liệu.", "That's an opinion, not data.");
    body = (
      <div className="flex flex-wrap gap-1" data-testid="guide-criteria">
        {GUIDE_CRITERIA.map((c) => {
          const on = crit.includes(c.id);
          return (
            <button key={c.id} type="button" aria-pressed={on} onClick={() => setCrit((v) => (on ? v.filter((x) => x !== c.id) : [...v, c.id]))} className={cx(btn, on ? (c.ok ? "bg-[#E3F2E7]" : "bg-[#FDE8E4]") : "bg-paper")} data-testid={`crit-${c.id}`} {...gloss(c.zh, { en: c.en, vi: c.vi })}>
              {on ? "☑" : "☐"} <Zh>{c.zh}</Zh>
            </button>
          );
        })}
      </div>
    );
  } else if (set.goal === "history" && set.history) {
    ok = claim === "inflated";
    body = (
      <>
        <div className={card}>
          <div className="flex items-baseline justify-between">
            <Zh className="text-[12.5px] font-bold">{set.zh} · 历史价格</Zh>
            <span className="font-mono text-[11px] text-charcoal/60">{L("6 tháng", "6 months")}</span>
          </div>
          <Sparkline months={set.history.months} claimed={set.history.claimed} />
          <div className="text-[11.5px]">
            <Zh>直播间：原价 ¥{set.history.claimed} → 秒杀 ¥{set.history.live}</Zh>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          {HISTORY_CLAIMS.map((c) => (
            <button key={c.id} type="button" aria-pressed={claim === c.id} onClick={() => setClaim(c.id)} className={cx(btn, "h-auto justify-start py-1", claim === c.id ? (c.id === "inflated" ? "bg-[#E3F2E7]" : "bg-[#FDE8E4]") : "bg-paper")} data-testid={`claim-${c.id}`} {...gloss(c.zh, { en: c.en, vi: c.vi })}>
              <Zh className="text-[12.5px]">{c.zh}</Zh>
            </button>
          ))}
        </div>
        {claim && <p className={cx("text-[11.5px]", ok ? "text-[#2F7F5A]" : "text-[#B3261E]")}>{storyLabel(set.why)}</p>}
      </>
    );
  } else {
    ok = pick === set.best && (set.goal !== "final_price" || shown);
    if (pick != null && pick !== set.best) hint = storyLabel(set.why);
    else if (set.goal === "final_price" && !shown) hint = L("Bấm 算运费 để thấy giá thực trả.", "Tap 算运费 to see each final price.");
    body = (
      <>
        <div className="flex items-center justify-between">
          <Zh className="text-[12.5px] font-bold">{set.zh}</Zh>
          {set.goal === "final_price" && (
            <button type="button" onClick={() => setShown(true)} className={cx(btn, shown ? "bg-[#FFC193]" : "bg-paper")} data-testid="compare-shipping" {...gloss("算运费", { en: "add the shipping", vi: "cộng phí ship" })}>
              ➕ <Zh>算运费</Zh>
            </button>
          )}
        </div>
        <div className={cx("grid gap-1", set.offers.length === 2 ? "grid-cols-2" : "grid-cols-3")}>
          {set.offers.map((o, i) => (
            <button key={o.shop} type="button" aria-pressed={pick === i} onClick={() => { setPick(i); void speakWord(o.platform); }} className={cx(btn, "h-auto flex-col items-stretch gap-0.5 px-1.5 py-1 text-left font-normal", pick === i ? (i === set.best ? "bg-[#E3F2E7]" : "bg-[#FDE8E4]") : "bg-paper")} data-testid={`offer-${i}`} {...gloss(o.platform, { en: o.shop, vi: o.shop })}>
              <Zh className="text-[12px] font-bold">{o.platform}</Zh>
              <Zh className="truncate text-[10.5px] text-charcoal/60">{o.shop}</Zh>
              <span className="font-mono text-[13px] font-bold">¥{o.price}</span>
              <Zh className="text-[10.5px]">{o.shipping ? `运费 ¥${o.shipping}` : "包邮"}</Zh>
              {set.goal === "final_price" && shown && <span className="font-mono text-[11.5px] font-bold text-[#B3261E]" data-testid={`final-${i}`}>实付 ¥{o.price + o.shipping}</span>}
              {set.goal !== "final_price" && (
                <>
                  <span className="text-[10.5px]">★ {o.rating} · <Zh>月销</Zh> {o.sales}</span>
                  <span className="text-[10.5px]"><Zh>差评</Zh> {o.bad}%</span>
                </>
              )}
              <Zh className="text-[10px] leading-tight text-charcoal/70">{o.guarantee.zh}</Zh>
              <Zh className="text-[10px] leading-tight text-charcoal/55">{o.photos.zh}</Zh>
            </button>
          ))}
        </div>
        {pick != null && <p className={cx("text-[11.5px]", pick === set.best ? "text-[#2F7F5A]" : "text-[#B3261E]")} data-testid="compare-why">{storyLabel(set.why)}</p>}
      </>
    );
  }
  return (
    <Shell title={set.goal === "guide" ? "避坑指南 · 对比表" : "多平台比价"} sub={storyLabel(config.promptLabelByLang)} testId="prop-comparator" icon="🔍" wide>
      {body}
      <Confirm ok={ok} hint={ok ? L("Đúng. Giờ giải thích bằng lời.", "Right. Now explain it out loud.") : hint} onClick={() => onConfirm(compareSelection(set))} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ 预售 */

export function presaleSelection(missed: boolean): PropSelection {
  return missed
    ? sel("因为个人原因没付尾款，定金不退", "if you don't pay the balance for personal reasons, the deposit isn't refunded", "không trả phần còn lại vì lý do cá nhân thì không hoàn cọc", ["nonrefund"])
    : sel("尾款要在十一月一号到三号之间付", "the balance must be paid between November 1st and 3rd", "phần còn lại phải trả trong khoảng 1 đến 3 tháng 11", ["balance"]);
}

export function PresaleDepositTimeline({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const missed = config.livestream?.mode === "missed";
  const [step, setStep] = useState<string | null>(null);
  const [rule, setRule] = useState<string | null>(null);
  const ok = missed ? rule === "nonrefund" : step === "balance" && rule === "nonrefund";
  return (
    <Shell title={`预售 · ${PRESALE.item.zh}`} sub={storyLabel(config.promptLabelByLang)} testId="prop-presale" icon="⏰" wide>
      <div className="flex items-baseline justify-between font-mono text-[12px]">
        <span {...gloss("定金", { en: "deposit", vi: "tiền cọc" })}><Zh>定金</Zh> ¥{PRESALE.deposit} → <Zh>抵</Zh> ¥{PRESALE.depositWorth}</span>
        <span {...gloss("到手价", { en: "final price", vi: "giá cuối" })}><Zh>到手价</Zh> ¥{PRESALE.price - PRESALE.depositWorth + PRESALE.deposit}</span>
      </div>
      <ol className="relative flex justify-between gap-1 border-t-[3px] border-[#FF8383] pt-2" data-testid="presale-steps">
        {PRESALE.steps.map((s) => (
          <li key={s.id} className="flex-1">
            <button type="button" aria-pressed={step === s.id} onClick={() => { setStep(s.id); void speakWord(s.zh); }} className={cx(btn, "h-auto w-full flex-col py-1", step === s.id ? (s.id === "balance" ? "bg-[#E3F2E7]" : "bg-[#FFF0EB]") : "bg-paper", missed && s.id === "balance" ? "line-through decoration-[#B3261E]" : "")} data-testid={`presale-${s.id}`} {...gloss(s.zh, { en: s.en, vi: s.vi })}>
              <Zh className="text-[12.5px]">{s.zh}</Zh>
              <span className="text-[10px] font-normal text-charcoal/65">{s.when}</span>
            </button>
          </li>
        ))}
      </ol>
      {missed && <p className="text-[11.5px] text-[#B3261E]" data-testid="presale-missed">⚠ <Zh>尾款支付时间已过，订单已关闭</Zh> · {L("Đã quá hạn trả phần còn lại.", "The balance window has closed.")}</p>}
      <div className="text-[11px] font-bold text-charcoal/70">{missed ? L("Luật nào áp dụng? 规则", "Which rule applies? 规则") : L("Luật quan trọng nhất? 规则", "The rule that matters most? 规则")}</div>
      <div className="flex flex-col gap-1">
        {PRESALE.rules.map((r) => (
          <button key={r.id} type="button" aria-pressed={rule === r.id} onClick={() => setRule(r.id)} className={cx(btn, "h-auto justify-start py-1 text-left", rule === r.id ? (r.id === "nonrefund" ? "bg-[#E3F2E7]" : "bg-[#FDE8E4]") : "bg-paper")} data-testid={`rule-${r.id}`} {...gloss(r.zh, { en: r.en, vi: r.vi })}>
            <Zh className="text-[12px]">{r.zh}</Zh>
          </button>
        ))}
      </div>
      <Confirm
        ok={ok}
        hint={ok ? L("Hiểu luật rồi. Giờ giải thích cho 小王.", "Got the rules. Now explain them.") : missed ? L("Tìm luật về việc không trả phần còn lại.", "Find the rule about not paying the balance.") : step !== "balance" ? L("Chạm vào bước trả phần còn lại 付尾款.", "Tap the balance step 付尾款.") : L("Chọn luật về cọc không hoàn.", "Pick the rule about the deposit.")}
        onClick={() => onConfirm(presaleSelection(missed))}
      />
    </Shell>
  );
}

/* ------------------------------------------------------------------ 货不对板 evidence */

export function evidenceSelection(platform: boolean): PropSelection {
  return platform
    ? sel("交易记录、直播回放和聊天记录", "the transaction record, the stream replay and the chat history", "lịch sử giao dịch, đoạn phát lại và lịch sử chat", ["order", "clip", "chat"])
    : sel("详情页截图、开箱照片和底部标签", "the listing screenshot, unboxing photos and the label underneath", "ảnh trang chi tiết, ảnh mở hộp và nhãn dưới ghế", ["detail", "unbox", "label"]);
}

export function evidenceMatches(platform: boolean, picked: string[]): boolean {
  const need = EVIDENCE.filter((e) => e.valid && Boolean(e.platform) === platform).map((e) => e.id);
  const invalid = EVIDENCE.filter((e) => !e.valid).map((e) => e.id);
  return need.every((id) => picked.includes(id)) && !picked.some((id) => invalid.includes(id));
}

export function EvidenceDisputeBuilder({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  const platform = config.livestream?.mode === "platform";
  const [picked, setPicked] = useState<string[]>(platform ? ["detail", "unbox", "label"] : []);
  const ok = evidenceMatches(platform, picked);
  const bad = picked.some((id) => !EVIDENCE.find((e) => e.id === id)?.valid);
  return (
    <Shell title={platform ? "申请平台介入 · 举证" : "货不对板 · 证据包"} sub={storyLabel(config.promptLabelByLang)} testId="prop-evidence" icon="⚖️" wide>
      <ul className="space-y-1" data-testid="evidence-list">
        {EVIDENCE.map((e) => {
          const on = picked.includes(e.id);
          return (
            <li key={e.id}>
              <button type="button" aria-pressed={on} onClick={() => setPicked((v) => (on ? v.filter((x) => x !== e.id) : [...v, e.id]))} className={cx(btn, "h-auto w-full justify-start gap-2 py-1 text-left font-normal", on ? (e.valid ? "bg-[#E3F2E7]" : "bg-[#FDE8E4]") : "bg-paper")} data-testid={`evidence-${e.id}`} {...gloss(e.zh, { en: e.en, vi: e.vi })}>
                <span className="w-4 shrink-0 text-center">{on ? "☑" : "☐"}</span>
                <Zh className="min-w-0 flex-1 text-[12px] leading-snug">{e.zh}</Zh>
                {e.platform && <span className="shrink-0 bg-[#FFC193] px-1 text-[9.5px] font-bold">{L("cho sàn", "platform")}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <Confirm
        ok={ok}
        hint={ok ? L("Hồ sơ gọn và đủ. Giờ nói bằng lời.", "A clean, complete packet. Now say it.") : bad ? L("Cảm xúc và đe dọa không phải bằng chứng.", "Feelings and threats aren't evidence.") : platform ? L("Sàn cần bản ghi giao dịch, đoạn phát lại và lịch sử chat.", "The platform needs the deal record, the replay and the chat.") : L("Chọn ba sự thật chứng minh hàng không đúng mô tả.", "Pick the three facts that prove the mismatch.")}
        onClick={() => onConfirm(evidenceSelection(platform))}
      />
    </Shell>
  );
}

/** The widget for an e-commerce prop, or null for any other prop type. */
export function LivestreamProp({ config, onConfirm }: { config: InteractivePropConfig; onConfirm(sel: PropSelection): void }) {
  switch (config.type) {
    case "douyin_livestream_room":
      return <DouyinLivestreamRoom config={config} onConfirm={onConfirm} />;
    case "courier_station_pickup":
      return <CourierStationPickup config={config} onConfirm={onConfirm} />;
    case "double11_manjian_calculator":
      return <Double11ManjianCalculator config={config} onConfirm={onConfirm} />;
    case "platform_spec_comparator":
      return <PlatformSpecComparator config={config} onConfirm={onConfirm} />;
    case "presale_deposit_timeline":
      return <PresaleDepositTimeline config={config} onConfirm={onConfirm} />;
    case "evidence_dispute_builder":
      return <EvidenceDisputeBuilder config={config} onConfirm={onConfirm} />;
    default:
      return null;
  }
}
