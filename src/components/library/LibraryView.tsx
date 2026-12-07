"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { reprocessContent } from "@/lib/pipeline/ingest";
import { getRepository } from "@/lib/storage/repository";
import type { ContentItem } from "@/lib/types/domain";
import { DictionaryManager } from "../dictionary/DictionaryManager";
import { GaiaWorld } from "../garden/GaiaWorld";
import { CloudSyncCard } from "../shell/CloudSync";
import { DATA_SYNCED_EVENT } from "@/lib/sync/reload";
import { Button, cx, inputClass, Meter, RetroPopup, Segmented, Select, Tag, WindowCard } from "../ui/primitives";
import { AutoCollections } from "./AutoCollections";
import { PrivacyCard } from "./PrivacyCard";
import { StatsView } from "./StatsView";

type Tab = "content" | "stats" | "world" | "dictionaries";
const TABS: Tab[] = ["content", "stats", "world", "dictionaries"];

const NO_FOLDER = "__none__";
const ALL = "__all__";

function RowMenu({ item, folders, onChanged, onDelete }: { item: ContentItem; folders: string[]; onChanged: (patch: Partial<ContentItem>) => void; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const [folder, setFolder] = useState(item.folder ?? "");
  const [busy, setBusy] = useState(false);
  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title="Tuỳ chọn"
      width={250}
      trigger={(p) => (
        <Button size="sm" variant="ghost" aria-label={`Tuỳ chọn cho ${item.title}`} {...p}>
          ⋯
        </Button>
      )}
    >
      <div className="space-y-3 p-3 text-xs">
        <form
          className="space-y-1.5"
          onSubmit={(e) => {
            e.preventDefault();
            onChanged({ folder: folder.trim() || null });
            setOpen(false);
          }}
        >
          <label className="block font-semibold text-charcoal/70" htmlFor={`folder-${item.id}`}>
            Thư mục
          </label>
          <div className="flex gap-1.5">
            <input id={`folder-${item.id}`} list={`folders-${item.id}`} className={cx(inputClass, "h-8 text-xs")} value={folder} placeholder="vd. Truyện, Tin tức" onChange={(e) => setFolder(e.target.value)} />
            <datalist id={`folders-${item.id}`}>
              {folders.map((f) => (
                <option key={f} value={f} />
              ))}
            </datalist>
            <Button size="sm" type="submit">
              Lưu
            </Button>
          </div>
        </form>
        <div className="flex flex-col items-start gap-1 border-t border-hairline/50 pt-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              onChanged({ archivedAt: item.archivedAt ? null : new Date().toISOString() });
              setOpen(false);
            }}
          >
            {item.archivedAt ? "↺ Khôi phục" : "▣ Lưu trữ"}
          </Button>
          {item.type === "text" && (
            <Button
              size="sm"
              variant="ghost"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                await reprocessContent(item);
                setBusy(false);
                setOpen(false);
                onChanged({});
              }}
            >
              {busy ? "Đang xử lý…" : "⟳ Xử lý lại"}
            </Button>
          )}
          <Button size="sm" variant="ghost" className="text-rose-deep" onClick={onDelete}>
            ✕ Xoá vĩnh viễn
          </Button>
        </div>
      </div>
    </RetroPopup>
  );
}

function ContentList({ items, refresh }: { items: ContentItem[]; refresh: () => void }) {
  const [folder, setFolder] = useState<string>(ALL);
  const [archived, setArchived] = useState(false);
  const folders = useMemo(() => [...new Set(items.map((i) => i.folder).filter((f): f is string => Boolean(f)))].sort(), [items]);
  const shown = items.filter(
    (i) => Boolean(i.archivedAt) === archived && (folder === ALL || (folder === NO_FOLDER ? !i.folder : i.folder === folder)),
  );
  const archivedCount = items.filter((i) => i.archivedAt).length;

  const patch = async (it: ContentItem, p: Partial<ContentItem>) => {
    if (Object.keys(p).length) await getRepository().putContent({ ...it, ...p });
    refresh();
  };

  return (
    <WindowCard
      title={`Nội dung của bạn (${items.length - archivedCount})`}
      tone="cream"
      actions={
        <span className="flex items-center gap-2">
          {folders.length > 0 && (
            <Select
              label="Thư mục"
              className="h-6 text-[11px]"
              value={folder}
              onChange={setFolder}
              options={[{ value: ALL, label: "Mọi thư mục" }, ...folders.map((f) => ({ value: f, label: `📁 ${f}` })), { value: NO_FOLDER, label: "Không thư mục" }]}
            />
          )}
          {(archivedCount > 0 || archived) && (
            <Button size="sm" variant={archived ? "primary" : "ghost"} className="h-6" aria-pressed={archived} onClick={() => setArchived(!archived)}>
              Đã lưu trữ ({archivedCount})
            </Button>
          )}
        </span>
      }
    >
      {shown.length === 0 ? (
        <p className="p-6 text-sm text-charcoal/50">
          {items.length === 0 ? (
            <>
              Chưa có bài nào.{" "}
              <Link href="/text" className="font-bold text-rose">
                Tạo bài đọc đầu tiên →
              </Link>
            </>
          ) : archived ? (
            "Không có bài nào đã lưu trữ."
          ) : (
            "Không có bài nào trong thư mục này."
          )}
        </p>
      ) : (
        <ul className="divide-y divide-hairline/60">
          {shown.map((it) => {
            const pct = it.sentenceCount ? Math.round(((it.progressCursor + 1) / it.sentenceCount) * 100) : 0;
            const href = `/${it.type === "video" ? "video" : "text"}?c=${it.id}`;
            return (
              <li key={it.id} className={cx("flex flex-wrap items-center gap-3 px-4 py-3", it.archivedAt && "opacity-70")}>
                <span className="text-lg">{it.type === "text" ? "📖" : "🎬"}</span>
                <div className="min-w-0 flex-1">
                  <Link href={href} className="vi-safe block truncate font-mixed font-medium hover:text-rose">
                    {it.title}
                  </Link>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-charcoal/45">
                    <Meter value={pct} className="h-1.5 w-24" />
                    {pct}% · {it.sentenceCount} câu · {new Date(it.createdAt).toLocaleDateString("vi-VN")}
                    {it.folder && <span>· 📁 {it.folder}</span>}
                    {it.status !== "ready" && <span className="text-amber">· {it.status}</span>}
                  </div>
                </div>
                {it.hskEstimate && <Tag className="bg-lavender">HSK {it.hskEstimate}</Tag>}
                <Link href={href} className="text-xs font-semibold text-rose-deep hover:underline">
                  {it.progressCursor > 0 ? `▸ Tiếp tục câu ${Math.min(it.progressCursor + 1, it.sentenceCount)}` : "▸ Mở bài"}
                </Link>
                <RowMenu
                  item={it}
                  folders={folders}
                  onChanged={(p) => void patch(it, p)}
                  onDelete={async () => {
                    if (!window.confirm(`Xoá vĩnh viễn "${it.title}"? Các câu đã lưu từ bài này vẫn được giữ.`)) return;
                    await getRepository().deleteContent(it.id);
                    refresh();
                  }}
                />
              </li>
            );
          })}
        </ul>
      )}
    </WindowCard>
  );
}

function ContentTab() {
  const [items, setItems] = useState<ContentItem[]>([]);
  const refresh = useCallback(() => void getRepository().listContent({ includeArchived: true }).then(setItems), []);
  useEffect(refresh, [refresh]);
  useEffect(() => {
    window.addEventListener(DATA_SYNCED_EVENT, refresh);
    return () => window.removeEventListener(DATA_SYNCED_EVENT, refresh);
  }, [refresh]);
  return (
    <>
      <AutoCollections content={items} />
      <ContentList items={items} refresh={refresh} />
      <PrivacyCard />
      <CloudSyncCard />
    </>
  );
}

export function LibraryView() {
  const params = useSearchParams();
  const router = useRouter();
  const raw = params.get("tab") as Tab | null;
  const tab: Tab = raw && TABS.includes(raw) ? raw : "content";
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
            { value: "stats", label: "Thống kê" },
            { value: "world", label: "Khu vườn Gaia" },
            { value: "dictionaries", label: "Từ điển" },
          ]}
        />
      </div>
      {tab === "content" && <ContentTab />}
      {tab === "stats" && <StatsView />}
      {tab === "world" && <GaiaWorld />}
      {tab === "dictionaries" && <DictionaryManager />}
    </div>
  );
}
