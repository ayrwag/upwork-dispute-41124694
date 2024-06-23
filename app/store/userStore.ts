// userStore.ts
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import axios from 'axios';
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
    coins: number;
    preferences: Preferences | null;
    readings: Reading[] | null;
    membership: Membership | null;
    login: (userData: {role: {id: number, name: string}, token: string, user: {id: number, name: string, isEmailVerified: boolean}}) => void;
    updateMembership: (membership: Membership) => void;
    updatePreferences: (preferences: Preferences) => void;
    logout: () => void;
    isTokenExpired: () => boolean;
    checkTokenAndLogout: () => void;
    fetchCoins: () => Promise<void>;
}

const initialPreferences: Preferences = {
    isSoundOn: true
};

export const useUserStore = create<StoreState>()(
  persist(
    (set, get) => ({
      user: null,
      coins: 0,
      preferences: initialPreferences,
      readings: null,
      membership: null,

      login: (userData) => {
        set({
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
            isEmailVerified: userData.user.isEmailVerified
          },
        });
        get().fetchCoins(); // Fetch coins on login
      },

      updateMembership: (membership) => set({ membership }),
      updatePreferences: (preferences) => set({ preferences }),
      
      logout: () => {
        set({ user: null, preferences: null, membership: null, readings: null });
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
      },

      fetchCoins: async () => {
        const token = get().user?.token;
        if (!token || get().isTokenExpired()) {
          get().checkTokenAndLogout(); // Ensure active token or logout
          return;
        }
        try {
          const headers = { Authorization: `Bearer ${token}` };
          const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/coins`, { headers });
          if (response.status === 200 && typeof response.data === 'number') {
            set({ coins: response.data });
          } else {
            throw new Error('Failed to fetch coins');
          }
        } catch (error) {
          console.error('Error fetching coins:', error);
          setTimeout(get().fetchCoins, 1000); // Retry logic with delay
        }
      },
    }), 
    {
      name: "user-storage",
      storage: createJSONStorage(() => sessionStorage), // Customize depending on your needs
    }
  )
);
