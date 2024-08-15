// app/anim2/convertCardAnimationsToKeyframes.ts
import { GraphicsData } from "../app/types/animationData";

const extendArrayToMatchLength = (array: number[], length: number) => {
  const newArray = [...array];
  const fillValue = array[array.length - 1];
  while (newArray.length < length) {
    newArray.push(fillValue);
  }
  return newArray;
};

const ensureArrayLength = (array: number[] | undefined | null, length: number, fillValue: number) => {
  if (!array) {
    return new Array(length).fill(fillValue);
  }
  return extendArrayToMatchLength(array, length);
};

const normalizeTimes = (times: number[], duration: number) => {
  return times.map((time, index) => {
    if (index === times.length - 1) return 1; // Ensure the last item is exactly 1
    return parseFloat((time / duration).toFixed(2));
  });
};

const convertCardAnimationToKeyframes = (
  graphicsData: GraphicsData,
  containerWidth: number,
  containerHeight: number
) => {
  const { initial, duration, animation, flipstates, fliptimer } = graphicsData;

  const length = animation?.times?.length || 0;

  const initialProps = {
    x: `${((initial.x / 100) * containerWidth).toFixed(2)}px`,
    y: `${((initial.y / 100) * containerHeight).toFixed(2)}px`,
    width: `${((initial.width / 100) * containerWidth).toFixed(2)}px`,
    height: `${((initial.height / 100) * containerHeight).toFixed(2)}px`,
    zIndex: initial.z || 50,
    rotateZ: `${initial.r || 0}deg`,
    opacity: initial.opacity || 1,
    rotateY: flipstates? flipstates[0] ? 0 : 180 : 180,
  };

  // Ensure all animation properties are arrays with the correct length
  const x = animation ? ensureArrayLength(animation.x, length, initial.x) : [initial.x];
  const y = animation ? ensureArrayLength(animation.y, length, initial.y) : [initial.y];
  const z = animation ? ensureArrayLength(animation.z, length, initial.z || 50) : [initial.z || 50];
  const r = animation ? ensureArrayLength(animation.r, length, initial.r || 0) : [initial.r];
  const w = animation ? ensureArrayLength(animation.width, length, initial.width) : [initial.width];
  const h = animation ? ensureArrayLength(animation.height, length, initial.height) : [initial.height];
  const o = animation ? ensureArrayLength(animation.opacity, length, initial.opacity || 1) : [initial.opacity || 1];

  const animationProps = {
    x: x.map((value: number) => `${((value / 100) * containerWidth).toFixed(2)}px`),
    y: y.map((value: number) => `${((value / 100) * containerHeight).toFixed(2)}px`),
    zIndex: z,
    rotateZ: r.map((value: number) => `${value}deg`),
    width: w.map((value: number) => `${((value / 100) * containerWidth).toFixed(2)}px`),
    height: h.map((value: number) => `${((value / 100) * containerHeight).toFixed(2)}px`),
    opacity: o,
  };

  const transitionProps = {
    duration: duration / 1000,
    times: normalizeTimes(animation ? animation.times : [1], duration),
  };

  const newFlipStates = flipstates ? [...flipstates] : [];
  const newFlipTimer = fliptimer ? [...fliptimer] : [];

  return { 
    initialProps, 
    animationProps, 
    transitionProps, 
    flipStates: newFlipStates, 
    flipTimer: newFlipTimer, 
    frontImage: graphicsData.frontImage, 
    backImage: graphicsData.backImage, 
    title: graphicsData.title 
  };
};

export default convertCardAnimationToKeyframes;
