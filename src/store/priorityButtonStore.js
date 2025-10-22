import { create } from "zustand";

export const usePriorityButtonStore = create((set) => ({
    priority: "Medium",
    setPriority: (priority) => {
        set({ priority: priority });
    },
}));