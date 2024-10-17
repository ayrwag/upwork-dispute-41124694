// components/mobile/CardComponent.tsx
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
  highlight: boolean;
}

const CardComponent: React.FC<CardComponentProps> = ({ isRevealed, onFlip, onClick, backImage, faceImage, highlight }) => {
  const [isFlipped, setIsFlipped] = useState<boolean>(isRevealed);
  const [showFace, setShowFace] = useState<boolean>(false);

  const handleCardFlip = () => {
    if (!isFlipped) {
      onFlip();
      setIsFlipped(true);

      setTimeout(() => {
        setShowFace(true);
      }, 100);
    }
  };

  useEffect(() => {
    if (!isFlipped) {
      setShowFace(false);
    }
  }, [isFlipped]);

  return (
    <motion.div
      className={`${styles.cardContainer} ${highlight ? styles.highlight : ''}`}
      onClick={isFlipped ? onClick : handleCardFlip}
      animate={{ rotateY: isFlipped ? 180 : 0 }}
      transition={{ duration: 0.3 }}
      onAnimationComplete={() => {
        if (!isFlipped) {
          setShowFace(false);
        }
      }}
    >
      <Image
        src={showFace ? faceImage : backImage}
        alt="Card"
        className={styles.cardImage}
        width={60}
        height={100}
        style={{ width: '80%', height: 'auto' }}
      />
    </motion.div>
  );
};

export default CardComponent;
