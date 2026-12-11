import { PixelIcon, type PixelIconName } from "../ui/PixelIcon";

/**
 * The five section icons, shared by the left navigation and every main pane header, so READ / VIDEO /
 * SAVED / LIBRARY / SPEAKING always show the same crispEdges pixel art wherever they appear.
 */
export type Section = "read" | "video" | "saved" | "library" | "speaking" | "story";

export const SECTION_ICON: Record<Section, PixelIconName> = {
  read: "book",
  video: "clapper",
  saved: "heart",
  library: "sprout",
  speaking: "mic",
  story: "hotpot",
};

/** 16 px in the sidebar, 20 px beside a pane title. */
export function SectionIcon({ section, size = 20, className }: { section: Section; size?: 16 | 18 | 20 | 24; className?: string }) {
  return <PixelIcon name={SECTION_ICON[section]} size={size} className={className} />;
}
