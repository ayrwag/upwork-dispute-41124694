// PersonalizedHoroscope.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './PersonalizedHoroscope.module.css';
import { useUserStore } from '@/app/store/userStore';
import { createAuthHeaders } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import SetLocationForm from '../SetLocation';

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
  const [hasLocation, setHasLocation] = useState<boolean>(false);
  const [locationData, setLocationData] = useState<any>(null);
  const [justEnteredLocation, setJustEnteredLocation] = useState<boolean>(false);
  const isMember = useUserStore(state => state.user?.roleName === 'Member');
  const isUserSign = currentSign.toLowerCase() === userSign.toLowerCase();

  // Check for existing location data when component mounts
  useEffect(() => {
    const checkLocation = async () => {
      if (!token || !isMember) return;
      
      try {
        const headers = createAuthHeaders(token);
        const locationResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/userLocations/?locationtype=current`,
          headers
        );
        
        // Handle both single object and array responses for location
        let hasLocationData = false;
        let locationDataToStore = null;
        
        if (locationResponse.data) {
          if (Array.isArray(locationResponse.data)) {
            hasLocationData = locationResponse.data.length > 0;
            locationDataToStore = hasLocationData ? locationResponse.data[0] : null;
          } else if (typeof locationResponse.data === 'object' && locationResponse.data.userlocationid) {
            hasLocationData = true;
            locationDataToStore = locationResponse.data;
          }
        }
        
        setHasLocation(hasLocationData);
        setLocationData(locationDataToStore);
      } catch (error) {
        // Location fetch failed - continue without location
        setHasLocation(false);
        setLocationData(null);
      }
    };

    checkLocation();
  }, [token, isMember]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isRequestModalOpen) {
        handleModalClose();
      }
    };

    if (isRequestModalOpen) {
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isRequestModalOpen]);

  const handleLocationSaved = (newLocationData: any) => {
    setLocationData(newLocationData);
    setHasLocation(true);
    setJustEnteredLocation(true);
  };

  const handleModalClose = () => {
    setIsRequestModalOpen(false);
    setJustEnteredLocation(false);
  };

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
        setJustEnteredLocation(false);
        await onRequestSubmit();
        setIsPersonalized(true);
        
    } catch (err: any) {
        console.error('PersonalizedHoroscope: Error', err);
        setIsRequestModalOpen(false);
        setJustEnteredLocation(false);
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
          <div className={styles.modalOverlay} onClick={handleModalClose} />
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                {isMember ? 'Request Personalized Horoscope' : 'Member-Only Feature'}
              </h3>
            </div>
            <div className={styles.modalContent}>
              {isMember ? (
                <div>
                  <p>
                    Would you like to request a personalized {timeframe} horoscope for {currentSign}?
                  </p>
                  {!hasLocation && (
                    <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                      <h4 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>Your Location</h4>
                      <p style={{ fontSize: '0.9rem', marginBottom: '1rem', color: '#666' }}>
                        To provide the most accurate personalized horoscope, please share your current location.
                      </p>
                      <SetLocationForm 
                        onLocationSaved={handleLocationSaved} 
                        locationType="current"
                        useCompactStyling={true}
                        showSaveButton={true}
                      />
                    </div>
                  )}
                  {hasLocation && justEnteredLocation && locationData && (
                    <div style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#f0f9ff', borderRadius: '0.5rem', border: '1px solid #bfdbfe' }}>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#1e40af' }}>
                        ✓ Location saved: <strong>{locationData.displayname}</strong>
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <p>
                  Personalized horoscopes are an exclusive feature available to our members. 
                  Upgrade to a membership to receive detailed, personalized horoscopes tailored just for you!
                </p>
              )}
              <div className={styles.modalActions}>
                <button 
                  className={styles.cancelButton}
                  onClick={handleModalClose}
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
