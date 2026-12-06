"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { getDictionaryStore } from "@/lib/dictionary";
import type { ImportProgress } from "@/lib/dictionary/store";
import type { DictionaryInfo, DictionaryRole } from "@/lib/dictionary/types";
import { YomitanImportError } from "@/lib/dictionary/yomitan/parser";
import { Button, cx, Tag, Select, WindowCard } from "../ui/primitives";

const ROLE_LABEL: Record<DictionaryRole, string> = {
  lexicon: "Từ vựng (tách từ + âm đọc)",
  phrase: "Cụm từ / tên riêng",
  character: "Chữ đơn (Hán-Việt)",
};

/** Import Yomitan ZIPs, reorder priority, toggle, set role, delete. */
export function DictionaryManager() {
  const store = getDictionaryStore();
  const [dicts, setDicts] = useState<DictionaryInfo[]>([]);
  const [queue, setQueue] = useState<Array<{ name: string; progress?: ImportProgress; error?: string; done?: boolean }>>([]);
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const refresh = useCallback(() => void store.listDictionaries().then(setDicts), [store]);
  useEffect(() => {
    refresh();
    return store.subscribe(refresh);
  }, [refresh, store]);

  const importFiles = async (files: File[]) => {
    const zips = files.filter((f) => f.name.toLowerCase().endsWith(".zip"));
    if (!zips.length) return;
    setBusy(true);
    setQueue(zips.map((f) => ({ name: f.name })));
    for (let i = 0; i < zips.length; i++) {
      try {
        await store.importZip(zips[i], (p) => setQueue((q) => q.map((x, j) => (j === i ? { ...x, progress: p } : x))));
        setQueue((q) => q.map((x, j) => (j === i ? { ...x, done: true } : x)));
      } catch (err) {
        const msg = err instanceof YomitanImportError ? err.message : "Lỗi không xác định khi nhập";
        setQueue((q) => q.map((x, j) => (j === i ? { ...x, error: msg } : x)));
      }
    }
    setBusy(false);
  };

  const move = (id: string, dir: -1 | 1) => {
    const ids = dicts.map((d) => d.id);
    const i = ids.indexOf(id);
    const j = i + dir;
    if (j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    void store.reorder(ids);
  };

  return (
    <div className="space-y-6">
      <WindowCard title="Nhập từ điển Yomitan" tone="lavender">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            void importFiles([...e.dataTransfer.files]);
          }}
          className={cx("m-4 flex flex-col items-center gap-2 border-2 border-dashed p-8 text-center", drag ? "border-rose bg-blush-soft" : "border-charcoal")}
        >
          <p className="text-sm text-charcoal/70">
            Kéo thả file <b>.zip</b> Yomitan (index.json + term_bank_*.json) vào đây
          </p>
          <p className="text-xs text-charcoal/60">Không bắt buộc: zh-vi-core đã có sẵn. Từ điển bạn nhập được gộp cùng zh-vi-core và lưu trong trình duyệt (IndexedDB).</p>
          <input ref={input} type="file" accept=".zip" multiple hidden onChange={(e) => void importFiles([...(e.target.files ?? [])])} />
          <Button variant="primary" disabled={busy} onClick={() => input.current?.click()}>
            Chọn file…
          </Button>
        </div>
        {queue.length > 0 && (
          <ul className="space-y-1 px-4 pb-4 text-xs">
            {queue.map((q) => (
              <li key={q.name} className="flex items-center gap-2 border border-charcoal bg-cream px-3 py-2">
                <span className="flex-1 truncate font-medium">{q.name}</span>
                {q.error ? (
                  <span className="text-rose-deep">{q.error}</span>
                ) : q.done ? (
                  <span className="text-sage-deep">✓ {q.progress?.terms.toLocaleString()} mục</span>
                ) : (
                  <span className="text-charcoal/50">
                    {q.progress ? `${q.progress.file ?? ""} · ${q.progress.terms.toLocaleString()} mục…` : "Đang chờ…"}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </WindowCard>

      <WindowCard title={`Từ điển đã cài (${dicts.length})`} tone="cream">
        {dicts.length === 0 ? (
          <p className="p-6 text-sm text-charcoal/50">Chưa có từ điển nào.</p>
        ) : (
          <ol className="divide-y divide-hairline/60">
            {dicts.map((d, i) => (
              <li key={d.id} className={cx("flex flex-wrap items-center gap-3 px-4 py-3", !d.enabled && "opacity-55")}>
                <span className="w-6 text-center font-pixel text-xs text-charcoal/40">{i + 1}</span>
                <div className="flex flex-col">
                  <button aria-label="Ưu tiên cao hơn" className="text-xs text-charcoal/40 hover:text-rose disabled:opacity-20" disabled={i === 0} onClick={() => move(d.id, -1)}>
                    ▲
                  </button>
                  <button aria-label="Ưu tiên thấp hơn" className="text-xs text-charcoal/40 hover:text-rose disabled:opacity-20" disabled={i === dicts.length - 1} onClick={() => move(d.id, 1)}>
                    ▼
                  </button>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-bold">{d.title}</span>
                    <Tag className="bg-cream">{d.revision}</Tag>
                    {d.builtin && <Tag className="bg-rose text-cream">Tích hợp sẵn</Tag>}
                    <Tag className={d.glossLanguage === "vi" ? "bg-sage" : "bg-lavender"}>{d.glossLanguage === "vi" ? "Tiếng Việt" : d.glossLanguage === "en" ? "English" : "Khác"}</Tag>
                  </div>
                  <div className="text-xs text-charcoal/45">
                    {d.termCount.toLocaleString()} mục{d.metaCount ? ` · ${d.metaCount.toLocaleString()} tần suất` : ""}
                  </div>
                </div>
                <Select<DictionaryRole>
                  label="Vai trò"
                  value={d.role}
                  onChange={(role) => void store.updateDictionary(d.id, { role })}
                  options={(Object.keys(ROLE_LABEL) as DictionaryRole[]).map((r) => ({ value: r, label: ROLE_LABEL[r] }))}
                />
                <label className="flex items-center gap-1.5 text-xs">
                  <input type="checkbox" className="gaia-check" checked={d.enabled} onChange={(e) => void store.updateDictionary(d.id, { enabled: e.target.checked })} />
                  Bật
                </label>
                {!d.builtin && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      if (window.confirm(`Xoá từ điển ${d.title}?`)) void store.deleteDictionary(d.id);
                    }}
                  >
                    Xoá
                  </Button>
                )}
              </li>
            ))}
          </ol>
        )}
        <p className="border-t border-charcoal px-4 py-2 text-[11px] text-charcoal/60">
          Thứ tự = độ ưu tiên khi hiển thị nghĩa và chọn âm đọc. zh-vi-core có sẵn trong ứng dụng; dùng ▲▼ để đặt từ điển bạn nhập lên trên hoặc dưới nó. Bài đọc cũ có thể &quot;Xử lý lại&quot; trong Thư viện sau khi đổi từ điển.
        </p>
      </WindowCard>
    </div>
  );
}
