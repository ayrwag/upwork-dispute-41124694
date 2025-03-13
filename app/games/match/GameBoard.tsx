// app/games/tarotpuzzle/GameBoard.tsx
import React from 'react';
import TarotCard from './TarotCard';
import { Card } from './TarotPuzzleGame';

interface GameBoardProps {
  cards: Card[];
  onCardFlip: (cardId: string) => void;
}

export default function GameBoard({ cards, onCardFlip }: GameBoardProps): JSX.Element {
  return (
    <div className="tarot-game-board">
      {cards.map((card) => (
        <TarotCard
          key={card.id}
          id={card.id}
          imageUrl={card.src}
          name={card.name}
          flipped={card.flipped}
          matched={card.matched}
          onFlip={() => onCardFlip(card.id)}
        />
      ))}
    </div>
  );
}
