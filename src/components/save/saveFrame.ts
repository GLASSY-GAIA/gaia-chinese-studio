"use client";
import { useSaved } from "@/lib/state/saved";

/** Store a snippet's captured scene frame on the saved item (local + cloud). */
export function saveFrame(id: string, frameImageUrl: string) {
  void useSaved.getState().update(id, { frameImageUrl });
}
