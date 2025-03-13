import React from 'react';
import { ConnectionData } from './TarotConnectionsGame';

export interface ConnectionHistoryProps {
  connections: ConnectionData[];
}

export default function ConnectionHistory({
  connections
}: ConnectionHistoryProps): JSX.Element {
  return (
    <div className="connection-history">
      <h2>Connection History</h2>
      <div className="history-list">
        {connections.length === 0 ? (
          <div className="no-connections">No connections made yet</div>
        ) : (
          <ul>
            {connections.map((connection, index) => (
              <li 
                key={index} 
                className={`connection-item connection-${connection.type}`}
              >
                <div className="connection-message">{connection.message}</div>
                <div className="connection-cards">
                  {connection.cards[0].name} {connection.cards[0].id !== connection.cards[1].id ? '↔' : ''} {connection.cards[0].id !== connection.cards[1].id ? connection.cards[1].name : ''}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}