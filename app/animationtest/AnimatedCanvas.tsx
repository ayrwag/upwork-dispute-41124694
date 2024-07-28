import React, { useState, useEffect } from 'react';
import { CardAnimation } from '../components/readingcomponents/animationStep';
import MovingCard from './MovingCard';
import GridOverlay from './GridOverlay';
import RotatingImage from './RotatingImage'; // Import the new component
import TestCard from './TestCard';

interface AnimatedCanvasProps {
  animationData: CardAnimation[];
  dimensions: { width: number, height: number };
  onAllAnimationsComplete: () => void;
}

const AnimatedCanvas: React.FC<AnimatedCanvasProps> = ({ animationData, dimensions, onAllAnimationsComplete }) => {
  const [animationStatus, setAnimationStatus] = useState<boolean[]>(new Array(animationData.length).fill(false));

  const handleAnimationComplete = (index: number) => {
    console.log(`Animation complete for card ${index}`);
    setAnimationStatus(prevStatus => {
      const newStatus = [...prevStatus];
      newStatus[index] = true;
      return newStatus;
    });
  };

  useEffect(() => {
    if (animationStatus.every(status => status)) {
      console.log('All animations complete!');
      onAllAnimationsComplete();
    }
  }, [animationStatus, onAllAnimationsComplete]);



  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {animationData.map((animation, index) => (
        <MovingCard 
          key={index}
          cardId={'c' + index} 
          frontSource='/test/image1.jpg' 
          backSource='/test/image2.png' 
          alt=''
          title=''
          animation={animation} 
          dimensions={dimensions} 
          animationComplete={() => handleAnimationComplete(index)}
        />
      ))}
      <GridOverlay dimensions={dimensions} />
    </div>
  );
};

export default AnimatedCanvas;
