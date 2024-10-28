// app/mobile/reading/[id]/page.tsx
'use client';
import React, { useEffect, useState, useCallback } from 'react';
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
import ReadingThumbnail from '@/app/components/mobilereadingcomponents/ReadingThumbnail';
import withAuth from '@/app/hooks/withAuth';
import { Layout, Reading, CardDetail } from '@/app/types';
import CustomButton from '@/app/components/CustomButton';
import { useRouter } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface PageProps {
  params: { id: string };
}

// Main Mobile Page Component
const MobileReadingDisplay: React.FC<PageProps> = ({ params }) => {
  const [isInterpretationPanelOpen, setIsInterpretationPanelOpen] = useState(false);
  const { id: readingId } = params;
  const [reading, setReading] = useState<Reading | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(0);
  const [selectedCard, setSelectedCard] = useState<CardDetail | null>(null);
  const [highlightedCardIndex, setHighlightedCardIndex] = useState<number | null>(0);
  const [showSprite, setShowSprite] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [isRequestingInterpretation, setIsRequestingInterpretation] = useState(false);
  const [revealedCards, setRevealedCards] = useState<{ [key: string]: boolean }>({});
  const token = useAuthConfig();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const [isPollingInterpretation, setIsPollingInterpretation] = useState(false);
  const router = useRouter();
  const { fetchCoins } = useUserStore();

  useSessionManagement(checkTokenAndLogout);

  const getInterpretationMode = (): 'Unavailable' | 'Available' | 'Pending' | 'Current' => {
    if (!reading || !layout) {
      return 'Unavailable';
    }
  
    const currentStageIndex = reading.readingstages.length - 1;
    const currentStage = reading.readingstages[currentStageIndex];
    const layoutStage = layout.Stages[currentStageIndex];
  
    if (currentStage?.interpretation?.interpretation) {
      return 'Current';
    }
  
    if (isRequestingInterpretation || isPollingInterpretation) {
      return 'Pending';
    }
  
    const isInterpretationAllowed = layoutStage?.interpretationtype === 'Terminus' || 
                                    layoutStage?.interpretationtype === 'Offramp';
  
    return isInterpretationAllowed ? 'Available' : 'Unavailable';
  };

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
            const updatedReading: Reading = { ...currentReading! };
            updatedReading.readingstages[lastStageIndex].interpretation = response.data;
            return updatedReading;
          });
          // Set polling state to false when interpretation is received
          setIsPollingInterpretation(false);
          clearInterval(intervalId);
        } else {
          retryCount++;
          if (retryCount >= maxRetries) {
            clearInterval(intervalId);
            setIsPollingInterpretation(false); // Also clear polling state on max retries
            setError('I was unable to retrieve the interpretation. Please give me a minute and try again.');
            console.warn('Max retries exceeded for interpretation:', interpretationId);
          }
        }
      } catch (error) {
        retryCount++;
        if (retryCount >= maxRetries) {
          setIsPollingInterpretation(false); // Clear polling state on error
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
    if (!readingId) {
      setError('No reading ID provided.');
      return;
    }

    const fetchReadingAndLayout = async (readingId: string) => {
      try {
        const headers = createAuthHeaders(token);

        const readingResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${readingId}`,
          headers
        );

        if (!readingResponse.data) {
          setError('Reading not found. API returned an empty response for reading ID.');
          return;
        }

        setReading(readingResponse.data);

        const layoutResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${readingResponse.data.layoutid}`,
          headers
        );
        if (!layoutResponse.data) {
          setError('Layout not found. API returned an empty response for layout ID.');
          return;
        }
        setLayout(layoutResponse.data);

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
          setError(`Failed to load the reading or layout: ${error.response?.statusText || error.message}`);
        } else {
          setError(`Unexpected error: ${error}`);
        }
      }
    };

    fetchReadingAndLayout(readingId);
  }, [readingId, token, checkTokenAndLogout]);

  const fetchNewStage = async (stageIndex: number) => {
    if (!reading) return;

    try {
      checkTokenAndLogout();
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${readingId}/stages`,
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
        fetchCoins();
      } else {
        throw new Error('Failed to fetch new stage details');
      }
    } catch (error) {
      console.error('Error fetching new stage details:', error);
      setError('Failed to fetch new stage details.');
      return;
    }
  };

  const handleRequestInterpretation = async () => {
    if (!reading) {
      setError('Cannot request interpretation: Reading data is missing.');
      return;
    }
    setIsRequestingInterpretation(true);
    
    try {
      const lastStageIndex = reading.readingstages.length - 1;
      const headers = createAuthHeaders(token);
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
      } else {
        throw new Error('No interpretation ID received');
      }
  
      const updatedReading = { ...reading };
      updatedReading.readingstages[lastStageIndex].interpretation = response.data;
      updatedReading.iscomplete = true;
      
      setReading(updatedReading);
    } catch (error) {
      console.error('Error in interpretation request:', error);
      setError('Failed to request interpretation.');
      setIsRequestingInterpretation(false);
      setIsPollingInterpretation(false);
    }
  };
  
  const updateRevealedCards = (stageIndex: number, cardIndex: number) => {
    setRevealedCards((prevRevealedCards) => ({
      ...prevRevealedCards,
      [`${stageIndex}-${cardIndex}`]: true,
    }));
  };

  const handleOpenInterpretationPanel = () => {
    setIsInterpretationPanelOpen(!isInterpretationPanelOpen);
    setSelectedCard(null);
  };
  
  const handleCardClick = (card: CardDetail) => {
    setSelectedCard(card);
    setHighlightedCardIndex(null);
  };

  const handleCloseInterpretationPanel = () => {
    setIsInterpretationPanelOpen(false);
  };

  return (
    <>
      <AALayout>
        <div className={styles.contentContainer}>
          <HeaderComponent readingTitle={layout?.name || 'Tarot Interpretation'} readingId={reading?.readingid} />
          {layout?.mobileintroduction && (
            <Accordion type="single" collapsible className={styles.accordion}>
              <AccordionItem key='intro' value='intro'>
                <AccordionTrigger className={styles.introductionHeader}>
                  About {layout.name}
                </AccordionTrigger>
                <AccordionContent className={styles.introductionContent}>
                  <p>{layout.mobileintroduction}</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
          <div className={styles.cardsCanvas}>
            {error ? (
              <p style={{ color: 'red' }}>{error}</p>
            ) : !reading || !layout ? (
              <div>Loading...</div>
            ) : (
              <MobileReadingCanvas
                reading={reading}
                layout={layout}
                currentStageIndex={currentStageIndex}
                highlightedCardIndex={highlightedCardIndex}
                onCardClick={handleCardClick}
                fetchNewStage={fetchNewStage}
                revealedCards={revealedCards}
                updateRevealedCards={updateRevealedCards}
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
            interpretationMode={getInterpretationMode()}
          />
        </div>
        <CustomButton type='close' onClick={() => router.back()}>
          Close
        </CustomButton>
      </AALayout>
    </>
  );
};

export default withAuth(MobileReadingDisplay);
