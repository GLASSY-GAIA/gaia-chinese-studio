"use client";
import { create } from "zustand";
import { PETS, PLANTS } from "../companion/catalog";
import type { PetId, PlantId } from "../companion/sprites";
import { kv } from "../storage/localdb";

const KEY = "companion";

interface CompanionState {
  pet: PetId;
  plant: PlantId;
  hydrated: boolean;
  hydrate(): Promise<void>;
  setPet(id: PetId): void;
  setPlant(id: PlantId): void;
}

export const useCompanion = create<CompanionState>((set, get) => ({
  pet: "cat",
  plant: "sprout",
  hydrated: false,
  async hydrate() {
    if (get().hydrated) return;
    const v = await kv.get<{ pet?: PetId; plant?: PlantId }>(KEY).catch(() => undefined);
    set({
      pet: PETS.some((p) => p.id === v?.pet) ? v!.pet! : "cat",
      plant: PLANTS.some((p) => p.id === v?.plant) ? v!.plant! : "sprout",
      hydrated: true,
    });
  },
  setPet(pet) {
    set({ pet });
    void kv.set(KEY, { pet, plant: get().plant });
  },
  setPlant(plant) {
    set({ plant });
    void kv.set(KEY, { pet: get().pet, plant });
  },
}));
