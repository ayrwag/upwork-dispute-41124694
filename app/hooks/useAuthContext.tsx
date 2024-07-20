'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useUserStore } from '../store/userStore';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (userData: any) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { login, logout } = useUserStore((state) => ({
    login: state.login,
    logout: state.logout,
  }));

  const handleLogin = (userData: any) => {
    setIsAuthenticated(true);
    login(userData);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    logout();
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login: handleLogin, logout: handleLogout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthConfig = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthConfig must be used within an AuthProvider');
  }
  return context;
};
