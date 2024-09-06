// consentStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ConsentSettings } from '../types/consentSettings';

type ConsentState = {
  consent: ConsentSettings | null;
  consentTimestamp: number | null;
  setConsent: (value: ConsentSettings | null) => void;
  setConsentWithTimestamp: (value: ConsentSettings | null) => void;
};

export const useConsentStore = create<ConsentState>()(
  persist(
    (set) => ({
      consent: null,
      consentTimestamp: null,
      setConsent: (value: ConsentSettings | null) => set({ consent: value }),
      setConsentWithTimestamp: (value: ConsentSettings | null) => {
        set({ consent: value, consentTimestamp: value ? Date.now() : null });
      },
    }),
    {
      name: 'consent-storage',
      storage: createJSONStorage(() => localStorage)
    }
  )
);
