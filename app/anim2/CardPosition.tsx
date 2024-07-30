// app/anim2/CardPosition.tsx
'use client';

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
    onAnimationComplete
}) => {
  const { initialProps, animationProps, transitionProps } = convertCardAnimationToKeyframes(animation, dimensions.width, dimensions.height);

  return (
    <motion.div
      className={styles.cardContainer}
      initial={initialProps}
      transition={transitionProps}
      animate={animationProps}
      onAnimationComplete={onAnimationComplete}
    >
      <FlippableCard
        faceImage={frontSource}
        backImage={backSource}
        faceAlt="Front"
        backAlt="Back"
        rotateY={animationProps.rotateY}
        times={transitionProps.times}
        duration={animation.duration}
        width={initialProps.width}
        height={initialProps.height}
      />
    </motion.div>
  );
};

export default CardPosition;
