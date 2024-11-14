// app/components/mobilereadingcomponents/ZoomedCard.tsx
import React from 'react';
import Image from 'next/image';
import styles from './MobileReadingCanvas.module.css';

interface ZoomedCardProps {
  imageUrl: string;
  isZoomed: boolean;
  onClose: () => void;
}

const ZoomedCard: React.FC<ZoomedCardProps> = ({ imageUrl, isZoomed, onClose }) => {
  if (!isZoomed) return null;

  return (
    <div 
      className={styles.zoomOverlay}
      onClick={onClose}
    >
      <div className={styles.zoomedCard}>
        <Image
          src={imageUrl}
          alt="Card detail"
          fill
          className="object-contain"
          sizes="(max-width: 768px) 90vw, 800px"
          priority
        />
      </div>
    </div>
  );
};

export default ZoomedCard;
