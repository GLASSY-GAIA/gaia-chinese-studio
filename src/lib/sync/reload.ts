"use client";
import { useGardenBg } from "../garden/backgrounds";
import { useFolders } from "../library/folders";
import { useGarden } from "../state/garden";
import { useProgress } from "../state/progress";
import { useSaved } from "../state/saved";

/** Event other views (library, recent lists) can listen to after a cloud merge rewrote local data. */
export const DATA_SYNCED_EVENT = "gaia:data-synced";

/** Re-read the stores a cloud merge may have changed. */
export async function reloadStores() {
  const saved = useSaved.getState();
  if (saved.loaded) {
    useSaved.setState({ loaded: false });
    await useSaved.getState().load();
  }
  if (useProgress.getState().hydrated) {
    useProgress.setState({ hydrated: false });
    await useProgress.getState().hydrate();
  }
  if (useGarden.getState().loaded) {
    useGarden.setState({ loaded: false });
    await useGarden.getState().load();
  }
  if (useGardenBg.getState().hydrated) {
    useGardenBg.setState({ hydrated: false });
    await useGardenBg.getState().hydrate();
  }
  useFolders.getState().reload();
  window.dispatchEvent(new Event(DATA_SYNCED_EVENT));
}
