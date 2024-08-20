// app/market/page.tsx
'use client';
import React, { useState } from 'react';
import withAuth from '../hooks/withAuth';
import NewReadingForm from '../components/readingcomponents/NewReadingForm';
import { Reading } from '../types';
import { useRouter } from 'next/navigation';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { ValidateCtaToast } from '../components/ValidateCtaToast';

const MarketPage: React.FC = () => {
  const [error, setError] = useState<string | undefined>(undefined);
  const router = useRouter();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const { user } = useUserStore();

  useSessionManagement(checkTokenAndLogout);

  const handleNewReadingFormSubmit = async (newReading: Reading) => {
    checkTokenAndLogout();
    if (!newReading) return;

    try {
      const readingId = newReading.readingid;
      router.push(`/market/${readingId}`);
    } catch (error) {
      console.error('Error handling new reading:', error);
      setError('Failed to handle the new reading. Please try again.');
    }
  };

  return (
    <AALayout>
      <BreadcrumbComponent location="Marketplace" />
      <div className={styles.contentContainer}>
        <div className={styles.marketContent}>
          <h1>Create a New Reading</h1>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <main className={styles.mainContent}>
            <NewReadingForm onFormSubmit={handleNewReadingFormSubmit} />
          </main>
        </div>
      </div>
      <div>
        <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
      </div>
    </AALayout>
  );
};

export default withAuth(MarketPage);
