import React from 'react';
import Image from 'next/image';
import styles from './ReadingCanvas.module.css';

interface CardProps {
    mykey: string;
    source: string;
    alt: string;
    height: number;
    width: number;
    title?: string;
  }
  
const CardComponent: React.FC<CardProps> = ({ mykey, source, alt, height, width, title = '' }) => {
  return (
    <div style={{ position: 'relative' }} key={mykey}>
      <Image src={source} alt={alt} width={width} height={height} />
      {title && <div className={styles.readingcardtitle}>{title}</div>}
    </div>
  );
}

export default CardComponent;
