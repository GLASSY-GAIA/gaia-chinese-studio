import { Suspense } from "react";
import { VideoStudio } from "@/components/video/VideoStudio";

/**
 * Non-default workspaces render this page in the browser only (the shell waits for the stored
 * workspace), so the server-side instant-navigation check has nothing to validate here.
 */
export const instant = false;

export default function VideoPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse border-[1.5px] border-charcoal bg-paper" />}>
      <VideoStudio />
    </Suspense>
  );
}
