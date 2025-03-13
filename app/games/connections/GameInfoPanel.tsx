import React from 'react';
import { MajorArcanaInfo } from './TarotConnectionsGame';

export interface GameInfoPanelProps {
  majorArcanaInfo?: Record<number, MajorArcanaInfo>; // Make this optional
}

export default function GameInfoPanel({ majorArcanaInfo }: GameInfoPanelProps = {}): JSX.Element {
  return (
    <div className="game-info-panel">
      <h2>Today&apos;s Challenge</h2>
      <div className="challenge-description">
        <p>
          Connect <span className="highlight">The Magician</span> with <span className="highlight">The Lovers</span> 
          while avoiding <span className="danger">The Tower</span> and <span className="danger">Death</span>.
        </p>
        <p>Make careful use of your limited connection types to clear a path.</p>
      </div>
      
      <div className="connection-rules">
        <h3>Connection Rules</h3>
        <ul>
          <li><span className="rule-type suit">Suit</span>: Connect cards of the same suit (5 allowed)</li>
          <li><span className="rule-type rank">Rank</span>: Connect cards of the same rank (4 allowed)</li>
          <li><span className="rule-type element">Element</span>: Connect cards of the same element (3 allowed)</li>
          <li><span className="rule-type meaning">Meaning</span>: Connect cards with symbolic relationships (2 allowed)</li>
        </ul>
      </div>
      
      <div className="trap-mechanics">
        <h3>Trap Mechanics</h3>
        <ul>
          <li>
            <span className="trap-type tower">The Tower</span>: Holds cards with the same element as your last connection
          </li>
          <li>
            <span className="trap-type death">Death</span>: Holds cards with the same suit as your last connection
          </li>
        </ul>
      </div>
      
      <div className="liberation-rules">
        <h3>Liberation</h3>
        <p>To free a held card, connect two other cards adjacent to it.</p>
        <p>Liberated cards are immune from being held again.</p>
      </div>
      
      <div className="game-tips">
        <h3>Tips</h3>
        <ul>
          <li>Cards can only connect in straight lines (horizontal, vertical, diagonal)</li>
          <li>You cannot connect through other cards</li>
          <li>Plan carefully to avoid traps holding key cards</li>
          <li>Liberate cards strategically to clear your path</li>
        </ul>
      </div>
      
      <div className="tarot-elements">
        <h3>Tarot Elements</h3>
        <ul>
          <li><span className="element-type water">Water</span>: Cups - Emotions, relationships, intuition</li>
          <li><span className="element-type fire">Fire</span>: Wands - Passion, energy, creativity</li>
          <li><span className="element-type air">Air</span>: Swords - Intellect, decisions, truth</li>
          <li><span className="element-type earth">Earth</span>: Pentacles - Material world, resources, body</li>
        </ul>
      </div>
    </div>
  );
}