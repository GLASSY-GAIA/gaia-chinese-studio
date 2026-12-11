import type { StoryLevel } from "@/types/story";

/**
 * One story in the STORY hub. A story is pure data: adding one (a Shanghai coffee shop, Beijing
 * airport, a night market…) means writing its levels and adding it to STORIES in ./index.ts.
 * Event ids must be unique across every story (prefix them with the story id).
 */
export interface StoryMeta {
  id: string;
  /** Title in Chinese plus authored translations (other workspaces translate at runtime). */
  titleByLang: { zh: string; en: string; vi: string } & Record<string, string>;
  /** Short tagline under the title. */
  taglineByLang: Record<string, string>;
  /** Icon id for the story switcher (see StoryIcon). */
  icon: "hotpot";
  /** The HSK bands → chapters → scenes (built lazily, then cached). */
  levels(): StoryLevel[];
}
