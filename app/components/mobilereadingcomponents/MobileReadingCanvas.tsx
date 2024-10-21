// components/mobile/MobileReadingCanvas.tsx
'use client';
import React from 'react';
import styles from './MobileReadingCanvas.module.css';
import { CardDetail, Layout, Reading } from '@/app/types';
import CardComponent from './CardComponent';

interface MobileReadingCanvasProps {
  reading: Reading;
  layout: Layout;
  currentStageIndex: number;
  highlightedCardIndex: number | null;
  onCardClick: (card: CardDetail) => void;
  fetchNewStage: (stageIndex: number) => void;
  revealedCards: { [key: string]: boolean };
  updateRevealedCards: (stageIndex: number, cardIndex: number) => void;
}

const MobileReadingCanvas: React.FC<MobileReadingCanvasProps> = ({
  reading,
  layout,
  currentStageIndex,
  highlightedCardIndex,
  onCardClick,
  fetchNewStage,
  revealedCards,
  updateRevealedCards,
}) => {
  // Helper to determine if the card has been determined
  const isCardDetermined = (stageIndex: number, cardIndex: number) => {
    return !!reading.readingstages[stageIndex]?.cardDetails[cardIndex];
  };

  // Helper to determine if the card should be clickable
  const isCardClickable = (stageIndex: number, cardIndex: number) => {
    if (revealedCards[`${stageIndex}-${cardIndex}`]) return false;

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
  const handleCardFlip = (stageIndex: number, cardIndex: number) => {
    if (!isCardClickable(stageIndex, cardIndex)) return;

    // If the card is not determined, request it from the parent
    if (!isCardDetermined(stageIndex, cardIndex)) {
      fetchNewStage(stageIndex);
    }

    updateRevealedCards(stageIndex, cardIndex);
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
                  isClickable={isClickable}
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
