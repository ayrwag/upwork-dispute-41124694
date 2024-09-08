// app/store/useTeaser.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface DailyOutlookState {
  lastClosed: string | null;
  close: () => void;
  reset: () => void;
}

const getKeyForToday = () => {
  const date = new Date();
  const encodedTimeZone = encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone);
  return `tdo-${encodedTimeZone}`;
};

export const useTeaser = create<DailyOutlookState>()(
  persist(
    (set) => ({
      lastClosed: null,
      close: () => {
        const currentTimestamp = new Date().toISOString();
        set({ lastClosed: currentTimestamp });
      },
      reset: () => set({ lastClosed: null }),
    }),
    {
      name: getKeyForToday(),
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lastClosed: state.lastClosed }),
    }
  )
);
