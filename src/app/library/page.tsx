import { Suspense } from "react";
import { LibraryView } from "@/components/library/LibraryView";

export default function LibraryPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse rounded-3xl bg-white/60" />}>
      <LibraryView />
    </Suspense>
  );
}
