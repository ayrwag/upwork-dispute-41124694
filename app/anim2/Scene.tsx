// app/anim2/Scene.tsx
'use client';

import React, { useRef, useEffect, useState } from 'react';
import CardPosition from './CardPosition';
import styles from './Scene.module.css';
import { AnimationData } from './AnimationData';

interface SceneProps {
  animations: AnimationData[];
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
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [headerHeight, footerHeight]);

  const handleAnimationComplete = (index: number) => {
    console.log(`Animation complete for card ${index}`);
    setAnimationStatus((prevStatus) => {
      const newStatus = [...prevStatus];
      newStatus[index] = true;
      return newStatus;
    });
  };

  useEffect(() => {
    console.log('Animations changed.');
  }, [animations]);
  
  useEffect(() => {
    if (animationStatus.every((status) => status)) {
      console.log('All animations complete!');
      onAnimationsComplete();
    }
  }, [animationStatus, onAnimationsComplete]);

  if (isLoading) {
    return null;
  }

  return (
    <div
      ref={contentRef}
      className={styles.contentContainer}
      style={{
        top: headerHeight,
        width: `${dimensions.width}px`,
        height: `${dimensions.height}px`,
      }}
    >
      <div className={styles.testAnimation}>
        {animations.map((animation, index) => (
          <CardPosition 
            key={index}
            name={`Card ${index}`}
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
    </div>
  );
};

export default Scene;
