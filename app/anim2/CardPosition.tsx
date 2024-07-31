'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import FlippableCard from './FlippableCard';
import styles from './CardPosition.module.css';
import { AnimationData } from './AnimationData';
import convertCardAnimationToKeyframes from './convertCardAnimationsToKeyframes';

interface CardPositionProps {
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
  frontSource,
  backSource,
  animation,
  dimensions,
  onAnimationComplete,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const { initialProps, animationProps, transitionProps, flipStates, flipTimer } =
    convertCardAnimationToKeyframes(animation, dimensions.width, dimensions.height);
  const [isFaceUp, setIsFaceUp] = useState(flipStates[0]);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const flipTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    console.log(new Date().toLocaleString(), 'isFaceUp changed:', isFaceUp);
  }, [isFaceUp]);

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
    console.log('Starting flip timer processing with flipStates:', flipStates, 'and flipTimer:', flipTimer);

    const processFlipTimers = (index: number) => {
      if (index < flipTimer.length) {
        console.log(`${new Date().toLocaleString()} Setting isFaceUp to ${flipStates[index + 1]} after ${flipTimer[index]} seconds.`);
        setIsFaceUp(flipStates[index + 1]);
        flipTimeoutRef.current = window.setTimeout(() => {
          processFlipTimers(index + 1);
        }, flipTimer[index] * 1000);
      } else {
        if (flipTimeoutRef.current) {
          console.log('All flip timers processed. Clearing timeout.');
          window.clearTimeout(flipTimeoutRef.current);
        }
      }
    };

    processFlipTimers(0);

    return () => {
      if (flipTimeoutRef.current) {
        window.clearTimeout(flipTimeoutRef.current);
      }
    };
  }, [flipStates, flipTimer]);

  if (isLoading) {
    return null;
  }

  console.log(
    'Rendering CardPosition with initialProps:',
    initialProps,
    'animationProps:',
    animationProps,
    'transitionProps:',
    transitionProps,
    'isFaceUp:',
    isFaceUp
  );

  return (
    <motion.div
      className={styles.cardContainer}
      initial={initialProps}
      transition={transitionProps}
      animate={animationProps}
      onAnimationComplete={() => {
        console.log('Animation complete.');
        onAnimationComplete();
      }}
    >
      <FlippableCard
        faceImage={frontSource}
        backImage={backSource}
        faceAlt="Front"
        backAlt="Back"
        isFaceUp={isFaceUp}
        width={initialProps.width.toString()}
        height={initialProps.height.toString()}
      />
    </motion.div>
  );
};

export default CardPosition;
