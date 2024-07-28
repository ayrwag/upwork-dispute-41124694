'use client';

import React, { useRef, useEffect, useState } from 'react';
import CardPosition from './CardPosition';
import { CardAnimation } from '../components/readingcomponents/animationStep';
import GridOverlay from '../animationtest/GridOverlay';
import styles from './Scene.module.css';

interface SceneProps {
  animations: CardAnimation[];
  headerHeight: number;
  footerHeight: number;
  onAnimationsComplete: () => void;
}

const Scene: React.FC<SceneProps> = ({ animations, headerHeight, footerHeight, onAnimationsComplete }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [animationStatus, setAnimationStatus] = useState<boolean[]>(new Array(animations.length).fill(false));

  useEffect(() => {
    console.log('Setting isLoading to false');
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const baseWidth = 1920;
      const baseHeight = 1080;
      const availableHeight = window.innerHeight - headerHeight - footerHeight;
      const scaleFactor = Math.min(window.innerWidth / baseWidth, availableHeight / baseHeight);
      const canvasWidth = baseWidth * scaleFactor;
      const canvasHeight = baseHeight * scaleFactor;
      setDimensions({ width: canvasWidth, height: canvasHeight });
      console.log('Resized dimensions:', { width: canvasWidth, height: canvasHeight });
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [headerHeight, footerHeight]);

  const handleAnimationComplete = (index: number) => {
    console.log(`Animation complete for card ${index}`);
    setAnimationStatus(prevStatus => {
      const newStatus = [...prevStatus];
      newStatus[index] = true;
      return newStatus;
    });
  };

  useEffect(() => {
    const onAllAnimationsComplete = () => {
      console.log('All animations complete!');
      onAnimationsComplete();
    };

    if (animationStatus.every(status => status)) {
      console.log('All animations complete!');
      onAllAnimationsComplete();
    }
  }, [animationStatus, onAnimationsComplete]);

  if (isLoading) {
    console.log('Loading...');
    return null;
  }

  return (
    <div
      ref={contentRef}
      className={styles.contentContainer}
      style={{
        top: headerHeight,
        width: `${dimensions.width}px`,
        height: `${dimensions.height}px`
      }}
    >
      <div className={styles.testAnimation}>
        {animations.map((animation, index) => (
          <CardPosition 
            key={index}
            cardId={'c' + index}
            frontSource='/test/image1.jpg'
            backSource='/test/image2.png'
            frontAlt=''
            backAlt=''
            title=''
            animation={animation}
            dimensions={dimensions}
            onAnimationComplete={() => handleAnimationComplete(index)}
          />
        ))}
      </div>
      <GridOverlay dimensions={dimensions} />
    </div>
  );
};

export default Scene;
