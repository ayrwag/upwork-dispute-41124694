import React from 'react';
import Image from 'next/image';
import { Card, CardPosition, MajorArcanaInfo, HeldCard, ImmuneCard } from './TarotConnectionsGame';

export interface GameBoardProps {
  board: number[][];
  selectedCards: CardPosition[];
  getCardData: (cardId: number) => Card | null;
  majorArcanaInfo: Record<number, MajorArcanaInfo>;
  onCardSelect: (row: number, col: number) => void;
  heldCards?: HeldCard[]; // Make these optional to maintain compatibility
  immuneCards?: ImmuneCard[];
}

export default function GameBoard({
  board,
  selectedCards,
  getCardData,
  majorArcanaInfo,
  onCardSelect,
  heldCards = [], // Provide default values
  immuneCards = []
}: GameBoardProps): JSX.Element {
  // Helper function to check if a card is held
  const isCardHeld = (row: number, col: number): boolean => {
    return heldCards.some(
      heldCard => heldCard.position.row === row && heldCard.position.col === col
    );
  };
  
  // Helper function to check which trap is holding a card
  const getHoldingTrap = (row: number, col: number): HeldCard | undefined => {
    return heldCards.find(
      heldCard => heldCard.position.row === row && heldCard.position.col === col
    );
  };
  
  // Helper function to check if a card is immune
  const isCardImmune = (row: number, col: number): boolean => {
    return immuneCards.some(
      immuneCard => immuneCard.position.row === row && immuneCard.position.col === col
    );
  };

  return (
    <div className="connections-board">
      <div className="connections-grid">
        {board.map((row, rowIndex) => (
          <div key={`row-${rowIndex}`} className="connections-row">
            {row.map((cardId, colIndex) => {
              const isSelected = selectedCards.some(
                selected => selected.row === rowIndex && selected.col === colIndex
              );
              
              // Empty space
              if (cardId === 0) {
                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className="card-space empty-space"
                  />
                );
              }
              
              // Card space
              const cardData = getCardData(cardId);
              if (!cardData) return null;
              
              const isMajor = cardData.type === "major";
              const isGoal = isMajor && majorArcanaInfo[cardId]?.type === "goal";
              const isTrap = isMajor && majorArcanaInfo[cardId]?.type === "trap";
              const isHeld = isCardHeld(rowIndex, colIndex);
              const isImmune = isCardImmune(rowIndex, colIndex);
              
              // Determine which trap is holding this card
              let heldByTower = false;
              let heldByDeath = false;
              
              if (isHeld) {
                const holdingTrap = getHoldingTrap(rowIndex, colIndex);
                if (holdingTrap) {
                  heldByTower = holdingTrap.heldBy === -2;
                  heldByDeath = holdingTrap.heldBy === -4;
                }
              }
              
              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`
                    card-space
                    ${isSelected ? 'selected' : ''}
                    ${isMajor ? 'major-card' : 'minor-card'}
                    ${isGoal ? 'goal-card' : ''}
                    ${isTrap ? 'trap-card' : ''}
                    ${isHeld ? 'held-card' : ''}
                    ${heldByTower ? 'held-by-tower' : ''}
                    ${heldByDeath ? 'held-by-death' : ''}
                    ${isImmune ? 'immune-card' : ''}
                  `}
                  onClick={() => onCardSelect(rowIndex, colIndex)}
                  data-testid={`card-${rowIndex}-${colIndex}`}
                >
                  <div className="card-inner">
                    {/* Card image */}
                    <div className="card-image-container">
                      <Image 
                        src={cardData.image}
                        alt={cardData.name}
                        width={80}
                        height={120}
                        className="card-image"
                      />
                    </div>
                    
                    {/* Card details - shown on hover */}
                    <div className="card-details-hover">
                      <div className="card-name">{cardData.name}</div>
                      {!isMajor && (
                        <div className="card-attributes">
                          <span className="card-suit">{cardData.suit}</span>
                          <span className="card-element">{cardData.element}</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Status indicators */}
                    {isHeld && (
                      <div className="card-status held-indicator">
                        {heldByTower ? 'Held by Tower' : 'Held by Death'}
                      </div>
                    )}
                    
                    {isImmune && (
                      <div className="card-status immune-indicator">
                        Liberated
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}