'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { AnimationObject } from './types';
import GridOverlay from './GridOverlay';

interface MyContentProps {
  animations: AnimationObject[];
}

const MyContent: React.FC<MyContentProps> = ({ animations }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [scaleFactor, setScaleFactor] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const baseWidth = 1920;
      const baseHeight = 1080;
      const headerHeight = 70;
      const footerHeight = 70;
      const availableHeight = window.innerHeight - headerHeight - footerHeight;
      const scaleFactor = Math.min(window.innerWidth / baseWidth, availableHeight / baseHeight);
      const canvasWidth = baseWidth * scaleFactor;
      const canvasHeight = baseHeight * scaleFactor;
      setScaleFactor(scaleFactor);
      setDimensions({ width: canvasWidth, height: canvasHeight });
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const calculatePosition = (value: number, size: number, dimension: number) => {
    return `${(dimension * (value / 100)) - (size / 2)}px`;
  };

  const headerHeight = 70; // Header height

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div ref={contentRef} style={{ position: 'absolute', top: 0, left: '50%', transform: 'translate(-50%, 0)', width: `${dimensions.width}px`, height: `${dimensions.height}px`, overflow: 'hidden', backgroundColor: 'rgba(0, 0, 0, 0.1)' }}>
        {animations.map((anim, index) => {
          const width = anim.width * scaleFactor;
          const height = anim.height * scaleFactor;

          return (
            <motion.div
              key={index}
              style={{
                position: 'absolute',
                width: `${width}px`,
                height: `${height}px`,
                left: calculatePosition(anim.states[0].x, width, dimensions.width),
                top: calculatePosition(anim.states[0].y, height, dimensions.height),
              }}
              animate={{
                left: [
                  calculatePosition(anim.states[0].x, width, dimensions.width),
                  calculatePosition(anim.states[1].x, width, dimensions.width),
                  calculatePosition(anim.states[2].x, width, dimensions.width),
                ],
                top: [
                  calculatePosition(anim.states[0].y, height, dimensions.height),
                  calculatePosition(anim.states[1].y, height, dimensions.height),
                  calculatePosition(anim.states[2].y, height, dimensions.height),
                ],
                scale: [
                  anim.states[0].scale * scaleFactor,
                  anim.states[1].scale * scaleFactor,
                  anim.states[2].scale * scaleFactor,
                ],
              }}
              transition={{
                delay: anim.states[0].delay,
                duration: anim.states[1].duration + anim.states[2].duration,
                times: [0, 0.5, 1],
                repeat: 0,  // Ensure the animation does not repeat
              }}
            >
              <Image
                src={anim.states[0].F === 'front' ? anim.front : anim.back}
                alt="animated"
                fill
                style={{ objectFit: 'cover' }}
              />
            </motion.div>
          );
        })}
        <GridOverlay dimensions={dimensions} />
      </div>
    </div>
  );
};

export default MyContent;
