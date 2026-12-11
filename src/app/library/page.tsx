import { Suspense } from "react";
import { LibraryView } from "@/components/library/LibraryView";

/**
 * Non-default workspaces render this page in the browser only (the shell waits for the stored
 * workspace), so the server-side instant-navigation check has nothing to validate here.
 */
export const instant = false;

export default function LibraryPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse border-[1.5px] border-charcoal bg-paper" />}>
      <LibraryView />
    </Suspense>
  );
}
