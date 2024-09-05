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
import ConsentBanner from './components/ConsentBanner';
import { useConsentStore } from './store/consentStore';

export default function Home() {
  const deviceType = useDeviceType();
  const { consent } = useConsentStore();

  return (
    <UnifiedLayout constrainContent={deviceType != 'mobile'}>
      {deviceType != 'mobile' && <NotificationBanner />}
      <ConsentBanner />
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
