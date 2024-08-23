// app/page.tsx
'use client';
import React from 'react';
import UnifiedLayout from './components/UnifiedLayout';
import { useDeviceType } from './hooks/useDeviceType';
import LandingPage from './components/LandingPage';
import PassingClouds from './components/PassingClouds';
import styles from './components/UnifiedLayout.module.css';
import NotificationBanner from './components/NotificationBanner';

export default function Home() {
  const deviceType = useDeviceType();

  return (
    <UnifiedLayout constrainContent={true}>
      <NotificationBanner />
      <PassingClouds />
      <div className={styles.constrainedContent}>
        {(deviceType === 'desktop' || deviceType === 'tablet' || deviceType === 'mobile') && (
          <>
            <LandingPage />
          </>
        )}
      </div>
    </UnifiedLayout>
  );
}
