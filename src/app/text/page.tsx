import { Suspense } from "react";
import { TextStudio } from "@/components/text/TextStudio";

export default function TextPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse border-[1.5px] border-charcoal bg-paper" />}>
      <TextStudio />
    </Suspense>
  );
}
