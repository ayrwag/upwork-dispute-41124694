// app/components/readingcomponents/RenderableComponent.tsx
'use client';

import React, { useState, useEffect } from 'react';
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
  const { initialProps, animationProps, transitionProps, flipstates, fliptimer, frontImage, backImage, title } =
    convertCardAnimationToKeyframes(graphicsData, sceneWidth, sceneHeight);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const flipTimeouts: number[] = [];
    if (flipstates && fliptimer) {
      const scheduleFlip = (index: number) => {
        if (index < flipstates.length - 1) {
          const timeout = window.setTimeout(() => {
            setIsFlipped(flipstates[index + 1]);
            scheduleFlip(index + 1);
          }, fliptimer[index] * 1000);
          flipTimeouts.push(timeout);
        }
      }
      scheduleFlip(0);
      return () => {
        flipTimeouts.forEach(window.clearTimeout);
      };
    }
  }, [flipstates, fliptimer]);

  if (isLoading) {
    return null;
  }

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
      {graphicsData.type === 'anchor' ? (
        <div 
          className={styles.anchorText}
          style={{ fontSize: `${initialProps.height}` }}
        >
          {title}
        </div>
      ) : (
        <FlippableCard
          faceImage={frontImage || ''}
          backImage={backImage || ''}
          faceAlt=''
          backAlt=''
          isFlipped={isFlipped}
        />
      )}
    </motion.div>
  );
};

export default RenderableComponent;
