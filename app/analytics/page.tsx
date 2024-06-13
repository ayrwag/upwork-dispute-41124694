// app/analytics/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import withAuth from '../hooks/withAuth';
import { useRouter } from 'next/navigation';
import ReadingChartsComponent from '../components/ReadingChartsComponent';
import CardChartsComponent from '../components/CardChartsComponent';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css'
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import Spinner from '../components/Spinner';
import CustomButton from '../components/CustomButton';

const AnalyticsPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const firstName = user?.firstName || undefined;

  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  
  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AALayout>
    <BreadcrumbComponent location="Analytics" />
    <div className={styles.contentContainer}>
      <div className={styles.content}>
        <h1>{firstName ? `${firstName}'s` : 'Your' } Analytics</h1>
      </div>
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isLoading ? (
          <Spinner />
        ) : (
          <>
            <CardChartsComponent />
            <ReadingChartsComponent />
          </>
        )}
      </main>
      <CustomButton type='close' onClick={() => router.push('/myjourney')}>
        Close
      </CustomButton>
    </div>
    </AALayout>
  );
};

export default withAuth(AnalyticsPage);
