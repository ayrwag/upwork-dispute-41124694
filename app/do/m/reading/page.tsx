// app/do/m/reading/page.tsx
'use client';
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import axios from 'axios';
import styles from '@/app/components/AALayout.module.css';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { useUserStore } from '@/app/store/userStore';
import { useSessionManagement } from '@/app/hooks/useSessionManagement';
import { createAuthHeaders } from '@/lib/utils';
import AALayout from '@/app/components/AALayout';
import HeaderComponent from '@/app/components/mobilereadingcomponents/HeaderComponent';
import MobileReadingCanvas from '@/app/components/mobilereadingcomponents/MobileReadingCanvas';
import InterpretationPanel from '@/app/components/mobilereadingcomponents/InterpretationPanel';
import withAuth from '@/app/hooks/withAuth';
import { Layout, Reading, CardDetail } from '@/app/types';
import { useRouter } from 'next/navigation';
import CustomButton from '@/app/components/CustomButton';

// Function to get the key for today based on date and timezone
const getKeyForToday = () => {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return `tdo-${encodeURIComponent(timeZone)}`;
};

// Main Mobile Daily Outlook Component
const MobileDailyOutlookDisplay: React.FC = () => {
  const [isInterpretationPanelOpen, setIsInterpretationPanelOpen] = useState(false);
  const [reading, setReading] = useState<Reading | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [selectedCard, setSelectedCard] = useState<CardDetail | null>(null);
  const [highlightedCardIndex, setHighlightedCardIndex] = useState<number | null>(0);
  const [error, setError] = useState<string | undefined>(undefined);
  const [isRequestingInterpretation, setIsRequestingInterpretation] = useState(false);
  const [revealedCards, setRevealedCards] = useState<{ [key: string]: boolean }>({});
  const token = useAuthConfig();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const [isPollingInterpretation, setIsPollingInterpretation] = useState(false);
  const router = useRouter();

  useSessionManagement(checkTokenAndLogout);

  // Memoize interpretation mode calculation to prevent unnecessary re-renders
  const interpretationMode = useMemo((): 'Unavailable' | 'Available' | 'Pending' | 'Current' => {
    if (!reading || !layout) {
      return 'Unavailable';
    }
  
    const lastStageIndex = reading.readingstages.length - 1;
    const currentStage = reading.readingstages[lastStageIndex];
    const layoutStage = layout.Stages[lastStageIndex];
  
    if (currentStage?.interpretation?.interpretation) {
      return 'Current';
    }
  
    if (isRequestingInterpretation || isPollingInterpretation || layoutStage?.interpretationtype === 'Step') {
      return 'Pending';
    }
  
    if (layoutStage?.interpretationtype === 'Terminus' || layoutStage?.interpretationtype === 'Offramp') {
      return 'Available';
    }
  
    return 'Unavailable';
  }, [reading, layout, isRequestingInterpretation, isPollingInterpretation]);  
  
  const pollInterpretation = useCallback(async (reading: Reading) => {
    const lastStageIndex = reading.readingstages.length - 1;
    const interpretationId = reading.readingstages[lastStageIndex].interpretation?.interpretationid;
    
    if (!interpretationId) return;

    const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations/${interpretationId}`;
    let retryCount = 0;
    const maxRetries = 60;

    const fetchInterpretation = async () => {
      try {
        const headers = createAuthHeaders(token);
        const response = await axios.get(url, headers);
        
        if (response.data.interpretation) {
          setReading((currentReading: Reading | null) => {
            if (!currentReading) return null;
            const updatedReading = { ...currentReading };
            updatedReading.readingstages[lastStageIndex].interpretation = response.data;
            return updatedReading;
          });
          setIsPollingInterpretation(false);
          clearInterval(intervalId);
        } else {
          retryCount++;
          if (retryCount >= maxRetries) {
            clearInterval(intervalId);
            setIsPollingInterpretation(false);
            setError('Unable to retrieve the interpretation. Please try again in a minute.');
          }
        }
      } catch (error) {
        retryCount++;
        if (retryCount >= maxRetries) {
          setIsPollingInterpretation(false);
          clearInterval(intervalId);
        }
      }
    };

    const intervalId = setInterval(fetchInterpretation, 5000);
    return () => {
      clearInterval(intervalId);
      setIsPollingInterpretation(false); // Clear polling state on cleanup
    };
  }, [token]);

    useEffect(() => {
        if (reading && layout) {
          const lastStageIndex = reading.readingstages.length - 1;
          const lastStage = reading.readingstages[lastStageIndex];
          const lastLayoutStage = layout.Stages[lastStageIndex];
      
          if (
            lastLayoutStage.interpretationtype !== 'None' &&
            lastStage.interpretation?.interpretationid &&
            lastStage.interpretation.status !== 'Complete'
          ) {
            pollInterpretation(reading);
          }
        }
      }, [reading, layout, pollInterpretation]);
    
      useEffect(() => {
        if (isRequestingInterpretation && reading?.readingstages[reading.readingstages.length - 1]?.interpretation?.interpretation) {
          setIsRequestingInterpretation(false);
        }
      }, [reading, isRequestingInterpretation]);
    
  useEffect(() => {
    const readingKey = getKeyForToday();

    if (!readingKey) {
      setError('No daily outlook key could be generated.');
      return;
    }

    const fetchReadingAndLayout = async (readingKey: string) => {
      try {
        const headers = createAuthHeaders(token);
        const readingResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${readingKey}`,
          headers
        );

        if (!readingResponse.data) {
          setError('Daily Outlook not found. API returned an empty response for the generated key.');
          return;
        }

        const layoutResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${readingResponse.data.layoutid}`,
          headers
        );

        if (!layoutResponse.data) {
          setError('Layout not found. API returned an empty response for layout ID.');
          return;
        }

        setReading(readingResponse.data);
        setLayout(layoutResponse.data);

        // Initialize revealed cards
        const initialRevealedCards: { [key: string]: boolean } = {};
        readingResponse.data.readingstages.forEach((stage: any, stageIndex: number) => {
          stage.cardDetails.forEach((card: CardDetail, cardIndex: number) => {
            if (card) {
              initialRevealedCards[`${stageIndex}-${cardIndex}`] = true;
            }
          });
        });
        setRevealedCards(initialRevealedCards);

      } catch (error) {
        if (axios.isAxiosError(error)) {
          router.push('/do');
        } else {
          setError(`Unexpected error: ${error}`);
        }
      }
    };

    fetchReadingAndLayout(readingKey);
  }, [token, checkTokenAndLogout, router]);

  const fetchNewStage = async (stageIndex: number) => {
    if (!reading) return;

    try {
      checkTokenAndLogout();
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${reading.readingid}/stages`,
        {},
        headers
      );
      if (response.data) {
        setReading(response.data);

        const newRevealedCards = { ...revealedCards };
        response.data.readingstages.forEach((stage: any, stageIndex: number) => {
          stage.cardDetails.forEach((card: CardDetail, cardIndex: number) => {
            if (card) {
              newRevealedCards[`${stageIndex}-${cardIndex}`] = true;
            }
          });
        });
        setRevealedCards(newRevealedCards);
      }
    } catch (error) {
      setError('Failed to fetch new stage details.');
    }
  };

  const handleRequestInterpretation = async () => {
    if (!reading) {
      setError('Cannot request interpretation: Reading data is missing.');
      return;
    }
    
    try {
      const lastStageIndex = reading.readingstages.length - 1;
      const headers = createAuthHeaders(token);
      setIsRequestingInterpretation(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations`,
        { 
          readingId: reading.readingid, 
          stageId: reading.readingstages[lastStageIndex].readingstageid 
        },
        headers
      );
  
      if (response.data.interpretationid) {
        setIsPollingInterpretation(true);
        
        const updatedReading = { ...reading };
        updatedReading.readingstages[lastStageIndex].interpretation = response.data;
        updatedReading.iscomplete = true;
        setReading(updatedReading);
      }
    } catch (error) {
      setError('Failed to request interpretation.');
      setIsRequestingInterpretation(false);
      setIsPollingInterpretation(false);
    }
  };

  const handleOpenInterpretationPanel = useCallback(() => {
    setIsInterpretationPanelOpen(prev => !prev);
    setSelectedCard(null);
  }, []);

  const handleCardClick = useCallback((card: CardDetail) => {
    setSelectedCard(card);
    setHighlightedCardIndex(null);
  }, []);

  const handleCloseInterpretationPanel = useCallback(() => {
    setIsInterpretationPanelOpen(false);
  }, []);

  return (
    <AALayout>
      <div className={styles.contentContainer}>
        <HeaderComponent 
          readingTitle={layout?.name || 'Daily Outlook'} 
          readingId={reading?.readingid} 
        />
        <div className={styles.cardsCanvas}>
          {error ? (
            <p style={{ color: 'red' }}>{error}</p>
          ) : !reading || !layout ? (
            <div>Loading...</div>
          ) : (
            <MobileReadingCanvas
              reading={reading}
              layout={layout}
              currentStageIndex={reading.readingstages.length - 1}
              highlightedCardIndex={highlightedCardIndex}
              onCardClick={handleCardClick}
              fetchNewStage={fetchNewStage}
              revealedCards={revealedCards}
              updateRevealedCards={(stageIndex: number, cardIndex: number) => {
                setRevealedCards(prev => ({
                  ...prev,
                  [`${stageIndex}-${cardIndex}`]: true,
                }));
              }}
            />
          )}
        </div>
        <InterpretationPanel
          reading={reading}
          layout={layout}
          isOpen={isInterpretationPanelOpen}
          onOpen={handleOpenInterpretationPanel}
          onClose={handleCloseInterpretationPanel}
          onRequestInterpretation={handleRequestInterpretation}
          isRequestingInterpretation={isRequestingInterpretation}
          interpretationMode={interpretationMode}
        />
      </div>
      <CustomButton type='close' onClick={() => router.back()}>
        Close
      </CustomButton>
    </AALayout>
  );
};

export default withAuth(MobileDailyOutlookDisplay);
