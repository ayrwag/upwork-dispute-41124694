// app/games/tarotpuzzle/ShareModal.tsx
import React, { useState, useEffect } from 'react';

interface ShareModalProps {
  shareText: string;
  moves: number;
  timeElapsed: number;
  onClose: () => void;
}

export default function ShareModal({ 
  shareText, 
  moves, 
  timeElapsed, 
  onClose 
}: ShareModalProps): JSX.Element {
  const [copied, setCopied] = useState<boolean>(false);
  const [showConfetti, setShowConfetti] = useState<boolean>(true);
  
  // Format time elapsed
  const formatTimeElapsed = (): string => {
    const totalSeconds = Math.floor(timeElapsed / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}m ${seconds}s`;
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
  
  // Hide confetti after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div className="modal-overlay">
      {showConfetti && (
        <div className="confetti-container">
          {[...Array(30)].map((_, i) => (
            <div 
              key={i} 
              className="confetti-piece" 
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                backgroundColor: `hsl(${Math.random() * 360}, 80%, 60%)`
              }}
            />
          ))}
        </div>
      )}
      
      <div className="modal-content share-modal">
        <button className="close-modal-btn" onClick={onClose}>×</button>
        
        <div className="victory-icon">🎯</div>
        <h2>Puzzle Complete!</h2>
        
        <div className="completion-stats">
          <div className="stat-item">
            <span className="stat-label">Time:</span>
            <span className="stat-value">{formatTimeElapsed()}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Moves:</span>
            <span className="stat-value">{moves}</span>
          </div>
        </div>
        
        <div className="share-results">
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
        
        <div className="social-share-btns">
          <button className="twitter-share-btn">
            <svg className="twitter-icon" viewBox="0 0 24 24" width="24" height="24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
            Share to Twitter
          </button>
        </div>
        
        <p className="next-game-note">
          Return tomorrow for a new puzzle with a different Tarot influence!
        </p>
      </div>
    </div>
  );
}
