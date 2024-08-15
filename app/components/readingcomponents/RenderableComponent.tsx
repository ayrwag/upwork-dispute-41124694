// app/components/readingcomponents/RenderableComponent.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import FlippableCard from './FlippableCard';
import styles from './RenderableComponent.module.css';
import { GraphicsData } from '@/app/types/animationData';
import convertCardAnimationToKeyframes from '../../../lib/convertCardAnimationsToKeyframes';

interface RenderableComponentProps {
  graphicsData: GraphicsData;
  sceneHeight: number;
  sceneWidth: number;
  onAnimationComplete: () => void;
}

const RenderableComponent: React.FC<RenderableComponentProps> = ({ graphicsData, sceneHeight, sceneWidth, onAnimationComplete }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isFlipped, setIsFlipped] = useState(graphicsData?.flipstates ? graphicsData.flipstates.length > 0 ? graphicsData.flipstates[0] : false : false);
  const { initialProps, animationProps, transitionProps, flipStates, flipTimer, frontImage, backImage, title } =
    convertCardAnimationToKeyframes(graphicsData, sceneWidth, sceneHeight);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    console.log('Flip effect is running', flipStates, flipTimer);
    const flipTimeouts: number[] = [];
    if (flipStates && flipTimer) {
      const scheduleFlip = (index: number) => {
        if (index < flipStates.length - 1) {
          const timeout = window.setTimeout(() => {
            console.log('running the flip');
            setIsFlipped(flipStates[index + 1]);
            scheduleFlip(index + 1);
          }, flipTimer[index] * 1000);
          flipTimeouts.push(timeout);
        }
      }
      scheduleFlip(0);
      return () => {
        flipTimeouts.forEach(window.clearTimeout);
      };
    }
  }, [flipStates, flipTimer]);
  
  if (isLoading) {
    return null;
  }

  /*
  if (graphicsData.frontImage === graphicsData.backImage) {
    console.log('RenderableComponent Placeholder', graphicsData.animation?.z);
    console.log(initialProps, transitionProps, animationProps);
  } else {
    console.log(`RenderableComponent Card`, graphicsData.animation?.z);
    console.log(initialProps, transitionProps, animationProps);
  }
  */


  return (
    <motion.div
      className={styles.renderableContainer}
      initial={{ 
        x: initialProps.x, 
        y: initialProps.y, 
        z: initialProps.zIndex,
        width: initialProps.width, 
        height: initialProps.height, 
        zIndex: initialProps.zIndex, 
        rotate: initialProps.rotateZ, 
        opacity: initialProps.opacity
      }}
      transition={transitionProps}
      animate={{ 
        x: animationProps.x, 
        y: animationProps.y, 
        zIndex: animationProps.zIndex,
        width: animationProps.width, 
        height: animationProps.height,
        rotate: animationProps.rotateZ,
        opacity: animationProps.opacity  
      }}
      onAnimationComplete={() => {
        onAnimationComplete();
      }}
    >
      <FlippableCard
        faceImage={frontImage || ''}
        backImage={backImage || ''}
        faceAlt=''
        backAlt=''
        isFlipped={isFlipped}
      />
      {title && (
        <div className={styles.title}>
          {title}
        </div>
      )}
    </motion.div>
  );
};

export default RenderableComponent;
