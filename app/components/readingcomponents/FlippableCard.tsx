// app/components/readingcomponents/FlippableCard.tsx
import React, { useEffect } from 'react';
import Image from 'next/image';
import styles from './FlippableCard.module.css';

interface FlippableCardProps {
  faceImage: string;
  backImage: string;
  faceAlt: string;
  backAlt: string;
  isFlipped: boolean;
}

const FlippableCard: React.FC<FlippableCardProps> = ({
  faceImage,
  backImage,
  faceAlt,
  backAlt,
  isFlipped
}) => {
  const isHoverable = faceImage != backImage && !isFlipped;

  return (
    <div className={styles.flipCard}>
      <div className={`${styles.flipCardInner} ${isFlipped ? styles.flipped : ''}`}>
        <div className={`${styles.flipCardFront} ${isHoverable ? styles.hoverable : ''}`}>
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
