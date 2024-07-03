// userStore.ts
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

interface LoginData {
  role: {
      id: number;
      name: string;
  };
  token: string;
  user: {
      id: number;
      email: string;
      name: string;
      isEmailVerified: boolean;
      coins: number;
      referralCode: string;
      referredAccountsCount: number;
      isTestAccount: boolean;
      lastLogin: string;
      createdAt: string;
  };
  memberships: Membership[];
}

interface User {
    userId: number;
    email: string;
    token: string;
    firstName: string;
    roleId: number;
    roleName: string;
    referralCode: string;
    referredAccountsCount: number;
    isTestAccount: boolean;
    lastLogin: string;
    isEmailVerified: boolean;
    createdAt: string;
}

interface Preferences {
    isSoundOn: boolean;
}

export interface MembershipTypeDetails {
  membershiptypeid: number;
  name: string;
  duration: string;
}

export interface Membership {
  membershipid: string;
  startdateutc: string;
  enddateutc: string;
  status: string;
  pricepaid: string;
  nextmembershipid: number | null;
  createdat: string;
  updatedat: string;
  MembershipType: MembershipTypeDetails;
}

interface StoreState {
    user: User | null;
    coins: number;
    preferences: Preferences | null;
    memberships: Membership[] | null;
    currentMembership: Membership | null; 
    login: (userData: LoginData) => void;
    updatePreferences: (preferences: Preferences) => void;
    logout: () => void;
    isTokenExpired: () => boolean;
    checkTokenAndLogout: () => void;
    fetchCoins: () => Promise<void>;
    fetchMembership: () => Promise<void>;
}

const initialPreferences: Preferences = {
    isSoundOn: true
};

// Extracted method to determine the current membership based on dates
function getCurrentMembership(Memberships: Membership[]): Membership | null {
  for (let i = 0; i < Memberships.length; i++) {
    if (new Date(Memberships[i].startdateutc) <= new Date() && new Date(Memberships[i].enddateutc) >= new Date()) {
      return {
        membershipid: Memberships[i].membershipid,
        startdateutc: Memberships[i].startdateutc,
        enddateutc: Memberships[i].enddateutc,
        status: Memberships[i].status,
        pricepaid: Memberships[i].pricepaid,
        nextmembershipid: Memberships[i].nextmembershipid,
        createdat: Memberships[i].createdat,
        updatedat: Memberships[i].updatedat,
        MembershipType: {
          membershiptypeid: Memberships[i].MembershipType.membershiptypeid,
          name: Memberships[i].MembershipType.name,
          duration: Memberships[i].MembershipType.duration
        }
      };
    }
  }
  return null;
}

export const useUserStore = create<StoreState>()(
  persist(
    (set, get) => ({
      user: null,
      coins: 0,
      preferences: initialPreferences,
      memberships: [],
      currentMembership: null,

      // Method to handle user login
      login: ({ role, token, user, memberships }) => {
        set(
          {
            user: {
              userId: user.id,
              email: user.email,
              token: token,
              firstName: user.name,
              roleId: role.id,
              roleName: role.name,
              referralCode: user.referralCode,
              referredAccountsCount: user.referredAccountsCount,
              isTestAccount: user.isTestAccount,
              lastLogin: '', // TODO Placeholder if not provided
              isEmailVerified: user.isEmailVerified,
              createdAt: user.createdAt
            },
            coins: user.coins,
            currentMembership: getCurrentMembership(memberships),
            memberships: memberships.map(m => ({
              membershipid: m.membershipid,
              startdateutc: m.startdateutc,
              enddateutc: m.enddateutc,
              status: m.status,
              pricepaid: m.pricepaid,
              nextmembershipid: m.nextmembershipid,
              createdat: m.createdat,
              updatedat: m.updatedat,
              duration: m.MembershipType.duration,
              MembershipType: {
                membershiptypeid: m.MembershipType.membershiptypeid,
                name: m.MembershipType.name,
                duration: m.MembershipType.duration
              }
            }))
          }
        );
        get().fetchCoins(); // Fetch coins on login
      },

      updatePreferences: (preferences) => set({ preferences }),
      
      logout: () => {
        set({ user: null, coins: 0, preferences: initialPreferences, memberships: [] });
        localStorage.setItem('logout-event', Date.now().toString());
      },

      isTokenExpired: () => {
        const { user } = get();
        if (!user || !user.token) { return true; }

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

      fetchMembership: async () => {
        const token = get().user?.token;
        if (!token || get().isTokenExpired()) {
            get().checkTokenAndLogout(); // Ensure active token or logout
            return;
        }
        try {
            const headers = { Authorization: `Bearer ${token}` };
            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/memberships`, { headers });
            if (response.status === 200 && typeof response.data === 'object') {
                const { Memberships, Role } = response.data;
                const { user } = get();
                const currentMembership = getCurrentMembership(Memberships);
    
                // Set the current membership and update roles if needed
                set({
                    currentMembership,
                    memberships: Memberships.map((m: Membership) => ({
                        membershipId: m.membershipid,
                        typeName: m.MembershipType.name,
                        startDate: m.startdateutc,
                        endDate: m.enddateutc,
                        status: m.status,
                        pricePaid: m.pricepaid,
                        nextMembershipId: m.nextmembershipid,
                        createdAt: m.createdat,
                        updatedAt: m.updatedat,
                        duration: m.MembershipType.duration
                    })),
                    user: user ? {
                        ...user,
                        roleId: Role.id,  // Assuming you update the role ID here
                        roleName: Role.rolename
                    } : null
                });
            } else {
                throw new Error('Failed to fetch membership details');
            }
        } catch (error) {
            console.error('Error fetching membership:', error);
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
