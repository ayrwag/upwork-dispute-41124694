// app/anim2/CardPosition.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import FlippableCard from './FlippableCard';
import styles from './CardPosition.module.css';
import { AnimationData } from './AnimationData';
import convertCardAnimationToKeyframes from './convertCardAnimationsToKeyframes';

interface CardPositionProps {
  name: string;
  frontSource: string;
  backSource: string;
  frontAlt: string;
  backAlt: string;
  title: string;
  animation: AnimationData;
  dimensions: { width: number; height: number };
  onAnimationComplete: () => void;
}

const CardPosition: React.FC<CardPositionProps> = ({
  name,
  frontSource,
  backSource,
  animation,
  dimensions,
  onAnimationComplete,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const { initialProps, animationProps, transitionProps, flipStates, flipTimer } =
    convertCardAnimationToKeyframes(animation, dimensions.width, dimensions.height);
  const [isFlipped, setIsFlipped] = useState(flipStates[0]);
  const [windowSize, setWindowSize] = useState(dimensions);
  const flipTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const flipTimeouts: number[] = [];
    const scheduleFlip = (index: number) => {
      if (index < flipStates.length - 1) {
        const timeout = window.setTimeout(() => {
          setIsFlipped(flipStates[index + 1]);
          scheduleFlip(index + 1);
        }, flipTimer[index] * 1000);

        flipTimeouts.push(timeout);
      }
    };

    scheduleFlip(0);
    return () => {
      flipTimeouts.forEach(window.clearTimeout);
    };
  }, [flipStates, flipTimer, name]);

//   useEffect(() => {
    // console.log(new Date().toISOString(), name, 'isFlipped changed:', isFlipped);
//   }, [isFlipped, name]);

  if (isLoading) {
    return null;
  }

  console.log(
    new Date().toISOString(), 
    `${name} props:`, 
    initialProps, 
    animationProps, 
    transitionProps
  );

  return (
    <motion.div
      className={styles.cardContainer}
      initial={{ 
        x: initialProps.x, 
        y: initialProps.y, 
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
        width: animationProps.width, 
        height: animationProps.height,
        rotate: animationProps.rotateZ,
        opacity: animationProps.opacity  
      }}
      onAnimationComplete={() => {
        console.log(new Date().toISOString(), name, 'Animation complete.');
        onAnimationComplete();
      }}
    >
      <FlippableCard
        name={name}
        faceImage={frontSource}
        backImage={backSource}
        faceAlt="Front"
        backAlt="Back"
        isFlipped={isFlipped}
        width={initialProps.width.toString()}
        height={initialProps.height.toString()}
      />
    </motion.div>
  );
};

export default CardPosition;
