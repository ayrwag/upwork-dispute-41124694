import React from 'react';
import Image from 'next/image';
import styles from './DarkModeImage.module.css';

interface DarkModeImageProps {
  src: string;
  alt: string;
  theme: string | undefined;
  layout?: 'fixed' | 'intrinsic' | 'responsive' | 'fill';
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

const DarkModeImage: React.FC<DarkModeImageProps> = ({ src, alt, theme, layout, width, height, style }) => {
  return (
    <Image
      src={src}
      alt={alt}
      layout={layout}
      width={width}
      height={height}
      className={theme === 'dark' ? styles.darkModeImage : ''}
      style={style}
    />
  );
};

export default DarkModeImage;
