import React from 'react';
import AnimatedCard from '../components/readingcomponents/AnimatedCard';
import styles from './AnimatedCanvas.module.css';
import { CardAnimation } from '../components/readingcomponents/animationStep';
import { useScalingContext } from '../components/ScalingContext';

interface AnimatedCanvasProps {
  animationData: CardAnimation[];
}

const AnimatedCanvas: React.FC<AnimatedCanvasProps> = ({ animationData }) => {
  const { scaledWidth, scaledHeight } = useScalingContext();

  return (
    <div className={styles.animatedCanvas}>
      {animationData.map((card, index) => (
        <div key={index}>
          <AnimatedCard
            key={index}
            cardId={`card-${index}`}
            frontSource='/decks/riderwaite/pents05.jpg'
            backSource='/decks/riderwaite/cardback.png'
            alt='Card'
            title='Card Title'
            cardAnimation={card}
            animationComplete={() => console.log(`Animation complete for card ${index}`)}
          />
        </div>
      ))}
    </div>
  );
};

export default AnimatedCanvas;
