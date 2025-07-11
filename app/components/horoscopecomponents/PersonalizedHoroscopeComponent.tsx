// PersonalizedHoroscope.tsx
import React, { useState } from 'react';
import axios from 'axios';
import styles from './PersonalizedHoroscope.module.css';
import { useUserStore } from '@/app/store/userStore';
import { createAuthHeaders } from '@/lib/utils';
import { useRouter } from 'next/navigation';

type TimeframeType = 'daily' | 'weekly' | 'monthly' | 'seasonal' | 'annual';

interface PersonalizedHoroscopeProps {
  currentSign: string;
  userSign: string;
  timeframe: TimeframeType;
  isPersonalized: boolean;
  setIsPersonalized: (value: boolean) => void;
  hasPersonalizedContent: boolean;
  generalContent: string;
  personalizedContent: string | null;
  onRequestSubmit: () => void;
  token: string;
};

const timeframeToTypeId: Record<TimeframeType, number> = {
    'daily': 1,
    'weekly': 2,
    'monthly': 3,
    'seasonal': 4,
    'annual': 5
};

const PersonalizedHoroscope: React.FC<PersonalizedHoroscopeProps> = ({
  currentSign,
  userSign,
  timeframe,
  isPersonalized,
  setIsPersonalized,
  hasPersonalizedContent,
  generalContent,
  personalizedContent,
  onRequestSubmit,
  token
}) => {
  const router = useRouter();
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const isMember = useUserStore(state => state.user?.roleName === 'Member');
  const isUserSign = currentSign.toLowerCase() === userSign.toLowerCase();

  const handleToggle = (checked: boolean) => {
    // If they're not a member and trying to check the box
    if (checked && !isMember) {
      setIsRequestModalOpen(true);
      return;
    }

    // If they're a member and trying to request personalized content
    if (checked && !hasPersonalizedContent && isUserSign && isMember) {
      setIsRequestModalOpen(true);
      return;
    }
    
    // Only allow toggling if they're a member or unchecking
    if (isMember || !checked) {
      setIsPersonalized(checked);
    }
  };

  const handleRequestSubmit = async () => {
    if (!token) return;
    setIsSubmitting(true);
    setError('');

    try {
        const headers = createAuthHeaders(token);
        
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/horoscopes/member`,
            {
                horoscopetypeid: timeframeToTypeId[timeframe]
            },
            headers
        );

        // Remove the check for response.data.success since we get the data directly
        setIsRequestModalOpen(false);
        await onRequestSubmit();
        setIsPersonalized(true);
        
    } catch (err: any) {
        console.error('PersonalizedHoroscope: Error', err);
        setIsRequestModalOpen(false);
        setError(err.response?.data?.message || 'Failed to request personalized horoscope');
    } finally {
        setIsSubmitting(false);
    }
  };  

  // Only hide toggle if we know their sign AND this isn't their sign
  if (userSign && !isUserSign) {
    return (
      <div className={styles.container}>
        <div 
          className={styles.horoscopeContent}
          dangerouslySetInnerHTML={{ __html: generalContent }} 
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.toggleContainer}>
        <label className={styles.toggleLabel}>
          Personalized
          <input
            type="checkbox"
            checked={isPersonalized}
            onChange={(e) => handleToggle(e.target.checked)}
            className={styles.toggleInput}
          />
        </label>
      </div>

      {error && (
        <div className={styles.errorAlert}>
          <div className={styles.errorTitle}>Error</div>
          <div className={styles.errorDescription}>{error}</div>
        </div>
      )}

      <div 
        className={styles.horoscopeContent}
        dangerouslySetInnerHTML={{ 
          __html: (isPersonalized && hasPersonalizedContent && personalizedContent) ? personalizedContent : generalContent 
        }} 
      />

      {isRequestModalOpen && (
        <>
          <div className={styles.modalOverlay} onClick={() => setIsRequestModalOpen(false)} />
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                {isMember ? 'Request Personalized Horoscope' : 'Member-Only Feature'}
              </h3>
            </div>
            <div className={styles.modalContent}>
              {isMember ? (
                <p>
                  Would you like to request a personalized {timeframe} horoscope for {currentSign}?
                </p>
              ) : (
                <p>
                  Personalized horoscopes are an exclusive feature available to our members. 
                  Upgrade to a membership to receive detailed, personalized horoscopes tailored just for you!
                </p>
              )}
              <div className={styles.modalActions}>
                <button 
                  className={styles.cancelButton}
                  onClick={() => setIsRequestModalOpen(false)}
                >
                  Cancel
                </button>
                {isMember ? (
                  <button
                    className={styles.submitButton}
                    onClick={handleRequestSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Requesting...' : 'Request'}
                  </button>
                ) : (
                  <button
                    className={styles.submitButton}
                    onClick={() => router.push('/membership')}
                  >
                    View Membership Options
                  </button>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PersonalizedHoroscope;
