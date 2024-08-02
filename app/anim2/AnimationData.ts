// app/anim2/AnimationData.ts
export interface AnimationData {
  initial: {
    x: number;  // x position
    y: number;  // y position
    z?: number; // z position
    r?: number; // rotation
    h: number;  // height
    w: number;  // width
    o?: number; // opacity
  };
  duration: number;
  animation: {
    t: number[];  // animation times
    x: number[];  // x positions
    y: number[];  // y positions
    z?: number[]; // z positions
    r?: number[]; // rotations
    h?: number | number[]; // heights
    w?: number | number[]; // widths
    o?: number[]; // opacities
  };
  flipStates: boolean[]; // flip states
  flipTimer: number[];   // flip timer
}
