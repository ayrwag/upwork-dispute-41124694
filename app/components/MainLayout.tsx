import React, { ReactNode } from 'react';
import dynamic from 'next/dynamic';

const Desktop = dynamic(() => import('./ResponsiveComponents').then(mod => mod.Desktop), { ssr: false });
const Tablet = dynamic(() => import('./ResponsiveComponents').then(mod => mod.Tablet), { ssr: false });
const Mobile = dynamic(() => import('./ResponsiveComponents').then(mod => mod.Mobile), { ssr: false });
const Default = dynamic(() => import('./ResponsiveComponents').then(mod => mod.Default), { ssr: false });

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <>
      <Desktop>
        {children}
      </Desktop>
      <Tablet>
        {children}
      </Tablet>
      <Mobile>
        {children}
      </Mobile>
      <Default>
        {children}
      </Default>
    </>
  );
};

export default MainLayout;
