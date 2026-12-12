"use client";
import { levelLabel } from "@/config/editions";
import { EDITION } from "@/config/appEdition";
import { L } from "@/i18n/messages";
import Link from "next/link";
import { useMemo } from "react";
import { type AutoCollection, buildAutoCollections } from "@/lib/analytics/collections";
import { useSaved } from "@/lib/state/saved";
import type { ContentItem } from "@/lib/types/domain";
import { cx, WindowCard } from "../ui/primitives";

const practiceBtn =
  "press inline-flex h-7 items-center gap-1 rounded-md border-[1.5px] border-charcoal bg-accent px-2.5 text-xs font-bold text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-accent-hover";

function Card({ c, children }: { c: AutoCollection; children?: React.ReactNode }) {
  const n = c.itemIds.length;
  return (
    <li className="flex flex-col gap-2 border-[1.5px] border-charcoal bg-paper p-3">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-bold">{c.title}</h3>
        <span className="font-mono text-lg font-bold tabular-nums">{n}</span>
      </div>
      <p className="text-[11.5px] leading-snug text-charcoal/60">{c.description}</p>
      {children}
      <div className="mt-auto pt-1">
        {n > 0 ? (
          <Link href={`/practice?collection=${c.id}`} role="button" className={practiceBtn}>
            🎙 {L("Luyện", "Practise")} {n} {L("câu", "sentences")}
          </Link>
        ) : (
          <span className="text-[11px] text-charcoal/45">{L("Chưa có gì ở đây.", "Nothing here yet.")}</span>
        )}
      </div>
    </li>
  );
}

/** LIBRARY → Bộ sưu tập tự động: derived on the fly from saved items + content, never copied. */
export function AutoCollections({ content }: { content: ContentItem[] }) {
  const saved = useSaved((s) => s.items);
  const loaded = useSaved((s) => s.loaded);
  const cols = useMemo(() => buildAutoCollections(saved, content), [saved, content]);
  if (!loaded) return null;
  return (
    <WindowCard title={L("Bộ sưu tập tự động", "Smart collections")} tone="lavender">
      <ul className="grid gap-3 p-3 sm:grid-cols-2 lg:grid-cols-4">
        {cols.map((c) => (
          <Card key={c.id} c={c}>
            {c.byLevel && c.byLevel.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {c.byLevel.map((l) => (
                  <span key={String(l.level)} className={cx("stamp text-[10.5px]", l.level ? "bg-lavender" : "bg-cream-deep")}>
                    {l.level ? levelLabel(EDITION, l.level) : L("Ngoài HSK", "Beyond HSK")} · {l.itemIds.length}
                  </span>
                ))}
              </div>
            )}
            {c.videos && c.videos.length > 0 && (
              <ol className="space-y-0.5 text-xs">
                {c.videos.slice(0, 3).map((v) => (
                  <li key={v.contentId} className="flex items-baseline gap-1.5">
                    <Link href={`/video?c=${v.contentId}`} className="min-w-0 flex-1 truncate font-mixed hover:text-rose">
                      🎬 {v.title}
                    </Link>
                    <span className="font-mono tabular-nums text-charcoal/60">{v.clips}</span>
                  </li>
                ))}
              </ol>
            )}
          </Card>
        ))}
      </ul>
    </WindowCard>
  );
}
