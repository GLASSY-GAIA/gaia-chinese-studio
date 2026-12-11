import { Suspense } from "react";
import { LibraryView } from "@/components/library/LibraryView";

export default function LibraryPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse border-[1.5px] border-charcoal bg-paper" />}>
      <LibraryView />
    </Suspense>
  );
}
