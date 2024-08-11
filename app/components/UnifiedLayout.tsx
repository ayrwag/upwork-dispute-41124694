// app/components/UnifiedLayout.tsx
import React, { ReactNode } from 'react';
import TopStatusBar from './TopStatusBar';
import Footer from './Footer';
import VisitorStatusBar from './VisitorStatusBar';
import { useUserStore } from '../store/userStore';
import { useDeviceType } from '../hooks/useDeviceType';
import styles from './UnifiedLayout.module.css';
import dynamic from 'next/dynamic';
import BackgroundClouds from './BackgroundClouds';

const Desktop = dynamic(() => import('./ResponsiveComponents').then(mod => mod.Desktop), { ssr: false });
const Tablet = dynamic(() => import('./ResponsiveComponents').then(mod => mod.Tablet), { ssr: false });
const Mobile = dynamic(() => import('./ResponsiveComponents').then(mod => mod.Mobile), { ssr: false });

interface UnifiedLayoutProps {
  children: ReactNode;
  constrainContent?: boolean;
}

const UnifiedLayout: React.FC<UnifiedLayoutProps> = ({ children, constrainContent }) => {
  const deviceType = useDeviceType();
  const user = useUserStore((state) => state.user);

  return (
    <div className={`${styles.container} ${styles[deviceType]} ${constrainContent ? styles.constrainedContent : ''}`} >
      <div className={styles.headerarea}>
        {user ? (
          <TopStatusBar />
        ) : (
          <VisitorStatusBar />
        )}
      </div>
      <div className={styles.contentarea}>
        <BackgroundClouds />
        <Desktop>
          {children}
        </Desktop>
        <Tablet>
          {children}
        </Tablet>
        <Mobile>
          {children}
        </Mobile>
      </div>
      <div className={styles.footerarea}>
        <Footer />
      </div>
    </div>
  );
};

export default UnifiedLayout;
