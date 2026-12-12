"use client";
import { EDITION } from "@/config/appEdition";
import { levelLabel } from "@/config/editions";
import { L } from "@/i18n/messages";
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
import { cleanFolderName, type ContentFolder, FOLDER_COLORS, FOLDER_ICONS, type FolderColor, type FolderIcon, folderGlyph, folderHex, migrateLegacyFolders, useFolders } from "@/lib/library/folders";
import {
  type ContentQuery,
  type ContentSort,
  type ContentStatusFilter,
  type ContentTypeFilter,
  contentProgress,
  DEFAULT_QUERY,
  folderSummary,
  NO_FOLDER,
  queryContent,
  SORT_LABEL,
  STATUS_LABEL,
} from "@/lib/library/filter";
import { AutoCollections } from "./AutoCollections";
import { DailyQuests, ProfileBanner } from "../gamify/Gamify";
import { PrivacyCard } from "./PrivacyCard";
import { StatsView } from "./StatsView";
import { SectionIcon } from "@/components/icons/SectionPixelIcons";

type Tab = "content" | "stats" | "world" | "dictionaries";
const TABS: Tab[] = ["content", "stats", "world", "dictionaries"];

const swatchBtn = "press h-6 w-6 rounded-md border-[1.5px] border-charcoal";

/** Name + 6 pastel colours + 6 icons: used by L("+ Tạo thư mục", "+ New folder"), ✎ on a folder card and the move menu. */
function FolderForm({ onDone, submitLabel = L(L("Tạo thư mục", "Create folder"), "Create folder"), folder }: { onDone: (f: ContentFolder) => void; submitLabel?: string; folder?: ContentFolder }) {
  const [name, setName] = useState(folder?.name ?? "");
  const [color, setColor] = useState<FolderColor>(folder?.color ?? "blush");
  const [icon, setIcon] = useState<FolderIcon>(folder?.icon ?? "general");
  const create = useFolders((s) => s.create);
  const edit = useFolders((s) => s.edit);
  return (
    <form
      className="space-y-2.5 p-3 text-xs"
      onSubmit={(e) => {
        e.preventDefault();
        if (folder) {
          edit(folder.id, { name, color, icon });
          onDone({ ...folder, name, color, icon });
          return;
        }
        const f = create(name, color, icon);
        if (f) onDone(f);
      }}
    >
      <label className="block font-semibold text-charcoal/70" htmlFor="new-folder-name">
        {L("Tên thư mục", "Folder name")}
      </label>
      <input id="new-folder-name" autoFocus maxLength={40} className={cx(inputClass, "h-8 text-xs")} value={name} placeholder={L("vd. HSK 1–3, Phim hoạt hình, Podcast luyện nghe", "e.g. HSK 1–3, Cartoons, Listening podcasts")} onChange={(e) => setName(e.target.value)} />
      <p className="font-semibold text-charcoal/70">{L("Màu đầu thẻ", "Tab colour")}</p>
      <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label={L("Màu thư mục", "Folder colour")}>
        {FOLDER_COLORS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={color === c.id}
            aria-label={c.name}
            title={c.name}
            onClick={() => setColor(c.id)}
            className={cx(swatchBtn, color === c.id && "shadow-[1.5px_1.5px_0_var(--ink-shadow)] outline outline-2 outline-offset-1 outline-charcoal")}
            style={{ background: c.hex }}
          />
        ))}
        <span className="ml-1 text-[11px] text-charcoal/60">{FOLDER_COLORS.find((c) => c.id === color)?.name}</span>
      </div>
      <p className="font-semibold text-charcoal/70">{L("Biểu tượng", "Icon")}</p>
      <div className="grid grid-cols-3 gap-1" role="radiogroup" aria-label={L("Biểu tượng thư mục", "Folder icon")}>
        {FOLDER_ICONS.map((ic) => (
          <button
            key={ic.id}
            type="button"
            role="radio"
            aria-checked={icon === ic.id}
            onClick={() => setIcon(ic.id)}
            className={cx("press flex items-center gap-1 rounded-md border-[1.5px] px-1.5 py-1 text-left text-[11px] font-semibold", icon === ic.id ? "border-charcoal bg-blush shadow-[1.5px_1.5px_0_var(--ink-shadow)]" : "border-hairline hover:border-charcoal")}
          >
            <span>{ic.glyph}</span>
            <span className="truncate">{ic.name}</span>
          </button>
        ))}
      </div>
      <Button size="sm" variant="primary" type="submit" disabled={!cleanFolderName(name)}>
        {submitLabel}
      </Button>
    </form>
  );
}

/** [📁 Tên thư mục] badge in the folder's pastel colour. */
function FolderBadge({ folder }: { folder: ContentFolder }) {
  return (
    <span className="stamp max-w-[160px] truncate" style={{ background: folderHex(folder.color) }} title={L(`Thư mục: ${folder.name}`, `Folder: ${folder.name}`)}>
      {folderGlyph(folder.icon)} {folder.name}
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
      title={L("Tuỳ chọn", "Options")}
      width={280}
      trigger={(p) => (
        <Button size="sm" variant="ghost" aria-label={L(`Tuỳ chọn cho ${item.title}`, `Options for ${item.title}`)} {...p}>
          ⋯
        </Button>
      )}
    >
      {creating ? (
        <FolderForm submitLabel={L("Tạo & chuyển vào", "Create & move")} onDone={(f) => move(f.id)} />
      ) : (
        <div className="space-y-3 p-3 text-xs">
          <div className="space-y-1">
            <p className="font-semibold text-charcoal/70">{L("📁 Chuyển vào thư mục…", "📁 Move to folder…")}</p>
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
                  <span className="min-w-0 flex-1 truncate">
                    {folderGlyph(f.icon)} {f.name}
                  </span>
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
                {L("Chưa phân loại", "Unsorted")} {!item.folderId && "✓"}
              </button>
              <button type="button" onClick={() => setCreating(true)} className="press rounded-md border-[1.5px] border-dashed border-charcoal/50 px-2 py-1 text-left font-semibold hover:bg-cream">
                {L("+ Tạo thư mục…", "+ New folder…")}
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
              {item.archivedAt ? L("↺ Khôi phục", "↺ Restore") : L("▣ Lưu trữ", "▣ Archive")}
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
                {busy ? L("Đang xử lý…", "Processing…") : L("⟳ Xử lý lại", "⟳ Reprocess")}
              </Button>
            )}
            <Button size="sm" variant="ghost" className="text-rose-deep" onClick={onDelete}>
              {L("✕ Xoá vĩnh viễn", "✕ Delete forever")}
            </Button>
          </div>
        </div>
      )}
    </RetroPopup>
  );
}

const DRAG_TYPE = "application/x-gaia-content";

/** Drop-target wiring for a folder card: a dashed rose outline while a row hovers over it. */
function useDrop(onDropItem?: (id: string) => void) {
  const [over, setOver] = useState(false);
  const handlers = onDropItem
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
  return { over, handlers };
}

function FolderEditTrigger({ p, name }: { p: object; name: string }) {
  return (
    <button type="button" {...p} aria-label={L(`Sửa thư mục ${name}`, `Edit folder ${name}`)} title={L("Đổi tên / màu / biểu tượng", "Rename / colour / icon")} className="press rounded-sm bg-paper/80 px-1 text-[11px] hover:bg-paper">
      ✎
    </button>
  );
}

/** One card in THƯ MỤC CỦA BẠN: pastel header, counts, completion bar; a filter and a drop target. */
function FolderCard({
  title,
  glyph,
  color,
  items,
  active,
  onPick,
  onDropItem,
  folder,
}: {
  title: string;
  glyph: string;
  color: string;
  items: ContentItem[];
  active: boolean;
  onPick: () => void;
  onDropItem?: (id: string) => void;
  folder?: ContentFolder;
}) {
  const { over, handlers } = useDrop(onDropItem);
  const [editing, setEditing] = useState(false);
  const remove = useFolders((s) => s.remove);
  const sum = folderSummary(items);
  return (
    <div
      {...handlers}
      data-testid={folder ? `folder-card-${folder.name}` : "folder-card-all"}
      className={cx(
        "group/folder relative border-[1.5px] bg-paper transition-transform",
        active ? "border-rose-deep shadow-[3px_3px_0_var(--accent-strong)]" : "border-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)]",
        over && "-translate-y-0.5 outline outline-2 outline-offset-2 outline-dashed outline-rose-deep",
      )}
    >
      <button type="button" onClick={onPick} aria-pressed={active} className="block w-full rounded-none text-left">
        <span className="flex items-center gap-1.5 border-b-[1.5px] border-charcoal px-2 py-1.5" style={{ background: color }}>
          <span aria-hidden className="text-[15px] leading-none">
            {glyph}
          </span>
          <span className={cx("min-w-0 flex-1 truncate text-[12.5px] font-bold", folder && "pr-10")}>{title}</span>
        </span>
        <span className="block space-y-1.5 px-2.5 py-2">
          <span className="block text-[11.5px] text-charcoal/70">
            <b className="tabular-nums text-charcoal">{sum.items}</b> {L("bài", "items")} · <b className="tabular-nums text-charcoal">{sum.sentences}</b> {L("câu", "sentences")}
          </span>
          <span className="flex items-center gap-2">
            <Meter value={sum.pct} className="h-2 flex-1" />
            <span className="font-mono text-[10.5px] tabular-nums text-charcoal/70">{sum.pct}%</span>
          </span>
          {active && folder && <span className="stamp bg-blush text-[10px]">{L("✓ Đang lọc", "✓ Filtering")}</span>}
        </span>
      </button>
      {folder && (
        <span className={cx("absolute right-1 top-1 flex gap-0.5", active || editing ? "opacity-100" : "opacity-0 group-hover/folder:opacity-100 focus-within:opacity-100")}>
          <RetroPopup
            open={editing}
            onOpenChange={setEditing}
            title={L("Sửa thư mục", "Edit folder")}
            tone="cream"
            width={300}
            trigger={(p) => <FolderEditTrigger p={p} name={folder.name} />}
          >
            <FolderForm folder={folder} submitLabel={L("Lưu thay đổi", "Save changes")} onDone={() => setEditing(false)} />
          </RetroPopup>
          <button
            type="button"
            aria-label={L(`Xoá thư mục ${folder.name}`, `Delete folder ${folder.name}`)}
            title={L("Xoá thư mục (giữ nguyên các bài bên trong)", "Delete folder (keeps the items inside)")}
            className="press rounded-sm bg-paper/80 px-1 text-[11px] hover:bg-tile-bad"
            onClick={() => {
              if (window.confirm(L(`Xoá thư mục "${folder.name}"? Các bài bên trong được giữ lại và chuyển về Chưa phân loại.`, `Delete folder "${folder.name}"? Items inside are kept and moved to Unsorted.`))) void remove(folder.id);
            }}
          >
            🗑
          </button>
        </span>
      )}
    </div>
  );
}

/** THƯ MỤC CỦA BẠN: L("Tất cả nội dung", "All content") first, then each folder; click filters, drop moves. */
function FolderSection({
  items,
  folders,
  selected,
  onSelect,
  onMove,
}: {
  items: ContentItem[];
  folders: ContentFolder[];
  selected: string | null;
  onSelect: (id: string | null) => void;
  onMove: (itemId: string, folderId: string | null) => void;
}) {
  const [creating, setCreating] = useState(false);
  return (
    <WindowCard
      title={L(`THƯ MỤC CỦA BẠN (${folders.length})`, `YOUR FOLDERS (${folders.length})`)}
      tone="lavender"
      actions={
        <RetroPopup
          open={creating}
          onOpenChange={setCreating}
          title={L("Tạo thư mục", "Create folder")}
          tone="cream"
          width={320}
          trigger={(p) => (
            <Button size="sm" variant="primary" className="h-6 whitespace-nowrap" {...p}>
              {L("+ Tạo thư mục", "+ New folder")}
            </Button>
          )}
        >
          <FolderForm onDone={() => setCreating(false)} />
        </RetroPopup>
      }
    >
      <div className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 lg:grid-cols-4" data-testid="folder-grid">
        <FolderCard title={L("Tất cả nội dung", "All content")} glyph="🗂" color="#FBF3E4" items={items} active={selected === null} onPick={() => onSelect(null)} />
        {folders.map((f) => (
          <FolderCard
            key={f.id}
            folder={f}
            title={f.name}
            glyph={folderGlyph(f.icon)}
            color={folderHex(f.color)}
            items={items.filter((i) => i.folderId === f.id)}
            active={selected === f.id}
            onPick={() => onSelect(selected === f.id ? null : f.id)}
            onDropItem={(id) => onMove(id, f.id)}
          />
        ))}
        {folders.length === 0 && (
          <p className="col-span-1 self-center text-[11.5px] text-charcoal/55 sm:col-span-2">{L("Tạo thư mục rồi kéo bài từ danh sách bên dưới thả vào thẻ thư mục để sắp xếp.", "Create a folder, then drag items from the list below onto a folder card to sort them.")}</p>
        )}
      </div>
    </WindowCard>
  );
}

const pillBtn = "press h-7 rounded-md border-[1.5px] px-2.5 text-[12px] font-semibold whitespace-nowrap";

/** Search, type pills, HSK / progress filters and sort, inside Nội dung của bạn. */
function ContentToolbar({ q, setQ, pool }: { q: ContentQuery; setQ: (p: Partial<ContentQuery>) => void; pool: ContentItem[] }) {
  const count = (t: ContentTypeFilter) => (t === "all" ? pool.length : pool.filter((i) => i.type === t).length);
  return (
    <div className="space-y-2 border-b-[1.5px] border-charcoal bg-paper px-3 py-2.5" role="search" data-testid="content-toolbar">
      <div className="relative">
        <input
          aria-label={L("Tìm nội dung", "Search content")}
          className={cx(inputClass, "h-8 pr-8 text-xs")}
          placeholder={L("🔍 Tìm tên bài đọc, video, từ khóa...", "🔍 Search readings, videos, keywords...")}
          value={q.q}
          onChange={(e) => setQ({ q: e.target.value })}
        />
        {q.q && (
          <button type="button" aria-label={L("Xoá tìm kiếm", "Clear search")} onClick={() => setQ({ q: "" })} className="press absolute right-1 top-1/2 h-6 w-6 -translate-y-1/2 rounded-md text-[13px] font-bold hover:bg-blush-soft">
            ×
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <div className="flex gap-1" role="radiogroup" aria-label={L("Loại nội dung", "Content type")}>
          {(
            [
              ["all", L("Tất cả", "All")],
              ["text", L("📖 Văn bản", "📖 Text")],
              ["video", "🎬 Video"],
            ] as const
          ).map(([t, label]) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={q.type === t}
              onClick={() => setQ({ type: t })}
              className={cx(pillBtn, q.type === t ? "border-charcoal bg-blush shadow-[1.5px_1.5px_0_var(--ink-shadow)]" : "border-hairline hover:border-charcoal")}
            >
              {label} <span className="tabular-nums text-charcoal/60">({count(t)})</span>
            </button>
          ))}
        </div>
        <span className="ml-auto flex flex-wrap items-center gap-1.5">
          <Select<string>
            label={L("Cấp HSK", "HSK level")}
            value={q.hsk}
            onChange={(v) => setQ({ hsk: v })}
            options={[{ value: "any", label: L("Mọi HSK", "Any HSK") }, ...["1", "2", "3", "4", "5", "6"].slice(0, EDITION.level.count === 7 ? 6 : EDITION.level.count).map((h) => ({ value: h, label: levelLabel(EDITION, Number(h)) }))]}
          />
          <Select<ContentStatusFilter>
            label={L("Tiến độ", "Progress")}
            value={q.status}
            onChange={(v) => setQ({ status: v })}
            options={(Object.keys(STATUS_LABEL) as ContentStatusFilter[]).map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
          />
          <Select<ContentSort>
            label={L("Sắp xếp", "Sort")}
            value={q.sort}
            onChange={(v) => setQ({ sort: v })}
            options={(Object.keys(SORT_LABEL) as ContentSort[]).map((s) => ({ value: s, label: `${L(L("Sắp xếp", "Sort"), "Sort")}: ${SORT_LABEL[s]}` }))}
          />
        </span>
      </div>
    </div>
  );
}

function ContentList({ items, refresh }: { items: ContentItem[]; refresh: () => void }) {
  const [query, setQuery] = useState<ContentQuery>(DEFAULT_QUERY);
  const [archived, setArchived] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const folders = useFolders((s) => s.folders);
  const hydrateFolders = useFolders((s) => s.hydrate);
  useEffect(hydrateFolders, [hydrateFolders]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);
  // Older items carry a folder NAME: give them a real folder once.
  useEffect(() => {
    void migrateLegacyFolders(items).then((changed) => changed && refresh());
  }, [items, refresh]);
  const byId = useMemo(() => new Map(folders.map((f) => [f.id, f])), [folders]);
  // A folder id that no longer exists counts as Chưa phân loại.
  const folderOf = (i: ContentItem) => (i.folderId && byId.has(i.folderId) ? i.folderId : null);
  const pool = useMemo(() => items.filter((i) => Boolean(i.archivedAt) === archived), [items, archived]);
  const folderFilter = query.folder && query.folder !== NO_FOLDER && !byId.has(query.folder) ? null : query.folder;
  const shown = useMemo(() => queryContent(pool, { ...query, folder: folderFilter }, folders), [pool, query, folderFilter, folders]);
  const archivedCount = items.filter((i) => i.archivedAt).length;
  const setQ = (p: Partial<ContentQuery>) => setQuery((q) => ({ ...q, ...p }));
  const filtering = query.q.trim() !== "" || query.type !== "all" || query.hsk !== "any" || query.status !== "any" || folderFilter !== null;

  const patch = async (it: ContentItem, p: Partial<ContentItem>) => {
    if (Object.keys(p).length) await getRepository().putContent({ ...it, ...p });
    refresh();
  };
  const moveById = (id: string, folderId: string | null) => {
    const it = items.find((x) => x.id === id);
    if (!it || folderOf(it) === folderId) return;
    void patch(it, { folderId, folder: null });
    setToast(`${L("Đã chuyển", "Moved")} “${it.title}” ${L("vào", "to")} ${folderId ? `📁 ${byId.get(folderId)?.name}` : L("Chưa phân loại", "Unsorted")}`);
  };

  return (
    <>
      <FolderSection items={pool} folders={folders} selected={folderFilter} onSelect={(id) => setQ({ folder: id })} onMove={moveById} />
      <WindowCard
        title={L(`Nội dung của bạn (${items.length - archivedCount})`, `Your content (${items.length - archivedCount})`)}
        tone="cream"
        actions={
          (archivedCount > 0 || archived) && (
            <Button size="sm" variant={archived ? "primary" : "ghost"} className="h-6" aria-pressed={archived} onClick={() => setArchived(!archived)}>
              {L("Đã lưu trữ", "Archived")} ({archivedCount})
            </Button>
          )
        }
      >
        {items.length > 0 && <ContentToolbar q={query} setQ={setQ} pool={pool} />}
        {folderFilter && (
          <div className="flex items-center gap-2 border-b border-hairline/60 bg-blush-soft px-4 py-1.5 text-[11.5px]">
            {L("Đang lọc theo thư mục", "Filtering by folder")}: <b>{folderFilter === NO_FOLDER ? L("Chưa phân loại", "Unsorted") : byId.get(folderFilter)?.name}</b>
            <button type="button" onClick={() => setQ({ folder: null })} className="press ml-auto rounded-md border border-charcoal bg-paper px-1.5 text-[11px] font-semibold hover:bg-blush">
              {L("× Bỏ lọc thư mục", "× Clear folder filter")}
            </button>
          </div>
        )}
        {shown.length === 0 ? (
          items.length === 0 ? (
            <p className="p-6 text-sm text-charcoal/50">
              {L("Chưa có bài nào.", "Nothing here yet.")}{" "}
              <Link href="/text" className="font-bold text-rose">
                {L("Tạo bài đọc đầu tiên →", "Create your first reading →")}
              </Link>
            </p>
          ) : (
            <div className="flex flex-col items-center gap-2 p-8 text-center" data-testid="content-empty-filter">
              <p className="font-pixel text-[13px]">{L("Không tìm thấy nội dung phù hợp", "No matching content")}</p>
              <p className="text-xs text-charcoal/55">{archived ? L("Không có bài nào đã lưu trữ khớp bộ lọc.", "No archived items match the filters.") : L("Thử từ khóa khác hoặc bỏ bớt bộ lọc.", "Try another keyword or remove some filters.")}</p>
              {filtering && (
                <Button size="sm" variant="primary" onClick={() => setQuery({ ...DEFAULT_QUERY, sort: query.sort })}>
                  {L("Xóa bộ lọc", "Clear filters")}
                </Button>
              )}
            </div>
          )
        ) : (
          <ul className="divide-y divide-hairline/60">
            {shown.map((it) => {
              const pct = contentProgress(it);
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
                  title={L("Kéo thả vào một thẻ thư mục để sắp xếp", "Drag onto a folder card to sort")}
                >
                  <span className="text-lg">{it.type === "text" ? "📖" : "🎬"}</span>
                  <div className="min-w-0 flex-1">
                    <Link href={href} draggable={false} className="vi-safe block truncate font-mixed font-medium hover:text-rose">
                      {it.title}
                    </Link>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-charcoal/45">
                      <Meter value={pct} className="h-1.5 w-24" />
                      {pct}% · {it.sentenceCount} {L("câu", "sentences")} · {new Date(it.createdAt).toLocaleDateString(L("vi-VN", "en-GB"))}
                      {it.status !== "ready" && <span className="text-amber">· {it.status}</span>}
                    </div>
                  </div>
                  {it.hskEstimate && <Tag className="bg-lavender">{levelLabel(EDITION, it.hskEstimate)}</Tag>}
                  {f && <FolderBadge folder={f} />}
                  <Link href={href} draggable={false} className="text-xs font-semibold text-rose-deep hover:underline">
                    {it.progressCursor > 0 ? L(`▸ Tiếp tục câu ${Math.min(it.progressCursor + 1, it.sentenceCount)}`, `▸ Continue at sentence ${Math.min(it.progressCursor + 1, it.sentenceCount)}`) : L("▸ Mở bài", "▸ Open")}
                  </Link>
                  <RowMenu
                    item={it}
                    folders={folders}
                    onChanged={(p) => void patch(it, p)}
                    onDelete={async () => {
                      if (!window.confirm(L(`Xoá vĩnh viễn "${it.title}"? Các câu đã lưu từ bài này vẫn được giữ.`, `Delete "${it.title}" forever? Sentences you saved from it are kept.`))) return;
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
      {toast && (
        <div role="status" className="fixed bottom-5 left-1/2 z-[300] -translate-x-1/2 border-[1.5px] border-charcoal bg-sage px-3 py-1.5 text-xs font-semibold shadow-[2px_2px_0_var(--ink-shadow)]" data-testid="folder-toast">
          ✓ {toast}
        </div>
      )}
    </>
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
      <DailyQuests />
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
        <h1 className="flex items-center gap-2 font-pixel text-xl tracking-wide" data-testid="pane-title"><SectionIcon section="library" />{L("THƯ VIỆN", "LIBRARY")}</h1>
        <Segmented<Tab>
          label={L("Thư viện", "Library")}
          value={tab}
          onChange={(t) => router.replace(`/library?tab=${t}`)}
          options={[
            { value: "content", label: L("Nội dung", "Content") },
            { value: "stats", label: L("Thống kê", "Stats") },
            { value: "world", label: L("Khu vườn Gaia", "Gaia Garden") },
            { value: "dictionaries", label: L("Từ điển", "Dictionaries") },
          ]}
        />
      </div>
      <ProfileBanner />
      {tab === "content" && <ContentTab />}
      {tab === "stats" && <StatsView />}
      {tab === "world" && <GaiaWorld />}
      {tab === "dictionaries" && <DictionaryManager />}
    </div>
  );
}
