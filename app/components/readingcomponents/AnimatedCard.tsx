import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './ReadingCanvas.module.css';
import AnimationStep, { Appearance } from './animationStep';

interface CardProps {
  cardId: string;
  frontSource: string;
  backSource: string;
  alt: string;
  title?: string;
  height: number;
  width: number;
  startingAppearance: Appearance;
  animationSteps: AnimationStep[];
  animationComplete: () => void;
}

const AnimatedCard: React.FC<CardProps> = ({ cardId, frontSource, backSource, alt, title, height, width, startingAppearance, animationSteps, animationComplete }) => {
  const [isFaceUp, setIsFaceUp] = useState(startingAppearance.isFaceUp);
  const [animationIndex, setAnimationIndex] = useState(0);

  useEffect(() => {
    const runAnimations = async () => {
      for (let i = 0; i < animationSteps.length; i++) {
        const step = animationSteps[i];
        console.log(`Step ${i}: isFaceUp (${step.appearance.isFaceUp})`);
        await new Promise(resolve => setTimeout(resolve, step.delay));
        setIsFaceUp(step.appearance.isFaceUp);
        setAnimationIndex(i);
        await new Promise(resolve => setTimeout(resolve, step.time));
      }
      animationComplete();
    };
  
    runAnimations();
  }, [animationSteps, animationComplete]);
  

  const currentStep = animationSteps[animationIndex]?.appearance || startingAppearance;

  return (
    <div style={{ position: 'relative', width: `${width}px`, height: `${height}px` }} id={cardId}>
      <motion.div
        className={styles.container}
        initial={{
          scale: startingAppearance.scale,
          rotate: startingAppearance.rotation,
          x: startingAppearance.position.x,
          y: startingAppearance.position.y,
          zIndex: startingAppearance.position.z,
          borderRadius: `${startingAppearance.borderRadius}rem`,
          opacity: startingAppearance.opacity,
        }}
        animate={{
          scale: currentStep.scale,
          rotate: currentStep.rotation,
          x: currentStep.position.x,
          y: currentStep.position.y,
          z: currentStep.position.z,
          borderRadius: `${currentStep.borderRadius}rem`,
          opacity: currentStep.opacity,
        }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className={`${styles.c} ${styles.front}`}
          style={{
            position: 'absolute',
            backfaceVisibility: 'hidden',
            width: '100%',
            height: '100%',
          }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: isFaceUp ? 180 : 0 }}
          transition={{ duration: 0.8 }}
        >
          <Image src={frontSource} alt={alt} width={width} height={height} style={{ width: 'auto', height: 'auto' }} />
        </motion.div>
        <motion.div
          className={`${styles.c} ${styles.back}`}
          style={{
            position: 'absolute',
            backfaceVisibility: 'hidden',
            width: '100%',
            height: '100%',
            transform: 'rotateY(180deg)',
          }}
          initial={{ rotateY: -180 }}
          animate={{ rotateY: isFaceUp ? 0 : -180 }}
          transition={{ duration: 0.8 }}
        >
          <Image src={backSource} alt={alt} width={width} height={height} style={{ width: 'auto', height: 'auto' }} />
        </motion.div>
      </motion.div>
      {title && <div className={styles.readingcardtitle}>{title}</div>}
    </div>
  );
};

export default AnimatedCard;
