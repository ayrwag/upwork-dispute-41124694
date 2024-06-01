import React from 'react';
import CardComponent from './CardComponent';
import CardDetailExtension from '../../types/cardDetailExtension';

interface StaticCardsProps {
  cards: CardDetailExtension[];
  cardHeight: number;
  cardWidth: number;
}

const StaticCardsComponent: React.FC<StaticCardsProps> = ({ cards, cardHeight, cardWidth }) => {
  return (
    <>
      {cards.filter(card => !card.isAnimated).map((cardDetail, index) => (
        <div style={{ ...cardDetail.styleend, transform: 'translateY(80px)' } as React.CSSProperties} key={`div${cardDetail.key}-${index}`}>
          <CardComponent
            mykey={cardDetail.key}
            source={cardDetail.source}
            alt={cardDetail.cardName}
            title={cardDetail.cardName}
            height={cardHeight}
            width={cardWidth}
          />
        </div>
      ))}
    </>
  );
};

export default StaticCardsComponent;
