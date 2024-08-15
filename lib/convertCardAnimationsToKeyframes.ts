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

const ensureArrayLength = (array: number[], length: number, fillValue: number) => {
  if (!array) {
    return new Array(length).fill(fillValue);
  } else {
    array = array.map((value) => value === undefined ? fillValue : value);
  }
  return extendArrayToMatchLength(array.length > 0 ? array : [fillValue], length);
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
  const x = ensureArrayLength(animation?.x ?? [initial.x], length, initial.x);
  const y = ensureArrayLength(animation?.y ?? [initial.y], length, initial.y);
  const z = ensureArrayLength(animation?.z ?? [initial.z ?? 50], length, initial.z ?? 50);
  const r = ensureArrayLength(animation?.r ?? [initial.r ?? 0], length, initial.r ?? 0);
  const w = ensureArrayLength(animation?.width ?? [initial.width], length, initial.width);
  const h = ensureArrayLength(animation?.height ?? [initial.height], length, initial.height);
  const o = ensureArrayLength(animation?.opacity ?? [initial.opacity ?? 1], length, initial.opacity ?? 1);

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
    flipstates: newFlipStates, 
    fliptimer: newFlipTimer, 
    frontImage: graphicsData.frontImage, 
    backImage: graphicsData.backImage, 
    title: graphicsData.title 
  };
};

export default convertCardAnimationToKeyframes;
