// consentStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ConsentSettings } from '../types/consentSettings';

type ConsentState = {
  consent: ConsentSettings | null;
  setConsent: (value: ConsentSettings | null) => void;
};

export const useConsentStore = create<ConsentState>()(
  persist(
    (set) => ({
      consent: null,
      setConsent: (value: ConsentSettings | null) => set({ consent: value }),
    }),
    {
      name: 'consent-storage',
      storage: createJSONStorage(() => localStorage)
    }
  )
);
