// app/animationtest/animationTestData.ts
import { AnimationData } from "./AnimationData";

const DEFAULT_PROPS: AnimationData[] = [
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 5900,
    animation: {
      t: [0,500,4400,4900,5400,5900], x: [26,2.5], y:[50,2.8], 
      r: [0,0,0,45,45,-45], 
    },
    flipStates: [true, false],
    flipTimer: [5.4]
  },
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 6150,
    animation: {
      t: [0, 1100,1600,5650,6150], x: [-26,-26,2.5], y:[50,50,31.8], 
    },
    flipStates: [false, true],
    flipTimer: [5.65]
  },
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 6400,
    animation: {
      t: [0, 1700,2200,5900,6400], x: [-26,-26,2.5], y:[50,50,61.8], 
    },
    flipStates: [true, false],
    flipTimer: [5.9]
  },
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 6650,
    animation: {
      t: [0,2300,2800,6150,6650], x: [-26,-26,17.5], y:[50,50,71.8], 
    },
    flipStates: [false, true],
    flipTimer: [6.15]
  },
  {
    initial: { x: -26, y: 50, w: 16.5, h: 48.9, z: 50, r: 0, b: 0, o: 1 },
    duration: 6900,
    animation: {
      t: [0,2900,3400,6400,6900], x: [-26,-26,26.7], y:[50,50,0.8], 
    },
    flipStates: [true, false],
    flipTimer: [6.4]
  },
  /*
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 11150,
    animation: {
      t: [0,3500,4000,10650,11150], x: [-26,-26,30.5], y:[50,50,61.8], 
    },
    flipStates: [false, true],
    flipTimer: [10.65]
  },
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 11400,
    animation: {
      t: [0,4100,4600,10900,11400], x: [-26,-26,45.5], y:[50,50,71.8], 
    },
    flipStates: [false, true],
    flipTimer: [10.9]
  },
  {
    initial: { x: -26, y: 50, w: 16.5, h: 48.9, z: 50, r: 0, b: 0, o: 1 },
    duration: 11650,
    animation: {
      t: [0,4700,5200,11150,11650], x: [-26,-26,56.7], y:[50,50,0.8], 
    },
    flipStates: [false, true],
    flipTimer: [11.15]
  },
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 11900,
    animation: {
      t: [0,5300,5800,11400,11900], x: [-26,-26,60.5], y:[50,50,61.8], 
    },
    flipStates: [false, true],
    flipTimer: [11.4]
  },
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 12150,
    animation: {
      t: [0,5900,6400,11650,12150], x: [-26,-26,73.5], y:[50,50,71.8], 
    },
    flipStates: [false, true],
    flipTimer: [11.65]
  },
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 12400,
    animation: {
      t: [0,6500,7000,11900,12400], x: [-26,-26,89.5], y:[50,50,2.8], 
    },
    flipStates: [false, true],
    flipTimer: [11.9]
  },
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 12650,
    animation: {
      t: [0,7100,7600,12150,12650], x: [-26,-26,89.5], y:[50,50,31.8], 
    },
    flipStates: [false, true],
    flipTimer: [12.15]
  },
  {
    initial: { x: -26, y: 50, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1 },
    duration: 12900,
    animation: {
      t: [0,7700,8200,12400,12900], x: [-26,-26,89.5], y:[50,50,61.8], 
    },
    flipStates: [false, true],
    flipTimer: [12.4]
  },
  */
];

const SECOND_PROPS: AnimationData[] = [
  {
    initial: { x: 2.5, y: 2.8, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 4.7,
    animation: {
      t: [0, 1], x: [2.5, 9], y: [2.8, 17], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [false, true, false, true],
    flipTimer: [1.5, 1.5, 1.5]
  },
  {
    initial: { x: 9, y: 46, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 3,
    animation: {
      t: [0, 1], x: [9, 9], y: [46, 46], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [true, false, true, false],
    flipTimer: [1.5, 1.5, 1.5]
  },
  {
    initial: { x: 9, y: 76, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 3,
    animation: {
      t: [0, 1], x: [9, 9], y: [76, 76], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [false, true, false, true],
    flipTimer: [1.5, 1.5, 1.5]
  },
  {
    initial: { x: 24, y: 86, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 3,
    animation: {
      t: [0, 1], x: [24, 24], y: [86, 86], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [true, false, true, false],
    flipTimer: [1.5, 1.5, 1.5]
  },
  {
    initial: { x: 37, y: 26, w: 16.5, h: 48.9, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 3,
    animation: {
      t: [0, 1], x: [37, 37], y: [26, 26], r: [0, 45], 
      w: 16.5, h: 48.9, 
    },
    flipStates: [false, true, false, true],
    flipTimer: [1.5, 1.5, 1.5]
  },
  /*
  {
    initial: { x: 37, y: 76, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 0.1,
    animation: {
      t: [0, 1], x: [37, 37], y: [76, 76], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [true, false],
    flipTimer: [1]
  },
  {
    initial: { x: 52, y: 86, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 0.1,
    animation: {
      t: [0, 1], x: [52, 52], y: [86, 86], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [true, false],
    flipTimer: [1]
  },
  {
    initial: { x: 67, y: 26, w: 16.5, h: 48.9, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 0.1,
    animation: {
      t: [0, 1], x: [67, 67], y: [26, 26], r: [0, 45], 
      w: 16.5, h: 48.9, 
    },
    flipStates: [true, false],
    flipTimer: [1]
  },
  {
    initial: { x: 67, y: 76, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 0.1,
    animation: {
      t: [0, 1], x: [67, 67], y: [76, 76], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [true, false],
    flipTimer: [1]
  },
  {
    initial: { x: 80, y: 86, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 0.1,
    animation: {
      t: [0, 1], x: [80, 80], y: [86, 86], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [true, false],
    flipTimer: [1]
  },
  {
    initial: { x: 96, y: 17, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 0.1,
    animation: {
      t: [0, 1], x: [96, 96], y: [17, 17], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [true, false],
    flipTimer: [1]
  },
  {
    initial: { x: 96, y: 46, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 0.1,
    animation: {
      t: [0, 1], x: [96, 96], y: [46, 46], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [true, false],
    flipTimer: [1]
  },
  {
    initial: { x: 96, y: 76, w: 8.96, h: 26.66, z: 50, r: 0, b: 0, o: 1, f: 180 },
    duration: 0.1,
    animation: {
      t: [0, 1], x: [96, 96], y: [76, 76], r: [0, 45], 
      w: 8.96, h: 26.66, 
    },
    flipStates: [true, false],
    flipTimer: [1]
  },
  */
];

const cardAnimations: AnimationData[] = DEFAULT_PROPS;
const cardAnimations2: AnimationData[] = SECOND_PROPS;

export { cardAnimations, cardAnimations2 };
