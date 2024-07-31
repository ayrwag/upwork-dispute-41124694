// app/anim2/convertCardAnimationsToKeyframes.ts
import { AnimationData } from "./AnimationData";

const extendArrayToMatchLength = (array: number[], length: number) => {
  const newArray = [...array];
  const fillValue = array[array.length - 1];
  while (newArray.length < length) {
    newArray.push(fillValue);
  }
  return newArray;
};

const ensureArrayLength = (array: number[] | undefined, length: number, fillValue: number) => {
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
  cardAnimation: AnimationData,
  containerWidth: number,
  containerHeight: number
) => {
  const { initial, duration, animation, flipStates, flipTimer } = cardAnimation;

  const length = animation.t.length;

  const initialProps = {
    x: `${((initial.x / 100) * containerWidth).toFixed(2)}px`,
    y: `${((initial.y / 100) * containerHeight).toFixed(2)}px`,
    width: `${((initial.w / 100) * containerWidth).toFixed(2)}px`,
    height: `${((initial.h / 100) * containerHeight).toFixed(2)}px`,
    zIndex: initial.z || 50,
    rotateZ: `${initial.r || 0}deg`,
    borderRadius: `${initial.b || 0}%`,
    opacity: initial.o || 1,
    rotateY: initial.f === 0 ? 0 : 180,
  };

  // Ensure all animation properties are arrays with the correct length
  const x = ensureArrayLength(animation.x, length, initial.x);
  const y = ensureArrayLength(animation.y, length, initial.y);
  const r = ensureArrayLength(animation.r, length, initial.r || 0);
  const w = ensureArrayLength(Array.isArray(animation.w) ? animation.w : [animation.w || initial.w], length, initial.w);
  const h = ensureArrayLength(Array.isArray(animation.h) ? animation.h : [animation.h || initial.h], length, initial.h);
  const f = ensureArrayLength(animation.f, length, initial.f === 0 ? 0 : 180);
  const b = ensureArrayLength(animation.b, length, initial.b || 0);
  const o = ensureArrayLength(animation.o, length, initial.o || 1);

  const animationProps = {
    x: x.map((value: number) => `${((value / 100) * containerWidth).toFixed(2)}px`),
    y: y.map((value: number) => `${((value / 100) * containerHeight).toFixed(2)}px`),
    rotateZ: r.map((value: number) => `${value}deg`),
    width: w.map((value: number) => `${((value / 100) * containerWidth).toFixed(2)}px`),
    height: h.map((value: number) => `${((value / 100) * containerHeight).toFixed(2)}px`),
    rotateY: f,
    borderRadius: b.map((value: number) => `${value}%`),
    opacity: o,
  };

  const transitionProps = {
    duration: duration / 1000,
    times: normalizeTimes(animation.t, duration),
  };

  return { initialProps, animationProps, transitionProps, flipStates, flipTimer };
};

export default convertCardAnimationToKeyframes;
