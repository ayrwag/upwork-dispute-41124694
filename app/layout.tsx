import React from 'react';
import { Inter } from 'next/font/google';
// import { Miniver } from 'next/font/google';
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
// const miniver = Miniver({ subsets: ['latin'], weight: ["400"] });

const RootLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <title>Atmospheric Arcana</title>
        <meta name="description" content="Brave explorers find their way through any weather with Atmospheric Arcana!" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
