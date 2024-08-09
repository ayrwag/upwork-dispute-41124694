// app/components/AALayout.tsx
import React, { ReactNode } from 'react';
import TopStatusBar from './TopStatusBar';
import styles from './AALayout.module.css';
import Footer from './Footer';
import PassingClouds from './BackgroundClouds'

interface AALayoutProps {
  children: ReactNode;
}

const AALayout: React.FC<AALayoutProps> = ({ children }) => {
    return (
        <div className={styles.outer}>
            <TopStatusBar />
            <div className={styles.inner}>
                <main className={styles.main}>{children}</main>
                <PassingClouds />
                <Footer />
            </div>
        </div>
    );
};

export default AALayout;
