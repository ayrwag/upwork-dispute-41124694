import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { NextThemeProvider } from './components/ThemeProvider';
import { ScreenSizeProvider } from './hooks/ScreenSizeProvider';
import { AuthProvider } from './hooks/useAuthContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
};

export const metadata: Metadata = {
  title: 'Atmospheric Arcana™',
  description: 
    'Brave explorers find their way through any weather with Atmospheric Arcana™!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.variable}`}>
        <NextThemeProvider>
          <Theme panelBackground="translucent">
            <AuthProvider>
              <ScreenSizeProvider>
                {children}
              </ScreenSizeProvider>
            </AuthProvider>
          </Theme>
        </NextThemeProvider>
      </body>
    </html>
  );
}
