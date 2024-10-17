// app/mobile/reading/[id]/page.tsx
'use client';
import React, { useEffect, useState } from 'react';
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
// import Sprite from '@/app/components/mobilereadingcomponents/Sprite';
import withAuth from '@/app/hooks/withAuth';
import { Layout, Reading, CardDetail } from '@/app/types';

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
  const token = useAuthConfig();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

  useSessionManagement(checkTokenAndLogout);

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

  const handleCardFlip = (stageIndex: number, cardIndex: number) => {
    // Logic to flip the card and update the reading state via API
    // For brevity, implementation details are omitted
  };

  const handleRequestInterpretation = () => {
    // Logic to request an interpretation for a given stage via API
    // For brevity, implementation details are omitted
  };

  const handleOpenInterpretationPanel = () => {
    // Logic to open the interpretation panel
    setIsInterpretationPanelOpen(true);
    setSelectedCard(null);
  };

  const handleCardClick = (card: CardDetail) => {
    setSelectedCard(card);
    setHighlightedCardIndex(null);
  };

  const handleCloseInterpretationPanel = () => {
    setIsInterpretationPanelOpen(false);
  };

  const getInterpretations = () => {
    return reading?.readingstages?.map(stage => stage.interpretation?.interpretation).filter(Boolean) ?? [];
  };

  return (
    <AALayout>
      <div className={styles.contentContainer}>
        <HeaderComponent readingTitle={layout?.name || 'Tarot Interpretation'} readingId={reading?.readingid} />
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
              onCardFlip={handleCardFlip}
              onCardClick={handleCardClick}
              onHighlightCard={(index) => setHighlightedCardIndex(index)}
            />
          )}
        </div>
        <InterpretationPanel 
          isOpen={!selectedCard && isInterpretationPanelOpen}
          isAvailable={!!selectedCard}
          interpretationText={getInterpretations()}
          onOpen={handleOpenInterpretationPanel}
          onClose={handleCloseInterpretationPanel}
          onRequestInterpretation={() => handleRequestInterpretation()}
        />
        {/* {showSprite && <Sprite />} */}
      </div>
    </AALayout>
  );
};

export default withAuth(MobileReadingDisplay);
