// app/page.tsx
'use client';
import React, { useEffect } from 'react';
import UnifiedLayout from './components/UnifiedLayout';
import { useDeviceType } from './hooks/useDeviceType';
import LandingPage from './components/LandingPage';
import PassingClouds from './components/PassingClouds';
import styles from './components/UnifiedLayout.module.css';
import NotificationBanner from './components/NotificationBanner';
import MobileLandingPage from './components/MobileLandingPage';
import ConsentBanner from './components/ConsentBanner';

export default function Home() {
  const deviceType = useDeviceType();

  useEffect(() => {
    // Google Tag Manager Script
    const script1 = document.createElement('script');
    script1.src = 'https://www.googletagmanager.com/gtag/js?id=AW-16711295118';
    script1.async = true;

    const script2 = document.createElement('script');
    script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'AW-16711295118');
    `;

    document.head.appendChild(script1);
    document.head.appendChild(script2);

    return () => {
      document.head.removeChild(script1);
      document.head.removeChild(script2);
    };
  }, []);

  return (
    <UnifiedLayout constrainContent={deviceType != 'mobile'}>
      {deviceType != 'mobile' && <NotificationBanner />}
      <ConsentBanner />
      {deviceType != 'mobile' && <PassingClouds />}
      {deviceType === 'mobile' && (
        <div className={styles.scrollableContent}>
          <MobileLandingPage />
        </div>
      )}
      {(deviceType === 'desktop' || deviceType === 'tablet') && (
        <div className={styles.constrainedContent}>
          <>
            <LandingPage />
          </>
        </div>
      )}
    </UnifiedLayout>
  );
}
