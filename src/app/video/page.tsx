import { WindowCard } from "@/components/ui/primitives";
import { Sprite } from "@/components/pixel/Sprite";
import { SpeakCtaBanner } from "@/components/speaking/SpeakCtaBanner";

export default function VideoPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <SpeakCtaBanner note="Video đang được xây — trong lúc chờ, luyện nói với bài đọc của bạn. Phụ đề video sẽ có nút 🎙 trên từng câu." />
      <WindowCard title="VIDEO_STUDIO.EXE · Phase 3" tone="lavender">
        <div className="flex flex-col items-center gap-4 p-10 text-center">
          <Sprite name="mochi" size={6} />
          <h1 className="font-pixel text-lg tracking-wide">PHÒNG VIDEO ĐANG ĐƯỢC XÂY</h1>
          <p className="max-w-md text-sm text-charcoal/70">
            Tải video + phụ đề SRT/VTT/ASS, phụ đề tương tác dùng chung bộ tách từ và từ điển với TEXT, luyện nói theo từng câu phụ đề, lặp
            A–B, tự dừng sau mỗi câu và cắt clip không phá huỷ sẽ có ở Phase 3.
          </p>
        </div>
      </WindowCard>
    </div>
  );
}
