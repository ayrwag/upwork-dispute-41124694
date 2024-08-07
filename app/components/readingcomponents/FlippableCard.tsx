// app/anim2/FlippableCard.tsx
import React, { useEffect } from 'react';
import Image from 'next/image';
import styles from './FlippableCard.module.css';

interface FlippableCardProps {
  name: string;
  faceImage: string;
  backImage: string;
  faceAlt: string;
  backAlt: string;
  isFlipped: boolean;
  width: string;
  height: string;
}

const FlippableCard: React.FC<FlippableCardProps> = ({
  name,
  faceImage,
  backImage,
  faceAlt,
  backAlt,
  isFlipped,
  width,
  height,
}) => {
  const numericWidth = parseInt(width);
  const numericHeight = parseInt(height);

  return (
    <div className={styles.flipCard}>
      <div className={`${styles.flipCardInner} ${isFlipped ? styles.flipped : ''}`}>
        <div className={styles.flipCardFront}>
          <Image src={faceImage} alt={faceAlt} width={300} height={500} style={{width:'100%', height:'100%'}} />
        </div>
        <div className={styles.flipCardBack}>
          <Image src={backImage} alt={backAlt} width={300} height={500} style={{width:'100%', height:'100%'}} />
        </div>
      </div>
    </div>
  );
};

export default FlippableCard;
