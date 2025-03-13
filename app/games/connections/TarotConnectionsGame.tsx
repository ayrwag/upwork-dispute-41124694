'use client';

import React, { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import GameBoard from './GameBoard';
import ScorePanel from './ScorePanel';
import ConnectionHistory from './ConnectionHistory';
import GameInfoPanel from './GameInfoPanel';
import EndGameModal from './EndGameModal';
import './ConnectionsStyles.css';

// Types
export interface Card {
  id: number;
  type: 'major' | 'minor';
  name: string;
  suit?: string;
  rank?: string | number;
  element?: string;
  position?: {row: number, col: number};
  image: string;
}

export interface CardPosition {
  row: number;
  col: number;
  card: Card;
}

export interface GameState {
  started: boolean;
  completed: boolean;
  failed: boolean;
  paused: boolean;
  startTime: Date | null;
  endTime: Date | null;
  elapsedTime: number;
  totalConnections: number;
  dailySeed: string;
}

export interface HeldCard {
  cardId: number;
  position: {row: number, col: number};
  heldBy: number; // trap card ID
  attribute: string; // what caused it to be held
}

export interface ImmuneCard {
  cardId: number;
  position: {row: number, col: number};
}

export interface ConnectionData {
  type: ConnectionType;
  message: string;
  cards: [Card, Card];
}

export type ConnectionType = 'suit' | 'rank' | 'element' | 'meaning' | 'goal' | 'trap' | 'error';

export interface ConnectionQuota {
  used: number;
  limit: number;
}

export interface ConnectionQuotas {
  suit: ConnectionQuota;
  rank: ConnectionQuota;
  element: ConnectionQuota;
  meaning: ConnectionQuota;
}

export interface MajorArcanaInfo {
  name: string;
  type: 'goal' | 'trap' | 'neutral';
  paired?: number;
  reason?: string;
  special?: string;
  trapStrategy?: string; // What the trap looks for
  image: string; // Add image property to fix compile error
}

export default function TarotConnectionsGame(): JSX.Element {
  // Game state
  const [gameState, setGameState] = useState<GameState>({
    started: false,
    completed: false,
    failed: false,
    paused: false,
    startTime: null,
    endTime: null,
    elapsedTime: 0,
    totalConnections: 0,
    dailySeed: '',
  });
  
  // Connection types with limits
  const [connectionQuotas, setConnectionQuotas] = useState<ConnectionQuotas>({
    suit: { used: 0, limit: 5 },
    rank: { used: 0, limit: 4 },
    element: { used: 0, limit: 3 },
    meaning: { used: 0, limit: 2 },
  });
  
  // Selection states
  const [selectedCards, setSelectedCards] = useState<CardPosition[]>([]);
  const [connectionHistory, setConnectionHistory] = useState<ConnectionData[]>([]);
  
  // Trap mechanics
  const [heldCards, setHeldCards] = useState<HeldCard[]>([]);
  const [immuneCards, setImmuneCards] = useState<ImmuneCard[]>([]);
  
  // Daily reset countdown
  const [dailyReset, setDailyReset] = useState<string>('');
  
  // Board state (7x7 grid)
  // 0 = empty space, positive nums = minor arcana, negative nums = major arcana
  const [gameBoard, setGameBoard] = useState<number[][]>([
    // Row 1
    [11, 22, 33, 34, 35, 24, 13],
    // Row 2
    [41, 42, 43, 14, 15, 25, 44],
    // Row 3
    [12, 23, 31, 21, 32, 36, -1], // Magician in top-right quadrant
    // Row 4
    [21, 44, 45, -2, 46, 21, 31], // Tower in center
    // Row 5
    [-4, 26, 45, 13, 25, 42, 22], // Death in bottom-left
    // Row 6
    [43, 15, 36, 35, 43, 44, 45],
    // Row 7
    [24, 31, 41, 14, 43, 13, -3], // Lovers in bottom-right quadrant
  ]);
  
  // Major arcana goals and traps
  const majorArcanaInfo: Record<number, MajorArcanaInfo> = {
    // Positive values are goal cards (need to be connected)
    "-1": { 
      name: "The Magician", 
      type: "goal", 
      paired: -3,
      image: "/decks/riderwaite/magician.jpg"
    },
    "-3": { 
      name: "The Lovers", 
      type: "goal", 
      paired: -1,
      image: "/decks/riderwaite/lovers.jpg"
    },
    // Negative values are trap cards (should not be connected)
    "-2": { 
      name: "The Tower", 
      type: "trap", 
      reason: "destructive force",
      trapStrategy: "element", // Tower holds cards of same element as last connection
      image: "/decks/riderwaite/tower.jpg"
    },
    "-4": { 
      name: "Death", 
      type: "trap", 
      reason: "separation",
      trapStrategy: "suit", // Death holds cards of same suit as last connection
      image: "/decks/riderwaite/death.jpg"
    },
    // Other major arcana
    "-5": { 
      name: "The Star", 
      type: "neutral", 
      special: "wild card",
      image: "/decks/riderwaite/star.jpg"
    },
  };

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
  
  // Timer functionality
  useEffect(() => {
    let timerInterval: NodeJS.Timeout;
    
    if (gameState.started && !gameState.paused && !gameState.completed && !gameState.failed) {
      timerInterval = setInterval(() => {
        setGameState(prev => ({
          ...prev,
          elapsedTime: prev.elapsedTime + 1
        }));
      }, 1000);
    }
    
    return () => {
      if (timerInterval) clearInterval(timerInterval);
    };
  }, [gameState.started, gameState.paused, gameState.completed, gameState.failed]);
  
  // Format time as MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Card data mapping
  const getCardData = (cardId: number): Card | null => {
    if (cardId === 0) return null; // Empty space
    
    if (cardId < 0) {
      // Major Arcana
      const arcanaInfo = majorArcanaInfo[cardId];
      if (!arcanaInfo) return null;
      
      return {
        id: cardId,
        name: arcanaInfo.name,
        type: "major",
        image: arcanaInfo.image // Using the image path from majorArcanaInfo
      };
    } else {
      // Minor Arcana
      const suit = Math.floor(cardId / 10);
      const rank = cardId % 10;
      
      const suits = ["cups", "wands", "swords", "pents"];
      const elements = ["water", "fire", "air", "earth"];
      const ranks = ["ace", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "page", "knight", "queen", "king"];
      
      const suitName = suits[suit - 1] || "unknown";
      const rankName = ranks[rank - 1] || "unknown";
      
      return {
        id: cardId,
        suit: suitName,
        rank: rankName,
        element: elements[suit - 1] || "unknown",
        name: `${rankName} of ${suitName}`,
        type: "minor",
        image: `/decks/riderwaite/${suitName}${rank.toString().padStart(2, '0')}.jpg`
      };
    }
  };
  
  // Check if a card is currently held by a trap
  const isCardHeld = (row: number, col: number): boolean => {
    return heldCards.some(heldCard => 
      heldCard.position.row === row && heldCard.position.col === col
    );
  };
  
  // Get the trap that's holding a card
  const getHoldingTrap = (row: number, col: number): HeldCard | undefined => {
    return heldCards.find(heldCard => 
      heldCard.position.row === row && heldCard.position.col === col
    );
  };
  
  // Check if a card is immune to being held
  const isCardImmune = (row: number, col: number): boolean => {
    return immuneCards.some(immuneCard => 
      immuneCard.position.row === row && immuneCard.position.col === col
    );
  };
  
  // Get adjacent positions for a card
  const getAdjacentPositions = (row: number, col: number): {row: number, col: number}[] => {
    const positions: {row: number, col: number}[] = [];
    
    // Check all 8 adjacent positions
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        // Skip the center position
        if (dr === 0 && dc === 0) continue;
        
        const newRow = row + dr;
        const newCol = col + dc;
        
        // Check if position is within the board
        if (newRow >= 0 && newRow < gameBoard.length && 
            newCol >= 0 && newCol < gameBoard[0].length &&
            gameBoard[newRow][newCol] !== 0) { // Skip empty spaces
          positions.push({row: newRow, col: newCol});
        }
      }
    }
    
    return positions;
  };
  
  // Check if a connection could trigger a trap
  const connectionMatchesTrapStrategy = (
    trapId: number, 
    connectionType: ConnectionType, 
    card: Card
  ): boolean => {
    // Get the trap's strategy
    const trapInfo = majorArcanaInfo[trapId];
    if (!trapInfo || !trapInfo.trapStrategy) return false;
    
    // Check if the connection type matches the trap's strategy
    if (trapInfo.trapStrategy === 'element' && connectionType === 'element') {
      return true;
    }
    
    if (trapInfo.trapStrategy === 'suit' && connectionType === 'suit') {
      return true;
    }
    
    if (trapInfo.trapStrategy === 'rank' && connectionType === 'rank') {
      return true;
    }
    
    return false;
  };
  
  // Check for trap activation after a connection
  const checkForTrapActivation = (connectionType: ConnectionType, connectedCards: [Card, Card]): void => {
    // Skip for goal and trap connections
    if (connectionType === 'goal' || connectionType === 'trap' || connectionType === 'error') {
      return;
    }
    
    // Find trap cards on the board
    const trapPositions: {trapId: number, row: number, col: number}[] = [];
    gameBoard.forEach((row, rowIndex) => {
      row.forEach((cardId, colIndex) => {
        if (cardId === -2 || cardId === -4) { // Tower or Death
          trapPositions.push({trapId: cardId, row: rowIndex, col: colIndex});
        }
      });
    });
    
    // For each trap, check adjacent cards for matching attributes
    trapPositions.forEach(trap => {
      // Skip if the trap doesn't match the connection type
      const trapInfo = majorArcanaInfo[trap.trapId];
      if (!trapInfo || trapInfo.trapStrategy !== connectionType) return;
      
      const adjacentPositions = getAdjacentPositions(trap.row, trap.col);
      
      adjacentPositions.forEach(pos => {
        const cardId = gameBoard[pos.row][pos.col];
        if (cardId <= 0) return; // Skip empty spaces and major arcana
        
        const card = getCardData(cardId);
        if (!card) return;
        
        // Check if this card shares attributes with the connected cards based on connection type
        let shouldHold = false;
        
        if (connectionType === 'suit' && connectedCards[0].suit) {
          shouldHold = card.suit === connectedCards[0].suit;
        } else if (connectionType === 'rank' && connectedCards[0].rank) {
          shouldHold = card.rank === connectedCards[0].rank;
        } else if (connectionType === 'element' && connectedCards[0].element) {
          shouldHold = card.element === connectedCards[0].element;
        }
        
        if (shouldHold && 
            !isCardHeld(pos.row, pos.col) && 
            !isCardImmune(pos.row, pos.col)) {
          // Add to held cards
          setHeldCards(prev => [...prev, {
            cardId,
            position: pos,
            heldBy: trap.trapId,
            attribute: connectionType
          }]);
          
          // Add to connection history
          const trapName = trapInfo.name;
          const cardName = card.name;
          
          setConnectionHistory(prev => [...prev, {
            type: 'trap',
            message: `${trapName} has held ${cardName}!`,
            cards: [getCardData(trap.trapId)!, card]
          }]);
        }
      });
    });
  };
  
  // Check if a card can be liberated (freed from being held)
  const canLiberate = (heldCard: HeldCard): boolean => {
    // Check if there are at least two adjacent cards to the held card
    const adjacentPositions = getAdjacentPositions(heldCard.position.row, heldCard.position.col);
    
    // Count cards that are not held or immune
    let freeAdjacentCards = 0;
    adjacentPositions.forEach(pos => {
      if (!isCardHeld(pos.row, pos.col) && gameBoard[pos.row][pos.col] !== 0) {
        freeAdjacentCards++;
      }
    });
    
    // Need at least two adjacent free cards to liberate
    return freeAdjacentCards >= 2;
  };
  
  // Liberate a held card after connecting adjacent cards
  const tryLiberateCards = (pos1: {row: number, col: number}, pos2: {row: number, col: number}): void => {
    // Find all held cards adjacent to either of these positions
    const adjacentToPos1 = getAdjacentPositions(pos1.row, pos1.col);
    const adjacentToPos2 = getAdjacentPositions(pos2.row, pos2.col);
    
    // Combine adjacent positions
    const allAdjacent = [...adjacentToPos1];
    adjacentToPos2.forEach(pos => {
      if (!allAdjacent.some(p => p.row === pos.row && p.col === pos.col)) {
        allAdjacent.push(pos);
      }
    });
    
    // Check each adjacent position for held cards
    allAdjacent.forEach(pos => {
      const holdingTrap = getHoldingTrap(pos.row, pos.col);
      if (holdingTrap) {
        if (canLiberate(holdingTrap)) {
          // Liberate the card
          setHeldCards(prev => prev.filter(hc => 
            !(hc.position.row === pos.row && hc.position.col === pos.col)
          ));
          
          // Make the card immune to future holding
          setImmuneCards(prev => [...prev, {
            cardId: holdingTrap.cardId,
            position: holdingTrap.position
          }]);
          
          // Add to connection history
          const cardData = getCardData(holdingTrap.cardId);
          if (!cardData) return;
          
          setConnectionHistory(prev => [...prev, {
            type: 'meaning',
            message: `${cardData.name} has been liberated!`,
            cards: [cardData, cardData] // Same card twice as placeholder
          }]);
        }
      }
    });
  };
  
  // Check if two cards can be connected
  const canConnect = (card1: Card, card2: Card): { valid: boolean; type?: ConnectionType; message?: string } => {
    if (!card1 || !card2) return { valid: false };
    
    // Check if either card is held
    const isCard1Held = selectedCards.length > 0 && isCardHeld(selectedCards[0].row, selectedCards[0].col);
    const isCard2Held = selectedCards.length > 0 && isCardHeld(
      selectedCards.length > 1 ? selectedCards[1].row : 0, 
      selectedCards.length > 1 ? selectedCards[1].col : 0
    );
    
    if (isCard1Held || isCard2Held) {
      return { valid: false, message: "Cannot connect held cards" };
    }
    
    // If both are major arcana, check special rules
    if (card1.type === "major" && card2.type === "major") {
      // Goal connection
      if ((card1.id === -1 && card2.id === -3) || (card1.id === -3 && card2.id === -1)) {
        return { valid: true, type: "goal", message: "Connection complete! The Magician and The Lovers unite." };
      }
      
      // Trap connections
      if (card1.id === -2 || card2.id === -2) {
        return { valid: true, type: "trap", message: "The Tower has destroyed your progress!" };
      }
      
      if (card1.id === -4 || card2.id === -4) {
        return { valid: true, type: "trap", message: "Death has separated your connection." };
      }
      
      return { valid: false };
    }
    
    // If one is The Star (wild card)
    if (card1.id === -5 || card2.id === -5) {
      return { valid: true, type: "meaning", message: "The Star connects to all." };
    }
    
    // Minor Arcana connections
    if (card1.type === "minor" && card2.type === "minor") {
      // Same suit
      if (card1.suit === card2.suit && connectionQuotas.suit.used < connectionQuotas.suit.limit) {
        return { valid: true, type: "suit", message: `Suit match: ${card1.suit}` };
      }
      
      // Same rank
      if (card1.rank === card2.rank && connectionQuotas.rank.used < connectionQuotas.rank.limit) {
        return { valid: true, type: "rank", message: `Rank match: ${card1.rank}` };
      }
      
      // Same element
      if (card1.element === card2.element && connectionQuotas.element.used < connectionQuotas.element.limit) {
        return { valid: true, type: "element", message: `Element match: ${card1.element}` };
      }
    }
    
    // Minor to Major connections (meaning-based, simplified for prototype)
    if ((card1.type === "minor" && card2.type === "major") || (card1.type === "major" && card2.type === "minor")) {
      if (connectionQuotas.meaning.used < connectionQuotas.meaning.limit) {
        return { valid: true, type: "meaning", message: "Symbolic connection found." };
      }
    }
    
    return { valid: false };
  };
  
  // Check if there's a valid path between two card positions
  const hasValidPath = (pos1: [number, number], pos2: [number, number]): boolean => {
    // For prototype: simplified to allow only straight-line connections (horizontal, vertical, diagonal)
    const [row1, col1] = pos1;
    const [row2, col2] = pos2;
    
    // Check if it's a straight line
    const rowDiff = Math.abs(row1 - row2);
    const colDiff = Math.abs(col1 - col2);
    
    // Must be in straight line (same row, same column, or diagonal)
    if ((rowDiff === 0 && colDiff > 0) || // Horizontal
        (colDiff === 0 && rowDiff > 0) || // Vertical
        (rowDiff === colDiff && rowDiff > 0)) { // Diagonal
      
      // Check for obstacles in the path
      const rowStep = row1 === row2 ? 0 : (row2 > row1 ? 1 : -1);
      const colStep = col1 === col2 ? 0 : (col2 > col1 ? 1 : -1);
      
      let currentRow = row1 + rowStep;
      let currentCol = col1 + colStep;
      
      while (currentRow !== row2 || currentCol !== col2) {
        if (gameBoard[currentRow][currentCol] !== 0) {
          return false; // Obstacle in path
        }
        currentRow += rowStep;
        currentCol += colStep;
      }
      
      return true; // Clear path
    }
    
    return false; // Not a straight line
  };
  
  // Handle card selection
  const handleCardSelect = (row: number, col: number): void => {
    if (gameState.paused || gameState.completed || gameState.failed) return;
    
    const cardId = gameBoard[row][col];
    if (cardId === 0) return; // Empty space
    
    // Start game on first selection
    if (!gameState.started) {
      setGameState({
        ...gameState,
        started: true,
        startTime: new Date()
      });
    }
    
    // Check if the card is being held
    if (isCardHeld(row, col)) {
      // Show info about the held card
      const holdingTrap = getHoldingTrap(row, col);
      if (holdingTrap) {
        const trapName = majorArcanaInfo[holdingTrap.heldBy]?.name || "Trap";
        const cardData = getCardData(holdingTrap.cardId);
        
        if (cardData) {
          setConnectionHistory([
            ...connectionHistory,
            {
              type: 'error',
              message: `${cardData.name} is being held by ${trapName}. Connect adjacent cards to liberate it.`,
              cards: [cardData, cardData] // Same card twice as placeholder
            }
          ]);
        }
      }
      return;
    }
    
    // If no card is selected yet
    if (selectedCards.length === 0) {
      setSelectedCards([{ row, col, card: getCardData(cardId)! }]);
      return;
    }
    
    // If selecting the same card, deselect it
    const firstSelected = selectedCards[0];
    if (firstSelected.row === row && firstSelected.col === col) {
      setSelectedCards([]);
      return;
    }
    
    // If selecting a second card
    const firstCard = firstSelected.card;
    const secondCard = getCardData(cardId)!;
    
    // Check if they can connect
    const connection = canConnect(firstCard, secondCard);
    
    if (connection.valid && connection.type) {
      // Check if there's a valid path
      if (hasValidPath([firstSelected.row, firstSelected.col], [row, col])) {
        // Process the connection
        processConnection(firstSelected, { row, col, card: secondCard }, {
          type: connection.type,
          message: connection.message || "",
          cards: [firstCard, secondCard]
        });
      } else {
        // No valid path
        setSelectedCards([{ row, col, card: secondCard }]); // Switch selection to new card
      }
    } else {
      // Not a valid connection
      setSelectedCards([{ row, col, card: secondCard }]); // Switch selection to new card
    }
  };
  
  // Process a successful connection
  const processConnection = (card1Pos: CardPosition, card2Pos: CardPosition, connectionInfo: ConnectionData): void => {
    // Check for win/lose conditions
    if (connectionInfo.type === "goal") {
      // Player completed the goal
      setGameState({
        ...gameState,
        completed: true,
        endTime: new Date()
      });
      
      // Update board - remove connected cards
      const newBoard = [...gameBoard];
      newBoard[card1Pos.row][card1Pos.col] = 0;
      newBoard[card2Pos.row][card2Pos.col] = 0;
      setGameBoard(newBoard);
      
      // Add to history
      setConnectionHistory([
        ...connectionHistory,
        connectionInfo
      ]);
      
      setSelectedCards([]); // Clear selection
      return;
    }
    
    if (connectionInfo.type === "trap") {
      // Player triggered a trap
      setGameState({
        ...gameState,
        failed: true,
        endTime: new Date()
      });
      
      // Add to history
      setConnectionHistory([
        ...connectionHistory,
        connectionInfo
      ]);
      
      setSelectedCards([]); // Clear selection
      return;
    }
    
    // Regular connection
    // Update quotas - only for the connection types that have quotas
    if (connectionInfo.type === "suit" || connectionInfo.type === "rank" || 
        connectionInfo.type === "element" || connectionInfo.type === "meaning") {
      setConnectionQuotas({
        ...connectionQuotas,
        [connectionInfo.type as keyof ConnectionQuotas]: {
          ...connectionQuotas[connectionInfo.type as keyof ConnectionQuotas],
          used: connectionQuotas[connectionInfo.type as keyof ConnectionQuotas].used + 1
        }
      });
    }
    
    // Update board - remove connected cards
    const newBoard = [...gameBoard];
    newBoard[card1Pos.row][card1Pos.col] = 0;
    newBoard[card2Pos.row][card2Pos.col] = 0;
    setGameBoard(newBoard);
    
    // Add to history
    setConnectionHistory([
      ...connectionHistory,
      connectionInfo
    ]);
    
    // Increment total connections
    setGameState({
      ...gameState,
      totalConnections: gameState.totalConnections + 1
    });
    
    // Check for trap activation with the connected cards
    checkForTrapActivation(connectionInfo.type, connectionInfo.cards);
    
    // Try to liberate held cards adjacent to the connection
    tryLiberateCards(
      { row: card1Pos.row, col: card1Pos.col },
      { row: card2Pos.row, col: card2Pos.col }
    );
    
    setSelectedCards([]); // Clear selection
    
    // Check if no more valid moves
    checkForDeadlock();
  };
  
  // Check if there are no more valid moves
  const checkForDeadlock = (): void => {
    // Simplified check: see if goal cards are still on the board
    let hasMagician = false;
    let hasLovers = false;
    
    for (let row = 0; row < gameBoard.length; row++) {
      for (let col = 0; col < gameBoard[row].length; col++) {
        if (gameBoard[row][col] === -1) hasMagician = true;
        if (gameBoard[row][col] === -3) hasLovers = true;
      }
    }
    
    // If one goal card was removed but not the other, it's a deadlock
    if ((hasMagician && !hasLovers) || (!hasMagician && hasLovers)) {
      setGameState({
        ...gameState,
        failed: true,
        endTime: new Date()
      });
      
      setConnectionHistory([
        ...connectionHistory,
        {
          type: "error",
          message: "Deadlock: The goal cards can no longer be connected.",
          cards: [
            { id: -1, name: "The Magician", type: "major", image: majorArcanaInfo[-1].image },
            { id: -3, name: "The Lovers", type: "major", image: majorArcanaInfo[-3].image }
          ]
        }
      ]);
    }
  };
  
  // Restart the game
  const handleRestart = (): void => {
    // Keep the timer running but reset the board
    window.location.reload(); // For prototype simplicity
  };
  
  // Toggle pause state
  const handlePause = (): void => {
    setGameState({
      ...gameState,
      paused: !gameState.paused
    });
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
    
    return `Tarot Connections ${dateStr}
${gameState.completed ? '✅ Victory!' : '❌ Failed!'}
⏱️ Time: ${minutes}m ${seconds}s
🔮 Connections: ${gameState.totalConnections}
🧠 Cards liberated: ${immuneCards.length}
https://example.com/games/connections`;
  };

  return (
    <div className="connections-container">
      <header className="connections-header">
        <h1>Tarot Connections</h1>
        <div className="connections-controls">
          <div className="timer">Time: {formatTime(gameState.elapsedTime)}</div>
          <button
            className="control-btn pause-btn"
            onClick={handlePause}
          >
            {gameState.paused ? "Resume" : "Pause"}
          </button>
          <button
            className="control-btn restart-btn"
            onClick={handleRestart}
          >
            Restart
          </button>
        </div>
      </header>
      
      <div className="daily-info">
        <span>Next puzzle in: {dailyReset}</span>
      </div>
      
      <div className="game-content">
        <div className="game-panels">
          <ScorePanel
            connectionQuotas={connectionQuotas}
            totalConnections={gameState.totalConnections}
            cardsLiberated={immuneCards.length}
          />
          
          <GameInfoPanel />
        </div>
        
        <GameBoard
          board={gameBoard}
          selectedCards={selectedCards}
          getCardData={getCardData}
          majorArcanaInfo={majorArcanaInfo}
          onCardSelect={handleCardSelect}
          heldCards={heldCards}
          immuneCards={immuneCards}
        />
        
        <ConnectionHistory
          connections={connectionHistory}
        />
      </div>
      
      {(gameState.completed || gameState.failed) && (
        <EndGameModal
          completed={gameState.completed}
          totalConnections={gameState.totalConnections}
          elapsedTime={gameState.elapsedTime}
          shareText={generateShareText()}
          onRestart={handleRestart}
          cardsLiberated={immuneCards.length}
        />
      )}
      
      {gameState.paused && (
        <div className="pause-overlay">
          <div className="pause-modal">
            <h2>Game Paused</h2>
            <button
              className="resume-btn"
              onClick={handlePause}
            >
              Resume Game
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
