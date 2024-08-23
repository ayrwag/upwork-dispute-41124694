// app/market/page.tsx
'use client';
import React, { useState } from 'react';
import NewReadingForm from '../components/readingcomponents/NewReadingForm';
import { Reading } from '../types';
import { useRouter } from 'next/navigation';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { ValidateCtaToast } from '../components/ValidateCtaToast';
import MarketSample from '../components/readingcomponents/MarketSample';
import CreateAccountButton from '../components/CreateAccountButton';

const MarketPage: React.FC = () => {
  const [error, setError] = useState<string | undefined>(undefined);
  const router = useRouter();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const { user } = useUserStore();
  const createAccountButtonRef = React.useRef<HTMLButtonElement | null>(null);

  useSessionManagement(checkTokenAndLogout);

  const handleNewReadingFormSubmit = async (newReading: Reading | null) => {
    if (!user || !newReading) {
      createAccountButtonRef.current?.click();
      return;
    }
    checkTokenAndLogout();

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
            {!user && (
              <>
                  <MarketSample />
                  <CreateAccountButton ref={createAccountButtonRef} />
              </>
            )}
            <NewReadingForm onFormSubmit={handleNewReadingFormSubmit} />
          </main>
        </div>
      </div>
      {user && (
        <div>
          <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
        </div>
      )}
    </AALayout>
  );
};

export default MarketPage;
