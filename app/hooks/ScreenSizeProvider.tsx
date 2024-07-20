'use client';
import React, { createContext, useContext, ReactNode } from 'react';
import useScreenSize from './useScreenSize';

interface ScreenSizeContextType {
  width: number;
  height: number;
}

const ScreenSizeContext = createContext<ScreenSizeContextType | undefined>(undefined);

export const ScreenSizeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const screenSize = useScreenSize();

  return (
    <ScreenSizeContext.Provider value={screenSize}>
      {children}
    </ScreenSizeContext.Provider>
  );
};

export const useScreenSizeContext = (): ScreenSizeContextType => {
  const context = useContext(ScreenSizeContext);
  if (!context) {
    throw new Error('useScreenSizeContext must be used within a ScreenSizeProvider');
  }
  return context;
};
