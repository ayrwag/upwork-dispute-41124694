// app/games/tarotpuzzle/HowToPlayModal.tsx
import React from 'react';

interface HowToPlayModalProps {
  onClose: () => void;
}

export default function HowToPlayModal({ onClose }: HowToPlayModalProps): JSX.Element {
  return (
    <div className="modal-overlay">
      <div className="modal-content how-to-play-modal">
        <button className="close-modal-btn" onClick={onClose}>×</button>
        
        <h2>How to Play Arcana Pairs</h2>
        
        <div className="rules-section">
          <h3>Basic Rules</h3>
          <ul>
            <li>Flip cards to find matching pairs</li>
            <li>Each day features a unique set of 4 Tarot pairs (8 cards total)</li>
            <li>Complete the puzzle with as few moves as possible</li>
            <li>A new puzzle is available each day at midnight</li>
          </ul>
        </div>
        
        <div className="special-rules-section">
          <h3>Daily Tarot Influence</h3>
          <p>
            Each day&apos;s puzzle is influenced by a Major Arcana card, which 
            adds a special effect to the game:
          </p>
          
          <div className="special-effects-list">
            <div className="effect-item">
              <div className="effect-name">The Fool</div>
              <div className="effect-desc">Wild Card - The Fool can match with any card</div>
            </div>
            
            <div className="effect-item">
              <div className="effect-name">The Magician</div>
              <div className="effect-desc">Initial Insight - Briefly reveals one card at the start</div>
            </div>
            
            <div className="effect-item">
              <div className="effect-name">The Moon</div>
              <div className="effect-desc">Lunar Shuffle - Reshuffles unmatched cards after 3 matches</div>
            </div>
            
            <div className="effect-item">
              <div className="effect-name">The Sun</div>
              <div className="effect-desc">Solar Guidance - Provides a hint after 5 wrong attempts</div>
            </div>
            
            <div className="effect-item">
              <div className="effect-name">The Tower</div>
              <div className="effect-desc">Tower Disruption - Randomly flips a card after each match</div>
            </div>
            
            <div className="effect-item">
              <div className="effect-name">Death</div>
              <div className="effect-desc">Second Chance - Allows one rematch of a previously matched pair</div>
            </div>
            
            <div className="effect-item">
              <div className="effect-name">Other Major Arcana</div>
              <div className="effect-desc">Each Major Arcana has its own unique effect</div>
            </div>
          </div>
        </div>
        
        <div className="scoring-section">
          <h3>Scoring</h3>
          <p>
            Your score is determined by the number of moves and time taken to complete the puzzle.
            Fewer moves and faster completion times result in better scores.
          </p>
          <p>
            Share your results with friends to compare how you handled today&apos;s Tarot influence!
          </p>
        </div>
        
        <div className="tips-section">
          <h3>Tips</h3>
          <ul>
            <li>Pay attention to the daily special effect - it can help you develop a strategy</li>
            <li>Try to remember the positions of cards you&apos;ve already seen</li>
            <li>Some card combinations have natural affinities based on Tarot meanings</li>
            <li>The game is different every day - come back for a new challenge!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
