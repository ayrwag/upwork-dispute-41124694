// app/games/tarotpuzzle/TarotPuzzleGame.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import GameBoard from './GameBoard';
import ScorePanel from './ScorePanel';
import ShareModal from './ShareModal';
import HowToPlayModal from './HowToPlayModal';
import './TarotPuzzleStyles.css';

// Types
export interface Card {
  id: string;
  type: 'major' | 'minor';
  name: string;
  src: string;
  suit?: string;
  rank?: number;
  flipped: boolean;
  matched: boolean;
}

export interface GameState {
  started: boolean;
  completed: boolean;
  startTime: Date | null;
  endTime: Date | null;
  moves: number;
  matches: number;
  dailySeed: string;
  cards: Card[];
  flippedCards: number[];
  matchedCards: string[];
  specialEffect: SpecialEffect;
}

export type SpecialEffect = 'wild' | 'reveal' | 'shuffle' | 'hint' | 'chaos' | 'rebirth' | null;

export default function TarotPuzzleGame(): JSX.Element {
  const [gameState, setGameState] = useState<GameState>({
    started: false,
    completed: false,
    startTime: null,
    endTime: null,
    moves: 0,
    matches: 0,
    dailySeed: '',
    cards: [],
    flippedCards: [],
    matchedCards: [],
    specialEffect: null
  });

  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [showHowToPlay, setShowHowToPlay] = useState<boolean>(false);
  const [dailyReset, setDailyReset] = useState<string>('');

  // Generate a daily seed based on the current date
  useEffect(() => {
    const today = new Date();
    const seed = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
    setGameState(prev => ({
      ...prev,
      dailySeed: seed
    }));

    // Calculate time until next day for reset countdown
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    const updateCountdown = () => {
      const timeUntilReset = formatDistanceToNow(tomorrow, { addSuffix: false });
      setDailyReset(timeUntilReset);
    };

    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 60000);
    return () => clearInterval(countdownInterval);
  }, []);

  // Initialize the game board with the daily seed
  useEffect(() => {
    if (gameState.dailySeed && !gameState.started) {
      initializeGame();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState.dailySeed]);

  // Pseudorandom number generator with seed
  const seededRandom = (seed: string): number => {
    const x = Math.sin(parseInt(seed, 36)) * 10000;
    return x - Math.floor(x);
  };

  // Improved determineSpecialEffect function for clarity on duplicate major arcana
  const determineSpecialEffect = (majorCard: string): SpecialEffect => {
    // Each major arcana can provide a unique game modifier
    const effects: Record<string, SpecialEffect> = {
      'fool': 'wild',  // The Fool can match with any card
      'magician': 'reveal', // The Magician reveals one card briefly at start
      'moon': 'shuffle', // The Moon shuffles unmatched cards after 3 matches
      'sun': 'hint', // The Sun provides a hint after 5 wrong attempts
      'tower': 'chaos', // The Tower randomly flips one card after each match
      'death': 'rebirth', // Death allows one rematch of a previously matched pair
      // Add more effects for other major arcana
    };
    
    return effects[majorCard] || null;
  };

  // Improved applySunEffect function to handle duplicate Sun cards
  const applySunEffect = (): void => {
    // Give a hint by briefly flipping one card of an unmatched pair
    const unmatchedCards = gameState.cards.filter(card => !card.matched && !card.flipped);
    
    // Only proceed if there are unmatched cards that aren't already flipped
    if (unmatchedCards.length > 0) {
      // Find pairs that haven't been matched yet
      const cardsByName: Record<string, Card[]> = {};
      unmatchedCards.forEach(card => {
        if (!cardsByName[card.name]) {
          cardsByName[card.name] = [];
        }
        cardsByName[card.name].push(card);
      });
      
      // Only consider names that have at least 2 cards face-down (a potential match)
      const validNames = Object.keys(cardsByName).filter(name => 
        // Exclude the 'sun' card itself from the hint to address the duplicate Sun issue
        name !== 'sun' && cardsByName[name].length >= 2
      );
      
      if (validNames.length > 0) {
        // Choose a random name from valid ones
        const nameToReveal = validNames[Math.floor(Math.random() * validNames.length)];
        
        // Find one card with this name that's currently face-down
        const cardToReveal = cardsByName[nameToReveal][0];
        
        if (cardToReveal) {
          // Find the index of this card in the full cards array
          const indexToReveal = gameState.cards.findIndex(card => card.id === cardToReveal.id);
          
          // Add a hint indicator to the UI
          console.log(`Sun Effect Hint: Revealing a ${nameToReveal} card`);
          
          // Flip just this one card face-up
          setGameState(prev => {
            const updatedCards = [...prev.cards];
            updatedCards[indexToReveal] = { 
              ...updatedCards[indexToReveal], 
              flipped: true 
            };
            
            return {
              ...prev,
              cards: updatedCards
            };
          });
          
          // Store the card ID that we're revealing
          const revealedCardId = cardToReveal.id;
          
          // Flip it back after 1 second
          setTimeout(() => {
            setGameState(prev => {
              // Find the card again using its ID (in case positions changed)
              const currentIndex = prev.cards.findIndex(card => card.id === revealedCardId);
              
              // Only flip it back if it hasn't been matched in the meantime
              if (currentIndex !== -1 && !prev.cards[currentIndex].matched) {
                const updatedCards = [...prev.cards];
                updatedCards[currentIndex] = { 
                  ...updatedCards[currentIndex], 
                  flipped: false 
                };
                
                return {
                  ...prev,
                  cards: updatedCards
                };
              }
              
              return prev; // No changes if already matched
            });
          }, 1500); // Increased to 1.5 seconds for better visibility
        }
      }
    }
  };

  // Improved handleMatch function for more solid game end logic
  const handleMatch = (flippedIndices: number[]): void => {
    const updatedCards = [...gameState.cards];
    const matchedPair: string[] = [];
    
    flippedIndices.forEach(index => {
      updatedCards[index] = { 
        ...updatedCards[index], 
        matched: true, 
        flipped: false 
      };
      matchedPair.push(updatedCards[index].id);
    });
    
    const updatedMatches = gameState.matches + 1;
    const totalPairs = gameState.cards.length / 2;
    const isGameComplete = updatedMatches === totalPairs;
    
    setGameState(prev => ({
      ...prev,
      cards: updatedCards,
      flippedCards: [],
      matchedCards: [...prev.matchedCards, ...matchedPair],
      matches: updatedMatches,
      completed: isGameComplete,
      endTime: isGameComplete ? new Date() : null
    }));
    
    // If game complete, show share modal with a small delay
    if (isGameComplete) {
      // Add some visual feedback that the game is complete
      console.log(`Game Complete! ${updatedMatches}/${totalPairs} pairs matched.`);
      
      // Wait a moment to show the final match before showing the modal
      setTimeout(() => {
        setShowShareModal(true);
      }, 1500);
    } else {
      // Handle special effects that trigger after matches
      if (gameState.specialEffect === 'chaos' && !isGameComplete) {
        setTimeout(applyTowerEffect, 500);
      } else if (gameState.specialEffect === 'shuffle' && updatedMatches === Math.floor(totalPairs / 2)) {
        setTimeout(applyMoonEffect, 500);
      }
    }
  };

  // Improved initializeGame function to randomize card positions better
  const initializeGame = (): void => {
    // Use dailySeed to determine today's card selection
    const seed = gameState.dailySeed;
    
    // Card types (major arcana and minor arcana suits)
    const majorArcana: string[] = [
      'fool', 'magician', 'highpriestess', 'empress', 'emperor', 
      'hierophant', 'lovers', 'chariot', 'strength', 'hermit', 
      'wheeloffortune', 'justice', 'hangedman', 'death', 'temperance', 
      'devil', 'tower', 'star', 'moon', 'sun', 'judgment', 'world'
    ];
    
    const minorSuits: string[] = ['cups', 'pents', 'swords', 'wands'];
    
    // Select cards for today's puzzle
    let selectedCards: Partial<Card>[] = [];
    
    // Always include 1 major arcana card (changes daily)
    const majorIndex = Math.floor(seededRandom(`${seed}-major`) * majorArcana.length);
    const todaysMajor = majorArcana[majorIndex];
    selectedCards.push({ 
      id: `major-${todaysMajor}`, 
      type: 'major', 
      name: todaysMajor,
      src: `/decks/riderwaite/${todaysMajor}.jpg` 
    });
    
    // Select 3 minor arcana cards from different suits
    const shuffledSuits = [...minorSuits].sort(() => seededRandom(`${seed}-suits`) - 0.5);
    for (let i = 0; i < 3; i++) {
      const suit = shuffledSuits[i];
      const rank = Math.floor(seededRandom(`${seed}-${suit}`) * 14) + 1;
      const rankFormatted = rank.toString().padStart(2, '0');
      selectedCards.push({
        id: `${suit}-${rankFormatted}`,
        type: 'minor',
        suit: suit,
        rank: rank,
        name: `${suit}${rankFormatted}`,
        src: `/decks/riderwaite/${suit}${rankFormatted}.jpg`
      });
    }
    
    // Create pairs for each card
    const pairs: Card[] = [...selectedCards, ...selectedCards].map((card, index) => ({
      ...card,
      id: `${card.id}-${index}`,
      flipped: false,
      matched: false
    })) as Card[];
    
    // Use a more thorough shuffling algorithm to avoid patterns
    const shuffleCards = (cards: Card[]): Card[] => {
      // Fisher-Yates shuffle algorithm with seeded random
      const result = [...cards];
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(seededRandom(`${seed}-shuffle-${i}`) * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    };
    
    // Apply shuffling multiple times with different seed variations
    let shuffledPairs = shuffleCards(pairs);
    
    // Create a 2x4 grid arrangement instead of linear
    const gridArrangement: Card[] = [];
    const positions = [0, 1, 2, 3, 4, 5, 6, 7];
    
    // Shuffle positions using seeded random
    for (let i = positions.length - 1; i > 0; i--) {
      const j = Math.floor(seededRandom(`${seed}-grid-${i}`) * (i + 1));
      [positions[i], positions[j]] = [positions[j], positions[i]];
    }
    
    // Assign cards to positions
    for (let i = 0; i < shuffledPairs.length; i++) {
      gridArrangement[positions[i]] = shuffledPairs[i];
    }
    
    setGameState(prev => ({
      ...prev,
      cards: gridArrangement,
      started: true,
      startTime: new Date(),
      specialEffect: determineSpecialEffect(todaysMajor)
    }));
  };

  // Handle card flipping
  const handleCardFlip = (cardId: string): void => {
    // Don't allow flips if game is over or card is already flipped/matched
    if (gameState.completed) return;
    
    const cardIndex = gameState.cards.findIndex(card => card.id === cardId);
    const card = gameState.cards[cardIndex];
    
    if (card.flipped || card.matched) return;
    if (gameState.flippedCards.length >= 2) return;
    
    // Flip the card
    const updatedCards = [...gameState.cards];
    updatedCards[cardIndex] = { ...card, flipped: true };
    
    const updatedFlippedCards = [...gameState.flippedCards, cardIndex];
    
    setGameState(prev => ({
      ...prev,
      cards: updatedCards,
      flippedCards: updatedFlippedCards,
      moves: gameState.flippedCards.length === 1 ? prev.moves + 1 : prev.moves
    }));
    
    // Check for matches if we have flipped two cards
    if (updatedFlippedCards.length === 2) {
      checkForMatch(updatedFlippedCards, updatedCards);
    }
  };
  
  // Check if the two flipped cards match
  const checkForMatch = (flippedIndices: number[], cards: Card[]): void => {
    const [first, second] = flippedIndices;
    const firstCard = cards[first];
    const secondCard = cards[second];
    
    let isMatch = false;
    
    // Regular matching (same card)
    if (firstCard.name === secondCard.name) {
      isMatch = true;
    }
    
    // Special matching rules based on today's effect
    if (gameState.specialEffect === 'wild' && 
        (firstCard.name === 'fool' || secondCard.name === 'fool')) {
      isMatch = true;
    }
    
    setTimeout(() => {
      if (isMatch) {
        handleMatch(flippedIndices);
      } else {
        handleMismatch(flippedIndices);
      }
    }, 1000);
  };
  
  // Handle mismatched cards
  const handleMismatch = (flippedIndices: number[]): void => {
    const updatedCards = [...gameState.cards];
    
    flippedIndices.forEach(index => {
      updatedCards[index] = { ...updatedCards[index], flipped: false };
    });
    
    setGameState(prev => ({
      ...prev,
      cards: updatedCards,
      flippedCards: []
    }));
    
    // Special effect for Sun card - hint after 5 wrong moves
    if (gameState.specialEffect === 'hint' && gameState.moves % 5 === 0) {
      setTimeout(applySunEffect, 500);
    }
  };
  
  // Special effect functions
  const applyTowerEffect = (): void => {
    // Randomly flip one unmatched card
    const unmatchedIndices = gameState.cards
      .map((card, index) => card.matched ? -1 : index)
      .filter(index => index !== -1);
      
    if (unmatchedIndices.length > 0) {
      const randomIndex = unmatchedIndices[
        Math.floor(Math.random() * unmatchedIndices.length)
      ];
      
      const updatedCards = [...gameState.cards];
      const isCurrentlyFlipped = updatedCards[randomIndex].flipped;
      updatedCards[randomIndex] = { 
        ...updatedCards[randomIndex], 
        flipped: !isCurrentlyFlipped 
      };
      
      setGameState(prev => ({
        ...prev,
        cards: updatedCards
      }));
    }
  };
  
  const applyMoonEffect = (): void => {
    // Shuffle all unmatched cards
    const matchedCards = [...gameState.cards].filter(card => card.matched);
    const unmatchedCards = [...gameState.cards]
      .filter(card => !card.matched)
      .sort(() => Math.random() - 0.5);
      
    setGameState(prev => ({
      ...prev,
      cards: [...matchedCards, ...unmatchedCards]
    }));
  };
  
  // Generate shareable results
  const generateShareText = (): string => {
    if (!gameState.endTime || !gameState.startTime) return '';
    
    const timeElapsed = Math.floor(
      (gameState.endTime.getTime() - gameState.startTime.getTime()) / 1000
    );
    const minutes = Math.floor(timeElapsed / 60);
    const seconds = timeElapsed % 60;
    
    // Get today's date in YYYY-MM-DD format
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];
    
    // Determine which major arcana card appeared today
    const majorCard = gameState.cards.find(card => card.type === 'major');
    const majorName = majorCard ? majorCard.name.charAt(0).toUpperCase() + majorCard.name.slice(1) : 'Unknown';
    
    // Create emoji grid representation
    // ✨ = major arcana, ♣️♦️♥️♠️ = suits
    const emojiMap: Record<string, string> = {
      'cups': '♥️',
      'pents': '♦️',
      'swords': '♠️',
      'wands': '♣️',
      'major': '✨'
    };
    
    return `Arcana Pairs ${dateStr}
Today's Fortune: The ${majorName}
🃏 Solved in ${minutes}m ${seconds}s
🔮 ${gameState.moves} moves
🌟 Atmospheric Arcana
https://atmospheric-arcana.com/games/tarotpuzzle`;
  };
  
  const restartGame = (): void => {
    setGameState({
      ...gameState,
      started: false,
      completed: false,
      startTime: null,
      endTime: null,
      moves: 0,
      matches: 0,
      cards: [],
      flippedCards: [],
      matchedCards: [],
      specialEffect: null
    });
    setShowShareModal(false);
  };

  return (
    <div className="tarot-puzzle-container">
      <header className="tarot-puzzle-header">
        <h1>Arcana Pairs</h1>
        <div className="tarot-puzzle-controls">
          <button 
            className="how-to-play-btn"
            onClick={() => setShowHowToPlay(true)}
          >
            How to Play
          </button>
        </div>
      </header>
      
      <div className="daily-info">
        <span>Next puzzle in: {dailyReset}</span>
      </div>
      
      <div className="game-content">
        <ScorePanel 
          moves={gameState.moves}
          matches={gameState.matches}
          totalPairs={gameState.cards.length / 2}
          specialEffect={gameState.specialEffect}
          startTime={gameState.startTime}
          endTime={gameState.endTime}
        />
        
        <GameBoard 
          cards={gameState.cards}
          onCardFlip={handleCardFlip}
        />
      </div>
      
      {showShareModal && (
        <ShareModal 
          shareText={generateShareText()}
          moves={gameState.moves}
          timeElapsed={gameState.endTime && gameState.startTime ? 
            gameState.endTime.getTime() - gameState.startTime.getTime() : 0}
          onClose={() => setShowShareModal(false)}
        />
      )}
      
      {showHowToPlay && (
        <HowToPlayModal 
          onClose={() => setShowHowToPlay(false)}
        />
      )}
    </div>
  );
}
