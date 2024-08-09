// app/anim2/Scene.tsx
'use client';

import React, { useRef, useEffect, useState } from 'react';
import CardPosition from './CardPosition';
import styles from './Scene.module.css';
import { NewCardDetail } from '@/app/types/animationData';
import PlaceholdersRendererComponent from './PlaceholdersRendererComponent';
import { Layout } from '@/app/types';

interface SceneProps {
  layout: Layout;
  cardAnimations: NewCardDetail[];
  headerHeight: number;
  footerHeight: number;
  backSrc: string;
  stageIndex: number;
  onAnimationsComplete: () => void;
}

const Scene: React.FC<SceneProps> = ({ layout, cardAnimations, headerHeight, footerHeight, backSrc, stageIndex, onAnimationsComplete }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [animationStatus, setAnimationStatus] = useState<boolean[]>([]);
  const [animations, setAnimations] = useState<NewCardDetail[] | null>(null);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (cardAnimations) {
      setAnimations(cardAnimations);
      setAnimationStatus(cardAnimations.map(animation => !animation.flag));
    }
  }, [cardAnimations]);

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
    if (animationStatus.every((status) => status)) {
      console.log('Scene reports all animations complete.');
      onAnimationsComplete();
    }
  }, [animationStatus, onAnimationsComplete]);

  if (isLoading || !animations) {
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
            frontSource={animation.source}
            backSource={backSrc}
            frontAlt=''
            backAlt=''
            title=''
            animation={animation}
            dimensions={dimensions}
            onAnimationComplete={() => handleAnimationComplete(index)}
          />
        ))}
      </div>
      <PlaceholdersRendererComponent 
        placeholders={layout.Placeholders}
        stagePlaceholders={layout.Stages[stageIndex]?.StagePlaceholders}
        width={dimensions.width} 
        height={dimensions.height} 
        deckBackImage={backSrc} />
    </div>
  );
};

export default Scene;
