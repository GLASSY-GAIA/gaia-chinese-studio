"use client";
import { L } from "@/i18n/messages";
import { useCallback, useEffect, useRef, useState } from "react";
import { getDictionaryStore } from "@/lib/dictionary";
import type { ImportProgress } from "@/lib/dictionary/store";
import type { DictionaryInfo, DictionaryRole } from "@/lib/dictionary/types";
import { YomitanImportError } from "@/lib/dictionary/yomitan/parser";
import { Button, cx, Tag, Select, WindowCard } from "../ui/primitives";
import { activeWorkspace } from "@/lib/workspace/workspace";

/** Gloss language names, each written in its own language. */
const GLOSS_NAME: Record<string, string> = { vi: "Tiếng Việt", en: "English", ja: "日本語", ko: "한국어", fr: "Français", th: "ไทย", id: "Bahasa Indonesia", ms: "Bahasa Melayu", de: "Deutsch", it: "Italiano", ru: "Русский", ar: "العربية", es: "Español", pt: "Português", hi: "हिन्दी", zh: "中文", da: "Dansk", tl: "Tagalog" };

const ROLE_LABEL: Record<DictionaryRole, string> = {
  lexicon: L("Từ vựng (tách từ + âm đọc)", "Vocabulary (segmentation + readings)"),
  phrase: L("Cụm từ / tên riêng", "Phrases / proper names"),
  character: L("Chữ đơn (Hán-Việt)", "Single characters"),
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
        const msg = err instanceof YomitanImportError ? err.message : L("Lỗi không xác định khi nhập", "Unknown import error");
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
      <WindowCard title={L("Nhập từ điển Yomitan", "Import a Yomitan dictionary")} tone="lavender">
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
            {L("Kéo thả file", "Drop a Yomitan")} <b>.zip</b> {L("Yomitan (index.json + term_bank_*.json) vào đây", "(index.json + term_bank_*.json) here")}
          </p>
          <p className="text-xs text-charcoal/60">{L("Không bắt buộc: zh-vi-core đã có sẵn. Từ điển bạn nhập được gộp cùng zh-vi-core và lưu trong trình duyệt (IndexedDB).", "Optional: the built-in CC-CEDICT dictionary is ready. Dictionaries you import are merged with it and stored in your browser (IndexedDB).")}</p>
          <input ref={input} type="file" accept=".zip" multiple hidden onChange={(e) => void importFiles([...(e.target.files ?? [])])} />
          <Button variant="primary" disabled={busy} onClick={() => input.current?.click()}>
            {L("Chọn file…", "Choose file…")}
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
                  <span className="text-sage-deep">✓ {q.progress?.terms.toLocaleString()} {L("mục", "entries")}</span>
                ) : (
                  <span className="text-charcoal/50">
                    {q.progress ? `${q.progress.file ?? ""} · ${q.progress.terms.toLocaleString()} ${L("mục", "entries")}…` : L("Đang chờ…", "Waiting…")}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </WindowCard>

      <WindowCard title={L(`Từ điển đã cài (${dicts.length})`, `Installed dictionaries (${dicts.length})`)} tone="cream">
        {dicts.length === 0 ? (
          <p className="p-6 text-sm text-charcoal/50">{L("Chưa có từ điển nào.", "No dictionaries yet.")}</p>
        ) : (
          <ol className="divide-y divide-hairline/60">
            {dicts.map((d, i) => (
              <li key={d.id} className={cx("flex flex-wrap items-center gap-3 px-4 py-3", !d.enabled && "opacity-55")}>
                <span className="w-6 text-center font-pixel text-xs text-charcoal/40">{i + 1}</span>
                <div className="flex flex-col">
                  <button aria-label={L("Ưu tiên cao hơn", "Higher priority")} className="text-xs text-charcoal/40 hover:text-rose disabled:opacity-20" disabled={i === 0} onClick={() => move(d.id, -1)}>
                    ▲
                  </button>
                  <button aria-label={L("Ưu tiên thấp hơn", "Lower priority")} className="text-xs text-charcoal/40 hover:text-rose disabled:opacity-20" disabled={i === dicts.length - 1} onClick={() => move(d.id, 1)}>
                    ▼
                  </button>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-bold">{d.title}</span>
                    <Tag className="bg-cream">{d.revision}</Tag>
                    {d.builtin && <Tag className="bg-accent text-on-accent">{L("Tích hợp sẵn", "Built-in")}</Tag>}
                    <Tag className={d.glossLanguage === activeWorkspace() ? "bg-sage" : "bg-lavender"}>{GLOSS_NAME[d.glossLanguage] ?? L("Khác", "Other")}</Tag>
                  </div>
                  <div className="text-xs text-charcoal/45">
                    {d.termCount.toLocaleString()} {L("mục", "entries")}{d.metaCount ? ` · ${d.metaCount.toLocaleString()} ${L("tần suất", "frequency")}` : ""}
                  </div>
                </div>
                <Select<DictionaryRole>
                  label={L("Vai trò", "Role")}
                  value={d.role}
                  onChange={(role) => void store.updateDictionary(d.id, { role })}
                  options={(Object.keys(ROLE_LABEL) as DictionaryRole[]).map((r) => ({ value: r, label: ROLE_LABEL[r] }))}
                />
                <label className="flex items-center gap-1.5 text-xs">
                  <input type="checkbox" className="gaia-check" checked={d.enabled} onChange={(e) => void store.updateDictionary(d.id, { enabled: e.target.checked })} />
                  {L("Bật", "On")}
                </label>
                {!d.builtin && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      if (window.confirm(L(`Xoá từ điển ${d.title}?`, `Delete dictionary ${d.title}?`))) void store.deleteDictionary(d.id);
                    }}
                  >
                    {L("Xoá", "Delete")}
                  </Button>
                )}
              </li>
            ))}
          </ol>
        )}
        <p className="border-t border-charcoal px-4 py-2 text-[11px] text-charcoal/60">
          {L("Thứ tự = độ ưu tiên khi hiển thị nghĩa và chọn âm đọc. zh-vi-core có sẵn trong ứng dụng; dùng ▲▼ để đặt từ điển bạn nhập lên trên hoặc dưới nó. Bài đọc cũ có thể \"Xử lý lại\" trong Thư viện sau khi đổi từ điển.", "Order = priority for meanings and readings. The built-in dictionary ships with the app; use ▲▼ to put imported dictionaries above or below it. Older readings can be \"Reprocessed\" in the Library after changing dictionaries.")}
        </p>
      </WindowCard>
    </div>
  );
}
