// components/mobile/CardComponent.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './CardComponent.module.css';
import Image from 'next/image';
import { CardDetail } from '@/app/types';

interface CardComponentProps {
  isRevealed: boolean;
  onFlip: () => void;
  onClick: () => void;
  backImage: string;
  faceImage: string;
  isClickable: boolean;
}

const CardComponent: React.FC<CardComponentProps> = ({
  isRevealed,
  onFlip,
  onClick,
  backImage,
  faceImage,
  isClickable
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

  // Pre-define animation variants
  const cardVariants = {
    flipped: { rotateY: 180 },
    unflipped: { rotateY: 0 }
  };

  return (
    <motion.div
      className={`${styles.cardContainer} ${!isFlipped && isClickable ? styles.highlight : ''}`}
      onClick={isClickable ? handleCardFlip : undefined}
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
        <div className={`${styles.cardFace} ${styles.cardBack}`}>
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
