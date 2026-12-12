"use client";
import { L } from "@/i18n/messages";
import { useState } from "react";
import { type AnkiMedia, audioExt, buildApkg, exportFileName, toAnkiRows, toTsv } from "@/lib/save/anki";
import { loadSqlJs } from "@/lib/save/sqljs";
import { getSentenceAudio } from "@/lib/services/tts-client";
import { useSettings } from "@/lib/state/settings";
import type { ContentSentence, SavedItem } from "@/lib/types/domain";
import { cx, RetroPopup } from "../ui/primitives";

function download(data: BlobPart, type: string, name: string) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

type Format = "apkg" | "tsv";

const triggerBtn =
  "press inline-flex h-9 items-center gap-1.5 rounded-md border-[1.5px] border-charcoal bg-paper px-3 text-[13px] font-semibold shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-lavender disabled:opacity-40";

/** SAVE → L("⇩ Xuất Anki", "⇩ Export to Anki"): exports exactly the cards currently shown (search + filters applied). */
export function AnkiExport({ items, sentences }: { items: SavedItem[]; sentences: Record<string, ContentSentence> }) {
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<Format>("apkg");
  const [withAudio, setWithAudio] = useState(true);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async () => {
    setBusy(true);
    try {
      const rows = toAnkiRows(items, sentences);
      if (format === "tsv") {
        download(toTsv(rows), "text/tab-separated-values;charset=utf-8", exportFileName("tsv"));
        setStatus(L(`Đã xuất ${rows.length} thẻ (.tsv).`, `Exported ${rows.length} cards (.tsv).`));
        return;
      }
      const media: AnkiMedia[] = [];
      let missing = 0;
      if (withAudio) {
        const voice = useSettings.getState().settings.voice;
        let done = 0;
        const queue = [...rows];
        const worker = async () => {
          for (let r = queue.shift(); r; r = queue.shift()) {
            try {
              const a = await getSentenceAudio({ text: r.audioText, voice: { ...voice, speed: Math.min(1, voice.speed) } });
              media.push({ rowId: r.id, data: new Uint8Array(await a.blob.arrayBuffer()), ext: audioExt(a.blob.type) });
            } catch {
              missing++;
            }
            setStatus(L(`Đang tạo âm thanh ${++done} / ${rows.length}…`, `Generating audio ${++done} / ${rows.length}…`));
          }
        };
        await Promise.all([worker(), worker(), worker()]);
      }
      setStatus(L("Đang đóng gói .apkg…", "Packing .apkg…"));
      const bytes = await buildApkg(rows, { SQL: await loadSqlJs(), media });
      download(bytes as Uint8Array<ArrayBuffer>, "application/octet-stream", exportFileName("apkg"));
      setStatus(L(`Đã xuất ${rows.length} thẻ (.apkg${withAudio ? `, ${media.length} âm thanh` : ""}).${missing ? ` ${missing} câu không tạo được âm thanh.` : ""}`, `Exported ${rows.length} cards (.apkg${withAudio ? `, ${media.length} audio files` : ""}).${missing ? ` ${missing} sentences had no audio.` : ""}`));
    } catch (err) {
      setStatus(`${L("Xuất thất bại", "Export failed")}: ${err instanceof Error ? err.message : L("lỗi không rõ", "unknown error")}`);
    } finally {
      setBusy(false);
    }
  };

  const option = (value: Format, label: string, hint: string) => (
    <label className={cx("flex cursor-pointer items-start gap-2 border-[1.5px] p-2", format === value ? "border-charcoal bg-blush" : "border-hairline")}>
      <input type="radio" name="anki-format" checked={format === value} onChange={() => setFormat(value)} className="mt-1 accent-rose" />
      <span>
        <b>{label}</b>
        <span className="block text-xs text-charcoal/65">{hint}</span>
      </span>
    </label>
  );

  return (
    <RetroPopup
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v && !busy) setStatus(null);
      }}
      title={L("XUẤT ANKI", "ANKI EXPORT")}
      width={320}
      trigger={(p) => (
        <button type="button" className={triggerBtn} {...p} disabled={items.length === 0}>
          {L("⇩ Xuất Anki", "⇩ Export to Anki")}
        </button>
      )}
    >
      <div className="space-y-3 p-3 text-sm">
        <p className="text-xs text-charcoal/70">
          {L("Xuất", "Export")} <b>{items.length}</b> {L("mục đang hiển thị (theo tìm kiếm và bộ lọc).", "items currently shown (by search and filters).")}
        </p>
        {option("apkg", L("Gói Anki (.apkg)", "Anki package (.apkg)"), L("Mở trực tiếp bằng Anki: chữ Hán, pinyin, nghĩa, câu ngữ cảnh, nguồn, ghi chú.", "Opens directly in Anki: characters, pinyin, meaning, context sentence, source, notes."))}
        {option("tsv", L("Bảng văn bản (.tsv)", "Text table (.tsv)"), L("Nhập qua File → Import trong Anki, hoặc mở bằng Excel.", "Import via File → Import in Anki, or open in Excel."))}
        {format === "apkg" && (
          <label className="flex items-center gap-2 text-xs">
            <input type="checkbox" checked={withAudio} onChange={(e) => setWithAudio(e.target.checked)} className="accent-rose" />
            {L("Kèm âm thanh đọc mẫu", "Include model audio")}
          </label>
        )}
        <button
          type="button"
          onClick={() => void run()}
          disabled={busy || items.length === 0}
          className="press inline-flex h-9 w-full items-center justify-center rounded-md border-[1.5px] border-charcoal bg-accent px-4 font-bold text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-accent-hover disabled:opacity-50"
        >
          {busy ? L("Đang xuất…", "Exporting…") : L("Tải xuống", "Download")}
        </button>
        {status && (
          <p role="status" className="text-xs text-charcoal/75">
            {status}
          </p>
        )}
      </div>
    </RetroPopup>
  );
}
