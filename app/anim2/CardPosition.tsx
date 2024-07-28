'use client';

import { motion, useAnimation } from 'framer-motion';
import FlippableCard from './FlippableCard';
import { useState, useEffect, useRef } from 'react';
import { CardAnimation } from '../components/readingcomponents/animationStep';
import styles from './CardPosition.module.css';

interface CardPositionProps {
    key: number;
    cardId: string;
    frontSource: string;
    backSource: string;
    frontAlt: string;
    backAlt: string;
    title: string;
    animation: CardAnimation;
    dimensions: { width: number, height: number };
    onAnimationComplete: () => void;
}

const CardPosition: React.FC<CardPositionProps> = ({
    key, 
    cardId, 
    frontSource, 
    backSource, 
    frontAlt, 
    backAlt, 
    title, 
    animation, 
    dimensions, 
    onAnimationComplete
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [flipCount, setFlipCount] = useState(0);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [cardSize, setCardSize] = useState({ width: 300, height: 500 });
  const controls = useAnimation();
  const flipIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    console.log('CardPosition mounted');
    flipIntervalRef.current = window.setInterval(() => {
      setIsFlipped(prev => !prev);
      setFlipCount(prev => prev + 1);
      console.log(`Card ${cardId} flipped. Flip count: ${flipCount + 1}`);
    }, 4000);

    return () => {
      if (flipIntervalRef.current !== null) {
        clearInterval(flipIntervalRef.current);
      }
    };
  }, [cardId, flipCount]);

  useEffect(() => {
    if (flipCount >= 4) {
      if (flipIntervalRef.current !== null) {
        clearInterval(flipIntervalRef.current);
      }
    }
  }, [flipCount]);

  useEffect(() => {
    const sizeChangeTimeout = setTimeout(() => {
      setCardSize({ width: 150, height: 150 * (500 / 300) });
      console.log(`Card ${cardId} size changed to`, { width: 150, height: 150 * (500 / 300) });
    }, 8000);

    return () => clearTimeout(sizeChangeTimeout);
  }, [cardId]);

  const positionVariants = {
    initial: { x: 0, y: 0, rotateZ: 0 },
    move1: { x: windowSize.width / 4 - 75, y: windowSize.height / 4 - 125, rotateZ: 45 },
    move2: { x: windowSize.width / 2 - 75, y: windowSize.height / 2 - 125, rotateZ: 0 },
    move3: { x: windowSize.width * 0.75 - 75, y: windowSize.height * 0.75 - 125, rotateZ: -45 },
    move4: { x: windowSize.width / 2 - 75, y: windowSize.height / 2 - 125, rotateZ: 0 },
  };

  console.log('Rendering CardPosition with cardSize:', cardSize);

  const cardIdNumber = parseInt(cardId.replace('c', ''), 10);
  const delay = cardIdNumber * 0.5;

  return (
    <motion.div
      className={styles.cardContainer}
      variants={positionVariants}
      initial="initial"
      animate="move4"
      transition={{ duration: 16, delay, times: [0, 0.25, 0.5, 0.75, 1] }}
    >
      <motion.div
        className="card-inner-container"
        style={{ width: cardSize.width, height: cardSize.height, zIndex: 1000, position: 'absolute' }}
        animate={{ rotateZ: [0, 45, 0, -45, 0], width: [300, 150], height: [500, 150 * (500 / 300)] }}
        transition={{ duration: 16, delay, times: [0, 0.5, 1] }}
      >
        <FlippableCard
          faceImage={frontSource}
          backImage={backSource}
          faceAlt={frontAlt}
          backAlt={backAlt}
          isFlipped={isFlipped}
          width={cardSize.width}
          height={cardSize.height}
        />
      </motion.div>
    </motion.div>
  );
};

export default CardPosition;
