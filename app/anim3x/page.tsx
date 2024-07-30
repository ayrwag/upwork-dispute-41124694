'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import AALayout from '../components/AALayout';
import { cardAnimations, cardAnimations2 } from './animationTestData';
import convertCardAnimationToKeyframes from './convertCardAnimationsToKeyframes';
import { AnimationData } from './AnimationData';

const HEADER_HEIGHT = 92;
const FOOTER_HEIGHT = 25;

const CombinedComponent: React.FC = () => {
  const [animations, setAnimations] = useState(cardAnimations);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [animationStatus, setAnimationStatus] = useState<boolean[]>(new Array(animations.length).fill(false));
  const contentRef = useRef<HTMLDivElement>(null);

  const handleAllAnimationsComplete = () => {
    setAnimations(cardAnimations2);
  };

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const baseWidth = 1920;
      const baseHeight = 1080;
      const availableHeight = window.innerHeight - HEADER_HEIGHT - FOOTER_HEIGHT;
      const scaleFactor = Math.min(window.innerWidth / baseWidth, availableHeight / baseHeight);
      const canvasWidth = baseWidth * scaleFactor;
      const canvasHeight = baseHeight * scaleFactor;
      setDimensions({ width: canvasWidth, height: canvasHeight });
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleAnimationComplete = (index: number) => {
    console.log(`Animation complete for card ${index}`);
    setAnimationStatus(prevStatus => {
      const newStatus = [...prevStatus];
      newStatus[index] = true;
      return newStatus;
    });
  };

  useEffect(() => {
    if (animationStatus.every((status) => status)) {
      console.log('All animations complete!');
      handleAllAnimationsComplete();
    }
  }, [animationStatus]);

  if (isLoading) {
    return null;
  }

  return (
    <AALayout>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <main style={{ flex: 1, position: 'relative' }}>
          <div className="App">
            <div
              ref={contentRef}
              style={{
                position: 'absolute',
                top: HEADER_HEIGHT,
                left: '50%',
                transform: 'translate(-50%, 0)',
                overflow: 'hidden',
                backgroundColor: 'rgba(0, 0, 0, 0.1)',
                width: `${dimensions.width}px`,
                height: `${dimensions.height}px`
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                {animations.map((animation, index) => {
                  const { initialProps, animationProps, transitionProps } = convertCardAnimationToKeyframes(animation, dimensions.width, dimensions.height);
                  return (
                    <motion.div
                      key={index}
                      style={{
                        position: 'absolute',
                        zIndex: 1000,
                        perspective: '1000px',
                        width: initialProps.width,
                        height: initialProps.height
                      }}
                      initial={{ rotateY: 180 }}
                      animate={animationProps}
                      transition={transitionProps}
                      onAnimationComplete={() => handleAnimationComplete(index)}
                    >
                      <motion.div
                        style={{
                          width: '100%',
                          height: '100%',
                          position: 'relative',
                          transformStyle: 'preserve-3d',
                          transition: 'transform 0.5s'
                        }}
                        initial={{ rotateY: 180 }}
                        animate={{ rotateY: animationProps.rotateY }}
                        transition={{ duration: animation.duration, times: transitionProps.times }}
                      >
                        <div style={{
                          position: 'absolute',
                          width: '100%',
                          height: '100%',
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)'
                        }}>
                          <Image
                            src='/test/image2.png'
                            alt='Back'
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            style={{ objectFit: 'cover' }}
                          />
                        </div>
                        <div style={{
                          position: 'absolute',
                          width: '100%',
                          height: '100%',
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(0deg)'
                        }}>
                          <Image
                            src='/test/image1.jpg'
                            alt='Front'
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            style={{ objectFit: 'cover' }}
                          />
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    </AALayout>
  );
};

export default CombinedComponent;
