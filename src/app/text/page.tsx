import { Suspense } from "react";
import { TextStudio } from "@/components/text/TextStudio";

/**
 * Non-default workspaces render this page in the browser only (the shell waits for the stored
 * workspace), so the server-side instant-navigation check has nothing to validate here.
 */
export const instant = false;

export default function TextPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse border-[1.5px] border-charcoal bg-paper" />}>
      <TextStudio />
    </Suspense>
  );
}
