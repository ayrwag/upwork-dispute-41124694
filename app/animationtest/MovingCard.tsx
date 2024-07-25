import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CardAnimation } from '../components/readingcomponents/animationStep';

interface MovingCardProps {
  cardId: string;
  frontSource: string;
  backSource: string;
  alt: string;
  title?: string;
  animation: CardAnimation;
  dimensions: { width: number, height: number };
  scaleFactor: number;
  animationComplete: () => void;
}

const calculatePosition = (value: number, size: number, dimension: number) => {
  return `${(dimension * (value / 100)) - (size / 2)}px`;
};

const getMotionProperties = (animation: CardAnimation, dimensions: { width: number, height: number }, scaleFactor: number) => {
  const width = 300 * scaleFactor;
  const height = 500 * scaleFactor;

  let positionsX = [calculatePosition(animation.startingAppearance.position.x, width, dimensions.width)];
  let positionsY = [calculatePosition(animation.startingAppearance.position.y, height, dimensions.height)];
  let scales = [animation.startingAppearance.scale * scaleFactor];
  let rotateYs = [animation.startingAppearance.isFaceUp ? 180 : 0];
  let times = [0];
  let cumulativeTime = 0;
  const totalDuration = animation.animationSteps.reduce((acc, step) => acc + step.delay + step.time, 0);

  for (const step of animation.animationSteps) {
    cumulativeTime += step.delay;
    times.push(parseFloat((cumulativeTime / totalDuration).toFixed(2)));

    positionsX.push(positionsX[positionsX.length - 1]);
    positionsY.push(positionsY[positionsY.length - 1]);
    scales.push(scales[scales.length - 1]);
    rotateYs.push(rotateYs[rotateYs.length - 1]);

    cumulativeTime += step.time;
    positionsX.push(calculatePosition(step.appearance.position.x, width, dimensions.width));
    positionsY.push(calculatePosition(step.appearance.position.y, height, dimensions.height));
    scales.push(step.appearance.scale * scaleFactor);
    rotateYs.push(step.appearance.isFaceUp ? 180 : 0);
    times.push(parseFloat((cumulativeTime / totalDuration).toFixed(2)));
  }

  times[times.length - 1] = 1;

  const motionProperties = {
    animate: {
      x: positionsX,
      y: positionsY,
      scale: scales,
      rotateY: rotateYs,
    },
    transition: {
      duration: totalDuration / 1000, // Convert ms to seconds
      times: times,
    },
    initial: {
      scale: animation.startingAppearance.scale,
      rotate: animation.startingAppearance.rotation,
      x: calculatePosition(animation.startingAppearance.position.x, width, dimensions.width),
      y: calculatePosition(animation.startingAppearance.position.y, height, dimensions.height),
      zIndex: animation.startingAppearance.position.z,
      borderRadius: `${animation.startingAppearance.borderRadius}`,
      opacity: animation.startingAppearance.opacity,
    },
  };

  console.log('Motion Properties:', motionProperties);

  return motionProperties;
};

const MovingCard: React.FC<MovingCardProps> = ({ cardId, frontSource, backSource, alt, title, animation, dimensions, scaleFactor, animationComplete }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => {
      setIsLoading(false);
    };

    if (document.readyState === 'complete') {
      setIsLoading(false);
    } else {
      window.addEventListener('load', handleLoad);
      return () => {
        window.removeEventListener('load', handleLoad);
      };
    }
  }, []);

  if (isLoading) {
    return null;
  }

  const motionProperties = getMotionProperties(animation, dimensions, scaleFactor);

  return (
    <motion.div
      style={{
        position: 'absolute',
        width: `${300 * scaleFactor}px`,
        height: `${500 * scaleFactor}px`,
      }}
      {...motionProperties}
    >
      <motion.div
        style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden' }}
        initial={{ rotateY: 0 }}
        animate={{ rotateY: motionProperties.animate.rotateY }}
        transition={motionProperties.transition}
      >
        <Image
          src={frontSource}
          alt={alt}
          width={300}
          height={500}
          style={{ width: 'auto', height: 'auto', objectFit: 'cover' }}
        />
      </motion.div>
      <motion.div
        style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        initial={{ rotateY: -180 }}
        animate={{ rotateY: motionProperties.animate.rotateY.map(value => (value === 180 ? 0 : -180)) }}
        transition={motionProperties.transition}
      >
        <Image
          src={backSource}
          alt={alt}
          width={300}
          height={500}
          style={{ width: 'auto', height: 'auto', objectFit: 'cover' }}
        />
      </motion.div>
    </motion.div>
  );
};

export default MovingCard;
