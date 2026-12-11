import { Suspense } from "react";
import { VideoStudio } from "@/components/video/VideoStudio";

export default function VideoPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse border-[1.5px] border-charcoal bg-paper" />}>
      <VideoStudio />
    </Suspense>
  );
}
