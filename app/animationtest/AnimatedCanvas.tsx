import React from 'react';
import { CardAnimation } from '../components/readingcomponents/animationStep';
import MovingCard from './MovingCard';
import GridOverlay from './GridOverlay';

interface AnimatedCanvasProps {
  animationData: CardAnimation[];
  dimensions: { width: number, height: number };
  scaleFactor: number;
}

const AnimatedCanvas: React.FC<AnimatedCanvasProps> = ({ animationData, dimensions, scaleFactor }) => {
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
          scaleFactor={scaleFactor} 
          animationComplete={() => {}}
        />
      ))}
      <GridOverlay dimensions={dimensions} />
    </div>
  );
};

export default AnimatedCanvas;
