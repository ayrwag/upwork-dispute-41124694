import React from 'react';

interface RecentReadingsProps {
  readings: string[];
  onNewReadingClick: () => void;
}

const RecentReadings: React.FC<RecentReadingsProps> = ({ readings, onNewReadingClick }) => {
  return (
    <div className="recent-readings">
      <h2>Recent Readings</h2>
      <ul>
        {readings.map((reading, index) => (
          <li key={index}>{reading}</li>
        ))}
      </ul>
      <button onClick={onNewReadingClick}>Create New Reading</button>
    </div>
  );
};

export default RecentReadings;
