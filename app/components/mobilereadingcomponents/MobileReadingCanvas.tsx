// components/mobile/MobileReadingCanvas.tsx
'use client';
import React from 'react';
import styles from './MobileReadingCanvas.module.css';
import { CardDetail, Layout, Reading } from '@/app/types';
import CardComponent from './CardComponent';
import ReadingThumbnail from './ReadingThumbnail';
import { useUserStore } from '@/app/store/userStore';
import { useState } from 'react';
import ZoomedCard from './ZoomedCard';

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

interface ZoomedCardState {
  isZoomed: boolean;
  imageUrl: string;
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
  const userCoins = useUserStore(state => state.coins);
  const isMember = useUserStore(state => state.user?.roleName === 'Member');

  let limiter = layout.Stages.length;
  const lastStageIndex = reading.readingstages.length - 1;
  const [zoomedCard, setZoomedCard] = useState<ZoomedCardState>({
    isZoomed: false,
    imageUrl: ''
  });

  if (
    lastStageIndex >= 0 &&
    reading.readingstages[lastStageIndex].interpretation.interpretation &&
    (layout.Stages[lastStageIndex].interpretationtype.toLowerCase() === 'offramp' ||
      layout.Stages[lastStageIndex].interpretationtype.toLowerCase() === 'terminus')
  ) {
    limiter = lastStageIndex + 1;
  }

  // Helper to determine if the card has been determined
  const isCardDetermined = (stageIndex: number, cardIndex: number) => {
    return !!reading.readingstages[stageIndex]?.cardDetails[cardIndex];
  };

  // Helper to determine if the card should be clickable
  const isCardClickable = (stageIndex: number, cardIndex: number) => {
    if (revealedCards[`${stageIndex}-${cardIndex}`]) return false;

    if (reading.iscomplete) return false;

    if (stageIndex === 0 && cardIndex === 0) {
      // First card is always clickable
      return true;
    }

    // Find the last revealed card
    let lastRevealedStageIndex = -1;
    let lastRevealedCardIndex = -1;

    for (let sIndex = 0; sIndex < reading.readingstages.length; sIndex++) {
      const stage = reading.readingstages[sIndex];
      for (let cIndex = 0; cIndex < stage.cardDetails.length; cIndex++) {
        if (revealedCards[`${sIndex}-${cIndex}`]) {
          lastRevealedStageIndex = sIndex;
          lastRevealedCardIndex = cIndex;
        } else {
          break;
        }
      }
      if (lastRevealedStageIndex !== -1 && lastRevealedCardIndex !== -1 && lastRevealedCardIndex < stage.cardDetails.length - 1) {
        break;
      }
    }

    if (
      (lastRevealedStageIndex === -1 && lastRevealedCardIndex === -1) ||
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

  // Helper to determine the cost for revealing a card
  const getCostForAction = (costType: 'Advance' | 'Skip' | 'Interpret', stageIndex: number): number | undefined => {
    const previousStageIndex = stageIndex - 1;
    if (previousStageIndex < 0) return 0;
    const previousStage = layout.Stages[previousStageIndex];
    const stageCost = previousStage?.StageCosts?.find(cost => cost.costtype === costType && cost.ismember === isMember);
    return stageCost?.cost;
  };
  
  const handleCardClick = (cardDetail: CardDetail) => {
    console.log('handleCardClick called with:', cardDetail);
    if (cardDetail) {
      console.log('Setting zoomed card with image:', `/decks/${reading.folder}/${cardDetail.cardImageLink}`);
      setZoomedCard({
        isZoomed: true,
        imageUrl: `/decks/${reading.folder}/${cardDetail.cardImageLink}`
      });
    }
  };

  const handleCloseZoom = () => {
    setZoomedCard({
      isZoomed: false,
      imageUrl: ''
    });
  };

  let firstLockedCardFound = false;
  let costToUnlock = 0;
  let firstLockCardShown = false;

  return (
    <>
      <div className={styles.cardsCanvas}>
        {layout.Stages.slice(0, limiter).map((stage, stageIndex) => {
          const stageCost = getCostForAction('Advance', stageIndex) || 0;

          if (!firstLockedCardFound && stageCost > 0) {
            costToUnlock = stageCost;
            firstLockedCardFound = true;
          }

          return (
            <div key={stage.stageid} className={styles.stageContainer}>
              <h3 className={styles.stageTitle}>{stage.name}</h3>
              {layout.Stages[stageIndex].mobiledescription && (
                <p className={styles.mobileDescription}>{layout.Stages[stageIndex].mobiledescription}</p>
              )}
              <div className={styles.cardsRow}>
                {[...Array(stage.cardcount)].map((_, cardIndex) => {
                  const cardDetail = reading.readingstages[stageIndex]?.cardDetails[cardIndex];
                  const isRevealed = revealedCards[`${stageIndex}-${cardIndex}`] || false;
                  const isClickable = isCardClickable(stageIndex, cardIndex);

                  // Show lock only for the first locked card that has a cost
                  let showLock = false;
                  if (!isRevealed && stageCost > 0 && !firstLockCardShown) {
                    showLock = true;
                    firstLockCardShown = true;
                  }

                  const cardCost = firstLockedCardFound ? costToUnlock : 0;

                  return (
                    <CardComponent
                      key={cardIndex}
                      isRevealed={isRevealed}
                      onFlip={() => handleCardFlip(stageIndex, cardIndex)}
                      onClick={() => {
                        if (isRevealed && cardDetail) {
                          handleCardClick(cardDetail);
                        } else if (isClickable && cardDetail) {
                          onCardClick(cardDetail);
                        }
                      }}
                      backImage={`/decks/${reading.folder}/${reading.deckBackImage}`}
                      faceImage={cardDetail ? `/decks/${reading.folder}/${cardDetail.cardImageLink}` : ''}
                      isClickable={isClickable}
                      cost={cardCost}
                      userCoins={userCoins}
                      showLock={showLock}
                      advanceText={stage.advancetext}                   
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.thumbnailWrapper}>
        <ReadingThumbnail reading={reading} layout={layout} />
      </div>
      <ZoomedCard 
        imageUrl={zoomedCard.imageUrl}
        isZoomed={zoomedCard.isZoomed}
        onClose={handleCloseZoom}
      />
    </>
  );
};

export default MobileReadingCanvas;
