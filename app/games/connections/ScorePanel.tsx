import React from 'react';
import { ConnectionQuotas } from './TarotConnectionsGame';

export interface ScorePanelProps {
  connectionQuotas: ConnectionQuotas;
  totalConnections: number;
  cardsLiberated?: number; // Make this optional to maintain compatibility
}

export default function ScorePanel({
  connectionQuotas,
  totalConnections,
  cardsLiberated = 0 // Provide a default value
}: ScorePanelProps): JSX.Element {
  return (
    <div className="score-panel">
      <h2>Connection Quotas</h2>
      <div className="quotas-grid">
        {Object.entries(connectionQuotas).map(([type, quota]) => (
          <div key={type} className={`quota-item quota-${type}`}>
            <div className="quota-label">{type.charAt(0).toUpperCase() + type.slice(1)}</div>
            <div className="quota-value">
              {quota.used}/{quota.limit}
            </div>
            <div className="quota-bar">
              <div 
                className="quota-progress"
                style={{ width: `${(quota.used / quota.limit) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="game-stats">
        <div className="stat-item">
          <span className="stat-label">Total Connections:</span>
          <span className="stat-value">{totalConnections}</span>
        </div>
        
        {cardsLiberated > 0 && (
          <div className="stat-item">
            <span className="stat-label">Cards Liberated:</span>
            <span className="stat-value">{cardsLiberated}</span>
          </div>
        )}
      </div>
    </div>
  );
}