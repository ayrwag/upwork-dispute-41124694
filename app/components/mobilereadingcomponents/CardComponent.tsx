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

const CardComponent: React.FC<CardComponentProps> = ({ isRevealed, onFlip, onClick, backImage, faceImage, isClickable }) => {
  const [isFlipped, setIsFlipped] = useState<boolean>(isRevealed);

  const handleCardFlip = () => {
    if (!isClickable || isFlipped) return;
    onFlip();
    setIsFlipped(true);
  };

  useEffect(() => {
    if (isRevealed) {
      setIsFlipped(true);
    } else {
      setIsFlipped(false);
    }
  }, [isRevealed]);

  return (
    <motion.div
      className={`${styles.cardContainer} ${!isFlipped && isClickable ? styles.highlight : ''}`}
      onClick={isClickable ? handleCardFlip : undefined}
      animate={{ rotateY: isFlipped ? 180 : 0 }}
      transition={{ duration: 0.6 }}
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
    >
      <div className={styles.cardInner}>
        <div className={`${styles.cardFace} ${styles.cardBack}`}>          
          <Image
            src={backImage}
            alt="Card Back"
            className={styles.cardImage}
            width={150}
            height={250}
          />
        </div>
        <div className={`${styles.cardFace} ${styles.cardFront}`}>
          <Image
            src={faceImage}
            alt="Card Front"
            className={styles.cardImage}
            width={150}
            height={250}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default CardComponent;
