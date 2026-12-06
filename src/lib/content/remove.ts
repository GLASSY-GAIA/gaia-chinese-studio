import { useSaved } from "../state/saved";
import { getRepository } from "../storage/repository";
import type { ContentItem } from "../types/domain";

/**
 * Remove a text / video from the "continue" lists.
 *
 * A video whose clips are still saved in ĐÃ LƯU keeps its local file (the clips play from it): it is
 * archived instead, so it disappears from Xem tiếp but stays restorable in THƯ VIỆN → Lưu trữ.
 * Everything else is deleted with its sentences and media. Saved sentences keep their own text.
 */
export async function removeContent(item: ContentItem): Promise<"deleted" | "archived"> {
  const referenced = item.type === "video" && useSaved.getState().items.some((s) => s.contentId === item.id && s.clipStartMs != null);
  const repo = getRepository();
  if (referenced) {
    await repo.putContent({ ...item, archivedAt: new Date().toISOString() });
    return "archived";
  }
  await repo.deleteContent(item.id);
  return "deleted";
}
