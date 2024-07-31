import React from 'react';

const GridOverlay: React.FC<{ dimensions: { width: number, height: number } }> = ({ dimensions }) => {
  const horizontalLines = Array.from({ length: 11 }, (_, i) => i * 10);
  const verticalLines = Array.from({ length: 11 }, (_, i) => i * 10);

  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
      {horizontalLines.map((percentage, index) => (
        <div key={`h-${index}`} style={{
          position: 'absolute',
          left: `${percentage}%`,
          top: 0,
          width: '1px',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.1)'
        }} />
      ))}
      {verticalLines.map((percentage, index) => (
        <div key={`v-${index}`} style={{
          position: 'absolute',
          left: 0,
          top: `${percentage}%`,
          width: '100%',
          height: '1px',
          backgroundColor: 'rgba(0, 0, 0, 0.1)'
        }} />
      ))}
      {horizontalLines.slice(1, -1).map((hPercentage, i) => (
        verticalLines.slice(1, -1).map((vPercentage, j) => (
          <div key={`sq-${i}-${j}`} style={{
            position: 'absolute',
            left: `${hPercentage}%`,
            top: `${vPercentage}%`,
            width: '5px',
            height: '5px',
            backgroundColor: 'red',
            transform: 'translate(-50%, -50%)'
          }} />
        ))
      ))}
    </div>
  );
};

export default GridOverlay;
