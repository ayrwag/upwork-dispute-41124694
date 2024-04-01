// ReadingTable.tsx
import React, { ReactNode } from 'react';

type ReadingTableProps = {
  children: ReactNode;
};

const ReadingTableComponent: React.FC<ReadingTableProps> = ({ children }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', position: 'relative', height: '100vh' }}>
      <div 
        style={{ 
          position: 'relative', 
          top: 10,
          width: '95vw', 
          height: '90vh', 
          border: '2px solid black', 
          overflow: 'hidden', 
          transform: 'scale(1)',
          backgroundImage: 'url(/readingcanvas.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default ReadingTableComponent;
