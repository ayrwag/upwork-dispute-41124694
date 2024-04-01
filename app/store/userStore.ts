import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface User {
    userId: number;
    token: string;
    firstName: string;
    roleId: number;
    roleName: string;
    referralCode: string;
    referredAccountsCount: number;
    isTestAccount: boolean;
    lastLogin: string;
    credits: number;
}

interface Preferences {
    isSoundOn: boolean;
}

interface Reading {
    readingId: number;
    timestamputc: string;
    status: string;
    deckId: number;
    layoutId: number;
}

interface Membership {
    typeName: string;
    startDate: string;
    endDate: string;
    status: string;
}

interface StoreState {
    user: User | null;
    preferences: Preferences | null;
    readings: Reading[] | null;
    membership: Membership | null;
    login: (userData: {role: {id: number, name: string}, token: string, user: {id: number, name: string, credits: number}}) => void;
    updateMembership: (membership: Membership) => void;
    updatePreferences: (preferences: Preferences) => void;
    logout: () => void;
}

// Assuming these are your initial states for userPreferences
const initialPreferences: Preferences = {
    isSoundOn: true
};

export const useUserStore = create(persist<StoreState>((set) => ({
  // Initial states
  user: null,
  preferences: initialPreferences,
  readings: null,
  membership: null,

  // Methods
  login: (userData) => set({
    user: {
      userId: userData.user.id,
      token: userData.token,
      firstName: userData.user.name,
      roleId: userData.role.id,
      roleName: userData.role.name,
      referralCode: '',
      referredAccountsCount: 0,
      isTestAccount: false,
      lastLogin: '',
      credits: userData.user.credits,
    },
  }),
  updateMembership: (membership) => set({ membership }),
  updatePreferences: (preferences) => set({ preferences }),
  logout: () => set({ user: null, preferences: null, membership: null, readings: null }),
}), {
  name: "user-storage", // unique name for the storage (required)
  storage: createJSONStorage(() => sessionStorage), // or localStorage
}));
