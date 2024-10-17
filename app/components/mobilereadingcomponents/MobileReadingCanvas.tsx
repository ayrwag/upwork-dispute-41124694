// components/mobile/MobileReadingCanvas.tsx
import React, { useState } from 'react';
import styles from './MobileReadingCanvas.module.css';
import { CardDetail, Layout, Reading } from '@/app/types';
import CardComponent from './CardComponent';
import axios from 'axios';
import { createAuthHeaders } from '@/lib/utils';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { useUserStore } from '@/app/store/userStore';

interface MobileReadingCanvasProps {
  reading: Reading;
  layout: Layout;
  currentStageIndex: number;
  highlightedCardIndex: number | null;
  onCardFlip: (stageIndex: number, cardIndex: number) => void;
  onCardClick: (card: CardDetail) => void;
  onHighlightCard: (index: number) => void;
}

const MobileReadingCanvas: React.FC<MobileReadingCanvasProps> = ({
  reading,
  layout,
  currentStageIndex,
  highlightedCardIndex,
  onCardFlip,
  onCardClick,
}) => {
  // State to track if each card has been revealed
  const [revealedCards, setRevealedCards] = useState<{ [key: string]: boolean }>({});
  const [error, setError] = useState<string | undefined>(undefined);
  const token = useAuthConfig();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

  // Helper to determine if the card has been determined
  const isCardDetermined = (stageIndex: number, cardIndex: number) => {
    return !!reading.readingstages[stageIndex]?.cardDetails[cardIndex];
  };

  // Helper to determine if the card should be clickable
  const isCardClickable = (stageIndex: number, cardIndex: number) => {
    if (stageIndex === 0 && cardIndex === 0) {
      // First card is always clickable
      return true;
    }

    // Find the last revealed card
    let lastRevealedStageIndex = -1;
    let lastRevealedCardIndex = -1;

    for (let sIndex = 0; sIndex < layout.Stages.length; sIndex++) {
      const stage = layout.Stages[sIndex];
      for (let cIndex = 0; cIndex < stage.cardcount; cIndex++) {
        if (revealedCards[`${sIndex}-${cIndex}`]) {
          lastRevealedStageIndex = sIndex;
          lastRevealedCardIndex = cIndex;
        } else {
          break;
        }
      }
      if (lastRevealedStageIndex !== -1 && lastRevealedCardIndex !== -1 && lastRevealedCardIndex < stage.cardcount - 1) {
        break;
      }
    }

    // Make the next card clickable
    if (
      (stageIndex === lastRevealedStageIndex && cardIndex === lastRevealedCardIndex + 1) ||
      (stageIndex === lastRevealedStageIndex + 1 && cardIndex === 0)
    ) {
      return true;
    }

    return false;
  };

  // Handle card flip
  const handleCardFlip = async (stageIndex: number, cardIndex: number) => {
    if (!isCardClickable(stageIndex, cardIndex)) return;

    // If the card is not determined, fetch it from the API
    if (!isCardDetermined(stageIndex, cardIndex)) {
      try {
        checkTokenAndLogout();
        const headers = createAuthHeaders(token);
        const endpoint = stageIndex >= reading.readingstages.length ? 'skip' : 'stages';
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${reading.readingid}/${endpoint}`,
          {},
          headers
        );
        if (response.data) {
          reading = response.data;
        } else {
          throw new Error('Failed to fetch card details');
        }
      } catch (error) {
        console.error('Error fetching card details:', error);
        setError('Failed to fetch card details.');
        return;
      }
    }

    onCardFlip(stageIndex, cardIndex);
    setRevealedCards((prev) => ({
      ...prev,
      [`${stageIndex}-${cardIndex}`]: true,
    }));
  };

  return (
    <div className={styles.cardsCanvas}>
      {layout.Stages.map((stage, stageIndex) => (
        <div key={stage.stageid} className={styles.stageContainer}>
          <h3 className={styles.stageTitle}>{stage.name}</h3>
          <div className={styles.cardsRow}>
            {[...Array(stage.cardcount)].map((_, cardIndex) => {
              const cardDetail = reading.readingstages[stageIndex]?.cardDetails[cardIndex];
              const isRevealed = revealedCards[`${stageIndex}-${cardIndex}`] || false;
              const isClickable = isCardClickable(stageIndex, cardIndex);

              return (
                <CardComponent
                  key={cardIndex}
                  isRevealed={isRevealed}
                  onFlip={() => handleCardFlip(stageIndex, cardIndex)}
                  onClick={() => {
                    if (isClickable && cardDetail) {
                      onCardClick(cardDetail);
                    }
                  }}
                  backImage={`/decks/${reading.folder}/${reading.deckBackImage}`}
                  faceImage={cardDetail ? `/decks/${reading.folder}/${cardDetail.cardImageLink}` : ''}
                  highlight={highlightedCardIndex === cardIndex && stageIndex === currentStageIndex}
                  isClickable={isClickable} // Add isClickable prop
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MobileReadingCanvas;
