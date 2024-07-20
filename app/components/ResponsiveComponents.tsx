// app/components/ResponsiveComponents.tsx
'use client';
import React, { ReactNode, useEffect } from 'react';
import { useMediaQuery } from 'react-responsive';

const Desktop: React.FC<{ children: ReactNode }> = ({ children }) => {
  const isDesktop = useMediaQuery({ minWidth: 992 });

  useEffect(() => {
    if (isDesktop) {
      console.log('Switched to Desktop');
    }
  }, [isDesktop]);

  return isDesktop ? <>{children}</> : null;
};

const Tablet: React.FC<{ children: ReactNode }> = ({ children }) => {
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 991 });

  useEffect(() => {
    if (isTablet) {
      console.log('Switched to Tablet');
    }
  }, [isTablet]);

  return isTablet ? <>{children}</> : null;
};

const Mobile: React.FC<{ children: ReactNode }> = ({ children }) => {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useEffect(() => {
    if (isMobile) {
      console.log('Switched to Mobile');
    }
  }, [isMobile]);

  return isMobile ? <>{children}</> : null;
};

const Default: React.FC<{ children: ReactNode }> = ({ children }) => {
  const isNotMobile = useMediaQuery({ minWidth: 768 });

  useEffect(() => {
    if (isNotMobile) {
      console.log('Switched to Default');
    }
  }, [isNotMobile]);

  return isNotMobile ? <>{children}</> : null;
};

export { Desktop, Tablet, Mobile, Default };
