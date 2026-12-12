import { L } from "@/i18n/messages";
import { MENU, SAUCES } from "@/data/story/menu";
import { defaultChoice, drinkById, DRINKS, unitPrice } from "@/data/stories/luckin/catalog";
import { defaultLine, linePrice, PRODUCTS, productById as mixueProduct, round1 } from "@/data/stories/mixue/catalog";
import { productById as marketProduct } from "@/data/stories/guangzhou/zones";
import { jinGloss, jinLabel, priceFor } from "@/lib/story/jin";
import type { InteractivePropConfig, PropSelection } from "@/types/story";
import { guangdongHelp } from "./GuangdongProps";
import { orderSelection, sauceSelection } from "./InteractiveProps";
import { livestreamHelp } from "./LivestreamProps";
import { orderSelection as luckinSelection } from "./LuckinOrderSimulator";
import { mixueSelection } from "./MixueOrderSimulator";
import { mobilityHelp } from "./MobilityProps";
import { pkuHelp } from "./PkuRentalProps";
import type { PropHelp } from "./propHelpTypes";
import { sichuanHelp } from "./SichuanProps";

export type { PropHelp } from "./propHelpTypes";

/** What the 广州菜市场 scale hands the dialogue for a weight (also used by the scale's own confirm). */
export function scaleSelection(item: { id: string; price: number; unit: string } | null, liang: number): PropSelection {
  return {
    zh: jinLabel(liang),
    byLang: { en: jinGloss(liang, "en"), vi: jinGloss(liang, "vi") },
    ids: item ? [item.id] : [],
    liang,
    ...(item && item.price > 0 ? { total: priceFor(liang, item.price, item.unit) } : {}),
  };
}

/**
 * The hints and the worked answer for any story widget: the story never blocks on a prop, because the
 * help bar can always reveal the answer and carry the dialogue on with it.
 */
export function propHelp(config: InteractivePropConfig): PropHelp {
  switch (config.type) {
    case "ordering_tablet": {
      const need = config.requiredSelections ?? 1;
      const cat = config.presetCategory ?? "broths";
      const picks = MENU.filter((d) => d.category === cat).slice(0, need).map((d) => ({ id: d.id, half: false }));
      return {
        hints: [L(`Chạm + để chọn ${need} món trong mục này.`, `Tap + to pick ${need} item${need > 1 ? "s" : ""} on this tab.`), L("Rồi bấm nút đỏ để gửi món.", "Then tap the red button to send the order.")],
        answer: orderSelection(picks),
      };
    }
    case "sauce_bar": {
      const need = config.requiredSelections ?? 2;
      return {
        hints: [L(`Chạm ít nhất ${need} loại sốt để pha bát của bạn.`, `Tap at least ${need} sauces to mix your bowl.`), L("Rồi bấm nút đỏ để xong.", "Then tap the red button.")],
        answer: sauceSelection(SAUCES.slice(0, need).map((s) => s.id)),
      };
    }
    case "queue_kiosk":
      return { hints: [L("Chọn số người trong nhóm, lấy số, rồi bấm nút đỏ.", "Pick how many people are in your group, take a number, then tap the red button.")], answer: null };
    case "bill_scanner":
      return { hints: [L("Kiểm tra từng dòng trên hóa đơn, rồi bấm nút đỏ để thanh toán.", "Check each line of the bill, then tap the red button to pay.")], answer: null };
    case "store_explore":
      return { hints: [L("Đi qua các khu và chạm vào kệ hàng để tìm món cần mua.", "Walk through the zones and tap the shelves to find what you need.")], answer: null };
    case "jin_scale": {
      const item = marketProduct(config.scaleItem ?? "") ?? null;
      const target = config.targetLiang ?? 10;
      return {
        hints: [L("10 两 = 1 斤 (cân) = 500 g; 半斤 = 5 两.", "10 两 = 1 斤 (jin) = 500 g; 半斤 = 5 两."), L(`Chỉnh cân tới ${jinLabel(target)} rồi xác nhận.`, `Set the scale to ${jinLabel(target)}, then confirm.`)],
        answer: scaleSelection(item, target),
      };
    }
    case "luckin_order": {
      const lk = config.luckin;
      const d = (lk?.drink ? drinkById(lk.drink) : undefined) ?? DRINKS[0];
      const cups = lk?.cups ?? 1;
      const line = { ...defaultChoice(d), qty: cups };
      const step = lk?.step ?? "drink";
      return {
        hints: [
          L(`Trong thực đơn, tìm ${d.zh} (${d.vi}).`, `On the menu, find ${d.zh} (${d.en}).`),
          L(`Mở ${d.zh}, giữ lựa chọn mặc định và bấm 加入购物车 (thêm vào giỏ).`, `Open ${d.zh}, keep the default options and tap 加入购物车 (add to cart).`),
          ...(step !== "drink" ? [L("Mở giỏ hàng, chọn mã giảm giá nếu có, rồi xác nhận.", "Open the cart, pick a coupon if one applies, then confirm.")] : []),
          ...(step === "paid" ? [L("Thanh toán, đợi số lấy đồ rồi bấm 完成.", "Pay, wait for the pickup number, then tap 完成.")] : []),
        ],
        answer: luckinSelection([line], Math.round(unitPrice(line) * cups * 10) / 10, step === "paid" ? "A036" : undefined),
      };
    }
    case "mixue_order": {
      const mx = config.mixue;
      const p = (mx?.product ? mixueProduct(mx.product) : undefined) ?? PRODUCTS[0];
      const items = mx?.items ?? 1;
      const line = { ...defaultLine(p), qty: items };
      const step = mx?.step ?? "product";
      return {
        hints: [
          L(`Trong thực đơn, tìm ${p.productName} (${p.vi}).`, `On the menu, find ${p.productName} (${p.en}).`),
          L(`Mở ${p.productName}, giữ lựa chọn mặc định và thêm vào giỏ.`, `Open ${p.productName}, keep the default options and add it to the cart.`),
          ...(step !== "product" ? [L("Mở giỏ hàng, chọn ưu đãi nếu có, rồi xác nhận đơn.", "Open the cart, pick a promotion if one applies, then confirm the order.")] : []),
          ...(step === "paid" ? [L("Chọn cách trả tiền, đợi số lấy đồ rồi bấm 完成.", "Choose how to pay, wait for the pickup number, then tap 完成.")] : []),
        ],
        answer: mixueSelection([line], round1(linePrice(line) * items)),
      };
    }
    case "douyin_livestream_room":
    case "courier_station_pickup":
    case "double11_manjian_calculator":
    case "platform_spec_comparator":
    case "presale_deposit_timeline":
    case "evidence_dispute_builder":
      return livestreamHelp(config);
    case "fan_component_inspector":
    case "quotation_moq_negotiator":
    case "production_gantt_tracker":
    case "qc_root_cause_matrix":
    case "supplier_scorecard_auditor":
    case "incoterm_export_doc_checker":
      return guangdongHelp(config);
    case "flavor_spice_profiler":
    case "wet_market_scale_cart":
    case "skewer_pot_counter":
    case "stall_unit_economics":
    case "dianping_review_auditor":
    case "documentary_storyboard":
      return sichuanHelp(config);
    case "beike_listing_browser":
    case "lease_contract_inspector":
    case "move_in_photo_checklist":
    case "utility_bill_calculator":
    case "haidian_neighborhood_matrix":
      return pkuHelp(config);
    default:
      return mobilityHelp(config);
  }
}
