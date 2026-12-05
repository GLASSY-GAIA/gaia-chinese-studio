import { Suspense } from "react";
import { TextStudio } from "@/components/text/TextStudio";

export default function TextPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse rounded-3xl bg-white/60" />}>
      <TextStudio />
    </Suspense>
  );
}
