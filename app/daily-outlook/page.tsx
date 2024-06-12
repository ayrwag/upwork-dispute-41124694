'use client';

import React, { useState, useEffect, useRef } from 'react';
import AALayout from '../components/AALayout';
import { useSpring, a } from '@react-spring/web';
import { motion } from 'framer-motion';

import styles from './flip.module.css';

const DailyOutlook = () => {
  const [flipped, set] = useState(false);
  const { transform, opacity } = useSpring({
    opacity: flipped ? 1 : 0,
    transform: `perspective(600px) rotateY(${flipped ? 180 : 0}deg)`,
    config: { mass: 5, tension: 500, friction: 80 },
  });

  const handleAnimationComplete = () => {
    console.log('Animation complete');
  };

  return (
    <AALayout>
      <div
        className="flex fill justify-left"
        onClick={() => set((state) => !state)}
      >
        <motion.div
          onAnimationComplete={handleAnimationComplete}
          animate={{
            scale: [1, 1, 1, 2, 1],
            rotate: [0, 0, 0, 0, 360],
            translateX: [100, 200, 300, 400, 500],
            translateY: [0, 100, 100, 100, 100],
            borderRadius: ['0%', '0%', '50%', '50%', '0%'],
          }}
          transition={{
            duration: 5,
            ease: 'easeInOut',
            times: [0, 0.2, 0.5, 0.8, 1],
            repeat: 1,
          }}
        >
          <a.div
            className={`${styles.c} ${styles.back}`}
            style={{ opacity: opacity.to((o) => 1 - o), transform }}
          />
          <a.div
            className={`${styles.c} ${styles.front}`}
            style={{
              opacity,
              transform,
              rotateX: '180deg',
            }}
          />
        </motion.div>
      </div>
    </AALayout>
  );
};

export default DailyOutlook;
