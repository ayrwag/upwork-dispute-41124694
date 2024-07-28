import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const rotationKeyframes = [
  '0deg',
  '45deg',
  '90deg',
  '135deg',
  '180deg',
  '225deg',
  '270deg',
  '315deg',
  '360deg',
];

const RotatingImage: React.FC = () => {
  return (
    <motion.div
      style={{ width: '163px', height: '166px', position: 'relative' }}
      animate={{
        rotate: rotationKeyframes,
      }}
      transition={{
        duration: 20, // Total duration of one full rotation
        repeat: Infinity, // Repeat indefinitely
        repeatType: 'loop',
        times: rotationKeyframes.map((_, index) => index / rotationKeyframes.length),
      }}
    >
      <Image
        src="/icons/arrow_right.svg"
        alt="Rotating arrow"
        layout="fill"
        objectFit="contain"
      />
    </motion.div>
  );
};

export default RotatingImage;
