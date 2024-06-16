'use client'
import React, { createContext, useContext, useState } from 'react';

interface UserState {
  user: { name: string; id: string, role: string, roleid: string, coins: number, isEmailVerified: boolean } | null;
  login: (userData: any) => void;
  logout: () => void;
}

const UserContext = createContext<UserState | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserState['user']>(null);

  const login = (userData: any) => {
    setUser({ name: userData.user.name, id: userData.user.id, role: userData.role.name, roleid: userData.role.id, coins: userData.coins, isEmailVerified: userData.user.isEmailVerified });
    localStorage.setItem('token', userData.token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
