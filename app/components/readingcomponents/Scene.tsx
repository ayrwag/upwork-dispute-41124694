// app/anim2/Scene.tsx
'use client';

import React, { useRef, useEffect, useState } from 'react';
import CardPosition from './CardPosition';
import styles from './Scene.module.css';
import { NewCardDetail } from '@/app/types/animationData';
import PlaceholdersRendererComponent from './PlaceholdersRendererComponent';
import { Layout } from '@/app/types';

const PARENT_ELEMENT_NAME = 'canvasContent';

interface SceneProps {
  layout: Layout;
  cardAnimations: NewCardDetail[];
  backSrc: string;
  stageIndex: number;
  onAnimationsComplete: () => void;
}

const Scene: React.FC<SceneProps> = ({ layout, cardAnimations, backSrc, stageIndex, onAnimationsComplete }) => {
  const sceneRef = useRef<HTMLDivElement>(null);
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

  const updateSceneDimensions = () => {
    const parentElement = document.getElementById(PARENT_ELEMENT_NAME);    
    if (parentElement) {
      const rect = parentElement.getBoundingClientRect();
      const baseWidth = 1920;
      const baseHeight = 1080;
      const aspectHeight = (baseHeight / baseWidth) * rect.width;
      if (aspectHeight <= rect.height) {
        setDimensions({width: rect.width, height: aspectHeight});
      } else {
        const scaleFactor = rect.height / baseHeight;
        setDimensions({width: baseWidth * scaleFactor, height: rect.height});
      }
    }
  };

  const debouncedUpdate = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const parentElement = document.getElementById(PARENT_ELEMENT_NAME);
    const resizeObserver = new ResizeObserver(() => {
      if (debouncedUpdate.current) {
        clearTimeout(debouncedUpdate.current);
      }

      debouncedUpdate.current = setTimeout(() => {
        updateSceneDimensions();
      }, 500); // 500ms delay
    });

    if (parentElement) {
      resizeObserver.observe(parentElement);
    }

    return () => {
      if (parentElement) {
        resizeObserver.unobserve(parentElement);
      }
      if (debouncedUpdate.current) {
        clearTimeout(debouncedUpdate.current);
      }
    };
  }, []);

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
      ref={sceneRef}
      className={styles.contentContainer}
      style={{
        top: 0,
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
