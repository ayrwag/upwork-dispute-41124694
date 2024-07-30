import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './FlippableCard.module.css';

interface FlippableCardProps {
  faceImage: string;
  backImage: string;
  faceAlt: string;
  backAlt: string;
  rotateY: number[];
  times: number[];
  duration: number;
  width: string;
  height: string;
}

const FlippableCard: React.FC<FlippableCardProps> = ({
  faceImage,
  backImage,
  faceAlt,
  backAlt,
  rotateY,
  times,
  duration,
  width,
  height,
}) => {
  const variants = {
    rotate: {
      rotateY: rotateY,
      transition: {
        duration: duration / 1000, // Convert to seconds
        times: times,
        ease: "linear"
      }
    }
  };

  return (
    <div className={styles.cardWrapper} style={{ width, height }}>
      <motion.div
        className={styles.card}
        variants={variants}
        animate="rotate"
      >
        <div className={`${styles.card__face} ${styles.card__face__front}`}>
          <Image
            src={faceImage}
            alt={faceAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className={`${styles.card__face} ${styles.card__face__back}`}>
          <Image
            src={backImage}
            alt={backAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default FlippableCard;
