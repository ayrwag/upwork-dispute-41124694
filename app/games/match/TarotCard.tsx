// app/games/tarotpuzzle/TarotCard.tsx
'use client';

import React from 'react';
import Image from 'next/image';

interface TarotCardProps {
  id: string;
  imageUrl: string;
  name: string;
  flipped: boolean;
  matched: boolean;
  onFlip: (id: string) => void;
}

export default function TarotCard({ 
  id, 
  imageUrl, 
  name, 
  flipped, 
  matched, 
  onFlip 
}: TarotCardProps): JSX.Element {
  const handleClick = (): void => {
    if (!flipped && !matched) {
      onFlip(id);
    }
  };

  return (
    <div 
      className={`tarot-card ${flipped ? 'flipped' : ''} ${matched ? 'matched' : ''}`}
      onClick={handleClick}
      data-testid={`card-${id}`}
    >
      <div className="tarot-card-inner">
        <div className="tarot-card-back">
          <div className="image-container">
            <Image 
              src="/decks/riderwaite/cardback.png" 
              alt="Card Back" 
              width={80}
              height={120}
              className="card-img"
              priority={true}
            />
          </div>
        </div>
        <div className="tarot-card-front">
          <div className="image-container">
            <Image 
              src={imageUrl} 
              alt={name} 
              width={80}
              height={120}
              className="card-img"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
