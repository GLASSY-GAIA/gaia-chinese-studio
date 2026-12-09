"use client";
import { L } from "@/i18n/messages";
import { useEffect, useState } from "react";
import { getMicDeviceId, setMicDeviceId } from "@/lib/audio/mic";
import { inputClass } from "../ui/primitives";

interface MicOption {
  id: string;
  label: string;
}

async function listMics(): Promise<MicOption[]> {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return [];
  const devices = await navigator.mediaDevices.enumerateDevices().catch(() => [] as MediaDeviceInfo[]);
  return devices
    .filter((d) => d.kind === "audioinput" && d.deviceId && d.deviceId !== "default" && d.deviceId !== "communications")
    .map((d, i) => ({ id: d.deviceId, label: d.label || L(`Micro ${i + 1}`, `Microphone ${i + 1}`) }));
}

/**
 * Microphone input picker (webcam mics, headsets and virtual audio drivers often grab the default).
 * The choice is remembered in localStorage and used by the next take.
 */
export function MicPicker() {
  const [mics, setMics] = useState<MicOption[]>([]);
  // The picker only renders inside a popover opened by the learner, so reading storage here is safe.
  const [value, setValue] = useState(() => (typeof window === "undefined" ? "" : getMicDeviceId()));
  useEffect(() => {
    let live = true;
    const refresh = () => void listMics().then((m) => live && setMics(m));
    refresh();
    navigator.mediaDevices?.addEventListener?.("devicechange", refresh);
    return () => {
      live = false;
      navigator.mediaDevices?.removeEventListener?.("devicechange", refresh);
    };
  }, []);
  const known = !value || mics.some((m) => m.id === value);
  return (
    <select
      aria-label={L("Micro dùng để luyện nói", "Microphone for speaking practice")}
      data-testid="mic-picker"
      value={known ? value : ""}
      onChange={(e) => {
        setValue(e.target.value);
        setMicDeviceId(e.target.value);
      }}
      className={inputClass}
    >
      <option value="">{L("Micro mặc định của trình duyệt", "Browser default microphone")}</option>
      {mics.map((m) => (
        <option key={m.id} value={m.id}>
          {m.label}
        </option>
      ))}
    </select>
  );
}
