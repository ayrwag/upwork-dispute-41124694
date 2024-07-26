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
  animationComplete: () => void;
}

const calculatePosition = (value: number, size: number, dimension: number) => {
  return `${(dimension * (value / 100)) - (size / 2)}px`;
};

const calculateWidth = (canvasWidth: number, horizontalScale: number) => {
  return canvasWidth * (horizontalScale / 100);
};

const calculateHeight = (canvasHeight: number, verticalScale: number) => {
  return canvasHeight * (verticalScale / 100);
};

const getMotionProperties = (animation: CardAnimation, dimensions: { width: number, height: number }) => {
  const initialWidth = calculateWidth(dimensions.width, animation.startingAppearance.horizontalScale);
  const initialHeight = calculateHeight(dimensions.height, animation.startingAppearance.verticalScale);

  const positionsX: string[] = [calculatePosition(animation.startingAppearance.position.x, initialWidth, dimensions.width)];
  const positionsY: string[] = [calculatePosition(animation.startingAppearance.position.y, initialHeight, dimensions.height)];
  const widths: number[] = [initialWidth];
  const heights: number[] = [initialHeight];
  const rotateYs: number[] = [animation.startingAppearance.isFaceUp ? 0 : 180];
  const rotateZs: number[] = [animation.startingAppearance.rotation || 0];
  const times: number[] = [0];
  let cumulativeTime = 0;
  const totalDuration = animation.animationSteps.reduce((acc, step) => acc + step.delay + step.time, 0);

  for (const step of animation.animationSteps) {
    cumulativeTime += step.delay;
    times.push(parseFloat((cumulativeTime / totalDuration).toFixed(2)));

    positionsX.push(positionsX[positionsX.length - 1]);
    positionsY.push(positionsY[positionsY.length - 1]);
    widths.push(widths[widths.length - 1]);
    heights.push(heights[heights.length - 1]);
    rotateYs.push(rotateYs[rotateYs.length - 1]);
    rotateZs.push(rotateZs[rotateZs.length - 1]);

    cumulativeTime += step.time;
    const width = calculateWidth(dimensions.width, step.appearance.horizontalScale);
    const height = calculateHeight(dimensions.height, step.appearance.verticalScale);

    positionsX.push(calculatePosition(step.appearance.position.x, width, dimensions.width));
    positionsY.push(calculatePosition(step.appearance.position.y, height, dimensions.height));
    widths.push(width);
    heights.push(height);
    rotateYs.push(step.appearance.isFaceUp ? 0 : 180);
    rotateZs.push(step.appearance.rotation || 0);
    times.push(parseFloat((cumulativeTime / totalDuration).toFixed(2)));
  }

  times[times.length - 1] = 1;

  // Simplified logging
  console.log('Motion Properties:', {
    initialWidth,
    initialHeight,
    rotateYs,
    rotateZs,
    times
  });

  return {
    animate: {
      x: positionsX,
      y: positionsY,
      width: widths,
      height: heights,
      rotateY: rotateYs,
      rotateZ: rotateZs,
    },
    transition: {
      duration: totalDuration / 1000, // Convert ms to seconds
      times: times,
    },
    initial: {
      width: initialWidth,
      height: initialHeight,
      rotateY: animation.startingAppearance.isFaceUp ? 0 : 180,
      rotateZ: animation.startingAppearance.rotation || 0,
      x: calculatePosition(animation.startingAppearance.position.x, initialWidth, dimensions.width),
      y: calculatePosition(animation.startingAppearance.position.y, initialHeight, dimensions.height),
      zIndex: animation.startingAppearance.position.z,
      borderRadius: `${animation.startingAppearance.borderRadius}`,
      opacity: animation.startingAppearance.opacity,
    },
  };
};

const MovingCard: React.FC<MovingCardProps> = ({ cardId, frontSource, backSource, alt, title, animation, dimensions, animationComplete }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return null;
  }

  const motionProperties = getMotionProperties(animation, dimensions);

  // Precompute transformed rotateY values for front and back faces
  const frontRotateY: number[] = motionProperties.animate.rotateY;
  const backRotateY: number[] = motionProperties.animate.rotateY.map(value => value === 0 ? 180 : (value === 180 ? 360 : value));

  return (
    <motion.div
      style={{
        position: 'absolute',
        width: `${motionProperties.initial.width}px`,
        height: `${motionProperties.initial.height}px`,
        perspective: '1000px', // Ensure proper 3D effect
      }}
      {...motionProperties}
    >
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          transformStyle: 'preserve-3d', // Ensure proper 3D effect
        }}
        initial={{ rotateY: motionProperties.initial.rotateY, rotateZ: motionProperties.initial.rotateZ }}
        animate={{ rotateY: frontRotateY, rotateZ: motionProperties.animate.rotateZ }}
        transition={motionProperties.transition}
        onAnimationComplete={animationComplete}
      >
        <Image
          src={frontSource}
          alt={alt}
          width={300}
          height={500}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </motion.div>
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          transformStyle: 'preserve-3d',
          transform: 'rotateY(180deg)', // Ensure back face is initially rotated
        }}
        initial={{ rotateY: motionProperties.initial.rotateY - 180, rotateZ: motionProperties.initial.rotateZ }}
        animate={{ rotateY: backRotateY, rotateZ: motionProperties.animate.rotateZ }}
        transition={motionProperties.transition}
        onAnimationComplete={animationComplete}
      >
        <Image
          src={backSource}
          alt={alt}
          width={300}
          height={500}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </motion.div>
    </motion.div>
  );
};

export default MovingCard;
