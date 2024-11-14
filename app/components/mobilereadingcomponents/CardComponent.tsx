// components/mobile/CardComponent.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './CardComponent.module.css';
import Image from 'next/image';
import CostBadgeComponent from '../readingcomponents/CostBadgeComponent';

interface CardComponentProps {
  isRevealed: boolean;
  onFlip: () => void;
  onClick: () => void;
  backImage: string;
  faceImage: string;
  isClickable: boolean;
  cost?: number;
  userCoins?: number;
  showLock?: boolean;
  advanceText?: string;
}

const CardComponent: React.FC<CardComponentProps> = ({
  isRevealed,
  onFlip,
  onClick,
  backImage,
  faceImage,
  isClickable,
  cost = 0,
  userCoins = 0,
  showLock = false,
  advanceText = ''
}) => {
  const [isFlipped, setIsFlipped] = useState<boolean>(isRevealed);

  const handleCardFlip = () => {
    if (!isClickable || isFlipped) return;
    onFlip();
    setIsFlipped(true);
  };

  useEffect(() => {
    setIsFlipped(isRevealed);
  }, [isRevealed]);

  const cardVariants = {
    flipped: { rotateY: 180 },
    unflipped: { rotateY: 0 }
  };

  return (
    <motion.div
      className={`${styles.cardContainer} ${!isFlipped && isClickable ? styles.highlight : ''}`}
      onClick={() => {
        if (isRevealed) {
          onClick?.();
          return;
        }
        
        if (isClickable) {
          handleCardFlip();
        }
      }}
      initial="unflipped"
      animate={isFlipped ? "flipped" : "unflipped"}
      variants={cardVariants}
      transition={{ duration: 0.6 }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
        width: '150px',
        height: '250px'
      }}
    >
      <div className={styles.cardInner}>
        <div className={`${styles.cardFace} ${styles.cardBack} ${cost > 0 ? styles.blurred : ''}`}>
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              src={backImage}
              alt="Fetching card image"
              fill
              sizes="150px"
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
        {cost > 0 && !isRevealed && showLock && (
          <div className={styles.overlay}>
            <div className={styles.shieldOverlay} />
            <div className={styles.costContainer}>
              {advanceText && (
                <p className={styles.advanceText}>{advanceText}</p>
              )}
              <CostBadgeComponent cost={cost} coins={userCoins} />
            </div>
          </div>
        )}
        <div className={`${styles.cardFace} ${styles.cardFront}`}>
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              src={faceImage}
              alt="Fetching card image"
              fill
              sizes="150px"
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CardComponent;
