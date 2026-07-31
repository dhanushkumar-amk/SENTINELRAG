"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface MemoryItem {
  id: string;
  text: string;
  confidence: number;
  decayDays: number;
  why: string;
}

interface MemoryStore {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  memories: MemoryItem[];
  removeMemory: (id: string) => void;
  clearAllMemories: () => void;
}

const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: "mem-1",
    text: "Prefers concise answers",
    confidence: 0.94,
    decayDays: 14,
    why: "Learned from 3 related questions this week",
  },
  {
    id: "mem-2",
    text: "Works on compliance team",
    confidence: 0.87,
    decayDays: 9,
    why: "Mentioned role in policy review session",
  },
  {
    id: "mem-3",
    text: "Reviewed v2.1 policy last week",
    confidence: 0.61,
    decayDays: 3,
    why: "Referenced document in query history",
  },
  {
    id: "mem-4",
    text: "Uses dark mode",
    confidence: 0.42,
    decayDays: 1,
    why: "Detected theme preference setting",
  },
];

export const useMemoryStore = create<MemoryStore>()(
  persist(
    (set) => ({
      isSidebarOpen: true,
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setSidebarOpen: (open) => set({ isSidebarOpen: open }),
      memories: INITIAL_MEMORIES,
      removeMemory: (id) =>
        set((state) => ({
          memories: state.memories.filter((m) => m.id !== id),
        })),
      clearAllMemories: () => set({ memories: [] }),
    }),
    {
      name: "sentinel-rag-memory-store",
    }
  )
);
