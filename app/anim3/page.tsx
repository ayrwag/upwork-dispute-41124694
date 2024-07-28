'use client';

import React from 'react';
import { motion } from 'framer-motion';
import convertCardAnimationToKeyframes from '../anim2/util';
import { CardAnimation } from '../components/readingcomponents/animationStep';
import styles from './page.module.css'; // Update with the correct path
import FlippableCard from '../anim2/FlippableCard';

const exampleCardAnimation: CardAnimation = {
  startingAppearance: {
    position: { x: 0, y: 0, z: 0 },
    rotation: '0',
    horizontalScale: 30,
    verticalScale: 50,
    borderRadius: '0%',
    opacity: 1,
    isFaceUp: true,
  },
  animationSteps: [
    {
      time: 500,
      delay: 500,
      appearance: {
        position: { x: 35, y: 35, z: 0 },
        rotation: '45',
        horizontalScale: 18,
        verticalScale: 30,
        borderRadius: '10%',
        opacity: 0.8,
        isFaceUp: false,
      },
    },
    {
      time: 500,
      delay: 500,
      appearance: {
        position: { x: 60, y: 40, z: 0 },
        rotation: '0',
        horizontalScale: 15,
        verticalScale: 25,
        borderRadius: '0%',
        opacity: 1,
        isFaceUp: true,
      },
    },
  ],
};

const { positionKeyframes, cardKeyframes } = convertCardAnimationToKeyframes(exampleCardAnimation, 300, 500);

const Page: React.FC = () => {
  return (
    <div className={styles.container}>
      <motion.div
        className={styles.cardContainer}
        animate={positionKeyframes}
      >
        <motion.div
          className={styles.cardInnerContainer}
          animate={cardKeyframes}
        >
          <FlippableCard
            faceImage="/test/image1.jpg"
            backImage="/test/image2.png"
            faceAlt="Front"
            backAlt="Back"
            isFlipped={cardKeyframes.rotateY[cardKeyframes.rotateY.length - 1] === 180}
            width={300}
            height={500}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Page;
