'use client';
import { ThemeProvider } from 'next-themes';
import { ReactNode } from 'react';

export function NextThemeProvider({ children }:{children:ReactNode}) {
  return (
    <ThemeProvider 
      attribute="class"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
