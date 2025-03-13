import React, { useState } from 'react';

export interface EndGameModalProps {
  completed: boolean;
  totalConnections: number;
  elapsedTime: number;
  shareText: string;
  onRestart: () => void;
  cardsLiberated?: number; // Make this optional to maintain compatibility
}

export default function EndGameModal({
  completed,
  totalConnections,
  elapsedTime,
  shareText,
  onRestart,
  cardsLiberated = 0 // Provide a default value
}: EndGameModalProps): JSX.Element {
  const [copied, setCopied] = useState<boolean>(false);
  
  // Format time as MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };
  
  // Copy results to clipboard
  const copyToClipboard = (): void => {
    navigator.clipboard.writeText(shareText)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(err => {
        console.error('Failed to copy text: ', err);
      });
  };
  
  return (
    <div className="modal-overlay">
      <div className={`modal-content ${completed ? 'success-modal' : 'failure-modal'}`}>
        <h2>{completed ? 'Victory!' : 'Game Over'}</h2>
        
        <div className="result-message">
          {completed ? (
            <p>You successfully connected The Magician and The Lovers!</p>
          ) : (
            <p>Your connection was broken!</p>
          )}
        </div>
        
        <div className="stats-container">
          <div className="stat-item">
            <span className="stat-label">Time:</span>
            <span className="stat-value">{formatTime(elapsedTime)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Connections:</span>
            <span className="stat-value">{totalConnections}</span>
          </div>
          {cardsLiberated > 0 && (
            <div className="stat-item">
              <span className="stat-label">Liberated:</span>
              <span className="stat-value">{cardsLiberated}</span>
            </div>
          )}
        </div>
        
        <div className="share-container">
          <h3>Share your results</h3>
          <div className="share-text-preview">
            <pre>{shareText}</pre>
          </div>
          
          <button 
            className={`copy-btn ${copied ? 'copied' : ''}`}
            onClick={copyToClipboard}
          >
            {copied ? 'Copied!' : 'Copy Results'}
          </button>
        </div>
        
        <button
          className="restart-btn"
          onClick={onRestart}
        >
          {completed ? 'Play Again' : 'Try Again'}
        </button>
      </div>
    </div>
  );
}