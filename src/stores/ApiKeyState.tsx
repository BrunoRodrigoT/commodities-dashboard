"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ApiKeyState {
  apiKey: string;
  limitExceeded: boolean;
  limitMessage: string;
  setApiKey: (key: string) => void;
  clearApiKey: () => void;
  setLimitExceeded: (limitExceeded: boolean) => void;
  setLimitMessage: (message: string) => void;
  resetLimit: () => void;
}

export const useApiKey = create<ApiKeyState>()(
  persist(
    (set) => ({
      apiKey: "",
      limitExceeded: false,
      limitMessage: "",
      setApiKey: (key: string) => set({ apiKey: key }),
      clearApiKey: () => set({ apiKey: "" }),
      setLimitExceeded: (limitExceeded: boolean) => set({ limitExceeded }),
      setLimitMessage: (message: string) => set({ limitMessage: message }),
      resetLimit: () => set({ limitExceeded: false, limitMessage: "" }),
    }),
    {
      name: "alphaVantageApiKey",
    }
  )
);
