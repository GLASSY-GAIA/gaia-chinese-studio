import "fake-indexeddb/auto";
import { openDB } from "idb";
import { describe, expect, it } from "vitest";
import { LS, migrateFromLegacy, migrateLocalStorage } from "@/lib/storage/migrate";

function memStore(init: Record<string, string>) {
  const m = new Map(Object.entries(init));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m };
}

describe("GAIA STUDIO storage migration", () => {
  it("copies legacy localStorage keys without overwriting new ones or deleting old ones", () => {
    // Legacy names go to the vi workspace's own names first (from there they merge into the shared keys).
    const s = memStore({ glassy_gaia_layout: "A", "gg.garden.bg": "B", gaia_studio_weekly_gardens: "new", glassy_gaia_weekly_gardens: "old" });
    expect(migrateLocalStorage(s)).toBe(2);
    expect(s.getItem(LS.layout)).toBe("A");
    expect(s.getItem("gaia_studio_garden_bg")).toBe("B");
    expect(s.getItem("gaia_studio_weekly_gardens")).toBe("new");
    expect(s.getItem("glassy_gaia_layout")).toBe("A");
    expect(migrateLocalStorage(s)).toBe(0);
  });

  it("copies every shared IndexedDB store, keys included, and leaves the legacy database intact", async () => {
    const old = await openDB("legacy-test", 1, {
      upgrade(db) {
        db.createObjectStore("kv");
        db.createObjectStore("saved_items", { keyPath: "id" });
        db.createObjectStore("only_old");
      },
    });
    await old.put("kv", { x: 1 }, "settings");
    await old.put("saved_items", { id: "s1", rawText: "你好" });
    await old.put("only_old", 1, "k");
    old.close();
    const fresh = await openDB("new-test", 1, {
      upgrade(db) {
        db.createObjectStore("kv");
        db.createObjectStore("saved_items", { keyPath: "id" });
      },
    });
    const { unwrap } = await import("idb");
    expect(await migrateFromLegacy("legacy-test", unwrap(fresh))).toBe(2);
    expect(await fresh.get("kv", "settings")).toEqual({ x: 1 });
    expect(await fresh.get("saved_items", "s1")).toEqual({ id: "s1", rawText: "你好" });
    const again = await openDB("legacy-test");
    expect(await again.count("saved_items")).toBe(1);
    again.close();
    expect(await migrateFromLegacy("does-not-exist", unwrap(fresh))).toBe(0);
    expect((await indexedDB.databases()).map((d) => d.name)).not.toContain("does-not-exist");
  });
});
