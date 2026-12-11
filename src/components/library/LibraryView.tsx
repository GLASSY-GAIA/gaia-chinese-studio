"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { reprocessContent } from "@/lib/pipeline/ingest";
import { getRepository } from "@/lib/storage/repository";
import { useProgress } from "@/lib/state/progress";
import type { ContentItem } from "@/lib/types/domain";
import { DictionaryManager } from "../dictionary/DictionaryManager";
import { CloudSyncCard } from "../shell/CloudSync";
import { Sprite } from "../pixel/Sprite";
import { SpeakCtaBanner } from "../speaking/SpeakCtaBanner";
import { Button, Meter, Segmented, Tag, WindowCard } from "../ui/primitives";

type Tab = "content" | "dictionaries" | "world";

function ContentList() {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const refresh = useCallback(() => void getRepository().listContent().then(setItems), []);
  useEffect(refresh, [refresh]);

  return (
    <WindowCard title={`Nội dung của bạn (${items.length})`} tone="cream">
      {items.length === 0 ? (
        <p className="p-6 text-sm text-charcoal/50">
          Chưa có bài nào. <Link href="/text" className="font-bold text-rose">Tạo bài đọc đầu tiên →</Link>
        </p>
      ) : (
        <ul className="divide-y divide-hairline/60">
          {items.map((it) => {
            const pct = it.sentenceCount ? Math.round(((it.progressCursor + 1) / it.sentenceCount) * 100) : 0;
            return (
              <li key={it.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <span className="text-lg">{it.type === "text" ? "📖" : "🎬"}</span>
                <div className="min-w-0 flex-1">
                  <Link href={`/${it.type === "video" ? "video" : "text"}?c=${it.id}`} className="vi-safe block truncate font-mixed font-medium hover:text-rose">
                    {it.title}
                  </Link>
                  <div className="mt-1 flex items-center gap-2 text-xs text-charcoal/45">
                    <Meter value={pct} className="h-1.5 w-24" />
                    {pct}% · {it.sentenceCount} câu · {new Date(it.createdAt).toLocaleDateString("vi-VN")}
                    {it.status !== "ready" && <span className="text-amber">· {it.status}</span>}
                  </div>
                </div>
                {it.hskEstimate && <Tag className="bg-lavender">HSK {it.hskEstimate}</Tag>}
                {it.type === "text" && <Button size="sm" variant="ghost" disabled={busy === it.id} onClick={async () => {
                  setBusy(it.id);
                  await reprocessContent(it);
                  setBusy(null);
                  refresh();
                }}>
                  {busy === it.id ? "Đang xử lý…" : "Xử lý lại"}
                </Button>}
                <Button size="sm" variant="ghost" onClick={async () => {
                  if (!window.confirm(`Xoá "${it.title}"?`)) return;
                  await getRepository().deleteContent(it.id);
                  refresh();
                }}>
                  Xoá
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </WindowCard>
  );
}

function WorldPreview() {
  const stats = useProgress((s) => s.stats);
  return (
    <WindowCard title="Gaia World" tone="sage">
      <div className="flex flex-col items-center gap-4 bg-sage/60 p-10 text-center">
        <div className="flex items-end gap-6">
          <Sprite name="sprout" size={8} title="Mầm cây" />
          <Sprite name="mochi" size={7} title="Mochi" />
        </div>
        <p className="font-pixel text-xs text-charcoal/70">{stats.lifetimeXp} / 100 XP → STAGE 1</p>
        <p className="max-w-md text-sm text-charcoal/60">
          Khu vườn lớn lên nhờ XP bạn kiếm được khi luyện nói. Cây và thú cưng sẽ mở ở Phase 5.
        </p>
      </div>
    </WindowCard>
  );
}

export function LibraryView() {
  const params = useSearchParams();
  const router = useRouter();
  const tab = (params.get("tab") as Tab) ?? "content";
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="font-pixel text-xl tracking-wide">THƯ VIỆN</h1>
        <Segmented<Tab>
          label="Thư viện"
          value={tab}
          onChange={(t) => router.replace(`/library?tab=${t}`)}
          options={[
            { value: "content", label: "Nội dung" },
            { value: "dictionaries", label: "Từ điển" },
            { value: "world", label: "Gaia World" },
          ]}
        />
      </div>
      <SpeakCtaBanner note="Chọn một bài trong thư viện và đọc to từng câu — mỗi câu được chấm phát âm, thanh điệu và cộng XP." />
      {tab === "content" && (
        <>
          <ContentList />
          <CloudSyncCard />
        </>
      )}
      {tab === "dictionaries" && <DictionaryManager />}
      {tab === "world" && <WorldPreview />}
    </div>
  );
}
