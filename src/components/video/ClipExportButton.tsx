"use client";
import { useState } from "react";
import { getRepository } from "@/lib/storage/repository";
import { clipFileName, clipWindow } from "@/lib/video/clip";
import { downloadBlob, type ExportProgress, exportClip } from "@/lib/video/export";
import { Button, Meter } from "../ui/primitives";

/**
 * "⬇ Tải clip .mp4": the only place a physical clip file is ever produced. Encodes the range with
 * FFmpeg in the browser, downloads it, keeps nothing.
 */
export function ClipExportButton({
  contentId,
  startMs,
  endMs,
  preRollMs,
  postRollMs,
  size = "sm",
}: {
  contentId: string;
  startMs: number;
  endMs: number;
  preRollMs: number;
  postRollMs: number;
  size?: "sm" | "md";
}) {
  const [progress, setProgress] = useState<ExportProgress | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = async () => {
    setError(null);
    setProgress({ phase: "loading", ratio: 0 });
    try {
      const repo = getRepository();
      const item = await repo.getContent(contentId);
      const media = item ? await repo.mediaBlob(item) : null;
      if (!item || !media) throw new Error("Không tìm thấy video gốc trên thiết bị này");
      const { fromMs, toMs } = clipWindow({ startMs, endMs, preRollMs, postRollMs }, item.durationMs);
      const clip = await exportClip(media, fromMs, toMs, setProgress);
      downloadBlob(clip.blob, clipFileName(item.title, startMs, clip.ext));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xuất clip thất bại");
    } finally {
      setProgress(null);
    }
  };

  if (progress)
    return (
      <span className="inline-flex items-center gap-2 font-mono text-[11px] text-charcoal" role="status">
        {progress.phase === "loading" ? "TẢI FFMPEG…" : progress.phase === "recording" ? "ĐANG GHI…" : "ĐANG CẮT…"}
        <Meter value={progress.phase === "loading" ? 15 : progress.ratio * 100} segments={8} className="h-3 w-24" color="bg-lavender-deep" />
      </span>
    );
  return (
    <span className="inline-flex items-center gap-2">
      <Button size={size} variant="outline" onClick={() => void run()} title="Cắt đoạn này thành file .mp4 (FFmpeg, ngay trong trình duyệt)">
        ⬇ Tải clip .mp4
      </Button>
      {error && <span className="text-[11px] text-rose-deep">{error}</span>}
    </span>
  );
}
