"use client";
import { L } from "@/i18n/messages";
import type { SubtitleCue } from "@/lib/video/subtitles";
import type { CaptionsInfo } from "@/lib/video/youtube";
import type { BilibiliInfo } from "@/lib/video/bilibili";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { captionsViaExtension } from "@/lib/video/extension";

/**
 * A YouTube / Bilibili link's subtitle tracks in one shape (VIDEO MỚI card): what the server or the
 * Gaia extension found, and how to fetch a track again (track URLs are signed per request).
 */

/** One subtitle track from either site, with what the server needs to fetch it again. */
export interface LinkTrack {
  key: string;
  label: string;
  /** False when Bilibili listed the track but hid its file (AI subtitles without a login). */
  available: boolean;
  query: Record<string, string>;
}
export interface LinkInfo {
  source: "youtube" | "bilibili";
  title: string;
  author: string | null;
  durationMs: number | null;
  thumbnail: string;
  embeddable: boolean;
  chinese: LinkTrack[];
  /** Tracks in the workspace language, best first. */
  own: LinkTrack[];
  youtubeVideoId: string | null;
  bilibili: { bvid: string; cid: number; page: number; cover: string } | null;
  /** Tracks were found through the Gaia browser extension: fetch them the same way. */
  viaExtension?: boolean;
}

/** /api/video/captions answer (YouTube or Bilibili) → one shape for the picker. */
export function toLinkInfo(body: (CaptionsInfo & { source?: "youtube" }) | BilibiliInfo, ws: string): LinkInfo {
  if ("source" in body && body.source === "bilibili") {
    const b = body;
    const tr = (x: BilibiliInfo["tracks"][number]): LinkTrack => ({
      key: `bili|${x.lan}`,
      label: x.url ? x.label : `${x.label} 🔒`,
      available: Boolean(x.url),
      query: { bvid: b.bvid, cid: String(b.cid), page: String(b.page), lan: x.lan },
    });
    return {
      source: "bilibili",
      title: b.title,
      author: b.author,
      durationMs: b.durationMs,
      thumbnail: b.thumbnail ? `${b.thumbnail}@480w_270h_1c.jpg` : "",
      embeddable: true,
      chinese: b.chinese.map(tr),
      own: b.own.map(tr),
      youtubeVideoId: null,
      bilibili: { bvid: b.bvid, cid: b.cid, page: b.page, cover: b.thumbnail },
    };
  }
  const y = body as CaptionsInfo;
  const tr = (x: CaptionsInfo["tracks"][number]): LinkTrack => ({ key: `yt|${x.lang}|${x.kind}`, label: x.label, available: true, query: { url: y.videoId, lang: x.lang, kind: x.kind } });
  const own = y.tracks.filter((x) => x.lang.toLowerCase().startsWith(ws)).sort((a, b) => (a.kind === "asr" ? 1 : 0) - (b.kind === "asr" ? 1 : 0));
  return {
    source: "youtube",
    title: y.title,
    author: y.author,
    durationMs: y.durationMs,
    thumbnail: y.thumbnail,
    embeddable: y.embeddable,
    chinese: y.chinese.map(tr),
    own: own.map(tr),
    youtubeVideoId: y.videoId,
    bilibili: null,
  };
}

interface TrackBody {
  cues: SubtitleCue[];
  /** Traditional → Simplified happened on the server. */
  converted?: boolean;
  /** Stacked bilingual track: its other language (candidate translation). */
  secondary?: SubtitleCue[] | null;
}

export async function fetchTrack(track: LinkTrack, viaExtension = false): Promise<TrackBody> {
  const q = new URLSearchParams({ ...track.query, ws: activeWorkspace() });
  if (viaExtension) {
    const r = await captionsViaExtension(q.toString()).catch(() => null);
    const b = r?.body as Partial<TrackBody> | undefined;
    if (r?.ok && b?.cues?.length) return { cues: b.cues, converted: b.converted, secondary: b.secondary ?? null };
  }
  const res = await fetch(`/api/video/captions?${q.toString()}`);
  const body = (await res.json().catch(() => ({}))) as Partial<TrackBody> & { error?: string };
  if (!res.ok || !body.cues?.length) throw new Error(body.error ?? L("Không tải được phụ đề.", "Couldn't load the subtitles."));
  return { cues: body.cues, converted: body.converted, secondary: body.secondary ?? null };
}

