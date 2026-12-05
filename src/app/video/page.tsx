import { WindowCard } from "@/components/ui/primitives";
import { Sprite } from "@/components/pixel/Sprite";

export default function VideoPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <WindowCard title="Video Studio · Phase 3" tone="lavender">
        <div className="flex flex-col items-center gap-4 p-10 text-center">
          <Sprite name="mochi" size={6} />
          <h1 className="text-xl font-extrabold">Phòng video đang được xây</h1>
          <p className="max-w-md text-sm text-charcoal/60">
            Tải video + phụ đề SRT/VTT/ASS, phụ đề tương tác dùng chung bộ tách từ và từ điển với TEXT, lặp A–B, tự dừng sau mỗi câu
            và cắt clip không phá huỷ sẽ có ở Phase 3.
          </p>
        </div>
      </WindowCard>
    </div>
  );
}
