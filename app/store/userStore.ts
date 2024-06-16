import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';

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
    coins: number;
    isEmailVerified: boolean;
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
    login: (userData: {role: {id: number, name: string}, token: string, user: {id: number, name: string, coins: number, isEmailVerified: boolean}}) => void;
    updateMembership: (membership: Membership) => void;
    updatePreferences: (preferences: Preferences) => void;
    logout: () => void;
    isTokenExpired: () => boolean;
    checkTokenAndLogout: () => void;
}

const initialPreferences: Preferences = {
    isSoundOn: true
};

export const useUserStore = create<StoreState>()(
  persist(
    (set, get) => ({
      user: null,
      preferences: initialPreferences,
      readings: null,
      membership: null,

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
          coins: userData.user.coins,
          isEmailVerified: userData.user.isEmailVerified
        },
      }),
      updateMembership: (membership) => set({ membership }),
      updatePreferences: (preferences) => set({ preferences }),
      logout: () => {
        set({ user: null, preferences: null, membership: null, readings: null });
        // Notify all tabs about logout using localStorage
        localStorage.setItem('logout-event', Date.now().toString());
      },

      isTokenExpired: () => {
        const { user } = get();
        if (!user || !user.token) return true;

        try {
          const decoded: { exp: number } = jwtDecode<{ exp: number }>(user.token);
          return decoded.exp * 1000 < Date.now();
        } catch (error) {
          return true;
        }
      },

      checkTokenAndLogout: () => {
        if (get().isTokenExpired()) {
          get().logout();
        }
      }
    }), 
    {
      name: "user-storage",
      storage: createJSONStorage(() => sessionStorage), // or localStorage
    }
  )
);
