import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import '@radix-ui/themes/styles.css';
import { NextThemeProvider } from './components/ThemeProvider';
import { Theme } from '@radix-ui/themes';

const inter = Inter({
  subsets: ['latin'],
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
    <html
      lang="en"
      suppressHydrationWarning
      className="overflow-x-hidden overscroll-none"
    >
      <body className={`${inter.className} overflow-x-hidden overscroll-none`}>
        <NextThemeProvider>
          <Theme panelBackground="translucent">
            {children}
          </Theme>
        </NextThemeProvider>
        <div id="tooltip-root" />
      </body>

    </html>
  );
}
