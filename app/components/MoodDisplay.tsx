import React from 'react';

interface MoodDisplayProps {
  userMood: string;
  globalMood: string;
}

const MoodDisplay: React.FC<MoodDisplayProps> = ({ userMood, globalMood }) => {
  return (
    <div className="mood-controls">
      <p>Your Mood: {userMood}</p>
      <p>Global Mood: {globalMood}</p>
    </div>
  );
};

export default MoodDisplay;
