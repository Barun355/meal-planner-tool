import { create } from "zustand";

interface FeatureFlags {
  createMealViaSheet: boolean;
  setFeatureFlags: ({ flag, value }: { flag: string; value: boolean }) => void;
}

export const useFeatureFlagStore = create<FeatureFlags>()((set) => ({
  createMealViaSheet: false,
  setFeatureFlags({ flag, value }) {
    set({ [flag]: value });
  },
}));
