// AnimatedCardsComponent.jsx
import React from 'react';
import { Animate } from "react-simple-animate";
import CardComponent from './CardComponent';
import CardDetailExtension from '../../types/cardDetailExtension';

interface AnimatedCardsProps {
  cards: CardDetailExtension[];
  cardWidth: number;
  cardHeight: number;
  onComplete?: () => void;
}

const AnimatedCardsComponent: React.FC<AnimatedCardsProps> = ({ cards, cardWidth, cardHeight, onComplete }) => {
  return (
    <>
      {cards.map((cardDetail, index) => (
        <Animate
          play={true}
          onComplete={onComplete}
          start={cardDetail.stylestart}
          end={cardDetail.styleend}
          duration={cardDetail.animationDuration / 1000}
          key={cardDetail.key}
          sequenceIndex={cardDetail.sequence}
        >
          <div style={{ position: 'relative', transform: 'translateY(80px)' }}>
            <CardComponent
              mykey={cardDetail.key}
              source={cardDetail.source}
              alt={cardDetail.cardName}
              title={cardDetail.cardName}
              width={cardWidth}
              height={cardHeight}
            />
            {/* Consider including the card name or other details here */}
          </div>
        </Animate>
      ))}
    </>
  );
};

export default AnimatedCardsComponent;
