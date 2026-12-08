"use client";
import { L } from "@/i18n/messages";
import { useState } from "react";
import { isDue, MASTERY_LABEL } from "@/lib/srs/speaking";
import { useSaved } from "@/lib/state/saved";
import type { MasteryStatus, SavedItem } from "@/lib/types/domain";
import { cx, inputClass } from "../ui/primitives";

const MASTERY_TONE: Record<MasteryStatus, string> = {
  new: "bg-cream",
  needs_practice: "bg-[#F6E3B4]",
  strong: "bg-sage",
};

export function MasteryBadge({ status }: { status: MasteryStatus }) {
  return (
    <span
      className={cx("stamp", MASTERY_TONE[status])}
      title={status === "strong" ? L("3 lần nói liên tiếp đạt ≥ 80 điểm", "3 attempts in a row scored ≥ 80") : status === "new" ? L("Chưa luyện nói", "Not practised yet") : L("Đang luyện: cần 3 lần liên tiếp ≥ 80 để thành Vững", "Learning: 3 attempts in a row ≥ 80 to become Strong")}
    >
      {MASTERY_LABEL[status]}
      {status === "strong" && " ★"}
    </span>
  );
}

const scoreColor = (s: number) => (s >= 80 ? "bg-sage-deep" : s >= 60 ? "bg-[#E8C46A]" : "bg-rose");

function dueLabel(item: SavedItem): string | null {
  const next = item.srs?.nextReviewAt;
  if (!item.srs?.attempts || !next) return null;
  if (isDue(item)) return L("đến hạn ôn", "due for review");
  const days = Math.ceil((Date.parse(next) - Date.now()) / 86_400_000);
  return days <= 1 ? L("ôn ngày mai", "review tomorrow") : L(`ôn sau ${days} ngày`, `review in ${days} days`);
}

/** Speaking history, tags and notes of a saved item (Collection Mode). Editing opens inline. */
export function ItemMeta({ item }: { item: SavedItem }) {
  const update = useSaved((s) => s.update);
  const [editing, setEditing] = useState(false);
  const [draftTag, setDraftTag] = useState("");
  const [notes, setNotes] = useState(item.notes);
  const srs = item.srs;
  const recent = srs?.recentScores ?? (srs?.lastScore != null ? [srs.lastScore] : []);
  const due = dueLabel(item);

  const addTags = (raw: string) => {
    const add = raw
      .split(/[,，]/)
      .map((t) => t.trim().replace(/^#/, "").replace(/\s+/g, "-"))
      .filter(Boolean);
    const tags = [...new Set([...item.tags, ...add])];
    if (tags.length !== item.tags.length) void update(item.id, { tags });
    setDraftTag("");
  };
  const removeTag = (t: string) => void update(item.id, { tags: item.tags.filter((x) => x !== t) });
  const saveNotes = () => {
    if (notes !== item.notes) void update(item.id, { notes });
  };

  return (
    <div className="space-y-2 border-t border-dashed border-charcoal/25 pt-2 text-xs text-charcoal/70">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        {srs?.attempts ? (
          <span className="flex items-center gap-1.5" title={L("Lịch sử điểm nói (cũ → mới)", "Speaking score history (old → new)")}>
            <span className="flex items-end gap-[2px]" aria-hidden>
              {recent.map((s, i) => (
                <span key={i} className={cx("w-[5px] border border-charcoal", scoreColor(s))} style={{ height: `${6 + (s / 100) * 12}px` }} />
              ))}
            </span>
            <span className="tabular-nums">
              {srs.attempts} {L("lượt", "attempts")} · {L("TB", "avg")} {srs.averageScore} · {L("lần cuối", "last")} {srs.lastScore}
            </span>
            {due && <span className={cx(due === L("đến hạn ôn", "due for review") && "font-semibold text-rose-deep")}>· {due}</span>}
          </span>
        ) : (
          <span>{L("Chưa luyện nói", "Not practised yet")}</span>
        )}
        {item.tags.map((t) => (
          <span key={t} className="stamp bg-lavender">
            #{t}
            {editing && (
              <button type="button" onClick={() => removeTag(t)} aria-label={L(`Bỏ thẻ ${t}`, `Remove tag ${t}`)} className="ml-1 rounded-sm px-0.5 hover:bg-rose hover:text-on-accent">
                ×
              </button>
            )}
          </span>
        ))}
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          aria-expanded={editing}
          className="ml-auto rounded-sm px-1 underline decoration-dotted hover:text-charcoal"
        >
          {editing ? L("Xong", "Done") : item.notes || item.tags.length ? L("✎ Sửa thẻ & ghi chú", "✎ Edit tags & notes") : L("✎ Thêm thẻ / ghi chú", "✎ Add tags / notes")}
        </button>
      </div>
      {!editing && item.notes && <p className="whitespace-pre-wrap text-charcoal/80">✎ {item.notes}</p>}
      {editing && (
        <div className="grid gap-2 sm:grid-cols-[1fr_2fr]">
          <input
            value={draftTag}
            onChange={(e) => setDraftTag(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                addTags(draftTag);
              }
            }}
            onBlur={() => draftTag && addTags(draftTag)}
            placeholder={L("Thêm thẻ, Enter để lưu", "Add a tag, Enter to save")}
            aria-label={L("Thêm thẻ", "Add tag")}
            className={cx(inputClass, "h-8 text-xs")}
          />
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            onBlur={saveNotes}
            rows={2}
            placeholder={L("Ghi chú (tự lưu)", "Notes (auto-saved)")}
            aria-label={L("Ghi chú", "Notes")}
            className={cx(inputClass, "h-auto py-1.5 text-xs")}
          />
        </div>
      )}
    </div>
  );
}
