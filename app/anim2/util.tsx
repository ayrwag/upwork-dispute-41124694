import { CardAnimation, AnimationStep } from '../components/readingcomponents/animationStep';

interface Keyframes {
  positionKeyframes: any;
  cardKeyframes: any;
}

const convertCardAnimationToKeyframes = (
  cardAnimation: CardAnimation,
  containerWidth: number,
  containerHeight: number
): Keyframes => {
  const { startingAppearance, animationSteps } = cardAnimation;

  let currentTime = 0;
  const totalDuration = animationSteps.reduce((acc, step) => acc + step.time + step.delay, 0);

  const positionKeyframes = {
    x: [startingAppearance.position.x],
    y: [startingAppearance.position.y],
    rotateZ: [parseFloat(startingAppearance.rotation)],
    width: [`${(startingAppearance.horizontalScale / 100) * containerWidth}px`],
    height: [`${(startingAppearance.verticalScale / 100) * containerHeight}px`],
    borderRadius: [startingAppearance.borderRadius],
    opacity: [startingAppearance.opacity],
    transition: {
      duration: totalDuration / 1000,
      times: [0],
    }
  };

  const cardKeyframes = {
    rotateY: [startingAppearance.isFaceUp ? 0 : 180],
    transition: {
      duration: totalDuration / 1000,
      times: [0],
    }
  };

  animationSteps.forEach((step: AnimationStep) => {
    const { time, delay, appearance } = step;
    currentTime += delay;
    positionKeyframes.transition.times.push(currentTime / totalDuration);
    cardKeyframes.transition.times.push(currentTime / totalDuration);

    positionKeyframes.x.push(positionKeyframes.x[positionKeyframes.x.length - 1]);
    positionKeyframes.y.push(positionKeyframes.y[positionKeyframes.y.length - 1]);
    positionKeyframes.rotateZ.push(positionKeyframes.rotateZ[positionKeyframes.rotateZ.length - 1]);
    positionKeyframes.width.push(positionKeyframes.width[positionKeyframes.width.length - 1]);
    positionKeyframes.height.push(positionKeyframes.height[positionKeyframes.height.length - 1]);
    positionKeyframes.borderRadius.push(positionKeyframes.borderRadius[positionKeyframes.borderRadius.length - 1]);
    positionKeyframes.opacity.push(positionKeyframes.opacity[positionKeyframes.opacity.length - 1]);
    cardKeyframes.rotateY.push(cardKeyframes.rotateY[cardKeyframes.rotateY.length - 1]);

    currentTime += time;
    positionKeyframes.transition.times.push(currentTime / totalDuration);
    cardKeyframes.transition.times.push(currentTime / totalDuration);

    positionKeyframes.x.push(appearance.position.x);
    positionKeyframes.y.push(appearance.position.y);
    positionKeyframes.rotateZ.push(parseFloat(appearance.rotation));
    positionKeyframes.width.push(`${(appearance.horizontalScale / 100) * containerWidth}px`);
    positionKeyframes.height.push(`${(appearance.verticalScale / 100) * containerHeight}px`);
    positionKeyframes.borderRadius.push(appearance.borderRadius);
    positionKeyframes.opacity.push(appearance.opacity);
    cardKeyframes.rotateY.push(appearance.isFaceUp ? 0 : 180);
  });

  return { positionKeyframes, cardKeyframes };
};

export default convertCardAnimationToKeyframes;
