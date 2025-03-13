// app/games/tarotpuzzle/ScorePanel.tsx
import React, { useState, useEffect } from 'react';
import { SpecialEffect } from './TarotPuzzleGame';

interface ScorePanelProps {
  moves: number;
  matches: number;
  totalPairs: number;
  specialEffect: SpecialEffect;
  startTime: Date | null;
  endTime: Date | null;
}

export default function ScorePanel({ 
  moves,
  matches,
  totalPairs,
  specialEffect,
  startTime,
  endTime
}: ScorePanelProps): JSX.Element {
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  
  // Effect labels for UI display
  const effectLabels: Record<string, string> = {
    'wild': 'Wild Match',
    'reveal': 'Initial Insight',
    'shuffle': 'Lunar Shuffle',
    'hint': 'Solar Guidance',
    'chaos': 'Tower Disruption',
    'rebirth': 'Second Chance',
    'null': 'Standard Game'
  };

  // Update the timer
  useEffect(() => {
    let timerInterval: NodeJS.Timeout | undefined;
    
    if (startTime && !endTime) {
      timerInterval = setInterval(() => {
        const now = new Date();
        const elapsed = Math.floor((now.getTime() - startTime.getTime()) / 1000);
        setElapsedTime(elapsed);
      }, 1000);
    } else if (startTime && endTime) {
      // Game has ended, set final time
      const elapsed = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);
      setElapsedTime(elapsed);
    }
    
    return () => {
      if (timerInterval) clearInterval(timerInterval);
    };
  }, [startTime, endTime]);
  
  // Format time as MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="tarot-score-panel">
      <div className="score-item">
        <div className="score-label">Time</div>
        <div className="score-value">{formatTime(elapsedTime)}</div>
      </div>
      
      <div className="score-item">
        <div className="score-label">Moves</div>
        <div className="score-value">{moves}</div>
      </div>
      
      <div className="score-item">
        <div className="score-label">Matches</div>
        <div className="score-value">{matches}/{totalPairs}</div>
      </div>
      
      <div className="score-item special-effect">
        <div className="score-label">Today&apos;s Influence</div>
        <div className="score-value">
          {specialEffect ? effectLabels[specialEffect] : 'Standard Game'}
        </div>
      </div>
    </div>
  );
}
