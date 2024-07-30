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

  return (
    <div className={styles.cardWrapper} style={{ width, height }}>
      <motion.div
        className={styles.card}
        style={{ width: `${width}px`, height: `${height}px` }}
        initial={{ rotateY: rotateY[0] }}
        animate={{ rotateY }}
        transition={{ duration, times }}
      >
        <div className={`${styles.cardBack}`}>
          <Image
            src={backImage}
            alt={backAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className={`${styles.cardFace}`}>
          <Image
            src={faceImage}
            alt={faceAlt}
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
