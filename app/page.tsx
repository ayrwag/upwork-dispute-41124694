// app/page.tsx
'use client';
import React from 'react';
import UnifiedLayout from './components/UnifiedLayout';
import { useDeviceType } from './hooks/useDeviceType';
import LandingPage from './components/LandingPage';
import PassingClouds from './components/PassingClouds';
import styles from './components/UnifiedLayout.module.css';
import NotificationBanner from './components/NotificationBanner';
import MobileLandingPage from './components/MobileLandingPage';

export default function Home() {
  const deviceType = useDeviceType();

  return (
    <UnifiedLayout constrainContent={deviceType != 'mobile'}>
      {deviceType != 'mobile' && <NotificationBanner />}
      <PassingClouds />
      <div className={styles.constrainedContent}>
        {deviceType === 'mobile' && (
          <MobileLandingPage />
        )}
        {(deviceType === 'desktop' || deviceType === 'tablet') && (
          <>
            <LandingPage />
          </>
        )}
      </div>
    </UnifiedLayout>
  );
}
