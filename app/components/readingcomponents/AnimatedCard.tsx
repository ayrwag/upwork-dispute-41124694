import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './AnimatedCard.module.css';
import { CardAnimation } from './animationStep';

interface CardProps {
  cardId: string;
  frontSource: string;
  backSource: string;
  alt: string;
  title?: string;
  cardAnimation: CardAnimation;
  animationComplete: () => void;
}

const AnimatedCard: React.FC<CardProps> = ({ cardId, frontSource, backSource, alt, title, cardAnimation, animationComplete }) => {
  const [isFaceUp, setIsFaceUp] = useState(cardAnimation.startingAppearance.isFaceUp);
  const [animationIndex, setAnimationIndex] = useState(0);

  useEffect(() => {
    const runAnimations = async () => {
      for (let i = 0; i < cardAnimation.animationSteps.length; i++) {
        const step = cardAnimation.animationSteps[i];
        await new Promise(resolve => setTimeout(resolve, step.delay));
        setIsFaceUp(step.appearance.isFaceUp);
        setAnimationIndex(i);
        await new Promise(resolve => setTimeout(resolve, step.time));
      }
      animationComplete();
    };

    runAnimations();
  }, [cardAnimation.animationSteps, animationComplete]);

  const currentStep = cardAnimation.animationSteps[animationIndex]?.appearance || cardAnimation.startingAppearance;

  // Adjust the position to keep the upper-left corner fixed
  const adjustedX = currentStep.position.x - (cardAnimation.startingAppearance.scale * 150); // Adjust based on half of card width (300px)
  const adjustedY = currentStep.position.y - (cardAnimation.startingAppearance.scale * 250); // Adjust based on half of card height (500px)

  return (
    <div style={{ position: 'absolute', width: `${cardAnimation.startingAppearance.scale * 300}px`, height: `${cardAnimation.startingAppearance.scale * 500}px`, top: `${adjustedY}px`, left: `${adjustedX}px` }} id={cardId}>
      <motion.div
        className={styles.cardContainer}
        initial={{
          scale: cardAnimation.startingAppearance.scale,
          rotate: cardAnimation.startingAppearance.rotation,
          x: 0,
          y: 0,
          zIndex: cardAnimation.startingAppearance.position.z,
          borderRadius: `${cardAnimation.startingAppearance.borderRadius}`,
          opacity: cardAnimation.startingAppearance.opacity,
        }}
        animate={{
          scale: currentStep.scale,
          rotate: currentStep.rotation,
          x: 0,
          y: 0,
          z: currentStep.position.z,
          borderRadius: `${currentStep.borderRadius}`,
          opacity: currentStep.opacity,
        }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className={`${styles.cardFace} ${styles.front}`}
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
          <Image src={frontSource} alt={alt} width={cardAnimation.startingAppearance.scale * 300} height={cardAnimation.startingAppearance.scale * 500} style={{ width: 'auto', height: 'auto' }} />
        </motion.div>
        <motion.div
          className={`${styles.cardFace} ${styles.cardBack}`}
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
          <Image src={backSource} alt={alt} width={cardAnimation.startingAppearance.scale * 300} height={cardAnimation.startingAppearance.scale * 500} style={{ width: 'auto', height: 'auto' }} />
        </motion.div>
      </motion.div>
      {title && <div className={styles.readingcardtitle}>{title}</div>}
    </div>
  );
};

export default AnimatedCard;
