// components/mobile/MobileReadingCanvas.tsx
import React from 'react';
import styles from './MobileReadingCanvas.module.css';
import { CardDetail, Layout, Reading } from '@/app/types';
import CardComponent from './CardComponent';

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
  return (
    <div className={styles.cardsCanvas}>
      {layout.Stages.map((stage, stageIndex) => (
        <div key={stage.stageid} className={styles.stageContainer}>
          <h3 className={styles.stageTitle}>{stage.name}</h3>
          <div className={styles.cardsRow}>
            {[...Array(stage.cardcount)].map((_, cardIndex) => {
              const cardDetail = reading.readingstages[stageIndex]?.cardDetails[cardIndex];
              return (
                <CardComponent
                  key={cardIndex}
                  isRevealed={false}
                  onFlip={() => onCardFlip(stageIndex, cardIndex)}
                  onClick={() => cardDetail && onCardClick(cardDetail)}
                  backImage={`/decks/${reading.folder}/${reading.deckBackImage}`}
                  faceImage={cardDetail ? `/decks/${reading.folder}/${cardDetail.cardImageLink}` : ''}
                  highlight={highlightedCardIndex === cardIndex && stageIndex === currentStageIndex}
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
