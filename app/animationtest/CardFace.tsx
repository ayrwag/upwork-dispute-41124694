import { FC } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface CardFaceProps {
  imageUrl: string;
  alt: string;
  rotateY: number;
  borderRadius: string;
}

const CardFace: FC<CardFaceProps> = ({ imageUrl, alt, rotateY, borderRadius }) => {
  return (
    <motion.div
      style={{
        width: '100%',
        height: '100%',
        backfaceVisibility: 'hidden',
        position: 'absolute',
        borderRadius,
        transform: `rotateY(${rotateY}deg)`,
      }}
    >
      <Image src={imageUrl} alt={alt} layout="fill" objectFit="cover" />
    </motion.div>
  );
};

export default CardFace;
