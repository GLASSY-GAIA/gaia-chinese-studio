"use client";
import { L } from "@/i18n/messages";
import { exampleSentence, SEASONS, type MarketProduct, type Season } from "@/data/stories/guangzhou/zones";
import { speakWord } from "@/lib/services/speak-word";
import { storyLabel } from "@/lib/story/storyText";
import type { SceneHotspot } from "@/types/story";
import { cx } from "../ui/primitives";
import { MarketProductIcon } from "./art/GuangzhouMarketArt";
import { pill } from "./storyUi";

/*
 * The market product card: Hanzi · pinyin · meaning, category, unit and the illustrative price,
 * Cantonese cooking uses, the season tag, and a tappable example sentence (菜心多少钱一斤？) read aloud.
 * Compact, wraps everywhere (no clipped text), fits the dock below the scene.
 */

const SEASON_STYLE: Record<"in" | "out", string> = {
  in: "bg-[#DFF2E1] text-[#1E6B2E]",
  out: "bg-cream-deep text-charcoal/60",
};

export function MarketProductCard({ h, product, season, onHear }: { h: SceneHotspot; product: MarketProduct | null; season: Season; onHear(h: SceneHotspot): void }) {
  const gloss = storyLabel(h.glossByLang);
  const p = product;
  const sentence = p ? exampleSentence(p) : null;
  const seasonInfo = p && p.season !== "all" ? SEASONS.find((s) => s.id === p.season)! : null;
  const inSeason = seasonInfo ? p!.season === season : null;
  return (
    <div className="flex min-w-0 items-start gap-3" data-testid="product-card" data-word={h.word}>
      {p && (
        <span className="shrink-0 border-[1.5px] border-charcoal bg-paper p-1 max-sm:hidden">
          <MarketProductIcon icon={p.icon} size={52} />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <b lang="zh-Hans" className="whitespace-normal break-words font-zh text-[22px] leading-snug" data-testid="product-hanzi">{h.word}</b>
          <span className="whitespace-normal break-words text-[15px] leading-relaxed text-ruby" data-testid="product-pinyin">{h.pinyin}</span>
          <span className="font-mono text-[11px] text-charcoal/55">HSK {h.hskLevel}</span>
        </div>
        <p className="whitespace-normal break-words font-vi text-[14px] leading-relaxed" data-testid="product-meaning">{gloss}</p>
        {p && (
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] leading-relaxed" data-testid="product-meta">
            <span lang="zh-Hans" className="border-[1.5px] border-charcoal/40 bg-paper px-1.5 font-zh" data-testid="product-category">{p.category}</span>
            {p.price > 0 && (
              <>
                <b data-testid="product-price">
                  ¥{p.price}/<span lang="zh-Hans" className="font-zh">{p.unit}</span>
                </b>
                <span className="text-[11.5px] text-charcoal/55" data-testid="price-disclaimer" title={L("Giá minh hoạ cho bài học, chưa kiểm chứng ở chợ thật", "Illustrative lesson price, not verified at a real market")}>
                  {L("giá minh hoạ", "illustrative price")}
                </span>
              </>
            )}
            {seasonInfo && (
              <span className={cx("border-[1.5px] border-charcoal px-1.5 font-semibold", SEASON_STYLE[inSeason ? "in" : "out"])} data-testid="product-season" data-in-season={inSeason || undefined}>
                <span aria-hidden>{seasonInfo.emoji}</span> <span lang="zh-Hans" className="font-zh">{inSeason ? "当季" : `${seasonInfo.zh}季`}</span>
              </span>
            )}
            {p.availability === "out_of_stock" && (
              <span lang="zh-Hans" className="border-[1.5px] border-charcoal bg-[#FBE0DE] px-1.5 font-zh font-bold text-[#A3261C]" data-testid="product-oos">
                卖完了 · {L("Hết hàng", "Sold out")}
              </span>
            )}
          </p>
        )}
        {p?.usesByLang && (
          <p className="whitespace-normal break-words text-[12.5px] leading-relaxed text-charcoal/75" data-testid="product-uses">
            🍳 {storyLabel(p.usesByLang)}
          </p>
        )}
        {sentence && (
          <button type="button" onClick={() => void speakWord(sentence)} className="press mt-0.5 rounded-sm text-left" data-testid="product-example" title={L("Nghe câu mẫu", "Hear the example")}>
            <span lang="zh-Hans" className="whitespace-normal break-words font-zh text-[14px] underline decoration-dotted underline-offset-4">
              🔈 {sentence}
            </span>
          </button>
        )}
      </div>
      <button type="button" onClick={() => onHear(h)} className={cx(pill, "h-9 shrink-0 px-2.5")} title={L("Nghe phát âm", "Hear it")} data-testid="product-hear">
        🔊
      </button>
    </div>
  );
}
