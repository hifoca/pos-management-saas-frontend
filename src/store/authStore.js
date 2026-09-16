import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist((set) => {
    return {
      user: null,
      setUser: (user) => {
        set({ user: user });
      },
    };
  },

  {
    name: "auth-storage"
  }
),
);
