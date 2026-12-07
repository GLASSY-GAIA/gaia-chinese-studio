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
import { Button, cx, inputClass, Meter, RetroPopup, Segmented, Tag, WindowCard } from "../ui/primitives";
import { cleanFolderName, type ContentFolder, FOLDER_COLORS, type FolderColor, folderHex, migrateLegacyFolders, useFolders } from "@/lib/library/folders";
import { AutoCollections } from "./AutoCollections";
import { PrivacyCard } from "./PrivacyCard";
import { StatsView } from "./StatsView";

type Tab = "content" | "stats" | "world" | "dictionaries";
const TABS: Tab[] = ["content", "stats", "world", "dictionaries"];

const NO_FOLDER = "__none__";
const ALL = "__all__";
const swatchBtn = "press h-6 w-6 rounded-md border-[1.5px] border-charcoal";

/** Name + 5 pastel colours: used by "+ Thư mục mới" and the move menu. */
function FolderForm({ onDone, submitLabel = "Tạo thư mục" }: { onDone: (f: ContentFolder) => void; submitLabel?: string }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState<FolderColor>("blush");
  const create = useFolders((s) => s.create);
  return (
    <form
      className="space-y-2.5 p-3 text-xs"
      onSubmit={(e) => {
        e.preventDefault();
        const f = create(name, color);
        if (f) onDone(f);
      }}
    >
      <label className="block font-semibold text-charcoal/70" htmlFor="new-folder-name">
        Tên thư mục
      </label>
      <input id="new-folder-name" autoFocus maxLength={40} className={cx(inputClass, "h-8 text-xs")} value={name} placeholder="vd. Truyện ngắn, HSK 3, Phim" onChange={(e) => setName(e.target.value)} />
      <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Màu thư mục">
        {FOLDER_COLORS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={color === c.id}
            aria-label={c.name}
            title={c.name}
            onClick={() => setColor(c.id)}
            className={cx(swatchBtn, color === c.id && "shadow-[2px_2px_0_#37343A] outline outline-2 outline-offset-1 outline-charcoal")}
            style={{ background: c.hex }}
          />
        ))}
        <span className="ml-1 text-[11px] text-charcoal/60">{FOLDER_COLORS.find((c) => c.id === color)?.name}</span>
      </div>
      <Button size="sm" variant="primary" type="submit" disabled={!cleanFolderName(name)}>
        {submitLabel}
      </Button>
    </form>
  );
}

function NewFolderButton() {
  const [open, setOpen] = useState(false);
  return (
    <RetroPopup
      open={open}
      onOpenChange={setOpen}
      title="Thư mục mới"
      tone="cream"
      width={280}
      trigger={(p) => (
        <Button size="sm" variant="ghost" className="h-6 whitespace-nowrap" {...p}>
          + Thư mục mới
        </Button>
      )}
    >
      <FolderForm onDone={() => setOpen(false)} />
    </RetroPopup>
  );
}

/** [📁 Tên thư mục] badge in the folder's pastel colour. */
function FolderBadge({ folder }: { folder: ContentFolder }) {
  return (
    <span className="stamp max-w-[160px] truncate" style={{ background: folderHex(folder.color) }} title={`Thư mục: ${folder.name}`}>
      📁 {folder.name}
    </span>
  );
}

function RowMenu({ item, folders, onChanged, onDelete }: { item: ContentItem; folders: ContentFolder[]; onChanged: (patch: Partial<ContentItem>) => void; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const move = (folderId: string | null) => {
    onChanged({ folderId, folder: null });
    setOpen(false);
  };
  return (
    <RetroPopup
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) setCreating(false);
      }}
      title="Tuỳ chọn"
      width={260}
      trigger={(p) => (
        <Button size="sm" variant="ghost" aria-label={`Tuỳ chọn cho ${item.title}`} {...p}>
          ⋯
        </Button>
      )}
    >
      {creating ? (
        <FolderForm submitLabel="Tạo & chuyển vào" onDone={(f) => move(f.id)} />
      ) : (
        <div className="space-y-3 p-3 text-xs">
          <div className="space-y-1">
            <p className="font-semibold text-charcoal/70">📁 Chuyển vào thư mục…</p>
            <div className="flex flex-col items-stretch gap-1" role="menu">
              {folders.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={item.folderId === f.id}
                  onClick={() => move(f.id)}
                  className={cx("press flex items-center gap-1.5 rounded-md border-[1.5px] px-2 py-1 text-left font-semibold", item.folderId === f.id ? "border-charcoal bg-blush" : "border-transparent hover:border-charcoal hover:bg-blush-soft")}
                >
                  <span className="h-3 w-3 shrink-0 border border-charcoal" style={{ background: folderHex(f.color) }} />
                  <span className="min-w-0 flex-1 truncate">{f.name}</span>
                  {item.folderId === f.id && <span>✓</span>}
                </button>
              ))}
              <button
                type="button"
                role="menuitemradio"
                aria-checked={!item.folderId}
                onClick={() => move(null)}
                className={cx("press rounded-md border-[1.5px] px-2 py-1 text-left font-semibold", !item.folderId ? "border-charcoal bg-blush" : "border-transparent hover:border-charcoal hover:bg-blush-soft")}
              >
                Chưa phân loại {!item.folderId && "✓"}
              </button>
              <button type="button" onClick={() => setCreating(true)} className="press rounded-md border-[1.5px] border-dashed border-charcoal/50 px-2 py-1 text-left font-semibold hover:bg-cream">
                + Thư mục mới…
              </button>
            </div>
          </div>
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
      )}
    </RetroPopup>
  );
}

const DRAG_TYPE = "application/x-gaia-content";

/** One folder filter tab; also a drop target for dragged content rows. */
function FolderTab({
  label,
  count,
  active,
  color,
  onPick,
  onDropItem,
  folder,
}: {
  label: string;
  count: number;
  active: boolean;
  color?: string;
  onPick: () => void;
  onDropItem?: (id: string) => void;
  folder?: ContentFolder;
}) {
  const [over, setOver] = useState(false);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(folder?.name ?? "");
  const rename = useFolders((s) => s.rename);
  const remove = useFolders((s) => s.remove);
  const drop = onDropItem
    ? {
        onDragOver: (e: React.DragEvent) => {
          if (!e.dataTransfer.types.includes(DRAG_TYPE)) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = "move";
          setOver(true);
        },
        onDragLeave: () => setOver(false),
        onDrop: (e: React.DragEvent) => {
          const id = e.dataTransfer.getData(DRAG_TYPE);
          setOver(false);
          if (id) {
            e.preventDefault();
            onDropItem(id);
          }
        },
      }
    : {};
  if (editing && folder)
    return (
      <form
        className="flex items-center gap-1"
        onSubmit={(e) => {
          e.preventDefault();
          rename(folder.id, name);
          setEditing(false);
        }}
      >
        <input autoFocus maxLength={40} aria-label="Tên thư mục" className={cx(inputClass, "h-7 w-36 text-xs")} value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setEditing(false)} />
        <Button size="sm" type="submit" className="h-7">
          Lưu
        </Button>
      </form>
    );
  return (
    <div className={cx("group/folder relative flex shrink-0 items-center", over && "scale-105")} {...drop} data-testid={folder ? `folder-tab-${folder.name}` : undefined}>
      <button
        type="button"
        onClick={onPick}
        aria-pressed={active}
        className={cx(
          "press h-7 rounded-md border-[1.5px] px-2.5 text-[12px] font-semibold whitespace-nowrap",
          active ? "border-charcoal shadow-[2px_2px_0_#37343A]" : "border-hairline hover:border-charcoal",
          over && "border-dashed border-rose-deep",
          folder && "pr-12",
        )}
        style={{ background: active || over ? (color ?? "#F5D5DD") : color ? `${color}99` : undefined }}
      >
        {label} <span className="tabular-nums text-charcoal/60">({count})</span>
      </button>
      {folder && (
        <span className={cx("absolute right-1 flex gap-0.5", active ? "opacity-100" : "opacity-0 group-hover/folder:opacity-100 focus-within:opacity-100")}>
          <button type="button" aria-label={`Đổi tên thư mục ${folder.name}`} title="Đổi tên" className="press rounded-sm px-1 text-[11px] hover:bg-paper" onClick={() => setEditing(true)}>
            ✎
          </button>
          <button
            type="button"
            aria-label={`Xoá thư mục ${folder.name}`}
            title="Xoá thư mục (giữ nguyên các bài bên trong)"
            className="press rounded-sm px-1 text-[12px] font-bold hover:bg-tile-bad"
            onClick={() => {
              if (window.confirm(`Xoá thư mục "${folder.name}"? Các bài bên trong được giữ lại và chuyển về Chưa phân loại.`)) void remove(folder.id);
            }}
          >
            ×
          </button>
        </span>
      )}
    </div>
  );
}

function ContentList({ items, refresh }: { items: ContentItem[]; refresh: () => void }) {
  const [filter, setFilter] = useState<string>(ALL);
  const [archived, setArchived] = useState(false);
  const folders = useFolders((s) => s.folders);
  const hydrateFolders = useFolders((s) => s.hydrate);
  useEffect(hydrateFolders, [hydrateFolders]);
  // Older items carry a folder NAME: give them a real folder once.
  useEffect(() => {
    void migrateLegacyFolders(items).then((changed) => changed && refresh());
  }, [items, refresh]);
  const byId = useMemo(() => new Map(folders.map((f) => [f.id, f])), [folders]);
  // A folder id that no longer exists counts as Chưa phân loại.
  const folderOf = (i: ContentItem) => (i.folderId && byId.has(i.folderId) ? i.folderId : null);
  const pool = items.filter((i) => Boolean(i.archivedAt) === archived);
  const current = filter !== ALL && filter !== NO_FOLDER && !byId.has(filter) ? ALL : filter;
  const shown = pool.filter((i) => current === ALL || (current === NO_FOLDER ? !folderOf(i) : folderOf(i) === current));
  const archivedCount = items.filter((i) => i.archivedAt).length;
  const count = (id: string | null) => pool.filter((i) => folderOf(i) === id).length;

  const patch = async (it: ContentItem, p: Partial<ContentItem>) => {
    if (Object.keys(p).length) await getRepository().putContent({ ...it, ...p });
    refresh();
  };
  const moveById = (id: string, folderId: string | null) => {
    const it = items.find((x) => x.id === id);
    if (it && folderOf(it) !== folderId) void patch(it, { folderId, folder: null });
  };

  return (
    <WindowCard
      title={`Nội dung của bạn (${items.length - archivedCount})`}
      tone="cream"
      actions={
        <span className="flex items-center gap-2">
          <NewFolderButton />
          {(archivedCount > 0 || archived) && (
            <Button size="sm" variant={archived ? "primary" : "ghost"} className="h-6" aria-pressed={archived} onClick={() => setArchived(!archived)}>
              Đã lưu trữ ({archivedCount})
            </Button>
          )}
        </span>
      }
    >
      {items.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 border-b-[1.5px] border-charcoal bg-paper px-3 py-2" role="toolbar" aria-label="Thư mục nội dung">
          <FolderTab label="Tất cả" count={pool.length} active={current === ALL} onPick={() => setFilter(ALL)} />
          {folders.map((f) => (
            <FolderTab key={f.id} folder={f} label={`📁 ${f.name}`} color={folderHex(f.color)} count={count(f.id)} active={current === f.id} onPick={() => setFilter(f.id)} onDropItem={(id) => moveById(id, f.id)} />
          ))}
          <FolderTab label="Chưa phân loại" count={count(null)} active={current === NO_FOLDER} onPick={() => setFilter(NO_FOLDER)} onDropItem={(id) => moveById(id, null)} />
          {folders.length === 0 && <span className="text-[11px] text-charcoal/50">Tạo thư mục rồi kéo bài vào để sắp xếp.</span>}
        </div>
      )}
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
            "Không có bài nào trong thư mục này. Kéo một bài vào tab thư mục, hoặc dùng ⋯ → Chuyển vào thư mục."
          )}
        </p>
      ) : (
        <ul className="divide-y divide-hairline/60">
          {shown.map((it) => {
            const pct = it.sentenceCount ? Math.round(((it.progressCursor + 1) / it.sentenceCount) * 100) : 0;
            const href = `/${it.type === "video" ? "video" : "text"}?c=${it.id}`;
            const f = folderOf(it) ? byId.get(folderOf(it)!) : undefined;
            return (
              <li
                key={it.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData(DRAG_TYPE, it.id);
                  e.dataTransfer.effectAllowed = "move";
                }}
                className={cx("flex cursor-grab flex-wrap items-center gap-3 px-4 py-3 active:cursor-grabbing", it.archivedAt && "opacity-70")}
              >
                <span className="text-lg">{it.type === "text" ? "📖" : "🎬"}</span>
                <div className="min-w-0 flex-1">
                  <Link href={href} draggable={false} className="vi-safe block truncate font-mixed font-medium hover:text-rose">
                    {it.title}
                  </Link>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-charcoal/45">
                    <Meter value={pct} className="h-1.5 w-24" />
                    {pct}% · {it.sentenceCount} câu · {new Date(it.createdAt).toLocaleDateString("vi-VN")}
                    {it.status !== "ready" && <span className="text-amber">· {it.status}</span>}
                  </div>
                </div>
                {it.hskEstimate && <Tag className="bg-lavender">HSK {it.hskEstimate}</Tag>}
                {f && <FolderBadge folder={f} />}
                <Link href={href} draggable={false} className="text-xs font-semibold text-rose-deep hover:underline">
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
