// app/anim2/AnimationData.ts
export interface AnimationData {
  initial: {
    x: number;
    y: number;
    z?: number;
    r?: number;
    h: number;
    w: number;
    f?: number;
    o?: number;
  };
  duration: number;
  animation: {
    t: number[];
    x: number[];
    y: number[];
    z?: number[];
    r?: number[];
    h?: number | number[];
    w?: number | number[];
    f?: number[];
    o?: number[];
  };
  flipStates: boolean[];
  flipTimer: number[];
}
