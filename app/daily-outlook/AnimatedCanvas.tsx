import React, { useEffect } from 'react';
import AnimatedCard from '../components/readingcomponents/AnimatedCard';
import AnimationStep, { Appearance } from '../components/readingcomponents/animationStep';
import styles from './AnimatedCanvas.module.css';

interface AnimatedCanvasProps {
  animationData: { startingAppearance: Appearance, animationSteps: AnimationStep[] }[];
  canvasSize: { width: number, height: number };
}

const AnimatedCanvas: React.FC<AnimatedCanvasProps> = ({ animationData, canvasSize }) => {
  const getAnimatedCard = (index: number, startingAppearance: Appearance, animationSteps: AnimationStep[]): JSX.Element => {
    return (
      <AnimatedCard
        key={index}
        cardId={`animated-card-${index}`}
        frontSource="/decks/riderwaite/emperor.jpg"
        backSource="/decks/riderwaite/cardback.png"
        alt="Tarot Card"
        startingAppearance={startingAppearance}
        animationSteps={animationSteps}
        animationComplete={() => console.log('Animation complete')}
      />
    );
  };

  useEffect(() => {
    console.log('Canvas size:', canvasSize);
    animationData.forEach(({ startingAppearance, animationSteps }, index) => {
      console.log(`Rendering AnimatedCard ${index}: startingAppearance:`, startingAppearance, 'animationSteps:', animationSteps);
    });
  }, [canvasSize, animationData]);

  return (
    <div className={styles.canvas} style={{ width: '100%', height: '100%' }}>
      {animationData.map(({ startingAppearance, animationSteps }, index) => (
        <div key={`d${index}`} style={{position: 'relative'}}>
          {getAnimatedCard(index, startingAppearance, animationSteps)}
        </div>
      ))}
    </div>
  );
};

export default AnimatedCanvas;
