import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import RotatingCard from './RotatingCard';
import { CardAnimation } from '../components/readingcomponents/animationStep';

interface CardProps {
  key: number;
  cardId: string;
  frontSource: string;
  backSource: string;
  alt: string;
  title?: string;
  animation: CardAnimation;
  dimensions: { width: number; height: number };
  animationComplete: () => void;
}

const TestCard: React.FC<CardProps> = ({
  key,
  cardId,
  frontSource,
  backSource,
  alt,
  title,
  animation,
  dimensions,
  animationComplete,
}) => {
  const [isFront, setIsFront] = useState(animation.startingAppearance.isFaceUp);
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    setStartAnimation(true);
  }, []);

  const combinedAnimationSteps = animation.animationSteps;

  const xValues = combinedAnimationSteps.map(step => {
    const x = (step.appearance.position.x / 100) * dimensions.width;
    console.log(`Card ${key}: x = ${x}`);
    return x;
  });
  const yValues = combinedAnimationSteps.map(step => {
    const y = (step.appearance.position.y / 100) * dimensions.height;
    console.log(`Card ${key}: y = ${y}`);
    return y;
  });
  const rotateValues = combinedAnimationSteps.map(step => parseFloat(step.appearance.rotation));
  const widthValues = combinedAnimationSteps.map(step => (step.appearance.horizontalScale / 100) * dimensions.width);
  const heightValues = combinedAnimationSteps.map(step => (step.appearance.verticalScale / 100) * dimensions.height);
  const opacityValues = combinedAnimationSteps.map(step => step.appearance.opacity);
  const rotateYValues = combinedAnimationSteps.map(step => (step.appearance.isFaceUp ? 0 : 180));

  const totalDuration = combinedAnimationSteps.reduce((acc, step) => acc + step.time, 0);
  const keyframeDurations = combinedAnimationSteps.map(step => step.time / 1000);
  const keyframeDelays = combinedAnimationSteps.map(step => step.delay / 1000);

  const cardVariants = {
    initial: {
      opacity: animation.startingAppearance.opacity,
      x: (animation.startingAppearance.position.x / 100) * dimensions.width,
      y: (animation.startingAppearance.position.y / 100) * dimensions.height,
      rotate: parseFloat(animation.startingAppearance.rotation),
      width: (animation.startingAppearance.horizontalScale / 100) * dimensions.width,
      height: (animation.startingAppearance.verticalScale / 100) * dimensions.height,
      rotateY: animation.startingAppearance.isFaceUp ? 0 : 180,
    },
    animate: {
      x: xValues,
      y: yValues,
      rotate: rotateValues,
      width: widthValues,
      height: heightValues,
      opacity: opacityValues,
      rotateY: rotateYValues,
      transition: {
        duration: totalDuration / 1000,
        times: combinedAnimationSteps.map((step, index) => {
          const cumulativeTime = combinedAnimationSteps.slice(0, index + 1).reduce((acc, step) => acc + step.time, 0);
          return cumulativeTime / totalDuration;
        }),
        delay: combinedAnimationSteps[0]?.delay / 1000 || 0,
        ease: "linear",
      },
    },
  };

  const handleAnimationComplete = () => {
    setIsFront(!isFront);
    animationComplete();
  };

  return (
    <motion.div
      key={key}
      initial="initial"
      animate={startAnimation ? "animate" : "initial"}
      variants={cardVariants}
      onAnimationComplete={handleAnimationComplete}
      style={{
        width: cardVariants.initial.width,
        height: cardVariants.initial.height,
        perspective: '1000px',
        position: 'absolute',
        overflow: 'visible',
        top: cardVariants.initial.y,
        left: cardVariants.initial.x,
        transformStyle: 'preserve-3d',
      }}
    >
      <RotatingCard
        frontSource={frontSource}
        backSource={backSource}
        alt={alt}
        isFront={isFront}
        borderRadius={animation.startingAppearance.borderRadius}
      />
      {title && (
        <div style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          textAlign: 'center',
          background: 'rgba(0, 0, 0, 0.5)',
          color: 'white',
        }}>
          {title}
        </div>
      )}
    </motion.div>
  );
};

export default TestCard;
