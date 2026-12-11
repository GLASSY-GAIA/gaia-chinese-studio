import { decodeBilibiliMedia, encodeBilibiliMedia } from "../video/bilibili";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { GardenProject } from "../garden/engine";
import { type GardenStage, stageFor } from "../garden/catalog";
import { type ContentItem, type ContentSentence, DEFAULT_STATS, type SavedItem, type SpeakingAttempt, type UserStats, type XpEventRecord } from "../types/domain";
import { dayKey } from "../xp/rules";
import { type DataRepository, localMedia } from "./repository";

/**
 * Supabase implementation of DataRepository. Row-Level Security guarantees a
 * user only ever reads/writes their own rows; we still set user_id explicitly.
 */

type Row = Record<string, unknown>;

export const toContentRow = (c: ContentItem, userId: string): Row => ({
  id: c.id,
  user_id: userId,
  type: c.type,
  title: c.title,
  raw_text: c.rawText,
  media_url: c.mediaUrl,
  duration_ms: c.durationMs,
  hsk_estimate: c.hskEstimate,
  progress_cursor: c.progressCursor,
  sentence_count: c.sentenceCount,
  processed_sentences: c.processedSentences,
  status: c.status,
  subtitle_format: c.subtitleFormat ?? null,
  vi_track: c.viTrack ?? null,
  media_mime: c.mediaMime ?? null,
  // Bilibili rows ride on existing columns (no schema change): source_type "upload" + a "bilibili:" media_url.
  source_type: c.sourceType === "bilibili" ? "upload" : (c.sourceType ?? "upload"),
  youtube_video_id: c.youtubeVideoId ?? null,
  ...(c.sourceType === "bilibili" && c.bilibiliBvid ? { media_url: encodeBilibiliMedia({ bvid: c.bilibiliBvid, cid: c.bilibiliCid ?? null, page: c.bilibiliPage ?? 1, cover: c.coverUrl }) } : {}),
  folder: c.folder ?? null,
  folder_id: c.folderId ?? null,
  archived_at: c.archivedAt ?? null,
  ...(c.createdAt ? { created_at: c.createdAt } : {}),
  ...(c.updatedAt ? { updated_at: c.updatedAt } : {}),
});

export const fromContentRow = (r: Row): ContentItem => {
  const item = fromContentRowBase(r);
  const b = decodeBilibiliMedia(item.mediaUrl);
  return b ? { ...item, mediaUrl: null, sourceType: "bilibili", bilibiliBvid: b.bvid, bilibiliCid: b.cid, bilibiliPage: b.page, coverUrl: b.cover } : item;
};

const fromContentRowBase = (r: Row): ContentItem => ({
  id: r.id as string,
  userId: r.user_id as string,
  type: r.type as ContentItem["type"],
  title: r.title as string,
  rawText: (r.raw_text as string) ?? "",
  mediaUrl: (r.media_url as string) ?? null,
  durationMs: (r.duration_ms as number) ?? null,
  hskEstimate: (r.hsk_estimate as number) ?? null,
  progressCursor: (r.progress_cursor as number) ?? 0,
  sentenceCount: (r.sentence_count as number) ?? 0,
  processedSentences: (r.processed_sentences as number) ?? 0,
  status: r.status as ContentItem["status"],
  subtitleFormat: (r.subtitle_format as ContentItem["subtitleFormat"]) ?? null,
  viTrack: (r.vi_track as ContentItem["viTrack"]) ?? null,
  mediaMime: (r.media_mime as string) ?? null,
  sourceType: (r.source_type as ContentItem["sourceType"]) ?? "upload",
  youtubeVideoId: (r.youtube_video_id as string) ?? null,
  folder: (r.folder as string) ?? null,
  folderId: (r.folder_id as string) ?? null,
  archivedAt: (r.archived_at as string) ?? null,
  createdAt: r.created_at as string,
  updatedAt: r.updated_at as string,
});

export const toSentenceRow = (s: ContentSentence): Row => ({
  id: s.id,
  content_id: s.contentId,
  seq_index: s.seqIndex,
  paragraph_index: s.paragraphIndex,
  raw_text: s.rawText,
  start_char: s.startChar,
  end_char: s.endChar,
  start_ms: s.startMs,
  end_ms: s.endMs,
  tokens_json: s.tokens,
  pinyin_text: s.pinyinText,
  vi_translation: s.viTranslation,
  vi_translation_source: s.viTranslationSource ?? null,
  // Shared across workspaces (migration 20261222000001): every language's translation.
  ...(s.translationsByLang ? { translations_by_lang: s.translationsByLang, translation_sources_by_lang: s.translationSourcesByLang ?? {}, gloss_lang: s.glossLang ?? null } : {}),
});

export const fromSentenceRow = (r: Row): ContentSentence => ({
  id: r.id as string,
  contentId: r.content_id as string,
  seqIndex: r.seq_index as number,
  paragraphIndex: (r.paragraph_index as number) ?? 0,
  rawText: r.raw_text as string,
  startChar: r.start_char as number,
  endChar: r.end_char as number,
  startMs: (r.start_ms as number) ?? null,
  endMs: (r.end_ms as number) ?? null,
  tokens: (r.tokens_json as ContentSentence["tokens"]) ?? [],
  pinyinText: (r.pinyin_text as string) ?? "",
  viTranslation: (r.vi_translation as string) ?? null,
  viTranslationSource: (r.vi_translation_source as string) ?? undefined,
  ...(r.translations_by_lang ? { translationsByLang: r.translations_by_lang as ContentSentence["translationsByLang"] } : {}),
  ...(r.translation_sources_by_lang ? { translationSourcesByLang: r.translation_sources_by_lang as ContentSentence["translationSourcesByLang"] } : {}),
  ...(r.gloss_lang ? { glossLang: r.gloss_lang as ContentSentence["glossLang"] } : {}),
});

export const toSavedRow = (s: SavedItem, userId: string): Row => ({
  id: s.id,
  user_id: userId,
  item_type: s.itemType,
  content_id: s.contentId,
  sentence_id: s.sentenceId,
  headword: s.headword,
  raw_text: s.rawText,
  pinyin: s.pinyin,
  vi_translation: s.viTranslation,
  ...(s.translationsByLang ? { translations_by_lang: s.translationsByLang, user_edited_langs: s.userEditedLangs ?? [] } : {}),
  clip_start_ms: s.clipStartMs,
  clip_end_ms: s.clipEndMs,
  thumbnail_url: s.thumbnailUrl,
  tags: s.tags,
  notes: s.notes,
  mastery_status: s.masteryStatus,
  pre_roll_ms: s.preRollMs ?? 1500,
  post_roll_ms: s.postRollMs ?? 2000,
  context_json: {
    sourceTitle: s.sourceTitle,
    ...(s.context ? { subtitles: s.context } : {}),
    ...(s.youtubeVideoId ? { youtubeVideoId: s.youtubeVideoId } : {}),
    ...(s.frameImageUrl ? { frameImageUrl: s.frameImageUrl } : {}),
    ...(s.cueIds?.length ? { cueIds: s.cueIds } : {}),
    ...(s.sourceType === "bilibili" && s.bilibiliBvid ? { bilibili: { bvid: s.bilibiliBvid, cid: s.bilibiliCid ?? null, page: s.bilibiliPage ?? 1 } } : {}),
  },
  srs_schedule: s.srs ?? null,
  next_review_at: s.srs?.nextReviewAt ?? null,
  source_type: s.sourceType === "bilibili" ? "upload" : (s.sourceType ?? (s.itemType === "video_snippet" ? "upload" : "text")),
  youtube_video_id: s.youtubeVideoId ?? null,
  source_title: s.sourceTitle ?? null,
  tokens_json: s.search?.tokens ?? null,
  created_at: s.createdAt,
  updated_at: s.updatedAt ?? s.createdAt,
});

export const fromSavedRow = (r: Row): SavedItem => ({
  id: r.id as string,
  userId: r.user_id as string,
  itemType: r.item_type as SavedItem["itemType"],
  contentId: (r.content_id as string) ?? null,
  sentenceId: (r.sentence_id as string) ?? null,
  headword: (r.headword as string) ?? null,
  rawText: r.raw_text as string,
  pinyin: (r.pinyin as string) ?? "",
  viTranslation: (r.vi_translation as string) ?? null,
  ...(r.translations_by_lang ? { translationsByLang: r.translations_by_lang as SavedItem["translationsByLang"] } : {}),
  ...(Array.isArray(r.user_edited_langs) && r.user_edited_langs.length ? { userEditedLangs: r.user_edited_langs as SavedItem["userEditedLangs"] } : {}),
  clipStartMs: (r.clip_start_ms as number) ?? null,
  clipEndMs: (r.clip_end_ms as number) ?? null,
  thumbnailUrl: (r.thumbnail_url as string) ?? null,
  frameImageUrl: (r.context_json as { frameImageUrl?: string } | null)?.frameImageUrl ?? null,
  ...(Array.isArray((r.context_json as { cueIds?: unknown } | null)?.cueIds) ? { cueIds: (r.context_json as { cueIds: string[] }).cueIds } : {}),
  tags: (r.tags as string[]) ?? [],
  notes: (r.notes as string) ?? "",
  masteryStatus: r.mastery_status as SavedItem["masteryStatus"],
  sourceTitle: (r.source_title as string) ?? ((r.context_json as { sourceTitle?: string } | null)?.sourceTitle as string) ?? null,
  preRollMs: (r.pre_roll_ms as number) ?? undefined,
  postRollMs: (r.post_roll_ms as number) ?? undefined,
  context: ((r.context_json as { subtitles?: SavedItem["context"] } | null)?.subtitles as SavedItem["context"]) ?? null,
  ...((r.context_json as { bilibili?: { bvid?: string } } | null)?.bilibili?.bvid
    ? (() => {
        const b = (r.context_json as { bilibili: { bvid: string; cid?: number | null; page?: number | null } }).bilibili;
        return { sourceType: "bilibili" as const, bilibiliBvid: b.bvid, bilibiliCid: b.cid ?? null, bilibiliPage: b.page ?? 1 };
      })()
    : ((r.youtube_video_id as string | null) ?? (r.context_json as { youtubeVideoId?: string } | null)?.youtubeVideoId)
    ? { sourceType: "youtube" as const, youtubeVideoId: ((r.youtube_video_id as string | null) ?? (r.context_json as { youtubeVideoId: string }).youtubeVideoId) }
    : r.source_type === "upload"
      ? { sourceType: "upload" as const }
      : {}),
  srs: (r.srs_schedule as SavedItem["srs"]) ?? null,
  search: fromSearchRow(Array.isArray(r.saved_item_search) ? (r.saved_item_search[0] as Row) : (r.saved_item_search as Row | null)),
  createdAt: r.created_at as string,
  updatedAt: (r.updated_at as string) ?? undefined,
});

export const toSearchRow = (s: SavedItem, userId: string): Row | null =>
  s.search
    ? {
        saved_item_id: s.id,
        user_id: userId,
        hanzi: s.search.hanzi,
        pinyin_marked: s.search.pinyinMarked,
        pinyin_toneless: s.search.pinyinToneless,
        pinyin_compact: s.search.pinyinCompact,
        vi_text: s.search.viText,
        vi_plain: s.search.viPlain,
        vi_dict: s.search.viDict ?? null,
        han_viet: s.search.hanViet,
        tokens: s.search.tokens,
        source_title: s.search.sourceTitle,
        hsk_levels: s.search.hskLevels,
        tags: s.search.tags,
        notes: s.search.notes,
      }
    : null;

const fromSearchRow = (r: Row | null | undefined): SavedItem["search"] =>
  r
    ? {
        hanzi: (r.hanzi as string) ?? "",
        pinyinMarked: (r.pinyin_marked as string) ?? "",
        pinyinToneless: (r.pinyin_toneless as string) ?? "",
        pinyinCompact: (r.pinyin_compact as string) ?? "",
        viText: (r.vi_text as string) ?? "",
        viPlain: (r.vi_plain as string) ?? "",
        viDict: (r.vi_dict as string | null) ?? undefined,
        hanViet: (r.han_viet as string) ?? "",
        tokens: (r.tokens as string[]) ?? [],
        sourceTitle: (r.source_title as string) ?? "",
        hskLevels: (r.hsk_levels as number[]) ?? [],
        tags: (r.tags as string[]) ?? [],
        notes: (r.notes as string) ?? "",
      }
    : null;

function check<T>(res: { data: T; error: { message: string } | null }): T {
  if (res.error) throw new Error(res.error.message);
  return res.data;
}

export class SupabaseRepository implements DataRepository {
  readonly kind = "supabase" as const;
  constructor(
    private readonly sb: SupabaseClient,
    private readonly userId: string,
  ) {}

  async listContent(opts?: { includeArchived?: boolean }) {
    let q = this.sb.from("content_items").select("*");
    if (!opts?.includeArchived) q = q.is("archived_at", null);
    const rows = check(await q.order("updated_at", { ascending: false }));
    return (rows as Row[]).map(fromContentRow);
  }
  async getContent(id: string) {
    const row = check(await this.sb.from("content_items").select("*").eq("id", id).maybeSingle());
    return row ? fromContentRow(row as Row) : undefined;
  }
  async putContent(item: ContentItem) {
    check(await this.sb.from("content_items").upsert(toContentRow(item, this.userId)));
  }
  async deleteContent(id: string) {
    const item = await this.getContent(id);
    check(await this.sb.from("content_items").delete().eq("id", id));
    if (item?.type === "video" && item.mediaUrl) await this.sb.storage.from("media").remove([item.mediaUrl]);
    await localMedia.delete(id).catch(() => undefined);
  }
  async putSentences(sentences: ContentSentence[]) {
    if (sentences.length) check(await this.sb.from("content_sentences").upsert(sentences.map(toSentenceRow)));
  }
  async getSentences(contentId: string) {
    const rows = check(await this.sb.from("content_sentences").select("*").eq("content_id", contentId).order("seq_index"));
    return (rows as Row[]).map(fromSentenceRow);
  }
  async updateProgress(contentId: string, cursor: number) {
    check(await this.sb.from("content_items").update({ progress_cursor: cursor }).eq("id", contentId));
  }
  async listSaved() {
    const rows = check(await this.sb.from("saved_items").select("*, saved_item_search(*)").order("created_at", { ascending: false }));
    return (rows as Row[]).map(fromSavedRow);
  }
  async putSaved(item: SavedItem) {
    check(await this.sb.from("saved_items").upsert(toSavedRow(item, this.userId)));
    const search = toSearchRow(item, this.userId);
    if (search) check(await this.sb.from("saved_item_search").upsert(search));
  }
  async deleteSaved(id: string) {
    check(await this.sb.from("saved_items").delete().eq("id", id));
  }
  /** Videos go to the private `media` bucket under the owner's folder (RLS: first path segment = uid). */
  async putMedia(contentId: string, file: Blob, name: string) {
    const path = `${this.userId}/${contentId}/${name.replace(/[^\w.-]+/g, "_") || "video"}`;
    const { error } = await this.sb.storage.from("media").upload(path, file, { contentType: file.type || "video/mp4", upsert: true });
    if (error) throw new Error(error.message);
    await localMedia.put(contentId, file, name).catch(() => undefined);
    return path;
  }
  async mediaSource(item: ContentItem) {
    const local = await localMedia.get(item.id).catch(() => null);
    if (local) {
      const url = URL.createObjectURL(local);
      return { url, release: () => URL.revokeObjectURL(url) };
    }
    if (!item.mediaUrl) return null;
    const { data, error } = await this.sb.storage.from("media").createSignedUrl(item.mediaUrl, 6 * 3600);
    if (error || !data) return null;
    return { url: data.signedUrl, release: () => undefined };
  }
  async mediaBlob(item: ContentItem) {
    const local = await localMedia.get(item.id).catch(() => null);
    if (local) return local;
    if (!item.mediaUrl) return null;
    const { data } = await this.sb.storage.from("media").download(item.mediaUrl);
    return data ?? null;
  }
  async listAttempts(sinceIso?: string) {
    let q = this.sb
      .from("speaking_attempts")
      .select("id, sentence_id, saved_item_id, overall_score, pronunciation_score, tone_score, fluency_score, completeness_score, word_results_json, duration_ms, provider, created_at");
    if (sinceIso) q = q.gte("created_at", sinceIso);
    const rows = check(await q.order("created_at").limit(5000)) as Row[];
    return rows.map(
      (r): SpeakingAttempt => ({
        id: r.id as string,
        sentenceKey: (r.sentence_id as string) ?? (r.saved_item_id as string) ?? (r.id as string),
        contentId: null,
        dayKey: dayKey(new Date(r.created_at as string)),
        overallScore: r.overall_score as number,
        pronunciationScore: r.pronunciation_score as number,
        toneScore: r.tone_score as number,
        fluencyScore: r.fluency_score as number,
        completenessScore: r.completeness_score as number,
        words: (r.word_results_json as unknown[]) ?? [],
        durationMs: (r.duration_ms as number) ?? 0,
        provider: (r.provider as string) ?? "",
        createdAt: r.created_at as string,
      }),
    );
  }
  async listXpEvents(sinceIso?: string) {
    let q = this.sb.from("user_xp_events").select("id, source_type, reference_id, xp_amount, created_at");
    if (sinceIso) q = q.gte("created_at", sinceIso);
    const rows = check(await q.order("created_at").limit(10000)) as Row[];
    return rows.map(
      (r): XpEventRecord => ({
        id: r.id as string,
        source: r.source_type as string,
        xp: r.xp_amount as number,
        referenceId: (r.reference_id as string) ?? null,
        dayKey: dayKey(new Date(r.created_at as string)),
        createdAt: r.created_at as string,
      }),
    );
  }
  async remoteStats() {
    const r = check(await this.sb.from("user_stats").select("*").eq("user_id", this.userId).maybeSingle()) as Row | null;
    if (!r) return null;
    const stats: UserStats = {
      ...DEFAULT_STATS,
      lifetimeXp: Number(r.lifetime_xp ?? 0),
      dailyXp: Number(r.daily_xp ?? 0),
      dailySpeakingSeconds: Number(r.daily_speaking_seconds ?? 0),
      currentStreak: Number(r.current_streak ?? 0),
      longestStreak: Number(r.longest_streak ?? 0),
      lastActiveDate: (r.last_active_date as string) ?? null,
      currentHsk: Number(r.current_hsk ?? 3) as UserStats["currentHsk"],
    };
    return { stats, totalSpeakingSeconds: Number(r.total_speaking_seconds ?? 0) };
  }
  async listGarden() {
    const rows = check(await this.sb.from("garden_projects").select("*").order("started_at")) as Row[];
    return rows.map(
      (r): GardenProject => ({
        id: r.id as string,
        catalogId: r.catalog_id as GardenProject["catalogId"],
        type: r.entity_type as GardenProject["type"],
        nickname: (r.nickname as string) ?? null,
        xp: (r.current_xp as number) ?? 0,
        isActive: Boolean(r.is_active),
        startedAt: r.started_at as string,
        completedAt: (r.completed_at as string) ?? null,
        seenStage: ((r.seen_stage as number) ?? 0) as GardenStage,
      }),
    );
  }
  /** Deactivate first, then upsert, so the one-active-project unique index never trips mid-switch. */
  async saveGarden(projects: GardenProject[]) {
    const active = projects.find((p) => p.isActive);
    check(await this.sb.from("garden_projects").update({ is_active: false }).eq("user_id", this.userId).neq("id", active?.id ?? "00000000-0000-0000-0000-000000000000"));
    const rows = projects.map((p) => ({
      id: p.id,
      user_id: this.userId,
      catalog_id: p.catalogId,
      entity_type: p.type,
      nickname: p.nickname,
      current_xp: Math.max(0, Math.round(p.xp)),
      current_stage: stageFor(p.xp, p.type),
      seen_stage: p.seenStage,
      is_active: p.isActive,
      started_at: p.startedAt,
      completed_at: p.completedAt,
    }));
    const inactive = rows.filter((r) => !r.is_active);
    if (inactive.length) check(await this.sb.from("garden_projects").upsert(inactive));
    const act = rows.filter((r) => r.is_active);
    if (act.length) check(await this.sb.from("garden_projects").upsert(act));
  }
}
